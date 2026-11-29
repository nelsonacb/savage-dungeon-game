import swordsIcon from '@/assets/ui/icons/sword.png';
import mpBg from '@/assets/ui/menu_background.png';
import { FONTS, FONT_SIZES, LINE_HEIGHTS } from '@/shared/theme/fonts';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function MultiplayerScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={mpBg}
        style={styles.backgroundImage}
        resizeMode='cover'
      />

      <View style={styles.overlay}>
        <Image
          source={swordsIcon}
          style={styles.icon}
          resizeMode='contain'
        />
        <Text style={styles.title}>MULTIPLAYER</Text>
        <Text style={styles.subtitle}>COMING SOON</Text>
        <Text style={styles.description}>
          Challenge other adventurers in real-time PvP battles.
          {'\n\n'}
          Stay tuned for the next update!
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>BACK</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  icon: { width: 96, height: 96, marginBottom: 20 },
  title: {
    fontSize: FONT_SIZES.titleMedium,
    fontFamily: FONTS.title,
    color: '#F5E6D3',
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: FONT_SIZES.titleSmall,
    fontFamily: FONTS.title,
    color: '#D2B48C',
    letterSpacing: 4,
    marginBottom: 30,
  },
  description: {
    color: '#F5E6D3',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogue,
    lineHeight: LINE_HEIGHTS.dialogueText,
    textAlign: 'center',
    marginBottom: 40,
  },
  backButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});
