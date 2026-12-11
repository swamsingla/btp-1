'use client';
import { BookIcon, SearchIcon } from './Icons';

/** Tabs with counts on the left, a search box on the right, optional extra row below. */
export function FilterBar({ tabs, active, onTab, query, onQuery, placeholder, children }) {
  return (
    <div className="warm-card mb-8 rounded-3xl p-3 sm:p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2 sm:gap-4">
          {tabs.map(t => (
            <button key={t.id} type="button" onClick={() => onTab(t.id)} aria-pressed={active === t.id}
              className={`inline-flex items-center gap-3 rounded-2xl px-4 sm:px-6 py-2.5 text-sm sm:text-base font-semibold transition-colors ${
                active === t.id ? 'bg-peach text-ink shadow-md shadow-peach/30' : 'text-muted hover:text-ink'
              }`}>
              {t.label}
              <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs text-ink">{t.count}</span>
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:max-w-sm">
          <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={e => onQuery(e.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
            className="focus-ring w-full rounded-2xl border border-line bg-cream py-2.5 pl-11 pr-4 text-base text-ink placeholder:text-muted"
          />
        </label>
      </div>
      {children}
    </div>
  );
}

export function EmptyState({ title, text }) {
  return (
    <div className="warm-card rounded-3xl px-6 py-16 text-center">
      <BookIcon className="mx-auto mb-4 h-14 w-14 text-peach" />
      <p className="text-xl font-semibold text-ink">{title}</p>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}
