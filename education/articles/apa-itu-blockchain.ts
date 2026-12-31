import { defineArticle } from '../types';

export const apaItuBlockchain = defineArticle({
  id: 'bc-fund-001',
  slug: 'apa-itu-blockchain',
  title: 'Apa Itu Blockchain?',
  description: 'Blockchain adalah buku besar digital yang terdistribusi, aman, dan transparan, menjadi fondasi utama teknologi cryptocurrency dan Web3.',
  category: 'blockchain-fundamentals',
  level: 'beginner',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['blockchain', 'distributed-ledger', 'web3'],
  keywords: ['blockchain', 'distributed ledger', 'decentralized', 'block', 'chain'],
  content: [
    { type: 'paragraph', text: 'Blockchain sering disebut sebagai teknologi yang akan mengubah internet. Namun, bagi kebanyakan orang, istilah ini masih terdengar abstrak. Secara sederhana, blockchain adalah cara baru untuk mencatat informasi.' },
    { type: 'heading', level: 3, text: 'Definisi Blockchain', id: 'definisi' },
    { type: 'paragraph', text: 'Blockchain adalah buku besar digital (ledger) yang didistribusikan ke seluruh jaringan komputer. Berbeda dengan database biasa yang dikelola oleh satu pihak (seperti bank atau perusahaan), blockchain dikelola oleh ribuan komputer (node) secara bersamaan.' },
    { type: 'heading', level: 3, text: 'Mengapa Disebut "Block" dan "Chain"?', id: 'block-chain' },
    { type: 'paragraph', text: 'Data di blockchain disimpan dalam kelompok-kelompok yang disebut "block" (blok). Setiap blok berisi sekumpulan transaksi. Ketika sebuah blok penuh, blok tersebut disegel dan dihubungkan dengan blok sebelumnya, membentuk rangkaian (chain) kronologis. Inilah asal nama blockchain.' },
    { type: 'heading', level: 3, text: 'Karakteristik Utama', id: 'karakteristik' },
    { type: 'list', items: [
      'Terdesentralisasi: Tidak ada satu pihak yang mengontrol penuh.',
      'Transparan: Semua orang bisa melihat riwayat transaksi (di blockchain publik).',
      'Immutable: Data yang sudah dicatat sangat sulit untuk diubah atau dihapus.',
      'Aman: Menggunakan kriptografi untuk melindungi data.'
    ]},
    { type: 'heading', level: 3, text: 'Manfaat bagi Pengguna', id: 'manfaat' },
    { type: 'paragraph', text: 'Blockchain menghilangkan kebutuhan akan "perantara" terpercaya. Anda tidak perlu bank untuk mengirim uang, atau notaris untuk memverifikasi kepemilikan. Sistemnya sendiri yang menjamin kepercayaan melalui matematika dan konsensus jaringan.' },
  ],
  keyTakeaways: [
    'Blockchain adalah buku besar digital yang terdistribusi.',
    'Data disimpan dalam blok yang saling terhubung secara kronologis.',
    'Sifat utamanya: terdesentralisasi, transparan, dan sulit diubah.',
    'Menghilangkan kebutuhan perantara dalam transaksi digital.',
  ],
  references: [
    { title: 'Blockchain Technology Explained', url: 'https://ethereum.org/en/developers/docs/intro-to-ethereum/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['bagaimana-cara-kerja-blockchain', 'apa-itu-smart-contract'],
  previousArticle: 'kepemilikan-nft-dan-hak-cipta',
  nextArticle: 'bagaimana-cara-kerja-blockchain',
});
