"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { AppointmentStatus } from "@/lib/types"

interface FiltersBarProps {
  search: string
  onSearchChange: (value: string) => void
  statusFilter: AppointmentStatus | "todas"
  onStatusFilterChange: (value: AppointmentStatus | "todas") => void
}

const statuses: { value: AppointmentStatus | "todas"; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "confirmada", label: "Confirmadas" },
  { value: "pendiente", label: "Pendientes" },
  { value: "completada", label: "Completadas" },
  { value: "cancelada", label: "Canceladas" },
]

export function FiltersBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}: FiltersBarProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="relative max-w-sm flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por cliente o servicio..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 bg-card"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button
            key={s.value}
            onClick={() => onStatusFilterChange(s.value)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === s.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
