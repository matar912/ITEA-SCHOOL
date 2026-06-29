// screens/home/profil/p_profil.tsx
// ============================================
// PAGE PROFIL UTILISATEUR - VERSION MOBILE
// ============================================
// Design identique à la version web avec :
// - En-tête avec titre + icônes (cloche + engrenage)
// - Carte profil avec avatar, infos et bouton "Voir mon profil"
// - Statistiques en ligne (4 items)
// - Section "Mon activité" avec carte JS
// - Section "Mes certificats" en grille 3 colonnes
// - Menu des fonctionnalités
// - Section Premium Plus avec bouton retour gratuit
// - Barre de navigation en bas avec 5 onglets
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';
import { Colors } from '../../../styles/themes';

const { width } = Dimensions.get('window');

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToPremium?: () => void;
  isPremium?: boolean; // ← AJOUT : statut Premium
  onTogglePremium?: () => void; // ← AJOUT : bascule Premium/Gratuit
  onNavigateToNotifications?: () => void; // ← AJOUT : navigation vers les notifications
  onNavigateToMonActivite?: (courseId: string) => void; // ← AJOUT : navigation vers le détail d'un cours
  onNavigateToParametres?: () => void; // ← AJOUT : navigation vers les paramètres
  onNavigateToSupport?: () => void; // ← AJOUT : navigation vers aide et support
  onNavigateToHistorique?: () => void; // ← AJOUT
};

// ============================================
// DONNÉES
// ============================================
const CERTS = [
  {
    id: '1',
    label: 'Certificat',
    title: 'JavaScript Moderne',
    medal: '🥇',
    date: '12 Mai 2024',
    bg: 'rgba(34,197,94,0.08)',
    border: 'rgba(34,197,94,0.22)',
    labelColor: Colors.primary,
  },
  {
    id: '2',
    label: 'Certificat',
    title: 'Python pour tous',
    medal: '🏅',
    date: '20 Avr. 2024',
    bg: 'rgba(59,130,246,0.1)',
    border: 'rgba(59,130,246,0.28)',
    labelColor: '#60A5FA',
  },
  {
    id: '3',
    label: 'Certificat',
    title: 'UI/UX Design',
    medal: '🏅',
    date: '05 Mars 2024',
    bg: 'rgba(139,92,246,0.1)',
    border: 'rgba(139,92,246,0.28)',
    labelColor: '#A78BFA',
  },
];

