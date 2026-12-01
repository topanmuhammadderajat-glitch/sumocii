export type MenuCategory = 'semua' | 'sushi' | 'mochi';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'semua'>;
  categoryLabel: string;
  description: string;
  price: number;
  unitLabel: string;
  image: string;
  highlightTag?: string;
}

export interface FeatureHighlight {
  id: string;
  index: string;
  title: string;
  description: string;
  accentTone: 'cream' | 'lime' | 'terracotta' | 'espresso';
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  area: string;
}

export interface PartnershipItem {
  id: string;
  title: string;
  description: string;
  minOrder: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  favoriteMenu: string;
  isLead?: boolean;
}

export const WHATSAPP_NUMBER = '6285282893956';
export const WHATSAPP_DISPLAY = '0852-8289-3956';
export const CONTACT_EMAIL = 'topanmuhammadderajat@gmail.com';
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Pandeglang,+Banten';
export const STORE_ADDRESS = 'Jl. Raya Serang - Pandeglang No. 48, Kec. Pandeglang, Kab. Pandeglang, Banten 42211';
export const STORE_HOURS = 'Setiap Hari, 10.00 - 21.00 WIB';

export const BRAND_LOGO = '/assets/images/sumoci-logo-circle.png';
export const BRAND_LOGO_FULL = '/assets/images/sumoci-logo-full.png';
export const HERO_IMAGE = '/assets/menu/sushi-sosis-telur.jpg';
export const ABOUT_IMAGE = '/assets/images/about-sumoci-mochi.jpg';

export const IMG_SUSHI_SOSIS = '/assets/menu/sushi-sosis-telur.jpg';
export const IMG_SUSHI_KLASIK = '/assets/menu/sushi-klasik-komplit.jpg';
export const IMG_SUSHI_AYAM = '/assets/menu/sushi-sayur-ayam.jpg';
export const IMG_SUSHI_SALMON_CHEESE = '/assets/menu/sushi-salmon-cheese.jpg';
export const IMG_SUSHI_SALMON_ALPUKAT = '/assets/menu/sushi-salmon-alpukat.jpg';
export const IMG_SUSHI_TEMARI = '/assets/menu/sushi-temari-ball.jpg';

