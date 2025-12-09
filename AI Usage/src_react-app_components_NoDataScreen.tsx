import { Calendar, TrendingUp, Clock } from "lucide-react";
import { format } from "date-fns";

interface NoDataScreenProps {
  selectedDate: string;
}

export default function NoDataScreen({ selectedDate }: NoDataScreenProps) {
  const displayDate = format(new Date(selectedDate), "MMMM d, yyyy");

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-8 border border-gray-200">
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-xl opacity-60"></div>
          <div className="relative bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-full border-2 border-indigo-200">
            <Calendar className="w-12 h-12 text-indigo-600" />
          </div>
        </div>

        {/* Heading */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            No Data Available
          </h3>
          <p className="text-gray-600">
            No activities logged for
          </p>
          <p className="text-indigo-600 font-semibold mt-1">
            {displayDate}
          </p>
        </div>

        {/* Decorative Cards */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Track Time</p>
          </div>
          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200">
            <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">View Analytics</p>
          </div>
        </div>

        {/* Message */}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 leading-relaxed">
            Start logging your activities using the form on the left to see detailed analytics and insights for this day.
          </p>
        </div>

        {/* Stats Placeholder */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex justify-around text-center">
            <div>
              <p className="text-3xl font-bold text-gray-300">0h</p>
              <p className="text-xs text-gray-500 mt-1">Logged</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-300">24h</p>
              <p className="text-xs text-gray-500 mt-1">Remaining</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
