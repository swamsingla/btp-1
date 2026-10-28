'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';

// Concept list for one grade: live filter, "starting points only" toggle, area chips.
// Receives plain serialisable data from the server page.
export default function GradeExplorer({ base, grade, areas, accent }) {
  const [q, setQ] = useState('');
  const [startOnly, setStartOnly] = useState(false);
  const [activeArea, setActiveArea] = useState(null);

  const query = q.trim().toLowerCase();
  const visible = useMemo(() => areas
    .filter(a => !activeArea || a.name === activeArea)
    .map(a => ({
      ...a,
      concepts: a.concepts.filter(c =>
        (!startOnly || c.isEntry) &&
        (!query || c.name.toLowerCase().includes(query) || c.description.toLowerCase().includes(query))),
    }))
    .filter(a => a.concepts.length > 0), [areas, query, startOnly, activeArea]);

  const shown = visible.reduce((s, a) => s + a.concepts.length, 0);

  return (
    <div>
      {/* Controls */}
      <div className="sticky top-16 z-30 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-[#f3f5fb]/90 dark:bg-[#0b1120]/90 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder={`Filter Grade ${grade} concepts…`}
              className="focus-ring w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400"
            />
          </div>
          <button
            type="button"
            onClick={() => setStartOnly(v => !v)}
            aria-pressed={startOnly}
            className={`focus-ring px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap ${startOnly ? accent.toggleOn : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50'}`}
          >
            ⭐ Starting points only
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          <button type="button" onClick={() => setActiveArea(null)}
            className={`focus-ring px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${!activeArea ? accent.toggleOn : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'}`}>
            All areas
          </button>
          {areas.map(a => (
            <button key={a.name} type="button" onClick={() => setActiveArea(activeArea === a.name ? null : a.name)}
              className={`focus-ring px-3 py-1 rounded-full text-xs font-medium transition-all ${a.badge} ${activeArea === a.name ? 'ring-2 ring-offset-1 ring-gray-400 dark:ring-offset-gray-900' : 'hover:opacity-80'}`}>
              {a.name} <span className="opacity-60">({a.concepts.length})</span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 mb-6" aria-live="polite">
        Showing {shown} concept{shown !== 1 ? 's' : ''}
        <span className="text-gray-400"> · ⭐ means nothing else is needed first</span>
      </p>

      {visible.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-2">🔍</div>
          Nothing matches &quot;{q}&quot;. Try a shorter word or clear the filters.
        </div>
      )}

      <div className="space-y-10">
        {visible.map(area => (
          <section key={area.name} id={area.name.replace(/\s+/g, '-').toLowerCase()} className="scroll-mt-40">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: area.dot }} />
              <h2 className={`text-lg font-bold ${area.text}`}>{area.name}</h2>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${area.badge}`}>{area.concepts.length}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {area.concepts.map(c => (
                <Link key={c.slug} href={`${base}/${grade}/${c.slug}`}
                  className={`focus-ring group relative bg-white dark:bg-gray-800 rounded-xl border ${area.border} hover:shadow-lg hover:-translate-y-0.5 transition-all p-4`}>
                  {c.isEntry && (
                    <span className="absolute top-3 right-3 text-yellow-400 text-xs" title="No prerequisites">⭐</span>
                  )}
                  <h3 className={`font-semibold text-gray-900 dark:text-gray-100 ${accent.hoverText} transition-colors text-sm leading-snug mb-1 pr-5`}>
                    {c.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">{c.description}</p>
                  {c.prereqs.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {c.prereqs.map(name => (
                        <span key={name} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                          <span className="text-gray-400">←</span> {name}
                        </span>
                      ))}
                    </div>
                  )}
                  {c.grades.length > 1 && (
                    <span className="absolute bottom-3 right-3 text-xs text-gray-300 dark:text-gray-600">Gr {c.grades.join(',')}</span>
                  )}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