export const IMG_MOCHI_KLASIK = '/assets/menu/mochi-klasik-trio.jpg';
export const IMG_MOCHI_MANGGA = '/assets/menu/mochi-mangga-lumer.jpg';
export const IMG_MOCHI_ICE_CREAM = '/assets/menu/mochi-ice-cream.jpg';
export const IMG_MOCHI_STROBERI_BOX = '/assets/menu/mochi-stroberi-box.jpg';
export const IMG_MOCHI_ANEKA = '/assets/menu/mochi-aneka-varian.jpg';
export const IMG_MOCHI_BOX_9 = '/assets/menu/mochi-box-9.jpg';

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'sushi', label: 'Sushi' },
  { id: 'mochi', label: 'Mochi' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'sushi-telur-sosis',
    name: 'Sushi Roll Telur Sosis',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Nasi sushi, nori, isian pilihan seperti telur, sosis, dan timun, lengkap dengan saus. Disajikan dalam kemasan tertutup per porsi.',
    price: 10000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_SOSIS,
    highlightTag: 'Best Seller',
  },
  {
    id: 'mochi-klasik-manis',
    name: 'Mochi Cokelat & Kacang',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Camilan berbahan tepung ketan lembut dengan isian manis, seperti cokelat lumer atau kacang gurih, dikemas rapi per porsi.',
    price: 7000,
    unitLabel: 'per porsi',
    image: IMG_MOCHI_KLASIK,
    highlightTag: 'Best Seller',
  },
  {
    id: 'sushi-klasik-komplit',
    name: 'Sushi Klasik Timun Telur',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Gulungan nasi sushi pulen dan nori gurih dengan isian telur dadar, timun segar, wortel, dan saus cocol per porsi.',
    price: 10000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_KLASIK,
    highlightTag: 'Favorit Warga',
  },
  {
    id: 'sushi-ayam-wijen',
    name: 'Sushi Ayam Wijen Gurih',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Nasi sushi berbumbu wijen panggang dengan isian ayam suwir gurih, jagung manis, dan sayuran renyah dalam kemasan tertutup.',
    price: 12000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_AYAM,
  },
  {
    id: 'sushi-salmon-cheese',
    name: 'Sushi Salmon Cheese Roll',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Nasi sushi lembut berbalut nori dengan isian salmon segar, timun, dan keju krim lembut beserta saus shoyu spesial.',
    price: 15000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_SALMON_CHEESE,
    highlightTag: 'Menu Spesial',
  },
  {
    id: 'sushi-salmon-alpukat',
    name: 'Sushi Salmon Alpukat Roll',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Perpaduan salmon gurih dan potongan alpukat mentega dalam balutan nasi sushi serta nori renyah, dikemas tertutup per porsi.',
    price: 15000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_SALMON_ALPUKAT,
  },
  {
    id: 'sushi-temari-mini',
    name: 'Temari Sushi Bola Mini',
    category: 'sushi',
    categoryLabel: 'Sushi',
    description:
      'Bola-bola nasi sushi seukuran gigitan dengan aneka topping gurih warna-warni dan saus cocol dalam kemasan praktis.',
    price: 18000,
    unitLabel: 'per porsi',
    image: IMG_SUSHI_TEMARI,
    highlightTag: 'Platter Unik',
  },
  {
    id: 'mochi-mangga-lumer',
    name: 'Mochi Mangga Krim Lumer',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Kulit tepung ketan kenyal lembut berisi potongan mangga harum manis dan krim custard susu yang lumer di gigitan pertama.',
    price: 9000,
    unitLabel: 'per porsi',
    image: IMG_MOCHI_MANGGA,
    highlightTag: 'Buah Segar',
  },
  {
    id: 'mochi-ice-cream',
    name: 'Mochi Ice Cream 4 Rasa',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Mochi dingin lembut berisian es krim rasa matcha, mangga, stroberi, dan susu vanila yang menyegarkan.',
    price: 12000,
    unitLabel: 'per porsi',
    image: IMG_MOCHI_ICE_CREAM,
  },
  {
    id: 'mochi-aneka-varian',
    name: 'Mochi Bites Aneka Isi',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Pilihan mochi kekinian berisian cokelat crunchy, matcha lava, karamel, blueberry cream, dan remahan biskuit cokelat.',
    price: 10000,
    unitLabel: 'per porsi',
    image: IMG_MOCHI_ANEKA,
  },
  {
    id: 'mochi-stroberi-box',
    name: 'Mochi Stroberi Krim Box',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Mochi lembut merah muda dengan topping krim susu manis dan buah stroberi segar utuh di setiap potongnya.',
    price: 15000,
    unitLabel: 'box isi 3',
    image: IMG_MOCHI_STROBERI_BOX,
    highlightTag: 'Favorit',
  },
  {
    id: 'mochi-box-komplit',
    name: 'Box Mochi Campur (Isi 9)',
    category: 'mochi',
    categoryLabel: 'Mochi',
    description:
      'Paket hemat isi 9 varian topping marshmallow, oreo crumble, wafer cokelat, dan matcha—pas untuk kumpul atau hantaran.',
    price: 28000,
    unitLabel: 'per box',
    image: IMG_MOCHI_BOX_9,
    highlightTag: 'Paket Hemat',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-topan',
    name: 'Topan Muhammad Derajat',
    initials: 'TM',
    role: 'Founder & Peracik Utama',
    bio: 'Memimpin pengembangan resep sushi gulung dan mochi manis harian serta menjaga standar rasa Sumoci di Pandeglang.',
    favoriteMenu: 'Sushi Roll Telur Sosis',
    isLead: true,
  },
  {
    id: 'team-adinda',
    name: 'Adinda Friti Nurseptiani',
    initials: 'AF',
    role: 'Head of Kitchen & Pastry',
    bio: 'Menjaga takaran kukus tepung ketan agar kenyal lembut sempurna serta meracik isian cokelat, kacang, dan buah segar.',
    favoriteMenu: 'Mochi Cokelat & Kacang',
  },
  {
    id: 'team-tubagus',
    name: 'Tubagus Reli Allgar',
    initials: 'TR',
    role: 'Operational & Supply Lead',
    bio: 'Memastikan ketersediaan bahan baku segar setiap subuh serta kelancaran operasional kedai dan pengantaran lokal.',
    favoriteMenu: 'Box Mochi Campur (Isi 9)',
  },
  {
    id: 'team-surdi',
    name: 'Surdi Alfarizi',
    initials: 'SA',
    role: 'Sushi Chef & Roll Specialist',
    bio: 'Mengawal racikan nasi sushi pulen, balutan nori panggang, dan ketelitian gulungan serta saus cocol di setiap porsi.',
    favoriteMenu: 'Sushi Klasik Timun Telur',
  },
  {
    id: 'team-toriq',
    name: 'Muhammad Toriq Adl Muqsith',
    initials: 'MT',
    role: 'Creative & Brand Experience',
    bio: 'Mengkurasi tampilan hampers, kemasan tertutup per porsi, dan pengalaman belanja Sumoci agar terasa hangat dan berkesan.',
    favoriteMenu: 'Sushi Salmon Cheese Roll',
  },
  {
    id: 'team-aswati',
    name: 'Aswati',
    initials: 'AS',
    role: 'Quality Control & Hygiene',
    bio: 'Mengaudit kebersihan dapur, standar halal bahan baku, dan ketelitian pengemasan tertutup di setiap batch produksi pagi.',
    favoriteMenu: 'Mochi Mangga Krim Lumer',
  },
  {
    id: 'team-risma',
    name: 'Risma Dwipuji Lestari',
    initials: 'RD',
    role: 'Customer Care & Partnership',
    bio: 'Melayani pemesanan harian via WhatsApp, koordinasi snack box acara, serta kemitraan sekolah dan komunitas Banten.',
    favoriteMenu: 'Temari Sushi Bola Mini',
  },
];

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'ketan-pilihan',
    index: '01',
    title: '100% Tepung Ketan Pilihan & Tanpa Pengawet',
    description:
      'Tekstur mochi kenyal pas, lembut di gigitan pertama, dengan isian cokelat, kacang, dan buah yang tetap empuk.',
    accentTone: 'cream',
  },
  {
    id: 'sushi-kemasan-tertutup',
    index: '02',
    title: 'Sushi Segar dengan Kemasan Tertutup Rapi',
    description:
      'Nasi sushi pulen berbalut nori gurih berisi telur, sosis, timun, hingga salmon lengkap dengan saus cocol per porsi.',
    accentTone: 'lime',
  },
  {
    id: 'fresh-setiap-pagi',
    index: '03',
    title: 'Dibuat Fresh Setiap Pagi',
    description:
      'Produksi harian dalam jumlah terukur dari dapur Pandeglang demi menjaga kualitas rasa.',
    accentTone: 'terracotta',
  },
  {
    id: 'harga-ramah',
    index: '04',
    title: 'Harga Ramah di Kantong',
    description:
      'Kualitas sushi dan mochi rumahan dengan harga bersahabat mulai Rp7.000 untuk semua kalangan warga Pandeglang.',
    accentTone: 'espresso',
  },
];

