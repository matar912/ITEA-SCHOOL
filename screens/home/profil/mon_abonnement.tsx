// screens/home/profil/mon-abonnement.tsx
// ============================================
// PAGE MON ABONNEMENT - 31.png
// ============================================
// Affiche :
// - En-tête avec retour
// - Plan actuel (Premium, prix, prochain prélèvement)
// - Détails de l'abonnement
// - Changer de plan (Essentiel, Premium, Premium+)
// - Offre annuelle
// - Gérer mon abonnement
// - Barre de navigation en bas
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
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

type Plan = {
  id: string;
  name: string;
  price: string;
  features: string[];
  isCurrent?: boolean;
  isPopular?: boolean;
};

const plans: Plan[] = [
  {
    id: 'essentiel',
    name: 'Essentiel',
    price: '1 500 FCFA / mois',
    features: ['Accès à +2 000 cours', 'Certificats de completion', 'Téléchargement hors ligne', 'Accès illimité'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '2 500 FCFA / mois',
    features: ['Accès à +2 000 cours', 'Certificats de completion', 'Téléchargement hors ligne', 'Accès illimité', 'Parcours de formation'],
    isCurrent: true,
    isPopular: true,
  },
  {
    id: 'premiumplus',
    name: 'Premium+',
    price: '4 500 FCFA / mois',
    features: ['Tout dans Premium', 'Coaching en direct', 'Projets évalués', 'Accès anticipé aux cours', 'Événements exclusifs'],
  },
];

export default function MonAbonnementScreen({
  onBack,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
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
          <Text style={styles.headerTitle}>Mon abonnement</Text>
          <View style={styles.headerRight} />
        </View>

        {/* ==========================================
        PLAN ACTUEL
        ========================================== */}
        <View style={styles.currentPlan}>
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planName}>Premium</Text>
              <View style={styles.planStatus}>
                <View style={styles.statusDot} />
                <Text style={styles.planStatusText}>Actif</Text>
              </View>
            </View>
            <Text style={styles.planPrice}>2 500 FCFA / mois</Text>
          </View>
          <Text style={styles.planDescription}>
            Accédez à tous les cours, certificats et avantages Premium.
          </Text>
          <View style={styles.planPayment}>
            <Text style={styles.planPaymentLabel}>Prochain prélèvement</Text>
            <Text style={styles.planPaymentDate}>15 juin 2025</Text>
          </View>
        </View>

        {/* ==========================================
        DÉTAILS DE L'ABONNEMENT
        ========================================== */}
        <Text style={styles.sectionTitle}>Détails de l'abonnement</Text>
        <View style={styles.detailsCard}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Date d'activation</Text>
            <Text style={styles.detailValue}>15 mai 2025</Text>
          </View>
          <View style={styles.detailDivider} />
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Prochain renouvellement</Text>
            <Text style={styles.detailValue}>15 juin 2025</Text>
          </View>
          <View style={styles.detailDivider} />
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Mode de paiement</Text>
            <Text style={styles.detailValue}>Visa ••••• 4242</Text>
          </View>
          <View style={styles.detailDivider} />
          <Pressable style={styles.detailItem}>
            <Text style={styles.detailLabel}>Historique des paiements</Text>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
        </View>

        {/* ==========================================
        CHANGER DE PLAN
        ========================================== */}
        <Text style={styles.sectionTitle}>Changer de plan</Text>
        {plans.map((plan) => (
          <View key={plan.id} style={[styles.planCard, plan.isCurrent && styles.planCardCurrent]}>
            {plan.isPopular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>Le plus populaire</Text>
              </View>
            )}
            <View style={styles.planCardHeader}>
              <View>
                <Text style={styles.planCardName}>{plan.name}</Text>
                <Text style={styles.planCardPrice}>{plan.price}</Text>
              </View>
              {plan.isCurrent ? (
                <View style={styles.currentBadge}>
                  <Text style={styles.currentBadgeText}>Plan actuel</Text>
                </View>
              ) : (
                <Pressable style={styles.chooseButton}>
                  <Text style={styles.chooseButtonText}>Choisir ce plan</Text>
                </Pressable>
              )}
            </View>
            {plan.features.map((feature, index) => (
              <View key={index} style={styles.featureItem}>
                <Feather name="check" size={14} color={Colors.primary} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* ==========================================
        OFFRE ANNUELLE
        ========================================== */}
        <View style={styles.annualOffer}>
          <View style={styles.annualLeft}>
            <Text style={styles.annualTitle}>Besoin de passer à l'année ?</Text>
            <Text style={styles.annualSub}>
              Économisez jusqu'à 20% avec le paiement annuel.
            </Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-20%</Text>
            </View>
          </View>
          <Pressable style={styles.annualButton}>
            <Text style={styles.annualButtonText}>Voir l'offre annuelle</Text>
            <Feather name="chevron-right" size={14} color={Colors.white} />
          </Pressable>
        </View>

        {/* ==========================================
        GÉRER MON ABONNEMENT
        ========================================== */}
        <Text style={styles.sectionTitle}>Gérer mon abonnement</Text>
        <View style={styles.manageCard}>
          <Pressable style={styles.manageItem}>
            <Feather name="pause" size={18} color={Colors.primary} />
            <View style={styles.manageText}>
              <Text style={styles.manageTitle}>Mettre en pause</Text>
              <Text style={styles.manageSub}>Suspendez votre abonnement temporairement</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <View style={styles.manageDivider} />
          <Pressable style={styles.manageItem}>
            <Feather name="credit-card" size={18} color={Colors.primary} />
            <View style={styles.manageText}>
              <Text style={styles.manageTitle}>Changer de mode de paiement</Text>
              <Text style={styles.manageSub}>Mettez à jour votre moyen de paiement</Text>
            </View>
            <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
          </Pressable>
          <View style={styles.manageDivider} />
          <Pressable style={[styles.manageItem, styles.manageItemDanger]}>
            <Feather name="x-circle" size={18} color="#EF4444" />
            <View style={styles.manageText}>
              <Text style={[styles.manageTitle, styles.dangerText]}>Annuler l'abonnement</Text>
              <Text style={styles.manageSub}>Résiliez votre abonnement</Text>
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
  currentPlan: {
    backgroundColor: 'rgba(34,197,94,0.08)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.2)',
    padding: 16,
    marginBottom: 24,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  planName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
  },
  planStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  planStatusText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  planPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  planDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  planPayment: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  planPaymentLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  planPaymentDate: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 12,
    marginTop: 20,
  },
  detailsCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  detailDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    marginHorizontal: 16,
  },
  detailLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
  planCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 16,
    marginBottom: 12,
    position: 'relative',
  },
  planCardCurrent: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(34,197,94,0.05)',
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  popularBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  planCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  planCardName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  planCardPrice: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  currentBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  currentBadgeText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '600',
  },
  chooseButton: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chooseButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 3,
  },
  featureText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  annualOffer: {
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  annualLeft: {
    flex: 1,
  },
  annualTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.white,
  },
  annualSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  discountBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  discountText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  annualButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  annualButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  manageCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  manageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  manageItemDanger: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.04)',
  },
  manageDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    marginHorizontal: 16,
  },
  manageText: {
    flex: 1,
    marginLeft: 12,
  },
  manageTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.white,
  },
  manageSub: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  dangerText: {
    color: '#EF4444',
  },
  bottomSpacer: {
    height: 80,
  },
});