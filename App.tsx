import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import CustomerListHeader from './components/CustomerListHeader';
import CustomerTable from './components/CustomerTable';
import CustomerPreview from './components/CustomerPreview';
import AddCustomerModal from './components/AddCustomerModal';
import { MOCK_CUSTOMERS } from './constants';
import { Customer, SortField, SortOrder } from './types';

const App: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [sortField, setSortField] = useState<SortField>('dateCreated');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const handleSelectCustomer = (customer: Customer) => {
    // If clicking the same customer, close it (toggle)
    if (selectedCustomer?.id === customer.id) {
        setSelectedCustomer(null);
    } else {
        setSelectedCustomer(customer);
    }
  };

  const handleClosePreview = () => {
    setSelectedCustomer(null);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      // Default to ascending for text fields, but descending feels natural for dates. 
      // Keeping it simple: default new sort to asc.
      setSortOrder('asc');
    }
  };

  const handleAddCustomer = (newCustomerData: Partial<Customer>) => {
    const newCustomer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCustomerData.name || 'Unknown',
      email: newCustomerData.email || 'no-email@example.com',
      phone: newCustomerData.phone || '',
      organization: newCustomerData.organization || { name: 'Unknown', logo: '' },
      
      // Defaults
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
    
    // Add to the beginning of the list
    setCustomers([newCustomer, ...customers]);
    setIsAddModalOpen(false);
  };

  const sortedCustomers = useMemo(() => {
    return [...customers].sort((a, b) => {
      let result = 0;
      switch (sortField) {
        case 'name':
          result = a.name.localeCompare(b.name);
          break;
        case 'email':
          result = a.email.localeCompare(b.email);
          break;
        case 'organization':
          result = a.organization.name.localeCompare(b.organization.name);
          break;
        case 'dateCreated':
          result = new Date(a.dateCreated).getTime() - new Date(b.dateCreated).getTime();
          break;
      }
      return sortOrder === 'asc' ? result : -result;
    });
  }, [customers, sortField, sortOrder]);

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-screen overflow-hidden relative">
        <CustomerListHeader onAddCustomer={() => setIsAddModalOpen(true)} />
        
        <CustomerTable 
          customers={sortedCustomers} 
          onSelectCustomer={handleSelectCustomer}
          selectedCustomerId={selectedCustomer?.id}
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
        
        {/* Detail Drawer - Overlay on top of content */}
        {selectedCustomer && (
           <div className="absolute inset-y-0 right-0 z-20 shadow-xl animate-slide-in-right">
             <CustomerPreview 
               customer={selectedCustomer} 
               onClose={handleClosePreview}
             />
           </div>
        )}

        {/* Add Customer Modal */}
        <AddCustomerModal 
          isOpen={isAddModalOpen} 
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAddCustomer}
        />
      </div>
    </div>
  );
};

export default App;