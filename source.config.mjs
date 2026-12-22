// Edit this, then run: node build.mjs  (writes public/source.json)
export const BASE = "https://altstore-repo.rejzek.me";
export const releases = {
  "com.simonrejzek.tempo": [
    { version: "0.4.0", buildVersion: "9", date: "2026-12-22", size: 225990746, minOSVersion: "18.0", sha256: "8174b821a84a686e2c28649d0e1f00ace3c1dcfad63d9539dcaef591c5d19b8e",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.4.0/Tempo-0.4.0.ipa",
      localizedDescription: "Strap motion during strength workouts, as a first test of rep counting.\n• While a strength workout is open, Tempo asks your WHOOP 5.0 for fast motion and records it. This has not yet been tried on a real workout.\n• If the strap counts your reps after a set, its count shows next to yours. It only replaces your number if you tap it.\n• The recording goes to your Tempo server to improve the counting. It is deleted there when you delete the workout.\n• The strap uses more battery during strength workouts.\n• Your data and sign-in carry over." },
    { version: "0.3.0", buildVersion: "8", date: "2026-12-22", size: 226344144, minOSVersion: "18.0", sha256: "3cde43bfa2593159f17ba4b144a59e19fe29c38b32adaaadf1144c29c3f4c8f9",
      downloadURL: "https://github.com/simonrejzek/altstore-repo/releases/download/tempo-0.3.0/Tempo-0.3.0.ipa",
      localizedDescription: "ChatGPT sign-in and much lower memory use.\n• Coach and food photos can use your ChatGPT plan. Not yet tried with a real account; OpenAI may refuse it. API keys keep working.\n• Much lower memory use, so iOS should close the app less often.\n• The keyboard no longer covers the message box in Coach.\n• Tempo sends iOS crash reports to its server: codes and code positions, not health data.\n• Your data and sign-in carry over." },
  ],
};
