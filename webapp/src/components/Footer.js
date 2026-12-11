import Link from 'next/link';
import Logo from './Logo';
import SearchButton from './SearchButton';
import { SearchIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="mt-auto bg-cream">
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <Link href="/" className="flex items-center gap-3 text-base font-semibold text-ink">
            <Logo /> Concept Compass
          </Link>
          <p className="text-center text-sm text-muted">
            &copy; {new Date().getFullYear()} Concept Compass — BTP Project, IIIT Hyderabad
          </p>
        </div>
      </div>
      <SearchButton className="flex w-full items-center justify-center gap-2 bg-[#f6d3bd] py-3.5 text-sm text-ink">
        <SearchIcon className="h-4 w-4 text-peach-deep" />
        Looking for a topic? Search all concepts
      </SearchButton>
    </footer>
  );
}
