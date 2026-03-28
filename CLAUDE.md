# Kronos — Meteor Landing App

## Overview
A mobile app (Expo/React Native) that educates and engages users with real meteorite landing data. Features an animated landing page, a live meteor shower animation, a compass pointing to the nearest meteorite landing site, a map of nearby sites, and curated impact videos.

---

## Tech Stack
- **Framework:** Expo (React Native) with Expo Router for file-based navigation
- **Language:** TypeScript
- **Styling:** React Native StyleSheet + expo-linear-gradient
- **Animations:** react-native-reanimated + lottie-react-native
- **Maps:** react-native-maps (Google Maps / Apple Maps)
- **Location:** expo-location
- **Sensors:** expo-sensors (magnetometer for compass)
- **Video:** expo-av
- **Data:** Local CSV file — `Meteorite_Landings.csv` in project root

---

## Data Source
Local file: `./Meteorite_Landings.csv`  
Parsed at build time or on app load using papaparse (or a custom CSV parser).

CSV columns:
```
name, id, nametype, recclass, mass (g), fall, year, reclat, reclong, GeoLocation
```

Example row:
```
Aachen,1,Valid,L5,21,Fell,1880,50.775000,6.083330,"(50.775, 6.08333)"
```

The CSV should be placed in the project root and bundled as a static asset. At runtime, parse it into a typed array of `MeteoriteLanding` objects. Filter out rows with missing `reclat`/`reclong` for map and compass features.

---

## Pages & Features

### 1. Landing Page (`/`)
**Goal:** First impression — bold, cinematic, draws the user in.

- Full-screen dark background with subtle star-field parallax
- App title "KRONOS" with a glowing/pulsing text animation
- Tagline: e.g. "Track where the sky has fallen"
- Single CTA button → navigates to a tab-based home
- Optional: animate a single meteor streak across the screen on load

### 2. Meteor Shower Animation (`/tabs/shower`)
**Goal:** Visual spectacle — meteors falling toward Earth.

- Full-screen canvas/animation of meteors raining down
- Use react-native-reanimated or Skia (via @shopify/react-native-skia) for performant particle effects
- Each meteor: randomized size, speed, angle, glow trail
- Earth horizon or ground plane at the bottom
- Controls:
  - Slider to adjust meteor frequency/intensity
  - Tap a meteor to see a fun fact (mass, name, year) pulled from the CSV data

### 3. Compass to Nearest Landing Site (`/tabs/compass`)
**Goal:** Point the user toward the closest real meteorite landing site.

- Request location permission (expo-location)
- Load meteorite data from CSV, compute distances using Haversine formula
- Display a compass needle (animated rotation via magnetometer from expo-sensors)
- Needle points toward the nearest landing site relative to device heading
- Show:
  - Site name
  - Distance (mi/km toggle)
  - Mass of meteorite
  - Year it landed
- "Navigate" button → opens Apple/Google Maps directions

### 4. Nearby Landing Sites Map (`/tabs/map`)
**Goal:** Explore meteorite landing sites around the user's location.

- react-native-maps with custom meteor-themed markers
- Cluster markers when zoomed out (react-native-map-clustering)
- On marker press → bottom sheet with site details:
  - Name, mass, classification, year, fall vs. found
- Filter controls:
  - Radius slider (10 mi → 500 mi)
  - Mass range filter
  - Year range filter
- "List View" toggle showing sites sorted by distance

### 5. Impact Videos (`/tabs/videos`)
**Goal:** Show what meteor impacts look like at different scales.

- Curated list of videos categorized by meteorite size class:
  - Small (< 1 kg) — e.g. shooting stars, small fireballs
  - Medium (1 kg – 1 ton) — e.g. Chelyabinsk-style events
  - Large (1 ton – 1,000 tons) — e.g. Tunguska-class
  - Massive (> 1,000 tons) — e.g. Chicxulub simulations
- Each category is a horizontal scroll row or accordion section
- Video player using expo-av with full-screen support
- Source videos from YouTube (embed via WebView) or bundle short clips
- Each video card shows: thumbnail, title, size class, brief description

---

## Navigation Structure
```
Landing Page (/)
  └── Tab Navigator (/tabs)
        ├── Shower   (/tabs/shower)
        ├── Compass  (/tabs/compass)
        ├── Map      (/tabs/map)
        └── Videos   (/tabs/videos)
```

---

## Implementation Order

### Phase 1 — Scaffold
1. Initialize Expo project with Expo Router
2. Set up tab navigation with placeholder screens
3. Install core dependencies (listed above)
4. Create shared theme file (colors, fonts, spacing)

### Phase 2 — Data Layer
5. Create `MeteoriteLanding` TypeScript type matching CSV columns
6. Build CSV parser service (papaparse or custom) to load `Meteorite_Landings.csv` on app start
7. Filter out invalid rows (missing lat/long, invalid mass)
8. Utility: Haversine distance calculator
9. Utility: sort/filter helpers for mass, year, distance

### Phase 3 — Landing Page
9. Star-field background (animated dots or Skia)
10. Title animation (fade in + glow)
11. CTA button → navigate to tabs

### Phase 4 — Map
12. Integrate react-native-maps
13. Plot meteorite markers from CSV data
14. Marker clustering
15. Bottom sheet for site details
16. Filter controls (radius, mass, year)

### Phase 5 — Compass
17. expo-location for user position
18. expo-sensors magnetometer for heading
19. Compute bearing to nearest site
20. Animate compass needle
21. Info card with site details

### Phase 6 — Meteor Animation
22. Particle system (Reanimated or Skia)
23. Randomized meteor properties
24. Interactive controls (frequency slider)
25. Tap-to-reveal fact overlay

### Phase 7 — Videos
26. Curate video list by size category
27. Video player with expo-av or YouTube WebView
28. Category layout (sections or accordion)
29. Thumbnail + metadata cards

### Phase 8 — Polish
30. Loading states and error handling
31. Haptic feedback on interactions (expo-haptics)
32. Sound effects for meteor animation (optional)
33. Dark mode as default, consistent theming
34. Test on iOS and Android
35. Deploy with EAS Build

---

## File Structure
```
kronos/
├── app/
│   ├── _layout.tsx          # Root layout
│   ├── index.tsx            # Landing page
│   └── tabs/
│       ├── _layout.tsx      # Tab navigator
│       ├── shower.tsx       # Meteor animation
│       ├── compass.tsx      # Compass
│       ├── map.tsx          # Nearby sites map
│       └── videos.tsx       # Impact videos
├── components/
│   ├── MeteorParticle.tsx
│   ├── CompassNeedle.tsx
│   ├── SiteMarker.tsx
│   ├── SiteDetailSheet.tsx
│   ├── VideoCard.tsx
│   └── StarField.tsx
├── services/
│   ├── meteoriteData.ts     # Parse CSV + typed data access
│   └── location.ts          # Location + distance utils
├── utils/
│   ├── haversine.ts
│   ├── bearing.ts
│   └── filters.ts
├── constants/
│   ├── theme.ts
│   └── videos.ts            # Curated video list
├── assets/
│   └── ...
├── Meteorite_Landings.csv   # Source data (~45k rows)
└── plan.md
```
