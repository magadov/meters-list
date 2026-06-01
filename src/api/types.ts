export type MeterType =
  | 'ColdWaterAreaMeter'
  | 'HotWaterAreaMeter'
  | string;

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
export interface Meter {
  id: string;
  meter_type: MeterType;
  installation_date: string;
  is_automatic: boolean;
  initial_values: number | number[] | Record<string, number>;
  area: string;
  description: string;
}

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
export interface Area {
  id: string;
  address: string;
  apartment: string;
}
