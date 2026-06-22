export type SnailRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary';
export type ShellPattern = 'solid' | 'spiral' | 'stripes' | 'spots';

export interface Snail {
  id: string;
  name: string;
  emoji: string;
  rarity: SnailRarity;
  traits: {
    speed: number;       // 1 - 10 rating
    acceleration: number; // 1 - 10 rating
    luck: number;         // 1 - 10 rating
  };
  description: string;
  color: string;         // hex color or tailwind name for skin
  shellColor: string;    // hex color or tailwind name for shell
  shellPattern: ShellPattern;
  unlocked: boolean;
  unlockRequirement: string;
}

export interface TriviaQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  eventTitle: string; // e.g. "Curious Mushroom", "Mystic Clover"
  eventDescription: string;
  eventIllustration: 'mushroom' | 'clover' | 'butterfly' | 'snail' | 'flower' | 'frog' | 'pebble';
}

export interface PlayerStats {
  snailId: string;
  name: string;
  currentSpeed: number; // current velocity
  progress: number;     // 0 to 100 percentage
  streak: number;       // correct answer streak
  maxStreak: number;
  correctAnswers: number;
  totalQuestions: number;
  boostsEarned: number;
  finishTime: number | null; // in seconds
  lastAccuracyResult: 'correct' | 'wrong' | null;
  selectedOptionIndex: number | null;
  speedMultiplier: number;
  speedMessage: string;
}

export type GameMode = 'home' | 'collection' | 'packs' | 'race' | 'results';

export interface QuestionPack {
  id: string;
  name: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  icon: string;
  color: string;
}
