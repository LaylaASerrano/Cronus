import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '@/constants/theme';

export default function ShowerScreen() {
  return (
    <View style={styles.container}>
      {/* Animation Canvas Placeholder */}
      <View style={styles.animationCanvas}>
        <View style={styles.canvasPlaceholder}>
          <Text style={styles.canvasText}>🌠 Meteor Shower Animation Canvas 🌠</Text>
          <Text style={styles.canvasSubtext}>
            Full-screen particle effects with falling meteors
          </Text>
        </View>

        {/* Earth Horizon Placeholder */}
        <View style={styles.earthHorizon}>
          <Text style={styles.horizonText}>🌍 Earth Horizon</Text>
        </View>
      </View>

      {/* Controls Overlay */}
      <View style={styles.controlsOverlay}>
        <View style={styles.controlCard}>
          <Text style={styles.controlLabel}>Meteor Intensity</Text>
          <View style={styles.sliderPlaceholder}>
            <Text style={styles.sliderText}>[ -------|------- ] Slider</Text>
          </View>
        </View>

        {/* Tap Instruction */}
        <View style={styles.instructionCard}>
          <Text style={styles.instructionText}>
            💫 Tap a meteor to see fun facts
          </Text>
        </View>

        {/* Sample Meteor Fact Card (hidden by default) */}
        <View style={styles.factCard}>
          <Text style={styles.factTitle}>Meteor Fact</Text>
          <View style={styles.factContent}>
            <Text style={styles.factText}>Name: [Meteorite Name]</Text>
            <Text style={styles.factText}>Mass: [Mass in grams]</Text>
            <Text style={styles.factText}>Year: [Year landed]</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  animationCanvas: {
    flex: 1,
    position: 'relative',
  },
  canvasPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(42, 47, 74, 0.3)',
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  canvasText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  canvasSubtext: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
  earthHorizon: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: theme.colors.primary,
  },
  horizonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.md,
  },
  controlsOverlay: {
    position: 'absolute',
    top: theme.spacing.xl,
    left: theme.spacing.md,
    right: theme.spacing.md,
  },
  controlCard: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  controlLabel: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    marginBottom: theme.spacing.sm,
  },
  sliderPlaceholder: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
  },
  sliderText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
  instructionCard: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  instructionText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
  factCard: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.accent,
    borderStyle: 'dashed',
  },
  factTitle: {
    color: theme.colors.primary,
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.md,
  },
  factContent: {
    gap: theme.spacing.xs,
  },
  factText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.md,
  },
});
