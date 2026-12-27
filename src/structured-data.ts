import { authorName, snsLinks } from './sns-links';

interface ArticleInfo {
  title: string;
  description?: string;
  pageUrl: string;
  siteUrl: string;
  date: Date;
  updated?: Date;
  /** 記事のサムネイル。無い記事では項目ごと出さない（サイトのロゴで代用しない） */
  imageUrl?: string;
}

/**
 * 検索エンジン向けの記事の情報（JSON-LD の BlogPosting）
 * https://developers.google.com/search/docs/appearance/structured-data/article
 */
export function articleJsonLd({ title, description, pageUrl, siteUrl, date, updated, imageUrl }: ArticleInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: pageUrl,
    headline: title,
    description,
    image: imageUrl ? [imageUrl] : undefined,
    datePublished: date.toISOString(),
    dateModified: updated?.toISOString(),
    inLanguage: 'ja',
    author: {
      '@type': 'Person',
      name: authorName,
      sameAs: snsLinks.map((link) => link.url),
    },
    publisher: {
      '@type': 'Organization',
      name: '一留底辺ブログ',
      url: new URL('/', siteUrl).href,
      logo: new URL('/site-icon.png', siteUrl).href,
    },
  };
}

/** script タグの中に安全に書ける文字列にする（題名に </script> があっても閉じない） */
export function toJsonLdText(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
