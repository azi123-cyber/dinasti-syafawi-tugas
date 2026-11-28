export interface EraHighlight {
  label: string;
  value: string;
}

export interface TimelineEra {
  id: string;
  order: string;
  year: string;
  yearRange: string;
  location: string;
  ruler: string;
  title: string;
  subtitle: string;
  summary: string;
  deepContext: string;
  keyMilestone: string;
  highlights: EraHighlight[];
  accentHex: string;
  artworkKey: 'tabriz' | 'chaldiran' | 'isfahan' | 'science' | 'twilight';
}

export interface LegacyHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  year: string;
  detail: string;
}

export interface LegacyLens {
  id: 'architecture' | 'philosophy' | 'arts';
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  figureName: string;
  figureRole: string;
  quote: string;
  hotspots: LegacyHotspot[];
}

export interface QuizQuestion {
  id: string;
  yearContext: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const PROLOGUE_PILLARS = [
  {
    metric: '235 Tahun',
    span: '1501 — 1736 M',
    title: 'Kebangkitan Identitas Persia',
    description:
      'Menyatukan kembali wilayah Persia di bawah satu pemerintahan berdaulat untuk pertama kalinya sejak era Kekaisaran Sasaniyah, sekaligus meletakkan fondasi negara Iran modern.',
  },
  {
    metric: '3 Ibu Kota',
    span: 'Tabriz · Qazvin · Isfahan',
    title: 'Pergeseran Strategis Kekuasaan',
    description:
      'Perpindahan ibu kota dari perbatasan barat laut menuju jantung dataran tinggi Persia mencerminkan kecerdikan diplomasi, pertahanan, dan ambisi kebudayaan Syafawi.',
  },
  {
    metric: 'Nisf-e Jahan',
    span: 'Setengah Dunia',
    title: 'Pusat Seni & Intelektual Dunia Islam',
    description:
      'Di puncak kejayaannya, Isfahan memukau para pelancong Eropa dan Asia lewat arsitektur keramik biru lapis, seni miniatur, karpet sutra, serta mazhab filsafat Islam.',
  },
] as const;

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'era-1501',
    order: '01',
    year: '1501',
    yearRange: '1501 — 1514',
    location: 'Tabriz, Azerbaijan Persia',
    ruler: 'Shah Ismail I',
    title: 'Lahirnya Imperium dari Tarekat Ardabil',
    subtitle: 'Dari gerakan spiritual sufi menuju monarki berdaulat di Persia.',
    summary:
      'Berawal dari Tarekat Safawiyah yang didirikan Syekh Safi al-Din di Ardabil pada abad ke-14, gerakan ini bertransformasi menjadi kekuatan politik. Pada 1501, Ismail yang baru berusia 14 tahun memasuki Tabriz dan menobatkan dirinya sebagai Shah pertama Dinasti Syafawi.',
    deepContext:
      'Didukung pasukan kavaleri Qizilbash yang setia, Shah Ismail I menetapkan mazhab Syiah Dua Belas Imam sebagai agama resmi negara. Keputusan ini membedakan identitas politik dan kultural Persia secara tegas dari dua imperium besar tetangganya: Utsmaniyah di barat dan Uzbek di timur laut.',
    keyMilestone: 'Penobatan Shah Ismail I di Tabriz & penetapan identitas kenegaraan Syafawi.',
    highlights: [
      { label: 'Ibu Kota Pertama', value: 'Tabriz' },
      { label: 'Pilar Militer Awal', value: 'Pasukan Qizilbash' },
      { label: 'Akar Sejarah', value: 'Tarekat Safawiyah, Ardabil' },
    ],
    accentHex: '#D4A853',
    artworkKey: 'tabriz',
  },
  {
    id: 'era-1514',
    order: '02',
    year: '1514',
    yearRange: '1514 — 1576',
    location: 'Chaldiran & Qazvin',
    ruler: 'Shah Ismail I & Shah Tahmasp I',
    title: 'Ujian Chaldiran dan Konsolidasi Qazvin',
    subtitle: 'Adaptasi militer, diplomasi bertahan, dan lahirnya perlindungan seni istana.',
    summary:
      'Pada Agustus 1514, pasukan Syafawi menghadapi artileri dan senapan api Kesultanan Utsmaniyah dalam Pertempuran Chaldiran. Kekalahan tersebut membuktikan bahwa keberanian kavaleri saja tidak cukup menghadapi era senjata mesiu.',
    deepContext:
      'Di bawah kepemimpinan panjang Shah Tahmasp I (1524–1576), ibu kota dipindahkan dari Tabriz ke Qazvin agar lebih aman dari serbuan barat. Melalui Perjanjian Amasya (1555), tercipta jeda perdamaian bersejarah yang memungkinkan istana mengembangkan seni manuskrip Shahnameh dan menata ulang pemerintahan.',
    keyMilestone: 'Perjanjian Amasya (1555) & pemindahan ibu kota ke Qazvin.',
    highlights: [
      { label: 'Titik Balik Militer', value: 'Pertempuran Chaldiran (1514)' },
      { label: 'Ibu Kota Baru', value: 'Qazvin (1555)' },
      { label: 'Mahakarya Era Ini', value: 'Shahnameh Shah Tahmasp' },
    ],
    accentHex: '#38BDF8',
    artworkKey: 'chaldiran',
  },
  {
    id: 'era-1587',
    order: '03',
    year: '1587',
    yearRange: '1587 — 1629',
    location: 'Isfahan, Persia Tengah',
    ruler: 'Shah Abbas I (Yang Agung)',
    title: 'Zaman Keemasan dan Kemegahan Isfahan',
    subtitle: 'Reformasi militer modern, jalur perdagangan sutra, dan "Setengah Dunia".',
    summary:
      'Naiknya Shah Abbas I menandai puncak kejayaan Dinasti Syafawi. Ia memodernisasi angkatan bersenjata dengan pasukan meriam dan senapan tetap (Ghulam), mengurangi ketergantungan pada faksi Qizilbash, serta merebut kembali wilayah strategis hingga Teluk Persia.',
    deepContext:
      'Pada 1598, Shah Abbas I memindahkan ibu kota ke Isfahan dan merancang tata kota megah berpusat di Alun-Alun Naqsh-e Jahan. Jalan dagang diperkuat dengan ratusan karavanserai, menjadikan sutra Persia komoditas utama yang menghubungkan Asia dengan utusan dagang Eropa.',
    keyMilestone: 'Pembangunan Naqsh-e Jahan & Isfahan dijuluki "Isfahan Nisf-e Jahan".',
    highlights: [
      { label: 'Ibu Kota Agung', value: 'Isfahan (1598)' },
      { label: 'Reformasi Tentara', value: 'Korps Artileri & Ghulam' },
      { label: 'Komoditas Ekspor', value: 'Sutra & Keramik Persia' },
    ],
    accentHex: '#0EA5E9',
    artworkKey: 'isfahan',
  },
  {
    id: 'era-1629',
    order: '04',
    year: '1629',
    yearRange: '1629 — 1694',
    location: 'Madrasah & Sanggar Isfahan',
    ruler: 'Shah Safi hingga Shah Sulaiman',
    title: 'Mekarnya Filsafat, Sains, dan Estetika',
    subtitle: 'Ketika stabilitas diplomasi melahirkan kebangkitan pemikiran di Mazhab Isfahan.',
    summary:
      'Meskipun ekspansi militer melambat selepas wafatnya Shah Abbas I, abad ke-17 menjadi masa subur bagi kehidupan intelektual. Mazhab Isfahan menyatukan filsafat rasional, tasawuf, dan teologi Islam dalam karya-karya monumental.',
    deepContext:
      'Tokoh pemikir seperti Mulla Sadra merumuskan filsafat Hikmah Muta’aliyah, sementara Baha al-Din al-Amili (Syaikh Baha’i) memajukan matematika, teknik hidrolik kota, dan astronomi. Di bengkel seni istana, pelukis Reza Abbasi merevolusi gaya miniatur Persia yang luwes dan penuh ekspresi.',
    keyMilestone: 'Puncak karya Mazhab Filsafat Isfahan & seni lukis miniatur Reza Abbasi.',
    highlights: [
      { label: 'Filsuf Utama', value: 'Mulla Sadra & Mir Damad' },
      { label: 'Ilmuwan & Arsitek', value: 'Syaikh Baha’i' },
      { label: 'Maestro Seni', value: 'Reza Abbasi (Miniatur)' },
    ],
    accentHex: '#EAB308',
    artworkKey: 'science',
  },
  {
    id: 'era-1722',
    order: '05',
    year: '1722',
    yearRange: '1722 — 1736',
    location: 'Isfahan & Khorasan',
    ruler: 'Shah Sultan Husayn & Akhir Dinasti',
    title: 'Kemunduran dan Warisan Abadi di Persia',
    subtitle: 'Runtuhnya kekuasaan politik yang meninggalkan jejak budaya lintas abad.',
    summary:
      'Memasuki awal abad ke-18, perekonomian Syafawi melemah akibat stagnasi perdagangan, korupsi birokrasi istana, dan melemahnya kendali provinsi perbatasan. Pada 1722, pasukan Hotak Afghan mengepung dan menaklukkan Isfahan.',
    deepContext:
      'Upaya pemulihan singkat oleh pangeran Syafawi dengan bantuan panglima Nader Qoli Khan berhasil mengusir pendudukan, namun kekuasaan nyata berpindah tangan. Pada 1736, Nader Shah resmi mendirikan Dinasti Afshariyah—menutup 235 tahun pemerintahan Syafawi yang warisan arsitektur, batas wilayah, dan budayanya tetap hidup hingga hari ini.',
    keyMilestone: 'Pengepungan Isfahan (1722) & berakhirnya Dinasti Syafawi secara resmi (1736).',
    highlights: [
      { label: 'Kejatuhan Isfahan', value: 'Oktober 1722' },
      { label: 'Akhir Resmi Dinasti', value: '1736 (Era Nader Shah)' },
      { label: 'Warisan Utama', value: 'Fondasi Geopolitik & Budaya Iran' },
    ],
    accentHex: '#C28246',
    artworkKey: 'twilight',
  },
];

