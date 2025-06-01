interface Tag {
  iconName: string;
  label: string;
}

export interface MomentType {
  id: string;
  title: string;
  budget: 'Free' | 'Low' | 'Medium' | 'High';
  duration: '1-2 Hours' | '2-3 Hours' | '3-4 Hours' | 'Half Day' | 'Full Day';
  location: 'Indoor' | 'Outdoor';
  timeOfDay: 'Daytime' | 'Nighttime' | 'Any Time';
  description: string;
  tags: Tag[];
  image: string;
  instructions: string[];
  discussionPrompts: string[];
  intimacyOption?: {
    description: string;
    additions: string[];
    note: string;
  };
  isFeatured: boolean;
}

export const coreCollection: MomentType[] = [
  {
    id: '1',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Low' },
    ],
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    image: '/picnic.png?height=400&width=300',
    instructions: [
      'Find a scenic spot and pack your favorite snacks for a golden hour picnic.',
      'Arrive 30 minutes before sunset, share some treats, and watch the day end together.',
      'Perfect excuse to disconnect from phones and reconnect with each other.',
    ],
    discussionPrompts: [
      'What was your favorite moment during the experience?',
      'What would you like to do differently next time?',
      'What other beautiful places would you like to go together?',
    ],
    intimacyOption: {
      description:
        'Extend your adventure into the evening for a more intimate experience',
      additions: [
        'Pack a small tent or extra blankets for privacy',
        'Bring massage oil and take turns giving each other a relaxing massage',
        'Play "truth or dare" with increasingly intimate questions or challenges',
      ],
      note: 'Remember to choose a secluded but safe location, respect public spaces, and prioritize consent and comfort throughout your adventure.',
    },
    isFeatured: true,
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
    budget: 'Free',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
  {
    id: '3',
    title: 'Iron Chef Challenge',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    description:
      "Transform your kitchen into a culinary battlefield. With mystery ingredients and time constraints, discover if you're a cooking dream team or delicious disaster...",
    tags: [
      { iconName: 'ChefHat', label: 'Cooking' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Low' },
    ],
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    image: '/picnic.png?height=400&width=300',
    instructions: [
      'Find a scenic spot and pack your favorite snacks for a golden hour picnic.',
      'Arrive 30 minutes before sunset, share some treats, and watch the day end together.',
      'Perfect excuse to disconnect from phones and reconnect with each other.',
    ],
    discussionPrompts: [
      'What was your favorite moment during the experience?',
      'What would you like to do differently next time?',
      'What other beautiful places would you like to go together?',
    ],
    intimacyOption: {
      description:
        'Extend your adventure into the evening for a more intimate experience',
      additions: [
        'Pack a small tent or extra blankets for privacy',
        'Bring massage oil and take turns giving each other a relaxing massage',
        'Play "truth or dare" with increasingly intimate questions or challenges',
      ],
      note: 'Remember to choose a secluded but safe location, respect public spaces, and prioritize consent and comfort throughout your adventure.',
    },
    isFeatured: true,
  },
  {
    id: '5',
    title: 'Mystery Photo Hunt',
    description:
      'Turn your city into a playground of discovery. Armed with a list of photo challenges, explore hidden corners and create memories one snapshot at a time...',
    tags: [
      { iconName: 'Camera', label: 'Photography' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'MapPin', label: 'Urban Exploration' },
      { iconName: 'CircleDollarSign', label: 'Free' },
    ],
    budget: 'Free',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Iron Chef Challenge',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    description:
      "Transform your kitchen into a culinary battlefield. With mystery ingredients and time constraints, discover if you're a cooking dream team or delicious disaster...",
    tags: [
      { iconName: 'ChefHat', label: 'Cooking' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
  {
    id: '7',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Low' },
    ],
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    image: '/picnic.png?height=400&width=300',
    instructions: [
      'Find a scenic spot and pack your favorite snacks for a golden hour picnic.',
      'Arrive 30 minutes before sunset, share some treats, and watch the day end together.',
      'Perfect excuse to disconnect from phones and reconnect with each other.',
    ],
    discussionPrompts: [
      'What was your favorite moment during the experience?',
      'What would you like to do differently next time?',
      'What other beautiful places would you like to go together?',
    ],
    intimacyOption: {
      description:
        'Extend your adventure into the evening for a more intimate experience',
      additions: [
        'Pack a small tent or extra blankets for privacy',
        'Bring massage oil and take turns giving each other a relaxing massage',
        'Play "truth or dare" with increasingly intimate questions or challenges',
      ],
      note: 'Remember to choose a secluded but safe location, respect public spaces, and prioritize consent and comfort throughout your adventure.',
    },
    isFeatured: true,
  },
  {
    id: '8',
    title: 'Mystery Photo Hunt',
    description:
      'Turn your city into a playground of discovery. Armed with a list of photo challenges, explore hidden corners and create memories one snapshot at a time...',
    tags: [
      { iconName: 'Camera', label: 'Photography' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'MapPin', label: 'Urban Exploration' },
      { iconName: 'CircleDollarSign', label: 'Free' },
    ],
    budget: 'Free',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
  {
    id: '9',
    title: 'Iron Chef Challenge',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    description:
      "Transform your kitchen into a culinary battlefield. With mystery ingredients and time constraints, discover if you're a cooking dream team or delicious disaster...",
    tags: [
      { iconName: 'ChefHat', label: 'Cooking' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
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
    intimacyOption: {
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
    isFeatured: false,
  },
];
