// Génère public/og.png (image d'aperçu 1200×630 pour LinkedIn, Slack, X…).
// Usage : node scripts/generate-og.mjs
import sharp from 'sharp';

const accent = '#0f766e';
const mono = "Consolas, 'JetBrains Mono', 'DejaVu Sans Mono', monospace";
const sans = "'Segoe UI', Inter, 'DejaVu Sans', sans-serif";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="60" y="60" width="1080" height="510" rx="16" fill="#ffffff" stroke="#e5e7eb" stroke-width="2"/>
  <path d="M60 76 a16 16 0 0 1 16 -16 h1048 a16 16 0 0 1 16 16 v36 h-1080 z" fill="#f8fafc"/>
  <line x1="60" y1="112" x2="1140" y2="112" stroke="#e5e7eb" stroke-width="2"/>
  <circle cx="92" cy="86" r="8" fill="#e2e8f0"/><circle cx="118" cy="86" r="8" fill="#e2e8f0"/><circle cx="144" cy="86" r="8" fill="#e2e8f0"/>
  <text x="600" y="93" text-anchor="middle" font-family="${mono}" font-size="20" fill="#64748b">~/david-sauvage</text>

  <text x="110" y="200" font-family="${mono}" font-size="28" fill="#64748b"><tspan fill="${accent}">david@sauvage</tspan>:<tspan fill="#2563eb">~</tspan>$ whoami</text>
  <text x="110" y="300" font-family="${mono}" font-size="88" font-weight="700" fill="#0f172a">David Sauvage</text>
  <rect x="752" y="232" width="44" height="80" fill="${accent}"/>
  <text x="110" y="370" font-family="${mono}" font-size="34" fill="#0f172a">Senior Software Engineer <tspan fill="#64748b">@ Lille</tspan></text>
  <text x="110" y="440" font-family="${sans}" font-size="28" fill="#334155"><tspan fill="${accent}" font-family="${mono}">&gt;</tspan> Lead developer Java / Spring Boot · Decathlon Digital</text>
  <text x="110" y="510" font-family="${mono}" font-size="24" fill="#64748b">Java · Spring Boot · Kubernetes · Microservices · Kafka</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
console.log('public/og.png généré');
