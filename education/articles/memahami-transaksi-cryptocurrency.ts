import { defineArticle } from '../types';

export const memahamiTransaksiCryptocurrency = defineArticle({
  id: 'cw-fund-004',
  slug: 'memahami-transaksi-cryptocurrency',
  title: 'Memahami Transaksi Cryptocurrency',
  description: 'Cara membaca, memverifikasi, dan memahami status transaksi di blockchain agar tidak salah kirim aset.',
  category: 'crypto-wallet',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['transaction', 'block-explorer', 'gas'],
  keywords: ['transaksi crypto', 'TXID', 'block explorer', 'konfirmasi blockchain'],
  content: [
    { type: 'paragraph', text: 'Mengirim crypto berbeda dengan transfer bank. Sekali terkirim ke alamat yang salah, tidak ada tombol "batalkan" atau customer service yang bisa membantu.' },
    { type: 'heading', level: 3, text: 'Anatomi Transaksi', id: 'anatomi' },
    { type: 'list', items: [
      'Sender Address: Alamat pengirim.',
      'Receiver Address: Alamat tujuan.',
      'Amount: Jumlah yang dikirim.',
      'Gas Fee: Biaya jaringan.',
      'TXID (Transaction Hash): Nomor resi unik transaksi.'
    ]},
    { type: 'heading', level: 3, text: 'Mengecek Status Transaksi', id: 'cek-status' },
    { type: 'paragraph', text: 'Gunakan Block Explorer (seperti Etherscan untuk Ethereum). Masukkan TXID atau alamat wallet Anda untuk melihat apakah transaksi sedang "Pending" (menunggu), "Success" (berhasil), atau "Failed" (gagal).' },
    { type: 'heading', level: 3, text: 'Aturan Penting', id: 'aturan' },
    { type: 'warning', title: 'Waspada', text: 'Selalu cek 4 karakter pertama dan 4 karakter terakhir alamat tujuan sebelum mengirim. Pastikan Anda menggunakan jaringan (network) yang sama dengan penerima (misal: keduanya ERC-20).' },
  ],
  keyTakeaways: [
    'Transaksi blockchain bersifat final dan tidak bisa dibatalkan.',
    'TXID adalah bukti resmi transaksi Anda.',
    'Block explorer adalah alat untuk memverifikasi transaksi secara transparan.',
    'Selalu cek ulang alamat dan jaringan sebelum klik kirim.'
  ],
  references: [
    { title: 'Transactions', url: 'https://ethereum.org/en/developers/docs/transactions/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-crypto-wallet', 'network-gas-fee-dan-layer-2'],
  previousArticle: 'jenis-jenis-crypto-wallet',
  nextArticle: 'apa-itu-nft-marketplace',
});
