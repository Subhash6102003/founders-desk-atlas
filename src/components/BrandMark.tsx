interface BrandMarkProps {
  size?: number;
}

/** Four-color, four-shape Founder's Desk mark matching public/favicon.svg. */
export function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect width="64" height="64" rx="14" fill="#18191B" />
      <rect x="10" y="10" width="19" height="19" rx="5.5" fill="#D2F05D" />
      <circle cx="44.5" cy="19.5" r="9.5" fill="#B9ADF0" />
      <path d="M19.5 34.5L29 44.5L19.5 54.5L10 44.5Z" fill="#38BDF8" />
      <path d="M44.5 35.5L54 53H35L44.5 35.5Z" fill="#34D399" stroke="#34D399" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
