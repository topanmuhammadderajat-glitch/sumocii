import { MenuCategory } from './storeData';

export type Language = 'id' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface TranslatedMenuCopy {
  name: string;
  categoryLabel: string;
  description: string;
  unitLabel: string;
  highlightTag?: string;
}

export interface TranslatedFeatureCopy {
  title: string;
  description: string;
}

export interface TranslatedTestimonialCopy {
  quote: string;
  role: string;
}

export interface TranslatedPartnershipCopy {
  title: string;
  description: string;
  minOrder: string;
}

export interface TranslatedTeamCopy {
  role: string;
  bio: string;
  favoriteMenu: string;
}

export const MENU_TRANSLATIONS_EN: Record<string, TranslatedMenuCopy> = {
  'sushi-telur-sosis': {
    name: 'Sausage & Egg Sushi Roll',
    categoryLabel: 'Sushi',
    description:
      'Seasoned sushi rice wrapped in crisp nori with egg, savory sausage, cucumber, and dipping sauce. Sealed neatly per portion.',
    unitLabel: 'per portion',
    highlightTag: 'Best Seller',
  },
  'mochi-klasik-manis': {
    name: 'Classic Chocolate & Peanut Mochi',
    categoryLabel: 'Mochi',
    description:
      'Pillow-soft glutinous rice cake filled with rich chocolate or roasted sweet peanut paste, sealed neatly per portion.',
    unitLabel: 'per portion',
    highlightTag: 'Best Seller',
  },
  'sushi-klasik-komplit': {
    name: 'Classic Cucumber Egg Sushi',
    categoryLabel: 'Sushi',
    description:
      'Fluffy sushi rice and roasted nori rolled with tamago egg, fresh cucumber, carrot, and savory dipping sauce per portion.',
    unitLabel: 'per portion',
    highlightTag: 'Local Favorite',
  },
  'sushi-ayam-wijen': {
    name: 'Savory Sesame Chicken Sushi',
    categoryLabel: 'Sushi',
    description:
      'Toasted sesame sushi rice filled with shredded savory chicken, sweet corn, and crisp veggies in a sealed takeaway pack.',
    unitLabel: 'per portion',
  },
  'sushi-salmon-cheese': {
    name: 'Salmon Cream Cheese Roll',
    categoryLabel: 'Sushi',
    description:
      'Soft sushi rice wrapped in nori with fresh salmon slices, crisp cucumber, and silky cream cheese plus special shoyu sauce.',
    unitLabel: 'per portion',
    highlightTag: 'House Special',
  },
  'sushi-salmon-alpukat': {
    name: 'Salmon Avocado Roll',
    categoryLabel: 'Sushi',
    description:
      'A creamy pairing of savory salmon and ripe avocado wrapped in sushi rice and crisp nori, served sealed per portion.',
    unitLabel: 'per portion',
  },
  'sushi-temari-mini': {
    name: 'Bite-Size Temari Sushi Balls',
    categoryLabel: 'Sushi',
    description:
      'Colorful bite-sized sushi rice balls topped with assorted savory toppings and dipping sauce in a neat sealed pack.',
    unitLabel: 'per portion',
    highlightTag: 'Unique Platter',
  },
  'mochi-mangga-lumer': {
    name: 'Creamy Mango Custard Mochi',
    categoryLabel: 'Mochi',
    description:
      'Chewy rice dough filled with sweet mango chunks and chilled vanilla custard cream that melts at first bite.',
    unitLabel: 'per portion',
    highlightTag: 'Fresh Fruit',
  },
  'mochi-ice-cream': {
    name: '4-Flavor Ice Cream Mochi',
    categoryLabel: 'Mochi',
    description:
      'Chilled pillow-soft mochi wrapped around creamy matcha, mango, strawberry, and vanilla milk ice cream.',
    unitLabel: 'per portion',
  },
  'mochi-aneka-varian': {
    name: 'Assorted Modern Mochi Bites',
    categoryLabel: 'Mochi',
    description:
      'Modern mochi selection filled with crunchy chocolate, matcha lava, salted caramel, blueberry cream, and cocoa cookie bits.',
    unitLabel: 'per portion',
  },
  'mochi-stroberi-box': {
    name: 'Strawberry Cream Mochi Box',
    categoryLabel: 'Mochi',
    description:
      'Soft pink mochi crowned with whipped milk cream and whole fresh strawberries in every piece.',
    unitLabel: 'box of 3',
    highlightTag: 'Customer Pick',
  },
  'mochi-box-komplit': {
    name: 'Assorted Party Mochi Box (9 Pcs)',
    categoryLabel: 'Mochi',
    description:
      'Value box of 9 assorted toppings including marshmallow, Oreo crumble, chocolate wafer, and matcha—ideal for sharing or gifting.',
    unitLabel: 'per box',
    highlightTag: 'Value Pack',
  },
};

