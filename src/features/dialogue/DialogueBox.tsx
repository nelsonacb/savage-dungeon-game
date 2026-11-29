import { useEffect } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useSettingsStore } from '@/shared/stores/settingsStore';
import { FONTS, FONT_SIZES, LINE_HEIGHTS } from '@/shared/theme/fonts';
import { useDialogueStore } from './dialogueStore';
import { useTypewriter } from './useTypewriter';

export const DialogueBox = () => {
  const { isActive, lines, currentIndex, advance } = useDialogueStore();
  const { textSpeed, dialogueBoxColor, dialogueBorderColor } =
    useSettingsStore();

  const line = lines[currentIndex];
  const { displayed, isComplete, completeNow } = useTypewriter(
    line?.text ?? '',
    textSpeed,
  );

  const arrowY = useSharedValue(0);
  useEffect(() => {
    arrowY.value = withRepeat(
      withSequence(
        withTiming(6, { duration: 500 }),
        withTiming(0, { duration: 500 }),
      ),
      -1,
      false,
    );
  }, [arrowY]);

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: arrowY.value }],
  }));

  if (!isActive || !line) return null;

  const handlePress = () => {
    if (!isComplete) {
      completeNow();
    } else {
      advance();
    }
  };

  return (
    <Pressable
      style={styles.container}
      onPress={handlePress}
    >
      <View style={styles.portraitContainer}>
        <Image
          source={line.portrait}
          style={styles.portrait}
          resizeMode='contain'
        />
        <Text style={styles.speakerName}>{line.speaker}</Text>
      </View>

      <View
        style={[
          styles.box,
          {
            backgroundColor: dialogueBoxColor,
            borderColor: dialogueBorderColor,
          },
        ]}
      >
        <Text style={styles.text}>{displayed}</Text>
        <Animated.Text
          style={[styles.arrow, arrowStyle, { opacity: isComplete ? 1 : 0 }]}
        >
          ▼
        </Animated.Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingTop: 50,
  },
  portraitContainer: {
    alignSelf: 'flex-start',
    marginLeft: 12,
    marginBottom: -20,
    zIndex: 2,
    alignItems: 'center',
  },
  portrait: { width: 96, height: 96 },
  speakerName: {
    color: '#FFF',
    fontSize: FONT_SIZES.dialogueSpeaker,
    fontFamily: FONTS.dialogueBold,
    marginTop: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  box: {
    borderWidth: 3,
    borderRadius: 12,
    padding: 20,
    paddingTop: 28,
    minHeight: 120,
    justifyContent: 'space-between',
  },
  text: {
    color: '#FFF',
    fontSize: FONT_SIZES.dialogueText,
    lineHeight: LINE_HEIGHTS.dialogueText,
    fontFamily: FONTS.dialogue,
  },
  arrow: {
    color: '#FFF',
    fontSize: 18,
    alignSelf: 'flex-end',
    marginTop: 8,
    fontFamily: FONTS.dialogue,
  },
});
