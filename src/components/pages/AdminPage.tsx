"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Edit3,
  ExternalLink,
  FolderKanban,
  Lock,
  LogOut,
  Mail,
  Plus,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import type { CaseStudyKind, CaseStudyWithBody } from "@/lib/content";
import type { ContactMessage } from "@/lib/messages-store";
import { localePath, type Locale } from "@/lib/i18n";
import { playSound } from "@/lib/sound";
import styles from "./AdminPage.module.css";

interface AdminPageProps {
  locale: Locale;
  initialAuthenticated: boolean;
}

const EMPTY_FORM: CaseStudyWithBody = {
  slug: "",
  title: "",
  titleFa: "",
  kind: "commercial",
  role: "",
  roleFa: "",
  year: new Date().getFullYear(),
  summary: "",
  summaryFa: "",
  problem: "",
  problemFa: "",
  result: "",
  resultFa: "",
  whoUsesIt: "",
  whoUsesItFa: "",
  links: { demo: "", figma: "", repo: "" },
  cover: "/images/work/placeholder-1.svg",
  draft: false,
  content: "## Process\n\n\n## Solution\n\n<!-- fa -->\n\n## فرآیند\n\n\n## راه‌حل\n",
};

type ToastKind = "success" | "error" | "warning";

interface AdminToast {
  id: string;
  kind: ToastKind;
  text: string;
}

type ConfirmTarget =
  | { type: "work"; slug: string; label: string }
  | { type: "message"; id: string; label: string };

