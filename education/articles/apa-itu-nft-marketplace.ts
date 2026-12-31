import { defineArticle } from '../types';

export const apaItuNftMarketplace = defineArticle({
  id: 'mk-fund-001',
  slug: 'apa-itu-nft-marketplace',
  title: 'Apa Itu NFT Marketplace?',
  description: 'Platform tempat pembeli dan penjual bertemu untuk memperjualbeli dan memperdagangkan NFT.',
  category: 'nft-marketplace',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['NFT Marketplace', 'trading'],
  keywords: ['NFT marketplace', 'trading NFT', 'platform NFT'],
  content: [
    { type: 'paragraph', text: 'NFT Marketplace adalah toko online di dunia digital di mana siapa saja bisa memperjualbelikan NFT. Seperti tokopedia atau Shopee, tetapi untuk aset digital yang memiliki token unik.' },
    { type: 'heading', level: 3, text: 'Fungsi Marketplace', id: 'fungsi' },
    { type: 'paragraph', text: 'Marketplace menyalurkan jual-beli, menyimpan metadata NFT, mengelola reputasi pengguna, serta menyediakan layanan seperti pengecekan keaslian, filter kategori, dan pengelolaan koleksi.' },
    { type: 'heading', level: 3, text: 'Popular', id: 'popular' },
    { type: 'paragraph', text: 'OpenSea, Rarible, Blur, LooksRare, dan Magic Eden adalah beberapa marketplace paling dikenal. Setiap marketplace memiliki fitur berbeda—salah satu lebih baik untuk seni, yang lain untuk game.' },
  ],
  keyTakeaways: [
    'NFT Marketplace adalah tempat jual-beli aset digital unik.',
    'Beberapa marketplace populer: OpenSea, Rarible, Magic Eden.',
    'Setiap marketplace memiliki fitur dan komunitas khas.',
    'Selalu verifikasi alamat kontrak marketplace sebelum bertransaksi.'
  ],
  references: [
    { title: 'OpenSea Documentation', url: 'https://opensea.io/docs', source: 'OpenSea' },
  ],
  relatedArticles: ['apa-itu-minting-nft', 'membeli-dan-menjual-nft'],
  previousArticle: 'network-gas-fee-dan-layer-2',
  nextArticle: 'apa-itu-minting-nft',
});
