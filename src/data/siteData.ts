export interface Destination {
  category: 'alam' | 'edukasi' | 'kuliner';
  badge: string;
  badgeClass: string;
  title: string;
  searchKey: string;
  desc: string;
  price: string;
  hours: string;
  img: string;
  alt: string;
}

export interface Advantage {
  icon: string;
  title: string;
  desc: string;
  metric: string;
  img: string;
  alt: string;
}

export interface ItineraryStep {
  time: string;
  activity: string;
  detail: string;
  img: string;
  alt: string;
}

export interface TravelPackage {
  slug: string;
  tag: string;
  badge: string;
  popular: boolean;
  title: string;
  desc: string;
  fullDesc: string;
  price: string;
  duration: string;
  location: string;
  img: string;
  alt: string;
  minPax: string;
  highlights: string[];
  includes: string[];
  itinerary: ItineraryStep[];
  notes: string[];
}

export interface GalleryItem {
  title: string;
  category: 'alam' | 'keluarga' | 'malam' | 'kuliner';
  location: string;
  caption: string;
  img: string;
  alt: string;
}

export interface Testimonial {
  name: string;
  city: string;
  familyNote: string;
  packageName: string;
  rating: number;
  quote: string;
  initials: string;
  img: string;
  alt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  tag: string;
  readTime: string;
  date: string;
  author: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
  content: string[];
}

export const WA_NUMBER = '6281234567890';

export function buildWaLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const destinations: Destination[] = [
  {
    category: 'alam',
    badge: 'Alam',
    badgeClass: 'text-jb-primary',
    title: 'Taman Bunga Selecta',
    searchKey: 'taman bunga selecta',
    desc: 'Taman bunga pegunungan dengan jalur jalan datar, kolam renang anak, dan udara pagi yang segar.',
    price: 'Rp 50.000',
    hours: '06.00 – 17.00',
    img: '/images/selecta.jpg',
    alt: 'Hamparan bunga warna-warni di Taman Bunga Selecta Kota Batu'
  },
  {
    category: 'alam',
    badge: 'Alam',
    badgeClass: 'text-jb-primary',
    title: 'Air Terjun Coban Rondo',
    searchKey: 'air terjun coban rondo',
    desc: 'Air terjun 84 meter di tengah hutan pinus teduh, dilengkapi taman labirin dan area piknik keluarga.',
    price: 'Rp 35.000',
    hours: '08.00 – 16.00',
    img: '/images/airterjuncobanrondo.jpg',
    alt: 'Air Terjun Coban Rondo di tengah hutan pinus Pujon Batu'
  },
  {
    category: 'edukasi',
    badge: 'Edukasi',
    badgeClass: 'text-jb-secondary',
    title: 'Jatim Park 2',
    searchKey: 'jatim park 2 batu secret zoo',
    desc: 'Kebun binatang interaktif Batu Secret Zoo dan Museum Satwa yang bersih serta ramah kereta bayi.',
    price: 'Rp 140.000',
    hours: '08.30 – 16.30',
    img: '/images/jatimpark2.jpg',
    alt: 'Taman edukasi satwa dan museum modern di Jatim Park 2 Kota Batu'
  },
  {
    category: 'kuliner',
    badge: 'Kuliner & Kebun',
    badgeClass: 'text-jb-primary',
    title: 'Petik Apel Bumiaji',
    searchKey: 'wisata petik apel bumiaji',
    desc: 'Pengalaman memetik apel Manalagi dan Anna langsung dari pohonnya sembari belajar budidaya buah.',
    price: 'Rp 30.000',
    hours: '07.00 – 16.30',
    img: '/images/petik%20apel.jpg',
    alt: 'Buah apel segar di kebun wisata petik apel Bumiaji Kota Batu'
  }
];

