'use client';

import { useSearchParams } from 'next/navigation';

import { CatalogueView, type CatalogueViewData } from '@/components/catalogue-view';
import { buildCatalogueHref } from '@/modules/catalogue/domain/build-catalogue-href';
import { parseFilters } from '@/modules/catalogue/domain/parse-filters';
import type { CatalogueFilters } from '@/modules/catalogue/types';

export function CatalogueExplorer(data: CatalogueViewData) {
  const searchParams = useSearchParams();
  const filters = parseFilters(Object.fromEntries(searchParams.entries()));
  const basePath = `/${data.locale}/catalogue`;

  const showFilters = (next: CatalogueFilters) => {
    window.history.pushState(null, '', buildCatalogueHref(basePath, next));
  };

  return (
    <CatalogueView {...data} basePath={basePath} filters={filters} onFiltersChange={showFilters} />
  );
}
