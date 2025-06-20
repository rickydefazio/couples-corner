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
  type: string;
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
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'Mountain', label: 'Nature' },
    ],
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Outdoor',
    image: '/sunset-picnic.png',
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
    title: 'Global Tasting Tour',
    description:
      'Take your taste buds on a world tour—without leaving your kitchen. Each course comes from a different country you both want to visit.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Medium' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Moon', label: 'Nighttime' },
      { iconName: 'UtensilsCrossed', label: 'Cooking' },
    ],
    budget: 'Medium',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Food & Cooking',
    image: '/candle-dinner.png',
    instructions: [
      'Pick 3 countries and assign a course to each (appetizer, main, dessert).',
      'Take turns cooking or collaborate on each dish.',
      'Create a global playlist to match the vibe of each region.',
    ],
    discussionPrompts: [
      'What country would you travel to tomorrow if you could?',
      'What food surprised you the most?',
      'Where do you think we’d have the best vacation as a couple?',
    ],
    intimacyOption: {
      description: 'Transform the kitchen into a romantic escape.',
      additions: [
        'Dress up in outfits inspired by each country.',
        'End the night slow dancing in candlelight.',
        'Share travel-themed “Would you rather?” questions with intimate twists.',
      ],
      note: 'Be playful and imaginative—this date is about escape and indulgence.',
    },
    isFeatured: false,
  },
  {
    id: '3',
    title: 'Nature Sketch & Stroll',
    description:
      'Head to a local park, botanical garden, or trail and bring simple sketchbooks. Capture what inspires you, no artistic talent required.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Free' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'Leaf', label: 'Recreation' },
    ],
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Outdoor Recreation',
    image: '/park-drawing.png',
    instructions: [
      'Pack sketchbooks, pencils, and light snacks.',
      'Wander until you find a peaceful spot, then sketch what you see or feel.',
      'Share your drawings and thoughts—it’s about expression, not perfection.',
    ],
    discussionPrompts: [
      'What did you notice in nature today that you usually overlook?',
      'If your sketch had a soundtrack, what would it be?',
      'How did it feel to slow down together?',
    ],
    intimacyOption: {
      description:
        'Turn your artistic exploration into a sensual, mindful experience',
      additions: [
        'Take turns sketching each other in comfortable poses, focusing on gentle eye contact',
        'Find a secluded spot and give each other relaxing shoulder massages between sketching sessions',
        'Create "love sketches" - draw abstract representations of how your partner makes you feel',
      ],
      note: 'Let nature inspire both artistic expression and physical closeness. Focus on being present with each other.',
    },
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Mystery Road Trip',
    description:
      'Surprise your partner with a spontaneous drive. You pick the direction, they pick the vibe—no GPS, just curiosity and good company.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: 'Half Day' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'Car', label: 'Travel' },
    ],
    budget: 'Low',
    duration: 'Half Day',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Travel & Adventure',
    image: '/road-trip.png',
    instructions: [
      'Set a timer for 1 hour—drive in a random direction until it goes off.',
      'Switch who chooses the turns every 10 minutes.',
      'Stop somewhere new: small town, roadside attraction, or scenic overlook.',
    ],
    discussionPrompts: [
      'What’s the weirdest or coolest place you’ve ever been?',
      'What kind of traveler are you—wanderer or planner?',
      'What road trip tradition should we start?',
    ],
    intimacyOption: {
      description: 'Take the long way home—slow down and connect.',
      additions: [
        'Park somewhere secluded and share a playlist and slow dance under the stars.',
        'Bring a cozy blanket and make out under the open sky.',
        'Play “kiss at every stop sign” or a flirty scavenger hunt.',
      ],
      note: 'It’s all about spontaneity—let the journey spark the chemistry.',
    },
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Get Loose With Yoga & Juice',
    description:
      'Stretch your bodies and your connection with a partner yoga flow, then refuel with fresh smoothies or juices.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: '1-2 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'HeartPulse', label: 'Wellness' },
    ],
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Daytime',
    type: 'Wellness & Fitness',
    image: '/yoga.png',
    instructions: [
      'Find a beginner partner yoga video online and follow along together.',
      'Focus on laughter, balance, and communication—not perfection.',
      'Afterwards, visit a juice bar or make fresh smoothies at home.',
    ],
    discussionPrompts: [
      'What pose did you enjoy the most?',
      'Where do you feel most relaxed and grounded?',
      'What healthy habit could we try together for a week?',
    ],
    intimacyOption: {
      description:
        'Deepen your physical and spiritual connection through mindful touch',
      additions: [
        'Practice partner breathing exercises while maintaining gentle physical contact',
        'End with a sensual cool-down massage using natural oils',
        'Try more advanced partner poses that require trust and communication',
      ],
      note: 'Focus on synchronizing your movements and breath. Let the wellness practice strengthen your bond on multiple levels.',
    },
    isFeatured: false,
  },
  {
    id: '6',
    title: 'Kindness Scavenger Hunt',
    description:
      'Spread some unexpected joy as a couple. Complete random acts of kindness around your community together.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'HelpingHand', label: 'Community' },
    ],
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Social & Community',
    image: '/kindness-hunt.png',
    instructions: [
      'Write down 10 simple acts of kindness (e.g., pay for someone’s coffee, leave a note on a stranger’s windshield).',
      'Head out and complete as many as you can together.',
      'Celebrate your favorites with a treat afterward.',
    ],
    discussionPrompts: [
      'Which moment felt the most meaningful?',
      'How does kindness affect relationships?',
      'What tradition of giving could we start together?',
    ],
    intimacyOption: {
      description:
        'Channel the positive energy from giving into deeper connection',
      additions: [
        'After each act of kindness, share a passionate kiss or embrace',
        'End the day by writing love notes to each other about the kindness you witnessed',
        'Create a private ritual where you express gratitude for your partner through touch',
      ],
      note: 'Let the joy of giving to others inspire you to give deeply to each other. Kindness is contagious.',
    },
    isFeatured: false,
  },
  {
    id: '7',
    title: 'Living Room Film Festival',
    description:
      'Roll out the red carpet at home. Each of you picks one short film or indie feature and hosts your own “screening.”',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Free' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Moon', label: 'Nighttime' },
      { iconName: 'Film', label: 'Entertainment' },
    ],
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Arts & Entertainment',
    image: '/movie-night.png',
    instructions: [
      'Each of you selects a unique or meaningful short film or indie movie.',
      'Decorate the living room and print mini “tickets.”',
      'After each screening, discuss like film critics!',
    ],
    discussionPrompts: [
      'What emotion did each film leave you with?',
      'What makes a story powerful or memorable to you?',
      'Would you ever make a short film together?',
    ],
    intimacyOption: {
      description:
        'Transform your living room into a private screening room for two',
      additions: [
        'Create a cozy fort with blankets and pillows for cuddling during screenings',
        'Take intimate "intermission breaks" between films for kissing and connection',
        'End the night slow dancing to the soundtrack from your favorite film',
      ],
      note: 'Let the emotions from the films inspire deeper conversations and physical closeness between you.',
    },
    isFeatured: false,
  },
  {
    id: '8',
    title: 'Skill Swap Night',
    description:
      'Each of you teaches the other something you are good at. You might learn to draw, code, play guitar, or mix a cocktail.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Free' },
      { iconName: 'Clock', label: '1-2 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Moon', label: 'Nighttime' },
      { iconName: 'BookOpen', label: 'Learning' },
    ],
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Learning & Growth',
    image: '/skill-swap.png',
    instructions: [
      'Pick a skill you can share in 30 minutes or less.',
      'Take turns teaching and being the student.',
      'End with a little “talent show” moment for fun!',
    ],
    discussionPrompts: [
      'What did you enjoy most about learning from each other?',
      'What would you love to master together in the future?',
      'What’s something surprising you realized about your partner?',
    ],
    intimacyOption: {
      description: 'Make learning an intimate, hands-on experience',
      additions: [
        'Teach through gentle, guiding touch - hand-over-hand instruction',
        'Celebrate each small success with kisses and physical affection',
        'Create a "reward system" where progress is celebrated with intimate moments',
      ],
      note: 'Being vulnerable while learning creates natural opportunities for closeness and encouragement.',
    },
    isFeatured: false,
  },
  {
    id: '9',
    title: 'DIY Memory Wall',
    description:
      'Turn a blank wall into a visual love story. Print favorite photos, add mementos, and decorate together.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'ArrowUpDown', label: 'Any Time' },
      { iconName: 'Hammer', label: 'DIY' },
    ],
    budget: 'Low',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    type: 'Home Projects',
    image: '/DIY.png',
    instructions: [
      'Gather photos, ticket stubs, and small keepsakes.',
      'Lay everything out and design the arrangement together.',
      'Add quotes, dried flowers, or a small painted title.',
    ],
    discussionPrompts: [
      'Which memory makes you laugh the most?',
      'What new memory should we add to the wall next?',
      'What’s something you want to experience again together?',
    ],
    intimacyOption: {
      description: 'Turn memory-making into an intimate bonding experience',
      additions: [
        'Take breaks to recreate romantic poses from your favorite photos',
        'Write love letters to hide behind certain photos for future discovery',
        'End by creating a new intimate memory to add to your collection',
      ],
      note: 'Let nostalgia inspire new moments of connection and affection between you.',
    },
    isFeatured: false,
  },
  {
    id: '10',
    title: 'DIY Game Night Olympics',
    description:
      'Create a custom competition—mix board games, video games, and silly physical challenges. Winner picks dessert.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Free' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Moon', label: 'Nighttime' },
      { iconName: 'Gamepad2', label: 'Games' },
    ],
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Hobbies & Games',
    image: '/board-game.png',
    instructions: [
      'Choose 5 games (e.g., Uno, Mario Kart, charades, trivia, or mini golf indoors).',
      'Keep score on a whiteboard.',
      'Make silly prizes and create your own opening ceremony.',
    ],
    discussionPrompts: [
      'What was your favorite challenge?',
      'If we created a board game, what would it be about?',
      'What’s something we could compete in as a team?',
    ],
    intimacyOption: {
      description: 'Turn playful competition into romantic connection',
      additions: [
        'Create "intimate challenges" like sensual charades or romantic trivia',
        'Winner gets to choose the next intimate activity for the evening',
        'Take victory celebration breaks with passionate kisses and embraces',
      ],
      note: 'Let the competitive spirit fuel passion and playfulness in your relationship.',
    },
    isFeatured: false,
  },
  {
    id: '11',
    title: 'Sensory Connection Ritual',
    description:
      'Create an intentional evening of touch, scent, sound, and presence. Designed to deepen intimacy and comfort.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Low' },
      { iconName: 'Clock', label: '1-2 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'Moon', label: 'Nighttime' },
      { iconName: 'Heart', label: 'Intimacy' },
    ],
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Intimacy & Connection',
    image: '/sensory-connection.png',
    instructions: [
      'Dim the lights, light candles or incense, and play soft music.',
      'Take turns guiding each other through simple mindful touch or massage.',
      'Share a safe word, make space for consent, and explore slowly.',
    ],
    discussionPrompts: [
      'What helped you feel most connected?',
      'What does intimacy mean to you right now?',
      'Is there something new you’d like to try next time?',
    ],
    intimacyOption: {
      description: 'Make it a ritual you return to regularly.',
      additions: [
        'Keep a journal nearby to write what you discovered.',
        'Explore gentle eye-gazing or breath-syncing beforehand.',
        'Set intentions out loud before and after the experience.',
      ],
      note: 'Keep communication open and always prioritize emotional and physical safety.',
    },
    isFeatured: false,
  },
  {
    id: '12',
    title: 'Blind Date With a Book',
    description:
      'Each of you wraps a book you love, writes a clue on the cover, and swaps them for a cozy reading date.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Free' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'ArrowUpDown', label: 'Any Time' },
      { iconName: 'Book', label: 'Reading' },
    ],
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    type: 'Reading & Literature',
    image: '/library.png',
    instructions: [
      'Each wrap a book in paper and write a “dating profile” (genre, vibe, emotional tone).',
      'Unwrap and read the first chapter aloud to each other.',
      'Talk about your favorites and what books shaped your worldview.',
    ],
    discussionPrompts: [
      'Which character did you relate to most?',
      'What’s the most powerful book you’ve ever read?',
      'If our love story were a novel, what genre would it be?',
    ],
    intimacyOption: {
      description: 'Create a sensual literary experience together',
      additions: [
        'Read romantic passages aloud to each other in intimate positions',
        'Act out favorite romantic scenes from the books you chose',
        'End by writing love poems or steamy short stories for each other',
      ],
      note: 'Let literature inspire both intellectual and physical intimacy between you.',
    },
    isFeatured: false,
  },
  {
    id: '13',
    title: 'Mini Golf Showdown',
    description:
      'A playful battle on the putting green—score cards, goofy bets, and lots of cheering encouraged.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'Medium' },
      { iconName: 'Clock', label: '2-3 Hours' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'Trophy', label: 'Competition' },
    ],
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Sports & Competition',
    image: '/mini-golf.png',
    instructions: [
      'Find a fun or quirky mini golf course.',
      'Make friendly bets (loser plans next date or buys ice cream).',
      'Play up the rivalry with funny “hype names” and team colors.',
    ],
    discussionPrompts: [
      'What was your funniest or luckiest shot?',
      'Do you think competition brings us closer or apart?',
      'What’s another sport or game we should try together?',
    ],
    intimacyOption: {
      description: 'Turn friendly competition into flirty connection',
      additions: [
        'Make playful bets with romantic consequences for each hole',
        'Celebrate great shots with victory kisses and playful touches',
        'Find a secluded spot after the game for some private celebration time',
      ],
      note: 'Let the competitive energy translate into passionate chemistry between you.',
    },
    isFeatured: false,
  },
  {
    id: '14',
    title: 'Luxury Spa Sanctuary',
    description:
      'Escape to a world of pure relaxation with a premium couples spa experience. Professional massages, private saunas, and champagne await.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'High' },
      { iconName: 'Clock', label: 'Half Day' },
      { iconName: 'Home', label: 'Indoor' },
      { iconName: 'ArrowUpDown', label: 'Any Time' },
      { iconName: 'HeartPulse', label: 'Wellness' },
    ],
    budget: 'High',
    duration: 'Half Day',
    location: 'Indoor',
    timeOfDay: 'Any Time',
    type: 'Wellness & Luxury',
    image: '/spa.png',
    instructions: [
      'Book a couples spa package at a high-end resort or day spa.',
      'Arrive early to enjoy amenities like steam rooms, saunas, or hot tubs together.',
      'Indulge in side-by-side massages and finish with champagne and chocolate.',
    ],
    discussionPrompts: [
      'When do you feel most relaxed and stress-free?',
      'What would your perfect self-care routine look like?',
      'How can we better support each other during stressful times?',
    ],
    intimacyOption: {
      description: 'Transform the spa experience into sensual connection',
      additions: [
        'Book a private couples suite with extended time for intimate bonding',
        'Practice mindful touch techniques you learned from the massage therapists',
        'Create a romantic atmosphere in your hotel room with rose petals and candles',
      ],
      note: 'Let the relaxation and pampering naturally lead to deeper physical and emotional intimacy.',
    },
    isFeatured: true,
  },
  {
    id: '15',
    title: 'Private Wine Discovery',
    description:
      'Embark on an exclusive wine journey with a personal sommelier. Taste rare vintages, learn proper pairing techniques, and create your own blend.',
    tags: [
      { iconName: 'CircleDollarSign', label: 'High' },
      { iconName: 'Clock', label: '3-4 Hours' },
      { iconName: 'MapPin', label: 'Outdoor' },
      { iconName: 'Sun', label: 'Daytime' },
      { iconName: 'GlassWater', label: 'Drinks' },
    ],
    budget: 'High',
    duration: '3-4 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Culinary & Luxury',
    image: '/wine.png',
    instructions: [
      'Book a private wine tasting experience at a premium vineyard or wine bar.',
      'Learn about wine regions, tasting notes, and proper pairing techniques.',
      'Create your own custom wine blend to commemorate the experience.',
    ],
    discussionPrompts: [
      'What flavors or experiences remind you most of our relationship?',
      'If we could travel to any wine region in the world, where would we go?',
      'What traditions would you like us to create together?',
    ],
    intimacyOption: {
      description: 'Let the wine and romance flow together naturally',
      additions: [
        'Book a private tasting room with a fireplace or scenic vineyard views',
        'Feed each other paired chocolates and fruits between tastings',
        'End the evening slow dancing among the grapevines or in your private space',
      ],
      note: 'Enjoy responsibly and let the sophistication of the experience inspire elegant romance.',
    },
    isFeatured: false,
  },
];
