import { useState } from "react";
import {
  Search,
  Plus,
  Filter,
  MoreVertical,
  Edit,
  Eye,
  Trash2,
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

export function ManageBooks() {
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
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 dark:text-white mb-1">Books</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Manage your library collection
          </p>
        </div>

        <Button
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setShowAddDialog(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Book
        </Button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border">
        <div className="p-6 border-b">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by title, author, or ISBN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Button
              variant="outline"
              className="relative"
              onClick={() => setShowFilterDialog(true)}
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
              {activeFilterCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 text-xs bg-blue-600 text-white rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b">
              <tr>
                {[
                  "Title",
                  "Author",
                  "ISBN",
                  "Category",
                  "Status",
                  "Copies",
                  "Actions",
                ].map((h) => (
                  <th key={h} className="px-6 py-3 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y">
              {isLoading ? (
                <BooksTableSkeleton rows={6} cols={7} />
              ) : (
                filteredBooks.map((book) => (
                  <tr
                    key={book.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4">{book.title}</td>
                    <td className="px-6 py-4">{book.author}</td>
                    <td className="px-6 py-4">{book.isbn}</td>

                    <td className="px-6 py-4">
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                      >
                        {book.genre}
                      </Badge>
                    </td>

                    <td className="px-6 py-4">
                      <Badge
                        className={
                          book.availableCopies > 0
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                        }
                      >
                        {book.availableCopies > 0 ? "Available" : "Borrowed"}
                      </Badge>
                    </td>

                    <td className="px-6 py-4">{book.totalCopies}</td>

                    <td className="px-6 py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleViewDetails(book)}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </DropdownMenuItem>

                          <DropdownMenuItem onClick={() => handleEdit(book)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleDeleteBook(book.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dialogs */}
      <AddBookDialog open={showAddDialog} onOpenChange={setShowAddDialog} />

      <EditBookDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        book={selectedBook}
      />

      <BookDetailsDialog
        open={showDetailsDialog}
        onOpenChange={setShowDetailsDialog}
        book={selectedBook}
        userRole="admin"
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
