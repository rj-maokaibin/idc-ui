import { ChevronDown, Download, RefreshCw, Search } from 'lucide-react'

function Select({ label, value }: { label: string; value: string }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-none">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      <div className="relative">
        <select
          aria-label={label}
          defaultValue={value}
          className="h-10 w-full min-w-0 appearance-none rounded-lg border border-gray-200 bg-card pl-3 pr-9 text-sm font-medium text-gray-700 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900/5 sm:w-40"
        >
          <option>{value}</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
      </div>
    </label>
  )
}

export function ServersToolbar() {
  return (
    <div className="rounded-xl border border-gray-200 bg-card p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-3">
          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search by hostname or IP..."
              aria-label="Search by hostname or IP"
              className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-300 focus:bg-card focus:outline-none focus:ring-2 focus:ring-gray-900/5"
            />
          </div>
          <div className="flex gap-3">
            <Select label="Status" value="All Statuses" />
            <Select label="Product Type" value="All Types" />
            <Select label="Region" value="All Regions" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-card px-3.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <RefreshCw className="size-4 text-gray-400" />
            Refresh
          </button>
          <button
            type="button"
            className="flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-card px-3.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Download className="size-4 text-gray-400" />
            Export
            <ChevronDown className="size-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  )
}
