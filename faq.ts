export interface FaqItem {
  question: string;
  answer: string;
}

export const faqContent = {
  hero: {
    eyebrow: 'FAQ',
    title: 'Pertanyaan yang Sering Muncul',
    description: 'Temukan jawaban atas pertanyaan umum seputar Yuzora AI dan edukasi Web3.',
  },
  items: [
    {
      question: 'Apa Itu Yuzora AI?',
      answer:
        'Yuzora AI adalah komunitas publik yang berfokus pada edukasi dan eksplorasi NFT, blockchain, cryptocurrency, dan teknologi Web3 dengan pendekatan yang mudah dipahami.',
    },
    {
      question: 'Apakah Yuzora AI Merupakan NFT Collection?',
      answer:
        'Tidak. Yuzora AI dipersembahkan sebagai komunitas dan platform informasi publik yang berfokus pada edukasi NFT dan Web3. Informasi mengenai pengembangan NFT collection, apabila ada, akan disampaikan melalui kanal resmi.',
    },
    {
      question: 'Apa Itu NFT?',
      answer:
        'NFT (Non-Fungible Token) adalah token non-fungibel yang memiliki identitas unik dan tidak dapat digantikan dengan satuan lain. Berbeda dengan kripto seperti Bitcoin, setiap NFT memiliki properti unik yang membuatnya berbeda.',
    },
    {
      question: 'Apakah NFT Sama dengan Cryptocurrency?',
      answer:
        'Tidak. NFT adalah aset non-fungible yang memiliki identitas unik, sementara cryptocurrency seperti Bitcoin atau Ethereum adalah aset fungible yang nilainya satunya-satuannya sama.',
    },
    {
      question: 'Apakah Saya Harus Memiliki NFT untuk Mengunjungi Website?',
      answer:
        'Tidak. Website Yuzora AI adalah platform publik yang dapat diakses oleh siapa saja tanpa perlu memiliki akun NFT atau melakukan autentikasi.',
    },
    {
      question: 'Apakah Saya Perlu Memiliki Crypto Wallet untuk Belajar NFT?',
      answer:
        'Tidak. Materi edukasi di website Yuzora AI dirancang untuk dipahami tanpa perlu memiliki wallet kripto. Wallet diperlukan saat ingin bertransaksi atau memiliki aset digital.',
    },
    {
      question: 'Apakah Semua NFT Memiliki Nilai Tinggi?',
      answer:
        'Tidak. Nilai NFT dipengaruhi banyak faktor termasuk rarity, utilitas, permintaan pasar, likuiditas, dan reputasi proyek. Rarity tinggi tidak menjamin harga tinggi atau likuiditas yang baik.',
    },
    {
      question: 'Apakah Membeli NFT Berarti Memiliki Hak Cipta?',
      answer:
        'Tidak. Kepemilikan token NFT tidak secara otomatis memberikan hak cipta atas underlying file atau karya. Hak penggunaan tergantung lisensi yang diberikan proyek pembuat NFT.',
    },
    {
      question: 'Bagaimana Cara Bergabung dengan Yuzora AI?',
      answer:
        'Kamu bisa mengikuti kanal resmi Yuzora AI yang sudah aktif melalui halaman Komunitas. Saat ini kanal resmi yang tersedia adalah Instagram (@yuzoraaliens) dan TikTok (@yuzoraaliens.idn). Kanal lain akan dicantumkan hanya jika sudah resmi tersedia.',
    },
    {
      question: 'Apakah Seluruh Materi Edukasi Gratis?',
      answer:
        'Ya. Seluruh artikel dan materi edukasi yang disediakan di website Yuzora AI dapat diakses secara gratis oleh siapa saja tanpa proses registrasi atau login.',
    },
    {
      question: 'Apakah Yuzora AI Memberikan Rekomendasi Investasi?',
      answer:
        'Tidak. Yuzora AI murni sebagai wadah edukasi dan informasi teknologi. Kami tidak memberikan saran finansial, rekomendasi koin, ataupun janji keuntungan investasi.',
    },
    {
      question: 'Di Mana Saya Bisa Melihat Roadmap Yuzora AI?',
      answer:
        'Roadmap 2027 Yuzora AI sudah tersedia di halaman Roadmap. Roadmap tersebut berisi arah pengembangan proyek secara bertahap dan dapat berkembang mengikuti proses, kebutuhan, serta kondisi proyek.',
    },
    {
      question: 'Bagaimana Cara Menjaga Keamanan Crypto Wallet?',
      answer:
        'Waspadai phishing, jangan pernah berikan seed phrase atau private key kepada siapa pun, periksa URL dan detail transaksi sebelum menandatangani, gunakan hardware wallet untuk aset bernilai besar, pisahkan wallet transaksi dan simpanan, serta rutin cabut izin (approval) yang tidak dipakai.',
    },
    {
      question: 'Di Mana Saya Bisa Mulai Belajar NFT?',
      answer:
        'Kamu dapat memulai dari pusat edukasi Yuzora AI di website ini, di mana 29 artikel lengkap tersedia secara gratis dari konsep dasar hingga topik lanjutan, diatur berdasarkan kategori dan level pembelajaran.',
    },
    {
      question: 'Apakah Website Yuzora AI Meminta Seed Phrase atau Private Key?',
      answer:
        'Tidak. Website edukasi Yuzora AI tidak membutuhkan seed phrase, private key, ataupun akses wallet pengunjung. Seluruh konten bersifat informatif dan publik.',
    },
  ] as FaqItem[],
} as const;
