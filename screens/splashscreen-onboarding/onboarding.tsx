import { useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Image } from 'expo-image';
import PaginationDots from '../../styles/pagination';
import PrimaryButton from '../../styles/bouton';
import { Colors } from '../../styles/themes';

const { width, height } = Dimensions.get('window');

// Données statiques : une image par slide (illustration + titre + texte déjà
// inclus dans l'image, avec l'espace vide en bas réservé aux dots/bouton/lien)
const slides = [
  { id: '1', image: require('../../assets/images/2.png') },
  { id: '2', image: require('../../assets/images/3.png') },
  { id: '3', image: require('../../assets/images/4.png') },
];

type Props = {
  onFinish: () => void; // appelé quand on clique "Commencer" ou "Passer l'onboarding"
  onLogin: () => void;  // appelé quand on clique "J'ai déjà un compte"
};

export default function OnboardingScreen({ onFinish, onLogin }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const isLast = activeIndex === slides.length - 1;

  const goToSlide = (index: number) => {
    scrollRef.current?.scrollTo({ x: index * width, animated: true });
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (isLast) {
      onFinish();
    } else {
      goToSlide(activeIndex + 1);
    }
  };

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      {/* Slides en plein écran : chaque image contient déjà son espace vide en bas */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={styles.scrollView}
      >
        {slides.map((slide) => (
          <Image
            key={slide.id}
            source={slide.image}
            style={styles.slideImage}
            contentFit="cover"
          />
        ))}
      </ScrollView>

      {/* Zone codée, superposée par-dessus l'espace vide de l'image */}
      <View style={styles.footer}>
        <PaginationDots total={slides.length} activeIndex={activeIndex} />

        <PrimaryButton
          label={isLast ? 'Commencer' : 'Suivant'}
          onPress={handleNext}
        />

        <Pressable onPress={isLast ? onLogin : onFinish}>
          <Text style={styles.linkText}>
            {isLast ? "J'ai déjà un compte" : "Passer l'onboarding"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  slideImage: {
    width: width,
    height: '100%',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 16,
    gap: 16,
  },
  linkText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});