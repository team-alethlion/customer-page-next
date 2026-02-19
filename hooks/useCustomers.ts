import { useState, useMemo, useCallback, useEffect } from 'react';
import { Customer, SortField, SortOrder, FilterState } from '../types';
import { fetchCustomersAction, createCustomerAction, getMetadataAction, updateCustomerAction } from '../actions/customer';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [sortField, setSortField] = useState<SortField>('dateCreated');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    organization: '',
    source: '',
    tag: '',
  });

  const [metadata, setMetadata] = useState(() => getMetadataAction());

  const refreshData = useCallback(async () => {
    const filteredAndSorted = await fetchCustomersAction(filters, sortField, sortOrder);
    setCustomers(filteredAndSorted);
    setMetadata(getMetadataAction());
  }, [filters, sortField, sortOrder]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const updateFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      organization: '',
      source: '',
      tag: '',
    });
  }, []);

  const handleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  }, [sortField]);

  const addCustomer = useCallback(async (newCustomerData: Partial<Customer>) => {
    await createCustomerAction(newCustomerData);
    await refreshData();
  }, [refreshData]);

  const updateCustomer = useCallback(async (id: string, updates: Partial<Customer>) => {
    await updateCustomerAction(id, updates);
    await refreshData();
  }, [refreshData]);

  return {
    customers,
    totalCount: metadata.totalCount,
    filteredCount: customers.length,
    filters,
    sortField,
    sortOrder,
    updateFilter,
    resetFilters,
    handleSort,
    addCustomer,
    updateCustomer,
    uniqueOrganizations: metadata.organizations,
    uniqueSources: metadata.sources
  };
};