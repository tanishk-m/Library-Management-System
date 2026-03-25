import React from 'react';
import { motion } from 'framer-motion';
import ComplexityBadge from './ComplexityBadge';
import { ComplexityType } from '../types';

interface OperationStatusProps {
  lastOperation: string;
  lastComplexity: string;
}

const OperationStatus: React.FC<OperationStatusProps> = ({ 
  lastOperation, 
  lastComplexity 
}) => {
  if (!lastOperation) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 dark:text-gray-300">
            Last Operation:
          </span>
          <span className="font-medium text-gray-900 dark:text-white">
            {lastOperation}
          </span>
        </div>
        <ComplexityBadge complexity={lastComplexity as ComplexityType} />
      </div>
    </motion.div>
  );
};

export default OperationStatus;