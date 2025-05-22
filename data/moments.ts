interface Tag {
  iconName: string;
  label: string;
}

export interface MomentType {
  id: string;
  title: string;
  description: string;
  tags: Tag[];
  image: string;
  instructions: string[];
  discussionPrompts: string[];
  spicyOption?: {
    description: string;
    additions: string[];
    note: string;
  };
}

export const moments: MomentType[] = [
  {
    id: '1',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Low Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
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
  {
    id: '2',
    title: 'Mystery Photo Hunt',
    description:
      'Turn your city into a playground of discovery. Armed with a list of photo challenges, explore hidden corners and create memories one snapshot at a time...',
    tags: [
      { iconName: 'Camera', label: 'Photography' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'MapPin', label: 'Urban Exploration' },
      { iconName: 'CircleDollarSign', label: 'Free' },
    ],
    image: '/photo-hunt.png?height=400&width=300',
    instructions: [
      'Create a list of 15-20 photo challenges (e.g., "recreate a movie poster," "find street art," "pose with a stranger\'s dog").',
      'Set a 3-hour time limit and explore different neighborhoods, checking items off your list.',
      'End at a café to review your photos and vote on the most creative shots.',
    ],
    discussionPrompts: [
      'Which photo challenge pushed you out of your comfort zone the most?',
      'What new places did you discover that you want to return to?',
      'What would you add to the challenge list for next time?',
    ],
    spicyOption: {
      description:
        'Add intimate photo challenges and private moments to your urban adventure',
      additions: [
        'Include "couple challenges" like kissing in front of landmarks or recreating romantic movie scenes',
        'Take a few tasteful, private photos of each other in beautiful locations',
        'End the hunt at your place and create a "photo story" of your day while getting cozy',
        'Play a game where each photo comes with a dare or intimate question to answer',
        'Use some photos as conversation starters for sharing fantasies or desires',
      ],
      note: 'Keep public displays appropriate and focus on building intimacy through shared adventure and creative expression.',
    },
  },
  {
    id: '3',
    title: 'Iron Chef Challenge',
    description:
      "Transform your kitchen into a culinary battlefield. With mystery ingredients and time constraints, discover if you're a cooking dream team or delicious disaster...",
    tags: [
      { iconName: 'ChefHat', label: 'Cooking' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/cooking-challenge.png?height=400&width=300',
    instructions: [
      'Visit a grocery store and each person secretly picks 3 mystery ingredients, plus grab basic pantry staples.',
      'Reveal ingredients at home and work together to create a full meal in 90 minutes.',
      'Set the mood with music, open some wine, and embrace the chaos and laughter.',
    ],
    discussionPrompts: [
      'What surprised you most about cooking together under pressure?',
      'Which dish turned out better than expected?',
      'What cooking skills do you want to learn together next?',
    ],
    spicyOption: {
      description:
        'Heat up the kitchen with playful competition and intimate rewards',
      additions: [
        'Create "punishment" and "reward" cards for cooking mistakes and successes',
        'Feed each other blindfolded taste tests throughout the cooking process',
        'Winner of each cooking challenge gets to make a request of the other person',
        'Take turns being "head chef" and giving the other person sensual cooking instructions',
        'End with feeding each other the final meal and sharing what you found most attractive about your partner during the challenge',
      ],
      note: "Focus on playful competition, teamwork, and celebrating each other's efforts regardless of culinary results.",
    },
  },
];
