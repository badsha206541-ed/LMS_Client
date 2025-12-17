import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { BookOpen, Calendar, Hash, Building, Clock } from "lucide-react";

export function BookDetailsDialog({
  open,
  onOpenChange,
  book,
  userRole = "member",
}) {
  if (!book) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white dark:bg-gray-800 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">
            Book Details
          </DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <div className="flex gap-6 mb-6">
            <div className="w-48 h-72 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-16 h-16 text-white" />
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
                  {book.category}
                </Badge>

                <Badge
                  className={
                    book.status === "Available" || book.available
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                  }
                >
                  {book.status || (book.available ? "Available" : "Borrowed")}
                </Badge>
              </div>

              {book.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★★★★★</span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {book.rating}/5.0
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <Hash className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400">ISBN</p>
                  <p className="text-gray-900 dark:text-white">{book.isbn}</p>
                </div>
              </div>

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

              {book.publishYear && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Publish Year
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {book.publishYear}
                    </p>
                  </div>
                </div>
              )}

              {book.copies !== undefined && book.copies !== null && (
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <BookOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      Available Copies
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {book.copies}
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
              (book.available || book.status === "Available") && (
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Request Book
                </Button>
              )}

            {userRole === "member" && book.borrowedDate && (
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                Renew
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
