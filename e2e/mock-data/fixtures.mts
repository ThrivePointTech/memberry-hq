// Canned memberry-api responses used by the e2e mock server.
// IDs are shared between list and detail fixtures so tests can navigate
// from a table row into its detail page.

export const MERCHANT_ID = '11111111-1111-1111-1111-111111111111'
export const CUSTOMER_ID = '22222222-2222-2222-2222-222222222222'

export const adminMe = {
  id: '99999999-9999-9999-9999-999999999999',
  email: 'admin@getmemberry.com',
  name: 'E2E Admin',
}

export const analyticsOverview = {
  total_merchants: 12,
  active_merchants: 9,
  pending_merchants: 2,
  suspended_merchants: 1,
  total_subscriptions: 340,
  active_subscriptions: 280,
  total_revenue_centavos: '1250000',
  revenue_this_month_centavos: '85000',
  total_transactions: 512,
}

export const analyticsRevenue = [
  { year: 2026, month: 7, total_amount_centavos: '80000', total_net_centavos: '76000', transaction_count: 40 },
  { year: 2026, month: 8, total_amount_centavos: '85000', total_net_centavos: '81000', transaction_count: 44 },
]

export const analyticsSubscriptions = {
  active: 280,
  expired: 30,
  cancelled: 20,
  past_due: 8,
  pending: 2,
}

export const merchants = [
  { id: MERCHANT_ID, name: 'Sunrise Cafe', status: 'active', created_at: '2026-01-15T00:00:00.000Z' },
  { id: '33333333-3333-3333-3333-333333333333', name: 'Pending Bistro', status: 'pending', created_at: '2026-03-01T00:00:00.000Z' },
]

export const merchantDetail = {
  merchant: {
    id: MERCHANT_ID,
    name: 'Sunrise Cafe',
    status: 'active',
    created_at: '2026-01-15T00:00:00.000Z',
    paymongo_keys_configured: true,
  },
  plans: [],
  balance: 42000,
  active_payout_account: null,
  subscription_counts: { active: 10, expired: 1, cancelled: 0, past_due: 0, pending: 0 },
}

export const merchantStaff = [
  {
    id: 'staff-1',
    user_id: null,
    name: 'Ana Reyes',
    gcash_phone: '09171234567',
    contact_phone: null,
    is_active: true,
    created_at: '2026-02-01T00:00:00.000Z',
  },
]

export const merchantStaffInvites: unknown[] = []

export const customers = [
  {
    id: CUSTOMER_ID,
    name: 'Juan Dela Cruz',
    phone: '09171234567',
    email: 'juan@example.com',
    paymongo_customer_id: 'cus_test123',
    created_at: '2026-02-10T00:00:00.000Z',
  },
]

export const customerDetail = {
  customer: {
    id: CUSTOMER_ID,
    name: 'Juan Dela Cruz',
    phone: '09171234567',
    email: 'juan@example.com',
    address: null,
    paymongo_customer_id: 'cus_test123',
    created_at: '2026-02-10T00:00:00.000Z',
  },
  subscriptions: [],
  transactions: [],
  redemptions: [
    {
      redeemed_at: '2026-08-01T00:00:00.000Z',
      amount_redeemed: 1,
      merchant_name: 'Sunrise Cafe',
      plan_name: 'Monthly Coffee',
      plan_service_name: 'Coffee Redemption',
      performer_name: 'Ana Reyes',
    },
  ],
}
