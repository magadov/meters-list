import { types, Instance } from 'mobx-state-tree';
import { AreaCacheStore } from './AreaCacheStore';
import { MetersStore } from './MetersStore';

export const RootStore = types.model('RootStore', {
  areaCache: AreaCacheStore,
  meters: MetersStore,
});

export type RootStoreType = Instance<typeof RootStore>;

export function createRootStore() {
  return RootStore.create({
    areaCache: { areasById: {} },
    meters: {
      meters: [],
      totalCount: 0,
      page: 1,
      status: 'idle',
      errorMessage: '',
    },
  });
}
