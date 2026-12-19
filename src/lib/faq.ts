import { followLinks, handle } from './site.ts';

export interface Question {
  question: string;
  answer: string;
}

const platformList = new Intl.ListFormat('en-GB').format(followLinks.map((link) => link.name));

export const questions: readonly Question[] = [
  {
    question: 'What is Circle Back?',
    answer:
      'Circle Back is an English animated office comedy told in running stories, set in a software services company with clients overseas.',
  },
  {
    question: 'Who are the characters in Circle Back?',
    answer:
      "In the office: Neha, the senior developer; Sanjay, the delivery manager; Aman, the fresher; and Varun, the lateral hire. Overseas, mostly on calls: Derek, the client's head of product; Linda, from HR at the parent company; and Kevin, the client's head of sales.",
  },
  {
    question: 'Where can I watch Circle Back?',
    answer: `Circle Back is on ${platformList} as ${handle}. Episodes that are public on YouTube can also be played on this site.`,
  },
  {
    question: 'How often are there new episodes?',
    answer:
      'One episode a day at 17:00 UTC, on YouTube Shorts, TikTok, Instagram Reels and Facebook Reels.',
  },
  {
    question: 'How long is an episode?',
    answer: 'About a minute, sometimes two.',
  },
  {
    question: 'What does "circle back" mean?',
    answer:
      'In office jargon, to "circle back" is to return to a subject later. It is often used to end a discussion without deciding anything, sometimes for good.',
  },
];
