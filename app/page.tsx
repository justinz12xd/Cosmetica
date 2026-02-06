"use client"

import { useState, useMemo } from "react"
import { SpaHeader } from "@/components/spa-header"
import { StatsCards } from "@/components/stats-cards"
import { FiltersBar } from "@/components/filters-bar"
import { AppointmentsTable } from "@/components/appointments-table"
import { useAppointments } from "@/hooks/use-appointments"
import { mapDbStatusToUi } from "@/lib/types"
import type { Appointment, AppointmentStatus, DbAppointmentStatus } from "@/lib/types"

export default function Page() {
  const { appointments: rawAppointments, loading, error } = useAppointments()

  // Transform database format to UI format
  const appointments: Appointment[] = useMemo(() => {
    return rawAppointments.map((appt) => {
      const startDate = new Date(appt.start_at)
      return {
        id: appt.id,
        clientName: appt.customer_name || 'Sin nombre',
        clientPhone: appt.customer_phone || 'Sin teléfono',
        service: appt.treatment_name || 'Sin servicio',
        date: startDate.toISOString().split('T')[0],
        time: startDate.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }),
        status: mapDbStatusToUi(appt.status as DbAppointmentStatus),
        notes: appt.notes || undefined
      }
    })
  }, [rawAppointments])

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "todas">("todas")

  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      const matchesSearch =
        a.clientName.toLowerCase().includes(search.toLowerCase()) ||
        a.service.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === "todas" || a.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [appointments, search, statusFilter])

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 font-medium">Error al cargar citas</p>
          <p className="text-sm text-muted-foreground mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <SpaHeader />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Citas Registradas
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Gestiona y visualiza todas las citas de tu spa
            {loading && <span className="ml-2 text-primary">(Actualizando...)</span>}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <StatsCards appointments={appointments} />
          <FiltersBar
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
          <AppointmentsTable appointments={filteredAppointments} />
        </div>
      </main>
    </div>
  )
}
