import { Canvas } from '@shopify/react-native-skia';
import { SharedValue } from 'react-native-reanimated';
import { PlayerSprite, SpriteAnimation } from './PlayerSprite';

interface GameCanvasProps {
  playerX: SharedValue<number>;
  playerY: SharedValue<number>;
  frameIndex: SharedValue<number>;
  animation: SpriteAnimation;
}

export const GameCanvas = ({
  playerX,
  playerY,
  frameIndex,
  animation,
}: GameCanvasProps) => (
  <Canvas style={{ flex: 1 }}>
    <PlayerSprite
      x={playerX}
      y={playerY}
      frameIndex={frameIndex}
      animation={animation}
      renderSize={160}
    />
  </Canvas>
);