export const advantages: Advantage[] = [
  {
    icon: 'bi-shield-check',
    title: 'Kurasi Ramah Anak & Lansia',
    desc: 'Setiap destinasi dan rute dipilih dengan memperhatikan jalur stroller, area duduk teduh, serta fasilitas toilet bersih.',
    metric: '100% Terverifikasi',
    img: '/images/blog-balita.jpg',
    alt: 'Orang tua berjalan santai bersama anak di jalur hutan pinus yang aman dan ramah keluarga'
  },
  {
    icon: 'bi-signpost-split',
    title: 'Rute Anti-Macet Efisien',
    desc: 'Susunan urutan kunjungan disesuaikan arah arus lalu lintas Kota Batu agar waktu habis untuk bermain, bukan di jalan.',
    metric: 'Hemat ±2 Jam/Hari',
    img: '/images/blog-rute.jpg',
    alt: 'Jalan pegunungan lengang dan asri menuju destinasi wisata Kota Batu pada pagi hari'
  },
  {
    icon: 'bi-cash-coin',
    title: 'Estimasi Biaya Transparan',
    desc: 'Informasi tiket masuk resmi, jam operasional terkini, serta rincian paket tanpa biaya tersembunyi.',
    metric: 'Harga Jelas',
    img: '/images/galeri-coban-talun.jpg',
    alt: 'Kawasan wisata taman bunga dan hutan pinus terpadu di Kota Batu dengan tiket resmi transparan'
  },
  {
    icon: 'bi-headset',
    title: 'Konsultasi Lokal Kota Batu',
    desc: 'Tim lokal siap membantu penyesuaian jadwal mendadak saat cuaca berubah atau rekomendasi kuliner hangat terdekat.',
    metric: 'Respons Cepat',
    img: '/images/paket-santai.jpg',
    alt: 'Vila keluarga yang nyaman dengan suasana pegunungan sejuk di Kota Batu'
  }
];

