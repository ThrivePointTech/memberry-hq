import { api } from '@/lib/api'
import { CustomersTable, VALID_STATUSES } from '@/components/customers-table'

interface Customer {
  id: string
  name: string
  phone: string | null
  email: string | null
  paymongo_customer_id: string | null
  created_at: string
}

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams
  const activeStatus = status && VALID_STATUSES.includes(status) ? status : ''
  const query = activeStatus ? `?status=${encodeURIComponent(activeStatus)}` : ''
  const customers = await api.get<Customer[]>(`/admin/customers${query}`)

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Customers</h1>
      <CustomersTable customers={customers} activeStatus={activeStatus} />
    </div>
  )
}
