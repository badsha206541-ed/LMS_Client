import { Button } from "../../components/ui/Button";

export function NotificationsHeader({ onMarkAll, isMarking }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white">
          Notifications
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Stay updated with library activities
        </p>
      </div>

      <Button variant="outline" disabled={isMarking} onClick={onMarkAll}>
        {isMarking ? "Marking..." : "Mark all as read"}
      </Button>
    </div>
  );
}
