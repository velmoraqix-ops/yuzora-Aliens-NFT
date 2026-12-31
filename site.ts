export type SocialLink = {
  id: string;
  label: string;
  username?: string;
  url: string; // kosongkan jika belum ada. Jangan isi URL palsu.
  note?: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: 'YUZORA AI',
  tagline: 'Komunitas edukasi NFT, blockchain, cryptocurrency, dan Web3.',
  description:
    'Yuzora AI merupakan komunitas yang berfokus pada eksplorasi dan edukasi mengenai NFT, blockchain, cryptocurrency, dan teknologi Web3.',
  language: 'id',
  locale: 'id_ID',
  // Isi domain resmi saat sudah ada. Kosong = canonical tidak dirender (tidak ada domain palsu).
  siteUrl: '',
  ogImage: '/images/og-default.svg',
  twitterHandle: '',
  contactEmail: '',
  // tahun tampil otomatis di footer; nilai ini dipakai sebagai fallback.
  foundingYear: 2026,
} as const;

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Edukasi', href: '/edukasi' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Komunitas', href: '/komunitas' },
];

export const navCtas = {
  primary: { label: 'Jelajahi Edukasi', href: '/edukasi' },
  secondary: { label: 'Gabung Komunitas', href: '/komunitas' },
} as const;

export const footerLinks = {
  quick: [
    { label: 'Home', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Edukasi', href: '/edukasi' },
    { label: 'Roadmap', href: '/roadmap' },
    { label: 'Komunitas', href: '/komunitas' },
    { label: 'FAQ', href: '/faq' },
  ],
  education: [
    { label: 'NFT Fundamentals', href: '/edukasi?category=nft-fundamentals' },
    { label: 'Blockchain Fundamentals', href: '/edukasi?category=blockchain-fundamentals' },
    { label: 'Crypto & Wallet', href: '/edukasi?category=crypto-wallet' },
    { label: 'Web3 Ecosystem', href: '/edukasi?category=web3-ecosystem' },
  ],
  legal: [
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
} as const;

// Satu sumber konfigurasi kanal resmi. Isi url hanya setelah link resmi diberikan pemilik.
export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    username: '@yuzoraaliens',
    url: 'https://www.instagram.com/yuzoraaliens?hvrq=MWF6MmVvdXRyM3V4bA%3D%3D&utm_source=qr',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    username: '@yuzoraaliens.idn',
    url: 'https://www.tiktok.com/@yuzoraaliens.idn',
  },
  { id: 'discord', label: 'Discord', url: '', note: 'Segera Hadir' },
  { id: 'telegram', label: 'Telegram', url: '', note: 'Segera Hadir' },
  { id: 'x', label: 'X (Twitter)', url: '', note: 'Segera Hadir' },
  { id: 'youtube', label: 'YouTube', url: '', note: 'Segera Hadir' },
];

// Kanal resmi yang sudah aktif. Satu sumber untuk tombol di seluruh halaman.
export const officialSocials = socialLinks.filter((s) => s.url);

export function withSiteUrl(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, '');
  if (!base) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getCanonicalUrl(path: string): string | null {
  if (!siteConfig.siteUrl) return null;
  return withSiteUrl(path);
}

export function getAbsoluteImage(path: string): string {
  return getCanonicalUrl(path) ?? path;
}
