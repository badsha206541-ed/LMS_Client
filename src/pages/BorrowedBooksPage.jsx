import { Search, Filter } from 'lucide-react';
import { Input, Button, Badge, Avatar, AvatarFallback } from '../components/ui/index.js';

const borrowedBooks = [
  {
    id: 1,
    user: 'John Smith',
    book: 'The Great Gatsby',
    borrowDate: '2025-11-10',
    dueDate: '2025-11-24',
    status: 'Active',
  },
  {
    id: 2,
    user: 'Emma Johnson',
    book: '1984',
    borrowDate: '2025-11-08',
    dueDate: '2025-11-22',
    status: 'Active',
  },
  {
    id: 3,
    user: 'Michael Brown',
    book: 'Pride and Prejudice',
    borrowDate: '2025-11-05',
    dueDate: '2025-11-12',
    status: 'Overdue',
  },
  {
    id: 4,
    user: 'Sarah Davis',
    book: 'The Hobbit',
    borrowDate: '2025-11-12',
    dueDate: '2025-11-26',
    status: 'Active',
  },
  {
    id: 5,
    user: 'James Wilson',
    book: 'The Catcher in the Rye',
    borrowDate: '2025-11-01',
    dueDate: '2025-11-15',
    status: 'Returned',
  },
];

export function BorrowedBooksPage() {
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Borrowed Books</h1>
          <p className="text-gray-500 dark:text-gray-400">Track all borrowed books</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by user or book..."
                className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              />
            </div>
            <Button variant="outline" className="border-gray-200 dark:border-gray-700">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">User</th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">Book</th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">Borrow Date</th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">Due Date</th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">Status</th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {borrowedBooks.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                          {record.user.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-gray-900 dark:text-white">{record.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900 dark:text-white">{record.book}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.borrowDate}</td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{record.dueDate}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="secondary"
                      className={
                        record.status === 'Active'
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                          : record.status === 'Overdue'
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                      }
                    >
                      {record.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    {record.status === 'Active' && (
                      <Button size="sm" variant="outline" className="border-gray-200 dark:border-gray-700">
                        Mark Returned
                      </Button>
                    )}
                    {record.status === 'Overdue' && (
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        Send Reminder
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
