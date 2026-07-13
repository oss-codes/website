// Generates public/og.png (1200x630) — the social preview card.
// Run: node scripts/make-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, '..', 'public', 'og.png');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0a0a0a"/>
  <rect x="0.5" y="0.5" width="1199" height="629" fill="none" stroke="#1e1e1e"/>
  <g font-family="'Geist Mono','SF Mono',ui-monospace,monospace">
    <text x="80" y="140" font-size="22" fill="#555" letter-spacing="3">~ oss.codes main ❯</text>
    <text x="76" y="300" font-size="120" font-weight="300" letter-spacing="-4">
      <tspan fill="#e8e8e2">oss.</tspan><tspan fill="#c8f55a">codes</tspan>
    </text>
    <rect x="700" y="220" width="16" height="90" fill="#c8f55a"/>
    <text x="80" y="370" font-size="30" fill="#7a7a72" letter-spacing="1">// building in the open. everything is open source.</text>
    <g transform="translate(80,470)">
      <text font-size="24" fill="#7a7a72" letter-spacing="2">
        <tspan fill="#c8f55a">MIT</tspan> everything
        <tspan dx="40" fill="#c8f55a">0</tspan> paywalls
        <tspan dx="40" fill="#c8f55a">∞</tspan> license
      </text>
    </g>
    <text x="80" y="560" font-size="20" fill="#333" letter-spacing="2">github.com/oss-codes · rebuilt in the open</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log('wrote', out);
