import React from 'react';

export function KleanKartMark({ size = 36, theme = 'light', className = '' }) {
  const primaryFill = theme === 'dark' ? '#FFFFFF' : '#111827';
  const accentFill = theme === 'dark' ? '#8B7BFF' : '#5B46F6';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left vertical stem of custom K */}
      <rect x="13" y="13" width="11" height="38" rx="1.5" fill={primaryFill} />

      {/* Lower diagonal leg of K */}
      <path d="M27.5 36.5L34.5 29.5L47.5 51H36.2L27.5 36.5Z" fill={primaryFill} />

      {/* Upper diagonal arm leading into sparkle */}
      <path d="M24 35L40.5 19.5L46.5 25.5L24 46.5V35Z" fill={accentFill} />

      {/* Four-point cleaning sparkle integrated at top right of K */}
      <path
        d="M47 7C47.7 13.6 49.4 15.3 56 16C49.4 16.7 47.7 18.4 47 25C46.3 18.4 44.6 16.7 38 16C44.6 15.3 46.3 13.6 47 7Z"
        fill={accentFill}
      />
    </svg>
  );
}

export default function KleanKartLogo({
  theme = 'light',
  showTagline = true,
  size = 34,
}) {
  const textColor = theme === 'dark' ? 'text-white' : 'text-[#111827]';
  const accentText = theme === 'dark' ? 'text-[#8B7BFF]' : 'text-[#5B46F6]';
  const taglineColor = theme === 'dark' ? 'text-white/75' : 'text-[#5B46F6]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex items-center justify-center rounded-full shrink-0 p-1 ${
          theme === 'dark'
            ? 'bg-white/10 ring-2 ring-white/20'
            : 'bg-[#F7F8FC] ring-2 ring-[#5B46F6]/20'
        }`}
      >
        <KleanKartMark size={size} theme={theme} />
      </span>
      <span className="leading-tight text-left">
        <span className={`block font-display font-extrabold text-[15px] sm:text-base tracking-tight ${textColor}`}>
          Klean<span className={accentText}>Kart</span>
        </span>
        {showTagline && (
          <span className={`block text-[10px] font-bold uppercase tracking-[0.12em] ${taglineColor}`}>
            Clean Homes. Happy Lives.
          </span>
        )}
      </span>
    </span>
  );
}
