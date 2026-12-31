// SOFTBASE: генератор иллюстраций (SVG-схем экранов) для пошаговых инструкций ->
// SOFTBASE/img/guides + SITE_UPLOAD/img/guides
// Запуск: node build_guides_img.mjs (или через Node REPL импортом модуля)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = [path.join(ROOT, 'img', 'guides'), path.join(ROOT, '..', 'SITE_UPLOAD', 'img', 'guides')];

const FONT = 'Segoe UI, Tahoma, Arial, sans-serif';
const MONO = "Consolas, 'Courier New', monospace";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.mono ? MONO : FONT}" font-size="${o.size || 13}" font-weight="${o.w || 400}" fill="${o.fill || '#1f2937'}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.sp ? ` letter-spacing="${o.sp}"` : ''}>${esc(s)}</text>`;
const R = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${o.rx !== undefined ? ` rx="${o.rx}"` : ''} fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op !== undefined ? ` opacity="${o.op}"` : ''}/>`;
const C = (cx, cy, r, o = {}) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1}"` : ''}/>`;
const P = (d, o = {}) =>
  `<path d="${d}" fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.3}"` : ''}${o.cap ? ` stroke-linecap="${o.cap}"` : ''}${o.join ? ` stroke-linejoin="${o.join}"` : ''}/>`;
const HL = (x, y, w, h, rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="#e11d48" stroke-width="3"/>`;
const chk = (x, y, on) =>
  R(x, y, 14, 14, { rx: 2, fill: '#fff', stroke: '#6b7280', sw: 1.4 }) +
  (on ? P(`M${x + 3} ${y + 7} l3.4 3.4 l6.6 -7`, { stroke: '#0b62d6', sw: 2.2, cap: 'round', join: 'round' }) : '');

function svgDoc(inner, bg = '#e8edf3') {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" width="760" height="420" font-family="${FONT}"><defs><filter id="sh" x="-10%" y="-10%" width="120%" height="135%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#0f172a" flood-opacity=".28"/></filter><linearGradient id="desk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a5fa8"/><stop offset="1" stop-color="#8fb7e6"/></linearGradient></defs><rect width="760" height="420" fill="${bg}"/>${inner}</svg>`;
}

const ctrls = (r, cy) =>
  P(`M${r - 106} ${cy} h10`, { stroke: '#374151', sw: 1.2 }) +
  R(r - 68, cy - 5, 10, 10, { stroke: '#374151', sw: 1.2 }) +
  P(`M${r - 27} ${cy - 5} l10 10 M${r - 17} ${cy - 5} l-10 10`, { stroke: '#374151', sw: 1.2 });

const frame = (title, inner = '') =>
  `<g filter="url(#sh)">${R(6, 6, 748, 408, { fill: '#ffffff', stroke: '#aab2be', rx: 2 })}</g>` +
  R(7, 7, 746, 29, { fill: '#f7f8fa' }) + R(6, 36, 748, 1, { fill: '#d7dce3' }) +
  T(20, 26, title, { size: 12.5, fill: '#1f2937' }) + ctrls(752, 21) + inner;

function btn(x, y, label, o = {}) {
  const w = o.w || Math.max(84, Math.round(label.length * 7.4 + 26));
  const h = o.h || 30;
  return (
    R(x, y, w, h, { rx: 3, fill: o.primary ? '#0b62d6' : '#eef0f4', stroke: o.primary ? '#0a55bd' : '#aeb6c2' }) +
    T(x + w / 2, y + h / 2 + 4.5, label, { size: 13, anchor: 'middle', fill: o.primary ? '#ffffff' : '#1f2937', w: o.primary ? 600 : 400 }) +
    (o.hl ? HL(x - 4, y - 4, w + 8, h + 8, 6) : '')
  );
}
function btnWidth(label, w) { return w || Math.max(84, Math.round(label.length * 7.4 + 26)); }

function menuBox(m) {
  const items = m.items;
  let h = 6;
  for (const it of items) h += it === '---' ? 8 : 25;
  let s = R(m.x + 3, m.y + 3, m.w, h, { fill: '#0f172a', op: 0.16, rx: 2 });
  s += R(m.x, m.y, m.w, h, { fill: '#ffffff', stroke: '#b7c0cc', rx: 2 });
  let y = m.y + 3;
  for (const it of items) {
    if (it === '---') { s += R(m.x + 8, y + 3, m.w - 16, 1, { fill: '#e3e7ed' }); y += 8; continue; }
    const o = typeof it === 'string' ? { s: it } : it;
    if (o.hl) { s += R(m.x + 2, y, m.w - 4, 24, { fill: '#d6ebff' }); s += HL(m.x - 2, y - 3, m.w + 4, 30, 5); }
    s += T(m.x + 12, y + 17, o.s, { size: 12.5, w: o.hl ? 600 : 400 });
    if (o.sub) s += T(m.x + m.w - 10, y + 17, '▸', { size: 11, fill: '#64748b', anchor: 'end' });
    y += 25;
  }
  return s;
}

function msgbox(o) {
  const w = o.w || 430;
  const lines = o.lines || [];
  const h = o.h || (60 + lines.length * 20 + 46);
  const x = o.x !== undefined ? o.x : (760 - w) / 2;
  const y = o.y !== undefined ? o.y : 150;
  let s = `<g filter="url(#sh)">${R(x, y, w, h, { fill: '#f4f5f7', stroke: '#9aa5b4', rx: 2 })}</g>`;
  s += R(x + 1, y + 1, w - 2, 29, { fill: '#ffffff' }) + R(x, y + 30, w, 1, { fill: '#d7dce3' });
  s += T(x + 14, y + 21, o.title || '', { size: 12.5 }) + ctrls(x + w - 4, y + 16);
  lines.forEach((ln, i) => { s += T(x + 18, y + 58 + i * 20, ln, { size: 13, fill: ln.startsWith('!') ? '#be123c' : '#1f2937', w: ln.startsWith('!') ? 600 : 400 }).replace('!' + ln.slice(1), ln.slice(1)); });
  let bx = x + w - 16;
  for (const b of (o.buttons || []).slice().reverse()) {
    const bw = btnWidth(b.s);
    bx -= bw;
    s += btn(bx, y + h - 40, b.s, { primary: b.primary, w: bw });
    if (b.hl) s += HL(bx - 4, y + h - 44, bw + 8, 38, 5);
    bx -= 10;
  }
  return s;
}

function icon(name, x, y) {
  const a = `x="${x}" y="${y}"`;
  switch (name) {
    case 'folder':
      return `<path d="M${x} ${y + 4} h7 l2 2.5 h11 v11.5 h-20 z" fill="#f7c64a" stroke="#c9931c" stroke-width="1"/><path d="M${x + 1} ${y + 9} h18" stroke="#e0ab2e" stroke-width="1"/>`;
    case 'exe':
      return R(x + 1, y + 3, 18, 14, { rx: 2, fill: '#3f8cff' }) + R(x + 4, y + 7, 5, 5, { fill: '#ffffff', op: 0.95 }) + R(x + 11, y + 7, 5, 5, { fill: '#ffffff', op: 0.6 });
    case 'archive':
      return R(x + 1, y + 3, 18, 4, { fill: '#8b5cf6' }) + R(x + 1, y + 8, 18, 4, { fill: '#a78bfa' }) + R(x + 1, y + 13, 18, 4, { fill: '#c4b5fd' }) + R(x + 8, y + 3, 3, 14, { fill: '#ffffff', op: 0.55 });
    case 'reg':
      return R(x + 2, y + 3, 16, 14, { rx: 2, fill: '#2563eb' }) + P(`M${x + 2} ${y + 8} h16 M${x + 2} ${y + 12.5} h16 M${x + 8} ${y + 3} v14 M${x + 13} ${y + 3} v14`, { stroke: '#bfdbfe', sw: 0.9 });
    case 'ini':
    case 'txt':
    case 'file':
    case 'lnk':
      return `<path d="M${x + 3} ${y + 2} h9 l5 5 v11 h-14 z" fill="#ffffff" stroke="#9aa5b4"/>` +
        `<path d="M${x + 12} ${y + 2} v5 h5" fill="none" stroke="#9aa5b4"/>` +
        (name === 'txt' ? P(`M${x + 6} ${y + 10} h8 M${x + 6} ${y + 13} h8 M${x + 6} ${y + 16} h5`, { stroke: '#9aa5b4', sw: 1 }) : '') +
        (name === 'ini' ? R(x + 10, y + 11, 7, 7, { fill: '#f59e0b', stroke: '#b45309' }) : '') +
        (name === 'lnk' ? P(`M${x + 6} ${y + 15} l7 -6 m0 0 h-4 m4 0 v4`, { stroke: '#0b62d6', sw: 1.6, cap: 'round' }) : '');
    case 'odis':
      return R(x, y + 2, 20, 16, { rx: 3, fill: '#0b4ea2' }) + T(x + 10, y + 14, 'ODIS', { size: 6.2, anchor: 'middle', fill: '#ffffff', w: 700 });
    case 'ois':
      return R(x, y + 2, 20, 16, { rx: 3, fill: '#0b4ea2' }) + T(x + 10, y + 14, 'ODIS-E', { size: 5.2, anchor: 'middle', fill: '#ffffff', w: 700 });
    case 'ista':
      return R(x, y + 2, 20, 16, { rx: 3, fill: '#0d2b4e' }) + T(x + 10, y + 14, 'ISTA', { size: 6.4, anchor: 'middle', fill: '#ffffff', w: 700 });
    case 'inpa':
      return R(x, y + 2, 20, 16, { rx: 3, fill: '#1d4ed8' }) + T(x + 10, y + 14, 'INPA', { size: 6.4, anchor: 'middle', fill: '#ffffff', w: 700 });
    case 'drv':
      return C(x + 10, y + 10, 6, { fill: '#64748b' }) + C(x + 10, y + 10, 2.4, { fill: '#ffffff' });
    default:
      return R(x + 3, y + 2, 14, 16, { rx: 2, fill: '#ffffff', stroke: '#9aa5b4' });
  }
}

function folderTile(x, y, color, label) {
  return R(x, y, 46, 46, { rx: 7, fill: color }) + T(x + 23, y + 29, label, { size: label.length > 4 ? 8 : 10, anchor: 'middle', fill: '#ffffff', w: 700 });
}

