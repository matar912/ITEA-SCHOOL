// screens/auth/inscription.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Colors } from '../../styles/themes';

type Props = {
  onLogin: () => void;
  onRegister: () => void;
  onBack?: () => void;
};

export default function InscriptionScreen({ onLogin, onRegister, onBack }: Props) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Pour vérifier les critères du mot de passe
  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const isPasswordValid = hasMinLength && hasUpperCase && hasNumber && hasSpecialChar;

  const handleRegister = () => {
    if (isPasswordValid && password === confirmPassword && fullName && email) {
      onRegister();
    }
  };

  return (
    <View style={styles.container}>
      {/* Image de fond (contient le logo iTEA School et les textes) */}
      <Image
        source={require('../../assets/images/5.png')}
        style={styles.background}
        contentFit="cover"
      />

      {/* Zone superposée */}
      <View style={styles.overlayContainer}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Bouton de retour */}
          {onBack && (
            <TouchableOpacity 
              style={styles.backButton}
              onPress={onBack}
            >
              <Feather name="chevron-left" size={24} color={Colors.white} />
            </TouchableOpacity>
          )}

          {/* En-tête (superposé sur la zone vide de l'image) */}
          <View style={styles.headerContainer}>
            <Text style={styles.title}>Bienvenue !</Text>
            <Text style={styles.subtitle}>
              Créez votre compte pour commencer votre voyage d'apprentissage.
            </Text>
          </View>

          {/* Formulaire */}
          <View style={styles.formContainer}>
            {/* Champ Nom complet */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom complet</Text>
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Votre nom complet"
                placeholderTextColor={Colors.textSecondary}
                selectionColor={Colors.primary}
              />
            </View>

            {/* Champ Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Adresse e-mail</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="votre@email.com"
                placeholderTextColor={Colors.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
                selectionColor={Colors.primary}
              />
            </View>

            {/* Champ Mot de passe */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mot de passe</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.textSecondary}
                secureTextEntry
                selectionColor={Colors.primary}
              />
            </View>

            {/* Champ Confirmer mot de passe */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirmer le mot de passe</Text>
              <TextInput
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.textSecondary}
                secureTextEntry
                selectionColor={Colors.primary}
              />
            </View>

            {/* Critères du mot de passe */}
            <View style={styles.passwordCriteria}>
              <Text style={styles.criteriaTitle}>Votre mot de passe doit contenir :</Text>
              <View style={styles.criteriaItem}>
                <Text style={[styles.criteriaDot, hasMinLength && styles.criteriaValid]}>●</Text>
                <Text style={[styles.criteriaText, hasMinLength && styles.criteriaValid]}>
                  Au moins 8 caractères
                </Text>
              </View>
              <View style={styles.criteriaItem}>
                <Text style={[styles.criteriaDot, hasUpperCase && styles.criteriaValid]}>●</Text>
                <Text style={[styles.criteriaText, hasUpperCase && styles.criteriaValid]}>
                  Une lettre majuscule
                </Text>
              </View>
              <View style={styles.criteriaItem}>
                <Text style={[styles.criteriaDot, hasNumber && styles.criteriaValid]}>●</Text>
                <Text style={[styles.criteriaText, hasNumber && styles.criteriaValid]}>
                  Un chiffre
                </Text>
              </View>
              <View style={styles.criteriaItem}>
                <Text style={[styles.criteriaDot, hasSpecialChar && styles.criteriaValid]}>●</Text>
                <Text style={[styles.criteriaText, hasSpecialChar && styles.criteriaValid]}>
                  Un caractère spécial
                </Text>
              </View>
            </View>

            {/* Bouton Créer mon compte */}
            <TouchableOpacity
              style={[
                styles.registerButton,
                (!isPasswordValid || password !== confirmPassword || !fullName || !email) && 
                styles.registerButtonDisabled
              ]}
              onPress={handleRegister}
              disabled={!isPasswordValid || password !== confirmPassword || !fullName || !email}
            >
              <Text style={styles.registerButtonText}>Créer mon compte</Text>
            </TouchableOpacity>

            {/* Séparateur */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Ou continuer avec</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Bouton Google uniquement */}
            <TouchableOpacity style={styles.googleButton}>
              <View style={styles.googleIconContainer}>
                <Text style={styles.googleIcon}>G</Text>
              </View>
              <Text style={styles.googleButtonText}>Continuer avec Google</Text>
            </TouchableOpacity>

            {/* Lien vers la connexion */}
            <Pressable onPress={onLogin}>
              <Text style={styles.loginLink}>
                Vous avez déjà un compte ? <Text style={styles.loginLinkHighlight}>Se connecter</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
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
    width: '100%',
    height: '100%',
  },
  overlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(10, 14, 13, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  backButtonText: {
    fontSize: 24,
    color: Colors.white,
    fontWeight: '300',
  },
  headerContainer: {
    marginTop: 140,
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.white,
    backgroundColor: 'rgba(10, 14, 13, 0.85)',
  },
  passwordCriteria: {
    marginTop: 4,
    gap: 4,
  },
  criteriaTitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  criteriaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  criteriaDot: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  criteriaText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  criteriaValid: {
    color: Colors.primary,
  },
  registerButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonDisabled: {
    opacity: 0.4,
  },
  registerButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  dividerText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  // Google Button
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingVertical: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  loginLink: {
    textAlign: 'center',
    fontSize: 14,
    color: Colors.textSecondary,
    paddingVertical: 8,
  },
  loginLinkHighlight: {
    color: Colors.primary,
    fontWeight: '600',
  },
});