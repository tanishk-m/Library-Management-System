import { QuizQuestion } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const quizQuestions: QuizQuestion[] = [
  {
    id: uuidv4(),
    question: "What is the time complexity of accessing an element by index in an array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 0,
    explanation: "Array elements can be accessed directly using their index through pointer arithmetic, making it constant time O(1).",
    complexity: "O(1)"
  },
  {
    id: uuidv4(),
    question: "What is the time complexity of searching for an element in an unsorted array?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 2,
    explanation: "In the worst case, we need to check every element in the array, making it linear time O(n).",
    complexity: "O(n)"
  },
  {
    id: uuidv4(),
    question: "What is the time complexity of inserting at the head of a linked list?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 0,
    explanation: "Inserting at the head only requires updating the head pointer and the new node's next pointer, which is constant time O(1).",
    complexity: "O(1)"
  },
  {
    id: uuidv4(),
    question: "What is the time complexity of deleting the last element from a singly linked list?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 2,
    explanation: "We need to traverse to the second-to-last node to update its next pointer, requiring O(n) time.",
    complexity: "O(n)"
  },
  {
    id: uuidv4(),
    question: "What is the space complexity of a linked list with n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 2,
    explanation: "Each node requires space for data and a pointer, so the space grows linearly with the number of elements O(n).",
    complexity: "O(n)"
  }
];