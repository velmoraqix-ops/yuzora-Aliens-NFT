import { defineArticle } from '../types';

export const daoDanCommunityGovernance = defineArticle({
  id: 'w3-fund-004',
  slug: 'dao-dan-community-governance',
  title: 'DAO dan Community Governance',
  description: 'DAO (Decentralized Autonomous Organization) adalah organisasi yang dikendalikan otomatis oleh anggota melalui vote berbasis blockchain.',
  category: 'web3-ecosystem',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['DAO', 'governance', 'community'],
  keywords: ['DAO', 'organisasi terdesentralisasi', 'voting blockchain'],
  content: [
    { type: 'paragraph', text: 'DAO adalah organisasi yang tidak membutuhkan pemerintah atau penerbit. Anggota menggunakan token mereka untuk voting pada keputusan strategis.' },
    { type: 'heading', level: 3, text: 'Cara Kerja DAO', id: 'cara-kerja' },
    { type: 'list', items: [
      'Anggota memegang token DAO (biasanya NFT atau kripto).',
      'Setiap proposal dibuat ke forum atau aplikasi voting.',
      'Anggota voting dengan menandatangani transaksi di wallet.',
      'Pemenang proposal diimplementasikan secara otomatis oleh smart contract.'
    ]},
    { type: 'heading', level: 3, text: 'Contoh DAO', id: 'contoh' },
    { type: 'paragraph', text: 'DAOs seperti MakerDAO (mengelola stablecoin DAI), GitDAO (untuk kolaborasi open source), atau komunitas NFT besar memiliki prinsip serupa: keputusan diambil bersama.' },
    { type: 'warning', title: 'Catatan', text: 'Partisipasi DAO membutuhkan pemahaman teknis dan jawab atas risiko yang ada.' },
  ],
  keyTakeaways: [
    'DAO = organisasi tanpa pemimpin, diatur otomatis oleh smart contract.',
    'Voting diakses semua pemegang token.',
    'Keputusan diimplementasikan secara transparan.',
    'Membutuhkan partisipasi aktif dari anggota.'
  ],
  references: [
    { title: 'DAO Explained', url: 'https://ethereum.org/en/web3/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-dapp', 'web2-vs-web3'],
  previousArticle: 'apa-itu-dapp',
  nextArticle: 'mengenal-penipuan-nft-dan-crypto',
});
