import { createContext, useContext } from 'react';
import type { RootStoreType } from './RootStore';

export const StoreContext = createContext<RootStoreType | null>(null);

export function useStore(): RootStoreType {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('StoreContext is not provided');
  }
  return store;
}
