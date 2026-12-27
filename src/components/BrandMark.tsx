interface BrandMarkProps {
  size?: number;
}

export function BrandMark({ size = 28 }: BrandMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect x="2" y="2" width="12" height="12" rx="4" fill="var(--accent)" />
      <rect x="18" y="2" width="12" height="12" rx="6" fill="var(--accent-secondary)" />
      <rect x="2" y="18" width="12" height="12" rx="6" fill="currentColor" fillOpacity="0.28" />
      <rect x="18" y="18" width="12" height="12" rx="4" fill="var(--accent)" fillOpacity="0.65" />
    </svg>
  );
}
