import { defineArticle } from '../types';

export const nftMetadataDanPenyimpananDigital = defineArticle({
  id: 'mk-fund-004',
  slug: 'nft-metadata-dan-penyimpanan-digital',
  title: 'NFT Metadata dan Penyimpanan Digital',
  description: 'Memahami apa yang sebenarnya disimpan di blockchain dan di mana file gambar NFT berada.',
  category: 'nft-marketplace',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['metadata', 'IPFS', 'storage'],
  keywords: ['metadata NFT', 'IPFS', 'off-chain storage', 'on-chain'],
  content: [
    { type: 'paragraph', text: 'Banyak yang mengira gambar NFT disimpan langsung di blockchain. Kenyataannya, sebagian besar blockchain hanya menyimpan "tanda terima" (metadata), bukan file gambarnya.' },
    { type: 'heading', level: 3, text: 'Apa Itu Metadata?', id: 'metadata' },
    { type: 'paragraph', text: 'Metadata adalah data tentang data. Untuk NFT, metadata berisi nama, deskripsi, atribut, dan link ke file gambar. Metadata inilah yang dibaca marketplace untuk menampilkan NFT Anda.' },
    { type: 'heading', level: 3, text: 'Di Mana File Disimpan?', id: 'penyimpanan' },
    { type: 'list', items: [
      'On-chain: disimpan langsung di blockchain (sangat mahal, sangat aman).',
      'IPFS: jaringan penyimpanan terdesentralisasi (umum digunakan).',
      'Server terpusat: disimpan di server biasa (risiko jika server mati).'
    ]},
    { type: 'heading', level: 3, text: 'Risiko Penyimpanan', id: 'risiko' },
    { type: 'paragraph', text: 'Jika gambar disimpan di server biasa dan server itu tutup, NFT Anda mungkin hanya menampilkan gambar rusak. Karena itu, penyimpanan desentralisasi seperti IPFS lebih disukai.' },
  ],
  keyTakeaways: [
    'Blockchain biasanya menyimpan metadata, bukan file gambar besar.',
    'IPFS adalah solusi penyimpanan desentralisasi yang populer.',
    'Lokasi penyimpanan memengaruhi ketahanan jangka panjang NFT.',
    'Cek di mana metadata disimpan sebelum membeli NFT mahal.'
  ],
  references: [
    { title: 'IPFS Concepts', url: 'https://docs.ipfs.tech/concepts/what-is-ipfs/', source: 'IPFS Docs' },
    { title: 'IPFS Persistence', url: 'https://docs.ipfs.tech/concepts/persistence/', source: 'IPFS Docs' }
  ],
  relatedArticles: ['apa-itu-minting-nft', 'on-chain-vs-off-chain-nft'],
  previousArticle: 'membeli-dan-menjual-nft',
  nextArticle: 'apa-itu-web3',
});