export const packages: TravelPackage[] = [
  {
    slug: 'sehari-seru-edukasi-satwa',
    tag: '1 HARI • EDUKASI',
    badge: 'Ramah Anak',
    popular: false,
    title: 'Sehari Seru Edukasi Satwa',
    desc: 'Cocok untuk keluarga dengan anak usia sekolah. Sudah termasuk tiket terusan Jatim Park 2, makan siang, dan wisata sore di Alun-Alun Batu.',
    fullDesc:
      'Paket perjalanan satu hari penuh yang dirancang khusus untuk keluarga dengan anak usia PAUD hingga sekolah dasar. Anak-anak diajak mengenal ratusan satwa di Batu Secret Zoo dan mempelajari diorama sejarah alam di Museum Satwa tanpa perlu terburu-buru, lalu ditutup dengan suasana santai dan kuliner hangat sore hari di Alun-Alun Kota Batu.',
    price: 'Rp 295.000 / org',
    duration: '1 Hari (08.00 – 18.30 WIB)',
    location: 'Jatim Park 2 & Alun-Alun Kota Batu',
    img: '/images/paket-edukasi.jpg',
    alt: 'Jalur wisata keluarga yang asri dan ramah anak di taman edukasi satwa Kota Batu',
    minPax: 'Min. 4 Peserta',
    highlights: [
      'Tiket terusan Batu Secret Zoo & Museum Satwa',
      'Makan siang menu keluarga ramah anak',
      'Kunjungan sore Alun-Alun Kota Batu & kuliner ketan'
    ],
    includes: ['Transportasi AC lokal', 'Driver berpengalaman', 'Air mineral', 'Parkir & retribusi'],
    itinerary: [
      {
        time: '08.00 WIB',
        activity: 'Penjemputan Keluarga',
        detail: 'Penjemputan di titik temu Malang atau penginapan di area Kota Batu dengan kendaraan AC bersih.',
        img: '/images/blog-rute.jpg',
        alt: 'Rute perjalanan pagi menuju Kota Batu melalui jalan pegunungan berhias pinus'
      },
      {
        time: '08.45 WIB',
        activity: 'Eksplorasi Batu Secret Zoo & Museum Satwa',
        detail: 'Menjelajahi zona satwa interaktif, akuarium, dan wahana permainan anak dengan jalur ramah stroller.',
        img: '/images/jatimpark2.jpg',
        alt: 'Area wisata edukasi satwa dan museum modern di Jatim Park 2 Kota Batu'
      },
      {
        time: '12.30 WIB',
        activity: 'Makan Siang Keluarga',
        detail: 'Istirahat makan siang di restoran keluarga dengan pilihan menu hangat tidak pedas untuk anak-anak.',
        img: '/images/blog-kuliner.jpg',
        alt: 'Sajian kuliner hangat ramah anak dan keluarga di Kota Batu'
      },
      {
        time: '15.30 WIB',
        activity: 'Wisata Sore Alun-Alun Kota Batu',
        detail: 'Menikmati taman bermain kota, ikon bianglala, serta mencicipi susu segar dan ketan legendaris.',
        img: '/images/alunalunbatu.jpg',
        alt: 'Bianglala putih dan taman bermain keluarga di Alun-Alun Kota Batu'
      },
      {
        time: '18.30 WIB',
        activity: 'Pengantaran Kembali',
        detail: 'Perjalanan pulang ke penginapan atau stasiun dengan singgah opsional ke sentra oleh-oleh.',
        img: '/images/galeri-bns-malam.jpg',
        alt: 'Suasana malam Kota Batu yang sejuk dan gemerlap sebelum kembali ke penginapan'
      }
    ],
    notes: [
      'Gratis untuk balita di bawah tinggi badan 85 cm (syarat masuk wahana berlaku).',
      'Tersedia opsi penyewaan e-bike/skuter listrik resmi di dalam area kebun binatang.'
    ]
  },
  {
    slug: 'akhir-pekan-alam-apel',
    tag: '2H 1M • ALAM & KEBUN',
    badge: 'Terpopuler',
    popular: true,
    title: 'Akhir Pekan Alam & Apel',
    desc: 'Mengunjungi Taman Bunga Selecta, kebun apel Bumiaji, Air Terjun Coban Rondo, serta menginap 1 malam di vila keluarga berhalaman luas.',
    fullDesc:
      'Paket favorit keluarga untuk menikmati udara segar dataran tinggi Kota Batu selama 2 hari 1 malam. Hari pertama difokuskan pada wisata taman bunga dan kebun apel Bumiaji agar anak-anak bebas memetik buah langsung dari pohonnya, dilanjutkan menginap di vila keluarga. Hari kedua ditutup dengan kesejukan hutan pinus Coban Rondo dan belanja oleh-oleh.',
    price: 'Rp 485.000 / org',
    duration: '2 Hari 1 Malam',
    location: 'Selecta, Bumiaji & Coban Rondo',
    img: '/images/petik%20apel.jpg',
    alt: 'Kebun buah apel segar di kawasan Bumiaji Kota Batu untuk wisata petik apel keluarga',
    minPax: 'Min. 4 Peserta',
    highlights: [
      'Tiket masuk Selecta, Petik Apel Bumiaji & Coban Rondo',
      'Menginap 1 malam di vila/homestay keluarga',
      'Gratis 1 kg apel petik langsung per keluarga'
    ],
    includes: ['Akomodasi 1 malam', 'Sarapan pagi keluarga', 'Tiket destinasi', 'Dokumentasi ringan'],
    itinerary: [
      {
        time: 'Hari 1 • 08.00 WIB',
        activity: 'Taman Bunga Selecta',
        detail: 'Menikmati taman bunga dataran tinggi yang sejuk dan area bermain anak pada jam pagi yang lengang.',
        img: '/images/selecta.jpg',
        alt: 'Hamparan bunga warna-warni di Taman Bunga Selecta Kota Batu'
      },
      {
        time: 'Hari 1 • 11.00 WIB',
        activity: 'Wisata Petik Apel Bumiaji',
        detail: 'Belajar jenis apel Manalagi dan Anna bersama petani lokal serta makan apel sepuasnya di kebun.',
        img: '/images/petik%20apel.jpg',
        alt: 'Buah apel segar siap petik di kebun apel Bumiaji Kota Batu'
      },
      {
        time: 'Hari 1 • 14.30 WIB',
        activity: 'Check-in Vila Keluarga',
        detail: 'Beristirahat di vila berhalaman rumput hijau dengan fasilitas dapur ringan dan air hangat.',
        img: '/images/paket-santai.jpg',
        alt: 'Vila keluarga yang tenang dan sejuk di kawasan pegunungan Kota Batu'
      },
      {
        time: 'Hari 2 • 08.30 WIB',
        activity: 'Air Terjun Coban Rondo & Labirin',
        detail: 'Menikmati suasana hutan pinus teduh, taman labirin keluarga, dan pemandangan air terjun.',
        img: '/images/airterjuncobanrondo.jpg',
        alt: 'Air Terjun Coban Rondo di tengah hutan pinus yang teduh'
      },
      {
        time: 'Hari 2 • 13.00 WIB',
        activity: 'Pusat Oleh-Oleh & Kembali',
        detail: 'Belanja sari apel, keripik buah, dan camilan khas Batu sebelum pengantaran pulang.',
        img: '/images/blog-kuliner.jpg',
        alt: 'Beragam sajian kuliner dan buah tangan hangat khas Kota Batu'
      }
    ],
    notes: [
      'Pilihan vila dapat disesuaikan untuk 4 hingga 12 anggota keluarga dalam satu rumah.',
      'Disarankan membawa jaket tipis untuk suhu malam sekitar 17–19°C.'
    ]
  },
  {
    slug: 'liburan-santai-keluarga',
    tag: '2H 1M • SANTAI',
    badge: '3 Generasi',
    popular: false,
    title: 'Liburan Santai Keluarga',
    desc: 'Rute landai ramah lansia tanpa tangga curam, meliputi pemandian air hangat alami, taman bunga, dan pusat oleh-oleh khas Batu.',
    fullDesc:
      'Dirancang khusus untuk liburan lintas generasi yang mengajak orang tua atau kakek-nenek bersama cucu. Seluruh lokasi memiliki jalur landai tanpa tanjakan berat, jeda istirahat yang cukup, pemandian air hangat alami untuk relaksasi otot, serta akomodasi vila nyaman dengan akses kamar tidur di lantai dasar.',
    price: 'Rp 540.000 / org',
    duration: '2 Hari 1 Malam',
    location: 'Songgoriti, Selecta & Sentra Oleh-Oleh',
    img: '/images/paket-santai.jpg',
    alt: 'Vila keluarga yang tenang dengan pemandian air hangat alami di tengah hutan pinus Kota Batu',
    minPax: 'Min. 4 Peserta',
    highlights: [
      'Akses pemandian air hangat alami Songgoriti/Cangar',
      'Jalur wisata landai nyaman untuk kursi roda & stroller',
      'Belanja oleh-oleh sari apel & keripik buah'
    ],
    includes: ['Akomodasi vila nyaman', 'Transportasi jemput Stasiun/Bandara Malang', 'Sarapan & 2x makan utama', 'Pemandu ramah lansia'],
    itinerary: [
      {
        time: 'Hari 1 • 09.30 WIB',
        activity: 'Penjemputan & Perjalanan Santai',
        detail: 'Penjemputan di Stasiun/Bandara Malang dengan tempo santai melewati jalur hijau menuju Kota Batu.',
        img: '/images/blog-rute.jpg',
        alt: 'Jalan pegunungan hijau yang nyaman menuju Kota Batu'
      },
      {
        time: 'Hari 1 • 12.00 WIB',
        activity: 'Makan Siang & Check-in Penginapan',
        detail: 'Makan siang menu tradisional hangat dan istirahat siang di vila dengan kamar lantai dasar.',
        img: '/images/galeri-coban-talun.jpg',
        alt: 'Penginapan alam yang tenang dan datar di kawasan wisata Kota Batu'
      },
      {
        time: 'Hari 1 • 16.00 WIB',
        activity: 'Relaksasi Air Hangat Alami',
        detail: 'Berendam kaki atau berenang santai di kolam air hangat alami di tengah pepohonan pinus.',
        img: '/images/paket-santai.jpg',
        alt: 'Kolam pemandian air hangat alami di tengah hutan pinus Kota Batu'
      },
      {
        time: 'Hari 2 • 08.00 WIB',
        activity: 'Jalan Pagi di Taman Bunga',
        detail: 'Menghirup udara pagi sambil menikmati hamparan bunga dan foto keluarga bersama tiga generasi.',
        img: '/images/selecta.jpg',
        alt: 'Jalur taman bunga yang landai dan nyaman untuk lansia dan balita'
      },
      {
        time: 'Hari 2 • 12.30 WIB',
        activity: 'Kuliner & Oleh-Oleh Khas Batu',
        detail: 'Makan siang bersama dan belanja buah tangan sebelum pengantaran ke stasiun/bandara.',
        img: '/images/blog-kuliner.jpg',
        alt: 'Hidangan hangat dan minuman segar khas Kota Batu untuk keluarga'
      }
    ],
    notes: [
      'Tersedia bantuan peminjaman kursi roda lipat atas permintaan sebelumnya.',
      'Waktu kunjungan tiap lokasi sangat fleksibel mengikuti kondisi kesehatan keluarga.'
    ]
  }
];

