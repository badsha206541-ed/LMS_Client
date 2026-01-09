import { useGetNotificationsQuery } from "../redux/features/users/usersApi";
import { useAppSelector } from "../redux/hooks";

export function useNotificationBadges() {
  const userId = useAppSelector(
    (state) => state.auth.user?.userId
  );

  const { data: notifications = [] } =
    useGetNotificationsQuery(userId, {
      skip: !userId,
      pollingInterval: 30000,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    });

  const notificationCount = notifications.filter(
    (n) => !n.read
  ).length;

  const pendingRequestCount = notifications.filter(
    (n) =>
      n.type === "REQUEST" &&
      !n.read
  ).length;

  return {
    notificationCount,
    pendingRequestCount,
  };
}
