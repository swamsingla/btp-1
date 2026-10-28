'use client';

// Opens the global search modal that lives in the Navbar.
export default function SearchButton({ className = '', children, placeholder = 'Search any concept…' }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('open-search'))}
      className={`focus-ring ${className}`}
    >
      {children || (
        <>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span className="flex-1 text-left">{placeholder}</span>
          <kbd className="hidden sm:inline-block px-2 py-0.5 rounded border border-gray-200 dark:border-gray-600 text-xs">Ctrl K</kbd>
        </>
      )}
    </button>
  );
}
