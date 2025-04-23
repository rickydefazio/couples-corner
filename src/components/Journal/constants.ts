export type JournalPrompt = {
  text: string;
  label: string;
  research: string;
};

export const JOURNAL_PROMPTS: JournalPrompt[] = [
  {
    text: "What shared experience this year made you both feel most connected to each other, and how did it strengthen your bond in ways you didn't expect?",
    label: 'Meaningful connection:',
    research:
      'This question creates what researchers call "reciprocal self-disclosure" - revealing personal information that helps accelerate feelings of closeness. Research shows spending just 45 minutes engaging in meaningful self-disclosure can dramatically increase feelings of connection between people.',
  },
  {
    text: 'Describe a challenge you faced together this year that initially felt difficult but ultimately revealed new strengths in your relationship. What did you discover about yourselves as a couple?',
    label: 'Relationship growth:',
    research:
      "Psychology research shows that couples who actively celebrate each other's successes and support each other through difficulties develop stronger bonds. This concept, called 'capitalization,' reinforces the sense of partnership and camaraderie within the relationship.",
  },
  {
    text: 'What small, everyday moment between you this year felt surprisingly meaningful or representative of why your relationship works so well?',
    label: 'Everyday magic:',
    research:
      'Recent relationship research emphasizes that noticing and appreciating small moments is crucial for emotional connection. Questions that focus on specific memories help couples identify what makes their relationship special rather than just focusing on major milestones.',
  },
  {
    text: "How did you support each other's individual growth this year, and how has that personal development enhanced your relationship?",
    label: 'Supporting growth:',
    research:
      "Understanding how partners seek and receive signals of love provides pathways for deeper connection. Research with over 500,000 participants indicates there are distinct ways of showing love, and recognizing your partner's preferred expressions is associated with greater relationship satisfaction.",
  },
  {
    text: 'If you could capture one moment from this year to revisit together years from now, what would it be, and what would you want your future selves to remember about your relationship during this time?',
    label: 'Cherished memory:',
    research:
      'This forward-looking reflection is inspired by intimacy-building research that found personal questions that become increasingly probing can stimulate closeness between people. These types of questions help couples create a shared narrative about their relationship that strengthens their bond.',
  },
];

export const PROMPTS = JOURNAL_PROMPTS.map((prompt) => prompt.text);
export const PROMPT_LABELS = JOURNAL_PROMPTS.map((prompt) => prompt.label);
export const RESEARCH = JOURNAL_PROMPTS.map((prompt) => prompt.research);

export const START_YEAR = new Date().getFullYear();
