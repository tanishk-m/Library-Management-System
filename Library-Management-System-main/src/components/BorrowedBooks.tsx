import React from 'react';
import { motion } from 'framer-motion';
import { BorrowedBook } from '../types';
import { ArrowRight, RotateCcw, User, Calendar, AlertCircle } from 'lucide-react';
import ComplexityBadge from './ComplexityBadge';

interface BorrowedBooksProps {
  borrowedBooks: BorrowedBook[];
  onReturnBook: (borrowedBookId: string) => boolean;
}

const BorrowedBooks: React.FC<BorrowedBooksProps> = ({
  borrowedBooks,
  onReturnBook
}) => {
  const isOverdue = (dueDate: Date) => {
    return new Date() > new Date(dueDate);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Borrowed Books
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Linked list with head/tail pointers ({borrowedBooks.length} nodes)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ComplexityBadge complexity="O(1)" operation="Insert at Head" />
          <ComplexityBadge complexity="O(n)" operation="Delete/Search" />
        </div>
      </div>

      {borrowedBooks.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <ArrowRight className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No borrowed books
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Linked list is empty (head → null)
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">
              Linked List Visualization
            </h3>
            <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300 overflow-x-auto pb-2">
              <span className="bg-blue-200 dark:bg-blue-800 px-2 py-1 rounded font-mono">HEAD</span>
              {borrowedBooks.map((book, index) => (
                <React.Fragment key={book.id}>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  <span className="bg-white dark:bg-gray-700 px-3 py-1 rounded border border-blue-200 dark:border-blue-700 whitespace-nowrap">
                    {book.bookTitle.substring(0, 20)}...
                  </span>
                  {index < borrowedBooks.length - 1 && (
                    <span className="text-xs opacity-60">→</span>
                  )}
                </React.Fragment>
              ))}
              <ArrowRight className="h-4 w-4 flex-shrink-0" />
              <span className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded font-mono">NULL</span>
            </div>
          </div>

          <div className="grid gap-4">
            {borrowedBooks.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border-l-4 ${
                  isOverdue(book.dueDate)
                    ? 'border-l-red-500 bg-red-50 dark:bg-red-900/20'
                    : index === 0
                    ? 'border-l-green-500'
                    : 'border-l-blue-500'
                } border-r border-t border-b border-gray-200 dark:border-gray-700`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {index === 0 && (
                        <span className="text-xs bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200 px-2 py-1 rounded font-mono">
                          HEAD
                        </span>
                      )}
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                        Node {index}
                      </span>
                      {isOverdue(book.dueDate) && (
                        <div className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
                          <AlertCircle className="h-3 w-3" />
                          Overdue
                        </div>
                      )}
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {book.bookTitle}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      by {book.bookAuthor}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          {book.borrowerName}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-400">
                          Due: {formatDate(book.dueDate)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onReturnBook(book.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Return
                  </button>
                </div>
                
                {book.next && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>Next →</span>
                      <span className="font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {borrowedBooks[index + 1]?.bookTitle.substring(0, 30)}...
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BorrowedBooks;