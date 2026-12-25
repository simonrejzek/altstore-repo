// Edit this, then run: node build.mjs  (writes public/source.json)
export const BASE = "https://altstore-repo.rejzek.me";
export const releases = {
  "com.simonrejzek.tempo": [
    { version: "0.6.0", buildVersion: "12", date: "2026-12-25", size: 260394818, minOSVersion: "18.0", sha256: "2a0344263ca944cea0a7684d3537b49308f72a55d74da873da9cc2bc7382bf2d",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.6.0/Tempo-0.6.0.ipa",
      localizedDescription: "Everything now runs on your phone.\n• No server and no sign-in: your data is stored and your scores are calculated on this phone.\n• Works without internet. Exercise pictures and guides are built in.\n• Widgets and the watch show the last scores the app calculated.\n• Install it over the old version. Deleting the app deletes your data, so keep iPhone backups on.\n• Tested in the simulator; strap sync with this version has not been tried on a phone yet." },
    { version: "0.5.1", buildVersion: "11", date: "2026-12-24", size: 227118064, minOSVersion: "18.0", sha256: "0bca0f5ba33f8013fd81cb12de5bd1add61ea10e27e7a82b6da2d4ff15ff5c85",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.5.1/Tempo-0.5.1.ipa",
      localizedDescription: "Your night should be there when you wake up.\n• Fixed: after a dropped connection Tempo could get stuck and stop syncing for the rest of the night.\n• iOS can now also wake Tempo in the background to sync the strap.\n• Your scores appear by themselves as soon as the data is in.\n• An orange arrow on the strap icon shows that data is still coming in, and the device page shows up to what time you have data.\n• Your data and sign-in carry over." },
    { version: "0.5.0", buildVersion: "10", date: "2026-12-23", size: 227101761, minOSVersion: "18.0", sha256: "4765b8959338600c119708f0b0afaa7a5dbf0d8da4396c4ad70b5d7feeb262b8",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.5.0/Tempo-0.5.0.ipa",
      localizedDescription: "Run recording with GPS.\n• Track Route now works: live distance and pace, also with the screen off, and a map of the route afterwards. Tested in the simulator only so far.\n• VO2 max can use your outdoor runs once you have three good ones of 15 minutes or more. It is an estimate.\n• Your route stays on this phone. For runs, speed, height and heart rate go to your Tempo server.\n• Bottle reminders: shows when the next one is due, and a button to test one.\n• Your data and sign-in carry over." },
    { version: "0.4.0", buildVersion: "9", date: "2026-12-22", size: 225990746, minOSVersion: "18.0", sha256: "8174b821a84a686e2c28649d0e1f00ace3c1dcfad63d9539dcaef591c5d19b8e",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.4.0/Tempo-0.4.0.ipa",
      localizedDescription: "Strap motion during strength workouts, as a first test of rep counting.\n• While a strength workout is open, Tempo asks your WHOOP 5.0 for fast motion and records it. This has not yet been tried on a real workout.\n• If the strap counts your reps after a set, its count shows next to yours. It only replaces your number if you tap it.\n• The recording goes to your Tempo server to improve the counting. It is deleted there when you delete the workout.\n• The strap uses more battery during strength workouts.\n• Your data and sign-in carry over." },
    { version: "0.3.0", buildVersion: "8", date: "2026-12-22", size: 226344144, minOSVersion: "18.0", sha256: "3cde43bfa2593159f17ba4b144a59e19fe29c38b32adaaadf1144c29c3f4c8f9",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.3.0/Tempo-0.3.0.ipa",
      localizedDescription: "ChatGPT sign-in and much lower memory use.\n• Coach and food photos can use your ChatGPT plan. Not yet tried with a real account; OpenAI may refuse it. API keys keep working.\n• Much lower memory use, so iOS should close the app less often.\n• The keyboard no longer covers the message box in Coach.\n• Tempo sends iOS crash reports to its server: codes and code positions, not health data.\n• Your data and sign-in carry over." },
  ],
};
