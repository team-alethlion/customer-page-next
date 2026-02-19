import React from 'react';
import { SearchX, FilterX } from 'lucide-react';

interface EmptyStateProps {
  onClearFilters: () => void;
  title?: string;
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  onClearFilters, 
  title = "No customers found", 
  message = "We couldn't find any customers matching your current filters. Try adjusting your search or filters to find what you're looking for." 
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center bg-white dark:bg-gray-800 h-full transition-colors">
      <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center mb-6 border border-gray-100 dark:border-gray-700 shadow-sm">
        <SearchX size={40} className="text-gray-300 dark:text-gray-500" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md leading-relaxed">
        {message}
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onClearFilters}
          className="flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-lg transition-all border border-indigo-100 dark:border-indigo-800 shadow-sm"
        >
          <FilterX size={18} />
          Clear all filters
        </button>
      </div>
    </div>
  );
};

export default EmptyState;