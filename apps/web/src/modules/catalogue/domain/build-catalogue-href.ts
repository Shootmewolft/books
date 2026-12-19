import type { CatalogueFilters } from '@/modules/catalogue/types';

import { FILTER_PARAM_NAMES } from '../constants/filter-param-names';

export function buildCatalogueHref(basePath: string, filters: CatalogueFilters): string {
  const params = new URLSearchParams();

  for (const [filterKey, filterValue] of Object.entries(filters)) {
    if (filterValue === undefined || filterValue === '') continue;
    params.set(FILTER_PARAM_NAMES[filterKey as keyof CatalogueFilters], String(filterValue));
  }

  const query = params.toString();
  return query === '' ? basePath : `${basePath}?${query}`;
}