export const CATEGORY_LABELS_EN: Record<MenuCategory, string> = {
  semua: 'All',
  sushi: 'Sushi',
  mochi: 'Mochi',
};

export const FEATURE_TRANSLATIONS_EN: Record<string, TranslatedFeatureCopy> = {
  'ketan-pilihan': {
    title: '100% Selected Glutinous Flour & Preservative-Free',
    description:
      'Just the right chewy bounce, tender at first bite, with rich chocolate, peanut, and fresh fruit fillings.',
  },
  'sushi-kemasan-tertutup': {
    title: 'Fresh Sushi in Neat Sealed Packaging',
    description:
      'Fluffy sushi rice wrapped in crisp nori with egg, sausage, cucumber, or salmon and dipping sauce per portion.',
  },
  'fresh-setiap-pagi': {
    title: 'Made Fresh Every Morning',
    description:
      'Crafted daily in measured batches from our Pandeglang kitchen to keep every bite at peak quality.',
  },
  'harga-ramah': {
    title: 'Friendly Everyday Pricing',
    description:
      'Thoughtfully crafted homemade sushi and mochi starting at Rp7,000 for everyone in Pandeglang.',
  },
};

export const STAT_LABELS_EN: Record<string, string> = {
  'Porsi Sushi & Mochi Terjual': 'Sushi & Mochi Portions Sold',
  'Varian Sushi & Mochi': 'Sushi & Mochi Varieties',
  'Rating Pelanggan Lokal': 'Local Customer Rating',
  'Bahan Halal & Segar': 'Halal & Fresh Ingredients',
};

export const TESTIMONIAL_TRANSLATIONS_EN: Record<string, TranslatedTestimonialCopy> = {
  'testi-1': {
    quote:
      'Honestly the softest mochi I have ever bought in Pandeglang. The chocolate and peanut fillings are generous without being overly sweet, and the Sausage Egg Sushi Roll is delicious too.',
    role: 'University Student & Foodie',
  },
  'testi-2': {
    quote:
      'Ordered the Assorted Mochi Box and Classic Sushi three times for office meetings. The sealed packaging is super neat and everyone at work kept asking where it came from.',
    role: 'Administrative Staff',
  },
  'testi-3': {
    quote:
      'My kids love the Strawberry Cream Mochi Box and Salmon Cheese Sushi. Very reasonable prices for clean, preservative-free homemade quality.',
    role: 'Homemaker',
  },
  'testi-4': {
    quote:
      'The Creamy Mango Custard Mochi truly melts on the first bite, cool and refreshing. Perfect afternoon snack while finishing campus assignments.',
    role: 'University Student',
  },
  'testi-5': {
    quote:
      'Ordered 35 snack boxes for a family gathering at home. Delivered right on time in neat sealed packs, and every guest loved the sesame chicken sushi.',
    role: 'Family Event Organizer',
  },
  'testi-6': {
    quote:
      'Love the Bite-Size Temari Sushi Balls for my office lunchbox. Fluffy sushi rice, fragrant crisp nori, and savory balanced shoyu sauce.',
    role: 'Private Employee',
  },
  'testi-7': {
    quote:
      'Started by trying the Assorted Modern Mochi Bites via WhatsApp, now we order every weekend. Super friendly replies and quick local delivery.',
    role: 'Elementary Teacher',
  },
  'testi-8': {
    quote:
      'The 4-Flavor Ice Cream Mochi is a huge hit whenever cousins visit. Authentic matcha flavor and the mochi stays pillow-soft even straight from chilled.',
    role: 'High School Student',
  },
  'testi-9': {
    quote:
      'Rarely find Rp10k sushi in Pandeglang this tasty. The Salmon Avocado Roll is rich and creamy with a satisfying homemade portion.',
    role: 'Small Business Owner',
  },
};

