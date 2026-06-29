// screens/home/profil/payment-success.tsx
// ============================================
// PAGE CONFIRMATION DE PAIEMENT - 19.png
// ============================================
// Affiche :
// - Bouton fermer (X)
// - Icône succès animée
// - Titre "Paiement réussi !"
// - Sous-titre bienvenue Premium
// - Carte plan Premium avec prix et remise
// - Détails de la commande (date, méthode, transaction, montant)
// - Ce que vous obtenez maintenant (liste avantages)
// - Bannière "Continuez votre apprentissage"
// - Boutons bas : Retour à l'accueil + Explorer les cours
// ============================================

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
const transaction = {
  planName: 'Plan Premium (Annuel)',
  planDesc: 'Accès complet à tous les cours, certificats et contenus exclusifs.',
  billing: 'Facturation annuelle',
  price: 5900,
  originalPrice: 7080,
  discount: 17,
  date: '12 Mai 2024 à 14:32',
  paymentMethod: 'MTN Mobile Money',
  paymentLast4: '4567',
  transactionId: 'TXN-124567890',
};

const benefits = [
  {
    icon: 'book-open' as const,
    title: 'Accès illimité à tous les cours',
    subtitle: 'Apprenez sans limites, à votre rythme.',
  },
  {
    icon: 'award' as const,
    title: 'Certificats de réussite',
    subtitle: 'Obtenez des certificats reconnus.',
  },
  {
    icon: 'lock' as const,
    title: 'Contenus exclusifs',
    subtitle: 'Accédez à des ressources premium.',
  },
  {
    icon: 'download' as const,
    title: 'Téléchargement hors ligne',
    subtitle: 'Téléchargez et apprenez partout.',
  },
  {
    icon: 'headphones' as const,
    title: 'Support prioritaire 24/7',
    subtitle: 'Nous sommes là pour vous.',
  },
];

