import { Customer, SortField, SortOrder, FilterState } from '../types';

export const filterCustomers = (customers: Customer[], filters: FilterState): Customer[] => {
  return customers.filter((customer) => {
    const matchesSearch = 
      !filters.search || 
      customer.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      customer.email.toLowerCase().includes(filters.search.toLowerCase());
    
    const matchesOrg = 
      !filters.organization || 
      customer.organization.name === filters.organization;
    
    const matchesSource = 
      !filters.source || 
      customer.source === filters.source;
    
    const matchesTag = 
      !filters.tag || 
      customer.tags.includes(filters.tag);

    return matchesSearch && matchesOrg && matchesSource && matchesTag;
  });
};

export const sortCustomers = (customers: Customer[], field: SortField, order: SortOrder): Customer[] => {
  return [...customers].sort((a, b) => {
    let result = 0;
    switch (field) {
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
    return order === 'asc' ? result : -result;
  });
};