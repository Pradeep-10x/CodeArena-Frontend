"use client"

import type React from "react"

interface ContestFiltersProps {
  contests: Array<{ status: string }>
  selectedStatus: string
  setSelectedStatus: (status: string) => void
}

const ContestFilters: React.FC<ContestFiltersProps> = ({ contests, selectedStatus, setSelectedStatus }) => {
  // Compute unique statuses from contests
  const statusSet = new Set<string>(contests.map((c) => c.status))
  const statusOptions = ["All", ...Array.from(statusSet)]

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {statusOptions.map((status) => (
        <button
          key={status}
          onClick={() => setSelectedStatus(status)}
          className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm ${
            selectedStatus === status
              ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-neon border border-border-void shadow-lg shadow-cyan-500/25"
              : "text-text-muted hover:text-neon/70 hover:bg-neon/5 border border-transparent hover:border-border-void/60 bg-gray-800/50"
          }`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
        </button>
      ))}
    </div>
  )
}

export default ContestFilters
