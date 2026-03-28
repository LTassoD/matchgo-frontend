import { create } from 'zustand'
import type { Oferta } from '@/types'

interface OfertasState {
  ofertas: Oferta[]
  ofertaActual: Oferta | null
  isLoading: boolean
  filtros: {
    region?: string
    categoria?: string
    estado?: string
  }
  setOfertas: (ofertas: Oferta[]) => void
  setOfertaActual: (oferta: Oferta | null) => void
  addOferta: (oferta: Oferta) => void
  updateOferta: (id: string, updates: Partial<Oferta>) => void
  removeOferta: (id: string) => void
  setFiltros: (filtros: OfertasState['filtros']) => void
  setLoading: (loading: boolean) => void
  reset: () => void
}

export const useOfertasStore = create<OfertasState>((set) => ({
  ofertas: [],
  ofertaActual: null,
  isLoading: false,
  filtros: {},
  
  setOfertas: (ofertas) => set({ ofertas }),
  
  setOfertaActual: (ofertaActual) => set({ ofertaActual }),
  
  addOferta: (oferta) => set((state) => ({
    ofertas: [oferta, ...state.ofertas]
  })),
  
  updateOferta: (id, updates) => set((state) => ({
    ofertas: state.ofertas.map((o) => 
      o.id === id ? { ...o, ...updates } : o
    )
  })),
  
  removeOferta: (id) => set((state) => ({
    ofertas: state.ofertas.filter((o) => o.id !== id)
  })),
  
  setFiltros: (filtros) => set({ filtros }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  reset: () => set({
    ofertas: [],
    ofertaActual: null,
    isLoading: false,
    filtros: {}
  })
}))
