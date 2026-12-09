"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Edit3,
  ExternalLink,
  FolderKanban,
  Lock,
  LogOut,
  Mail,
  Plus,
  Trash2,
} from "lucide-react";
import type { CaseStudyKind, CaseStudyWithBody } from "@/lib/content";
import type { ContactMessage } from "@/lib/messages-store";
import { localePath, type Locale } from "@/lib/i18n";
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
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [editing, setEditing] = useState<CaseStudyWithBody | null>(null);
  const [isCreating, setIsCreating] = useState(false);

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
      return;
    }
    setPassword("");
    setAuthed(true);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setEditing(null);
  };

  const handleSaveCaseStudy = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setStatusMsg(null);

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
      setStatusMsg(err.error || (isFa ? "خطا در ذخیره" : "Save failed"));
      return;
    }

    setStatusMsg(isFa ? "پروژه ذخیره شد." : "Case study saved.");
    setEditing(null);
    setIsCreating(false);
    await loadData();
  };

  const handleDeleteCaseStudy = async (slug: string) => {
    const res = await fetch(`/api/admin/work/${slug}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMsg(isFa ? "پروژه حذف شد." : "Case study deleted.");
      await loadData();
    }
  };

  const handleToggleMessageRead = async (id: string, read: boolean) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    if (res.ok) {
      await loadData();
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadData();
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
            <p role="alert" style={{ color: "var(--brand)", fontSize: "var(--text-sm)" }}>
              {authError}
            </p>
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
        <Link href="/dev/logo" className="chip">
          /dev/logo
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

      {statusMsg && (
        <p
          role="status"
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "var(--radius-button)",
            background: "var(--brand-soft)",
            color: "var(--on-brand-soft)",
            fontSize: "var(--text-sm)",
          }}
        >
          {statusMsg}
        </p>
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
                  onClick={() => void handleDeleteCaseStudy(cs.slug)}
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
                    onClick={() => void handleDeleteMessage(msg.id)}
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
    </div>
  );
}
