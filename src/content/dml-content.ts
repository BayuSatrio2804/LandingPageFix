import type {
  BusinessLineSummary,
  CompanyNode,
  Fact,
  FaqItem,
  FleetCategory,
  Milestone,
  NavLink,
  OfficeInfo,
  ProcessStep,
  SiteMeta,
} from "@/types/dml";

export const siteMeta: SiteMeta = {
  companyName: "PT Dutabahari Menara Line",
  companyShort: "DML",
  foundedYear: "1985",
  baseCity: "Banjarmasin",
  groupAffiliation: "Sinar Alam Corporation",
};

export const heroContent = {
  leftTitle: "Menggerakkan energi.",
  rightTitle: "Mengantar perjalanan.",
  body: "Layanan transportasi laut untuk kebutuhan distribusi oil dan fuel, serta perjalanan Ro-Ro yang aman dan terhubung.",
  ctaLabel: "Jelajahi Bisnis Kami",
  ctaHref: "/bisnis-kami",
};

export const positioningStatement = {
  label: "Dua layanan. Satu standar operasi.",
  statement:
    "Kebutuhan distribusi yang berbeda memerlukan armada, rute, dan pengawasan yang berbeda. Tim DML menyusun layanan berdasarkan karakter muatan dan tujuan operasi.",
  proofPoints: [
    { label: "Beroperasi sejak", value: siteMeta.foundedYear },
    { label: "Basis operasional", value: siteMeta.baseCity },
    { label: "Lini bisnis", value: "Oil & Fuel, Ro-Ro Passenger" },
  ] as { label: string; value: string }[],
};

export const aboutPreview = {
  paragraph:
    "PT Dutabahari Menara Line adalah operator transportasi laut yang beroperasi dari Banjarmasin, melayani distribusi oil & fuel serta perjalanan Ro-Ro antarpelabuhan sebagai bagian dari grup Sinar Alam Corporation.",
  media: "/assets/dml/beranda-preview.webp",
  alt: "Armada Ro-Ro DML beroperasi di perairan",
  cta: "Kenali DML",
  href: "/tentang-kami",
};

export const closingConversion = {
  heading: "Diskusikan kebutuhan transportasi Anda, atau lanjutkan perjalanan Anda.",
  primary: { label: "Diskusikan Kebutuhan Transportasi", href: "/permintaan-informasi-bisnis" },
  secondary: { label: "Pesan Tiket Jambo", href: "https://dutabahari.id/", external: true },
};

export const primaryNav: NavLink[] = [
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Bisnis Kami", href: "/bisnis-kami" },
  { label: "Kontak", href: "/kontak" },
];

export const companyFacts: Fact[] = [
  { label: "Tahun berdiri", value: siteMeta.foundedYear, status: "verified" },
  { label: "Basis operasional", value: siteMeta.baseCity, status: "verified" },
  { label: "Afiliasi grup", value: siteMeta.groupAffiliation, status: "verified" },
  { label: "Lini bisnis", value: "Oil & Fuel Transportation, Ro-Ro Passenger Transportation", status: "verified" },
];

export const roRoFleetNames = [
  "KMP Jambo VIII",
  "KMP Jambo IX",
  "KMP Jambo X",
  "KMP Jambo XI",
  "KMP Jambo XII",
  "KMP Jambo XIV",
];

export const businessLines: BusinessLineSummary[] = [
  {
    slug: "oil-fuel",
    label: "Oil & Fuel Transportation",
    tagline: "Distribusi muatan oil dan fuel dengan pengawasan ketat",
    description:
      "Kebutuhan distribusi yang berbeda memerlukan armada, rute, dan pengawasan yang berbeda. Tim DML menyusun layanan berdasarkan karakter muatan dan tujuan operasi.",
    href: "/bisnis-kami/oil-fuel-transportation",
    media: "/assets/dml/hero-oil-fuel.webp",
    alt: "Aktivitas pelabuhan operasional DML",
    cta: "Lihat Layanan",
  },
  {
    slug: "ro-ro",
    label: "Ro-Ro Passenger Transportation",
    tagline: "Konektivitas antarpelabuhan untuk penumpang dan kendaraan",
    description:
      "Armada Ro-Ro KMP Jambo melayani perjalanan penumpang dan kendaraan antarpelabuhan dengan jadwal yang terjaga dan proses naik-turun yang tertata.",
    href: "/bisnis-kami/ro-ro-passenger-transportation",
    media: "/assets/dml/hero-ro-ro.webp",
    alt: "KMP Jambo VIII, armada Ro-Ro PT Dutabahari Menara Line",
    cta: "Lihat Layanan",
  },
];

