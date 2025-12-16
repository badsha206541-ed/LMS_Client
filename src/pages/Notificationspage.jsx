import { Bell, CheckCircle, AlertCircle, Info, Clock } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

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
  const getIcon = (type) => {
    switch (type) {
      case "overdue":
        return (
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
        );
      case "returned":
        return (
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
        );
      case "due":
        return (
          <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
        );
      default:
        return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Stay updated with library activities
          </p>
        </div>
        <Button
          variant="outline"
          className="border-gray-200 dark:border-gray-700"
        >
          Mark all as read
        </Button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors ${
              !notification.read ? "ring-2 ring-blue-600/20" : ""
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                {getIcon(notifications?.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-gray-900 dark:text-white">
                    {notification.title}
                  </h3>
                  {!notification.read && (
                    <Badge className="bg-blue-600 hover:bg-blue-700">New</Badge>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {notification.message}
                </p>
                <p className="text-gray-400 dark:text-gray-500">
                  {notification.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
