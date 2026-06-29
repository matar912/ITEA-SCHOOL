// screens/home/cours/series-complete.tsx
// ============================================
// PAGE SÉRIE COMPLÉTÉE - 23.png
// ============================================
// Affiche :
// - En-tête avec retour, titre et actions
// - Carte de félicitations avec progression
// - Statistiques de la série
// - Certificat de réussite
// - Compétences maîtrisées
// - Actions suggérées
// - Navigation bas avec BottomNavigation
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES
// ============================================
const seriesStats = [
  { icon: 'clock' as const, value: '12h 45m', label: 'Temps total' },
  { icon: 'calendar' as const, value: '18 jours', label: 'Durée' },
  { icon: 'target' as const, value: '100%', label: 'Progression' },
  { icon: 'zap' as const, value: '7', label: 'Série actuelle', iconColor: '#EAB308' },
];

const skills = [
  'Variables et types', 'Fonctions', 'Closures', 'Callbacks',
  'Fonctions fléchées', 'Async/Await', 'Modules', 'DOM',
  'Tableaux et méthodes', 'Objets et destructuration', 'Et plus encore...',
];

const nextActions = [
  {
    id: '1',
    icon: 'send' as const,
    iconColor: Colors.primary,
    iconBg: 'rgba(34,197,94,0.12)',
    title: 'Passer à la série suivante',
    subtitle: 'Approfondissez vos compétences',
  },
  {
    id: '2',
    icon: 'award' as const,
    iconColor: '#A855F7',
    iconBg: 'rgba(168,85,247,0.12)',
    title: 'Relever un défi pratique',
    subtitle: 'Mettez en pratique vos connaissances',
  },
  {
    id: '3',
    icon: 'compass' as const,
    iconColor: '#EAB308',
    iconBg: 'rgba(234,179,8,0.12)',
    title: "Explorer d'autres séries",
    subtitle: 'Découvrez de nouveaux sujets',
  },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onBookmark?: () => void;
  onMenu?: () => void;
  onViewCertificate?: () => void;
  onActionPress?: (id: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function SeriesCompleteScreen({
  onBack,
  onBookmark,
  onMenu,
  onViewCertificate,
  onActionPress,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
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
      {/* ==========================================
      EN-TÊTE
      ========================================== */}
      <View style={styles.header}>
        <Pressable style={styles.iconBtn} onPress={onBack}>
          <Feather name="arrow-left" size={20} color={Colors.white} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>JavaScript Moderne</Text>
          <View style={styles.headerBadge}>
            <Feather name="check-circle" size={12} color={Colors.primary} />
            <Text style={styles.headerBadgeText}>Série terminée</Text>
          </View>
          <Text style={styles.headerSub}>
            Félicitations ! Vous avez complété tous les cours de cette série.
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable style={styles.iconBtn} onPress={onBookmark}>
            <Feather name="bookmark" size={17} color={Colors.white} />
          </Pressable>
          <Pressable style={styles.iconBtn} onPress={onMenu}>
            <Feather name="more-horizontal" size={17} color={Colors.white} />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        HERO CARD
        ========================================== */}
        <View style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <View style={styles.trophyWrap}>
              <Text style={{ fontSize: 42, color: Colors.primary, fontWeight: '900' }}>JS</Text>
            </View>
          </View>
          <View style={styles.heroRight}>
            <Text style={styles.heroTitle}>Série complétée ! 🎉</Text>
            <Text style={styles.heroSub}>
              Incroyable ! Vous faites maintenant partie de l'élite des développeurs{' '}
              <Text style={{ color: Colors.primary, fontWeight: '700' }}>iTEA</Text>.
            </Text>
            {/* Progress block */}
            <View style={styles.progressBlock}>
              <Text style={styles.progressBlockTitle}>Progression de la série</Text>
              <Text style={styles.progressPct}>100%</Text>
              <View style={styles.progressBarBg}>
                <View style={styles.progressBarFill} />
              </View>
              <View style={styles.progressFooter}>
                <Text style={styles.progressCount}>24 / 24 leçons complétées</Text>
                <View style={styles.seriesDoneBadge}>
                  <Text style={styles.seriesDoneText}>Série terminée</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ==========================================
        STATS
        ========================================== */}
        <View style={styles.statsRow}>
          {seriesStats.map((s, i) => (
            <View
              key={s.label}
              style={[styles.statItem, i < seriesStats.length - 1 && styles.statBorder]}
            >
              <Feather name={s.icon} size={18} color={s.iconColor ?? Colors.primary} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ==========================================
        CERTIFICAT
        ========================================== */}
        <View style={styles.certCard}>
          <Text style={styles.sectionTitle}>Votre certificat</Text>
          <View style={styles.certContent}>
            {/* Certificate preview */}
            <View style={styles.certPreview}>
              <Text style={styles.certPreviewOrg}>iTEA</Text>
              <Text style={styles.certPreviewTitle}>Certificat{'\n'}de réussite</Text>
              <Text style={styles.certPreviewCourse}>JavaScript Moderne</Text>
              <Text style={styles.certPreviewSub}>Félicitations pour avoir complété{'\n'}avec succès tous les cours de cette série.</Text>
              <Text style={styles.certPreviewSig}>───────</Text>
              <Text style={{ fontSize: 16 }}>🏅</Text>
            </View>
            <View style={styles.certInfo}>
              <Text style={styles.certText}>
                Vous avez obtenu le certificat de réussite pour cette série.
              </Text>
              <Pressable style={styles.certBtn} onPress={onViewCertificate}>
                <Text style={styles.certBtnText}>Voir le certificat</Text>
                <Feather name="chevron-right" size={13} color={Colors.primary} />
              </Pressable>
            </View>
          </View>
        </View>

        {/* ==========================================
        CE QUE VOUS AVEZ MAÎTRISÉ
        ========================================== */}
        <Text style={styles.sectionTitle}>Ce que vous avez maîtrisé</Text>
        <View style={styles.skillsWrap}>
          {skills.map((skill) => (
            <View key={skill} style={styles.skillChip}>
              <Feather name="check-circle" size={12} color={Colors.primary} />
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>

        {/* ==========================================
        QUE FAIRE MAINTENANT
        ========================================== */}
        <Text style={[styles.sectionTitle, { marginTop: 4 }]}>Que faire maintenant ?</Text>
        <View style={styles.actionsCard}>
          {nextActions.map((action, i) => (
            <Pressable
              key={action.id}
              style={[styles.actionRow, i < nextActions.length - 1 && styles.actionBorder]}
              onPress={() => onActionPress?.(action.id)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.iconBg }]}>
                <Feather name={action.icon} size={18} color={action.iconColor} />
              </View>
              <View style={styles.actionInfo}>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSub}>{action.subtitle}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </Pressable>
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* ==========================================
      BARRE DE NAVIGATION EN BAS
      ========================================== */}
      <BottomNavigation activeTab={activeNav} onTabChange={handleTabChange} />
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    gap: 8,
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { color: Colors.white, fontSize: 15, fontWeight: '700' },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  headerBadgeText: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  headerSub: { color: Colors.textSecondary, fontSize: 11, textAlign: 'center', marginTop: 4, lineHeight: 16 },
  headerRight: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollContent: { paddingHorizontal: 16, paddingBottom: 10 },

  heroCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 20,
    padding: 16,
    gap: 14,
    marginBottom: 14,
  },
  heroLeft: { width: 90, alignItems: 'center', justifyContent: 'flex-start' },
  trophyWrap: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroRight: { flex: 1 },
  heroTitle: { color: Colors.white, fontSize: 17, fontWeight: '900', marginBottom: 6 },
  heroSub: { color: Colors.textSecondary, fontSize: 12, lineHeight: 17, marginBottom: 12 },
  progressBlock: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 12,
  },
  progressBlockTitle: { color: Colors.textSecondary, fontSize: 10, marginBottom: 4 },
  progressPct: { color: Colors.primary, fontSize: 26, fontWeight: '900', marginBottom: 6 },
  progressBarBg: { height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, marginBottom: 8 },
  progressBarFill: { height: 6, backgroundColor: Colors.primary, borderRadius: 3, width: '100%' },
  progressFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressCount: { color: Colors.textSecondary, fontSize: 10 },
  seriesDoneBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  seriesDoneText: { color: Colors.primary, fontSize: 9, fontWeight: '700' },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  statItem: { flex: 1, alignItems: 'center', paddingVertical: 14, gap: 5 },
  statBorder: { borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.06)' },
  statValue: { color: Colors.white, fontSize: 14, fontWeight: '800' },
  statLabel: { color: Colors.textSecondary, fontSize: 10 },

  certCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { color: Colors.white, fontSize: 16, fontWeight: '700', marginBottom: 12 },
  certContent: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  certPreview: {
    width: 110,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    gap: 3,
  },
  certPreviewOrg: { color: Colors.primary, fontSize: 12, fontWeight: '900' },
  certPreviewTitle: { color: Colors.white, fontSize: 10, fontWeight: '700', textAlign: 'center' },
  certPreviewCourse: { color: Colors.primary, fontSize: 9, fontWeight: '600', textAlign: 'center' },
  certPreviewSub: { color: Colors.textSecondary, fontSize: 8, textAlign: 'center', lineHeight: 11 },
  certPreviewSig: { color: Colors.textSecondary, fontSize: 8 },
  certInfo: { flex: 1 },
  certText: { color: Colors.textSecondary, fontSize: 12, lineHeight: 17, marginBottom: 12 },
  certBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(34,197,94,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  certBtnText: { color: Colors.primary, fontSize: 12, fontWeight: '700' },

  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  skillText: { color: Colors.white, fontSize: 12 },

  actionsCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
  },
  actionBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionInfo: { flex: 1 },
  actionTitle: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  actionSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2 },
});