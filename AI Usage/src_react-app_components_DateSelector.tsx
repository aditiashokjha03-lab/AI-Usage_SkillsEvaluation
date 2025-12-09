import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { format, addDays, subDays } from "date-fns";

interface DateSelectorProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export default function DateSelector({ selectedDate, onDateChange }: DateSelectorProps) {
  const currentDate = new Date(selectedDate);
  const isToday = format(new Date(), "yyyy-MM-dd") === selectedDate;

  const handlePreviousDay = () => {
    const newDate = subDays(currentDate, 1);
    onDateChange(format(newDate, "yyyy-MM-dd"));
  };

  const handleNextDay = () => {
    const newDate = addDays(currentDate, 1);
    onDateChange(format(newDate, "yyyy-MM-dd"));
  };

  const handleToday = () => {
    onDateChange(format(new Date(), "yyyy-MM-dd"));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(e.target.value);
  };

  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-2 rounded-lg">
            <Calendar className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {format(currentDate, "EEEE, MMMM d, yyyy")}
            </h2>
            {isToday && (
              <p className="text-xs text-indigo-600 font-medium">Today</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePreviousDay}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Previous day"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          
          <button
            onClick={handleNextDay}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Next day"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          {!isToday && (
            <button
              onClick={handleToday}
              className="ml-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
            >
              Today
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
