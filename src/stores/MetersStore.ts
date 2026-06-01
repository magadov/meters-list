import { flow, types, Instance } from 'mobx-state-tree';
import { deleteMeter, fetchMeters, PAGE_SIZE } from '../api/meters';

export const MeterModel = types.model('Meter', {
  id: types.identifier,
  meter_type: types.string,
  installation_date: types.string,
  is_automatic: types.boolean,
  initial_values: types.frozen<number | number[] | Record<string, number>>(),
  area: types.string,
  description: types.string,
});

export type MeterType = Instance<typeof MeterModel>;

export const MetersStore = types
  .model('MetersStore', {
    meters: types.array(MeterModel),
    totalCount: types.optional(types.number, 0),
    page: types.optional(types.number, 1),
    status: types.optional(
      types.enumeration(['idle', 'loading', 'error']),
      'idle'
    ),
    errorMessage: types.optional(types.string, ''),
    deletingId: types.maybe(types.string),
  })
  .views((self) => ({
    get pageCount() {
      return Math.max(1, Math.ceil(self.totalCount / PAGE_SIZE));
    },
    get offset() {
      return (self.page - 1) * PAGE_SIZE;
    },
    // Area ids of the currently loaded meters. Consumers use this to load the
    // related addresses separately, without coupling it to the meters request.
    get areaIds(): string[] {
      return self.meters.map((meter) => meter.area).filter(Boolean);
    },
  }))
  .actions((self) => {
    // Loads a page of meters only. Addresses (areas) are loaded separately by
    // the UI so the meters request stays independent and lightweight.
    const loadPage = flow(function* (page: number) {
      self.status = 'loading';
      self.errorMessage = '';

      try {
        const response = yield fetchMeters({
          limit: PAGE_SIZE,
          offset: (page - 1) * PAGE_SIZE,
        });

        self.meters.replace(response.results);
        self.totalCount = response.count;
        self.page = page;
        self.status = 'idle';
      } catch (error) {
        self.status = 'error';
        self.errorMessage =
          error instanceof Error ? error.message : 'Ошибка загрузки';
      }
    });

    const deleteMeterById = flow(function* (meterId: string) {
      self.deletingId = meterId;

      try {
        yield deleteMeter(meterId);
        yield loadPage(self.page);
      } catch (error) {
        self.status = 'error';
        self.errorMessage =
          error instanceof Error ? error.message : 'Ошибка удаления';
      } finally {
        self.deletingId = undefined;
      }
    });

    return {
      loadPage,
      deleteMeterById,
    };
  });
