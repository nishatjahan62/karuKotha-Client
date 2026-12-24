import { NextResponse, type NextRequest } from "next/server";

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const state = params.get("state");
  const error = params.get("error");

  if (!code && !error) {
    return NextResponse.redirect(
      new URL("/login?oauthError=google_failed", request.url),
    );
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiBaseUrl) {
    return NextResponse.redirect(
      new URL("/login?oauthError=google_failed", request.url),
    );
  }

  const target = new URL(
    `${apiBaseUrl.replace(/\/+$/, "")}/auth/google/callback`,
  );

  if (code) target.searchParams.set("code", code);
  if (state) target.searchParams.set("state", state);
  if (error) target.searchParams.set("error", error);

  return NextResponse.redirect(target, 302);
}
