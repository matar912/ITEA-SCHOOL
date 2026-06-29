// screens/home/profil/paiement.tsx
// ============================================
// PAGE DE PAIEMENT
// ============================================
// Affiche :
// - En-tête avec retour
// - Stepper (Choisir un plan → Créer un compte → Paiement)
// - Résumé de la commande
// - Méthodes de paiement
// - Code promo
// - Garanties de confiance
// - Bouton de paiement sécurisé
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, TextInput } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';

// ============================================
// DONNÉES STATIQUES
// ============================================

const orderData = {
  planName: 'Plan Premium (Annuel)',
  originalPrice: 7080,
  discountPercent: 17,
  discountAmount: 1180,
  totalPrice: 5900,
};

type PaymentMethod = {
  id: string;
  label: string;
  subtitle: string;
  logoText: string;
  logoColor: string;
  logoTextColor?: string;
};

const paymentMethods: PaymentMethod[] = [
  {
    id: 'mtn',
    label: 'MTN Mobile Money',
    subtitle: 'Payez avec votre compte MTN',
    logoText: 'MTN',
    logoColor: '#FFCC08',
    logoTextColor: '#000000',
  },
  {
    id: 'orange',
    label: 'Orange Money',
    subtitle: 'Payez avec votre compte Orange',
    logoText: 'Orange',
    logoColor: '#FF6600',
    logoTextColor: '#FFFFFF',
  },
  {
    id: 'moov',
    label: 'Moov Money',
    subtitle: 'Payez avec votre compte Moov',
    logoText: 'Moov',
    logoColor: '#0072CE',
    logoTextColor: '#FFFFFF',
  },
  {
    id: 'card',
    label: 'Carte bancaire',
    subtitle: 'Visa, Mastercard et autres',
    logoText: 'VISA',
    logoColor: '#1A1F71',
    logoTextColor: '#FFFFFF',
  },
  {
    id: 'other',
    label: 'Autres méthodes',
    subtitle: 'PayPal, USSD, Virement bancaire',
    logoText: '•••',
    logoColor: 'rgba(255,255,255,0.06)',
    logoTextColor: Colors.white,
  },
];

const trustBadges = [
  { icon: 'shield' as const, title: 'Paiement sécurisé', subtitle: 'Vos données sont protégées' },
  { icon: 'refresh-cw' as const, title: 'Remboursement garanti', subtitle: '7 jours satisfait ou remboursé' },
  { icon: 'check-circle' as const, title: 'Accès immédiat', subtitle: 'Commencez tout de suite' },
  { icon: 'headphones' as const, title: 'Support 24/7', subtitle: 'Nous sommes là pour vous' },
];

// ============================================
// DÉFINITION DU TYPE POUR LE STEPPER
// ============================================
type StepStatus = 'done' | 'active' | 'pending';

type Step = {
  label: string;
  status: StepStatus;
};

const steps: Step[] = [
  { label: 'Choisir un plan', status: 'done' },
  { label: 'Créer un compte', status: 'done' },
  { label: 'Paiement', status: 'active' },
];

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void;
  onPay?: (methodId: string) => void;
};

// ============================================
// COMPOSANT : STEPPER
// ============================================
function Stepper() {
  return (
    <View style={styles.stepperRow}>
      {steps.map((step, index) => (
        <View key={step.label} style={styles.stepperItem}>
          <View
            style={[
              styles.stepCircle,
              step.status === 'done' && styles.stepCircleDone,
              step.status === 'active' && styles.stepCircleActive,
            ]}
          >
            {step.status === 'done' ? (
              <Feather name="check" size={12} color={Colors.white} />
            ) : (
              <Text style={styles.stepNumber}>{index + 1}</Text>
            )}
          </View>
          <Text
            style={[
              styles.stepLabel,
              (step.status === 'done' || step.status === 'active') && styles.stepLabelActive,
            ]}
          >
            {step.label}
          </Text>
          {index < steps.length - 1 && <View style={styles.stepConnector} />}
        </View>
      ))}
    </View>
  );
}

// ============================================
// COMPOSANT : RÉSUMÉ DE LA COMMANDE
// ============================================
function OrderSummaryCard() {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>{orderData.planName}</Text>
        <Text style={styles.summaryOriginalPrice}>
          {orderData.originalPrice.toLocaleString('fr-FR')} FCFA
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { color: Colors.primary }]}>
          Réduction -{orderData.discountPercent}%
        </Text>
        <Text style={styles.summaryDiscount}>
          -{orderData.discountAmount.toLocaleString('fr-FR')} FCFA
        </Text>
      </View>

      <View style={styles.summaryDivider} />

      <View style={styles.summaryRow}>
        <Text style={styles.summaryTotalLabel}>Total à payer</Text>
        <Text style={styles.summaryTotalValue}>
          {orderData.totalPrice.toLocaleString('fr-FR')} FCFA
        </Text>
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT : MÉTHODE DE PAIEMENT
// ============================================
function PaymentMethodRow({
  method,
  isSelected,
  onSelect,
}: {
  method: PaymentMethod;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <Pressable style={styles.methodRow} onPress={onSelect}>
      <View style={[styles.methodLogo, { backgroundColor: method.logoColor }]}>
        <Text style={[styles.methodLogoText, { color: method.logoTextColor || Colors.white }]}>
          {method.logoText}
        </Text>
      </View>
      <View style={styles.methodInfo}>
        <Text style={styles.methodLabel}>{method.label}</Text>
        <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
      </View>
      <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
        {isSelected && <View style={styles.radioInner} />}
      </View>
    </Pressable>
  );
}

