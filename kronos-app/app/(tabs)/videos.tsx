import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { theme } from '@/constants/theme';

export default function VideosScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Impact Videos</Text>
        <Text style={styles.subtitle}>
          Explore meteor impacts by size category
        </Text>
      </View>

      {/* Small Category */}
      <View style={styles.categorySection}>
        <Text style={styles.categoryTitle}>Small (&lt; 1 kg)</Text>
        <Text style={styles.categoryDescription}>
          Shooting stars and small fireballs
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.videoScroll}
        >
          <VideoCard
            title="Shooting Star"
            duration="0:45"
            thumbnail="🌠"
          />
          <VideoCard
            title="Small Fireball"
            duration="1:20"
            thumbnail="💫"
          />
          <VideoCard
            title="Night Sky Meteor"
            duration="2:10"
            thumbnail="✨"
          />
        </ScrollView>
      </View>

      {/* Medium Category */}
      <View style={styles.categorySection}>
        <Text style={styles.categoryTitle}>Medium (1 kg - 1 ton)</Text>
        <Text style={styles.categoryDescription}>
          Chelyabinsk-style events
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.videoScroll}
        >
          <VideoCard
            title="Chelyabinsk Event"
            duration="5:30"
            thumbnail="☄️"
          />
          <VideoCard
            title="Sonic Boom Impact"
            duration="3:45"
            thumbnail="💥"
          />
          <VideoCard
            title="Dashcam Meteor"
            duration="2:55"
            thumbnail="🎥"
          />
        </ScrollView>
      </View>

      {/* Large Category */}
      <View style={styles.categorySection}>
        <Text style={styles.categoryTitle}>Large (1 ton - 1,000 tons)</Text>
        <Text style={styles.categoryDescription}>
          Tunguska-class impacts
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.videoScroll}
        >
          <VideoCard
            title="Tunguska Event"
            duration="8:20"
            thumbnail="🌲"
          />
          <VideoCard
            title="Forest Impact"
            duration="6:15"
            thumbnail="🔥"
          />
          <VideoCard
            title="Crater Formation"
            duration="4:40"
            thumbnail="🕳️"
          />
        </ScrollView>
      </View>

      {/* Massive Category */}
      <View style={styles.categorySection}>
        <Text style={styles.categoryTitle}>Massive (&gt; 1,000 tons)</Text>
        <Text style={styles.categoryDescription}>
          Chicxulub-scale simulations
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.videoScroll}
        >
          <VideoCard
            title="Chicxulub Impact"
            duration="10:30"
            thumbnail="🦖"
          />
          <VideoCard
            title="Extinction Event"
            duration="12:45"
            thumbnail="🌍"
          />
          <VideoCard
            title="Impact Simulation"
            duration="7:50"
            thumbnail="💀"
          />
        </ScrollView>
      </View>

      {/* Full-screen Player Placeholder */}
      <View style={styles.playerPlaceholder}>
        <Text style={styles.playerText}>📹 expo-av Video Player</Text>
        <Text style={styles.playerSubtext}>Full-screen support</Text>
        <Text style={styles.playerSubtext}>YouTube WebView or bundled clips</Text>
      </View>
    </ScrollView>
  );
}

function VideoCard({ title, duration, thumbnail }: { title: string; duration: string; thumbnail: string }) {
  return (
    <Pressable style={styles.videoCard}>
      <View style={styles.thumbnail}>
        <Text style={styles.thumbnailEmoji}>{thumbnail}</Text>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{duration}</Text>
        </View>
      </View>
      <View style={styles.videoInfo}>
        <Text style={styles.videoTitle} numberOfLines={2}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.sizes.xxxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
  },
  categorySection: {
    marginBottom: theme.spacing.xl,
  },
  categoryTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xs,
  },
  categoryDescription: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  videoScroll: {
    paddingLeft: theme.spacing.lg,
  },
  videoCard: {
    width: 180,
    marginRight: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  thumbnail: {
    width: '100%',
    height: 120,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  thumbnailEmoji: {
    fontSize: 48,
  },
  durationBadge: {
    position: 'absolute',
    bottom: theme.spacing.xs,
    right: theme.spacing.xs,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs / 2,
    borderRadius: theme.borderRadius.sm,
  },
  durationText: {
    color: theme.colors.text,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold,
  },
  videoInfo: {
    padding: theme.spacing.md,
  },
  videoTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  playerPlaceholder: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.xl,
    margin: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    marginBottom: theme.spacing.xxl,
  },
  playerText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  playerSubtext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
});
