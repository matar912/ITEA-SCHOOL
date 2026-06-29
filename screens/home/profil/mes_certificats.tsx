// screens/home/certificats/certificats.tsx
// ============================================
// PAGE MES CERTIFICATS
// ============================================
// Affiche :
// - En-tête avec bouton retour, titre et notifications
// - Onglets : Tous | Obtenus | En cours
// - Statistiques (certificats, heures, série)
// - Liste des certificats obtenus
// - Bannière Premium
// - Cours en cours
// - Barre de navigation en bas
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';
import { Colors } from '../../../styles/themes';

const { width } = Dimensions.get('window');

// ============================================
// DONNÉES STATIQUES
// ============================================

type Certificate = {
  id: string;
  title: string;
  school: string;
  obtainedDate: string;
  level: string;
  levelColor: string;
  thumbnailColor: string;
  thumbnailLabel: string;
};

type InProgressCourse = {
  id: string;
  title: string;
  category: string;
  progressPercent: number;
  thumbnailColor: string;
};

const statsData = {
  certificatesCount: 7,
  learningHours: 150,
  currentStreak: 15,
};

const obtainedCertificates: Certificate[] = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    school: 'iTEA School',
    obtainedDate: '12 Mai 2024',
    level: 'Intermédiaire',
    levelColor: Colors.primary,
    thumbnailColor: '#0E2A1B',
    thumbnailLabel: 'JS',
  },
  {
    id: '2',
    title: 'Python pour tous',
    school: 'iTEA School',
    obtainedDate: '20 Avr. 2024',
    level: 'Débutant',
    levelColor: '#3B82F6',
    thumbnailColor: '#0E1E33',
    thumbnailLabel: 'PY',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    school: 'iTEA School',
    obtainedDate: '05 Mars 2024',
    level: 'Intermédiaire',
    levelColor: '#A855F7',
    thumbnailColor: '#1E1230',
    thumbnailLabel: 'UX',
  },
  {
    id: '4',
    title: 'Data Science',
    school: 'iTEA School',
    obtainedDate: '18 Fév. 2024',
    level: 'Avancé',
    levelColor: Colors.primary,
    thumbnailColor: '#0E2A1B',
    thumbnailLabel: 'DS',
  },
];

const inProgressCourses: InProgressCourse[] = [
  {
    id: '1',
    title: 'Développement Web',
    category: 'HTML, CSS, JavaScript',
    progressPercent: 50,
    thumbnailColor: '#1A1640',
  },
  {
    id: '2',
    title: 'Marketing Digital',
    category: 'Stratégies et outils',
    progressPercent: 30,
    thumbnailColor: '#2E1A0E',
  },
];

const tabs = [
  { key: 'tous', label: 'Tous' },
  { key: 'obtenus', label: 'Obtenus' },
  { key: 'encours', label: 'En cours' },
];

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void; // ← Ajout du bouton retour
  onUpgradePress?: () => void;
  onNotificationsPress?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
};

