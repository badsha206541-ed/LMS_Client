import { Search } from "lucide-react";
import {
  Input,
  Button,
  Badge,
  Avatar,
  AvatarFallback,
} from "../components/ui/index.js";
import {
  useGetAllUsersBorrowedBooksQuery,
  useMarkAsReturnMutation,
} from "../redux/features/books/booksApi.js";
import { useSendReminderToReturnMutation } from "../redux/features/dashboard/dashboardApi.js";
import {
  BorrowedBooksPageSkeleton,
  BorrowedBooksPageSkeletonMobile,
} from "../components/common/skeleton/BorrowedBooksPageSkeleton.jsx";
import { useAppDispatch } from "../redux/hooks.js";
import toast from "react-hot-toast";
import { useState } from "react";
import { showLoader, hideLoader } from "../redux/features/alert/loaderSlice.js";
import { useNormalizeResponse } from "../customHooks/useNormalizeResponse.js";

export function BorrowedBooksPage() {
  const { data = [], isLoading } = useGetAllUsersBorrowedBooksQuery();


  const books = useNormalizeResponse(data?.data);

  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState("");
  const [markAsReturn, { isLoading: isReturning }] = useMarkAsReturnMutation();
  const [selectedId, setSelectedId] = useState();

  const filteredBooks = books.filter((book) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      book.userName?.toLowerCase().includes(query) ||
      book.bookName?.toLowerCase().includes(query) ||
      book.status?.toLowerCase().includes(query)
    );
  });

  console.log(filteredBooks);
  

  const handleMarkAsReturn = async (e, transactionId) => {
    e.preventDefault();
    try {
      setSelectedId(transactionId);
      const res = await markAsReturn(transactionId).unwrap();
      toast.success("Book marked as Return Successfully");
    } catch (error) {
      console.log("Mark as Return failed, please try after some time");
    }
  };

  const [sendReminder] = useSendReminderToReturnMutation();

  const handleSendReminder = async (e, transactionId) => {
    dispatch(showLoader());
    e.preventDefault();

    try {
      const res = await sendReminder(transactionId).unwrap();
      toast.success(
        "A Reminder to return or Renew the Book has been send successfully"
      );
    } catch (error) {
      toast.error("Send Reminder failed, please try after some time");
    } finally {
      dispatch(hideLoader());
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Borrowed Books</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Track all borrowed books
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by user, title, status ..."
                className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  User
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Book
                </th>
                <th className="px-6 py-3 hidden lg:table-cell text-left text-gray-700 dark:text-gray-300">
                  Borrow Date
                </th>
                <th className="px-6 py-3 hidden xl:table-cell text-left text-gray-700 dark:text-gray-300">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {isLoading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <BorrowedBooksPageSkeleton key={i} />
                ))}
              {!isLoading &&
                filteredBooks?.map((record, ind) => (
                  <tr
                    key={ind}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                            {record.userName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-gray-900 dark:text-white">
                          {record.userName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white">
                      {record.bookName}
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell text-gray-600 dark:text-gray-400">
                      {record.borrowDate}
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell text-gray-600 dark:text-gray-400">
                      {record.dueDate}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="secondary"
                        className={
                          record.status === "Active"
                            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                            : record.status === "Overdue"
                            ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                            : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        }
                      >
                        {record.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      {record.status === "Active" && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-200 dark:border-gray-700"
                          onClick={(e) => handleMarkAsReturn(e, record?.id)}
                        >
                          {isReturning && selectedId == record?.id
                            ? "Returning..."
                            : "Mark Returned"}
                        </Button>
                      )}
                      {record.status === "Overdue" && (
                        <Button
                          size="sm"
                          className="bg-red-600 hover:bg-red-700"
                          onClick={(e) => handleSendReminder(e, record.id)}
                        >
                          Send Reminder
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4 space-y-4">
          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <BorrowedBooksPageSkeletonMobile key={i} />
            ))}

          {!isLoading &&
            filteredBooks.map((record) => (
              <div
                key={record.id}
                className="bg-white dark:bg-gray-700/20 rounded-xl border p-4 shadow-sm"
              >
                {/* User */}
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      {record.userName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {record.userName}
                    </p>
                    <p className="text-sm text-gray-500">{record.bookName}</p>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap gap-2 mt-3 text-sm flex-col">
                  <div>
                    <Badge
                      className={
                        record.status === "Active"
                          ? "bg-blue-100 text-blue-700"
                          : record.status === "Overdue"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }
                    >
                      {record.status}
                    </Badge>
                  </div>

                  <p className="text-gray-500">Borrowed: {record.borrowDate}</p>

                  <p className="text-gray-500">Due: {record.dueDate}</p>
                </div>

                {/* Actions */}
                <div className="mt-4">
                  {record.status === "Active" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full dark:bg-green-600"
                      onClick={(e) => handleMarkAsReturn(e, record.id)}
                    >
                      {isReturning && selectedId === record.id
                        ? "Returning..."
                        : "Mark Returned"}
                    </Button>
                  )}

                  {record.status === "Overdue" && (
                    <Button
                      size="sm"
                      className="w-full bg-red-600 hover:bg-red-700"
                      onClick={(e) => handleSendReminder(e, record.id)}
                    >
                      Send Reminder
                    </Button>
                  )}
                </div>
              </div>
            ))}
        </div>

        {!isLoading && filteredBooks.length === 0 && (
          <p className="text-center text-gray-500 py-6">No records found</p>
        )}
      </div>
    </div>
  );
}
