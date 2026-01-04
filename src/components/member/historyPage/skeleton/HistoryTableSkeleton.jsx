export function HistoryTableSkeleton({ rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="animate-pulse">
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-14 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </td>

          <td className="px-6 py-4">
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </td>
        </tr>
      ))}
    </>
  );
}
