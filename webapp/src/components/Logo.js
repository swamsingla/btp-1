// A bridge arch over two nodes: concepts joined by a prerequisite link.
export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vs-g" x1="0" y1="0" x2="32" y2="32">
          <stop stopColor="#6366f1" />
          <stop offset="1" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#vs-g)" />
      <path d="M6 21c3-9 17-9 20 0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="6.5" cy="22" r="2.6" fill="#fff" />
      <circle cx="25.5" cy="22" r="2.6" fill="#fff" />
      <circle cx="16" cy="11.6" r="2.2" fill="#fff" fillOpacity=".85" />
    </svg>
  );
}
