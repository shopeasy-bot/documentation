"use client";

import { useState, type FormEvent } from "react";
import { WHATSAPP_SUPPORT_URL } from "@/lib/contacts";

type FeedbackType = "reclamacao" | "sugestao";
type Accent = "emerald" | "red";

/** Formulário de reclamação/sugestão (POST /api/feedback). Usa as classes do site (.se). */
export function FeedbackForm({ type }: { type: FeedbackType; accent?: Accent }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (message.trim().length < 10) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, name, contact, message, website }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setName("");
      setContact("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card form-card" role="status">
        <h2 className="section-title">Mensagem enviada.</h2>
        <p className="muted">
          {type === "reclamacao"
            ? "A equipe vai ler com atenção. Se você deixou um contato, a resposta chega por ele."
            : "Obrigado pela ideia. A equipe lê todas as sugestões antes de planejar as próximas atualizações."}
        </p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>Enviar outra mensagem</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        hidden
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="field">
        <label htmlFor="fb-name">Nome <small>(opcional)</small></label>
        <input id="fb-name" className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} placeholder="Como podemos te chamar?" />
      </div>

      <div className="field">
        <label htmlFor="fb-contact">E-mail ou WhatsApp <small>(opcional, para a resposta)</small></label>
        <input id="fb-contact" className="input" type="text" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={200} placeholder="seu@email.com ou (00) 00000-0000" />
      </div>

      <div className="field">
        <label htmlFor="fb-message">{type === "reclamacao" ? "O que aconteceu?" : "Qual é a ideia?"}</label>
        <textarea
          id="fb-message"
          className="textarea"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          minLength={10}
          maxLength={2000}
          rows={6}
          placeholder={type === "reclamacao" ? "Conte o que aconteceu, com o máximo de detalhes." : "Conte a sua ideia, com o máximo de detalhes."}
        />
        <small>{message.length}/2000 caracteres. Mínimo de 10.</small>
      </div>

      {status === "error" && (
        <p className="notice err" role="alert">
          {message.trim().length < 10
            ? "Escreva pelo menos 10 caracteres na mensagem."
            : <>Não conseguimos enviar agora. Tente de novo ou fale com a gente pelo <a className="link" href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</>}
        </p>
      )}

      <button type="submit" className="btn btn-ink full" disabled={status === "loading"}>
        {status === "loading" ? "Enviando…" : type === "reclamacao" ? "Enviar reclamação" : "Enviar sugestão"}
      </button>
    </form>
  );
}
