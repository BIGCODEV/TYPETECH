import { NextResponse } from "next/server";

const OWNER_COOKIE = "typetech_owner";

export async function POST(req: Request) {
  const body = (await req.json()) as { password?: string };
  const expected = process.env.TYPETECH_OWNER_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      {
        error:
          "Owner password not configured. Set TYPETECH_OWNER_PASSWORD in .env.local.",
      },
      { status: 500 },
    );
  }

  if (!body.password || body.password !== expected) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

