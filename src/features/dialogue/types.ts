export interface DialogueLine {
  speaker: string;
  portrait: number;
  text: string;
}

export type TextSpeed = 'slow' | 'normal' | 'fast';

export const TEXT_SPEED_MS: Record<TextSpeed, number> = {
  slow: 60,
  normal: 35,
  fast: 15,
};