/* ============================ ITEM RENDERER (wizard / odisWizard) ============================ */
function renderItem(it, y) {
  const x = 36;
  switch (it.t) {
    case 'gap': return { svg: '', h: it.h || 10 };
    case 'h': return { svg: T(x, y + 12, it.s, { size: 15, w: 600, fill: '#111827' }), h: 30 };
    case 'p': return { svg: T(x, y + 12, it.s, { size: 13.5, fill: it.fill || '#1f2937' }), h: 24 };
    case 'lines': {
      let s = ''; let n = 0;
      for (const ln of it.lines) { s += T(x, y + 12 + n * 20, ln, { size: 13, fill: it.fill || '#334155' }); n++; }
      return { svg: s, h: n * 20 + 8 };
    }
    case 'radio': {
      let s = ''; let n = 0;
      for (const r of it.items) {
        const yy = y + 4 + n * (r.sub ? 44 : 27);
        if (r.hl) s += HL(x - 8, yy - 6, (it.w || 440) + 8, r.sub ? 42 : 28, 5);
        s += C(x + 8, yy + 10, 7, { fill: '#fff', stroke: '#2b3648', sw: 1.6 });
        if (r.on) s += C(x + 8, yy + 10, 3.6, { fill: '#0b62d6' });
        s += T(x + 24, yy + 15, r.s, { size: 13.5, w: r.on ? 600 : 400 });
        if (r.sub) s += T(x + 24, yy + 35, r.sub, { size: 12, fill: '#64748b' });
        n += r.sub ? 44 : 27;
      }
      return { svg: s, h: n + 12 };
    }
    case 'check': {
      let s = ''; let n = 0;
      for (const r of it.items) {
        const yy = y + 4 + n * 27;
        if (r.hl) s += HL(x - 8, yy - 6, (it.w || 440) + 8, 28, 5);
        s += chk(x, yy + 2, r.on);
        s += T(x + 24, yy + 15, r.s, { size: 13.5 });
        n++;
      }
      return { svg: s, h: n * 27 + 12 };
    }
    case 'field': {
      const w = it.w || 560;
      let s = T(x, y + 10, it.label, { size: 12.5, fill: '#475569' });
      s += R(x, y + 18, w, 30, { fill: '#fff', stroke: '#9aa5b4', rx: 2 });
      s += T(x + 8, y + 38, it.value, { size: 12.5, mono: it.mono !== false });
      if (it.hl) s += HL(x - 4, y + 14, w + 8, 38, 5);
      if (it.btn) {
        const bw = it.wb || 100;
        s += btn(x + w + 8, y + 18, it.btn, { h: 30, w: bw, hl: it.btnHl, primary: it.btnPrimary });
      }
      return { svg: s, h: 58 };
    }
    case 'list': {
      const w = it.w || 420, rh = it.rh || 26;
      const n = it.items.length, h = n * rh + 8;
      let s = R(x, y, w, h, { fill: '#fff', stroke: '#9aa5b4' });
      if (it.hlBox) s += '';
      let yy = y + 4;
      for (const li of it.items) {
        const obj = typeof li === 'string' ? { s: li } : li;
        if (obj.sel) s += R(x + 1, yy - 1, w - 2, rh - 2, { fill: '#cfe6ff' });
        if (obj.hl) s += HL(x - 4, yy - 5, w + 8, rh + 4, 5);
        s += T(x + 10, yy + rh / 2 + 4, obj.s, { size: 13, w: obj.sel ? 600 : 400 });
        if (obj.meta) s += T(x + w - 10, yy + rh / 2 + 4, obj.meta, { size: 12, fill: '#64748b', anchor: 'end' });
        yy += rh;
      }
      return { svg: s, h: h + 12 };
    }
    case 'progress': {
      const w = it.w || 560;
      let s = ''; let yy = y + 6;
      if (it.label) { s += T(x, y + 12, it.label, { size: 13, fill: '#334155' }); yy = y + 24; }
      s += R(x, yy, w, 16, { fill: '#e2e6ec', stroke: '#b7c0cc', rx: 2 });
      const ww = Math.max(8, Math.round(w * it.pct / 100));
      s += R(x + 1, yy + 1, ww - 2, 14, { fill: '#1f7ae0', rx: 1 });
      if (it.pctText) s += T(x + w + 12, yy + 13, it.pctText, { size: 12.5, w: 600 });
      if (it.sub) s += T(x, yy + 36, it.sub, { size: 12.5, fill: '#64748b' });
      return { svg: s, h: (yy - y) + (it.sub ? 46 : 28) };
    }
    case 'table': {
      const cols = it.cols;
      const tw = cols.reduce((a, c) => a + c.w, 0);
      let s = ''; let yy = y;
      s += R(x, yy, tw, 28, { fill: '#e8ebf0', stroke: '#b7c0cc' });
      let cx = x; for (const c of cols) { s += T(cx + 8, yy + 18, c.label, { size: 12, w: 600, fill: '#334155' }); cx += c.w; }
      yy += 28;
      for (const row of it.rows) {
        s += R(x, yy, tw, 26, { fill: row.sel ? '#cfe6ff' : '#ffffff', stroke: '#d7dce3' });
        if (row.hl) s += HL(x - 4, yy - 2, tw + 8, 30, 5);
        cx = x; row.cells.forEach((cell, i) => { s += T(cx + 8, yy + 17, cell, { size: 12.5, w: row.sel ? 600 : 400 }); cx += cols[i].w; });
        yy += 26;
      }
      return { svg: s, h: yy - y + 10 };
    }
    case 'note': {
      const w = it.w || 560;
      return {
        svg: R(x, y, w, it.h || 34, { fill: it.bg || '#fef3c7', stroke: '#eab308', rx: 4 }) + T(x + 10, y + 22, it.s, { size: 12.5, fill: '#713f12' }),
        h: (it.h || 34) + 10
      };
    }
    default: return { svg: '', h: 0 };
  }
}

function footerButtons(s, buttons, y) {
  let x = 742;
  for (const b of (buttons || []).slice().reverse()) {
    const w = btnWidth(b.s);
    x -= w;
    s += btn(x, y, b.s, { primary: b.primary, w, h: 30 });
    if (b.hl) s += HL(x - 4, y - 4, w + 8, 38, 5);
    x -= 10;
  }
  return s;
}

function wizard(o) {
  let s = frame(o.title);
  s += R(7, 37, 746, 64, { fill: '#ffffff' });
  if (o.h1) s += T(34, 68, o.h1, { size: 17, w: 600, fill: '#0f172a' });
  if (o.sub) s += T(34, 89, o.sub, { size: 12.5, fill: '#5b6675' });
  s += R(6, 101, 748, 1, { fill: '#dfe3e9' });
  s += R(6, 102, 748, 268, { fill: '#f4f5f7' });
  if (o.raw) s += o.raw;
  else {
    let y = o.top || 130;
    for (const it of o.items || []) { const r = renderItem(it, y); s += r.svg; y += r.h; }
  }
  if (o.next) s += arrowNext(o.next.x, o.next.y, o.next.hl, o.next.off);
  s += R(6, 370, 748, 44, { fill: '#e9ecf1' }) + R(6, 370, 748, 1, { fill: '#d7dce3' });
  s = footerButtons(s, o.buttons, 377);
  return svgDoc(s);
}

function arrowNext(x, y, hl, off) {
  // круглая кнопка «далее» (стрелка), как в мастере ODIS
  const f = off ? '#b9c1cc' : '#0b62d6';
  return (hl ? HL(x - 9, y - 9, 48, 48, 24) : '') + C(x + 15, y + 15, 19, { fill: f }) +
    P(`M${x + 7} ${y + 15} h15 M${x + 16} ${y + 9} l6 6 l-6 6`, { stroke: '#ffffff', sw: 2.4, cap: 'round', join: 'round' });
}

const odisHeader = (sub) =>
  R(6, 36, 748, 58, { fill: '#0b3f7d' }) +
  T(30, 72, 'ODIS', { size: 25, w: 800, fill: '#ffffff', sp: 1 }) +
  T(118, 62, 'Offboard Diagnostic Information System', { size: 13, w: 600, fill: '#dbeafe' }) +
  T(118, 80, sub || 'Service 24.x', { size: 12, fill: '#bfdbfe' });

function odisWizard(o) {
  let s = frame(o.title || 'Offboard Diagnostic Information System');
  s += odisHeader(o.sub || 'Service 24.x');
  s += R(6, 94, 748, 276, { fill: o.bg || '#ffffff' });
  if (o.raw) s += o.raw;
  else {
    let y = o.top || 124;
    for (const it of o.items || []) { const r = renderItem(it, y); s += r.svg; y += r.h; }
  }
  if (o.next) s += arrowNext(o.next.x, o.next.y, o.next.hl, o.next.off);
  s += R(6, 370, 748, 44, { fill: '#eef1f5' }) + R(6, 370, 748, 1, { fill: '#d7dce3' });
  s = footerButtons(s, o.buttons, 377);
  return svgDoc(s);
}

function langList(x, y, w, selIdx, n = 8) {
  const langs = ['English', 'Deutsch', 'Français', 'Español', 'Italiano', 'Nederlands', 'Polski', 'Português', 'Русский', 'Türkçe', 'Čeština', 'Svenska'];
  const rh = 26;
  const start = selIdx > 4 ? selIdx - 4 : 0;
  let s = R(x, y, w, n * rh + 8, { fill: '#fff', stroke: '#9aa5b4' });
  s += R(x + w - 16, y + 2, 12, n * rh + 4, { fill: '#eef0f3', stroke: '#d5dae2' });
  s += R(x + w - 15, y + 2 + Math.round(n * rh * start / langs.length), 11, Math.round(n * rh * n / langs.length), { fill: '#c3cad6' });
  for (let i = 0; i < n; i++) {
    const li = langs[start + i]; if (!li) break;
    const yy = y + 4 + i * rh;
    const on = start + i === selIdx;
    if (on) { s += R(x + 1, yy - 1, w - 18, rh - 2, { fill: '#cfe6ff' }); s += HL(x - 4, yy - 5, w + 8, rh + 4, 5); }
    s += T(x + 12, yy + 17, li, { size: 13, w: on ? 700 : 400 });
  }
  return s;
}

/* ============================ EXPLORER ============================ */
function explorer(o) {
  let s = frame(o.title || (o.path.split('\\').pop() || o.path));
  s += R(7, 37, 746, 40, { fill: '#f7f8fa' });
  s += T(18, 61, '←', { size: 15, fill: '#2b7de0' }) + T(42, 61, '→', { size: 15, fill: '#b0b7c3' }) + T(66, 61, '↑', { size: 14, fill: '#5b6675' });
  s += R(92, 45, 434, 24, { fill: '#fff', stroke: '#b7c0cc', rx: 2 });
  s += T(100, 62, o.path, { size: 12.5, mono: true, fill: '#1f2937' });
  s += R(534, 45, 212, 24, { fill: '#fff', stroke: '#b7c0cc', rx: 2 });
  s += T(542, 62, 'Поиск: ' + (o.search || ''), { size: 12.5, fill: '#9aa3af' });
  s += R(7, 77, 746, 1, { fill: '#dfe3e9' });
  s += R(7, 78, 146, 334, { fill: '#fafbfc' });
  s += R(153, 78, 1, 334, { fill: '#e3e7ed' });
  const side = o.side || [['Быстрый доступ', 1], ['   Рабочий стол', 0], ['   Загрузки', 0], ['   Документы', 0], ['Этот компьютер', 1], ['   Диск C:', 0], ['   Диск D:', 0], ['Сеть', 0]];
  side.forEach((it, i) => { s += T(16, 102 + i * 25, it[0], { size: 12.5, w: it[1] ? 600 : 400, fill: it[1] ? '#1f2937' : '#475569' }); });
  if (o.cols) {
    let cx = 196;
    for (const c of o.cols) { s += T(cx, 99, c.label, { size: 11.5, fill: '#64748b' }); cx += c.w; }
  } else {
    s += T(168, 99, 'Имя', { size: 11.5, fill: '#64748b' });
    if (o.right) s += T(560, 99, o.right, { size: 11.5, fill: '#64748b' });
  }
  let y = 106;
  for (const it of o.items || []) {
    if (it.sel) s += R(160, y - 3, 590, 26, { fill: '#cfe6ff' });
    s += icon(it.ico || 'file', 168, y);
    s += T(196, y + 15, it.name, { size: 13, w: it.sel ? 600 : 400 });
    if (o.cols) {
      let cx = 196 + o.cols[0].w;
      (it.cols || []).forEach((cell, i) => { s += T(cx, y + 15, cell, { size: 12.5, fill: '#64748b' }); cx += o.cols[i + 1].w; });
    } else if (it.meta) s += T(560, y + 15, it.meta, { size: 12.5, fill: '#64748b' });
    if (it.hl) s += HL(157, y - 5, 596, 30, 6);
    y += 27;
  }
  if (o.note) s += T(170, y + 16, o.note, { size: 12, fill: '#64748b' });
  if (o.menu) s += menuBox(o.menu);
  if (o.dlg) s += msgbox(o.dlg);
  return svgDoc(s);
}

