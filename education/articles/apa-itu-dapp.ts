import { defineArticle } from '../types';

export const apaItuDapp = defineArticle({
  id: 'w3-fund-003',
  slug: 'apa-itu-dapp',
  title: 'Apa Itu dApp ( decentralized Application)?',
  description: 'dApp adalah aplikasi yang berjalan di blockchain dengan tidak sedikit pun server pusat yang mengendalikannya.',
  category: 'web3-ecosystem',
  level: 'intermediate',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['dApp', 'decentralized app'],
  keywords: ['dApp', 'decentralized application', 'aplikasi terdesentralisasi'],
  content: [
    { type: 'paragraph', text: 'dApp atau Decentralized Application adalah aplikasi yang berjalan di jaringan blockchain dan tidak tergantung pada satu pihak untuk berfungsi.' },
    { type: 'heading', level: 3, text: 'Ciri Utama dApp', id: 'ciri' },
    { type: 'list', items: [
      'Tidak ada server sentral yang mengendalikan.',
      'Semua logika dijalankan oleh smart contract.',
      'Data dapat diakses publik.',
      'Biasanya menggunakan token sebagai cara bayar.'
    ]},
    { type: 'heading', level: 3, text: 'Contoh dApp', id: 'contoh' },
    { type: 'list', items: [
      'Uniswap (pertukaran kripto tanpa pasar).',
      'Aave (pinjaman dan layanan keuangan devisa).',
      'OpenSea (pasar jual beli NFT).',
      'Augur (pasaran untuk prediksi acara).'
    ]},
    { type: 'heading', level: 3, text: 'Bagaimana Mengakses dApp', id: 'akses' },
    { type: 'paragraph', text: 'Anda tidak perlu mengunduh software besar. cukup buka situsnya melalui browser dengan ekstensi seperti MetaMask, lalu hubungkan wallet Anda. Transaksi akan otomatis menggunakan koneksi langsung ke blockchain.' },
  ],
  keyTakeaways: [
    'dApp = aplikasi yang tidak tergantung pada satu entitas.',
    'Semua logika dijalankan oleh smart contract.',
    'Data dan proses transparan sekaligus tidak dapat diubah.'
  ],
  references: [
    { title: 'What is a dApp?', url: 'https://ethereum.org/en/developers/docs/dapps/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-web3', 'network-gas-fee-dan-layer-2'],
  previousArticle: 'web2-vs-web3',
  nextArticle: 'dao-dan-community-governance',
});
