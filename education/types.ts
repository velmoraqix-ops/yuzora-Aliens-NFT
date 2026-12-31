export type ArticleCategory =
  | 'nft-fundamentals'
  | 'blockchain-fundamentals'
  | 'crypto-wallet'
  | 'nft-marketplace'
  | 'web3-ecosystem'
  | 'nft-security'
  | 'advanced-nft';

export type ArticleLevel = 'beginner' | 'intermediate' | 'advanced';

export type CategoryIcon = 'nft' | 'chain' | 'wallet' | 'market' | 'web3' | 'shield' | 'advanced';

export interface EducationCategory {
  id: ArticleCategory;
  title: string;
  shortTitle: string;
  description: string;
  level: string; // display label (can be range)
  icon: CategoryIcon;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  articleSlugs: string[];
}

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string; id: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'note'; title?: string; text: string }
  | { type: 'warning'; title?: string; text: string }
  | { type: 'quote'; text: string };

export interface ArticleReference {
  title: string;
  url: string;
  source: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  level: ArticleLevel;
  readingTime: number;
  updatedAt: string; // YYYY-MM-DD, tanggal konten ditinjau/ditulis
  tags: string[];
  keywords: string[];
  content: ContentBlock[];
  keyTakeaways: string[];
  references: ArticleReference[];
  relatedArticles: string[]; // slugs
  previousArticle?: string; // slug
  nextArticle?: string; // slug
  // compat fields for existing components
  excerpt: string;
  published: boolean;
  created: string;
  updated: string;
  body: string[];
}

export interface ArticleInput extends Omit<Article, 'excerpt' | 'published' | 'created' | 'updated' | 'body'> {}

export function defineArticle(input: ArticleInput): Article {
  const plainBody = input.content
    .filter((b): b is Extract<ContentBlock, { type: 'paragraph' }> => b.type === 'paragraph')
    .map((b) => b.text);
  return {
    ...input,
    excerpt: input.description,
    published: true,
    created: input.updatedAt,
    updated: input.updatedAt,
    body: plainBody,
  };
}
