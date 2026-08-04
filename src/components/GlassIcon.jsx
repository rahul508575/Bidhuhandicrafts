// Minimal line-art glass silhouettes per category — keeps the catalogue
// visually consistent even without product photography, and reinforces
// the "pour" motif (amber -> aqua gradient) used across the site.

const shapes = {
  "Drinking Water Glass": (
    <path d="M34 20 L38 78 Q50 84 62 78 L66 20 Z" />
  ),
  "Glass Storage Jar": (
    <path d="M32 30 L32 76 Q50 84 68 76 L68 30 Q50 22 32 30 Z M40 20 L60 20 L60 30 L40 30 Z" />
  ),
  "Beverage Glass Bottle": (
    <path d="M42 14 L42 26 Q30 34 30 48 L30 76 Q50 84 70 76 L70 48 Q70 34 58 26 L58 14 Z" />
  ),
  "Glass Serving Bowl": (
    <path d="M22 40 Q50 34 78 40 Q76 66 50 70 Q24 66 22 40 Z" />
  ),
  "Glass Tealight Holder": (
    <path d="M36 26 L34 70 Q50 78 66 70 L64 26 Q50 20 36 26 Z" />
  ),
};

export default function GlassIcon({ category, size = 84 }) {
  const path = shapes[category] || shapes["Glass Storage Jar"];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="url(#pourGrad)" strokeWidth="2.5" strokeLinejoin="round">
        {path}
      </g>
      <defs>
        <linearGradient id="pourGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8672B" />
          <stop offset="55%" stopColor="#C79A45" />
          <stop offset="100%" stopColor="#9FD3CE" />
        </linearGradient>
      </defs>
    </svg>
  );
}
