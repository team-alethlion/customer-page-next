import { Customer, FilterState, SortField, SortOrder, Ticket, Activity } from '../types';
import { filterCustomers, sortCustomers } from '../utils/customerLogic';
import { INITIAL_CUSTOMERS } from '../data/customers';

export interface OrganizationSummary {
  name: string;
  customerCount: number;
  totalTickets: number;
  overdueTickets: number;
  customers: Customer[];
}

class CustomerService {
  private customers: Customer[] = [...INITIAL_CUSTOMERS];

  async getCustomers(filters?: FilterState, sort?: { field: SortField; order: SortOrder }): Promise<Customer[]> {
    let result = [...this.customers];
    if (filters) {
      result = filterCustomers(result, filters);
    }
    if (sort) {
      result = sortCustomers(result, sort.field, sort.order);
    }
    return result;
  }

  async getCustomerById(id: string): Promise<Customer | undefined> {
    return this.customers.find(c => c.id === id);
  }

  async addCustomer(customer: Customer): Promise<Customer> {
    this.customers = [customer, ...this.customers];
    return customer;
  }

  async updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer | undefined> {
    const index = this.customers.findIndex(c => c.id === id);
    if (index !== -1) {
      this.customers[index] = { ...this.customers[index], ...updates };
      return this.customers[index];
    }
    return undefined;
  }

  async addTicket(customerId: string, ticketData: Omit<Ticket, 'id' | 'requestDate'>): Promise<Customer | undefined> {
    const index = this.customers.findIndex(c => c.id === customerId);
    if (index !== -1) {
      const customer = this.customers[index];
      
      const newTicket: Ticket = {
        id: `TC-${Math.floor(100 + Math.random() * 900)}`, // Generate ID like TC-192
        requestDate: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        description: '',
        ...ticketData
      };

      const updatedCustomer = {
        ...customer,
        tickets: [newTicket, ...customer.tickets],
        totalTickets: customer.totalTickets + 1,
        // Increment overdue if priority is high as a simulation logic
        overdueTickets: ticketData.priority === 'High' ? customer.overdueTickets + 1 : customer.overdueTickets
      };

      this.customers[index] = updatedCustomer;
      return updatedCustomer;
    }
    return undefined;
  }

  async updateTicket(customerId: string, ticketId: string, updates: Partial<Ticket>): Promise<Customer | undefined> {
    const customerIndex = this.customers.findIndex(c => c.id === customerId);
    if (customerIndex !== -1) {
      const customer = this.customers[customerIndex];
      const ticketIndex = customer.tickets.findIndex(t => t.id === ticketId);
      
      if (ticketIndex !== -1) {
        const oldTicket = customer.tickets[ticketIndex];
        const timestamp = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        // Generate Activity Description based on what changed
        const changes: string[] = [];
        if (updates.status && updates.status !== oldTicket.status) changes.push(`status to '${updates.status}'`);
        if (updates.priority && updates.priority !== oldTicket.priority) changes.push(`priority to '${updates.priority}'`);
        if (updates.assignedTo && updates.assignedTo !== oldTicket.assignedTo) changes.push(`assignee to '${updates.assignedTo}'`);
        if (updates.type && updates.type !== oldTicket.type) changes.push(`type to '${updates.type}'`);
        if (updates.description !== undefined && updates.description !== oldTicket.description) changes.push(`description`);
        
        let newActivities = [...customer.activities];
        
        if (changes.length > 0) {
            const activity: Activity = {
                id: Math.random().toString(36).substr(2, 9),
                type: 'ticket_update',
                description: `Ticket #${ticketId} updated: changed ${changes.join(', ')}`,
                timestamp: timestamp,
                user: 'Agent' // In a real app, this would be the logged-in user
            };
            newActivities = [activity, ...newActivities];
        }

        const updatedTickets = [...customer.tickets];
        updatedTickets[ticketIndex] = { 
            ...oldTicket, 
            ...updates,
            lastUpdated: timestamp
        };
        
        const updatedCustomer = {
            ...customer,
            tickets: updatedTickets,
            activities: newActivities,
            latestUpdate: 'Just now'
        };
        
        this.customers[customerIndex] = updatedCustomer;
        return updatedCustomer;
      }
    }
    return undefined;
  }

  async deleteCustomers(ids: string[]): Promise<void> {
    this.customers = this.customers.filter(c => !ids.includes(c.id));
  }

  async bulkUpdateCustomers(ids: string[], updates: Partial<Customer>): Promise<void> {
    this.customers = this.customers.map(customer => {
      if (ids.includes(customer.id)) {
        return { ...customer, ...updates };
      }
      return customer;
    });
  }

  getUniqueOrganizations(): string[] {
    return Array.from(new Set(this.customers.map(c => c.organization.name))).sort();
  }

  getUniqueSources(): string[] {
    return Array.from(new Set(this.customers.map(c => c.source))).sort();
  }

  getTotalCount(): number {
    return this.customers.length;
  }

  getOrganizationSummaries(): OrganizationSummary[] {
    const orgMap = new Map<string, OrganizationSummary>();
    
    this.customers.forEach(customer => {
      const orgName = customer.organization.name;
      if (!orgMap.has(orgName)) {
        orgMap.set(orgName, {
          name: orgName,
          customerCount: 0,
          totalTickets: 0,
          overdueTickets: 0,
          customers: []
        });
      }
      const summary = orgMap.get(orgName)!;
      summary.customerCount++;
      summary.totalTickets += customer.totalTickets;
      summary.overdueTickets += customer.overdueTickets;
      summary.customers.push(customer);
    });

    return Array.from(orgMap.values()).sort((a, b) => b.customerCount - a.customerCount);
  }
}

export const customerService = new CustomerService();