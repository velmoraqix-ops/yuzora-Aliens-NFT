import { defineArticle } from '../types';

export const nftRarityDanValuation = defineArticle({
  id: 'adv-003',
  slug: 'nft-rarity-dan-valuation',
  title: 'NFT Rarity dan Valuation',
  description: 'Memahami apa itu rarity dalam NFT dan faktor-faktor yang memengaruhi nilainya, tanpa janji keuntungan.',
  category: 'advanced-nft',
  level: 'advanced',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['rarity', 'valuation', 'traits'],
  keywords: ['rarity NFT', 'nilai NFT', 'traits', 'floor price'],
  content: [
    { type: 'paragraph', text: 'Dalam koleksi NFT, tidak semua item dianggap sama. Beberapa lebih "langka" karena atributnya. Namun, langka tidak selalu berarti berharga.' },
    { type: 'heading', level: 3, text: 'Apa Itu Rarity?', id: 'rarity' },
    { type: 'paragraph', text: 'Rarity (kelangkaan) mengukur seberapa jarang kombinasi atribut (traits) suatu NFT dalam satu koleksi. Contoh: dari 10.000 NFT, hanya 50 yang punya latar belakang emas, maka trait itu dianggap langka.' },
    { type: 'heading', level: 3, text: 'Faktor Penentu Nilai NFT', id: 'faktor-nilai' },
    { type: 'list', items: [
      'Rarity/trait (kelangkaan atribut).',
      'Utilitas (manfaat nyata: akses, game, reward).',
      'Reputasi tim dan roadmap (tanpa menjamin hasil).',
      'Kekuatan komunitas.',
      'Likuiditas pasar dan volume perdagangan.',
      'Kondisi pasar crypto secara umum.'
    ]},
    { type: 'heading', level: 3, text: 'Miskonsepsi Umum', id: 'miskonsepsi' },
    { type: 'warning', title: 'Penting', text: 'Rarity tinggi tidak menjamin harga tinggi atau mudah dijual. Harga NFT sangat spekulatif, bisa turun drastis, dan likuiditas bisa hilang. Jangan beli NFT hanya karena skor rarity.' },
  ],
  keyTakeaways: [
    'Rarity = seberapa jarang atribut NFT dalam koleksi.',
    'Nilai dipengaruhi banyak faktor, bukan rarity saja.',
    'Langka tidak sama dengan pasti laku atau untung.',
    'Pasar NFT berisiko tinggi dan tidak likuid.'
  ],
  references: [
    { title: 'NFT basics and risks', url: 'https://ethereum.org/en/nft/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['manfaat-dan-penggunaan-nft', 'on-chain-vs-off-chain-nft'],
  previousArticle: 'on-chain-vs-off-chain-nft',
  nextArticle: 'nft-interoperability-dan-digital-ownership',
});
