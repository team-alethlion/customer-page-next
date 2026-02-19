"use server";

import { Customer, FilterState, SortField, SortOrder, Ticket } from '../types';
import { customerService } from '../services/customerService';

export const fetchCustomersAction = async (filters: FilterState, sortField: SortField, sortOrder: SortOrder) => {
  return await customerService.getCustomers(filters, { field: sortField, order: sortOrder });
};

export const fetchCustomerByIdAction = async (id: string) => {
  return await customerService.getCustomerById(id);
};

export const createCustomerAction = async (newCustomerData: Partial<Customer>): Promise<Customer> => {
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
    activities: [],
    description: ''
  };

  return await customerService.addCustomer(newCustomer);
};

export const updateCustomerAction = async (id: string, updates: Partial<Customer>) => {
  return await customerService.updateCustomer(id, updates);
};

export const addTicketAction = async (customerId: string, ticketData: Omit<Ticket, 'id' | 'requestDate'>) => {
  return await customerService.addTicket(customerId, ticketData);
};

export const updateTicketAction = async (customerId: string, ticketId: string, updates: Partial<Ticket>) => {
  return await customerService.updateTicket(customerId, ticketId, updates);
};

export const deleteCustomersAction = async (ids: string[]) => {
  await customerService.deleteCustomers(ids);
};

export const bulkUpdateCustomersAction = async (ids: string[], updates: Partial<Customer>) => {
  await customerService.bulkUpdateCustomers(ids, updates);
};

export const fetchOrganizationSummariesAction = async () => {
  return customerService.getOrganizationSummaries();
};

export const getMetadataAction = async () => {
  return {
    organizations: customerService.getUniqueOrganizations(),
    sources: customerService.getUniqueSources(),
    totalCount: customerService.getTotalCount(),
  };
};
