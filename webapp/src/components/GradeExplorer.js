'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FilterBar, EmptyState } from './FilterBar';

const chip = (active) =>
  `rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
    active ? 'border-peach bg-peach text-ink' : 'border-line bg-cream text-muted hover:text-ink'
  }`;

// Concept list for one grade: live search, "starting points" tab, area chips.
// Receives plain serialisable data from the server page.
export default function GradeExplorer({ base, grade, areas }) {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('all');
  const [activeArea, setActiveArea] = useState(null);

  const query = q.trim().toLowerCase();
  const visible = areas
    .filter(a => !activeArea || a.name === activeArea)
    .map(a => ({
      ...a,
      concepts: a.concepts.filter(c =>
        (tab !== 'start' || c.isEntry) &&
        (!query || c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query))),
    }))
    .filter(a => a.concepts.length > 0);

  const all = areas.flatMap(a => a.concepts);
  const tabs = [
    { id: 'all', label: 'All concepts', count: all.length },
    { id: 'start', label: 'Starting points', count: all.filter(c => c.isEntry).length },
  ];

  return (
    <>
      <FilterBar tabs={tabs} active={tab} onTab={setTab} query={q} onQuery={setQ} placeholder={`Search Grade ${grade} concepts`}>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          <button type="button" onClick={() => setActiveArea(null)} className={chip(!activeArea)}>All areas</button>
          {areas.map(a => (
            <button key={a.name} type="button" onClick={() => setActiveArea(activeArea === a.name ? null : a.name)}
              className={chip(activeArea === a.name)}>
              {a.name} <span className="opacity-60">({a.concepts.length})</span>
            </button>
          ))}
        </div>
      </FilterBar>

      {visible.length === 0 && (
        <EmptyState title="No matching concepts" text="Try a shorter word or clear the filters." />
      )}

      <div className="space-y-10" aria-live="polite">
        {visible.map(area => (
          <section key={area.name}>
            <h2 className="mb-4 flex items-center gap-3 text-xl font-bold tracking-tight text-ink">
              {area.name}
              <span className="warm-card rounded-full px-2.5 py-0.5 text-xs font-semibold">{area.concepts.length}</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {area.concepts.map(c => (
                <Link key={c.slug} href={`${base}/${grade}/${c.slug}`}
                  className="warm-card warm-card-hover flex flex-col rounded-2xl p-5">
                  <h3 className="mb-1.5 font-semibold leading-snug text-ink">{c.name}</h3>
                  <p className="mb-3 line-clamp-2 text-sm text-muted">{c.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {c.isEntry && (
                      <span className="rounded-full bg-peach px-2.5 py-0.5 text-xs font-semibold text-ink">Starting point</span>
                    )}
                    {c.prereqs.map(name => (
                      <span key={name} className="rounded-full bg-peach-soft px-2.5 py-0.5 text-xs text-muted">After: {name}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
