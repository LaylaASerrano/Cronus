# Kronos App - Frontend Wireframe

This is the frontend wireframe structure for the Kronos meteorite landing app, built with Expo and React Native.

## Project Structure

```
kronos-app/
├── app/
│   ├── index.tsx              # Landing page
│   ├── _layout.tsx            # Root layout
│   └── (tabs)/
│       ├── _layout.tsx        # Tab navigation
│       ├── shower.tsx         # Meteor shower animation
│       ├── compass.tsx        # Compass to nearest site
│       ├── map.tsx            # Map of nearby sites
│       └── videos.tsx         # Impact videos
├── constants/
│   ├── Colors.ts              # Color scheme (updated for space theme)
│   └── theme.ts               # Complete theme configuration
└── components/                # (For future component development)
```

## Navigation Flow

1. **Landing Page** (`app/index.tsx`)
   - Full-screen intro with app title "KRONOS"
   - Tagline: "Track where the sky has fallen"
   - "Explore" button navigates to tabs

2. **Tab Navigator** (`app/(tabs)/_layout.tsx`)
   - Shower - Meteor animation screen
   - Compass - Points to nearest landing site
   - Map - Interactive map of sites
   - Videos - Curated impact videos

## Screens Overview

### Landing Page
- Star field background placeholder
- Animated title with glow effect
- Meteor streak animation placeholder
- CTA button to enter app

### Shower Tab
- Full-screen animation canvas placeholder
- Earth horizon at bottom
- Intensity slider control
- Tap instruction for meteor facts
- Sample fact card (hidden by default)

### Compass Tab
- Compass display with needle
- Cardinal directions (N, E, S, W)
- Site information card with:
  - Name, distance, mass, year
  - Toggle for mi/km
  - Navigate button
- Location permission prompt

### Map Tab
- Map view placeholder (react-native-maps)
- Sample marker indicators
- Filter controls:
  - Radius slider
  - Mass range filter
  - Year range filter
- Map/List view toggle
- Bottom sheet for site details

### Videos Tab
- Scrollable categories by meteorite size:
  - Small (< 1 kg)
  - Medium (1 kg - 1 ton)
  - Large (1 ton - 1,000 tons)
  - Massive (> 1,000 tons)
- Horizontal scroll for video cards
- Video player placeholder (expo-av)

## Theme

The app uses a space/meteor-inspired dark theme:

**Colors:**
- Primary: Meteor Orange (`#FF6B35`)
- Secondary: Space Blue (`#004E89`)
- Accent: Cosmic Purple (`#7209B7`)
- Highlight: Nebula Pink (`#F72585`)
- Background: Deep Space (`#0A0E27`)
- Text: Star White (`#F7F7FF`)

**Typography:**
- Font sizes: xs (12) to xxxl (48)
- Weights: regular, medium, semibold, bold

**Spacing:**
- xs (4) to xxl (48)

## Running the App

```bash
cd kronos-app

# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Next Steps for Implementation

The wireframes are complete. To implement functionality:

1. **Data Layer**
   - Create CSV parser service
   - Define MeteoriteLanding TypeScript type
   - Implement Haversine distance calculator

2. **Landing Page**
   - Add star-field animation (Skia or Reanimated)
   - Implement title glow/pulse effect
   - Add meteor streak animation

3. **Shower Tab**
   - Implement particle system with react-native-reanimated
   - Add interactive meteor tap detection
   - Connect to real meteorite data

4. **Compass Tab**
   - Integrate expo-location for user position
   - Integrate expo-sensors for magnetometer
   - Calculate bearing to nearest site
   - Animate compass needle rotation

5. **Map Tab**
   - Integrate react-native-maps
   - Add marker clustering
   - Implement filter logic
   - Create bottom sheet component

6. **Videos Tab**
   - Curate video list
   - Integrate expo-av or YouTube WebView
   - Implement video player controls

7. **Polish**
   - Add loading states
   - Implement error handling
   - Add haptic feedback
   - Sound effects (optional)
   - Testing on iOS and Android

## Notes

- All screens are wireframes only - no actual functionality implemented
- Placeholders indicate where animations, maps, and videos will go
- Theme is configured and ready to use
- Navigation structure is complete and functional
