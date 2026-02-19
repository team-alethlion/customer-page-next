export interface Ticket {
  id: string;
  title: string;
  description?: string;
  type: 'Question' | 'Bug' | 'Feature';
  priority: 'High' | 'Medium' | 'Low';
  assignedTo: string;
  requestDate: string;
  status: 'Open' | 'Closed' | 'Pending';
  lastUpdated?: string;
}

export interface Activity {
  id: string;
  type: 'added_contact' | 'created_by' | 'call' | 'email' | 'ticket_update';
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
  description?: string;
}

export type SortField = 'name' | 'email' | 'dateCreated' | 'organization';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  search: string;
  organization: string;
  source: string;
  tag: string;
}

export type ColumnId = 'name' | 'email' | 'phone' | 'dateCreated' | 'organization' | 'tags' | 'latestUpdate';

export interface ColumnDefinition {
  id: ColumnId;
  label: string;
  sortable: boolean;
}

export const AVAILABLE_COLUMNS: ColumnDefinition[] = [
  { id: 'name', label: 'Name', sortable: true },
  { id: 'email', label: 'Email', sortable: true },
  { id: 'phone', label: 'Phone number', sortable: false },
  { id: 'dateCreated', label: 'Date created', sortable: true },
  { id: 'organization', label: 'Organization', sortable: true },
  { id: 'tags', label: 'Tags', sortable: false },
  { id: 'latestUpdate', label: 'Latest update', sortable: false },
];