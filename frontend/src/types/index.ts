export interface CatDogResultType {
  label: 'Cat' | 'Dog';
  confidence: number;
  probabilities: { cat: number; dog: number };
}

export interface DigitResultType {
  digit: number;
  confidence: number;
  top3: Array<{ digit: number; confidence: number }>;
}
