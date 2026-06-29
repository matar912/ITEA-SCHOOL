// screens/home/profil/notifications.tsx
// ============================================
// PAGE NOTIFICATIONS
// ============================================
// Affiche :
// - En-tête avec bouton retour, titre et "Tout marquer comme lu"
// - Filtres catégories (Toutes, Cours, Abonnement, Système)
// - Liste des notifications groupées par date
// - Navigation bas avec BottomNavigation
// ============================================

import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// TYPES
// ============================================
type NotifCategory = 'Toutes' | 'Cours' | 'Abonnement' | 'Système';

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  isUnread: boolean;
  tag?: string;
  iconBg: string;
  iconColor: string;
  iconName: React.ComponentProps<typeof Feather>['name'];
};

type NotifGroup = {
  label: string;
  items: Notification[];
};

// ============================================
// DONNÉES
// ============================================
const categories: { id: NotifCategory; count: number }[] = [
  { id: 'Toutes', count: 12 },
  { id: 'Cours', count: 5 },
  { id: 'Abonnement', count: 2 },
  { id: 'Système', count: 5 },
];

const groups: NotifGroup[] = [
  {
    label: "Aujourd'hui",
    items: [
      {
        id: '1',
        title: 'Nouveau cours disponible !',
        message: '"React.js Avancé : Optimisation des performances" est maintenant disponible.',
        time: '10:30',
        isUnread: true,
        tag: 'Nouveau',
        iconBg: 'rgba(34,197,94,0.15)',
        iconColor: Colors.primary,
        iconName: 'download',
      },
      {
        id: '2',
        title: 'Félicitations !',
        message: 'Vous avez complété la série "JavaScript Moderne" et obtenu votre certificat.',
        time: '09:15',
        isUnread: true,
        iconBg: 'rgba(168,85,247,0.15)',
        iconColor: '#A855F7',
        iconName: 'award',
      },
      {
        id: '3',
        title: "Rappel d'apprentissage",
        message: 'Continuez votre leçon "Fonctions avancées" où vous vous êtes arrêté.',
        time: '08:00',
        isUnread: true,
        iconBg: 'rgba(234,179,8,0.15)',
        iconColor: '#EAB308',
        iconName: 'star',
      },
    ],
  },
  {
    label: 'Hier',
    items: [
      {
        id: '4',
        title: 'Paiement réussi',
        message: 'Votre abonnement Premium a été renouvelé avec succès.',
        time: 'Hier, 16:45',
        isUnread: false,
        iconBg: 'rgba(59,130,246,0.15)',
        iconColor: '#3B82F6',
        iconName: 'credit-card',
      },
      {
        id: '5',
        title: 'Offre spéciale',
        message: "Profitez de -30% sur tous les parcours jusqu'à dimanche !",
        time: 'Hier, 12:20',
        isUnread: false,
        iconBg: 'rgba(34,197,94,0.15)',
        iconColor: Colors.primary,
        iconName: 'gift',
      },
      {
        id: '6',
        title: 'Nouveau parcours recommandé',
        message: 'Découvrez le parcours "Devenir développeur Fullstack" adapté à votre niveau.',
        time: 'Hier, 09:10',
        isUnread: false,
        iconBg: 'rgba(168,85,247,0.15)',
        iconColor: '#A855F7',
        iconName: 'book-open',
      },
    ],
  },
  {
    label: 'Cette semaine',
    items: [
      {
        id: '7',
        title: "Réponse de l'équipe",
        message: "Votre demande a reçu une réponse. Nous sommes là pour vous aider !",
        time: 'Mar, 18:30',
        isUnread: false,
        iconBg: 'rgba(234,179,8,0.15)',
        iconColor: '#EAB308',
        iconName: 'message-circle',
      },
      {
        id: '8',
        title: 'Sécurité',
        message: 'Une nouvelle connexion a été détectée sur un nouvel appareil.',
        time: 'Lun, 14:22',
        isUnread: false,
        iconBg: 'rgba(59,130,246,0.15)',
        iconColor: '#3B82F6',
        iconName: 'shield',
      },
    ],
  },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onMarkAllRead?: () => void;
  onNotifPress?: (id: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
};

// ============================================
// COMPOSANT : CARTE NOTIFICATION
// ============================================
function NotifCard({
  notif,
  onPress,
}: {
  notif: Notification;
  onPress?: () => void;
}) {
  return (
    <Pressable style={styles.notifCard} onPress={onPress}>
      <View style={[styles.notifIcon, { backgroundColor: notif.iconBg }]}>
        <Feather name={notif.iconName} size={20} color={notif.iconColor} />
      </View>
      <View style={styles.notifContent}>
        <View style={styles.notifTopRow}>
          <Text style={styles.notifTitle}>{notif.title}</Text>
          <Text style={styles.notifTime}>{notif.time}</Text>
        </View>
        <Text style={styles.notifMessage}>{notif.message}</Text>
        {notif.tag && (
          <View style={styles.notifTag}>
            <Text style={styles.notifTagText}>{notif.tag}</Text>
          </View>
        )}
      </View>
      {notif.isUnread && <View style={styles.unreadDot} />}
    </Pressable>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function NotificationsScreen({
  onBack,
  onMarkAllRead,
  onNotifPress,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<NotifCategory>('Toutes');
  const [activeNav, setActiveNav] = useState<TabId>('profile');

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
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        EN-TÊTE AVEC RETOUR
        ========================================== */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable style={styles.backButton} onPress={onBack}>
              <Feather name="chevron-left" size={24} color={Colors.white} />
            </Pressable>
            <View>
              <Text style={styles.headerTitle}>Notifications</Text>
              <Text style={styles.headerSub}>Restez informé de tout ce qui compte</Text>
            </View>
          </View>
          <Pressable style={styles.markAllBtn} onPress={onMarkAllRead}>
            <Feather name="check-circle" size={14} color={Colors.primary} />
            <Text style={styles.markAllText}>Tout marquer comme lu</Text>
          </Pressable>
        </View>

        {/* ==========================================
        FILTRES CATÉGORIES
        ========================================== */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <Pressable
                key={cat.id}
                style={[styles.categoryChip, isActive && styles.categoryChipActive]}
                onPress={() => setActiveCategory(cat.id)}
              >
                {cat.id === 'Toutes' && (
                  <Feather
                    name="bell"
                    size={13}
                    color={isActive ? Colors.white : Colors.textSecondary}
                  />
                )}
                {cat.id === 'Cours' && (
                  <Feather
                    name="book-open"
                    size={13}
                    color={isActive ? Colors.white : Colors.textSecondary}
                  />
                )}
                {cat.id === 'Abonnement' && (
                  <Feather
                    name="credit-card"
                    size={13}
                    color={isActive ? Colors.white : Colors.textSecondary}
                  />
                )}
                {cat.id === 'Système' && (
                  <Feather
                    name="settings"
                    size={13}
                    color={isActive ? Colors.white : Colors.textSecondary}
                  />
                )}
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
                  {cat.id}
                </Text>
                <View style={[styles.categoryBadge, isActive && styles.categoryBadgeActive]}>
                  <Text style={[styles.categoryBadgeText, isActive && styles.categoryBadgeTextActive]}>
                    {cat.count}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* ==========================================
        LISTE DES NOTIFICATIONS
        ========================================== */}
        {groups.map((group) => (
          <View key={group.label}>
            <Text style={styles.groupLabel}>{group.label}</Text>
            {group.items.map((notif) => (
              <NotifCard
                key={notif.id}
                notif={notif}
                onPress={() => onNotifPress?.(notif.id)}
              />
            ))}
          </View>
        ))}

        {/* ==========================================
        FIN DE LISTE
        ========================================== */}
        <View style={styles.endSection}>
          <View style={styles.endIllustration}>
            <Text style={{ fontSize: 36 }}>🚀</Text>
          </View>
          <Text style={styles.endTitle}>C'est tout pour le moment</Text>
          <Text style={styles.endSub}>
            Nous vous informerons dès qu'il y aura du nouveau.
          </Text>
        </View>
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
    backgroundColor: Colors.background 
  },

  scrollContent: { 
    paddingHorizontal: 20, 
    paddingTop: 56, 
    paddingBottom: 20 
  },

  // ==========================================
  // EN-TÊTE AVEC RETOUR
  // ==========================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { 
    color: Colors.white, 
    fontSize: 24, 
    fontWeight: '900' 
  },
  headerSub: { 
    color: Colors.textSecondary, 
    fontSize: 13, 
    marginTop: 2 
  },
  markAllBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 5, 
    marginTop: 8 
  },
  markAllText: { 
    color: Colors.primary, 
    fontSize: 11, 
    fontWeight: '600' 
  },

  // ==========================================
  // FILTRES CATÉGORIES
  // ==========================================
  categoriesRow: { 
    gap: 8, 
    paddingBottom: 16 
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: { 
    color: Colors.textSecondary, 
    fontSize: 13, 
    fontWeight: '600' 
  },
  categoryTextActive: { 
    color: Colors.white 
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
    minWidth: 20,
    alignItems: 'center',
  },
  categoryBadgeActive: { 
    backgroundColor: 'rgba(255,255,255,0.25)' 
  },
  categoryBadgeText: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    fontWeight: '700' 
  },
  categoryBadgeTextActive: { 
    color: Colors.white 
  },

  // ==========================================
  // LISTE NOTIFICATIONS
  // ==========================================
  groupLabel: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 10,
  },

  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    position: 'relative',
  },
  notifIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  notifContent: { 
    flex: 1 
  },
  notifTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
    gap: 8,
  },
  notifTitle: { 
    color: Colors.white, 
    fontSize: 14, 
    fontWeight: '700', 
    flex: 1 
  },
  notifTime: { 
    color: Colors.textSecondary, 
    fontSize: 11, 
    flexShrink: 0 
  },
  notifMessage: { 
    color: Colors.textSecondary, 
    fontSize: 12, 
    lineHeight: 17 
  },
  notifTag: {
    alignSelf: 'flex-start',
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  notifTagText: { 
    color: Colors.primary, 
    fontSize: 10, 
    fontWeight: '700' 
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    position: 'absolute',
    bottom: 14,
    right: 14,
  },

  // ==========================================
  // FIN DE LISTE
  // ==========================================
  endSection: {
    alignItems: 'center',
    paddingVertical: 30,
    gap: 8,
  },
  endIllustration: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  endTitle: { 
    color: Colors.white, 
    fontSize: 15, 
    fontWeight: '700' 
  },
  endSub: { 
    color: Colors.textSecondary, 
    fontSize: 12, 
    textAlign: 'center' 
  },
});