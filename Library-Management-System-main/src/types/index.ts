export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publishYear: number;
  copies: number;
  availableCopies: number;
}

export interface BorrowedBook {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  borrowerName: string;
  borrowDate: Date;
  dueDate: Date;
  next: BorrowedBook | null;
}

export interface LinkedList {
  head: BorrowedBook | null;
  tail: BorrowedBook | null;
  size: number;
}

export interface OperationMetrics {
  arrayOperations: number;
  linkedListOperations: number;
  searchOperations: number;
  totalOperations: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  complexity: string;
}

export type Theme = 'light' | 'dark';
export type ComplexityType = 'O(1)' | 'O(log n)' | 'O(n)' | 'O(n²)';