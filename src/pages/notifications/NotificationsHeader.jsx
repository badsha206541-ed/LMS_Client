import { Button } from "../../components/ui/Button";
import { CheckCheck, Trash2, Loader2 } from "lucide-react"; // Optional: adding icons for better UX

export function NotificationsHeader({
  onMarkAll,
  isMarking,
  onDeleteAll,
  isDeleting,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-4 border-b border-gray-100 dark:border-gray-800">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Notifications
        </h1>
        <p className="text-sm text-muted-foreground text-gray-500 dark:text-gray-400">
          Stay updated with library activities
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Clear All Button - Secondary/Destructive Style */}
        <Button
          variant="outline"
          disabled={isDeleting || isMarking}
          onClick={onDeleteAll}
          className="text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          {isDeleting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="mr-2 h-4 w-4" />
          )}
          {isDeleting ? "Clearing..." : "Clear all"}
        </Button>

        {/* Mark as Read Button - Primary Style */}
        <Button
          variant="outline"
          disabled={isMarking || isDeleting}
          onClick={() => onMarkAll()}
          className="shadow-sm active:scale-95 transition-all"
        >
          {isMarking ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <CheckCheck className="mr-2 h-4 w-4 text-blue-500" />
          )}
          {isMarking ? "Marking..." : "Mark all as read"}
        </Button>
      </div>
    </div>
  );
}
