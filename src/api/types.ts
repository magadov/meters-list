export type MeterType =
  | 'ColdWaterAreaMeter'
  | 'HotWaterAreaMeter'
  | string;

// Raw meter as returned by the API.
export interface RawMeter {
  id: string;
  _type: string[];
  area: { id: string } | string | null;
  is_automatic: boolean | null;
  description: string | null;
  installation_date: string;
  initial_values: number | number[] | Record<string, number> | null;
}

export interface MetersResponse {
  count: number;
  results: RawMeter[];
}

// Meter normalized into the shape the UI / store work with.
export interface Meter {
  id: string;
  meter_type: MeterType;
  installation_date: string;
  is_automatic: boolean;
  initial_values: number | number[] | Record<string, number>;
  area: string;
  description: string;
}

// Raw area as returned by the API. The address is a single preformatted string
// living under `house`, and the apartment under `str_number_full` ("кв. 105").
export interface RawArea {
  id: string;
  number?: number;
  str_number?: string;
  str_number_full?: string;
  house?: {
    id: string;
    address: string;
  } | null;
}

export interface AreasResponse {
  count: number;
  results: RawArea[];
}

// Area normalized for display.
export interface Area {
  id: string;
  address: string;
  apartment: string;
}
