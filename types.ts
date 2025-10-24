export enum Era {
  ALL = 'All Eras',
  PRE_PROHIBITION = 'Pre-Prohibition',
  PROHIBITION = 'Prohibition',
  DISCO = 'Disco Era',
  MODERN = 'Modern Age',
}

export interface Cocktail {
  name: string;
  era: Era;
  ingredients: string[];
  preparation: string;
  presentation: string;
  history?: string;
  preparationsAndVariations?: string;
  bartenderComments?: string;
}
