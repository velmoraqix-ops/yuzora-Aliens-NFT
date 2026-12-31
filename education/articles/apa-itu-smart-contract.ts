import { defineArticle } from '../types';

export const apaItuSmartContract = defineArticle({
  id: 'bc-fund-003',
  slug: 'apa-itu-smart-contract',
  title: 'Apa Itu Smart Contract?',
  description: 'Smart contract adalah program otomatis yang berjalan di blockchain untuk mengeksekusi kesepakatan secara transparan dan tidur memerlukan.',
  category: 'blockchain-fundamentals',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['smart-contract', 'EVM', 'Ethereum', 'automated'],
  keywords: ['smart contract', 'contract', 'automated agreement', 'Ethereum'],
  content: [
    { type: 'paragraph', text: 'Bayangkan kontrak biasa di dunia nyata, tetapi kini bisa dieksekusi otomatis oleh komputer. Itulah smart contract, sebuah program kode yang berisi logika bisnis yang mengeksekusi tindakan ketika syaratnya terpenuhi.' },
    { type: 'heading', level: 3, text: 'Apa yang Diatur?', id: 'apa-yang-diatur' },
    { type: 'paragraph', text: 'Smart contract dapat mengatur hampir segalanya di ekosistem Web3: dari penjualan NFT, pembagian uang, hingga akses ke layanan. Ketika syarat tertentu terpenuhi (misalnya pembayaran diterima), kontrak secara otomatis mengeksekusi apa yang ditentukan.' },
    { type: 'heading', level: 3, text: 'Contoh Penggunaan', id: 'contoh' },
    { type: 'paragraph', text: 'Saingan DeFi (DeFi = Decentralized Finance) menggunakan smart contract untuk pertukaran mata uang kripto tanpa bank. NFT marketplace menggunakannya untuk menerima pembayaran dan mengirimkan token secara otomatis. Di dunia game, smart contract mengatur kepemilikan item dan upgrade karakter.' },
    { type: 'heading', level: 3, text: 'Cara Kerja', id: 'cara-kerja' },
    { type: 'paragraph', text: 'Setiap smart contract adalah kode yang dikompilasi menjadi bytecode dan dikdeploy ke blockchain. Setiap kali ada fungsi dipanggil, node jaringan akan memvalidasi eksekusinya secara konsensus. Ini menjamin bahwa semua yang melihat kontrak akan melihat hasil yang sama.' },
    { type: 'note', title: 'Catatan Penting', text: 'Smart contract bersifat tak dapat diubah (immutable) setelah dideploy. Kesalahan dalam kode tidak memperbaikinya, hanya bisa menunggu atau menggunakan kontrak baru.' },
  ],
  keyTakeaways: [
    'Smart contract adalah program otomatis di blockchain yang mengeksekusi logika.',
    'Tidak memerlukan pihak ketiga untuk memantau atau menegosiasikan.',
    'Digunakan dalam DeFi, NFT marketplace, gaming, dan keuangan devisa.',
    'Bersifat transparan dan tidak dapat diubah sejak dideploy.',
  ],
  references: [
    { title: 'Ethereum Smart Contracts', url: 'https://ethereum.org/en/developers/docs/smart-contracts/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-blockchain', 'network-gas-fee-dan-layer-2'],
  previousArticle: 'bagaimana-cara-kerja-blockchain',
  nextArticle: 'network-gas-fee-dan-layer-2',
});
