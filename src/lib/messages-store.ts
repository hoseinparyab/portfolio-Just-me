import fs from "node:fs";
import path from "node:path";
import { getDb } from "./mongodb";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  locale: "en" | "fa";
  createdAt: string;
  read: boolean;
};

const COLLECTION_NAME = "messages";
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

function readLocalMessages(): ContactMessage[] {
  try {
    ensureMessagesFile();
    const raw = fs.readFileSync(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactMessage[]) : [];
  } catch {
    return [];
  }
}

function writeLocalMessages(messages: ContactMessage[]): void {
  ensureMessagesFile();
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
}

export async function getAllMessages(): Promise<ContactMessage[]> {
  const db = await getDb();
  if (db) {
    const docs = await db
      .collection<ContactMessage>(COLLECTION_NAME)
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
    return docs;
  }
  return readLocalMessages();
}

export async function addMessage(input: {
  name: string;
  email: string;
  message: string;
  locale: "en" | "fa";
}): Promise<ContactMessage> {
  const item: ContactMessage = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    locale: input.locale,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const db = await getDb();
  if (db) {
    await db.collection<ContactMessage>(COLLECTION_NAME).insertOne({ ...item });
    return item;
  }

  const messages = readLocalMessages();
  messages.unshift(item);
  writeLocalMessages(messages);
  return item;
}

export async function toggleMessageRead(
  id: string,
  read: boolean
): Promise<boolean> {
  const db = await getDb();
  if (db) {
    const res = await db
      .collection<ContactMessage>(COLLECTION_NAME)
      .updateOne({ id }, { $set: { read } });
    return res.matchedCount > 0;
  }

  const messages = readLocalMessages();
  const target = messages.find((m) => m.id === id);
  if (!target) return false;
  target.read = read;
  writeLocalMessages(messages);
  return true;
}

export async function deleteMessage(id: string): Promise<boolean> {
  const db = await getDb();
  if (db) {
    const res = await db
      .collection<ContactMessage>(COLLECTION_NAME)
      .deleteOne({ id });
    return res.deletedCount > 0;
  }

  const messages = readLocalMessages();
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  writeLocalMessages(next);
  return true;
}
