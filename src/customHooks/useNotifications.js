import {
  useGetNotificationsQuery,
  useMarkAllAsReadMutation,
} from "../redux/features/users/usersApi";
import { timeAgo, getNotificationType } from "../utils/notification";

export function useNotifications(userId) {
  const { data = [], isLoading } = useGetNotificationsQuery(userId, {
    skip: !userId,
  });

  const [markAllAsRead, markState] = useMarkAllAsReadMutation();

  const notifications = data.map((n) => ({
    id: n.id,
    type: getNotificationType(n.title),
    title: n.title,
    message: n.message,
    time: timeAgo(n.createdAt),
    read: n.read,
  }));

  return {
    notifications,
    isLoading,
    markAllAsRead,
    isMarking: markState.isLoading,
  };
}