/* ============================ NOTEPAD ============================ */
function notepad(o) {
  let s = frame(o.title || ((o.file || '') + ' — Блокнот'));
  s += R(7, 37, 746, 24, { fill: '#f7f8fa' }) + R(6, 61, 748, 1, { fill: '#dfe3e9' });
  let mx = 18;
  for (const m of ['Файл', 'Правка', 'Формат', 'Вид', 'Справка']) { s += T(mx, 54, m, { size: 12.5 }); mx += m.length * 7.2 + 24; }
  s += R(7, 62, 746, 349, { fill: '#ffffff' });
  const lh = o.lh || 22;
  let y = 88;
  for (const ln of o.lines || []) {
    if (ln.hl) s += R(7, y - lh + 7, 746, lh, { fill: ln.good ? '#d6f5e3' : (ln.bad ? '#ffe0e0' : '#fff1c9') });
    if (ln.no !== undefined) s += T(46, y, ln.no, { size: 12, anchor: 'end', fill: '#94a3b8', mono: true });
    s += T(58, y, ln.s, { size: o.size || 12, mono: true, fill: ln.fill || '#1f2937', w: ln.hl ? 700 : 400 });
    y += lh;
  }
  if (o.callout) s += R(o.callout.x, o.callout.y, o.callout.w, o.callout.h, { rx: 6, fill: '#ffffff', stroke: '#e11d48', sw: 2 }) +
    (o.callout.lines || [o.callout.s]).map((t, i) => T(o.callout.x + 12, o.callout.y + 22 + i * 19, t, { size: 12.5, w: 600, fill: '#be123c' })).join('');
  return svgDoc(s);
}

/* ============================ DEVICE MANAGER / PORT DIALOGS ============================ */
function deviceMgr() {
  let s = frame('Диспетчер устройств');
  s += R(7, 37, 746, 24, { fill: '#f7f8fa' }) + R(6, 61, 748, 1, { fill: '#dfe3e9' });
  let mx = 18;
  for (const m of ['Файл', 'Действие', 'Вид', 'Справка']) { s += T(mx, 54, m, { size: 12.5 }); mx += m.length * 7.2 + 24; }
  s += R(7, 62, 746, 349, { fill: '#ffffff' });
  const tree = [['▸ Аудиовходы и аудиовыходы', 0], ['▸ Батареи', 0], ['▸ Дисковые устройства', 0], ['▸ Клавиатуры', 0], ['▾ Порты (COM и LPT)', 1], ['USB Serial Port (COM3)', 2, 1], ['ECP-порт принтера (LPT1)', 2], ['▸ Процессоры', 0], ['▸ Сетевые адаптеры', 0], ['▸ Шины USB', 0], ['▸ Устройства HID', 0]];
  let y = 88;
  for (const [nm, lv, isHl] of tree) {
    if (lv === 2) { s += R(14, y - 15, 196, 22, { fill: '#cfe6ff' }); }
    if (isHl) { s += HL(10, y - 19, 204, 29, 5); }
    s += T(lv === 2 ? 34 : 18, y, nm, { size: 12.5, w: lv === 2 ? 600 : 400 });
    y += 25;
  }
  s += menuBox({ x: 250, y: 236, w: 236, items: ['Обновить драйвер', 'Отключить устройство', 'Удалить устройство', '---', { s: 'Свойства', hl: true }] });
  return svgDoc(s);
}

function portProps() {
  let s = frame('Свойства: USB Serial Port (COM3)');
  const tabs = ['Общие', 'Параметры порта', 'Драйвер', 'Сведения', 'События'];
  let x = 18;
  s += R(7, 37, 746, 32, { fill: '#eef0f3' });
  tabs.forEach((t, i) => {
    const w = t.length * 7.2 + 24; const on = i === 1;
    s += R(x, 41, w, 27, { fill: on ? '#ffffff' : '#e9ebef', stroke: on ? '#b7c0cc' : '#cfd5dd', rx: 3 });
    if (on) s += R(x, 66, w, 3, { fill: '#0b62d6' });
    s += T(x + w / 2, 59, t, { size: 12.5, anchor: 'middle', w: on ? 600 : 400 });
    x += w + 2;
  });
  s += R(7, 69, 746, 1, { fill: '#dfe3e9' }) + R(7, 70, 746, 341, { fill: '#f4f5f7' });
  const bx = 30, by = 96, bw = 700, bh = 236;
  s += R(bx, by, bw, bh, { stroke: '#c6ccd6', rx: 4 }) + T(bx + 14, by - 6, 'Параметры порта', { size: 12.5, fill: '#334155' });
  const rows = [['Бит в секунду (в секунду):', '9600'], ['Биты данных:', '8'], ['Четность:', 'Нет'], ['Стоп-биты:', '1'], ['Управление потоком:', 'Нет']];
  rows.forEach((r, i) => {
    const y = by + 24 + i * 38;
    s += T(bx + 20, y + 18, r[0], { size: 12.5 });
    s += R(bx + 330, y, 130, 26, { fill: '#fff', stroke: '#9aa5b4', rx: 2 }) + T(bx + 338, y + 18, r[1], { size: 12.5 }) + T(bx + 444, y + 18, '▾', { size: 11, fill: '#64748b' });
  });
  s += btn(bx + 320, by + bh - 54, 'Дополнительно...', { w: 158, hl: true });
  s += btn(420, 376, 'ОК', { w: 88 }) + btn(518, 376, 'Отмена', { w: 88 }) + btn(616, 376, 'Применить', { w: 96 });
  return svgDoc(s);
}

function portAdv() {
  let s = frame('Дополнительные параметры для COM3');
  s += R(7, 37, 746, 1, { fill: '#dfe3e9' }) + R(7, 38, 746, 373, { fill: '#f4f5f7' });
  const bx = 34, by = 64, bw = 692, bh = 330;
  s += R(bx, by, bw, bh, { stroke: '#c6ccd6', rx: 4 }) + T(bx + 14, by - 6, 'Дополнительные параметры', { size: 12.5, fill: '#334155' });
  s += R(bx + 18, by + 18, bw - 36, 64, { stroke: '#d5dae2', rx: 3 });
  s += chk(bx + 34, by + 30, true) + T(bx + 56, by + 42, 'Использовать FIFO-буферы (требуется 16550-совместимый UART)', { size: 12.5 });
  s += chk(bx + 34, by + 54, true) + T(bx + 56, by + 66, 'Использовать таймеры ожидания USB-передатчика', { size: 12.5 });
  s += T(bx + 24, by + 124, 'Номер COM-порта:', { size: 13 });
  s += R(bx + 320, by + 104, 130, 28, { fill: '#fff', stroke: '#9aa5b4', rx: 2 }) + T(bx + 330, by + 123, 'COM3', { size: 13, w: 600 }) + T(bx + 436, by + 123, '▾', { size: 11, fill: '#64748b' });
  s += HL(bx + 314, by + 98, 144, 40, 5);
  s += T(bx + 24, by + 172, 'Таймер ожидания USB-передатчика (мс):', { size: 13 });
  s += R(bx + 320, by + 152, 130, 28, { fill: '#fff', stroke: '#9aa5b4', rx: 2 }) + T(bx + 330, by + 171, '1', { size: 13, w: 600 }) + T(bx + 436, by + 171, '▾', { size: 11, fill: '#64748b' });
  s += HL(bx + 314, by + 146, 144, 40, 5);
  s += T(bx + 24, by + 220, 'Минимум 1 мс: меньше — нестабильная связь, больше — медленное чтение блоков.', { size: 12, fill: '#64748b' });
  s += btn(bx + 316, by + 270, 'ОК', { w: 92, primary: true, hl: true }) + btn(bx + 420, by + 270, 'Отмена', { w: 92 }) + btn(bx + 524, by + 270, 'По умолчанию', { w: 126 });
  return svgDoc(s);
}

/* ============================ DESKTOP ============================ */
function desktop(o) {
  let s = '';
  (o.icons || []).forEach((ic) => {
    s += folderTile(ic.x, ic.y, ic.color || '#0b4ea2', ic.tag || 'APP');
    s += R(ic.x + 2, ic.y + 30, 12, 12, { rx: 2, fill: '#ffffff' }) + P(`M${ic.x + 6} ${ic.y + 39} l7 -6 m0 0 h-4 m4 0 v4`, { stroke: '#0b62d6', sw: 1.6, cap: 'round' });
    ic.label.forEach((ln, i) => { s += T(ic.x + 23, ic.y + 60 + i * 15, ln, { size: 11.5, anchor: 'middle', fill: '#ffffff' }); });
    if (ic.sel) s += R(ic.x - 4, ic.y - 4, 54, 50, { fill: '#ffffff', op: 0.18 });
  });
  if (o.menu) s += menuBox(o.menu);
  return svgDoc(s, 'url(#desk)');
}

/* ============================ INPA / TOOL32 / ISTA / CMD / SECURITY ============================ */
function inpaStart() {
  let s = frame('INPA');
  s += R(7, 37, 746, 377, { fill: '#f2f3f5' });
  s += R(40, 70, 320, 130, { rx: 6, fill: '#ffffff', stroke: '#c6ccd6' });
  s += T(64, 128, 'INPA', { size: 42, w: 800, fill: '#1a4fa0', sp: 2 });
  s += T(66, 158, '5.0.6 — EDIABAS', { size: 13, fill: '#475569' });
  const card = (y, label) => R(400, y, 300, 52, { rx: 4, fill: '#ffffff', stroke: '#c6ccd6' }) + C(430, y + 26, 9, { fill: '#22c55e' }) + T(452, y + 32, label, { size: 16, w: 700, fill: '#0f172a' });
  s += card(96, 'Battery : ON');
  s += card(166, 'Ignition : ON');
  s += T(64, 250, 'Оба индикатора зелёные — связь с адаптером и зажигание в порядке.', { size: 13.5, fill: '#334155' });
  s += T(64, 276, 'Если Ignition : OFF — проверьте COM-порт в obd.ini, драйвер и питание OBD.', { size: 13.5, fill: '#334155' });
  s += R(40, 318, 660, 1, { fill: '#d5dae2' });
  s += T(64, 350, 'F1 — справка     F2 — выбор автомобиля     F10 — выход', { size: 12.5, fill: '#64748b' });
  return svgDoc(s);
}

