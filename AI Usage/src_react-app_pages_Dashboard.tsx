import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import { format } from "date-fns";
import Header from "@/react-app/components/Header";
import DateSelector from "@/react-app/components/DateSelector";
import ActivityForm from "@/react-app/components/ActivityForm";
import ActivityList from "@/react-app/components/ActivityList";
import Analytics from "@/react-app/components/Analytics";
import NoDataScreen from "@/react-app/components/NoDataScreen";
import { Activity } from "@/shared/types";

export default function Dashboard() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string>(
    format(new Date(), "yyyy-MM-dd")
  );
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !user) {
      navigate("/");
    }
  }, [user, isPending, navigate]);

  useEffect(() => {
    if (user) {
      fetchActivities();
    }
  }, [selectedDate, user]);

  const fetchActivities = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/activities/${selectedDate}`);
      if (response.ok) {
        const data = await response.json();
        setActivities(data);
      }
    } catch (error) {
      console.error("Failed to fetch activities:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalMinutes = activities.reduce(
    (sum, activity) => sum + activity.duration_minutes,
    0
  );
  const remainingMinutes = 1440 - totalMinutes;

  if (isPending || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Header user={user} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <DateSelector
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />

        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          {/* Left Column - Activity Form and List */}
          <div className="lg:col-span-2 space-y-6">
            <ActivityForm
              selectedDate={selectedDate}
              remainingMinutes={remainingMinutes}
              onActivityAdded={fetchActivities}
            />
            
            <ActivityList
              activities={activities}
              isLoading={isLoading}
              onActivityUpdated={fetchActivities}
              onActivityDeleted={fetchActivities}
            />
          </div>

          {/* Right Column - Analytics */}
          <div className="lg:col-span-1">
            {activities.length === 0 && !isLoading ? (
              <NoDataScreen selectedDate={selectedDate} />
            ) : (
              <Analytics
                activities={activities}
                totalMinutes={totalMinutes}
                remainingMinutes={remainingMinutes}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
