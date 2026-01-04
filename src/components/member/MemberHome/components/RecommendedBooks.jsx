import { RecommendedBookCard } from "./RecommendedBookCard";
import { RecommendedBookSkeleton } from "../skeletons/RecommendedBookSkeleton";

export function RecommendedBooks({ books, loading, canViewMore, onViewMore }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900 dark:text-white">Recommended for You</h3>
        {canViewMore && (
          <button
            className="text-blue-600 dark:text-blue-400 hover:underline"
            onClick={onViewMore}
          >
            View more
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <RecommendedBookSkeleton key={i} />
            ))
          : books.map((book) => (
              <RecommendedBookCard key={book.id} book={book} />
            ))}
      </div>
    </div>
  );
}
