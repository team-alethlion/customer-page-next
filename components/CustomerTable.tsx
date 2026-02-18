import React from 'react';
import { Customer, SortField, SortOrder, ColumnId, AVAILABLE_COLUMNS } from '../types';
import { Star, MoreHorizontal, ChevronUp, ChevronDown, UserCircle, Mail, Trash2, MessageSquare, MessageCircle } from 'lucide-react';
import ActionMenu from './ActionMenu';
import EmptyState from './EmptyState';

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
  visibleColumns: ColumnId[];
  onDeleteOne: (id: string) => void;
  onClearFilters: () => void;
  onSendSMS: (customer: Customer) => void;
  onSendEmail: (customer: Customer) => void;
  onSendWhatsapp: (customer: Customer) => void;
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
  onSelectAll,
  visibleColumns,
  onDeleteOne,
  onClearFilters,
  onSendSMS,
  onSendEmail,
  onSendWhatsapp
}) => {

  const handleRowKeyDown = (e: React.KeyboardEvent, customer: Customer) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectCustomer(customer);
    }
  };

  const renderSortableHeader = (label: string, field: SortField) => {
    const isActive = sortField === field;
    let ariaSort: "ascending" | "descending" | "none" = "none";
    if (isActive) {
      ariaSort = sortOrder === 'asc' ? "ascending" : "descending";
    }

    return (
      <th 
        key={field}
        scope="col"
        aria-sort={ariaSort}
        className={`py-3 px-4 border-b text-xs font-bold uppercase tracking-wider cursor-pointer select-none group/header transition-all relative
          ${isActive ? 'border-indigo-500 bg-indigo-50/50 text-indigo-900' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}
          focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500`}
        onClick={() => onSort(field)}
      >
        <button 
          className="flex items-center gap-1.5 w-full text-left font-bold uppercase tracking-wider focus:outline-none"
          aria-label={`Sort by ${label} ${isActive ? (sortOrder === 'asc' ? 'descending' : 'ascending') : 'ascending'}`}
        >
          <span>{label}</span>
          <div className="flex items-center">
            {isActive ? (
               sortOrder === 'asc' ? <ChevronUp size={14} className="text-indigo-600" aria-hidden="true" /> : <ChevronDown size={14} className="text-indigo-600" aria-hidden="true" />
            ) : (
               <div className="flex flex-col -space-y-1.5 opacity-0 group-hover/header:opacity-100 transition-opacity" aria-hidden="true">
                 <ChevronUp size={10} className="text-gray-300" />
                 <ChevronDown size={10} className="text-gray-300" />
               </div>
            )}
          </div>
        </button>
      </th>
    );
  };

  if (customers.length === 0) {
    return <EmptyState onClearFilters={onClearFilters} />;
  }

  const allSelected = customers.length > 0 && customers.every(c => selectedIds.has(c.id));

  return (
    <div className="flex-1 overflow-auto bg-white">
      <table className="w-full text-left border-collapse" role="grid">
        <thead className="bg-white sticky top-0 z-10">
          <tr>
            <th scope="col" className="py-3 px-4 border-b border-gray-200 w-10">
              <div className="flex items-center justify-center">
                <input 
                  type="checkbox" 
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  aria-label="Select all customers"
                  className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-500 cursor-pointer" 
                />
              </div>
            </th>
            {AVAILABLE_COLUMNS.map(col => {
              if (!visibleColumns.includes(col.id)) return null;
              if (col.sortable) {
                return renderSortableHeader(col.label, col.id as SortField);
              }
              return (
                <th key={col.id} scope="col" className="py-3 px-4 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {col.label}
                </th>
              );
            })}
            <th scope="col" className="py-3 px-4 border-b border-gray-200 w-20">
              <span className="sr-only">Actions</span>
            </th>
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
                onKeyDown={(e) => handleRowKeyDown(e, customer)}
                tabIndex={0}
                role="row"
                aria-selected={isSelected}
                className={`group hover:bg-gray-50 cursor-pointer transition-colors focus:outline-none focus:bg-indigo-50/50 ${selectedCustomerId === customer.id ? 'bg-blue-50' : ''} ${isSelected ? 'bg-green-50/50' : ''}`}
              >
                <td className="py-3 px-4 border-b border-gray-100 w-10" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => onToggleSelect(customer.id)}
                      aria-label={`Select ${customer.name}`}
                      className="w-4 h-4 rounded border-gray-300 text-green-500 focus:ring-green-500 cursor-pointer" 
                    />
                  </div>
                </td>
                
                {visibleColumns.includes('name') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <img src={customer.avatar} alt="" className="w-8 h-8 rounded-full object-cover shadow-sm border border-gray-100" />
                      <span className="text-sm font-medium text-gray-900">{customer.name}</span>
                    </div>
                  </td>
                )}

                {visibleColumns.includes('email') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <span className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors truncate block max-w-[200px]">{customer.email}</span>
                  </td>
                )}

                {visibleColumns.includes('phone') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <span className="text-sm text-gray-600 font-mono tracking-tight">{customer.phone}</span>
                  </td>
                )}

                {visibleColumns.includes('dateCreated') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <span className="text-sm text-gray-500">{customer.dateCreated}</span>
                  </td>
                )}

                {visibleColumns.includes('organization') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                       <div className="w-5 h-5 bg-indigo-50 text-indigo-700 rounded-sm flex items-center justify-center text-[10px] font-bold border border-indigo-100 uppercase" aria-hidden="true">
                           {customer.organization.name.charAt(0)}
                       </div>
                       <span className="text-sm text-gray-700 font-medium">{customer.organization.name}</span>
                    </div>
                  </td>
                )}

                {visibleColumns.includes('tags') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <div className="flex flex-wrap gap-1.5" role="list">
                      {customer.tags.map(tag => (
                          <span 
                              key={tag}
                              role="listitem"
                              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                                  ${tag === 'Slow response' || tag === 'No response' ? 'bg-red-50 text-red-600 border border-red-100' : 
                                    tag === 'Fast Response' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-gray-100 text-gray-600 border border-gray-200'}
                              `}
                          >
                              {tag}
                          </span>
                      ))}
                    </div>
                  </td>
                )}

                {visibleColumns.includes('latestUpdate') && (
                  <td className="py-3 px-4 border-b border-gray-100">
                    <span className="text-sm text-gray-500 italic">{customer.latestUpdate}</span>
                  </td>
                )}

                <td className="py-3 px-4 border-b border-gray-100 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onToggleFavorite(customer.id)}
                        aria-label={isFavorite ? `Remove ${customer.name} from favorites` : `Add ${customer.name} to favorites`}
                        aria-pressed={isFavorite}
                        className={`p-1.5 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isFavorite ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
                      >
                          <Star size={16} fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                      <ActionMenu 
                        trigger={
                          <button 
                            aria-label={`More actions for ${customer.name}`}
                            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          >
                            <MoreHorizontal size={18} />
                          </button>
                        }
                        options={[
                          { label: 'View Profile', icon: <UserCircle size={14} />, onClick: () => onSelectCustomer(customer) },
                          { label: 'Send SMS', icon: <MessageSquare size={14} />, onClick: () => onSendSMS(customer) },
                          { label: 'Send WhatsApp', icon: <MessageCircle size={14} />, onClick: () => onSendWhatsapp(customer) },
                          { label: 'Send Email', icon: <Mail size={14} />, onClick: () => onSendEmail(customer) },
                          { label: 'Delete Customer', icon: <Trash2 size={14} />, onClick: () => onDeleteOne(customer.id), variant: 'danger' },
                        ]}
                      />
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