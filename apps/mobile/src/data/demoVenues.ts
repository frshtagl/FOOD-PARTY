import { Region } from "react-native-maps";

export type Activity = "meal" | "chai";

export type CityOption = {
  id: string;
  name: string;
  region: Region;
};

export type DemoVenue = {
  id: string;
  cityId: string;
  name: string;
  area: string;
  activity: Activity;
  coordinate: {
    latitude: number;
    longitude: number;
  };
};

export const CITIES: CityOption[] = [
  {
    id: "lahore",
    name: "Lahore",
    region: { latitude: 31.5204, longitude: 74.3587, latitudeDelta: 0.075, longitudeDelta: 0.075 },
  },
  {
    id: "karachi",
    name: "Karachi",
    region: { latitude: 24.8607, longitude: 67.0011, latitudeDelta: 0.09, longitudeDelta: 0.09 },
  },
  {
    id: "islamabad",
    name: "Islamabad",
    region: { latitude: 33.6844, longitude: 73.0479, latitudeDelta: 0.07, longitudeDelta: 0.07 },
  },
  {
    id: "multan",
    name: "Multan",
    region: { latitude: 30.1575, longitude: 71.5249, latitudeDelta: 0.08, longitudeDelta: 0.08 },
  },
];

export const DEMO_VENUES: DemoVenue[] = [
  { id: "lahore-meal", cityId: "lahore", name: "Sample restaurant", area: "Gulberg", activity: "meal", coordinate: { latitude: 31.5168, longitude: 74.3512 } },
  { id: "lahore-meal-2", cityId: "lahore", name: "Sample café", area: "Model Town", activity: "meal", coordinate: { latitude: 31.4836, longitude: 74.3267 } },
  { id: "lahore-chai", cityId: "lahore", name: "Sample chai spot", area: "Johar Town", activity: "chai", coordinate: { latitude: 31.4697, longitude: 74.2728 } },
  { id: "lahore-chai-2", cityId: "lahore", name: "Sample coffee place", area: "DHA", activity: "chai", coordinate: { latitude: 31.4715, longitude: 74.3852 } },

  { id: "karachi-meal", cityId: "karachi", name: "Sample restaurant", area: "Clifton", activity: "meal", coordinate: { latitude: 24.8138, longitude: 67.0305 } },
  { id: "karachi-chai", cityId: "karachi", name: "Sample chai spot", area: "PECHS", activity: "chai", coordinate: { latitude: 24.8714, longitude: 67.0632 } },

  { id: "islamabad-meal", cityId: "islamabad", name: "Sample restaurant", area: "F-6", activity: "meal", coordinate: { latitude: 33.7294, longitude: 73.0752 } },
  { id: "islamabad-chai", cityId: "islamabad", name: "Sample coffee place", area: "Blue Area", activity: "chai", coordinate: { latitude: 33.7077, longitude: 73.0521 } },

  { id: "multan-meal", cityId: "multan", name: "Sample restaurant", area: "Gulgasht", activity: "meal", coordinate: { latitude: 30.1984, longitude: 71.4687 } },
  { id: "multan-chai", cityId: "multan", name: "Sample chai spot", area: "Bosan Road", activity: "chai", coordinate: { latitude: 30.2142, longitude: 71.4910 } },
];
