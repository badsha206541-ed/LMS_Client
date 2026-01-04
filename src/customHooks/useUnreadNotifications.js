import { useGetNotificationsQuery } from "../redux/features/users/usersApi";
import { useAppSelector } from "../redux/hooks";
export function useUnreadNotifications() {
  const user = useAppSelector((state) => state.auth.user);

  const { data: notifications = [], isLoading } = useGetNotificationsQuery(
    user?.userId,
    {
      skip: !user?.userId,
      pollingInterval: 6000000, // poll every 30 seconds
    }
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return {
    unreadCount,
    hasUnread: unreadCount > 0,
    isLoading,
  };
}
