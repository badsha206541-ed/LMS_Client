import { useAppSelector } from "../../redux/hooks";
import { useNotifications } from "../../customHooks/useNotifications";
import { NotificationsHeader } from "./NotificationsHeader.jsx";
import { NotificationList } from "./NotificationList.jsx";
import {
  NotificationsEmpty,
  NotificationSkeleton,
} from "./NotificationsEmpty.jsx";
import { useEffect } from "react";

export function NotificationsPage() {
  const user = useAppSelector((state) => state.auth.user);

  const {
    notifications,
    isLoading,
    markAllAsRead,
    isMarking,
    deleteAll,
    isDeleting,
  } = useNotifications(user?.userId);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (unreadCount > 0) {
      markAllAsRead();
    }
  }, [unreadCount]);

  console.log("rendered");

  return (
    <div className="md:p-8 p-4 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <NotificationsHeader
        onMarkAll={markAllAsRead}
        isMarking={isMarking}
        onDeleteAll={deleteAll}
        isDeleting={isDeleting}
      />

      {isLoading &&
        Array.from({ length: 5 }).map((_, index) => (
          <NotificationSkeleton key={index} />
        ))}

      {!isLoading && notifications.length === 0 ? (
        <NotificationsEmpty />
      ) : (
        <NotificationList notifications={notifications} />
      )}
    </div>
  );
}
