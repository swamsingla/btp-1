import { NextResponse } from 'next/server';
import { searchConcepts } from '@/lib/knowledge-graph';
import { searchScienceConcepts } from '@/lib/science-graph';

const shape = (c, subject) => ({
  slug: c.slug,
  subject,
  name: c.canonical_name,
  description: c.description || '',
  area: c.area || 'General',
  grades: c.grades || [],
  prereqCount: (c.prerequisites || []).length,
  leadsToCount: (c.leads_to || []).length,
});

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';

  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  // Interleave so both subjects show up in the top results
  const maths = searchConcepts(q, 10).map(c => shape(c, 'maths'));
  const science = searchScienceConcepts(q, 10).map(c => shape(c, 'science'));
  const results = [];
  for (let i = 0; i < 10; i++) {
    if (maths[i]) results.push(maths[i]);
    if (science[i]) results.push(science[i]);
  }

  return NextResponse.json({ results: results.slice(0, 14) });
}
