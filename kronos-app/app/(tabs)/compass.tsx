import { View, Text, StyleSheet, Pressable } from 'react-native';
import { theme } from '@/constants/theme';

export default function CompassScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nearest Landing Site</Text>
        <Text style={styles.headerSubtitle}>Location permission required</Text>
      </View>

      {/* Compass Display */}
      <View style={styles.compassContainer}>
        {/* Compass Background */}
        <View style={styles.compassBackground}>
          <View style={styles.compassRing}>
            <Text style={styles.directionLabel}>N</Text>
          </View>

          {/* Compass Needle Placeholder */}
          <View style={styles.needleContainer}>
            <View style={styles.needle}>
              <Text style={styles.needleText}>🧭</Text>
              <Text style={styles.needleLabel}>Needle rotates via magnetometer</Text>
            </View>
          </View>

          {/* Cardinal Directions */}
          <Text style={[styles.cardinal, styles.cardinalN]}>N</Text>
          <Text style={[styles.cardinal, styles.cardinalE]}>E</Text>
          <Text style={[styles.cardinal, styles.cardinalS]}>S</Text>
          <Text style={[styles.cardinal, styles.cardinalW]}>W</Text>
        </View>
      </View>

      {/* Site Information Card */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Site Details</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name:</Text>
          <Text style={styles.infoValue}>[Meteorite Name]</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Distance:</Text>
          <View style={styles.distanceToggle}>
            <Text style={styles.infoValue}>[XX.X mi / km]</Text>
            <Text style={styles.toggleHint}>(tap to toggle)</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Mass:</Text>
          <Text style={styles.infoValue}>[XXX grams]</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Year:</Text>
          <Text style={styles.infoValue}>[YYYY]</Text>
        </View>

        {/* Navigate Button */}
        <Pressable style={styles.navigateButton}>
          <Text style={styles.navigateButtonText}>Navigate</Text>
          <Text style={styles.navigateButtonSubtext}>Opens Maps app</Text>
        </Pressable>
      </View>

      {/* Permission Prompt (if needed) */}
      <View style={styles.permissionPrompt}>
        <Text style={styles.permissionText}>
          📍 Tap to enable location permissions
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  headerTitle: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
  compassContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  compassBackground: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...theme.shadows.lg,
  },
  compassRing: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 3,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  needleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  needle: {
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  needleText: {
    fontSize: 48,
  },
  needleLabel: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textMuted,
    textAlign: 'center',
    maxWidth: 120,
  },
  cardinal: {
    position: 'absolute',
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
  },
  cardinalN: { top: 10 },
  cardinalE: { right: 10 },
  cardinalS: { bottom: 10 },
  cardinalW: { left: 10 },
  infoCard: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.md,
    ...theme.shadows.md,
  },
  infoTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
  },
  infoValue: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  distanceToggle: {
    alignItems: 'flex-end',
  },
  toggleHint: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.textMuted,
    fontStyle: 'italic',
  },
  navigateButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.md,
  },
  navigateButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
  },
  navigateButtonSubtext: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.xs,
    opacity: 0.8,
    marginTop: theme.spacing.xs,
  },
  permissionPrompt: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
  },
  permissionText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
    textAlign: 'center',
  },
});
