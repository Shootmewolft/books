import type { FormEvent } from 'react';

import { FILTER_PARAM_NAMES } from '@/modules/catalogue/constants/filter-param-names';

interface SearchFieldProps {
  placeholder: string;
  label: string;
  submitLabel: string;
  query: string;
  onSearch: (query: string) => void;
}

export function SearchField({
  placeholder,
  label,
  submitLabel,
  query,
  onSearch,
}: SearchFieldProps) {
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitted = new FormData(event.currentTarget).get(FILTER_PARAM_NAMES.query);
    onSearch(typeof submitted === 'string' ? submitted : '');
  };

  return (
    <form onSubmit={submitSearch} className="relative">
      <label htmlFor="catalogue-search" className="sr-only">
        {label}
      </label>

      <input
        key={query}
        id="catalogue-search"
        type="search"
        name={FILTER_PARAM_NAMES.query}
        defaultValue={query}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full rounded-card border border-edge bg-deep px-4 py-3 pr-24 text-paper placeholder:text-paper-faint focus:border-brass-dim focus:outline-none"
      />

      <button
        type="submit"
        className="-translate-y-1/2 absolute top-1/2 right-2 rounded-card px-3 py-1.5 font-mono text-micro text-paper-faint uppercase tracking-[0.12em] transition-colors hover:text-brass"
      >
        {submitLabel}
      </button>
    </form>
  );
}
