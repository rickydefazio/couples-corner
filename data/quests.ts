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
  about: string;
  supplies: string[];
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
    supplies: ['blanket', 'picnic basket', 'playlist', 'transportation'],
    about:
      "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
    instructions: [
      'Research and choose a scenic location with a good view of the sunset.',
      'Pack a special picnic with both of your favorite foods and drinks.',
      'Prepare a playlist of songs that are meaningful to your relationship.',
      'Arrive at your spot at least 30 minutes before sunset.',
      'Set up your picnic space and create a cozy atmosphere.',
      'Take turns sharing three favorite memories from your relationship.',
      'Watch the entire sunset without checking your phones.',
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
