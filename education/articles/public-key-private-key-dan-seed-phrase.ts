import { defineArticle } from '../types';

export const publicKeyPrivateKeySeedPhrase = defineArticle({
  id: 'cw-fund-002',
  slug: 'public-key-private-key-dan-seed-phrase',
  title: 'Public Key, Private Key, dan Seed Phrase',
  description: 'Tiga komponen kriptografi terpenting yang harus dipahami setiap pengguna Web3 untuk menjaga keamanan aset digital.',
  category: 'crypto-wallet',
  level: 'beginner',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['security', 'private-key', 'seed-phrase'],
  keywords: ['public key', 'private key', 'seed phrase', 'recovery phrase', 'keamanan'],
  content: [
    { type: 'paragraph', text: 'Keamanan di Web3 bergantung sepenuhnya pada pemahaman Anda tentang tiga hal ini. Kehilangan mereka berarti kehilangan akses selamanya.' },
    { type: 'heading', level: 3, text: 'Public Key (Alamat Wallet)', id: 'public-key' },
    { type: 'paragraph', text: 'Public key seperti nomor rekening bank atau alamat email. Anda boleh membagikannya kepada siapa pun agar mereka bisa mengirim aset kepada Anda. Aman untuk dipublikasikan.' },
    { type: 'heading', level: 3, text: 'Private Key', id: 'private-key' },
    { type: 'paragraph', text: 'Private key seperti PIN ATM atau password utama. Ini adalah kode rahasia yang memberi akses penuh untuk mengeluarkan aset dari wallet. SIAPA PUN yang memiliki private key Anda, memiliki aset Anda.' },
    { type: 'heading', level: 3, text: 'Seed Phrase (Recovery Phrase)', id: 'seed-phrase' },
    { type: 'paragraph', text: 'Seed phrase adalah rangkaian 12 atau 24 kata acak yang berfungsi sebagai cadangan utama (master key) dari seluruh wallet Anda. Jika HP atau laptop Anda rusak, Anda bisa memulihkan semua aset hanya dengan seed phrase ini.' },
    { type: 'warning', title: 'Aturan Emas Keamanan', text: 'Jangan pernah simpan seed phrase di screenshot, Google Drive, atau chat. Tuliskan di kertas dan simpan di tempat aman secara fisik. Tidak ada admin yang akan pernah meminta seed phrase Anda.' },
  ],
  keyTakeaways: [
    'Public key = alamat untuk menerima (aman dibagi).',
    'Private key = kunci akses untuk mengirim (RAHASIA).',
    'Seed phrase = cadangan utama untuk memulihkan wallet.',
    'Kehilangan seed phrase = kehilangan aset selamanya.'
  ],
  references: [
    { title: 'Wallets and accounts', url: 'https://ethereum.org/en/wallets/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-crypto-wallet', 'cara-melindungi-crypto-wallet'],
  previousArticle: 'apa-itu-crypto-wallet',
  nextArticle: 'jenis-jenis-crypto-wallet',
});
