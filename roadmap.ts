export interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  description: string;
  items: string[];
}

export interface RoadmapContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  phases: RoadmapPhase[];
  closingTitle: string;
  closingDescription: string;
  disclaimer: string;
  cta: { label: string; href: string };
}

export const roadmapContent: RoadmapContent = {
  eyebrow: 'NFT PROJECT',
  title: 'ROADMAP 2027',
  subtitle: 'A Creative Project. A Growing Community. A Bigger Universe.',
  phases: [
    {
      id: 'foundation',
      phase: 'PHASE 1',
      title: 'FOUNDATION',
      description: 'Membangun Pondasi Proyek',
      items: [
        'Mengembangkan konsep dan identitas karakter utama.',
        'Menentukan cerita dan dunia karakter.',
        'Membangun identitas visual proyek.',
        'Mempersiapkan arah pengembangan jangka panjang.',
      ],
    },
    {
      id: 'introduction',
      phase: 'PHASE 2',
      title: 'INTRODUCTION',
      description: 'Memperkenalkan Proyek ke Publik',
      items: [
        'Memperkenalkan karakter kepada publik.',
        'Mulai membagikan cerita dan perkembangan proyek.',
        'Membangun kehadiran di media sosial.',
        'Mengumpulkan respons dan masukan dari audiens.',
      ],
    },
    {
      id: 'community',
      phase: 'PHASE 3',
      title: 'COMMUNITY',
      description: 'Membangun Komunitas',
      items: [
        'Membuka ruang bagi para penggemar.',
        'Mengembangkan interaksi dan aktivitas komunitas.',
        'Mengadakan kegiatan kreatif bersama.',
        'Melibatkan komunitas dalam perjalanan proyek.',
      ],
    },
    {
      id: 'development',
      phase: 'PHASE 4',
      title: 'DEVELOPMENT',
      description: 'Pengembangan Proyek',
      items: [
        'Mengembangkan karakter dan dunia cerita.',
        'Mengeksplorasi berbagai karya dan produk digital.',
        'Membuka peluang kolaborasi.',
        'Mempersiapkan kemungkinan pengembangan NFT.',
      ],
    },
    {
      id: 'expansion',
      phase: 'PHASE 5',
      title: 'EXPANSION',
      description: 'Memperluas Jangkauan',
      items: [
        'Memperluas jangkauan komunitas.',
        'Mengembangkan kerja sama dengan kreator dan proyek lain.',
        'Mengeksplorasi peluang di ekosistem Web3.',
        'Memperkenalkan pengalaman baru bagi komunitas.',
      ],
    },
    {
      id: 'future-ecosystem',
      phase: 'PHASE 6',
      title: 'FUTURE ECOSYSTEM',
      description: 'Membangun Ekosistem Jangka Panjang',
      items: [
        'Mengembangkan ekosistem proyek secara bertahap.',
        'Mengeksplorasi peluang kolaborasi online dan offline.',
        'Memperluas hubungan dengan komunitas kreatif.',
        'Membangun fondasi untuk pertumbuhan jangka panjang.',
      ],
    },
  ],
  closingTitle: 'THE JOURNEY STARTS IN 2027.',
  closingDescription: 'This is only the beginning. More details will be revealed as the project grows.',
  disclaimer:
    'Roadmap ini merupakan rencana awal dan dapat berkembang mengikuti proses, kebutuhan, serta kondisi proyek.',
  cta: { label: 'Gabung Komunitas', href: '/komunitas' },
};
