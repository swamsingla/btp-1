'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FilterBar, EmptyState } from './FilterBar';
import { ArrowRightIcon } from './Icons';

const STAGES = [
  { id: 'middle', label: 'Middle', grades: [6, 7, 8] },
  { id: 'secondary', label: 'Secondary', grades: [9, 10] },
  { id: 'senior', label: 'Senior', grades: [11, 12] },
];

// Grade cards for one subject, filtered by school stage and by topic area.
export default function GradeBrowser({ base, title, grades }) {
  const [stage, setStage] = useState('all');
  const [q, setQ] = useState('');

  const inStage = (id) => (id === 'all' ? grades : grades.filter(d => STAGES.find(s => s.id === id).grades.includes(d.grade)));
  const query = q.trim().toLowerCase();
  const visible = inStage(stage).filter(d =>
    !query || `grade ${d.grade}`.includes(query) || d.areas.some(a => a.toLowerCase().includes(query)));

  const tabs = [{ id: 'all', label: 'All grades' }, ...STAGES].map(t => ({ ...t, count: inStage(t.id).length }));

  return (
    <>
      <FilterBar tabs={tabs} active={stage} onTab={setStage} query={q} onQuery={setQ} placeholder="Search grades or topics" />

      {visible.length === 0 ? (
        <EmptyState title="No matching grades" text="Try another topic or choose a different tab." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(d => (
            <Link key={d.grade} href={`${base}/${d.grade}`} className="warm-card warm-card-hover group flex flex-col rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-peach to-peach-deep text-2xl font-bold text-ink">
                  {d.grade}
                </span>
                <span>
                  <span className="block text-lg font-bold text-ink">Grade {d.grade} {title}</span>
                  <span className="block text-sm text-muted">{d.count} concepts · {d.areas.length} topic areas</span>
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.areas.slice(0, 4).map(a => (
                  <span key={a} className="rounded-full bg-peach-soft px-2.5 py-1 text-xs font-medium text-muted">{a}</span>
                ))}
                {d.areas.length > 4 && (
                  <span className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">+{d.areas.length - 4} more</span>
                )}
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink">
                Open grade <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
