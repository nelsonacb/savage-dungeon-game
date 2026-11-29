import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { TextSpeed } from '@/features/dialogue/types';

interface SettingsState {
  // Audio
  musicVolume: number;
  sfxVolume: number;
  setMusicVolume: (value: number) => void;
  setSfxVolume: (value: number) => void;

  // Dialogue
  textSpeed: TextSpeed;
  dialogueBoxColor: string;
  dialogueBorderColor: string;
  setTextSpeed: (value: TextSpeed) => void;
  setDialogueBoxColor: (value: string) => void;
  setDialogueBorderColor: (value: string) => void;

  // Global
  reset: () => void;
}

const DEFAULTS = {
  musicVolume: 0.6,
  sfxVolume: 0.8,
  textSpeed: 'normal' as TextSpeed,
  dialogueBoxColor: 'rgba(20, 20, 30, 0.92)',
  dialogueBorderColor: '#D2B48C',
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      setMusicVolume: (value) => set({ musicVolume: value }),
      setSfxVolume: (value) => set({ sfxVolume: value }),
      setTextSpeed: (value) => set({ textSpeed: value }),
      setDialogueBoxColor: (value) => set({ dialogueBoxColor: value }),
      setDialogueBorderColor: (value) => set({ dialogueBorderColor: value }),
      reset: () => set(DEFAULTS),
    }),
    {
      name: 'savage-dungeon-settings',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
