import { Clock, LogOut } from "lucide-react";
import { useAuth } from "@getmocha/users-service/react";
import type { MochaUser } from "@getmocha/users-service/shared";

interface HeaderProps {
  user: MochaUser;
}

export default function Header({ user }: HeaderProps) {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="bg-white/80 backdrop-blur border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-xl shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                TimeTrack AI
              </h1>
              <p className="text-xs text-gray-500">Track. Analyze. Optimize.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-700">
                {user.google_user_data.name || user.email}
              </p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            {user.google_user_data.picture && (
              <img
                src={user.google_user_data.picture}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-indigo-200 shadow-sm"
              />
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline text-sm font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
