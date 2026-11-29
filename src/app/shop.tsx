import { router } from 'expo-router';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import shopMusic from '@/assets/audio/shop_theme.flac';
import bowIcon from '@/assets/ui/icons/bow.png';
import healthPotionIcon from '@/assets/ui/icons/health_potion.png';
import manaPotionIcon from '@/assets/ui/icons/mana_potion.png';
import shieldIcon from '@/assets/ui/icons/shield.png';
import chestIcon from '@/assets/ui/icons/shop.png';
import swordsIcon from '@/assets/ui/icons/sword.png';
import shopBg from '@/assets/ui/menu_background.png';
import { useScreenMusic } from '@/shared/hooks/useScreenMusic';
import { FONTS, FONT_SIZES } from '@/shared/theme/fonts';

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: number;
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: '1',
    name: 'Iron Sword',
    description: '+5 Attack',
    price: 100,
    icon: swordsIcon,
  },
  {
    id: '2',
    name: 'Oak Shield',
    description: '+5 Defense',
    price: 120,
    icon: shieldIcon,
  },
  {
    id: '3',
    name: 'Health Potion',
    description: 'Restores 50 HP',
    price: 30,
    icon: healthPotionIcon,
  },
  {
    id: '4',
    name: 'Mana Potion',
    description: 'Restores 30 MP',
    price: 40,
    icon: manaPotionIcon,
  },
  {
    id: '5',
    name: 'Mystery Chest',
    description: 'Random loot',
    price: 200,
    icon: chestIcon,
  },
  {
    id: '6',
    name: 'Enchanted Bow',
    description: '+10 Ranged',
    price: 250,
    icon: bowIcon,
  },
];

export default function ShopScreen() {
  // TODO: connect to player inventory store once available
  const gold = 500;

  const handleBuy = (item: ShopItem) => {
    // TODO: integrate with inventory system
    console.log(`Buying ${item.name} for ${item.price} gold`);
  };

  useScreenMusic(shopMusic);

  return (
    <View style={styles.container}>
      <Image
        source={shopBg}
        style={styles.backgroundImage}
        resizeMode='cover'
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <Text style={styles.title}>SHOP</Text>
          <View style={styles.goldBadge}>
            <Text style={styles.goldText}>🪙 {gold}</Text>
          </View>
        </View>

        <FlatList
          data={SHOP_ITEMS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.itemCard}
              onPress={() => handleBuy(item)}
            >
              <Image
                source={item.icon}
                style={styles.itemIcon}
                resizeMode='contain'
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
              <Text style={styles.itemPrice}>{item.price}g</Text>
            </Pressable>
          )}
        />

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
    padding: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: FONT_SIZES.titleMedium,
    fontFamily: FONTS.title,
    color: '#F5E6D3',
    letterSpacing: 2,
  },
  goldBadge: {
    backgroundColor: 'rgba(139, 69, 19, 0.9)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  goldText: {
    color: '#FFF',
    fontFamily: FONTS.dialogueBold,
    fontSize: FONT_SIZES.buttonMedium,
  },
  list: { gap: 12 },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 69, 19, 0.85)',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D2B48C',
    padding: 12,
  },
  itemIcon: { width: 48, height: 48, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: {
    color: '#FFF',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
  },
  itemDescription: {
    color: '#D2B48C',
    fontSize: FONT_SIZES.bodyText,
    fontFamily: FONTS.dialogue,
    marginTop: 2,
  },
  itemPrice: {
    color: '#FFD700',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
  },
  backButton: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D2B48C',
    marginTop: 12,
  },
  buttonText: {
    color: '#FFF',
    fontSize: FONT_SIZES.buttonMedium,
    fontFamily: FONTS.dialogueBold,
    textAlign: 'center',
  },
});
