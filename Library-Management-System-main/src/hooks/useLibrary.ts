import { useState, useEffect } from 'react';
import { Book, BorrowedBook, LinkedList, OperationMetrics } from '../types';
import { sampleBooks } from '../data/sampleBooks';
import { v4 as uuidv4 } from 'uuid';

export const useLibrary = () => {
  const [books, setBooks] = useState<Book[]>(() => {
    const stored = localStorage.getItem('libmanage-books');
    return stored ? JSON.parse(stored) : sampleBooks;
  });

  const [borrowedList, setBorrowedList] = useState<LinkedList>(() => {
    const stored = localStorage.getItem('libmanage-borrowed');
    return stored ? JSON.parse(stored) : { head: null, tail: null, size: 0 };
  });

  const [metrics, setMetrics] = useState<OperationMetrics>(() => {
    const stored = localStorage.getItem('libmanage-metrics');
    return stored ? JSON.parse(stored) : {
      arrayOperations: 0,
      linkedListOperations: 0,
      searchOperations: 0,
      totalOperations: 0
    };
  });

  const [lastOperation, setLastOperation] = useState<string>('');
  const [lastComplexity, setLastComplexity] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('libmanage-books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('libmanage-borrowed', JSON.stringify(borrowedList));
  }, [borrowedList]);

  useEffect(() => {
    localStorage.setItem('libmanage-metrics', JSON.stringify(metrics));
  }, [metrics]);

  const updateMetrics = (type: 'array' | 'linkedList' | 'search') => {
    setMetrics(prev => ({
      ...prev,
      [`${type}Operations`]: prev[`${type}Operations` as keyof OperationMetrics] + 1,
      totalOperations: prev.totalOperations + 1
    }));
  };

  const addBook = (bookData: Omit<Book, 'id'>) => {
    const newBook: Book = {
      ...bookData,
      id: uuidv4(),
      availableCopies: bookData.copies
    };
    setBooks(prev => [...prev, newBook]);
    updateMetrics('array');
    setLastOperation(`Added "${bookData.title}" to catalog`);
    setLastComplexity('O(1)');
  };

  const updateBook = (id: string, bookData: Partial<Book>) => {
    setBooks(prev => prev.map(book => 
      book.id === id ? { ...book, ...bookData } : book
    ));
    updateMetrics('array');
    setLastOperation(`Updated book information`);
    setLastComplexity('O(n)');
  };

  const deleteBook = (id: string) => {
    const book = books.find(b => b.id === id);
    setBooks(prev => prev.filter(book => book.id !== id));
    updateMetrics('array');
    setLastOperation(`Removed "${book?.title}" from catalog`);
    setLastComplexity('O(n)');
  };

  const searchBooks = (query: string) => {
    updateMetrics('search');
    setLastOperation(`Searched for: "${query}"`);
    setLastComplexity('O(n)');
    return books.filter(book => 
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase()) ||
      book.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const borrowBook = (bookId: string, borrowerName: string) => {
    const book = books.find(b => b.id === bookId);
    if (!book || book.availableCopies === 0) return false;

    // Update book availability
    setBooks(prev => prev.map(b => 
      b.id === bookId 
        ? { ...b, availableCopies: b.availableCopies - 1 }
        : b
    ));

    // Create new borrowed book node
    const borrowedBook: BorrowedBook = {
      id: uuidv4(),
      bookId,
      bookTitle: book.title,
      bookAuthor: book.author,
      borrowerName,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks
      next: null
    };

    // Add to linked list (at head for O(1) insertion)
    setBorrowedList(prev => {
      const newList = { ...prev };
      if (newList.head) {
        borrowedBook.next = newList.head;
        newList.head = borrowedBook;
      } else {
        newList.head = borrowedBook;
        newList.tail = borrowedBook;
      }
      newList.size += 1;
      return newList;
    });

    updateMetrics('linkedList');
    setLastOperation(`"${book.title}" borrowed by ${borrowerName}`);
    setLastComplexity('O(1)');
    return true;
  };

  const returnBook = (borrowedBookId: string) => {
    let bookToReturn: BorrowedBook | null = null;

    // Find and remove from linked list
    setBorrowedList(prev => {
      const newList = { ...prev };
      
      if (!newList.head) return newList;

      // If removing head
      if (newList.head.id === borrowedBookId) {
        bookToReturn = newList.head;
        newList.head = newList.head.next;
        if (!newList.head) newList.tail = null;
        newList.size -= 1;
        return newList;
      }

      // Find node to remove
      let current = newList.head;
      while (current.next && current.next.id !== borrowedBookId) {
        current = current.next;
      }

      if (current.next) {
        bookToReturn = current.next;
        current.next = current.next.next;
        if (current.next === null) newList.tail = current;
        newList.size -= 1;
      }

      return newList;
    });

    if (bookToReturn) {
      // Increase book availability
      setBooks(prev => prev.map(book => 
        book.id === bookToReturn!.bookId
          ? { ...book, availableCopies: book.availableCopies + 1 }
          : book
      ));

      updateMetrics('linkedList');
      setLastOperation(`"${bookToReturn.bookTitle}" returned`);
      setLastComplexity('O(n)');
      return true;
    }

    return false;
  };

  const getBorrowedBooksArray = (): BorrowedBook[] => {
    const result: BorrowedBook[] = [];
    let current = borrowedList.head;
    while (current) {
      result.push(current);
      current = current.next;
    }
    return result;
  };

  return {
    books,
    borrowedList,
    borrowedBooksArray: getBorrowedBooksArray(),
    metrics,
    lastOperation,
    lastComplexity,
    addBook,
    updateBook,
    deleteBook,
    searchBooks,
    borrowBook,
    returnBook
  };
};