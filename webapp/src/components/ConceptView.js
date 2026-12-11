import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import ConceptContent from './ConceptContent';
import { renderMarkdown } from '@/lib/markdown';
import { ArrowLeftIcon, ArrowRightIcon, BookIcon, SparklesIcon } from './Icons';

const heading = 'mb-4 text-xl font-bold tracking-tight text-ink';

function LinkCard({ href, name, meta, direction }) {
  return (
    <Link href={href} className="warm-card warm-card-hover flex items-center gap-3 rounded-2xl px-4 py-3">
      {direction === 'back' && <ArrowLeftIcon className="h-4 w-4 shrink-0 text-peach-deep" />}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">{name}</span>
        <span className="block truncate text-xs text-muted">{meta}</span>
      </span>
      {direction === 'next' && <ArrowRightIcon className="h-4 w-4 shrink-0 text-peach-deep" />}
    </Link>
  );
}

/**
 * The lesson page shared by both subjects. The route files resolve the graph data;
 * `prereqs`, `leadsTo` and `related` are concept objects, `sameArea` the sidebar list.
 */
export default function ConceptView({
  base, subjectName, grade, concept, prereqs, leadsTo, related = [], sameArea, languages, lang, page,
}) {
  const { slug } = concept;
  const area = concept.area || 'General';
  const otherGrades = concept.grades.filter(g => g !== grade);
  const meta = (c, g) => `${c.area || 'General'} · Grade ${g}`;

  return (
    <div className="wave-bg min-h-screen px-4 pb-20 pt-28 sm:px-6">
      <div className="mx-auto max-w-[76rem]">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href={base} className="hover:text-ink">{subjectName}</Link>
          <span>/</span>
          <Link href={`${base}/${grade}`} className="hover:text-ink">Grade {grade}</Link>
        </nav>

        <header className="mb-8 text-center">
          <span className="warm-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink">
            <SparklesIcon className="h-4 w-4 text-peach-deep" /> {area} · Grade {grade}
          </span>
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-ink">{concept.canonical_name}</h1>
        </header>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          <div className="min-w-0 lg:col-span-3">
            {prereqs.length > 0 && (
              <section className="mb-8">
                <h2 className={heading}>Study these first</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {prereqs.map(pre => {
                    const target = pre.grades.includes(grade)
                      ? grade
                      : Math.max(...pre.grades.filter(g => g <= grade));
                    return (
                      <LinkCard key={pre.slug} direction="back" href={`${base}/${target}/${pre.slug}`}
                        name={pre.canonical_name} meta={meta(pre, target)} />
                    );
                  })}
                </div>
              </section>
            )}

            <section className="mb-8">
              {page ? (
                <article>
                  <LanguageSwitcher available={languages} current={lang} basePath={`${base}/${grade}/${slug}`} />
                  <div className="warm-card lesson rounded-3xl px-5 py-6 sm:px-10 sm:py-8" lang={lang === 'od' ? 'or' : lang}>
                    <ConceptContent html={renderMarkdown(page.body)} />
                  </div>
                </article>
              ) : (
                <div className="warm-card rounded-3xl px-6 py-16 text-center">
                  <BookIcon className="mx-auto mb-4 h-14 w-14 text-peach" />
                  <p className="text-xl font-semibold text-ink">Content coming soon</p>
                  <p className="mx-auto mt-2 max-w-md text-muted">
                    The lesson for {concept.canonical_name} has not been added yet.
                  </p>
                </div>
              )}
            </section>

            {leadsTo.length > 0 && (
              <section className="mb-8">
                <h2 className={heading}>Study these next</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {leadsTo.map(next => {
                    const target = next.grades.includes(grade) ? grade : next.grades[0];
                    return (
                      <LinkCard key={next.slug} direction="next" href={`${base}/${target}/${next.slug}`}
                        name={next.canonical_name} meta={meta(next, target)} />
                    );
                  })}
                </div>
              </section>
            )}

            {related.length > 0 && (
              <section className="mb-8">
                <h2 className={heading}>Related topics</h2>
                <div className="flex flex-wrap gap-2">
                  {related.map(rel => (
                    <Link key={rel.slug} href={`${base}/${rel.grades.includes(grade) ? grade : rel.grades[0]}/${rel.slug}`}
                      className="rounded-2xl border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-peach">
                      {rel.canonical_name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {otherGrades.length > 0 && (
              <section className="mb-8">
                <h2 className={heading}>This concept at different levels</h2>
                <div className="flex flex-wrap gap-2">
                  {concept.grades.map(g => (
                    <Link key={g} href={`${base}/${g}/${slug}`} aria-current={g === grade ? 'page' : undefined}
                      className={`rounded-2xl border px-5 py-2 text-sm font-semibold transition-colors ${
                        g === grade ? 'border-peach bg-peach text-ink' : 'border-line bg-cream text-muted hover:text-ink'
                      }`}>
                      Grade {g}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-line pt-6 text-sm font-semibold text-ink">
              <Link href={`${base}/${grade}`} className="inline-flex items-center gap-2">
                <ArrowLeftIcon /> Back to Grade {grade}
              </Link>
              <Link href={base} className="inline-flex items-center gap-2">
                All grades <ArrowRightIcon />
              </Link>
            </div>
          </div>

          {sameArea.length > 0 && (
            <aside className="hidden lg:block">
              <div className="warm-card sticky top-24 rounded-3xl p-5">
                <h2 className="mb-3 text-sm font-bold text-ink">More in {area}</h2>
                <ul className="space-y-1">
                  {sameArea.map(cc => (
                    <li key={cc.slug}>
                      <Link href={`${base}/${grade}/${cc.slug}`}
                        title={cc.canonical_name}
                        className="block truncate rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-peach-soft hover:text-ink">
                        {cc.canonical_name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
