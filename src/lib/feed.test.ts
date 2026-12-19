import { describe, expect, it } from 'vitest';
import { mergeVideos, parseFeed } from './feed.ts';

const entry = (id: string, title: string, published: string, description = '#CircleBack') =>
  `<entry><yt:videoId>${id}</yt:videoId><title>${title}</title><published>${published}</published><media:group><media:description>${description}</media:description></media:group></entry>`;

const feed = (entries: string) =>
  `<?xml version="1.0"?><feed xmlns:yt="y"><title>Circle Back</title>${entries}</feed>`;

describe('parseFeed', () => {
  it('reads a single episode with an escaped title', () => {
    const xml = feed(entry('abcdefghijk', 'Ep 1: Q&amp;A', '2030-01-02T17:00:00+00:00'));
    expect(parseFeed(xml)).toEqual([
      {
        id: 'abcdefghijk',
        title: 'Ep 1: Q&A',
        publishedAt: '2030-01-02T17:00:00+00:00',
      },
    ]);
  });

  it('lists nothing for a channel with no public videos', () => {
    expect(parseFeed(feed(''))).toEqual([]);
  });

  it('leaves out videos that are not episodes of the show', () => {
    const xml = feed(
      entry('abcdefghijk', 'Holiday clip', '2020-07-20T00:00:00+00:00', 'Beach #Holiday'),
    );
    expect(parseFeed(xml)).toEqual([]);
  });

  it('leaves out entries with a malformed id', () => {
    const xml = feed(entry('../../etc', 'Ep 1: A', '2030-01-02T17:00:00+00:00'));
    expect(parseFeed(xml)).toEqual([]);
  });

  it.each(['<html><body>Error 404</body></html>', 'Service unavailable', ''])(
    'rejects a response that is not a feed: %s',
    (response) => {
      expect(() => parseFeed(response)).toThrow();
    },
  );
});

describe('mergeVideos', () => {
  const older = { id: 'a', title: 'Old', publishedAt: '2030-01-01T00:00:00Z' };
  const newer = { id: 'b', title: 'New', publishedAt: '2030-01-02T00:00:00Z' };

  it('keeps saved videos the feed no longer holds, newest first', () => {
    expect(mergeVideos([older], [newer])).toEqual([newer, older]);
  });

  it('takes the current title from the feed', () => {
    expect(mergeVideos([older], [{ ...older, title: 'Renamed' }])).toEqual([
      { ...older, title: 'Renamed' },
    ]);
  });

  it('keeps the list when the feed is empty', () => {
    expect(mergeVideos([newer, older], [])).toEqual([newer, older]);
  });
});
