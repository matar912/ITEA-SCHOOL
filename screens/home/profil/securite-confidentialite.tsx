// screens/home/profil/securite-confidentialite.tsx
// ============================================
// PAGE SÉCURITÉ & CONFIDENTIALITÉ - 41.png
// ============================================
// Affiche :
// - En-tête avec retour
// - Sécurité du compte (Mot de passe, 2FA, Email, Sessions)
// - Appareils connectés
// - Confidentialité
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
};

type Device = {
  id: string;
  name: string;
  location: string;
  os: string;
  status: 'active' | 'recent' | 'old';
  lastActive?: string;
};

const devices: Device[] = [
  { id: '1', name: 'iPhone 14 Pro', location: 'Paris, France', os: 'iOS 17.4', status: 'active', lastActive: 'Actif maintenant' },
  { id: '2', name: 'MacBook Air', location: 'Paris, France', os: 'macOS 14.2', status: 'recent', lastActive: 'Hier à 16:42' },
  { id: '3', name: 'Windows PC', location: 'Lyon, France', os: 'Windows 11', status: 'old', lastActive: '10 avr. à 09:15' },
];

export default function SecuriteConfidentialiteScreen({
  onBack,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('profile');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE
        ========================================== */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={onBack}>
            <Feather name="chevron-left" size={24} color={Colors.white} />
          </Pressable>
          <Text style={styles.headerTitle}>Sécurité & Confidentialité</Text>
          <View style={styles.headerRight} />
        </View>

        {/* ==========================================
        SOUS-TITRE
        ========================================== */}
        <Text style={styles.subtitle}>Votre sécurité est notre priorité</Text>
        <Text style={styles.subDesc}>
          Gérez vos mots de passe, vos appareils et vos préférences de confidentialité.
        </Text>

        {/* ==========================================
        SÉCURITÉ DU COMPTE
        ========================================== */}
        <Text style={styles.sectionTitle}>Sécurité du compte</Text>
        <View style={styles.sectionCard}>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>Changer le mot de passe</Text>
              <Text style={styles.settingSubtitle}>Mettez à jour régulièrement votre mot de passe</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={[styles.settingItem, styles.settingItemRow]}>
            <View style={styles.settingRowLeft}>
              <View>
                <Text style={styles.settingTitle}>Authentification à deux facteurs (2FA)</Text>
                <Text style={styles.settingSubtitle}>Renforcez la sécurité de votre compte</Text>
              </View>
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>Actif</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>E-mail de récupération</Text>
              <Text style={styles.settingSubtitle}>Gérez votre e-mail de récupération</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>Sessions actives</Text>
              <Text style={styles.settingSubtitle}>Voir et gérer vos sessions sur d'autres appareils</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingBadgeText}>3 actives</Text>
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </View>
          </Pressable>
        </View>

        {/* ==========================================
        APPAREILS CONNECTÉS
        ========================================== */}
        <Text style={styles.sectionTitle}>Appareils connectés</Text>
        <View style={styles.sectionCard}>
          {devices.map((device) => (
            <View key={device.id} style={[styles.deviceItem, device.status === 'active' && styles.deviceItemActive]}>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.deviceLocation}>{device.location} • {device.os}</Text>
                <Text style={styles.deviceStatus}>
                  {device.status === 'active' && '● Actif maintenant'}
                  {device.status === 'recent' && `● ${device.lastActive}`}
                  {device.status === 'old' && `● ${device.lastActive}`}
                </Text>
              </View>
              {device.status === 'active' && (
                <View style={styles.deviceBadge}>
                  <Text style={styles.deviceBadgeText}>Cet appareil</Text>
                </View>
              )}
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </View>
          ))}
          <Pressable style={styles.seeAllDevices}>
            <Text style={styles.seeAllDevicesText}>Voir tous les appareils (3)</Text>
          </Pressable>
        </View>

        {/* ==========================================
        CONFIDENTIALITÉ
        ========================================== */}
        <Text style={styles.sectionTitle}>Confidentialité</Text>
        <View style={styles.sectionCard}>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>Données personnelles</Text>
              <Text style={styles.settingSubtitle}>Gérez vos informations personnelles</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>Préférences de confidentialité</Text>
              <Text style={styles.settingSubtitle}>Contrôlez vos données et notifications</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={styles.settingItem}>
            <View>
              <Text style={styles.settingTitle}>Télécharger mes données</Text>
              <Text style={styles.settingSubtitle}>Obtenez une copie de vos données</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <Pressable style={[styles.settingItem, styles.settingItemDanger]}>
            <View>
              <Text style={[styles.settingTitle, styles.dangerText]}>Supprimer mon compte</Text>
              <Text style={styles.settingSubtitle}>Supprimez définitivement votre compte et vos données</Text>
            </View>
            <Feather name="chevron-right" size={16} color="#EF4444" />
          </Pressable>
        </View>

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
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  subDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 24,
    lineHeight: 18,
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
  settingItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingRowLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingItemDanger: {
    borderBottomWidth: 0,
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
    gap: 6,
  },
  settingBadgeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  activeBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  activeBadgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  dangerText: {
    color: '#EF4444',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  deviceItemActive: {
    backgroundColor: 'rgba(34,197,94,0.05)',
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.white,
  },
  deviceLocation: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  deviceStatus: {
    fontSize: 12,
    color: Colors.primary,
    marginTop: 2,
  },
  deviceBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  deviceBadgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '600',
  },
  seeAllDevices: {
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.04)',
  },
  seeAllDevicesText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '500',
  },
  bottomSpacer: {
    height: 80,
  },
});