export const PARTNERSHIP_TRANSLATIONS_EN: Record<string, TranslatedPartnershipCopy> = {
  'partner-snackbox': {
    title: 'Event & Gathering Snack Boxes',
    description:
      'Custom snack boxes combining rolled sushi and sweet mochi in clean sealed individual packaging.',
    minOrder: 'Minimum 20 boxes',
  },
  'partner-sekolah': {
    title: 'School & Campus Events in Pandeglang',
    description:
      'Committee catering packages, student bazaars, and pop-up booths for festivals and graduations.',
    minOrder: 'Minimum 30 packs',
  },
  'partner-reseller': {
    title: 'Consignment / Reseller Partners',
    description:
      'Daily supply partnerships for canteens, cafes, and active culinary resellers across Banten.',
    minOrder: 'Special partner margin',
  },
};

export const TEAM_TRANSLATIONS_EN: Record<string, TranslatedTeamCopy> = {
  'team-topan': {
    role: 'Founder & Lead Recipe Crafter',
    bio: 'Leads daily sushi roll and sweet mochi recipe development while maintaining Sumoci quality standards in Pandeglang.',
    favoriteMenu: 'Sausage & Egg Sushi Roll',
  },
  'team-adinda': {
    role: 'Head of Kitchen & Pastry',
    bio: 'Oversees glutinous rice steaming ratios for pillow-soft texture and crafts rich chocolate, peanut, and fresh fruit fillings.',
    favoriteMenu: 'Classic Chocolate & Peanut Mochi',
  },
  'team-tubagus': {
    role: 'Operational & Supply Lead',
    bio: 'Ensures fresh ingredients arrive every dawn and keeps shop operations and local deliveries running smoothly.',
    favoriteMenu: 'Assorted Party Mochi Box (9 Pcs)',
  },
  'team-surdi': {
    role: 'Sushi Chef & Roll Specialist',
    bio: 'Masters seasoned sushi rice preparation, crisp nori wrapping, and balanced dipping sauce pairing in every portion.',
    favoriteMenu: 'Classic Cucumber Egg Sushi',
  },
  'team-toriq': {
    role: 'Creative & Brand Experience',
    bio: 'Curates gift hampers, sealed portion packaging, and a warm, memorable ordering experience for Sumoci.',
    favoriteMenu: 'Salmon Cream Cheese Roll',
  },
  'team-aswati': {
    role: 'Quality Control & Hygiene',
    bio: 'Audits kitchen cleanliness, halal ingredient standards, and careful sealed packaging across every morning batch.',
    favoriteMenu: 'Creamy Mango Custard Mochi',
  },
  'team-risma': {
    role: 'Customer Care & Partnership',
    bio: 'Handles daily WhatsApp orders, event snack box coordination, and partnerships with local schools and communities.',
    favoriteMenu: 'Bite-Size Temari Sushi Balls',
  },
};

