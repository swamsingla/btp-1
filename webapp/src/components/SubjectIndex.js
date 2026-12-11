import Link from 'next/link';
import PageShell from './PageShell';
import GradeBrowser from './GradeBrowser';

// Shared landing page for a subject (Mathematics / Science).
export default function SubjectIndex({ base, title, tagline, gradeData, startHere }) {
  const grades = Object.values(gradeData);

  return (
    <PageShell badge="Your learning space" title={title} subtitle={tagline}>
      <GradeBrowser base={base} title={title} grades={grades} />

      {startHere.length > 0 && (
        <section className="warm-card mt-8 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-ink">Not sure where to begin?</h2>
          <p className="mb-5 mt-1 text-sm text-muted">These Grade {startHere[0].grade} concepts need nothing else first.</p>
          <div className="flex flex-wrap gap-2">
            {startHere.map(c => (
              <Link key={c.slug} href={`${base}/${c.grade}/${c.slug}`}
                className="rounded-2xl border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-peach">
                {c.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
