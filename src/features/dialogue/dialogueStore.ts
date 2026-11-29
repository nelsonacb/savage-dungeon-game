import { create } from 'zustand';
import { DialogueLine } from './types';

interface DialogueState {
  isActive: boolean;
  lines: DialogueLine[];
  currentIndex: number;
  startDialogue: (lines: DialogueLine[], onComplete?: () => void) => void;
  advance: () => void;
  close: () => void;
  _onComplete?: () => void;
}

export const useDialogueStore = create<DialogueState>((set, get) => ({
  isActive: false,
  lines: [],
  currentIndex: 0,
  startDialogue: (lines, onComplete) =>
    set({ isActive: true, lines, currentIndex: 0, _onComplete: onComplete }),
  advance: () => {
    const { currentIndex, lines, close } = get();
    if (currentIndex < lines.length - 1) {
      set({ currentIndex: currentIndex + 1 });
    } else {
      close();
    }
  },
  close: () => {
    const cb = get()._onComplete;
    set({
      isActive: false,
      lines: [],
      currentIndex: 0,
      _onComplete: undefined,
    });
    cb?.();
  },
}));
