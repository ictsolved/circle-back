import type { ImageMetadata } from 'astro';
import derekBlink from '../assets/art/derek-blink.png';
import derekReact from '../assets/art/derek-react.png';
import derekRest from '../assets/art/derek-rest.png';
import jessBlink from '../assets/art/jess-blink.png';
import jessReact from '../assets/art/jess-react.png';
import jessRest from '../assets/art/jess-rest.png';
import kevinBlink from '../assets/art/kevin-blink.png';
import kevinReact from '../assets/art/kevin-react.png';
import kevinRest from '../assets/art/kevin-rest.png';
import lindaBlink from '../assets/art/linda-blink.png';
import lindaReact from '../assets/art/linda-react.png';
import lindaRest from '../assets/art/linda-rest.png';
import tomBlink from '../assets/art/tom-blink.png';
import tomReact from '../assets/art/tom-react.png';
import tomRest from '../assets/art/tom-rest.png';

export interface CastMember {
  id: 'derek' | 'jess' | 'tom' | 'linda' | 'kevin';
  name: string;
  job: string;
  age: number;
  look: string;
  intro: string;
  habit: string;
  catchphrase?: string;
  carries: string;
  prompt: string;
  reaction: string;
  art: { rest: ImageMetadata; blink: ImageMetadata; react: ImageMetadata };
}

export const cast: readonly CastMember[] = [
  {
    id: 'derek',
    name: 'Derek',
    job: 'The manager',
    age: 45,
    look: 'Derek in a pale blue shirt and loosened navy tie, holding a mug',
    intro:
      'Derek speaks fluent buzzword and has no idea what anyone does. Neither fact has slowed him down. If there is a problem, there will be a meeting; if there are too many meetings, there will be a meeting about that.',
    habit: 'Scheduling a meeting about meetings.',
    catchphrase: "Let's take this offline.",
    carries: 'A mug, and a tie pulled just loose enough to look busy.',
    prompt: 'Ask what anyone here does',
    reaction: 'Derek stares, wide-eyed.',
    art: { rest: derekRest, blink: derekBlink, react: derekReact },
  },
  {
    id: 'jess',
    name: 'Jess',
    job: 'Senior developer',
    age: 31,
    look: 'Jess with a black bob, dark glasses and a teal check overshirt',
    intro:
      'Competent, tired and deadpan. Jess is usually the only person in the room who knows how the thing works, which is why everyone keeps asking her for another one. Watch her face: that is where the joke lands.',
    habit: 'Saying everything with one look.',
    carries: 'Dark-rimmed glasses and a teal flannel, sleeves already rolled.',
    prompt: 'Say you need it by Friday',
    reaction: 'Jess raises one eyebrow.',
    art: { rest: jessRest, blink: jessBlink, react: jessReact },
  },
  {
    id: 'tom',
    name: 'Tom',
    job: 'The intern',
    age: 22,
    look: 'Tom with ginger hair, freckles and a mustard polo, holding a notebook',
    intro:
      'Eager, delighted to be here and ready to help with anything at all, including things he should not touch. Tom broke production on day one and remains very happy to help.',
    habit: 'Saying yes to everything.',
    carries: 'A blue notebook, a red lanyard and a polo one size too big.',
    prompt: 'Mention production',
    reaction: 'Tom looks worried.',
    art: { rest: tomRest, blink: tomBlink, react: tomReact },
  },
  {
    id: 'linda',
    name: 'Linda',
    job: 'Human resources',
    age: 50,
    look: 'Linda with short curls, a coral cardigan and a gold pendant',
    intro:
      'Relentlessly cheerful. The server is down, the client is furious and the printer has opinions: Linda sees growth everywhere and would love to hear how that made you feel.',
    habit: 'Finding the bright side of every disaster.',
    catchphrase: "It's a learning opportunity!",
    carries: 'A coral cardigan, a gold pendant and unshakeable optimism.',
    prompt: 'Report that nothing went wrong',
    reaction: 'Linda is genuinely startled.',
    art: { rest: lindaRest, blink: lindaBlink, react: lindaReact },
  },
  {
    id: 'kevin',
    name: 'Kevin',
    job: 'Sales',
    age: 35,
    look: 'Kevin with a tall quiff and a navy suit, holding a silver phone',
    intro:
      'Kevin has never met a feature he could not sell, whether or not it exists. The client hears yes on Monday. Jess hears about it afterwards, along with the deadline.',
    habit: 'Promising features first and asking Jess for them by Friday.',
    carries: 'A silver phone, a red pocket square and total confidence.',
    prompt: 'Ask if that feature exists',
    reaction: 'Kevin narrows his eyes.',
    art: { rest: kevinRest, blink: kevinBlink, react: kevinReact },
  },
];

export function castMember(id: CastMember['id']): CastMember {
  const member = cast.find((candidate) => candidate.id === id);
  if (!member) {
    throw new Error(`No cast member called ${id}.`);
  }
  return member;
}
