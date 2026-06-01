import { apiGet } from './client';
import type { Area, AreasResponse } from './types';

export async function fetchAreasByIds(ids: string[]): Promise<Area[]> {
  if (ids.length === 0) {
    return [];
  }

  const response = await apiGet<AreasResponse>('/areas/', {
    id__in: ids,
  });

  return response.results.map((raw) => ({
    id: raw.id,
    address: raw.house?.address ?? '',
    apartment: raw.str_number_full ?? '',
  }));
}
