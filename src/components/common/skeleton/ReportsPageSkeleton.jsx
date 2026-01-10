/* ReportsSkeleton.tsx */

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-xl border p-4 animate-pulse"
        >
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded mb-3" />
          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ))}
    </div>
  );
}

/* ---------------- Desktop Table Skeleton ---------------- */

export function ReportsTableSkeleton({ rows = 6, cols = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="animate-pulse">
          {Array.from({ length: cols }).map((__, j) => (
            <td key={j} className="px-6 py-4">
              <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/* ---------------- Mobile Card Skeleton ---------------- */

export function ReportsMobileSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-xl border p-4 animate-pulse"
        >
          <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
          <div className="h-3 w-1/2 bg-gray-200 dark:bg-gray-700 rounded mb-4" />

          <div className="flex gap-2">
            <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Main Reports Page Skeleton ---------------- */

export default function ReportsPageSkeleton() {
  return (
    <div className="md:p-8 p-4 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Page title */}
      <div className="mb-6 animate-pulse">
        <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
        <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>

      {/* Stats */}
      <StatsSkeleton />

      {/* Desktop Table */}
      <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl border overflow-hidden">
        <table className="w-full">
          <tbody>
            <ReportsTableSkeleton />
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden mt-4">
        <ReportsMobileSkeleton />
      </div>
    </div>
  );
}
