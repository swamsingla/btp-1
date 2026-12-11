import { getGrades, getConceptsForGrade, getEntryPoints } from '@/lib/knowledge-graph';
import SubjectIndex from '@/components/SubjectIndex';

export const metadata = { title: 'Mathematics — Concept Compass' };

export default function MathsHome() {
  const grades = getGrades();
  const gradeData = {};
  for (const grade of grades) {
    const concepts = getConceptsForGrade(grade);
    gradeData[grade] = {
      grade,
      count: concepts.length,
      areas: [...new Set(concepts.map(c => c.area || 'General'))],
    };
  }
  const startHere = getEntryPoints(grades[0]).slice(0, 8)
    .map(c => ({ slug: c.slug, name: c.canonical_name, grade: grades[0] }));

  return (
    <SubjectIndex
      base="/maths" title="Mathematics"
      tagline="From fractions in Grade 6 to calculus in Grade 12. Pick your grade and see what to learn first."
      gradeData={gradeData} startHere={startHere}
    />
  );
}
