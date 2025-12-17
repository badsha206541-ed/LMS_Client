import { useState } from "react";
import { Search, Filter, BookOpen } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { BookDetailsDialog } from "../../pages/BookDetailsDialog";
import { BookFilterDialog } from "../../pages/BookFilterDialog";
import { useGetAllBooksQuery } from '../../redux/features/books/booksApi';

const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    category: "Fiction",
    available: true,
    rating: 4.5,
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    category: "Fiction",
    available: false,
    rating: 4.7,
  },
  {
    id: 3,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    category: "Fiction",
    available: true,
    rating: 4.8,
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    isbn: "978-0-14-143951-8",
    category: "Romance",
    available: true,
    rating: 4.6,
  },
  {
    id: 5,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    isbn: "978-0-547-92822-7",
    category: "Fantasy",
    available: true,
    rating: 4.7,
  },
  {
    id: 6,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    isbn: "978-0-316-76948-0",
    category: "Fiction",
    available: false,
    rating: 4.3,
  },
  {
    id: 7,
    title: "Harry Potter",
    author: "J.K. Rowling",
    isbn: "978-0-439-70818-8",
    category: "Fantasy",
    available: true,
    rating: 4.9,
  },
  {
    id: 8,
    title: "Lord of the Rings",
    author: "J.R.R. Tolkien",
    isbn: "978-0-618-34625-9",
    category: "Fantasy",
    available: true,
    rating: 4.8,
  },
];

export function BrowseBooksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [filters, setFilters] = useState({ categories: [], statuses: [] });

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsDialog(true);
  };

  const handleApplyFilter = (newFilters) => {
    setFilters(newFilters);
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(book.category);

    const bookStatus = book.available ? "Available" : "Borrowed";
    const matchesStatus =
      filters.statuses.length === 0 || filters.statuses.includes(bookStatus);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const activeFilterCount = filters.categories.length + filters.statuses.length;

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Browse Books</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Explore our collection
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
          />
        </div>

        <Button
          variant="outline"
          className="border-gray-200 dark:border-gray-700 relative"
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

      {/* Books Grid */}
      <div className="grid grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-lg hover:scale-105 cursor-pointer"
            onClick={() => handleViewDetails(book)}
          >
            <div className="aspect-[2/3] bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>

            <div className="mb-2">
              <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 mb-2">
                {book.genre}
              </Badge>
              <h3 className="text-gray-900 dark:text-white mb-1 line-clamp-2">
                {book.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">{book.author}</p>
            </div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-600 dark:text-gray-400">{(Math.random() * (5 - 3) + 3).toFixed(1)}</span>
              </div>
              <Badge
                className={
                  book.availableCopies > 0
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }
              >
                {book.available ? "Available" : "Borrowed"}
              </Badge>
            </div>

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={book.availableCopies === 0}
            >
              {book.availableCopies > 0 ? 'Request' : 'Waitlist'}
            </Button>
          </div>
        ))}
      </div>

      {/* Dialogs */}
      <BookDetailsDialog
        open={showDetailsDialog}
        onOpenChange={setShowDetailsDialog}
        book={selectedBook}
        userRole="member"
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
