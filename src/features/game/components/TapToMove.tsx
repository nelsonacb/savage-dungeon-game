import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, useTapGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface TapToMoveProps {
  onTap: (point: { x: number; y: number }) => void;
  children: React.ReactNode;
}

const PARTICLE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const PARTICLE_DISTANCE = 30;
const PARTICLE_DURATION = 450;

interface ParticleProps {
  tapX: SharedValue<number>;
  tapY: SharedValue<number>;
  progress: SharedValue<number>;
  angle: number;
}

const Particle = ({ tapX, tapY, progress, angle }: ParticleProps) => {
  const style = useAnimatedStyle(() => {
    const rad = (angle * Math.PI) / 180;
    const d = progress.value * PARTICLE_DISTANCE;
    return {
      opacity: 1 - progress.value,
      transform: [
        { translateX: tapX.value - 2 + Math.cos(rad) * d },
        { translateY: tapY.value - 6 + Math.sin(rad) * d },
        { rotate: `${angle + 90}deg` },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents='none'
      style={[styles.particle, style]}
    />
  );
};

export const TapToMove = ({ onTap, children }: TapToMoveProps) => {
  const tapX = useSharedValue(0);
  const tapY = useSharedValue(0);
  const progress = useSharedValue(0);

  const triggerParticles = useCallback(
    (x: number, y: number) => {
      tapX.value = x;
      tapY.value = y;
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: PARTICLE_DURATION,
        easing: Easing.out(Easing.quad),
      });
    },
    [tapX, tapY, progress],
  );

  const tapGesture = useTapGesture({
    // ✅ CLAVE: Forzar que el callback se ejecute en el hilo de JS.
    runOnJS: true,
    onActivate: (event) => {
      const x = event.x;
      const y = event.y;
      if (Number.isFinite(x) && Number.isFinite(y)) {
        triggerParticles(x, y);
        onTap({ x, y }); // Ahora se ejecuta en JS de forma segura
      }
    },
  });

  return (
    <GestureDetector gesture={tapGesture}>
      <View style={styles.container}>
        {children}
        <View
          pointerEvents='none'
          style={StyleSheet.absoluteFill}
        >
          {PARTICLE_ANGLES.map((angle) => (
            <Particle
              key={angle}
              tapX={tapX}
              tapY={tapY}
              progress={progress}
              angle={angle}
            />
          ))}
        </View>
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  particle: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 4,
    height: 12,
    backgroundColor: '#4ADE80',
    borderRadius: 2,
  },
});
