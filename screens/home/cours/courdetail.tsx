// screens/course/CourseDetailScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Colors } from '../../../styles/themes';

const { width } = Dimensions.get('window');

type Props = {
  onBack?: () => void;
  onStartCourse?: () => void;
};

export default function CourseDetailScreen({ onBack, onStartCourse }: Props) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* En-tête avec retour */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Détails du cours</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Image du cours */}
        <View style={styles.imageContainer}>
          <View style={styles.courseImage}>
            <Text style={styles.courseImageText}>📚</Text>
          </View>
          <View style={styles.popularBadge}>
            <Text style={styles.popularBadgeText}>Populaire</Text>
          </View>
        </View>

        {/* Titre du cours */}
        <View style={styles.titleContainer}>
          <Text style={styles.courseTitle}>JavaScript Moderne</Text>
          <Text style={styles.courseSubtitle}>De débutant à avancé</Text>
        </View>

        {/* Informations du cours */}
        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Niveau</Text>
            <Text style={styles.infoValue}>Intermédiaire</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Durée</Text>
            <Text style={styles.infoValue}>12h 45m</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Leçons</Text>
            <Text style={styles.infoValue}>68 leçons</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Certificat</Text>
            <Text style={styles.infoValue}>Inclus</Text>
          </View>
        </View>

        {/* Onglets */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity style={[styles.tab, styles.tabActive]}>
            <Text style={[styles.tabText, styles.tabTextActive]}>Aperçu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Contenu</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Avis</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Enseignant</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tab}>
            <Text style={styles.tabText}>Détails</Text>
          </TouchableOpacity>
        </View>

        {/* À propos du cours */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>À propos du cours</Text>
          <Text style={styles.sectionText}>
            Maîtrisez JavaScript moderne de A à Z. Apprenez les concepts fondamentaux, 
            le DOM, les APIs, et build des projets concrets pour booster votre carrière 
            de développement.
          </Text>
          <TouchableOpacity>
            <Text style={styles.seeMore}>Voir plus</Text>
          </TouchableOpacity>
        </View>

        {/* Ce que vous allez apprendre */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ce que vous allez apprendre</Text>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Les bases de JavaScript</Text>
          </View>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Manipulation du DOM</Text>
          </View>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Fonctions avancées</Text>
          </View>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Consommation d'APIs</Text>
          </View>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Projets concrets</Text>
          </View>
          <View style={styles.learningItem}>
            <Text style={styles.learningBullet}>•</Text>
            <Text style={styles.learningText}>Bonnes pratiques</Text>
          </View>
        </View>

        {/* Avis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Avis des apprenants</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.ratingBig}>4,8</Text>
            <View style={styles.ratingDetails}>
              <Text style={styles.ratingStars}>⭐⭐⭐⭐⭐</Text>
              <Text style={styles.ratingCount}>(2 450 avis)</Text>
            </View>
          </View>
          <View style={styles.ratingBars}>
            <View style={styles.ratingBarItem}>
              <Text style={styles.ratingBarLabel}>5 ★</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '78%' }]} />
              </View>
              <Text style={styles.ratingBarPercent}>78%</Text>
            </View>
            <View style={styles.ratingBarItem}>
              <Text style={styles.ratingBarLabel}>4 ★</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '16%' }]} />
              </View>
              <Text style={styles.ratingBarPercent}>16%</Text>
            </View>
            <View style={styles.ratingBarItem}>
              <Text style={styles.ratingBarLabel}>3 ★</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '4%' }]} />
              </View>
              <Text style={styles.ratingBarPercent}>4%</Text>
            </View>
            <View style={styles.ratingBarItem}>
              <Text style={styles.ratingBarLabel}>2 ★</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '1%' }]} />
              </View>
              <Text style={styles.ratingBarPercent}>1%</Text>
            </View>
            <View style={styles.ratingBarItem}>
              <Text style={styles.ratingBarLabel}>1 ★</Text>
              <View style={styles.ratingBar}>
                <View style={[styles.ratingBarFill, { width: '1%' }]} />
              </View>
              <Text style={styles.ratingBarPercent}>1%</Text>
            </View>
          </View>
        </View>

        {/* Espace pour le bouton d'abonnement */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Bouton d'abonnement en bas */}
      <View style={styles.subscriptionContainer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceOld}>5 000 FCFA</Text>
          <Text style={styles.priceNew}>2 500 FCFA</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-50%</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.subscribeButton} onPress={onStartCourse}>
          <Text style={styles.subscribeButtonText}>S'abonner et commencer</Text>
        </TouchableOpacity>
        <Text style={styles.guaranteeText}>Garantie satisfait ou remboursé 7 jours</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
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
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },
  headerRight: {
    width: 40,
  },
  imageContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
    position: 'relative',
  },
  courseImage: {
    width: '100%',
    height: 180,
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  courseImageText: {
    fontSize: 60,
  },
  popularBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  popularBadgeText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  titleContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  courseSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  infoContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.1)',
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  infoDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 4,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
  },
  tabText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Colors.primary,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 8,
  },
  seeMore: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  learningItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  learningBullet: {
    fontSize: 18,
    color: Colors.primary,
    marginRight: 10,
  },
  learningText: {
    fontSize: 14,
    color: Colors.textSecondary,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingBig: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.white,
    marginRight: 16,
  },
  ratingDetails: {
    flex: 1,
  },
  ratingStars: {
    fontSize: 18,
    marginBottom: 4,
  },
  ratingCount: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  ratingBars: {
    gap: 8,
  },
  ratingBarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ratingBarLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    width: 40,
  },
  ratingBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  ratingBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  ratingBarPercent: {
    fontSize: 13,
    color: Colors.textSecondary,
    width: 40,
    textAlign: 'right',
  },
  subscriptionContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(10, 14, 13, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(34, 197, 94, 0.1)',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  priceOld: {
    fontSize: 16,
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  priceNew: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  discountBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  discountText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  subscribeButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 8,
  },
  subscribeButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  guaranteeText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  bottomSpacer: {
    height: 100,
  },
});