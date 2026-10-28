import Link from 'next/link';
import GradeExplorer from '@/components/GradeExplorer';
import { notFound } from 'next/navigation';
import {
  getScienceGrades,
  getScienceAreaGroups,
  getScienceConcept,
  getScienceEntryPoints,
  scienceAreaColor,
} from '@/lib/science-graph';

export async function generateStaticParams() {
  return getScienceGrades().map(g => ({ grade: String(g) }));
}

export async function generateMetadata({ params }) {
  const { grade } = await params;
  return { title: `Grade ${grade} Science — VidyaSetu` };
}

export default async function ScienceGradePage({ params }) {
  const { grade: gradeStr } = await params;
  const grade = parseInt(gradeStr);
  if (isNaN(grade)) notFound();

  const areaGroups = getScienceAreaGroups(grade);
  if (Object.keys(areaGroups).length === 0) notFound();

  const totalConcepts = Object.values(areaGroups).reduce((s, arr) => s + arr.length, 0);
  const sortedAreas   = Object.keys(areaGroups).sort();
  const entryPoints   = getScienceEntryPoints(grade);
  const entrySlugSet  = new Set(entryPoints.map(e => e.slug));

  const explorerAreas = sortedAreas.map(name => {
    const c = scienceAreaColor(name);
    return {
      name, badge: c.badge, text: c.text, border: c.border, dot: c.dot,
      concepts: areaGroups[name].map(concept => ({
        slug: concept.slug,
        name: concept.canonical_name,
        description: concept.description || '',
        grades: concept.grades,
        isEntry: entrySlugSet.has(concept.slug),
        prereqs: (concept.prerequisites || [])
          .map(slug => getScienceConcept(slug)?.canonical_name)
          .filter(Boolean)
          .slice(0, 2),
      })),
    };
  });

  const accent = {
    toggleOn: 'bg-teal-600 border-teal-600 text-white',
    hoverText: 'group-hover:text-teal-600 dark:group-hover:text-teal-400',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/science" className="hover:text-teal-600 transition-colors">Science</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-gray-100 font-medium">Grade {grade}</span>
      </nav>

      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
            Grade {grade} <span className="text-teal-600 dark:text-teal-400">Science</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {totalConcepts} concept{totalConcepts !== 1 ? 's' : ''} across {sortedAreas.length} areas
          </p>
        </div>
        <div className="flex gap-2">
          {grade > 6 && (
            <Link href={`/science/${grade - 1}`} className="px-3 py-1.5 rounded-lg text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50">← Grade {grade - 1}</Link>
          )}
          {grade < 12 && (
            <Link href={`/science/${grade + 1}`} className="px-3 py-1.5 rounded-lg text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50">Grade {grade + 1} →</Link>
          )}
        </div>
      </div>

      <GradeExplorer base="/science" grade={grade} areas={explorerAreas} accent={accent} />
    </div>
  );
}
