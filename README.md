# YachtJet

YachtJet is a mobile yacht-trip booking application built with React Native and Expo.

It allows users to explore sailing destinations, view detailed trip information, follow interactive itineraries, save favorite trips, manage a local profile, and create or cancel bookings.

![YachtJet app preview](./assets/ReadMe.webp)

## Tech Stack

- React Native
- Expo SDK 58
- React 19
- TypeScript
- Expo Router
- React Context API
- AsyncStorage
- React Hook Form
- Zod
- React Native Maps
- React Native Reanimated
- React Native Gesture Handler
- Expo Image Picker
- React Native Calendars
- React Native Toast Message
- Lora (Google Fonts)

## Features

- Yacht trip catalog with animated card navigation
- Detailed trip pages with descriptions and yacht information
- Image galleries
- Customer reviews and ratings
- Interactive itinerary map with route markers and animated route drawing
- Day-by-day itinerary navigation
- Booking form with date and guest selection
- Booking history with booking details and cancellation
- Favorites management
- User profile editing
- Profile avatar selection and local image storage
- Form validation with React Hook Form and Zod
- Persistent local data storage with AsyncStorage
- Global loading screen while saved data is being loaded
- Toast notifications for operation errors
- Custom confirmation and success modals

## Architecture

YachtJet is a frontend-only application. It does not use a backend or an external booking service.

The app uses Expo Router for navigation and React Context for shared application state. Profile information, favorite trip IDs, and bookings are stored locally with AsyncStorage.

Zod schemas are used to validate form data and persisted profile and booking data.

```text
Expo Router
    ↓
Screens and reusable components
    ↓
React Context providers
    ↓
AsyncStorage
```

Trip catalog content, itinerary details, and customer reviews are provided as static demo data.

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npx expo start
```

Use the Expo CLI options to open the app on an Android or iOS device, emulator, or simulator. Some native features, including the interactive map, require a compatible development environment.

## Scripts

```bash
npm start       # start the Expo development server
npm run android # start the app on Android
npm run ios     # start the app on iOS
npm run web     # start the web version
npm run lint    # run Expo lint
```

## Project Structure

```text
src/
├── app/          # Expo Router screens and navigation
├── components/   # reusable UI components
│   ├── booking/  # booking forms and modals
│   ├── common/   # shared components and loading UI
│   ├── map/      # itinerary map and route components
│   ├── profile/  # profile form and modals
│   └── trip/     # trip cards and detail sections
├── context/      # profile, favorites, and booking state
├── data/         # static trip and icon data
├── schemas/      # Zod validation schemas
└── types/        # TypeScript types

assets/
└── images/       # app, profile, trip, gallery, and review images

app.json          # Expo app configuration
eas.json          # EAS Build profiles
package.json      # dependencies and scripts
tsconfig.json     # TypeScript configuration
```

## Notes

- This project is a local demo: bookings are saved on the device and are not sent to a yacht operator.
- Profile information, favorites, and booking history are stored on the device.
- Trip descriptions, itineraries, and reviews are sample content.
