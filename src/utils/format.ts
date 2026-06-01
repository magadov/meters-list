import type { Meter } from '../api/types';

export function formatInstallationDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

export function formatAutomatic(value: boolean): string {
  return value ? 'да' : 'нет';
}

export function formatInitialValues(
  values: Meter['initial_values']
): string {
  if (typeof values === 'number') {
    return String(values);
  }

  if (Array.isArray(values)) {
    return values.map(String).join(', ');
  }

  if (values && typeof values === 'object') {
    const nums = Object.values(values).filter(
      (v) => typeof v === 'number'
    ) as number[];
    if (nums.length > 0) {
      return String(nums[0]);
    }
  }

  return '—';
}

export function getMeterTypeLabel(meterType: string): string {
  switch (meterType) {
    case 'ColdWaterAreaMeter':
      return 'ХВС';
    case 'HotWaterAreaMeter':
      return 'ГВС';
    case 'HeatAreaMeter':
      return 'ТПЛ';
    case 'ElectricAreaMeter':
      return 'ЭЛДТ';
    default:
      return meterType;
  }
}
