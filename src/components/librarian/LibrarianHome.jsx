import {
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Search,
  Bell,
} from "lucide-react";
import { Input } from "../ui/Input";
import { Avatar, AvatarFallback } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { useAppSelector } from "../../redux/hooks";
import { useGetLibrarianStatsQuery, useGetTodayActivityQuery, useGetPendingReturnsQuery } from "../../redux/features/dashboard/dashboardApi";
import { useUnreadNotifications } from "../../customHooks/useUnreadNotifications.js";
import { useNavigate } from "react-router-dom";

const todayActivity = [
  {
    id: 1,
    type: "issued",
    user: "Sarah Davis",
    book: "The Great Gatsby",
    time: "10 mins ago",
  },
  {
    id: 2,
    type: "returned",
    user: "James Wilson",
    book: "1984",
    time: "25 mins ago",
  },
  {
    id: 3,
    type: "issued",
    user: "Emma Johnson",
    book: "Pride and Prejudice",
    time: "1 hour ago",
  },
  {
    id: 4,
    type: "returned",
    user: "Michael Brown",
    book: "The Hobbit",
    time: "2 hours ago",
  },
];

const pendingReturns = [
  {
    id: 1,
    user: "John Smith",
    book: "To Kill a Mockingbird",
    dueDate: "Today",
  },
  {
    id: 2,
    user: "Lisa Anderson",
    book: "The Catcher in the Rye",
    dueDate: "Tomorrow",
  },
  {
    id: 3,
    user: "Robert Lee",
    book: "Lord of the Flies",
    dueDate: "In 2 days",
  },
];

export function LibrarianHome() {
   const user = useAppSelector((state) => state.auth.user);
    const { data } = useGetLibrarianStatsQuery(user?.userId);

    const { data: todayActivityData = [] } = useGetTodayActivityQuery();

    const { data: pendingReturnsData = [] } = useGetPendingReturnsQuery();
console.log("Pending Returns Data:", pendingReturnsData);
    const navigate = useNavigate();

    const { unreadCount, hasUnread } = useUnreadNotifications();
    
    const name = user?.name || "User";
  const avatarName = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">
            Good Morning, {user?.name}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Here's what's happening today
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search members or books..."
              className="pl-10 w-64 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            />
          </div>
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" onClick={()=> 
navigate("/librarian/notifications")}>
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            {hasUnread && (
                <Badge className="relative -top-8 -right-3 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] bg-red-600 text-white rounded-full">
                  {unreadCount}
                </Badge>
              )}
          </button>
          <Avatar onClick={()=> navigate("/librarian/settings")} className="cursor-pointer">
            <AvatarFallback className="bg-green-600 text-white">
              {avatarName}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Today Issued
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.todayIssued || ""}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Today Returned
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.todayReturned || ""}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">Due Today</span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.dueToday}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Active Members
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.activeMembers || ""}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Today's Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <h3 className="text-gray-900 dark:text-white mb-4">
            Today's Activity
          </h3>
          <div className="space-y-4">
            {todayActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      {activity.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-gray-900 dark:text-white">
                      {activity.user}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                      {activity.book}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant="secondary"
                    className={
                      activity.type === "issued"
                        ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                        : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                    }
                  >
                    {activity.type === "issued" ? "Issued" : "Returned"}
                  </Badge>
                  <p className="text-gray-400 dark:text-gray-500 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Returns */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">Pending Returns</h3>
            <button className="text-blue-600 dark:text-blue-400 hover:underline" onClick={()=> navigate("/librarian/borrowed")}>
              See all
            </button>
          </div>
          <div className="space-y-4">
            {pendingReturnsData.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
                        {item.memberName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-gray-900 dark:text-white">
                        {item.memberName}
                      </p>
                      <p className="text-gray-500 dark:text-gray-400">
                        {item.bookTitle}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className={
                      item.dueLabel === "Today"
                        ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                        : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                    }
                  >
                    {item.dueLabel}
                  </Badge>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-2 border-gray-200 dark:border-gray-700"
                >
                  Send Reminder
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
