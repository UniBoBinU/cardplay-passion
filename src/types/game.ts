export type IntensityLevel = 'romantic' | 'sensual' | 'playful' | 'passionate' | 'explicit';

export type CardCategory = 'question' | 'action' | 'dare' | 'position' | 'location' | 'roleplay';

export interface GameCard {
  id: string;
  text: string;
  category: CardCategory;
  intensity: IntensityLevel;
  duration?: string;
  props?: string[];
}

export interface GameSettings {
  enabledIntensities: IntensityLevel[];
  enabledCategories: CardCategory[];
  timerEnabled: boolean;
  soundEnabled: boolean;
}

export interface GameState {
  currentCard: GameCard | null;
  cardsPlayed: number;
  gameStarted: boolean;
  settings: GameSettings;
}