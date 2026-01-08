import { useGetNotificationsQuery } from "../redux/features/users/usersApi";
import { useAppSelector } from "../redux/hooks";
export function useUnreadNotifications() {
  const user = useAppSelector((state) => state.auth.user);

  const { data: notifications = [], isLoading } = useGetNotificationsQuery(
    user?.userId,
    {
      skip: !user?.userId,
      pollingInterval: 3000000, // poll every 30 seconds
    }
  );

  const unreadCount = notifications.filter((n) => !n.read).length;
  console.log("Notification", notifications);
  

  return {
    notifications,
    unreadCount,
    hasUnread: unreadCount > 0,
    isLoading,
  };
}
