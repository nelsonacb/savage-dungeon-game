import { SpriteAnimation } from '../rendering/PlayerSprite';

import warriorAttack1 from '@/assets/sprites/Warrior/Warrior_Attack1.png';
import warriorIdle from '@/assets/sprites/Warrior/Warrior_Idle.png';
import warriorRun from '@/assets/sprites/Warrior/Warrior_Run.png';

export const WARRIOR_SPRITES = {
  idle: { source: warriorIdle, frameCount: 8 } as SpriteAnimation,
  run: { source: warriorRun, frameCount: 6 } as SpriteAnimation,
  attack: { source: warriorAttack1, frameCount: 4 } as SpriteAnimation,
};

export const PLAYER_ANIMATIONS = {
  idle: WARRIOR_SPRITES.idle,
  run: WARRIOR_SPRITES.run,
  attack: WARRIOR_SPRITES.attack,
};

export type PlayerAnimationState = keyof typeof PLAYER_ANIMATIONS;
