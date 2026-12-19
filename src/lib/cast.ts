import type { ImageMetadata } from 'astro';
import amanBlink from '../assets/art/aman-blink.png';
import amanReact from '../assets/art/aman-react.png';
import amanRest from '../assets/art/aman-rest.png';
import derekBlink from '../assets/art/derek-blink.png';
import derekReact from '../assets/art/derek-react.png';
import derekRest from '../assets/art/derek-rest.png';
import kevinBlink from '../assets/art/kevin-blink.png';
import kevinReact from '../assets/art/kevin-react.png';
import kevinRest from '../assets/art/kevin-rest.png';
import lindaBlink from '../assets/art/linda-blink.png';
import lindaReact from '../assets/art/linda-react.png';
import lindaRest from '../assets/art/linda-rest.png';
import nehaBlink from '../assets/art/neha-blink.png';
import nehaReact from '../assets/art/neha-react.png';
import nehaRest from '../assets/art/neha-rest.png';
import sanjayBlink from '../assets/art/sanjay-blink.png';
import sanjayReact from '../assets/art/sanjay-react.png';
import sanjayRest from '../assets/art/sanjay-rest.png';
import varunBlink from '../assets/art/varun-blink.png';
import varunReact from '../assets/art/varun-react.png';
import varunRest from '../assets/art/varun-rest.png';

export type Side = 'office' | 'overseas';

export interface CastMember {
  id: 'neha' | 'sanjay' | 'aman' | 'varun' | 'derek' | 'linda' | 'kevin';
  name: string;
  side: Side;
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
    id: 'neha',
    name: 'Neha',
    side: 'office',
    job: 'Senior developer',
    age: 29,
    look: 'Neha with her hair in a low bun, dark glasses and a plum kurta, an ID card on a blue lanyard',
    intro:
      'Neha holds the whole project together. Competent, tired and dry, she says what everyone else is thinking.',
    habit: 'Holding the whole project together.',
    carries: 'Dark glasses, a plum kurta and an ID card on a blue lanyard.',
    prompt: 'Ask for one more small change',
    reaction: "Neha's eyes go wide.",
    art: { rest: nehaRest, blink: nehaBlink, react: nehaReact },
  },
  {
    id: 'sanjay',
    name: 'Sanjay',
    side: 'office',
    job: 'Delivery manager',
    age: 44,
    look: 'Sanjay in a lavender shirt and maroon tie, holding his phone',
    intro:
      'Sanjay sir says yes to every client before the call ends, then calls it a great opportunity for the team.',
    habit: 'Saying yes before the call ends.',
    catchphrase: 'Great opportunity for the team!',
    carries: 'His phone, always, and a maroon tie pulled a little loose.',
    prompt: 'Ask him to say no to the client',
    reaction: 'Sanjay looks worried.',
    art: { rest: sanjayRest, blink: sanjayBlink, react: sanjayReact },
  },
  {
    id: 'aman',
    name: 'Aman',
    side: 'office',
    job: 'Fresher',
    age: 22,
    look: 'Aman in a green company polo, holding an orange notebook',
    intro:
      'Three months in and keen, Aman writes everything down and asks the question nobody else will, out loud, in the meeting.',
    habit: 'Asking the question out loud, in the meeting.',
    carries: 'An orange spiral notebook and a green company polo.',
    prompt: 'Say the weekend is cancelled',
    reaction: "Aman's face falls.",
    art: { rest: amanRest, blink: amanBlink, react: amanReact },
  },
  {
    id: 'varun',
    name: 'Varun',
    side: 'office',
    job: 'Lateral hire',
    age: 30,
    look: 'Varun in a sand check overshirt over a black tee, holding a silver phone',
    intro:
      "Eight years of experience on paper and a big company's name on his profile. Varun speaks in frameworks.",
    habit: 'Speaking in frameworks.',
    carries: 'A silver phone, a gold watch and a sand check overshirt.',
    prompt: 'Ask him to write the code himself',
    reaction: 'Varun looks worried.',
    art: { rest: varunRest, blink: varunBlink, react: varunReact },
  },
  {
    id: 'derek',
    name: 'Derek',
    side: 'overseas',
    job: 'Head of product at the client',
    age: 45,
    look: 'Derek in a navy quarter-zip over a pale blue shirt, holding a mug',
    intro:
      'Derek speaks fluent buzzword: circle back, move the needle, take this offline. His quick changes tend to arrive on a Friday evening.',
    habit: 'Quick changes on a Friday evening.',
    catchphrase: "Let's circle back.",
    carries: 'A white mug with a blue band, and a navy quarter-zip.',
    prompt: 'Say no to the quick change',
    reaction: 'Derek stares, wide-eyed.',
    art: { rest: derekRest, blink: derekBlink, react: derekReact },
  },
  {
    id: 'linda',
    name: 'Linda',
    side: 'overseas',
    job: 'HR at the parent company',
    age: 50,
    look: 'Linda with short curls, a coral cardigan and a gold pendant',
    intro:
      'Relentlessly cheerful on every call. To Linda, every disaster is a learning opportunity.',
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
    side: 'overseas',
    job: 'Head of sales at the client',
    age: 35,
    look: 'Kevin with a tall quiff and a navy suit, holding a silver phone',
    intro:
      'Kevin sells features that do not exist yet. The client hears yes first; the team hears about it afterwards.',
    habit: 'Selling features that do not exist yet.',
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

const sideNames: Record<Side, string> = {
  office: 'In the office',
  overseas: 'Overseas, mostly on calls',
};

export const sides = (['office', 'overseas'] as const).map((side) => ({
  side,
  name: sideNames[side],
  members: cast.filter((member) => member.side === side),
}));
