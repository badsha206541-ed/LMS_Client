import { Avatar, AvatarFallback } from "../../ui/Avatar";
import { Badge } from "../../ui/Badge";
function TodayActivitySkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex items-start justify-between gap-3 py-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
            <div className="space-y-2 min-w-0">
              <div className="h-4 w-24 sm:w-32 bg-gray-300 dark:bg-gray-700 rounded" />
              <div className="h-3 w-32 sm:w-44 bg-gray-200 dark:bg-gray-600 rounded" />
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="h-5 w-16 bg-gray-300 dark:bg-gray-700 rounded-full" />
            <div className="h-3 w-12 bg-gray-200 dark:bg-gray-600 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TodayActivity({ activities = [], isLoading, isError }) {
  const isEmpty = !isLoading && !isError && activities.length === 0;

  const showData = !isLoading && !isError && activities.length > 0;
  

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors">
      <h3 className="text-gray-900 dark:text-white mb-4">Today's Activity</h3>

      {/* Loading */}
      {isLoading && <TodayActivitySkeleton />}

      {/* Error */}
      {!isLoading && isError && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Failed to load activity
        </p>
      )}

      {/* Empty */}
      {isEmpty && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No activity yet today. New updates will appear here.
        </p>
      )}

      {/* Data */}
      {!isLoading &&
        !isError &&
        activities.map((activity) => (
         

          <div
            key={activity.transactionId}
            className="flex items-start justify-between gap-3 py-3 border-b border-gray-200 dark:border-gray-700 last:border-0"
          >
            
            {/* Left Section: Avatar + Text */}
            <div className="flex items-center gap-3 min-w-0">
              <Avatar className="shrink-0">
                <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                  {activity.memberName
                    ? activity.memberName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                    : "?"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-white truncate">
                  {activity.memberName}
                </p>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">
                  {activity.bookTitle}
                </p>
              </div>
            </div>

            {/* Right Section: Aligned Right on all devices */}
            <div className="flex flex-col items-end shrink-0 text-right space-y-1">
              <Badge
                variant="secondary"
                className={`whitespace-nowrap text-[10px] sm:text-xs font-semibold ${
                  activity?.Type?.toLowerCase() === "issue"
                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                    : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                }`}
              >
                {activity?.Type?.toLowerCase() === "issue" ? "Issued" : "Returned"}
              </Badge>

              <p className="text-[10px] sm:text-sm text-gray-400 dark:text-gray-500 whitespace-nowrap">
                {activity?.time}
              </p>
            </div>
          </div>
        ))}
    </div>
  );
}
