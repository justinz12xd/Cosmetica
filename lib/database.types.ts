export type AppointmentStatus = 'requested' | 'confirmed' | 'cancelled' | 'completed'

export type Database = {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string
          branch_id: string
          customer_id: string
          treatment_id: string
          start_at: string
          end_at: string
          status: AppointmentStatus
          source: string
          google_event_id: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          branch_id: string
          customer_id: string
          treatment_id: string
          start_at: string
          end_at: string
          status?: AppointmentStatus
          source?: string
          google_event_id?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          branch_id?: string
          customer_id?: string
          treatment_id?: string
          start_at?: string
          end_at?: string
          status?: AppointmentStatus
          google_event_id?: string | null
          notes?: string | null
        }
      }
      customers: {
        Row: {
          id: string
          branch_id: string
          telegram_chat_id: string | null
          full_name: string
          phone: string | null
          email: string | null
          created_at: string
        }
      }
      treatments: {
        Row: {
          id: string
          branch_id: string
          name: string
          description: string | null
          duration_min: number
          price: number
          created_at: string
        }
      }
    }
    Views: {
      appointments_pending_view: {
        Row: {
          id: string
          customer_name: string
          customer_phone: string | null
          treatment_name: string
          start_at: string
          end_at: string
          status: AppointmentStatus
          notes: string | null
          created_at: string
        }
      }
    }
  }
}

// Type for the view that we'll use in the frontend
export interface AppointmentView {
  id: string
  customer_name: string
  customer_phone: string | null
  treatment_name: string
  start_at: string
  end_at: string
  status: AppointmentStatus
  notes: string | null
  created_at: string
}
