import type { ImageMetadata } from 'astro';
import saved from '../data/videos.json';
import type { Video } from './feed.ts';

export interface ListedVideo extends Video {
  heading: string;
  url: string;
  thumbnail?: ImageMetadata;
}

const thumbnails = import.meta.glob<{ default: ImageMetadata }>('../assets/thumbs/*.jpg', {
  eager: true,
});

export function headingOf(title: string): string {
  return title.replace(/^Circle Back \|\s*/, '');
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(iso),
  );
}

function listed(video: Video): ListedVideo {
  const thumbnail = thumbnails[`../assets/thumbs/${video.id}.jpg`]?.default;
  return {
    ...video,
    heading: headingOf(video.title),
    url: `https://www.youtube.com/shorts/${video.id}`,
    ...(thumbnail && { thumbnail }),
  };
}

export const videos: readonly ListedVideo[] = (saved as Video[]).map(listed);