// ============================================
// COMPOSANT : BADGE DE CONFIANCE
// ============================================
function TrustBadgeItem({ icon, title, subtitle }: (typeof trustBadges)[number]) {
  return (
    <View style={styles.trustBadge}>
      <Feather name={icon} size={18} color={Colors.primary} />
      <Text style={styles.trustBadgeTitle}>{title}</Text>
      <Text style={styles.trustBadgeSubtitle}>{subtitle}</Text>
    </View>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function PaymentMethodScreen({ onBack, onPay }: Props) {
  const [selectedMethodId, setSelectedMethodId] = useState('mtn');
  const [promoCode, setPromoCode] = useState('');
  const [showPromoInput, setShowPromoInput] = useState(false);

  return (
    <View style={styles.container}>
      {/* ==========================================
      EN-TÊTE
      ========================================== */}
      <View style={styles.header}>
        <Pressable style={styles.headerButton} onPress={onBack}>
          <Feather name="chevron-left" size={22} color={Colors.white} />
        </Pressable>
        <Text style={styles.headerTitle}>Paiement sécurisé</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        STEPPER
        ========================================== */}
        <Stepper />

        {/* ==========================================
        CARTE DU PLAN
        ========================================== */}
        <View style={styles.planCard}>
          <View style={styles.planIcon}>
            <Feather name="award" size={22} color={Colors.primary} />
          </View>
          <View style={styles.planInfo}>
            <Text style={styles.planLabel}>
              Plan <Text style={{ color: Colors.primary }}>Premium</Text>
            </Text>
            <Text style={styles.planDescription}>
              Accès complet à tous les cours, certificats et contenus exclusifs.
            </Text>
            <View style={styles.planChip}>
              <Text style={styles.planChipText}>Facturation annuelle</Text>
            </View>
          </View>
          <View style={styles.planPriceBlock}>
            <Text style={styles.planPrice}>
              {orderData.totalPrice.toLocaleString('fr-FR')} FCFA
            </Text>
            <Text style={styles.planPricePeriod}>/ an</Text>
            <Text style={styles.planOriginalPriceSmall}>
              {orderData.originalPrice.toLocaleString('fr-FR')} FCFA
            </Text>
          </View>
        </View>

        {/* ==========================================
        RÉSUMÉ DE LA COMMANDE
        ========================================== */}
        <Text style={styles.sectionTitle}>Récapitulatif de la commande</Text>
        <OrderSummaryCard />

        {/* ==========================================
        PAIEMENT SÉCURISÉ
        ========================================== */}
        <View style={styles.secureRow}>
          <Feather name="shield" size={14} color={Colors.primary} />
          <Text style={styles.secureText}>Paiement 100% sécurisé</Text>
        </View>

        {/* ==========================================
        MÉTHODES DE PAIEMENT
        ========================================== */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>
          Choisissez votre méthode de paiement
        </Text>
        <View style={styles.methodsList}>
          {paymentMethods.map((method) => (
            <PaymentMethodRow
              key={method.id}
              method={method}
              isSelected={selectedMethodId === method.id}
              onSelect={() => setSelectedMethodId(method.id)}
            />
          ))}
        </View>

        {/* ==========================================
        CODE PROMO
        ========================================== */}
        <Pressable
          style={styles.promoRow}
          onPress={() => setShowPromoInput((prev) => !prev)}
        >
          <View style={styles.promoIcon}>
            <Feather name="percent" size={16} color={Colors.primary} />
          </View>
          <View style={styles.promoInfo}>
            <Text style={styles.promoTitle}>Vous avez un code promo ?</Text>
            {showPromoInput ? (
              <TextInput
                style={styles.promoInput}
                placeholder="Entrez votre code"
                placeholderTextColor={Colors.textSecondary}
                value={promoCode}
                onChangeText={setPromoCode}
                autoCapitalize="characters"
              />
            ) : (
              <Text style={styles.promoSubtitle}>Entrez votre code</Text>
            )}
          </View>
          <Feather
            name={showPromoInput ? 'chevron-down' : 'chevron-right'}
            size={18}
            color={Colors.textSecondary}
          />
        </Pressable>

        {/* ==========================================
        BADGES DE CONFIANCE
        ========================================== */}
        <View style={styles.trustGrid}>
          {trustBadges.map((badge) => (
            <TrustBadgeItem key={badge.title} {...badge} />
          ))}
        </View>
      </ScrollView>

      {/* ==========================================
      BARRE D'ACTION FIXE EN BAS
      ========================================== */}
      <View style={styles.bottomBar}>
        <Pressable style={styles.payButton} onPress={() => onPay?.(selectedMethodId)}>
          <Feather name="lock" size={16} color={Colors.white} />
          <Text style={styles.payButtonText}>
            Payer {orderData.totalPrice.toLocaleString('fr-FR')} FCFA
          </Text>
        </Pressable>
        <View style={styles.encryptedRow}>
          <Feather name="lock" size={11} color={Colors.textSecondary} />
          <Text style={styles.encryptedText}>
            Vos informations sont cryptées et sécurisées
          </Text>
        </View>
      </View>
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background 
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  headerButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { 
    color: Colors.white, 
    fontSize: 17, 
    fontWeight: '700' 
  },

  scrollContent: { 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },

  stepperRow: { 
    flexDirection: 'row', 
    marginBottom: 24 
  },
  stepperItem: { 
    flex: 1, 
    alignItems: 'center', 
    position: 'relative' 
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    zIndex: 2,
  },
  stepCircleDone: { 
    backgroundColor: Colors.primary, 
    borderColor: Colors.primary 
  },
  stepCircleActive: { 
    borderColor: Colors.primary 
  },
  stepNumber: { 
    color: Colors.textSecondary, 
    fontSize: 12, 
    fontWeight: '700' 
  },
  stepLabel: { 
    color: Colors.textSecondary, 
    fontSize: 10, 
    marginTop: 6, 
    textAlign: 'center' 
  },
  stepLabelActive: { 
    color: Colors.white 
  },
  stepConnector: {
    position: 'absolute',
    top: 13,
    right: -50,
    width: 100,
    height: 1.5,
    backgroundColor: Colors.primary,
    zIndex: 1,
  },

  planCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 14,
    gap: 12,
    marginBottom: 20,
  },
  planIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  planInfo: { 
    flex: 1 
  },
  planLabel: { 
    color: Colors.white, 
    fontSize: 15, 
    fontWeight: '800', 
    marginBottom: 4 
  },
  planDescription: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    lineHeight: 15, 
    marginBottom: 8 
  },
  planChip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  planChipText: { 
    color: Colors.textSecondary, 
    fontSize: 10, 
    fontWeight: '600' 
  },
  planPriceBlock: { 
    alignItems: 'flex-end' 
  },
  planPrice: { 
    color: Colors.primary, 
    fontSize: 15, 
    fontWeight: '800' 
  },
  planPricePeriod: { 
    color: Colors.textSecondary, 
    fontSize: 10 
  },
  planOriginalPriceSmall: {
    color: Colors.textSecondary,
    fontSize: 10,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },

  sectionTitle: { 
    color: Colors.white, 
    fontSize: 16, 
    fontWeight: '700', 
    marginBottom: 12 
  },

  summaryCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  summaryRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  summaryLabel: { 
    color: Colors.white, 
    fontSize: 13 
  },
  summaryOriginalPrice: {
    color: Colors.textSecondary,
    fontSize: 13,
    textDecorationLine: 'line-through',
  },
  summaryDiscount: { 
    color: Colors.primary, 
    fontSize: 13, 
    fontWeight: '600' 
  },
  summaryDivider: { 
    height: 1, 
    backgroundColor: 'rgba(255,255,255,0.08)', 
    marginVertical: 4 
  },
  summaryTotalLabel: { 
    color: Colors.white, 
    fontSize: 15, 
    fontWeight: '700' 
  },
  summaryTotalValue: { 
    color: Colors.primary, 
    fontSize: 18, 
    fontWeight: '800' 
  },

  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
  },
  secureText: { 
    color: Colors.primary, 
    fontSize: 12, 
    fontWeight: '600' 
  },

  methodsList: { 
    gap: 10 
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 14,
    padding: 12,
  },
  methodLogo: {
    width: 44,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodLogoText: { 
    fontSize: 10, 
    fontWeight: '800' 
  },
  methodInfo: { 
    flex: 1 
  },
  methodLabel: { 
    color: Colors.white, 
    fontSize: 14, 
    fontWeight: '700' 
  },
  methodSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    marginTop: 2 
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: { 
    borderColor: Colors.primary 
  },
  radioInner: { 
    width: 11, 
    height: 11, 
    borderRadius: 6, 
    backgroundColor: Colors.primary 
  },

  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 14,
    padding: 14,
    marginTop: 20,
  },
  promoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promoInfo: { 
    flex: 1 
  },
  promoTitle: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700' 
  },
  promoSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 12, 
    marginTop: 2 
  },
  promoInput: {
    color: Colors.white,
    fontSize: 13,
    marginTop: 4,
    paddingVertical: 2,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },

  trustGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  trustBadge: {
    width: '47%',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  trustBadgeTitle: { 
    color: Colors.white, 
    fontSize: 12, 
    fontWeight: '700' 
  },
  trustBadgeSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 10, 
    lineHeight: 13 
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    gap: 10,
  },
  payButton: {
    backgroundColor: Colors.primary,
    height: 54,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  payButtonText: { 
    color: Colors.white, 
    fontSize: 16, 
    fontWeight: '700' 
  },
  encryptedRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 6 
  },
  encryptedText: { 
    color: Colors.textSecondary, 
    fontSize: 11 
  },
});