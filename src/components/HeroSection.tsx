import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PersianStarfieldCanvas } from './PersianStarfieldCanvas';

interface HeroSectionProps {
  onStartExplore: () => void;
  onJumpIsfahan: () => void;
}

export function HeroSection({ onStartExplore, onJumpIsfahan }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const domeY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#07101F] pt-24 pb-20 lg:pt-28 lg:pb-24"
    >
      <PersianStarfieldCanvas />

      {/* Subtle architectural texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 film-grain opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07101F] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Editorial Lead */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-widest text-[#D4A853] font-mono tabular-nums"
          >
            <span>1501 — 1736 M</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="font-sans tracking-normal text-[#B8C5D9]">
              Tabriz, Qazvin &amp; Isfahan
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="font-sans tracking-normal text-[#B8C5D9]">
              Arsip Sejarah Interaktif
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-5xl font-semibold leading-[1.08] tracking-[-0.015em] [word-spacing:0.03em] text-[#FAF8F3] sm:text-6xl lg:text-[4.35rem] text-balance"
          >
            Dinasti Syafawi dan Kebangkitan Peradaban Persia
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#C7D2E2] sm:text-lg"
          >
            Telusuri perjalanan dua abad imperium yang menyatukan Persia, melahirkan
            keajaiban arsitektur keramik biru Isfahan, dan memadukan seni, filsafat,
            serta diplomasi jalur sutra dalam satu linimasa sejarah berbasis scroll.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={onStartExplore}
              className="inline-flex items-center gap-2.5 rounded-md bg-[#D4A853] px-6 py-3 text-sm font-semibold text-[#07101F] transition-colors duration-200 hover:bg-[#E2BC72] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07101F]"
            >
              <span>Jelajahi Linimasa</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onJumpIsfahan}
              className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-medium text-[#E8E4DA] transition-colors duration-200 hover:border-[#D4A853] hover:text-[#D4A853] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-sm"
            >
              Lihat Keajaiban Isfahan
            </button>
          </motion.div>

          {/* Subtle Chronological Anchor Strip */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.38 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/12 pt-6"
          >
            <div>
              <dt className="text-xs text-[#94A3B8]">Pendiri</dt>
              <dd className="mt-1 text-sm font-medium text-[#F4F1EA]">Shah Ismail I</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94A3B8]">Puncak Kejayaan</dt>
              <dd className="mt-1 text-sm font-medium text-[#F4F1EA]">Shah Abbas I</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94A3B8]">Rentang Era</dt>
              <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-[#D4A853]">
                1501 – 1736
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        {/* Right Living Motion Graphic: Animated Safavid Dome & Iwan Elevation */}
        <motion.div
          style={{ y: domeY }}
          className="relative lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative w-full max-w-[460px] rounded-2xl border border-white/12 bg-gradient-to-b from-[#0E1D36]/90 to-[#07101F]/95 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_80px_-24px_rgba(0,0,0,0.75)]">
            <div className="flex items-center justify-between text-xs text-[#94A3B8] pb-4 border-b border-white/10">
              <span>Ilustrasi Arsitektur · Kubah Masjid Shah</span>
              <span className="font-mono tabular-nums text-[#D4A853]">Isfahan, 1611</span>
            </div>

            <svg
              viewBox="0 0 420 460"
              role="img"
              aria-label="Motion graphic arsitektur kubah biru lapis dan gerbang iwan Dinasti Syafawi di Isfahan"
              className="mt-3 h-auto w-full overflow-visible"
            >
              <defs>
                <radialGradient id="heroDomeAura" cx="50%" cy="38%" r="52%">
                  <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#0F766E" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#07101F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="lapisDomeFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                  <stop offset="45%" stopColor="#1E40AF" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#0B1933" stopOpacity="0.92" />
                </linearGradient>
                <linearGradient id="goldFiligree" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F3D289" />
                  <stop offset="50%" stopColor="#D4A853" />
                  <stop offset="100%" stopColor="#9A6F26" />
                </linearGradient>
                <linearGradient id="waterMirror" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#07101F" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Atmospheric aura behind dome */}
              <circle cx="210" cy="185" r="175" fill="url(#heroDomeAura)" />

              {/* Slowly rotating celestial sacred rosette behind the dome */}
              <g className="animate-safavid-orbit" opacity="0.36">
                <circle
                  cx="210"
                  cy="175"
                  r="142"
                  fill="none"
                  stroke="#D4A853"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="210"
                  cy="175"
                  r="116"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="0.75"
                />
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = 210 + Math.cos(angle) * 116;
                  const y1 = 175 + Math.sin(angle) * 116;
                  const x2 = 210 + Math.cos(angle) * 142;
                  const y2 = 175 + Math.sin(angle) * 142;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#D4A853"
                      strokeWidth="0.8"
                    />
                  );
                })}
              </g>

              {/* Twin Minarets */}
              <motion.path
                d="M 88 352 L 88 122 L 106 122 L 106 352 M 314 352 L 314 122 L 332 122 L 332 352"
                fill="#0D1E3B"
                stroke="url(#goldFiligree)"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Minaret galleries */}
              <motion.path
                d="M 82 146 L 112 146 M 84 134 L 110 134 M 97 104 L 97 122 M 308 146 L 338 146 M 310 134 L 336 134 M 323 104 L 323 122"
                stroke="#D4A853"
                strokeWidth="1.3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.8 }}
              />

              {/* Bulbous Safavid Lapis Dome */}
              <motion.path
                d="M 122 225 C 122 152, 162 118, 210 86 C 258 118, 298 152, 298 225 Z"
                fill="url(#lapisDomeFill)"
                stroke="url(#goldFiligree)"
                strokeWidth="1.6"
                initial={{ pathLength: 0, opacity: 0.1 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Finial spire */}
              <motion.path
                d="M 210 86 L 210 56 M 204 68 Q 210 62 216 68"
                stroke="#F3D289"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              />

              {/* Delicate Ribbed Arabesque Curves inside Dome */}
              <motion.path
                d="M 210 92 C 186 130, 174 172, 174 224 M 210 92 C 234 130, 246 172, 246 224 M 210 92 L 210 224"
                fill="none"
                stroke="#7DD3FC"
                strokeOpacity="0.45"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.6 }}
              />

              {/* Grand Iwan Portal Frame */}
              <motion.rect
                x="114"
                y="224"
                width="192"
                height="128"
                fill="#0B1933"
                stroke="url(#goldFiligree)"
                strokeWidth="1.4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
              />

              {/* Pointed Persian Arch (Iwan) */}
              <motion.path
                d="M 142 352 L 142 290 C 142 256, 176 244, 210 232 C 244 244, 278 256, 278 290 L 278 352"
                fill="#060E1D"
                stroke="#38BDF8"
                strokeWidth="1.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Inner Illuminated Muqarnas Archway */}
              <motion.path
                d="M 164 352 L 164 304 C 164 278, 186 268, 210 258 C 234 268, 256 278, 256 304 L 256 352"
                fill="none"
                stroke="#D4A853"
                strokeOpacity="0.8"
                strokeWidth="1.1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.85 }}
              />

              {/* Glowing Courtyard Reflecting Pool */}
              <motion.rect
                x="72"
                y="364"
                width="276"
                height="62"
                rx="4"
                fill="url(#waterMirror)"
                stroke="#38BDF8"
                strokeOpacity="0.28"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
              />
              {/* Animated Gentle Water Shimmer Lines */}
              {[382, 396, 410].map((yPos, idx) => (
                <motion.line
                  key={yPos}
                  x1={115 + idx * 18}
                  x2={305 - idx * 18}
                  y1={yPos}
                  y2={yPos}
                  stroke="#7DD3FC"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  animate={{ opacity: [0.2, 0.65, 0.2], x: [0, idx % 2 === 0 ? 6 : -6, 0] }}
                  transition={{
                    duration: 4.5 + idx,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              {/* Baseline Horizon */}
              <line
                x1="44"
                y1="352"
                x2="376"
                y2="352"
                stroke="#D4A853"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            </svg>

            <p className="mt-2 text-xs leading-relaxed text-[#9FB0C7]">
              Teknik mozaik tujuh warna (<span className="italic text-[#E8E4DA]">Haft-Rangi</span>)
              bernuansa kobalt dan pirus menjadi ciri visual tak tergantikan Dinasti Syafawi.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
