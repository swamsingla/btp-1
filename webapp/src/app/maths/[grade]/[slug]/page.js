import { notFound } from 'next/navigation';
import { getGrades, getConcept, getConceptsForGrade, getRelatedConcepts } from '@/lib/knowledge-graph';
import { getGeneratedPage, getAvailableLanguages } from '@/lib/content';
import ConceptView from '@/components/ConceptView';

export async function generateStaticParams() {
  const params = [];
  for (const grade of getGrades()) {
    for (const concept of getConceptsForGrade(grade)) {
      params.push({ grade: String(grade), slug: concept.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { grade, slug } = await params;
  const concept = getConcept(slug);
  if (!concept) return { title: 'Not Found' };
  return {
    title: `${concept.canonical_name} · Grade ${grade} Maths — Concept Compass`,
    description: concept.description,
  };
}

export default async function ConceptPage({ params, searchParams }) {
  const { grade: gradeStr, slug } = await params;
  const { lang: langParam } = await searchParams;
  const grade = parseInt(gradeStr);
  const concept = getConcept(slug);

  if (!concept || isNaN(grade) || !concept.grades.includes(grade)) notFound();

  // The generated explanation, when this concept has one yet.
  const languages = getAvailableLanguages('maths', grade, slug);
  // Fall back to English when the requested language has no page yet.
  const lang = languages.includes(langParam) ? langParam : 'en';
  const page = getGeneratedPage('maths', grade, slug, lang);

  // Only prerequisites the reader could already have met. A concept can sit at one grade
  // while a prerequisite of it is taught later: separation techniques is a Grade 6 topic
  // whose prerequisite "types of mixtures" is Grade 9, and percentage at Grade 6 lists
  // ratios, which is Grade 7. Those relations are real at the higher grade and the graph
  // is right to hold them, but listing them here, under "study these first",
  // tells a Grade 6 reader to go and read something that has not been taught yet and
  // links them to a grade of it that has no page.
  const prereqs = (concept.prerequisites || [])
    .map(s => getConcept(s))
    .filter(Boolean)
    .filter(pre => pre.grades.some(g => g <= grade));

  // What this concept unlocks
  const leadsTo = (concept.leads_to || [])
    .map(s => getConcept(s))
    .filter(Boolean);

  // Same-area concepts (for sidebar)
  const sameArea = getConceptsForGrade(grade)
    .filter(cc => (cc.area || 'General') === (concept.area || 'General') && cc.slug !== slug)
    .slice(0, 8);

  return (
    <ConceptView
      base="/maths" subjectName="Mathematics" grade={grade} concept={concept}
      prereqs={prereqs} leadsTo={leadsTo} related={getRelatedConcepts(slug)} sameArea={sameArea}
      languages={languages} lang={lang} page={page}
    />
  );
}
