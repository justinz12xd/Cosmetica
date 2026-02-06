export type AppointmentStatus = "confirmada" | "pendiente" | "cancelada" | "completada"

// DB status mapping
export type DbAppointmentStatus = 'requested' | 'confirmed' | 'cancelled' | 'completed'

export interface Appointment {
  id: string
  clientName: string
  clientPhone: string
  service: string
  date: string
  time: string
  status: AppointmentStatus
  notes?: string
}

// Map database status to UI status
export function mapDbStatusToUi(dbStatus: DbAppointmentStatus): AppointmentStatus {
  const statusMap: Record<DbAppointmentStatus, AppointmentStatus> = {
    'requested': 'pendiente',
    'confirmed': 'confirmada',
    'cancelled': 'cancelada',
    'completed': 'completada'
  }
  return statusMap[dbStatus] || 'pendiente'
}