export const milestones: Milestone[] = [
  {
    year: siteMeta.foundedYear,
    title: "PT Dutabahari Menara Line didirikan",
    description:
      "DML memulai operasional transportasi laut dengan basis di Banjarmasin.",
    status: "verified",
  },
  {
    year: "—",
    title: "Perluasan armada Ro-Ro",
    description:
      "Armada Ro-Ro bertambah hingga mencakup KMP Jambo VIII sampai XIV, melayani rute antarpelabuhan.",
    status: "needs-approval",
  },
  {
    year: "—",
    title: "Afiliasi dengan Sinar Alam Corporation",
    description:
      "DML beroperasi sebagai bagian dari grup Sinar Alam Corporation, memperkuat jaringan dan kapasitas operasional.",
    status: "verified",
  },
];

export const companyTree: CompanyNode[] = [
  {
    id: "sinar-alam",
    legalName: "Sinar Alam Corporation",
    displayName: "Sinar Alam Corporation",
    relation: "parent",
    description: "Grup afiliasi PT Dutabahari Menara Line.",
    verified: true,
  },
  {
    id: "dml",
    legalName: "PT Dutabahari Menara Line",
    displayName: "PT Dutabahari Menara Line (DML)",
    relation: "affiliate",
    description: "Fokus node — operator transportasi laut oil/fuel dan Ro-Ro passenger.",
    verified: true,
  },
  {
    id: "oil-fuel",
    legalName: "Oil & Fuel Transportation",
    displayName: "Oil & Fuel Transportation",
    relation: "business-unit",
    description: "Lini bisnis distribusi oil dan fuel milik DML.",
    href: "/bisnis-kami/oil-fuel-transportation",
    verified: true,
  },
  {
    id: "ro-ro",
    legalName: "Ro-Ro Passenger Transportation",
    displayName: "Ro-Ro Passenger Transportation",
    relation: "business-unit",
    description: "Lini bisnis transportasi penumpang dan kendaraan milik DML.",
    href: "/bisnis-kami/ro-ro-passenger-transportation",
    verified: true,
  },
  {
    id: "bookjambo",
    legalName: "BookJambo",
    displayName: "BookJambo",
    relation: "platform",
    description: "Platform pemesanan tiket digital untuk layanan Ro-Ro, dioperasikan di dutabahari.id.",
    href: "https://dutabahari.id/",
    verified: true,
  },
];

export const oilFuelFleetCategories: FleetCategory[] = [
  { name: "Kategori armada oil/fuel", capacity: "Menunggu data terverifikasi dari tim DML", status: "placeholder" },
];

export const oilFuelProcess: ProcessStep[] = [
  { step: "01", title: "Inquiry", description: "Tim DML menerima kebutuhan distribusi melalui Permintaan Informasi Bisnis." },
  { step: "02", title: "Assessment", description: "Karakter muatan, volume, dan rute dinilai untuk menentukan armada yang sesuai." },
  { step: "03", title: "Planning", description: "Jadwal muat, rute, dan pengawasan disusun bersama klien." },
  { step: "04", title: "Operation", description: "Pengangkutan dijalankan dengan pengawasan operasional DML." },
  { step: "05", title: "Reporting", description: "Laporan operasi disampaikan sesuai kesepakatan dengan klien." },
];

export const passengerVehicleTypes = [
  "Penumpang umum",
  "Kendaraan roda dua",
  "Kendaraan roda empat",
  "Kendaraan logistik/niaga",
];

export const bookingSteps = [
  "Pilih rute",
  "Pilih jadwal",
  "Isi data penumpang/kendaraan",
  "Pembayaran",
  "Tiket terbit",
];

