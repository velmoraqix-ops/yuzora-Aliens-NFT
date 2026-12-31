import { defineArticle } from '../types';

export const apaItuCryptoWallet = defineArticle({
  id: 'cw-fund-001',
  slug: 'apa-itu-crypto-wallet',
  title: 'Apa Itu Crypto Wallet?',
  description: 'Crypto wallet adalah alat untuk mengelola kunci kriptografi Anda, memungkinkan Anda menerima, menyimpan, dan mengirim aset digital.',
  category: 'crypto-wallet',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['wallet', 'crypto', 'private-key'],
  keywords: ['crypto wallet', 'wallet kripto', 'custodial', 'non-custodial'],
  content: [
    { type: 'paragraph', text: 'Jika Anda ingin memiliki cryptocurrency atau NFT, Anda membutuhkan crypto wallet. Namun, istilah "dompet" ini sedikit menyesatkan. Wallet bukan tempat menyimpan koin secara fisik.' },
    { type: 'heading', level: 3, text: 'Definisi yang Benar', id: 'definisi' },
    { type: 'paragraph', text: 'Crypto wallet adalah aplikasi atau perangkat yang menyimpan kunci privat (private key) Anda. Kunci privat ini adalah bukti kepemilikan yang memberi Anda akses untuk mengendalikan aset di blockchain. Aset Anda sebenarnya selalu ada di blockchain, bukan di dalam wallet.' },
    { type: 'heading', level: 3, text: 'Fungsi Utama', id: 'fungsi' },
    { type: 'list', items: [
      'Menyimpan kunci privat dengan aman.',
      'Mengirim dan menerima aset kripto.',
      'Berinteraksi dengan aplikasi Web3 (dApp).',
      'Menandatangani transaksi digital.'
    ]},
    { type: 'heading', level: 3, text: 'Custodial vs Non-Custodial', id: 'custodial' },
    { type: 'paragraph', text: 'Custodial wallet (seperti wallet di exchange) berarti pihak ketiga menyimpan kunci Anda. Non-custodial wallet (seperti MetaMask, Ledger) berarti hanya Anda yang memegang kunci. Prinsip penting di Web3: "Not your keys, not your crypto."' },
  ],
  keyTakeaways: [
    'Wallet menyimpan kunci, bukan koin itu sendiri.',
    'Private key adalah bukti kepemilikan mutlak.',
    'Non-custodial wallet memberi Anda kendali penuh.',
    'Jangan pernah menyerahkan kunci privat kepada siapa pun.'
  ],
  references: [
    { title: 'What is a crypto wallet?', url: 'https://ethereum.org/en/wallets/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['public-key-private-key-dan-seed-phrase', 'jenis-jenis-crypto-wallet'],
  previousArticle: 'network-gas-fee-dan-layer-2',
  nextArticle: 'public-key-private-key-dan-seed-phrase',
});
