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

import {
  useAddBookMutation,
  useGetAllBooksQuery,
  useUpdateBookMutation,
  useDeleteBookMutation,
} from "../redux/features/books/booksApi";
import { AddBookDialog } from "./AddBookDialog";
import { EditBookDialog } from "./EditBookDialog";
import { BookDetailsDialog } from "./BookDetailsDialog";
import { BookFilterDialog } from "./BookFilterDialog";
import toast from "react-hot-toast";
import BooksTableSkeleton, {
  BooksMobileSkeleton,
} from "../components/common/Shimmer";
export function BooksPage() {
  const { data: books = [], isLoading } = useGetAllBooksQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showFilterDialog, setShowFilterDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState("");
  const [updateBook] = useUpdateBookMutation();
  const [addBook, { isLoading: isAdding }] = useAddBookMutation();
  const [deleteBook, { isLoading: isBookDeleting }] = useDeleteBookMutation();
  const [showDeleteBookModel, setShowDeleteBookModel] = useState({
    status: false,
    id: "",
  });
  const [filters, setFilters] = useState({
    genres: [],
    statuses: [],
  });

  const handleEdit = (book) => {
    setSelectedBook(book);
    setShowEditDialog(true);
  };

  const handleEditBook = async (id, payload) => {
    try {
      const res = await updateBook({ id, data: payload }).unwrap();
      toast.success("Book updated successfully");
    } catch (err) {
      toast.error(err?.data?.error || "Failed to update book");
    }
  };

  const handleViewDetails = (book) => {
    setSelectedBook(book);
    setShowDetailsDialog(true);
  };

  const handleDeleteBook = async (id) => {
    try {
      const res = await deleteBook(id);
      toast.success("Book Deleted Successfully");
    } catch (error) {
      toast.error("Failed to delete Book, please try after some time");
    } finally {
      setShowDeleteBookModel({
        status: false,
        id: "",
      });
    }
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

    const matchesGenre =
      filters.genres.length === 0 || filters.genres.includes(book.genre);

    const matchesStatus =
      filters.statuses.length === 0 ||
      filters.statuses.includes(
        book.availableCopies > 0 ? "Available" : "Borrowed"
      );

    return matchesSearch && matchesGenre && matchesStatus;
  });

  const activeFilterCount = filters.genres.length + filters.statuses.length;

  const handleAddBook = async (formDataValues) => {
    try {
      const payload = {
        title: formDataValues.title,
        author: formDataValues.author,
        isbn: formDataValues.isbn,
        genre: formDataValues.genre,
        publisher: formDataValues.publisher,
        publishedYear: Number(formDataValues.publishYear),
        totalCopies: Number(formDataValues.totalCopies),
      };

      const formData = new FormData();

      formData.append(
        "data",
        new Blob([JSON.stringify(payload)], {
          type: "application/json",
        })
      );

      await addBook(formData).unwrap();
      toast.success("Book added successfully");
    } catch (err) {
      toast.error(err?.data?.error || "Failed to add book");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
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
          <div className="flex flex-col sm:flex-row gap-3">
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
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900/50 border-b">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3 hidden lg:table-cell">Author</th>
                <th className="px-6 py-3 hidden xl:table-cell">ISBN</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 hidden lg:table-cell">Copies</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {isLoading ? (
                <BooksTableSkeleton rows={8} cols={7} />
              ) : (
                filteredBooks.map((book) => (
                  <tr
                    key={book.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <td className="px-6 py-4 hidden lg:table-cell">
                      {book.title}
                    </td>
                    <td className="px-6 py-4">{book.author}</td>
                    <td className="px-6 py-4 hidden xl:table-cell">
                      {book.isbn}
                    </td>

                    <td className="px-6 py-4">
                      <Badge className="bg-blue-100 text-blue-700">
                        {book.genre}
                      </Badge>
                    </td>

                    <td className="px-6 py-4">
                      <Badge
                        className={
                          book.availableCopies > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      >
                        {book.availableCopies > 0 ? "Available" : "Borrowed"}
                      </Badge>
                    </td>

                    <td className="px-6 py-4 hidden lg:table-cell">
                      {book.totalCopies}
                    </td>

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
                            onClick={() =>
                              setShowDeleteBookModel({
                                status: true,
                                id: book.id,
                              })
                            }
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
          {!isLoading && filteredBooks.length === 0 && (
            <div className="text-gray-500 dark:text-gray-400 text-center m-2">
              No Books found
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {isLoading ? (
            <BooksMobileSkeleton />
          ) : !isLoading && filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-white dark:bg-gray-800 rounded-xl border p-4 shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {book.title}
                    </h3>
                    <p className="text-sm text-gray-500">{book.author}</p>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleViewDetails(book)}>
                        <Eye className="w-4 h-4 mr-2" /> View
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEdit(book)}>
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() =>
                          setShowDeleteBookModel({ status: true, id: book.id })
                        }
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex gap-2 mt-3 flex-wrap">
                  <Badge className="bg-blue-100 text-blue-700">
                    {book.genre}
                  </Badge>

                  <Badge
                    className={
                      book.availableCopies > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }
                  >
                    {book.availableCopies > 0 ? "Available" : "Borrowed"}
                  </Badge>
                </div>
              </div>
            ))
          ) : (
            <div className="text-gray-500 dark:text-gray-400 text-center m-2">
              No Books found
            </div>
          )}
        </div>
      </div>

      {showDeleteBookModel.status && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Confirm Delete
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              Are you sure you want to Delete the book?
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() =>
                  setShowDeleteBookModel({
                    status: false,
                    id: "",
                  })
                }
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={() => handleDeleteBook(showDeleteBookModel.id)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dialogs */}
      <AddBookDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAddBook={handleAddBook}
      />

      <EditBookDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        book={selectedBook}
        onEditBook={handleEditBook}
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
