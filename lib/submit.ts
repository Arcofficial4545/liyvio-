import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { z } from "zod";

type Table = "waitlist" | "contact_requests" | "study_participants";

/**
 * Validates a JSON body and inserts it into a Supabase table with the anon key.
 * Row-level security (supabase/schema.sql) allows anonymous INSERT only, never SELECT.
 * Without Supabase env vars: development logs and returns { stored: false }; production returns 503.
 */
export async function handleSubmission<S extends z.ZodType>(
  request: Request,
  schema: S,
  table: Table,
  toRow: (data: z.output<S>) => Record<string, unknown>,
) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid", issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const data = parsed.data as z.output<S> & { website?: string };
  // Honeypot filled: pretend success, store nothing.
  if (data.website) return NextResponse.json({ ok: true, stored: false });

  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[${table}] Supabase not configured; submission accepted but not stored.`);
      return NextResponse.json({ ok: true, stored: false });
    }
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from(table).insert(toRow(data));
  if (error) {
    console.error(`[${table}] insert failed`, error.code);
    return NextResponse.json({ ok: false, error: "store_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
