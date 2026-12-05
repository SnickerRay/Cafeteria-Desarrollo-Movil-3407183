import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';
import type { NuevoBebida, Bebida } from '../types';

export const claves = {
  todos: ['bebidas'] as const,
  detalle: (id: number) => ['bebidas', id] as const,
};

export function useLista() {
  return useQuery({
    queryKey: claves.todos,
    queryFn: async () => (await api.get<Bebida[]>('/bebidas')).data,
  });
}

export function useDetalle(id: number) {
  return useQuery({
    queryKey: claves.detalle(id),
    queryFn: async () => (await api.get<Bebida>(`/bebidas/${id}`)).data,
  });
}

export function useCrear() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (nuevo: NuevoBebida) => (await api.post<Bebida>('/bebidas', nuevo)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: claves.todos }),
  });
}
