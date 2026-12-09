"use client";

import { useState, type FormEvent } from "react";
import { Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { dictionary, type Locale } from "@/lib/i18n";
import { playSound } from "@/lib/sound";

interface ContactPageProps {
  locale: Locale;
}

export function ContactPage({ locale }: ContactPageProps) {
  const t = dictionary[locale];
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
      locale,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setSubmitted(true);
      playSound("pop");
    } catch {
      setError(
        locale === "fa"
          ? "ارسال پیام با خطا مواجه شد. لطفاً از طریق ایمیل پیام دهید."
          : "Could not send message. Please reach out directly by email."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container section" style={{ maxWidth: "46rem", display: "grid", gap: "var(--space-5)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">CONTACT</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.contact.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{t.contact.subtitle}</p>
      </header>

      {submitted ? (
        <div
          role="status"
          style={{
            padding: "var(--space-4)",
            backgroundColor: "var(--brand-soft)",
            borderRadius: "var(--radius-card)",
            display: "grid",
            gap: "var(--space-2)",
          }}
        >
          <h2 style={{ fontSize: "var(--text-lg)" }}>{t.contact.sentTitle}</h2>
          <p>{t.contact.sentBody}</p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-panel)",
            padding: "var(--space-4)",
            boxShadow: "var(--shadow-md)",
            display: "grid",
            gap: "var(--space-3)",
          }}
        >
          <label style={{ display: "grid", gap: "0.4rem", fontSize: "var(--text-sm)", fontWeight: 600 }}>
            <span>{t.contact.name}</span>
            <input
              type="text"
              name="name"
              required
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "var(--radius-input)",
                border: "1px solid var(--border-strong)",
                backgroundColor: "var(--bg)",
                color: "var(--ink)",
                font: "inherit",
              }}
            />
          </label>

          <label style={{ display: "grid", gap: "0.4rem", fontSize: "var(--text-sm)", fontWeight: 600 }}>
            <span>{t.contact.email}</span>
            <input
              type="email"
              name="email"
              required
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "var(--radius-input)",
                border: "1px solid var(--border-strong)",
                backgroundColor: "var(--bg)",
                color: "var(--ink)",
                font: "inherit",
              }}
            />
          </label>

          <label style={{ display: "grid", gap: "0.4rem", fontSize: "var(--text-sm)", fontWeight: 600 }}>
            <span>{t.contact.message}</span>
            <textarea
              name="message"
              rows={5}
              required
              style={{
                padding: "0.65rem 0.85rem",
                borderRadius: "var(--radius-input)",
                border: "1px solid var(--border-strong)",
                backgroundColor: "var(--bg)",
                color: "var(--ink)",
                font: "inherit",
                resize: "vertical",
              }}
            />
          </label>

          {error && (
            <p role="alert" style={{ color: "var(--brand)", fontSize: "var(--text-sm)" }}>
              {error}
            </p>
          )}

          <div>
            <button type="submit" className="btn btn-primary" disabled={sending}>
              <Send size={15} aria-hidden="true" />
              <span>
                {sending
                  ? locale === "fa"
                    ? "در حال ارسال..."
                    : "Sending..."
                  : t.contact.send}
              </span>
            </button>
          </div>
        </form>
      )}

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.contact.directTitle}</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
          <a href="mailto:hoseinparyab1@gmail.com" className="btn btn-secondary">
            <Mail size={15} aria-hidden="true" />
            <span>hoseinparyab1@gmail.com</span>
          </a>
          <a href="tel:+989022765604" className="btn btn-secondary">
            <Phone size={15} aria-hidden="true" />
            <span dir="ltr">+98 902 276 5604</span>
          </a>
          <a
            href="https://github.com/hoseinparyab"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            {t.home.github}
          </a>
          <a
            href="https://www.linkedin.com/in/hosein-paryab"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            {t.home.linkedin}
          </a>
          <a
            href="/resume/Hoseinparyab.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Download size={15} aria-hidden="true" />
            <span>{t.home.resume}</span>
          </a>
        </div>
        <p
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            color: "var(--ink-muted)",
            fontSize: "var(--text-sm)",
          }}
        >
          <MapPin size={14} aria-hidden="true" />
          <span>
            {t.contact.location}: {t.contact.locationValue}
          </span>
        </p>
      </section>
    </div>
  );
}
