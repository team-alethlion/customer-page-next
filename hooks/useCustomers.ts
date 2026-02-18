import { useState, useMemo, useCallback } from 'react';
import { Customer, SortField, SortOrder, FilterState } from '../types';
import { filterCustomers, sortCustomers } from '../utils/customerLogic';
import { MOCK_CUSTOMERS } from '../constants';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [sortField, setSortField] = useState<SortField>('dateCreated');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    organization: '',
    source: '',
    tag: '',
  });

  const updateFilter = useCallback((key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSort = useCallback((field: SortField) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  }, [sortField]);

  const addCustomer = useCallback((newCustomer: Customer) => {
    setCustomers((prev) => [newCustomer, ...prev]);
  }, []);

  const filteredAndSortedCustomers = useMemo(() => {
    const filtered = filterCustomers(customers, filters);
    return sortCustomers(filtered, sortField, sortOrder);
  }, [customers, filters, sortField, sortOrder]);

  const uniqueOrganizations = useMemo(() => 
    Array.from(new Set(customers.map(c => c.organization.name))).sort(),
  [customers]);

  const uniqueSources = useMemo(() => 
    Array.from(new Set(customers.map(c => c.source))).sort(),
  [customers]);

  return {
    customers: filteredAndSortedCustomers,
    totalCount: customers.length,
    filteredCount: filteredAndSortedCustomers.length,
    filters,
    sortField,
    sortOrder,
    updateFilter,
    handleSort,
    addCustomer,
    uniqueOrganizations,
    uniqueSources
  };
};