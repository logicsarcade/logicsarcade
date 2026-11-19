"use client";
import { useState, useTransition, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createBooking, getBookedSlots, QuoteAttachment } from "./actions";
import type { BookingInsert } from "@/types/database";

// ─── Inline SVG Icons ──────────────────────────────────────────
function WebIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function MobileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );
}

function ShopifyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function SaasIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  );
}

function AiIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.4 5.6L20 10l-4.4 4 1.2 6-4.8-3.2L7.2 20l1.2-6L4 10l5.6-2.4L12 2z" />
    </svg>
  );
}

function OtherIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function PaperclipIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function UserIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function WrenchIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function DollarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function ClockIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MailIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function CalendarIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

// ─── Constants ───────────────────────────────────────────────
const SERVICES = [
  { value: "web", label: "Web Development", Icon: WebIcon },
  { value: "mobile", label: "Mobile Apps", Icon: MobileIcon },
  { value: "shopify", label: "Shopify Apps", Icon: ShopifyIcon },
  { value: "saas", label: "SaaS Development", Icon: SaasIcon },
  { value: "ai", label: "AI Integration", Icon: AiIcon },
  { value: "other", label: "Other / Custom", Icon: OtherIcon },
];

const BUDGETS = [
  { value: "$1k-$5k", label: "$1k – $5k", sub: "MVP / Small project" },
  { value: "$5k-$15k", label: "$5k – $15k", sub: "Mid-size product" },
  { value: "$15k-$50k", label: "$15k – $50k", sub: "Full platform" },
  { value: "$50k+", label: "$50k+", sub: "Enterprise scale" },
];

const TIMELINES = [
  { value: "asap", label: "ASAP", sub: "Start within 2 weeks" },
  { value: "1-3mo", label: "1–3 months", sub: "Planned schedule" },
  { value: "3-6mo", label: "3–6 months", sub: "Roadmap planning" },
  { value: "6mo+", label: "6 months+", sub: "Long-term partnership" },
];

const TIME_SLOTS = [
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

const TIMEZONES = [
  { value: "America/New_York", label: "Eastern Time (US & Canada) — New York" },
  { value: "America/Chicago", label: "Central Time (US & Canada) — Chicago" },
  { value: "America/Denver", label: "Mountain Time (US & Canada) — Denver" },
  { value: "America/Los_Angeles", label: "Pacific Time (US & Canada) — Los Angeles" },
  { value: "Europe/London", label: "London (GMT / BST)" },
  { value: "Europe/Berlin", label: "Berlin / Paris (CET)" },
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Karachi", label: "Karachi (PKT)" },
  { value: "Asia/Kolkata", label: "India (IST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST)" },
];

// ─── Styles helpers ──────────────────────────────────────────
const S = {
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "14px 16px",
    color: "#fff",
    fontSize: 15,
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    fontFamily: "var(--font-inter), sans-serif",
  } as React.CSSProperties,
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 500,
    color: "#9090aa",
    marginBottom: 8,
    letterSpacing: "0.3px",
  } as React.CSSProperties,
  field: { marginBottom: 24 } as React.CSSProperties,
};

