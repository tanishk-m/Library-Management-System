import React from 'react';
import { ComplexityType } from '../types';

interface ComplexityBadgeProps {
  complexity: ComplexityType;
  operation?: string;
  className?: string;
}

const ComplexityBadge: React.FC<ComplexityBadgeProps> = ({ 
  complexity, 
  operation,
  className = ''
}) => {
  const getComplexityColor = (complexity: ComplexityType) => {
    switch (complexity) {
      case 'O(1)':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'O(log n)':
        return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700';
      case 'O(n)':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'O(n²)':
        return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700';
    }
  };

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-sm font-medium ${getComplexityColor(complexity)} ${className}`}>
      <span className="font-mono font-bold">{complexity}</span>
      {operation && <span className="text-xs opacity-75">{operation}</span>}
    </div>
  );
};

export default ComplexityBadge;