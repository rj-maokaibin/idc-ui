'use client'

import { useState } from 'react'
import {
  Check,
  Info,
  ListFilter,
  Monitor,
  MoreVertical,
  Power,
  Search,
  X,
} from 'lucide-react'
import { StatusBadge } from '@/components/dashboard/status-badge'
import {
  servers,
  statusLabels,
  statusTones,
  type ServerRow,
} from '@/lib/servers-data'
import { cn } from '@/lib/utils'

const tabs = [
  { key: 'all', label: 'All', dot: '' },
  { key: 'active', label: 'Active', dot: 'bg-emerald-500' },
  { key: 'provisioning', label: 'Provisioning', dot: 'bg-blue-500' },
  { key: 'suspended', label: 'Suspended', dot: 'bg-amber-500' },
]

const statusOptions = [
  { key: 'all', label: 'All', dot: '' },
  { key: 'active', label: 'Active', dot: 'bg-emerald-500' },
  { key: 'provisioning', label: 'Provisioning', dot: 'bg-blue-500' },
  { key: 'suspended', label: 'Suspended', dot: 'bg-amber-500' },
]

const typeOptions = ['VPS', 'Dedicated Server', 'Database', 'Storage']

function ServerCard({
  row,
  selected,
  onToggle,
}: {
  row: ServerRow
  selected: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        'w-full rounded-xl border bg-card p-4 text-left transition-colors',
        selected ? 'border-primary ring-1 ring-primary' : 'border-gray-200',
      )}
    >
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary">
          <row.icon className="size-[18px]" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900">{row.name}</p>
          <p className="truncate text-xs text-gray-400">{row.ref}</p>
        </div>
        <StatusBadge tone={statusTones[row.status]}>
          {statusLabels[row.status]}
        </StatusBadge>
        {selected ? (
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-3.5" />
          </span>
        ) : (
          <span className="flex size-6 shrink-0 items-center justify-center text-gray-300">
            <MoreVertical className="size-4" />
          </span>
        )}
      </div>
      <div className="mt-3 flex items-end justify-between">
        <span className="text-sm text-gray-600">{row.ip}</span>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{row.price}/mo</p>
        </div>
      </div>
      <div className="mt-1 flex items-end justify-between">
        <span className="text-xs text-gray-400">
          {row.nextDue ?? '—'}
          <span className="ml-1">Next due</span>
        </span>
      </div>
    </button>
  )
}

export function ServersMobile() {
  const [activeTab, setActiveTab] = useState('all')
  const [selected, setSelected] = useState<string[]>([])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const toggleOne = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )

  const visible =
    activeTab === 'all'
      ? servers
      : servers.filter((s) => s.status === activeTab)

  return (
    <div className="lg:hidden">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Servers</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your servers and infrastructure.
        </p>
      </header>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search servers by name, IP or ID..."
            aria-label="Search servers"
            className="h-11 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-300 focus:bg-card focus:outline-none focus:ring-2 focus:ring-gray-900/5"
          />
        </div>
        <button
          type="button"
          aria-label="Open filters"
          onClick={() => setFiltersOpen(true)}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-card text-gray-500 transition-colors hover:bg-gray-50"
        >
          <ListFilter className="size-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-4 flex items-center gap-5 overflow-x-auto border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'flex items-center gap-1.5 whitespace-nowrap border-b-2 pb-2.5 text-sm font-medium transition-colors',
              activeTab === tab.key
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500',
            )}
          >
            {tab.label}
            {tab.dot && (
              <span className={cn('size-1.5 rounded-full', tab.dot)} aria-hidden="true" />
            )}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="mt-4 flex flex-col gap-3 pb-4">
        {visible.map((row) => (
          <ServerCard
            key={row.id}
            row={row}
            selected={selected.includes(row.id)}
            onToggle={() => toggleOne(row.id)}
          />
        ))}
      </div>

      {/* Selection action sheet */}
      {selected.length > 0 && (
        <div className="fixed inset-x-0 bottom-16 z-40 border-t border-gray-200 bg-card px-5 pb-4 pt-3 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-200" />
          <p className="text-sm font-medium text-gray-900">
            {selected.length} server{selected.length > 1 ? 's' : ''} selected
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { label: 'Restart', icon: Power, tone: 'text-emerald-600' },
              { label: 'Console', icon: Monitor, tone: 'text-primary' },
              { label: 'Details', icon: Info, tone: 'text-primary' },
            ].map((action) => (
              <button
                key={action.label}
                type="button"
                className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 py-3 transition-colors hover:bg-gray-50"
              >
                <action.icon className={cn('size-6', action.tone)} strokeWidth={1.75} />
                <span className="text-xs font-medium text-gray-700">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Filters drawer */}
      <div
        className={cn(
          'fixed inset-0 z-50',
          filtersOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        aria-hidden={!filtersOpen}
      >
        <div
          className={cn(
            'absolute inset-0 bg-gray-900/40 transition-opacity duration-300',
            filtersOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setFiltersOpen(false)}
        />
        <div
          role="dialog"
          aria-label="Filters"
          className={cn(
            'absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-card transition-transform duration-300',
            filtersOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <h2 className="text-base font-semibold text-gray-900">Filters</h2>
            <button
              type="button"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
              className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5">
            {/* Status */}
            <fieldset>
              <legend className="text-sm font-semibold text-gray-900">Status</legend>
              <div className="mt-3 flex flex-col gap-3">
                {statusOptions.map((opt, i) => (
                  <label key={opt.key} className="flex items-center gap-3 text-sm text-gray-700">
                    <input
                      type="radio"
                      name="status"
                      defaultChecked={i === 0}
                      className="size-4 accent-[var(--primary)]"
                    />
                    <span className="flex items-center gap-1.5">
                      {opt.dot && (
                        <span className={cn('size-1.5 rounded-full', opt.dot)} aria-hidden="true" />
                      )}
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Type */}
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-gray-900">Type</legend>
              <div className="mt-3 flex flex-col gap-3">
                {typeOptions.map((type, i) => (
                  <label key={type} className="flex items-center gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      defaultChecked={i < 3}
                      className="size-4 rounded accent-[var(--primary)]"
                    />
                    {type}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Price Range */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-900">Price Range</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {['Min price', 'Max price'].map((ph) => (
                  <div key={ph} className="relative">
                    <input
                      type="number"
                      placeholder={ph}
                      aria-label={ph}
                      className="h-11 w-full rounded-lg border border-gray-200 bg-card pl-3 pr-12 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/5"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                      USD
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-900">Sort By</p>
              <div className="relative mt-3">
                <select
                  aria-label="Sort by"
                  className="h-11 w-full appearance-none rounded-lg border border-gray-200 bg-card px-3 text-sm font-medium text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/5"
                >
                  <option>Next due date</option>
                  <option>Price</option>
                  <option>Name</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-gray-200 px-5 py-4">
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="rounded-lg border border-gray-200 bg-card px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-gray-50"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
