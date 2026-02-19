import React from 'react';
import { Customer, SortField, SortOrder, ColumnId, AVAILABLE_COLUMNS } from '../types';
import { Star, MoreHorizontal, ChevronUp, ChevronDown, UserCircle, Mail, Trash2, MessageSquare, MessageCircle } from 'lucide-react';
import ActionMenu from './ActionMenu';
import EmptyState from './EmptyState';
import Avatar from './ui/Avatar';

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
          ${isActive ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/30 text-indigo-900 dark:text-indigo-300' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}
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
               sortOrder === 'asc' ? <ChevronUp size={14} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" /> : <ChevronDown size={14} className="text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            ) : (
               <div className="flex flex-col -space-y-1.5 opacity-0 group-hover/header:opacity-100 transition-opacity" aria-hidden="true">
                 <ChevronUp size={10} className="text-gray-300 dark:text-gray-500" />
                 <ChevronDown size={10} className="text-gray-300 dark:text-gray-500" />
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
    <div className="flex-1 overflow-auto bg-white dark:bg-gray-800 transition-colors duration-200">
      <table className="w-full text-left border-collapse" role="grid">
        <thead className="bg-white dark:bg-gray-800 sticky top-0 z-10">
          <tr>
            <th scope="col" className="py-3 px-4 border-b border-gray-200 dark:border-gray-700 w-10">
              <div className="flex items-center justify-center">
                <input 
                  type="checkbox" 
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                  aria-label="Select all customers"
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-green-500 focus:ring-green-500 dark:bg-gray-700 cursor-pointer" 
                />
              </div>
            </th>
            {AVAILABLE_COLUMNS.map(col => {
              if (!visibleColumns.includes(col.id)) return null;
              if (col.sortable) {
                return renderSortableHeader(col.label, col.id as SortField);
              }
              return (
                <th key={col.id} scope="col" className="py-3 px-4 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {col.label}
                </th>
              );
            })}
            <th scope="col" className="py-3 px-4 border-b border-gray-200 dark:border-gray-700 w-20">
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
                className={`group hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors focus:outline-none focus:bg-indigo-50/50 dark:focus:bg-indigo-900/30 ${selectedCustomerId === customer.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''} ${isSelected ? 'bg-green-50/50 dark:bg-green-900/20' : ''}`}
              >
                <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50 w-10" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => onToggleSelect(customer.id)}
                      aria-label={`Select ${customer.name}`}
                      className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-green-500 focus:ring-green-500 dark:bg-gray-700 cursor-pointer" 
                    />
                  </div>
                </td>
                
                {visibleColumns.includes('name') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center gap-3">
                      <Avatar src={customer.avatar} name={customer.name} size="sm" />
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{customer.name}</span>
                    </div>
                  </td>
                )}

                {visibleColumns.includes('email') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <span className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors truncate block max-w-[200px]">{customer.email}</span>
                  </td>
                )}

                {visibleColumns.includes('phone') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-mono tracking-tight">{customer.phone}</span>
                  </td>
                )}

                {visibleColumns.includes('dateCreated') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{customer.dateCreated}</span>
                  </td>
                )}

                {visibleColumns.includes('organization') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center gap-2">
                       <Avatar src={customer.organization.logo} name={customer.organization.name} size="xs" shape="square" />
                       <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{customer.organization.name}</span>
                    </div>
                  </td>
                )}

                {visibleColumns.includes('tags') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex flex-wrap gap-1.5" role="list">
                      {customer.tags.map(tag => (
                          <span 
                              key={tag}
                              role="listitem"
                              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                                  ${tag === 'Slow response' || tag === 'No response' ? 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/50' : 
                                    tag === 'Fast Response' ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600'}
                              `}
                          >
                              {tag}
                          </span>
                      ))}
                    </div>
                  </td>
                )}

                {visibleColumns.includes('latestUpdate') && (
                  <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50">
                    <span className="text-sm text-gray-500 dark:text-gray-400 italic">{customer.latestUpdate}</span>
                  </td>
                )}

                <td className="py-3 px-4 border-b border-gray-100 dark:border-gray-700/50 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onToggleFavorite(customer.id)}
                        aria-label={isFavorite ? `Remove ${customer.name} from favorites` : `Add ${customer.name} to favorites`}
                        aria-pressed={isFavorite}
                        className={`p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isFavorite ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500 hover:text-yellow-400'}`}
                      >
                          <Star size={16} fill={isFavorite ? "currentColor" : "none"} />
                      </button>
                      <ActionMenu 
                        trigger={
                          <button 
                            aria-label={`More actions for ${customer.name}`}
                            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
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