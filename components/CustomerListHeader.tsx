import React from 'react';
import { Search, Settings, ChevronDown, MoreHorizontal } from 'lucide-react';
import FilterDropdown from './FilterDropdown';
import { FilterState } from '../types';

interface CustomerListHeaderProps {
  onAddCustomer: () => void;
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  organizations: string[];
  sources: string[];
  totalCount: number;
  activeView: string;
  onViewChange: (view: string) => void;
}

const CustomerListHeader: React.FC<CustomerListHeaderProps> = ({ 
  onAddCustomer, 
  filters, 
  onFilterChange,
  organizations,
  sources,
  totalCount,
  activeView,
  onViewChange
}) => {
  return (
    <div className="px-8 py-5 border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer</h1>
          <p className="text-sm text-gray-500">{totalCount} Customer</p>
        </div>
        <div className="flex items-center gap-3">
            <button 
              onClick={() => alert('Bulk actions menu')}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-md"
            >
                <MoreHorizontal size={20} />
            </button>
            <div className="flex items-center bg-green-500 text-white rounded-md overflow-hidden shadow-sm">
                <button 
                  onClick={onAddCustomer}
                  className="px-4 py-2 text-sm font-medium hover:bg-green-600 transition-colors"
                >
                    Add customer
                </button>
                <div className="w-px h-6 bg-green-600"></div>
                <button 
                  onClick={() => alert('Import/Export options')}
                  className="px-2 py-2 hover:bg-green-600 transition-colors"
                >
                    <ChevronDown size={16} />
                </button>
            </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          {/* Search */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email" 
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="w-full pl-10 pr-12 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <span className="text-xs text-gray-400 border border-gray-200 rounded px-1">⌘</span>
                <span className="text-xs text-gray-400 border border-gray-200 rounded px-1">K</span>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-6">
             <FilterDropdown 
               label="Organization" 
               value={filters.organization} 
               options={organizations} 
               onChange={(val) => onFilterChange('organization', val)} 
             />
             <FilterDropdown 
               label="All Source" 
               value={filters.source} 
               options={sources} 
               onChange={(val) => onFilterChange('source', val)} 
             />
             <FilterDropdown 
               label="Tag" 
               value={filters.tag} 
               options={["Slow response", "Fast Response", "No response", "New"]} 
               onChange={(val) => onFilterChange('tag', val)} 
             />
          </div>
        </div>

        <div className="flex items-center gap-3">
             <button 
              onClick={() => alert('Manage Columns Modal')}
              className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900"
             >
                <Settings size={16} />
                <span>Manage Column</span>
             </button>
             
             <div className="flex items-center bg-gray-100 rounded-md p-1 border border-gray-200">
                <button 
                  onClick={() => onViewChange('Customer List')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeView === 'Customer List' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Customer List
                </button>
                <button 
                  onClick={() => onViewChange('Organization')}
                  className={`px-3 py-1 text-xs font-medium rounded-sm transition-all ${activeView === 'Organization' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Organization
                </button>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerListHeader;