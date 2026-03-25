import { Book } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const sampleBooks: Book[] = [
  {
    id: uuidv4(),
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    isbn: "978-0262033848",
    category: "Computer Science",
    publishYear: 2009,
    copies: 3,
    availableCopies: 2
  },
  {
    id: uuidv4(),
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    category: "Software Engineering",
    publishYear: 2008,
    copies: 2,
    availableCopies: 1
  },
  {
    id: uuidv4(),
    title: "The Art of Computer Programming",
    author: "Donald E. Knuth",
    isbn: "978-0201896831",
    category: "Computer Science",
    publishYear: 1997,
    copies: 1,
    availableCopies: 0
  },
  {
    id: uuidv4(),
    title: "Design Patterns",
    author: "Gang of Four",
    isbn: "978-0201633612",
    category: "Software Engineering",
    publishYear: 1994,
    copies: 2,
    availableCopies: 2
  },
  {
    id: uuidv4(),
    title: "Structure and Interpretation of Computer Programs",
    author: "Harold Abelson",
    isbn: "978-0262510875",
    category: "Computer Science",
    publishYear: 1996,
    copies: 1,
    availableCopies: 1
  }
];