export function PendingRequestsSkeleton() {
  return (
    <tbody className="divide-y divide-gray-200 dark:divide-gray-700 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <tr key={i}>
          <td className="px-6 py-4">
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
          </td>

          <td className="px-6 py-4 space-y-2">
            <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4 space-y-2">
            <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-3 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          </td>

          <td className="px-6 py-4">
            <div className="flex gap-2">
              <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  );
}
