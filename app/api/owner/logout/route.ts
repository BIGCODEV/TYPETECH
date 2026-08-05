import { NextResponse } from "next/server";

const OWNER_COOKIE = "typetech_owner";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}

