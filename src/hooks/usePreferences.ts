
import {
  useMMKVString,
  useMMKVBoolean,
} from 'react-native-mmkv';

import { storage } from '../storage/mmkv';

export type SortOrder = 'asc' | 'desc';

const KEYS = {
  SORT_ORDER: 'pref_sortOrder',
  COMPACT_MODE: 'pref_compactMode',
} as const;

export function usePreferences() {
  const [storedSortOrder, setStoredSortOrder] =
    useMMKVString(KEYS.SORT_ORDER, storage);

  const [storedCompactMode, setStoredCompactMode] =
    useMMKVBoolean(KEYS.COMPACT_MODE, storage);

  const sortOrder: SortOrder =
    storedSortOrder === 'desc' ? 'desc' : 'asc';

  const compactMode = storedCompactMode ?? false;

  return {
    sortOrder,
    compactMode,

    setSortOrder: (value: SortOrder) => {
      setStoredSortOrder(value);
    },

    setCompactMode: (value: boolean) => {
      setStoredCompactMode(value);
    },
  };
}
