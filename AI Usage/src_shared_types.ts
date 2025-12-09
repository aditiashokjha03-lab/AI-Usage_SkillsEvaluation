export interface Activity {
  id: number;
  user_id: string;
  activity_date: string;
  task_name: string;
  category: string;
  duration_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryStats {
  category: string;
  total_minutes: number;
  percentage: number;
}

export interface DailyAnalytics {
  total_minutes: number;
  total_hours: number;
  remaining_minutes: number;
  category_breakdown: CategoryStats[];
  activities: Activity[];
}
