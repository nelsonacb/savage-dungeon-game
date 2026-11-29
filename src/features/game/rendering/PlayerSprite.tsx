import { Group, Image, rect, useImage } from '@shopify/react-native-skia';
import { SharedValue, useDerivedValue } from 'react-native-reanimated';

export interface SpriteAnimation {
  source: number;
  frameCount: number;
}

interface PlayerSpriteProps {
  x: SharedValue<number>;
  y: SharedValue<number>;
  frameIndex: SharedValue<number>;
  animation: SpriteAnimation;
  renderSize?: number;
}

const ORIGINAL_FRAME_SIZE = 64;

export const PlayerSprite = ({
  x,
  y,
  frameIndex,
  animation,
  renderSize = 128,
}: PlayerSpriteProps) => {
  const image = useImage(animation.source);

  const scale = renderSize / ORIGINAL_FRAME_SIZE;
  const scaledFrameWidth = ORIGINAL_FRAME_SIZE * scale;
  const scaledTotalWidth = scaledFrameWidth * animation.frameCount;

  const clipRect = useDerivedValue(() =>
    rect(x.value, y.value, renderSize, renderSize),
  );

  const imageX = useDerivedValue(
    () => x.value - frameIndex.value * scaledFrameWidth,
  );

  if (!image) return null;

  return (
    <Group clip={clipRect}>
      <Image
        image={image}
        x={imageX}
        y={y}
        width={scaledTotalWidth}
        height={renderSize}
        fit='fill'
      />
    </Group>
  );
};
