import { useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { BookDetailsDialog } from "../../pages/BookDetailsDialog";
import { useAppSelector } from "../../redux/hooks";
import { useMyBooksQuery } from "../../redux/features/books/booksApi";

export function MyBooksPage() {
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const user = useAppSelector((state) => state.auth?.user);
  const { data: myBooks = [] } = useMyBooksQuery(user?.userId);

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsDialog(true);
  };

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">My Books</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Books you currently have
        </p>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 gap-6">
        {myBooks.length <= 0 ? (
          <h1>No Books are there</h1>
        ) : (
          myBooks.length > 0 &&
          myBooks.map((book) => (
            <div
              key={book.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors"
            >
              <div className="flex gap-6">
                <div className="w-32 h-48 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-gray-900 dark:text-white mb-2">
                    {book.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {book.author}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Borrowed:</span>
                      <span>{book.borrowedAt}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Due date:</span>
                      <span>{book.dueDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <Badge
                      variant="secondary"
                      className={
                        book.daysLeft <= 5
                          ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                          : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      }
                    >
                      {book.daysLeft} days left
                    </Badge>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-90 disabled:cursor-not-allowed disabled:pointer-events-auto
                      disabled:bg-white disabled:border disabled:border-black disabled:text-black text-white rounded-md px-4 py-2"
                      disabled={book.dueStatus === "RENEWED"}
                    >
                      {book.dueStatus === "RENEWED" ? "Renewed" : "Renew"}
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1
             bg-green-600 hover:bg-green-700
             hover:text-white
             dark:bg-green-400 dark:hover:bg-green-500
             border-gray-200 dark:border-gray-700
             text-white dark:text-gray-900"
                      onClick={() => handleViewDetails(book)}
                    >
                      Return
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Empty State */}
      {myBooks.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-12 border border-gray-200 dark:border-gray-700 transition-colors text-center">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-gray-900 dark:text-white mb-2">
            No books borrowed
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Start exploring our collection
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Browse Books
          </Button>
        </div>
      )}

      {/* Details Dialog */}
      <BookDetailsDialog
        open={showDetailsDialog}
        onOpenChange={setShowDetailsDialog}
        book={selectedBook}
        userRole="member"
      />
    </div>
  );
}
