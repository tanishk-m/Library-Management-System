import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book } from '../types';
import { Search, Plus, CreditCard as Edit, Trash2, BookOpen, User } from 'lucide-react';
import ComplexityBadge from './ComplexityBadge';

interface BookCatalogProps {
  books: Book[];
  onAddBook: (book: Omit<Book, 'id'>) => void;
  onUpdateBook: (id: string, book: Partial<Book>) => void;
  onDeleteBook: (id: string) => void;
  onSearchBooks: (query: string) => Book[];
  onBorrowBook: (bookId: string, borrowerName: string) => boolean;
}

const BookCatalog: React.FC<BookCatalogProps> = ({
  books,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onSearchBooks,
  onBorrowBook
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [borrowingBook, setBorrowingBook] = useState<Book | null>(null);
  const [borrowerName, setBorrowerName] = useState('');
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    publishYear: new Date().getFullYear(),
    copies: 1
  });

  const displayBooks = searchQuery ? onSearchBooks(searchQuery) : books;

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    onAddBook(newBook);
    setNewBook({
      title: '',
      author: '',
      isbn: '',
      category: '',
      publishYear: new Date().getFullYear(),
      copies: 1
    });
    setShowAddForm(false);
  };

  const handleBorrow = (e: React.FormEvent) => {
    e.preventDefault();
    if (borrowingBook && borrowerName.trim()) {
      const success = onBorrowBook(borrowingBook.id, borrowerName.trim());
      if (success) {
        setBorrowingBook(null);
        setBorrowerName('');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Book Catalog
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Array-based storage with indexed access
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ComplexityBadge complexity="O(1)" operation="Array Access" />
          <ComplexityBadge complexity="O(n)" operation="Search/Delete" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search books by title, author, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Add Book Button */}
      <button
        onClick={() => setShowAddForm(true)}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Plus className="h-4 w-4" />
        Add New Book
      </button>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayBooks.map((book, index) => (
          <motion.div
            key={book.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                Index: {books.findIndex(b => b.id === book.id)}
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setEditingBook(book)}
                  className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDeleteBook(book.id)}
                  className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
              {book.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              by {book.author}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mb-2">
              {book.category} • {book.publishYear}
            </p>
            
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Available: </span>
                <span className={`font-semibold ${
                  book.availableCopies > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {book.availableCopies}/{book.copies}
                </span>
              </div>
              <button
                onClick={() => setBorrowingBook(book)}
                disabled={book.availableCopies === 0}
                className="flex items-center gap-1 px-3 py-1 text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200 rounded hover:bg-green-200 dark:hover:bg-green-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <BookOpen className="h-3 w-3" />
                Borrow
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Book Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Add New Book
            </h3>
            <form onSubmit={handleAddBook} className="space-y-4">
              <input
                type="text"
                placeholder="Book Title"
                value={newBook.title}
                onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="text"
                placeholder="Author"
                value={newBook.author}
                onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="text"
                placeholder="ISBN"
                value={newBook.isbn}
                onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="text"
                placeholder="Category"
                value={newBook.category}
                onChange={(e) => setNewBook({ ...newBook, category: e.target.value })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="number"
                placeholder="Publish Year"
                value={newBook.publishYear}
                onChange={(e) => setNewBook({ ...newBook, publishYear: parseInt(e.target.value) })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="number"
                placeholder="Number of Copies"
                min="1"
                value={newBook.copies}
                onChange={(e) => setNewBook({ ...newBook, copies: parseInt(e.target.value) })}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Book
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Borrow Book Modal */}
      {borrowingBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Borrow Book
            </h3>
            <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white">
                {borrowingBook.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                by {borrowingBook.author}
              </p>
            </div>
            <form onSubmit={handleBorrow} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Borrower Name"
                  value={borrowerName}
                  onChange={(e) => setBorrowerName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Borrow Book
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBorrowingBook(null);
                    setBorrowerName('');
                  }}
                  className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BookCatalog;