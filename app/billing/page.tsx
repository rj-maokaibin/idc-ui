import { Plus } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { MobileHeader, MobileTabBar } from '@/components/dashboard/mobile-nav'
import { BillingStatCards } from '@/components/billing/billing-stat-cards'
import { SpendingTrend } from '@/components/billing/spending-trend'
import { BillingOverview } from '@/components/billing/billing-overview'
import { InvoiceList } from '@/components/billing/invoice-list'
import {
  PaymentRecordsCard,
  CreditsCard,
  RefundStatusCard,
} from '@/components/billing/detail-cards'

export default function BillingPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MobileHeader />
        <Header />

        <main className="flex-1 pb-20 lg:pb-0">
          <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                  Billing
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your invoices, payments, credits, and refunds.
                </p>
              </div>
              <button
                type="button"
                className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Plus className="size-4" />
                Add Funds
              </button>
            </header>

            <BillingStatCards />

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <SpendingTrend />
              </div>
              <BillingOverview />
            </div>

            <div className="mt-6">
              <InvoiceList />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <PaymentRecordsCard />
              <CreditsCard />
              <RefundStatusCard />
            </div>
          </div>
        </main>

        <MobileTabBar />
      </div>
    </div>
  )
}
