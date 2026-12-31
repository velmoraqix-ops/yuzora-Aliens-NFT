import { defineArticle } from '../types';

export const perbedaanNftDanCryptocurrency = defineArticle({
  id: 'nft-fund-002',
  slug: 'perbedaan-nft-dan-cryptocurrency',
  title: 'Perbedaan NFT dan Cryptocurrency',
  description: 'Memahami perbedaan fundamental antara aset kripto yang dapat digantikan (fungible) dan aset unik (non-fungible) dalam ekosistem blockchain.',
  category: 'nft-fundamentals',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['NFT', 'cryptocurrency', 'fungibility'],
  keywords: ['NFT', 'cryptocurrency', 'fungible', 'non-fungible', 'blockchain'],
  content: [
    { type: 'paragraph', text: 'Dalam ekosistem blockchain, istilah "kripto" sering digunakan untuk menyebut segalanya. Namun, terdapat perbedaan mendasar antara cryptocurrency biasa dan NFT. Perbedaan ini terletak pada sifat fungibilitas-nya.' },
    { type: 'heading', level: 3, text: 'Apa Itu Fungibility?', id: 'apa-itu-fungibility' },
    { type: 'paragraph', text: 'Fungibilitas adalah kemampuan aset untuk dipertukarkan dengan aset lain yang setara. Contoh terbaik adalah uang tunai. Jika Anda meminjam uang kertas seratus ribu rupiah kepada teman, Anda tidak perlu mengembalikan uang kertas yang persis sama. Uang kertas seratus ribu rupiah lainnya sudah cukup karena nilainya sama. Itulah aset "fungible".' },
    { type: 'heading', level: 3, text: 'Cryptocurrency: Aset Fungible', id: 'crypto-fungible' },
    { type: 'paragraph', text: 'Cryptocurrency seperti Bitcoin, Ethereum, atau Solana adalah aset fungible. Satu Bitcoin selalu sama dengan satu Bitcoin lainnya. Anda dapat menukar 1 BTC Anda dengan 1 BTC milik orang lain dan Anda memiliki nilai yang persis sama. Fungsi utamanya adalah sebagai media pertukaran atau store of value.' },
    { type: 'heading', level: 3, text: 'NFT: Aset Non-Fungible', id: 'nft-non-fungible' },
    { type: 'paragraph', text: 'NFT, atau Non-Fungible Token, adalah aset yang tidak dapat ditukar-menukar dengan aset lainnya secara identik. Setiap NFT memiliki kode unik yang membedakannya dari NFT lainnya, bahkan jika dibuat dari proyek yang sama. Anda tidak dapat menukar satu koleksi NFT secara langsung dengan yang lain karena keduanya memiliki karakteristik yang berbeda.' },
    { type: 'heading', level: 3, text: 'Tabel Perbandingan', id: 'tabel-perbandingan' },
    { type: 'table', headers: ['Fitur', 'Cryptocurrency', 'NFT'], rows: [
      ['Fungibilitas', 'Fungible (Dapat digantikan)', 'Non-Fungible (Unik)'],
      ['Sifat', 'Seragam (Identik)', 'Unik (Berbeda)'],
      ['Fungsi Utama', 'Media Pertukaran', 'Kepemilikan Digital'],
      ['Contoh', 'BTC, ETH, SOL', 'CryptoPunks, BAYC']
    ]},
    { type: 'heading', level: 3, text: 'Mengapa Perbedaan Ini Penting?', id: 'mengapa-penting' },
    { type: 'paragraph', text: 'Perbedaan ini penting karena mereka menjawab kebutuhan yang berbeda. Jika Anda membutuhkan alat untuk transaksi, Anda memilih cryptocurrency. Jika Anda membutuhkan alat untuk membuktikan kepemilikan atas aset unik, Anda menggunakan NFT. Memahami perbedaan ini akan membantu Anda tidak tertipu saat berinteraksi dengan proyek yang mengklaim sebagai "investasi kripto" padahal sebenarnya berupa aset unik yang sangat berisiko.' },
  ],
  keyTakeaways: [
    'Fungibility adalah kemampuan aset untuk ditukar dengan nilai setara.',
    'Cryptocurrency adalah aset fungible yang identik (misal: BTC).',
    'NFT adalah aset unik yang tidak bisa dipertukarkan satu-sama-lain.',
    'Cryptocurrency untuk transaksi, NFT untuk kepemilikan aset unik.',
    'Jangan tertukar antara mata uang kripto dan token unik.',
  ],
  references: [
    { title: 'Fungibility Explained', url: 'https://www.investopedia.com/terms/f/fungibility.asp', source: 'Investopedia' },
  ],
  relatedArticles: ['apa-itu-nft', 'bagaimana-cara-kerja-nft'],
  previousArticle: 'apa-itu-nft',
  nextArticle: 'bagaimana-cara-kerja-nft',
});
