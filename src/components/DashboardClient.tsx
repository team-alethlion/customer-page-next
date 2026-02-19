"use client";

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import CustomerListHeader from '@/components/CustomerListHeader';
import CustomerTable from '@/components/CustomerTable';
import CustomerPreview from '@/components/CustomerPreview';
import { Customer, ColumnId, AVAILABLE_COLUMNS, FilterState, SortField, SortOrder } from '@/types';
import { deleteCustomersAction, bulkUpdateCustomersAction, createCustomerAction, updateCustomerAction } from '@/actions/customer';
import dynamic from 'next/dynamic';

const AddCustomerModal = dynamic(() => import('@/components/AddCustomerModal'));
const OrganizationView = dynamic(() => import('@/components/OrganizationView'));
const BulkEditModal = dynamic(() => import('@/components/BulkEditModal'));
const ConfirmationModal = dynamic(() => import('@/components/ConfirmationModal'));
const SendSMSModal = dynamic(() => import('@/components/SendSMSModal'));
const SendEmailModal = dynamic(() => import('@/components/SendEmailModal'));
const SendWhatsappModal = dynamic(() => import('@/components/SendWhatsappModal'));

interface DashboardClientProps {
  customers: Customer[];
  totalCount: number;
  uniqueOrganizations: string[];
  uniqueSources: string[];
  currentFilters: FilterState;
  currentSortField: SortField;
  currentSortOrder: SortOrder;
}

