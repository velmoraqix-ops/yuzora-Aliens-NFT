import { defineArticle } from '../types';

export const apaItuWeb3 = defineArticle({
  id: 'w3-fund-001',
  slug: 'apa-itu-web3',
  title: 'Apa Itu Web3?',
  description: 'Web3 adalah visi generasi internet berikutnya yang lebih terdesentralisasi, di mana pengguna memiliki kendali atas data dan aset mereka.',
  category: 'web3-ecosystem',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['web3', 'decentralized', 'internet'],
  keywords: ['web3', 'web 3.0', 'internet terdesentralisasi', 'blockchain'],
  content: [
    { type: 'paragraph', text: 'Internet telah berevolusi. Dari halaman statis (Web1), ke media sosial terpusat (Web2), kini menuju Web3 yang berfokus pada kepemilikan pengguna.' },
    { type: 'heading', level: 3, text: 'Evolusi Web', id: 'evolusi' },
    { type: 'list', items: [
      'Web1 (1990-an): Read-only. Hanya membaca informasi.',
      'Web2 (2000-an-sekarang): Read-write. Kita bisa buat konten, tapi data dimiliki platform (Facebook, Google).',
      'Web3: Read-write-own. Kita bisa membuat konten dan benar-benar memiliki aset/data kita.'
    ]},
    { type: 'heading', level: 3, text: 'Prinsip Utama Web3', id: 'prinsip' },
    { type: 'paragraph', text: 'Web3 dibangun di atas blockchain. Artinya, kepemilikan tidak bergantung pada akun perusahaan, melainkan pada wallet kripto Anda. Tidak ada satu perusahaan yang bisa memblokir akses Anda ke aset Anda sendiri.' },
    { type: 'note', title: 'Catatan', text: 'Web3 masih dalam tahap pengembangan. Tidak semua aplikasi Web3 saat ini sepenuhnya terdesentralisasi.' },
  ],
  keyTakeaways: [
    'Web3 adalah internet yang berfokus pada kepemilikan (ownership).',
    'Blockchain adalah tulang punggung teknologi Web3.',
    'Pengguna mengontrol data melalui wallet, bukan akun platform.',
    'Web3 masih berkembang dan belum sempurna.'
  ],
  references: [
    { title: 'What is Web3?', url: 'https://ethereum.org/en/web3/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['web2-vs-web3', 'apa-itu-dapp'],
  previousArticle: 'nft-metadata-dan-penyimpanan-digital',
  nextArticle: 'web2-vs-web3',
});
