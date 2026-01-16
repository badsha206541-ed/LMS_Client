import { Bell } from "lucide-react";
import { Avatar, AvatarFallback } from "../../ui/Avatar";
import { Badge } from "../../ui/Badge";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useGreeting from "../../../customHooks/useGreeting";

export function DashboardHeader({ user, avatarName, hasUnread, unreadCount }) {
  useEffect(() => {
  }, [unreadCount]);

  const greeting = useGreeting()
  return (
    <div className="mb-8">
      {/* Container: Row on all screens, but uses flex-wrap if things get too tight */}
      <div className="flex items-center justify-between gap-4">
        {/* Left Side: Greeting */}
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">
            {greeting}, {user?.name}!
          </h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 truncate">
            Here's what's happening
          </p>
        </div>

        {/* Right Side: Actions (Always together) */}
        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <NotificationBell hasUnread={hasUnread} unreadCount={unreadCount} />
          <Profile avatarName={avatarName} />
        </div>
      </div>
    </div>
  );
}

function NotificationBell({ hasUnread, unreadCount }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/librarian/notifications")}
      className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      <Bell className="w-5 h-5" />
      {hasUnread && (
        <Badge className="absolute -top-3 -right-3 bg-red-600 text-white text-xs">
          {unreadCount}
        </Badge>
      )}
    </button>
  );
}

function Profile({ avatarName }) {
  const navigate = useNavigate();

  return (
    <Avatar onClick={() => navigate("/librarian/settings")}>
      <AvatarFallback className="bg-green-600 text-white">
        {avatarName}
      </AvatarFallback>
    </Avatar>
  );
}
