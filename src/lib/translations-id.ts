export type TranslatedSection = {
  title: string;
  body: string;
  caption?: string;
};

export type TranslatedPage = {
  eyebrow: string;
  title: string;
  intro: string;
  heroCaption?: string;
  sections: TranslatedSection[];
};

export const PAGES_ID: Record<string, TranslatedPage> = {
  about: {
    eyebrow: 'Tentang Uyah-Uku',
    title: 'Menjaga Pengetahuan & Budaya Pesisir Bali.',
    intro: 'Uyah-Uku adalah arsip digital berbiaya rendah yang mendokumentasikan manusia, pengetahuan tradisional, dan realitas ekologis di balik pembuatan garam laut alami di Bali.',
    sections: [
      {
        title: 'Lahir dari Pengamatan Lapangan',
        body: 'Inisiatif ini berangkat dari pengalaman langsung membantu memasarkan garam laut alami Bali untuk usaha mikro. Di balik kemurnian garam yang dipanen hanya dengan matahari, angin, dan pasir pesisir, perajin kecil sering terjepit biaya tetap sertifikasi dan standar industri.',
      },
      {
        title: 'Jembatan Lintas Generasi & Disiplin',
        body: 'Dengan memadukan pengembangan web ringan dan dokumentasi berbasis komunitas, Uyah-Uku menghubungkan pengalaman harian perajin pesisir dengan dialog global seputar literasi laut dan keberlanjutan budaya.',
      },
      {
        title: 'Teknologi Sederhana yang Berpihak',
        body: 'Platform ini dirancang ringan agar mudah diakses di wilayah pesisir dengan koneksi terbatas, tanpa membebani waktu maupun biaya para produsen skala kecil.',
      },
    ],
  },
  'salt-makers': {
    eyebrow: 'Para Perajin Garam',
    title: 'Manusia di Balik Setiap Butir Garam.',
    intro: 'Setiap panen garam tradisional bergantung pada ketekunan fisik, pembacaan arah angin, serta pengetahuan turun-temurun yang dijaga keluarga pesisir.',
    sections: [
      {
        title: 'Penjaga Pengetahuan Hidup',
        body: 'Para perajin tidak sekadar memproduksi komoditas dapur, melainkan merawat teknik penyaringan pasir vulkanik dan penguapan alami yang telah berlangsung lintas generasi.',
      },
      {
        title: 'Dokumentasi Beretika & Menghormati Privasi',
        body: 'Uyah-Uku dibangun sebagai arsip hidup yang bertumbuh bertahap. Identitas pribadi dan lokasi lahan hanya dipublikasikan berdasarkan persetujuan sadar (informed consent) dari komunitas.',
      },
      {
        title: 'Realitas Ekonomi Sehari-hari',
        body: 'Banyak produsen mikro tetap memanen garam murni meskipun menghadapi keterbatasan modal untuk biaya sertifikasi Halal, kendala teknis penambahan yodium, dan tingginya ongkos kirim.',
      },
    ],
  },
  'salt-atlas': {
    eyebrow: 'Atlas Garam Bali',
    title: 'Pengetahuan yang Berakar pada Tempat.',
    intro: 'Amed, Kusamba, dan Tejakula merupakan titik awal pemetaan keragaman teknik serta lanskap pembuatan garam tradisional di pesisir Bali.',
    sections: [
      {
        title: 'Amed, Karangasem',
        body: 'Terkenal dengan tradisi penyaringan air laut melalui tanah pasir hitam pesisir dan pengkristalan di atas palungan batang kelapa (tinjung) yang menghasilkan kristal garam bertekstur renyah.',
      },
      {
        title: 'Kusamba, Klungkung',
        body: 'Memanfaatkan hamparan pasir pantai vulkanik yang diratakan dan disiram air laut secara berkala di bawah terik matahari untuk menghasilkan garam laut kaya mineral alami.',
      },
      {
        title: 'Tejakula, Buleleng',
        body: 'Mewarisi teknik penguapan bertingkat di pesisir utara Bali yang memadukan kearifan tata air pesisir dan pengeringan alami tanpa proses pemurnian kimia.',
      },
    ],
  },
  stories: {
    eyebrow: 'Kisah dari Pesisir',
    title: 'Paradoks Garam Murni di Tengah Aturan Industri.',
    intro: 'Catatan lapangan tentang kesenjangan antara kebutuhan konsumen holistik akan garam alami apa adanya dan hambatan regulasi bagi perajin kecil.',
    sections: [
      {
        title: 'Dicari Konsumen Holistik, Terhambat Aturan Formal',
        body: 'Pelanggan gaya hidup holistik mencari garam laut murni tanpa bahan tambahan apa pun. Namun tanpa penambahan yodium sintetis, garam tradisional sering tidak diakui sebagai garam konsumsi standar.',
      },
      {
        title: 'Beban Biaya Tetap bagi Usaha Mikro',
        body: 'Bagi toko dan perajin garam skala kecil, kewajiban biaya sertifikasi Halal dan ongkos logistik sering kali lebih besar daripada margin penjualan—memaksa beberapa usaha tutup sementara dan petani menjual langsung ke pasar lokal.',
      },
      {
        title: 'Mengubah Cara Pandang terhadap Garam Tradisional',
        body: 'Lewat cerita-cerita ini, Uyah-Uku mengajak publik melihat garam tradisional bukan sebagai komoditas murah, melainkan hasil kerja ekologis dan warisan budaya yang layak dihargai secara adil.',
      },
    ],
  },
  knowledge: {
    eyebrow: 'Arsip Pengetahuan Hidup',
    title: 'Teknik, Istilah & Kearifan Lokal Pesisir.',
    intro: 'Kumpulan kosakata lokal, tahapan filtrasi pasir, hingga cara membaca tanda-tanda alam sebelum musim panen dimulai.',
    sections: [
      {
        title: 'Filtrasi Pasir Pesisir',
        body: 'Air laut disiramkan ke lahan pasir yang telah diolah untuk meningkatkan kadar keasinan secara alami sebelum disaring menjadi air tua (brine) yang siap dikristalkan.',
      },
      {
        title: 'Kristalisasi Matahari & Angin',
        body: 'Proses penguapan sepenuhnya mengandalkan panas matahari dan embusan angin laut tanpa pemanasan bahan bakar maupun zat pemutih kimia.',
      },
      {
        title: 'Glosarium & Pengetahuan Lisan',
        body: 'Mendokumentasikan istilah-istilah lokal peralatan dan tahapan kerja agar pengetahuan teknis ini tetap terdokumentasi bagi generasi muda.',
      },
    ],
  },
  'ocean-journal': {
    eyebrow: 'Jurnal Laut & Iklim',
    title: 'Setiap Kristal Mencerminkan Kesehatan Laut.',
    intro: 'Karena tidak melalui penyulingan kimia pabrik, pembuatan garam tradisional menjadi barometer langsung atas kebersihan air laut dan kestabilan musim.',
    sections: [
      {
        title: 'Ketergantungan pada Air Laut yang Bersih',
        body: 'Kualitas garam alami sangat ditentukan oleh kejernihan air laut pesisir. Pencemaran pesisir langsung mengancam ruang hidup dan hasil panen para perajin.',
      },
      {
        title: 'Pergeseran Musim & Hujan Tak Menentu',
        body: 'Hujan yang turun di luar musim kemarau menghentikan proses penguapan seketika dan memangkas hari kerja efektif komunitas perajin garam.',
      },
      {
        title: 'Menghubungkan Pengamatan Warga & Sains Laut',
        body: 'Pengamatan harian perajin di garis pantai melengkapi data ilmiah peneliti kelautan dalam memahami dampak nyata perubahan iklim di tingkat lokal.',
      },
    ],
  },
  'preservation-lab': {
    eyebrow: 'Lab Pelestarian Digital',
    title: 'Teknologi Web Ringan untuk Arsip Komunitas.',
    intro: 'Menjelajahi bagaimana infrastruktur digital terbuka dan hemat biaya dapat menjaga ingatan budaya tanpa menciptakan ketergantungan baru.',
    sections: [
      {
        title: 'Arsitektur Web Cepat & Hemat Kuota',
        body: 'Dibangun dengan standar web modern yang ringan agar halaman arsip tetap cepat dibuka melalui jaringan seluler di daerah pesisir.',
      },
      {
        title: 'Tata Kelola Data yang Adil',
        body: 'Komunitas tetap menjadi pemilik cerita mereka; teknologi hanya berfungsi sebagai jembatan dokumentasi dan ruang dialog lintas bahasa.',
      },
      {
        title: 'Model Terbuka untuk Komunitas Lain',
        body: 'Pendekatan arsip digital sederhana ini dirancang agar dapat diadaptasi oleh kelompok perajin dan UMKM akar rumput lainnya di Indonesia.',
      },
    ],
  },
  support: {
    eyebrow: 'Dukungan & Kolaborasi',
    title: 'Menuju Pengakuan Ekologis dan Nilai yang Adil.',
    intro: 'Uyah-Uku membuka ruang kolaborasi lintas disiplin bagi peneliti kelautan, kurator budaya, dan pemerhati keberlanjutan pesisir.',
    sections: [
      {
        title: 'Kolaborasi Riset & Pertukaran Pengetahuan',
        body: 'Menghubungkan ilmuwan kelautan, seniman, dan praktisi kebijakan untuk memikirkan solusi praktis bagi ketahanan komunitas garam tradisional.',
      },
      {
        title: 'Mendukung Visibilitas Produsen Skala Kecil',
        body: 'Membantu memperluas pengakuan terhadap nilai ekologis dan budaya garam laut murni agar tidak tersisih oleh standar industri semata.',
      },
    ],
  },
  contact: {
    eyebrow: 'Kontak',
    title: 'Terhubung dengan Inisiator Uyah-Uku.',
    intro: 'Tertarik berdiskusi mengenai arsip pesisir Bali, pertukaran residensi, atau kolaborasi dokumentasi komunitas? Silakan kirim pesan melalui formulir di bawah ini.',
    sections: [
      {
        title: 'Tentang Inisiatif Ini',
        body: 'Dikembangkan secara mandiri oleh Metha E. Madethen (Indonesia) sebagai bagian dari proyek Code, Community & The Sea.',
      },
    ],
  },
};
