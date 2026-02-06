import { CalendarCheck, Clock, CheckCircle2, XCircle } from "lucide-react"
import type { Appointment } from "@/lib/types"

interface StatsCardsProps {
  appointments: Appointment[]
}

export function StatsCards({ appointments }: StatsCardsProps) {
  const total = appointments.length
  const confirmed = appointments.filter((a) => a.status === "confirmada").length
  const pending = appointments.filter((a) => a.status === "pendiente").length
  const completed = appointments.filter((a) => a.status === "completada").length
  const cancelled = appointments.filter((a) => a.status === "cancelada").length

  const stats = [
    {
      label: "Total Citas",
      value: total,
      icon: CalendarCheck,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Confirmadas",
      value: confirmed,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pendientes",
      value: pending,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completadas",
      value: completed,
      icon: CheckCircle2,
      color: "bg-sky-50 text-sky-600",
    },
    {
      label: "Canceladas",
      value: cancelled,
      icon: XCircle,
      color: "bg-red-50 text-red-500",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}>
              <stat.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