const MENU_ITEMS = [
  { id: '1', icon: '📥', title: 'Téléchargements', subtitle: 'Accédez à vos cours hors ligne' },
  { id: '2', icon: '❤️', title: 'Liste de favoris', subtitle: 'Vos cours et catégories préférés' },
  { id: '3', icon: '🕐', title: 'Historique', subtitle: 'Consultez vos activités récentes' },
  { id: '4', icon: '⚙️', title: 'Modes d\'apprentissage', subtitle: 'Personnalisez votre expérience' },
  { id: '5', icon: '❓', title: 'Aide et support', subtitle: 'Centre d\'aide et contact' },
  { id: '6', icon: '💳', title: 'Historique des paiements', subtitle: 'Gérez vos paiements', last: true },
];

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function ProfilScreen({
  onBack,
  onNavigateToHome,
  onNavigateToCourses,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToPremium,
  isPremium = false,
  onTogglePremium,
  onNavigateToNotifications,
  onNavigateToMonActivite,
  onNavigateToParametres,
  onNavigateToSupport,
  onNavigateToHistorique,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('profile');

  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onNavigateToHome?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': break;
    }
  };

  // ==========================================
  // RENDU DES CERTIFICATS
  // ==========================================
  const renderCert = (cert: typeof CERTS[0]) => (
    <View
      key={cert.id}
      style={[
        styles.certCard,
        { backgroundColor: cert.bg, borderColor: cert.border },
      ]}
    >
      <View style={styles.certCardTop}>
        <Text style={[styles.certBadgeLabel, { color: cert.labelColor }]}>
          {cert.label}
        </Text>
        <Text style={styles.certTitle}>{cert.title}</Text>
        <Text style={styles.certMedal}>{cert.medal}</Text>
      </View>
      <View style={styles.certCardBottom}>
        <Text style={styles.certDate}>Obtenu le {cert.date}</Text>
        <TouchableOpacity style={styles.certDownloadBtn}>
          <Text style={styles.certDownloadIcon}>⬇</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // ==========================================
  // RENDU DES ITEMS DU MENU
  // ==========================================
  const renderMenuItem = (item: typeof MENU_ITEMS[0]) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.menuItem,
        item.last && styles.menuItemLast,
      ]}
      onPress={() => {
        switch (item.id) {
          case '1': /* Téléchargements - à implémenter */ break;
          case '2': onNavigateToFavoris?.(); break;
          case '3': onNavigateToMonActivite?.('all'); break;
          case '4': onNavigateToParametres?.(); break;
          case '5': onNavigateToSupport?.(); break;
          case '6': onNavigateToHistorique?.(); break;
        }
      }}
    >
      <View style={styles.menuLeft}>
        <View style={styles.menuIconWrap}>
          <Text style={styles.menuIconText}>{item.icon}</Text>
        </View>
        <View style={styles.menuTextBlock}>
          <Text style={styles.menuTitle}>{item.title}</Text>
          <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );

  // ==========================================
  // RENDU PRINCIPAL
  // ==========================================
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE : titre + icônes
        ========================================== */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Text style={styles.headerIcon}>🔔</Text>
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.headerIconBtn}
              onPress={onNavigateToParametres}
            >
              <Text style={styles.headerIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        SECTION : CARTE PROFIL
        ========================================== */}
        <View style={styles.profileCard}>
          <View style={styles.profileCardGlow} />

          <View style={styles.profileTopRow}>
            <View style={styles.profileImageContainer}>
              <View style={styles.profileImage}>
                <Text style={styles.profileImageText}>👤</Text>
              </View>
              <View style={styles.editDot}>
                <Text style={styles.editDotIcon}>✏️</Text>
              </View>
            </View>

            <View style={styles.profileInfoBlock}>
              <Text style={styles.profileName}>Alex Koffi</Text>
              <Text style={styles.profileSubtitle}>Apprenant passionné 🚀</Text>
              <View style={styles.emailRow}>
                <Text style={styles.emailIcon}>✉</Text>
                <Text style={styles.profileEmail}>alex.koffi@email.com</Text>
              </View>
              <TouchableOpacity style={styles.premiumBadge}>
                <Text style={styles.premiumBadgeText}>
                  {isPremium ? '👑 Compte Premium' : 'Compte Gratuit'}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.viewProfileBtn}>
              <Text style={styles.viewProfileText}>Voir mon profil</Text>
              <Text style={styles.viewProfileArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        SECTION : STATISTIQUES
        ========================================== */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={styles.statIconRow}>
              <Text style={styles.statIcon}>📚</Text>
            </View>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Cours suivis</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={styles.statIconRow}>
              <Text style={styles.statIcon}>⏱</Text>
            </View>
            <Text style={styles.statNumber}>48h 30m</Text>
            <Text style={styles.statLabel}>Temps d'apprentissage</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={styles.statIconRow}>
              <Text style={styles.statIcon}>📜</Text>
            </View>
            <Text style={styles.statNumber}>7</Text>
            <Text style={styles.statLabel}>Certificats</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={styles.statIconRow}>
              <Text style={styles.statIcon}>🔥</Text>
            </View>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Série actuelle (jours)</Text>
          </View>
        </View>

        {/* ==========================================
        SECTION : MON ACTIVITÉ
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mon activité</Text>
            <TouchableOpacity style={styles.seeAll}>
              <Text style={styles.seeAllText}>Voir tout</Text>
              <Text style={styles.seeAllArrow}>›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.activityCard}>
            <View style={styles.activityThumb}>
              <View style={styles.activityThumbBg}>
                <View style={styles.jsTag}>
                  <Text style={styles.jsTagText}>JS</Text>
                </View>
              </View>
            </View>

            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>JavaScript Moderne</Text>
              <Text style={styles.activityChapter}>Chapitre 4 : Fonctions avancées</Text>
              <View style={styles.activityProgressContainer}>
                <View style={styles.activityProgressBar}>
                  <View style={[styles.activityProgressFill, { width: '65%' }]} />
                </View>
                <Text style={styles.activityProgressText}>65%</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.continueBtn}
              onPress={() => onNavigateToMonActivite?.('all')}
            >
              <Text style={styles.continueBtnText}>▶</Text>
              <Text style={styles.continueBtnLabel}>Continuer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        SECTION : MES CERTIFICATS
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Mes certificats</Text>
            <TouchableOpacity 
              style={styles.seeAll}
              onPress={onNavigateToCertificats}
            >
              <Text style={styles.seeAllText}>Voir tout</Text>
              <Text style={styles.seeAllArrow}>›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.certGrid}>
            {CERTS.map(renderCert)}
          </View>
        </View>

        {/* ==========================================
        SECTION : MENU
        ========================================== */}
        <View style={styles.menuSection}>
          {MENU_ITEMS.map(renderMenuItem)}
        </View>

        {/* ==========================================
        SECTION : PREMIUM PLUS AVEC BOUTON RETOUR GRATUIT
        ========================================== */}
        <View style={styles.premiumSection}>
          <View style={styles.premiumIconCircle}>
            <Text style={styles.premiumIconText}>{isPremium ? '👑' : '⭐'}</Text>
          </View>
          <View style={styles.premiumTextBlock}>
            <Text style={styles.premiumTitle}>
              {isPremium ? 'Vous êtes Premium' : 'Passez à Premium Plus'}
            </Text>
            <Text style={styles.premiumSubtitle}>
              {isPremium 
                ? 'Profitez de tous les avantages Premium' 
                : 'Accédez à tous les cours, certificats et contenus exclusifs.'
              }
            </Text>
          </View>
          {isPremium ? (
            // ← BOUTON RETOUR EN MODE GRATUIT (rouge)
            <TouchableOpacity 
              style={[styles.premiumButton, styles.premiumButtonDanger]}
              onPress={onTogglePremium}
            >
              <Text style={styles.premiumButtonText}>Retour gratuit</Text>
              <Text style={styles.premiumButtonArrow}>↺</Text>
            </TouchableOpacity>
          ) : (
            // ← BOUTON DÉCOUVRIR (vert)
            <TouchableOpacity 
              style={styles.premiumButton}
              onPress={onNavigateToPremium}
            >
              <Text style={styles.premiumButtonText}>Découvrir</Text>
              <Text style={styles.premiumButtonArrow}>›</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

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
  scrollContent: {
    paddingBottom: 80,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.white,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  headerIconBtn: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  headerIcon: {
    fontSize: 22,
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#fff',
  },
  profileCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.12)',
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  profileCardGlow: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '60%',
    backgroundColor: 'rgba(34,197,94,0.06)',
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 2.5,
    borderColor: Colors.primary,
    backgroundColor: 'rgba(34,197,94,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    fontSize: 38,
  },
  editDot: {
    position: 'absolute',
    bottom: 3,
    right: 3,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editDotIcon: {
    fontSize: 10,
  },
  profileInfoBlock: {
    flex: 1,
    paddingTop: 2,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  profileSubtitle: {
    fontSize: 14,
    color: Colors.primary,
    marginBottom: 4,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 10,
  },
  emailIcon: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  profileEmail: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  premiumBadge: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.4)',
    alignSelf: 'flex-start',
  },
  premiumBadgeText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  viewProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  viewProfileText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  viewProfileArrow: {
    color: Colors.white,
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
    paddingVertical: 14,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statIcon: {
    fontSize: 14,
  },
  statNumber: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 13,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignSelf: 'stretch',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  seeAllText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
  seeAllArrow: {
    fontSize: 14,
    color: Colors.primary,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    gap: 12,
  },
  activityThumb: {
    width: 70,
    height: 70,
    borderRadius: 10,
    overflow: 'hidden',
    flexShrink: 0,
  },
  activityThumbBg: {
    width: '100%',
    height: '100%',
    backgroundColor: '#111827',
    justifyContent: 'flex-end',
  },
  jsTag: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#F0DB4F',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  jsTagText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#323330',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
  },
  activityChapter: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 7,
  },
  activityProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activityProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  activityProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  activityProgressText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  continueBtnText: {
    fontSize: 12,
    color: Colors.white,
  },
  continueBtnLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
  certGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  certCard: {
    flex: 1,
    minWidth: (width - 42) / 3,
    maxWidth: (width - 42) / 3,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  certCardTop: {
    padding: 10,
    paddingBottom: 6,
    minHeight: 90,
  },
  certBadgeLabel: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  certTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.white,
    lineHeight: 15,
    marginBottom: 6,
  },
  certMedal: {
    fontSize: 26,
    lineHeight: 26,
  },
  certCardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  certDate: {
    fontSize: 9,
    color: Colors.textSecondary,
  },
  certDownloadBtn: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: 'rgba(34,197,94,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  certDownloadIcon: {
    fontSize: 12,
    color: Colors.primary,
  },
  menuSection: {
    marginHorizontal: 16,
    marginBottom: 24,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(34,197,94,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconText: {
    fontSize: 16,
  },
  menuTextBlock: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.white,
  },
  menuSubtitle: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  menuArrow: {
    fontSize: 18,
    color: Colors.textSecondary,
  },
  premiumSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    backgroundColor: 'rgba(34,197,94,0.07)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
    gap: 14,
  },
  premiumIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumIconText: {
    fontSize: 22,
  },
  premiumTextBlock: {
    flex: 1,
  },
  premiumTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 3,
  },
  premiumSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  premiumButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.primary,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  premiumButtonDanger: {
    backgroundColor: '#EF4444', // Rouge pour le retour gratuit
  },
  premiumButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  premiumButtonArrow: {
    color: Colors.white,
    fontSize: 16,
  },
  bottomSpacer: {
    height: 20,
  },
});
