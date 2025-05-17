interface Journal {
  id: string;
  content: Content[];
  summary?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Content {
  id: string;
  question: string;
  research: string;
  response?: string;
}

export const JOURNAL_PROMPTS: Content[] = [
  {
    id: '1',
    question: 'What made you laugh the hardest together this year?',
    research:
      'Studies show shared humor and laughter create powerful bonding experiences in relationships.',
  },
  {
    id: '2',
    question:
      "What little everyday moment between you two this year made you think, 'This is why we work so well together'?",
    research:
      'Relationship research indicates noticing and appreciating small moments is more crucial for emotional connection than focusing solely on major milestones.',
  },
  {
    id: '3',
    question:
      'What tradition or ritual did you enjoy most together this year? Or what new one did you create?',
    research:
      'Couples who maintain meaningful rituals report stronger relationship stability across different life stages.',
  },
  {
    id: '4',
    question:
      "What's something new you discovered about each other this year, even after all this time together?",
    research:
      'Long-term couples who continue to learn new things about each other report higher relationship satisfaction.',
  },
  {
    id: '5',
    question:
      'What was the most meaningful gift you gave to each other this year?',
    research:
      'Research shows giving and receiving gifts strengthens emotional connections between partners.',
  },
  {
    id: '6',
    question:
      'What moment together this year made you feel closest to each other? What about it surprised you?',
    research:
      'Research shows 45 minutes of "reciprocal self-disclosure" can dramatically increase feelings of closeness between people.',
  },
  {
    id: '7',
    question:
      "What challenge did you overcome together this year? What did you learn about your relationship that you didn't know before?",
    research:
      'Studies show couples who celebrate successes and support each other through difficulties develop stronger bonds through a process called "capitalization."',
  },
  {
    id: '8',
    question:
      'How did you help each other grow as individuals this year? How has that made your relationship better?',
    research:
      "Research with over 500,000 participants shows recognizing your partner's preferred expressions of love is associated with greater relationship satisfaction.",
  },
  {
    id: '9',
    question:
      "What's one moment from this year you'd put in a time capsule to open together years from now? Why is it special to your story as a couple?",
    research:
      'Studies show probing personal questions help couples create a shared narrative about their relationship that strengthens their bond over time.',
  },
  {
    id: '10',
    question:
      "What's one thing your partner did this year that you're especially grateful for, and why did it matter so much to you?",
    research:
      '2010 study in the Journal of Personality and Social Psychology found that expressing gratitude serves a "find, remind, and bind" function in relationships. Couples who regularly express specific gratitude report higher relationship satisfaction.',
  },
];

export const PROMPTS = JOURNAL_PROMPTS.map((prompt) => prompt.question);
export const RESEARCH = JOURNAL_PROMPTS.map((prompt) => prompt.research);
