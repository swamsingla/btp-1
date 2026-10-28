import { getScienceGrades, getScienceConceptsForGrade, getScienceGraph, getScienceEntryPoints, getAllScienceAreas, scienceAreaColor } from '@/lib/science-graph';
import SubjectIndex from '@/components/SubjectIndex';

export const metadata = { title: 'Science — VidyaSetu' };

const GRADE_BARS = {
  6: 'from-teal-500 to-emerald-600', 7: 'from-emerald-500 to-green-600', 8: 'from-green-500 to-lime-600',
  9: 'from-cyan-500 to-teal-600', 10: 'from-sky-500 to-cyan-600',
  11: 'from-blue-500 to-sky-600', 12: 'from-indigo-500 to-blue-600',
};

const theme = {
  hero: 'bg-gradient-to-b from-teal-100/80 via-emerald-50/60 to-transparent dark:from-teal-950/60 dark:via-transparent',
  blobA: 'bg-teal-400', blobB: 'bg-emerald-400',
  pill: 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-200',
  gradientText: 'bg-gradient-to-r from-teal-600 to-emerald-600 dark:from-teal-300 dark:to-emerald-300',
  statText: 'text-teal-700 dark:text-teal-200',
  cardHover: 'hover:border-teal-300',
  chip: 'bg-teal-50 text-teal-700 border-teal-100 hover:bg-teal-100',
  bar: 'from-teal-500 to-emerald-600',
};

export default function ScienceHome() {
  const graph = getScienceGraph();
  const grades = getScienceGrades();
  const gradeData = {};
  for (const grade of grades) {
    const concepts = getScienceConceptsForGrade(grade);
    const names = [...new Set(concepts.map(c => c.area || 'General'))];
    gradeData[grade] = {
      grade,
      count: concepts.length,
      bar: GRADE_BARS[grade],
      areas: names.map(n => ({ name: n, badge: scienceAreaColor(n).badge })),
      entryCount: getScienceEntryPoints(grade).length,
    };
  }
  const startHere = getScienceEntryPoints(grades[0]).slice(0, 8)
    .map(c => ({ slug: c.slug, name: c.canonical_name, grade: grades[0] }));

  return (
    <SubjectIndex
      base="/science" title="Science" icon="⚗️"
      tagline="Physics, chemistry and biology in one connected map. See how each idea builds on the last, from Grade 6 to Grade 12."
      theme={theme} graph={graph}
      areas={getAllScienceAreas().map(n => ({ name: n, badge: scienceAreaColor(n).badge }))}
      gradeData={gradeData} startHere={startHere}
    />
  );
}