function inpaModel() {
  let s = frame('INPA — выбор автомобиля');
  s += R(7, 37, 746, 377, { fill: '#f2f3f5' });
  s += T(36, 70, 'Выберите серию / кузов:', { size: 13.5, fill: '#334155' });
  const left = ['E46', 'E60 / E61', 'E87', 'E90 / E91 / E92 / E93', 'E70', 'E71', 'F01 / F02', 'F10 / F11'];
  const ly = 86;
  s += R(36, ly, 300, left.length * 28 + 8, { fill: '#ffffff', stroke: '#9aa5b4' });
  left.forEach((m, i) => {
    const yy = ly + 4 + i * 28; const on = i === 3;
    if (on) { s += R(37, yy - 1, 298, 26, { fill: '#cfe6ff' }); s += HL(32, yy - 5, 308, 34, 5); }
    s += T(50, yy + 17, m, { size: 13.5, w: on ? 700 : 400 });
  });
  s += R(356, ly, 368, 178, { rx: 4, fill: '#ffffff', stroke: '#c6ccd6' });
  s += T(376, ly + 32, 'E90 — 3er (2004–2011)', { size: 16, w: 700, fill: '#0f172a' });
  ['Бензин: N46, N52, N54, N55', 'Дизель: M47, M57', 'Шасси: CAS, FRM, DSC, KOMBI', 'Кузова: E90 / E91 / E92 / E93'].forEach((t, i) => { s += T(376, ly + 64 + i * 24, t, { size: 13, fill: '#334155' }); });
  s += T(36, 372, 'Для E-серии по K+DCAN выбирайте свой кузов; для F-серии удобнее E-Sys / ISTA+.', { size: 12.5, fill: '#64748b' });
  return svgDoc(s);
}

function inpaMenu() {
  let s = frame('INPA — E90');
  s += R(7, 37, 746, 377, { fill: '#f2f3f5' });
  s += R(7, 37, 746, 30, { fill: '#1a4fa0' }) + T(22, 58, 'E90 (3er)  ›  Functional Jobs', { size: 13.5, w: 600, fill: '#ffffff' });
  const L = ['Functional Jobs', 'Motor / DME', 'Getriebe', 'Fahrwerk', 'Karosserie', 'Kommunikation', 'Service'];
  s += R(30, 86, 280, L.length * 28 + 8, { fill: '#ffffff', stroke: '#9aa5b4' });
  L.forEach((m, i) => {
    const yy = 90 + i * 28; const on = i === 0;
    if (on) { s += R(31, yy - 1, 278, 26, { fill: '#cfe6ff' }); s += HL(26, yy - 5, 288, 34, 5); }
    s += T(44, yy + 17, m, { size: 13.5, w: on ? 700 : 400 });
  });
  const Rr = ['Read identification', 'Read error memory', 'Clear error memory', 'Read status', 'Activate component'];
  s += R(330, 86, 396, Rr.length * 30 + 10, { fill: '#ffffff', stroke: '#9aa5b4' });
  s += T(346, 106, 'Functional Jobs', { size: 12.5, w: 600, fill: '#64748b' });
  Rr.forEach((m, i) => {
    const yy = 120 + i * 30;
    s += T(346, yy + 14, (i + 1) + '.  ' + m, { size: 13.5, w: i === 0 ? 700 : 400 });
    if (i === 0) s += HL(334, yy + 28, 388, 30, 5);
  });
  s += T(36, 392, 'F1 Help   |   F2 ...   |   Esc — назад', { size: 12, fill: '#64748b' });
  return svgDoc(s);
}

function tool32() {
  let s = frame('Tool32 — EDIABAS');
  s += R(7, 37, 746, 24, { fill: '#f7f8fa' }) + R(6, 61, 748, 1, { fill: '#dfe3e9' });
  let mx = 18;
  for (const m of ['Datei', 'Bearbeiten', 'SGBD', 'Job', 'Ansicht', '?']) { s += T(mx, 54, m, { size: 12.5 }); mx += m.length * 7.2 + 22; }
  s += R(7, 62, 746, 349, { fill: '#f2f3f5' });
  s += R(16, 74, 190, 150, { fill: '#ffffff', stroke: '#9aa5b4' });
  s += T(26, 92, 'SGBD-файлы (C:\\EDIABAS\\Ecu)', { size: 11, fill: '#64748b' });
  ['CAS.prg', 'DME.prg', 'EGS.prg', 'FRM.prg', 'KOMBI.prg', 'IHKA.prg', 'DSC.prg'].forEach((f, i) => {
    const yy = 112 + i * 17; const on = f === 'CAS.prg';
    if (on) { s += R(17, yy - 12, 188, 17, { fill: '#cfe6ff' }); s += HL(13, yy - 16, 196, 24, 4); }
    s += T(28, yy, f, { size: 12, mono: true, w: on ? 700 : 400 });
  });
  s += T(226, 92, 'SGBD: CAS.prg', { size: 13, w: 600 });
  s += R(226, 102, 300, 26, { fill: '#fff', stroke: '#9aa5b4' }) + T(234, 119, 'STATUS_LESEN', { size: 12.5, mono: true });
  s += btn(536, 100, 'Job ausführen', { w: 128, primary: true, hl: true });
  s += R(226, 142, 512, 150, { fill: '#ffffff', stroke: '#9aa5b4' });
  ['JOB_STATUS = OKAY', 'DATUM/UHRZEIT = 27.12.2026 14:22:10', 'ANTWORT = 3 Bytes', '  00 01 02 03 04 05 06 07   ........'].forEach((t, i) => { s += T(236, 164 + i * 20, t, { size: 12, mono: true, fill: '#0f172a' }); });
  s += T(16, 392, 'Tool32 запускает задачи EDIABAS напрямую: загрузите .prg → выберите задачу → Job ausführen.', { size: 12, fill: '#64748b' });
  return svgDoc(s);
}

function istaMain() {
  let s = frame('BMW ISTA');
  s += R(7, 37, 746, 44, { fill: '#0d2b4e' });
  s += T(26, 66, 'ISTA', { size: 20, w: 800, fill: '#ffffff', sp: 1 }) + T(88, 64, 'BMW Group ISTA 4.61', { size: 12.5, fill: '#cbd5e1' });
  s += R(600, 47, 140, 24, { rx: 3, fill: '#1e3a5f', stroke: '#3b5a82' }) + T(610, 64, 'Язык: Русский ▾', { size: 12, fill: '#e2e8f0' });
  s += R(7, 81, 746, 333, { fill: '#f4f5f7' });
  s += R(24, 96, 300, 296, { fill: '#ffffff', stroke: '#c6ccd6' });
  s += T(38, 120, 'Operations', { size: 12.5, w: 700, fill: '#475569' });
  const ops = ['Read out vehicle data', 'Vehicle test', 'Fault memory', 'Service functions', 'Repair instructions', 'Wiring diagrams'];
  ops.forEach((o, i) => {
    const yy = 136 + i * 30; const on = i === 0;
    if (on) { s += R(26, yy - 2, 296, 26, { fill: '#cfe6ff' }); s += HL(21, yy - 6, 306, 34, 5); }
    s += T(40, yy + 16, o, { size: 13.5, w: on ? 700 : 400 });
  });
  s += R(340, 96, 392, 296, { fill: '#ffffff', stroke: '#c6ccd6' });
  s += T(358, 124, 'Vehicle identification', { size: 15, w: 700, fill: '#0f172a' });
  s += T(358, 156, 'VIN: WBA… (пример)', { size: 13, fill: '#334155' });
  s += T(358, 180, 'Модель: 5\' F10 / седан', { size: 13, fill: '#334155' });
  s += T(358, 204, 'Интерфейс: ENET — соединение OK', { size: 13, fill: '#166534', w: 600 });
  s += T(358, 228, 'Зажигание: ВКЛ   •   Напряжение: 12.8 В', { size: 13, fill: '#334155' });
  s += btn(358, 262, 'Complete identification', { w: 200, primary: true, hl: true });
  s += T(358, 320, 'Operations → Read out vehicle data → Complete identification', { size: 12, fill: '#64748b' });
  s += T(358, 344, 'После теста откроется список блоков и ошибок (Fault memory).', { size: 12.5, fill: '#334155' });
  return svgDoc(s);
}

function ncsWin() {
  let s = frame('NCS Expert — Expertenmodus');
  s += R(7, 37, 746, 24, { fill: '#f7f8fa' }) + R(6, 61, 748, 1, { fill: '#dfe3e9' });
  let mx = 18;
  for (const m of ['Файл', 'Профиль', 'ECU', 'VIN', 'FA', 'Ansicht']) { s += T(mx, 54, m, { size: 12.5 }); mx += m.length * 7.2 + 22; }
  s += R(7, 62, 746, 349, { fill: '#f2f3f5' });
  s += T(26, 94, 'Профиль', { size: 12.5, fill: '#475569' });
  s += R(26, 102, 300, 28, { fill: '#fff', stroke: '#9aa5b4' }) + T(34, 121, 'Expertenmodus', { size: 13, mono: true, w: 600 });
  s += btn(340, 102, 'Загрузить профиль...', { w: 172 });
  s += R(26, 148, 704, 1, { fill: '#d5dae2' });
  const btns = ['F1  VIN', 'F2  FA', 'Process ECU', 'Process Car', 'Close'];
  let bx = 26;
  btns.forEach((l, i) => { const w = 132; s += btn(bx, 166, l, { w, primary: i === 2 }); if (i === 2) s += HL(bx - 4, 162, w + 8, 38, 5); bx += w + 8; });
  s += R(26, 218, 704, 156, { fill: '#fff', stroke: '#9aa5b4' });
  s += T(38, 242, 'VIN: WBA…   FA: E90    PROFIL: Expertenmodus', { size: 12.5, mono: true });
  ['CAS    — Coding', 'FRM    — Coding', 'KOMBI  — Coding', 'HU_NBT — Coding'].forEach((t, i) => { s += T(38, 266 + i * 22, t, { size: 12.5, mono: true }); });
  s += T(38, 358, 'FSW_PSW.MAN сохранён в C:\\NCSEXPER\\WORK', { size: 12, fill: '#166534', mono: true });
  return svgDoc(s);
}

function consoleWin(title, lines) {
  let s = frame(title);
  s += R(7, 37, 746, 377, { fill: '#0c0c0c' });
  lines.forEach((ln, i) => { s += T(16, 62 + i * 21, ln, { size: 12.5, mono: true, fill: ln.startsWith('!') ? '#fca5a5' : '#e5e7eb' }); });
  return svgDoc(s);
}

function securityExcl() {
  let s = frame('Безопасность Windows');
  s += R(7, 37, 746, 377, { fill: '#f3f5f8' });
  s += T(30, 68, 'Защита от вирусов и угроз', { size: 16, w: 600, fill: '#0f172a' });
  s += T(30, 90, 'Параметры защиты от вирусов и угроз  ›  Добавление или удаление исключений', { size: 12.5, fill: '#475569' });
  s += R(30, 104, 700, 1, { fill: '#d5dae2' });
  s += T(30, 132, 'Исключения', { size: 14, w: 700, fill: '#0f172a' });
  const rows = ['C:\\Program Files\\BMW — исключение папки', 'C:\\ISTA — исключение папки', 'ISTAGUI.exe — исключение процесса'];
  rows.forEach((r, i) => {
    const yy = 150 + i * 36;
    s += R(30, yy, 700, 30, { fill: '#ffffff', stroke: '#d5dae2', rx: 3 });
    s += T(44, yy + 20, r, { size: 13, w: i === 0 ? 600 : 400 });
    if (i === 0) s += HL(25, yy - 4, 710, 38, 5);
  });
  s += btn(30, 290, '+ Добавить исключение', { w: 210, primary: true });
  s += T(30, 352, 'Защита от вирусов и угроз → Управление параметрами → Исключения → Добавить исключение → Папка', { size: 12.5, fill: '#64748b' });
  s += T(30, 374, 'Добавьте папку C:\\Program Files\\BMW (и путь установки ISTA), иначе Defender удалит файлы.', { size: 12.5, fill: '#64748b' });
  return svgDoc(s);
}

