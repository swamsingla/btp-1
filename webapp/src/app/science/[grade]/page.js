import { notFound } from 'next/navigation';
import GradePage from '@/components/GradePage';
import {
  getScienceGrades,
  getScienceAreaGroups,
  getScienceConcept,
  getScienceEntryPoints,
} from '@/lib/science-graph';

export async function generateStaticParams() {
  return getScienceGrades().map(g => ({ grade: String(g) }));
}

export async function generateMetadata({ params }) {
  const { grade } = await params;
  return { title: `Grade ${grade} Science — Concept Compass` };
}

export default async function ScienceGradePage({ params }) {
  const { grade: gradeStr } = await params;
  const grade = parseInt(gradeStr);
  if (isNaN(grade)) notFound();

  const areaGroups = getScienceAreaGroups(grade);
  if (Object.keys(areaGroups).length === 0) notFound();

  const entrySlugSet = new Set(getScienceEntryPoints(grade).map(e => e.slug));

  const areas = Object.keys(areaGroups).sort().map(name => ({
    name,
    concepts: areaGroups[name].map(concept => ({
      slug: concept.slug,
      name: concept.canonical_name,
      description: concept.description || '',
      isEntry: entrySlugSet.has(concept.slug),
      prereqs: (concept.prerequisites || [])
        .map(slug => getScienceConcept(slug)?.canonical_name)
        .filter(Boolean)
        .slice(0, 2),
    })),
  }));

  return <GradePage base="/science" subject="Science" grade={grade} areas={areas} />;
}
