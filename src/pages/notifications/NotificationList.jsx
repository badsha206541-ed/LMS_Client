import { NotificationCard } from "./NotificationCard";

export function NotificationList({ notifications }) {
  return (
    <div className="space-y-4">
      {notifications.map((n) => (
        <NotificationCard key={n.id} notification={n} />
      ))}
    </div>
  );
}
