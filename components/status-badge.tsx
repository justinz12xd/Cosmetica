import type { AppointmentStatus } from "@/lib/types"

const statusConfig: Record<AppointmentStatus, { label: string; className: string }> = {
  confirmada: {
    label: "Confirmada",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  pendiente: {
    label: "Pendiente",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  completada: {
    label: "Completada",
    className: "bg-sky-50 text-sky-700 border-sky-200",
  },
  cancelada: {
    label: "Cancelada",
    className: "bg-red-50 text-red-600 border-red-200",
  },
}

interface StatusBadgeProps {
  status: AppointmentStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  )
}