// ============================================
// COMPOSANT : STATISTIQUES
// ============================================
function StatsCard() {
  return (
    <View style={styles.statsCard}>
      <View style={styles.statsItem}>
        <View style={styles.statsIcon}>
          <Feather name="award" size={20} color={Colors.primary} />
        </View>
        <View>
          <Text style={styles.statsValue}>{statsData.certificatesCount}</Text>
          <Text style={styles.statsLabel}>Certificats{'\n'}obtenus</Text>
        </View>
      </View>

      <View style={styles.statsDivider} />

      <View style={styles.statsItem}>
        <Feather name="clock" size={18} color={Colors.primary} />
        <View>
          <Text style={styles.statsValue}>{statsData.learningHours}</Text>
          <Text style={styles.statsLabel}>Heures{'\n'}d'apprentissage</Text>
        </View>
      </View>

      <View style={styles.statsDivider} />

      <View style={styles.statsItem}>
        <View>
          <Text style={styles.streakLabel}>Série actuelle</Text>
          <View style={styles.streakRow}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.statsValue}>{statsData.currentStreak} jours</Text>
          </View>
          <Text style={styles.statsLabel}>Gardez le rythme !</Text>
        </View>
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT : CARTE CERTIFICAT
// ============================================
function CertificateCard({ certificate }: { certificate: Certificate }) {
  return (
    <Pressable style={styles.certCard}>
      <View style={[styles.certThumbnail, { backgroundColor: certificate.thumbnailColor }]}>
        <Text style={styles.certThumbnailLabel}>{certificate.thumbnailLabel}</Text>
        <Feather name="award" size={22} color={certificate.levelColor} style={styles.certThumbnailIcon} />
      </View>

      <View style={styles.certInfo}>
        <Text style={styles.certTitle}>{certificate.title}</Text>
        <Text style={styles.certSchool}>{certificate.school}</Text>
        <Text style={styles.certDate}>Obtenu le {certificate.obtainedDate}</Text>
        <View style={[styles.levelChip, { borderColor: certificate.levelColor }]}>
          <Text style={[styles.levelChipText, { color: certificate.levelColor }]}>
            {certificate.level}
          </Text>
        </View>
      </View>

      <View style={styles.certActions}>
        <Pressable style={styles.certActionButton}>
          <Feather name="share-2" size={16} color={Colors.white} />
        </Pressable>
        <Pressable style={[styles.certActionButton, styles.certActionButtonPrimary]}>
          <Feather name="download" size={16} color={Colors.primary} />
        </Pressable>
      </View>
    </Pressable>
  );
}

// ============================================
// COMPOSANT : BANNIÈRE UPGRADE
// ============================================
function UpgradeBanner() {
  return (
    <View style={styles.upgradeBanner}>
      <View style={styles.upgradeIcon}>
        <Feather name="star" size={18} color={Colors.primary} />
      </View>
      <View style={styles.upgradeTextBlock}>
        <Text style={styles.upgradeTitle}>Débloquez plus de certificats</Text>
        <Text style={styles.upgradeSubtitle}>
          Passez à Premium pour accéder à tous les parcours et obtenir des
          certificats exclusifs.
        </Text>
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT : CARTE EN COURS
// ============================================
function InProgressCard({ course }: { course: InProgressCourse }) {
  return (
    <Pressable style={styles.progressCard}>
      <View style={[styles.progressThumbnail, { backgroundColor: course.thumbnailColor }]} />
      <View style={styles.progressContent}>
        <Text style={styles.progressTitle}>{course.title}</Text>
        <Text style={styles.progressCategory}>{course.category}</Text>
        <View style={styles.progressBarRow}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${course.progressPercent}%` }]} />
          </View>
          <Text style={styles.progressPercentText}>{course.progressPercent}%</Text>
        </View>
      </View>
      <Pressable style={styles.continueButton}>
        <Text style={styles.continueButtonText}>Continuer</Text>
      </Pressable>
    </Pressable>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function CertificatsScreen({
  onBack, // ← Ajout
  onUpgradePress,
  onNotificationsPress,
  onNavigateToHome,
  onNavigateToCourses,
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToNotifications,
}: Props) {
  const [activeTab, setActiveTab] = useState('tous');
  const [activeNav, setActiveNav] = useState<TabId>('profile');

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

  // Filtrer les certificats selon l'onglet
  const getFilteredCertificates = () => {
    if (activeTab === 'obtenus') {
      return obtainedCertificates;
    }
    return obtainedCertificates;
  };

  const filteredCertificates = getFilteredCertificates();

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredCertificates}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* ==========================================
            EN-TÊTE AVEC BOUTON RETOUR
            ========================================== */}
            <View style={styles.headerRow}>
              <View style={styles.headerLeft}>
                {/* ← AJOUT : Bouton retour */}
                <Pressable style={styles.backButton} onPress={onBack}>
                  <Feather name="chevron-left" size={24} color={Colors.white} />
                </Pressable>
                <View>
                  <Text style={styles.screenTitle}>Mes certificats</Text>
                  <Text style={styles.screenSubtitle}>
                    Vos réalisations, vos compétences, votre avenir.
                  </Text>
                </View>
              </View>
              <Pressable style={styles.notifButton} onPress={onNavigateToNotifications}>
                <Feather name="bell" size={20} color={Colors.white} />
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>3</Text>
                </View>
              </Pressable>
            </View>

            <View style={styles.tabsRow}>
              {tabs.map((tab) => {
                const isActive = tab.key === activeTab;
                return (
                  <Pressable key={tab.key} style={styles.tab} onPress={() => setActiveTab(tab.key)}>
                    <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                      {tab.label}
                    </Text>
                    <View style={[styles.tabUnderline, isActive && styles.tabUnderlineActive]} />
                  </Pressable>
                );
              })}
            </View>

            <StatsCard />

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Certificats obtenus</Text>
              <Pressable style={styles.sortButton}>
                <Text style={styles.sortText}>Trier par</Text>
                <Feather name="sliders" size={14} color={Colors.white} />
              </Pressable>
            </View>
          </>
        }
        renderItem={({ item }) => <CertificateCard certificate={item} />}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        ListFooterComponent={
          <>
            <Pressable onPress={onUpgradePress} style={styles.footerContainer}>
              <UpgradeBanner />
            </Pressable>

            <Text style={styles.sectionTitle}>En cours</Text>
            <View style={styles.inProgressContainer}>
              {inProgressCourses.map((course) => (
                <InProgressCard key={course.id} course={course} />
              ))}
            </View>

            <View style={styles.bottomSpacer} />
          </>
        }
      />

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
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 80,
  },

  // ==========================================
  // EN-TÊTE AVEC RETOUR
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
    fontWeight: '800',
  },
  screenSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
  },
  notifButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.primary,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadgeText: {
    color: '#06210F',
    fontSize: 10,
    fontWeight: '800',
  },

  tabsRow: {
    flexDirection: 'row',
    gap: 28,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginBottom: 20,
  },
  tab: {
    paddingBottom: 12,
  },
  tabLabel: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: Colors.primary,
  },
  tabUnderline: {
    height: 2,
    marginTop: 8,
    borderRadius: 1,
    backgroundColor: 'transparent',
  },
  tabUnderlineActive: {
    backgroundColor: Colors.primary,
  },

  statsCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  statsItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statsIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 8,
  },
  statsValue: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '800',
  },
  statsLabel: {
    color: Colors.textSecondary,
    fontSize: 10,
    lineHeight: 13,
  },
  streakLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 2,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakEmoji: {
    fontSize: 14,
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: Colors.white,
    fontSize: 17,
    fontWeight: '700',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  sortText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },

  certCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  certThumbnail: {
    width: 100,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  certThumbnailLabel: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  certThumbnailIcon: {
    marginTop: 6,
  },
  certInfo: {
    flex: 1,
    padding: 12,
    gap: 3,
    justifyContent: 'center',
  },
  certTitle: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  certSchool: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  certDate: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  levelChip: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  levelChipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  certActions: {
    justifyContent: 'center',
    gap: 10,
    padding: 10,
  },
  certActionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  certActionButtonPrimary: {
    backgroundColor: 'rgba(34,197,94,0.12)',
  },

  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 16,
  },
  upgradeTextBlock: {
    flex: 1,
  },
  upgradeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeTitle: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  upgradeSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },
  footerContainer: {
    marginTop: 20,
    marginBottom: 28,
  },

  progressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  progressThumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  progressContent: {
    flex: 1,
  },
  progressTitle: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  progressCategory: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 6,
  },
  progressBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressTrack: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  progressPercentText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  continueButton: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  continueButtonText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  inProgressContainer: {
    marginTop: 16,
  },
  bottomSpacer: {
    height: 20,
  },
});