// screens/home/profil/historique-paiements.tsx
// ============================================
// PAGE HISTORIQUE DES PAIEMENTS - 32.png
// ============================================
// Affiche :
// - En-tête avec retour
// - Totaux (total dépensé, cette année)
// - Filtres (Toutes, Abonnements, Achats, Certificats)
// - Liste des transactions
// - Factures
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

type Transaction = {
  id: string;
  title: string;
  date: string;
  amount: string;
  status: 'success' | 'failed';
};

const transactions: Transaction[] = [
  { id: '1', title: 'Abonnement Premium', date: '15 mai 2025 • Abonnement mensuel', amount: '2 500 FCFA', status: 'success' },
  { id: '2', title: 'Cours : React.js Avancé', date: '10 mai 2025 • Achat unique', amount: '3 000 FCFA', status: 'success' },
  { id: '3', title: 'Certificat : JavaScript Moderne', date: '8 mai 2025 • Certificat', amount: '500 FCFA', status: 'success' },
  { id: '4', title: 'Abonnement Premium', date: '15 avril 2025 • Abonnement mensuel', amount: '2 500 FCFA', status: 'success' },
  { id: '5', title: 'Téléchargement hors ligne', date: '12 avril 2025 • Pack de cours', amount: '1 000 FCFA', status: 'success' },
  { id: '6', title: 'Cours : TypeScript de A à Z', date: '5 avril 2025 • Achat unique', amount: '3 000 FCFA', status: 'success' },
  { id: '7', title: 'Certificat : TypeScript Avancé', date: '3 avril 2025 • Certificat', amount: '500 FCFA', status: 'success' },
  { id: '8', title: 'Abonnement Premium', date: '15 mars 2025 • Abonnement mensuel', amount: '2 500 FCFA', status: 'failed' },
];

const filters = ['Toutes', 'Abonnements', 'Achats', 'Certificats'];

export default function HistoriquePaiementsScreen({
  onBack,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('profile');
  const [activeFilter, setActiveFilter] = useState('Toutes');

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
          <Text style={styles.headerTitle}>Historique des paiements</Text>
          <View style={styles.headerRight} />
        </View>

        {/* ==========================================
        TOTAUX
        ========================================== */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalItem}>
            <Text style={styles.totalLabel}>Total dépensé</Text>
            <Text style={styles.totalValue}>24 500 FCFA</Text>
            <Text style={styles.totalSub}>Toutes transactions confondues</Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.totalItem}>
            <Text style={styles.totalLabel}>Cette année</Text>
            <Text style={styles.totalValue}>24 500 FCFA</Text>
            <Text style={styles.totalSub}>Transactions 8</Text>
          </View>
        </View>

        {/* ==========================================
        FILTRES
        ========================================== */}
        <View style={styles.filtersRow}>
          {filters.map((filter) => (
            <Pressable
              key={filter}
              style={[styles.filterChip, activeFilter === filter && styles.filterChipActive]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterText, activeFilter === filter && styles.filterTextActive]}>
                {filter}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* ==========================================
        LISTE DES TRANSACTIONS
        ========================================== */}
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionLeft}>
              <Text style={styles.transactionTitle}>{transaction.title}</Text>
              <Text style={styles.transactionDate}>{transaction.date}</Text>
            </View>
            <View style={styles.transactionRight}>
              <Text style={styles.transactionAmount}>{transaction.amount}</Text>
              <View style={[
                styles.transactionStatus,
                transaction.status === 'success' ? styles.statusSuccess : styles.statusFailed
              ]}>
                <Text style={[
                  styles.transactionStatusText,
                  transaction.status === 'success' ? styles.statusSuccessText : styles.statusFailedText
                ]}>
                  {transaction.status === 'success' ? 'Succès' : 'Échoué'}
                </Text>
              </View>
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </View>
          </View>
        ))}

        {/* ==========================================
        FACTURES
        ========================================== */}
        <View style={styles.invoiceSection}>
          <Text style={styles.invoiceTitle}>Besoin d'une facture ?</Text>
          <Text style={styles.invoiceSub}>
            Téléchargez vos factures pour vos paiements et abonnements.
          </Text>
          <Pressable style={styles.invoiceButton}>
            <Text style={styles.invoiceButtonText}>Voir mes factures</Text>
            <Feather name="chevron-right" size={14} color={Colors.white} />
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
  totalsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 20,
    marginBottom: 24,
  },
  totalItem: {
    flex: 1,
    alignItems: 'center',
  },
  totalDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 16,
  },
  totalLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
  },
  totalSub: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  filterChipActive: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.primary,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  transactionLeft: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  transactionDate: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  transactionRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.white,
  },
  transactionStatus: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusSuccess: {
    backgroundColor: 'rgba(34,197,94,0.15)',
  },
  statusFailed: {
    backgroundColor: 'rgba(239,68,68,0.15)',
  },
  transactionStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  statusSuccessText: {
    color: Colors.primary,
  },
  statusFailedText: {
    color: '#EF4444',
  },
  invoiceSection: {
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    padding: 16,
    marginTop: 16,
    alignItems: 'center',
  },
  invoiceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  invoiceSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 12,
  },
  invoiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  invoiceButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: 80,
  },
});