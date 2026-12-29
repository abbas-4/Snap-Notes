/**
 * The Content Security Policy for production builds. GitHub Pages cannot send
 * response headers, so it is delivered as a <meta> tag, which browsers honour
 * for everything below except `frame-ancestors`, `report-uri` and `sandbox`
 * (framing is handled in src/main.tsx instead). The app loads only its own
 * files and has no server, so anything else, such as an injected script or a
 * request to an attacker's server, is refused.
 *
 * Added to the built index.html by vite.config.ts; not by `vite dev`, whose
 * hot reloading needs inline scripts and a WebSocket.
 */
export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
].join('; ');
