import { motion } from 'motion/react';
import { PROLOGUE_PILLARS } from '../data/safavidData';

export function PrologueSection() {
  return (
    <section
      id="ringkasan"
      className="scroll-mt-20 bg-[#F8F6F1] text-[#171B24] py-24 lg:py-32 border-b border-[#E4DFD4]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Opening — No Boxed Clutter */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-medium tracking-wide text-[#8A6623]">
              Pengantar Sejarah
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-0.01em] text-[#131823] sm:text-5xl text-balance">
              Jembatan Menuju Persia Modern
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 max-w-2xl"
          >
            <p className="text-base leading-[1.85] text-[#2F3747] sm:text-lg first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#1E3A8A]">
              Bersama Kekaisaran Utsmaniyah di Anatolia dan Mughal di India, Dinasti
              Syafawi dikenal sebagai salah satu dari tiga Imperium Mesiu besar dunia
              Islam era modern awal. Namun keistimewaan Syafawi tidak hanya terletak pada
              kekuatan militer, melainkan kemampuannya merajut identitas budaya Persia,
              seni arsitektur, dan jaringan perdagangan lintas benua.
            </p>
            <p className="mt-5 text-base leading-[1.8] text-[#4C5566]">
              Gulir ke bawah untuk menyusuri lima babak krusial dari lahirnya gerakan
              Tarekat Safawiyah di Ardabil hingga kejayaan kota Isfahan dan warisannya
              bagi peradaban dunia.
            </p>
          </motion.div>
        </div>

        {/* Hairline Divider & 3 Quiet Historical Pillars */}
        <div className="mt-16 border-t border-[#DCD6C8] pt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {PROLOGUE_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E0D5] pb-3">
                <span className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {pillar.metric}
                </span>
                <span className="font-mono text-xs text-[#647082] tabular-nums">
                  {pillar.span}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#171B24]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4C5566]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
