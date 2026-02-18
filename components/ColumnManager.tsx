import React, { useState, useRef, useEffect } from 'react';
import { Settings, Check } from 'lucide-react';
import { AVAILABLE_COLUMNS, ColumnId } from '../types';

interface ColumnManagerProps {
  visibleColumns: ColumnId[];
  onToggleColumn: (id: ColumnId) => void;
}

const ColumnManager: React.FC<ColumnManagerProps> = ({ visibleColumns, onToggleColumn }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900 transition-colors"
      >
        <Settings size={16} />
        <span>Manage Column</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-xl z-30 py-2">
          <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-gray-50 mb-1">
            Visible Columns
          </div>
          {AVAILABLE_COLUMNS.map((column) => {
            const isVisible = visibleColumns.includes(column.id);
            return (
              <button
                key={column.id}
                onClick={() => onToggleColumn(column.id)}
                className="w-full flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <span>{column.label}</span>
                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isVisible ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                  {isVisible && <Check size={12} className="text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ColumnManager;