import {
  Bell,
  CheckCircle,
  AlertCircle,
  Info,
  Clock,
} from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { useGetNotificationsQuery, useMarkAllAsReadMutation } from "../redux/features/users/usersApi";
import { useAppSelector } from "../redux/hooks";
import { timeAgo, getNotificationType } from "../utils/notification.js";

const notifications = [
  {
    id: 1,
    type: "overdue",
    title: "Overdue Book",
    message: 'Michael Brown has an overdue book: "Pride and Prejudice"',
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "returned",
    title: "Book Returned",
    message: 'James Wilson returned "The Catcher in the Rye"',
    time: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "due",
    title: "Due Soon",
    message: "3 books are due for return within the next 3 days",
    time: "1 day ago",
    read: true,
  },
  {
    id: 4,
    type: "info",
    title: "New Member",
    message: "Sarah Davis joined the library",
    time: "2 days ago",
    read: true,
  },
  {
    id: 5,
    type: "overdue",
    title: "Multiple Overdue",
    message: "Reminder sent to 5 members with overdue books",
    time: "3 days ago",
    read: true,
  },
];

export function NotificationsPage() {

  const user = useAppSelector((state) => state.auth.user);

  const { data: userNotification = [], isLoading } =
  useGetNotificationsQuery(user?.userId, {
    skip: !user?.userId,
  });
  const [markAllAsRead, { isLoading: isMarking }] =
  useMarkAllAsReadMutation();

  const uiNotifications = userNotification.map((n) => ({
  id: n.id,
  type: getNotificationType(n.title),
  title: n.title,
  message: n.message,
  time: timeAgo(n.createdAt),
  read: n.read,
}));


console.log(uiNotifications);



  const getIcon = (type) => {
    switch (type) {
      case "overdue":
        return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
      case "returned":
        return <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />;
      case "due":
        return <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
      case "borrow":
        return <CheckCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      default:
        return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white mb-1">
            Notifications
          </h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
            Stay updated with library activities
          </p>
        </div>

        <Button
  variant="outline"
  className="w-full sm:w-auto border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
  disabled={isMarking}
  onClick={() => markAllAsRead(user.userId)}
>
  {isMarking ? "Marking..." : "Mark all as read"}
</Button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3 sm:space-y-4">
        {uiNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 transition-colors ${
              !notification.read ? "ring-2 ring-blue-600/20" : ""
            }`}
          >
            <div className="flex gap-3 sm:gap-4">
              {/* Icon */}
              <div className="p-2 rounded-lg shrink-0">
                {getIcon(notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-sm sm:text-base text-gray-900 dark:text-white">
                    {notification.title}
                  </h3>

                  {!notification.read && (
                    <Badge className="bg-blue-600 hover:bg-blue-700 text-xs">
                      New
                    </Badge>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {notification.message}
                </p>

                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {notification.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {!isLoading && uiNotifications.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 sm:p-12 border border-gray-200 dark:border-gray-700 text-center mt-8">
          <Bell className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 dark:text-white mb-2">
            No notifications
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            You’re all caught up 🎉
          </p>
        </div>
      )}
    </div>
  );
}
