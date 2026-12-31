import { defineArticle } from '../types';

export const onChainVsOffChainNft = defineArticle({
  id: 'adv-002',
  slug: 'on-chain-vs-off-chain-nft',
  title: 'On-Chain vs Off-Chain NFT',
  description: 'Perbedaan penting antara NFT yang datanya disimpan sepenuhnya di blockchain dan yang bergantung pada penyimpanan luar.',
  category: 'advanced-nft',
  level: 'advanced',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['on-chain', 'off-chain', 'storage', 'IPFS'],
  keywords: ['on-chain NFT', 'off-chain NFT', 'penyimpanan NFT', 'IPFS'],
  content: [
    { type: 'paragraph', text: 'Tidak semua NFT memiliki tingkat "keabadian" yang sama. Perbedaannya terletak di mana data dan asetnya disimpan.' },
    { type: 'heading', level: 3, text: 'On-Chain NFT', id: 'on-chain' },
    { type: 'paragraph', text: 'Semua data (termasuk gambar/metadata) disimpan langsung di blockchain. Kelebihannya: sangat tahan lama dan tidak bergantung pada server mana pun. Kekurangannya: mahal dan terbatas ukuran file.' },
    { type: 'heading', level: 3, text: 'Off-Chain NFT', id: 'off-chain' },
    { type: 'paragraph', text: 'Token ada di blockchain, tapi file/metadata disimpan di luar (IPFS atau server). Ini yang paling umum karena murah dan fleksibel. Risikonya: jika penyimpanan luar bermasalah, tampilan NFT bisa terganggu.' },
    { type: 'heading', level: 3, text: 'Peran IPFS', id: 'ipfs' },
    { type: 'paragraph', text: 'IPFS (InterPlanetary File System) adalah sistem penyimpanan terdistribusi. Lebih baik dari server tunggal, tapi tetap perlu "pinning" agar data terus tersedia. Menggunakan IPFS tidak otomatis menjamin file abadi tanpa ada yang menjaga ketersediaannya.' },
    { type: 'table', headers: ['Aspek', 'On-Chain', 'Off-Chain (IPFS/Server)'], rows: [
      ['Ketahanan', 'Sangat tinggi', 'Tergantung penyimpanan'],
      ['Biaya', 'Mahal', 'Lebih murah'],
      ['Ukuran file', 'Sangat terbatas', 'Fleksibel'],
      ['Umum dipakai', 'Jarang (khusus)', 'Sangat umum']
    ]},
  ],
  keyTakeaways: [
    'On-chain = data penuh di blockchain, paling tahan lama.',
    'Off-chain = metadata/file di luar blockchain, paling umum.',
    'IPFS lebih baik dari server terpusat, tapi bukan jaminan otomatis selamanya.',
    'Cek lokasi penyimpanan saat menilai kualitas NFT jangka panjang.'
  ],
  references: [
    { title: 'What is IPFS?', url: 'https://docs.ipfs.tech/concepts/what-is-ipfs/', source: 'IPFS Docs' },
    { title: 'Persistence on IPFS', url: 'https://docs.ipfs.tech/concepts/persistence/', source: 'IPFS Docs' }
  ],
  relatedArticles: ['nft-metadata-dan-penyimpanan-digital', 'standar-token-erc-721-dan-erc-1155'],
  previousArticle: 'standar-token-erc-721-dan-erc-1155',
  nextArticle: 'nft-rarity-dan-valuation',
});
