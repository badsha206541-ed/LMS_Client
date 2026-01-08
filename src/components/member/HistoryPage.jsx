import { BookOpen } from "lucide-react";
import { Badge } from "../ui/Badge";
import { useAppSelector } from "../../redux/hooks";
import { useBorrowedHistoryQuery } from "../../redux/features/books/booksApi";
import { HistoryCardSkeleton } from "./historyPage/skeleton/HistoryPageSkeleton";
import { HistoryTableSkeleton } from "./historyPage/skeleton/HistoryTableSkeleton";
import { useNormalizeResponse } from "../../customHooks/useNormalizeResponse";
export function HistoryPage() {
  const user = useAppSelector((state) => state.auth.user);
  const { data = [], isLoading } = useBorrowedHistoryQuery(
    user?.userId
  );

const borrowedHistory = useNormalizeResponse(data);

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white mb-1">
          Borrowing History
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
          Your reading journey
        </p>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
            <tr>
              {["Book", "Author", "Borrowed", "Returned", "Status"].map(
                (head) => (
                  <th
                    key={head}
                    className="px-6 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {isLoading && <HistoryTableSkeleton />}
            {!isLoading &&
              borrowedHistory.map((record) => (
                <tr
                  key={record.transactionId}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-gray-900 dark:text-white">
                        {record.title}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {record.author}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {record.borrowedAt}
                  </td>

                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {record.returnedAt || "Return Pending"}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={record.status} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="lg:hidden space-y-4">
        {isLoading && <HistoryCardSkeleton />}
        {!isLoading &&
          borrowedHistory.map((record) => (
            <div
              key={record.transactionId}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex gap-4">
                <div className="w-16 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-gray-900 dark:text-white text-sm font-medium mb-1">
                    {record.title}
                  </h3>

                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                    {record.author}
                  </p>

                  <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                      <span>Borrowed</span>
                      <span>{record.borrowedAt}</span>
                    </div>

                    <div className="flex justify-between">
                      <span>Returned</span>
                      <span>{record.returnedAt || "Pending"}</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <StatusBadge status={record.status} />
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Empty State */}
      {!isLoading && borrowedHistory.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 sm:p-12 border border-gray-200 dark:border-gray-700 text-center mt-8">
          <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 dark:text-white mb-2">
            No borrowing history
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Your borrowed books will appear here
          </p>
        </div>
      )}
    </div>
  );
}

/* ================= STATUS BADGE ================= */
function StatusBadge({ status }) {
  return (
    <Badge
      variant="secondary"
      className={
        status === "RETURNED"
          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
          : status === "BORROWED"
          ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
          : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
      }
    >
      {status}
    </Badge>
  );
}
