import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { theme } from '@/constants/theme';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      {/* Map Placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>🗺️ react-native-maps</Text>
          <Text style={styles.mapSubtext}>
            Meteorite markers with clustering
          </Text>
        </View>

        {/* Sample Marker Indicators */}
        <View style={[styles.marker, { top: '20%', left: '30%' }]}>
          <Text style={styles.markerText}>📍</Text>
        </View>
        <View style={[styles.marker, { top: '60%', left: '70%' }]}>
          <Text style={styles.markerText}>📍</Text>
        </View>
        <View style={[styles.marker, { top: '40%', left: '50%' }]}>
          <Text style={styles.markerText}>📍</Text>
        </View>
      </View>

      {/* Filter Controls */}
      <View style={styles.filterControls}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterCard}>
            <Text style={styles.filterLabel}>Radius</Text>
            <Text style={styles.filterValue}>10-500 mi</Text>
            <View style={styles.sliderPlaceholder}>
              <Text style={styles.sliderText}>[-------|-----]</Text>
            </View>
          </View>

          <View style={styles.filterCard}>
            <Text style={styles.filterLabel}>Mass Range</Text>
            <Text style={styles.filterValue}>1g - 1000kg</Text>
            <View style={styles.sliderPlaceholder}>
              <Text style={styles.sliderText}>[--|----------]</Text>
            </View>
          </View>

          <View style={styles.filterCard}>
            <Text style={styles.filterLabel}>Year Range</Text>
            <Text style={styles.filterValue}>1800 - 2024</Text>
            <View style={styles.sliderPlaceholder}>
              <Text style={styles.sliderText}>[----------|--]</Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* View Toggle */}
      <View style={styles.viewToggle}>
        <Pressable style={styles.toggleButton}>
          <Text style={styles.toggleButtonText}>Map View</Text>
        </Pressable>
        <Pressable style={[styles.toggleButton, styles.toggleButtonInactive]}>
          <Text style={styles.toggleButtonTextInactive}>List View</Text>
        </Pressable>
      </View>

      {/* Bottom Sheet for Site Details */}
      <View style={styles.bottomSheet}>
        <View style={styles.sheetHandle} />
        <Text style={styles.sheetTitle}>Site Details</Text>

        <View style={styles.detailGrid}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name:</Text>
            <Text style={styles.detailValue}>[Meteorite Name]</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Mass:</Text>
            <Text style={styles.detailValue}>[XXX grams]</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Classification:</Text>
            <Text style={styles.detailValue}>[L5, H6, etc.]</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Year:</Text>
            <Text style={styles.detailValue}>[YYYY]</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Type:</Text>
            <Text style={styles.detailValue}>[Fell / Found]</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Distance:</Text>
            <Text style={styles.detailValue}>[XX.X mi]</Text>
          </View>
        </View>

        <Pressable style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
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
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    margin: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  mapText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.sm,
  },
  mapSubtext: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
  },
  marker: {
    position: 'absolute',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerText: {
    fontSize: 24,
  },
  filterControls: {
    position: 'absolute',
    top: theme.spacing.md,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.md,
  },
  filterCard: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.sm,
    minWidth: 150,
    ...theme.shadows.md,
  },
  filterLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.xs,
    marginBottom: theme.spacing.xs,
  },
  filterValue: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    marginBottom: theme.spacing.sm,
  },
  sliderPlaceholder: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  sliderText: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.sizes.xs,
    textAlign: 'center',
  },
  viewToggle: {
    position: 'absolute',
    bottom: 280,
    right: theme.spacing.md,
    flexDirection: 'column',
    gap: theme.spacing.xs,
  },
  toggleButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  toggleButtonInactive: {
    backgroundColor: theme.colors.card,
  },
  toggleButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
  },
  toggleButtonTextInactive: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.card,
    borderTopLeftRadius: theme.borderRadius.xl,
    borderTopRightRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: theme.colors.textMuted,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: theme.spacing.md,
  },
  sheetTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary,
    marginBottom: theme.spacing.md,
  },
  detailGrid: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.sizes.sm,
  },
  detailValue: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
  },
  closeButton: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  closeButtonText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
  },
});
