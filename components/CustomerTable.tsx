import React from 'react';
import { Customer, SortField, SortOrder } from '../types';
import { Star, MoreHorizontal, ChevronUp, ChevronDown } from 'lucide-react';

interface CustomerTableProps {
  customers: Customer[];
  onSelectCustomer: (customer: Customer) => void;
  selectedCustomerId?: string;
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  selectedIds: Set<string>;
  favoriteIds: Set<string>;
  onToggleFavorite: (id: string) => void;
  onToggleSelect: (id: string) => void;
  onSelectAll: (checked: boolean) => void;
}

const CustomerTable: React.FC<CustomerTableProps> = ({ 
  customers, 
  onSelectCustomer, 
  selectedCustomerId,
  sortField,
  sortOrder,
  onSort,
  selectedIds,
  favoriteIds,
  onToggleFavorite,
  onToggleSelect,
  onSelectAll
}) => {

  const renderSortableHeader = (label: string, field: SortField) => {
    const isActive = sortField === field;
    return (
      <th 
        className="py-3 px-4 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-50 select-none group/header"
        onClick={() => onSort(field)}
      >
        <div className="flex items-center gap-1">
          {label}
          {isActive ? (
             sortOrder === 'asc' ? <ChevronUp size={14} className="text-gray-900" /> : <ChevronDown size={14} className="text-gray-900" />
          ) : (
             <span className="text-[10px] text-gray-300 opacity-0 group-hover/header:opacity-100 transition-opacity">↕</span>
          )}
        </div>
      </th>
    );
  };

  const allSelected = customers.length > 0 && customers.every(c => selectedIds.has(c.id));

  return (
    <div className="flex-1 overflow-auto bg-white">
      <table className="w-full text-left border-collapse">
        <thead className="bg-white sticky top-0 z-10">
          <tr>
            <th className="py-3 px-4 border-b border-gray-200 w-10">
              <input 
                type="checkbox" 
                checked={allSelected}
                onChange={(e) => onSelectAll(e.target.checked)}
                className="rounded text-green-500 focus:ring-green-500 cursor-pointer" 
              />
            </th>
            {renderSortableHeader("Name", "name")}
            {renderSortableHeader("Email", "email")}
            <th className="py-3 px-4 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Phone number
            </th>
            {renderSortableHeader("Date created", "dateCreated")}
            {renderSortableHeader("Organization", "organization")}
            <th className="py-3 px-4 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Tags
            </th>
            <th className="py-3 px-4 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Latest update
            </th>
            <th className="py-3 px-4 border-b border-gray-200 w-20"></th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => {
            const isSelected = selectedIds.has(customer.id);
            const isFavorite = favoriteIds.has(customer.id);
            
            return (
              <tr 
                key={customer.id} 
                onClick={() => onSelectCustomer(customer)}
                className={`group hover:bg-gray-50 cursor-pointer transition-colors ${selectedCustomerId === customer.id ? 'bg-blue-50 hover:bg-blue-100' : ''} ${isSelected ? 'bg-green-50/50' : ''}`}
              >
                <td className="py-3 px-4 border-b border-gray-100 w-10" onClick={(e) => e.stopPropagation()}>
                  <input 
                    type="checkbox" 
                    checked={isSelected}
                    onChange={() => onToggleSelect(customer.id)}
                    className="rounded text-green-500 focus:ring-green-500 cursor-pointer" 
                  />
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <img src={customer.avatar} alt={customer.name} className="w-8 h-8 rounded-full object-cover" />
                    <span className="text-sm font-medium text-gray-900">{customer.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  <span className="text-sm text-blue-500 hover:underline">{customer.email}</span>
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  <span className="text-sm text-blue-500 hover:underline">{customer.phone}</span>
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  <span className="text-sm text-gray-600">{customer.dateCreated}</span>
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                     <div className="w-4 h-4 bg-gray-200 rounded-sm flex items-center justify-center text-[8px] font-bold text-gray-600">
                         {customer.organization.name.charAt(0)}
                     </div>
                     <span className="text-sm text-gray-600">{customer.organization.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                  {customer.tags.map(tag => (
                      <span 
                          key={tag}
                          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium 
                              ${tag === 'Slow response' || tag === 'No response' ? 'bg-red-50 text-red-600 border border-red-100' : 
                                tag === 'Fast Response' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-gray-100 text-gray-600'}
                          `}
                      >
                          {tag}
                      </span>
                  ))}
                </td>
                <td className="py-3 px-4 border-b border-gray-100">
                   <span className="text-sm text-gray-600">{customer.latestUpdate}</span>
                </td>
                <td className="py-3 px-4 border-b border-gray-100 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onToggleFavorite(customer.id)}
                        className={`transition-colors ${isFavorite ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                      >
                          <Star size={16} fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                      <button 
                        onClick={() => alert(`Actions for ${customer.name}`)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                          <MoreHorizontal size={16} />
                      </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;