export const galleryItems: GalleryItem[] = [
  {
    title: 'Paralayang Gunung Banyak',
    category: 'alam',
    location: 'Songgokerto, Batu',
    caption: 'Panorama pagi lembah Kota Batu dari ketinggian 1.315 mdpl.',
    img: '/images/paralayang.jpg',
    alt: 'Paralayang di langit biru Gunung Banyak Kota Batu'
  },
  {
    title: 'Alun-Alun Kota Batu',
    category: 'keluarga',
    location: 'Pusat Kota Batu',
    caption: 'Ikon bianglala putih dan taman bermain ramah anak di jantung kota.',
    img: '/images/alunalunbatu.jpg',
    alt: 'Bianglala putih di Alun-Alun Kota Batu'
  },
  {
    title: 'Panen Apel Bumiaji',
    category: 'kuliner',
    location: 'Bumiaji, Batu',
    caption: 'Memetik buah apel Manalagi segar langsung dari kebun dataran tinggi.',
    img: '/images/petik%20apel.jpg',
    alt: 'Apel segar di kebun Bumiaji'
  },
  {
    title: 'Hutan Pinus Coban Rondo',
    category: 'alam',
    location: 'Pujon, Malang-Batu',
    caption: 'Udara hutan pinus yang teduh dan asri di kawasan Coban Rondo.',
    img: '/images/hutan-pinus.jpg',
    alt: 'Suasana sejuk Hutan Pinus Coban Rondo di Kota Batu'
  },
  {
    title: 'Lampion Taman Malam BNS',
    category: 'malam',
    location: 'Oro-Oro Ombo, Batu',
    caption: 'Suasana gemerlap lampion dan bianglala malam hari untuk hiburan keluarga.',
    img: '/images/galeri-bns-malam.jpg',
    alt: 'Gemerlap lampion warna-warni dan bianglala malam hari di Batu Night Spectacular'
  },
  {
    title: 'Taman Bunga & Camp Coban Talun',
    category: 'alam',
    location: 'Tulungrejo, Bumiaji',
    caption: 'Hamparan bunga warna-warni dengan kabut pagi di tengah hutan pinus.',
    img: '/images/galeri-coban-talun.jpg',
    alt: 'Taman bunga dan kabin kayu di hutan pinus Coban Talun Kota Batu'
  },
  {
    title: 'Kuliner Hangat Alun-Alun',
    category: 'kuliner',
    location: 'Alun-Alun Batu',
    caption: 'Sajian ketan hangat dan susu segar murni KUD untuk menemani malam sejuk.',
    img: '/images/blog-kuliner.jpg',
    alt: 'Sajian ketan tradisional dan susu hangat khas malam hari di Kota Batu'
  },
  {
    title: 'Jalur Sejuk Menuju Batu',
    category: 'keluarga',
    location: 'Lereng Arjuno-Panderman',
    caption: 'Pemandangan bukit hijau dan jalan pinus yang menyegarkan mata sejak pagi.',
    img: '/images/blog-rute.jpg',
    alt: 'Jalan pegunungan berhias hutan pinus dan kabut pagi menuju Kota Batu'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Ibu Ratna & Keluarga',
    city: 'Surabaya',
    familyNote: 'Berlibur bersama 2 anak (5 & 9 tahun)',
    packageName: 'Akhir Pekan Alam & Apel',
    rating: 5,
    quote: 'Rutenya sangat tertata! Anak-anak puas memetik apel pagi hari di Bumiaji lalu lanjut ke Selecta sebelum siang tanpa terjebak macet panjang.',
    initials: 'RK',
    img: '/images/petik%20apel.jpg',
    alt: 'Dokumentasi wisata petik apel keluarga di kebun Bumiaji Kota Batu'
  },
  {
    name: 'Bapak Hendra Wijaya',
    city: 'Sidoarjo',
    familyNote: 'Liburan 3 Generasi (6 orang)',
    packageName: 'Liburan Santai Keluarga',
    rating: 5,
    quote: 'Orang tua saya yang sudah berusia 68 tahun merasa sangat nyaman karena jalannya landai dan vilanya dekat dengan pemandian air hangat.',
    initials: 'HW',
    img: '/images/paket-santai.jpg',
    alt: 'Suasana tenang vila dan kolam air hangat alami di Kota Batu'
  },
  {
    name: 'Keluarga Dika & Sinta',
    city: 'Yogyakarta',
    familyNote: 'Kunjungan Akhir Pekan',
    packageName: 'Sehari Seru Edukasi Satwa',
    rating: 5,
    quote: 'Panduan jam datang dan rekomendasi tempat makan hangat dekat Alun-Alun benar-benar membantu. Anak balita kami tidak rewel sama sekali.',
    initials: 'DS',
    img: '/images/paket-edukasi.jpg',
    alt: 'Jalur ramah stroller di taman edukasi satwa Kota Batu'
  }
];

