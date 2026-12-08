import { describe, expect, it } from 'vitest';
import { breadcrumbData, faqData, serialiseJsonLd, videoData } from './structured-data.ts';

const site = new URL('https://example.test');

describe('structured data', () => {
  it('writes breadcrumbs as absolute addresses', () => {
    expect(breadcrumbData(site, 'Cast', '/cast/')).toMatchObject({
      itemListElement: [
        { position: 1, item: 'https://example.test/' },
        { position: 2, name: 'Cast', item: 'https://example.test/cast/' },
      ],
    });
  });

  it('describes a video with an absolute thumbnail address', () => {
    const data = videoData(site, {
      id: 'abcdefghijk',
      heading: 'Ep 1: A',
      publishedAt: '2030-01-01T00:00:00Z',
      thumbnailPath: '/thumb.webp',
    });
    expect(data['thumbnailUrl']).toBe('https://example.test/thumb.webp');
  });

  it('cannot be closed early by a title', () => {
    expect(serialiseJsonLd([{ name: '</script>' }])).not.toContain('</script>');
  });
});

describe('faqData', () => {
  it('repeats each question and answer word for word', () => {
    expect(faqData([{ question: 'Who?', answer: 'Them.' }])['mainEntity']).toEqual([
      { '@type': 'Question', name: 'Who?', acceptedAnswer: { '@type': 'Answer', text: 'Them.' } },
    ]);
  });
});
