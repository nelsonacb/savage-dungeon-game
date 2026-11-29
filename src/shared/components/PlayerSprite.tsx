import spriteJson from '@/assets/sprites/knight.json';
import { AnimatedSprite2D } from 'react-native-skia-sprite-animator';

const frames = {
  frames: spriteJson.frames,
  animations: spriteJson.animations,
  animationsMeta: spriteJson.animationsMeta,
  autoPlayAnimation: 'idle',
};

export const PlayerSprite = () => (
  <AnimatedSprite2D
    frames={frames}
    animation='walk' // cambia a 'attack' según el estado
    autoplay='idle'
    speedScale={1}
    centered
  />
);
