'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Logo from './Logo';
import { BookIcon, FlaskIcon, SearchIcon } from './Icons';

const navItem = (active) =>
  `inline-flex items-center gap-2.5 rounded-xl px-3 sm:px-4 py-2 text-sm font-semibold transition-colors ${
    active ? 'bg-peach text-ink' : 'text-muted hover:bg-peach-soft hover:text-ink'
  }`;

const homePill =
  'inline-flex items-center rounded-full bg-cream px-4 sm:px-6 py-3 text-sm sm:text-base font-medium text-ink transition-colors hover:bg-peach-soft';

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const debounceRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    const open = () => setSearchOpen(true);
    window.addEventListener('keydown', handler);
    window.addEventListener('open-search', open);
    return () => {
      window.removeEventListener('keydown', handler);
      window.removeEventListener('open-search', open);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!query.trim() || query.length < 2) { setResults([]); return; }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch { setResults([]); }
      setLoading(false);
    }, 250);
  }, [query]);

  const goTo = (r) => {
    setSearchOpen(false);
    setQuery('');
    // Navigate to the first grade available for this concept
    const grade = r.grades && r.grades.length > 0 ? r.grades[0] : 6;
    router.push(`/${r.subject || 'maths'}/${grade}/${r.slug}`);
  };

  return (
    <>
      {pathname === '/' ? (
        // Home: a brown capsule holding cream pills.
        <nav className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
          <div className="flex items-center gap-1 whitespace-nowrap rounded-full border-[3px] border-[#5a3d2b] bg-[#5a3d2b]">
            <Link href="/maths" className={homePill}>Mathematics</Link>
            <Link href="/science" className={homePill}>Science</Link>
            <button type="button" onClick={() => setSearchOpen(true)} className={`${homePill} self-stretch`} aria-label="Search concepts">
              <SearchIcon className="h-4 w-4" />
            </button>
          </div>
        </nav>
      ) : (
        // Inner pages: a floating glass bar.
        <header className="fixed left-1/2 top-4 z-50 w-[95%] max-w-5xl -translate-x-1/2">
          <div className="warm-nav-glass flex h-14 items-center justify-between rounded-3xl px-3 sm:px-6 shadow-lg">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="hidden sm:inline text-lg font-bold tracking-tight text-ink">Concept Compass</span>
            </Link>
            <nav className="flex items-center gap-1 sm:gap-2">
              <Link href="/maths" className={navItem(pathname.startsWith('/maths'))}>
                <BookIcon /> Maths
              </Link>
              <Link href="/science" className={navItem(pathname.startsWith('/science'))}>
                <FlaskIcon /> Science
              </Link>
              <button type="button" onClick={() => setSearchOpen(true)} className={navItem(false)} aria-label="Search concepts">
                <SearchIcon /> <span className="hidden sm:inline">Search</span>
              </button>
            </nav>
          </div>
        </header>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/30 pt-[10vh] backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
          <div className="mx-4 w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-cream shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center border-b border-line px-5">
              <SearchIcon className="h-5 w-5 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search concepts"
                aria-label="Search concepts"
                className="flex-1 bg-transparent px-3 py-4 text-base text-ink outline-none placeholder:text-muted"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="rounded-lg bg-peach-soft px-2 py-1 text-xs font-semibold text-muted hover:text-ink">ESC</button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {loading && <div className="p-6"><div className="flex justify-center gap-1"><div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" /></div></div>}
              {!loading && query.length >= 2 && results.length === 0 && (
                <div className="p-8 text-center text-muted">
                  <BookIcon className="mx-auto mb-3 h-10 w-10 text-peach" />
                  No concepts found for &quot;{query}&quot;
                </div>
              )}
              {results.map((r, i) => (
                <button type="button" key={i} onClick={() => goTo(r)} className="flex w-full items-start gap-3 border-b border-line px-5 py-3 text-left transition-colors last:border-b-0 hover:bg-peach-soft">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-peach-deep" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                      {r.name}
                      <span className="rounded-full bg-peach-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                        {r.subject === 'science' ? 'Science' : 'Maths'}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {r.area} · Grade{r.grades.length > 1 ? 's' : ''} {r.grades.join(', ')}
                    </span>
                    {r.description && (
                      <span className="mt-1 line-clamp-1 block text-xs text-muted/80">{r.description}</span>
                    )}
                  </span>
                  {r.prereqCount > 0 && <span className="mt-1 shrink-0 text-xs text-muted/70">{r.prereqCount} prereq</span>}
                </button>
              ))}
            </div>
            {query.length < 2 && (
              <div className="border-t border-line p-4 text-center text-xs text-muted">
                Type at least 2 characters to search all concepts
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
