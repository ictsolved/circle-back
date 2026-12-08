import { cast } from './cast.ts';
import { followLinks, handle } from './site.ts';

export interface Question {
  question: string;
  answer: string;
}

const castList = new Intl.ListFormat('en-GB').format(
  cast.map((member) => `${member.name} (${member.job.toLowerCase().replace('the ', '')})`),
);

const platformList = new Intl.ListFormat('en-GB').format(followLinks.map((link) => link.name));

export const questions: readonly Question[] = [
  {
    question: 'What is Circle Back?',
    answer:
      'Circle Back is a daily animated office comedy in short vertical episodes, set in the open-plan office of a mid-size software company. It is 2D animation about what every office worker knows: pointless meetings, the quick call, reply-all disasters, deadline panic and appraisal season.',
  },
  {
    question: 'Who are the characters in Circle Back?',
    answer: `The five recurring characters are ${castList}.`,
  },
  {
    question: 'Where can I watch Circle Back?',
    answer: `Circle Back is on ${platformList} as ${handle}. Episodes that are public on YouTube can also be played on this site.`,
  },
  {
    question: 'How often are there new episodes?',
    answer: 'Circle Back is made as a daily show, one episode a day.',
  },
  {
    question: 'How long is an episode?',
    answer:
      'A sketch runs 20 to 60 seconds. A POV short runs 7 to 15 seconds and is made to loop. Every episode is vertical and stands alone, so you can start anywhere.',
  },
  {
    question: 'What does "circle back" mean?',
    answer:
      'In office jargon, to "circle back" is to return to a subject later. It is often used to end a discussion without deciding anything, sometimes for good.',
  },
  {
    question: 'Are the voices real people?',
    answer: 'No. The characters speak with synthetic voices.',
  },
];
