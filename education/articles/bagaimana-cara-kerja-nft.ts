import { defineArticle } from '../types';

export const bagaimanaCaraKerjaNft = defineArticle({
  id: 'nft-fund-003',
  slug: 'bagaimana-cara-kerja-nft',
  title: 'Bagaimana Cara Kerja NFT?',
  description: 'Mengenal teknologi di balik layar pembuatan, pencatatan, dan verifikasi NFT melalui smart contract di blockchain.',
  category: 'nft-fundamentals',
  level: 'beginner',
  readingTime: 6,
  updatedAt: '2026-01-15',
  tags: ['NFT', 'blockchain', 'smart-contract'],
  keywords: ['cara kerja NFT', 'smart contract', 'minting', 'token standard', 'blockchain'],
  content: [
    { type: 'paragraph', text: 'Banyak orang melihat NFT sebagai "gambar yang mahal", namun di balik tampilannya terdapat infrastruktur teknologi yang canggih. Mari kita bedah bagaimana NFT bekerja dari hulu ke hilir.' },
    { type: 'heading', level: 3, text: 'Peran Blockchain', id: 'peran-blockchain' },
    { type: 'paragraph', text: 'Sebagian besar NFT hidup di atas blockchain Ethereum, meskipun saat ini blockchain lain seperti Solana, Polygon, dan Binance Smart Chain juga mendukungnya. Blockchain bertindak sebagai buku besar (ledger) terdesentralisasi yang mencatat setiap transaksi dan siapa pemilik saat ini. Tidak ada satu otoritas pun yang bisa menghapus atau mengubah catatan ini.' },
    { type: 'heading', level: 3, text: 'Smart Contract', id: 'smart-contract' },
    { type: 'paragraph', text: 'NFT dikendalikan oleh smart contract, yaitu program komputer yang berjalan secara otomatis saat syarat tertentu terpenuhi. Smart contract inilah yang menentukan total supply NFT, aturan kepemilikan, dan memastikan bahwa token tidak dapat diduplikasi atau dipalsukan.' },
    { type: 'heading', level: 3, text: 'Proses Penciptaan (Minting)', id: 'proses-minting' },
    { type: 'paragraph', text: 'Proses mengubah file digital menjadi aset kripto di blockchain disebut "minting". Creator mengunggah file (misalnya gambar atau musik) ke platform, lalu smart contract membuat token unik yang merepresentasikan file tersebut dan menetapkannya ke wallet pembuatnya.' },
    { type: 'heading', level: 3, text: 'Verifikasi Kepemilikan', id: 'verifikasi-kepemilikan' },
    { type: 'paragraph', text: 'Ketika Anda membeli NFT, smart contract mentransfer kepemilikan token ke address wallet Anda. Siapa pun dapat melihat transaksi ini di blockchain explorer, membuat kepemilikan menjadi sangat transparan.' },
  ],
  keyTakeaways: [
    'NFT ditenagai oleh teknologi blockchain yang terdesentralisasi.',
    'Smart contract mengatur aturan, supply, dan transfer token.',
    'Minting adalah proses mencatat aset digital baru ke blockchain.',
    'Kepemilikan diverifikasi secara publik melalui wallet address.',
  ],
  references: [
    { title: 'How NFTs Work', url: 'https://ethereum.org/en/nft/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['apa-itu-nft', 'apa-itu-smart-contract'],
  previousArticle: 'perbedaan-nft-dan-cryptocurrency',
  nextArticle: 'manfaat-dan-penggunaan-nft',
});
