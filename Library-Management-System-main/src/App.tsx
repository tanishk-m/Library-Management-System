import React, { useState } from 'react';
import Header from './components/Header';
import BookCatalog from './components/BookCatalog';
import BorrowedBooks from './components/BorrowedBooks';
import QuizMode from './components/QuizMode';
import OperationStatus from './components/OperationStatus';
import MetricsPanel from './components/MetricsPanel';
import { useLibrary } from './hooks/useLibrary';

function App() {
  const [currentTab, setCurrentTab] = useState('library');
  const {
    books,
    borrowedBooksArray,
    metrics,
    lastOperation,
    lastComplexity,
    addBook,
    updateBook,
    deleteBook,
    searchBooks,
    borrowBook,
    returnBook
  } = useLibrary();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header currentTab={currentTab} onTabChange={setCurrentTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'library' ? (
          <div className="space-y-8">
            <OperationStatus 
              lastOperation={lastOperation} 
              lastComplexity={lastComplexity} 
            />
            
            <MetricsPanel metrics={metrics} />
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <BookCatalog
                  books={books}
                  onAddBook={addBook}
                  onUpdateBook={updateBook}
                  onDeleteBook={deleteBook}
                  onSearchBooks={searchBooks}
                  onBorrowBook={borrowBook}
                />
              </div>
              
              <div>
                <BorrowedBooks
                  borrowedBooks={borrowedBooksArray}
                  onReturnBook={returnBook}
                />
              </div>
            </div>
          </div>
        ) : (
          <QuizMode />
        )}
      </main>
    </div>
  );
}

export default App;