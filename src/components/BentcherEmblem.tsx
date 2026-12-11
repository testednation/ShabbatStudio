import { BentcherEmblemId } from '../types/zemirot';

interface BentcherEmblemProps {
  emblem: BentcherEmblemId;
  monogram?: string;
  className?: string;
}

export function BentcherEmblem({ emblem, monogram = 'SZ', className = 'w-14 h-14' }: BentcherEmblemProps) {
  if (emblem === 'monogram') {
    const initials = (monogram || 'SZ').slice(0, 3).toUpperCase();
    return (
      <div
        className={`${className} rounded-full border border-current/40 flex items-center justify-center font-serif text-lg tracking-widest`}
        aria-hidden="true"
      >
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {emblem === 'candlesticks' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M27 21C27 17.5 29 14.5 29 14.5C29 14.5 31 17.5 31 21C31 22.8 29.8 24 29 24C28.2 24 27 22.8 27 21Z" />
          <path d="M49 21C49 17.5 51 14.5 51 14.5C51 14.5 53 17.5 53 21C53 22.8 51.8 24 51 24C50.2 24 49 22.8 49 21Z" />
          <rect x="26.5" y="26.5" width="5" height="16" rx="1" />
          <rect x="48.5" y="26.5" width="5" height="16" rx="1" />
          <path d="M24 42.5H34M29 42.5V59M23 59H35L37 64H21L23 59Z" />
          <path d="M46 42.5H56M51 42.5V59M45 59H57L59 64H43L45 59Z" />
          <line x1="16" y1="68" x2="64" y2="68" strokeOpacity="0.45" />
        </g>
      )}

      {emblem === 'kiddush-cup' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 17H54L51 35C50 42 45.5 46 40 46C34.5 46 30 42 29 35L26 17Z" />
          <path d="M29.5 24H50.5" strokeOpacity="0.45" />
          <path d="M40 46V60" />
          <path d="M36 52H44" />
          <path d="M29 63C31 60 35 59 40 59C45 59 49 60 51 63H29Z" />
          <ellipse cx="40" cy="67" rx="18" ry="2.2" strokeOpacity="0.4" />
        </g>
      )}

      {emblem === 'jerusalem-arch' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 65V37C18 24.8 27.8 15 40 15C52.2 15 62 24.8 62 37V65" />
          <path d="M25 65V39C25 30.7 31.7 24 40 24C48.3 24 55 30.7 55 39V65" />
          <path d="M33 65V44C33 40.1 36.1 37 40 37C43.9 37 47 40.1 47 44V65" strokeOpacity="0.65" />
          <line x1="12" y1="65" x2="68" y2="65" />
          <circle cx="40" cy="30" r="2" />
        </g>
      )}

      {emblem === 'pomegranate' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 20L37 15L40 19L43 15L45 20" />
          <path d="M40 20C51 20 59 29 59 41C59 53 50.5 62 40 62C29.5 62 21 53 21 41C21 29 29 20 40 20Z" />
          <path d="M29 37C31 32 35 29 40 29" strokeOpacity="0.45" />
          <circle cx="37" cy="44" r="1.4" fill="currentColor" />
          <circle cx="43" cy="43" r="1.4" fill="currentColor" />
          <circle cx="40" cy="49" r="1.4" fill="currentColor" />
          <path d="M20 66C27 64 33 64 40 66C47 68 53 68 60 66" strokeOpacity="0.45" />
        </g>
      )}

      {emblem === 'olive-branch' && (
        <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 62C27 49 41 34 62 18" />
          <path d="M29 49C23 47 21 41 25 36C30 38 32 43 29 49Z" />
          <path d="M38 39C33 36 32 30 36 26C41 28 42 34 38 39Z" />
          <path d="M49 29C45 26 45 20 49 17C53 20 53 25 49 29Z" />
          <path d="M35 45C42 46 47 42 48 37C42 36 37 39 35 45Z" />
          <path d="M46 35C52 36 57 33 59 28C53 27 48 30 46 35Z" />
          <circle cx="27" cy="56" r="2.2" />
          <circle cx="43" cy="47" r="2.2" />
        </g>
      )}
    </svg>
  );
}
