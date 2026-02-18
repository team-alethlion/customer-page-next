export interface Ticket {
  id: string;
  title: string;
  type: 'Question' | 'Bug' | 'Feature';
  priority: 'High' | 'Medium' | 'Low';
  assignedTo: string;
  requestDate: string;
  status: 'Open' | 'Closed' | 'Pending';
}

export interface Activity {
  id: string;
  type: 'added_contact' | 'created_by' | 'call' | 'email';
  description: string;
  timestamp: string;
  user?: string;
}

export interface Organization {
  name: string;
  logo: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  secondaryEmail?: string;
  avatar: string;
  phone: string;
  dateCreated: string;
  organization: Organization;
  tags: string[];
  latestUpdate: string;
  source: string;
  location: string;
  timezone: string;
  language: string;
  assignee: string;
  totalTickets: number;
  overdueTickets: number;
  avgResponseTime: string;
  totalResponseTime: string;
  tickets: Ticket[];
  activities: Activity[];
}

export type SortField = 'name' | 'email' | 'dateCreated' | 'organization';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  search: string;
  organization: string;
  source: string;
  tag: string;
}