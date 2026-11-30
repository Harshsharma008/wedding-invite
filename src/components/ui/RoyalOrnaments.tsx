import React from "react";

interface OrnamentProps {
  className?: string;
}

/**
 * Handcrafted sacred lotus & mandala crest for royal invitations.
 */
export function LotusMandala({ className = "w-32 h-32" }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="3 4"
        opacity="0.6"
      />
      <circle
        cx="100"
        cy="100"
        r="82"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.75"
      />
      <circle
        cx="100"
        cy="100"
        r="58"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.5"
      />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 18 C108 38, 108 54, 100 66 C92 54, 92 38, 100 18 Z"
              stroke="currentColor"
              strokeWidth="0.85"
              fill="currentColor"
              fillOpacity="0.05"
            />
            <circle cx="100" cy="11" r="1.6" fill="currentColor" opacity="0.8" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8 + 22.5;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 42 C110 60, 110 76, 100 88 C90 76, 90 60, 100 42 Z"
              stroke="currentColor"
              strokeWidth="0.9"
              fill="currentColor"
              fillOpacity="0.08"
            />
          </g>
        );
      })}
      {/* Center sacred lotus */}
      <path
        d="M100 68 C106 82, 106 94, 100 104 C94 94, 94 82, 100 68 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M100 104 C112 96, 122 86, 126 76 C116 80, 106 88, 100 104 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M100 104 C88 96, 78 86, 74 76 C84 80, 94 88, 100 104 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <circle cx="100" cy="100" r="4" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/**
 * Intricate botanical Mughal corner vine and jasmine flourish.
 */
