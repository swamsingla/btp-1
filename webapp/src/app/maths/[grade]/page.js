import { notFound } from 'next/navigation';
import GradePage from '@/components/GradePage';
import { getGrades, getAreaGroups, getConcept, getEntryPoints } from '@/lib/knowledge-graph';

export async function generateStaticParams() {
  return getGrades().map(g => ({ grade: String(g) }));
}

export async function generateMetadata({ params }) {
  const { grade } = await params;
  return { title: `Grade ${grade} Mathematics — Concept Compass` };
}

export default async function MathsGradePage({ params }) {
  const { grade: gradeStr } = await params;
  const grade = parseInt(gradeStr);
  if (isNaN(grade)) notFound();

  const areaGroups = getAreaGroups(grade);
  if (Object.keys(areaGroups).length === 0) notFound();

  const entrySlugSet = new Set(getEntryPoints(grade).map(e => e.slug));

  const areas = Object.keys(areaGroups).sort().map(name => ({
    name,
    concepts: areaGroups[name].map(concept => ({
      slug: concept.slug,
      name: concept.canonical_name,
      description: concept.description || '',
      isEntry: entrySlugSet.has(concept.slug),
      prereqs: (concept.prerequisites || [])
        .map(slug => getConcept(slug)?.canonical_name)
        .filter(Boolean)
        .slice(0, 2),
    })),
  }));

  return <GradePage base="/maths" subject="Mathematics" grade={grade} areas={areas} />;
}
