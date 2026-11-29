import menuMusic from '@/assets/audio/menu_theme.mp3';
import exitIcon from '@/assets/ui/icons/exit.png';
import settingsIcon from '@/assets/ui/icons/settings.png';
import onlineIcon from '@/assets/ui/icons/shield.png';
import shopIcon from '@/assets/ui/icons/shop.png';
import playIcon from '@/assets/ui/icons/sword.png';
import menuBg from '@/assets/ui/menu_background.png';
import { useScreenMusic } from '@/shared/hooks/useScreenMusic';
import { FONTS, FONT_SIZES } from '@/shared/theme/fonts';
import { useRouter } from 'expo-router';
import {
  BackHandler,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface MenuCardProps {
  title: string;
  icon: any;
  onPress: () => void;
  disabled?: boolean;
}

const MenuCard = ({
  title,
  icon,
  onPress,
  disabled = false,
}: MenuCardProps) => (
  <Pressable
    style={({ pressed }) => [
      styles.card,
      pressed && styles.cardPressed,
      disabled && styles.cardDisabled,
    ]}
    onPress={onPress}
    disabled={disabled}
  >
    <Image
      source={icon}
      style={styles.cardIcon}
      resizeMode='contain'
    />
    <Text style={styles.cardTitle}>{title}</Text>
  </Pressable>
);

export default function MenuScreen() {
  const router = useRouter();
  useScreenMusic(menuMusic);

  const handleExit = () => {
    if (Platform.OS === 'android') {
      BackHandler.exitApp();
    }
    // En iOS no hacemos nada (o podrías mostrar un Alert informativo).
  };

  return (
    <View style={styles.container}>
      <Image
        source={menuBg}
        style={styles.backgroundImage}
        resizeMode='cover'
      />

      <View style={styles.overlay}>
        <Text style={styles.gameTitle}>SAVAGE DUNGEON ⚔️</Text>

        <View style={styles.cardGrid}>
          <MenuCard
            title='PLAY'
            icon={playIcon}
            onPress={() => router.push('/game')}
          />
          <MenuCard
            title='MULTIPLAYER'
            icon={onlineIcon}
            onPress={() => router.push('/multiplayer')}
            disabled
          />
          <MenuCard
            title='SHOP'
            icon={shopIcon}
            onPress={() => router.push('/shop')}
          />
          <MenuCard
            title='SETTINGS'
            icon={settingsIcon}
            onPress={() => router.push('/settings')}
          />
          <MenuCard
            title='EXIT'
            icon={exitIcon}
            onPress={handleExit}
          />
        </View>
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
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  gameTitle: {
    fontSize: FONT_SIZES.titleLarge,
    fontFamily: FONTS.title,
    color: '#F5E6D3',
    textShadowColor: '#000',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
    marginBottom: 50,
    letterSpacing: 2,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    width: 140,
    height: 160,
    backgroundColor: 'rgba(139, 69, 19, 0.85)',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#D2B48C',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    // Sombra para dar profundidad
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 10,
  },
  cardPressed: {
    transform: [{ scale: 0.96 }],
    backgroundColor: 'rgba(139, 69, 19, 1)',
  },
  cardDisabled: {
    opacity: 0.4,
  },
  cardIcon: {
    width: 64,
    height: 64,
    marginBottom: 12,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
