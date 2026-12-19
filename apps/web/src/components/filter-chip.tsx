interface FilterChipProps {
  label: string;
  count?: number;
  isActive: boolean;
  accentVar?: string;
  onSelect: () => void;
}

export function FilterChip({ label, count, isActive, accentVar, onSelect }: FilterChipProps) {
  const activeStyle =
    isActive && accentVar !== undefined
      ? { backgroundColor: `var(${accentVar})`, color: 'var(--color-void)' }
      : undefined;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      style={activeStyle}
      className={`inline-flex cursor-pointer items-baseline gap-1.5 rounded-pill border px-3 py-1 text-small transition-colors ${
        isActive
          ? 'border-transparent bg-brass text-void'
          : 'border-edge text-paper-dim hover:border-edge-bright hover:text-paper'
      }`}
    >
      {label}
      {count !== undefined && (
        <span className="font-mono text-micro tabular-nums opacity-60">{count}</span>
      )}
    </button>
  );
}
