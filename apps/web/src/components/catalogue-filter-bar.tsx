import { FilterChip } from '@/components/filter-chip';
import { FilterRow } from '@/components/filter-row';
import { LOCALES, type Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/get-messages';
import type { FilterKey } from '@/modules/catalogue/domain/apply-filter';
import type { CatalogueBook, CatalogueFilters, Category, Kind } from '@/modules/catalogue/types';
import { localise } from '@/utils/localise';

const KINDS: readonly Kind[] = ['book', 'guide', 'reference'];
const MAX_VISIBLE_TAGS = 24;

interface CatalogueFilterBarProps {
  filters: CatalogueFilters;
  categories: readonly Category[];
  tags: readonly string[];
  books: readonly CatalogueBook[];
  locale: Locale;
  onFilterChange: (key: FilterKey, value: string | undefined) => void;
}

export function CatalogueFilterBar({
  filters,
  categories,
  tags,
  books,
  locale,
  onFilterChange,
}: CatalogueFilterBarProps) {
  const messages = getMessages(locale);

  const countByCategory = new Map<string, number>();
  for (const book of books) {
    countByCategory.set(book.category, (countByCategory.get(book.category) ?? 0) + 1);
  }

  const activeCategory = categories.find((category) => category.slug === filters.category);
  const select = (key: FilterKey, value: string | undefined) => () => onFilterChange(key, value);

  return (
    <div className="flex flex-col gap-4">
      <FilterRow label={messages.filters.category}>
        <FilterChip
          onSelect={select('category', undefined)}
          label={messages.filters.all}
          isActive={filters.category === undefined}
        />
        {categories.map((category) => (
          <FilterChip
            key={category.slug}
            onSelect={select('category', category.slug)}
            label={localise(category.label, locale)}
            count={countByCategory.get(category.slug) ?? 0}
            isActive={filters.category === category.slug}
            accentVar={`--color-cat-${category.slug}`}
          />
        ))}
      </FilterRow>

      {activeCategory !== undefined && (
        <FilterRow label={messages.filters.subcategory}>
          <FilterChip
            onSelect={select('subcategory', undefined)}
            label={messages.filters.all}
            isActive={filters.subcategory === undefined}
          />
          {activeCategory.subcategories.map((subcategory) => (
            <FilterChip
              key={subcategory.slug}
              onSelect={select('subcategory', subcategory.slug)}
              label={localise(subcategory.label, locale)}
              isActive={filters.subcategory === subcategory.slug}
            />
          ))}
        </FilterRow>
      )}

      <FilterRow label={messages.filters.kind}>
        <FilterChip
          onSelect={select('kind', undefined)}
          label={messages.filters.all}
          isActive={filters.kind === undefined}
        />
        {KINDS.map((kind) => (
          <FilterChip
            key={kind}
            onSelect={select('kind', kind)}
            label={messages.kind[kind]}
            isActive={filters.kind === kind}
          />
        ))}
      </FilterRow>

      <FilterRow label={messages.filters.language}>
        <FilterChip
          onSelect={select('lang', undefined)}
          label={messages.filters.all}
          isActive={filters.lang === undefined}
        />
        {LOCALES.map((code) => (
          <FilterChip
            key={code}
            onSelect={select('lang', code)}
            label={code.toUpperCase()}
            isActive={filters.lang === code}
          />
        ))}
      </FilterRow>

      <FilterRow label={messages.filters.tag}>
        <FilterChip
          onSelect={select('tag', undefined)}
          label={messages.filters.all}
          isActive={filters.tag === undefined}
        />
        {tags.slice(0, MAX_VISIBLE_TAGS).map((tag) => (
          <FilterChip
            key={tag}
            onSelect={select('tag', tag)}
            label={tag}
            isActive={filters.tag === tag}
          />
        ))}
      </FilterRow>
    </div>
  );
}
