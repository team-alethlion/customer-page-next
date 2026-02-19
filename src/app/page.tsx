import { fetchCustomersAction, getMetadataAction } from '@/actions/customer';
import { FilterState, SortField, SortOrder } from '@/types';
import DashboardClient from '@/components/DashboardClient';

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;

  const filters: FilterState = {
    search: (resolvedSearchParams.search as string) || '',
    organization: (resolvedSearchParams.organization as string) || '',
    source: (resolvedSearchParams.source as string) || '',
    tag: (resolvedSearchParams.tag as string) || '',
  };

  const sortField: SortField = (resolvedSearchParams.sortField as SortField) || 'dateCreated';
  const sortOrder: SortOrder = (resolvedSearchParams.sortOrder as SortOrder) || 'desc';

  const customers = await fetchCustomersAction(filters, sortField, sortOrder);
  const metadata = await getMetadataAction();

  return (
    <DashboardClient
      customers={customers}
      totalCount={metadata.totalCount}
      uniqueOrganizations={metadata.organizations}
      uniqueSources={metadata.sources}
      currentFilters={filters}
      currentSortField={sortField}
      currentSortOrder={sortOrder}
    />
  );
}
