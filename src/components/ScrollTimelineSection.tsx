import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, ArrowUp, ArrowDown } from 'lucide-react';
import { TIMELINE_ERAS } from '../data/safavidData';
import {
  computeTimelineProgress,
  resolveActiveEraId,
  getAdjacentEraId,
} from '../utils/timeline';
import { EraMotionArtwork } from './EraMotionArtwork';

export function ScrollTimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eraRefs = useRef<Record<string, HTMLElement | null>>({});
  const [activeEraId, setActiveEraId] = useState<string>(TIMELINE_ERAS[0].id);
  const [progress, setProgress] = useState<number>(0);
  const [expandedEras, setExpandedEras] = useState<Record<string, boolean>>({});

  const eraIds = TIMELINE_ERAS.map((e) => e.id);
  const activeEra =
    TIMELINE_ERAS.find((e) => e.id === activeEraId) ?? TIMELINE_ERAS[0];

  const handleScrollSync = useCallback(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const sectionRect = sectionEl.getBoundingClientRect();
    const sectionTopAbs = window.scrollY + sectionRect.top;
    const nextProgress = computeTimelineProgress(
      window.scrollY,
      sectionTopAbs,
      sectionEl.offsetHeight,
      window.innerHeight
    );
    setProgress(nextProgress);

    const bounds = TIMELINE_ERAS.map((era) => {
      const el = eraRefs.current[era.id];
      if (!el) return { id: era.id, top: Number.POSITIVE_INFINITY, height: 0 };
      const r = el.getBoundingClientRect();
      return { id: era.id, top: r.top, height: r.height };
    });

    const focalLine = Math.min(window.innerHeight * 0.36, 320);
    const resolved = resolveActiveEraId(bounds, focalLine);
    if (resolved) {
      setActiveEraId(resolved);
    }
  }, []);

  useEffect(() => {
    handleScrollSync();
    window.addEventListener('scroll', handleScrollSync, { passive: true });
    window.addEventListener('resize', handleScrollSync, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollSync);
      window.removeEventListener('resize', handleScrollSync);
    };
  }, [handleScrollSync]);

  const scrollToEra = (id: string) => {
    const el = eraRefs.current[id];
    if (!el) return;
    setActiveEraId(id);
    const headerOffset = window.innerWidth < 1024 ? 136 : 96;
    const targetTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const toggleExpand = (id: string) => {
    setExpandedEras((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const prevId = getAdjacentEraId(eraIds, activeEraId, 'prev');
  const nextId = getAdjacentEraId(eraIds, activeEraId, 'next');

  return (
    <section
      id="linimasa"
      ref={sectionRef}
      data-active-era={activeEraId}
      className="scroll-mt-16 bg-[#F8F6F1] text-[#171B24] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl pb-12 lg:pb-16 border-b border-[#DCD6C8]">
          <p className="text-sm font-medium tracking-wide text-[#8A6623]">
            Navigasi Linimasa Interaktif
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-0.01em] text-[#131823] sm:text-5xl text-balance">
            Lima Babak Sejarah Dinasti Syafawi
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4C5566]">
            Gulir halaman untuk mengikuti pergeseran kronologi secara otomatis, atau pilih
            langsung tahun pada panel navigasi untuk melompat ke era tertentu.
          </p>
        </div>

        {/* Mobile Compact Chronology Rail (44px tall — respects 15% mobile sticky cap) */}
        <div className="lg:hidden sticky top-16 z-30 -mx-6 px-6 py-2 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#DCD6C8]">
          <nav
            aria-label="Navigasi linimasa seluler"
            className="flex items-center justify-between gap-1.5 overflow-x-auto"
          >
            {TIMELINE_ERAS.map((era) => {
              const isActive = era.id === activeEraId;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => scrollToEra(era.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1E3A8A] text-white font-medium'
                      : 'text-[#4C5566] hover:bg-[#EBE6DC] hover:text-[#171B24]'
                  }`}
                >
                  {era.year}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Two-Column Scroll Choreography Layout */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Desktop Sticky Chronological Navigation Rail */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#DFD9CC] bg-[#FFFFFF] p-7 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.08)]">
              {/* Active Year Morphing Readout */}
              <div className="flex items-baseline justify-between border-b border-[#ECE8DE] pb-5">
                <div>
                  <span className="block text-xs text-[#647082]">Era Aktif</span>
                  <div className="mt-1 h-12 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeEra.year}
                        initial={{ y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -18, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="block font-display text-5xl font-semibold leading-none [font-variant-numeric:lining-nums_tabular-nums] text-[#1E3A8A]"
                      >
                        {activeEra.year}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs tabular-nums text-[#8A6623]">
                    Bab {activeEra.order} / 05
                  </span>
                  <span className="mt-1 block text-xs text-[#525B6B]">
                    {activeEra.location.split(',')[0]}
                  </span>
                </div>
              </div>

              {/* Scroll-Linked Vertical Spine + Interactive Year Steps */}
              <nav
                aria-label="Navigasi linimasa berdasarkan tahun"
                className="relative mt-6 pl-6"
              >
                {/* Static Spine Track */}
                <div
                  aria-hidden="true"
                  className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#E5E0D5]"
                />
                {/* Dynamic Scroll Progress Fill */}
                <div
                  aria-hidden="true"
                  style={{
                    transform: `scaleY(${Math.max(progress, 0.08)})`,
                  }}
                  className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#1E3A8A] via-[#0F766E] to-[#B8860B] transition-transform duration-150"
                />

                <ol className="space-y-3">
                  {TIMELINE_ERAS.map((era) => {
                    const isActive = era.id === activeEraId;
                    return (
                      <li key={era.id} className="relative">
                        <button
                          type="button"
                          onClick={() => scrollToEra(era.id)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`group flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                            isActive
                              ? 'bg-[#F2EFE8] text-[#131823]'
                              : 'text-[#525B6B] hover:bg-[#F8F6F1] hover:text-[#171B24]'
                          }`}
                        >
                          {/* Node marker on spine */}
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[22px] top-4 h-3 w-3 rounded-full border-2 transition-transform duration-200 ${
                              isActive
                                ? 'scale-110 border-[#1E3A8A] bg-[#D4A853]'
                                : 'border-[#B8B0A0] bg-[#F8F6F1] group-hover:border-[#1E3A8A]'
                            }`}
                          />
                          <span className="font-mono text-xs font-medium tabular-nums pt-0.5 text-[#8A6623] shrink-0">
                            {era.year}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold leading-snug">
                              {era.ruler}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#647082] truncate">
                              {era.location}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Step Previous / Next Controls */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#ECE8DE] pt-5">
                <button
                  type="button"
                  disabled={!prevId}
                  onClick={() => prevId && scrollToEra(prevId)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD6C8] px-3 py-2 text-xs font-medium text-[#2F3747] transition-colors hover:bg-[#F2EFE8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={!nextId}
                  onClick={() => nextId && scrollToEra(nextId)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <span>Era Berikutnya</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>

          {/* Right Scrollable Narrative Chapters */}
          <div className="lg:col-span-8 space-y-20 lg:space-y-24">
            {TIMELINE_ERAS.map((era) => {
              const isActive = era.id === activeEraId;
              const isExpanded = Boolean(expandedEras[era.id]);

              return (
                <motion.article
                  key={era.id}
                  id={era.id}
                  ref={(node) => {
                    eraRefs.current[era.id] = node;
                  }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="scroll-mt-36 lg:scroll-mt-28 border-b border-[#DFD9CC] pb-16 last:border-b-0 last:pb-4"
                >
                  {/* Clean Unboxed Chronological Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525B6B]">
                    <span className="font-mono font-medium tabular-nums text-[#8A6623]">
                      Bab {era.order}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[#1E3A8A]">
                      {era.yearRange} M
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{era.ruler}</span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#131823] sm:text-4xl text-balance">
                    {era.title}
                  </h3>
                  <p className="mt-2 font-display text-lg italic text-[#525B6B]">
                    {era.subtitle}
                  </p>

                  {/* Motion Graphic Visual Plate */}
                  <div className="mt-6">
                    <EraMotionArtwork
                      artworkKey={era.artworkKey}
                      isActive={isActive}
                      yearRange={`${era.yearRange} M`}
                      location={era.location}
                    />
                  </div>

                  {/* Narrative Prose */}
                  <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[#2F3747]">
                    {era.summary}
                  </p>

                  {/* Structured Historical Highlights (Unboxed Definition List) */}
                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E5E0D5] py-5 sm:grid-cols-3">
                    {era.highlights.map((item) => (
                      <div key={item.label}>
                        <dt className="text-xs text-[#647082]">{item.label}</dt>
                        <dd className="mt-1 text-sm font-semibold text-[#171B24]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Interactive Progressive Disclosure: Deeper Historical Context */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => toggleExpand(era.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] hover:text-[#142966] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
                    >
                      <span>
                        {isExpanded
                          ? 'Sembunyikan Catatan Mendalam'
                          : 'Baca Catatan Mendalam & Tonggak Sejarah'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 rounded-lg border border-[#E2DCCE] bg-[#FFFFFF] p-5">
                            <p className="text-sm leading-relaxed text-[#2F3747]">
                              {era.deepContext}
                            </p>
                            <p className="mt-3 pt-3 border-t border-[#ECE8DE] text-xs font-medium text-[#8A6623]">
                              Tonggak Kunci: <span className="text-[#171B24] font-normal">{era.keyMilestone}</span>
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
