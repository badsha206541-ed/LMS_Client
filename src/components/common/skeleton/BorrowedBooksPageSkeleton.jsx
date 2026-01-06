export function BorrowedBooksPageSkeleton() {
  return (
    <tr className="animate-pulse">
      {/* User */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700" />
          {/* Name */}
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
        </div>
      </td>

      {/* Book Name */}
      <td className="px-6 py-4">
        <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-700" />
      </td>

      {/* Borrow Date */}
      <td className="px-6 py-4">
        <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
      </td>

      {/* Due Date */}
      <td className="px-6 py-4">
        <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
      </td>

      {/* Status Badge */}
      <td className="px-6 py-4">
        <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
      </td>

      {/* Action Button */}
      <td className="px-6 py-4">
        <div className="h-8 w-28 rounded-md bg-gray-200 dark:bg-gray-700" />
      </td>
    </tr>
  );
}
