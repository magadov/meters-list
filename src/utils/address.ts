import type { Area } from '../api/types';

interface AreaLike {
  address?: string;
  apartment?: string;
}

export function formatAreaAddress(area: Area | AreaLike | undefined): string {
  if (!area) {
    return '—';
  }

  const parts: string[] = [];

  if (area.address) {
    parts.push(area.address);
  }

  if (area.apartment) {
    parts.push(area.apartment);
  }

  return parts.length > 0 ? parts.join(', ') : '—';
}
