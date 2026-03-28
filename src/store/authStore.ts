import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Empresa, Trabajador } from '@/types'

interface AuthState {
  user: User | null
  empresa: Empresa | null
  trabajador: Trabajador | null
  isLoading: boolean
  isAuthenticated: boolean
  setUser: (user: User | null) => void
  setEmpresa: (empresa: Empresa | null) => void
  setTrabajador: (trabajador: Trabajador | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
  reset: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      empresa: null,
      trabajador: null,
      isLoading: true,
      isAuthenticated: false,
      
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      }),
      
      setEmpresa: (empresa) => set({ empresa }),
      
      setTrabajador: (trabajador) => set({ trabajador }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      logout: () => set({ 
        user: null, 
        empresa: null, 
        trabajador: null,
        isAuthenticated: false,
        isLoading: false
      }),
      
      reset: () => set({
        user: null,
        empresa: null,
        trabajador: null,
        isLoading: true,
        isAuthenticated: false
      })
    }),
    {
      name: 'matchgo-auth',
      partialize: (state) => ({ 
        user: state.user,
        empresa: state.empresa,
        trabajador: state.trabajador,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)