export const UI_COPY = {
  id: {
    nav: {
      menu: 'Menu & Harga',
      orderGuide: 'Cara Pesan',
      features: 'Keunggulan',
      about: 'Tentang & Tim',
      testimonials: 'Testimoni',
      location: 'Lokasi',
      cart: 'Keranjang',
      orderNow: 'Pesan Sekarang',
      switchToDark: 'Aktifkan mode gelap',
      switchToLight: 'Aktifkan mode terang',
      openNav: 'Buka menu navigasi',
      closeNav: 'Tutup menu navigasi',
    },
    hero: {
      badge: 'Sushi & Mochi Segar • Pandeglang, Banten',
      line1: 'Gurih Sushinya',
      line2: 'Lembut Mochinya',
      scriptLine: 'Terjaga Segarnya!',
      description:
        'Sajian rumahan tempat nasi sushi pulen, isian pilihan, dan mochi lembut manis berpadu hangat dalam kemasan tertutup per porsi.',
      ctaOrder: 'Pesan sekarang',
      ctaMenu: 'Lihat menu & harga',
      card1Label: 'Sushi Porsi',
      card1Unit: 'rb',
      card2Label: 'Mochi Porsi',
      card2Unit: 'rb',
      card3Label: 'Jam Buka',
      card3Main: 'Tiap',
      card3Unit: 'hari',
      duoEyebrow: 'Menu Duo',
      duoTitle: 'Sushi & Mochi',
      duoSub: 'Mulai Rp7.000/porsi',
      freshTitle: 'Fresh dari Dapur Pandeglang',
      freshSub: 'Kemasan tertutup per porsi · Sushi & Mochi',
      mapBtn: 'Peta',
      waPrefill: 'Halo Sumoci Pandeglang, saya ingin memesan sushi dan mochi hari ini.',
    },
    menu: {
      eyebrow: 'Menu & Harga Jujur',
      heading: 'Klik varian manapun untuk melihatnya langsung di tengah.',
      subtitle:
        'Tanpa perlu menggeser manual—cukup klik kartu produk atau galeri di bawah, menu otomatis berjalan ke tengah dan siap ditambahkan ke keranjang WhatsApp.',
      activePick: 'Pilihan Aktif',
      add: 'Tambah',
      summaryLabel: 'Ringkasan Pesanan Sementara',
      itemsSelected: 'item dipilih',
      totalWord: 'Total',
      sendWa: 'Kirim Pesanan ke WhatsApp',
    },
    features: {
      eyebrow: 'Kenapa Harus Sumoci?',
      heading: 'Dibuat dengan ketelitian dapur rumahan, bukan produksi pabrik.',
      totalSalesTitle: 'Total Penjualan Sumoci',
      dailyFreshTitle: 'Produksi Segar Harian',
      dailyFreshSub: 'Dibuat tiap pagi',
      prepTitle: 'Penyajian & Kemas',
      prepValue: '5 Menit',
      prepSub: 'Tertutup & higienis',
      courierTitle: 'Jangkauan Kurir Lokal',
      courierSuffix: '+ Area',
      courierSub: 'Pandeglang & sekitar',
      ordersTitle: 'Pesanan Terselesaikan',
      ordersSub: 'Kedai & snack box',
    },
    social: {
      eyebrow: 'Suara Pelanggan Pandeglang',
      heading: 'Dipercaya pelajar, pekerja, hingga acara keluarga.',
      partnerEyebrow: 'Kerjasama & Kemitraan Lokal',
      partnerHeading: 'Butuh snack box atau booth untuk acara di Pandeglang?',
      partnerBtn: 'Ajukan Kerjasama Acara',
      partnerPrefill: 'Kerjasama Event & Snack Box Sumoci',
      askPackage: 'Tanya paket ini',
    },
    team: {
      eyebrow: 'Orang-Orang di Balik Dapur',
      heading: 'Tim Sumoci Pandeglang.',
      subtitle:
        'Tujuh tangan kreatif yang memastikan setiap gulungan sushi tetap segar dan setiap mochi lembut lumer tiba dengan kualitas terbaik.',
      founderBadge: '01 · Founder',
      signatureLabel: 'Menu Andalan Favorit',
      favoriteLabel: 'Favorit:',
    },
    about: {
      eyebrow: 'Cerita di Balik Sumoci',
      heading: 'Lahir di Pandeglang, membawa jajanan manis yang naik kelas.',
      p1: 'Sumoci berawal dari dapur rumahan sederhana di Pandeglang, Banten, dengan satu keinginan: menghadirkan sushi gulung gurih dan mochi lembut lumer yang terasa spesial namun tetap akrab dengan harga warga lokal.',
      p2: 'Alih-alih menggunakan pengawet agar tahan berminggu-minggu, kami memilih menggulung nasi sushi pulen dan mengukus tepung ketan setiap pagi menjelang kedai dibuka.',
      pillar1Title: 'Dapur Higienis',
      pillar1Desc: 'Alat masak food-grade dibersihkan rutin tiap pergantian batch.',
      pillar2Title: 'Bahan Lokal Segar',
      pillar2Desc: 'Nori renyah, isian sushi pilihan, buah segar, dan tepung ketan berkualitas.',
      pillar3Title: 'Pelayanan Hangat',
      pillar3Desc: 'Siap bantu pilih rasa favorit hingga siapkan kartu ucapan gratis.',
      ctaEyebrow: 'Kedai & Pesan Antar Pandeglang',
      ctaHeading: 'Lagi pengen sushi gurih dan mochi lembut yang lumer?',
      ctaDesc:
        'Mampir langsung ke kedai kami atau pesan lewat WhatsApp agar langsung diantar hangat-segar ke rumah, sekolah, atau kantormu.',
      ctaWa: 'Chat WhatsApp Sekarang',
      ctaCart: 'Cek Keranjang Saya',
      waCardBadge: 'Respon Cepat Kedai',
      waCardTitle: 'WhatsApp Langsung',
      waCardDesc: 'Pesan satuan, cek stok harian, atau konfirmasi kurir lokal area Pandeglang.',
      waCardBtn: 'Buka WhatsApp',
      emailTitle: 'Email & Inquiry Kerjasama',
      emailDesc: 'Kirim proposal event, pemesanan snack box jumlah besar, atau masukan pelanggan.',
      namePlaceholder: 'Nama Anda / Instansi',
      emailPlaceholder: 'Email Anda untuk balasan (opsional)',
      subjectPlaceholder: 'Subjek keperluan',
      subjectDefault: 'Kerjasama Event & Snack Box Sumoci',
      msgPlaceholder: 'Tulis rencana tanggal acara, jumlah box, atau pertanyaan...',
      emptyMsgErr: 'Silakan tulis isi pesan atau rencana pesanan terlebih dahulu.',
      sendingBtn: 'Mengirim Pesan...',
      submitBtn: 'Kirim Pesan Email',
      directGmail: 'Kirim langsung via Gmail',
      copyEmail: 'Salin alamat email',
      emailCopied: 'Email tersalin!',
      sentTitle: 'Pesan berhasil dikirim!',
      sentDesc: 'Inquiry Anda telah diteruskan ke',
      sentDescEnd: 'Tim Sumoci akan segera membalas pesan Anda.',
      activationTitle: 'Aktivasi Form Email Diperlukan (1x)',
      fallbackTitle: 'Lanjutkan Pengiriman Lewat Gmail',
      activationDescPrefix: 'Link aktivasi sudah dikirim ke inbox',
      activationDescSuffix:
        'Sambil menunggu atau agar pesan langsung terkirim sekarang, klik tombol Gmail di bawah:',
      fallbackDescPrefix: 'Agar pesan langsung terkirim ke',
      fallbackDescSuffix: 'tanpa kendala aplikasi email perangkat, gunakan tombol Gmail di bawah:',
      openGmailBtn: 'Buka & Kirim di Gmail',
      mailAppBtn: 'Aplikasi Email',
      copyBodyBtn: 'Salin Pesan',
      copiedBtn: 'Tersalin',
      visitEyebrow: 'Kunjungi Kedai Kami',
      visitTitle: 'Sumoci Pandeglang, Banten',
      openMapsBtn: 'Buka di Google Maps',
      storeHours: 'Setiap Hari, 10.00 - 21.00 WIB',
      footerDesc:
        'Sushi gurih kemasan tertutup & mochi lembut harian buatan rumahan di Pandeglang, Banten. Dibuat segar setiap pagi tanpa pengawet.',
      footerMenuHead: 'Menu',
      footerAllProducts: 'Semua produk →',
      footerServicesHead: 'Layanan',
      footerOrderGuide: 'Tata cara memesan',
      footerFindStore: 'Cari lokasi kedai',
      footerFreshness: 'Kesegaran & bahan',
      footerReseller: 'Jadi reseller',
      footerSnackBox: 'Snack box acara',
      footerAboutTeam: 'Tentang kami & tim',
      footerTestimonials: 'Testimoni warga',
      footerContactHead: 'Kedai & Kontak',
      footerStoreName: 'Sumoci — Kedai Pandeglang',
      footerHoursShort: 'Buka tiap hari — 10.00–21.00 WIB',
      footerCart: 'Keranjang Pesanan',
      footerQuickWa: 'Pesan cepat via WhatsApp',
      footerCopyright: 'Sumoci Pandeglang',
      footerPriceNote: 'Harga mengikuti daftar menu resmi kedai.',
    },
    cart: {
      title: 'Keranjang Pesanan',
      closeLabel: 'Tutup keranjang',
      emptyTitle: 'Keranjangmu masih kosong',
      emptyDesc:
        'Pilih menu favorit di halaman utama atau tambahkan menu terlaris di bawah ini:',
      addBtn: '+ Tambah',
      clearBtn: 'Kosongkan keranjang',
      customerInfoTitle: 'Info Pemesan (Opsional)',
      customerNamePlaceholder: 'Nama pemesan',
      deliveryCourier: 'Antar Kurir',
      deliveryPickup: 'Ambil di Kedai',
      notesCourierPlaceholder: 'Alamat lengkap di Pandeglang & patokan...',
      notesPickupPlaceholder: 'Jam rencana ambil & catatan rasa...',
      subtotalLabel: 'Total Estimasi',
      shippingNote: 'Ongkir lokal menyesuaikan jarak dari kedai Sumoci Pandeglang.',
      sendOrderBtn: 'Kirim Pesanan ke WhatsApp',
      askStockBtn: 'Tanya Stok via WhatsApp',
      toastAdded: 'ditambahkan ke keranjang',
    },
    orderGuide: {
      eyebrow: 'Tata Cara Memesan',
      scrollHint: 'Scroll atau klik langkah',
      ctaMenu: 'Pilih Menu Sekarang',
      ctaCart: 'Buka Keranjang',
      steps: [
        {
          badge: 'Langkah 01 · Pilih Menu',
          titlePrefix: 'Pilih sushi & mochi',
          titleHighlight: 'favoritmu',
          titleSuffix: '',
          description:
            'Jelajahi 12 varian sushi gulung gurih dan mochi lembut di katalog kami. Klik kartu mana saja untuk melihat detail rasa dan harga jujur per porsi.',
        },
        {
          badge: 'Langkah 02 · Atur Keranjang',
          titlePrefix: 'Susun porsi dan',
          titleHighlight: 'metode antar',
          titleSuffix: '',
          description:
            'Tekan tombol tambah untuk mengisi keranjang, sesuaikan jumlah porsi, lalu tulis nama dan pilihan antar kurir Pandeglang atau ambil di kedai.',
        },
        {
          badge: 'Langkah 03 · Kirim WhatsApp',
          titlePrefix: 'Pesanan masuk rapi, tinggal',
          titleHighlight: 'mengirim',
          titleSuffix: '',
          description:
            'Klik kirim pesanan ke WhatsApp—daftar menu, total harga otomatis, dan catatan alamat langsung tersusun rapi agar dapur kami segera menyiapkan dan mengantar.',
        },
      ],
    },
  },
  en: {
    nav: {
      menu: 'Menu & Prices',
      orderGuide: 'How to Order',
      features: 'Why Us',
      about: 'About & Team',
      testimonials: 'Reviews',
      location: 'Location',
      cart: 'Cart',
      orderNow: 'Order Now',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      openNav: 'Open navigation menu',
      closeNav: 'Close navigation menu',
    },
    hero: {
      badge: 'Fresh Sushi & Mochi • Pandeglang, Banten',
      line1: 'Savory Sushi,',
      line2: 'Pillow-Soft Mochi',
      scriptLine: 'Always Fresh!',
      description:
        'A homemade kitchen craft where fluffy sushi rice, curated fillings, and tender sweet mochi come together neatly sealed per portion.',
      ctaOrder: 'Order now',
      ctaMenu: 'See menu & prices',
      card1Label: 'Sushi Pack',
      card1Unit: 'k',
      card2Label: 'Mochi Pack',
      card2Unit: 'k',
      card3Label: 'Open Hours',
      card3Main: 'Every',
      card3Unit: 'day',
      duoEyebrow: 'Duo Menu',
      duoTitle: 'Sushi & Mochi',
      duoSub: 'From Rp7,000/pack',
      freshTitle: 'Fresh from Pandeglang Kitchen',
      freshSub: 'Sealed per portion · Sushi & Mochi',
      mapBtn: 'Map',
      waPrefill: 'Hello Sumoci Pandeglang, I would like to order sushi and mochi today.',
    },
    menu: {
      eyebrow: 'Menu & Honest Pricing',
      heading: 'Click any item to bring it straight into focus.',
      subtitle:
        'No tedious dragging—just click any product card or the moving gallery below to center it and add directly to your WhatsApp cart.',
      activePick: 'Active Pick',
      add: 'Add',
      summaryLabel: 'Current Order Summary',
      itemsSelected: 'items selected',
      totalWord: 'Total',
      sendWa: 'Send Order via WhatsApp',
    },
    features: {
      eyebrow: 'Why Choose Sumoci?',
      heading: 'Crafted with home-kitchen care, never mass-produced.',
      totalSalesTitle: 'Total Sumoci Sales',
      dailyFreshTitle: 'Daily Fresh Batch',
      dailyFreshSub: 'Prepared each morning',
      prepTitle: 'Prep & Sealing',
      prepValue: '5 Mins',
      prepSub: 'Sealed & hygienic',
      courierTitle: 'Local Courier Reach',
      courierSuffix: '+ Areas',
      courierSub: 'Pandeglang & nearby',
      ordersTitle: 'Completed Orders',
      ordersSub: 'Store & snack boxes',
    },
    social: {
      eyebrow: 'Pandeglang Customer Voices',
      heading: 'Trusted by students, office teams, and family gatherings.',
      partnerEyebrow: 'Local Events & Partnerships',
      partnerHeading: 'Need snack boxes or a pop-up booth in Pandeglang?',
      partnerBtn: 'Request Event Partnership',
      partnerPrefill: 'Sumoci Event & Snack Box Partnership',
      askPackage: 'Inquire about this pack',
    },
    team: {
      eyebrow: 'People Behind the Kitchen',
      heading: 'The Sumoci Pandeglang Team.',
      subtitle:
        'Seven dedicated makers ensuring every sushi roll stays fresh and every pillowy mochi arrives at peak quality.',
      founderBadge: '01 · Founder',
      signatureLabel: 'Signature Favorite',
      favoriteLabel: 'Favorite:',
    },
    about: {
      eyebrow: 'The Story Behind Sumoci',
      heading: 'Born in Pandeglang, elevating everyday homemade treats.',
      p1: 'Sumoci started in a humble home kitchen in Pandeglang, Banten with one simple wish: bringing savory sushi rolls and tender filled mochi that feel special while staying friendly to local pockets.',
      p2: 'Instead of using preservatives to sit on shelves for weeks, we roll seasoned sushi rice and steam fresh glutinous dough every single morning before opening.',
      pillar1Title: 'Hygienic Kitchen',
      pillar1Desc: 'Food-grade prep tools sanitized regularly between every batch.',
      pillar2Title: 'Fresh Local Ingredients',
      pillar2Desc: 'Crisp nori, curated sushi fillings, ripe fruit, and fine rice flour.',
      pillar3Title: 'Warm Hospitality',
      pillar3Desc: 'Happy to recommend flavors or include complimentary gift notes.',
      ctaEyebrow: 'Store & Local Delivery in Pandeglang',
      ctaHeading: 'Craving savory sushi and pillow-soft filled mochi?',
      ctaDesc:
        'Drop by our shop or order via WhatsApp for quick delivery straight to your home, school, or office.',
      ctaWa: 'Chat on WhatsApp Now',
      ctaCart: 'View My Cart',
      waCardBadge: 'Fast Kitchen Reply',
      waCardTitle: 'Direct WhatsApp',
      waCardDesc: 'Order portions, check daily stock, or arrange local delivery across Pandeglang.',
      waCardBtn: 'Open WhatsApp',
      emailTitle: 'Email & Partnership Inquiry',
      emailDesc: 'Send event proposals, bulk snack box orders, or customer feedback.',
      namePlaceholder: 'Your Name / Organization',
      emailPlaceholder: 'Your email for reply (optional)',
      subjectPlaceholder: 'Inquiry subject',
      subjectDefault: 'Sumoci Event & Snack Box Partnership',
      msgPlaceholder: 'Share event date, box quantity, or your question...',
      emptyMsgErr: 'Please write your message or order details first.',
      sendingBtn: 'Sending Message...',
      submitBtn: 'Send Email Message',
      directGmail: 'Compose directly in Gmail',
      copyEmail: 'Copy email address',
      emailCopied: 'Email copied!',
      sentTitle: 'Message sent successfully!',
      sentDesc: 'Your inquiry has been delivered to',
      sentDescEnd: 'Our Sumoci team will reply shortly.',
      activationTitle: 'One-Time Email Activation Needed',
      fallbackTitle: 'Continue Sending via Gmail',
      activationDescPrefix: 'An activation link was sent to',
      activationDescSuffix:
        'While confirming or to send right away, click the Gmail button below:',
      fallbackDescPrefix: 'To deliver straight to',
      fallbackDescSuffix: 'without relying on a local mail app, use the Gmail button below:',
      openGmailBtn: 'Open & Send in Gmail',
      mailAppBtn: 'Mail App',
      copyBodyBtn: 'Copy Message',
      copiedBtn: 'Copied',
      visitEyebrow: 'Visit Our Kitchen',
      visitTitle: 'Sumoci Pandeglang, Banten',
      openMapsBtn: 'Open in Google Maps',
      storeHours: 'Daily, 10:00 AM - 9:00 PM WIB',
      footerDesc:
        'Neatly sealed homemade sushi rolls & pillowy mochi in Pandeglang, Banten. Made fresh every morning with zero preservatives.',
      footerMenuHead: 'Menu',
      footerAllProducts: 'All products →',
      footerServicesHead: 'Services',
      footerOrderGuide: 'How to order',
      footerFindStore: 'Find our shop',
      footerFreshness: 'Freshness & craft',
      footerReseller: 'Become a reseller',
      footerSnackBox: 'Event snack boxes',
      footerAboutTeam: 'About us & team',
      footerTestimonials: 'Local reviews',
      footerContactHead: 'Shop & Contact',
      footerStoreName: 'Sumoci — Pandeglang Shop',
      footerHoursShort: 'Open daily — 10:00–21:00 WIB',
      footerCart: 'Shopping Cart',
      footerQuickWa: 'Quick WhatsApp order',
      footerCopyright: 'Sumoci Pandeglang',
      footerPriceNote: 'Prices follow official in-store menu rates.',
    },
    cart: {
      title: 'Order Cart',
      closeLabel: 'Close cart',
      emptyTitle: 'Your cart is still empty',
      emptyDesc: 'Pick your favorites on the page or add a popular item below:',
      addBtn: '+ Add',
      clearBtn: 'Clear cart',
      customerInfoTitle: 'Customer Details (Optional)',
      customerNamePlaceholder: 'Customer name',
      deliveryCourier: 'Courier Delivery',
      deliveryPickup: 'Store Pickup',
      notesCourierPlaceholder: 'Full address in Pandeglang & landmark...',
      notesPickupPlaceholder: 'Planned pickup time & flavor notes...',
      subtotalLabel: 'Estimated Total',
      shippingNote: 'Local delivery fee depends on distance from Sumoci Pandeglang.',
      sendOrderBtn: 'Send Order via WhatsApp',
      askStockBtn: 'Ask Stock via WhatsApp',
      toastAdded: 'added to cart',
    },
    orderGuide: {
      eyebrow: 'How to Order',
      scrollHint: 'Scroll or click step',
      ctaMenu: 'Browse Menu Now',
      ctaCart: 'Open Cart',
      steps: [
        {
          badge: 'Step 01 · Pick Menu',
          titlePrefix: 'Pick your favorite',
          titleHighlight: 'sushi & mochi',
          titleSuffix: '',
          description:
            'Explore 12 homemade savory sushi rolls and soft mochi flavors in our menu. Click any card to view filling details and honest per-portion pricing.',
        },
        {
          badge: 'Step 02 · Set Order',
          titlePrefix: 'Organize portions &',
          titleHighlight: 'delivery',
          titleSuffix: '',
          description:
            'Tap add to load your cart, adjust portion quantities, then enter your name and choose Pandeglang courier delivery or store pickup.',
        },
        {
          badge: 'Step 03 · Send WhatsApp',
          titlePrefix: 'Formatted neatly, ready to',
          titleHighlight: 'deliver',
          titleSuffix: '',
          description:
            'Hit send order via WhatsApp—your itemized list, auto-calculated total, and address notes appear cleanly so our kitchen prepares and sends it fresh.',
        },
      ],
    },
  },
} as const;
