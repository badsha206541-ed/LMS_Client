export function BorrowedBooksPageSkeleton() {
  return (
    <>
      {/* Desktop Skeleton (Table Row) */}
      <tr className="table-row animate-pulse">
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </td>

        <td className="px-6 py-4">
          <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-700" />
        </td>

        <td className="px-6 py-4">
          <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
        </td>

        <td className="px-6 py-4">
          <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
        </td>

        <td className="px-6 py-4">
          <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
        </td>

        <td className="px-6 py-4">
          <div className="h-8 w-28 rounded-md bg-gray-200 dark:bg-gray-700" />
        </td>
      </tr>
    </>
  );
}


export function BorrowedBooksPageSkeletonMobile(){
  return(
    <>   {/* Mobile Skeleton (Card) */}
      <div className="md:hidden animate-pulse space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-200 dark:border-gray-700 p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700" />
            </div>

            <div className="space-y-2 mb-3">
              <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-700" />
              <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700" />
            </div>

            <div className="flex items-center justify-between">
              <div className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-700" />
              <div className="h-8 w-24 rounded-md bg-gray-200 dark:bg-gray-700" />
            </div>
          </div>
        ))}
      </div>
      </>
  )
}