/* ============================ FOLDER PICKER ============================ */
function picker() {
  let s = frame('Выбор папки');
  s += R(7, 37, 746, 377, { fill: '#f4f5f7' });
  s += T(30, 66, 'Выберите папку PostSetup (локальная папка с данными марок):', { size: 13, fill: '#1f2937' });
  s += R(30, 80, 700, 28, { fill: '#fff', stroke: '#9aa5b4', rx: 2 }) + T(38, 99, 'C:\\ODIS\\ODIS-Service-24.1.2\\ODIS-S_Postsetup_24.1.2', { size: 12.5, mono: true });
  s += R(30, 120, 700, 200, { fill: '#ffffff', stroke: '#9aa5b4' });
  const rows = [['folder', 'ODIS-Service-24.1.2'], ['folder', 'ODIS-S_Postsetup_24.1.2'], ['folder', 'Patch'], ['txt', 'readme.txt']];
  let y = 132;
  s += T(52, y + 12, 'C:\\ODIS\\ODIS-Service-24.1.2', { size: 12, fill: '#64748b' }); y += 24;
  for (const [ic, nm] of rows) {
    s += icon(ic, 56, y);
    s += T(84, y + 15, nm, { size: 13, w: nm.includes('Postsetup') ? 700 : 400 });
    if (nm.includes('Postsetup')) { s += R(40, y - 3, 680, 26, { fill: '#cfe6ff', op: 0.55 }); s += HL(36, y - 6, 690, 32, 5); }
    y += 30;
  }
  s += T(30, 344, 'Папка:', { size: 12.5, fill: '#475569' });
  s += R(76, 326, 654, 28, { fill: '#fff', stroke: '#9aa5b4', rx: 2 }) + T(84, 345, 'ODIS-S_Postsetup_24.1.2', { size: 12.5, mono: true });
  s += btn(528, 374, 'Выбор папки', { w: 116, primary: true, hl: true }) + btn(654, 374, 'Отмена', { w: 80 });
  return svgDoc(s);
}

/* ============================ IMAGE DEFINITIONS ============================ */
const IMG = {};

/* ---------- ODIS Service ---------- */
IMG['odis-s-01'] = explorer({
  path: 'C:\\ODIS\\ODIS-Service-24.1.2',
  items: [
    { name: 'Patch', ico: 'folder', meta: 'Папка файлов' },
    { name: 'ODIS-S_Postsetup_24.1.2', ico: 'folder', meta: 'Папка файлов' },
    { name: 'ODIS-S_24.1.2.exe', ico: 'odis', meta: '1 245 320 КБ', hl: true },
    { name: 'readme.txt', ico: 'txt', meta: 'Текстовый документ', },
    { name: 'AdobeReader.exe', ico: 'exe', meta: '42 118 КБ' }
  ],
  note: 'Запустите ODIS-S_24.1.2.exe от имени администратора (ПКМ → Запуск от имени администратора).'
});

IMG['odis-s-02'] = wizard({
  title: 'Offboard Diagnostic Information System Service — Установка',
  h1: 'Добро пожаловать в мастер установки ODIS Service',
  sub: 'Offboard Diagnostic Information System Service 24.x',
  items: [
    { t: 'p', s: 'Мастер установит ODIS Service и компонент D-PDU API.' },
    { t: 'p', s: 'Перед продолжением закройте все программы. Нажмите «Далее», чтобы начать.' },
    { t: 'gap', h: 10 },
    { t: 'note', s: 'Установка идёт в C:\\Program Files\\OS, данные — в C:\\ProgramData\\OS', w: 600 }
  ],
  buttons: [{ s: 'Отмена' }, { s: 'Далее >', primary: true, hl: true }]
});

IMG['odis-s-03'] = wizard({
  title: 'Offboard Diagnostic Information System Service — Установка',
  h1: 'Диагностический интерфейс',
  sub: 'Выберите тип диагностического интерфейса',
  items: [
    { t: 'p', s: 'Diagnostic interface:' },
    {
      t: 'radio', w: 470, items: [
        { s: 'PassThru (VAS5054A, VAS6154/VNCI, J2534)', on: true, hl: true },
        { s: 'Offboard / VAS 5051, VAS 5052', on: false }
      ]
    },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: ['Для VAS5054A, VAS6154/ VNCI 6154 и J2534-адаптеров выбирайте PassThru.', 'Этот вариант подходит и для офлайн-работы с патчем из папки Patch.'], fill: '#475569' }
  ],
  buttons: [{ s: '< Назад' }, { s: 'Отмена' }, { s: 'Далее >', primary: true, hl: true }]
});

IMG['odis-s-04'] = wizard({
  title: 'Offboard Diagnostic Information System Service — Установка',
  h1: 'Файл лицензии',
  sub: 'Укажите файл лицензии из папки Patch',
  items: [
    { t: 'p', s: 'Выберите файл лицензии (license.dat), поставляемый с дистрибутивом:' },
    { t: 'field', label: 'Путь к файлу лицензии', value: 'C:\\ODIS\\ODIS-Service-24.1.2\\Patch\\license.dat', w: 540, hl: true, btn: 'Обзор...', btnHl: true, wb: 96 },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: ['Файл лежит в папке Patch рядом с установщиком.', 'После выбора нажмите «Далее».'], fill: '#475569' }
  ],
  buttons: [{ s: '< Назад' }, { s: 'Отмена' }, { s: 'Далее >', primary: true }]
});

IMG['odis-s-05'] = wizard({
  title: 'Offboard Diagnostic Information System Service — Установка',
  h1: 'Установка',
  sub: 'Копирование файлов программы',
  items: [
    { t: 'gap', h: 12 },
    { t: 'progress', pct: 86, pctText: '86%', label: 'Выполняется установка ODIS Service…', w: 560, sub: 'Копирование: plugins\\odis.base.launcher…  Не выключайте компьютер.' },
    { t: 'gap', h: 18 },
    { t: 'lines', lines: ['Установщик создаст папку C:\\Program Files\\OS и ярлык на рабочем столе.', 'После завершения НЕ запускайте ODIS — сначала замените OffboardDiagLauncher.exe.'], fill: '#475569' }
  ],
  buttons: [{ s: 'Отмена' }]
});

IMG['odis-s-06'] = explorer({
  path: 'C:\\ODIS\\ODIS-Service-24.1.2\\Patch',
  items: [
    { name: 'OffboardDiagLauncher.exe', ico: 'odis', meta: '733 696 КБ', sel: true, hl: true },
    { name: 'license.dat', ico: 'file', meta: 'Файл DAT' },
    { name: 'readme.txt', ico: 'txt', meta: 'Текстовый документ' }
  ],
  menu: { x: 330, y: 150, w: 200, items: ['Открыть', { s: 'Копировать', hl: true }, 'Вырезать', 'Свойства'] }
});

IMG['odis-s-07'] = explorer({
  path: 'C:\\Program Files\\OS',
  items: [
    { name: 'jre', ico: 'folder', meta: 'Папка файлов' },
    { name: 'plugins', ico: 'folder', meta: 'Папка файлов' },
    { name: 'OffboardDiagLauncher.exe', ico: 'odis', meta: '733 696 КБ', sel: true },
    { name: 'uninstall.exe', ico: 'exe', meta: '299 520 КБ' }
  ],
  dlg: {
    title: 'Подтвердить замену файла',
    lines: ['В пункте назначения уже имеется файл', '"OffboardDiagLauncher.exe" — заменить его?'],
    buttons: [{ s: 'Да', primary: true, hl: true }, { s: 'Нет' }],
    w: 450, h: 160, y: 168
  }
});

IMG['desk-odis-s'] = desktop({
  icons: [
    { x: 96, y: 74, tag: 'ODIS', color: '#0b3f7d', label: ['Offboard Diagnostic', 'Information System', 'Service'], sel: true }
  ],
  menu: { x: 204, y: 96, w: 262, items: ['Открыть', { s: 'Запуск от имени администратора', hl: true }, 'Открыть расположение файла', '---', 'Свойства'] }
});

IMG['odis-s-08'] = odisWizard({
  title: 'Offboard Diagnostic Information System Service',
  sub: 'Service 24.x — мастер PostSetup',
  items: [
    { t: 'h', s: 'Установка данных марок (PostSetup)' },
    { t: 'p', s: 'Данные автомобилей не найдены. Установите PostSetup с локального носителя.' },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: ['1. Нажмите «Выбор локальной папки» и укажите папку PostSetup из дистрибутива.', '2. После проверки пути станет активна кнопка-стрелка «Далее».', '3. Выберите язык и запустите установку.'], fill: '#334155' },
    { t: 'gap', h: 10 },
    { t: 'list', w: 430, items: [{ s: '   Выбор локальной папки', hl: true }] }
  ],
  next: { x: 688, y: 316, hl: false, off: true }
});

IMG['odis-s-09'] = picker();

IMG['odis-s-10'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — выбор языка PostSetup',
  raw: langList(36, 116, 360, 8, 9),
  next: { x: 688, y: 316, hl: true, off: false }
});

IMG['odis-s-11'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — проверка перед установкой',
  items: [
    { t: 'p', s: 'Проверьте выбранные данные и нажмите «Установить»:' },
    { t: 'gap', h: 4 },
    {
      t: 'list', w: 560, items: [
        { s: '✓  ODIS Service 24.x — базовые компоненты', meta: 'готово' },
        { s: '✓  PostSetup: Volkswagen', meta: 'выбран' },
        { s: '✓  PostSetup: Audi', meta: 'выбран' },
        { s: '✓  PostSetup: Škoda / SEAT', meta: 'выбран' },
        { s: '✓  Язык: Русский', meta: 'выбран' }
      ]
    },
    { t: 'gap', h: 4 },
    { t: 'lines', lines: ['Можно оставить только те марки, с которыми работаете — это сэкономит место на диске.'], fill: '#475569' }
  ],
  next: { x: 688, y: 316, hl: true, off: false }
});

IMG['odis-s-12'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — установка PostSetup',
  items: [
    { t: 'gap', h: 10 },
    { t: 'h', s: 'Выполняется установка данных марок…' },
    { t: 'progress', pct: 42, pctText: '42%', w: 560, label: 'PostSetup: Volkswagen — установка баз данных' },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: ['Обычно занимает от 40 минут до 2–3 часов. НЕ выключайте компьютер и не закрывайте окно!', 'Ноутбук — на зарядку, автомобиль не подключайте: данные ставятся на ПК.'], fill: '#334155' }
  ],
  buttons: [{ s: 'Отмена' }]
});

