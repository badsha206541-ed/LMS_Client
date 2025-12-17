import {
  BookOpen,
  Clock,
  CheckCircle,
  TrendingUp,
  Search,
  Bell,
} from "lucide-react";
import { Input } from "../ui/Input";
import { Avatar, AvatarFallback } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
// Image Fallback
import { useAppSelector } from "../../redux/hooks";
import {
  useGetMemberStatsQuery,
  useGetCurrentlyBorrowedQuery,
  useGetRecommendedBooksQuery,
} from "../../redux/features/dashboard/dashboardApi";
const currentlyBorrowed = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    dueDate: "2025-11-25",
    daysLeft: 8,
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    dueDate: "2025-11-22",
    daysLeft: 5,
  },
];

const recommendedBooks = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
  },
  {
    id: 2,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
  },
  { id: 3, title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fantasy" },
  {
    id: 4,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    category: "Fiction",
  },
];

export function MemberHome() {
  const user = useAppSelector((state) => state.auth.user);
  const { data } = useGetMemberStatsQuery(user?.userId);
  const { data: currentlyBorrowed = [] } = useGetCurrentlyBorrowedQuery(
    user?.userId
  );

  const { data: recommendedBooks = [] } = useGetRecommendedBooksQuery(
    user?.userId
  );
  const name = user?.name || "User";
  const avatarName = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">
            Welcome back, {name}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Discover your next great read
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search books..."
              className="pl-10 w-64 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            />
          </div>

          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>

          <Avatar>
            <AvatarFallback className="bg-purple-600 text-white">
              {avatarName}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg grid place-content-center">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Currently Borrowed
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">
            {data?.currentlyBorrowed} books
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg grid place-content-center">
              <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">Due Soon</span>
          </div>
          <p className="text-gray-900 dark:text-white">{data?.dueSoon} books</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg grid place-content-center">
              <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">Books Read</span>
          </div>
          <p className="text-gray-900 dark:text-white">
            {data?.booksRead} books
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg grid place-content-center">
              <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="text-gray-500 dark:text-gray-400">
              Reading Streak
            </span>
          </div>
          <p className="text-gray-900 dark:text-white">12 days</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Borrowed */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">
              Currently Borrowed
            </h3>
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              View all
            </button>
          </div>

          <div className="space-y-4">
            {currentlyBorrowed.map((book) => (
              <div
                key={book.bookId}
                className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-gray-900 dark:text-white mb-1">
                      {book.title}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                      {book.author}
                    </p>
                  </div>

                  <Badge
                    variant="secondary"
                    className={
                      book.daysLeft <= 7
                        ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                        : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                    }
                  >
                    {book.daysLeft} days left
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Due: {book.dueDate}
                  </span>
                  <Button size="sm" variant="outline">
                    Renew
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">
              Recommended for You
            </h3>
            <button className="text-blue-600 dark:text-blue-400 hover:underline">
              See more
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {recommendedBooks.map((book) => (
              <div
                key={book.id}
                className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
              >
                <div className="aspect-[2/3] bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-3 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>

                <p className="text-gray-900 dark:text-white mb-1 line-clamp-2">
                  {book.title}
                </p>
                <p className="text-gray-500 dark:text-gray-400 mb-2">
                  {book.author}
                </p>

                <Badge
                  variant="secondary"
                  className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                >
                  {book.genre}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
