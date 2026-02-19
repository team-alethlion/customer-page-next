import { fetchCustomerByIdAction } from '@/actions/customer';
import CustomerDetailsClient from '@/components/CustomerDetailsClient';
import { notFound } from 'next/navigation';

export default async function CustomerDetailsPage({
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
    <CustomerDetailsClient customer={customer} />
  );
}