IMG['odis-s-13'] = wizard({
  title: 'Offboard Diagnostic Information System',
  h1: 'Установка PostSetup завершена',
  sub: 'Для продолжения работы требуется перезагрузка компьютера',
  items: [
    { t: 'p', s: 'Сохраните открытые документы и нажмите «Перезагрузить сейчас».' },
    { t: 'gap', h: 8 },
    { t: 'note', s: 'Если установка ещё не завершилась — дождитесь 100% и только потом перезагружайте ПК.', w: 600 }
  ],
  buttons: [{ s: 'Перезагрузить позже' }, { s: 'Перезагрузить сейчас', primary: true, hl: true }]
});

IMG['odis-s-14'] = wizard({
  title: 'Offboard Diagnostic Information System Service',
  h1: 'Предупреждение',
  sub: 'Безопасность при работе с автомобилем',
  items: [
    { t: 'gap', h: 2 },
    {
      t: 'lines', lines: [
        'Перед началом диагностики убедитесь, что автомобиль надёжно зафиксирован (стояночный тормоз).',
        'Во время диагностики и особенно программирования блоков не выключайте зажигание и',
        'подключите зарядное устройство к аккумулятору.',
        'Не отсоединяйте диагностический разъём при включённом зажигании.',
        'Не проводите диагностику в движении и рядом с движущимися частями автомобиля.',
        'Нажмите ОК, подтвердив, что ознакомились с предупреждениями.'
      ], fill: '#334155'
    },
    { t: 'gap', h: 6 },
    { t: 'p', s: 'Прокрутите текст до конца и нажмите ОК.' }
  ],
  buttons: [{ s: 'ОК', primary: true, hl: true }]
});

IMG['odis-s-15'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — выбор интерфейса',
  items: [
    { t: 'p', s: 'Выберите диагностический интерфейс (адаптер):' },
    { t: 'gap', h: 4 },
    {
      t: 'table', cols: [{ w: 250, label: 'Интерфейс' }, { w: 330, label: 'Описание' }], rows: [
        { cells: ['VAS 5054A (PassThru)', 'Беспроводной/Bluetooth адаптер'] },
        { cells: ['VAS 6154 / VNCI 6154A', 'USB / Wi-Fi адаптер — выбран'], sel: true, hl: true },
        { cells: ['J2534 — Scanmatik 2 Pro', 'Мультимарочный адаптер'] }
      ]
    },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: ['Выбранный адаптер должен быть подключён к ПК и к разъёму OBD автомобиля.', 'Драйвер адаптера установите заранее (для VNCI — драйвер VNCI 6154).'], fill: '#475569' }
  ],
  next: { x: 688, y: 316, hl: true, off: false }
});

IMG['odis-s-16'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — подключение к автомобилю',
  items: [
    { t: 'list', w: 560, items: [
      { s: 'Интерфейс: VNCI 6154A (VAS 6154)', meta: 'подключён' },
      { s: 'Напряжение бортовой сети: 12,6 В', meta: 'OK' },
      { s: 'Зажигание: ВКЛ', meta: 'OK' }
    ] },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: [
      'Питание борта обнаружено — можно нажимать «Начать диагностику».',
      'Автоопределение VIN по OBD работает не на всех авто: если VIN не определился,',
      'выберите марку, модель и год выпуска вручную.',
      'Для части функций (защита компонентов, онлайн-проверки) требуется интернет.'
    ], fill: '#334155' },
    { t: 'gap', h: 4 },
    { t: 'note', s: 'Если зажигание не видно — проверьте питание адаптера в разъёме OBD и предохранители.', w: 600 }
  ],
  buttons: [{ s: 'Начать диагностику', primary: true, hl: true }]
});

IMG['odis-s-17'] = notepad({
  title: 'config.ini — Блокнот',
  file: 'config.ini',
  size: 11.5,
  lines: [
    { no: '169', s: '# --- on-line / login workarounds (offline diagnostics) -------------------------' },
    { no: '170', s: '# generated block: do not edit the following lines by hand' },
    { no: '171', s: '#de.volkswagen.odis.vaudas.infoservices.grp.add_grp_id_token_to_header=true' },
    { no: '172', s: 'de.volkswagen.odis.vaudas.business.diag_start.skip_login=true', hl: true, good: true },
    { no: '173', s: '#de.volkswagen.odis.vaudas.infoservices.grp.always_add_grp_id_token_for_uuid_request=true' },
    { no: '', s: '' },
    { no: '', s: 'C:\\ProgramData\\OS\\configuration\\config.ini' }
  ],
  callout: { x: 390, y: 258, w: 350, h: 62, lines: ['Строка 172: skip_login=true — пропуск входа', 'файл: C:\\ProgramData\\OS\\configuration\\config.ini'] }
});

IMG['odis-s-18'] = odisWizard({
  title: 'Offboard Diagnostic Information System',
  sub: 'Service 24.x — идентификация автомобиля',
  items: [
    { t: 'list', w: 560, items: [
      { s: 'Интерфейс: VNCI 6154A — питание ОК, зажигание ВКЛ', meta: 'OK' },
      { s: 'VIN: WBA… (определён)', meta: 'OK' },
      { s: 'Автомобиль: выбран вручную (марка → модель → год)', meta: 'OK' }
    ] },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: [
      'Если VIN не читается автоматически — не зацикливайтесь: выберите автомобиль вручную.',
      'Далее: «Диагностика» → «Считать данные автомобиля» / «Идентификация» — должны',
      'определиться блоки управления (шлюз, двигатель, ABS и т. д.).'
    ], fill: '#334155' },
    { t: 'gap', h: 4 },
    { t: 'note', s: 'Для функций с защитой компонентов (SFD) ODIS попросит подключение к интернету и учётную запись.', w: 640 }
  ],
  buttons: [{ s: 'Диагностика автомобиля', primary: true, hl: true }]
});

/* ---------- ODIS Engineering ---------- */
IMG['odis-e-01'] = explorer({
  path: 'C:\\ODIS-E\\OffboardDiagSetup-Engineering_18',
  items: [
    { name: 'patch', ico: 'folder', meta: 'Папка файлов' },
    { name: 'OffboardDiagSetup-Engineering_18.exe', ico: 'ois', meta: 'Установщик', sel: true, hl: true },
    { name: 'OffboardDiagSetup-Engineering_18.7z', ico: 'archive', meta: 'Архив 7Z, 4,9 ГБ' },
    { name: 'MCD-Projects-E.7z', ico: 'archive', meta: 'Архив 7Z' },
    { name: 'readme.txt', ico: 'txt', meta: 'Текстовый документ' }
  ]
});

IMG['odis-e-02'] = wizard({
  title: 'Offboard Diagnostic Information System Engineering — Setup',
  h1: 'Выбор языка установки',
  sub: 'Select installation language',
  items: [
    { t: 'list', w: 300, items: [
      { s: 'English (US)', sel: true, hl: true },
      { s: 'Deutsch' },
      { s: 'Français' },
      { s: 'Español' }
    ] },
    { t: 'gap', h: 4 },
    { t: 'lines', lines: ['Выбираем English (US) и нажимаем Next — так проще ориентироваться в мастере.'], fill: '#475569' }
  ],
  buttons: [{ s: 'Cancel' }, { s: 'Next >', primary: true, hl: true }]
});

IMG['odis-e-03'] = wizard({
  title: 'Offboard Diagnostic Information System Engineering — Setup',
  h1: 'Diagnostic interface',
  sub: 'Выбор типа диагностического интерфейса',
  items: [
    { t: 'p', s: 'Diagnostic interface:' },
    { t: 'radio', w: 470, items: [
      { s: 'PassThru (VAS5054A, VAS6154/VNCI, J2534)', on: true, hl: true },
      { s: 'Offboard / VAS 5051, VAS 5052', on: false }
    ] },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: ['Для VAS5054A, VAS6154 и J2534-адаптеров выбираем PassThru и жмём Next.'], fill: '#475569' }
  ],
  buttons: [{ s: '< Back' }, { s: 'Cancel' }, { s: 'Next >', primary: true, hl: true }]
});

IMG['odis-e-04'] = wizard({
  title: 'Offboard Diagnostic Information System Engineering — Setup',
  h1: 'License file',
  sub: 'Укажите файл лицензии из папки patch',
  items: [
    { t: 'p', s: 'Выберите файл лицензии, поставляемый в папке patch:' },
    { t: 'field', label: 'License file', value: 'C:\\ODIS-E\\OffboardDiagSetup-Engineering_18\\patch\\license.dat', w: 540, hl: true, btn: 'Search...', btnHl: true, wb: 96 },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: ['Ищем файл license.dat в папке patch, затем жмём Next.'], fill: '#475569' }
  ],
  buttons: [{ s: '< Back' }, { s: 'Cancel' }, { s: 'Next >', primary: true }]
});

IMG['odis-e-05'] = wizard({
  title: 'Offboard Diagnostic Information System Engineering — Setup',
  h1: 'Installing',
  sub: 'Копирование файлов ODIS Engineering',
  items: [
    { t: 'gap', h: 12 },
    { t: 'progress', pct: 74, pctText: '74%', label: 'Выполняется установка ODIS Engineering…', w: 560, sub: 'Целевая папка: C:\\Program Files\\OE' },
    { t: 'gap', h: 14 },
    { t: 'lines', lines: ['После окончания установки не запускайте программу — сначала скопируйте OffboardDiagLauncher.exe из patch.'], fill: '#475569' }
  ],
  buttons: [{ s: 'Cancel' }]
});

IMG['odis-e-06'] = explorer({
  path: 'C:\\ODIS-E\\OffboardDiagSetup-Engineering_18\\patch',
  items: [
    { name: 'OffboardDiagLauncher.exe', ico: 'ois', meta: '733 696 КБ', sel: true, hl: true },
    { name: 'license.dat', ico: 'file', meta: 'Файл DAT' },
    { name: 'readme.txt', ico: 'txt', meta: 'Текстовый документ' }
  ],
  note: 'ПКМ по OffboardDiagLauncher.exe → «Копировать».'
});

IMG['odis-e-07'] = explorer({
  path: 'C:\\Program Files\\OE',
  items: [
    { name: 'jre', ico: 'folder', meta: 'Папка файлов' },
    { name: 'plugins', ico: 'folder', meta: 'Папка файлов' },
    { name: 'OffboardDiagLauncher.exe', ico: 'ois', meta: '733 696 КБ', sel: true },
    { name: 'VersionInfo.exe', ico: 'exe', meta: '39 936 КБ' }
  ],
  dlg: {
    title: 'Подтвердить замену файла',
    lines: ['В пункте назначения уже имеется файл', '"OffboardDiagLauncher.exe" — заменить его?'],
    buttons: [{ s: 'Да', primary: true, hl: true }, { s: 'Нет' }],
    w: 450, h: 160, y: 168
  }
});

IMG['odis-e-08'] = explorer({
  path: 'C:\\Program Files\\OE',
  items: [
    { name: 'jre', ico: 'folder', meta: 'Папка файлов' },
    { name: 'plugins', ico: 'folder', meta: 'Папка файлов' },
    { name: 'OffboardDiagLauncher.exe', ico: 'ois', meta: '733 696 КБ', sel: true },
    { name: 'VersionInfo.exe', ico: 'exe', meta: '39 936 КБ' }
  ],
  menu: { x: 400, y: 152, w: 240, items: ['Открыть', 'Закрепить на панели задач', '---', { s: 'Отправить', sub: true, hl: true }, 'Вырезать', 'Копировать'] }
});

