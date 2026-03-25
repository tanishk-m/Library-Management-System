import React from 'react';
import { OperationMetrics } from '../types';
import { Activity, Search, Database, Link } from 'lucide-react';

interface MetricsPanelProps {
  metrics: OperationMetrics;
}

const MetricsPanel: React.FC<MetricsPanelProps> = ({ metrics }) => {
  const metricItems = [
    {
      label: 'Array Operations',
      value: metrics.arrayOperations,
      icon: Database,
      color: 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200'
    },
    {
      label: 'Linked List Operations',
      value: metrics.linkedListOperations,
      icon: Link,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-200'
    },
    {
      label: 'Search Operations',
      value: metrics.searchOperations,
      icon: Search,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-200'
    },
    {
      label: 'Total Operations',
      value: metrics.totalOperations,
      icon: Activity,
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-200'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {metricItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {item.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${item.color}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsPanel;