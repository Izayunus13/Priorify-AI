import { useEffect, useRef } from "react";

function Assistant({ chat, chatInput, setChatInput, onChatSubmit, chatError, isReplying }) {
  const messagesEnd = useRef(null);
  useEffect(() => { messagesEnd.current?.scrollIntoView({ block: "nearest", behavior: "auto" }); }, [chat, isReplying]);
  return (
    <section className="assistant-page">
      <div className="page-header">
        <div>
          <p className="badge">AI Assistant</p>
          <h2>Konsultasi Tugas dan Jadwal</h2>
        </div>
      </div>

      <div className="chat-box">
        <div className="chat-messages" role="log" aria-label="Percakapan dengan Priorify AI" aria-live="polite">
          {chat.map((message, index) => (
            <div className={`message ${message.role}`} key={index}>
              <p>{message.text}</p>
            </div>
          ))}
          {isReplying && (
            <div className="message ai">
              <p>Sedang menyusun jawaban…</p>
            </div>
          )}
          <div ref={messagesEnd} />
        </div>

        {chatError && <p className="chat-error" role="alert">{chatError}</p>}

        <form className="chat-form" onSubmit={onChatSubmit}>
          <input
            aria-label="Pesan untuk Priorify AI"
            value={chatInput}
            onChange={(event) => setChatInput(event.target.value)}
            placeholder="Tanya: tugas mana yang paling prioritas?"
            readOnly={isReplying}
          />
          <button className="primary-btn" disabled={isReplying}>Kirim</button>
        </form>
      </div>

      <div className="suggestion-grid">
        <button disabled={isReplying} onClick={() => setChatInput("Tugas mana yang paling prioritas?")}>
          Tanya prioritas
        </button>
        <button disabled={isReplying} onClick={() => setChatInput("Buatkan jadwal belajar saya")}>
          Tanya jadwal
        </button>
        <button
          disabled={isReplying}
          onClick={() => setChatInput("Pecah tugas terbesar menjadi langkah kecil")}
        >
          Pecah tugas
        </button>
      </div>
      <p className="muted chat-privacy">
        Pertanyaan, tugas, dan jadwalmu dikirim ke Google Gemini untuk dijawab dan dapat dipakai Google untuk mengembangkan produknya. Jangan tulis data rahasia.
      </p>
    </section>
  );
}

export default Assistant;
