export type { ArticleCategory, ArticleLevel, CategoryIcon, EducationCategory, LearningPath, ContentBlock, ArticleReference, Article, ArticleInput } from './education/types';
export { defineArticle } from './education/types';
export { categories } from './education/categories';
export { learningPaths } from './education/learning-paths';

import type { Article, ArticleLevel } from './education/types';
import { categories } from './education/categories';

import { apaItuNft } from './education/articles/apa-itu-nft';
import { perbedaanNftDanCryptocurrency } from './education/articles/perbedaan-nft-dan-cryptocurrency';
import { bagaimanaCaraKerjaNft } from './education/articles/bagaimana-cara-kerja-nft';
import { manfaatDanPenggunaanNft } from './education/articles/manfaat-dan-penggunaan-nft';
import { kepemilikanNftDanHakCipta } from './education/articles/kepemilikan-nft-dan-hak-cipta';
import { apaItuBlockchain } from './education/articles/apa-itu-blockchain';
import { bagaimanaCaraKerjaBlockchain } from './education/articles/bagaimana-cara-kerja-blockchain';
import { apaItuSmartContract } from './education/articles/apa-itu-smart-contract';
import { networkGasFeeDanLayer2 } from './education/articles/network-gas-fee-dan-layer-2';
import { apaItuCryptoWallet } from './education/articles/apa-itu-crypto-wallet';
import { publicKeyPrivateKeySeedPhrase } from './education/articles/public-key-private-key-dan-seed-phrase';
import { jenisJenisCryptoWallet } from './education/articles/jenis-jenis-crypto-wallet';
import { memahamiTransaksiCryptocurrency } from './education/articles/memahami-transaksi-cryptocurrency';
import { apaItuNftMarketplace } from './education/articles/apa-itu-nft-marketplace';
import { apaItuMintingNft } from './education/articles/apa-itu-minting-nft';
import { membeliDanMenjualNft } from './education/articles/membeli-dan-menjual-nft';
import { nftMetadataDanPenyimpananDigital } from './education/articles/nft-metadata-dan-penyimpanan-digital';
import { apaItuWeb3 } from './education/articles/apa-itu-web3';
import { web2VsWeb3 } from './education/articles/web2-vs-web3';
import { apaItuDapp } from './education/articles/apa-itu-dapp';
import { daoDanCommunityGovernance } from './education/articles/dao-dan-community-governance';
import { mengenalPenipuanNftDanCrypto } from './education/articles/mengenal-penipuan-nft-dan-crypto';
import { caraMelindungiCryptoWallet } from './education/articles/cara-melindungi-crypto-wallet';
import { caraMemeriksaKeaslianNftCollection } from './education/articles/cara-memeriksa-keaslian-nft-collection';
import { nftApprovalDanTransactionSafety } from './education/articles/nft-approval-dan-transaction-safety';
import { standarTokenErc721DanErc1155 } from './education/articles/standar-token-erc-721-dan-erc-1155';
import { onChainVsOffChainNft } from './education/articles/on-chain-vs-off-chain-nft';
import { nftRarityDanValuation } from './education/articles/nft-rarity-dan-valuation';
import { nftInteroperabilityDanDigitalOwnership } from './education/articles/nft-interoperability-dan-digital-ownership';

export const levels: { value: ArticleLevel; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export const articles: Article[] = [
  apaItuNft,
  perbedaanNftDanCryptocurrency,
  bagaimanaCaraKerjaNft,
  manfaatDanPenggunaanNft,
  kepemilikanNftDanHakCipta,
  apaItuBlockchain,
  bagaimanaCaraKerjaBlockchain,
  apaItuSmartContract,
  networkGasFeeDanLayer2,
  apaItuCryptoWallet,
  publicKeyPrivateKeySeedPhrase,
  jenisJenisCryptoWallet,
  memahamiTransaksiCryptocurrency,
  apaItuNftMarketplace,
  apaItuMintingNft,
  membeliDanMenjualNft,
  nftMetadataDanPenyimpananDigital,
  apaItuWeb3,
  web2VsWeb3,
  apaItuDapp,
  daoDanCommunityGovernance,
  mengenalPenipuanNftDanCrypto,
  caraMelindungiCryptoWallet,
  caraMemeriksaKeaslianNftCollection,
  nftApprovalDanTransactionSafety,
  standarTokenErc721DanErc1155,
  onChainVsOffChainNft,
  nftRarityDanValuation,
  nftInteroperabilityDanDigitalOwnership,
];

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getPublishedArticles() {
  return articles.filter((a) => a.published);
}

export function getArticlesByCategory(categoryId: string) {
  return articles.filter((a) => a.category === categoryId);
}

export function getCategoryLabel(id: string) {
  return getCategoryById(id)?.title ?? id;
}

export function getLevelLabel(level: ArticleLevel | string) {
  return levels.find((l) => l.value === level)?.label ?? level;
}

export function countArticlesByCategory(categoryId: string): number {
  return articles.filter((a) => a.category === categoryId).length;
}
