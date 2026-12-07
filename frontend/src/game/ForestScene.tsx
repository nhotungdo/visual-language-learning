/**
 * Bright daytime 2D illustrated cartoon forest clearing with ancient stone ruins,
 * autumn & green trees, winding blue stream, meadow grass, and sandy center arena.
 * Mirrors the warm daylight RPG aesthetic of the reference video.
 */
export function ForestScene() {
  const ink = '#1c1917'
  return (
    <svg
      className="forest-scene-svg"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#81d4c6" />
          <stop offset="55%" stopColor="#a7e3d4" />
          <stop offset="100%" stopColor="#d9f0dc" />
        </linearGradient>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65a85e" />
          <stop offset="55%" stopColor="#52934c" />
          <stop offset="100%" stopColor="#3e7a3b" />
        </linearGradient>
        <linearGradient id="streamGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#67c2d6" />
          <stop offset="50%" stopColor="#87d7e6" />
          <stop offset="100%" stopColor="#5eb8ce" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="1440" height="440" fill="url(#skyGrad)" />

      {/* Distant forest hills */}
      <path d="M0 350 Q260 270 520 330 T1060 320 T1440 340 L1440 440 L0 440 Z" fill="#5b9c8a" opacity="0.55" />
      <path d="M0 380 Q320 315 680 360 T1440 355 L1440 450 L0 450 Z" fill="#4f8b6d" opacity="0.65" />

      {/* Distant tree silhouettes */}
      {[90, 210, 340, 1080, 1210, 1340].map((x, i) => (
        <g key={i} opacity="0.5">
          <rect x={x - 7} y="250" width="14" height="160" fill="#3a6b5c" />
          <circle cx={x} cy="240" r={48 + (i % 2) * 12} fill="#3f7d68" />
        </g>
      ))}

      {/* Main Meadow Ground */}
      <rect y="395" width="1440" height="425" fill="url(#grassGrad)" />

      {/* Winding Blue Stream across mid-ground */}
      <path
        d="M-20 432 Q240 400 470 435 T980 422 T1460 442 L1460 472 Q1220 455 980 458 T470 468 Q240 438 -20 462 Z"
        fill="url(#streamGrad)"
        stroke={ink}
        strokeWidth="2.5"
      />
      {/* Stream shimmer lines */}
      <path d="M120 444 H220 M610 446 H740 M1120 444 H1260" stroke="#e0f7fa" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

      {/* Ancient Stone Ruins in Center Background */}
      <g stroke={ink} strokeWidth="2.8" strokeLinejoin="round">
        {/* Left broken pillar */}
        <path d="M465 398 L465 288 L508 274 L512 398 Z" fill="#a8a29e" />
        <path d="M465 322 H509 M465 358 H510" stroke="#57534e" strokeWidth="2" />
        {/* Main ruined archway wall */}
        <path
          d="M525 404 L525 224 L590 198 L655 215 L690 176 L785 210 L835 285 L858 308 L858 404 Z"
          fill="#b8b2a6"
        />
        {/* Archway dark opening showing sky */}
        <path d="M625 404 L625 292 Q675 244 725 292 L725 404 Z" fill="#73b9ad" />
        {/* Stone block cracks & moss patches */}
        <path d="M525 275 H615 M735 275 H828 M525 335 H625 M725 340 H858" stroke="#78716c" strokeWidth="2" />
        <path d="M555 210 Q585 235 620 220 Q602 252 560 245 Z" fill="#4d8b55" strokeWidth="2" />
        <path d="M745 206 Q778 232 810 226 Q790 258 750 248 Z" fill="#4d8b55" strokeWidth="2" />
        {/* Right fallen column */}
        <rect x="875" y="372" width="115" height="32" rx="8" fill="#a8a29e" />
        <ellipse cx="990" cy="388" rx="10" ry="16" fill="#78716c" />
      </g>

      {/* Center Sandy Battle Clearing */}
      <path
        d="M340 538 L465 462 L690 448 L955 462 L1100 532 L975 604 L665 620 L420 598 Z"
        fill="#e5d4a6"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Subtle clearing inner highlight */}
      <ellipse cx="720" cy="532" rx="245" ry="54" fill="#efe2bc" opacity="0.6" />

      {/* Midground & Foreground Trees (Green + Autumn Red like video) */}
      {/* Far Left Green Tree */}
      <g stroke={ink} strokeWidth="2.8">
        <path d="M68 470 L82 220 L118 220 L132 470 Z" fill="#6b4c3b" />
        <circle cx="65" cy="195" r="78" fill="#3c7d57" />
        <circle cx="140" cy="210" r="66" fill="#4f9465" />
        <circle cx="105" cy="140" r="72" fill="#458a5e" />
      </g>

      {/* Left Autumn Red Tree */}
      <g stroke={ink} strokeWidth="2.8">
        <path d="M278 448 L292 228 L316 228 L326 448 Z" fill="#6b4c3b" />
        <circle cx="268" cy="215" r="56" fill="#b9382c" />
        <circle cx="332" cy="208" r="52" fill="#d94e34" />
        <circle cx="300" cy="164" r="58" fill="#c8402e" />
      </g>

      {/* Right Autumn Red Tree */}
      <g stroke={ink} strokeWidth="2.8">
        <path d="M1070 438 L1082 230 L1106 230 L1116 438 Z" fill="#6b4c3b" />
        <circle cx="1062" cy="218" r="54" fill="#c8402e" />
        <circle cx="1126" cy="214" r="50" fill="#de583b" />
        <circle cx="1096" cy="168" r="54" fill="#b9382c" />
      </g>

      {/* Far Right Green Tree */}
      <g stroke={ink} strokeWidth="2.8">
        <path d="M1292 480 L1306 210 L1348 210 L1362 480 Z" fill="#6b4c3b" />
        <circle cx="1290" cy="200" r="76" fill="#3c7d57" />
        <circle cx="1370" cy="215" r="70" fill="#4f9465" />
        <circle cx="1332" cy="142" r="74" fill="#458a5e" />
      </g>

      {/* Meadow Rocks & Bushes */}
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round">
        <path d="M148 532 Q165 496 206 502 Q232 510 236 538 Z" fill="#8c9491" />
        <path d="M220 538 Q232 522 252 526 Q262 532 260 542 Z" fill="#a3aba7" />
        <path d="M1160 534 Q1185 498 1230 506 Q1260 518 1262 544 Z" fill="#8c9491" />
        <path d="M1132 544 Q1148 528 1172 534 L1176 546 Z" fill="#a3aba7" />
      </g>

      {/* Cartoon grass tufts */}
      <g stroke="#2c5e2c" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M210 615 L205 600 M210 615 L218 602" />
        <path d="M310 670 L304 655 M310 670 L320 658" />
        <path d="M1140 620 L1134 606 M1140 620 L1150 608" />
        <path d="M1260 665 L1254 650 M1260 665 L1270 654" />
        <path d="M84 680 L78 666 M84 680 L94 668" />
      </g>

      {/* Floating ambient leaves */}
      <g opacity="0.85">
        <ellipse cx="385" cy="310" rx="6" ry="3.5" fill="#e0563b" transform="rotate(-25 385 310)" />
        <ellipse cx="965" cy="295" rx="6" ry="3.5" fill="#f59e0b" transform="rotate(20 965 295)" />
        <ellipse cx="510" cy="465" rx="5" ry="3" fill="#e0563b" transform="rotate(15 510 465)" />
        <ellipse cx="1015" cy="495" rx="5.5" ry="3" fill="#65a85e" transform="rotate(-15 1015 495)" />
      </g>
    </svg>
  )
}
