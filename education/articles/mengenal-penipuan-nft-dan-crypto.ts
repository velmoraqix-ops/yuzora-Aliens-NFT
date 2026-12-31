import { defineArticle } from '../types';

export const mengenalPenipuanNftDanCrypto = defineArticle({
  id: 'sec-001',
  slug: 'mengenal-penipuan-nft-dan-crypto',
  title: 'Mengenal Penipuan NFT dan Crypto',
  description: 'Mengenal pola-pola penipuan umum di Web3 agar Anda tidak menjadi korban.',
  category: 'nft-security',
  level: 'beginner',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['scam', 'phishing', 'security'],
  keywords: ['penipuan NFT', 'scam crypto', 'phishing', 'rug pull'],
  content: [
    { type: 'paragraph', text: 'Ruang Web3 penuh peluang, tapi juga penuh risiko. Karena transaksi tidak bisa dibatalkan, penipu sangat aktif mencari korban. Kenali polanya sebelum terlambat.' },
    { type: 'heading', level: 3, text: 'Jenis Penipuan Umum', id: 'jenis' },
    { type: 'list', items: [
      'Phishing: situs palsu yang meniru marketplace/wallet untuk mencuri seed phrase.',
      'Rug Pull: proyek mengumpulkan dana lalu kabur dan menghilang.',
      'Fake Airdrop/NFT: NFT gratis palsu yang jika diklik akan menguras wallet.',
      'Social Engineering: penipu menyamar sebagai admin/support di DM.'
    ]},
    { type: 'heading', level: 3, text: 'Tanda Bahaya (Red Flags)', id: 'red-flags' },
    { type: 'list', items: [
      'Ada yang menjanjikan keuntungan pasti/ganda.',
      'Diminta mengirim seed phrase atau private key.',
      'Link mendesak dengan batas waktu singkat.',
      'Akun mengaku admin mengirim DM duluan.'
    ]},
    { type: 'warning', title: 'Ingat', text: 'Tidak ada admin resmi yang akan pernah DM Anda duluan atau meminta seed phrase. Jika ada yang memintanya, itu 100% penipuan.' },
  ],
  keyTakeaways: [
    'Waspadai phishing, rug pull, dan fake airdrop.',
    'Jangan pernah berikan seed phrase kepada siapa pun.',
    'Admin asli tidak akan pernah DM duluan.',
    'Jika terlalu bagus untuk jadi kenyataan, kemungkinan itu penipuan.'
  ],
  references: [
    { title: 'Security and scam prevention', url: 'https://ethereum.org/en/security/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['cara-melindungi-crypto-wallet', 'nft-approval-dan-transaction-safety'],
  previousArticle: 'dao-dan-community-governance',
  nextArticle: 'cara-melindungi-crypto-wallet',
});
