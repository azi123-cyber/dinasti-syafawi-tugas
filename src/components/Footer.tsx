export function Footer() {
  return (
    <footer className="bg-[#07101F] text-[#9FB0C7] border-t border-white/10 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-2xl font-semibold text-[#FAF8F3]">
            Dinasti Syafawi
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Arsip edukasi sejarah Persia (1501–1736 M) · Tabriz, Qazvin &amp; Isfahan.
          </p>
        </div>

        <nav aria-label="Tautan bawah" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#beranda" className="hover:text-[#D4A853] transition-colors">
            Beranda
          </a>
          <a href="#ringkasan" className="hover:text-[#D4A853] transition-colors">
            Ringkasan
          </a>
          <a href="#linimasa" className="hover:text-[#D4A853] transition-colors">
            Linimasa
          </a>
          <a href="#isfahan" className="hover:text-[#D4A853] transition-colors">
            Isfahan
          </a>
          <a href="#kuis" className="hover:text-[#D4A853] transition-colors">
            Kuis
          </a>
        </nav>
      </div>
    </footer>
  );
}
