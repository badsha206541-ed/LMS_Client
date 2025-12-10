import { useState } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useGetAllBooksQuery } from '../../redux/features/books/booksApi';

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', available: true, rating: 4.5 },
  { id: 2, title: '1984', author: 'George Orwell', category: 'Fiction', available: false, rating: 4.7 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', available: true, rating: 4.8 },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', available: true, rating: 4.6 },
  { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasy', available: true, rating: 4.7 },
  { id: 6, title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', available: false, rating: 4.3 },
  { id: 7, title: 'Harry Potter', author: 'J.K. Rowling', category: 'Fantasy', available: true, rating: 4.9 },
  { id: 8, title: 'Lord of the Rings', author: 'J.R.R. Tolkien', category: 'Fantasy', available: true, rating: 4.8 },
];

export function BrowseBooksPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const {data: books = []} = useGetAllBooksQuery();
  console.log(books);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="mb-8">
        <h1 className="text-gray-900 dark:text-white mb-1">Browse Books</h1>
        <p className="text-gray-500 dark:text-gray-400">Explore our collection</p>
      </div>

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
        <Button variant="outline" className="border-gray-200 dark:border-gray-700">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 transition-colors hover:shadow-lg hover:scale-105 cursor-pointer"
          >
            <div className="aspect-[2/3] bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <div className="mb-2">
              <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 mb-2">
                {book.genre}
              </Badge>
              <h3 className="text-gray-900 dark:text-white mb-1 line-clamp-2">{book.title}</h3>
              <p className="text-gray-500 dark:text-gray-400">{book.author}</p>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-600 dark:text-gray-400">{(Math.random() * (5 - 3) + 3).toFixed(1)}</span>
              </div>
              <Badge
                variant="secondary"
                className={
                  book.availableCopies > 0
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                }
              >
                {book.availableCopies > 0 ? 'Available' : 'Borrowed'}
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
    </div>
  );
}
