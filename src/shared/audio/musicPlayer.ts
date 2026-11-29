import { createAudioPlayer } from 'expo-audio';

export const musicPlayer = createAudioPlayer(null);
musicPlayer.loop = true;
export let currentSource: number | null = null;
export const setCurrentSource = (s: number | null) => (currentSource = s);
