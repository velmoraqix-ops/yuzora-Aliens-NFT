import { defineArticle } from '../types';

export const apaItuMintingNft = defineArticle({
  id: 'mk-fund-002',
  slug: 'apa-itu-minting-nft',
  title: 'Apa Itu Minting NFT?',
  description: 'Proses mengubah dan menciptakan token baru di blockchain untuk mewakili asset digital Anda.',
  category: 'nft-marketplace',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['minting', 'NFT creation', 'smart contract'],
  keywords: ['minting', 'menciptakan NFT', 'publish NFT', 'on-chain'],
  content: [
    { type: 'paragraph', text: 'Minting NFT adalah proses membaut dan memasukkan file digital ke dalam jaringan blockchain sehingga token unik dapat tercipta dan tercatat.' },
    { type: 'heading', level: 3, text: 'Tahap-Tahap Minting', id: 'tahap' },
    { type: 'list', items: [
      'Siapkan aset digital (gambar, video, musik).',
      'Unggah ke marketplace atau platform minting.',
      'Tentukan metadata: nama, deskripsi, atribut.',
      'Bayar gas fee (jika diperlukan) untuk menerbitkan ke blockchain.',
      'NFT terbit dan bisa dijual atau dipamerkan.'
    ]},
    { type: 'heading', level: 3, text: 'Contoh', id: 'contoh' },
    { type: 'paragraph', text: 'Seorang seniman mengunggah lukisannya, memberi judul "Malam Hujan", lalu menekan mint. Setelah transaksi disetujui, lukisan tersebut menjadi NFT yang memiliki nomor token unik di blockchain.' },
  ],
  keyTakeaways: [
    'Minting adalah proses menerbitkan NFT baru ke blockchain.',
    'Membutuhkan metadata: nama, deskripsi, dan atribut.',
    'Biasanya melibatkan gas fee untuk pencatatan.',
    'Setelah minted, kepemilikan tercatat permanen.'
  ],
  references: [
    { title: 'Minting NFTs Explained', url: 'https://ethereum.org/en/nft/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-nft-marketplace', 'nft-metadata-dan-penyimpanan-digital'],
  previousArticle: 'apa-itu-nft-marketplace',
  nextArticle: 'membeli-dan-menjual-nft',
});