IMG['odis-e-09'] = odisWizard({
  title: 'Offboard Diagnostic Information System Engineering',
  sub: 'Engineering 18.x — мастер PostSetup',
  items: [
    { t: 'h', s: 'Укажите папку с данными (PostSetup)' },
    { t: 'p', s: 'Распакуйте архив PostSetup (например, 7-Zip → «Извлечь в…») и укажите папку:' },
    { t: 'field', label: 'Локальная папка PostSetup', value: 'C:\\ODIS-E\\PostSetup\\OffboardDiagSetup-Engineering_18', w: 540, hl: true, btn: 'Select local directory', btnHl: true, wb: 170 },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: ['Если путь указан верно — строка станет зелёной и появится стрелка «Далее».', 'Красная строка = папка не та или файлы не распакованы (не открывайте Setup прямо из архива).'], fill: '#475569' }
  ],
  next: { x: 688, y: 316, hl: true, off: false }
});

IMG['odis-e-10'] = odisWizard({
  title: 'Offboard Diagnostic Information System Engineering',
  sub: 'Engineering 18.x — выбор языка',
  raw: langList(36, 116, 360, 8, 9),
  next: { x: 688, y: 316, hl: true, off: false }
});

IMG['odis-e-11'] = wizard({
  title: 'Offboard Diagnostic Information System Engineering',
  h1: 'Установка PostSetup завершена',
  sub: 'Установите данные проектов и перезагрузитесь',
  items: [
    { t: 'p', s: 'Скопируйте папку VWMCD из MCD-Projects-E в C:\\ProgramData\\OE\\MCD-Projects-E.' },
    { t: 'gap', h: 4 },
    { t: 'lines', lines: ['Для копирования в ProgramData вставьте путь в адресную строку Проводника —', 'папка скрытая, но доступна для записи (нужны права администратора).'], fill: '#475569' }
  ],
  buttons: [{ s: 'Restart later', hl: true }, { s: 'Restart now', primary: true }]
});

IMG['odis-e-12'] = explorer({
  path: 'C:\\ProgramData\\OE\\MCD-Projects-E',
  items: [
    { name: 'VWMCD', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'BMWMCD', ico: 'folder', meta: 'Папка файлов' }
  ],
  note: 'Источник: …\\OffboardDiagSetup-Engineering_18\\MCD-Projects-E\\VWMCD → вставьте сюда.'
});

IMG['odis-e-13'] = odisWizard({
  title: 'Offboard Diagnostic Information System Engineering',
  sub: 'Engineering 18.x — после перезагрузки',
  items: [
    { t: 'list', w: 560, items: [
      { s: 'Admin', meta: 'кнопка в главном окне', hl: true },
      { s: 'Admin → Language → Русский', meta: 'выбрать язык' },
      { s: 'Готово — можно подключать адаптер', meta: '' }
    ] },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: [
      'Запустите ярлык OffboardDiagLauncher на рабочем столе от имени администратора.',
      'В главном окне нажмите Admin и выберите Language → Русский.',
      'Затем подключите адаптер (VAS5054A / VNCI 6154 / J2534) и выполните идентификацию.'
    ], fill: '#334155' }
  ],
  buttons: [{ s: 'Admin', primary: true, hl: true }]
});

/* ---------- ISTA+ ---------- */
IMG['ista-01'] = explorer({
  path: 'C:\\ISTA',
  items: [
    { name: 'ISTA_4.61.40_Standalone.7z', ico: 'archive', meta: 'Архив 7Z, 95 ГБ', sel: true, hl: true },
    { name: 'Windows', ico: 'folder', meta: 'Папка с компонентами' },
    { name: '7z-утилита (7-Zip)', ico: 'folder', meta: 'Папка файлов' }
  ],
  menu: { x: 320, y: 150, w: 230, items: ['Открыть', '---', { s: '7-Zip', sub: true }, { s: 'Извлечь в "ISTA_4.61.40\\"', hl: true }, 'Свойства'] }
});

IMG['ista-02'] = explorer({
  path: 'C:\\ISTA\\Windows',
  items: [
    { name: 'NDP48-x86-x64-AllOS-ENU.exe', ico: 'exe', meta: '.NET Framework 4.8', hl: true },
    { name: 'vcredist_x86.exe', ico: 'exe', meta: 'Visual C++ x86' },
    { name: 'vcredist_x64.exe', ico: 'exe', meta: 'Visual C++ x64' },
    { name: 'Windows6.1-KB…msu', ico: 'file', meta: 'Обновление Windows' }
  ],
  note: 'Установите ВСЕ дополнения из папки Windows до запуска основного установщика ISTA.'
});

IMG['ista-03'] = explorer({
  path: 'C:\\ISTA\\ISTA_4.61.40',
  items: [
    { name: 'BMW_ISTA+4.61.40_Standalone.exe', ico: 'ista', meta: 'Установщик', sel: true, hl: true },
    { name: 'full-with-programming.reg', ico: 'reg', meta: 'Реестр (для программирования)' },
    { name: 'SQLiteDBs_RU.7z', ico: 'archive', meta: 'Архив 7Z (рус. база)' },
    { name: 'PSdZData_Full.7z', ico: 'archive', meta: 'Архив 7Z (база прграммирования)' },
    { name: 'readme.txt', ico: 'txt', meta: 'Текстовый документ' }
  ],
  menu: { x: 360, y: 142, w: 250, items: ['Открыть', { s: 'Запуск от имени администратора', hl: true }, 'Открыть расположение файла', 'Свойства'] }
});

IMG['ista-04'] = wizard({
  title: 'BMW ISTA+ 4.61.40 Standalone — Setup',
  h1: 'Установка ISTA+',
  sub: 'BMW_ISTA+4.61.40_Standalone.exe',
  items: [
    { t: 'gap', h: 12 },
    { t: 'progress', pct: 64, pctText: '64%', label: 'Распаковка и установка ISTA+…', w: 560, sub: 'Может занять от 30 минут до 2–3 часов. Не выключайте компьютер.' },
    { t: 'gap', h: 16 },
    { t: 'note', s: 'Если установщик просит пароль — он указан в README сборки (или у продавца пакета).', w: 600 }
  ],
  buttons: [{ s: 'Cancel' }]
});

