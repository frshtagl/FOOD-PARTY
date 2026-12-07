import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as Location from "expo-location";
import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  Region,
} from "react-native-maps";

import { CITIES, DEMO_VENUES, DemoVenue } from "./src/data/demoVenues";
import { colors } from "./src/theme";

type Activity = "meal" | "chai";
type ConversationMode = "quiet" | "light" | "open";
type Flow = "map" | "matching" | "proposal" | "confirmed" | "feedback";

const INITIAL_CITY = CITIES.find((city) => city.id === "lahore") ?? CITIES[0];

function ChoiceChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

function PrimaryButton({
  label,
  onPress,
  secondary = false,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.primaryButton, secondary && styles.secondaryButton]}
    >
      <Text style={[styles.primaryButtonText, secondary && styles.secondaryButtonText]}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const mapRef = useRef<MapView | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(INITIAL_CITY.id);
  const [region, setRegion] = useState<Region>(INITIAL_CITY.region);
  const [selectedActivity, setSelectedActivity] = useState<Activity>("meal");
  const [conversationMode, setConversationMode] = useState<ConversationMode>("quiet");
  const [duration, setDuration] = useState<30 | 45 | 60>(45);
  const [timeWindow, setTimeWindow] = useState<"soon" | "later">("soon");
  const [costMode, setCostMode] = useState<"separate" | "agree">("separate");
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>("lahore-meal");
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [flow, setFlow] = useState<Flow>("map");
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [locationMode, setLocationMode] = useState<"demo" | "device">("demo");

  const selectedCity = CITIES.find((city) => city.id === selectedCityId) ?? null;
  const visibleVenues = useMemo(
    () =>
      DEMO_VENUES.filter(
        (venue) =>
          venue.cityId === selectedCityId && venue.activity === selectedActivity,
      ),
    [selectedCityId, selectedActivity],
  );
  const selectedVenue =
    visibleVenues.find((venue) => venue.id === selectedVenueId) ?? visibleVenues[0] ?? null;

  const chooseCity = (cityId: string) => {
    const city = CITIES.find((item) => item.id === cityId);
    if (!city) return;
    setSelectedCityId(city.id);
    setLocationMode("demo");
    setHasLocationPermission(false);
    setSelectedVenueId(null);
    setRegion(city.region);
    mapRef.current?.animateToRegion(city.region, 500);
    setCityPickerOpen(false);
  };

  const centerOnMyArea = async () => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        Alert.alert(
          "Location not enabled",
          "You can still explore by choosing a city manually. FOOD-PARTY does not need background location for this prototype.",
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      const nextRegion: Region = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        latitudeDelta: 0.045,
        longitudeDelta: 0.045,
      };
      setHasLocationPermission(true);
      setLocationMode("device");
      setSelectedCityId(null);
      setSelectedVenueId(null);
      setRegion(nextRegion);
      mapRef.current?.animateToRegion(nextRegion, 500);
    } catch {
      Alert.alert(
        "Couldn't get your location",
        "Please choose a city manually. Your location is not saved or sent anywhere by this prototype.",
      );
    }
  };

  const startMatching = () => {
    if (!selectedVenue) {
      Alert.alert("Choose a demo venue", "Select a sample public venue on the map first.");
      return;
    }
    setFlow("matching");
  };

  const resetFlow = () => setFlow("map");

  const cityLabel =
    locationMode === "device"
      ? "My area"
      : selectedCity
        ? selectedCity.name + " · demo"
        : "Choose a city";

  const renderFlow = () => {
    if (flow === "matching") {
      return (
        <View style={styles.sheetContent}>
          <View style={styles.sheetHandle} />
          <Text style={styles.eyebrow}>DEMO MATCHING</Text>
          <Text style={styles.sheetTitle}>Finding one compatible person</Text>
          <Text style={styles.bodyText}>
            Your request is private. This prototype does not publish your live
            location or connect to real users.
          </Text>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>{selectedVenue?.name ?? "Sample venue"}</Text>
            <Text style={styles.summaryLine}>
              {selectedActivity === "meal" ? "Meal" : "Chai / coffee"} · {duration} minutes
            </Text>
            <Text style={styles.summaryLine}>When: {timeWindow === "soon" ? "Soon" : "Later today"}</Text>
            <Text style={styles.summaryLine}>Cost: {costMode === "separate" ? "Each pays their own way" : "Agree before confirming"}</Text>
            <Text style={styles.summaryLine}>
              {conversationMode === "quiet"
                ? "Quiet company"
                : conversationMode === "light"
                  ? "A little conversation"
                  : "Open to talking"}
            </Text>
            <Text style={styles.demoNote}>SIMULATED FLOW — NO REAL MATCH SEARCH</Text>
          </View>
          <PrimaryButton label="Preview a sample match" onPress={() => setFlow("proposal")} />
          <PrimaryButton label="Cancel request" onPress={resetFlow} secondary />
        </View>
      );
    }

    if (flow === "proposal") {
      return (
        <View style={styles.sheetContent}>
          <View style={styles.sheetHandle} />
          <Text style={styles.eyebrow}>SAMPLE MATCH · DEMO ONLY</Text>
          <Text style={styles.sheetTitle}>A possible companion</Text>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>D</Text>
            </View>
            <View style={styles.profileCopy}>
              <Text style={styles.profileName}>Demo member</Text>
              <Text style={styles.mutedText}>Sample profile · not a real person</Text>
            </View>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>Proposed shared moment</Text>
            <Text style={styles.summaryLine}>
              {selectedVenue?.name ?? "Sample public venue"}
            </Text>
            <Text style={styles.summaryLine}>
              {selectedActivity === "meal" ? "Meal" : "Chai / coffee"} · {duration} minutes
            </Text>
            <Text style={styles.summaryLine}>When: {timeWindow === "soon" ? "Soon" : "Later today"}</Text>
            <Text style={styles.summaryLine}>
              {conversationMode === "quiet"
                ? "Quiet · conversation not expected"
                : conversationMode === "light"
                  ? "A little conversation · optional"
                  : "Open to talking · only if mutually welcome"}
            </Text>
            <Text style={styles.summaryLine}>Cost: {costMode === "separate" ? "Each pays their own way" : "Agree before confirming"}</Text>
          </View>
          <Text style={styles.bodyText}>
            In the real app, both people must accept the same public venue,
            time, activity, duration and cost expectation before a meeting is confirmed.
          </Text>
          <PrimaryButton label="Accept sample proposal" onPress={() => setFlow("confirmed")} />
          <PrimaryButton label="Decline" onPress={resetFlow} secondary />
        </View>
      );
    }

    if (flow === "confirmed") {
      return (
        <View style={styles.sheetContent}>
          <View style={styles.sheetHandle} />
          <Text style={styles.eyebrow}>DEMO CONFIRMATION</Text>
          <Text style={styles.sheetTitle}>The plan is agreed</Text>
          <Text style={styles.bodyText}>
            This is a simulated confirmation. No booking, notification or real
            person is involved.
          </Text>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>{selectedVenue?.name ?? "Sample venue"}</Text>
            <Text style={styles.summaryLine}>Public venue · demo location</Text>
            <Text style={styles.summaryLine}>
              {selectedActivity === "meal" ? "Meal" : "Chai / coffee"} · {duration} minutes
            </Text>
            <Text style={styles.summaryLine}>Interaction: {conversationMode === "quiet" ? "Quiet" : conversationMode === "light" ? "A little conversation" : "Open to talking"}</Text>
            <Text style={styles.summaryLine}>Cost: {costMode === "separate" ? "Each pays their own way" : "Agree before confirming"}</Text>
          </View>
          <PrimaryButton label="End sample meeting" onPress={() => setFlow("feedback")} />
          <PrimaryButton label="Cancel demo" onPress={resetFlow} secondary />
        </View>
      );
    }

    return (
      <View style={styles.sheetContent}>
        <View style={styles.sheetHandle} />
        <Text style={styles.eyebrow}>PRIVATE DEMO FEEDBACK</Text>
        <Text style={styles.sheetTitle}>How did the experience feel?</Text>
        <Text style={styles.bodyText}>
          In the real product, feedback will be optional and private. It will
          focus on respect, comfort and whether the agreed interaction preference
          was respected.
        </Text>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Prototype complete</Text>
          <Text style={styles.summaryLine}>No rating has been stored or sent.</Text>
        </View>
        <PrimaryButton label="Finish demo" onPress={resetFlow} />
      </View>
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        region={region}
        onRegionChangeComplete={setRegion}
        provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
        showsUserLocation={hasLocationPermission}
        showsMyLocationButton={false}
        showsCompass={false}
        toolbarEnabled={false}
        loadingEnabled
      >
        {visibleVenues.map((venue: DemoVenue) => (
          <Marker
            key={venue.id}
            coordinate={venue.coordinate}
            title={venue.name}
            description="Demo venue only — not a real business listing."
            pinColor={selectedVenue?.id === venue.id ? colors.green : colors.gold}
            onPress={() => setSelectedVenueId(venue.id)}
          />
        ))}
      </MapView>

      <View style={styles.topOverlay}>
        <View style={styles.brandRow}>
          <View>
            <Text style={styles.brand}>FOOD-PARTY</Text>
            <Text style={styles.tagline}>Together, without the pressure.</Text>
          </View>
          <View style={styles.prototypeBadge}>
            <Text style={styles.prototypeBadgeText}>PROTOTYPE</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => setCityPickerOpen(true)}
          style={styles.locationPill}
        >
          <Text style={styles.locationIcon}>⌖</Text>
          <Text style={styles.locationText}>{cityLabel}</Text>
          <Text style={styles.chevron}>⌄</Text>
        </Pressable>

        <View style={styles.activityRow}>
          <ChoiceChip
            label="🍽  Meal"
            selected={selectedActivity === "meal"}
            onPress={() => {
              setSelectedActivity("meal");
              setSelectedVenueId(null);
            }}
          />
          <ChoiceChip
            label="☕  Chai / coffee"
            selected={selectedActivity === "chai"}
            onPress={() => {
              setSelectedActivity("chai");
              setSelectedVenueId(null);
            }}
          />
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Center map on my area"
        onPress={centerOnMyArea}
        style={styles.myLocationButton}
      >
        <Text style={styles.myLocationIcon}>◎</Text>
      </Pressable>

      <View style={styles.bottomArea}>
        <View style={styles.venueCard}>
          <View style={styles.cardTopLine}>
            <Text style={styles.eyebrow}>PUBLIC PLACES · SAMPLE DATA</Text>
            <View style={styles.demoDot} />
            <Text style={styles.demoLabel}>DEMO</Text>
          </View>

          {selectedVenue ? (
            <>
              <Text style={styles.venueName}>{selectedVenue.name}</Text>
              <Text style={styles.venueArea}>{selectedVenue.area} · sample venue</Text>
            </>
          ) : (
            <>
              <Text style={styles.venueName}>
                {locationMode === "device" ? "Your area is centered" : "Choose a sample venue"}
              </Text>
              <Text style={styles.venueArea}>
                {locationMode === "device"
                  ? "Live venue search is not connected in this prototype."
                  : "Tap a map marker to preview a public meeting place."}
              </Text>
            </>
          )}

          <View style={styles.divider} />
          <Text style={styles.preferenceLabel}>What kind of company feels right?</Text>
          <View style={styles.preferenceRow}>
            <ChoiceChip
              label="Quiet"
              selected={conversationMode === "quiet"}
              onPress={() => setConversationMode("quiet")}
            />
            <ChoiceChip
              label="A little talk"
              selected={conversationMode === "light"}
              onPress={() => setConversationMode("light")}
            />
            <ChoiceChip
              label="Open to talk"
              selected={conversationMode === "open"}
              onPress={() => setConversationMode("open")}
            />
          </View>

          <View style={styles.durationRow}>
            <Text style={styles.durationLabel}>Duration</Text>
            {[30, 45, 60].map((minutes) => (
              <ChoiceChip
                key={minutes}
                label={minutes + " min"}
                selected={duration === minutes}
                onPress={() => setDuration(minutes as 30 | 45 | 60)}
              />
            ))}
          </View>
          <View style={styles.durationRow}>
            <Text style={styles.durationLabel}>When</Text>
            <ChoiceChip label="Soon" selected={timeWindow === "soon"} onPress={() => setTimeWindow("soon")} />
            <ChoiceChip label="Later today" selected={timeWindow === "later"} onPress={() => setTimeWindow("later")} />
          </View>
          <View style={styles.durationRow}>
            <Text style={styles.durationLabel}>Cost</Text>
            <ChoiceChip label="Separate bills" selected={costMode === "separate"} onPress={() => setCostMode("separate")} />
            <ChoiceChip label="Agree first" selected={costMode === "agree"} onPress={() => setCostMode("agree")} />
          </View>

          <PrimaryButton label="Find one person" onPress={startMatching} />
          <Text style={styles.safetyCaption}>
            No live people pins · No background tracking · Public places only
          </Text>
        </View>

        <View style={styles.tabBar}>
          <TabButton label="Map" symbol="⌖" active disabled onPress={() => {}} />
          <TabButton label="Requests" symbol="↗" active={false} onPress={() => Alert.alert("Coming next", "The real request inbox will be built in a later milestone.")} />
          <TabButton label="Profile" symbol="◯" active={false} onPress={() => Alert.alert("Coming next", "Profiles, privacy controls and account settings are planned for a later milestone.")} />
        </View>
      </View>

      <Modal
        visible={cityPickerOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setCityPickerOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Choose an area</Text>
            <Text style={styles.bodyText}>
              These are demo map areas. The Pakistan pilot city has not been selected yet.
            </Text>
            <ScrollView style={styles.cityList}>
              {CITIES.map((city) => (
                <Pressable
                  key={city.id}
                  onPress={() => chooseCity(city.id)}
                  style={styles.cityOption}
                >
                  <Text style={styles.cityOptionName}>{city.name}</Text>
                  <Text style={styles.cityOptionMeta}>
                    {selectedCityId === city.id ? "Selected demo area" : "Preview sample venues"}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
            <PrimaryButton label="Close" onPress={() => setCityPickerOpen(false)} secondary />
          </View>
        </View>
      </Modal>

      <Modal
        visible={flow !== "map"}
        transparent
        animationType="slide"
        onRequestClose={resetFlow}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>{renderFlow()}</View>
        </View>
      </Modal>
    </View>
  );
}

function TabButton({
  label,
  symbol,
  active,
  onPress,
  disabled = false,
}: {
  label: string;
  symbol: string;
  active: boolean;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={styles.tabButton}
    >
      <Text style={[styles.tabSymbol, active && styles.tabActive]}>{symbol}</Text>
      <Text style={[styles.tabLabel, active && styles.tabActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.map },
  topOverlay: {
    position: "absolute",
    top: 12,
    left: 16,
    right: 16,
    gap: 12,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  brand: { color: colors.green, fontSize: 21, fontWeight: "900", letterSpacing: 1.1 },
  tagline: { color: colors.inkMuted, fontSize: 11, marginTop: 1 },
  prototypeBadge: {
    backgroundColor: colors.green,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  prototypeBadgeText: { color: "#FFFFFF", fontSize: 9, fontWeight: "800", letterSpacing: 0.8 },
  locationPill: {
    minHeight: 44,
    backgroundColor: colors.card,
    borderRadius: 15,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    shadowColor: "#172B23",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  locationIcon: { color: colors.green, fontSize: 21, fontWeight: "700" },
  locationText: { color: colors.ink, fontSize: 13, fontWeight: "700", flex: 1 },
  chevron: { color: colors.inkMuted, fontSize: 19 },
  activityRow: { flexDirection: "row", gap: 8 },
  chip: {
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  chipSelected: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  chipTextSelected: { color: "#FFFFFF" },
  myLocationButton: {
    position: "absolute",
    right: 18,
    bottom: 450,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#172B23",
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  myLocationIcon: { color: colors.green, fontSize: 27, lineHeight: 31 },
  bottomArea: { position: "absolute", left: 0, right: 0, bottom: 0, gap: 0 },
  venueCard: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 12,
    gap: 8,
  },
  cardTopLine: { flexDirection: "row", alignItems: "center", gap: 6 },
  eyebrow: { color: colors.inkMuted, fontSize: 9, fontWeight: "900", letterSpacing: 1.1 },
  demoDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gold },
  demoLabel: { color: colors.goldDark, fontSize: 9, fontWeight: "900" },
  venueName: { color: colors.green, fontSize: 18, fontWeight: "800" },
  venueArea: { color: colors.inkMuted, fontSize: 11, marginTop: -4 },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 2 },
  preferenceLabel: { color: colors.ink, fontSize: 11, fontWeight: "800" },
  preferenceRow: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  durationRow: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  durationLabel: { color: colors.inkMuted, fontSize: 10, fontWeight: "700", marginRight: 2 },
  primaryButton: {
    minHeight: 47,
    borderRadius: 15,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    marginTop: 2,
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
  secondaryButton: { backgroundColor: colors.softGreen, borderWidth: 1, borderColor: colors.line },
  secondaryButtonText: { color: colors.green },
  safetyCaption: { color: colors.inkMuted, textAlign: "center", fontSize: 9, marginTop: 1 },
  tabBar: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    height: 59,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 4,
  },
  tabButton: { flex: 1, alignItems: "center", justifyContent: "center", gap: 1 },
  tabSymbol: { color: colors.inkMuted, fontSize: 19 },
  tabLabel: { color: colors.inkMuted, fontSize: 9, fontWeight: "700" },
  tabActive: { color: colors.green, fontWeight: "900" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 35, 29, 0.38)",
    justifyContent: "flex-end",
  },
  modalCard: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 10,
    paddingBottom: 28,
    paddingHorizontal: 20,
    maxHeight: "86%",
  },
  sheetContent: { gap: 12, paddingBottom: 4 },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#C8CEC5",
    alignSelf: "center",
    marginBottom: 5,
  },
  sheetTitle: { color: colors.green, fontSize: 23, fontWeight: "900" },
  bodyText: { color: colors.inkMuted, fontSize: 12, lineHeight: 18 },
  summaryBox: {
    backgroundColor: colors.card,
    borderRadius: 17,
    padding: 14,
    gap: 5,
    borderWidth: 1,
    borderColor: colors.line,
  },
  summaryTitle: { color: colors.green, fontSize: 14, fontWeight: "800" },
  summaryLine: { color: colors.inkMuted, fontSize: 11, lineHeight: 16 },
  demoNote: { color: colors.goldDark, fontSize: 9, fontWeight: "900", marginTop: 4, letterSpacing: 0.7 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.softGreen,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { color: colors.green, fontSize: 18, fontWeight: "900" },
  profileCopy: { flex: 1, gap: 3 },
  profileName: { color: colors.ink, fontSize: 14, fontWeight: "800" },
  mutedText: { color: colors.inkMuted, fontSize: 10 },
  cityList: { marginVertical: 8 },
  cityOption: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  cityOptionName: { color: colors.ink, fontSize: 14, fontWeight: "800" },
  cityOptionMeta: { color: colors.inkMuted, fontSize: 10, marginTop: 3 },
});
