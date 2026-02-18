import React from 'react';
import { Search, SlidersHorizontal, Settings, ChevronDown, Plus } from 'lucide-react';

interface CustomerListHeaderProps {
  onAddCustomer: () => void;
}

const CustomerListHeader: React.FC<CustomerListHeaderProps> = ({ onAddCustomer }) => {
  return (
    <div className="px-8 py-5 border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer</h1>
          <p className="text-sm text-gray-500">324 Customer</p>
        </div>
        <div className="flex items-center gap-3">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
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
                <button className="px-2 py-2 hover:bg-green-600 transition-colors">
                    <ChevronDown size={16} />
                </button>
            </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          {/* Search */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full pl-10 pr-12 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <span className="text-xs text-gray-400 border border-gray-200 rounded px-1">⌘</span>
                <span className="text-xs text-gray-400 border border-gray-200 rounded px-1">K</span>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900">
                <span>Date Created</span>
                <ChevronDown size={14} />
             </button>
             <button className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900">
                <span>Organization</span>
                <ChevronDown size={14} />
             </button>
             <button className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900">
                <span>All Source</span>
                <ChevronDown size={14} />
             </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
             <button className="flex items-center gap-2 text-sm text-gray-600 font-medium hover:text-gray-900">
                <Settings size={16} />
                <span>Manage Column</span>
             </button>
             
             <div className="flex items-center bg-gray-100 rounded-md p-1 border border-gray-200">
                <button className="px-3 py-1 text-xs font-medium bg-white shadow-sm rounded-sm text-gray-900">
                    Customer List
                </button>
                <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-900">
                    Organization
                </button>
             </div>
        </div>
      </div>
    </div>
  );
};

function MoreHorizontal({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  );
}

export default CustomerListHeader;