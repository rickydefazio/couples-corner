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
    question:
      "What shared experience this year made you both feel most connected to each other, and how did it strengthen your bond in ways you didn't expect?",
    research:
      'Research shows 45 minutes of "reciprocal self-disclosure" can dramatically increase feelings of closeness between people.',
  },
  {
    id: '2',
    question:
      'Describe a challenge you faced together this year that initially felt difficult but ultimately revealed new strengths in your relationship. What did you discover about yourselves as a couple?',
    research:
      'Studies show couples who celebrate successes and support each other through difficulties develop stronger bonds through a process called "capitalization."',
  },
  {
    id: '3',
    question:
      'What small, everyday moment between you this year felt surprisingly meaningful or representative of why your relationship works so well?',
    research:
      'Relationship research indicates noticing and appreciating small moments is more crucial for emotional connection than focusing solely on major milestones.',
  },
  {
    id: '4',
    question:
      "How did you support each other's individual growth this year, and how has that personal development enhanced your relationship?",
    research:
      "Research with over 500,000 participants shows recognizing your partner's preferred expressions of love is associated with greater relationship satisfaction.",
  },
  {
    id: '5',
    question:
      'If you could capture one moment from this year to revisit together years from now, what would it be, and what would you want your future selves to remember about your relationship during this time?',
    research:
      'Studies show probing personal questions help couples create a shared narrative about their relationship that strengthens their bond over time.',
  },
];

export const PROMPTS = JOURNAL_PROMPTS.map((prompt) => prompt.question);
export const RESEARCH = JOURNAL_PROMPTS.map((prompt) => prompt.research);