export const roRoFaqs: FaqItem[] = [
  {
    question: "Di mana saya bisa memesan tiket Ro-Ro?",
    answer: "Pemesanan tiket dilakukan melalui BookJambo di dutabahari.id — situs korporat ini tidak memproses transaksi tiket.",
  },
  {
    question: "Apakah saya bisa membawa kendaraan?",
    answer: "Ya, layanan Ro-Ro DML melayani penumpang dengan kendaraan roda dua, roda empat, dan kendaraan logistik, sesuai kapasitas yang tersedia di BookJambo.",
  },
];

export const offices: OfficeInfo[] = [
  { label: "Kantor Operasional — Banjarmasin", address: "Alamat kantor — menunggu konfirmasi DML", status: "placeholder" },
];

export const contactChannels = {
  email: "Email — menunggu konfirmasi DML",
  phone: "Telepon/WhatsApp — menunggu konfirmasi DML",
};

export const visionMissionValues = {
  vision: "Pernyataan visi resmi — menunggu teks final dari tim DML.",
  mission: [
    "Poin misi 1 — menunggu teks final dari tim DML.",
    "Poin misi 2 — menunggu teks final dari tim DML.",
    "Poin misi 3 — menunggu teks final dari tim DML.",
  ],
  values: [
    "Nilai perusahaan 1 — menunggu teks final dari tim DML.",
    "Nilai perusahaan 2 — menunggu teks final dari tim DML.",
    "Nilai perusahaan 3 — menunggu teks final dari tim DML.",
  ],
  status: "placeholder" as const,
};

export const fleetOverview = {
  eyebrow: "ARMADA",
  modelLabel: "KMP JAMBO",
  modelLine: "ARMADA RO-RO",
  subtitle: "Menjaga\njadwal\nantarpelabuhan",
  description:
    "Armada Ro-Ro DML melayani penyeberangan penumpang dan kendaraan antarpelabuhan dengan jadwal yang terjaga.",
  mainStats: [
    { label: "JUMLAH ARMADA", value: "6 KAPAL" },
    { label: "BASIS OPERASIONAL", value: siteMeta.baseCity.toUpperCase() },
    { label: "JENIS LAYANAN", value: "RO-RO PASSENGER & KENDARAAN" },
    { label: "BEROPERASI SEJAK", value: siteMeta.foundedYear },
  ],
  fleetList: roRoFleetNames,
  detailTitle: "Armada yang Terjaga",
  detailEyebrow: "OPERASI RO-RO ANTARPELABUHAN",
  detailDescription:
    "Setiap kapal dijaga kesiapannya untuk memastikan penyeberangan penumpang dan kendaraan berjalan sesuai jadwal, dari keberangkatan hingga sandar.",
  heroImage: "/assets/dml/fleet-vessel-sts.webp",
  heroAlt: "Kapal armada DML dalam proses ship-to-ship transfer, tampak dari atas",
  secondaryImage: "/assets/dml/fleet-vessel-sts.webp",
  secondaryAlt: "Kapal armada DML dalam proses ship-to-ship transfer, tampak dari atas",
};

export const networkOverview = {
  titleWord: "JARINGAN",
  promptTitle: "Armada berlayar melintasi perairan Indonesia",
  cities: ["Banjarmasin", "Kumai", "Lembar", "Surabaya"],
  factTitle: "6 Armada",
  factLabel: "RO-RO PASSENGER TRANSPORTATION",
  factDescription: `${siteMeta.companyName} beroperasi dari ${siteMeta.baseCity} sejak ${siteMeta.foundedYear}, sebagai bagian dari ${siteMeta.groupAffiliation}.`,
};

export const operationalPrinciples = [
  { title: "Keselamatan Operasional", description: "Setiap perjalanan dan pengangkutan dijalankan dengan prosedur keselamatan yang konsisten." },
  { title: "Keandalan Armada", description: "Armada dirawat dan dipantau untuk menjaga kesiapan operasional." },
  { title: "Ketepatan Layanan", description: "Jadwal dan rencana operasi disusun agar tepat waktu dan dapat diandalkan." },
  { title: "Tanggung Jawab Lingkungan", description: "Operasional dijalankan dengan memperhatikan dampak terhadap lingkungan perairan." },
];