export const LEGACY_LENSES: LegacyLens[] = [
  {
    id: 'architecture',
    label: 'Arsitektur Isfahan',
    eyebrow: 'Tata Kota & Geometri Keramik',
    title: 'Simetri Naqsh-e Jahan dan Kubah Biru Lapis',
    description:
      'Shah Abbas I menata Isfahan sebagai mahakarya urbanisme abad ke-17. Empat poros utama mengelilingi alun-alun raksasa sepanjang lebih dari 500 meter—menyatukan masjid, istana, dan pasar rakyat dalam satu harmoni visual.',
    figureName: 'Syaikh Baha’i & Ali Akbar Isfahani',
    figureRole: 'Perancang Tata Kota & Arsitek Utama Masjid Shah',
    quote: '“Isfahan Nisf-e Jahan — Menyaksikan Isfahan berarti telah menyaksikan separuh keindahan dunia.”',
    hotspots: [
      {
        id: 'arch-shah-mosque',
        x: 50,
        y: 34,
        title: 'Masjid Shah (Masjid Imam)',
        year: '1611 — 1629',
        detail:
          'Dihiasi teknik mozaik tujuh warna (Haft-Rangi) bernuansa biru kobalt dan pirus. Kubah gandanya dirancang memiliki akustik gema yang memantulkan suara imam ke seluruh aula tanpa pengeras suara.',
      },
      {
        id: 'arch-ali-qapu',
        x: 24,
        y: 58,
        title: 'Istana Ali Qapu',
        year: '1597 — 1615',
        detail:
          'Paviliun enam lantai berteras tiang kayu ramping tempat Shah menerima duta besar asing serta menyaksikan pertandingan polo tradisional di tengah alun-alun.',
      },
      {
        id: 'arch-bridge',
        x: 77,
        y: 66,
        title: 'Jembatan Si-o-se-pol',
        year: '1599 — 1602',
        detail:
          'Jembatan lengkung bertingkat sepanjang 297 meter dengan 33 lengkungan melintasi Sungai Zayandeh Rud—berfungsi sekaligus sebagai bendungan irigasi dan ruang sosial warga.',
      },
    ],
  },
  {
    id: 'philosophy',
    label: 'Filsafat & Ilmu',
    eyebrow: 'Kebangkitan Intelektual Mazhab Isfahan',
    title: 'Sintesis Nalar, Astronomi, dan Metafisika',
    description:
      'Di balik megahnya kubah masjid, madrasah-madrasah Isfahan menghidupkan kembali tradisi keilmuan Islam. Para sarjana menggabungkan logika Ibnu Sina, iluminasi Suhrawardi, serta ketepatan matematika dan astronomi praktis.',
    figureName: 'Mulla Sadra (Sadr al-Din al-Shirazi)',
    figureRole: 'Filsuf Utama Mazhab Isfahan (1571–1640)',
    quote: '“Pengetahuan sejati tidak berhenti pada catatan teks, melainkan gerak perubahan jiwa menuju kebijaksanaan.”',
    hotspots: [
      {
        id: 'phil-sadra',
        x: 34,
        y: 36,
        title: 'Hikmah Muta’aliyah',
        year: 'Abad ke-17',
        detail:
          'Mulla Sadra memperkenalkan gagasan gerak substansial (al-harakah al-jawhariyyah) dalam kitab Al-Asfar al-Arba’ah, menyatukan penalaran filosofis dan pengalaman batin.',
      },
      {
        id: 'phil-astrolabe',
        x: 64,
        y: 44,
        title: 'Astrolab Kuningan Syafawi',
        year: '1600-an',
        detail:
          'Pengrajin logam dan astronom Isfahan menciptakan astrolab kuningan berukir presisi tinggi untuk menentukan arah kiblat, posisi bintang, dan waktu ibadah lintas lintang.',
      },
      {
        id: 'phil-bahai',
        x: 49,
        y: 72,
        title: 'Rekayasa Hidrolik & Matematika',
        year: '1588 — 1621',
        detail:
          'Syaikh Baha’i menyusun risalah aljabar Khulasat al-Hisab serta merancang jaringan distribusi air Sungai Zayandeh Rud yang menghidupi taman-taman kota Isfahan.',
      },
    ],
  },
  {
    id: 'arts',
    label: 'Seni & Jalur Sutra',
    eyebrow: 'Kriya Istana & Diplomasi Global',
    title: 'Karpet Sutra, Miniatur, dan Perdagangan Dunia',
    description:
      'Dinasti Syafawi mengubah kerajinan tradisional menjadi kekuatan ekonomi dan diplomasi lunak. Tenunan karpet kerajaan, keramik biru-putih, dan lukisan manuskrip menjadi simbol prestise dari Venesia hingga India Mughal.',
    figureName: 'Reza Abbasi',
    figureRole: 'Pelukis Miniatur Kerajaan Era Shah Abbas I',
    quote: '“Setiap helai sutra dan goresan kaligrafi adalah duta peradaban yang melintasi batas kerajaan.”',
    hotspots: [
      {
        id: 'art-carpet',
        x: 28,
        y: 44,
        title: 'Karpet Sutra & Medali Ardabil',
        year: '1539 — 1620',
        detail:
          'Bengkel kerajaan di Tabriz, Kashan, dan Isfahan menghasilkan karpet berpola medali simetris dengan kerapatan ratusan simpul per inci persegi yang diekspor ke istana Eropa.',
      },
      {
        id: 'art-miniature',
        x: 56,
        y: 34,
        title: 'Lukisan Miniatur & Kaligrafi Nasta’liq',
        year: '1590 — 1635',
        detail:
          'Reza Abbasi mempopulerkan lukisan lembaran tunggal yang menggambarkan kehidupan sehari-hari, cendekiawan, dan alam dengan garis kuas yang sangat luwes.',
      },
      {
        id: 'art-silk-route',
        x: 73,
        y: 67,
        title: 'Jaringan Karavanserai & Pelabuhan Bandar Abbas',
        year: '1622',
        detail:
          'Setelah menguasai kembali Selat Hormuz pada 1622, Syafawi membangun pelabuhan Bandar Abbas dan ratusan rumah singgah dagang yang menghubungkan pedagang Persia, Armenia, dan Eropa.',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    yearContext: '1501 M · Pendirian',
    question: 'Dari gerakan apakah cikal bakal Dinasti Syafawi berasal sebelum berdiri sebagai kerajaan di Tabriz pada 1501?',
    options: [
      'Tarekat sufi Safawiyah yang didirikan Syekh Safi al-Din di Ardabil',
      'Konfederasi pedagang maritim dari pelabuhan Teluk Persia',
      'Pasukan gubernur lokal bekas wilayah Kesultanan Delhi',
      'Persekutuan kota dagang di sepanjang Laut Kaspia',
    ],
    correctIndex: 0,
    explanation:
      'Dinasti Syafawi berakar dari Tarekat Safawiyah yang didirikan oleh Syekh Safi al-Din di Ardabil pada awal abad ke-14, lalu berkembang menjadi kekuatan politik di bawah Shah Ismail I.',
  },
  {
    id: 'q2',
    yearContext: '1514 M · Titik Balik Militer',
    question: 'Apa pelajaran strategis terbesar yang diperoleh Dinasti Syafawi dari Pertempuran Chaldiran (1514) melawan Utsmaniyah?',
    options: [
      'Pentingnya memindahkan perdagangan sepenuhnya ke jalur darat utara',
      'Kebutuhan mendesak untuk mengadopsi senjata api, artileri, dan memindahkan ibu kota ke lokasi lebih aman',
      'Keputusan untuk membubarkan pasukan kavaleri secara permanen',
      'Penutupan hubungan diplomatik dengan seluruh negara Eropa',
    ],
    correctIndex: 1,
    explanation:
      'Kekalahan di Chaldiran menunjukkan keunggulan artileri dan senapan api Utsmaniyah. Sejak itu, Syafawi memindahkan ibu kota dari Tabriz ke Qazvin (lalu Isfahan) dan membangun korps senjata api modern di era Shah Abbas I.',
  },
  {
    id: 'q3',
    yearContext: '1587–1629 M · Zaman Keemasan',
    question: 'Mengapa kota Isfahan pada masa Shah Abbas I dijuluki "Isfahan Nisf-e Jahan" (Isfahan adalah Setengah Dunia)?',
    options: [
      'Karena Isfahan menjadi pelabuhan samudra terbesar di Asia Selatan',
      'Karena luas wilayahnya mencakup separuh benua Asia',
      'Karena kemegahan tata kota Naqsh-e Jahan, masjid berkubah biru, pusat seni, dan kemakmuran jalur sutranya',
      'Karena seluruh kitab filsafat Yunani kuno pertama kali ditemukan di sana',
    ],
    correctIndex: 2,
    explanation:
      'Julukan "Nisf-e Jahan" mencerminkan kekaguman para pelancong abad ke-17 terhadap keindahan tata kota Isfahan—terutama Alun-Alun Naqsh-e Jahan, Masjid Shah, Jembatan Si-o-se-pol, dan denyut perdagangan sutranya.',
  },
  {
    id: 'q4',
    yearContext: 'Abad ke-17 · Warisan Intelektual',
    question: 'Siapakah tokoh filsuf terkemuka dari Mazhab Isfahan yang merumuskan konsep filsafat "Hikmah Muta’aliyah"?',
    options: [
      'Reza Abbasi',
      'Mulla Sadra (Sadr al-Din al-Shirazi)',
      'Nader Shah Afshar',
      'Shah Tahmasp I',
    ],
    correctIndex: 1,
    explanation:
      'Mulla Sadra adalah pemikir puncak Mazhab Isfahan yang merumuskan Hikmah Muta’aliyah (Teosofi Transenden), memadukan tradisi filsafat rasional, teologi, dan tasawuf.',
  },
];
