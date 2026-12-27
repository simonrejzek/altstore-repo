import { writeFileSync } from "node:fs";
import { BASE, releases } from "./source.config.mjs";
const img = (f) => `${BASE}/img/${f}`;
const source = {
  name: "Simon Rejzek",
  identifier: "me.rejzek.altstore-repo",
  version: 2,
  subtitle: "Apps by Simon Rejzek, signed by you.",
  description: "Personal AltStore source of Simon Rejzek (rejzek.me). Updates show up in AltStore and SideStore automatically.",
  iconURL: img("simon.png"),
  headerURL: img("header.jpg"),
  website: BASE,
  tintColor: "#000000",
  featuredApps: ["com.simonrejzek.tempo"],
  apps: [{
    name: "Tempo",
    bundleIdentifier: "com.simonrejzek.tempo",
    developerName: "Simon Rejzek",
    subtitle: "Recovery, strain and sleep from your strap.",
    localizedDescription: "Tempo reads your strap over Bluetooth and turns it into daily Recovery, Strain and Sleep scores, with a Health Monitor, Stress Monitor, activity tracking, journal, nutrition and home-screen widgets.\n\nAlso talks to HidrateSpark bottles and heart-rate straps, and can write your sleep, HRV, resting heart rate, respiratory rate, SpO2, steps and heart rate to Apple Health.\n\nNo account and no server: your data is stored and your scores are calculated on your phone.",
    iconURL: img("tempo-icon.png"),
    tintColor: "#000000",
    category: "lifestyle",
    screenshots: ["home", "recovery", "sleep", "strain", "healthMonitor"].map((s) => ({ imageURL: img(`shot-${s}.jpg`), width: 1290, height: 2796 })),
    versions: releases["com.simonrejzek.tempo"],
    appPermissions: {
      entitlements: ["com.apple.developer.healthkit", "com.apple.developer.healthkit.access", "keychain-access-groups", "get-task-allow"],
      privacy: {
        NSBluetoothAlwaysUsageDescription: "Tempo connects to your WHOOP, Amazfit Helio, heart-rate strap and smart bottle over Bluetooth to record heart rate, sleep, activity and water intake.",
        NSCameraUsageDescription: "Tempo uses the camera to scan product barcodes, photograph meals and add photos to a coach conversation.",
        NSFaceIDUsageDescription: "Tempo uses Face ID to protect your saved sign-in.",
        NSHealthShareUsageDescription: "Tempo reads heart rate, HRV, sleep, activity and nutrition data to calculate your scores and fill in your food log, and blood pressure readings from your cuff to calibrate its blood pressure estimate.",
        NSHealthUpdateUsageDescription: "Tempo saves the sleep, HRV, resting heart rate, respiratory rate, blood oxygen, steps and heart rate it measures with your strap to Apple Health.",
        NSLocalNetworkUsageDescription: "Tempo loads its demo data from the control server on your Mac.",
        NSLocationAlwaysAndWhenInUseUsageDescription: "Tempo uses your location to keep recording a workout route while the screen is off.",
        NSLocationAlwaysUsageDescription: "Tempo uses your location to keep recording a workout route while the screen is off.",
        NSLocationWhenInUseUsageDescription: "Tempo uses your location to record the route and distance of outdoor workouts.",
        NSMicrophoneUsageDescription: "Tempo uses the microphone only when you record audio or video.",
        NSMotionUsageDescription: "Tempo uses motion data to count steps and detect movement during activities.",
        NSPhotoLibraryAddUsageDescription: "Tempo saves the share pictures you download to your photo library.",
        NSPhotoLibraryUsageDescription: "Tempo lets you choose photos, for example your profile picture or a meal.",
      },
    },
  }],
  news: [{
    title: "Tempo is here",
    identifier: "tempo-0.1.0",
    caption: "Recovery, strain and sleep from your strap. Everything stays on your phone.",
    date: "2026-12-19",
    tintColor: "#000000",
    imageURL: img("header.jpg"),
    notify: false,
    appID: "com.simonrejzek.tempo",
  }],
};
// Legacy per-app fields: AltStore 1.x and SideStore read these instead of versions[].
for (const app of source.apps) {
  const v = app.versions[0];
  Object.assign(app, { version: v.version, versionDate: v.date, versionDescription: v.localizedDescription, downloadURL: v.downloadURL, size: v.size });
}
writeFileSync(new URL("./public/source.json", import.meta.url), JSON.stringify(source, null, 2) + "\n");
console.log("wrote public/source.json");
