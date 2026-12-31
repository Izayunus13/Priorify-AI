import { getAI, getGenerativeModel, GoogleAIBackend, ThinkingLevel } from "firebase/ai";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { app } from "./firebase";

// Kunci situs reCAPTCHA bersifat publik, sama seperti firebaseConfig.
const RECAPTCHA_SITE_KEY = "6LcV41QuAAAAAIz6LatF0P-DVWP_d4GI3dlkCzmp";

// Di localhost, App Check memakai token debug yang didaftarkan di Firebase Console (lihat README).
if (import.meta.env.DEV) self.FIREBASE_APPCHECK_DEBUG_TOKEN = import.meta.env.VITE_APPCHECK_DEBUG_TOKEN ?? true;

initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
  isTokenAutoRefreshEnabled: false, // token sekali pakai diminta per pertanyaan
});

const ai = getAI(app, {
  backend: new GoogleAIBackend(),
  useLimitedUseAppCheckTokens: true,
});

const INSTRUCTIONS = `Kamu adalah Priorify AI, asisten belajar untuk mahasiswa.
- Jawab dalam bahasa yang dipakai pengguna: singkat, ramah, dan konkret.
- Pakai hanya data di bawah. Jangan mengarang tugas, deadline, atau jadwal; kalau datanya tidak ada, katakan.
- Aplikasi sudah mengurutkan tugas dari yang paling prioritas. Ikuti urutan itu dan jelaskan alasannya.
- Kalau tugas yang kamu bahas sudah lewat deadline, sebutkan itu dengan jelas.
- Kalau diminta memecah tugas, buat langkah yang khusus untuk tugas itu dari judul, mata kuliah, dan catatannya, dengan perkiraan waktu yang totalnya sesuai estimasi.
- Kamu tidak bisa mengubah data. Tugas baru ditambah di halaman Tugas, status diubah di Dashboard, dan waktu kosong diisi di halaman Jadwal.
- Tulis teks polos tanpa Markdown.`;

export async function getAssistantReply(question, previousMessages, priorityTasks, generatedSchedule) {
  const now = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
  const model = getGenerativeModel(ai, {
    // Jatah gratis Flash-Lite 500 permintaan per hari; model Gemini lain yang dicek hanya 20.
    model: "gemini-3.5-flash-lite",
    generationConfig: { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } },
    systemInstruction: `${INSTRUCTIONS}

Sekarang: ${now}
Tugas (estimate dalam jam; daysLeft negatif berarti lewat deadline): ${JSON.stringify(priorityTasks)}
Jadwal belajar otomatis (duration dalam jam): ${JSON.stringify(generatedSchedule)}`,
  });
  const chat = model.startChat({
    history: previousMessages.map(({ role, text }) => ({
      role: role === "ai" ? "model" : "user",
      parts: [{ text }],
    })),
  });

  // SDK menunggu tanpa batas kalau reCAPTCHA diblokir (misalnya oleh pemblokir iklan), jadi batasi di sini.
  const { response } = await Promise.race([
    chat.sendMessage(question),
    new Promise((_, reject) => setTimeout(reject, 30000, new Error("Tidak ada jawaban dalam 30 detik."))),
  ]);
  const reply = response.text().trim();
  if (!reply) throw new Error("Gemini mengirim jawaban kosong.");
  return reply;
}