export const STAT_METRICS: StatMetric[] = [
  { value: '15.000+', label: 'Porsi Sushi & Mochi Terjual' },
  { value: '12+', label: 'Varian Sushi & Mochi' },
  { value: '4.9 / 5.0', label: 'Rating Pelanggan Lokal' },
  { value: '100%', label: 'Bahan Halal & Segar' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    quote:
      'Jujur ini mochi paling lembut yang pernah saya beli di Pandeglang. Isian cokelat sama kacangnya melimpah dan nggak bikin eneg, apalagi Sushi Roll Telur Sosis-nya juga gurih banget.',
    author: 'Nadia Putri',
    role: 'Mahasiswi & Penikmat Kuliner',
    area: 'Kadomas, Pandeglang',
  },
  {
    id: 'testi-2',
    quote:
      'Sudah tiga kali pesan Box Mochi Campur dan Sushi Klasik buat rapat di kantor. Kemasan tertutupnya rapi, bersih, dan semua rekan kerja langsung tanya belinya di mana.',
    author: 'Rizky Pratama',
    role: 'Staf Administrasi',
    area: 'Alun-Alun Pandeglang',
  },
  {
    id: 'testi-3',
    quote:
      'Anak-anak di rumah paling suka Mochi Stroberi Krim Box sama Sushi Salmon Cheese. Harganya masuk akal banget buat kualitas rumahan yang bersih dan tanpa pengawet.',
    author: 'Ibu Ratna Sari',
    role: 'Ibu Rumah Tangga',
    area: 'Majasari, Pandeglang',
  },
  {
    id: 'testi-4',
    quote:
      'Mochi Mangga Krim Lumer-nya beneran lumer pas digigit, dingin dan segar. Cocok banget buat camilan sore sambil ngerjain tugas kuliah.',
    author: 'Fajar Maulana',
    role: 'Mahasiswa',
    area: 'Karangtanjung, Pandeglang',
  },
  {
    id: 'testi-5',
    quote:
      'Pesen snack box 35 paket untuk acara pengajian keluarga di rumah. Tepat waktu, packaging rapi tertutup, dan semua tamu suka sama sushi ayam wijennya.',
    author: 'Teh Siti Aminah',
    role: 'Koordinator Acara Keluarga',
    area: 'Cadasari, Pandeglang',
  },
  {
    id: 'testi-6',
    quote:
      'Suka banget Temari Sushi Bola Mini karena porsinya pas buat bekal kerja. Nasinya pulen, norinya masih wangi, dan saus shoyunya gurih.',
    author: 'Bagas Kurniawan',
    role: 'Karyawan Swasta',
    area: 'Saruni, Pandeglang',
  },
  {
    id: 'testi-7',
    quote:
      'Awalnya cuma coba beli Mochi Bites Aneka Isi lewat WhatsApp, sekarang malah langganan tiap akhir pekan. Respon adminnya ramah dan pengantaran cepat.',
    author: 'Dina Oktaviani',
    role: 'Guru Sekolah Dasar',
    area: 'Pagadungan, Pandeglang',
  },
  {
    id: 'testi-8',
    quote:
      'Mochi Ice Cream 4 Rasa favorit adik-adik sepupu waktu kumpul keluarga. Rasa matchanya terasa asli dan kulit mochinya tetap lembut meski dingin.',
    author: 'Ilham Saputra',
    role: 'Pelajar SMA',
    area: 'Menes, Pandeglang',
  },
  {
    id: 'testi-9',
    quote:
      'Baru nemu sushi harga Rp10 ribuan di Pandeglang yang rasanya seenak ini. Sushi Salmon Alpukat-nya creamy banget dan porsinya mengenyangkan.',
    author: 'Reni Anggraeni',
    role: 'Wiraswasta',
    area: 'Kabayan, Pandeglang',
  },
];

export const PARTNERSHIPS: PartnershipItem[] = [
  {
    id: 'partner-snackbox',
    title: 'Snack Box Acara & Arisan',
    description: 'Kotak snack custom kombinasi sushi gulung dan mochi manis dalam kemasan tertutup siap santap.',
    minOrder: 'Minimal 20 box',
  },
  {
    id: 'partner-sekolah',
    title: 'Event Sekolah / Kampus Pandeglang',
    description: 'Paket konsumsi panitia, bazar OSIS/BEM, hingga booth pop-up untuk acara pentas seni dan wisuda.',
    minOrder: 'Minimal 30 paket',
  },
  {
    id: 'partner-reseller',
    title: 'Titip Jual / Mitra Reseller',
    description: 'Kerjasama suplai harian untuk kantin, kafe, dan reseller kuliner aktif di wilayah Banten.',
    minOrder: 'Skema margin khusus',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
