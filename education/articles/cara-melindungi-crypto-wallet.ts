import { defineArticle } from '../types';

export const caraMelindungiCryptoWallet = defineArticle({
  id: 'sec-002',
  slug: 'cara-melindungi-crypto-wallet',
  title: 'Cara Melindungi Crypto Wallet',
  description: 'Langkah-langkah praktis untuk mengamankan wallet dan aset digital Anda dari serangan.',
  category: 'nft-security',
  level: 'beginner',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['wallet-security', 'safety'],
  keywords: ['keamanan wallet', 'melindungi wallet', 'hardware wallet'],
  content: [
    { type: 'paragraph', text: 'Di Web3, Anda adalah bank bagi diri sendiri. Itu berarti keamanan sepenuhnya ada di tangan Anda.' },
    { type: 'heading', level: 3, text: 'Langkah Keamanan Dasar', id: 'langkah' },
    { type: 'list', ordered: true, items: [
      'Gunakan hardware wallet untuk aset bernilai besar.',
      'Pisahkan wallet: satu untuk transaksi harian, satu untuk simpanan (vault).',
      'Jangan pernah simpan seed phrase secara digital (foto/chat/cloud).',
      'Gunakan bookmark untuk situs resmi, jangan klik link sembarangan.',
      'Periksa detail transaksi sebelum menekan "Confirm".'
    ]},
    { type: 'heading', level: 3, text: 'Kebiasaan Aman', id: 'kebiasaan' },
    { type: 'paragraph', text: 'Selalu curigai DM. Matikan DM dari orang asing di Discord. Jangan terburu-buru saat menandatangani transaksi. Jika ragu, jangan lanjutkan.' },
  ],
  keyTakeaways: [
    'Anda bertanggung jawab penuh atas keamanan wallet sendiri.',
    'Gunakan cold wallet untuk simpanan jangka panjang.',
    'Pisahkan wallet transaksi dan wallet simpanan.',
    'Verifikasi URL dan detail transaksi setiap saat.'
  ],
  references: [
    { title: 'Stay safe in Web3', url: 'https://ethereum.org/en/security/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['mengenal-penipuan-nft-dan-crypto', 'public-key-private-key-dan-seed-phrase'],
  previousArticle: 'mengenal-penipuan-nft-dan-crypto',
  nextArticle: 'cara-memeriksa-keaslian-nft-collection',
});
