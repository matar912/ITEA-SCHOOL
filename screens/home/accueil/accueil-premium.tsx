// screens/home/accueil/accueil-premium.tsx
// ============================================
// PAGE D'ACCUEIL - HOME PREMIUM
// ============================================
// Affiche :
// - En-tête avec salutation, recherche et notifications
// - Bannière Premium (version Premium)
// - Section "Reprendre vos cours"
// - Section "Continuez votre parcours"
// - Section "Certificats récents"
// - Bannière parrainage
// - Navigation bas
// ============================================

import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';

// ============================================
// DONNÉES STATIQUES
// ============================================

const resumeCourses = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    subtitle: 'Chapitre 4 : Fonctions avancées',
    level: 'Intermédiaire',
    duration: '12h 45m',
    progress: 65,
    tag: 'JS',
    tagColor: '#F7DF1E',
    tagTextColor: '#000',
  },
  {
    id: '2',
    title: 'Python pour tous',
    subtitle: 'Les bases de Python',
    level: 'Débutant',
    duration: '15h 20m',
    progress: 40,
    tag: '🐍',
    tagColor: '#3776AB',
    tagTextColor: '#fff',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    subtitle: 'Design Thinking',
    level: 'Intermédiaire',
    duration: '10h 30m',
    progress: 20,
    tag: '🎨',
    tagColor: '#7B2FBE',
    tagTextColor: '#fff',
  },
];

const certificates = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    date: 'Obtenu le 12 Mai 2024',
    level: 'Intermédiaire',
    levelColor: '#22C55E',
    iconColor: '#22C55E',
    bgColor: 'rgba(34,197,94,0.08)',
  },
  {
    id: '2',
    title: 'Python pour tous',
    date: 'Obtenu le 20 Avr. 2024',
    level: 'Débutant',
    levelColor: '#3B82F6',
    iconColor: '#3B82F6',
    bgColor: 'rgba(59,130,246,0.08)',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    date: 'Obtenu le 05 Mars 2024',
    level: 'Intermédiaire',
    levelColor: '#A855F7',
    iconColor: '#A855F7',
    bgColor: 'rgba(168,85,247,0.08)',
  },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onCoursePress?: (id: string) => void;
  onSearchPress?: () => void;
  onNotifPress?: () => void;
  onTabChange?: (tab: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
};

