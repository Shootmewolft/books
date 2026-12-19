import type { CatalogueFilters } from '@/modules/catalogue/types';

export type FilterKey = keyof CatalogueFilters;

const CATEGORY_KEY: FilterKey = 'category';

export function applyFilter(
  current: CatalogueFilters,
  key: FilterKey,
  value: string | undefined,
): CatalogueFilters {
  const next: CatalogueFilters = { ...current };

  if (value === undefined || value === '') {
    delete next[key];
  } else {
    Object.assign(next, { [key]: value });
  }

  if (key === CATEGORY_KEY) {
    delete next.subcategory;
  }

  return next;
}