const DashboardClient: React.FC<DashboardClientProps> = ({
  customers,
  totalCount,
  uniqueOrganizations,
  uniqueSources,
  currentFilters,
  currentSortField,
  currentSortOrder
}) => {
  const router = useRouter();

  // Navigation & View States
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
  
  // Messaging Modals States
  const [isSMSModalOpen, setIsSMSModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false);
  const [customerToMessage, setCustomerToMessage] = useState<Customer | null>(null);
  
  // Deletion Modal State
  const [deletionConfig, setDeletionConfig] = useState<{
    isOpen: boolean;
    ids: string[];
    title: string;
    message: string;
  }>({
    isOpen: false,
    ids: [],
    title: '',
    message: ''
  });

  // Helper to update URL params
  const updateParams = useCallback((newFilters: FilterState, sortField: SortField, sortOrder: SortOrder) => {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.organization) params.set('organization', newFilters.organization);
    if (newFilters.source) params.set('source', newFilters.source);
    if (newFilters.tag) params.set('tag', newFilters.tag);

    params.set('sortField', sortField);
    params.set('sortOrder', sortOrder);

    router.push(`/?${params.toString()}`);
  }, [router]);

  const updateFilter = (key: keyof FilterState, value: string) => {
    const newFilters = { ...currentFilters, [key]: value };
    updateParams(newFilters, currentSortField, currentSortOrder);
  };

  const resetFilters = () => {
    updateParams({ search: '', organization: '', source: '', tag: '' }, 'dateCreated', 'desc');
  };

  const handleSort = (field: SortField) => {
    let newOrder: SortOrder = 'asc';
    if (currentSortField === field) {
      newOrder = currentSortOrder === 'asc' ? 'desc' : 'asc';
    }
    updateParams(currentFilters, field, newOrder);
  };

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

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return;
    setDeletionConfig({
      isOpen: true,
      ids: Array.from(selectedIds),
      title: 'Delete Selected Customers',
      message: `Are you sure you want to delete ${selectedIds.size} customers? This action cannot be undone and will permanently remove all associated data.`
    });
  };

  const handleDeleteOne = (id: string) => {
    const customerName = customers.find(c => c.id === id)?.name || 'this customer';
    setDeletionConfig({
      isOpen: true,
      ids: [id],
      title: 'Delete Customer',
      message: `Are you sure you want to delete ${customerName}? This action cannot be undone.`
    });
  };

  const executeDelete = async () => {
    if (deletionConfig.ids.length === 0) return;
    await deleteCustomersAction(deletionConfig.ids);
    setSelectedIds(new Set());
    router.refresh();
  };

  const handleBulkEditSubmit = async (updates: Partial<Customer>) => {
    if (selectedIds.size === 0) return;
    await bulkUpdateCustomersAction(Array.from(selectedIds), updates);
    setIsBulkEditModalOpen(false);
    setSelectedIds(new Set());
    router.refresh();
  };

  const handleAddCustomerSubmit = async (newCustomerData: Partial<Customer>) => {
    await createCustomerAction(newCustomerData);
    setIsAddModalOpen(false);
    router.refresh();
  };

  // Messaging Handlers
  const handleOpenSMSModal = (customer: Customer) => {
    setCustomerToMessage(customer);
    setIsSMSModalOpen(true);
  };

  const handleOpenEmailModal = (customer: Customer) => {
    setCustomerToMessage(customer);
    setIsEmailModalOpen(true);
  };

  const handleOpenWhatsappModal = (customer: Customer) => {
    setCustomerToMessage(customer);
    setIsWhatsappModalOpen(true);
  };

  const handleSendSMS = (customerId: string, message: string) => {
    const customer = customers.find(c => c.id === customerId);
    console.log(`Sending SMS to ${customer?.name}: ${message}`);
    alert(`SMS sent to ${customer?.name}!`);
    setIsSMSModalOpen(false);
    setCustomerToMessage(null);
  };

  const handleSendEmail = (customerId: string, subject: string, body: string) => {
    const customer = customers.find(c => c.id === customerId);
    console.log(`Sending Email to ${customer?.email}: ${subject} - ${body}`);
    alert(`Email sent to ${customer?.name}!`);
    setIsEmailModalOpen(false);
    setCustomerToMessage(null);
  };

  const handleSendWhatsapp = (customerId: string, message: string) => {
    const customer = customers.find(c => c.id === customerId);
    console.log(`Sending WhatsApp to ${customer?.phone}: ${message}`);
    alert(`WhatsApp message sent to ${customer?.name}!`);
    setIsWhatsappModalOpen(false);
    setCustomerToMessage(null);
  };

  const handleUpdateCustomer = async (id: string, updates: Partial<Customer>) => {
    await updateCustomerAction(id, updates);
    // Refreshing selectedCustomer if it matches
    if (selectedCustomer && selectedCustomer.id === id) {
       setSelectedCustomer(prev => prev ? ({...prev, ...updates}) : null);
    }
    router.refresh();
  };

  const currentPreviewIndex = selectedCustomer 
    ? customers.findIndex(c => c.id === selectedCustomer.id) + 1 
    : 0;

  return (
    <>
      <CustomerListHeader 
        onAddCustomer={() => setIsAddModalOpen(true)} 
        onBulkDelete={handleBulkDelete}
        onBulkEdit={() => setIsBulkEditModalOpen(true)}
        selectedCount={selectedIds.size}
        filters={currentFilters}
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
          sortField={currentSortField}
          sortOrder={currentSortOrder}
          onSort={handleSort}
          selectedIds={selectedIds}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onToggleSelect={handleToggleSelect}
          onSelectAll={handleSelectAll}
          visibleColumns={visibleColumns}
          onDeleteOne={handleDeleteOne}
          onClearFilters={resetFilters}
          onSendSMS={handleOpenSMSModal}
          onSendEmail={handleOpenEmailModal}
          onSendWhatsapp={handleOpenWhatsappModal}
        />
      ) : (
        <OrganizationView />
      )}
      
      {selectedCustomer && (
          <div className="fixed inset-0 z-50 md:absolute md:inset-y-0 md:right-0 md:left-auto md:z-20 md:w-auto shadow-xl animate-slide-in-right">
             <div 
               className="fixed inset-0 bg-gray-900/50 md:hidden z-[-1] backdrop-blur-sm"
               onClick={handleClosePreview}
             />
            <CustomerPreview 
              customer={selectedCustomer} 
              onClose={handleClosePreview}
              onNavigate={navigatePreview}
              onUpdate={handleUpdateCustomer}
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

      <ConfirmationModal 
        isOpen={deletionConfig.isOpen}
        onClose={() => setDeletionConfig(prev => ({ ...prev, isOpen: false }))}
        onConfirm={executeDelete}
        title={deletionConfig.title}
        message={deletionConfig.message}
        confirmLabel="Delete Permanently"
      />

      <SendSMSModal
        isOpen={isSMSModalOpen}
        onClose={() => {
          setIsSMSModalOpen(false);
          setCustomerToMessage(null);
        }}
        customer={customerToMessage}
        onSend={handleSendSMS}
      />

      <SendEmailModal
        isOpen={isEmailModalOpen}
        onClose={() => {
          setIsEmailModalOpen(false);
          setCustomerToMessage(null);
        }}
        customer={customerToMessage}
        onSend={handleSendEmail}
      />

      <SendWhatsappModal
        isOpen={isWhatsappModalOpen}
        onClose={() => {
          setIsWhatsappModalOpen(false);
          setCustomerToMessage(null);
        }}
        customer={customerToMessage}
        onSend={handleSendWhatsapp}
      />
    </>
  );
};

export default DashboardClient;
