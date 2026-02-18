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
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center bg-white h-full">
      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100 shadow-sm">
        <SearchX size={40} className="text-gray-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 max-w-md leading-relaxed">
        {message}
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onClearFilters}
          className="flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-all border border-indigo-100 shadow-sm"
        >
          <FilterX size={18} />
          Clear all filters
        </button>
      </div>
    </div>
  );
};

export default EmptyState;