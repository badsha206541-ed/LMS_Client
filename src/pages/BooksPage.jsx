import { useState } from "react";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Edit,
  Eye,
  Trash2,
  Menu,
} from "lucide-react";

import {
  Button,
  Badge,
  Input,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui";

import { useGetAllBooksQuery } from "../redux/features/books/booksApi";
import { AddBookDialog } from "./AddBookDialog";
import { EditBookDialog } from "./EditBookDialog";
import { BookDetailsDialog } from "./BookDetailsDialog";
import { BookFilterDialog } from "./BookFilterDialog";
import { toast } from "sonner";
import BooksTableSkeleton from "../components/common/Shimmer";

export function BooksPage({ onMenuClick = () => {} }) {
  const { data: books = [], isLoading } = useGetAllBooksQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState("");

  const [filters, setFilters] = useState({
    categories: [],
    statuses: [],
  });

  const handleEdit = (book) => {
    setSelectedBook(book);
    setShowEditDialog(true);
  };

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsDialog(true);
  };

  const handleDeleteBook = (id) => {
    // 👉 replace with API delete mutation later
    toast.success("Book deleted successfully");
  };

  const handleApplyFilter = (newFilters) => {
    setFilters(newFilters);
  };

  /* ---------------- filtering ---------------- */

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesCategory =
      filters.categories.length === 0 ||
      filters.categories.includes(book.category);

    const matchesStatus =
      filters.statuses.length === 0 ||
      filters.statuses.includes(
        book.availableCopies > 0 ? "Available" : "Borrowed"
      );

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const activeFilterCount = filters.categories.length + filters.statuses.length;

  /* ---------------- UI ---------------- */

  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8">
        <div className="flex items-center gap-3">
          {onMenuClick && (
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          )}
          <div>
            <h1 className="text-gray-900 dark:text-white mb-1">Books</h1>
            <p className="text-gray-500 dark:text-gray-400">
              Manage your library collection
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowAddDialog(true)}
          className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Book
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
              />
            </div>
            <Button
              variant="outline"
              className="border-gray-200 dark:border-gray-700 relative w-full sm:w-auto"
              onClick={() => setShowFilterDialog(true)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  ISBN
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Copies
                </th>
                <th className="px-6 py-3 text-left text-gray-700 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredBooks.map((book) => (
                <tr
                  key={book.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4 text-gray-900 dark:text-white">
                    {book.title}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {book.author}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {book.isbn}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                    >
                      {book.category}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="secondary"
                      className={
                        book.status === "Available"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                      }
                    >
                      {book.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {book.copies}
                  </td>
                  <td className="px-6 py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-white dark:bg-gray-800"
                      >
                        <DropdownMenuItem
                          className="dark:hover:bg-gray-700"
                          onClick={() => handleViewDetails(book)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="dark:hover:bg-gray-700"
                          onClick={() => handleEdit(book)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600 dark:hover:bg-gray-700"
                          onClick={() => handleDeleteBook(book.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden divide-y divide-gray-200 dark:divide-gray-700">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-gray-900 dark:text-white truncate">
                    {book.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    {book.author}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="flex-shrink-0"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="bg-white dark:bg-gray-800"
                  >
                    <DropdownMenuItem
                      className="dark:hover:bg-gray-700"
                      onClick={() => handleViewDetails(book)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="dark:hover:bg-gray-700"
                      onClick={() => handleEdit(book)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-red-600 dark:hover:bg-gray-700"
                      onClick={() => handleDeleteBook(book.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                <Badge
                  variant="secondary"
                  className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                >
                  {book.category}
                </Badge>
                <Badge
                  variant="secondary"
                  className={
                    book.status === "Available"
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                  }
                >
                  {book.status}
                </Badge>
              </div>
              <div className="text-gray-600 dark:text-gray-400 space-y-1">
                <p>ISBN: {book.isbn}</p>
                <p>Copies: {book.copies}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
