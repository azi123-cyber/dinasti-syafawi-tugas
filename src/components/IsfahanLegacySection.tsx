import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LEGACY_LENSES, type LegacyLens } from '../data/safavidData';

export function IsfahanLegacySection() {
  const [activeLensId, setActiveLensId] = useState<LegacyLens['id']>('architecture');
  const activeLens =
    LEGACY_LENSES.find((lens) => lens.id === activeLensId) ?? LEGACY_LENSES[0];
  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    activeLens.hotspots[0].id
  );

  const activeHotspot =
    activeLens.hotspots.find((h) => h.id === activeHotspotId) ??
    activeLens.hotspots[0];

  const handleSelectLens = (lens: LegacyLens) => {
    setActiveLensId(lens.id);
    setActiveHotspotId(lens.hotspots[0].id);
  };

  return (
    <section
      id="isfahan"
      className="scroll-mt-16 relative overflow-hidden bg-[#07101F] text-[#F4F1EA] py-24 lg:py-32"
    >
      {/* Volumetric Persian Lapis Ambient Lighting (GPU-light radial gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(30,64,175,0.24)_0%,rgba(15,118,110,0.08)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(212,168,83,0.14)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row + Interactive Segmented Tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between border-b border-white/12 pb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#D4A853]">
              Warisan Peradaban
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-0.01em] text-[#FAF8F3] sm:text-5xl text-balance">
              Keajaiban Isfahan dan Puncak Kebudayaan
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B8C5D9]">
              Pilih dimensi peradaban di bawah ini, lalu klik titik sorotan pada diagram
              interaktif untuk mengamati mahakarya Dinasti Syafawi.
            </p>
          </div>

          {/* Functional Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Dimensi warisan Dinasti Syafawi"
            className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-[#0C192E] p-1 self-start lg:self-auto"
          >
            {LEGACY_LENSES.map((lens) => {
              const selected = lens.id === activeLensId;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectLens(lens)}
                  className={`relative rounded-md px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                    selected ? 'text-[#07101F]' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="legacyTabHighlight"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-md bg-[#D4A853]"
                    />
                  )}
                  <span className="relative z-10">{lens.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Two-Zone Explorer */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Zone: Interactive Motion Graphic Diagram with Clickable Hotspots */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[410px] overflow-hidden rounded-xl border border-white/12 bg-[#0B172B] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[#9FB0C7]">
                <span>{activeLens.eyebrow}</span>
                <span>Pilih titik sorotan (1–3)</span>
              </div>

              <div className="relative h-[320px] sm:h-[375px] w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLens.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <LegacyDiagramSvg lensId={activeLens.id} />
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Accessible Hotspot Buttons */}
                {activeLens.hotspots.map((spot, idx) => {
                  const isSpotActive = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      aria-label={`Lihat detail ${spot.title}`}
                      aria-pressed={isSpotActive}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border text-xs font-mono font-semibold tabular-nums transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isSpotActive
                          ? 'scale-110 border-white bg-[#D4A853] text-[#07101F] shadow-[0_0_24px_rgba(212,168,83,0.65)]'
                          : 'border-[#D4A853]/70 bg-[#07101F]/90 text-[#F3D289] hover:scale-105 hover:bg-[#1E3A8A]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Zone: Curatorial Reading Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/12 bg-[#0C192E]/85 p-7 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeLens.id}-${activeHotspot.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="text-xs font-mono tabular-nums text-[#D4A853]">
                  Sorotan Terpilih · {activeHotspot.year}
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF8F3]">
                  {activeHotspot.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                  {activeHotspot.detail}
                </p>

                {/* Hotspot Quick Selector Buttons */}
                <div className="mt-6 flex flex-wrap gap-2 border-y border-white/10 py-4">
                  {activeLens.hotspots.map((spot, idx) => {
                    const isSpotActive = spot.id === activeHotspot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isSpotActive
                            ? 'bg-white/15 text-white border border-[#D4A853]/70'
                            : 'text-[#9FB0C7] border border-white/10 hover:text-white hover:border-white/25'
                        }`}
                      >
                        {idx + 1}. {spot.title}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Editorial Quote & Key Historical Figure */}
            <div className="mt-6">
              <blockquote className="font-display text-lg italic leading-relaxed text-[#E8E4DA]">
                {activeLens.quote}
              </blockquote>
              <div className="mt-4 text-xs text-[#9FB0C7]">
                <span className="font-semibold text-[#F4F1EA]">
                  {activeLens.figureName}
                </span>
                <span aria-hidden="true" className="mx-2 text-white/30">
                  ·
                </span>
                <span>{activeLens.figureRole}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LegacyDiagramSvg({ lensId }: { lensId: LegacyLens['id'] }) {
  if (lensId === 'architecture') {
    return (
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label="Diagram interaktif tata kota Alun-Alun Naqsh-e Jahan Isfahan"
        className="h-full w-full"
      >
        <rect width="640" height="380" fill="#0B172B" />
        {/* Architectural Courtyard Grid */}
        <g stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1">
          <rect x="76" y="48" width="488" height="284" fill="none" />
          <rect x="122" y="84" width="396" height="212" fill="#0E2140" fillOpacity="0.58" />
          <line x1="320" y1="26" x2="320" y2="354" strokeDasharray="4 6" />
          <line x1="48" y1="190" x2="592" y2="190" strokeDasharray="4 6" />
        </g>

        {/* Central Shah Mosque Dome Plan */}
        <circle cx="320" cy="128" r="56" fill="none" stroke="#D4A853" strokeOpacity="0.3" strokeDasharray="3 5" />
        <circle cx="320" cy="128" r="44" fill="#1E3A8A" fillOpacity="0.52" stroke="#D4A853" strokeWidth="1.5" />
        <circle cx="320" cy="128" r="24" fill="none" stroke="#38BDF8" strokeWidth="1" />
        <text x="320" y="68" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
          Poros Masjid Shah
        </text>

        {/* Ali Qapu Pavilion Frame (Left) */}
        <rect
          x="104"
          y="186"
          width="94"
          height="68"
          fill="#0F2447"
          stroke="#D4A853"
          strokeWidth="1.3"
        />
        <text x="151" y="274" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
          Istana Ali Qapu
        </text>

        {/* Reflecting Pool Center */}
        <rect
          x="262"
          y="206"
          width="116"
          height="58"
          rx="3"
          fill="#0EA5E9"
          fillOpacity="0.22"
          stroke="#38BDF8"
          strokeOpacity="0.6"
        />
        <text x="320" y="286" textAnchor="middle" fill="#9FB0C7" fontSize="10" fontFamily="IBM Plex Mono">
          Alun-Alun Naqsh-e Jahan (560 m)
        </text>

        {/* Si-o-se-pol Bridge Arches (Right) */}
        <g stroke="#D4A853" strokeWidth="1.3" fill="none">
          {[444, 468, 492, 516].map((x) => (
            <path key={x} d={`M ${x} 274 L ${x} 246 Q ${x + 12} 230 ${x + 24} 246 L ${x + 24} 274`} />
          ))}
        </g>
        <text x="492" y="294" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
          Si-o-se-pol
        </text>
      </svg>
    );
  }

  if (lensId === 'philosophy') {
    return (
      <svg
        viewBox="0 0 640 380"
        role="img"
        aria-label="Diagram interaktif astronomi dan filsafat Mazhab Isfahan"
        className="h-full w-full"
      >
        <rect width="640" height="380" fill="#0B172B" />
        {/* Intersecting Knowledge Spheres */}
        <circle cx="238" cy="172" r="112" fill="#1E3A8A" fillOpacity="0.24" stroke="#D4A853" strokeWidth="1.3" />
        <circle cx="402" cy="172" r="112" fill="#0F766E" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.3" />
        <g className="animate-safavid-orbit">
          <circle cx="320" cy="172" r="78" fill="none" stroke="#F3D289" strokeDasharray="3 6" />
          <polygon
            points="320,94 388,211 252,211"
            fill="none"
            stroke="#D4A853"
            strokeOpacity="0.5"
          />
          <polygon
            points="320,250 388,133 252,133"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.5"
          />
        </g>
        <text x="192" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
          Hikmah Muta’aliyah
        </text>
        <text x="454" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
          Astronomi &amp; Astrolab
        </text>

        {/* Hydraulic Canal Curves */}
        <path
          d="M 98 302 Q 214 264, 320 288 T 542 278"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeOpacity="0.7"
        />
        <text x="320" y="330" textAnchor="middle" fill="#9FB0C7" fontSize="10" fontFamily="IBM Plex Mono">
          Sistem Hidrolik Zayandeh Rud · Syaikh Baha’i
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 380"
      role="img"
      aria-label="Diagram interaktif seni karpet Ardabil, miniatur Reza Abbasi, dan jalur sutra Syafawi"
      className="h-full w-full"
    >
      <rect width="640" height="380" fill="#0B172B" />
      {/* Woven Carpet Medallion Geometry */}
      <rect x="78" y="52" width="484" height="276" fill="#0F1F3A" stroke="#D4A853" strokeOpacity="0.45" />
      <rect x="94" y="68" width="452" height="244" fill="none" stroke="#38BDF8" strokeOpacity="0.3" strokeDasharray="6 4" />

      {/* Central Silk Medallion */}
      <polygon
        points="320,94 396,190 320,286 244,190"
        fill="#1E3A8A"
        fillOpacity="0.48"
        stroke="#D4A853"
        strokeWidth="1.6"
      />
      <polygon
        points="320,124 366,190 320,256 274,190"
        fill="#0F766E"
        fillOpacity="0.36"
        stroke="#F3D289"
        strokeWidth="1"
      />

      {/* Silk Route Trade Arcs */}
      <path
        d="M 114 246 Q 290 128, 514 248"
        fill="none"
        stroke="#E6BF71"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <text x="174" y="106" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
        Tenun Ardabil &amp; Kashan
      </text>
      <text x="466" y="294" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="Plus Jakarta Sans">
        Pelabuhan Bandar Abbas
      </text>
    </svg>
  );
}
