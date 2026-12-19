import Link from 'next/link';

import { BookGrid } from '@/components/book-grid';
import { CatalogueFilterBar } from '@/components/catalogue-filter-bar';
import { EmptyState } from '@/components/empty-state';
import { SearchField } from '@/components/search-field';
import type { Locale } from '@/i18n/config';
import { format } from '@/i18n/format';
import { getMessages } from '@/i18n/get-messages';
import { applyFilter, type FilterKey } from '@/modules/catalogue/domain/apply-filter';
import { filterBooks } from '@/modules/catalogue/domain/filter-books';
import type { CatalogueBook, CatalogueFilters, Category } from '@/modules/catalogue/types';

const QUERY_KEY: FilterKey = 'query';

export interface CatalogueViewData {
  books: readonly CatalogueBook[];
  categories: readonly Category[];
  tags: readonly string[];
  locale: Locale;
}

interface CatalogueViewProps extends CatalogueViewData {
  basePath: string;
  filters: CatalogueFilters;
  onFiltersChange: (filters: CatalogueFilters) => void;
}

export function CatalogueView({
  books,
  categories,
  tags,
  locale,
  basePath,
  filters,
  onFiltersChange,
}: CatalogueViewProps) {
  const messages = getMessages(locale);
  const visible = filterBooks(books, filters);
  const hasFilters = Object.keys(filters).length > 0;

  const changeFilter = (key: FilterKey, value: string | undefined) => {
    onFiltersChange(applyFilter(filters, key, value));
  };

  return (
    <>
      <p className="call-number mb-8">
        {format(messages.filters.results, { count: visible.length, total: books.length })}
      </p>

      <div className="mb-8 max-w-xl">
        <SearchField
          label={messages.filters.search}
          submitLabel={messages.filters.submit}
          placeholder={messages.filters.searchPlaceholder}
          query={filters.query ?? ''}
          onSearch={(query) => changeFilter(QUERY_KEY, query.trim())}
        />
      </div>

      <div className="mb-12 border-edge border-y py-6">
        <CatalogueFilterBar
          filters={filters}
          categories={categories}
          tags={tags}
          books={books}
          locale={locale}
          onFilterChange={changeFilter}
        />

        {hasFilters && (
          <div className="mt-5">
            <Link
              href={basePath}
              className="text-brass text-small underline decoration-brass-dim underline-offset-4 transition-colors hover:text-brass-glow"
            >
              {messages.filters.clear}
            </Link>
          </div>
        )}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          title={messages.filters.empty}
          hint={messages.filters.emptyHint}
          actionHref={basePath}
          actionLabel={messages.filters.clear}
        />
      ) : (
        <BookGrid books={visible} locale={locale} />
      )}
    </>
  );
}
