// screens/home/profil/premium.tsx
// ============================================
// PAGE PREMIUM
// ============================================
// Affiche :
// - En-tête avec retour et titre
// - Bandeau héro avec statistiques de confiance
// - Sélecteur de plan (Mensuel/Annuel)
// - Cartes des plans (Basique, Premium, Premium Plus)
// - Tableau comparatif des fonctionnalités
// - Garantie satisfait ou remboursé
// - Barre d'action fixe en bas avec paiement sécurisé
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';

// ============================================
// DONNÉES STATIQUES
// ============================================

type BillingCycle = 'monthly' | 'annual';

type Plan = {
  id: 'basic' | 'premium' | 'premiumPlus';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  highlighted?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basique',
    tagline: 'Accès limité',
    monthlyPrice: 2900,
    annualPrice: 2900,
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Meilleur rapport qualité/prix',
    monthlyPrice: 7080,
    annualPrice: 5900,
    highlighted: true,
    badge: '🔥 Le plus populaire',
  },
  {
    id: 'premiumPlus',
    name: 'Premium Plus',
    tagline: 'Pour les passionnés',
    monthlyPrice: 11880,
    annualPrice: 9900,
  },
];

type FeatureRow = {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  basic: string;
  premium: string;
  premiumPlus: string;
};

const featureRows: FeatureRow[] = [
  { icon: 'volume-2', label: 'Accès à tous les cours', basic: 'Limité', premium: '✓', premiumPlus: '✓' },
  { icon: 'award', label: 'Certificats de réussite', basic: '—', premium: '✓', premiumPlus: '✓' },
  { icon: 'briefcase', label: 'Contenus exclusifs', basic: '—', premium: '✓', premiumPlus: '✓' },
  { icon: 'download', label: 'Téléchargement hors ligne', basic: '—', premium: '5 cours', premiumPlus: 'Illimité' },
  { icon: 'video', label: 'Sessions en direct', basic: '—', premium: '✓', premiumPlus: 'Prioritaire' },
  { icon: 'help-circle', label: 'Support prioritaire', basic: '—', premium: 'Standard', premiumPlus: 'Prioritaire' },
];

const paymentMethods = [
  { label: 'VISA', color: '#1A1F71' },
  { label: 'MC', color: '#EB001B' },
  { label: 'MTN', color: '#FFCC08', textColor: '#000' },
  { label: 'Orange', color: '#FF6600' },
  { label: 'Moov', color: '#0072CE' },
  { label: '+ Plus', color: 'rgba(255,255,255,0.06)' },
];

const trustAvatarColors = ['#22C55E', '#3B82F6', '#A855F7', '#F59E0B'];

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void;
  onContinue?: (planId: Plan['id'], billingCycle: BillingCycle) => void;
  onLearnMore?: () => void;
};

