import { fetchCustomerByIdAction } from '@/actions/customer';
import CustomerActivityClient from '@/components/CustomerActivityClient';
import { notFound } from 'next/navigation';

export default async function CustomerActivityPage({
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
    <CustomerActivityClient customer={customer} />
  );
}
