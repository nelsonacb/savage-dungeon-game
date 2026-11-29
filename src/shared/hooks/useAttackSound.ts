import { useAudioPlayer } from 'expo-audio';

import attackSound from '@/assets/audio/attack.wav';

export const useAttackSound = () => {
  const player = useAudioPlayer(attackSound);
  return () => {
    player.seekTo(0); // Reiniciar antes de reproducir
    player.play();
  };
};
