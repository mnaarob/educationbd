import type { NextResponse } from "next/server";

export function createRequestNonce() {
  return Buffer.from(crypto.randomUUID()).toString("base64");
}

export function contentSecurityPolicy(nonce: string, connectOrigins: string[]) {
  const connect = ["'self'", ...connectOrigins].join(" ");
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    `connect-src ${connect}`,
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'",
  ].join("; ");
}

export function applySecurityHeaders(
  response: NextResponse,
  nonce: string,
  connectOrigins: string[],
) {
  response.headers.set("Content-Security-Policy", contentSecurityPolicy(nonce, connectOrigins));
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-site");
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
}

export function supabaseConnectOrigins(supabaseUrl: string) {
  try {
    const origin = new URL(supabaseUrl).origin;
    const ws = origin.startsWith("https://")
      ? origin.replace("https://", "wss://")
      : origin.replace("http://", "ws://");
    return origin === ws ? [origin] : [origin, ws];
  } catch {
    return [];
  }
}
