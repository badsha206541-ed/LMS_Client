import { BookOpen } from "lucide-react";
import { Badge } from "../../ui/Badge";

export function RecommendedBookCard({ book }) {
  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer transition-colors">
      <div className="aspect-[2/3] bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-3 flex items-center justify-center">
        <BookOpen className="w-8 h-8 text-white" />
      </div>

      <p className="text-gray-900 dark:text-white mb-1 line-clamp-2">
        {book.title}
      </p>
      <p className="text-gray-500 dark:text-gray-400 mb-2">{book.author}</p>

      <Badge
        variant="secondary"
        className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
      >
        {book.genre}
      </Badge>
    </div>
  );
}
