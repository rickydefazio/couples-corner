interface Tag {
  iconName: string;
  label: string;
}

export interface Challenge {
  id: number;
  title: string;
  description: string;
  authorNotes: string;
  tags: Tag[];
  spicy: boolean;
  image: string;
  completed: boolean;
  locked: boolean;
  isPremium: boolean;
  expectations: string[];
  backstory: string;
  duration: string;
  supplies: { name: string; iconName: string }[];
  instructions: string[];
  difficulty: string;
  benefits: { name: string; iconName: string }[];
  discussionPrompts: string[];
  scienceFact: string;
  scienceSource: string;
}

export const challenges: Challenge[] = [
  {
    id: 1,
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    authorNotes:
      "Ladies and gentlemen, this is a crowd favorite. Bring your A game, because you're going to need it!",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
    completed: true,
    locked: false,
    spicy: true,
    isPremium: true,
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
    backstory:
      "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
    duration: '3-4 hours',
    supplies: [
      { name: 'Picnic blanket', iconName: 'MapPin' },
      { name: 'Favorite foods and drinks', iconName: 'Heart' },
      { name: 'Music player', iconName: 'Music' },
      { name: 'Transportation', iconName: 'Car' },
    ],
    instructions: [
      'Research and choose a scenic location with a good view of the sunset.',
      'Pack a special picnic with both of your favorite foods and drinks.',
      'Prepare a playlist of songs that are meaningful to your relationship.',
      'Arrive at your spot at least 30 minutes before sunset.',
      'Set up your picnic space and create a cozy atmosphere.',
    ],
    difficulty: 'Moderate',
    benefits: [
      { name: 'Communication', iconName: 'MessageCircle' },
      { name: 'Intimacy', iconName: 'Heart' },
      { name: 'Fun & Play', iconName: 'Sparkles' },
    ],
    discussionPrompts: [
      'What was your favorite moment during this challenge?',
      "What surprised you most about your partner's reaction?",
      'How did this challenge make you feel closer to each other?',
    ],
    scienceFact:
      'According to a 2023 study from the University of Denver, couples who engage in novel activities together experience a significant increase in relationship satisfaction due to elevated dopamine levels.',
    scienceSource: 'Journal of Relationship Studies, Vol. 45',
  },
  {
    id: 2,
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    authorNotes:
      "Ladies and gentlemen, this is a crowd favorite. Bring your A game, because you're going to need it!",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
    completed: true,
    locked: true,
    spicy: true,
    isPremium: true,
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
    backstory:
      "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
    duration: '3-4 hours',
    supplies: [
      { name: 'Picnic blanket', iconName: 'MapPin' },
      { name: 'Favorite foods and drinks', iconName: 'Heart' },
      { name: 'Music player', iconName: 'Music' },
      { name: 'Transportation', iconName: 'Car' },
    ],
    instructions: [
      'Research and choose a scenic location with a good view of the sunset.',
      'Pack a special picnic with both of your favorite foods and drinks.',
      'Prepare a playlist of songs that are meaningful to your relationship.',
      'Arrive at your spot at least 30 minutes before sunset.',
      'Set up your picnic space and create a cozy atmosphere.',
    ],
    difficulty: 'Moderate',
    benefits: [
      { name: 'Communication', iconName: 'MessageCircle' },
      { name: 'Intimacy', iconName: 'Heart' },
      { name: 'Fun & Play', iconName: 'Sparkles' },
    ],
    discussionPrompts: [
      'What was your favorite moment during this challenge?',
      "What surprised you most about your partner's reaction?",
      'How did this challenge make you feel closer to each other?',
    ],
    scienceFact:
      'According to a 2023 study from the University of Denver, couples who engage in novel activities together experience a significant increase in relationship satisfaction due to elevated dopamine levels.',
    scienceSource: 'Journal of Relationship Studies, Vol. 45',
  },
  {
    id: 3,
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    authorNotes:
      "Ladies and gentlemen, this is a crowd favorite. Bring your A game, because you're going to need it!",
    tags: [
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Car', label: 'Transportation' },
      { iconName: 'CircleDollarSign', label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
    completed: true,
    locked: true,
    spicy: true,
    isPremium: true,
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
    backstory:
      "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
    duration: '3-4 hours',
    supplies: [
      { name: 'Picnic blanket', iconName: 'MapPin' },
      { name: 'Favorite foods and drinks', iconName: 'Heart' },
      { name: 'Music player', iconName: 'Music' },
      { name: 'Transportation', iconName: 'Car' },
    ],
    instructions: [
      'Research and choose a scenic location with a good view of the sunset.',
      'Pack a special picnic with both of your favorite foods and drinks.',
      'Prepare a playlist of songs that are meaningful to your relationship.',
      'Arrive at your spot at least 30 minutes before sunset.',
      'Set up your picnic space and create a cozy atmosphere.',
    ],
    difficulty: 'Moderate',
    benefits: [
      { name: 'Communication', iconName: 'MessageCircle' },
      { name: 'Intimacy', iconName: 'Heart' },
      { name: 'Fun & Play', iconName: 'Sparkles' },
    ],
    discussionPrompts: [
      'What was your favorite moment during this challenge?',
      "What surprised you most about your partner's reaction?",
      'How did this challenge make you feel closer to each other?',
    ],
    scienceFact:
      'According to a 2023 study from the University of Denver, couples who engage in novel activities together experience a significant increase in relationship satisfaction due to elevated dopamine levels.',
    scienceSource: 'Journal of Relationship Studies, Vol. 45',
  },
];
