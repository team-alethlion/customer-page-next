import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CustomerListHeader from './components/CustomerListHeader';
import CustomerTable from './components/CustomerTable';
import CustomerPreview from './components/CustomerPreview';
import AddCustomerModal from './components/AddCustomerModal';
import OrganizationView from './components/OrganizationView';
import BulkEditModal from './components/BulkEditModal';
import { Customer, ColumnId, AVAILABLE_COLUMNS } from './types';
import { useCustomers } from './hooks/useCustomers';
import { deleteCustomersAction, bulkUpdateCustomersAction } from './actions/customer';

const App: React.FC = () => {
  const { 
    customers, 
    totalCount, 
    filters, 
    sortField, 
    sortOrder, 
    updateFilter, 
    handleSort, 
    addCustomer,
    uniqueOrganizations,
    uniqueSources
  } = useCustomers();

  // Navigation & View States
  const [activeSidebarItem, setActiveSidebarItem] = useState('Customer');
  const [activeHeaderView, setActiveHeaderView] = useState('Customer List');
  
  // Selection & Favorites
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  
  // Column Visibility State
  const [visibleColumns, setVisibleColumns] = useState<ColumnId[]>(
    AVAILABLE_COLUMNS.map(col => col.id)
  );
  
  // UI States
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBulkEditModalOpen, setIsBulkEditModalOpen] = useState(false);

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleClosePreview = () => {
    setSelectedCustomer(null);
  };

  const handleToggleColumn = (id: ColumnId) => {
    setVisibleColumns(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter(colId => colId !== id);
      }
      return [...prev, id];
    });
  };

  const navigatePreview = (direction: 'prev' | 'next') => {
    if (!selectedCustomer) return;
    const currentIndex = customers.findIndex(c => c.id === selectedCustomer.id);
    if (currentIndex === -1) return;

    let nextIndex = currentIndex;
    if (direction === 'next' && currentIndex < customers.length - 1) {
      nextIndex = currentIndex + 1;
    } else if (direction === 'prev' && currentIndex > 0) {
      nextIndex = currentIndex - 1;
    }
    setSelectedCustomer(customers[nextIndex]);
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(customers.map(c => c.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedIds.size} customers?`)) {
      await deleteCustomersAction(Array.from(selectedIds));
      setSelectedIds(new Set());
      window.location.reload(); 
    }
  };

  const handleBulkEditSubmit = async (updates: Partial<Customer>) => {
    if (selectedIds.size === 0) return;
    await bulkUpdateCustomersAction(Array.from(selectedIds), updates);
    setIsBulkEditModalOpen(false);
    setSelectedIds(new Set());
    window.location.reload();
  };

  const handleDeleteOne = async (id: string) => {
    if (confirm(`Are you sure you want to delete this customer?`)) {
      await deleteCustomersAction([id]);
      window.location.reload();
    }
  };

  const handleAddCustomerSubmit = (newCustomerData: Partial<Customer>) => {
    addCustomer(newCustomerData);
    setIsAddModalOpen(false);
  };

  const currentPreviewIndex = selectedCustomer 
    ? customers.findIndex(c => c.id === selectedCustomer.id) + 1 
    : 0;

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      <Sidebar 
        activeItem={activeSidebarItem} 
        onItemClick={setActiveSidebarItem} 
      />

      <div className="flex flex-col flex-1 h-screen overflow-hidden relative">
        <CustomerListHeader 
          onAddCustomer={() => setIsAddModalOpen(true)} 
          onBulkDelete={handleBulkDelete}
          onBulkEdit={() => setIsBulkEditModalOpen(true)}
          selectedCount={selectedIds.size}
          filters={filters}
          onFilterChange={updateFilter}
          organizations={uniqueOrganizations}
          sources={uniqueSources}
          totalCount={totalCount}
          activeView={activeHeaderView}
          onViewChange={setActiveHeaderView}
          visibleColumns={visibleColumns}
          onToggleColumn={handleToggleColumn}
        />
        
        {activeHeaderView === 'Customer List' ? (
          <CustomerTable 
            customers={customers} 
            onSelectCustomer={handleSelectCustomer}
            selectedCustomerId={selectedCustomer?.id}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
            selectedIds={selectedIds}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onToggleSelect={handleToggleSelect}
            onSelectAll={handleSelectAll}
            visibleColumns={visibleColumns}
            onDeleteOne={handleDeleteOne}
          />
        ) : (
          <OrganizationView />
        )}
        
        {selectedCustomer && (
           <div className="absolute inset-y-0 right-0 z-20 shadow-xl animate-slide-in-right">
             <CustomerPreview 
               customer={selectedCustomer} 
               onClose={handleClosePreview}
               onNavigate={navigatePreview}
               currentIndex={currentPreviewIndex}
               totalCount={customers.length}
             />
           </div>
        )}

        <AddCustomerModal 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddCustomerSubmit}
        />

        <BulkEditModal 
          isOpen={isBulkEditModalOpen}
          onClose={() => setIsBulkEditModalOpen(false)}
          onSave={handleBulkEditSubmit}
          selectedCount={selectedIds.size}
          organizations={uniqueOrganizations}
        />
      </div>
    </div>
  );
};

export default App;