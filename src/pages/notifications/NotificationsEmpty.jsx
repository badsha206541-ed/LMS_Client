import { Bell } from "lucide-react";

export function NotificationsEmpty() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-12 border text-center mt-8">
      <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-gray-900 dark:text-white mb-2">No notifications</h3>
      <p className="text-gray-500 dark:text-gray-400">
        You’re all caught up 🎉
      </p>
    </div>
  );
}

export function NotificationSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border animate-pulse flex gap-4">
      {/* Icon placeholder */}
      <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-lg flex-shrink-0"></div>

      {/* Text placeholder */}
      <div className="flex-1 space-y-2">
        <div className="w-3/4 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="w-full h-3 bg-gray-200 dark:bg-gray-600 rounded"></div>
        <div className="w-1/2 h-3 bg-gray-200 dark:bg-gray-600 rounded"></div>
      </div>
    </div>
  );
}