export function FloralCorner({
  className = "w-24 h-24",
  flipX = false,
  flipY = false,
}: OrnamentProps & { flipX?: boolean; flipY?: boolean }) {
  const transform = `${flipX ? "scale(-1, 1)" : ""} ${flipY ? "scale(1, -1)" : ""}`.trim();
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      <path
        d="M10 110 L10 24 C10 15, 15 10, 24 10 L110 10"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <path
        d="M18 100 L18 30 C18 22, 22 18, 30 18 L100 18"
        stroke="currentColor"
        strokeWidth="0.65"
        opacity="0.55"
      />
      {/* Corner paisley & blossom */}
      <path
        d="M18 18 C32 18, 42 28, 36 40 C30 48, 18 44, 18 30"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M18 18 C18 32, 28 42, 40 36 C48 30, 44 18, 30 18"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="24" cy="24" r="3.2" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.2" />
      {/* Leaves along top */}
      <path
        d="M52 14 C60 8, 70 8, 76 14 C68 18, 58 18, 52 14 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M82 12 C88 8, 96 9, 100 13 C94 16, 87 16, 82 12 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      {/* Leaves along left */}
      <path
        d="M14 52 C8 60, 8 70, 14 76 C18 68, 18 58, 14 52 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M12 82 C8 88, 9 96, 13 100 C16 94, 16 87, 12 82 Z"
        stroke="currentColor"
        strokeWidth="0.7"
      />
      <circle cx="44" cy="14" r="1.4" fill="currentColor" />
      <circle cx="14" cy="44" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Fine-line Rajputana Royal Palace architectural silhouette with chhatri domes & Mughal arches.
 */
export function PalaceSilhouette({ className = "w-full max-w-3xl h-auto" }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 800 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon ground line */}
      <line x1="20" y1="176" x2="780" y2="176" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
      <line x1="60" y1="181" x2="740" y2="181" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />

      {/* Central Grand Dome & Kalash Finial */}
      <line x1="400" y1="10" x2="400" y2="25" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="400" cy="18" r="2.2" fill="currentColor" />
      <path
        d="M342 74 C342 42, 376 26, 400 22 C424 26, 458 42, 458 74 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <rect x="334" y="74" width="132" height="10" stroke="currentColor" strokeWidth="0.9" />
      {/* Central Palace Facade & Grand Mughal Arch */}
      <rect x="320" y="84" width="160" height="92" stroke="currentColor" strokeWidth="1" />
      <path
        d="M358 176 L358 126 C358 110, 382 102, 400 94 C418 102, 442 110, 442 126 L442 176"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.04"
      />
      <path
        d="M370 176 L370 132 C370 120, 386 112, 400 106 C414 112, 430 120, 430 132 L430 176"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.7"
      />

      {/* Left & Right Chhatri Domes */}
      {[262, 538].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="38" x2={cx} y2="48" stroke="currentColor" strokeWidth="1" />
          <path
            d={`M${cx - 28} 76 C${cx - 28} 58, ${cx - 12} 48, ${cx} 46 C${cx + 12} 48, ${cx + 28} 58, ${cx + 28} 76 Z`}
            stroke="currentColor"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <rect x={cx - 32} y="76" width="64" height="100" stroke="currentColor" strokeWidth="0.9" />
          <path
            d={`M${cx - 16} 176 L${cx - 16} 122 C${cx - 16} 112, ${cx - 6} 106, ${cx} 102 C${cx + 6} 106, ${cx + 16} 112, ${cx + 16} 122 L${cx + 16} 176`}
            stroke="currentColor"
            strokeWidth="0.85"
          />
          <path
            d={`M${cx - 12} 100 L${cx - 12} 86 C${cx - 12} 82, ${cx} 79, ${cx} 79 C${cx} 79, ${cx + 12} 82, ${cx + 12} 86 L${cx + 12} 100`}
            stroke="currentColor"
            strokeWidth="0.7"
          />
        </g>
      ))}

      {/* Outer Colonnade Wings */}
      {[118, 174, 626, 682].map((cx) => (
        <g key={cx}>
          <rect x={cx - 28} y="106" width="56" height="70" stroke="currentColor" strokeWidth="0.8" />
          <path
            d={`M${cx - 14} 176 L${cx - 14} 134 C${cx - 14} 124, ${cx - 5} 120, ${cx} 116 C${cx + 5} 120, ${cx + 14} 124, ${cx + 14} 134 L${cx + 14} 176`}
            stroke="currentColor"
            strokeWidth="0.75"
          />
        </g>
      ))}

      {/* Outer Minarets / Pavilions */}
      {[72, 728].map((cx) => (
        <g key={cx}>
          <line x1={cx} y1="60" x2={cx} y2="69" stroke="currentColor" strokeWidth="0.9" />
          <path
            d={`M${cx - 14} 88 C${cx - 14} 76, ${cx - 6} 70, ${cx} 68 C${cx + 6} 70, ${cx + 14} 76, ${cx + 14} 88 Z`}
            stroke="currentColor"
            strokeWidth="0.9"
            fill="currentColor"
            fillOpacity="0.04"
          />
          <rect x={cx - 16} y="88" width="32" height="88" stroke="currentColor" strokeWidth="0.8" />
          <line x1={cx - 16} y1="114" x2={cx + 16} y2="114" stroke="currentColor" strokeWidth="0.6" />
          <line x1={cx - 16} y1="144" x2={cx + 16} y2="144" stroke="currentColor" strokeWidth="0.6" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Decorative scalloped cusped Mughal archway overlay for portrait/image frames.
 */
export function MughalArchOverlay({ className = "w-full h-full" }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 400 520"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 504 L16 146 C16 122, 34 114, 44 102 C54 88, 76 84, 92 70 C112 52, 134 46, 156 34 C174 24, 188 18, 200 12 C212 18, 226 24, 244 34 C266 46, 288 52, 308 70 C324 84, 346 88, 356 102 C366 114, 384 122, 384 146 L384 504 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M24 496 L24 150 C24 128, 40 120, 50 108 C60 95, 82 90, 98 76 C117 59, 138 53, 159 41 C176 32, 189 26, 200 20 C211 26, 224 32, 241 41 C262 53, 283 59, 302 76 C318 90, 340 95, 350 108 C360 120, 376 128, 376 150 L376 496 Z"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
    </svg>
  );
}
