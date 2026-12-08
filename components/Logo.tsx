import { siteConfig } from '@/lib/siteConfig';

// SVG wordmark with a small glovebox/shield icon (navy + orange).
// onDark swaps to a light version for navy backgrounds.
export default function Logo({ onDark = false }: { onDark?: boolean }) {
  const shield = onDark ? '#FFFFFF' : '#1E3A5F';
  const handle = onDark ? '#1E3A5F' : '#FFFFFF';
  const textMain = onDark ? '#FFFFFF' : '#1E3A5F';
  const textAccent = onDark ? '#FDBA74' : '#C2410C';

  return (
    <svg width="220" height="40" viewBox="0 0 260 48" role="img" aria-label={siteConfig.brandName}>
      <path d="M24 2 L41 8 V22 C41 33 34 41 24 46 C14 41 7 33 7 22 V8 Z" fill={shield} />
      <rect x="14" y="17" width="20" height="14" rx="3" fill="#C2410C" />
      <rect x="19.5" y="22" width="9" height="3" rx="1.5" fill={handle} />
      <text x="52" y="31" fontFamily="Arial, Helvetica, sans-serif" fontSize="21" fontWeight="700" fill={textMain}>
        Insure My <tspan fill={textAccent}>Auto Help</tspan>
      </text>
    </svg>
  );
}
