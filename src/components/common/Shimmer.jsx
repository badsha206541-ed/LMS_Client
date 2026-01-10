function BooksTableSkeleton({ rows = 5, cols = 7 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="animate-pulse">
          {Array.from({ length: cols }).map((__, j) => (
            <td key={j} className="px-6 py-4">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export default BooksTableSkeleton;

export function BooksMobileSkeleton() {
  return (
    <div className="md:hidden space-y-4 p-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-xl border p-4 animate-pulse"
        >
          {/* Title + menu */}
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-3 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
            <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-md" />
          </div>

          {/* Badges */}
          <div className="flex gap-2 mt-3">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
            <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