export const faqs: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Kapan waktu terbaik mengajak keluarga berlibur ke Kota Batu?',
    answer: 'Musim kemarau antara Mei hingga September menawarkan langit paling cerah dengan udara pagi sejuk 17–20°C. Untuk menghindari kepadatan akhir pekan, usahakan tiba di destinasi pertama sekitar pukul 07.30–08.00 WIB.'
  },
  {
    id: 'faq2',
    question: 'Apakah destinasi dan paket ramah untuk balita serta pengguna stroller?',
    answer: 'Ya. Taman Bunga Selecta, Jatim Park 2, dan Alun-Alun Kota Batu memiliki jalur pejalan kaki lebar dan rata sehingga nyaman untuk kereta bayi maupun lansia.'
  },
  {
    id: 'faq3',
    question: 'Apakah rute paket wisata bisa disesuaikan dengan usia anak atau anggota keluarga?',
    answer: 'Tentu bisa. Anda dapat berkonsultasi gratis melalui tombol WhatsApp di pojok kanan bawah untuk menyesuaikan durasi kunjungan, pilihan vila, maupun jadwal makan keluarga.'
  },
  {
    id: 'faq4',
    question: 'Perlengkapan apa yang wajib dibawa saat berkunjung ke Kota Batu?',
    answer: 'Siapkan jaket tipis berlapis untuk sore dan malam hari, sepatu antiselip yang nyaman untuk berjalan kaki, payung lipat saat musim peralihan, serta tabir surya untuk aktivitas kebun terbuka.'
  },
  {
    id: 'faq5',
    question: 'Bagaimana cara memesan atau berkonsultasi mengenai paket wisata?',
    answer: 'Klik tombol "Lihat Paket" atau ikon WhatsApp melayang di pojok kanan bawah, lalu sebutkan tanggal rencana kunjungan dan jumlah anggota keluarga. Tim kami akan mengirimkan estimasi lengkap tanpa komitmen.'
  }
];

