import { defineArticle } from '../types';

export const nftApprovalDanTransactionSafety = defineArticle({
  id: 'sec-004',
  slug: 'nft-approval-dan-transaction-safety',
  title: 'NFT Approval dan Transaction Safety',
  description: 'Memahami izin (approval) smart contract yang sering menjadi celah penguras wallet.',
  category: 'nft-security',
  level: 'advanced',
  readingTime: 7,
  updatedAt: '2026-01-15',
  tags: ['approval', 'transaction', 'smart-contract'],
  keywords: ['token approval', 'revoke approval', 'transaction safety', 'setApprovalForAll'],
  content: [
    { type: 'paragraph', text: 'Banyak wallet dikuras bukan karena seed phrase bocor, tapi karena pemiliknya tanpa sadar memberikan "izin" (approval) kepada smart contract jahat.' },
    { type: 'heading', level: 3, text: 'Apa Itu Approval?', id: 'approval' },
    { type: 'paragraph', text: 'Saat berinteraksi dengan marketplace atau dApp, Anda sering diminta memberi izin agar smart contract bisa memindahkan token/NFT Anda. Ini normal untuk transaksi. Bahayanya, jika Anda memberi izin ke situs palsu, mereka bisa mengambil semua aset Anda tanpa perlu tanda tangan lagi.' },
    { type: 'heading', level: 3, text: 'Jenis Approval Berbahaya', id: 'bahaya' },
    { type: 'list', items: [
      'Unlimited token approval: memberi izin mengambil token dalam jumlah tak terbatas.',
      'SetApprovalForAll: memberi izin mengakses SEMUA NFT dalam satu koleksi.'
    ]},
    { type: 'heading', level: 3, text: 'Cara Aman', id: 'cara-aman' },
    { type: 'list', items: [
      'Baca pesan tanda tangan di wallet dengan teliti.',
      'Jangan asal klik "Approve" di situs yang tidak dipercaya.',
      'Rutin cabut izin (revoke) yang tidak dipakai melalui alat revoke terpercaya.',
      'Gunakan wallet terpisah untuk mencoba situs baru.'
    ]},
  ],
  keyTakeaways: [
    'Approval memberi izin smart contract mengakses aset Anda.',
    'Izin ke situs jahat bisa menguras wallet.',
    'Pahami apa yang Anda tandatangani sebelum konfirmasi.',
    'Rutin lakukan revoke approval yang sudah tidak diperlukan.'
  ],
  references: [
    { title: 'Token approvals', url: 'https://ethereum.org/en/guides/how-to-revoke-token-access/', source: 'Ethereum.org' },
  ],
  relatedArticles: ['cara-melindungi-crypto-wallet', 'apa-itu-smart-contract'],
  previousArticle: 'cara-memeriksa-keaslian-nft-collection',
  nextArticle: 'standar-token-erc-721-dan-erc-1155',
});
