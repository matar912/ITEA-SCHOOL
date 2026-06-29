import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../styles/themes';

export type TabId = 'home' | 'explore' | 'courses' | 'favorites' | 'profile';

type TabConfig = {
  id: TabId;
  icon: keyof typeof Feather.glyphMap;
  label: string;
};

const TABS: TabConfig[] = [
  { id: 'home', icon: 'home', label: 'Accueil' },
  { id: 'explore', icon: 'compass', label: 'Explorer' },
  { id: 'courses', icon: 'book-open', label: 'Mes cours' },
  { id: 'favorites', icon: 'heart', label: 'Favoris' },
  { id: 'profile', icon: 'user', label: 'Profil' },
];

type Props = {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
};

export default function BottomNavigation({ activeTab, onTabChange }: Props) {
  return (
    <View style={styles.tabBar}>
      {TABS.map((tab) => (
        <Pressable 
          key={tab.id} 
          style={styles.tabItem} 
          onPress={() => onTabChange(tab.id)}
        >
          <Feather
            name={tab.icon}
            size={22}
            color={activeTab === tab.id ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 14, 13, 0.95)',
    paddingVertical: 8,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(34, 197, 94, 0.08)',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: { 
    flex: 1, 
    alignItems: 'center', 
    gap: 4 
  },
  tabLabel: { 
    fontSize: 10, 
    color: Colors.textSecondary 
  },
  tabLabelActive: { 
    color: Colors.primary, 
    fontWeight: '600' 
  },
});
