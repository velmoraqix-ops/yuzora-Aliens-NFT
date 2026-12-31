import { defineArticle } from '../types';

export const jenisJenisCryptoWallet = defineArticle({
  id: 'cw-fund-003',
  slug: 'jenis-jenis-crypto-wallet',
  title: 'Jenis-Jenis Crypto Wallet',
  description: 'Mengenal perbedaan antara hot wallet, cold wallet, dan pilihan mana yang paling sesuai untuk kebutuhan Anda.',
  category: 'crypto-wallet',
  level: 'intermediate',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['hot-wallet', 'cold-wallet', 'hardware-wallet'],
  keywords: ['jenis wallet', 'hot wallet', 'cold wallet', 'MetaMask', 'hardware wallet'],
  content: [
    { type: 'paragraph', text: 'Tidak semua wallet diciptakan sama. Memilih jenis wallet yang tepat bergantung pada seberapa sering Anda bertransaksi dan berapa banyak aset yang Anda miliki.' },
    { type: 'heading', level: 3, text: 'Hot Wallet (Dompet Panas)', id: 'hot-wallet' },
    { type: 'paragraph', text: 'Hot wallet adalah wallet yang terhubung ke internet (contoh: MetaMask, Trust Wallet, Phantom). Kelebihannya praktis dan cepat untuk transaksi harian. Kekurangannya lebih rentan terhadap serangan hacker karena selalu online.' },
    { type: 'heading', level: 3, text: 'Cold Wallet (Dompet Dingin)', id: 'cold-wallet' },
    { type: 'paragraph', text: 'Cold wallet adalah perangkat fisik (hardware) yang menyimpan kunci secara offline (contoh: Ledger, Trezor). Ini adalah cara paling aman untuk menyimpan aset jangka panjang karena tidak bisa diakses hacker dari internet.' },
    { type: 'heading', level: 3, text: 'Mana yang Harus Dipilih?', id: 'pilih-mana' },
    { type: 'paragraph', text: 'Gunakan hot wallet untuk uang "jajan" harian (jumlah kecil). Gunakan cold wallet untuk tabungan aset digital Anda (jumlah besar). Jangan pernah menyimpan semua aset Anda di satu wallet hot.' },
  ],
  keyTakeaways: [
    'Hot wallet: online, praktis, risiko lebih tinggi.',
    'Cold wallet: offline, sangat aman, cocok untuk simpanan.',
    'Gunakan kombinasi keduanya untuk keamanan optimal.',
    'Hardware wallet adalah standar emas keamanan aset kripto.'
  ],
  references: [
    { title: 'Types of wallets', url: 'https://ethereum.org/en/wallets/find-wallet/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-crypto-wallet', 'cara-melindungi-crypto-wallet'],
  previousArticle: 'public-key-private-key-dan-seed-phrase',
  nextArticle: 'memahami-transaksi-cryptocurrency',
});
