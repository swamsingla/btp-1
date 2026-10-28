import { getGrades, getConceptsForGrade, getGraph, getEntryPoints, getAllAreas, areaColor } from '@/lib/knowledge-graph';
import SubjectIndex from '@/components/SubjectIndex';

export const metadata = { title: 'Mathematics — VidyaSetu' };

const GRADE_BARS = {
  6: 'from-sky-500 to-blue-600', 7: 'from-blue-500 to-indigo-600', 8: 'from-indigo-500 to-violet-600',
  9: 'from-violet-500 to-purple-600', 10: 'from-purple-500 to-fuchsia-600',
  11: 'from-fuchsia-500 to-pink-600', 12: 'from-pink-500 to-rose-600',
};

const theme = {
  hero: 'bg-gradient-to-b from-indigo-100/80 via-violet-50/60 to-transparent dark:from-indigo-950/60 dark:via-transparent',
  blobA: 'bg-indigo-400', blobB: 'bg-violet-400',
  pill: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200',
  gradientText: 'bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-300 dark:to-violet-300',
  statText: 'text-indigo-700 dark:text-indigo-200',
  cardHover: 'hover:border-indigo-300',
  chip: 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100',
  bar: 'from-indigo-500 to-violet-600',
};

export default function MathsHome() {
  const graph = getGraph();
  const grades = getGrades();
  const gradeData = {};
  for (const grade of grades) {
    const concepts = getConceptsForGrade(grade);
    const names = [...new Set(concepts.map(c => c.area || 'General'))];
    gradeData[grade] = {
      grade,
      count: concepts.length,
      bar: GRADE_BARS[grade],
      areas: names.map(n => ({ name: n, badge: areaColor(n).badge })),
      entryCount: getEntryPoints(grade).length,
    };
  }
  const startHere = getEntryPoints(grades[0]).slice(0, 8)
    .map(c => ({ slug: c.slug, name: c.canonical_name, grade: grades[0] }));

  return (
    <SubjectIndex
      base="/maths" title="Mathematics" icon="📐"
      tagline="From fractions in Grade 6 to calculus in Grade 12, laid out as a map. Every concept shows what to learn first and what it unlocks next."
      theme={theme} graph={graph}
      areas={getAllAreas().map(n => ({ name: n, badge: areaColor(n).badge }))}
      gradeData={gradeData} startHere={startHere}
    />
  );
}
