import { followLinks, siteName, tagline } from './site.ts';

export type JsonLd = Record<string, unknown>;

export function seriesData(site: URL): JsonLd[] {
  const url = new URL('/', site).href;
  return [
    { '@type': 'WebSite', '@id': `${url}#website`, url, name: siteName, inLanguage: 'en' },
    {
      '@type': 'CreativeWorkSeries',
      '@id': `${url}#series`,
      url,
      name: siteName,
      description: tagline,
      genre: 'Comedy',
      inLanguage: 'en',
      image: new URL('/og.png', site).href,
      sameAs: followLinks.map((link) => link.url),
    },
  ];
}

export function characterData(
  site: URL,
  characters: readonly { name: string; intro: string }[],
): JsonLd {
  return {
    '@type': 'CreativeWorkSeries',
    '@id': `${new URL('/', site).href}#series`,
    character: characters.map(({ name, intro }) => ({
      '@type': 'Person',
      name,
      description: intro,
    })),
  };
}

export function faqData(questions: readonly { question: string; answer: string }[]): JsonLd {
  return {
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function breadcrumbData(site: URL, name: string, path: string): JsonLd {
  const steps = [
    { name: 'Home', path: '/' },
    { name, path },
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: steps.map((step, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: step.name,
      item: new URL(step.path, site).href,
    })),
  };
}

export function videoData(
  site: URL,
  video: { id: string; heading: string; publishedAt: string; thumbnailPath: string },
): JsonLd {
  return {
    '@type': 'VideoObject',
    name: video.heading,
    description: `${video.heading}. An episode of ${siteName}, a daily animated office comedy.`,
    uploadDate: video.publishedAt,
    thumbnailUrl: new URL(video.thumbnailPath, site).href,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    partOfSeries: { '@id': `${new URL('/', site).href}#series` },
  };
}

// "<" is escaped so that a video title can never close the script element.
export function serialiseJsonLd(items: readonly JsonLd[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replaceAll(
    '<',
    '\\u003c',
  );
}
