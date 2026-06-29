// App.tsx
// ============================================
// POINT D'ENTRÉE PRINCIPAL DE L'APPLICATION
// ============================================
// Gère la navigation entre toutes les pages de l'application.
// Gère l'état Premium localement avec AsyncStorage.
// ============================================

import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from './styles/themes';

// ============================================
// IMPORTS DES ÉCRANS
// ============================================

// ---------- Écrans d'authentification et d'onboarding ----------
import SplashScreen from './screens/splashscreen-onboarding/splashscreen';
import OnboardingScreen from './screens/splashscreen-onboarding/onboarding';
import InscriptionScreen from './screens/auth/inscription';
import ConnexionScreen from './screens/auth/connexion';

// ---------- Écrans principaux de l'application ----------
import AccueilScreen from './screens/home/accueil/accueil';
import AccueilPremiumScreen from './screens/home/accueil/accueil-premium';
import MesCoursScreen from './screens/home/mes_cours/mes_cours';
import TelechargementsScreen from './screens/home/mes_cours/telechargements';
import ProfilScreen from './screens/home/profil/p_profil';
import MonActiviteScreen from './screens/home/profil/mon_activite';
import ExplorerScreen from './screens/home/explorer/explorer';
import RechercheScreen from './screens/home/explorer/recherche';
import FavorisScreen from './screens/home/favoris/favoris';
import CertificatsScreen from './screens/home/profil/mes_certificats';
import NotificationsScreen from './screens/home/profil/notifications';
import PremiumScreen from './screens/home/profil/premium';
import PaymentMethodScreen from './screens/home/profil/paiement-premium';
import PaymentSuccessScreen from './screens/home/profil/premium-succes';

// ---------- Écrans de paramètres ----------
import ParametresScreen from './screens/home/profil/parametres';
import AideSupportScreen from './screens/home/profil/aide_support';
import HistoriquePaiementsScreen from './screens/home/profil/historique_paiement';
import SecuriteConfidentialiteScreen from './screens/home/profil/securite-confidentialite';
import MonAbonnementScreen from './screens/home/profil/mon_abonnement';

// ---------- Écrans de cours ----------
import CourseDetailScreen from './screens/home/cours/courdetail';
import CoursePlayerScreen from './screens/home/cours/courplayer';
import LessonCompleteScreen from './screens/home/mes_cours/lecon-complete';
import SeriesCompleteScreen from './screens/home/mes_cours/serie-complete';
import SeriesOverviewScreen from './screens/home/mes_cours/serie-termine';

// ============================================
// CONSTANTES
// ============================================
const PREMIUM_STORAGE_KEY = '@itea_premium_status';

