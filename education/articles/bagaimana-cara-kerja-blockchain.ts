import { defineArticle } from '../types';

export const bagaimanaCaraKerjaBlockchain = defineArticle({
  id: 'bc-fund-002',
  slug: 'bagaimana-cara-kerja-blockchain',
  title: 'Bagaimana Cara Kerja Blockchain?',
  description: 'Memahami mekanisme teknis di balik blockchain, mulai dari hashing, node, hingga proses konsensus yang menjaga keamanan jaringan.',
  category: 'blockchain-fundamentals',
  level: 'intermediate',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['blockchain', 'hashing', 'consensus', 'node'],
  keywords: ['cara kerja blockchain', 'hash', 'node', 'consensus mechanism', 'proof of stake'],
  content: [
    { type: 'paragraph', text: 'Bagaimana mungkin ribuan komputer di seluruh dunia bisa sepakat tentang satu data yang sama tanpa ada bos? Jawabannya ada pada kombinasi kriptografi dan mekanisme konsensus.' },
    { type: 'heading', level: 3, text: 'Hash: Sidik Jari Digital', id: 'hash' },
    { type: 'paragraph', text: 'Setiap blok memiliki "hash", yaitu kode unik seperti sidik jari. Hash dibuat berdasarkan isi blok tersebut. Jika ada satu huruf saja yang diubah di dalam blok, hash-nya akan berubah total. Karena setiap blok juga menyimpan hash blok sebelumnya, mengubah satu blok akan merusak seluruh rantai setelahnya.' },
    { type: 'heading', level: 3, text: 'Node dan Jaringan', id: 'node' },
    { type: 'paragraph', text: 'Node adalah komputer yang menjalankan software blockchain dan menyimpan salinan lengkap dari ledger. Node-node ini saling berkomunikasi untuk memastikan semua orang memiliki data yang sama. Semakin banyak node, semakin aman jaringannya.' },
    { type: 'heading', level: 3, text: 'Mekanisme Konsensus', id: 'konsensus' },
    { type: 'paragraph', text: 'Untuk menambahkan blok baru, jaringan harus sepakat bahwa transaksi tersebut valid. Proses ini disebut konsensus. Dua metode paling populer adalah Proof of Work (PoW), yang menggunakan daya komputasi (seperti Bitcoin), dan Proof of Stake (PoS), yang menggunakan aset yang dikunci (staking) seperti Ethereum saat ini.' },
    { type: 'heading', level: 3, text: 'Alur Transaksi', id: 'alur-transaksi' },
    { type: 'list', ordered: true, items: [
      'Seseorang meminta transaksi (misal: kirim crypto).',
      'Transaksi disiarkan ke jaringan node.',
      'Node memvalidasi transaksi.',
      'Transaksi digabungkan ke dalam blok baru.',
      'Blok baru ditambahkan ke chain yang sudah ada.',
      'Transaksi selesai dan tercatat permanen.'
    ]},
  ],
  keyTakeaways: [
    'Hash berfungsi sebagai sidik jari digital yang mengamankan integritas blok.',
    'Node adalah komputer yang memvalidasi dan menyimpan data blockchain.',
    'Konsensus (PoW/PoS) memastikan semua node sepakat pada satu kebenaran.',
    'Transaksi yang sudah masuk blockchain bersifat permanen (immutable).',
  ],
  references: [
    { title: 'How does a blockchain work', url: 'https://ethereum.org/en/developers/docs/intro-to-ethereum/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-blockchain', 'network-gas-fee-dan-layer-2'],
  previousArticle: 'apa-itu-blockchain',
  nextArticle: 'apa-itu-smart-contract',
});
