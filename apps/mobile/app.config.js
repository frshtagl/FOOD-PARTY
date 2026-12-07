module.exports = ({ config }) => ({
  ...config,
  name: "FOOD-PARTY",
  slug: "food-party",
  version: "0.1.0",
  orientation: "portrait",
  userInterfaceStyle: "light",
  scheme: "foodparty",
  ios: {
    ...config.ios,
    supportsTablet: true,
    bundleIdentifier: "com.foodparty.app",
  },
  android: {
    ...config.android,
    package: "com.foodparty.app",
  },
  plugins: [
    ...(config.plugins ?? []),
    [
      "expo-location",
      {
        locationWhenInUsePermission:
          "FOOD-PARTY uses your location only when you choose to center the map on your area.",
      },
    ],
    ...(process.env.GOOGLE_MAPS_API_KEY
      ? [
          [
            "react-native-maps",
            { androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY },
          ],
        ]
      : []),
  ],
});
