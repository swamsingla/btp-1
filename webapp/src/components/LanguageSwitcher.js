import Link from 'next/link';
import { LANGUAGES } from '@/lib/content';

/**
 * Offers the languages this page has actually been generated in.
 *
 * Driven by what is on disk rather than by a fixed list, so it can never link to a
 * page that does not exist — pages are generated concept by concept, and most concepts
 * have none yet. With only one language available there is nothing to switch between,
 * so it renders nothing.
 */
export default function LanguageSwitcher({ available, current, basePath }) {
  if (!available || available.length < 2) return null;

  return (
    <div className="warm-card mb-6 flex flex-wrap items-center gap-2 rounded-3xl p-3">
      <span className="px-2 text-sm text-muted">Read in</span>
      {available.map((code) => {
        const isCurrent = code === current;
        // English is the default, so it needs no query parameter.
        const href = code === 'en' ? basePath : `${basePath}?lang=${code}`;
        return (
          <Link
            key={code}
            href={href}
            lang={code === 'od' ? 'or' : code}
            aria-current={isCurrent ? 'page' : undefined}
            className={`rounded-2xl px-4 py-2 text-sm font-semibold transition-colors ${
              isCurrent ? 'bg-peach text-ink shadow-md shadow-peach/30' : 'text-muted hover:text-ink'
            }`}
          >
            {LANGUAGES[code]?.native ?? code}
          </Link>
        );
      })}
    </div>
  );
}
