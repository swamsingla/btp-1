import Link from 'next/link';
import { ArrowRightIcon, CheckIcon } from '@/components/Icons';
import { getConcept, getConceptsForGrade } from '@/lib/knowledge-graph';
import { getGeneratedPage, LANGUAGES } from '@/lib/content';
import { renderMarkdown } from '@/lib/markdown';

// The lesson shown inside the tablet, and the concept used for the "study first" card.
const PREVIEW = { grade: 6, slug: 'angles' };
const PATH_EXAMPLE = { grade: 10, slug: 'quadratic-equations' };

function DevicePreview() {
  const concept = getConcept(PREVIEW.slug);
  const page = getGeneratedPage('maths', PREVIEW.grade, PREVIEW.slug, 'en');
  const siblings = getConceptsForGrade(PREVIEW.grade).slice(0, 14);

  return (
    <div className="mx-auto max-w-5xl px-4">
      <Link href={`/maths/${PREVIEW.grade}/${PREVIEW.slug}`} className="block" aria-label="Open a sample lesson">
        <div className="device rounded-[2rem] border-[3px] border-[#7d6547] bg-[#37251f] p-3 sm:p-6 shadow-[0_40px_70px_-20px_rgba(55,37,31,0.55)]">
          <div className="flex h-[22rem] sm:h-[34rem] overflow-hidden rounded-2xl bg-cream" inert>
            <div className="hidden sm:block w-14 shrink-0 bg-gradient-to-b from-[#ffd0b3] to-[#ffb48d]" />
            <div className="hidden md:block w-52 shrink-0 border-r border-line bg-[#f5e6d4] p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Grade {PREVIEW.grade} Maths</p>
              <ul className="space-y-1">
                {siblings.map(c => (
                  <li key={c.slug}
                    className={`truncate rounded-lg px-2.5 py-1.5 text-xs ${c.slug === PREVIEW.slug ? 'bg-peach font-semibold text-ink' : 'text-muted'}`}>
                    {c.canonical_name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 flex-1 overflow-hidden px-5 py-4 sm:px-8">
              <p className="text-2xl font-bold tracking-tight text-ink">{concept?.canonical_name}</p>
              {page && (
                <div className="lesson origin-top-left text-sm [&_h2]:!mt-4 [&_h2]:!text-lg [&_h3]:!text-base [&_p]:!my-2 [&_ul]:!my-2"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(page.body) }} />
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

// A framed panel with a small card in it, like the screenshots on the reference design.
function Frame({ tone, children }) {
  return (
    <div className="mx-auto w-full max-w-md lg:max-w-none rounded-3xl border border-line bg-cream p-5 sm:p-8 shadow-[0_24px_50px_-20px_rgba(61,44,36,0.28)]">
      <div className={`p-5 sm:p-9 ${tone}`}>
        <div className="rounded-2xl bg-[#fbf0e4] p-5 shadow-[0_12px_30px_-10px_rgba(61,44,36,0.35)]">{children}</div>
      </div>
    </div>
  );
}

function PathCard() {
  const concept = getConcept(PATH_EXAMPLE.slug);
  if (!concept) return null;
  const prereqs = (concept.prerequisites || []).map(getConcept).filter(Boolean).slice(0, 3);

  return (
    <Frame tone="bg-gradient-to-br from-[#ffc09f] to-[#ffab80]">
      <p className="mb-3 text-lg font-semibold text-ink">Study these first</p>
      <ul className="space-y-2">
        {prereqs.map(p => (
          <li key={p.slug} className="flex items-center gap-3 rounded-lg bg-peach-soft px-3 py-2 text-sm text-ink">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-ink text-cream">
              <CheckIcon className="h-3 w-3" />
            </span>
            {p.canonical_name}
          </li>
        ))}
      </ul>
      <p className="mb-2 mt-4 text-lg font-semibold text-ink">Then learn</p>
      <p className="rounded-lg border border-peach-deep px-3 py-2 text-sm font-semibold text-ink">{concept.canonical_name}</p>
    </Frame>
  );
}

function LanguageCard() {
  return (
    <Frame tone="bg-[#e5dbd1]">
      <p className="mb-3 text-lg font-semibold text-ink">Which language do you read in?</p>
      <ul className="space-y-2">
        {Object.entries(LANGUAGES).map(([code, l], i) => (
          <li key={code} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink ${i < 2 ? 'bg-peach-soft' : ''}`}>
            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded ${i < 2 ? 'bg-ink text-cream' : 'border-2 border-ink'}`}>
              {i < 2 && <CheckIcon className="h-3 w-3" />}
            </span>
            {l.native}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip bg-cream">
      <section className="px-4 pb-12 pt-32 sm:pt-52 text-center">
        <h1 className="text-ink">
          <span className="block text-3xl sm:text-5xl font-medium tracking-tight">Learn Maths and Science with</span>
          <span className="mt-1 block text-5xl sm:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight">
            Connected Concepts.
          </span>
        </h1>
      </section>

      <DevicePreview />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:py-36 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <PathCard />
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl sm:text-5xl font-bold leading-none tracking-tight text-ink">Know what comes first.</h2>
          <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted">
            Every concept from Grade 6 to Grade 12 is linked to what you need before it and what it opens up next.
          </p>
          <Link href="/maths"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-peach px-8 py-4 text-lg font-semibold text-ink shadow-lg shadow-peach/40 transition-transform hover:-translate-y-0.5">
            Explore Mathematics <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 sm:pb-36 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold leading-none tracking-tight text-ink">Learning in your own language.</h2>
          <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted">
            Read the same concept in English, Hindi, Telugu or Odia, and switch whenever you like.
          </p>
          <Link href="/science"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-peach px-8 py-4 text-lg font-semibold text-ink transition-colors hover:bg-peach-soft">
            Explore Science <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </div>
        <LanguageCard />
      </section>
    </div>
  );
}
