import { View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

interface HealthBarProps {
  health: SharedValue<number>;
  maxHealth: number;
  width: number;
}

export const HealthBar = ({ health, maxHealth, width }: HealthBarProps) => {
  const animatedStyle = useAnimatedStyle(() => ({
    width: (health.value / maxHealth) * width,
  }));

  return (
    <View
      style={{ width, height: 10, backgroundColor: '#444', borderRadius: 5 }}
    >
      <Animated.View
        style={[
          { height: '100%', backgroundColor: '#e74c3c', borderRadius: 5 },
          animatedStyle,
        ]}
      />
    </View>
  );
};
