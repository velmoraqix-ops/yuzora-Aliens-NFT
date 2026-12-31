import { defineArticle } from '../types';

export const standarTokenErc721DanErc1155 = defineArticle({
  id: 'adv-001',
  slug: 'standar-token-erc-721-dan-erc-1155',
  title: 'Standar Token ERC-721 dan ERC-1155',
  description: 'Mengenal dua standar token NFT paling populer di ekosistem Ethereum dan perbedaan teknisnya.',
  category: 'advanced-nft',
  level: 'advanced',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['ERC-721', 'ERC-1155', 'token-standard'],
  keywords: ['ERC-721', 'ERC-1155', 'standar token NFT', 'Ethereum token standard'],
  content: [
    { type: 'paragraph', text: 'Agar NFT bisa dikenali oleh wallet dan marketplace, mereka harus dibuat mengikuti "standar" tertentu. Di ekosistem Ethereum, dua standar utama NFT adalah ERC-721 dan ERC-1155.' },
    { type: 'heading', level: 3, text: 'ERC-721: Standar NFT Unik', id: 'erc721' },
    { type: 'paragraph', text: 'ERC-721 adalah standar untuk token yang benar-benar unik (non-fungible). Setiap token memiliki ID unik dan dimiliki secara individual. Contoh: karya seni 1/1 atau koleksi PFP seperti CryptoPunks (versi wrapped) dan banyak koleksi populer lain. Cocok untuk aset yang masing-masing berbeda.' },
    { type: 'heading', level: 3, text: 'ERC-1155: Standar Multi-Token', id: 'erc1155' },
    { type: 'paragraph', text: 'ERC-1155 memungkinkan satu smart contract mengelola banyak jenis token sekaligus, baik fungible maupun non-fungible. Lebih efisien untuk game (misal: 100 pedang sama, 1 pedang legendaris unik) karena transfer bisa dilakukan sekaligus (batch) sehingga hemat gas.' },
    { type: 'heading', level: 3, text: 'Perbandingan', id: 'perbandingan' },
    { type: 'table', headers: ['Aspek', 'ERC-721', 'ERC-1155'], rows: [
      ['Jenis token', 'Satu kontrak per jenis unik', 'Multi-token dalam satu kontrak'],
      ['Efisiensi gas', 'Lebih boros untuk banyak item', 'Lebih hemat (batch transfer)'],
      ['Cocok untuk', 'Karya unik, koleksi 1/1', 'Game item, tiket, edisi banyak'],
      ['Fleksibilitas', 'Fokus non-fungible', 'Fungible + non-fungible']
    ]},
    { type: 'note', title: 'Catatan', text: 'ERC-721 dan ERC-1155 adalah standar di ekosistem Ethereum/EVM. Blockchain lain bisa memiliki standar berbeda.' },
  ],
  keyTakeaways: [
    'ERC-721: standar NFT unik, satu token satu identitas.',
    'ERC-1155: standar multi-token, lebih efisien untuk banyak item.',
    'Pemilihan standar bergantung pada kebutuhan proyek.',
    'Standar ini spesifik ekosistem Ethereum/EVM.'
  ],
  references: [
    { title: 'ERC-721 Standard', url: 'https://ethereum.org/en/developers/docs/standards/tokens/erc-721/', source: 'Ethereum.org' },
    { title: 'ERC-1155 Standard', url: 'https://ethereum.org/en/developers/docs/standards/tokens/erc-1155/', source: 'Ethereum.org' },
    { title: 'Token Standards Overview', url: 'https://ethereum.org/en/developers/docs/standards/tokens/', source: 'Ethereum.org' }
  ],
  relatedArticles: ['apa-itu-smart-contract', 'nft-metadata-dan-penyimpanan-digital'],
  previousArticle: 'nft-approval-dan-transaction-safety',
  nextArticle: 'on-chain-vs-off-chain-nft',
});