// ============================================
// COMPOSANT : BOUTON DE BASCULE MENSUEL/ANNUEL
// ============================================
function BillingToggle({
  value,
  onChange,
}: {
  value: BillingCycle;
  onChange: (v: BillingCycle) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <Pressable
        style={[styles.toggleOption, value === 'monthly' && styles.toggleOptionActive]}
        onPress={() => onChange('monthly')}
      >
        <Text style={[styles.toggleText, value === 'monthly' && styles.toggleTextActive]}>
          Mensuel
        </Text>
      </Pressable>
      <Pressable
        style={[styles.toggleOption, value === 'annual' && styles.toggleOptionActive]}
        onPress={() => onChange('annual')}
      >
        <Text style={[styles.toggleText, value === 'annual' && styles.toggleTextActive]}>
          Annuel
        </Text>
      </Pressable>
      <View style={styles.discountBadge}>
        <Text style={styles.discountBadgeText}>-17%</Text>
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT : CARTE DE PLAN
// ============================================
function PlanCard({
  plan,
  billingCycle,
  isSelected,
  onSelect,
}: {
  plan: Plan;
  billingCycle: BillingCycle;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
  const hasDiscount = billingCycle === 'annual' && plan.annualPrice < plan.monthlyPrice;
  const yearlySavings = (plan.monthlyPrice - plan.annualPrice) * 12;

  return (
    <View style={[styles.planCard, plan.highlighted && styles.planCardHighlighted]}>
      {plan.badge && (
        <View style={styles.planBadge}>
          <Text style={styles.planBadgeText}>{plan.badge}</Text>
        </View>
      )}

      <Text style={styles.planName}>{plan.name}</Text>
      <Text style={styles.planTagline}>{plan.tagline}</Text>

      <View style={styles.planPriceRow}>
        <Text style={styles.planPrice}>{price.toLocaleString('fr-FR')} FCFA</Text>
      </View>
      {hasDiscount && (
        <Text style={styles.planOriginalPrice}>
          {plan.monthlyPrice.toLocaleString('fr-FR')} FCFA
        </Text>
      )}
      <Text style={styles.planPeriod}>/ mois</Text>

      <Pressable
        style={[styles.planButton, plan.highlighted && styles.planButtonHighlighted]}
        onPress={onSelect}
      >
        <Text
          style={[
            styles.planButtonText,
            plan.highlighted && styles.planButtonTextHighlighted,
          ]}
        >
          Choisir
        </Text>
      </Pressable>

      {hasDiscount && plan.highlighted && (
        <View style={styles.savingsRow}>
          <Feather name="check-circle" size={12} color={Colors.primary} />
          <Text style={styles.savingsText}>
            Économisez {yearlySavings.toLocaleString('fr-FR')} FCFA/an
          </Text>
        </View>
      )}
    </View>
  );
}

// ============================================
// COMPOSANT : TABLEAU COMPARATIF
// ============================================
function FeatureComparisonTable() {
  return (
    <View style={styles.tableCard}>
      <Text style={styles.tableTitle}>Tout ce que vous obtenez avec Premium</Text>

      <View style={styles.tableHeaderRow}>
        <View style={{ flex: 1.6 }} />
        <Text style={styles.tableHeaderCell}>Basique</Text>
        <Text style={[styles.tableHeaderCell, { color: Colors.primary }]}>Premium</Text>
        <Text style={[styles.tableHeaderCell, { color: '#A855F7' }]}>Premium{'\n'}Plus</Text>
      </View>

      {featureRows.map((row) => (
        <View key={row.label} style={styles.tableRow}>
          <View style={styles.tableLabelCell}>
            <Feather name={row.icon} size={14} color={Colors.primary} />
            <Text style={styles.tableLabelText}>{row.label}</Text>
          </View>
          <Text style={styles.tableValueCell}>{row.basic}</Text>
          <Text style={[styles.tableValueCell, { color: Colors.primary }]}>{row.premium}</Text>
          <Text style={[styles.tableValueCell, { color: '#A855F7' }]}>{row.premiumPlus}</Text>
        </View>
      ))}
    </View>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function PremiumScreen({ onBack, onContinue, onLearnMore }: Props) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [selectedPlanId, setSelectedPlanId] = useState<Plan['id']>('premium');

  return (
    <View style={styles.container}>
      {/* ==========================================
      EN-TÊTE
      ========================================== */}
      <View style={styles.header}>
        <Pressable style={styles.headerButton} onPress={onBack}>
          <Feather name="chevron-left" size={22} color={Colors.white} />
        </Pressable>
        <Text style={styles.headerTitle}>Passer à Premium</Text>
        <View style={styles.headerButton}>
          <Feather name="shield" size={18} color={Colors.primary} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        BANDEAU HÉRO
        ========================================== */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Débloquez tout le potentiel{'\n'}de{' '}
            <Text style={{ color: Colors.primary }}>iTEA School</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Accédez à tous les cours, certificats et contenus exclusifs.
          </Text>

          <View style={styles.trustRow}>
            <View style={styles.avatarStack}>
              {trustAvatarColors.map((color, index) => (
                <View
                  key={color}
                  style={[
                    styles.avatarCircle,
                    { backgroundColor: color, marginLeft: index === 0 ? 0 : -10 },
                  ]}
                />
              ))}
              <View style={[styles.avatarCircle, styles.avatarCountCircle, { marginLeft: -10 }]}>
                <Text style={styles.avatarCountText}>+25K</Text>
              </View>
            </View>
            <Text style={styles.trustText}>
              Plus de 25 000 apprenants nous font confiance
            </Text>
          </View>
        </View>

        {/* ==========================================
        SÉLECTEUR DE PLAN
        ========================================== */}
        <View style={styles.planSelectorHeader}>
          <Text style={styles.sectionTitle}>Choisissez votre plan</Text>
          <BillingToggle value={billingCycle} onChange={setBillingCycle} />
        </View>

        <View style={styles.plansRow}>
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
              isSelected={selectedPlanId === plan.id}
              onSelect={() => setSelectedPlanId(plan.id)}
            />
          ))}
        </View>

        {/* ==========================================
        TABLEAU COMPARATIF
        ========================================== */}
        <FeatureComparisonTable />

        {/* ==========================================
        GARANTIE
        ========================================== */}
        <View style={styles.guaranteeCard}>
          <View style={styles.guaranteeIcon}>
            <Feather name="shield" size={18} color={Colors.primary} />
          </View>
          <View style={styles.guaranteeTextBlock}>
            <Text style={styles.guaranteeTitle}>Garantie satisfait ou remboursé 7 jours</Text>
            <Text style={styles.guaranteeSubtitle}>
              Essayez Premium sans risque. Annulez à tout moment si vous n'êtes
              pas satisfait.
            </Text>
          </View>
          <Pressable onPress={onLearnMore}>
            <Text style={styles.guaranteeLink}>En savoir plus ›</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* ==========================================
      BARRE D'ACTION FIXE EN BAS
      ========================================== */}
      <View style={styles.bottomBar}>
        <Pressable
          style={styles.ctaButton}
          onPress={() => {
            console.log('🟢 Bouton "Continuer et passer à Premium" cliqué !');
            console.log(`📊 Plan: ${selectedPlanId}, Cycle: ${billingCycle}`);
            if (onContinue) {
              onContinue(selectedPlanId, billingCycle);
            } else {
              console.warn('⚠️ onContinue n\'est pas défini !');
            }
          }}
        >
          <Text style={styles.ctaButtonText}>Continuer et passer à Premium</Text>
          <Feather name="chevron-right" size={18} color={Colors.white} />
        </Pressable>

        <View style={styles.secureRow}>
          <Feather name="lock" size={12} color={Colors.textSecondary} />
          <Text style={styles.secureText}>Paiement 100% sécurisé</Text>
        </View>

        <View style={styles.paymentLogosRow}>
          {paymentMethods.map((method) => (
            <View key={method.label} style={[styles.paymentLogo, { backgroundColor: method.color }]}>
              <Text
                style={[
                  styles.paymentLogoText,
                  method.textColor ? { color: method.textColor } : null,
                ]}
              >
                {method.label}
              </Text>
            </View>
          ))}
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
    paddingBottom: 12,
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

  heroCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  heroTitle: { 
    color: Colors.white, 
    fontSize: 24, 
    fontWeight: '800', 
    lineHeight: 30, 
    marginBottom: 8 
  },
  heroSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 13, 
    marginBottom: 16, 
    lineHeight: 18 
  },
  trustRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
  },
  avatarStack: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.04)',
  },
  avatarCountCircle: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCountText: { 
    color: Colors.white, 
    fontSize: 10, 
    fontWeight: '700' 
  },
  trustText: { 
    flex: 1, 
    color: Colors.textSecondary, 
    fontSize: 12, 
    lineHeight: 16 
  },

  planSelectorHeader: { 
    marginBottom: 16 
  },
  sectionTitle: { 
    color: Colors.white, 
    fontSize: 17, 
    fontWeight: '700', 
    marginBottom: 12 
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
    padding: 4,
    alignSelf: 'flex-start',
    gap: 4,
  },
  toggleOption: { 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 10 
  },
  toggleOptionActive: { 
    backgroundColor: Colors.primary 
  },
  toggleText: { 
    color: Colors.textSecondary, 
    fontSize: 13, 
    fontWeight: '600' 
  },
  toggleTextActive: { 
    color: Colors.white 
  },
  discountBadge: {
    backgroundColor: '#FBBF24',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginLeft: 6,
  },
  discountBadgeText: { 
    color: '#1A1400', 
    fontSize: 11, 
    fontWeight: '800' 
  },

  plansRow: { 
    flexDirection: 'row', 
    gap: 10, 
    marginBottom: 24 
  },
  planCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  planCardHighlighted: { 
    borderColor: Colors.primary, 
    borderWidth: 2 
  },
  planBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: Colors.background,
    paddingHorizontal: 8,
  },
  planBadgeText: { 
    color: Colors.primary, 
    fontSize: 10, 
    fontWeight: '700' 
  },
  planName: { 
    color: Colors.white, 
    fontSize: 15, 
    fontWeight: '800', 
    marginTop: 8 
  },
  planTagline: { 
    color: Colors.textSecondary, 
    fontSize: 10, 
    textAlign: 'center', 
    marginVertical: 6, 
    height: 26 
  },
  planPriceRow: { 
    flexDirection: 'row', 
    alignItems: 'baseline' 
  },
  planPrice: { 
    color: Colors.primary, 
    fontSize: 18, 
    fontWeight: '800' 
  },
  planOriginalPrice: {
    color: Colors.textSecondary,
    fontSize: 11,
    textDecorationLine: 'line-through',
  },
  planPeriod: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    marginBottom: 10 
  },
  planButton: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: 'center',
  },
  planButtonHighlighted: { 
    backgroundColor: Colors.primary 
  },
  planButtonText: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700' 
  },
  planButtonTextHighlighted: { 
    color: Colors.white 
  },
  savingsRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    marginTop: 8 
  },
  savingsText: { 
    color: Colors.primary, 
    fontSize: 9, 
    fontWeight: '600' 
  },

  tableCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  tableTitle: { 
    color: Colors.white, 
    fontSize: 16, 
    fontWeight: '700', 
    marginBottom: 16 
  },
  tableHeaderRow: { 
    flexDirection: 'row', 
    marginBottom: 12 
  },
  tableHeaderCell: { 
    flex: 1, 
    color: Colors.textSecondary, 
    fontSize: 11, 
    fontWeight: '700', 
    textAlign: 'center' 
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
  tableLabelCell: { 
    flex: 1.6, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8 
  },
  tableLabelText: { 
    color: Colors.white, 
    fontSize: 12, 
    flex: 1 
  },
  tableValueCell: { 
    flex: 1, 
    color: Colors.textSecondary, 
    fontSize: 12, 
    textAlign: 'center' 
  },

  guaranteeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  guaranteeTextBlock: { 
    flex: 1 
  },
  guaranteeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guaranteeTitle: { 
    color: Colors.white, 
    fontSize: 13, 
    fontWeight: '700', 
    marginBottom: 4 
  },
  guaranteeSubtitle: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    lineHeight: 15 
  },
  guaranteeLink: { 
    color: Colors.primary, 
    fontSize: 12, 
    fontWeight: '700' 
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
  ctaButton: {
    backgroundColor: Colors.primary,
    height: 54,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaButtonText: { 
    color: Colors.white, 
    fontSize: 15, 
    fontWeight: '700' 
  },
  secureRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 6 
  },
  secureText: { 
    color: Colors.textSecondary, 
    fontSize: 12 
  },
  paymentLogosRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    gap: 8 
  },
  paymentLogo: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  paymentLogoText: { 
    color: Colors.white, 
    fontSize: 10, 
    fontWeight: '800' 
  },
});