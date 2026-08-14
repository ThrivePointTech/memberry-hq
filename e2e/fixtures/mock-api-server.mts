import { createServer, type Server } from 'node:http'
import {
  MERCHANT_ID,
  CUSTOMER_ID,
  adminMe,
  analyticsOverview,
  analyticsRevenue,
  analyticsSubscriptions,
  merchants,
  merchantDetail,
  merchantStaff,
  merchantStaffInvites,
  customers,
  customerDetail,
} from '../mock-data/fixtures.mts'

// Stands in for memberry-api during e2e runs. memberry-hq's dashboard pages
// fetch data server-side (RSC), so Playwright's browser-level route
// interception can't stub those requests — this is a real HTTP server the
// Next.js server process talks to instead, wired up via NEXT_PUBLIC_API_URL
// in playwright.config.ts.
const routes: Record<string, unknown> = {
  '/admin/auth/me': adminMe,
  '/admin/analytics/overview': analyticsOverview,
  '/admin/analytics/revenue': analyticsRevenue,
  '/admin/analytics/subscriptions': analyticsSubscriptions,
  '/admin/merchants': merchants,
  [`/admin/merchants/${MERCHANT_ID}/detail`]: merchantDetail,
  [`/admin/merchants/${MERCHANT_ID}/staff`]: merchantStaff,
  [`/admin/merchants/${MERCHANT_ID}/staff-invites`]: merchantStaffInvites,
  '/admin/customers': customers,
  [`/admin/customers/${CUSTOMER_ID}`]: customerDetail,
}

export function startMockApiServer(port: number): Server {
  const server = createServer((req, res) => {
    const path = (req.url ?? '').split('?')[0]
    const data = routes[path]

    res.setHeader('Content-Type', 'application/json')

    if (data === undefined) {
      res.writeHead(404)
      res.end(JSON.stringify({ message: `No mock fixture for ${path}` }))
      return
    }

    res.writeHead(200)
    res.end(JSON.stringify({ data }))
  })

  server.listen(port)
  return server
}

const port = Number(process.env.MOCK_API_PORT ?? 4100)
startMockApiServer(port)
console.log(`Mock memberry-api listening on http://localhost:${port}`)
