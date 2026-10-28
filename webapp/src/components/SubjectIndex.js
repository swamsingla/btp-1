import Link from 'next/link';
import SearchButton from './SearchButton';

const TIERS = [
  { name: 'Middle School', blurb: 'Build the foundations', grades: [6, 7, 8] },
  { name: 'Secondary', blurb: 'Board-exam years', grades: [9, 10] },
  { name: 'Senior Secondary', blurb: 'Depth and applications', grades: [11, 12] },
];

// Shared landing page for a subject (Mathematics / Science).
// `theme` carries all colour classes so each subject keeps its own identity.
export default function SubjectIndex({ base, title, icon, tagline, theme, graph, areas, gradeData, startHere }) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className={`relative overflow-hidden ${theme.hero}`}>
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className={`absolute -top-20 -left-16 w-80 h-80 rounded-full blur-3xl ${theme.blobA}`} />
          <div className={`absolute -bottom-24 right-0 w-96 h-96 rounded-full blur-3xl ${theme.blobB}`} />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 ${theme.pill}`}>
            <span>{icon}</span> {title} · Grades 6–12
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            {title}, <span className={`bg-clip-text text-transparent ${theme.gradientText}`}>step by step</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">{tagline}</p>

          <SearchButton
            placeholder={`Search ${title.toLowerCase()} concepts…`}
            className="w-full max-w-xl mx-auto flex items-center gap-3 px-5 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-lg text-gray-400 hover:shadow-xl transition-shadow text-base"
          />

          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mt-8">
            {[
              { v: graph.total_concepts, l: 'Concepts' },
              { v: graph.total_edges, l: 'Prerequisite links' },
              { v: areas.length, l: 'Topic areas' },
            ].map(s => (
              <div key={s.l} className="rounded-2xl bg-white/70 dark:bg-white/5 border border-white dark:border-white/10 backdrop-blur py-3 shadow-sm">
                <div className={`text-2xl font-bold ${theme.statText}`}>{s.v}</div>
                <div className="text-xs text-gray-500 dark:text-slate-400">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grades grouped by stage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">Choose your grade</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Every grade is a map of concepts. Start anywhere; the prerequisites will guide you.</p>
        </div>
        <div className="space-y-10">
          {TIERS.map(tier => {
            const items = tier.grades.map(g => gradeData[g]).filter(Boolean);
            if (!items.length) return null;
            return (
              <div key={tier.name}>
                <div className="flex items-baseline gap-3 mb-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">{tier.name}</h3>
                  <span className="text-sm text-gray-400">{tier.blurb}</span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map(d => (
                    <Link key={d.grade} href={`${base}/${d.grade}`}
                      className={`focus-ring group relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden ${theme.cardHover}`}>
                      <div className={`h-1.5 bg-gradient-to-r ${d.bar || theme.bar}`} />
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${d.bar || theme.bar} text-white flex flex-col items-center justify-center shadow-md`}>
                              <span className="text-[10px] uppercase tracking-wide opacity-80 leading-none">Grade</span>
                              <span className="text-2xl font-extrabold leading-none mt-0.5">{d.grade}</span>
                            </div>
                            <div>
                              <div className="font-bold text-gray-900 dark:text-gray-100">{d.count} concepts</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{d.areas.length} topic areas</div>
                            </div>
                          </div>
                          <span className="text-gray-300 group-hover:text-gray-500 group-hover:translate-x-1 transition-all text-xl">→</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {d.areas.slice(0, 4).map(a => (
                            <span key={a.name} className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${a.badge}`}>
                              {a.name.length > 18 ? a.name.split(' ').slice(0, 2).join(' ') : a.name}
                            </span>
                          ))}
                          {d.areas.length > 4 && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">+{d.areas.length - 4} more</span>
                          )}
                        </div>
                        {d.entryCount > 0 && (
                          <div className="mt-4 text-xs text-gray-400">⭐ {d.entryCount} beginner-friendly starting points</div>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Starting points */}
      {startHere.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Not sure where to begin?</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 mb-5">These Grade {startHere[0].grade} concepts need nothing else first.</p>
            <div className="flex flex-wrap gap-2">
              {startHere.map(c => (
                <Link key={c.slug} href={`${base}/${c.grade}/${c.slug}`}
                  className={`focus-ring px-4 py-2 rounded-full text-sm font-medium border transition-colors ${theme.chip}`}>
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">All topic areas in {title}</h2>
        <div className="flex flex-wrap gap-2">
          {areas.map(a => (
            <span key={a.name} className={`px-3 py-1 rounded-full text-xs font-medium ${a.badge}`}>{a.name}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
