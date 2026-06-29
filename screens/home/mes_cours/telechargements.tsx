// screens/home/mes_cours/telechargements.tsx
// ============================================
// PAGE TÉLÉCHARGEMENTS (sous-page de Mes cours)
// ============================================
// Affiche :
// - En-tête avec bouton retour, titre et actions
// - Onglets : Tous | Cours | Séries
// - Carte de stockage utilisé
// - Bannière mode hors ligne
// - Liste des téléchargements
// - Gestion du stockage
// - Navigation bas avec BottomNavigation
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES STATIQUES
// ============================================

const storageData = {
  usedGo: 4.2,
  totalGo: 20,
  usedPercent: 21,
};

type Download = {
  id: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeColor: string;
  duration: string;
  completedLessons: number;
  totalLessons: number;
  sizeMo: number;
};

const downloadsData: Download[] = [
  {
    id: '1',
    title: 'JavaScript Moderne : De débutant à expert',
    subtitle: 'Module 5 : Fonctions avancées',
    badgeLabel: 'JS',
    badgeColor: '#0F2E1A',
    duration: '6h 45m',
    completedLessons: 12,
    totalLessons: 16,
    sizeMo: 856,
  },
  {
    id: '2',
    title: 'JavaScript Avancé : Concepts et patterns',
    subtitle: 'Module 3 : Programmation orientée objet',
    badgeLabel: '{ }',
    badgeColor: '#2A1A3D',
    duration: '7h 10m',
    completedLessons: 6,
    totalLessons: 14,
    sizeMo: 720,
  },
  {
    id: '3',
    title: 'TypeScript de A à Z',
    subtitle: 'Section 4 : Types avancés',
    badgeLabel: 'TS',
    badgeColor: '#11304D',
    duration: '5h 30m',
    completedLessons: 9,
    totalLessons: 15,
    sizeMo: 614,
  },
  {
    id: '4',
    title: 'Les fondamentaux de JavaScript',
    subtitle: 'Module 8 : Projets pratiques',
    badgeLabel: 'JS',
    badgeColor: '#3D2E0A',
    duration: '4h 20m',
    completedLessons: 18,
    totalLessons: 20,
    sizeMo: 532,
  },
  {
    id: '5',
    title: 'React.js Essentiel',
    subtitle: 'Module 2 : Hooks essentiels',
    badgeLabel: '⚛',
    badgeColor: '#0D2A3D',
    duration: '6h 15m',
    completedLessons: 5,
    totalLessons: 18,
    sizeMo: 890,
  },
  {
    id: '6',
    title: 'JavaScript pour le Web : Projets pratiques',
    subtitle: 'Module 2 : Manipulation du DOM',
    badgeLabel: '</>',
    badgeColor: '#0E1F12',
    duration: '3h 25m',
    completedLessons: 8,
    totalLessons: 12,
    sizeMo: 610,
  },
];

const tabs = [
  { key: 'tous', label: 'Tous' },
  { key: 'cours', label: 'Cours' },
  { key: 'series', label: 'Séries' },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void; // ← Bouton retour
  onSearchPress?: () => void;
  onEditPress?: () => void;
  onSettingsPress?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
};

