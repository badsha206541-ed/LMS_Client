import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { BookOpen, Calendar, Hash, Building, Clock, Star } from "lucide-react";
import useGetImage from "../utils/useGetImage";
import { ImageWithFallback } from "../components/common/SafeImage";
export function BookDetailsDialog({
  open,
  onOpenChange,
  book,
  userRole = "member",
  handleBorrow,
  borrowingBookId,
}) {
  if (!book) return null;
  const rating = +(Math.random() * (5 - 3) + 3).toFixed(1);
  const isRequesting = borrowingBookId === book.id;
  const { BookImage, isLoading } = useGetImage(book.id);

  return (
    <Dialog open={open} onOpenChange={isRequesting ? () => {} : onOpenChange}>
      <DialogContent
        className=" bg-white dark:bg-gray-800
    w-[95vw] max-w-2xl
    max-h-[90vh] overflow-y-auto
    rounded-xl"
      >
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Book Details
          </DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            <div
              className=" w-full sm:w-48
    h-48 sm:h-72 rounded-lg flex items-center justify-center flex-shrink-0"
            >
              <ImageWithFallback
                src={BookImage?.url}
                alt={book.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div className="flex-1">
              <h2 className="text-gray-900 dark:text-white mb-2">
                {book.title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                {book.author}
              </p>

              <div className="flex gap-2 mb-4">
                <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                  {book.genre}
                </Badge>

                <Badge
                  className={
                    book.availableCopies > 0
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                  }
                >
                  {book.status ||
                    (book.availableCopies > 0 ? "Available" : "Borrowed")}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 transition-transform duration-200
    hover:scale-125
    hover:drop-shadow-[0_0_6px_rgba(250,204,21,0.8)] ${
      rating >= i ? "fill-yellow-500 text-yellow-500" : "text-gray-300"
    }`}
                  />
                ))}
                <span className="ml-1 text-gray-600 dark:text-gray-400">
                  {rating}/5.0
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {book.isbn && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Hash className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">ISBN</p>
                    <p className="text-gray-900 dark:text-white">{book.isbn}</p>
                  </div>
                </div>
              )}

              {book.publisher && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Building className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Publisher
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {book.publisher}
                    </p>
                  </div>
                </div>
              )}

              {book.publishedYear && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Publish Year
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {book.publishedYear || "N/A"}
                    </p>
                  </div>
                </div>
              )}

              {book.availableCopies !== undefined &&
                book.availableCopies !== null && (
                  <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <BookOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">
                        Available Copies
                      </p>
                      <p className="text-gray-900 dark:text-white">
                        {book.availableCopies}
                      </p>
                    </div>
                  </div>
                )}

              {book.borrowedDate && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Borrowed Date
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {book.borrowedDate}
                    </p>
                  </div>
                </div>
              )}

              {book.dueDate && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Due Date</p>
                    <p className="text-gray-900 dark:text-white">
                      {book.dueDate}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {book.description && (
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400 mb-2">
                  Description
                </p>
                <p className="text-gray-900 dark:text-white">
                  {book.description}
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            {userRole === "member" &&
              book.availableCopies > 0 &&
              book.requestStatus === "NOT_REQUESTED" && (
                <Button
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-70"
                  onClick={() => handleBorrow(book)}
                  disabled={isRequesting}
                >
                  {isRequesting ? (
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 animate-spin" />
                      Requesting...
                    </span>
                  ) : (
                    "Request Book"
                  )}
                </Button>
              )}
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 border-gray-200 dark:border-gray-700"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
