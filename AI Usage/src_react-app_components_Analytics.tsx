import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Clock, BarChart3 } from "lucide-react";
import { Activity } from "@/shared/types";

interface AnalyticsProps {
  activities: Activity[];
  totalMinutes: number;
  remainingMinutes: number;
}

const COLORS = [
  "#6366f1", // indigo
  "#8b5cf6", // purple
  "#ec4899", // pink
  "#f59e0b", // amber
  "#10b981", // emerald
  "#3b82f6", // blue
  "#f97316", // orange
  "#06b6d4", // cyan
  "#84cc16", // lime
];

export default function Analytics({
  activities,
  totalMinutes,
  remainingMinutes,
}: AnalyticsProps) {
  // Calculate category breakdown
  const categoryMap = new Map<string, number>();
  activities.forEach((activity) => {
    const current = categoryMap.get(activity.category) || 0;
    categoryMap.set(activity.category, current + activity.duration_minutes);
  });

  const categoryData = Array.from(categoryMap.entries()).map(
    ([category, minutes]) => ({
      category,
      minutes,
      hours: parseFloat((minutes / 60).toFixed(2)),
      percentage: parseFloat(((minutes / totalMinutes) * 100).toFixed(1)),
    })
  );

  // Sort activities by duration for bar chart
  const sortedActivities = [...activities]
    .sort((a, b) => b.duration_minutes - a.duration_minutes)
    .slice(0, 10) // Top 10 activities
    .map((activity) => ({
      name: activity.task_name.length > 20 
        ? activity.task_name.substring(0, 20) + "..." 
        : activity.task_name,
      minutes: activity.duration_minutes,
      hours: parseFloat((activity.duration_minutes / 60).toFixed(2)),
    }));

  const totalHours = parseFloat((totalMinutes / 60).toFixed(2));
  const canAnalyze = totalMinutes > 0 && totalMinutes <= 1440;

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800">Daily Summary</h3>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
            <p className="text-sm text-gray-600 mb-1">Total Time Logged</p>
            <p className="text-3xl font-bold text-indigo-700">
              {totalHours}h
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {totalMinutes} minutes tracked
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <p className="text-sm text-gray-600 mb-1">Remaining Time</p>
            <p className="text-3xl font-bold text-purple-700">
              {(remainingMinutes / 60).toFixed(1)}h
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {remainingMinutes} minutes left today
            </p>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Coverage</span>
            <span className="text-sm font-semibold text-gray-800">
              {((totalMinutes / 1440) * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>

      {/* Analyze Button */}
      {canAnalyze && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Analytics Ready</h3>
          </div>
          <p className="text-sm text-indigo-100 mb-4">
            Your daily time tracking is complete and ready for analysis
          </p>
          <button className="w-full px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-md">
            Analyze Day
          </button>
        </div>
      )}

      {/* Category Breakdown - Pie Chart */}
      {categoryData.length > 0 && (
        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Time by Category
          </h3>
          
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="minutes"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ percentage }) => `${percentage}%`}
              >
                {categoryData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [
                  `${value} min (${(value / 60).toFixed(1)}h)`,
                  "Duration",
                ]}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {categoryData.map((item, index) => (
              <div
                key={item.category}
                className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {item.category}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.hours}h
                  </p>
                  <p className="text-xs text-gray-500">{item.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Activity Duration - Bar Chart */}
      {sortedActivities.length > 0 && (
        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Activity Durations
          </h3>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sortedActivities} layout="vertical">
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={100} />
              <Tooltip
                formatter={(value: number) => [
                  `${value} min (${(value / 60).toFixed(1)}h)`,
                  "Duration",
                ]}
              />
              <Bar dataKey="minutes" fill="#6366f1" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
