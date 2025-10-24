import { Cocktail } from '../types';

// Fix: Re-export the Cocktail type so other modules can import it from game/types.ts
export type { Cocktail };

export enum GameDifficulty {
  EASY = 'Easy',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

// Fix: Add FlashcardDeckType here to resolve import errors.
export type FlashcardDeckType = 'recipe' | 'history';

export interface BaseSpiritQuestion {
  type: 'base-spirit';
  cocktail: Cocktail;
  options: string[];
  correctAnswer: string;
}

export interface FillInTheBlankPart {
  value: string;
  isBlank: boolean;
  part: 'number' | 'unit' | 'name';
}

export interface FillInTheBlankIngredient {
  parts: FillInTheBlankPart[];
  original: string;
}

export interface IntermediateQuestion {
  type: 'intermediate';
  cocktail: Cocktail;
  ingredients: FillInTheBlankIngredient[];
}

export interface AdvancedQuestion {
  type: 'advanced';
  cocktail: Cocktail;
}

export type GameQuestion = BaseSpiritQuestion | IntermediateQuestion | AdvancedQuestion;
