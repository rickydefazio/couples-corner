interface Tag {
  iconName: string;
  label: string;
}

export interface QuestType {
  id: string;
  title: string;
  description: string;
  tags: Tag[];
  image: string;
  duration: string;
  instructions: string[];
  discussionPrompts: string[];
  spicyOption?: {
    description: string;
    additions: string[];
    note: string;
  };
}

export const quests: QuestType[] = [
  {
    id: '1',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Low Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
    duration: '3-4 Hours',
    instructions: [
      'Find a scenic spot and pack your favorite snacks for a golden hour picnic.',
      'Arrive 30 minutes before sunset, share some treats, and watch the day end together.',
      'Perfect excuse to disconnect from phones and reconnect with each other.',
    ],
    discussionPrompts: [
      'What was your favorite moment during the challenge?',
      'What would you like to do differently next time?',
      'What other beautiful places would you like to experience together?',
    ],
    spicyOption: {
      description:
        'Extend your adventure into the evening for a more intimate experience',
      additions: [
        'Pack a small tent or extra blankets for privacy',
        'Bring massage oil and take turns giving each other a relaxing massage',
        'Create a "desire deck" — write down intimate activities on index cards and draw them randomly',
        'Play "truth or dare" with increasingly intimate questions or challenges',
        'Stay until the stars come out while cuddling close for warmth',
      ],
      note: 'Remember to choose a secluded but safe location, respect public spaces, and prioritize consent and comfort throughout your adventure.',
    },
  },
];
