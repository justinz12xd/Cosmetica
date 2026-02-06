'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { AppointmentView } from '@/lib/database.types'
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js'

interface UseAppointmentsResult {
  appointments: AppointmentView[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useAppointments(): UseAppointmentsResult {
  const [appointments, setAppointments] = useState<AppointmentView[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('appointments_pending_view')
        .select('*')
        .order('start_at', { ascending: true })

      if (fetchError) {
        throw fetchError
      }

      setAppointments(data || [])
    } catch (err) {
      console.error('Error fetching appointments:', err)
      setError(err instanceof Error ? err.message : 'Error al cargar citas')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Fetch initial data
    fetchAppointments()

    // Subscribe to real-time changes on appointments table
    const channel = supabase
      .channel('appointments-realtime')
      .on(
        'postgres_changes',
        {
          event: '*', // Listen to INSERT, UPDATE, DELETE
          schema: 'public',
          table: 'appointments'
        },
        (payload: RealtimePostgresChangesPayload<Record<string, unknown>>) => {
          console.log('Real-time update received:', payload)
          // Refetch all appointments when any change occurs
          // This ensures we get the joined data from the view
          fetchAppointments()
        }
      )
      .subscribe((status) => {
        console.log('Realtime subscription status:', status)
      })

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel)
    }
  }, [fetchAppointments])

  return {
    appointments,
    loading,
    error,
    refetch: fetchAppointments
  }
}
