export const homeContent = {
  hero: {
    eyebrow: 'Komunitas Edukasi Web3',
    title: 'Jelajahi Dunia NFT dan Web3 Bersama Yuzora AI.',
    subtitle:
      'Ruang untuk mengenal NFT, memahami teknologi blockchain, dan mengeksplorasi perkembangan ekosistem Web3 melalui edukasi dan komunitas.',
    primaryCta: { label: 'Mulai Belajar', href: '/edukasi' },
    secondaryCta: { label: 'Kenali Yuzora AI', href: '/tentang' },
  },
  intro: {
    eyebrow: 'Pengenalan',
    title: 'Apa Itu Yuzora AI?',
    description:
      'Yuzora AI merupakan komunitas yang berfokus pada eksplorasi dan edukasi mengenai NFT, blockchain, cryptocurrency, dan teknologi Web3. Melalui informasi yang mudah dipahami, Yuzora AI ingin menjadi ruang bagi siapa pun yang tertarik untuk mengenal dan mempelajari perkembangan ekosistem digital.',
    cta: { label: 'Kenali Yuzora AI', href: '/tentang' },
  },
  explore: {
    eyebrow: 'Fokus Kami',
    title: 'Apa yang Kami Eksplorasi',
    description:
      'Empat bidang utama yang menjadi fondasi pembelajaran di Yuzora AI.',
    items: [
      {
        id: 'nft',
        title: 'NFT',
        description:
          'Mengenal aset digital unik, kepemilikan digital, dan berbagai kemungkinan penggunaannya.',
        href: '/edukasi?category=nft-fundamentals',
        icon: 'nft',
      },
      {
        id: 'blockchain',
        title: 'Blockchain',
        description:
          'Memahami teknologi yang menjadi fondasi berbagai aplikasi Web3.',
        href: '/edukasi?category=blockchain-fundamentals',
        icon: 'chain',
      },
      {
        id: 'crypto',
        title: 'Cryptocurrency',
        description:
          'Mempelajari aset kripto, wallet, transaksi, dan ekosistemnya.',
        href: '/edukasi?category=crypto-wallet',
        icon: 'coin',
      },
      {
        id: 'web3',
        title: 'Web3',
        description:
          'Mengeksplorasi konsep internet terdesentralisasi dan aplikasi berbasis blockchain.',
        href: '/edukasi?category=web3-ecosystem',
        icon: 'web3',
      },
    ],
  },
  educationPreview: {
    eyebrow: 'Edukasi',
    title: 'Mulai Perjalanan Belajarmu.',
    description:
      'Pelajari konsep NFT dan Web3 dari dasar hingga pembahasan yang lebih mendalam.',
    cta: { label: 'Jelajahi Semua Edukasi', href: '/edukasi' },
  },
  why: {
    eyebrow: 'Prinsip Belajar',
    title: 'Mengapa Belajar Bersama Yuzora AI',
    description:
      'Pendekatan yang kami pegang dalam menyusun materi dan ruang belajar.',
    items: [
      {
        title: 'Pembelajaran dari dasar',
        description: 'Materi disusun bertahap agar pemula bisa mengikuti dengan nyaman.',
      },
      {
        title: 'Penjelasan yang mudah dipahami',
        description: 'Istilah teknis dijelaskan dengan bahasa yang jelas dan langsung.',
      },
      {
        title: 'Informasi yang objektif',
        description: 'Fokus pada pemahaman konsep, bukan sensasi atau klaim berlebihan.',
      },
      {
        title: 'Mengenal manfaat dan risiko',
        description: 'Setiap topik melihat dua sisi agar keputusan lebih sadar.',
      },
      {
        title: 'Memahami teknologi sebelum menggunakannya',
        description: 'Pahami cara kerja dan konteksnya sebelum terjun lebih jauh.',
      },
      {
        title: 'Belajar secara bertahap',
        description: 'Level pembelajaran membantu memilih titik mulai yang sesuai.',
      },
    ],
  },
  roadmapPreview: {
    eyebrow: 'Roadmap',
    title: 'NFT Project - Roadmap 2027',
    description:
      'A Creative Project. A Growing Community. A Bigger Universe. Enam fase perjalanan Yuzora dari fondasi hingga ekosistem jangka panjang.',
    cta: { label: 'Lihat Roadmap', href: '/roadmap' },
  },
  communityCta: {
    eyebrow: 'Komunitas',
    title: 'Jelajahi dan Berkembang Bersama.',
    description:
      'Ikuti perjalanan Yuzora Aliens dan temukan berbagai karya, cerita, serta perkembangan proyek melalui kanal media sosial resmi kami.',
    cta: { label: 'Gabung Komunitas', href: '/komunitas' },
  },
  faqPreview: {
    eyebrow: 'FAQ',
    title: 'Pertanyaan yang Sering Muncul',
    description: 'Jawaban singkat untuk membantu kamu mulai mengenal Yuzora AI.',
    cta: { label: 'Lihat Semua FAQ', href: '/faq' },
  },
} as const;
