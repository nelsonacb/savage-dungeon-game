import {
  currentSource,
  musicPlayer,
  setCurrentSource,
} from '@/shared/audio/musicPlayer';
import { useSettingsStore } from '@/shared/stores/settingsStore';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';

export const useScreenMusic = (source: number) => {
  const musicVolume = useSettingsStore((s) => s.musicVolume);

  useEffect(() => {
    musicPlayer.volume = musicVolume;
  }, [musicVolume]);

  useFocusEffect(
    useCallback(() => {
      if (currentSource !== source) {
        musicPlayer.replace(source);
        setCurrentSource(source);
      }
      musicPlayer.play();

      return () => {
        // solo pausa si nadie más tomó el control
        if (currentSource === source) musicPlayer.pause();
      };
    }, [source]),
  );
};
