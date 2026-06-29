// screens/home/cours/courplayer.tsx
// ============================================
// LECTEUR DE COURS
// ============================================
// Affiche :
// - En-tête avec retour
// - Lecteur vidéo (simulé)
// - Titre du chapitre
// - Liste des leçons
// - Bouton "Terminé" en bas (fixe)
// - Barre de navigation en bas avec 5 onglets
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

const { width } = Dimensions.get('window');

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
  onCompleteLesson?: () => void; // ← AJOUT : bouton Terminé
};

// ============================================
// DONNÉES DES LEÇONS
// ============================================
const lessons = [
  { id: '1', title: 'Introduction aux fonctions avancées', duration: '05:45' },
  { id: '2', title: 'Fonctions fléchées', duration: '06:30' },
  { id: '3', title: 'Fonctions de rappel (Callbacks)', duration: '07:20' },
  { id: '4', title: 'Closures en JavaScript', duration: '08:10' },
  { id: '5', title: 'Fonctions constructeur', duration: '06:40' },
  { id: '6', title: 'Modules et import/export', duration: '09:15' },
];

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function CoursePlayerScreen({ 
  onBack, 
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToNotifications,
  onCompleteLesson, // ← AJOUT
}: Props) {
  const [selectedLesson, setSelectedLesson] = useState('2');
  const [activeNav, setActiveNav] = useState<TabId>('courses');

  // ============================================
  // GESTION DU CHANGEMENT D'ONGLET NAVIGATION
  // ============================================
  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onBack?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  return (
    <View style={styles.container}>
      {/* ==========================================
      CONTENU SCROLLABLE
      ========================================== */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        {/* ==========================================
        EN-TÊTE AVEC RETOUR
        ========================================== */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>JavaScript Moderne</Text>
          <TouchableOpacity style={styles.notifButton} onPress={onNavigateToNotifications}>
            <Feather name="bell" size={20} color={Colors.white} />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ==========================================
        LECTEUR VIDÉO (SIMULÉ)
        ========================================== */}
        <View style={styles.videoContainer}>
          <View style={styles.videoPlayer}>
            <Text style={styles.videoEmoji}>▶️</Text>
            <View style={styles.videoControls}>
              <View style={styles.controlButtons}>
                <Text style={styles.controlText}>⏮</Text>
                <Text style={styles.controlTextPlay}>▶</Text>
                <Text style={styles.controlText}>⏭</Text>
              </View>
              <View style={styles.progressContainer}>
                <Text style={styles.timeText}>08:15</Text>
                <View style={styles.videoProgress}>
                  <View style={[styles.videoProgressFill, { width: '35%' }]} />
                </View>
                <Text style={styles.timeText}>24:30</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ==========================================
        TITRE DU CHAPITRE
        ========================================== */}
        <View style={styles.chapterHeader}>
          <Text style={styles.chapterTitle}>Chapitre 4 : Fonctions avancées</Text>
          <View style={styles.chapterInfo}>
            <Text style={styles.chapterProgress}>4 / 8 leçons</Text>
            <TouchableOpacity>
              <Text style={styles.downloadAll}>Tout télécharger</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        LISTE DES LEÇONS
        ========================================== */}
        <View style={styles.lessonsContainer}>
          {lessons.map((lesson, index) => (
            <TouchableOpacity
              key={lesson.id}
              style={[
                styles.lessonItem,
                selectedLesson === lesson.id && styles.lessonItemActive,
              ]}
              onPress={() => setSelectedLesson(lesson.id)}
            >
              <View style={styles.lessonLeft}>
                <Text style={[
                  styles.lessonNumber,
                  selectedLesson === lesson.id && styles.lessonNumberActive,
                ]}>
                  {String(index + 1).padStart(2, '0')}
                </Text>
                <View>
                  <Text style={[
                    styles.lessonTitle,
                    selectedLesson === lesson.id && styles.lessonTitleActive,
                  ]}>
                    {lesson.title}
                  </Text>
                  {selectedLesson === lesson.id && (
                    <Text style={styles.lessonPlaying}>En cours de lecture</Text>
                  )}
                </View>
              </View>
              <Text style={[
                styles.lessonDuration,
                selectedLesson === lesson.id && styles.lessonDurationActive,
              ]}>
                {lesson.duration}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Espace pour éviter que le contenu soit caché par la barre d'action */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* ==========================================
      BARRE D'ACTION FIXE EN BAS AVEC BOUTON TERMINÉ
      ========================================== */}
      <View style={styles.bottomActionBar}>
        <TouchableOpacity 
          style={styles.completeButton}
          onPress={onCompleteLesson}
        >
          <Feather name="check" size={20} color={Colors.white} />
          <Text style={styles.completeButtonText}>Terminé</Text>
        </TouchableOpacity>
      </View>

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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.white,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    flex: 1,
    textAlign: 'center',
  },
  notifButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '700',
  },
  videoContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  videoPlayer: {
    width: '100%',
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  videoEmoji: {
    fontSize: 50,
    marginBottom: 20,
  },
  videoControls: {
    width: '90%',
    position: 'absolute',
    bottom: 20,
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
    marginBottom: 12,
  },
  controlText: {
    fontSize: 20,
    color: Colors.white,
  },
  controlTextPlay: {
    fontSize: 30,
    color: Colors.white,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timeText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  videoProgress: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  videoProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  chapterHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
  },
  chapterInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chapterProgress: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  downloadAll: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  lessonsContainer: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  lessonItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  lessonItemActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderColor: Colors.primary,
  },
  lessonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  lessonNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    width: 32,
  },
  lessonNumberActive: {
    color: Colors.primary,
  },
  lessonTitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  lessonTitleActive: {
    color: Colors.white,
  },
  lessonPlaying: {
    fontSize: 11,
    color: Colors.primary,
    marginTop: 2,
  },
  lessonDuration: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  lessonDurationActive: {
    color: Colors.primary,
  },
  // ==========================================
  // BARRE D'ACTION AVEC BOUTON TERMINÉ
  // ==========================================
  bottomActionBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    marginBottom: 60,
  },
  completeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
  },
  completeButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  // ==========================================
  // ESPACE
  // ==========================================
  bottomSpacer: {
    height: 100, // Espace pour éviter que le contenu soit caché par la barre d'action
  },
});