import {
  BookOpen,
  Clock,
  CheckCircle,
  TrendingUp,
  Search,
  Bell,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  Input,
  Button,
  Badge,
} from "../../ui/index.js";
// Image Fallback
import { useAppSelector } from "../../../redux/hooks.js";
import useGreeting from "../../../customHooks/useGreeting.js";
import {
  useGetMemberStatsQuery,
  useGetCurrentlyBorrowedQuery,
  useGetRecommendedBooksQuery,
} from "../../../redux/features/dashboard/dashboardApi.js";
import { useRenewBooksMutation } from "../../../redux/features/books/booksApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useNotificationBadges } from "../../../customHooks/useUnreadNotifications.js";
import {
  BorrowedBookSkeleton,
  StatCardSkeleton,
  RecommendedBookSkeleton,
  HeaderSkeleton,
} from "./skeletons/index.js";
import { useNormalizeResponse } from "../../../customHooks/useNormalizeResponse.js";
import toast from "react-hot-toast";
export function MemberHome() {
  const user = useAppSelector((state) => state.auth.user);
  const { data, isLoading: isMemberStatLoading } = useGetMemberStatsQuery(
    user?.userId
  );
  const [renewingBookId, setRenewingBookId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(2);
  const { notificationCount } = useNotificationBadges();
  const greeting = useGreeting()

  const {
    data: currentlyBorrowedBooks = [],
    isLoading: isCurrentlyBorrowedLoading,
    isError: isCurrentlyBorrowedError,
    refetch,
  } = useGetCurrentlyBorrowedQuery(user?.userId);
  const navigate = useNavigate();
  const [renewBooks, { isLoading, isSuccess }] = useRenewBooksMutation();

  let { data: books = [], isLoading: isRecommendedBooksLoading } =
    useGetRecommendedBooksQuery(user?.userId);

  books = useNormalizeResponse(books);
  const hasUnread = notificationCount > 0;

  const currentlyBorrowedBooksSorted = [...currentlyBorrowedBooks].sort(
    (a, b) => {
      if (
        a.dueStatus !== "RETURN_REQUESTED" &&
        b.dueStatus === "RETURN_REQUESTED"
      )
        return -1;
      if (
        a.dueStatus === "RETURN_REQUESTED" &&
        b.dueStatus !== "RETURN_REQUESTED"
      )
        return 1;

      // Secondary: Sort by date (Due soonest at top)
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
  );

  const recommendedBooks = [...books].slice(0, visibleCount).reverse(); // latest first

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 2);
  };

  const name = user?.name || "User";
  const avatarName = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  const handleRenew = async (bookId) => {
    try {
      setRenewingBookId(bookId);
      await renewBooks({ userId: user.userId, bookId }).unwrap();
      refetch();
      toast.success("Book Renewed Successfully");
    } catch (err) {
      toast.error("Failed to Renew", err?.msg);
      console.error(err);
    } finally {
      setRenewingBookId(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">
           {greeting}, {name}!
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Discover your next great read
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            className="p-2 sm:p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            onClick={() => navigate("/member/notifications")}
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />

            {hasUnread && (
              <Badge className="relative -top-8 -right-3 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] bg-red-600 text-white rounded-full">
                {notificationCount}
              </Badge>
            )}
          </button>

          <Avatar
            onClick={() => navigate("/member/settings")}
            className="cursor-pointer"
          >
            <AvatarFallback className="bg-purple-600 text-white hover:text-purple-600 hover:bg-white transition-colors">
              {avatarName}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {isMemberStatLoading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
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
                <span className="text-gray-500 dark:text-gray-400">
                  Due Soon
                </span>
              </div>
              <p className="text-gray-900 dark:text-white">
                {data?.dueSoon} books
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg grid place-content-center">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-gray-500 dark:text-gray-400">
                  Books Read
                </span>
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
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Borrowed */}
        <div className={`bg-white dark:bg-gray-800 rounded-xl p-6 border transition-colors ${currentlyBorrowedBooks.length === 0 ? 'h-fit': ''}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 dark:text-white">Due Soon Books</h3>
            <button
              className="text-blue-600 curs dark:text-blue-400 hover:underline"
              onClick={() => navigate("my-books")}
            >
              View all
            </button>
          </div>

          <div className="space-y-4">
            {!isCurrentlyBorrowedLoading && !isCurrentlyBorrowedError && currentlyBorrowedBooks.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          No Books Borrowed yet
        </p>
      )}
            {isCurrentlyBorrowedLoading &&
              Array.from({ length: 4 }).map((_, i) => (
                <BorrowedBookSkeleton key={i} />
              ))}
            {!isCurrentlyBorrowedLoading &&
              currentlyBorrowedBooksSorted?.slice(0, 3).map((book) => (
                <div
                  key={book.bookId}
                  className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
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

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-gray-500 dark:text-gray-400">
                      Due: {book.dueDate}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleRenew(book.bookId)}
                      disabled={
                        book.dueStatus === "RENEWED" ||
                        book.dueStatus === "RETURN_REQUESTED" ||
                        renewingBookId === book.bookId
                      }
                      className={
                        book.dueStatus === "RENEWED" ||
                        renewingBookId === book.bookId
                          ? "cursor-not-allowed opacity-60 pointer-events-auto"
                          : book.dueStatus === "RETURN_REQUESTED"
                          ? "cursor-pointer bg-amber-500 text-white hover:bg-amber-600 dark:bg-amber-400 dark:hover:bg-amber-400 dark:text-gray-900 border-amber-200"
                          : "cursor-pointer"
                      }
                    >
                      {renewingBookId === book.bookId
                        ? "Renewing..."
                        : book.dueStatus === "RENEWED"
                        ? "Renewed"
                        : book.dueStatus === "RETURN_REQUESTED"
                        ? "Return Requested"
                        : "Renew"}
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
            {visibleCount < books.length && (
              <button
                className="text-blue-600 dark:text-blue-400 hover:underline"
                onClick={handleViewMore}
              >
                View more
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {isRecommendedBooksLoading &&
              Array.from({ length: 2 }).map((_, i) => (
                <RecommendedBookSkeleton key={i} />
              ))}
            {!isRecommendedBooksLoading &&
              recommendedBooks.map((book) => (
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

// export function MemberHome() {
//   const user = useAppSelector((s) => s.auth.user);
//   const navigate = useNavigate();

//   const { data: stats, isLoading: statsLoading } = useGetMemberStatsQuery(
//     user?.userId
//   );

//   const { data: borrowed = [], isLoading: borrowedLoading } =
//     useGetCurrentlyBorrowedQuery(user?.userId);

//   const { data: books = [], isLoading: booksLoading } =
//     useGetRecommendedBooksQuery(user?.userId);

//   const { unreadCount, hasUnread } = useUnreadNotifications();

//   if (statsLoading) {
//     return (
//       <div className="p-8">
//         <HeaderSkeleton />
//         <StatsGrid loading />
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
//       <MemberHeader
//         name={user.name}
//         avatarName={user.name[0]}
//         hasUnread={hasUnread}
//         unreadCount={unreadCount}
//         onBell={() => navigate("/member/notifications")}
//         onAvatar={() => navigate("/member/settings")}
//       />

//       <StatsGrid
//         loading={statsLoading}
//         stats={[
//           { label: "Borrowed", value: stats.currentlyBorrowed },
//           { label: "Due Soon", value: stats.dueSoon },
//           { label: "Read", value: stats.booksRead },
//           { label: "Streak", value: "12 days" },
//         ]}
//       />

//       {/* Borrowed & Recommended sections follow same pattern */}
//     </div>
//   );
// }
