import Link from 'next/link';
import SearchButton from '@/components/SearchButton';
import { getGraph, getGrades, getConceptsForGrade } from '@/lib/knowledge-graph';
import { getScienceGraph, getScienceGrades, getScienceConceptsForGrade } from '@/lib/science-graph';

const TIERS = {
  6: 'Middle School', 7: 'Middle School', 8: 'Middle School',
  9: 'Secondary', 10: 'Secondary',
  11: 'Senior Secondary', 12: 'Senior Secondary',
};

const LANGS = [
  { name: 'English', native: 'English' },
  { name: 'Hindi', native: 'हिन्दी' },
  { name: 'Telugu', native: 'తెలుగు' },
  { name: 'Odia', native: 'ଓଡ଼ିଆ' },
];

const STEPS = [
  { n: '1', title: 'Pick a concept', desc: 'Browse by grade and topic, or press Ctrl/⌘ K and search the whole curriculum.' },
  { n: '2', title: 'Check what comes first', desc: 'Every page lists the prerequisites you need, so you never meet an idea before its foundations.' },
  { n: '3', title: 'Read in your language', desc: 'Switch between English, Hindi, Telugu and Odia on the same concept, with the same terms throughout.' },
  { n: '4', title: 'Follow it forward', desc: 'See what the concept unlocks next and walk the path up to Grade 12.' },
];

function SubjectCard({ href, title, blurb, accent, icon, stats }) {
  return (
    <Link href={href}
      className={`group relative overflow-hidden rounded-3xl p-8 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 bg-gradient-to-br ${accent}`}>
      <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10 blur-2xl group-hover:scale-125 transition-transform duration-500" />
      <div className="relative">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-white/85 leading-relaxed mb-6 max-w-md">{blurb}</p>
        <div className="flex gap-6 text-sm mb-6">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-white/75">{s.label}</div>
            </div>
          ))}
        </div>
        <span className="inline-flex items-center gap-2 font-semibold">
          Start exploring <span className="group-hover:translate-x-1 transition-transform">→</span>
        </span>
      </div>
    </Link>
  );
}

function GradeRow({ subject, base, grades, countFor, hover }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">{subject}</h3>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {grades.map(g => (
          <Link key={g} href={`${base}/${g}`}
            className={`group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-3 text-center hover:-translate-y-0.5 hover:shadow-md transition-all ${hover}`}>
            <div className="text-xs text-gray-400">Grade</div>
            <div className="text-xl font-bold text-gray-900 dark:text-gray-100">{g}</div>
            <div className="text-[11px] text-gray-400 mt-0.5">{countFor(g)} concepts</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const maths = getGraph();
  const science = getScienceGraph();
  const mGrades = getGrades();
  const sGrades = getScienceGrades();
  const totalConcepts = maths.total_concepts + science.total_concepts;
  const totalLinks = maths.total_edges + science.total_edges;

  return (
    <div className="min-h-screen">
      {/* ═══ Hero ═══ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-100/70 via-sky-50/50 to-transparent dark:from-slate-950 dark:via-slate-950 dark:to-transparent">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-indigo-400/30 dark:bg-indigo-600/40 blur-3xl animate-float" />
          <div className="absolute top-1/3 -right-24 w-[26rem] h-[26rem] rounded-full bg-teal-300/40 dark:bg-teal-500/35 blur-3xl animate-float-delayed" />
          <div className="absolute -bottom-32 left-1/3 w-[22rem] h-[22rem] rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-600/25 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.35] dark:opacity-[0.07]"
            style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 md:pt-28 md:pb-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/80 dark:bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-8 border border-indigo-100 dark:border-white/15 text-indigo-700 dark:text-slate-200 shadow-sm">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Grades 6–12 · Maths &amp; Science · 4 languages
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.05] tracking-tight text-slate-900 dark:text-white">
            Vidya<span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-teal-500 dark:from-indigo-300 dark:via-sky-300 dark:to-teal-300 bg-clip-text text-transparent">Setu</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-200 font-medium mb-4">
            The bridge between what you know and what comes next.
          </p>
          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-9 leading-relaxed">
            Every concept in the school curriculum is linked to its prerequisites and to what it unlocks,
            and explained in English, Hindi, Telugu and Odia.
          </p>
          <SearchButton
            placeholder="Search a concept, e.g. quadratic equations, photosynthesis…"
            className="w-full max-w-2xl mx-auto flex items-center gap-3 px-5 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-xl hover:shadow-2xl text-gray-400 transition-shadow text-base mb-6"
          />
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/maths"
              className="focus-ring inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5">
              📐 Explore Mathematics
            </Link>
            <Link href="/science"
              className="focus-ring inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-teal-600 text-white font-semibold rounded-xl hover:bg-teal-500 transition-all shadow-lg shadow-teal-500/25 hover:-translate-y-0.5">
              ⚗️ Explore Science
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Stats ═══ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative z-10">
        <div className="grid grid-cols-3 gap-3 sm:gap-6 rounded-3xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl p-5 sm:p-7 text-center">
          {[
            { v: totalConcepts, l: 'Concepts' },
            { v: totalLinks, l: 'Prerequisite links' },
            { v: 4, l: 'Languages' },
          ].map(s => (
            <div key={s.l}>
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">{s.v}</div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Subjects ═══ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SubjectCard
            href="/maths" icon="📐" title="Mathematics"
            blurb="From fractions and integers in Grade 6 to calculus and vectors in Grade 12, laid out as a map you can walk."
            accent="from-indigo-600 to-violet-700"
            stats={[{ value: maths.total_concepts, label: 'concepts' }, { value: mGrades.length, label: 'grades' }]}
          />
          <SubjectCard
            href="/science" icon="⚗️" title="Science"
            blurb="Physics, chemistry and biology together: from matter and living things to electromagnetism and genetics."
            accent="from-teal-600 to-emerald-700"
            stats={[{ value: science.total_concepts, label: 'concepts' }, { value: sGrades.length, label: 'grades' }]}
          />
        </div>
      </section>

      {/* ═══ How it works ═══ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">How it works</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Learn in the right order, in the language you think in.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map(s => (
            <div key={s.n} className="rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 text-white font-bold flex items-center justify-center mb-4">{s.n}</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1.5">{s.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ Languages ═══ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-50 to-teal-50 dark:from-indigo-950/40 dark:to-teal-950/40 border border-indigo-100 dark:border-indigo-900/40 p-8 md:p-10 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Learn in your own language</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
            The same concept, with the same technical terms, in four languages.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {LANGS.map(l => (
              <span key={l.name} className="px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm text-lg font-medium text-gray-800 dark:text-gray-100">
                {l.native}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Grades ═══ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20" id="grades">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">Jump to your grade</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {Object.values(TIERS).filter((v, i, a) => a.indexOf(v) === i).join(' · ')}
          </p>
        </div>
        <div className="space-y-8">
          <GradeRow subject="Mathematics" base="/maths" grades={mGrades}
            countFor={g => getConceptsForGrade(g).length} hover="hover:border-indigo-400" />
          <GradeRow subject="Science" base="/science" grades={sGrades}
            countFor={g => getScienceConceptsForGrade(g).length} hover="hover:border-teal-400" />
        </div>
      </section>
    </div>
  );
}
