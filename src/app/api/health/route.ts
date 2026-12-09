import { NextResponse } from "next/server";
import { getDb, isMongoConfigured } from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({
      ok: true,
      storage: "file-fallback",
      dbConnected: false,
    });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json({
        ok: false,
        storage: "file-fallback",
        dbConnected: false,
      });
    }
    await db.command({ ping: 1 });
    return NextResponse.json({
      ok: true,
      storage: "mongodb",
      dbConnected: true,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        storage: "mongodb",
        dbConnected: false,
        error: err instanceof Error ? err.message : "MongoDB ping failed",
      },
      { status: 500 }
    );
  }
}
