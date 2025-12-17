import { BookOpen } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { useAppSelector } from '../../redux/hooks';
import { useBorrowedHistoryQuery } from '../../redux/features/books/booksApi';

const history = [
  {
    id: 1,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    borrowedDate: "2025-10-15",
    returnedDate: "2025-10-29",
    status: "Returned",
  },
  {
    id: 2,
    title: "Harry Potter",
    author: "J.K. Rowling",
    borrowedDate: "2025-09-20",
    returnedDate: "2025-10-04",
    status: "Returned",
  },
  {
    id: 3,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    borrowedDate: "2025-08-10",
    returnedDate: "2025-08-24",
    status: "Returned",
  },
  {
    id: 4,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    borrowedDate: "2025-07-05",
    returnedDate: "2025-07-22",
    status: "Returned Late",
  },
];

export function HistoryPage() {

  const user = useAppSelector((state) => state.auth.user);
  const {data: borrowedHistory = []} = useBorrowedHistoryQuery(user.userId);
  console.log(borrowedHistory);
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">
          Borrowing History
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Your reading journey</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                Book
              </th>
              <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                Author
              </th>
              <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                Borrowed
              </th>
              <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                Returned
              </th>
              <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {borrowedHistory.map((record) => (
              <tr key={record.transactionId} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-gray-900 dark:text-white">
                      {record.title}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.author}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.borrowedAt}</td>
                <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.returnedAt || 'Return Pending'}</td>
                <td className="px-6 py-4">
                  <Badge
                    variant="secondary"
                    className={
                      record.status === 'RETURNED'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : record.status === 'BORROWED'
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                        : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                    }
                  >
                    {record.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
