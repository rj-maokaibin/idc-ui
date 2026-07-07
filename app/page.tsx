import { Clock } from 'lucide-react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { MobileHeader, MobileTabBar } from '@/components/dashboard/mobile-nav'
import { StatCards } from '@/components/dashboard/stat-cards'
import { ServicesCard } from '@/components/dashboard/services-card'
import { RenewalsCard } from '@/components/dashboard/renewals-card'
import { TicketsCard } from '@/components/dashboard/tickets-card'
import { AnnouncementsCard } from '@/components/dashboard/announcements-card'

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MobileHeader />
        <Header />

        <main className="flex-1 pb-20 lg:pb-0">
          <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <header className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Dashboard
              </h1>
              <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                Welcome back, John! Here&apos;s what&apos;s happening with your account.
              </p>
            </header>

            <StatCards />

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
              <ServicesCard />
              <RenewalsCard />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
              <TicketsCard />
              <AnnouncementsCard />
            </div>

            <footer className="mt-8 flex flex-col items-center gap-1 border-t border-border pt-6 text-center text-xs text-muted-foreground">
              <p className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                Showing data in your local time zone (UTC +00:00)
              </p>
              <p className="lg:hidden">&copy; 2025 HostPro, Inc. All rights reserved.</p>
            </footer>
          </div>
        </main>

        <MobileTabBar />
      </div>
    </div>
  )
}
