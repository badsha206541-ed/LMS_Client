export function StatCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-lg" />
        <div className="w-32 h-4 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
      <div className="w-20 h-6 bg-gray-300 dark:bg-gray-700 rounded" />
    </div>
  );
}
