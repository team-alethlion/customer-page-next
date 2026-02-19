import { Customer, FilterState, SortField, SortOrder } from '../types';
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