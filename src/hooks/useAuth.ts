'use client'

import { useEffect } from 'react'
import { createClient } from '@/lib/supabase'
import { useAuthStore } from '@/store/authStore'
import type { User, TipoUsuario } from '@/types'

export function useAuth() {
  const { 
    user, 
    empresa, 
    trabajador, 
    isLoading, 
    isAuthenticated,
    setUser,
    setEmpresa,
    setTrabajador,
    setLoading,
    logout 
  } = useAuthStore()

  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (session?.user) {
          const userData: User = {
            id: session.user.id,
            email: session.user.email || '',
            nombre: session.user.user_metadata?.nombre || null,
            avatar_url: session.user.user_metadata?.avatar_url || null,
            tipo: session.user.user_metadata?.tipo as TipoUsuario || 'TRABAJADOR',
            created_at: session.user.created_at
          }
          
          setUser(userData)
          
          if (userData.tipo === 'EMPRESA') {
            const response = await fetch(
              `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/empresas/get?usuario_id=${userData.id}`,
              {
                headers: {
                  'Authorization': `Bearer ${session.access_token}`,
                  'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
                }
              }
            )
            if (response.ok) {
              const data = await response.json()
              if (data.success && data.data) {
                setEmpresa(data.data)
              }
            }
          } else {
            const response = await fetch(
              `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/trabajadores/get?usuario_id=${userData.id}`,
              {
                headers: {
                  'Authorization': `Bearer ${session.access_token}`,
                  'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
                }
              }
            )
            if (response.ok) {
              const data = await response.json()
              if (data.success && data.data) {
                setTrabajador(data.data)
              }
            }
          }
        } else {
          setUser(null)
          setLoading(false)
        }
      } catch (error) {
        console.error('Error getting user:', error)
        setUser(null)
        setLoading(false)
      }
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        logout()
      } else if (session?.user) {
        getUser()
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const signInWithGoogle = async (tipo: 'EMPRESA' | 'TRABAJADOR') => {
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
          redirectTo: `${window.location.origin}/auth/callback?tipo=${tipo}`
        }
      })
      
      if (error) throw error
      
      return { data, error: null }
    } catch (error: any) {
      setLoading(false)
      return { data: null, error: error.message }
    }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      logout()
    } catch (error) {
      console.error('Error signing out:', error)
    } finally {
      setLoading(false)
    }
  }

  return {
    user,
    empresa,
    trabajador,
    isLoading,
    isAuthenticated,
    signInWithGoogle,
    signOut
  }
}
