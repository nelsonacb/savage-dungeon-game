import settingsMusic from '@/assets/audio/settings_theme.mp3';
import settingsBg from '@/assets/ui/menu_background.png';
import { useScreenMusic } from '@/shared/hooks/useScreenMusic';
import { useSettingsStore } from '@/shared/stores/settingsStore';
import { FONTS, FONT_SIZES } from '@/shared/theme/fonts';
import Slider from '@react-native-community/slider';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const { musicVolume, sfxVolume, setMusicVolume, setSfxVolume, reset } =
    useSettingsStore();

  useScreenMusic(settingsMusic);

  return (
    <View style={styles.container}>
      <Image
        source={settingsBg}
        style={styles.backgroundImage}
        resizeMode='cover'
      />

      <View style={styles.overlay}>
        <Text style={styles.title}>SETTINGS</Text>

        <VolumeControl
          label='Music Volume'
          value={musicVolume}
          onChange={setMusicVolume}
        />
        <VolumeControl
          label='Sound Effects Volume'
          value={sfxVolume}
          onChange={setSfxVolume}
        />

        <Pressable
          style={styles.button}
          onPress={reset}
        >
          <Text style={styles.buttonText}>RESET TO DEFAULTS</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.backButton]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>BACK</Text>
        </Pressable>
      </View>
    </View>
  );
}

interface VolumeControlProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

const VolumeControl = ({ label, value, onChange }: VolumeControlProps) => (
  <View style={styles.section}>
    <View style={styles.labelRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{Math.round(value * 100)}%</Text>
    </View>
    <Slider
      style={styles.slider}
      minimumValue={0}
      maximumValue={1}
      step={0.05}
      value={value}
      onValueChange={onChange}
      minimumTrackTintColor='#D2B48C'
      maximumTrackTintColor='#555'
      thumbTintColor='#8B4513'
    />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: FONT_SIZES.titleMedium,
    fontFamily: FONTS.title,
    color: '#F5E6D3',
    textAlign: 'center',
    marginBottom: 40,
    letterSpacing: 2,
  },
  section: { marginBottom: 28 },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    color: '#F5E6D3',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogue,
  },
  value: {
    color: '#D2B48C',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
  },
  slider: { width: '100%', height: 40 },
  button: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D2B48C',
    marginTop: 20,
  },
  backButton: { marginTop: 32 },
  buttonText: {
    color: '#FFF',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
    textAlign: 'center',
  },
  optionText: {
    color: '#FFF',
    fontFamily: FONTS.dialogueBold,
    fontSize: FONT_SIZES.buttonMedium,
  },
});
