import { NextResponse } from 'next/server';

// LPApp CERRADA: las auditorías de proceso ahora se realizan en LPApp en la IA de Mitchell.
// Nadie puede entrar: toda página muestra el aviso y toda API responde 503.
const MSG = 'Ahora las auditorías de proceso se realizarán en LPApp en la IA de Mitchell.';

const HTML = `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>LPApp cerrada</title>
<style>
  :root{color-scheme:light dark}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#f4f5f7;color:#1c1f24;padding:16px;box-sizing:border-box}
  .card{max-width:440px;width:100%;background:#fff;border-radius:16px;padding:32px 24px;text-align:center;
    box-shadow:0 8px 30px rgba(0,0,0,.08)}
  img{max-width:180px;height:auto;margin-bottom:20px}
  h1{font-size:22px;margin:0 0 12px}
  p{font-size:17px;line-height:1.5;margin:0;color:#3b4049}
  @media (prefers-color-scheme:dark){body{background:#121417;color:#eceef1}.card{background:#1d2025;box-shadow:none}p{color:#c3c8d0}}
</style></head>
<body><div class="card">
  <img src="/mitchell-logo.png" alt="Mitchell Plastics">
  <h1>Aviso</h1>
  <p>${MSG}</p>
</div></body></html>`;

export function middleware(req) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: MSG }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  return new NextResponse(HTML, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// Todo excepto archivos estáticos (logo, íconos, service worker, manifest)
export const config = {
  matcher: ['/((?!_next/static|_next/image|sw\\.js|manifest\\.json|favicon\\.png|.*\\.(?:png|jpg|webp|ico|svg)$).*)'],
};
