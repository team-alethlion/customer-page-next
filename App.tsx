import React, { useState, useCallback, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import CustomerListHeader from './components/CustomerListHeader';
import CustomerTable from './components/CustomerTable';
import CustomerPreview from './components/CustomerPreview';
import AddCustomerModal from './components/AddCustomerModal';
import { Customer } from './types';
import { useCustomers } from './hooks/useCustomers';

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
  
  // UI States
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
  };

  const handleClosePreview = () => {
    setSelectedCustomer(null);
  };

  // Preview Navigation Logic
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

  const handleAddCustomerSubmit = (newCustomerData: Partial<Customer>) => {
    const newCustomer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCustomerData.name || 'Unknown',
      email: newCustomerData.email || 'no-email@example.com',
      phone: newCustomerData.phone || '',
      organization: newCustomerData.organization || { name: 'Unknown', logo: '' },
      avatar: `https://i.pravatar.cc/150?u=${Math.random()}`,
      dateCreated: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      tags: ['New'],
      latestUpdate: 'Just now',
      source: 'Manual Entry',
      location: 'Unknown',
      timezone: 'UTC',
      language: 'English',
      assignee: 'Unassigned',
      totalTickets: 0,
      overdueTickets: 0,
      avgResponseTime: '-',
      totalResponseTime: '-',
      tickets: [],
      activities: []
    };
    
    addCustomer(newCustomer);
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
          filters={filters}
          onFilterChange={updateFilter}
          organizations={uniqueOrganizations}
          sources={uniqueSources}
          totalCount={totalCount}
          activeView={activeHeaderView}
          onViewChange={setActiveHeaderView}
        />
        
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
        />
        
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
      </div>
    </div>
  );
};

export default App;