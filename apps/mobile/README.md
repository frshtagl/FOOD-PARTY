# FOOD-PARTY Mobile Prototype

This is the first Expo / React Native prototype for Android and iOS.

## Current capabilities

- Map-first home screen.
- Demo city selection for Lahore, Karachi, Islamabad, and Multan.
- Clearly labelled sample public-venue markers.
- Meal and chai/coffee filters.
- Quiet, a little conversation, and open-to-talking preferences.
- Duration selection.
- Optional foreground location permission to center the map on the device.
- Simulated one-to-one matching, proposal, confirmation, and feedback flow.

## Important prototype limitations

- Venue records are synthetic demo data, not real businesses.
- The default Lahore view is a demo area only; the pilot city has not been selected.
- There are no real users, accounts, backend, live availability, or matching service.
- No location is uploaded, stored, or tracked in the background by this prototype.
- The sample match is not a real person.
- Requests, meetings, and feedback are not persisted.
- Safety and reporting screens are not yet implemented.

## Requirements

- Node.js 22.13 or newer for Expo SDK 58.
- npm.
- Expo Go for initial device preview.
- Android or iOS device, or an emulator/simulator.

## Run locally

From this directory:

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or launch an emulator from the Expo CLI.

For a TypeScript check:

```bash
npm run typecheck
```

## Map configuration

The prototype uses `react-native-maps`. Expo Go includes this library for development preview.

For standalone Android builds, configure a Google Maps API key:
1. Create a Google Cloud project.
2. Enable Maps SDK for Android.
3. Create an API key and restrict it to the Android package `com.foodparty.app` and the relevant signing certificate.
4. Copy `.env.example` to `.env`.
5. Set `GOOGLE_MAPS_API_KEY` in `.env`.
6. Create a new native build after configuring the key.

The iOS prototype uses the platform's default Apple Maps provider. If a different provider is selected later, its setup will be documented separately.

Do not use an `EXPO_PUBLIC_` variable for private server credentials. Client-side variables are bundled into the app and are visible to users.

## Next engineering milestones

1. Review this map prototype on real Android and iOS devices.
2. Improve map/list accessibility and empty states.
3. Select the Pakistan pilot city after user research.
4. Choose a production map and venue-data provider.
5. Design and implement backend contracts before connecting real matching.