// ============================================
// DÉFINITION DES TYPES D'ÉCRANS DISPONIBLES
// ============================================
type Screen = 
  | 'splash'
  | 'onboarding'
  | 'connexion'
  | 'inscription'
  | 'home'
  | 'home_premium'
  | 'mes_cours'
  | 'telechargements'
  | 'course_detail'
  | 'course_detail_parcours'
  | 'course_player'
  | 'lesson_complete'
  | 'series_complete'
  | 'series_overview'
  | 'profil'
  | 'explorer'
  | 'recherche'
  | 'favoris'
  | 'certificats'
  | 'notifications'
  | 'mon_activite'
  | 'parametres'
  | 'aide_support'
  | 'historique_paiements'
  | 'securite_confidentialite'
  | 'mon_abonnement'
  | 'premium'
  | 'paiement'
  | 'payment_success';

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function App() {
  // ---------- État pour gérer l'écran actuellement affiché ----------
  const [screen, setScreen] = useState<Screen>('splash');
  
  // ---------- État Premium local ----------
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  // ============================================
  // CHARGEMENT DU STATUT PREMIUM
  // ============================================
  useEffect(() => {
    loadPremiumStatus();
  }, []);

  const loadPremiumStatus = async () => {
    try {
      const stored = await AsyncStorage.getItem(PREMIUM_STORAGE_KEY);
      if (stored !== null) {
        setIsPremium(stored === 'true');
      }
    } catch (error) {
      console.error('Erreur lors du chargement du statut Premium:', error);
    } finally {
      setLoading(false);
    }
  };

  const setPremium = async (value: boolean) => {
    try {
      setIsPremium(value);
      await AsyncStorage.setItem(PREMIUM_STORAGE_KEY, String(value));
      console.log(`💎 Mode Premium: ${value ? 'ACTIVÉ' : 'DÉSACTIVÉ'}`);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du statut Premium:', error);
    }
  };

  const togglePremium = async () => {
    const newValue = !isPremium;
    await setPremium(newValue);
    const targetScreen: Screen = newValue ? 'home_premium' : 'home';
    navigateTo(targetScreen);
  };

  // ============================================
  // GESTION DU SPLASH SCREEN AVEC TIMER
  // ============================================
  useEffect(() => {
    if (screen === 'splash' && !loading) {
      console.log('⏳ Splash screen affiché, chargement en cours...');
      
      const timer = setTimeout(() => {
        console.log('✅ Chargement terminé, passage à l\'onboarding');
        setScreen('onboarding');
      }, 5000);

      return () => {
        clearTimeout(timer);
        console.log('🧹 Timer du splash screen nettoyé');
      };
    }
  }, [screen, loading]);

  // ============================================
  // FONCTION DE NAVIGATION AVEC LOGS
  // ============================================
  const navigateTo = (targetScreen: Screen) => {
    console.log(`🔄 Navigation : ${screen} → ${targetScreen}`);
    setScreen(targetScreen);
  };

  // ============================================
  // RENDU DES ÉCRANS
  // ============================================

  // ---------- 1. ÉCRAN DE CHARGEMENT ----------
  if (screen === 'splash' || loading) {
    console.log('📱 Affichage : Écran de chargement (Splash)');
    return <SplashScreen />;
  }

  // ---------- 2. ÉCRAN D'ONBOARDING ----------
  if (screen === 'onboarding') {
    console.log('📱 Affichage : Écran d\'onboarding');
    return (
      <OnboardingScreen
        onFinish={() => {
          console.log('✅ Onboarding terminé → Inscription');
          navigateTo('inscription');
        }}
        onLogin={() => {
          console.log('🔑 Clic sur "J\'ai déjà un compte" → Connexion');
          navigateTo('connexion');
        }}
      />
    );
  }

  // ---------- 3. ÉCRAN DE CONNEXION ----------
  if (screen === 'connexion') {
    console.log('📱 Affichage : Écran de connexion');
    return (
      <ConnexionScreen
        onLogin={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onRegister={() => navigateTo('inscription')}
        onBack={() => navigateTo('onboarding')}
      />
    );
  }

  // ---------- 4. ÉCRAN D'INSCRIPTION ----------
  if (screen === 'inscription') {
    console.log('📱 Affichage : Écran d\'inscription');
    return (
      <InscriptionScreen
        onLogin={() => navigateTo('connexion')}
        onRegister={() => navigateTo('connexion')}
        onBack={() => navigateTo('onboarding')}
      />
    );
  }

  // ---------- 5. ÉCRAN D'ACCUEIL (Gratuit) ----------
  if (screen === 'home') {
    console.log('📱 Affichage : Écran d\'accueil (Gratuit)');
    return (
      <AccueilScreen
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onNavigateToSearch={() => navigateTo('recherche')}
        onNavigateToCourseDetail={() => navigateTo('course_detail')}
      />
    );
  }

  // ---------- 6. ÉCRAN D'ACCUEIL (Premium) ----------
  if (screen === 'home_premium') {
    console.log('📱 Affichage : Écran d\'accueil (Premium)');
    return (
      <AccueilPremiumScreen
        onNavigateToHome={() => navigateTo('home_premium')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onSearchPress={() => navigateTo('recherche')}
        onCoursePress={(courseId) => {
          console.log(`📖 Cours sélectionné : ${courseId}`);
          navigateTo('course_detail');
        }}
        onNotifPress={() => {
          console.log('🔔 Notifications');
          navigateTo('notifications');
        }}
      />
    );
  }

  // ---------- 7. ÉCRAN "MES COURS" ----------
  if (screen === 'mes_cours') {
    console.log('📱 Affichage : Mes cours');
    return (
      <MesCoursScreen
        onBack={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToTelechargements={() => navigateTo('telechargements')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onNavigateToCoursePlayer={() => navigateTo('course_player')}
      />
    );
  }

  // ---------- 8. ÉCRAN TÉLÉCHARGEMENTS ----------
  if (screen === 'telechargements') {
    console.log('📱 Affichage : Téléchargements');
    return (
      <TelechargementsScreen
        onBack={() => navigateTo('mes_cours')}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
        onSearchPress={() => navigateTo('recherche')}
        onEditPress={() => {
          console.log('✏️ Édition des téléchargements');
        }}
        onSettingsPress={() => {
          console.log('⚙️ Paramètres des téléchargements');
        }}
      />
    );
  }

  // ---------- 9. ÉCRAN NOTIFICATIONS ----------
  if (screen === 'notifications') {
    console.log('📱 Affichage : Notifications');
    return (
      <NotificationsScreen
        onBack={() => {
          console.log('⬅️ Retour → Page précédente');
          navigateTo('profil');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
        onMarkAllRead={() => {
          console.log('✅ Toutes les notifications marquées comme lues');
        }}
        onNotifPress={(id) => {
          console.log(`📬 Notification cliquée : ${id}`);
        }}
      />
    );
  }

  // ---------- 10. ÉCRAN EXPLORER ----------
  if (screen === 'explorer') {
    console.log('📱 Affichage : Explorer');
    return (
      <ExplorerScreen
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onNavigateToSearch={() => navigateTo('recherche')}
        onRecherchePress={() => navigateTo('recherche')}
        onCoursePress={(courseId) => {
          console.log(`📖 Cours sélectionné : ${courseId}`);
          navigateTo('course_detail');
        }}
        onCategoryPress={(categoryId) => {
          console.log(`📂 Catégorie sélectionnée : ${categoryId}`);
        }}
      />
    );
  }

  // ---------- 11. ÉCRAN RECHERCHE ----------
  if (screen === 'recherche') {
    console.log('📱 Affichage : Recherche');
    return (
      <RechercheScreen
        onBack={() => navigateTo('explorer')}
        onSearch={(query) => {
          console.log(`🔍 Recherche : ${query}`);
          navigateTo('explorer');
        }}
        onCoursePress={(courseId) => {
          console.log(`📖 Cours sélectionné : ${courseId}`);
          navigateTo('course_detail');
        }}
        onCategoryPress={(categoryId) => {
          console.log(`📂 Catégorie : ${categoryId}`);
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToNotifications={() => navigateTo('notifications')}
      />
    );
  }

  // ---------- 12. ÉCRAN FAVORIS ----------
  if (screen === 'favoris') {
    console.log('📱 Affichage : Favoris');
    return (
      <FavorisScreen
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onCoursePress={(courseId) => {
          console.log(`📖 Cours favori sélectionné : ${courseId}`);
          navigateTo('course_detail');
        }}
        onUpgradePress={() => {
          console.log('👑 Upgrade vers Premium');
          navigateTo('premium');
        }}
      />
    );
  }

  // ---------- 13. ÉCRAN CERTIFICATS ----------
  if (screen === 'certificats') {
    console.log('📱 Affichage : Mes certificats');
    return (
      <CertificatsScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onUpgradePress={() => {
          console.log('👑 Upgrade vers Premium');
          navigateTo('premium');
        }}
      />
    );
  }

  // ---------- 14. ÉCRAN PREMIUM ----------
  if (screen === 'premium') {
    console.log('📱 Affichage : Premium');
    return (
      <PremiumScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onContinue={(planId, billingCycle) => {
          console.log(`📦 Plan sélectionné : ${planId}, Cycle : ${billingCycle}`);
          console.log('🔄 Redirection vers la page de paiement...');
          navigateTo('paiement');
        }}
        onLearnMore={() => {
          console.log('📖 En savoir plus sur Premium');
        }}
      />
    );
  }

  // ---------- 15. ÉCRAN PAIEMENT ----------
  if (screen === 'paiement') {
    console.log('📱 Affichage : Paiement');
    return (
      <PaymentMethodScreen
        onBack={() => {
          console.log('⬅️ Retour → Premium');
          navigateTo('premium');
        }}
        onPay={async (methodId: string) => {
          console.log(`💳 Paiement avec : ${methodId}`);
          console.log('✅ Paiement réussi → Activation Premium');
          await setPremium(true);
          navigateTo('payment_success');
        }}
      />
    );
  }

  // ---------- 16. ÉCRAN CONFIRMATION PAIEMENT ----------
  if (screen === 'payment_success') {
    console.log('📱 Affichage : Confirmation de paiement');
    return (
      <PaymentSuccessScreen
        onClose={() => {
          console.log('❌ Fermeture → Accueil Premium');
          navigateTo('home_premium');
        }}
        onGoHome={() => {
          console.log('🏠 Retour à l\'accueil → Accueil Premium');
          navigateTo('home_premium');
        }}
        onExploreCourses={() => {
          console.log('🔍 Explorer les cours → Explorer');
          navigateTo('explorer');
        }}
      />
    );
  }

  // ---------- 17. ÉCRAN DE DÉTAIL D'UN COURS ----------
  if (screen === 'course_detail') {
    console.log('📱 Affichage : Détail du cours');
    return (
      <CourseDetailScreen
        onBack={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onStartCourse={() => navigateTo('course_player')}
      />
    );
  }

  // ---------- 18. ÉCRAN LECTEUR DE COURS ----------
  if (screen === 'course_player') {
    console.log('📱 Affichage : Lecteur du cours');
    return (
      <CoursePlayerScreen
        onBack={() => navigateTo('mes_cours')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onCompleteLesson={() => {
          console.log('✅ Leçon terminée → Page de félicitations');
          navigateTo('lesson_complete');
        }}
      />
    );
  }

  // ---------- 19. ÉCRAN LEÇON TERMINÉE ----------
  if (screen === 'lesson_complete') {
    console.log('📱 Affichage : Leçon terminée');
    return (
      <LessonCompleteScreen
        onBack={() => {
          console.log('⬅️ Retour → Lecteur de cours');
          navigateTo('course_player');
        }}
        onBookmark={() => {
          console.log('📑 Signet ajouté');
        }}
        onMenu={() => {
          console.log('📋 Menu');
        }}
        onReview={() => {
          console.log('🔄 Revoir la leçon');
          navigateTo('course_player');
        }}
        onContinue={() => {
          console.log('➡️ Continuer vers la prochaine leçon');
          navigateTo('course_player');
        }}
        onNextLesson={() => {
          console.log('📖 Prochaine leçon');
          navigateTo('course_player');
        }}
        onCompleteSeries={() => {
          console.log('🏆 Série terminée → Page de félicitations');
          navigateTo('series_complete');
        }}
        isLastLesson={true}
        onKeepStreak={() => {
          console.log('🔥 Série maintenue');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 20. ÉCRAN SÉRIE COMPLÉTÉE ----------
  if (screen === 'series_complete') {
    console.log('📱 Affichage : Série complétée');
    return (
      <SeriesCompleteScreen
        onBack={() => {
          console.log('⬅️ Retour → Mes cours');
          navigateTo('mes_cours');
        }}
        onBookmark={() => {
          console.log('📑 Signet ajouté');
        }}
        onMenu={() => {
          console.log('📋 Menu');
        }}
        onViewCertificate={() => {
          console.log('📜 Voir le certificat');
          navigateTo('certificats');
        }}
        onActionPress={(id) => {
          console.log(`🎯 Action sélectionnée : ${id}`);
          if (id === '1') {
            navigateTo('series_overview');
          } else if (id === '2') {
            navigateTo('course_detail');
          } else if (id === '3') {
            navigateTo('explorer');
          }
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 21. ÉCRAN VUE D'ENSEMBLE SÉRIE ----------
  if (screen === 'series_overview') {
    console.log('📱 Affichage : Vue d\'ensemble série');
    return (
      <SeriesOverviewScreen
        onBack={() => {
          console.log('⬅️ Retour → Mes cours');
          navigateTo('mes_cours');
        }}
        onBookmark={() => {
          console.log('📑 Signet ajouté');
        }}
        onMenu={() => {
          console.log('📋 Menu');
        }}
        onViewCertificate={() => {
          console.log('📜 Voir le certificat');
          navigateTo('certificats');
        }}
        onShareSuccess={() => {
          console.log('📤 Partager la réussite');
        }}
        onActionPress={(id) => {
          console.log(`🎯 Action sélectionnée : ${id}`);
          if (id === '1') {
            navigateTo('course_player');
          } else if (id === '2') {
            navigateTo('explorer');
          } else if (id === '3') {
            navigateTo('course_detail');
          }
        }}
        onSeriesPress={(id) => {
          console.log(`📚 Série sélectionnée : ${id}`);
          navigateTo('course_detail');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 22. ÉCRAN MON ACTIVITÉ ----------
  if (screen === 'mon_activite') {
    console.log('📱 Affichage : Mon activité');
    return (
      <MonActiviteScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onCoursePress={(courseId) => {
          console.log(`📖 Cours sélectionné : ${courseId}`);
          navigateTo('course_detail');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
        onNavigateToNotifications={() => navigateTo('notifications')}
      />
    );
  }

  // ---------- 23. ÉCRAN PARAMÈTRES ----------
  if (screen === 'parametres') {
    console.log('📱 Affichage : Paramètres');
    return (
      <ParametresScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onNavigateToSecurity={() => navigateTo('securite_confidentialite')}
        onNavigateToPrivacy={() => navigateTo('securite_confidentialite')}
        onNavigateToDevices={() => navigateTo('securite_confidentialite')}
        onNavigateToSupport={() => navigateTo('aide_support')}
        onNavigateToSubscription={() => navigateTo('mon_abonnement')}
        onNavigateToHistory={() => navigateTo('historique_paiements')}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
        onLogout={() => {
          console.log('🚪 Déconnexion');
          navigateTo('onboarding');
        }}
      />
    );
  }

  // ---------- 24. ÉCRAN AIDE & SUPPORT ----------
  if (screen === 'aide_support') {
    console.log('📱 Affichage : Aide & Support');
    return (
      <AideSupportScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 25. ÉCRAN HISTORIQUE DES PAIEMENTS ----------
  if (screen === 'historique_paiements') {
    console.log('📱 Affichage : Historique des paiements');
    return (
      <HistoriquePaiementsScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 26. ÉCRAN SÉCURITÉ & CONFIDENTIALITÉ ----------
  if (screen === 'securite_confidentialite') {
    console.log('📱 Affichage : Sécurité & Confidentialité');
    return (
      <SecuriteConfidentialiteScreen
        onBack={() => {
          console.log('⬅️ Retour → Paramètres');
          navigateTo('parametres');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 27. ÉCRAN MON ABONNEMENT ----------
  if (screen === 'mon_abonnement') {
    console.log('📱 Affichage : Mon abonnement');
    return (
      <MonAbonnementScreen
        onBack={() => {
          console.log('⬅️ Retour → Profil');
          navigateTo('profil');
        }}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToProfil={() => navigateTo('profil')}
      />
    );
  }

  // ---------- 28. ÉCRAN PROFIL ----------
  if (screen === 'profil') {
    console.log('📱 Affichage : Profil');
    return (
      <ProfilScreen
        onBack={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToHome={() => navigateTo(isPremium ? 'home_premium' : 'home')}
        onNavigateToCourses={() => navigateTo('mes_cours')}
        onNavigateToExplorer={() => navigateTo('explorer')}
        onNavigateToFavoris={() => navigateTo('favoris')}
        onNavigateToCertificats={() => navigateTo('certificats')}
        onNavigateToNotifications={() => navigateTo('notifications')}
        onNavigateToMonActivite={() => navigateTo('mon_activite')}
        onNavigateToParametres={() => navigateTo('parametres')}
        onNavigateToPremium={() => navigateTo('premium')}
        onNavigateToSupport={() => navigateTo('aide_support')}
        onNavigateToHistorique={() => navigateTo('historique_paiements')}
        isPremium={isPremium}
        onTogglePremium={togglePremium}
      />
    );
  }

  // ============================================
  // FALLBACK
  // ============================================
  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: Colors.background 
    }}>
      <Text style={{ 
        color: Colors.white, 
        fontSize: 18, 
        fontWeight: '600' 
      }}>
        ⚠️ Erreur de navigation
      </Text>
    </View>
  );
}