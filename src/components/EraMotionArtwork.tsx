import { motion } from 'motion/react';
import type { TimelineEra } from '../data/safavidData';

interface EraMotionArtworkProps {
  artworkKey: TimelineEra['artworkKey'];
  isActive: boolean;
  yearRange: string;
  location: string;
}

export function EraMotionArtwork({
  artworkKey,
  isActive,
  yearRange,
  location,
}: EraMotionArtworkProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border transition-colors duration-500 ${
        isActive
          ? 'border-[#1E3A8A]/35 bg-[#081224] shadow-[0_24px_60px_-24px_rgba(12,25,46,0.45)]'
          : 'border-[#DCD6C8] bg-[#0B1528]'
      }`}
    >
      {/* Top Plate Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[#A3B2C7]">
        <span className="truncate">{location}</span>
        <span className="font-mono tabular-nums text-[#D4A853] shrink-0">
          {yearRange}
        </span>
      </div>

      {/* Motion Graphic Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {artworkKey === 'tabriz' && <TabrizArtwork isActive={isActive} />}
        {artworkKey === 'chaldiran' && <ChaldiranArtwork isActive={isActive} />}
        {artworkKey === 'isfahan' && <IsfahanArtwork isActive={isActive} />}
        {artworkKey === 'science' && <ScienceArtwork isActive={isActive} />}
        {artworkKey === 'twilight' && <TwilightArtwork isActive={isActive} />}
      </div>
    </div>
  );
}

function TabrizArtwork({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Motion graphic terbitnya bintang 12 sudut Tarekat Safawiyah di atas gerbang Tabriz 1501"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="tabrizDawn" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#D4A853" stopOpacity="0.42" />
          <stop offset="50%" stopColor="#9A3412" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#081224" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="#081224" />
      <rect width="480" height="300" fill="url(#tabrizDawn)" />

      {/* Rising 12-Fold Safavid Star (Symbolizing Twelver Identity) */}
      <motion.g
        style={{ originX: '240px', originY: '132px' }}
        animate={isActive ? { rotate: 360, scale: [0.96, 1.03, 0.96] } : { rotate: 0, scale: 0.94 }}
        transition={{
          rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
          scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={240 + Math.cos(a) * 32}
              y1={132 + Math.sin(a) * 32}
              x2={240 + Math.cos(a) * 84}
              y2={132 + Math.sin(a) * 84}
              stroke="#E6BF71"
              strokeWidth={i % 2 === 0 ? '1.6' : '0.9'}
              strokeOpacity="0.72"
            />
          );
        })}
        <circle cx="240" cy="132" r="46" fill="none" stroke="#D4A853" strokeWidth="1.2" />
        <circle cx="240" cy="132" r="24" fill="#D4A853" fillOpacity="0.16" stroke="#F3D289" strokeWidth="1.2" />
      </motion.g>

      {/* Tabriz Citadel Twin Arches Silhouette */}
      <motion.path
        d="M 24 272 L 24 212 L 106 212 L 106 168 L 166 168 L 166 210 L 314 210 L 314 168 L 374 168 L 374 212 L 456 212 L 456 272 Z"
        fill="#0D1A30"
        stroke="#D4A853"
        strokeOpacity="0.5"
        strokeWidth="1.2"
        initial={{ y: 12, opacity: 0.6 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9 }}
      />
      {/* Central Pointed Gateway */}
      <path
        d="M 196 272 L 196 226 C 196 200, 218 190, 240 180 C 262 190, 284 200, 284 226 L 284 272 Z"
        fill="#060D1B"
        stroke="#E6BF71"
        strokeWidth="1.4"
      />
      {/* Crimson Qizilbash Pennant Accents */}
      <path d="M 136 168 L 136 128 L 154 136 L 136 144" fill="#B91C1C" stroke="#F3D289" strokeWidth="0.9" />
      <path d="M 344 168 L 344 128 L 362 136 L 344 144" fill="#B91C1C" stroke="#F3D289" strokeWidth="0.9" />
    </svg>
  );
}

function ChaldiranArtwork({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Motion graphic peta strategis dataran tinggi Chaldiran dan perpindahan ibu kota ke Qazvin"
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="chaldiranGlow" cx="68%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#081224" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="#081224" />
      <rect width="480" height="300" fill="url(#chaldiranGlow)" />

      {/* Topographic Anatolian-Persian Highland Contours */}
      {[0, 1, 2, 3].map((row) => (
        <path
          key={row}
          d={`M 0 ${190 + row * 24} Q 120 ${145 + row * 18}, 240 ${185 + row * 18} T 480 ${165 + row * 22}`}
          fill="none"
          stroke="#38BDF8"
          strokeOpacity={0.14 + row * 0.05}
          strokeWidth="1.1"
        />
      ))}

      {/* Strategic Shift Path: Tabriz -> Qazvin */}
      <motion.path
        d="M 118 118 Q 225 78, 346 154"
        fill="none"
        stroke="#D4A853"
        strokeWidth="2"
        strokeDasharray="6 6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: isActive ? 1 : 0.6 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Chaldiran Frontline Pulse */}
      <motion.circle
        cx="118"
        cy="118"
        r="24"
        fill="none"
        stroke="#F97316"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        animate={isActive ? { scale: [0.85, 1.25, 0.85], opacity: [0.55, 0.15, 0.55] } : {}}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="118" cy="118" r="6" fill="#F97316" />
      <text x="118" y="152" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="Plus Jakarta Sans">
        Tabriz &amp; Chaldiran
      </text>

      {/* Qazvin Consolidated Capital Node */}
      <motion.circle
        cx="346"
        cy="154"
        r="22"
        fill="#1E3A8A"
        fillOpacity="0.35"
        stroke="#38BDF8"
        strokeWidth="1.4"
        animate={isActive ? { scale: [1, 1.12, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="346" cy="154" r="6" fill="#38BDF8" />
      <text x="346" y="194" textAnchor="middle" fill="#F3D289" fontSize="11" fontFamily="Plus Jakarta Sans">
        Ibu Kota Baru: Qazvin (1555)
      </text>
    </svg>
  );
}

function IsfahanArtwork({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Motion graphic simetri Alun-Alun Naqsh-e Jahan dan kubah biru Isfahan era Shah Abbas I"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="isfahanSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0D2552" />
          <stop offset="100%" stopColor="#07101F" />
        </linearGradient>
        <radialGradient id="isfahanAura" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#07101F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="turquoiseDome" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.78" />
          <stop offset="55%" stopColor="#0284C7" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.94" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#isfahanSky)" />
      <circle cx="240" cy="126" r="140" fill="url(#isfahanAura)" />

      {/* Subtle Starlight Field */}
      {[
        [68, 42],
        [114, 72],
        [368, 56],
        [418, 84],
        [324, 34],
        [152, 36],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="1.4" fill="#F3D289" fillOpacity="0.65" />
      ))}

      {/* Symmetrical Courtyard Arcades */}
      {[54, 96, 138, 342, 384, 426].map((x) => (
        <path
          key={x}
          d={`M ${x - 16} 212 L ${x - 16} 166 Q ${x} 148 ${x + 16} 166 L ${x + 16} 212`}
          fill="#0C1B36"
          stroke="#38BDF8"
          strokeOpacity="0.42"
          strokeWidth="1"
        />
      ))}

      {/* Twin Slender Isfahan Minarets */}
      <path
        d="M 154 212 L 154 88 L 166 88 L 166 212 M 314 212 L 314 88 L 326 88 L 326 212"
        fill="#0D1F3F"
        stroke="#D4A853"
        strokeWidth="1.2"
      />
      <path
        d="M 150 102 L 170 102 M 160 74 L 160 88 M 310 102 L 330 102 M 320 74 L 320 88"
        stroke="#F3D289"
        strokeWidth="1.2"
      />

      {/* Grand Central Turquoise Dome & Golden Finial */}
      <motion.path
        d="M 180 156 C 180 96, 208 68, 240 48 C 272 68, 300 96, 300 156 Z"
        fill="url(#turquoiseDome)"
        stroke="#F3D289"
        strokeWidth="1.6"
        initial={{ scaleY: 0.92, opacity: 0.7 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 0.9 }}
      />
      <path d="M 240 48 L 240 28 M 235 36 Q 240 31 245 36" stroke="#F3D289" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M 240 52 C 222 84, 212 118, 212 155 M 240 52 C 258 84, 268 118, 268 155 M 240 52 L 240 155"
        fill="none"
        stroke="#BAE6FD"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Central Iwan */}
      <rect x="172" y="156" width="136" height="56" fill="#0A1933" stroke="#D4A853" strokeWidth="1.2" />
      <path
        d="M 206 212 L 206 182 Q 240 158 274 182 L 274 212 Z"
        fill="#050C1A"
        stroke="#38BDF8"
        strokeWidth="1.3"
      />
      <path
        d="M 218 212 L 218 188 Q 240 172 262 188 L 262 212"
        fill="none"
        stroke="#D4A853"
        strokeOpacity="0.7"
        strokeWidth="1"
      />

      {/* Reflecting Pool Perspective Lines */}
      <polygon
        points="160,224 320,224 374,284 106,284"
        fill="#0EA5E9"
        fillOpacity="0.18"
        stroke="#38BDF8"
        strokeOpacity="0.48"
        strokeWidth="1"
      />
      {[240, 256, 270].map((y, idx) => (
        <motion.line
          key={y}
          x1={165 - idx * 14}
          x2={315 + idx * 14}
          y1={y}
          y2={y}
          stroke="#F3D289"
          strokeOpacity="0.45"
          strokeWidth="1"
          animate={isActive ? { opacity: [0.22, 0.72, 0.22] } : { opacity: 0.25 }}
          transition={{ duration: 3 + idx * 0.7, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

function ScienceArtwork({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Motion graphic astrolab kuningan Syafawi dan geometri Mazhab Isfahan"
      className="h-full w-full"
    >
      <rect width="480" height="300" fill="#081224" />

      {/* Outer Astrolabe Brass Frame */}
      <circle cx="240" cy="150" r="112" fill="#0B1931" stroke="#D4A853" strokeWidth="2" />
      <circle cx="240" cy="150" r="98" fill="none" stroke="#D4A853" strokeOpacity="0.45" strokeDasharray="3 5" />
      <circle cx="240" cy="150" r="68" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" />

      {/* Rotating Ecliptic Rete */}
      <motion.g
        style={{ originX: '240px', originY: '150px' }}
        animate={isActive ? { rotate: 360 } : { rotate: 24 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="240" cy="126" r="54" fill="none" stroke="#F3D289" strokeWidth="1.5" />
        <line x1="142" y1="150" x2="338" y2="150" stroke="#D4A853" strokeWidth="1.2" />
        <line x1="240" y1="52" x2="240" y2="248" stroke="#D4A853" strokeWidth="1.2" />
        {[
          [194, 114],
          [286, 118],
          [268, 198],
          [196, 188],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#38BDF8" />
        ))}
      </motion.g>

      {/* Center Pin */}
      <circle cx="240" cy="150" r="6" fill="#D4A853" />
    </svg>
  );
}

function TwilightArtwork({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Motion graphic gerbang senja Syafawi melambangkan akhir dinasti dan warisan budaya abadi"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="twilightHorizon" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#081224" />
          <stop offset="58%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#7C4A22" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#twilightHorizon)" />

      {/* Setting Golden Sun Arc */}
      <motion.circle
        cx="240"
        cy="214"
        r="64"
        fill="#D4A853"
        fillOpacity="0.22"
        animate={isActive ? { scale: [1, 1.07, 1], opacity: [0.22, 0.34, 0.22] } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Archway Corridor Framing the Dusk */}
      <path
        d="M 0 0 H 480 V 300 H 336 V 164 C 336 106, 286 78, 240 60 C 194 78, 144 106, 144 164 V 300 H 0 Z"
        fill="#07101F"
        stroke="#C28246"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />

      {/* Subtle Floating Dust Motes */}
      {[
        [205, 145],
        [258, 130],
        [232, 184],
        [274, 174],
      ].map(([cx, cy], idx) => (
        <motion.circle
          key={idx}
          cx={cx}
          cy={cy}
          r="2"
          fill="#F3D289"
          animate={isActive ? { y: [-6, 6, -6], opacity: [0.3, 0.85, 0.3] } : {}}
          transition={{ duration: 4 + idx, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
