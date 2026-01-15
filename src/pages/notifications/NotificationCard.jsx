import { Badge } from "../../components/ui/Badge";
import { useAppSelector } from "../../redux/hooks";
import { NotificationIcon } from "./NotificationIcon";
import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useDeleteNotificationMutation } from "../../redux/features/users/usersApi";
import toast from "react-hot-toast";
export function NotificationCard({ notification }) {
  const navigate = useNavigate();
  const role = useAppSelector((state) => state.auth.user)?.role.toLowerCase();

  const [deleteNotification, { isLoading }] = useDeleteNotificationMutation();

  const handleNavigate = function () {
    if (notification.type === "REQUEST") {
      navigate(`/${role}/pending-requests`);
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    try {
      await deleteNotification(notification.id).unwrap();
      toast.success("Notification Deleted Successfully");
    } catch (err) {
      toast.error("Delete failed", err);
      console.error("Delete failed", err);
    }
  };
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl p-4 border cursor-pointer ${
        !notification.read ? "ring-2 ring-blue-600/20" : ""
      }`}
      onClick={handleNavigate}
    >
      <div className="flex gap-4">
        <div className="p-2 rounded-lg shrink-0">
          <NotificationIcon type={notification.type} />
        </div>

        <div className="flex-1">
          <div className="flex justify-between gap-2 mb-1">
            <h3 className="text-sm text-gray-900 dark:text-white">
              {notification.title}
            </h3>

            {!notification.read && (
              <Badge className="bg-blue-600 text-xs h-min">New</Badge>
            )}

            <button
              onClick={handleDelete}
              disabled={isLoading}
              className="text-gray-400 hover:text-red-600 transition-colors"
              aria-label="Delete notification"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            {notification.message}
          </p>

          <p className="text-xs text-gray-400">{notification.time}</p>
        </div>
      </div>
    </div>
  );
}
