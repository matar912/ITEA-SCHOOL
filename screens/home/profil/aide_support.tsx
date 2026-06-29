// screens/home/profil/aide-support.tsx
// ============================================
// PAGE AIDE & SUPPORT - 40.png
// ============================================
// Affiche :
// - En-tête avec retour
// - Barre de recherche
// - Options (FAQ, Contact, Chat, Guides)
// - Questions fréquentes
// - Contactez-nous (Message, Chat)
// - Autres ressources
// - Barre de navigation en bas
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, TextInput } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToParametres?: () => void;
};

// ============================================
// DONNÉES
// ============================================
const faqs: string[] = [
  'Comment accéder à mes cours achetés ?',
  'Puis-je télécharger les ressources des cours ?',
  'Comment obtenir un certificat ?',
  'Quels sont les moyens de paiement acceptés ?',
  'Comment annuler un abonnement ?',
];

type SupportOption = {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle: string;
};

const supportOptions: SupportOption[] = [
  { id: 'faq', icon: 'help-circle', title: 'FAQ', subtitle: 'Questions fréquentes' },
  { id: 'contact', icon: 'mail', title: 'Nous contacter', subtitle: 'Envoyez-nous un message' },
  { id: 'chat', icon: 'message-circle', title: 'Chat en direct', subtitle: 'Discutez avec notre équipe' },
  { id: 'guides', icon: 'book-open', title: 'Guides', subtitle: 'Articles et tutoriels' },
];

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function AideSupportScreen({
  onBack,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
  onNavigateToParametres,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('profile');
  const [searchQuery, setSearchQuery] = useState('');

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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE AVEC RETOUR
        ========================================== */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={onBack || onNavigateToParametres}>
            <Feather name="chevron-left" size={24} color={Colors.white} />
          </Pressable>
          <Text style={styles.headerTitle}>Aide & Support</Text>
          <View style={styles.headerRight} />
        </View>

        {/* ==========================================
        TITRE ET SOUS-TITRE
        ========================================== */}
        <Text style={styles.greeting}>Bonjour 👋</Text>
        <Text style={styles.subGreeting}>Comment pouvons-nous vous aider aujourd'hui ?</Text>

        {/* ==========================================
        BARRE DE RECHERCHE
        ========================================== */}
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher dans l'aide..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* ==========================================
        OPTIONS DE SUPPORT
        ========================================== */}
        <View style={styles.optionsGrid}>
          {supportOptions.map((option) => (
            <Pressable key={option.id} style={styles.optionCard}>
              <View style={styles.optionIcon}>
                <Feather name={option.icon} size={24} color={Colors.primary} />
              </View>
              <Text style={styles.optionTitle}>{option.title}</Text>
              <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
            </Pressable>
          ))}
        </View>

        {/* ==========================================
        QUESTIONS FRÉQUENTES
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Questions fréquentes</Text>
            <Pressable>
              <Text style={styles.seeAll}>Voir tout</Text>
            </Pressable>
          </View>
          {faqs.map((faq, index) => (
            <Pressable key={index} style={styles.faqItem}>
              <Text style={styles.faqText}>{faq}</Text>
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </Pressable>
          ))}
        </View>

        {/* ==========================================
        CONTACTEZ-NOUS
        ========================================== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contactez-nous</Text>
          
          <Pressable style={styles.contactButton}>
            <Feather name="mail" size={18} color={Colors.white} />
            <Text style={styles.contactButtonText}>Envoyer un message</Text>
          </Pressable>
          
          <Pressable style={[styles.contactButton, styles.chatButton]}>
            <Feather name="message-circle" size={18} color={Colors.primary} />
            <Text style={styles.chatButtonText}>Démarrer le chat</Text>
          </Pressable>
          
          <View style={styles.chatStatus}>
            <View style={styles.onlineDot} />
            <Text style={styles.chatStatusText}>En ligne</Text>
          </View>
        </View>

        {/* ==========================================
        AUTRES RESSOURCES
        ========================================== */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Autres ressources</Text>
          
          <Pressable style={styles.resourceItem}>
            <Feather name="alert-triangle" size={18} color={Colors.primary} />
            <Text style={styles.resourceText}>Signaler un problème</Text>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} style={styles.resourceArrow} />
          </Pressable>
          
          <Pressable style={styles.resourceItem}>
            <Feather name="credit-card" size={18} color={Colors.primary} />
            <Text style={styles.resourceText}>Demande de remboursement</Text>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} style={styles.resourceArrow} />
          </Pressable>
        </View>

        <View style={styles.bottomSpacer} />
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
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    gap: 10,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    color: Colors.white,
    fontSize: 14,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  optionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  optionSubtitle: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  section: {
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
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
  faqItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  faqText: {
    fontSize: 14,
    color: Colors.white,
    flex: 1,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 10,
  },
  contactButtonText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  chatButton: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  chatButtonText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  chatStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    justifyContent: 'center',
    marginTop: 4,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  chatStatusText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  resourceText: {
    fontSize: 14,
    color: Colors.white,
    flex: 1,
    marginLeft: 12,
  },
  resourceArrow: {
    marginLeft: 'auto',
  },
  bottomSpacer: {
    height: 80,
  },
});