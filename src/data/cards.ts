import { GameCard } from '@/types/game';

export const gameCards: GameCard[] = [
  // Romantic Questions
  { id: 'r1', text: 'What was the first thing you noticed about me?', category: 'question', intensity: 'romantic' },
  { id: 'r2', text: 'Describe your ideal romantic evening with me', category: 'question', intensity: 'romantic' },
  { id: 'r3', text: 'What song reminds you of us?', category: 'question', intensity: 'romantic' },
  
  // Romantic Actions
  { id: 'r4', text: 'Give your partner a gentle 2-minute shoulder massage', category: 'action', intensity: 'romantic', duration: '2 min' },
  { id: 'r5', text: 'Slow dance together for one song', category: 'action', intensity: 'romantic', duration: '3-4 min' },
  { id: 'r6', text: 'Feed each other a piece of fruit or chocolate', category: 'action', intensity: 'romantic' },

  // Sensual Questions
  { id: 's1', text: 'What part of my body do you love to touch the most?', category: 'question', intensity: 'sensual' },
  { id: 's2', text: 'Describe your favorite way I touch you', category: 'question', intensity: 'sensual' },
  { id: 's3', text: 'What scent turns you on the most?', category: 'question', intensity: 'sensual' },

  // Sensual Actions
  { id: 's4', text: 'Blindfold your partner and trace your fingers along their body', category: 'action', intensity: 'sensual', duration: '5 min', props: ['blindfold'] },
  { id: 's5', text: 'Give your partner a sensual back massage with oil', category: 'action', intensity: 'sensual', duration: '10 min', props: ['massage oil'] },
  { id: 's6', text: 'Kiss every part of your partner\'s neck and shoulders', category: 'action', intensity: 'sensual', duration: '3 min' },

  // Playful Questions
  { id: 'p1', text: 'What\'s your naughtiest fantasy about us?', category: 'question', intensity: 'playful' },
  { id: 'p2', text: 'If we could only use one position for a month, which would you choose?', category: 'question', intensity: 'playful' },
  { id: 'p3', text: 'What\'s something you\'ve always wanted to try with me?', category: 'question', intensity: 'playful' },

  // Playful Actions
  { id: 'p4', text: 'Take turns removing one piece of clothing from each other', category: 'action', intensity: 'playful' },
  { id: 'p5', text: 'Give your partner a playful spanking', category: 'action', intensity: 'playful' },
  { id: 'p6', text: 'Have a make-out session in a different room', category: 'action', intensity: 'playful', duration: '5 min' },

  // Passionate Questions
  { id: 'pa1', text: 'What drives you absolutely wild when I do it?', category: 'question', intensity: 'passionate' },
  { id: 'pa2', text: 'Describe the most intense orgasm I\'ve given you', category: 'question', intensity: 'passionate' },
  { id: 'pa3', text: 'What dirty talk do you want to hear right now?', category: 'question', intensity: 'passionate' },

  // Passionate Actions
  { id: 'pa4', text: 'Pin your partner against the wall and kiss them passionately', category: 'action', intensity: 'passionate', duration: '2 min' },
  { id: 'pa5', text: 'Take control and pleasure your partner exactly how they like it', category: 'action', intensity: 'passionate', duration: '10 min' },
  { id: 'pa6', text: 'Have rough, passionate sex in your current position', category: 'action', intensity: 'passionate', duration: '15 min' },

  // Explicit Questions
  { id: 'e1', text: 'What\'s the filthiest thing you want me to do to you right now?', category: 'question', intensity: 'explicit' },
  { id: 'e2', text: 'Describe in detail how you want me to fuck you', category: 'question', intensity: 'explicit' },
  { id: 'e3', text: 'What\'s your dirtiest secret fantasy that you\'ve never told me?', category: 'question', intensity: 'explicit' },

  // Explicit Actions
  { id: 'e4', text: 'Give your partner oral pleasure until they beg you to stop', category: 'action', intensity: 'explicit', duration: '15 min' },
  { id: 'e5', text: 'Fuck your partner hard and fast against the nearest surface', category: 'action', intensity: 'explicit', duration: '10 min' },
  { id: 'e6', text: 'Let your partner use you however they want for the next 20 minutes', category: 'action', intensity: 'explicit', duration: '20 min' },

  // Positions
  { id: 'pos1', text: 'Try the position: Missionary with legs over shoulders', category: 'position', intensity: 'passionate' },
  { id: 'pos2', text: 'Try the position: Doggy style with hair pulling', category: 'position', intensity: 'explicit' },
  { id: 'pos3', text: 'Try the position: Cowgirl with deep grinding', category: 'position', intensity: 'passionate' },
  { id: 'pos4', text: 'Try the position: Standing against the wall', category: 'position', intensity: 'explicit' },
  { id: 'pos5', text: 'Try the position: Spooning with slow, deep thrusts', category: 'position', intensity: 'sensual' },

  // Locations
  { id: 'loc1', text: 'Move your activities to the kitchen counter', category: 'location', intensity: 'playful' },
  { id: 'loc2', text: 'Take it to the shower or bathroom', category: 'location', intensity: 'passionate' },
  { id: 'loc3', text: 'Find a spot on the floor with pillows', category: 'location', intensity: 'sensual' },
  { id: 'loc4', text: 'Use the couch or chair for your next activity', category: 'location', intensity: 'playful' },

  // Roleplay
  { id: 'rp1', text: 'Roleplay: Strangers meeting at a bar for the first time', category: 'roleplay', intensity: 'playful' },
  { id: 'rp2', text: 'Roleplay: Boss and employee having a secret affair', category: 'roleplay', intensity: 'passionate' },
  { id: 'rp3', text: 'Roleplay: Massage therapist and client crossing boundaries', category: 'roleplay', intensity: 'explicit' },
  { id: 'rp4', text: 'Roleplay: Teacher and student in detention', category: 'roleplay', intensity: 'explicit' },

  // Dares
  { id: 'd1', text: 'Send a sexy photo to your partner right now', category: 'dare', intensity: 'playful' },
  { id: 'd2', text: 'Whisper your dirtiest thoughts in your partner\'s ear', category: 'dare', intensity: 'passionate' },
  { id: 'd3', text: 'Pleasure yourself while your partner watches', category: 'dare', intensity: 'explicit', duration: '5 min' },
  { id: 'd4', text: 'Let your partner record you moaning their name', category: 'dare', intensity: 'explicit' },
];