
import { useQuery } from '@tanstack/react-query';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { productos } from '../data/mockData';
import type { Producto } from '../types';

const CACHE_KEY = '@bruma_cafe/products_cache';

async function getProducts(): Promise<Producto[]> {
  const cached = await AsyncStorage.getItem(CACHE_KEY);

  if (cached) {
    try {
      const parsed: unknown = JSON.parse(cached);

      if (Array.isArray(parsed)) {
        return parsed as Producto[];
      }
    } catch {
      await AsyncStorage.removeItem(CACHE_KEY);
    }
  }

  const initialProducts = productos;

  await AsyncStorage.setItem(
    CACHE_KEY,
    JSON.stringify(initialProducts),
  );

  return initialProducts;
}

export function useItems() {
  return useQuery<Producto[]>({
    queryKey: ['productos'],
    queryFn: getProducts,
    staleTime: Infinity,
    retry: 1,
  });
}
