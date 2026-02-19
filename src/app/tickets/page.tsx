import { fetchCustomersAction } from '@/actions/customer';
import TicketsClient from '@/components/TicketsClient';

export default async function TicketsPage() {
  const customers = await fetchCustomersAction({ search: '', organization: '', source: '', tag: '' }, 'dateCreated', 'desc');

  return (
    <TicketsClient initialCustomers={customers} />
  );
}
