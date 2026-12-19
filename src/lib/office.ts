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
    note: 'Where the work happens, in full view of Sanjay sir.',
    alt: 'Neha at her desk with Varun beside her and Sanjay at a desk behind, a sprint board and a city skyline beyond',
    image: openPlan,
  },
  {
    name: 'The meeting room',
    note: 'Glass walls, a roadmap on the screen and no way out.',
    alt: 'Sanjay, Aman and Neha at the meeting table, under a roadmap screen',
    image: meetingRoom,
  },
  {
    name: 'The pantry',
    note: 'Tea first. Label your food.',
    alt: 'Aman with his notebook and Neha at the pantry counter, a coffee machine and a water cooler behind them',
    image: pantry,
  },
  {
    name: 'The video call',
    note: 'Four tiles, one agenda, nobody sure who is on mute.',
    alt: 'Derek, Sanjay, Kevin and Neha in the four tiles of a video call',
    image: videoCall,
  },
];

export interface Phrase {
  term: string;
  meaning: string;
}

export const phrases: readonly Phrase[] = [
  { term: 'Circle back', meaning: 'We will return to this later. Later has not been scheduled.' },
  { term: 'Take this offline', meaning: 'Please stop saying that where the client can hear you.' },
  {
    term: 'Move the needle',
    meaning: 'Do something a chart would notice. Nobody has seen the chart.',
  },
  { term: 'Quick change', meaning: 'Neither of those things, sent on a Friday evening.' },
  { term: 'By Monday', meaning: 'What Kevin promised the client before anyone asked Sanjay.' },
  { term: 'Great opportunity for the team', meaning: 'Your weekend.' },
  { term: 'Learning opportunity', meaning: 'A disaster, as seen from HR.' },
];
