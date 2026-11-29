import { useAudioPlayer } from 'expo-audio';
import Matter from 'matter-js';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { DialogueBox } from '@/features/dialogue/DialogueBox';
import { useDialogueStore } from '@/features/dialogue/dialogueStore';
import { TapToMove } from '@/features/game/components/TapToMove';
import {
  PLAYER_ANIMATIONS,
  PlayerAnimationState,
} from '@/features/game/config/sprites';
import { createPhysicsWorld } from '@/features/game/physics/world';
import { GameCanvas } from '@/features/game/rendering/GameCanvas';

import gameMusic from '@/assets/audio/dungeon_theme.mp3';
import swordSwingSound from '@/assets/audio/sword_slice.wav';
import goblinPortrait from '@/assets/portraits/goblin.png';
import warriorPortrait from '@/assets/portraits/warrior.png';
import { useScreenMusic } from '@/shared/hooks/useScreenMusic';

const ATTACK_FRAME_DURATION = 90;

export default function GameScreen() {
  useScreenMusic(gameMusic);
  const startDialogue = useDialogueStore((s) => s.startDialogue);

  // Diálogo de introducción al entrar al mundo
  useEffect(() => {
    startDialogue([
      {
        speaker: 'Warrior',
        portrait: warriorPortrait,
        text: 'So this is the dungeon... I can feel danger lurking in every corner.',
      },
      {
        speaker: 'Goblin',
        portrait: goblinPortrait,
        text: 'Grrraaah! Human intruder! You shall not pass!',
      },
      {
        speaker: 'Warrior',
        portrait: warriorPortrait,
        text: 'Stand aside, foul creature. I seek the legendary blade.',
      },
    ]);
  }, [startDialogue]);

  const [{ engine, world }] = useState(createPhysicsWorld);
  const [playerBody] = useState(() =>
    Matter.Bodies.circle(200, 300, 32, {
      label: 'player',
      frictionAir: 0,
      inertia: Infinity,
    }),
  );

  const playerX = useSharedValue(playerBody.position.x);
  const playerY = useSharedValue(playerBody.position.y);
  const frameIndex = useSharedValue(0);

  const [animationState, setAnimationState] =
    useState<PlayerAnimationState>('idle');
  const animationStateRef = useRef<PlayerAnimationState>('idle');
  const targetRef = useRef<{ x: number; y: number } | null>(null);
  const SPEED = 4;
  const swingSound = useAudioPlayer(swordSwingSound);

  useEffect(() => {
    Matter.World.add(world, playerBody);
    return () => {
      Matter.World.remove(world, playerBody);
    };
  }, [world, playerBody]);

  // Game loop
  useEffect(() => {
    let frameId: number;
    let lastTime = performance.now();
    let frameTimer = 0;
    let currentFrame = 0;

    const loop = (time: number) => {
      const rawDelta = time - lastTime;
      lastTime = time;
      const delta = Math.min(rawDelta, 16.6);

      Matter.Engine.update(engine, delta);

      const t = targetRef.current;
      if (t) {
        const dx = t.x - playerBody.position.x;
        const dy = t.y - playerBody.position.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= SPEED) {
          Matter.Body.setVelocity(playerBody, { x: 0, y: 0 });
          targetRef.current = null;
          if (animationStateRef.current === 'run') {
            animationStateRef.current = 'idle';
            setAnimationState('idle');
          }
        } else {
          Matter.Body.setVelocity(playerBody, {
            x: (dx / dist) * SPEED,
            y: (dy / dist) * SPEED,
          });
        }
      }

      playerX.value = playerBody.position.x;
      playerY.value = playerBody.position.y;

      const anim = PLAYER_ANIMATIONS[animationStateRef.current];
      const frameDuration =
        animationStateRef.current === 'attack' ? ATTACK_FRAME_DURATION : 120;

      frameTimer += delta;
      if (frameTimer >= frameDuration) {
        frameTimer = 0;
        currentFrame = (currentFrame + 1) % anim.frameCount;

        if (animationStateRef.current === 'attack' && currentFrame === 0) {
          animationStateRef.current = 'idle';
          setAnimationState('idle');
        }
        frameIndex.value = currentFrame;
      }

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [engine, playerX, playerY, frameIndex]);

  const handleMapTap = ({ x, y }: { x: number; y: number }) => {
    targetRef.current = { x, y };
    console.log('tap', x, y, 'player', playerBody.position);
    if (animationStateRef.current !== 'attack') {
      animationStateRef.current = 'run';
      setAnimationState('run');
    }
  };

  const handleAttack = () => {
    if (animationStateRef.current === 'attack') return;
    animationStateRef.current = 'attack';
    setAnimationState('attack');
    frameIndex.value = 0;
    swingSound.seekTo(0);
    swingSound.play();
  };

  return (
    <View style={styles.container}>
      <TapToMove onTap={handleMapTap}>
        <GameCanvas
          playerX={playerX}
          playerY={playerY}
          frameIndex={frameIndex}
          animation={PLAYER_ANIMATIONS[animationState]}
        />
      </TapToMove>

      <Pressable
        style={styles.attackButton}
        onPress={handleAttack}
      >
        <Text style={styles.attackButtonText}>⚔</Text>
      </Pressable>

      <DialogueBox />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2E1A0F' },
  attackButton: {
    position: 'absolute',
    bottom: 40,
    right: 30,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(200, 60, 60, 0.85)',
    borderWidth: 3,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 20,
  },
  attackButtonText: { fontSize: 36, color: '#FFF' },
});
