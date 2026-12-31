import { defineArticle } from '../types';

export const networkGasFeeDanLayer2 = defineArticle({
  id: 'bc-fund-004',
  slug: 'network-gas-fee-dan-layer-2',
  title: 'Network, Gas Fee, dan Layer 2',
  description: 'Mempelajari berbagai jenis blockchain, cara kerja fee transaksi, serta solusi Layer 2 untuk mempercepat dan menurunkan biaya.',
  category: 'blockchain-fundamentals',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['network', 'gas fee', 'Layer 2', 'scalability'],
  keywords: ['network blockchain', 'gas fee', 'Layer 2', 'scalability', 'Bitcoin', 'Ethereum'],
  content: [
    { type: 'paragraph', text: 'Setiap kali Anda melakukan transaksi di blockchain, Anda harus membayar biaya. Biaya ini disebut fee (gas). Namun, bukan semua blockchain bekerja sama, dan fee bisa sangat mahal tergantung jaringan yang digunakan.' },
    { type: 'heading', level: 3, text: 'Jenis-Jenis Network Utama', id: 'jenis-network' },
    { type: 'paragraph', text: 'Blockchain populer saat ini meliputi: Ethereum (teraman dan paling aman namun mahal fee), Bitcoin (sederhana, fokus pada nilai), Solana (cepat dan murah), Polygon (layer di atas Ethereum), dan Binance Smart Chain (biasanya murah). Setiap jaringan memiliki karakteristik tersendiri.' },
    { type: 'heading', level: 3, text: 'Apa Itu Gas Fee?', id: 'apa-gas' },
    { type: 'paragraph', text: 'Gas fee adalah biaya komputasi yang dibayarkan oleh pengguna untuk menjalankan transaksi atau smart contract di blockchain. Bayaran ini mengompensasi node komputer yang memvalidasi transaksi. Semakin kompleks operasi (misal: menggabungkan banyak data), semakin besar fee yang harus dibayar.' },
    { type: 'heading', level: 3, text: 'Faktor yang Memengaruhi Biaya', id: 'faktor-biaya' },
    { type: 'list', items: [
      'Kemacetan jaringan (seperti jam sibuk pada jalan).',
      'Kompleksitas transaksi (semakin banyak proses, semakin mahal).',
      'Jaringan mana yang digunakan (Ethereum biasanya mahal, Polygon murah).'
    ]},
    { type: 'heading', level: 3, text: 'Solusi Layer 2', id: 'layer-2' },
    { type: 'paragraph', text: 'Layer 2 adalah jaringan tambahan yang "dibangun di atas" blockchain utama (Layer 1). Tujuannya adalah memproses transaksi di luar jaringan utama, lalu menyimpulkan hasilnya kembali. Contoh Layer 2 populer meliputi Arbitrum, Optimism, dan zkSync. Transaksi di Layer 2 lebih cepat dan biayanya hanya sebagian kecil dibandingkan Langsung di Ethereum.' },
  ],
  keyTakeaways: [
    'Berbeda blockchain memiliki karakteristik dan fee yang berbeda.',
    'Gas fee adalah biaya komputasi untuk memvalidasi transaksi.',
    'Layer 2 adalah solusi untuk mempercepat transaksi dan menurunkan biaya.',
    'Membayar fee mendukung keamanan jaringan.'
  ],
  references: [
    { title: 'Ethereum Gas', url: 'https://ethereum.org/en/gas/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-blockchain', 'apa-itu-smart-contract'],
  previousArticle: 'bagaimana-cara-kerja-blockchain',
  nextArticle: 'apa-itu-crypto-wallet',
});
