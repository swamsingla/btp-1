import { SparklesIcon } from './Icons';

// The wavy page with a centred badge, title and subtitle that every listing page shares.
export default function PageShell({ badge, title, subtitle, children }) {
  return (
    <div className="wave-bg min-h-screen px-4 pb-20 pt-32 sm:px-6">
      <div className="mx-auto max-w-[76rem]">
        <header className="mb-11 text-center">
          <span className="warm-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink">
            <SparklesIcon className="h-4 w-4 text-peach-deep" /> {badge}
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-ink">{title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>
        </header>
        {children}
      </div>
    </div>
  );
}
