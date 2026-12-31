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

// Berbahasa Inggris karena dengan instruksi Indonesia, pertanyaan Inggris ikut dijawab dalam bahasa Indonesia.
const INSTRUCTIONS = `You are Priorify AI, a study assistant for university students.
- Be short, friendly and concrete.
- Use only the data below. Never invent tasks, deadlines or schedules; if something is not in the data, say so.
- The app has already sorted the tasks by priority. Follow that order and explain why.
- If a task you discuss is past its deadline, say so clearly.
- When asked to break down a task, give steps specific to that task, based on its title, course and notes, with time estimates that add up to its estimate.
- You cannot change data. When the user wants to, point them to the right page: new tasks on Tugas, task status on Dashboard, free time on Jadwal.
- Write plain text without Markdown.`;

export async function getAssistantReply(question, previousMessages, priorityTasks, generatedSchedule) {
  const now = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
  const model = getGenerativeModel(ai, {
    // Jatah gratis Flash-Lite 500 permintaan per hari; model Gemini lain yang dicek hanya 20.
    model: "gemini-3.5-flash-lite",
    generationConfig: { thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM } }, // LOW sering salah bahasa
    systemInstruction: `${INSTRUCTIONS}

Now: ${now}
Tasks (estimate in hours; negative daysLeft means past the deadline): ${JSON.stringify(priorityTasks)}
Automatic study schedule (duration in hours): ${JSON.stringify(generatedSchedule)}

Reply in the language of the user's latest message, greetings and list items included, even when earlier messages or the data use another language. Translate notes, labels and reasons from the data; keep only task and course titles as written.`,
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
