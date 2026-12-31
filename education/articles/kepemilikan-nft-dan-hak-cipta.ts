import { defineArticle } from '../types';

export const kepemilikanNftDanHakCipta = defineArticle({
  id: 'nft-fund-005',
  slug: 'kepemilikan-nft-dan-hak-cipta',
  title: 'Kepemilikan NFT dan Hak Cipta',
  description: 'Penting untuk memahami perbedaan antara memiliki token NFT dan memiliki hak cipta atas karya yang direpresentasikan.',
  category: 'nft-fundamentals',
  level: 'beginner',
  readingTime: 5,
  updatedAt: '2026-01-15',
  tags: ['NFT', 'copyright', 'legal'],
  keywords: ['hak cipta NFT', 'ownership', 'lisensi', 'intellectual property'],
  content: [
    { type: 'paragraph', text: 'Salah satu kesalahpahaman terbesar di dunia NFT adalah anggapan bahwa membeli NFT berarti Anda otomatis memiliki seluruh hak atas gambar atau karya tersebut. Kenyataannya jauh lebih kompleks.' },
    { type: 'heading', level: 3, text: 'Token vs. Karya', id: 'token-vs-karya' },
    { type: 'paragraph', text: 'NFT adalah token di blockchain yang berisi tautan (metadata) ke file karya. Ketika Anda membeli NFT, Anda membeli token tersebut, bukan file fisiknya, dan belum tentu hak ciptanya.' },
    { type: 'heading', level: 3, text: 'Jenis Hak Kepemilikan', id: 'jenis-hak' },
    { type: 'paragraph', text: 'Ada beberapa level kepemilikan dalam NFT: 1) Kepemilikan Token (milik Anda sepenuhnya). 2) Hak Penggunaan Pribadi (Anda boleh memajangnya). 3) Hak Komersial (Anda boleh menjual merchandise dari gambar tersebut). Hak komersial hanya didapat jika tercantum jelas dalam lisensi proyek.' },
    { type: 'heading', level: 3, text: 'Contoh Kasus', id: 'contoh-kasus' },
    { type: 'paragraph', text: 'Banyak proyek NFT populer (seperti Bored Ape Yacht Club) memberikan hak komersial kepada pemegangnya, sehingga pemilik bisa membuat kaos atau restoran bermerek kera mereka. Namun, banyak proyek lain hanya memberikan hak pamer. Selalu baca lisensi proyek sebelum membeli.' },
    { type: 'warning', title: 'Penting', text: 'Membeli NFT dari karya yang dicuri (plagiarisme) tidak memberikan Anda hak apa pun, dan token tersebut bisa menjadi tidak berharga. Selalu verifikasi keaslian kreator.' },
  ],
  keyTakeaways: [
    'Membeli NFT tidak otomatis memberikan hak cipta (copyright).',
    'Anda memiliki token, namun hak penggunaan tergantung lisensi.',
    'Beberapa proyek memberikan hak komersial, beberapa tidak.',
    'Selalu cek lisensi dan keaslian kreator sebelum membeli.',
  ],
  references: [
    { title: 'Copyright and NFTs', url: 'https://www.copyright.gov/', source: 'U.S. Copyright Office' },
  ],
  relatedArticles: ['apa-itu-nft', 'manfaat-dan-penggunaan-nft'],
  previousArticle: 'manfaat-dan-penggunaan-nft',
  nextArticle: 'apa-itu-blockchain',
});
