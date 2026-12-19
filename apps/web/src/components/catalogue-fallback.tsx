'use client';

import { CatalogueView, type CatalogueViewData } from '@/components/catalogue-view';
import type { CatalogueFilters } from '@/modules/catalogue/types';

const NO_FILTERS: CatalogueFilters = {};

function ignoreFiltersChange(): void {}

export function CatalogueFallback(data: CatalogueViewData) {
  return (
    <CatalogueView
      {...data}
      basePath={`/${data.locale}/catalogue`}
      filters={NO_FILTERS}
      onFiltersChange={ignoreFiltersChange}
    />
  );
}