const orderDetails = [
  {
    icon: 'calendar' as const,
    label: 'Date',
    value: transaction.date,
    type: 'text',
  },
  {
    icon: 'credit-card' as const,
    label: 'Méthode de paiement',
    value: `MTN Mobile Money •••• ${transaction.paymentLast4}`,
    type: 'payment',
  },
  {
    icon: 'hash' as const,
    label: 'Numéro de transaction',
    value: transaction.transactionId,
    type: 'text',
  },
  {
    icon: 'briefcase' as const,
    label: 'Montant payé',
    value: `${transaction.price.toLocaleString('fr-FR')} FCFA`,
    type: 'text',
  },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onClose?: () => void;
  onGoHome?: () => void;
  onExploreCourses?: () => void;
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function PaymentSuccessScreen({ onClose, onGoHome, onExploreCourses }: Props) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* ==========================================
        BOUTON FERMER
        ========================================== */}
        <View style={styles.closeRow}>
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Feather name="x" size={18} color={Colors.white} />
          </Pressable>
        </View>

        {/* ==========================================
        ICÔNE SUCCÈS
        ========================================== */}
        <View style={styles.successSection}>
          {/* Confetti dots */}
          <View style={styles.confettiDot1} />
          <View style={styles.confettiDot2} />
          <View style={styles.confettiDot3} />
          <View style={styles.confettiDot4} />
          <View style={styles.confettiStar1}><Text>✦</Text></View>
          <View style={styles.confettiStar2}><Text style={{ color: '#FFD700' }}>✦</Text></View>

          <View style={styles.successCircle}>
            <Feather name="check" size={36} color={Colors.primary} />
          </View>

          <Text style={styles.successTitle}>Paiement réussi !</Text>
          <Text style={styles.successSub}>
            Bienvenue dans{' '}
            <Text style={{ color: Colors.primary, fontWeight: '700' }}>iTEA Premium</Text>
          </Text>
          <Text style={styles.successSubNote}>Vous avez maintenant accès à tous les avantages.</Text>
        </View>

        {/* ==========================================
        CARTE PLAN
        ========================================== */}
        <View style={styles.planCard}>
          <View style={styles.planIcon}>
            <Feather name="award" size={28} color={Colors.primary} />
          </View>
          <View style={styles.planInfo}>
            <View style={styles.planBadge}>
              <Text style={styles.planBadgeIcon}>👑</Text>
              <Text style={styles.planBadgeText}>iTEA Premium</Text>
            </View>
            <Text style={styles.planName}>{transaction.planName}</Text>
            <Text style={styles.planDesc}>{transaction.planDesc}</Text>
            <View style={styles.billingChip}>
              <Text style={styles.billingChipText}>{transaction.billing}</Text>
            </View>
          </View>
          <View style={styles.planPriceBlock}>
            <View style={styles.planPriceRow}>
              <Text style={styles.planPrice}>
                {transaction.price.toLocaleString('fr-FR')} FCFA
              </Text>
              <Text style={styles.planPricePeriod}> / an</Text>
            </View>
            <Text style={styles.planOriginal}>
              {transaction.originalPrice.toLocaleString('fr-FR')} FCFA
            </Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>-{transaction.discount}%</Text>
            </View>
          </View>
        </View>

        {/* ==========================================
        DÉTAILS DE LA COMMANDE
        ========================================== */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Détails de la commande</Text>
          {orderDetails.map((detail) => (
            <View key={detail.label} style={styles.orderRow}>
              <Feather name={detail.icon} size={16} color={Colors.primary} style={styles.orderIcon} />
              <Text style={styles.orderLabel}>{detail.label}</Text>
              {detail.type === 'payment' ? (
                <View style={styles.paymentMethodRow}>
                  <View style={styles.mtnBadge}>
                    <Text style={styles.mtnBadgeText}>MTN</Text>
                  </View>
                  <Text style={styles.orderValue}>{`MTN Mobile Money •••• ${transaction.paymentLast4}`}</Text>
                </View>
              ) : (
                <Text style={styles.orderValue}>{detail.value}</Text>
              )}
            </View>
          ))}
        </View>

        {/* ==========================================
        CE QUE VOUS OBTENEZ
        ========================================== */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Ce que vous obtenez maintenant</Text>
          {benefits.map((benefit) => (
            <View key={benefit.title} style={styles.benefitRow}>
              <Feather name={benefit.icon} size={18} color={Colors.primary} />
              <View style={styles.benefitInfo}>
                <Text style={styles.benefitTitle}>{benefit.title}</Text>
                <Text style={styles.benefitSub}>{benefit.subtitle}</Text>
              </View>
              <View style={styles.checkCircle}>
                <Feather name="check" size={12} color={Colors.primary} />
              </View>
            </View>
          ))}
        </View>

        {/* ==========================================
        BANNIÈRE CONTINUER
        ========================================== */}
        <View style={styles.continueBanner}>
          <View style={styles.continueTrophyWrap}>
            <Text style={{ fontSize: 36 }}>🏆</Text>
          </View>
          <View style={styles.continueInfo}>
            <Text style={styles.continueTitle}>Continuez votre apprentissage</Text>
            <Text style={styles.continueSub}>
              Explorez vos cours et commencez votre prochaine leçon.
            </Text>
          </View>
          <Pressable style={styles.continueBtn} onPress={onExploreCourses}>
            <Text style={styles.continueBtnText}>Explorer mes cours</Text>
            <Feather name="chevron-right" size={14} color={Colors.white} />
          </Pressable>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* ==========================================
      BOUTONS BAS FIXES
      ========================================== */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.homeBtn} onPress={onGoHome}>
          <Feather name="home" size={16} color={Colors.white} />
          <Text style={styles.homeBtnText}>Retour à l'accueil</Text>
        </Pressable>
        <Pressable style={styles.exploreBtn} onPress={onExploreCourses}>
          <Feather name="compass" size={16} color={Colors.white} />
          <Text style={styles.exploreBtnText}>Explorer les cours</Text>
        </Pressable>
      </View>
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },

  closeRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: 56,
    paddingBottom: 4,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  successSection: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 28,
    position: 'relative',
  },
  confettiDot1: {
    position: 'absolute', top: 10, left: 40, width: 8, height: 8,
    borderRadius: 4, backgroundColor: Colors.primary, opacity: 0.6,
  },
  confettiDot2: {
    position: 'absolute', top: 30, left: 20, width: 6, height: 6,
    borderRadius: 3, backgroundColor: Colors.primary, opacity: 0.4,
  },
  confettiDot3: {
    position: 'absolute', top: 10, right: 40, width: 8, height: 8,
    borderRadius: 4, backgroundColor: Colors.primary, opacity: 0.6,
  },
  confettiDot4: {
    position: 'absolute', top: 50, right: 20, width: 6, height: 6,
    borderRadius: 3, backgroundColor: Colors.primary, opacity: 0.4,
  },
  confettiStar1: { position: 'absolute', top: 20, left: 70 },
  confettiStar2: { position: 'absolute', top: 20, right: 70 },

  successCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34,197,94,0.08)',
    marginBottom: 20,
  },
  successTitle: { color: Colors.white, fontSize: 26, fontWeight: '900', marginBottom: 8 },
  successSub: { color: Colors.textSecondary, fontSize: 16, marginBottom: 4 },
  successSubNote: { color: Colors.textSecondary, fontSize: 13, textAlign: 'center' },

  planCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 18,
    padding: 16,
    gap: 12,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  planIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  planInfo: { flex: 1 },
  planBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 5,
  },
  planBadgeIcon: { fontSize: 12 },
  planBadgeText: { color: Colors.primary, fontSize: 11, fontWeight: '700' },
  planName: { color: Colors.white, fontSize: 14, fontWeight: '800', marginBottom: 4 },
  planDesc: { color: Colors.textSecondary, fontSize: 11, lineHeight: 16, marginBottom: 8 },
  billingChip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  billingChipText: { color: Colors.textSecondary, fontSize: 10, fontWeight: '600' },
  planPriceBlock: { alignItems: 'flex-end' },
  planPriceRow: { flexDirection: 'row', alignItems: 'baseline' },
  planPrice: { color: Colors.primary, fontSize: 18, fontWeight: '900' },
  planPricePeriod: { color: Colors.textSecondary, fontSize: 11 },
  planOriginal: {
    color: Colors.textSecondary,
    fontSize: 11,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  discountBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  discountText: { color: Colors.white, fontSize: 10, fontWeight: '700' },

  sectionCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { color: Colors.white, fontSize: 15, fontWeight: '700', marginBottom: 14 },

  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
    gap: 10,
  },
  orderIcon: { width: 20 },
  orderLabel: { flex: 1, color: Colors.textSecondary, fontSize: 13 },
  orderValue: { color: Colors.white, fontSize: 13, fontWeight: '500', textAlign: 'right', flexShrink: 1 },
  paymentMethodRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mtnBadge: {
    backgroundColor: '#FFCC08',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  mtnBadgeText: { color: '#000', fontSize: 9, fontWeight: '800' },

  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  benefitInfo: { flex: 1 },
  benefitTitle: { color: Colors.white, fontSize: 13, fontWeight: '700' },
  benefitSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2 },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  continueBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    marginBottom: 4,
  },
  continueTrophyWrap: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueInfo: { flex: 1 },
  continueTitle: { color: Colors.white, fontSize: 13, fontWeight: '700', marginBottom: 3 },
  continueSub: { color: Colors.textSecondary, fontSize: 11, lineHeight: 15 },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  continueBtnText: { color: Colors.white, fontSize: 11, fontWeight: '700' },

  bottomBar: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    backgroundColor: Colors.background,
  },
  homeBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  homeBtnText: { color: Colors.white, fontSize: 14, fontWeight: '600' },
  exploreBtn: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
  },
  exploreBtnText: { color: Colors.white, fontSize: 14, fontWeight: '700' },
});