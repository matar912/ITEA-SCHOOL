// screens/home/profil/parametres.tsx
// ============================================
// PAGE PARAMÈTRES - 30.png
// ============================================
// Affiche :
// - En-tête avec retour
// - Préférences (Thème, Langue, Notifications, Téléchargement, Lecture)
// - Compte et sécurité (Sécurité, Confidentialité, Appareils, Mot de passe, Déconnexion)
// - À propos (À propos, Aide, Conditions)
// - Bouton Déconnexion
// - Barre de navigation en bas
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, Switch } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

type Props = {
  onBack?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToSecurity?: () => void;
  onNavigateToPrivacy?: () => void;
  onNavigateToDevices?: () => void;
  onNavigateToSupport?: () => void;
  onNavigateToSubscription?: () => void;
  onNavigateToHistory?: () => void;
  onLogout?: () => void;
};

type SettingItem = {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle: string;
  value?: string;
  rightIcon?: keyof typeof Feather.glyphMap;
  badge?: string;
  onPress?: () => void;
};

export default function ParametresScreen({
  onBack,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
  onNavigateToSecurity,
  onNavigateToPrivacy,
  onNavigateToDevices,
  onNavigateToSupport,
  onNavigateToSubscription,
  onNavigateToHistory,
  onLogout,
}: Props) {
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

  const renderSettingItem = (item: SettingItem) => (
    <Pressable key={item.id} style={styles.settingItem} onPress={item.onPress}>
      <View style={styles.settingLeft}>
        <Feather name={item.icon} size={20} color={Colors.primary} style={styles.settingIcon} />
        <View>
          <Text style={styles.settingTitle}>{item.title}</Text>
          <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
      <View style={styles.settingRight}>
        {item.value && <Text style={styles.settingValue}>{item.value}</Text>}
        {item.badge && (
          <View style={styles.settingBadge}>
            <Text style={styles.settingBadgeText}>{item.badge}</Text>
          </View>
        )}
        <Feather name={item.rightIcon || 'chevron-right'} size={16} color={Colors.textSecondary} />
      </View>
    </Pressable>
  );

  const preferences: SettingItem[] = [
    { id: 'theme', icon: 'moon', title: 'Thème', subtitle: 'Choisissez votre thème préféré', value: 'Système', rightIcon: 'chevron-right' },
    { id: 'langue', icon: 'globe', title: 'Langue', subtitle: 'Choisissez votre langue', value: 'Français', rightIcon: 'chevron-right' },
    { id: 'notifications', icon: 'bell', title: 'Notifications', subtitle: 'Gérez vos préférences de notifications', value: 'Activées', rightIcon: 'chevron-right' },
    { id: 'download', icon: 'download', title: 'Téléchargement', subtitle: 'Qualité vidéo et stockage', rightIcon: 'chevron-right' },
    { id: 'lecture', icon: 'play-circle', title: 'Lecture', subtitle: 'Lecture automatique et qualité', rightIcon: 'chevron-right' },
  ];

  const accountItems: SettingItem[] = [
    { id: 'security', icon: 'shield', title: 'Sécurité', subtitle: 'Mot de passe, authentification à deux facteurs', onPress: onNavigateToSecurity, rightIcon: 'chevron-right' },
    { id: 'privacy', icon: 'lock', title: 'Confidentialité', subtitle: 'Gérez vos données et votre confidentialité', onPress: onNavigateToPrivacy, rightIcon: 'chevron-right' },
    { id: 'devices', icon: 'monitor', title: 'Appareils connectés', subtitle: 'Gérez vos sessions actives', badge: '3', onPress: onNavigateToDevices, rightIcon: 'chevron-right' },
    { id: 'password', icon: 'key', title: 'Modifier le mot de passe', subtitle: 'Changez votre mot de passe', rightIcon: 'chevron-right' },
    { id: 'logout', icon: 'log-out', title: 'Déconnexion', subtitle: 'Se déconnecter de votre compte', onPress: onLogout, rightIcon: 'chevron-right' },
  ];

  const aboutItems: SettingItem[] = [
    { id: 'about', icon: 'info', title: 'À propos de iTEA School', subtitle: 'Version 1.0.0', rightIcon: 'chevron-right' },
    { id: 'support', icon: 'help-circle', title: 'Aide et support', subtitle: 'FAQ, contact et aide', onPress: onNavigateToSupport, rightIcon: 'chevron-right' },
    { id: 'terms', icon: 'file-text', title: 'Conditions d\'utilisation', subtitle: 'Consultez nos conditions d\'utilisation', rightIcon: 'chevron-right' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE
        ========================================== */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={onBack}>
            <Feather name="chevron-left" size={24} color={Colors.white} />
          </Pressable>
          <Text style={styles.headerTitle}>Paramètres</Text>
          <View style={styles.headerRight} />
        </View>

        {/* ==========================================
        SOUS-TITRE
        ========================================== */}
        <Text style={styles.subtitle}>Personnalisez votre expérience</Text>

        {/* ==========================================
        PRÉFÉRENCES
        ========================================== */}
        <Text style={styles.sectionTitle}>Préférences</Text>
        <View style={styles.sectionCard}>
          {preferences.map((item) => renderSettingItem(item))}
        </View>

        {/* ==========================================
        COMPTE ET SÉCURITÉ
        ========================================== */}
        <Text style={styles.sectionTitle}>Compte et sécurité</Text>
        <View style={styles.sectionCard}>
          {accountItems.map((item) => renderSettingItem(item))}
        </View>

        {/* ==========================================
        À PROPOS
        ========================================== */}
        <Text style={styles.sectionTitle}>À propos</Text>
        <View style={styles.sectionCard}>
          {aboutItems.map((item) => renderSettingItem(item))}
        </View>

        {/* ==========================================
        BOUTON DÉCONNEXION
        ========================================== */}
        <Pressable style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutButtonText}>Se déconnecter</Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <BottomNavigation activeTab={activeNav} onTabChange={handleTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
  },
  headerRight: {
    width: 40,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 12,
    marginTop: 20,
  },
  sectionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  settingIcon: {
    width: 24,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.white,
  },
  settingSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingValue: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  settingBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  settingBadgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  logoutButton: {
    marginTop: 24,
    backgroundColor: 'rgba(239,68,68,0.1)',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.2)',
  },
  logoutButtonText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: 80,
  },
});