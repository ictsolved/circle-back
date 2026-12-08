import { XMLParser } from 'fast-xml-parser';

export interface Video {
  id: string;
  title: string;
  publishedAt: string;
}

// An episode's description carries the show's hashtag, so a video without it is not listed.
const episodeHashtag = /#CircleBack(?!\w)/i;

const videoIdPattern = /^[\w-]{11}$/;

function textOf(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === 'string' ? value : '';
}

function descriptionOf(entry: Record<string, unknown>): string {
  const group = entry['media:group'];
  return typeof group === 'object' && group !== null
    ? textOf(group as Record<string, unknown>, 'media:description')
    : '';
}

function toVideo(entry: Record<string, unknown>): Video | undefined {
  const id = textOf(entry, 'yt:videoId');
  const title = textOf(entry, 'title');
  const publishedAt = textOf(entry, 'published');
  const isValid = videoIdPattern.test(id) && !Number.isNaN(Date.parse(publishedAt));
  return isValid && episodeHashtag.test(descriptionOf(entry))
    ? { id, title, publishedAt }
    : undefined;
}

export function parseFeed(xml: string): Video[] {
  const parser = new XMLParser({ parseTagValue: false, isArray: (name) => name === 'entry' });
  const document = parser.parse(xml) as { feed?: { entry?: Record<string, unknown>[] } };
  if (document.feed === undefined) {
    throw new Error('The response is not a video feed.');
  }
  return (document.feed.entry ?? []).map(toVideo).filter((video) => video !== undefined);
}

// The feed holds only the newest entries, so older ones survive from the saved list.
export function mergeVideos(saved: readonly Video[], incoming: readonly Video[]): Video[] {
  const byId = new Map([...saved, ...incoming].map((video) => [video.id, video]));
  return [...byId.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}
