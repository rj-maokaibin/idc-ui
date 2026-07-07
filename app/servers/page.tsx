import { Sidebar } from '@/components/dashboard/sidebar'
import { Header } from '@/components/dashboard/header'
import { MobileHeader, MobileTabBar } from '@/components/dashboard/mobile-nav'
import { ServerStatCards } from '@/components/servers/server-stat-cards'
import { ServersToolbar } from '@/components/servers/servers-toolbar'
import { ServersTable } from '@/components/servers/servers-table'
import { ServersRail } from '@/components/servers/servers-rail'
import { ServersMobile } from '@/components/servers/servers-mobile'

export default function ServersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MobileHeader />
        <Header />

        <main className="flex-1 pb-20 lg:pb-0">
          <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {/* Desktop */}
            <div className="hidden lg:block">
              <header className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                  Servers
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your active services and monitor status.
                </p>
              </header>

              <ServerStatCards />

              <div className="mt-6 flex flex-col gap-6 xl:flex-row">
                <div className="flex min-w-0 flex-1 flex-col gap-6">
                  <ServersToolbar />
                  <ServersTable />
                </div>
                <div className="w-full shrink-0 xl:w-80">
                  <ServersRail />
                </div>
              </div>
            </div>

            {/* Mobile */}
            <ServersMobile />
          </div>
        </main>

        <MobileTabBar />
      </div>
    </div>
  )
}
