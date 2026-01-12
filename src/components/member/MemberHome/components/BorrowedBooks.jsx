import { BorrowedBookCard } from "./BorrowedBookCard";
import { BorrowedBookSkeleton } from "../skeletons/BorrowedBookSkeleton";

export function BorrowedBooks({
  books,
  loading,
  onRenew,
  renewingBookId,
  onViewAll,
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900 dark:text-white">Due Soon Books</h3>
        <button
          className="text-blue-600 dark:text-blue-400 hover:underline"
          onClick={onViewAll}
        >
          View all
        </button>
      </div>

      <div className="space-y-4">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <BorrowedBookSkeleton key={i} />
            ))
          : books.map((book) => (
              <BorrowedBookCard
                key={book.bookId}
                book={book}
                onRenew={onRenew}
                renewingBookId={renewingBookId}
              />
            ))}
      </div>
    </div>
  );
}
