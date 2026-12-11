import { getScienceGrades, getScienceConceptsForGrade, getScienceEntryPoints } from '@/lib/science-graph';
import SubjectIndex from '@/components/SubjectIndex';

export const metadata = { title: 'Science — Concept Compass' };

export default function ScienceHome() {
  const grades = getScienceGrades();
  const gradeData = {};
  for (const grade of grades) {
    const concepts = getScienceConceptsForGrade(grade);
    gradeData[grade] = {
      grade,
      count: concepts.length,
      areas: [...new Set(concepts.map(c => c.area || 'General'))],
    };
  }
  const startHere = getScienceEntryPoints(grades[0]).slice(0, 8)
    .map(c => ({ slug: c.slug, name: c.canonical_name, grade: grades[0] }));

  return (
    <SubjectIndex
      base="/science" title="Science"
      tagline="Physics, chemistry and biology together. See how each idea builds on the last, from Grade 6 to Grade 12."
      gradeData={gradeData} startHere={startHere}
    />
  );
}