export function AdminPage({ locale, initialAuthenticated }: AdminPageProps) {
  const isFa = locale === "fa";
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<"work" | "messages">("work");

  const [caseStudies, setCaseStudies] = useState<CaseStudyWithBody[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [dbStatus, setDbStatus] = useState<"mongodb" | "file-fallback" | "checking">("checking");
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState<AdminToast[]>([]);
  const [showDbWarning, setShowDbWarning] = useState(true);
  const [confirmTarget, setConfirmTarget] = useState<ConfirmTarget | null>(null);

  const [editing, setEditing] = useState<CaseStudyWithBody | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const pushToast = useCallback((kind: ToastKind, text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, kind, text }]);
    playSound(kind === "success" ? "pop" : "toggle");
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  }, []);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [wRes, mRes, hRes] = await Promise.all([
        fetch("/api/admin/work"),
        fetch("/api/admin/messages"),
        fetch("/api/health"),
      ]);
      if (wRes.status === 401 || mRes.status === 401) {
        setAuthed(false);
        return;
      }
      if (wRes.ok) {
        const wJson = (await wRes.json()) as { caseStudies: CaseStudyWithBody[] };
        setCaseStudies(wJson.caseStudies);
      }
      if (mRes.ok) {
        const mJson = (await mRes.json()) as { messages: ContactMessage[] };
        setMessages(mJson.messages);
      }
      if (hRes.ok) {
        const hJson = (await hRes.json()) as { storage?: "mongodb" | "file-fallback" };
        if (hJson.storage) setDbStatus(hJson.storage);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) {
      void loadData();
    }
  }, [authed, loadData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setAuthError(isFa ? "رمز عبور اشتباه است." : "Invalid password.");
      playSound("toggle");
      return;
    }
    setPassword("");
    setAuthed(true);
    pushToast("success", isFa ? "با موفقیت وارد پنل مدیریت شدید." : "Signed in to admin panel.");
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setEditing(null);
    pushToast("success", isFa ? "از پنل خارج شدید." : "Signed out.");
  };

  const handleSaveCaseStudy = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    const url = isCreating
      ? "/api/admin/work"
      : `/api/admin/work/${editing.slug}`;
    const method = isCreating ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });

    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      pushToast("error", err.error || (isFa ? "خطا در ذخیره پروژه." : "Failed to save case study."));
      return;
    }

    pushToast(
      "success",
      isCreating
        ? isFa
          ? "پروژه جدید با موفقیت ایجاد شد."
          : "Case study created successfully."
        : isFa
        ? "تغییرات پروژه ذخیره شد."
        : "Case study updated."
    );
    setEditing(null);
    setIsCreating(false);
    await loadData();
  };

  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    if (confirmTarget.type === "work") {
      const res = await fetch(`/api/admin/work/${confirmTarget.slug}`, {
        method: "DELETE",
      });
      if (res.ok) {
        pushToast("success", isFa ? "پروژه با موفقیت حذف شد." : "Case study deleted.");
        await loadData();
      } else {
        pushToast("error", isFa ? "حذف پروژه ناموفق بود." : "Failed to delete case study.");
      }
    } else {
      const res = await fetch(
        `/api/admin/messages?id=${encodeURIComponent(confirmTarget.id)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        pushToast("success", isFa ? "پیام حذف شد." : "Message deleted.");
        await loadData();
      } else {
        pushToast("error", isFa ? "حذف پیام ناموفق بود." : "Failed to delete message.");
      }
    }
    setConfirmTarget(null);
  };

  const handleToggleMessageRead = async (id: string, read: boolean) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    if (res.ok) {
      pushToast(
        "success",
        read
          ? isFa
            ? "پیام به عنوان خوانده‌شده علامت خورد."
            : "Message marked as read."
          : isFa
          ? "پیام به عنوان خوانده‌نشده علامت خورد."
          : "Message marked as unread."
      );
      await loadData();
    } else {
      pushToast("error", isFa ? "تغییر وضعیت پیام ناموفق بود." : "Failed to update message.");
    }
  };

  if (!authed) {
    return (
      <div className="container section">
        <form onSubmit={handleLogin} className={styles.loginCard}>
          <span className="timecode">ADMIN</span>
          <h1 style={{ fontSize: "var(--text-xl)" }}>
            {isFa ? "ورود به پنل مدیریت" : "Admin Sign In"}
          </h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-muted)" }}>
            {isFa
              ? "برای مدیریت پروژه‌ها و پیام‌های تماس وارد شوید."
              : "Sign in to manage case studies and contact messages."}
          </p>

          <label className={styles.field}>
            <span>{isFa ? "رمز عبور" : "Password"}</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={styles.input}
              placeholder="••••••••"
            />
          </label>

          {authError && (
            <div role="alert" className={`${styles.alertBanner} ${styles.alertError}`}>
              <div className={styles.alertContent}>
                <XCircle size={18} aria-hidden="true" />
                <span>{authError}</span>
              </div>
              <button
                type="button"
                className={styles.alertClose}
                onClick={() => setAuthError(null)}
                aria-label="Close"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            <Lock size={15} aria-hidden="true" />
            <span>{isFa ? "ورود" : "Sign in"}</span>
          </button>

          <p style={{ fontSize: "var(--text-xs)", color: "var(--ink-muted)" }}>
            {isFa
              ? "نکته: در محیط لوکال رمز پیش‌فرض admin1234 است (برای انتشار متغیر ADMIN_PASSWORD را تنظیم کنید)."
              : "Local dev fallback: admin1234 (set ADMIN_PASSWORD in .env.local before deploying)."}
          </p>
        </form>
      </div>
    );
  }

  const publishedCount = caseStudies.filter((c) => !c.draft).length;
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className={`container section ${styles.wrap}`}>
      <div className={styles.topBar}>
        <div>
          <span className="timecode">ADMIN PANEL</span>
          <h1 style={{ fontSize: "var(--text-2xl)" }}>
            {isFa ? "پنل مدیریت پورتفولیو" : "Portfolio Admin"}
          </h1>
        </div>

        <button type="button" onClick={handleLogout} className="btn btn-secondary">
          <LogOut size={15} aria-hidden="true" />
          <span>{isFa ? "خروج" : "Sign out"}</span>
        </button>
      </div>

      {/* Overview Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>
            {isFa ? "کل پروژه‌ها" : "Total Projects"}
          </span>
          <span className={styles.statValue}>{caseStudies.length}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>
            {isFa ? "منتشرشده / پیش‌نویس" : "Published / Draft"}
          </span>
          <span className={styles.statValue}>
            {publishedCount} / {caseStudies.length - publishedCount}
          </span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>
            {isFa ? "کل پیام‌ها" : "Total Messages"}
          </span>
          <span className={styles.statValue}>{messages.length}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>
            {isFa ? "پیام‌های خوانده‌نشده" : "Unread Messages"}
          </span>
          <span className={styles.statValue}>{unreadCount}</span>
        </div>
      </div>

      {/* Quick Links + DB Status */}
      <div className={styles.quickLinks}>
        <span className="chip">
          {dbStatus === "mongodb"
            ? isFa
              ? "دیتابیس: MongoDB متصل"
              : "DB: MongoDB Connected"
            : dbStatus === "file-fallback"
            ? isFa
              ? "دیتابیس: حالت فایل لوکال (MONGODB_URI تنظیم نشده)"
              : "DB: Local File Fallback"
            : isFa
            ? "در حال بررسی دیتابیس..."
            : "Checking DB..."}
        </span>
        <Link href={localePath(locale, "/")} className="chip">
          {isFa ? "صفحه اصلی" : "Home"}
        </Link>
        <Link href={localePath(locale, "/simple")} className="chip">
          /simple
        </Link>
        <a
          href="/resume/Hoseinparyab.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="chip"
        >
          <span>{isFa ? "رزومه PDF" : "Resume PDF"}</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
        <a
          href="https://najino.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="chip"
        >
          <span>Najino.com</span>
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>

      {dbStatus === "file-fallback" && showDbWarning && (
        <div role="status" className={`${styles.alertBanner} ${styles.alertWarning}`}>
          <div className={styles.alertContent}>
            <AlertTriangle size={18} aria-hidden="true" />
            <span>
              {isFa
                ? "متغیر MONGODB_URI تنظیم نشده است؛ داده‌ها فعلاً در فایل‌های لوکال ذخیره می‌شوند."
                : "MONGODB_URI is not configured; changes are saved to local files."}
            </span>
          </div>
          <button
            type="button"
            className={styles.alertClose}
            onClick={() => setShowDbWarning(false)}
            aria-label="Dismiss warning"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "work"}
          onClick={() => setTab("work")}
          className={`${styles.tabBtn} ${tab === "work" ? styles.tabBtnActive : ""}`}
        >
          <FolderKanban size={16} aria-hidden="true" />
          <span>
            {isFa ? `پروژه‌ها (${caseStudies.length})` : `Projects (${caseStudies.length})`}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === "messages"}
          onClick={() => setTab("messages")}
          className={`${styles.tabBtn} ${tab === "messages" ? styles.tabBtnActive : ""}`}
        >
          <Mail size={16} aria-hidden="true" />
          <span>
            {isFa
              ? `پیام‌های تماس (${messages.length})`
              : `Messages (${messages.length})`}
          </span>
        </button>
      </div>

      {loading && (
        <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-sm)" }}>
          {isFa ? "در حال بارگذاری..." : "Loading..."}
        </p>
      )}

      {/* Tab 1: Case Studies */}
      {tab === "work" && (
        <div className={styles.list}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setIsCreating(true);
                setEditing({ ...EMPTY_FORM });
              }}
            >
              <Plus size={16} aria-hidden="true" />
              <span>{isFa ? "پروژه جدید" : "New Case Study"}</span>
            </button>
          </div>

          {editing && (
            <form onSubmit={handleSaveCaseStudy} className={styles.editorCard}>
              <h2 style={{ fontSize: "var(--text-lg)" }}>
                {isCreating
                  ? isFa
                    ? "ایجاد پروژه جدید"
                    : "Create Case Study"
                  : isFa
                  ? `ویرایش: ${editing.slug}`
                  : `Edit: ${editing.slug}`}
              </h2>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Slug (a-z, 0-9, -)</span>
                  <input
                    type="text"
                    value={editing.slug}
                    disabled={!isCreating}
                    required
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>{isFa ? "نوع" : "Kind"}</span>
                  <select
                    value={editing.kind}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        kind: e.target.value as CaseStudyKind,
                      })
                    }
                    className={styles.select}
                  >
                    <option value="product">product</option>
                    <option value="team">team</option>
                    <option value="laravel">laravel</option>
                    <option value="php">php</option>
                    <option value="commercial">commercial</option>
                  </select>
                </label>

                <label className={styles.field}>
                  <span>{isFa ? "سال" : "Year"}</span>
                  <input
                    type="number"
                    value={editing.year}
                    onChange={(e) =>
                      setEditing({ ...editing, year: Number(e.target.value) })
                    }
                    className={styles.input}
                  />
                </label>

                <label
                  className={styles.field}
                  style={{ alignContent: "end", gridTemplateColumns: "auto 1fr", alignItems: "center" }}
                >
                  <input
                    type="checkbox"
                    checked={Boolean(editing.draft)}
                    onChange={(e) =>
                      setEditing({ ...editing, draft: e.target.checked })
                    }
                  />
                  <span>{isFa ? "پیش‌نویس (Draft)" : "Draft"}</span>
                </label>

                <label className={styles.field}>
                  <span>Title (EN)</span>
                  <input
                    type="text"
                    required
                    value={editing.title}
                    onChange={(e) =>
                      setEditing({ ...editing, title: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>عنوان (FA)</span>
                  <input
                    type="text"
                    value={editing.titleFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, titleFa: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>Role (EN)</span>
                  <input
                    type="text"
                    value={editing.role}
                    onChange={(e) =>
                      setEditing({ ...editing, role: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>نقش (FA)</span>
                  <input
                    type="text"
                    value={editing.roleFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, roleFa: e.target.value })
                    }
                    className={styles.input}
                  />
                </label>
              </div>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Summary (EN)</span>
                  <textarea
                    value={editing.summary}
                    onChange={(e) =>
                      setEditing({ ...editing, summary: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>خلاصه (FA)</span>
                  <textarea
                    value={editing.summaryFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, summaryFa: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>Problem (EN)</span>
                  <textarea
                    value={editing.problem}
                    onChange={(e) =>
                      setEditing({ ...editing, problem: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>مسئله (FA)</span>
                  <textarea
                    value={editing.problemFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, problemFa: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>Who uses this (EN)</span>
                  <textarea
                    value={editing.whoUsesIt}
                    onChange={(e) =>
                      setEditing({ ...editing, whoUsesIt: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>چه کسی استفاده می‌کند (FA)</span>
                  <textarea
                    value={editing.whoUsesItFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, whoUsesItFa: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>Result (EN)</span>
                  <textarea
                    value={editing.result}
                    onChange={(e) =>
                      setEditing({ ...editing, result: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>

                <label className={styles.field}>
                  <span>نتیجه (FA)</span>
                  <textarea
                    value={editing.resultFa || ""}
                    onChange={(e) =>
                      setEditing({ ...editing, resultFa: e.target.value })
                    }
                    className={styles.textarea}
                  />
                </label>
              </div>

              <div className={styles.formGrid}>
                <label className={styles.field}>
                  <span>Demo URL</span>
                  <input
                    type="text"
                    value={editing.links?.demo || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        links: { ...editing.links, demo: e.target.value },
                      })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>Repo URL</span>
                  <input
                    type="text"
                    value={editing.links?.repo || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        links: { ...editing.links, repo: e.target.value },
                      })
                    }
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span>Figma URL</span>
                  <input
                    type="text"
                    value={editing.links?.figma || ""}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        links: { ...editing.links, figma: e.target.value },
                      })
                    }
                    className={styles.input}
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>MDX Body (EN &lt;!-- fa --&gt; FA)</span>
                <textarea
                  rows={8}
                  value={editing.content}
                  onChange={(e) =>
                    setEditing({ ...editing, content: e.target.value })
                  }
                  className={styles.textarea}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" }}
                />
              </label>

              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <button type="submit" className="btn btn-primary">
                  <Check size={15} aria-hidden="true" />
                  <span>{isFa ? "ذخیره تغییرات" : "Save Case Study"}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditing(null);
                    setIsCreating(false);
                  }}
                >
                  {isFa ? "انصراف" : "Cancel"}
                </button>
              </div>
            </form>
          )}

          {caseStudies.map((cs) => (
            <div key={cs.slug} className={styles.rowCard}>
              <div className={styles.rowInfo}>
                <div className={styles.rowMeta}>
                  <span className="chip">{cs.kind}</span>
                  <span>{cs.year}</span>
                  <span>/{cs.slug}</span>
                  {cs.draft && (
                    <span className="chip chip-sample">
                      {isFa ? "پیش‌نویس" : "Draft"}
                    </span>
                  )}
                </div>
                <strong style={{ fontSize: "var(--text-base)" }}>
                  {isFa && cs.titleFa ? cs.titleFa : cs.title}
                </strong>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--ink-muted)" }}>
                  {isFa && cs.summaryFa ? cs.summaryFa : cs.summary}
                </span>
              </div>

              <div className={styles.rowActions}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setIsCreating(false);
                    setEditing(cs);
                  }}
                >
                  <Edit3 size={14} aria-hidden="true" />
                  <span>{isFa ? "ویرایش" : "Edit"}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    setConfirmTarget({
                      type: "work",
                      slug: cs.slug,
                      label: isFa && cs.titleFa ? cs.titleFa : cs.title,
                    })
                  }
                  aria-label={`Delete ${cs.slug}`}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Messages */}
      {tab === "messages" && (
        <div className={styles.list}>
          {messages.length === 0 ? (
            <p style={{ color: "var(--ink-muted)" }}>
              {isFa
                ? "هنوز پیامی از فرم تماس ثبت نشده است."
                : "No contact messages yet."}
            </p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`${styles.rowCard} ${!msg.read ? styles.rowUnread : ""}`}
              >
                <div className={styles.rowInfo}>
                  <div className={styles.rowMeta}>
                    <span className="chip">{msg.locale.toUpperCase()}</span>
                    <span>{new Date(msg.createdAt).toLocaleString()}</span>
                    {!msg.read && (
                      <span className="chip chip-sample">
                        {isFa ? "جدید" : "Unread"}
                      </span>
                    )}
                  </div>
                  <strong>
                    {msg.name} —{" "}
                    <a href={`mailto:${msg.email}`}>{msg.email}</a>
                  </strong>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-muted)" }}>
                    {msg.message}
                  </p>
                </div>

                <div className={styles.rowActions}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => void handleToggleMessageRead(msg.id, !msg.read)}
                  >
                    <Check size={14} aria-hidden="true" />
                    <span>
                      {msg.read
                        ? isFa
                          ? "علامت خوانده‌نشده"
                          : "Mark unread"
                        : isFa
                        ? "خوانده شد"
                        : "Mark read"}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                      setConfirmTarget({
                        type: "message",
                        id: msg.id,
                        label: msg.name,
                      })
                    }
                    aria-label={`Delete message from ${msg.name}`}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmTarget && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
        >
          <div className={styles.modalCard}>
            <div className={styles.alertContent}>
              <AlertTriangle size={20} style={{ color: "var(--brand)" }} aria-hidden="true" />
              <div style={{ display: "grid", gap: "0.35rem" }}>
                <h2 id="confirm-delete-title" style={{ fontSize: "var(--text-lg)" }}>
                  {isFa ? "تأیید حذف" : "Confirm Delete"}
                </h2>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--ink-muted)" }}>
                  {isFa
                    ? `آیا از حذف «${confirmTarget.label}» مطمئن هستید؟ این عملیات قابل بازگشت نیست.`
                    : `Are you sure you want to delete "${confirmTarget.label}"? This action cannot be undone.`}
                </p>
              </div>
            </div>

            <div className={styles.modalActions}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmTarget(null)}
              >
                {isFa ? "انصراف" : "Cancel"}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => void handleConfirmDelete()}
              >
                <Trash2 size={14} aria-hidden="true" />
                <span>{isFa ? "بله، حذف کن" : "Delete"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Stack */}
      {toasts.length > 0 && (
        <div className={styles.toastStack} aria-live="polite">
          {toasts.map((toast) => {
            const kindClass =
              toast.kind === "success"
                ? styles.alertSuccess
                : toast.kind === "error"
                ? styles.alertError
                : styles.alertWarning;
            return (
              <div key={toast.id} className={`${styles.toast} ${kindClass}`}>
                <div className={styles.alertContent}>
                  {toast.kind === "success" && <CheckCircle2 size={18} aria-hidden="true" />}
                  {toast.kind === "error" && <XCircle size={18} aria-hidden="true" />}
                  {toast.kind === "warning" && <AlertTriangle size={18} aria-hidden="true" />}
                  <span>{toast.text}</span>
                </div>
                <button
                  type="button"
                  className={styles.alertClose}
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Close notification"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
