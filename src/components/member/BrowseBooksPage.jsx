import { useState, useEffect } from "react";
import { Search, Filter, BookOpen } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { BookDetailsDialog } from "../../pages/BookDetailsDialog";
import { BookFilterDialog } from "../../pages/BookFilterDialog";
import { showLoader, hideLoader } from "../../redux/features/alert/loaderSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { motion } from "framer-motion";
import {
  useSearchBooksQuery,
  useFilterBooksByGenreQuery,
  useBorrowBookMutation,
  useGetAllBooksMemberQuery,
} from "../../redux/features/books/booksApi";
import toast from "react-hot-toast";

export function BrowseBooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [borrowBook] = useBorrowBookMutation();
  const [borrowingBookId, setBorrowingBookId] = useState(null);

  const [filters, setFilters] = useState({
    genres: [],
    statuses: [],
  });
  const normalizeBooks = (data) => {
    return Array.isArray(data) ? data : [];
  };
  const normalizedSearch = searchQuery.trim();
  const hasSearch = normalizedSearch.length > 0;
  const hasGenre = filters.genres.length > 0;

  const searchResult = useSearchBooksQuery(normalizedSearch, {
    skip: !hasSearch,
  });

  const genreResult = useFilterBooksByGenreQuery(filters.genres.join(","), {
    skip: hasSearch || !hasGenre,
  });

  const allBooksResult = useGetAllBooksMemberQuery(user.userId, {
    skip: !user?.userId || hasSearch || hasGenre,
  });

  let books = [];

  const isAnyLoading =
    searchResult.isFetching ||
    genreResult.isFetching ||
    allBooksResult.isFetching ||
    allBooksResult.isLoading;
    allBooksResult.isFetching ||
    allBooksResult.isLoading;

  useEffect(() => {
    if (isAnyLoading) {
      dispatch(showLoader());
    } else {
      dispatch(hideLoader());
    }
  }, [isAnyLoading, dispatch]);

  if (hasSearch) {
    books = normalizeBooks(searchResult.data);
  } else if (hasGenre) {
    books = normalizeBooks(genreResult.data);
  } else {
    books = normalizeBooks(allBooksResult.data);
  }

  const filteredBooks = books.filter((book) => {
    if (filters.statuses.length === 0) return true;

    const bookStatus = book.availableCopies > 0 ? "Available" : "Borrowed";
    console.log(filters.statuses);

    return filters.statuses.includes(bookStatus);
  });

  const activeFilterCount = filters.genres.length + filters.statuses.length;

  /* ---------------- HANDLERS ---------------- */

  const handleApplyFilter = (newFilters) => {
    setSearchQuery("");
    setFilters(newFilters);
  };

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsDialog(true);
  };

  const handleBorrow = async (book) => {
    if (!user?.userId) return;

    try {
      setBorrowingBookId(book.id);
      await borrowBook({
        userId: user.userId,
        bookId: book.id,
      }).unwrap();
      toast.success(
        `A Request to borrow "${book.title}" has been send successfully`
      );
      setShowDetailsDialog(false);
    } catch (error) {
      toast.error("Borrow failed:", error);
    } finally {
      setBorrowingBookId(null);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-lg sm:text-xl lg:text-2xl text-gray-900 dark:text-white mb-1">
            Browse Books
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Explore our collection
          </p>
        </motion.div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-gray-800 w-full"
          />
        </div>

        <Button
          variant="outline"
          className="relative w-full sm:w-auto"
          onClick={() => setShowFilterDialog(true)}
        >
          <Filter className="w-4 h-4 mr-2" />
          Filter
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* {isLoading && (
        <p className="text-gray-500">Loading books...</p>
      )} */}

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center col-span-full py-10">
          No books found.
        </p>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {filteredBooks.map((book) => {
            const isRequested = book.requestStatus === "REQUESTED";
            const isBorrowed = book.requestStatus === "BORROWED";
            return (
              <motion.div
                key={book.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700
                 hover:shadow-lg hover:scale-105 transition cursor-pointer flex flex-col"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 100, damping: 10 }}
                onClick={() =>
                  borrowingBookId ? null : handleViewDetails(book)
                }
              >
                <div
                  className="hidden sm:flex
    sm:max-h-48 lg:max-h-none
    aspect-[2/3]
    overflow-hidden
    bg-gradient-to-br from-blue-500 to-purple-600
    rounded-lg mb-4
    bg-gradient-to-br from-blue-500 to-purple-600
    rounded-lg mb-3 sm:mb-4
    flex items-center justify-center"
                >
                  <BookOpen className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                </div>

                <Badge className="mb-2">{book.genre}</Badge>

                <h3 className="text-gray-900 dark:text-white mb-1 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  {book.author}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 my-3">
                  <span className="text-yellow-500">
                    ★ {(Math.random() * (5 - 3) + 3).toFixed(1)}
                  </span>
                  {isRequested && (
                    <Badge className="mb-2 bg-yellow-100 text-yellow-700">
                      Requested
                    </Badge>
                  )}

                  {isBorrowed && (
                    <Badge className="mb-2 bg-purple-100 text-purple-700">
                      Borrowed
                    </Badge>
                  )}
                  {!isRequested && !isBorrowed && (
                    <Badge
                      className={
                        book.availableCopies > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }
                    >
                      {book.availableCopies > 0 ? "Available" : "Not Available"}
                    </Badge>
                  )}
                </div>

                <Button
                  disabled={
                    isRequested ||
                    isBorrowed ||
                    book.availableCopies === 0 ||
                    borrowingBookId === book.id
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBorrow(book);
                  }}
                  className="
    w-full mt-auto
    bg-blue-600 hover:bg-blue-700
    disabled:bg-gray-200
    disabled:text-gray-500
    disabled:cursor-not-allowed
    disabled:pointer-events-auto
    disabled:opacity-70
  "
                >
                  {borrowingBookId === book.id
                    ? "Requesting..."
                    : isBorrowed
                    ? "Borrowed"
                    : isRequested
                    ? "Requested"
                    : book.availableCopies > 0
                    ? "Request"
                    : "Waitlist"}
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Dialogs */}
      <BookDetailsDialog
        open={showDetailsDialog}
        onOpenChange={setShowDetailsDialog}
        book={selectedBook}
        userRole="member"
        handleBorrow={handleBorrow}
        borrowingBookId={borrowingBookId}
      />

      <BookFilterDialog
        open={showFilterDialog}
        onOpenChange={setShowFilterDialog}
        onApplyFilter={handleApplyFilter}
        currentFilters={filters}
      />
    </div>
  );
}
