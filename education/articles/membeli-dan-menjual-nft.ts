import { defineArticle } from '../types';

export const membeliDanMenjualNft = defineArticle({
  id: 'mk-fund-003',
  slug: 'membeli-dan-menjual-nft',
  title: 'Membeli dan Menjual NFT',
  description: 'Panduan praktis dalam membeli atau menjual NFT secara aman dan bertanggung jawab.',
  category: 'nft-marketplace',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['buying', 'selling', 'trading'],
  keywords: ['membeli NFT', 'menjual NFT', 'listing', 'bid'],
  content: [
    { type: 'paragraph', text: 'NFT merupakan aset digital yang bisa dibeli dan dijual layaknya seni fisik atau barang koleksi. Namun ada langkah-langkah yang perlu diperhatikan agar aman.' },
    { type: 'heading', level: 3, text: 'Cara Membeli NFT', id: 'cara-membeli' },
    { type: 'list', items: [
      'Buat dan sambungkan wallet kripto.',
      'Pilih marketplace terpercaya.',
      'Teliti koleksi (cek pemilik, volume, histori).',
      'Pastikan saldo mencukupi untuk harga + gas fee.',
      'Konfirmasi transaksi pada wallet.'
    ]},
    { type: 'heading', level: 3, text: 'Cara Menjual NFT', id: 'cara-menjual' },
    { type: 'paragraph', text: 'Anda bisa membuat listing dengan harga tetap (fixed price) atau melelang (auction). Saat terjual, pembayaran biasanya masuk ke wallet setelah dikurangi royalti kreator dan fee marketplace.' },
    { type: 'heading', level: 3, text: 'Tips Penting', id: 'tips' },
    { type: 'paragraph', text: 'Jangan membeli karena FOMO. Pahami bahwa likuiditas NFT tidak sama dengan crypto, menjual kembali belum tentu cepat.' },
  ],
  keyTakeaways: [
    'Butuh wallet dan saldo untuk membeli NFT.',
    'Ada pilihan jual: harga tetap atau lelang.',
    'Royalti kreator bisa dipotong otomatis saat penjualan.',
    'Likuiditas NFT tidak selalu tinggi; jangan beli karena FOMO.'
  ],
  references: [
    { title: 'How to buy an NFT', url: 'https://ethereum.org/en/nft/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-nft-marketplace', 'nft-metadata-dan-penyimpanan-digital'],
  previousArticle: 'apa-itu-minting-nft',
  nextArticle: 'nft-metadata-dan-penyimpanan-digital',
});
