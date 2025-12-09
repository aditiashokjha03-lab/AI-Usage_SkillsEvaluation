import { Hono } from "hono";
import { getCookie, setCookie } from "hono/cookie";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import {
  getOAuthRedirectUrl,
  exchangeCodeForSessionToken,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";

const app = new Hono<{ Bindings: Env }>();

// ============================================================================
// Authentication Endpoints
// ============================================================================

app.get("/api/oauth/google/redirect_url", async (c) => {
  const redirectUrl = await getOAuthRedirectUrl("google", {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get("/api/logout", async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === "string") {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// ============================================================================
// Activity Endpoints
// ============================================================================

const activitySchema = z.object({
  task_name: z.string().min(1, "Task name is required"),
  category: z.string().min(1, "Category is required"),
  duration_minutes: z.number().min(1, "Duration must be at least 1 minute"),
  activity_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
});

// Get activities for a specific date
app.get("/api/activities/:date", authMiddleware, async (c) => {
  const user = c.get("user");
  const date = c.req.param("date");

  const { results } = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE user_id = ? AND activity_date = ? ORDER BY created_at DESC"
  )
    .bind(user.id, date)
    .all();

  return c.json(results);
});

// Create a new activity
app.post(
  "/api/activities",
  authMiddleware,
  zValidator("json", activitySchema),
  async (c) => {
    const user = c.get("user");
    const data = c.req.valid("json");

    // Check if total duration for the day would exceed 1440 minutes
    const { total } = await c.env.DB.prepare(
      "SELECT COALESCE(SUM(duration_minutes), 0) as total FROM activities WHERE user_id = ? AND activity_date = ?"
    )
      .bind(user.id, data.activity_date)
      .first<{ total: number }>();

    if ((total || 0) + data.duration_minutes > 1440) {
      return c.json(
        {
          error: "Total duration for the day cannot exceed 1440 minutes (24 hours)",
        },
        400
      );
    }

    const result = await c.env.DB.prepare(
      `INSERT INTO activities (user_id, activity_date, task_name, category, duration_minutes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))`
    )
      .bind(
        user.id,
        data.activity_date,
        data.task_name,
        data.category,
        data.duration_minutes
      )
      .run();

    const activity = await c.env.DB.prepare(
      "SELECT * FROM activities WHERE id = ?"
    )
      .bind(result.meta.last_row_id)
      .first();

    return c.json(activity, 201);
  }
);

// Update an activity
app.put(
  "/api/activities/:id",
  authMiddleware,
  zValidator("json", activitySchema),
  async (c) => {
    const user = c.get("user");
    const id = c.req.param("id");
    const data = c.req.valid("json");

    // Check if activity exists and belongs to user
    const existing = await c.env.DB.prepare(
      "SELECT * FROM activities WHERE id = ? AND user_id = ?"
    )
      .bind(id, user.id)
      .first();

    if (!existing) {
      return c.json({ error: "Activity not found" }, 404);
    }

    // Check if total duration for the day would exceed 1440 minutes
    // (excluding the current activity being updated)
    const { total } = await c.env.DB.prepare(
      "SELECT COALESCE(SUM(duration_minutes), 0) as total FROM activities WHERE user_id = ? AND activity_date = ? AND id != ?"
    )
      .bind(user.id, data.activity_date, id)
      .first<{ total: number }>();

    if ((total || 0) + data.duration_minutes > 1440) {
      return c.json(
        {
          error: "Total duration for the day cannot exceed 1440 minutes (24 hours)",
        },
        400
      );
    }

    await c.env.DB.prepare(
      `UPDATE activities 
       SET task_name = ?, category = ?, duration_minutes = ?, activity_date = ?, updated_at = datetime('now')
       WHERE id = ? AND user_id = ?`
    )
      .bind(
        data.task_name,
        data.category,
        data.duration_minutes,
        data.activity_date,
        id,
        user.id
      )
      .run();

    const activity = await c.env.DB.prepare(
      "SELECT * FROM activities WHERE id = ?"
    )
      .bind(id)
      .first();

    return c.json(activity);
  }
);

// Delete an activity
app.delete("/api/activities/:id", authMiddleware, async (c) => {
  const user = c.get("user");
  const id = c.req.param("id");

  const existing = await c.env.DB.prepare(
    "SELECT * FROM activities WHERE id = ? AND user_id = ?"
  )
    .bind(id, user.id)
    .first();

  if (!existing) {
    return c.json({ error: "Activity not found" }, 404);
  }

  await c.env.DB.prepare("DELETE FROM activities WHERE id = ? AND user_id = ?")
    .bind(id, user.id)
    .run();

  return c.json({ success: true });
});

export default app;
