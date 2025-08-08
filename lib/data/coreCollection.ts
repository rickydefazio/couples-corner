import 'server-only';

import { type MomentType } from '@/lib/data/types';

export const coreCollection: readonly MomentType[] = [
  {
    id: 'c1a7b1b0-7d6f-4c31-9a84-7a6e6e662c38',
    slug: 'sunset-adventure',
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Nature',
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
  },
  {
    id: 'f8b1b5a2-3c3d-4e9b-8e1a-5a6b7c8d9e0f',
    slug: 'global-tasting-tour',
    title: 'Global Tasting Tour',
    description:
      'Take your taste buds on a world tour—without leaving your kitchen. Each course comes from a different country you both want to visit.',
    budget: 'Medium',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Cooking',
    image: '/candle-dinner.png',
    instructions: [
      'Pick 3 countries and assign a course to each (appetizer, main, dessert).',
      'Take turns cooking or collaborate on each dish.',
      'Create a global playlist to match the vibe of each region.',
    ],
    discussionPrompts: [
      'What country would you travel to tomorrow if you could?',
      'What food surprised you the most?',
      "Where do you think we'd have the best vacation as a couple?",
    ],
    intimacyOption: {
      description: 'Transform the kitchen into a romantic escape.',
      additions: [
        'Dress up in outfits inspired by each country.',
        'End the night slow dancing in candlelight.',
        'Share travel-themed "Would you rather?" questions with intimate twists.',
      ],
      note: 'Be playful and imaginative—this date is about escape and indulgence.',
    },
  },
  {
    id: 'a2c3d4e5-6f7a-4b8c-9d0e-1f2a3b4c5d6e',
    slug: 'nature-sketch-stroll',
    title: 'Nature Sketch & Stroll',
    description:
      'Head to a local park, botanical garden, or trail and bring simple sketchbooks. Capture what inspires you, no artistic talent required.',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Recreation',
    image: '/park-drawing.png',
    instructions: [
      'Pack sketchbooks, pencils, and light snacks.',
      'Wander until you find a peaceful spot, then sketch what you see or feel.',
      "Share your drawings and thoughts—it's about expression, not perfection.",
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
  },
  {
    id: 'd5e6f7a8-9b0c-4d1e-8f2a-3b4c5d6e7f89',
    slug: 'mystery-road-trip',
    title: 'Mystery Road Trip',
    description:
      'Surprise your partner with a spontaneous drive. You pick the direction, they pick the vibe—no GPS, just curiosity and good company.',
    budget: 'Low',
    duration: 'Half Day',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Adventure',
    image: '/road-trip.png',
    instructions: [
      'Set a timer for 1 hour—drive in a random direction until it goes off.',
      'Switch who chooses the turns every 10 minutes.',
      'Stop somewhere new: small town, roadside attraction, or scenic overlook.',
    ],
    discussionPrompts: [
      "What's the weirdest or coolest place you've ever been?",
      'What kind of traveler are you—wanderer or planner?',
      'What road trip tradition should we start?',
    ],
    intimacyOption: {
      description: 'Take the long way home—slow down and connect.',
      additions: [
        'Park somewhere secluded and share a playlist and slow dance under the stars.',
        'Bring a cozy blanket and make out under the open sky.',
        'Play "kiss at every stop sign" or a flirty scavenger hunt.',
      ],
      note: "It's all about spontaneity—let the journey spark the chemistry.",
    },
  },
  {
    id: '1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
    slug: 'get-loose-with-yoga-juice',
    title: 'Get Loose With Yoga & Juice',
    description:
      'Stretch your bodies and your connection with a partner yoga flow, then refuel with fresh smoothies or juices.',
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Daytime',
    type: 'Wellness',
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
  },
  {
    id: '6e7f8a9b-0c1d-4e2f-8a3b-4c5d6e7f8a9b',
    slug: 'kindness-scavenger-hunt',
    title: 'Kindness Scavenger Hunt',
    description:
      'Spread some unexpected joy as a couple. Complete random acts of kindness around your community together.',
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Community',
    image: '/kindness-hunt.png',
    instructions: [
      "Write down 10 simple acts of kindness (e.g., pay for someone's coffee, leave a note on a stranger's windshield).",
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
  },
  {
    id: 'b4c5d6e7-f8a9-4b0c-8d1e-2f3a4b5c6d7e',
    slug: 'living-room-film-festival',
    title: 'Living Room Film Festival',
    description:
      'Roll out the red carpet at home. Each of you picks one short film or indie feature and hosts your own "screening."',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Entertainment',
    image: '/movie-night.png',
    instructions: [
      'Each of you selects a unique or meaningful short film or indie movie.',
      'Decorate the living room and print mini "tickets."',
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
  },
  {
    id: 'e9f0a1b2-c3d4-4e5f-8a6b-7c8d9e0f1a2b',
    slug: 'skill-swap-night',
    title: 'Skill Swap Night',
    description:
      'Each of you teaches the other something you are good at. You might learn to draw, code, play guitar, or mix a cocktail.',
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Learning',
    image: '/skill-swap.png',
    instructions: [
      'Pick a skill you can share in 30 minutes or less.',
      'Take turns teaching and being the student.',
      'End with a little "talent show" moment for fun!',
    ],
    discussionPrompts: [
      'What did you enjoy most about learning from each other?',
      'What would you love to master together in the future?',
      "What's something surprising you realized about your partner?",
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
  },
  {
    id: '3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f',
    slug: 'diy-memory-wall',
    title: 'DIY Memory Wall',
    description:
      'Turn a blank wall into a visual love story. Print favorite photos, add mementos, and decorate together.',
    budget: 'Low',
    duration: '3-4 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Projects',
    image: '/DIY.png',
    instructions: [
      'Gather photos, ticket stubs, and small keepsakes.',
      'Lay everything out and design the arrangement together.',
      'Add quotes, dried flowers, or a small painted title.',
    ],
    discussionPrompts: [
      'Which memory makes you laugh the most?',
      'What new memory should we add to the wall next?',
      "What's something you want to experience again together?",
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
  },
  {
    id: '8d9e0f1a-2b3c-4d4e-8f5a-6b7c8d9e0f1a',
    slug: 'game-night-olympics',
    title: 'Game Night Olympics',
    description:
      'Create a custom competition—mix board games, video games, and silly physical challenges. Winner picks dessert.',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Games',
    image: '/board-game.png',
    instructions: [
      'Choose 5 games (e.g., Uno, Mario Kart, charades, trivia, or mini golf indoors).',
      'Keep score on a whiteboard.',
      'Make silly prizes and create your own opening ceremony.',
    ],
    discussionPrompts: [
      'What was your favorite challenge?',
      'If we created a board game, what would it be about?',
      "What's something we could compete in as a team?",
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
  },
  {
    id: 'f1a2b3c4-d5e6-4f7a-8b8c-9d0e1f2a3b4c',
    slug: 'sensory-connection-ritual',
    title: 'Sensory Connection Ritual',
    description:
      'Create an intentional evening of touch, scent, sound, and presence. Designed to deepen intimacy and comfort.',
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Intimacy',
    image: '/sensory-connection.png',
    instructions: [
      'Dim the lights, light candles or incense, and play soft music.',
      'Take turns guiding each other through simple mindful touch or massage.',
      'Share a safe word, make space for consent, and explore slowly.',
    ],
    discussionPrompts: [
      'What helped you feel most connected?',
      'What does intimacy mean to you right now?',
      "Is there something new you'd like to try next time?",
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
  },
  {
    id: '4d5e6f7a-8b9c-4d0e-8f1a-2b3c4d5e6f7a',
    slug: 'blind-date-with-a-book',
    title: 'Blind Date With a Book',
    description:
      'Each of you wraps a book you love, writes a clue on the cover, and swaps them for a cozy reading date.',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Reading',
    image: '/library.png',
    instructions: [
      'Each wrap a book in paper and write a "dating profile" (genre, vibe, emotional tone).',
      'Unwrap and read the first chapter aloud to each other.',
      'Talk about your favorites and what books shaped your worldview.',
    ],
    discussionPrompts: [
      'Which character did you relate to most?',
      "What's the most powerful book you've ever read?",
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
  },
  {
    id: 'a8b9c0d1-e2f3-4a4b-8c5d-6e7f8a9b0c1d',
    slug: 'mini-golf-showdown',
    title: 'Mini Golf Showdown',
    description:
      'A playful battle on the putting green—score cards, goofy bets, and lots of cheering encouraged.',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Sports',
    image: '/mini-golf.png',
    instructions: [
      'Find a fun or quirky mini golf course.',
      'Make friendly bets (loser plans next date or buys ice cream).',
      'Play up the rivalry with funny "hype names" and team colors.',
    ],
    discussionPrompts: [
      'What was your funniest or luckiest shot?',
      'Do you think competition brings us closer or apart?',
      "What's another sport or game we should try together?",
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
  },
  {
    id: '5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b',
    slug: 'luxury-spa-sanctuary',
    title: 'Luxury Spa Sanctuary',
    description:
      'Escape to a world of pure relaxation with a premium couples spa experience. Professional massages, private saunas, and champagne await.',
    budget: 'High',
    duration: 'Half Day',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Wellness',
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
  },
  {
    id: 'c7d8e9f0-a1b2-4c3d-8e4f-5a6b7c8d9e0f',
    slug: 'private-wine-discovery',
    title: 'Private Wine Discovery',
    description:
      'Embark on an exclusive wine journey with a personal sommelier. Taste rare vintages, learn proper pairing techniques, and create your own blend.',
    budget: 'High',
    duration: '3-4 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Drinks',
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
  },
  {
    id: 'f02d5f1c-a678-4d3d-bc91-f0c5b0a8931f',
    slug: 'stargaze-story-night',
    title: 'Stargaze & Story Night',
    description:
      'Lay beneath the stars with blankets and a thermos. Take turns telling improvised stories about imaginary constellations or your future lives together.',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Nighttime',
    type: 'Nature',
    image: '/stargazing.png',
    instructions: [
      'Find a spot away from city lights and pack cozy blankets.',
      'Bring a thermos of hot cocoa or tea and lie back to watch the stars.',
      'Take turns making up stories about the stars or telling funny or romantic tales.',
    ],
    discussionPrompts: [
      'What kind of future do you imagine for us under these stars?',
      'Which story made you laugh the most?',
      'If our love were a constellation, what would it look like?',
    ],
    intimacyOption: {
      description: 'Turn stargazing into a dreamy, physical escape.',
      additions: [
        'Bring a tent or sleeping bag for private cuddling under the stars.',
        'Massage each other’s hands or feet as you lie together.',
        'Whisper desires and dreams to each other in the quiet night.',
      ],
      note: 'Choose a private but safe location. Keep comfort and consent front and center.',
    },
  },
  {
    id: 'fb8e113c-57da-438d-8a42-d373e5d294e2',
    slug: 'volunteer-together-day',
    title: 'Volunteer Together Day',
    budget: 'Free',
    duration: 'Half Day',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Community',
    description:
      'Choose a local cause that resonates with you both—animal shelter, food bank, or beach cleanup—and spend a few hours making a difference side-by-side.',
    image: '/volunteer-day.png',
    instructions: [
      'Research local organizations and find a one-time volunteer opportunity that aligns with your values.',
      'Sign up and show up ready to work as a team.',
      'End the experience by reflecting on what you learned and felt.',
    ],
    discussionPrompts: [
      'How did it feel to contribute together?',
      'What causes are close to your heart?',
      'How can we give back more regularly as a couple?',
    ],
    intimacyOption: {
      description: 'Let your shared purpose fuel emotional closeness',
      additions: [
        'Write down affirmations about each other’s kindness and read them aloud',
        'Spend time afterwards sharing a quiet, intimate meal reflecting on the day',
        'Plan your own private “giving ritual” that deepens your bond each month',
      ],
      note: 'Giving back isn’t just for the community—it can enrich your relationship too.',
    },
  },
  {
    id: 'ab1c2d3e-4f5g-6h7i-8j9k-lmnopqrstuvw',
    slug: 'blanket-fort-night',
    title: 'Blanket Fort Night',
    description:
      'Get playful and nostalgic by building a cozy blanket fort together. Dim the lights, add candles or string lights, play ambient sounds, and spend quality time inside—telling stories, watching a movie, or just cuddling. It’s not about what you do, but the shared experience of making and enjoying your little hideaway.',
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Playful',
    image: '/blanket-fort.png',
    instructions: [
      'Gather blankets, pillows, chairs, and anything else to help build your fort.',
      'Create your ideal vibe inside: dim lighting, candles or fairy lights, and a soothing ambient soundscape on your phone or speaker.',
      'Once inside, pick an activity together—storytelling, movie night on a laptop, or quiet cuddling.',
      'Take a photo of your fort to commemorate the night.',
    ],
    discussionPrompts: [
      'What kind of fort would your inner child have built?',
      'If this fort could magically transport us anywhere, where would we go?',
      'What makes a space feel “safe” and cozy to you?',
    ],
    intimacyOption: {
      description:
        'Let the cozy fort become a private playground for connection.',
      additions: [
        'Cuddle up with whispered stories or romantic fantasies.',
        'Turn movie-watching into slow, gentle connection—hands, eyes, presence.',
        'Use the enclosed space for focused, undistracted physical closeness.',
      ],
      note: 'The intimacy is in the effort and the shared stillness—let it unfold naturally.',
    },
  },
  {
    id: 'mnop1234-qrst-5678-uvwx-90yzabcdef01',
    slug: 'date-night-dare-wheel',
    title: 'Date Night Dare Wheel',
    description:
      'Create a physical or digital wheel of mini dares—fun, flirty, weird, or romantic. Take turns spinning it and completing the challenge.',
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Games',
    image: '/dare-wheel.png',
    instructions: [
      'Write 20+ dares on pieces of paper or build a digital spinner.',
      'Include categories like flirty, silly, thoughtful, and physical.',
      'Take turns spinning and completing dares together.',
    ],
    discussionPrompts: [
      'Which dare surprised you most?',
      'What’s something daring you want to do with me in real life?',
      'What kind of challenges bring us closer?',
    ],
    intimacyOption: {
      description: 'Use the wheel to spark playful intimacy',
      additions: [
        'Add a special “intimacy” category to the wheel',
        'Include dares like “kiss me like it’s the first time” or “whisper a fantasy”',
        'Use the dares to explore touch, words, and playfulness',
      ],
      note: 'This date thrives on spontaneity, trust, and lighthearted energy.',
    },
  },
  {
    id: 'a3b8c1d9-e4f5-4a6b-8c7d-9e0f1a2b3c4d',
    slug: 'geocaching-treasure-hunt',
    title: 'Geocaching Treasure Hunt',
    description:
      'Become modern-day treasure hunters. Use your phones to navigate to hidden "geocaches" in your area, uncovering secret trinkets and logs left by others.',
    budget: 'Free',
    duration: '2-3 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Adventure',
    image: '/geocaching.png',
    instructions: [
      'Download the Geocaching® app and create an account.',
      'Choose a few nearby caches to find, focusing on ones with good ratings for beginners.',
      'Navigate together, solve any clues, and when you find the cache, sign the logbook and trade a small trinket if you wish.',
    ],
    discussionPrompts: [
      'What was the most surprising thing we found or saw?',
      'If we were to hide our own cache, what would we put inside?',
      'How does it feel to be a team solving a puzzle together?',
    ],
    intimacyOption: {
      description:
        'Turn the treasure hunt into a personalized quest for romance.',
      additions: [
        'Hide a small, personal gift or love note in one of the caches for your partner to "discover".',
        'For every cache found, share one thing you treasure about your partner.',
        'Find a secluded spot near the final cache for a private victory celebration.',
      ],
      note: 'Respect the geocaching rules and environment. The real treasure is the shared adventure.',
    },
  },
  {
    id: 'b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e',
    slug: 'artisanal-pizza-throwdown',
    title: 'Artisanal Pizza Throwdown',
    description:
      'Forget delivery. It’s a head-to-head culinary battle where you both create the ultimate pizza from scratch. Who will be crowned the pizza champion?',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Cooking',
    image: '/pizza-making.png',
    instructions: [
      "Get pre-made dough (or make your own if you're ambitious!) and a wild array of toppings.",
      'Each person designs and builds their own signature pizza.',
      'Bake them off and do a blind taste test to declare a winner. The prize? Bragging rights.',
    ],
    discussionPrompts: [
      'If our relationship was a pizza, what toppings would it have?',
      'What was the most disastrous (or genius) topping choice?',
      'What other food creation should we battle over next?',
    ],
    intimacyOption: {
      description: 'Get a little messy and turn up the heat in the kitchen.',
      additions: [
        "'Accidentally' get some flour on your partner's nose or cheek and kiss it off.",
        'Feed each other the first bite of your creations.',
        "Winner gets to choose a 'dessert' of their choice... and it doesn't have to be food.",
      ],
      note: 'Keep it playful and flirty. The competition is just an excuse to have fun together.',
    },
  },
  {
    id: 'd9e0f1a2-b3c4-4d5e-8f6a-7b8c9d0e1f2a',
    slug: 'urban-wildlife-safari',
    title: 'Urban Wildlife Safari',
    description:
      'You don\'t need to leave the city to find nature. Go on a "safari" in a local park to spot and identify as much urban wildlife as you can—from unique birds to crafty squirrels.',
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Outdoor',
    timeOfDay: 'Daytime',
    type: 'Nature',
    image: '/urban-safari.png',
    instructions: [
      'Choose a large park or a quiet, green neighborhood.',
      'Create a checklist of potential animals to find. Use an app like Seek by iNaturalist to help identify plants and animals.',
      'Keep a log of your sightings. The person who spots the "rarest" creature wins!',
    ],
    discussionPrompts: [
      'What animal do you think best represents your personality?',
      "Did you notice anything about our city's nature that you hadn't before?",
      "Where is the most beautiful natural spot we've been together?",
    ],
    intimacyOption: {
      description:
        'Use the quiet observation of nature to build quiet intimacy.',
      additions: [
        'Find a hidden bench or secluded spot to sit and just be silent together for 10 minutes, observing the world.',
        'When you spot an animal, whisper observations to each other instead of talking loudly.',
        'Hold hands throughout your walk, making the safari a shared, physical journey.',
      ],
      note: 'This date is about finding the wild in the mundane and sharing a secret world together.',
    },
  },
  {
    id: '9a8b7c6d-5e4f-4a3b-8c2d-1e9f8a7b6c5d',
    slug: 'escape-room-challenge',
    title: 'Escape Room Challenge',
    description:
      "You're locked in a room with a ticking clock and only your combined brainpower can get you out. Work together to solve puzzles, find clues, and escape!",
    budget: 'Medium',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Games',
    image: '/escape-room.png',
    instructions: [
      'Book an escape room with a theme that excites you both (sci-fi, mystery, horror).',
      'Listen carefully to the instructions and divide and conquer the puzzles.',
      'Communicate constantly! The key to success is teamwork.',
    ],
    discussionPrompts: [
      'What was our biggest strength as a team in there?',
      'Which puzzle made you feel like a genius (or totally stumped)?',
      'If we had a real-life mission, what would our codenames be?',
    ],
    intimacyOption: {
      description:
        'Let the high-stakes fun translate into high-energy romance.',
      additions: [
        'Assign romantic codenames like "Agent Kiss" or "Professor Love".',
        'Celebrate every solved puzzle with a high-five that turns into a quick kiss.',
        'After you escape, find a private place to "debrief" and celebrate your teamwork with some close contact.',
      ],
      note: 'Trust and communication under pressure can be a huge aphrodisiac.',
    },
  },
  {
    id: '1a2b3c4d-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
    slug: 'indoor-rock-climbing',
    title: 'Indoor Rock Climbing',
    description:
      'Reach new heights together. Challenge your bodies and build trust at an indoor climbing gym. You’ll be each other’s biggest cheerleader and support system.',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Sports',
    image: '/rock-climbing.png',
    instructions: [
      'Find a local rock climbing gym that offers day passes and beginner orientations.',
      'Learn how to belay (secure the rope) for each other—this is the ultimate trust exercise.',
      'Challenge each other to different routes and cheer each other on as you climb.',
    ],
    discussionPrompts: [
      'When did you feel most proud of me today?',
      'What other physical challenge should we conquer together?',
      'How does it feel to literally put your safety in my hands?',
    ],
    intimacyOption: {
      description: "Build physical trust and admire each other's strength.",
      additions: [
        'Give your partner a supportive back rub or shoulder massage before they start their climb.',
        'When your partner completes a tough route, greet them with a passionate "victory" kiss.',
        'Focus on encouraging words: "You\'ve got this," "I\'m right here with you."',
      ],
      note: 'The physical and emotional trust required for climbing can deeply strengthen your bond.',
    },
  },
  {
    id: 'c5d6e7f8-a9b0-4c1d-8e2f-3a4b5c6d7e8f',
    slug: 'craft-cocktail-mixology-class',
    title: 'Craft Cocktail Mixology Class',
    description:
      'Become master mixologists for a night. Learn to shake, stir, and garnish like a pro at a hands-on cocktail-making class. Your home bar will never be the same.',
    budget: 'High',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Drinks',
    image: '/mixology.png',
    instructions: [
      "Book a couple's spot at a local mixology workshop or hire a private instructor.",
      'Learn the fundamentals of balancing flavors, using different spirits, and proper techniques.',
      'Create a "signature couple cocktail" that represents your relationship.',
    ],
    discussionPrompts: [
      'If our love was a cocktail, what would be the main ingredients and why?',
      'What new flavor combination surprised you the most?',
      'What occasion should we celebrate next by making these drinks at home?',
    ],
    intimacyOption: {
      description: 'Mix up some romance along with your drinks.',
      additions: [
        'Take turns taste-testing from the same glass.',
        "Garnish your partner's drink with extra care and a flirty comment.",
        'Take your newly learned skills home and continue the "class" in a more private setting.',
      ],
      note: 'Enjoy the sophisticated and playful atmosphere. Let the creativity lead to a memorable night.',
    },
  },
  {
    id: 'b8c9d0e1-f2a3-4b4c-8d5e-6f7a8b9c0d1e',
    slug: 'blindfolded-taste-testing',
    title: 'Blindfolded Taste Testing',
    description:
      'Awaken your senses and discover new flavors together. Take turns shopping for mystery foods, then blindfold each other to guess unusual flavors and textures in this playful culinary adventure.',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Playful',
    image: '/blindfolded-tasting.png',
    instructions: [
      'Each person secretly shops for 5-7 unusual ready-made items (baby food, exotic snacks, unique sauces, flavored waters, etc.).',
      'Set up a tasting station with water for palate cleansing, napkins, and a comfortable seating area.',
      'Take turns being blindfolded while your partner feeds you small samples, guessing the food and specific flavors.',
      'Keep score of correct guesses and reveal the mystery items at the end.',
    ],
    discussionPrompts: [
      'Which sense do you rely on most when eating, and how did losing sight change the experience?',
      'What was the most surprising flavor discovery tonight?',
      'If you could only taste three flavors for the rest of your life, what would they be?',
      'What childhood food memory came up during our tasting?',
    ],
    intimacyOption: {
      description: 'Transform trust and vulnerability into playful connection.',
      additions: [
        'Feed each other slowly and gently, focusing on the intimacy of the moment.',
        'Use the blindfold as an opportunity to heighten other senses - describe textures, temperatures, and aromas in detail.',
        'End with feeding each other something sweet while maintaining eye contact.',
        'Share a kiss after each correct guess as a reward.',
      ],
      note: 'The vulnerability of being blindfolded and the intimate act of feeding each other creates natural opportunities for closeness and trust-building.',
    },
  },
  {
    id: '2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d',
    slug: 'talk-into-the-night',
    title: 'Talk Into the Night',
    description:
      'Explore the famous psychological study designed to create closeness. Ask and answer the 36 questions that lead to love, and see where the conversation takes you.',
    budget: 'Free',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Intimacy',
    image: '/deep-conversation.png',
    instructions: [
      'Find a comfortable, private space with no distractions.',
      'Look up "The 36 Questions That Lead to Love" online.',
      'Take turns asking and answering, being open and vulnerable.',
      'The study ends with four minutes of sustained eye contact.',
    ],
    discussionPrompts: [
      'What question was the hardest to answer?',
      "What did you learn about me that you didn't know before?",
      'How did that final four minutes of eye contact feel?',
    ],
    intimacyOption: {
      description:
        'This entire date is designed for intimacy, but you can enhance the physical connection.',
      additions: [
        'Hold hands or sit close while you go through the questions.',
        'After a particularly vulnerable answer, offer a hug or a gentle touch of reassurance.',
        'Let the emotional closeness built by the questions transition naturally into physical intimacy.',
      ],
      note: 'This requires honesty and a willingness to be seen. It’s a powerful tool for deepening an established bond.',
    },
  },
  {
    id: '7d8e9f0a-1b2c-4d3e-8f4a-5b6c7d8e9f0a',
    slug: 'skate-date',
    title: 'Skate Date',
    description:
      'Glide into romance with a fun skate date! Whether you choose roller skating or ice skating, enjoy laughing together as you help each other stay upright and create playful memories on wheels or blades.',
    budget: 'Medium',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Recreation',
    image: '/ice-skating.png',
    instructions: [
      'Choose either a local roller skating rink or ice skating rink in your area.',
      'Rent skates and take a few practice laps around the rink to get your bearings.',
      'Hold hands, especially during any "couples" sessions.',
      'Whoever falls down first buys the next snack and/or drink!',
    ],
    discussionPrompts: [
      "What's your favorite memory from when you were a teenager?",
      'If you could go back to any decade, which would you choose and why?',
      "What's more intimidating to you: roller skates or ice skates, and why?",
      'What other activities make you feel like a kid again?',
    ],
    intimacyOption: {
      description:
        'Let the playful, youthful energy and need for balance create natural moments of closeness.',
      additions: [
        'Use "I need help staying up" as the perfect excuse to hold on tight while skating.',
        "During slower songs, skate close together and whisper sweet (or silly) things in each other's ears.",
        'Find a quiet corner of the rink during a break to steal a kiss and warm up together.',
        'Playfully challenge each other to skating "tricks" with kisses as rewards for attempts.',
      ],
      note: 'Laughter and physical support naturally bring you closer. Embrace the silliness and let your guard down together.',
    },
  },
  {
    id: '8a9b0c1d-2e3f-4a5b-8c6d-7e8f9a0b1c2d',
    slug: 'learn-to-salsa',
    title: 'Learn to Salsa (or Tango)',
    description:
      "Feel the rhythm and the romance with a beginner's dance class. Learn the passionate steps of Salsa or Tango and let the music bring you closer together.",
    budget: 'Medium',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Nighttime',
    type: 'Learning',
    image: '/salsa-dancing.png',
    instructions: [
      'Find a local dance studio that offers drop-in beginner classes for couples.',
      "Don't worry about getting the steps perfect; focus on the connection and having fun.",
      'After class, find a Latin club to practice your new moves or just have a drink and enjoy the music.',
    ],
    discussionPrompts: [
      'What was more challenging, leading or following?',
      'How did it feel to move together as one?',
      'If our relationship had a dance style, what would it be?',
    ],
    intimacyOption: {
      description: 'Turn the dance lesson into a night of sensual connection.',
      additions: [
        "Even after the instructor moves on, hold the dance poses a little longer, looking into each other's eyes.",
        "Whisper compliments and encouragement in your partner's ear as you dance.",
        'Take your new skills home and have a private, candlelit dance session in your living room.',
      ],
      note: 'Dance is a physical conversation. Embrace the physical closeness and chemistry.',
    },
  },
  {
    id: '4d5e6f7a-8b9c-4d0e-8f1a-2b3c4a5e6f7a',
    slug: 'time-capsule-creation',
    title: 'Time Capsule Creation',
    description:
      'Capture a snapshot of your love right now. Create a time capsule together, filling it with items and letters that represent your current life, to be opened on a future anniversary.',
    budget: 'Low',
    duration: '2-3 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'Projects',
    image: '/time-capsule.png',
    instructions: [
      'Find a sturdy box. Set a date to open it in the future (e.g., 1, 5, or 10 years).',
      'Each of you writes a letter to your future self and a letter to your future partner.',
      'Gather mementos from the current year: a photo, a ticket stub, a newspaper clipping, a small trinket.',
      'Seal the box and store it somewhere safe!',
    ],
    discussionPrompts: [
      'What do you hope is different about our lives when we open this?',
      'What do you hope is exactly the same?',
      'What one object best represents our relationship right now?',
    ],
    intimacyOption: {
      description:
        'Create a deeply personal and romantic monument to your present love.',
      additions: [
        'Include a secret, intimate note or photo that only the two of you will understand when you open it.',
        'Take a polaroid of a passionate kiss to include as the final item.',
        'As you seal the box, share a vow or promise about the future you intend to build together.',
      ],
      note: 'This is a profound act of faith in your future. Let the optimism and commitment deepen your connection.',
    },
  },
] as const;
