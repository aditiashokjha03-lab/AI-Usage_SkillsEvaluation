import { useState } from "react";
import { Plus, AlertCircle } from "lucide-react";

interface ActivityFormProps {
  selectedDate: string;
  remainingMinutes: number;
  onActivityAdded: () => void;
}

const CATEGORIES = [
  "Work",
  "Personal",
  "Exercise",
  "Learning",
  "Entertainment",
  "Sleep",
  "Meals",
  "Commute",
  "Other",
];

export default function ActivityForm({
  selectedDate,
  remainingMinutes,
  onActivityAdded,
}: ActivityFormProps) {
  const [taskName, setTaskName] = useState("");
  const [category, setCategory] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!taskName.trim()) {
      setError("Please enter a task name");
      return;
    }

    if (!category) {
      setError("Please select a category");
      return;
    }

    const duration = parseInt(durationMinutes);
    if (isNaN(duration) || duration < 1) {
      setError("Please enter a valid duration (at least 1 minute)");
      return;
    }

    if (duration > remainingMinutes) {
      setError(`Duration cannot exceed ${remainingMinutes} minutes (remaining time for today)`);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task_name: taskName,
          category,
          duration_minutes: duration,
          activity_date: selectedDate,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Failed to add activity");
        return;
      }

      // Reset form
      setTaskName("");
      setCategory("");
      setDurationMinutes("");
      onActivityAdded();
    } catch (err) {
      setError("Failed to add activity. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Log New Activity
      </h3>

      <div className="mb-4 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-indigo-700">
            {remainingMinutes} minutes
          </span>{" "}
          remaining for today ({(remainingMinutes / 60).toFixed(1)} hours)
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Name
          </label>
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="e.g., Team meeting, Workout, Reading"
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isSubmitting}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Duration (minutes)
          </label>
          <input
            type="number"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="60"
            min="1"
            max={remainingMinutes}
            disabled={isSubmitting}
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || remainingMinutes === 0}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Plus className="w-5 h-5" />
          {isSubmitting ? "Adding..." : "Add Activity"}
        </button>
      </form>
    </div>
  );
}
