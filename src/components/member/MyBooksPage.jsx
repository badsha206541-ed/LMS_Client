import { useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { useAppSelector } from "../../redux/hooks";
import toast from "react-hot-toast";
import {
  useMyBooksQuery,
  useReturnBookMutation,
} from "../../redux/features/books/booksApi";
import { MyBooksSkeletonCard } from "./MyBooksPage/skeleton/MyBooksPageSkeleton";
import { useNormalizeResponse } from "../../customHooks/useNormalizeResponse";
import { useAppNavigate } from "../../redux/hooks";
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export function MyBooksPage() {
  const navigate = useAppNavigate();
  const user = useAppSelector((state) => state.auth?.user);
  const { data = [], isLoading: isMyBooksLoading } = useMyBooksQuery(
    user?.userId
  );

  const myBooks = useNormalizeResponse(data);

  const [returnBook, { isLoading: isReturning }] = useReturnBookMutation();

  const handleReturn = async (book) => {
    try {
      await returnBook({
        userId: user.userId,
        bookId: book.bookId,
      }).unwrap();
      toast.success(
        `A returned request has been sent succeddfully for "${book.title}"`
      );
    } catch (err) {
      toast.error("Failed to return the book. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl lg:text-2xl text-gray-900 dark:text-white">
          My Books
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Books you currently have
        </p>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {isMyBooksLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <MyBooksSkeletonCard key={i} />
          ))}
        {!isMyBooksLoading &&
          myBooks.map((book) => (
            <div
              key={book.transactionId}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                {/* Cover */}
                <div className="w-full sm:w-32 h-40 sm:h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-gray-900 dark:text-white mb-1 line-clamp-2 min-h-[3rem]">
                    {book.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {book.author}
                  </p>

                  {/* Dates */}
                  <div className="space-y-2 mb-4 text-gray-600 dark:text-gray-400">
                    <div className="flex justify-between">
                      <span>Borrowed:</span>
                      <span>{formatDate(book.borrowedAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Due date:</span>
                      <span>{formatDate(book.dueDate)}</span>
                    </div>
                  </div>

                  {/* Days left */}
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <Badge
                      className={
                        book.daysLeft <= 5
                          ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                          : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      }
                    >
                      {book.daysLeft} days left
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                    {/* Renew */}
                    {book.dueStatus !== "RENEWED" &&
                      book.dueStatus !== "RETURN_REQUESTED" && (
                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                          Renew
                        </Button>
                      )}

                    {/* Return */}
                    {book.dueStatus === "RETURN_REQUESTED" ? (
                      <Badge className="flex-1 bg-amber-500 text-white text-center py-2">
                        Return Requested
                      </Badge>
                    ) : (
                      <Button
                        variant="outline"
                        disabled={isReturning}
                        className="flex-1 bg-green-600 hover:bg-green-700 dark:bg-green-400 dark:hover:bg-green-500 text-white dark:text-gray-900 border-gray-200 dark:border-gray-700 disabled:opacity-60"
                        onClick={() => handleReturn(book)}
                      >
                        {isReturning ? "Returning..." : "Return"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Empty State */}
      {!isMyBooksLoading && myBooks.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-10 border border-gray-200 dark:border-gray-700 text-center mt-12">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 dark:text-white mb-2">
            No books borrowed
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Start exploring our collection
          </p>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => navigate("/member/browse")}
          >
            Browse Books
          </Button>
        </div>
      )}
    </div>
  );
}
