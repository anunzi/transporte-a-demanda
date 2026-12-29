import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from './datos'

const clave = ['reservas']
export const useReservas = () => useQuery({ queryKey: clave, queryFn: api.listar })

// Al guardar un cambio, todas las pantallas que muestran reservas se actualizan solas.
export function useCrear() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: api.crear, onSettled: () => qc.invalidateQueries({ queryKey: clave }) })
}
export function useCambiarEstado() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: api.cambiarEstado, onSettled: () => qc.invalidateQueries({ queryKey: clave }) })
}
