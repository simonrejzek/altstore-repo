// Edit this, then run: node build.mjs  (writes public/source.json)
export const BASE = "https://altstore-repo.rejzek.me";
export const releases = {
  "com.simonrejzek.tempo": [
    { version: "0.2.1", buildVersion: "7", date: "2026-12-22", size: 224660106, minOSVersion: "18.0", sha256: "9573c20a28dd3dddfa71728afcf8823f25017ab077674b772ae2f6a177182667",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.2.1/Tempo-0.2.1.ipa",
      localizedDescription: "Records more from your WHOOP.\n• Saves movement, steps, the SpO2 signal and the asleep/awake signal second by second, and uploads them. Not yet tested on a real strap.\n• Latest screen fixes built in.\n• Your data and sign-in carry over." },
    { version: "0.2.0", buildVersion: "6", date: "2026-12-22", size: 224300117, minOSVersion: "18.0", sha256: "4b4b412de3f745b63808c926628fb60a765dc9d83112f616cb7fc24200aa2910",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.2.0/Tempo-0.2.0.ipa",
      localizedDescription: "Tempo rebuilt.\n• Screens and features now update by themselves, without a new install. A new install is needed only for native changes.\n• Your data and sign-in carry over; the old files are left in place.\n• WHOOP alarms set from the sleep planner.\n• Background sync and upload fixes.\n• New strap code, not yet proven on every strap.\n• Not in this version yet: the ECG hand animation (a still picture is shown), extra bottle control, glow and sound pages, and renamed workout labels." },
    { version: "0.1.4", buildVersion: "5", date: "2026-12-19", size: 329093675, minOSVersion: "18.0", sha256: "f61e5809479f9c181351a7eba7fd0fa9cfb3345133a94953db9cdd171b259ccd",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.1.4/Tempo-0.1.4.ipa",
      localizedDescription: "ECG rebuilt to match WHOOP.\n• ECG Instructions screen with the wrist picture and LEFT / RIGHT.\n• Hand animation, then Calibrating, then a sweeping live trace with your live heart rate.\n• 30 second countdown, contact lost restarts the reading.\n• ECG reading successful → SAVE → Add symptoms → ECG details." },
    { version: "0.1.3", buildVersion: "4", date: "2026-12-19", size: 328390047, minOSVersion: "18.0", sha256: "444becc500811735b6a616e5fec2953301ff6f1cfae51ba95cbfe8b7c15ee6fd",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.1.3/Tempo-0.1.3.ipa",
      localizedDescription: "Smooth live ECG.\n• The ECG waveform now draws continuously while you record, like WHOOP, instead of jumping once a second." },
    { version: "0.1.2", buildVersion: "3", date: "2026-12-19", size: 328387152, minOSVersion: "18.0", sha256: "d7ca945581bf961c81a13da6edadc847ad1b9477dc8984d8175336c85951dc2b",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.1.2/Tempo-0.1.2.ipa",
      localizedDescription: "ECG fixed.\n• Tempo now starts the ECG the way the WHOOP app does; the old build sent the stop signal instead of start.\n• Live ECG waveform from the strap while you record.\n• Pick the wrist you wear your WHOOP on (left or right) before each reading, like WHOOP." },
    { version: "0.1.1", buildVersion: "2", date: "2026-12-19", size: 328376260, minOSVersion: "18.0", sha256: "306d511f901a573c58d2b289b025b3023420af4c49ed6f998f4366f76440916e",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.1.1/Tempo-0.1.1.ipa",
      localizedDescription: "ECG on WHOOP MG.\n• Take an ECG from Health → Heart Screener: place your fingers, calibrating, then the live waveform for 30 seconds, like WHOOP.\n• Heart Screener shows your last reading and all ECG reports.\n• The WHOOP device page shows the WHOOP photo, and the firmware warning is gone.\n• A Helio strap that is no longer paired disappears from Devices; add it again from Add device." },
    { version: "0.1.0", buildVersion: "1", date: "2026-12-19", size: 328292428, minOSVersion: "18.0", sha256: "2da8c47d5b0c2fea9a7fe8a98178171c918b03d57d745f91a6475a7a555eae7c",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.1.0/Tempo-0.1.0.ipa",
      localizedDescription: "First public build.\n• Sign in with your Tempo account (checked by the server); nothing syncs until you do.\n• Apple Health export: sleep, HRV, resting heart rate, respiratory rate, SpO2, steps, heart rate.\n• HidrateSpark bottle sync fixes.\n• ECG on WHOOP MG (beta, in the developer menu)." },
  ],
};