IMG['ista-05'] = explorer({
  path: 'C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA',
  items: [
    { name: 'TesterGui', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'PSdZ', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'SQLiteDBs', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'Ecu', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Ediabas', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Logs', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Tools', ico: 'folder', meta: 'Папка файлов' }
  ],
  note: 'Ярлык «BMW Group ISTA» указывает на …\\ISTA\\TesterGui\\bin\\Release\\ISTAGUI.exe'
});

IMG['ista-06'] = explorer({
  path: 'C:\\ISTA\\ISTA_4.61.40',
  items: [
    { name: 'full-with-programming.reg', ico: 'reg', meta: 'Реестр', sel: true },
    { name: 'BMW_ISTA+4.61.40_Standalone.exe', ico: 'ista', meta: 'Установщик' },
    { name: 'SQLiteDBs_RU.7z', ico: 'archive', meta: 'Архив 7Z' }
  ],
  dlg: {
    title: 'Редактор реестра',
    lines: [
      'Добавление информации в реестр может привести к непредвиденным',
      'изменениям или снижению производительности. Вы уверены, что',
      'хотите продолжить?',
      '!Нажмите «Да» — включится режим Full with Programming.'
    ],
    buttons: [{ s: 'Да', primary: true, hl: true }, { s: 'Нет' }],
    w: 470, h: 180, y: 150
  }
});

IMG['ista-07'] = explorer({
  path: 'C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\PSdZ\\data_swi',
  items: [
    { name: 'psdzdata', ico: 'folder', meta: 'Папка файлов', sel: true, hl: true },
    { name: 'data_swi_…', ico: 'file', meta: 'Служебный файл' }
  ],
  note: 'Сюда распаковывают PSdZData Full (архив ~40–60 ГБ). Без него программирование недоступно.'
});

IMG['ista-08'] = explorer({
  path: 'C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\SQLiteDBs',
  items: [
    { name: 'streamdataprimitive_RU.sqlite', ico: 'file', meta: 'База RU', hl: true },
    { name: 'xmlvalueprimitive_RU.sqlite', ico: 'file', meta: 'База RU', hl: true },
    { name: 'ConWoyDb.sqlite', ico: 'file', meta: 'Основная база' },
    { name: 'DiagDocDb.sqlite', ico: 'file', meta: 'Основная база' },
    { name: 'streamdataprimitive_ENGB.sqlite', ico: 'file', meta: 'База EN' }
  ],
  note: 'Русский интерфейс: сюда кладут RU-базы из SQLiteDBs_RU.7z, затем язык меняется в настройках ISTA.'
});

IMG['ista-09'] = securityExcl();

IMG['desk-ista'] = desktop({
  icons: [
    { x: 96, y: 74, tag: 'ISTA', color: '#0d2b4e', label: ['BMW Group ISTA', '(запуск от имени', 'администратора)'], sel: true }
  ],
  menu: { x: 204, y: 96, w: 262, items: ['Открыть', { s: 'Запуск от имени администратора', hl: true }, 'Открыть расположение файла', '---', 'Свойства'] }
});

IMG['ista-10'] = istaMain();

IMG['ista-11'] = consoleWin('C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\Tools\\Switch ICOM-ENET or DCAN (com3).cmd', [
  'C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\Tools>Switch ICOM-ENET or DCAN (com3).cmd',
  '',
  '"EdiabasLib Enabled for DCAN (Ediabas default settings (Ediabas.ini))"',
  '',
  'Нажмите любую клавишу . . .',
  '',
  '? Режим K+DCAN: кабель в COM3, Latency Timer = 1 мс.',
  '? Режим ICOM / ENET: запустите переключатель ещё раз.',
  '! Переключатель запускайте ПКМ → «Запуск от имени администратора»,',
  '! и только при закрытой ISTA — иначе он попросит остановить ISTA.'
]);

IMG['ista-12'] = deviceMgr();

IMG['ista-13'] = portAdv();

/* ---------- INPA / Standard Tools ---------- */
IMG['inpa-01'] = explorer({
  path: 'C:\\BMW_Inpa',
  items: [
    { name: 'DRIVER', ico: 'exe', meta: 'Установка драйвера FTDI', hl: true },
    { name: 'BMW_Standard_Tools_Setup_2.12.0.exe', ico: 'exe', meta: 'Установщик', hl: true },
    { name: 'Скопировать на диск С', ico: 'folder', meta: 'Папка файлов' },
    { name: 'NcsDummy', ico: 'folder', meta: 'Папка файлов' },
    { name: 'BMW Coding Tool', ico: 'folder', meta: 'Папка файлов' },
    { name: 'SP-Daten', ico: 'folder', meta: 'Папка файлов' }
  ],
  note: 'Сначала установите DRIVER (драйвер USB-кабеля), затем Standard Tools.'
});

IMG['inpa-02'] = wizard({
  title: 'Установка драйвера USB Serial Port (FTDI)',
  h1: 'Установка драйверов BMW INPA (K+DCAN)',
  sub: 'Driver Setup — USB Serial Converter / USB Serial Port',
  items: [
    { t: 'p', s: 'Нажмите Extract, затем примите лицензионное соглашение и нажмите «Далее».' },
    { t: 'gap', h: 6 },
    { t: 'check', items: [{ s: 'Я принимаю условия этого соглашения', on: true, hl: true }] },
    { t: 'gap', h: 6 },
    { t: 'lines', lines: ['После установки в окне мастера напротив двух драйверов появятся зелёные галочки —', 'значит, USB Serial Converter и USB Serial Port установлены.'], fill: '#475569' }
  ],
  buttons: [{ s: 'Назад' }, { s: 'Отмена' }, { s: 'Далее >', primary: true, hl: true }]
});

IMG['inpa-03'] = deviceMgr();

IMG['inpa-04'] = portProps();

IMG['inpa-05'] = portAdv();

IMG['inpa-06'] = wizard({
  title: 'BMW Standard Tools 2.12 Setup',
  h1: 'Select Setup Language',
  sub: 'Выберите язык установщика',
  items: [
    { t: 'p', s: 'Select the language to use during the installation:' },
    { t: 'gap', h: 4 },
    { t: 'field', label: 'Language', value: 'English', w: 260, hl: true, mono: false }
  ],
  buttons: [{ s: 'OK', primary: true, hl: true }, { s: 'Cancel' }]
});

IMG['inpa-07'] = wizard({
  title: 'BMW Standard Tools 2.12 Setup',
  h1: 'License Agreement',
  sub: 'Please read the following important information before continuing.',
  items: [
    { t: 'lines', lines: ['Please read the following License Agreement. You must accept the terms of this', 'agreement before continuing with the installation.'], fill: '#334155' },
    { t: 'gap', h: 2 },
    { t: 'radio', w: 420, items: [{ s: 'I accept the agreement', on: true, hl: true }, { s: 'I do not accept the agreement', on: false }] },
    { t: 'gap', h: 2 },
    { t: 'note', s: 'На Windows 10/11, если установщик не запускается: ПКМ → Свойства → Совместимость → Windows 7.', w: 640 }
  ],
  buttons: [{ s: '< Back' }, { s: 'Cancel' }, { s: 'Next >', primary: true }]
});

IMG['inpa-08'] = wizard({
  title: 'BMW Standard Tools 2.12 Setup',
  h1: 'Select COM Port',
  sub: 'Укажите COM-порт вашего K+DCAN адаптера',
  items: [
    { t: 'p', s: 'Select the COM port your USB cable is using (смотрите Диспетчер устройств):' },
    { t: 'gap', h: 4 },
    { t: 'field', label: 'COM port', value: 'COM3', w: 260, hl: true, mono: false },
    { t: 'gap', h: 8 },
    { t: 'lines', lines: ['Номер порта должен совпадать с тем, что вы задали в свойствах USB Serial Port.', 'Тот же порт потом пропишите в C:\\EDIABAS\\Bin\\obd.ini (Port=Com3).'], fill: '#475569' }
  ],
  buttons: [{ s: '< Back' }, { s: 'Cancel' }, { s: 'Next >', primary: true }, { s: 'Install', primary: true }]
});

IMG['inpa-09'] = wizard({
  title: 'BMW Standard Tools 2.12 Setup',
  h1: 'Completing the BMW Standard Tools 2.12 Setup',
  sub: 'Установка завершена',
  items: [
    { t: 'p', s: 'Setup has finished installing BMW Standard Tools 2.12 on your computer.' },
    { t: 'gap', h: 6 },
    { t: 'check', items: [{ s: 'Yes, restart the computer now', on: true, hl: true }] },
    { t: 'gap', h: 4 },
    { t: 'lines', lines: ['На запросы Windows о подписи драйверов (всплывающие окна) нажимайте «Skip» / «Пропустить».', 'Затем Finish и обязательная перезагрузка ПК.'], fill: '#475569' }
  ],
  buttons: [{ s: 'Finish', primary: true, hl: true }]
});

IMG['inpa-10'] = notepad({
  title: 'EDIABAS.INI — Блокнот',
  file: 'EDIABAS.INI',
  size: 12,
  lines: [
    { no: '1', s: '[Configuration]' },
    { no: '2', s: '' },
    { no: '3', s: 'Interface        = STD:OBD', hl: true, good: true },
    { no: '4', s: '#Interface        = REMOTE' },
    { no: '5', s: '' },
    { no: '6', s: 'Simulation       = 0' },
    { no: '7', s: 'EcuPath          = C:\\EDIABAS\\ECU' },
    { no: '8', s: 'SimulationPath   = C:\\EDIABAS\\SIM' },
    { no: '9', s: 'TracePath        = C:\\EDIABAS\\TRACE' }
  ],
  callout: { x: 400, y: 196, w: 330, h: 52, lines: ['Interface = STD:OBD — K+DCAN', 'файл: C:\\EDIABAS\\Bin\\EDIABAS.INI'] }
});

IMG['inpa-11'] = notepad({
  title: 'obd.ini — Блокнот',
  file: 'obd.ini',
  size: 12,
  lines: [
    { no: '1', s: '[OBD]' },
    { no: '2', s: 'Port=Com3', hl: true, good: true },
    { no: '3', s: 'Hardware=OBD' },
    { no: '4', s: 'RETRY=ON' },
    { no: '5', s: '' },
    { no: '6', s: '[UNIT_A]' },
    { no: '7', s: 'Port=Com2' },
    { no: '8', s: 'Hardware=OBD' }
  ],
  callout: { x: 400, y: 128, w: 330, h: 52, lines: ['Port=Com3 — номер COM-порта', 'файл: C:\\EDIABAS\\Bin\\obd.ini'] }
});

IMG['inpa-12'] = inpaStart();
IMG['inpa-13'] = inpaModel();
IMG['inpa-14'] = inpaMenu();

IMG['inpa-copy-c'] = explorer({
  path: 'C:\\',
  items: [
    { name: 'EDIABAS', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'EC-Apps', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'NCSEXPER', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'INPA', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'Program Files', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Windows', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Users', ico: 'folder', meta: 'Папка файлов' }
  ],
  note: 'Содержимое папки «Скопировать на диск С» кладём в корень C:\\ с заменой.'
});

IMG['ncs-01'] = ncsWin();

/* ---------- EDIABAS ---------- */
IMG['ediabas-01'] = explorer({
  path: 'C:\\EDIABAS',
  items: [
    { name: 'Api', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Bin', ico: 'folder', meta: 'Папка файлов', hl: true },
    { name: 'Ecu', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Sim', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Trace', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Hardware', ico: 'folder', meta: 'Папка файлов' },
    { name: 'Doku', ico: 'folder', meta: 'Папка файлов' }
  ],
  note: 'Главные файлы: C:\\EDIABAS\\Bin\\EDIABAS.INI, obd.ini, Tool32.exe; задачи — C:\\EDIABAS\\Ecu\\*.prg'
});

IMG['ediabas-02'] = notepad({
  title: 'EDIABAS.INI — Блокнот',
  file: 'EDIABAS.INI',
  size: 11.5,
  lines: [
    { no: '1', s: '[Configuration]' },
    { no: '2', s: '' },
    { no: '3', s: 'Interface        = STD:OBD', hl: true, good: true },
    { no: '4', s: '#Interface        = REMOTE' },
    { no: '5', s: '#Interface        = ENET' },
    { no: '6', s: '' },
    { no: '7', s: 'Simulation       = 0' },
    { no: '8', s: 'EcuPath          = C:\\EDIABAS\\ECU' },
    { no: '9', s: 'SimulationPath   = C:\\EDIABAS\\SIM' },
    { no: '10', s: 'TracePath        = C:\\EDIABAS\\TRACE' },
    { no: '11', s: 'TraceSize        = 1024' },
    { no: '12', s: 'ApiTrace         = 0' },
    { no: '13', s: 'IfhTrace         = 0' }
  ],
  callout: { x: 380, y: 226, w: 350, h: 62, lines: ['Interface = STD:OBD — K+DCAN', 'Simulation = 0 — реальная диагностика', 'файл: C:\\EDIABAS\\Bin\\EDIABAS.INI'] }
});

IMG['ediabas-03'] = notepad({
  title: 'EDIABAS.INI — Блокнот',
  file: 'EDIABAS.INI',
  size: 11.5,
  lines: [
    { no: '53', s: '[TCP]' },
    { no: '55', s: 'RemoteHost             = 192.168.68.40', hl: true },
    { no: '56', s: 'Port                   = 6801', hl: true },
    { no: '57', s: 'TimeoutConnect         = 2000' },
    { no: '58', s: 'TimeoutReceive         = 2000' },
    { no: '59', s: 'TimeoutFunction        = 10000' },
    { no: '66', s: '[XEthernet]' },
    { no: '68', s: 'RemoteHost       = Autodetect', hl: true, good: true },
    { no: '69', s: 'HeaderFormat     = 0' },
    { no: '70', s: 'TesterAddress    = F4,F5' },
    { no: '71', s: 'ControlPort      = 6811' },
    { no: '72', s: 'DiagnosticPort   = 6801' }
  ],
  callout: { x: 392, y: 262, w: 338, h: 62, lines: ['[TCP] — для Interface = REMOTE', '[XEthernet] — для ENET (RemoteHost=Autodetect)'] }
});

IMG['ediabas-04'] = notepad({
  title: 'obd.ini — Блокнот',
  file: 'obd.ini',
  size: 12,
  lines: [
    { no: '1', s: '[OBD]' },
    { no: '2', s: 'Port=Com3', hl: true, good: true },
    { no: '3', s: 'Hardware=OBD' },
    { no: '4', s: 'RETRY=ON' }
  ],
  callout: { x: 340, y: 128, w: 330, h: 52, lines: ['Port = номер COM-порта кабеля', 'файл: C:\\EDIABAS\\Bin\\obd.ini'] }
});

IMG['ediabas-05'] = tool32();

IMG['ediabas-06'] = explorer({
  path: 'C:\\EDIABAS\\TRACE',
  items: [
    { name: 'trace-27122026-142210.txt', ico: 'txt', meta: 'Лог обмена с блоком', sel: true, hl: true },
    { name: 'trace-27122026-141802.txt', ico: 'txt', meta: 'Лог обмена с блоком' },
    { name: 'ifh-…log', ico: 'file', meta: 'Лог интерфейса' }
  ],
  note: 'Если INPA/Tool32 выдают ошибку — откройте свежий trace-файл: там видно, на каком шаге обрыв.'
});

/* ============================ WRITE FILES ============================ */
export function build() {
  const written = [];
  for (const dir of OUT) fs.mkdirSync(dir, { recursive: true });
  for (const [name, svg] of Object.entries(IMG)) {
    for (const dir of OUT) fs.writeFileSync(path.join(dir, name + '.svg'), svg, 'utf8');
    written.push(name + '.svg (' + svg.length + ' b)');
  }
  return { count: written.length, written };
}

const isMain = typeof process !== 'undefined' && process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const r = build();
  console.log('OK: generated ' + r.count + ' guide images -> ' + OUT.join(' ; '));
  console.log(r.written.join('\n'));
}