// ─── Mini Calendar ───────────────────────────────────────────
function Calendar({
  selected,
  blockedDates,
  onChange,
}: {
  selected: string;
  blockedDates: string[];
  onChange: (date: string) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const monthName = new Date(viewYear, viewMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function toIso(day: number) {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function isDisabled(day: number) {
    const d = new Date(viewYear, viewMonth, day);
    d.setHours(0, 0, 0, 0);
    if (d < today) return true;
    if (d.getDay() === 0 || d.getDay() === 6) return true; // weekends
    if (blockedDates.includes(toIso(day))) return true;
    return false;
  }

  const blanks = Array(firstDay).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: 20,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            color: "#fff",
            cursor: "pointer",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.15s",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span
          style={{
            fontFamily: "var(--font-sg), sans-serif",
            fontWeight: 600,
            color: "#fff",
            fontSize: 15,
          }}
        >
          {monthName}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            color: "#fff",
            cursor: "pointer",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.15s",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 4,
          marginBottom: 8,
        }}
      >
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "#6b6b8a",
              fontWeight: 500,
              padding: "4px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 4,
        }}
      >
        {blanks.map((_, i) => (
          <div key={`b${i}`} />
        ))}
        {days.map((day) => {
          const iso = toIso(day);
          const disabled = isDisabled(day);
          const sel = selected === iso;
          return (
            <button
              type="button"
              key={day}
              onClick={() => !disabled && onChange(iso)}
              disabled={disabled}
              style={{
                aspectRatio: "1",
                borderRadius: 8,
                border: sel ? "1px solid var(--cyan)" : "1px solid transparent",
                background: sel ? "rgba(234,88,12,0.2)" : "transparent",
                color: disabled ? "#444" : sel ? "#fff" : "#ccc",
                fontSize: 13,
                fontWeight: sel ? 700 : 400,
                cursor: disabled ? "not-allowed" : "pointer",
                transition: "all 0.15s",
              }}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Time slot picker ────────────────────────────────────────
function TimeSlots({
  selected,
  bookedSlots,
  onChange,
}: {
  selected: string;
  bookedSlots: string[];
  onChange: (t: string) => void;
}) {
  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 75px), 1fr))", gap: 8 }}
    >
      {TIME_SLOTS.map((slot) => {
        const booked = bookedSlots.includes(slot);
        const sel = selected === slot;
        const label = (() => {
          const [h, m] = slot.split(":").map(Number);
          const ampm = h >= 12 ? "PM" : "AM";
          return `${h > 12 ? h - 12 : h || 12}:${String(m).padStart(2, "0")} ${ampm}`;
        })();
        return (
          <button
            type="button"
            key={slot}
            disabled={booked}
            onClick={() => !booked && onChange(slot)}
            style={{
              padding: "10px 8px",
              borderRadius: 10,
              border: sel
                ? "1px solid var(--cyan)"
                : "1px solid rgba(255,255,255,0.08)",
              background: sel
                ? "rgba(234,88,12,0.2)"
                : booked
                  ? "rgba(255,255,255,0.02)"
                  : "rgba(255,255,255,0.03)",
              color: booked ? "#444" : sel ? "#fff" : "#9090aa",
              fontSize: 13,
              fontWeight: sel ? 700 : 400,
              cursor: booked ? "not-allowed" : "pointer",
              transition: "all 0.15s",
              textDecoration: booked ? "line-through" : "none",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ─── Step indicator ──────────────────────────────────────────
function Steps({ current, total }: { current: number; total: number }) {
  const labels = ["Your Info", "Project Scope", "Walkthrough (Optional)"];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 0,
        marginBottom: 44,
      }}
    >
      {labels.map((label, i) => {
        const num = i + 1;
        const done = num < current;
        const active = num === current;
        return (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              flex: i < labels.length - 1 ? 1 : 0,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: `1px solid ${done ? "var(--violet, #ea580c)" : active ? "var(--cyan)" : "rgba(255,255,255,0.1)"}`,
                  background: done
                    ? "var(--violet, #ea580c)"
                    : active
                      ? "rgba(234,88,12,0.18)"
                      : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: done ? "#fff" : active ? "var(--cyan)" : "#555",
                  fontSize: 13,
                  fontWeight: 600,
                  transition: "all 0.3s",
                }}
              >
                {done ? <CheckIcon /> : num}
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: active ? "#fff" : done ? "#fb923c" : "#666",
                  letterSpacing: "0.5px",
                  whiteSpace: "nowrap",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {label}
              </span>
            </div>
            {i < labels.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: done ? "var(--violet, #ea580c)" : "rgba(255,255,255,0.08)",
                  margin: "0 12px",
                  marginBottom: 28,
                  transition: "background 0.3s",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Option card ─────────────────────────────────────────────
function OptionCard({
  selected,
  label,
  sub,
  Icon,
  onClick,
}: {
  selected: boolean;
  value: string;
  label: string;
  sub?: string;
  Icon?: React.ComponentType;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: selected
          ? "rgba(234,88,12,0.12)"
          : "rgba(255,255,255,0.02)",
        border: `1px solid ${selected ? "rgba(234,88,12,0.5)" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 12,
        padding: "16px 14px",
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.2s",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        color: "#fff",
      }}
    >
      {Icon && (
        <div style={{ color: selected ? "var(--cyan)" : "#888", marginBottom: 2 }}>
          <Icon />
        </div>
      )}
      <div style={{ fontSize: 14, fontWeight: 600, color: selected ? "#fff" : "#ddd" }}>
        {label}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: "#6b6b8a", lineHeight: 1.3 }}>
          {sub}
        </div>
      )}
    </button>
  );
}

// ─── Main Quote Form Component ───────────────────────────────
export default function BookingForm({
  blockedDates,
}: {
  blockedDates: string[];
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // File Upload state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [fileError, setFileError] = useState("");
  const [attachment, setAttachment] = useState<QuoteAttachment | null>(null);

  // Step 3 optional call state
  const [wantCall, setWantCall] = useState(false);

  const [form, setForm] = useState<Partial<BookingInsert>>({
    timezone: "America/New_York", // Default to New York
    service: "",
    budget: "",
    timeline: "",
    preferred_date: "",
    preferred_time: "",
  });

  const set = (key: keyof BookingInsert, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  // When date changes, fetch booked slots
  const handleDateChange = useCallback(async (date: string) => {
    set("preferred_date", date);
    set("preferred_time", "");
    setLoadingSlots(true);
    try {
      const slots = await getBookedSlots(date);
      setBookedSlots(slots);
    } catch {
      setBookedSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  // Re-check slots every 15s if date is selected
  useEffect(() => {
    if (!form.preferred_date) return;
    const date = form.preferred_date;
    const id = setInterval(() => {
      getBookedSlots(date).then(setBookedSlots).catch(() => {});
    }, 15000);
    return () => clearInterval(id);
  }, [form.preferred_date]);

  // File upload handler
  async function handleFileUpload(file: File) {
    if (!file) return;
    setFileError("");
    setUploadingFile(true);

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await fetch("/api/quote/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setFileError(data.error || "File upload failed.");
      } else {
        setAttachment({
          name: data.name,
          url: data.url,
          size: data.size,
        });
      }
    } catch {
      setFileError("Upload failed. Please check network connection.");
    } finally {
      setUploadingFile(false);
    }
  }

  function validateStep(s: number): string {
    if (s === 1) {
      if (!form.full_name?.trim()) return "Full name is required.";
      if (!form.email?.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
        return "Please enter a valid email address.";
    }
    if (s === 2) {
      if (!form.service) return "Please select a service.";
      if (!form.budget) return "Please select an estimated budget range.";
      if (!form.timeline) return "Please select your target timeline.";
      if (!form.project_desc?.trim() || form.project_desc.trim().length < 15)
        return "Please describe your project (at least 15 characters).";
    }
    if (s === 3 && wantCall) {
      if (!form.preferred_date) return "Please select a preferred date for the walkthrough call.";
      if (!form.preferred_time) return "Please choose a time slot for the walkthrough call.";
    }
    return "";
  }

  function next() {
    if (uploadingFile) {
      setError("Please wait for your document to finish uploading before continuing.");
      return;
    }
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setStep((s) => s + 1);
  }

  function back() {
    setError("");
    setStep((s) => s - 1);
  }

  function submit(skipCall: boolean = false) {
    if (!skipCall && wantCall) {
      const err = validateStep(3);
      if (err) {
        setError(err);
        return;
      }
    }
    setError("");

    const payload = {
      ...form,
      preferred_date: !skipCall && wantCall ? form.preferred_date : "",
      preferred_time: !skipCall && wantCall ? form.preferred_time : "",
      attachment: attachment || null,
    };

    startTransition(async () => {
      const result = await createBooking(payload as any);

      if (result.status === "error") {
        setError(result.message);
        return;
      }
      if (result.status === "success") {
        setShowToast(true);
        setTimeout(() => {
          router.push(`/quote/confirmation?id=${result.bookingId}`);
        }, 1200);
      }
    });
  }

  const inputFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    e.target.style.borderColor = "rgba(234,88,12,0.55)";
    e.target.style.boxShadow = "0 0 12px rgba(234,88,12,0.15)";
  };
  const inputBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    e.target.style.borderColor = "rgba(255,255,255,0.1)";
    e.target.style.boxShadow = "none";
  };

  return (
    <div>
      {/* Toast Notification at Bottom of Screen */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "clamp(24px, 4vw, 40px)",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 99999,
            background: "rgba(13, 13, 26, 0.96)",
            border: "1px solid #4ade80",
            boxShadow: "0 10px 40px rgba(74, 222, 128, 0.35)",
            borderRadius: 100,
            padding: "14px 28px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            color: "#fff",
            backdropFilter: "blur(12px)",
            animation: "toastSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "#4ade80",
              color: "#0a0a1a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            ✓
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Quote Request Submitted!</div>
            <div style={{ fontSize: 11, color: "#9090aa" }}>Redirecting to confirmation details...</div>
          </div>
        </div>
      )}

      <Steps current={step} total={3} />

      {/* ─── Step 1: Contact Info ──────────────────────────────── */}
      {step === 1 && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-sg), sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.5px",
              marginBottom: 8,
            }}
          >
            Let&apos;s get to know you
          </h2>
          <p style={{ color: "#6b6b8a", fontSize: 14, marginBottom: 36 }}>
            We&apos;ll use this information to send your comprehensive proposal and quote.
          </p>

          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}
          >
            <div style={S.field}>
              <label style={S.label}>Full Name *</label>
              <input
                style={S.input}
                placeholder="John Doe"
                value={form.full_name ?? ""}
                onChange={(e) => set("full_name", e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
            <div style={S.field}>
              <label style={S.label}>Business Email *</label>
              <input
                style={S.input}
                type="email"
                placeholder="john@acmecorp.com"
                value={form.email ?? ""}
                onChange={(e) => set("email", e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
            <div style={S.field}>
              <label style={S.label}>
                Phone Number <span style={{ color: "#555" }}>(optional)</span>
              </label>
              <input
                style={S.input}
                placeholder="+1 (555) 234-5678"
                value={form.phone ?? ""}
                onChange={(e) => set("phone", e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
            <div style={S.field}>
              <label style={S.label}>
                Company / Organization <span style={{ color: "#555" }}>(optional)</span>
              </label>
              <input
                style={S.input}
                placeholder="Acme Corp"
                value={form.company ?? ""}
                onChange={(e) => set("company", e.target.value)}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>
          </div>
        </div>
      )}

      {/* ─── Step 2: Project Details ──────────────────────────── */}
      {step === 2 && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-sg), sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.5px",
              marginBottom: 8,
            }}
          >
            Tell us about your project
          </h2>
          <p style={{ color: "#6b6b8a", fontSize: 14, marginBottom: 36 }}>
            Help us understand your requirements so we can deliver a precise estimate.
          </p>

          <div style={S.field}>
            <label style={S.label}>What do you need? *</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
                gap: 10,
              }}
            >
              {SERVICES.map((s) => (
                <OptionCard
                  key={s.value}
                  selected={form.service === s.value}
                  value={s.value}
                  label={s.label}
                  Icon={s.Icon}
                  onClick={() => set("service", s.value)}
                />
              ))}
            </div>
          </div>

          <div style={S.field}>
            <label style={S.label}>Estimated Budget Range *</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 120px), 1fr))",
                gap: 10,
              }}
            >
              {BUDGETS.map((b) => (
                <OptionCard
                  key={b.value}
                  selected={form.budget === b.value}
                  value={b.value}
                  label={b.label}
                  sub={b.sub}
                  onClick={() => set("budget", b.value)}
                />
              ))}
            </div>
          </div>

          <div style={S.field}>
            <label style={S.label}>Target Timeline *</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 120px), 1fr))",
                gap: 10,
              }}
            >
              {TIMELINES.map((t) => (
                <OptionCard
                  key={t.value}
                  selected={form.timeline === t.value}
                  value={t.value}
                  label={t.label}
                  sub={t.sub}
                  onClick={() => set("timeline", t.value)}
                />
              ))}
            </div>
          </div>

          <div style={S.field}>
            <label style={S.label}>Describe your project *</label>
            <textarea
              style={{ ...S.input, minHeight: 120, resize: "vertical" }}
              placeholder="Tell us what you're building, target audience, key features, or any reference websites..."
              value={form.project_desc ?? ""}
              onChange={(e) => set("project_desc", e.target.value)}
              onFocus={inputFocus}
              onBlur={inputBlur}
            />
            <div style={{ fontSize: 11, color: "#666", marginTop: 6 }}>
              {(form.project_desc ?? "").length} characters (minimum 15)
            </div>
          </div>

          {/* File Upload Section */}
          <div style={{ ...S.field, marginTop: 28 }}>
            <label style={S.label}>
              Attach Project Brief or RFP <span style={{ color: "#555" }}>(optional)</span>
            </label>
            <input
              ref={fileInputRef}
              type="file"
              style={{ display: "none" }}
              accept=".pdf,.doc,.docx,.txt,.rtf,.xls,.xlsx,.csv,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.zip"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFileUpload(f);
                e.target.value = "";
              }}
            />

            {!attachment ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const f = e.dataTransfer.files?.[0];
                  if (f) handleFileUpload(f);
                }}
                style={{
                  border: "2px dashed rgba(255,255,255,0.12)",
                  borderRadius: 14,
                  padding: "24px 20px",
                  textAlign: "center",
                  cursor: "pointer",
                  background: "rgba(255,255,255,0.02)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(234,88,12,0.4)";
                  e.currentTarget.style.background = "rgba(234,88,12,0.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                }}
              >
                <div style={{ color: "var(--cyan)", display: "flex", justifyContent: "center", marginBottom: 8 }}>
                  <PaperclipIcon />
                </div>
                <div style={{ fontSize: 13, color: "#fff", fontWeight: 500, marginBottom: 4 }}>
                  {uploadingFile ? "Uploading your file..." : "Click to upload document or drag & drop here"}
                </div>
                <div style={{ fontSize: 11, color: "#6b6b8a" }}>
                  PDF, Word (.doc, .docx), Excel, Images, or ZIP (up to 15 MB)
                </div>
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "rgba(234,88,12,0.08)",
                  border: "1px solid rgba(234,88,12,0.3)",
                  borderRadius: 12,
                  padding: "12px 18px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--cyan)" }}>
                    <PaperclipIcon />
                  </span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>
                      {attachment.name}
                    </div>
                    {attachment.size && (
                      <div style={{ fontSize: 11, color: "#9090aa" }}>
                        {(attachment.size / 1024 / 1024).toFixed(2)} MB · Uploaded
                      </div>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachment(null)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#f87171",
                    fontSize: 18,
                    cursor: "pointer",
                    padding: 4,
                  }}
                  title="Remove file"
                >
                  ×
                </button>
              </div>
            )}

            {fileError && (
              <div style={{ color: "#f87171", fontSize: 12, marginTop: 8 }}>
                ⚠️ {fileError}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── Step 3: Walkthrough Call (Optional) ────────────────── */}
      {step === 3 && (
        <div>
          <h2
            style={{
              fontFamily: "var(--font-sg), sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.5px",
              marginBottom: 8,
            }}
          >
            Discovery & Walkthrough Slot
          </h2>
          <p style={{ color: "#6b6b8a", fontSize: 14, marginBottom: 24 }}>
            Date & Time are strictly optional. Want a live call, or prefer an email quote?
          </p>

          {/* Explanation Callout Banner */}
          <div
            style={{
              background: "rgba(234,88,12,0.06)",
              border: "1px solid rgba(234,88,12,0.25)",
              borderRadius: 14,
              padding: "16px 20px",
              marginBottom: 28,
              display: "flex",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 20 }}>💡</span>
            <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>
              <strong style={{ color: "#fff" }}>Need a quote only?</strong> You can submit right away! If you would also like a live 15-minute architecture walkthrough & discovery session with our senior engineer, select a slot below.
            </div>
          </div>

          {/* Toggle live call checkbox */}
          <div style={{ marginBottom: 28 }}>
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                cursor: "pointer",
                padding: "12px 18px",
                borderRadius: 12,
                background: wantCall ? "rgba(234,88,12,0.12)" : "rgba(255,255,255,0.03)",
                border: wantCall ? "1px solid rgba(234,88,12,0.4)" : "1px solid rgba(255,255,255,0.08)",
                transition: "all 0.2s",
              }}
            >
              <input
                type="checkbox"
                checked={wantCall}
                onChange={(e) => setWantCall(e.target.checked)}
                style={{ width: 18, height: 18, accentColor: "#ea580c", cursor: "pointer" }}
              />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>
                Yes, schedule a 15-minute live discovery call with my quote
              </span>
            </label>
          </div>

          {wantCall ? (
            <div
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 28 }}
            >
              <div>
                <label style={{ ...S.label, marginBottom: 12 }}>
                  Select Consultation Date *
                </label>
                <Calendar
                  selected={form.preferred_date ?? ""}
                  blockedDates={blockedDates}
                  onChange={handleDateChange}
                />
              </div>

              <div>
                <label style={{ ...S.label, marginBottom: 12 }}>
                  Select Time Slot *
                  {form.preferred_date && (
                    <span
                      style={{ color: "var(--cyan)", fontWeight: 500, marginLeft: 8 }}
                    >
                      {new Date(
                        form.preferred_date + "T00:00:00",
                      ).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  )}
                </label>

                {!form.preferred_date ? (
                  <div style={{ color: "#6b6b8a", fontSize: 13, padding: "20px 0" }}>
                    🗓️ Select a date first to view open time slots
                  </div>
                ) : loadingSlots ? (
                  <div style={{ color: "#6b6b8a", fontSize: 13 }}>
                    Checking availability…
                  </div>
                ) : (
                  <TimeSlots
                    selected={form.preferred_time ?? ""}
                    bookedSlots={bookedSlots}
                    onChange={(t) => set("preferred_time", t)}
                  />
                )}

                <div style={{ marginTop: 28 }}>
                  <label style={S.label}>Your Timezone</label>
                  <select
                    style={{ ...S.input, cursor: "pointer" }}
                    value={form.timezone}
                    onChange={(e) => set("timezone", e.target.value)}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  >
                    {TIMEZONES.map((tz) => (
                      <option
                        key={tz.value}
                        value={tz.value}
                        style={{ background: "#0a0a1a" }}
                      >
                        {tz.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 14,
                padding: 24,
                textAlign: "center",
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 6 }}>
                <span style={{ color: "var(--cyan)", display: "inline-flex", alignItems: "center" }}><MailIcon size={18} /></span>
                Email-Only Quote Selected
              </div>
              <div style={{ fontSize: 13, color: "#888", maxWidth: 440, margin: "0 auto" }}>
                We will analyze your project description and attached files, then email a detailed technical scope, timeline, and pricing breakdown directly to <strong style={{ color: "#fff" }}>{form.email || "your email"}</strong>.
              </div>
            </div>
          )}

          {/* Summary Card */}
          <div
            style={{
              marginTop: 32,
              background: "rgba(234,88,12,0.05)",
              border: "1px solid rgba(234,88,12,0.22)",
              borderRadius: 14,
              padding: "20px 24px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "var(--cyan)",
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 16,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--cyan)",
                  boxShadow: "0 0 8px var(--cyan)",
                }}
              />
              Quote Request Summary
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {/* Client */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--cyan)",
                    flexShrink: 0,
                  }}
                >
                  <UserIcon size={16} />
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                  <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Client:</strong>
                  <span style={{ color: "#fff" }}>
                    {form.full_name}{" "}
                    <span style={{ color: "#9090aa" }}>({form.email})</span>
                  </span>
                </div>
              </div>

              {/* Service */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--cyan)",
                    flexShrink: 0,
                  }}
                >
                  <WrenchIcon size={16} />
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                  <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Service:</strong>
                  <span style={{ color: "#fff" }}>
                    {SERVICES.find((s) => s.value === form.service)?.label || form.service}
                  </span>
                </div>
              </div>

              {/* Budget */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--cyan)",
                    flexShrink: 0,
                  }}
                >
                  <DollarIcon size={16} />
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                  <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Budget:</strong>
                  <span style={{ color: "#fff" }}>
                    {BUDGETS.find((b) => b.value === form.budget)?.label || form.budget}
                  </span>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--cyan)",
                    flexShrink: 0,
                  }}
                >
                  <ClockIcon size={16} />
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                  <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Timeline:</strong>
                  <span style={{ color: "#fff" }}>
                    {TIMELINES.find((t) => t.value === form.timeline)?.label || form.timeline}
                  </span>
                </div>
              </div>

              {/* Attached Document */}
              {attachment && (
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--cyan)",
                      flexShrink: 0,
                    }}
                  >
                    <PaperclipIcon />
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                    <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Attached:</strong>
                    <span style={{ color: "var(--cyan)", fontWeight: 500 }}>
                      {attachment.name}
                    </span>
                  </div>
                </div>
              )}

              {/* Delivery or Walkthrough Slot */}
              {wantCall && form.preferred_date && form.preferred_time ? (
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--cyan)",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    <CalendarIcon size={16} />
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                    <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Walkthrough:</strong>
                    <span style={{ color: "#fff" }}>
                      {new Date(form.preferred_date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} at {form.preferred_time}{" "}
                      <span style={{ color: "#9090aa" }}>({TIMEZONES.find((t) => t.value === form.timezone)?.label || form.timezone})</span>
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--cyan)",
                      flexShrink: 0,
                    }}
                  >
                    <MailIcon size={16} />
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2px 8px", fontSize: 14, minWidth: 0 }}>
                    <strong style={{ color: "#d4d4d8", minWidth: 84, fontWeight: 600, flexShrink: 0 }}>Delivery:</strong>
                    <span style={{ color: "#fff" }}>
                      Digital Proposal &amp; Quote via Email
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ─── Error Message ─────────────────────────────────────── */}
      {error && (
        <div
          style={{
            marginTop: 24,
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: 12,
            padding: "14px 18px",
            color: "#f87171",
            fontSize: 14,
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* ─── Navigation Buttons ─────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 40,
          paddingTop: 32,
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {step > 1 ? (
          <button
            type="button"
            onClick={back}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#9090aa",
              padding: "12px 28px",
              borderRadius: 100,
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              e.currentTarget.style.color = "#9090aa";
            }}
          >
            ← Back
          </button>
        ) : (
          <div />
        )}

        {step < 3 ? (
          <button
            type="button"
            onClick={next}
            disabled={uploadingFile}
            style={{
              background: uploadingFile
                ? "rgba(255,255,255,0.08)"
                : "linear-gradient(135deg,#ea580c,#c2410c)",
              color: uploadingFile ? "#888" : "#fff",
              border: uploadingFile ? "1px solid rgba(255,255,255,0.1)" : "none",
              padding: "14px 36px",
              borderRadius: 100,
              fontSize: 15,
              fontWeight: 600,
              cursor: uploadingFile ? "not-allowed" : "pointer",
              boxShadow: uploadingFile ? "none" : "0 0 30px rgba(234,88,12,0.35)",
              transition: "all 0.2s",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              opacity: uploadingFile ? 0.7 : 1,
            }}
            onMouseEnter={(e) => {
              if (!uploadingFile) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 0 50px rgba(234,88,12,0.55)";
              }
            }}
            onMouseLeave={(e) => {
              if (!uploadingFile) {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "0 0 30px rgba(234,88,12,0.35)";
              }
            }}
          >
            {uploadingFile ? (
              <>
                <span
                  style={{
                    width: 15,
                    height: 15,
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Uploading Document…
              </>
            ) : (
              "Next →"
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => submit(false)}
            disabled={isPending}
            style={{
              background: isPending
                ? "rgba(234,88,12,0.4)"
                : "linear-gradient(135deg,#ea580c,#c2410c)",
              color: "#fff",
              border: "none",
              padding: "14px 40px",
              borderRadius: 100,
              fontSize: 15,
              fontWeight: 600,
              cursor: isPending ? "not-allowed" : "pointer",
              boxShadow: "0 0 30px rgba(234,88,12,0.35)",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            {isPending ? (
              <>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Submitting…
              </>
            ) : (
              wantCall ? "📅 Schedule Walkthrough & Request Quote" : "💬 Submit Quote Request"
            )}
          </button>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes toastSlideUp {
          from { transform: translate(-50%, 40px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
        input::placeholder, textarea::placeholder { color: #555; }
        select option { background: #0a0a1a; color: #fff; }
      `}</style>
    </div>
  );
}
