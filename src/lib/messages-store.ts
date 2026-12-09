import fs from "node:fs";
import path from "node:path";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  locale: "en" | "fa";
  createdAt: string;
  read: boolean;
};

const DATA_DIR = path.join(process.cwd(), "data");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function ensureMessagesFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, "[]", "utf8");
  }
}

export function getAllMessages(): ContactMessage[] {
  try {
    ensureMessagesFile();
    const raw = fs.readFileSync(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch {
    return [];
  }
}

function saveMessages(messages: ContactMessage[]): void {
  ensureMessagesFile();
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
}

export function addMessage(input: {
  name: string;
  email: string;
  message: string;
  locale: "en" | "fa";
}): ContactMessage {
  const messages = getAllMessages();
  const item: ContactMessage = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    locale: input.locale,
    createdAt: new Date().toISOString(),
    read: false,
  };
  messages.unshift(item);
  saveMessages(messages);
  return item;
}

export function toggleMessageRead(id: string, read: boolean): boolean {
  const messages = getAllMessages();
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return false;
  const target = messages[idx];
  if (!target) return false;
  target.read = read;
  saveMessages(messages);
  return true;
}

export function deleteMessage(id: string): boolean {
  const messages = getAllMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  saveMessages(next);
  return true;
}
