'use client';

// Opens the global search modal that lives in the Navbar.
export default function SearchButton({ className = '', children }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('open-search'))}
      className={`focus-ring ${className}`}
    >
      {children}
    </button>
  );
}
