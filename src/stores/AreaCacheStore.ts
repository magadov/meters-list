import { flow, types } from 'mobx-state-tree';
import { fetchAreasByIds } from '../api/areas';
import type { Area } from '../api/types';

export const AreaModel = types.model('Area', {
  id: types.identifier,
  address: types.optional(types.string, ''),
  apartment: types.optional(types.string, ''),
});

export const AreaCacheStore = types
  .model('AreaCacheStore', {
    areasById: types.map(AreaModel),
  })
  .actions((self) => {
    const loadAreasForIds = flow(function* (ids: string[]) {
      const uniqueIds = [...new Set(ids.filter(Boolean))];
      const missingIds = uniqueIds.filter((id) => !self.areasById.has(id));

      if (missingIds.length === 0) {
        return;
      }

      const areas: Area[] = yield fetchAreasByIds(missingIds);

      areas.forEach((area) => {
        self.areasById.put(area);
      });
    });

    return { loadAreasForIds };
  })
  .views((self) => ({
    getArea(id: string) {
      return self.areasById.get(id);
    },
  }));
