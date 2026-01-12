export function BorrowedBookSkeleton() {
  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg animate-pulse">
      <div className="flex justify-between mb-3">
        <div>
          <div className="w-40 h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
          <div className="w-28 h-3 bg-gray-200 dark:bg-gray-600 rounded" />
        </div>
        <div className="w-24 h-6 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
      <div className="flex justify-between">
        <div className="w-32 h-3 bg-gray-200 dark:bg-gray-600 rounded" />
        <div className="w-20 h-8 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
    </div>
  );
}
