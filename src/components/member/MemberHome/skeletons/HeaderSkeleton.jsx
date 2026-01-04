export function HeaderSkeleton() {
  return (
    <div className="flex justify-between items-center mb-8 animate-pulse">
      <div>
        <div className="w-48 h-5 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
        <div className="w-64 h-4 bg-gray-200 dark:bg-gray-600 rounded" />
      </div>

      <div className="flex gap-4">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-lg" />
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-full" />
      </div>
    </div>
  );
}
