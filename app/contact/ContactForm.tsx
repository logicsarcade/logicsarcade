"use client";

import { useState, useTransition } from "react";
import { submitContactMessage } from "./actions";

const S = {
  label: {
    display: "block",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: "0.8px",
    textTransform: "uppercase" as const,
    color: "#9090aa",
    marginBottom: 8,
  },
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "14px 16px",
    color: "#fff",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
  },
};

function inputFocus(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = "var(--cyan)";
  e.currentTarget.style.background = "rgba(234,88,12,0.04)";
}

function inputBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) return setError("Please enter your name.");
    if (!email.trim() || !email.includes("@")) {
      return setError("Please enter a valid email address.");
    }
    if (!subject.trim()) return setError("Please enter a subject.");
    if (!message.trim()) return setError("Please enter your message.");

    startTransition(async () => {
      const res = await submitContactMessage({
        name,
        email,
        subject,
        phone,
        company,
        message,
      });

      if (res.status === "error") {
        setError(res.message);
        return;
      }

      if (res.status === "success") {
        setSubmittedId(res.id);
        setToast("Message sent! We will reply shortly.");
        setTimeout(() => setToast(null), 5000);
      }
    });
  }

  function resetForm() {
    setName("");
    setEmail("");
    setSubject("");
    setPhone("");
    setCompany("");
    setMessage("");
    setError(null);
    setSubmittedId(null);
  }

  return (
    <>
      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
          padding: "clamp(24px, 4vw, 40px)",
          backdropFilter: "blur(10px)",
        }}
      >
        {submittedId ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "rgba(74,222,128,0.12)",
                border: "1px solid rgba(74,222,128,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                color: "#4ade80",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-sg), sans-serif",
                fontSize: 28,
                fontWeight: 700,
                color: "#fff",
                marginBottom: 10,
              }}
            >
              Message Received!
            </h2>
            <p style={{ color: "#9090aa", fontSize: 15, lineHeight: 1.6, maxWidth: 460, margin: "0 auto 28px" }}>
              Thanks, <strong style={{ color: "#fff" }}>{name}</strong>. We&apos;ve received your inquiry and will reply to{" "}
              <strong style={{ color: "#fff" }}>{email}</strong> shortly.
            </p>
            <button
              type="button"
              onClick={resetForm}
              style={{
                background: "linear-gradient(135deg, #ea580c, #c2410c)",
                color: "#fff",
                border: "none",
                padding: "12px 28px",
                borderRadius: 100,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            {...({
              toolname: "send_contact_message",
              tooldescription:
                "Send a contact message to LogicsArcade with name, email, subject, optional phone and company, and message.",
            } as Record<string, string>)}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                gap: 20,
                marginBottom: 20,
              }}
            >
              <div>
                <label htmlFor="contact-name" style={S.label}>
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={inputFocus}
                  onBlur={inputBlur}
                  style={S.input}
                />
              </div>

              <div>
                <label htmlFor="contact-email" style={S.label}>
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@acmecorp.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={inputFocus}
                  onBlur={inputBlur}
                  style={S.input}
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label htmlFor="contact-subject" style={S.label}>
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="General inquiry, partnership, or support"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
                style={S.input}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
                gap: 20,
                marginBottom: 20,
              }}
            >
              <div>
                <label htmlFor="contact-phone" style={S.label}>
                  Phone <span style={{ color: "#6b6b8a", fontWeight: 400 }}>(Optional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onFocus={inputFocus}
                  onBlur={inputBlur}
                  style={S.input}
                />
              </div>

              <div>
                <label htmlFor="contact-company" style={S.label}>
                  Company <span style={{ color: "#6b6b8a", fontWeight: 400 }}>(Optional)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  placeholder="Acme Corp"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  onFocus={inputFocus}
                  onBlur={inputBlur}
                  style={S.input}
                />
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label htmlFor="contact-message" style={S.label}>
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Tell us how we can help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
                style={{ ...S.input, resize: "vertical", minHeight: 130 }}
              />
            </div>

            {error && (
              <div
                style={{
                  marginBottom: 20,
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  color: "#f87171",
                  fontSize: 14,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              style={{
                background: "linear-gradient(135deg, #ea580c, #c2410c)",
                color: "#fff",
                border: "none",
                padding: "14px 32px",
                borderRadius: 100,
                fontSize: 15,
                fontWeight: 600,
                cursor: isPending ? "not-allowed" : "pointer",
                opacity: isPending ? 0.7 : 1,
                boxShadow: "0 0 30px rgba(234,88,12,0.35)",
              }}
            >
              {isPending ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            background: "rgba(15, 15, 22, 0.95)",
            border: "1px solid rgba(74, 222, 128, 0.4)",
            color: "#4ade80",
            padding: "12px 22px",
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 600,
            boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
            backdropFilter: "blur(10px)",
          }}
        >
          ✓ {toast}
        </div>
      )}
    </>
  );
}