// ============================================
// COMPOSANT : CARTE COURS EN COURS
// ============================================
function ResumeCourseCard({
  course,
  onPress,
}: {
  course: (typeof resumeCourses)[number];
  onPress?: () => void;
}) {
  return (
    <Pressable style={styles.resumeCard} onPress={onPress}>
      {/* Thumbnail placeholder */}
      <View style={styles.resumeThumb}>
        <View style={[styles.resumeTagBadge, { backgroundColor: course.tagColor }]}>
          <Text style={[styles.resumeTagText, { color: course.tagTextColor }]}>
            {course.tag}
          </Text>
        </View>
        <View style={styles.playOverlay}>
          <View style={styles.playCircle}>
            <Feather name="play" size={14} color={Colors.white} />
          </View>
        </View>
        <View style={styles.resumeMoreBtn}>
          <Feather name="more-vertical" size={14} color={Colors.white} />
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${course.progress}%` }]} />
      </View>
      <Text style={styles.progressLabel}>{course.progress}% terminé</Text>

      <Text style={styles.resumeTitle}>{course.title}</Text>
      <Text style={styles.resumeSubtitle}>{course.subtitle}</Text>

      <View style={styles.resumeMeta}>
        <Feather name="bar-chart-2" size={11} color={Colors.textSecondary} />
        <Text style={styles.resumeMetaText}>{course.level}</Text>
        <Text style={styles.resumeMetaDot}>·</Text>
        <Text style={styles.resumeMetaText}>{course.duration}</Text>
      </View>
    </Pressable>
  );
}

// ============================================
// COMPOSANT : CERTIFICAT
// ============================================
function CertificateCard({ cert }: { cert: (typeof certificates)[number] }) {
  return (
    <View style={[styles.certCard, { backgroundColor: cert.bgColor }]}>
      <View style={[styles.certIcon, { borderColor: cert.iconColor }]}>
        <Feather name="award" size={18} color={cert.iconColor} />
      </View>
      <View style={styles.certInfo}>
        <Text style={styles.certTitle}>{cert.title}</Text>
        <Text style={styles.certDate}>{cert.date}</Text>
        <View style={[styles.certLevelChip, { borderColor: cert.levelColor }]}>
          <Text style={[styles.certLevelText, { color: cert.levelColor }]}>
            {cert.level}
          </Text>
        </View>
      </View>
      <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
    </View>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function AccueilPremiumScreen({ 
  onCoursePress, 
  onSearchPress, 
  onNotifPress, 
  onTabChange,
  onNavigateToHome,
  onNavigateToCourses,
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToNotifications
}: Props) {
  const [activeTab, setActiveTab] = useState('home');

  const handleTab = (tab: string) => {
    setActiveTab(tab);
    onTabChange?.(tab);
    // Navigation selon l'onglet
    switch(tab) {
      case 'home':
        onNavigateToHome?.();
        break;
      case 'explore':
        onNavigateToExplorer?.();
        break;
      case 'courses':
        onNavigateToCourses?.();
        break;
      case 'favorites':
        onNavigateToFavoris?.();
        break;
      case 'profile':
        onNavigateToProfil?.();
        break;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ==========================================
        EN-TÊTE
        ========================================== */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bonjour 👋</Text>
            <Text style={styles.userName}>Aminata</Text>
            <Text style={styles.headerSub}>Prête à continuer votre apprentissage ?</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable style={styles.iconBtn} onPress={onSearchPress}>
              <Feather name="search" size={18} color={Colors.white} />
            </Pressable>
            <Pressable style={styles.iconBtn} onPress={onNotifPress}>
              <Feather name="bell" size={18} color={Colors.white} />
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>3</Text>
              </View>
            </Pressable>
          </View>
        </View>

        {/* ==========================================
        BANNIÈRE PREMIUM (Version Premium)
        ========================================== */}
        <View style={styles.premiumBanner}>
          <View style={styles.premiumLeft}>
            <View style={styles.premiumCrownRow}>
              <Feather name="award" size={16} color={Colors.primary} />
              <Text style={styles.premiumLabel}>Vous êtes maintenant</Text>
            </View>
            <Text style={styles.premiumTitle}>
              Premium <Text style={styles.premiumStar}>⭐</Text>
            </Text>
            <Text style={styles.premiumSub}>
              Profitez de tous les avantages{'\n'}et boostez vos compétences.
            </Text>
            <Pressable style={styles.premiumBtn}>
              <Text style={styles.premiumBtnText}>Découvrir mes avantages</Text>
              <Feather name="chevron-right" size={14} color={Colors.white} />
            </Pressable>
          </View>
          <View style={styles.premiumRight}>
            <View style={styles.crownIllustration}>
              <Text style={{ fontSize: 52 }}>👑</Text>
            </View>
          </View>
        </View>

        {/* ==========================================
        REPRENDRE VOS COURS
        ========================================== */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Reprendre vos cours</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tout &gt;</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {resumeCourses.map((course) => (
            <ResumeCourseCard
              key={course.id}
              course={course}
              onPress={() => onCoursePress?.(course.id)}
            />
          ))}
        </ScrollView>

        {/* ==========================================
        CONTINUEZ VOTRE PARCOURS
        ========================================== */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Continuez votre parcours</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tout &gt;</Text>
          </Pressable>
        </View>
        <View style={styles.pathCard}>
          <View style={styles.pathIconWrap}>
            <Text style={{ fontSize: 22 }}>{'</>'}</Text>
          </View>
          <View style={styles.pathInfo}>
            <Text style={styles.pathTitle}>Parcours Développement Web</Text>
            <Text style={styles.pathSub}>5 / 12 cours complétés</Text>
            <View style={styles.pathSteps}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.pathStep,
                    i < 3 && styles.pathStepDone,
                    i === 2 && styles.pathStepActive,
                  ]}
                />
              ))}
            </View>
          </View>
          <View style={styles.pathProgress}>
            <Text style={styles.pathPercent}>42%</Text>
            <Text style={styles.pathProgressLabel}>Progression</Text>
          </View>
          <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
        </View>

        {/* ==========================================
        CERTIFICATS RÉCENTS
        ========================================== */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Certificats récents</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tout &gt;</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} />
          ))}
        </ScrollView>

        {/* ==========================================
        PARRAINAGE
        ========================================== */}
        <View style={styles.referralCard}>
          <View style={styles.referralIcon}>
            <Text style={{ fontSize: 22 }}>🎁</Text>
          </View>
          <View style={styles.referralInfo}>
            <Text style={styles.referralTitle}>Parrainez vos amis</Text>
            <Text style={styles.referralSub}>
              Invitez vos amis et obtenez des avantages{'\n'}exclusifs sur iTEA Premium.
            </Text>
          </View>
          <Pressable style={styles.referralBtn}>
            <Text style={styles.referralBtnText}>Inviter un ami</Text>
            <Feather name="chevron-right" size={14} color={Colors.white} />
          </Pressable>
        </View>

      </ScrollView>

      {/* ==========================================
      NAVIGATION BAS
      ========================================== */}
      <View style={styles.tabBar}>
        {[
          { id: 'home', icon: 'home' as const, label: 'Accueil' },
          { id: 'explore', icon: 'compass' as const, label: 'Explorer' },
          { id: 'courses', icon: 'book-open' as const, label: 'Mes cours' },
          { id: 'favorites', icon: 'heart' as const, label: 'Favoris' },
          { id: 'profile', icon: 'user' as const, label: 'Profil' },
        ].map((tab) => (
          <Pressable key={tab.id} style={styles.tabItem} onPress={() => handleTab(tab.id)}>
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
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingBottom: 20 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greeting: { color: Colors.textSecondary, fontSize: 14 },
  userName: { color: Colors.white, fontSize: 26, fontWeight: '800', marginTop: 2 },
  headerSub: { color: Colors.textSecondary, fontSize: 13, marginTop: 4 },
  headerActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  iconBtn: {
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
    top: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadgeText: { color: Colors.white, fontSize: 10, fontWeight: '700' },

  premiumBanner: {
    marginHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(34,197,94,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
    flexDirection: 'row',
    padding: 20,
    marginBottom: 28,
    overflow: 'hidden',
  },
  premiumLeft: { flex: 1 },
  premiumCrownRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  premiumLabel: { color: Colors.textSecondary, fontSize: 12 },
  premiumTitle: { color: Colors.primary, fontSize: 28, fontWeight: '900', marginBottom: 8 },
  premiumStar: { fontSize: 22 },
  premiumSub: { color: Colors.textSecondary, fontSize: 12, lineHeight: 18, marginBottom: 14 },
  premiumBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  premiumBtnText: { color: Colors.white, fontSize: 12, fontWeight: '600' },
  premiumRight: { justifyContent: 'center', alignItems: 'center', width: 100 },
  crownIllustration: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { color: Colors.white, fontSize: 17, fontWeight: '800' },
  seeAll: { color: Colors.primary, fontSize: 13, fontWeight: '600' },

  horizontalList: { paddingHorizontal: 20, gap: 12, paddingBottom: 24 },

  resumeCard: {
    width: 200,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 0,
  },
  resumeThumb: {
    width: '100%',
    height: 110,
    backgroundColor: 'rgba(255,255,255,0.06)',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 8,
  },
  resumeTagBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  resumeTagText: { fontSize: 11, fontWeight: '800' },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  resumeMoreBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  progressBarBg: {
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  progressBarFill: {
    height: 3,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  progressLabel: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  resumeTitle: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingTop: 4,
  },
  resumeSubtitle: {
    color: Colors.textSecondary,
    fontSize: 11,
    paddingHorizontal: 10,
    marginTop: 2,
  },
  resumeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 12,
  },
  resumeMetaText: { color: Colors.textSecondary, fontSize: 10 },
  resumeMetaDot: { color: Colors.textSecondary, fontSize: 10 },

  pathCard: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 28,
  },
  pathIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pathInfo: { flex: 1 },
  pathTitle: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  pathSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2, marginBottom: 8 },
  pathSteps: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  pathStep: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  pathStepDone: { backgroundColor: Colors.primary },
  pathStepActive: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  pathProgress: { alignItems: 'center' },
  pathPercent: { color: Colors.primary, fontSize: 18, fontWeight: '800' },
  pathProgressLabel: { color: Colors.textSecondary, fontSize: 10, marginTop: 2 },

  certCard: {
    width: 200,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  certIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  certInfo: { flex: 1 },
  certTitle: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  certDate: { color: Colors.textSecondary, fontSize: 10, marginTop: 2 },
  certLevelChip: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 6,
  },
  certLevelText: { fontSize: 9, fontWeight: '700' },

  referralCard: {
    marginHorizontal: 20,
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  referralIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(34,197,94,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  referralInfo: { flex: 1 },
  referralTitle: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  referralSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2, lineHeight: 16 },
  referralBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  referralBtnText: { color: Colors.white, fontSize: 12, fontWeight: '700' },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    paddingBottom: 24,
    paddingTop: 10,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 4 },
  tabLabel: { color: Colors.textSecondary, fontSize: 10 },
  tabLabelActive: { color: Colors.primary },
});