import { BODIES } from '../data/constants';

export function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

export function mixHex(h1, h2, t = 0.5) {
  const a = hexToRgb(h1), b = hexToRgb(h2);
  return '#' + ['r', 'g', 'b']
    .map(ch => Math.round(a[ch] + (b[ch] - a[ch]) * t).toString(16).padStart(2, '0'))
    .join('');
}

export const lighten = (hex, a = 0.45) => mixHex(hex, '#FFFFFF', a);
export const darken  = (hex, a = 0.35) => mixHex(hex, '#000000', a);

export function saturate(hex) {
  const { r, g, b } = hexToRgb(hex);
  return '#' + [r, g, b]
    .map(v => Math.min(255, Math.round(128 + (v - 128) * 1.35)).toString(16).padStart(2, '0'))
    .join('');
}

export function buildColors(eye, skin, body) {
  const bd = BODIES[body];
  const base = mixHex(eye.hex, skin.hex, 0.45);
  return [
    { hex: lighten(skin.hex, 0.52), name: 'Nude signature'  },
    { hex: lighten(base, 0.28),     name: 'Ton mixte doux'  },
    { hex: base,                    name: 'Couleur de base'  },
    { hex: saturate(eye.hex),       name: 'Accent yeux'      },
    { hex: darken(skin.hex, 0.22),  name: 'Profond & riche'  },
    { hex: bd.accent[0],            name: 'Couleur morpho'   },
    { hex: bd.accent[1],            name: 'Ton intense'      },
    { hex: lighten(eye.hex, 0.5),   name: 'Pastel oculaire'  },
  ];
}

export function detectBodyType(chest, waist, hips) {
  if (Math.abs(chest - hips) <= 5 && waist / chest < 0.75) return 'sablier';
  if (chest > hips + 5)  return 'triangle_inv';
  if (hips  > chest + 5) return 'poire';
  if (waist / chest >= 0.8 && waist / hips >= 0.8) return 'pomme';
  return 'rectangle';
}

export function exportPNG(colors, eye, skin, bodyName) {
  const canvas = document.createElement('canvas');
  canvas.width = 800; canvas.height = 260;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FAFAF8';
  ctx.fillRect(0, 0, 800, 260);
  ctx.fillStyle = '#1A1A1A';
  ctx.font = '600 22px serif';
  ctx.fillText('Ma Palette StylePalette', 24, 42);
  ctx.fillStyle = '#888';
  ctx.font = '13px sans-serif';
  ctx.fillText(`${eye?.label} · ${skin?.label} · ${bodyName}`, 24, 64);
  const sw = Math.floor(752 / colors.length) - 6;
  colors.forEach((c, i) => {
    const x = 24 + i * (sw + 6);
    ctx.fillStyle = c.hex;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, 80, sw, 130, 8);
    else ctx.rect(x, 80, sw, 130);
    ctx.fill();
    ctx.fillStyle = '#333';
    ctx.font = '10px monospace';
    ctx.fillText(c.hex.toUpperCase(), x + 4, 228);
    ctx.fillStyle = '#666';
    ctx.font = '9px sans-serif';
    ctx.fillText(c.name, x + 4, 244);
  });
  const a = document.createElement('a');
  a.download = 'ma-palette-stylepalette.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
}

export function exportJSON(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.download = 'ma-palette.json';
  a.href = URL.createObjectURL(blob);
  a.click();
}

export function exportCSS(colors) {
  const css = `:root {\n${colors.map((c, i) => `  --palette-${i + 1}: ${c.hex}; /* ${c.name} */`).join('\n')}\n}`;
  const blob = new Blob([css], { type: 'text/css' });
  const a = document.createElement('a');
  a.download = 'palette.css';
  a.href = URL.createObjectURL(blob);
  a.click();
}
