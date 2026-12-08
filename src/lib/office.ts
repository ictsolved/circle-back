import type { ImageMetadata } from 'astro';
import meetingRoom from '../assets/art/scene-meeting-room.webp';
import openPlan from '../assets/art/scene-office.webp';
import pantry from '../assets/art/scene-pantry.webp';
import videoCall from '../assets/art/scene-video-call.webp';

export interface Room {
  name: string;
  note: string;
  alt: string;
  image: ImageMetadata;
}

export const rooms: readonly Room[] = [
  {
    name: 'The open-plan office',
    note: 'Where work is meant to happen, in full view of Derek.',
    alt: 'Jess and Derek at the front desk, with a sprint board, monitors and a city skyline behind them',
    image: openPlan,
  },
  {
    name: 'The meeting room',
    note: 'Glass walls, a roadmap on the screen and no way out.',
    alt: 'Derek presents beside a roadmap screen while Kevin and Linda sit at the table',
    image: meetingRoom,
  },
  {
    name: 'The pantry',
    note: 'Coffee first. Label your food.',
    alt: 'Tom and Linda at the pantry table, with a shelf of mugs and a coffee machine behind them',
    image: pantry,
  },
  {
    name: 'The video call',
    note: 'Four tiles, one agenda, nobody sure who is on mute.',
    alt: 'Derek, Jess, Tom and Kevin in the four tiles of a video call',
    image: videoCall,
  },
];

export interface Phrase {
  term: string;
  meaning: string;
}

export const phrases: readonly Phrase[] = [
  { term: 'Circle back', meaning: 'We will return to this later. Later has not been scheduled.' },
  { term: 'Take this offline', meaning: 'Please stop saying that where people can hear you.' },
  {
    term: 'Move the needle',
    meaning: 'Do something a chart would notice. Nobody has seen the chart.',
  },
  { term: 'Quick call', meaning: 'Neither of those things.' },
  { term: 'By Friday', meaning: 'What Kevin told the client before he told Jess.' },
  { term: 'Learning opportunity', meaning: 'A disaster, as seen from HR.' },
  { term: 'Meeting about meetings', meaning: "Derek's finest work." },
];
