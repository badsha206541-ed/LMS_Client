export function MyBooksSkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Cover */}
        <div className="w-full sm:w-32 h-40 sm:h-48 bg-gray-200 dark:bg-gray-700 rounded-lg shrink-0" />

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* Title */}
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4" />

          {/* Dates */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            </div>
            <div className="flex justify-between">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
            </div>
          </div>

          {/* Days left */}
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-28 mb-4" />

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-2 mt-auto">
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded flex-1" />
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded flex-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
