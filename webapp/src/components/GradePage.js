import Link from 'next/link';
import PageShell from './PageShell';
import GradeExplorer from './GradeExplorer';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

const step = 'warm-card warm-card-hover inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold text-ink';

// Shared grade listing for both subjects.
export default function GradePage({ base, subject, grade, areas }) {
  const total = areas.reduce((s, a) => s + a.concepts.length, 0);

  return (
    <PageShell
      badge={`Grade ${grade}`}
      title={subject}
      subtitle={`${total} concept${total !== 1 ? 's' : ''} across ${areas.length} topic areas. Pick one to start reading.`}
    >
      <nav className="mb-4 flex justify-between gap-3">
        {grade > 6 ? (
          <Link href={`${base}/${grade - 1}`} className={step}><ArrowLeftIcon /> Grade {grade - 1}</Link>
        ) : <span />}
        {grade < 12 && (
          <Link href={`${base}/${grade + 1}`} className={step}>Grade {grade + 1} <ArrowRightIcon /></Link>
        )}
      </nav>
      <GradeExplorer base={base} grade={grade} areas={areas} />
    </PageShell>
  );
}
