import { fetchCustomerByIdAction } from '@/actions/customer';
import CustomerTicketsClient from '@/components/CustomerTicketsClient';
import { notFound } from 'next/navigation';

export default async function CustomerTicketsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const customer = await fetchCustomerByIdAction(id);

  if (!customer) {
    notFound();
  }

  return (
    <CustomerTicketsClient initialCustomer={customer} />
  );
}
