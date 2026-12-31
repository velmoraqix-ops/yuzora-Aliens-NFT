import type { LearningPath } from './types';

export const learningPaths: LearningPath[] = [
  {
    id: 'nft-beginner',
    title: 'NFT Beginner',
    description: 'Jalur pembelajaran untuk mengenal NFT dari konsep paling dasar hingga memahami kepemilikan dan penggunaannya.',
    articleSlugs: [
      'apa-itu-nft',
      'perbedaan-nft-dan-cryptocurrency',
      'bagaimana-cara-kerja-nft',
      'manfaat-dan-penggunaan-nft',
      'kepemilikan-nft-dan-hak-cipta',
    ],
  },
  {
    id: 'blockchain-web3',
    title: 'Blockchain & Web3',
    description: 'Pelajari teknologi yang menjadi fondasi ekosistem Web3 serta bagaimana berbagai aplikasi dapat memanfaatkannya.',
    articleSlugs: [
      'apa-itu-blockchain',
      'bagaimana-cara-kerja-blockchain',
      'apa-itu-smart-contract',
      'apa-itu-web3',
      'web2-vs-web3',
      'apa-itu-dapp',
      'dao-dan-community-governance',
    ],
  },
  {
    id: 'nft-security-advanced',
    title: 'NFT Security & Advanced',
    description: 'Pelajari keamanan aset digital dan konsep teknis NFT yang lebih mendalam.',
    articleSlugs: [
      'apa-itu-crypto-wallet',
      'public-key-private-key-dan-seed-phrase',
      'mengenal-penipuan-nft-dan-crypto',
      'cara-melindungi-crypto-wallet',
      'nft-approval-dan-transaction-safety',
      'standar-token-erc-721-dan-erc-1155',
      'on-chain-vs-off-chain-nft',
    ],
  },
];
