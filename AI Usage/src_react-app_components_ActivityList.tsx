import { useState } from "react";
import { Clock, Edit2, Trash2, X, Check } from "lucide-react";
import { Activity } from "@/shared/types";

interface ActivityListProps {
  activities: Activity[];
  isLoading: boolean;
  onActivityUpdated: () => void;
  onActivityDeleted: () => void;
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

export default function ActivityList({
  activities,
  isLoading,
  onActivityUpdated,
  onActivityDeleted,
}: ActivityListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    task_name: "",
    category: "",
    duration_minutes: "",
  });

  const startEditing = (activity: Activity) => {
    setEditingId(activity.id);
    setEditForm({
      task_name: activity.task_name,
      category: activity.category,
      duration_minutes: activity.duration_minutes.toString(),
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({ task_name: "", category: "", duration_minutes: "" });
  };

  const handleUpdate = async (activity: Activity) => {
    const duration = parseInt(editForm.duration_minutes);
    if (!editForm.task_name.trim() || !editForm.category || isNaN(duration) || duration < 1) {
      return;
    }

    try {
      const response = await fetch(`/api/activities/${activity.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task_name: editForm.task_name,
          category: editForm.category,
          duration_minutes: duration,
          activity_date: activity.activity_date,
        }),
      });

      if (response.ok) {
        cancelEditing();
        onActivityUpdated();
      }
    } catch (error) {
      console.error("Failed to update activity:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this activity?")) {
      return;
    }

    try {
      const response = await fetch(`/api/activities/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        onActivityDeleted();
      }
    } catch (error) {
      console.error("Failed to delete activity:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Activities</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-16 bg-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Activities</h3>
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No activities logged yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Start tracking your time by adding an activity above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Activities ({activities.length})
      </h3>

      <div className="space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="group p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-all duration-200"
          >
            {editingId === activity.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editForm.task_name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, task_name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <div className="flex gap-2">
                  <select
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm({ ...editForm, category: e.target.value })
                    }
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={editForm.duration_minutes}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        duration_minutes: e.target.value,
                      })
                    }
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    min="1"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleUpdate(activity)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="flex items-center gap-1 px-3 py-1.5 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    {activity.task_name}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded font-medium">
                      {activity.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activity.duration_minutes} min ({(activity.duration_minutes / 60).toFixed(1)}h)
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEditing(activity)}
                    className="p-1.5 hover:bg-blue-100 text-blue-600 rounded transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(activity.id)}
                    className="p-1.5 hover:bg-red-100 text-red-600 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
