import {
  useGetNotificationsQuery,
  useMarkAllAsReadMutation,
  useDeleteAllNotificationMutation,
} from "../redux/features/users/usersApi";
import { timeAgo, getNotificationType } from "../utils/notification";
import toast from "react-hot-toast";
import { useMemo } from "react";
export function useNotifications(userId) {
  const { data = [], isLoading } = useGetNotificationsQuery(userId, {
    skip: !userId,
  });

  const [markAllAsReadMutation, markState] = useMarkAllAsReadMutation();
  const [deleteAllMutation, deleteState] = useDeleteAllNotificationMutation();

  // Handlers with Toast
  const markAllAsRead = async () => {
    try {
      await markAllAsReadMutation(userId).unwrap();
      //   toast.success("Marked all as read");
    } catch (error) {
      toast.error("Failed to update notifications");
    }
  };

  const deleteAll = async () => {
    try {
      await deleteAllMutation(userId).unwrap();
      toast.success("Notifications cleared successfully");
    } catch (error) {
      toast.error("Failed to delete notifications");
    }
  };

  const notifications = useMemo(
    () =>
      data.map((n) => ({
        id: n.id,
        type: getNotificationType(n.title),
        title: n.title,
        message: n.message,
        time: timeAgo(n.createdAt),
        read: n.read,
      })),
    [data],
  );

  return {
    notifications,
    isLoading,
    markAllAsRead,
    isMarking: markState.isLoading,
    deleteAll,
    isDeleting: deleteState.isLoading,
  };
}
