import { defineArticle } from '../types';

export const caraMemeriksaKeaslianNftCollection = defineArticle({
  id: 'sec-003',
  slug: 'cara-memeriksa-keaslian-nft-collection',
  title: 'Cara Memeriksa Keaslian NFT Collection',
  description: 'Panduan verifikasi sebelum membeli NFT agar tidak tertipu koleksi palsu atau copy-paste.',
  category: 'nft-security',
  level: 'intermediate',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['verification', 'authenticity', 'DYOR'],
  keywords: ['verifikasi NFT', 'NFT palsu', 'contract address', 'keaslian koleksi'],
  content: [
    { type: 'paragraph', text: 'Di marketplace, siapa pun bisa mengunggah gambar. Banyak penipu meng-copy koleksi populer dan menjualnya sebagai barang asli. Anda harus bisa membedakannya.' },
    { type: 'heading', level: 3, text: 'Checklist Verifikasi', id: 'checklist' },
    { type: 'list', items: [
      'Cek tanda verifikasi (verified badge) di marketplace.',
      'Cocokkan Contract Address dengan yang ada di website resmi proyek.',
      'Lihat jumlah holder dan volume transaksi (koleksi palsu biasanya sepi/tidak wajar).',
      'Cek riwayat aktivitas (apakah ada wash trading?).',
      'Bandingkan dengan link resmi dari Twitter/Discord proyek.'
    ]},
    { type: 'heading', level: 3, text: 'Contract Address adalah Kunci', id: 'contract' },
    { type: 'paragraph', text: 'Nama koleksi bisa ditiru, gambar bisa dicopy, tapi contract address tidak bisa dipalsukan. Selalu jadikan contract address resmi sebagai acuan utama.' },
  ],
  keyTakeaways: [
    'Jangan percaya nama atau gambar saja.',
    'Contract address adalah identitas asli koleksi NFT.',
    'Selalu ambil link dari sumber resmi proyek.',
    'Lakukan riset sendiri (DYOR) sebelum membeli.'
  ],
  references: [
    { title: 'Security tips for NFTs', url: 'https://ethereum.org/en/security/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['mengenal-penipuan-nft-dan-crypto', 'apa-itu-nft-marketplace'],
  previousArticle: 'cara-melindungi-crypto-wallet',
  nextArticle: 'nft-approval-dan-transaction-safety',
});