// ============================================
// COMPOSANT : CARTE STOCKAGE
// ============================================
function StorageCard() {
  return (
    <View style={styles.storageCard}>
      <View style={styles.storageInfo}>
        <Text style={styles.storageLabel}>Stockage utilisé</Text>
        <Text style={styles.storageValue}>
          {storageData.usedGo.toLocaleString('fr-FR')} Go{' '}
          <Text style={styles.storageTotal}>/ {storageData.totalGo} Go</Text>
        </Text>

        <View style={styles.storageTrack}>
          <View style={[styles.storageFill, { width: `${storageData.usedPercent}%` }]} />
        </View>
        <Text style={styles.storagePercent}>{storageData.usedPercent}% utilisé</Text>

        <View style={styles.availableRow}>
          <Feather name="clock" size={14} color={Colors.primary} />
          <Text style={styles.availableText}>
            Espace disponible{'\n'}
            <Text style={{ color: Colors.primary, fontWeight: '700' }}>
              {(storageData.totalGo - storageData.usedGo).toFixed(1)} Go
            </Text>
          </Text>
        </View>
      </View>

      <View style={styles.phoneIllustration}>
        <Feather name="smartphone" size={36} color={Colors.primary} />
        <Feather
          name="download"
          size={16}
          color={Colors.primary}
          style={styles.phoneIllustrationIcon}
        />
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT : BANNIÈRE HORS LIGNE
// ============================================
function OfflineBanner({ onLearnMore }: { onLearnMore?: () => void }) {
  return (
    <View style={styles.offlineBanner}>
      <View style={styles.offlineIcon}>
        <Feather name="wifi-off" size={18} color={Colors.primary} />
      </View>
      <View style={styles.offlineContent}>
        <Text style={styles.offlineTitle}>Vous êtes en mode hors ligne</Text>
        <Text style={styles.offlineSubtitle}>
          Profitez de vos téléchargements sans connexion.
        </Text>
      </View>
      <Pressable style={styles.offlineButton} onPress={onLearnMore}>
        <Text style={styles.offlineButtonText}>En savoir plus</Text>
      </Pressable>
    </View>
  );
}

// ============================================
// COMPOSANT : CARTE TÉLÉCHARGEMENT
// ============================================
function DownloadCard({ item }: { item: Download }) {
  return (
    <Pressable style={styles.downloadCard}>
      <View style={[styles.thumbnail, { backgroundColor: item.badgeColor }]}>
        <Text style={styles.thumbnailLabel}>{item.badgeLabel}</Text>
        <View style={styles.durationBadge}>
          <Text style={styles.durationBadgeText}>{item.duration}</Text>
        </View>
      </View>

      <View style={styles.downloadInfo}>
        <Text style={styles.downloadTitle}>{item.title}</Text>
        <Text style={styles.downloadSubtitle}>{item.subtitle}</Text>

        <View style={styles.downloadProgressRow}>
          <View style={styles.downloadProgressTrack}>
            <View
              style={[
                styles.downloadProgressFill,
                { width: `${(item.completedLessons / item.totalLessons) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.downloadProgressText}>
            {item.completedLessons} / {item.totalLessons} leçons
          </Text>
        </View>

        <Text style={styles.downloadSize}>{item.sizeMo} Mo</Text>
      </View>

      <View style={styles.downloadActions}>
        <Feather name="check-circle" size={20} color={Colors.primary} />
        <Feather name="more-vertical" size={18} color={Colors.textSecondary} />
      </View>
    </Pressable>
  );
}

// ============================================
// COMPOSANT : GÉRER LE STOCKAGE
// ============================================
function ManageStorageBanner() {
  return (
    <Pressable style={styles.manageBanner}>
      <View style={styles.manageIcon}>
        <Feather name="trash-2" size={18} color={Colors.primary} />
      </View>
      <View style={styles.manageContent}>
        <Text style={styles.manageTitle}>Gérer le stockage</Text>
        <Text style={styles.manageSubtitle}>
          Supprimez des téléchargements pour libérer de l'espace.
        </Text>
      </View>
      <Feather name="chevron-right" size={18} color={Colors.textSecondary} />
    </Pressable>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function TelechargementsScreen({
  onBack,
  onSearchPress,
  onEditPress,
  onSettingsPress,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeTab, setActiveTab] = useState('tous');
  const [activeNav, setActiveNav] = useState<TabId>('courses');

  // ============================================
  // GESTION DU CHANGEMENT D'ONGLET NAVIGATION
  // ============================================
  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onNavigateToHome?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={downloadsData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* ==========================================
            EN-TÊTE AVEC BOUTON RETOUR
            ========================================== */}
            <View style={styles.headerRow}>
              <View style={styles.headerLeft}>
                {/* ← BOUTON RETOUR */}
                <Pressable style={styles.backButton} onPress={onBack}>
                  <Feather name="chevron-left" size={24} color={Colors.white} />
                </Pressable>
                <View>
                  <Text style={styles.screenTitle}>Téléchargements</Text>
                  <Text style={styles.screenSubtitle}>Apprenez même sans connexion</Text>
                </View>
              </View>
              <View style={styles.headerActions}>
                <Pressable style={styles.headerButton} onPress={onSearchPress}>
                  <Feather name="search" size={18} color={Colors.white} />
                </Pressable>
                <Pressable style={styles.headerButton} onPress={onEditPress}>
                  <Feather name="edit-3" size={18} color={Colors.white} />
                </Pressable>
                <Pressable style={styles.headerButton} onPress={onSettingsPress}>
                  <Feather name="settings" size={18} color={Colors.white} />
                </Pressable>
              </View>
            </View>

            {/* ==========================================
            ONGLETS (Tous | Cours | Séries)
            ========================================== */}
            <View style={styles.tabsRow}>
              {tabs.map((tab) => {
                const isActive = tab.key === activeTab;
                return (
                  <Pressable
                    key={tab.key}
                    style={styles.tab}
                    onPress={() => setActiveTab(tab.key)}
                  >
                    <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                      {tab.label}
                    </Text>
                    <View style={[styles.tabUnderline, isActive && styles.tabUnderlineActive]} />
                  </Pressable>
                );
              })}
            </View>

            {/* ==========================================
            STOCKAGE
            ========================================== */}
            <StorageCard />

            {/* ==========================================
            MODE HORS LIGNE
            ========================================== */}
            <OfflineBanner />

            {/* ==========================================
            LISTE HEADER
            ========================================== */}
            <View style={styles.listHeaderRow}>
              <Text style={styles.listHeaderTitle}>
                {downloadsData.length} téléchargements
              </Text>
              <Pressable style={styles.sortButton}>
                <Text style={styles.sortLabel}>Trier par : </Text>
                <Text style={styles.sortValue}>Récent</Text>
                <Feather name="chevron-down" size={14} color={Colors.primary} />
              </Pressable>
            </View>
          </>
        }
        renderItem={({ item }) => <DownloadCard item={item} />}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        ListFooterComponent={
          <View style={styles.footerContainer}>
            <ManageStorageBanner />
          </View>
        }
      />

      {/* ==========================================
      BARRE DE NAVIGATION EN BAS (BottomNavigation)
      ========================================== */}
      <BottomNavigation activeTab={activeNav} onTabChange={handleTabChange} />
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background 
  },
  listContent: { 
    paddingHorizontal: 20, 
    paddingTop: 56, 
    paddingBottom: 12 
  },

  // ==========================================
  // EN-TÊTE AVEC BOUTON RETOUR
  // ==========================================
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenTitle: { 
    color: Colors.white, 
    fontSize: 24, 
    fontWeight: '800' 
  },
  screenSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 13, 
    marginTop: 4 
  },
  headerActions: { 
    flexDirection: 'row', 
    gap: 10 
  },
  headerButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ==========================================
  // ONGLETS
  // ==========================================
  tabsRow: {
    flexDirection: 'row',
    gap: 28,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginBottom: 20,
  },
  tab: { 
    paddingBottom: 12 
  },
  tabLabel: { 
    color: Colors.textSecondary, 
    fontSize: 14, 
    fontWeight: '600' 
  },
  tabLabelActive: { 
    color: Colors.primary 
  },
  tabUnderline: { 
    height: 2, 
    marginTop: 8, 
    borderRadius: 1, 
    backgroundColor: 'transparent' 
  },
  tabUnderlineActive: { 
    backgroundColor: Colors.primary 
  },

  // ==========================================
  // STOCKAGE
  // ==========================================
  storageCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    gap: 12,
  },
  storageInfo: { 
    flex: 1 
  },
  storageLabel: { 
    color: Colors.textSecondary, 
    fontSize: 12, 
    marginBottom: 4 
  },
  storageValue: { 
    color: Colors.white, 
    fontSize: 20, 
    fontWeight: '800', 
    marginBottom: 10 
  },
  storageTotal: { 
    color: Colors.textSecondary, 
    fontSize: 14, 
    fontWeight: '400' 
  },
  storageTrack: { 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: 'rgba(255,255,255,0.08)', 
    marginBottom: 6 
  },
  storageFill: { 
    height: '100%', 
    borderRadius: 3, 
    backgroundColor: Colors.primary 
  },
  storagePercent: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    marginBottom: 12 
  },
  availableRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8 
  },
  availableText: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    lineHeight: 15 
  },
  phoneIllustration: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  phoneIllustrationIcon: { 
    position: 'absolute', 
    bottom: 18, 
    right: 18 
  },

  // ==========================================
  // MODE HORS LIGNE
  // ==========================================
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 24,
  },
  offlineContent: { 
    flex: 1 
  },
  offlineIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineTitle: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700' 
  },
  offlineSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    marginTop: 2 
  },
  offlineButton: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  offlineButtonText: { 
    color: Colors.primary, 
    fontSize: 11, 
    fontWeight: '700' 
  },

  // ==========================================
  // LISTE HEADER
  // ==========================================
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  listHeaderTitle: { 
    color: Colors.white, 
    fontSize: 16, 
    fontWeight: '700' 
  },
  sortButton: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  sortLabel: { 
    color: Colors.textSecondary, 
    fontSize: 13 
  },
  sortValue: { 
    color: Colors.primary, 
    fontSize: 13, 
    fontWeight: '700', 
    marginRight: 4 
  },

  // ==========================================
  // CARTE TÉLÉCHARGEMENT
  // ==========================================
  downloadCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  thumbnail: {
    width: 100,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbnailLabel: { 
    color: Colors.white, 
    fontSize: 20, 
    fontWeight: '800' 
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  durationBadgeText: { 
    color: Colors.white, 
    fontSize: 10, 
    fontWeight: '700' 
  },
  downloadInfo: { 
    flex: 1, 
    padding: 12, 
    justifyContent: 'center', 
    gap: 6 
  },
  downloadTitle: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700', 
    lineHeight: 17 
  },
  downloadSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 11 
  },
  downloadProgressRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8 
  },
  downloadProgressTrack: { 
    flex: 1, 
    height: 4, 
    borderRadius: 2, 
    backgroundColor: 'rgba(255,255,255,0.08)' 
  },
  downloadProgressFill: { 
    height: '100%', 
    borderRadius: 2, 
    backgroundColor: Colors.primary 
  },
  downloadProgressText: { 
    color: Colors.textSecondary, 
    fontSize: 10 
  },
  downloadSize: { 
    color: Colors.textSecondary, 
    fontSize: 10 
  },
  downloadActions: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingRight: 10,
  },

  // ==========================================
  // GÉRER LE STOCKAGE
  // ==========================================
  manageBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 14,
  },
  manageContent: { 
    flex: 1 
  },
  manageIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  manageTitle: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700' 
  },
  manageSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    marginTop: 2 
  },
  footerContainer: { 
    marginTop: 16, 
    marginBottom: 16 
  },
});