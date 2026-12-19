// Adds the channel's new public videos to the saved list. A failed feed leaves the list as it is
// and does not fail the build.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { mergeVideos, parseFeed, type Video } from '../src/lib/feed.ts';
import { channelId } from '../src/lib/site.ts';
import { verticalFrame } from '../src/lib/thumbnail.ts';

const listFile = new URL('../src/data/videos.json', import.meta.url);
const thumbnailFolder = new URL('../src/assets/thumbs/', import.meta.url);
const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
// Vertical first: Shorts have a 9:16 thumbnail that not every video offers.
const thumbnailNames = ['oardefault', 'maxresdefault', 'hqdefault'];

async function download(url: string): Promise<Response> {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) {
    throw new Error(`${url} answered ${response.status}`);
  }
  return response;
}

async function vertical(picture: Buffer): Promise<Buffer> {
  const { width, height } = await sharp(picture).metadata();
  const frame = verticalFrame(width, height);
  return frame ? sharp(picture).extract(frame).jpeg({ quality: 90 }).toBuffer() : picture;
}

async function saveThumbnail(video: Video): Promise<void> {
  const file = new URL(`${video.id}.jpg`, thumbnailFolder);
  if (existsSync(file)) {
    return;
  }
  for (const name of thumbnailNames) {
    try {
      const response = await download(`https://i.ytimg.com/vi/${video.id}/${name}.jpg`);
      await writeFile(file, await vertical(Buffer.from(await response.arrayBuffer())));
      return;
    } catch (error) {
      console.warn(`::warning::Thumbnail not saved: ${String(error)}`);
    }
  }
}

const saved = JSON.parse(await readFile(listFile, 'utf8')) as Video[];
let videos = saved;
try {
  videos = mergeVideos(saved, parseFeed(await (await download(feedUrl)).text()));
} catch (error) {
  console.warn(`::warning::Feed not read, keeping the saved list: ${String(error)}`);
}
await writeFile(listFile, `${JSON.stringify(videos, null, 2)}\n`);
await mkdir(thumbnailFolder, { recursive: true });
for (const video of videos) {
  await saveThumbnail(video);
}
console.log(`${videos.length} videos listed.`);
