import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../../styles/themes';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      {/* Image de fond : logo + texte + illustration (tout est dans l'image) */}
      <Image
        source={require('../../assets/images/1.png')}
        style={styles.background}
        contentFit="cover"
      />

      {/* Seule partie codée : le loader en bas */}
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="small" color={Colors.primary} />
        <Text style={styles.loaderText}>Chargement en cours...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  background: {
    flex: 1,
  },
  loaderContainer: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  loaderText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
});