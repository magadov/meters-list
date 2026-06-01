import { apiDelete, apiGet } from './client';
import type { Meter, MetersResponse, RawMeter } from './types';

export const PAGE_SIZE = 20;

export interface FetchMetersParams {
  limit?: number;
  offset?: number;
}

export interface MetersPage {
  count: number;
  results: Meter[];
}

function normalizeMeter(raw: RawMeter): Meter {
  return {
    id: raw.id,
    meter_type: Array.isArray(raw._type) ? raw._type[0] : String(raw._type),
    installation_date: raw.installation_date,
    is_automatic: Boolean(raw.is_automatic),
    initial_values: raw.initial_values ?? [],
    area:
      typeof raw.area === 'object' && raw.area !== null
        ? raw.area.id
        : (raw.area ?? ''),
    description: raw.description ?? '',
  };
}

// Fetches a page of meters only. Intentionally does NOT load the related areas
// (apartments) — callers that need addresses request them separately. This keeps
// the meters request lightweight and independently usable.
export async function fetchMeters(
  params: FetchMetersParams = {}
): Promise<MetersPage> {
  const limit = params.limit ?? PAGE_SIZE;
  const offset = params.offset ?? 0;

  const response = await apiGet<MetersResponse>('/meters/', { limit, offset });

  return {
    count: response.count,
    results: response.results.map(normalizeMeter),
  };
}

export async function deleteMeter(meterId: string): Promise<void> {
  await apiDelete(`/meters/${meterId}/`);
}
