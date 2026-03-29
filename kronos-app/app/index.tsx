import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';

export default function LandingPage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Star field background placeholder */}
      <View style={styles.starFieldPlaceholder}>
        <Text style={styles.starFieldText}>✨ Star Field Animation ✨</Text>
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {/* App Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>KRONOS</Text>
          <View style={styles.glowEffect} />
        </View>

        {/* Tagline */}
        <Text style={styles.tagline}>Track where the sky has fallen</Text>

        {/* Meteor streak placeholder */}
        <View style={styles.meteorPlaceholder}>
          <Text style={styles.meteorText}>💫 Meteor Animation</Text>
        </View>

        {/* CTA Button */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed
          ]}
          onPress={() => router.push('/(tabs)')}
        >
          <Text style={styles.buttonText}>Explore</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  starFieldPlaceholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    opacity: 0.3,
  },
  starFieldText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  titleContainer: {
    position: 'relative',
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.sizes.xxxl * 1.5,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    letterSpacing: 8,
    textAlign: 'center',
  },
  glowEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
    opacity: 0.2,
    borderRadius: theme.borderRadius.lg,
    transform: [{ scaleX: 1.2 }],
  },
  tagline: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
    fontStyle: 'italic',
  },
  meteorPlaceholder: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.xxl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  meteorText: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.sm,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xxl * 2,
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.lg,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    letterSpacing: 2,
  },
});
