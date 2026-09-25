export interface ImageResultType {
  label: string;
  confidence: number;
  top3: Array<{ label: string; confidence: number }>;
}

export interface DigitResultType {
  digit: number;
  confidence: number;
  top3: Array<{ digit: number; confidence: number }>;
}

export interface LetterResultType {
  letter: string;
  confidence: number;
  top3: Array<{ letter: string; confidence: number }>;
}

export interface CifarResultType {
  label: string;
  confidence: number;
  top3: Array<{ label: string; confidence: number }>;
}
