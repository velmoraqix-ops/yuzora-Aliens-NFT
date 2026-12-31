import { defineArticle } from '../types';

export const web2VsWeb3 = defineArticle({
  id: 'w3-fund-002',
  slug: 'web2-vs-web3',
  title: 'Web2 vs Web3',
  description: 'Perbandingan langsung antara internet yang kita gunakan sekarang (Web2) dan masa depan internet (Web3).',
  category: 'web3-ecosystem',
  level: 'intermediate',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['web2', 'web3', 'comparison'],
  keywords: ['perbedaan web2 web3', 'centralized vs decentralized'],
  content: [
    { type: 'paragraph', text: 'Apa bedanya login pakai Google dengan login pakai Wallet? Perbedaan inilah yang membedakan Web2 dan Web3.' },
    { type: 'heading', level: 3, text: 'Tabel Perbandingan', id: 'tabel' },
    { type: 'table', headers: ['Fitur', 'Web2', 'Web3'], rows: [
      ['Kepemilikan Data', 'Milik perusahaan platform', 'Milik pengguna (wallet)'],
      ['Login', 'Email / Social Media', 'Crypto Wallet'],
      ['Pembayaran', 'Bank / Payment Gateway', 'Cryptocurrency'],
      ['Kontrol', 'Terpusat (Centralized)', 'Terdesentralisasi'],
      ['Contoh', 'Instagram, YouTube', 'Uniswap, OpenSea']
    ]},
    { type: 'heading', level: 3, text: 'Kelebihan dan Kekurangan', id: 'pro-kontra' },
    { type: 'paragraph', text: 'Web2 lebih mudah digunakan dan cepat. Web3 memberikan kebebasan dan kepemilikan penuh, tetapi saat ini masih lebih rumit bagi pemula dan tanggung jawab keamanan ada di tangan sendiri.' },
  ],
  keyTakeaways: [
    'Web2 = platform mengontrol data Anda.',
    'Web3 = Anda mengontrol data dan aset Anda sendiri.',
    'Web3 menukar kemudahan dengan kepemilikan dan kedaulatan.',
    'Keduanya akan kemungkinan besar berjalan berdampingan.'
  ],
  references: [
    { title: 'Web2 vs Web3', url: 'https://ethereum.org/en/web3/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-web3', 'apa-itu-dapp'],
  previousArticle: 'apa-itu-web3',
  nextArticle: 'apa-itu-dapp',
});
