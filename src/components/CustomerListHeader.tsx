import React from 'react';
import { Search, ChevronDown, MoreHorizontal, FileDown, FileUp, Trash2, Tag, Copy, Edit3 } from 'lucide-react';
import FilterDropdown from './FilterDropdown';
import ColumnManager from './ColumnManager';
import ActionMenu from './ActionMenu';
import { FilterState, ColumnId } from '../types';

interface CustomerListHeaderProps {
  onAddCustomer: () => void;
  onBulkDelete: () => void;
  onBulkEdit: () => void;
  selectedCount: number;
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  organizations: string[];
  sources: string[];
  totalCount: number;
  activeView: string;
  onViewChange: (view: string) => void;
  visibleColumns: ColumnId[];
  onToggleColumn: (id: ColumnId) => void;
}

const CustomerListHeader: React.FC<CustomerListHeaderProps> = ({ 
  onAddCustomer, 
  onBulkDelete,
  onBulkEdit,
  selectedCount,
  filters, 
  onFilterChange,
  organizations,
  sources,
  totalCount,
  activeView,
  onViewChange,
  visibleColumns,
  onToggleColumn
}) => {
  return (
    <div className="px-4 md:px-8 py-5 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors duration-200">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customer</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{totalCount} Customer</p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-auto flex-wrap">
            {selectedCount > 0 && (
              <button 
                onClick={onBulkEdit}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-md transition-all border border-indigo-100 dark:border-indigo-800 animate-in fade-in slide-in-from-right-2"
              >
                <Edit3 size={16} />
                Bulk Edit ({selectedCount})
              </button>
            )}

            <ActionMenu 
              title={selectedCount > 0 ? `Selected (${selectedCount})` : 'Bulk Actions'}
              trigger={
                <button className={`p-2 rounded-md transition-colors ${selectedCount > 0 ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                  <MoreHorizontal size={20} />
                </button>
              }
              options={[
                { label: 'Bulk Edit', icon: <Edit3 size={16} />, onClick: onBulkEdit, disabled: selectedCount === 0 },
                { label: 'Add Tag', icon: <Tag size={16} />, onClick: () => alert('Add tag to selection'), disabled: selectedCount === 0 },
                { label: 'Export Selected', icon: <FileDown size={16} />, onClick: () => alert('Exporting selected customers...'), disabled: selectedCount === 0 },
                { label: 'Delete Selected', icon: <Trash2 size={16} />, onClick: onBulkDelete, variant: 'danger', disabled: selectedCount === 0 },
              ]}
            />

            <div className="flex items-center bg-green-500 text-white rounded-md overflow-hidden shadow-sm hover:bg-green-600 transition-colors">
                <button 
                  onClick={onAddCustomer}
                  className="px-4 py-2 text-sm font-medium whitespace-nowrap"
                >
                    Add customer
                </button>
                <div className="w-px h-6 bg-green-600"></div>
                <ActionMenu 
                  align="right"
                  trigger={
                    <button className="px-2 py-2 hover:bg-green-600 transition-colors">
                      <ChevronDown size={16} />
                    </button>
                  }
                  options={[
                    { label: 'Import from CSV', icon: <FileUp size={16} />, onClick: () => alert('CSV Import tool opening...') },
                    { label: 'Export to Excel', icon: <FileDown size={16} />, onClick: () => alert('Excel export starting...') },
                    { label: 'Download Template', icon: <Copy size={16} />, onClick: () => alert('Downloading CSV template...') },
                  ]}
                />
            </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 lg:gap-6 flex-1">
          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email" 
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="w-full pl-10 pr-12 py-2 border border-gray-200 dark:border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 dark:bg-gray-700 dark:text-white transition-all placeholder-gray-400"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
             <FilterDropdown label="Organization" value={filters.organization} options={organizations} onChange={(val) => onFilterChange('organization', val)} />
             <FilterDropdown label="All Source" value={filters.source} options={sources} onChange={(val) => onFilterChange('source', val)} />
             <FilterDropdown label="Tag" value={filters.tag} options={["Slow response", "Fast Response", "No response", "New"]} onChange={(val) => onFilterChange('tag', val)} />
          </div>
        </div>

        <div className="flex items-center gap-3 self-end lg:self-auto">
             <ColumnManager visibleColumns={visibleColumns} onToggleColumn={onToggleColumn} />
             
             <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-md p-1 border border-gray-200 dark:border-gray-600">
                <button 
                  onClick={() => onViewChange('Customer List')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeView === 'Customer List' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                    List
                </button>
                <button 
                  onClick={() => onViewChange('Organization')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeView === 'Organization' ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                    Org
                </button>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerListHeader;