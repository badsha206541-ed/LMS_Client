import { BookOpen, Users, Clock, CheckCircle } from "lucide-react";

function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gray-300 dark:bg-gray-700" />
            <div className="h-4 w-28 bg-gray-300 dark:bg-gray-700 rounded" />
          </div>

          <div className="h-7 w-16 bg-gray-200 dark:bg-gray-600 rounded mt-3" />
        </div>
      ))}
    </div>
  );
}

export function Stats({ stats, isLoading, isError }) {
  const cards = [
    {
      label: "Today Issued",
      value: stats?.todayIssued || 0,
      icon: BookOpen,
      bg: "bg-blue-100 dark:bg-blue-900/30",
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "Today Returned",
      value: stats?.todayReturned || 0,
      icon: CheckCircle,
      bg: "bg-green-100 dark:bg-green-900/30",
      color: "text-green-600 dark:text-green-400",
    },
    {
      label: "Due Today",
      value: stats?.dueToday || 0,
      icon: Clock,
      bg: "bg-orange-100 dark:bg-orange-900/30",
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      label: "Active Members",
      value: stats?.activeMembers || 0,
      icon: Users,
      bg: "bg-cyan-100 dark:bg-cyan-900/30",
      color: "text-cyan-600 dark:text-cyan-400",
    },
  ];

  return (
    <>
      {isLoading && <StatsSkeleton />}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {isError && !isLoading && (
          <p className="text-sm text-red-600 dark:text-red-400">
            Failed to load statistics
          </p>
        )}
        {!isLoading &&
          !isError &&
          cards.map(({ label, value, icon: Icon, bg, color }) => (
            <div
              key={label}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`w-10 h-10 p-2 rounded-lg flex items-center justify-center ${bg}`}
                >
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <span className="text-gray-500 dark:text-gray-400">
                  {label}
                </span>
              </div>
              <p className="text-xl sm:text-2xl px-2 sm:text-left text-center font-semibold text-gray-900 dark:text-white">
                {value}
              </p>
            </div>
          ))}
      </div>
    </>
  );
}
