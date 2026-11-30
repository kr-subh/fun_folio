import React from 'react';

export type AvengerCharacter =
  | 'ironman'
  | 'cap'
  | 'thor'
  | 'widow'
  | 'panther'
  | 'strange';

interface AvengerWatermarkProps {
  character: AvengerCharacter;
}

/**
 * Low-visibility stylized Avengers character silhouette watermark
 * positioned in the background of 3D cards.
 */
export const AvengerWatermark: React.FC<AvengerWatermarkProps> = ({ character }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-4 -bottom-4 z-0 h-44 w-44 opacity-[0.075] transition-opacity duration-300 group-hover:opacity-[0.13] sm:h-48 sm:w-48"
    >
      {character === 'ironman' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#DC2626]">
          <path
            d="M32 28 Q60 8 88 28 L92 78 L60 108 L28 78 Z"
            fill="currentColor"
          />
          <path
            d="M38 30 L52 22 L60 32 L68 22 L82 30 L78 76 L60 94 L42 76 Z"
            fill="#FACC15"
            fillOpacity="0.6"
          />
          <polygon points="41,49 56,53 54,59 42,56" fill="#00F0FF" />
          <polygon points="79,49 64,53 66,59 78,56" fill="#00F0FF" />
        </svg>
      )}

      {character === 'cap' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#FCA5A5]">
          <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="8" />
          <circle cx="60" cy="60" r="32" stroke="currentColor" strokeWidth="6" />
          <polygon
            points="60,34 67,52 86,52 71,63 77,81 60,70 43,81 49,63 34,52 53,52"
            fill="currentColor"
          />
        </svg>
      )}

      {character === 'thor' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#EF4444]">
          <rect x="26" y="24" width="68" height="44" rx="6" fill="currentColor" />
          <rect x="54" y="68" width="12" height="40" rx="4" fill="currentColor" />
          <path d="M26 38 L12 22 L20 46 Z" fill="currentColor" />
          <path d="M94 38 L108 22 L100 46 Z" fill="currentColor" />
        </svg>
      )}

      {character === 'widow' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#EF4444]">
          <circle cx="60" cy="60" r="44" stroke="currentColor" strokeWidth="4" />
          <polygon points="36,28 84,28 60,60" fill="currentColor" />
          <polygon points="36,92 84,92 60,60" fill="currentColor" />
        </svg>
      )}

      {character === 'panther' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#FCA5A5]">
          <path
            d="M32 22 L42 36 L78 36 L88 22 L92 72 L60 104 L28 72 Z"
            fill="currentColor"
          />
          <polygon points="38,54 54,58 50,64 38,60" fill="#000000" fillOpacity="0.65" />
          <polygon points="82,54 66,58 70,64 82,60" fill="#000000" fillOpacity="0.65" />
          <path d="M38 92 Q60 106 82 92" stroke="#000000" strokeWidth="4" strokeOpacity="0.5" />
        </svg>
      )}

      {character === 'strange' && (
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full text-[#EF4444]">
          <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="4" />
          <polygon points="60,20 96,82 24,82" stroke="currentColor" strokeWidth="3.5" fill="none" />
          <ellipse cx="60" cy="60" rx="22" ry="12" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="60" cy="60" r="6" fill="currentColor" />
        </svg>
      )}
    </div>
  );
};