export const blogs: BlogPost[] = [
  {
    slug: 'rute-alternatif-bebas-macet-menuju-batu',
    tag: 'Tips Rute',
    readTime: '5 mnt baca',
    date: '14 November 2026',
    author: 'Tim Kurator Jelajah Batu',
    title: 'Rute Alternatif Bebas Macet Menuju Batu Saat Akhir Pekan',
    desc: 'Simak jam keberangkatan terbaik dari Surabaya atau Malang serta jalur alternatif melalui Karangploso agar perjalanan anak tetap nyaman.',
    img: '/images/blog-rute.jpg',
    alt: 'Jalan pegunungan asri berhias pohon pinus menuju Kota Batu di pagi hari',
    content: [
      'Berangkat lebih awal dari pintu tol Singosari atau Karangploso sebelum pukul 07.00 WIB adalah kunci utama menghindari antrean kendaraan menuju pusat Kota Batu.',
      'Jika jalur utama Pendem mulai padat, keluarga dapat memanfaatkan jalur alternatif Giripurno–Bumiaji yang menyuguhkan pemandangan kebun sayur dan perbukitan sekaligus mengarah langsung ke Selecta atau Coban Talun.',
      'Sebaiknya jadwalkan destinasi luar ruang seperti kebun apel dan taman bunga pada pagi hari, lalu arahkan perjalanan ke kawasan kota atau wisata indoor saat siang hingga sore.'
    ]
  },
  {
    slug: 'tempat-makan-hangat-ramah-anak-alun-alun-batu',
    tag: 'Kuliner',
    readTime: '4 mnt baca',
    date: '09 November 2026',
    author: 'Nadia Pramesti',
    title: '5 Tempat Makan Hangat Ramah Anak di Sekitar Alun-Alun Batu',
    desc: 'Mulai dari susu segar KUD Batu, pos ketan legendaris, hingga restoran keluarga berhalaman bermain yang tidak terlalu pedas.',
    img: '/images/blog-kuliner.jpg',
    alt: 'Sajian ketan hangat dan susu segar murni khas wisata kuliner Kota Batu',
    content: [
      'Suhu malam di sekitar Alun-Alun Kota Batu kerap turun hingga 18°C, menjadikan sajian hangat seperti susu murni aneka rasa dan ketan bubuk kelapa favorit semua usia.',
      'Untuk makan malam keluarga besar, pilih rumah makan dengan area duduk semi-tertutup dan pilihan menu non-pedas seperti sup hangat, ayam panggang madu, atau bakso kuah kaldu bening.',
      'Datanglah sekitar pukul 17.30 WIB agar anak-anak bisa menikmati bianglala terlebih dahulu sebelum jam makan malam puncak.'
    ]
  },
  {
    slug: 'daftar-perlengkapan-wajib-membawa-balita-ke-dataran-tinggi',
    tag: 'Keluarga',
    readTime: '3 mnt baca',
    date: '02 November 2026',
    author: 'dr. Farah Aulia',
    title: 'Daftar Perlengkapan Wajib Saat Membawa Balita ke Dataran Tinggi',
    desc: 'Suhu sore di Kota Batu bisa turun hingga 17°C. Pastikan jaket tipis berlapis, sepatu antiselip, dan camilan sehat tersedia.',
    img: '/images/blog-balita.jpg',
    alt: 'Orang tua bersama balita berjalan santai mengenakan jaket di taman hutan pinus Kota Batu',
    content: [
      'Alih-alih satu mantel tebal yang gerah saat siang, gunakan teknik pakaian berlapis (layering): kaus katun lembut di dalam, sweater tipis, dan jaket windbreaker untuk sore hari.',
      'Pastikan balita mengenakan sepatu bertali atau perekat dengan sol antiselip karena embun pagi di taman bunga dan area air terjun bisa membuat batu pijakan sedikit licin.',
      'Bawa botol minum hangat dan camilan buah potong agar anak tetap bertenaga selama berpindah antar destinasi.'
    ]
  }
];
