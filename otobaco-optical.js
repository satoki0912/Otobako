/* Otobaco 画面コード送受信(試験版)
 * スマホの画面に色のマス目を次々と表示し、Chromebook のカメラで読み取って曲を送る。Wi-Fi もネットも使わない。
 * 誤り訂正:リード・ソロモン符号(255,215) / 読み落とし対策:ファウンテン符号 */
(function () {
'use strict';
// ===== Otobaco 画面コード:共通部分(CRC・誤り訂正・ファウンテン符号・配置) =====
const OPT_VER = 1;
// ---------- CRC32 ----------
const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8, s = 0, e = u8.length) { let c = 0xFFFFFFFF; for (let i = s; i < e; i++) c = CRC_T[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
// ---------- GF(256) とリード・ソロモン符号(255,215):1ブロックで20バイトまで直せる ----------
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
{ let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; }
const gmul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
const gdiv = (a, b) => a ? EXP[(LOG[a] + 255 - LOG[b]) % 255] : 0;
const NSYM = 40, CW = 255, KD = CW - NSYM;
const GEN = (() => { let g = [1]; for (let i = 0; i < NSYM; i++) { const n = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { n[j] ^= g[j]; n[j + 1] ^= gmul(g[j], EXP[i]); } g = n; } return Uint8Array.from(g); })();
function rsParity(msg) {
  const r = new Uint8Array(NSYM);
  for (let i = 0; i < msg.length; i++) {
    const f = msg[i] ^ r[0]; r.copyWithin(0, 1); r[NSYM - 1] = 0;
    if (f) { const lf = LOG[f]; for (let j = 0; j < NSYM; j++) { const g = GEN[j + 1]; if (g) r[j] ^= EXP[LOG[g] + lf]; } }
  }
  return r;
}
function rsSyn(c) {
  const s = new Uint8Array(NSYM); let any = 0;
  for (let j = 0; j < NSYM; j++) { let v = 0; const a = EXP[j]; for (let i = 0; i < c.length; i++) v = gmul(v, a) ^ c[i]; s[j] = v; any |= v; }
  return any ? s : null;
}
// 直せたら直した数、直せなければ -1
function rsFix(c) {
  const S = rsSyn(c); if (!S) return 0;
  const n = c.length;
  let C = [1], B = [1], L = 0, m = 1, b = 1;
  for (let k = 0; k < NSYM; k++) {
    let d = S[k]; for (let i = 1; i <= L; i++) d ^= gmul(C[i] || 0, S[k - i]);
    if (!d) { m++; continue; }
    const coef = gdiv(d, b), T = C.slice(), need = B.length + m;
    while (C.length < need) C.push(0);
    for (let i = 0; i < B.length; i++) C[i + m] ^= gmul(coef, B[i]);
    if (2 * L <= k) { L = k + 1 - L; B = T; b = d; m = 1; } else m++;
  }
  while (C.length > 1 && !C[C.length - 1]) C.pop();
  if (L * 2 > NSYM || C.length - 1 !== L) return -1;
  // 誤りの場所(チェン探索)
  const pos = [];
  for (let i = 0; i < n; i++) {
    const p = n - 1 - i, xi = (255 - p) % 255; let v = 0;
    for (let j = C.length - 1; j >= 0; j--) v = gmul(v, EXP[xi]) ^ C[j];
    if (!v) pos.push(i);
  }
  if (pos.length !== L) return -1;
  // 誤りの大きさ(フォーニー)
  const O = new Uint8Array(NSYM);
  for (let i = 0; i < NSYM; i++) { let v = 0; for (let j = 0; j <= i && j < C.length; j++) v ^= gmul(C[j], S[i - j]); O[i] = v; }
  for (const i of pos) {
    const p = n - 1 - i, X = EXP[p], Xi = EXP[(255 - p) % 255];
    let om = 0; for (let j = NSYM - 1; j >= 0; j--) om = gmul(om, Xi) ^ O[j];
    let dl = 0; for (let j = C.length - 1; j >= 1; j--) if (j & 1) { let t = C[j]; for (let q = 0; q < j - 1; q++) t = gmul(t, Xi); dl ^= t; }
    if (!dl) return -1;
    c[i] ^= gmul(X, gdiv(om, dl));
  }
  return rsSyn(c) ? -1 : L;
}
// ---------- 乱数(送る側と受ける側で同じ並びを作る) ----------
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// ---------- ファウンテン符号(読み落とした画面があっても、ほかの画面から元に戻せる) ----------
const CDF_CACHE = new Map();
function degCDF(K) {
  if (CDF_CACHE.has(K)) return CDF_CACHE.get(K);
  const c = 0.05, delta = 0.5, R = Math.max(1, c * Math.log(K / delta) * Math.sqrt(K)), spike = Math.max(1, Math.min(K, Math.floor(K / R)));
  const p = new Float64Array(K + 1);
  p[1] = 1 / K; for (let d = 2; d <= K; d++) p[d] = 1 / (d * (d - 1));
  for (let d = 1; d < spike; d++) p[d] += R / (d * K);
  p[spike] += R * Math.log(R / delta) / K;
  let sum = 0; for (let d = 1; d <= K; d++) sum += p[d];
  const cdf = new Float64Array(K + 1); let acc = 0; for (let d = 1; d <= K; d++) { acc += p[d] / sum; cdf[d] = acc; }
  CDF_CACHE.set(K, cdf); return cdf;
}
function repairSet(K, seq, session) {
  // 次数(何個の元データを混ぜるか):小さいものから大きいものまで、まんべんなく
  const r = rng(Math.imul(seq, 0x9E3779B1) ^ Math.imul(session + 1, 0x85EBCA77)), u = r();
  const d = u < 0.15 ? 1 + Math.floor(r() * 3) : Math.floor(Math.exp(r() * Math.log(Math.min(K, 250) + 1)));
  const n = Math.max(1, Math.min(K, d)), set = new Set();
  while (set.size < n) set.add(Math.floor(r() * K));
  return [...set];
}
// ---------- 画面の配置 ----------
const PRESETS = [{id: 'L', cols: 81, rows: 40}, {id: 'M', cols: 118, rows: 54}, {id: 'S', cols: 146, rows: 72}, {id: 'X', cols: 206, rows: 94}];
const RING = 2, GAP = 2, MARG = 3, BRD = RING + GAP;
const PAL = [[0, 0, 0], [255, 0, 0], [0, 255, 255], [255, 255, 255]];
const PLUM = PAL.map(([r, g, b]) => 0.299 * r + 0.587 * g + 0.114 * b);
function geom(p) {
  if (p._g) return p._g;
  const dataCells = p.cols * (p.rows - 2), nCW = Math.floor(dataCells / 4 / CW), FB = nCW * CW, P = nCW * KD, S = P - 16;
  const r1 = rng(0x51A7 + p.cols), r2 = rng(0xB07 + p.cols * 7), r3 = rng(0xC0FFEE + p.cols);
  const top = Uint8Array.from({length: p.cols}, () => r1() * 4 | 0), bot = Uint8Array.from({length: p.cols}, () => r2() * 4 | 0);
  for (let i = 0; i < 4; i++) { top[i * 3 + 1] = i; bot[p.cols - 2 - i * 3] = i; } // 4色が必ず入るように
  const mask = Uint8Array.from({length: dataCells}, () => r3() * 4 | 0);
  return (p._g = {dataCells, nCW, FB, P, S, top, bot, mask, W: p.cols + 2 * (BRD + MARG), H: p.rows + 2 * (BRD + MARG)});
}
// 1画面分のデータ(P バイト)→ マスの色番号
function cellsFor(p, payload) {
  const g = geom(p), fb = new Uint8Array(g.FB);
  for (let j = 0; j < g.nCW; j++) {
    const d = payload.subarray(j * KD, (j + 1) * KD), par = rsParity(d);
    for (let i = 0; i < KD; i++) fb[i * g.nCW + j] = d[i];
    for (let i = 0; i < NSYM; i++) fb[(KD + i) * g.nCW + j] = par[i];
  }
  const cells = new Uint8Array(g.dataCells);
  for (let b = 0; b < g.FB; b++) { const v = fb[b]; cells[4 * b] = v >> 6; cells[4 * b + 1] = (v >> 4) & 3; cells[4 * b + 2] = (v >> 2) & 3; cells[4 * b + 3] = v & 3; }
  for (let k = 0; k < g.dataCells; k++) cells[k] ^= g.mask[k];
  return cells;
}
// マスの色番号 → 1画面分のデータ。直せなければ null
function payloadFrom(p, cells) {
  const g = geom(p), fb = new Uint8Array(g.FB);
  for (let b = 0; b < g.FB; b++) {
    const k = 4 * b;
    fb[b] = ((cells[k] ^ g.mask[k]) << 6) | ((cells[k + 1] ^ g.mask[k + 1]) << 4) | ((cells[k + 2] ^ g.mask[k + 2]) << 2) | (cells[k + 3] ^ g.mask[k + 3]);
  }
  const out = new Uint8Array(g.P), cw = new Uint8Array(CW); let fixed = 0;
  for (let j = 0; j < g.nCW; j++) {
    for (let i = 0; i < CW; i++) cw[i] = fb[i * g.nCW + j];
    const r = rsFix(cw); if (r < 0) return null; fixed += r;
    out.set(cw.subarray(0, KD), j * KD);
  }
  out.fixed = fixed;
  return out;
}
// ---------- 束ねる(複数の曲を1つのデータにする) ----------
async function makeBundle(files) {
  const list = [], parts = [];
  for (const f of files) { const b = new Uint8Array(await f.arrayBuffer()); list.push({n: f.name, s: b.length, t: f.type || '', c: crc32(b)}); parts.push(b); }
  const man = new TextEncoder().encode(JSON.stringify({files: list})), len = 8 + man.length + parts.reduce((a, b) => a + b.length, 0);
  const out = new Uint8Array(len), dv = new DataView(out.buffer);
  out.set([0x4F, 0x42, 0x43, 0x31]); dv.setUint32(4, man.length, true); out.set(man, 8);
  let o = 8 + man.length; for (const b of parts) { out.set(b, o); o += b.length; }
  return out;
}
function readManifest(u8) {
  if (u8.length < 8 || u8[0] !== 0x4F || u8[1] !== 0x42 || u8[2] !== 0x43 || u8[3] !== 0x31) return null;
  const n = new DataView(u8.buffer, u8.byteOffset).getUint32(4, true);
  if (u8.length < 8 + n) return null;
  try { return {man: JSON.parse(new TextDecoder().decode(u8.subarray(8, 8 + n))), off: 8 + n}; } catch { return null; }
}
// ---------- 送る側:画面を1枚ずつ作る ----------
class Encoder {
  constructor(bundle, preset) {
    this.p = preset; this.g = geom(preset); this.b = bundle; this.S = this.g.S;
    this.K = Math.max(1, Math.ceil(bundle.length / this.S));
    this.session = (Math.random() * 65535 | 0) + 1; this.seq = 0;
  }
  symbol(seq) {
    const S = this.S, out = new Uint8Array(S);
    const src = i => this.b.subarray(i * S, Math.min(this.b.length, (i + 1) * S));
    if (seq < this.K) out.set(src(seq));
    else for (const i of repairSet(this.K, seq, this.session)) { const s = src(i); for (let k = 0; k < s.length; k++) out[k] ^= s[k]; }
    return out;
  }
  frame(seq) {
    const g = this.g, pl = new Uint8Array(g.P), dv = new DataView(pl.buffer);
    pl[0] = 0xB7; pl[1] = OPT_VER; dv.setUint16(2, this.session, true); dv.setUint32(4, seq, true); dv.setUint32(8, this.b.length, true);
    pl.set(this.symbol(seq), 12); dv.setUint32(g.P - 4, crc32(pl, 0, g.P - 4), true);
    return cellsFor(this.p, pl);
  }
  next() { return this.frame(this.seq++); }
}
// 画面の絵(1マス=1画素)。あとで拡大して表示する
function paint(p, cells, img) {
  const g = geom(p), W = g.W, d = img.data;
  const put = (x, y, v) => { const o = (y * W + x) * 4, c = PAL[v]; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; };
  for (let i = 0; i < d.length; i += 4) { d[i] = d[i + 1] = d[i + 2] = d[i + 3] = 255; }
  const x0 = MARG, y0 = MARG, x1 = MARG + p.cols + 2 * BRD, y1 = MARG + p.rows + 2 * BRD;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (x < x0 + RING || x >= x1 - RING || y < y0 + RING || y >= y1 - RING) put(x, y, 0);
  const ox = MARG + BRD, oy = MARG + BRD;
  for (let c = 0; c < p.cols; c++) { put(ox + c, oy, g.top[c]); put(ox + c, oy + p.rows - 1, g.bot[c]); }
  let k = 0; for (let r = 1; r < p.rows - 1; r++) for (let c = 0; c < p.cols; c++) put(ox + c, oy + r, cells[k++]);
}
// ---------- 受ける側:ファウンテン符号を元に戻す ----------
class Collector {
  constructor(session, len, S) {
    this.session = session; this.len = len; this.S = S; this.K = Math.max(1, Math.ceil(len / S));
    this.known = new Array(this.K).fill(null); this.count = 0; this.seen = new Set(); this.wait = new Map(); this.frames = 0; this.ec = 0;
  }
  add(seq, sym) {
    if (this.seen.has(seq) || this.count >= this.K) return false;
    this.seen.add(seq); this.frames++;
    if (seq < this.K) { this.solve(seq, sym); this.maybeElim(); return true; }
    const set = new Set(repairSet(this.K, seq, this.session)), data = sym.slice();
    for (const i of [...set]) if (this.known[i]) { const k = this.known[i]; for (let j = 0; j < data.length; j++) data[j] ^= k[j]; set.delete(i); }
    if (!set.size) return true;
    if (set.size === 1) { this.solve([...set][0], data); return true; }
    const e = {set, data}; for (const i of set) { let a = this.wait.get(i); if (!a) this.wait.set(i, a = []); a.push(e); }
    this.maybeElim();
    return true;
  }
  solve(i0, d0) {
    const q = [[i0, d0]];
    while (q.length) {
      const [i, d] = q.pop(); if (this.known[i]) continue;
      this.known[i] = d; this.count++;
      const ws = this.wait.get(i); if (!ws) continue; this.wait.delete(i);
      for (const e of ws) {
        if (!e.set.has(i)) continue; e.set.delete(i);
        for (let j = 0; j < e.data.length; j++) e.data[j] ^= d[j];
        if (e.set.size === 1) { const r = [...e.set][0]; e.set.clear(); q.push([r, e.data]); }
      }
    }
  }
  maybeElim() { if (this.K - this.count <= 400 && this.frames >= this.K) this.elim(); }
  // 残りが少ないときは、たまった式をまとめて解く(ガウスの消去法)
  elim() {
    const unk = []; for (let i = 0; i < this.K; i++) if (!this.known[i]) unk.push(i);
    const u = unk.length; if (!u || u > 400) return;
    const eqs = new Set(); for (const ws of this.wait.values()) for (const e of ws) if (e.set.size) eqs.add(e);
    if (eqs.size < u || eqs.size < (this.lastEq || 0)) return;
    this.lastEq = eqs.size + Math.max(3, u >> 4);
    const col = new Map(unk.map((v, i) => [v, i])), Wd = (u + 31) >> 5, rows = [];
    for (const e of eqs) { const bits = new Uint32Array(Wd); for (const i of e.set) { const c = col.get(i); bits[c >> 5] |= 1 << (c & 31); } rows.push({bits, data: e.data.slice()}); }
    // まず0と1だけで解けるか確かめる(速い)。解けるときだけ中身を計算する
    {
      const pb = new Array(u).fill(null); let rank = 0;
      for (const row of rows) {
        const bits = row.bits.slice();
        for (let c = 0; c < u; c++) { if (!(bits[c >> 5] >>> (c & 31) & 1)) continue; const p = pb[c]; if (!p) { pb[c] = bits; rank++; break; } for (let k = 0; k < Wd; k++) bits[k] ^= p[k]; }
        if (rank === u) break;
      }
      if (rank < u) return;
    }
    const piv = new Array(u).fill(null);
    for (const row of rows) {
      for (let c = 0; c < u; c++) {
        if (!(row.bits[c >> 5] >>> (c & 31) & 1)) continue;
        const p = piv[c];
        if (!p) { piv[c] = row; break; }
        for (let k = 0; k < Wd; k++) row.bits[k] ^= p.bits[k];
        for (let k = 0; k < row.data.length; k++) row.data[k] ^= p.data[k];
      }
    }
    if (piv.some(p => !p)) return;
    for (let c = u - 1; c >= 0; c--) {
      const p = piv[c];
      for (let c2 = c + 1; c2 < u; c2++) if (p.bits[c2 >> 5] >>> (c2 & 31) & 1) { const q = piv[c2]; for (let k = 0; k < p.data.length; k++) p.data[k] ^= q.data[k]; }
    }
    for (let c = 0; c < u; c++) this.solve(unk[c], piv[c].data);
  }
  done() { return this.count >= this.K; }
  prefix() { let n = 0; while (n < this.K && this.known[n]) n++; const out = new Uint8Array(Math.min(this.len, n * this.S)); for (let i = 0; i * this.S < out.length; i++) out.set(this.known[i].subarray(0, Math.min(this.S, out.length - i * this.S)), i * this.S); return out; }
  bundle() { return this.prefix(); }
}
// ---------- 受ける側:カメラの画像からコードを読む ----------
function homography(src, dst) {
  const A = [], bb = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -x * u, -y * u]); bb.push(u);
    A.push([0, 0, 0, x, y, 1, -x * v, -y * v]); bb.push(v);
  }
  for (let c = 0; c < 8; c++) {
    let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    if (Math.abs(A[p][c]) < 1e-12) return null;
    [A[c], A[p]] = [A[p], A[c]]; [bb[c], bb[p]] = [bb[p], bb[c]];
    for (let r = 0; r < 8; r++) if (r !== c) { const f = A[r][c] / A[c][c]; if (f) { for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; bb[r] -= f * bb[c]; } }
  }
  return bb.map((v, i) => v / A[i][i]);
}
class Reader {
  constructor() { this.last = null; this.buf = {}; }
  alloc(w, h) {
    if (this.w === w && this.h === h) return;
    this.w = w; this.h = h; const hw = w >> 1, hh = h >> 1; this.hw = hw; this.hh = hh;
    this.gray = new Uint8Array(hw * hh); this.integ = new Uint32Array((hw + 1) * (hh + 1));
    this.lab = new Int32Array(hw * hh); this.stack = new Int32Array(hw * hh);
  }
  // 1枚の画像を読む。{quad, payload} または {quad} または null
  read(img) {
    const {width: w, height: h, data: d} = img; this.alloc(w, h);
    if (this.last) { const r = this.tryQuad(d, this.last.quad, this.last); if (r) return r; }
    const quads = this.find(d); let best = null;
    for (const q of quads) { const r = this.tryQuad(d, q, null); if (r && r.payload) return r; if (r && !best) best = r; }
    if (!best) this.last = null;
    return best;
  }
  find(d) {
    const {w, hw, hh, gray, integ, lab, stack} = this;
    for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) {
      const o = (2 * y * w + 2 * x) * 4, o2 = o + w * 4;
      gray[y * hw + x] = (d[o] + 2 * d[o + 1] + d[o + 2] + d[o + 4] + 2 * d[o + 5] + d[o + 6] + d[o2] + 2 * d[o2 + 1] + d[o2 + 2] + d[o2 + 4] + 2 * d[o2 + 5] + d[o2 + 6]) >> 4;
    }
    const W1 = hw + 1;
    for (let y = 0; y < hh; y++) { let row = 0; for (let x = 0; x < hw; x++) { row += gray[y * hw + x]; integ[(y + 1) * W1 + x + 1] = integ[y * W1 + x + 1] + row; } }
    const R = Math.max(6, Math.round(Math.min(hw, hh) / 18));
    this.R = R;
    const mean = (x, y) => { const x0 = Math.max(0, x - R), x1 = Math.min(hw, x + R + 1), y0 = Math.max(0, y - R), y1 = Math.min(hh, y + R + 1); return (integ[y1 * W1 + x1] - integ[y0 * W1 + x1] - integ[y1 * W1 + x0] + integ[y0 * W1 + x0]) / ((x1 - x0) * (y1 - y0)); };
    this.mean = mean;
    for (let i = 0; i < hw * hh; i++) lab[i] = 0;
    for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) { const i = y * hw + x, m = mean(x, y); if (gray[i] < m * 0.75 && gray[i] < 150) lab[i] = -1; }
    const comps = []; let id = 0;
    for (let s = 0; s < hw * hh; s++) {
      if (lab[s] !== -1) continue;
      id++; let sp = 0; stack[sp++] = s; lab[s] = id;
      const c = {n: 0, minS: 1e9, maxS: -1e9, minD: 1e9, maxD: -1e9, x0: 1e9, x1: -1, y0: 1e9, y1: -1};
      while (sp) {
        const i = stack[--sp], x = i % hw, y = (i - x) / hw; c.n++;
        const S = x + y, D = x - y;
        if (S < c.minS) { c.minS = S; c.tl = [x, y]; } if (S > c.maxS) { c.maxS = S; c.br = [x, y]; }
        if (D > c.maxD) { c.maxD = D; c.tr = [x, y]; } if (D < c.minD) { c.minD = D; c.bl = [x, y]; }
        if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (y < c.y0) c.y0 = y; if (y > c.y1) c.y1 = y;
        if (x > 0 && lab[i - 1] === -1) { lab[i - 1] = id; stack[sp++] = i - 1; }
        if (x < hw - 1 && lab[i + 1] === -1) { lab[i + 1] = id; stack[sp++] = i + 1; }
        if (y > 0 && lab[i - hw] === -1) { lab[i - hw] = id; stack[sp++] = i - hw; }
        if (y < hh - 1 && lab[i + hw] === -1) { lab[i + hw] = id; stack[sp++] = i + hw; }
      }
      if (c.x1 - c.x0 > hw * 0.12 && c.y1 - c.y0 > hh * 0.12) comps.push(c);
    }
    comps.sort((a, b) => b.n - a.n);
    return comps.slice(0, 4).map(c => [c.tl, c.tr, c.br, c.bl].map(([x, y], k) => this.refine(d, 2 * x + 1, 2 * y + 1, k)));
  }
  // 角の位置を、元の大きさの画像で詰める
  refine(d, cx, cy, k) {
    const {w, h} = this, r = 4, m = this.mean ? this.mean(Math.min(this.hw - 1, cx >> 1), Math.min(this.hh - 1, cy >> 1)) : 128;
    let best = null, bv = -1e9;
    for (let y = Math.max(0, cy - r); y <= Math.min(h - 1, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(w - 1, cx + r); x++) {
      const o = (y * w + x) * 4, l = (d[o] + 2 * d[o + 1] + d[o + 2]) >> 2;
      if (l >= m * 0.75) continue;
      const v = k === 0 ? -(x + y) : k === 1 ? x - y : k === 2 ? x + y : y - x;
      if (v > bv) { bv = v; best = [x + 0.5, y + 0.5]; }
    }
    return best || [cx, cy];
  }
  sampler(d, H) {
    const {w, h} = this, off = [[0, 0], [0.2, 0], [-0.2, 0], [0, 0.2], [0, -0.2]];
    return (gx, gy, out) => {
      let r = 0, g = 0, b = 0;
      for (const [ox, oy] of off) {
        const X = gx + ox, Y = gy + oy, z = H[6] * X + H[7] * Y + 1;
        const xi = Math.floor((H[0] * X + H[1] * Y + H[2]) / z), yi = Math.floor((H[3] * X + H[4] * Y + H[5]) / z);
        if (xi < 0 || yi < 0 || xi >= w || yi >= h) return false;
        const o = (yi * w + xi) * 4; r += d[o]; g += d[o + 1]; b += d[o + 2];
      }
      out[0] = r / 5; out[1] = g / 5; out[2] = b / 5; return true;
    };
  }
  // 案内のマスが一番よく合うように、4つの角を少しずつ動かす
  pilotScore(d, p, Qo) {
    const g = geom(p), Gc = [[-BRD, -BRD], [p.cols + BRD, -BRD], [p.cols + BRD, p.rows + BRD], [-BRD, p.rows + BRD]];
    const H = homography(Gc, Qo); if (!H) return null;
    const smp = this.sampler(d, H), px = [0, 0, 0], meas = [], exp = [];
    for (let c = 0; c < p.cols; c++) {
      if (smp(c + 0.5, 0.5, px)) { meas.push(px.slice()); exp.push(g.top[c]); }
      if (smp(c + 0.5, p.rows - 0.5, px)) { meas.push(px.slice()); exp.push(g.bot[c]); }
    }
    if (meas.length < p.cols) return null;
    const lm = meas.map(([r, gg, b]) => 0.299 * r + 0.587 * gg + 0.114 * b), le = exp.map(v => PLUM[v]);
    const n = lm.length, ma = lm.reduce((a, b) => a + b) / n, mb = le.reduce((a, b) => a + b) / n;
    let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { const a = lm[i] - ma, b = le[i] - mb; sab += a * b; saa += a * a; sbb += b * b; }
    return {corr: sab / Math.sqrt(saa * sbb || 1), H, meas, exp};
  }
  align(d, p, Qo, base) {
    let Q = Qo.map(v => v.slice()), best = base;
    const cell = Math.hypot(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]) / (p.cols + 2 * BRD);
    for (const s of [cell * 0.5, cell * 0.25, cell * 0.12]) {
      for (let it = 0; it < 2; it++) {
        let moved = false;
        for (let k = 0; k < 4; k++) for (const [dx, dy] of [[s, 0], [-s, 0], [0, s], [0, -s]]) {
          const T = Q.map(v => v.slice()); T[k][0] += dx; T[k][1] += dy;
          const r = this.pilotScore(d, p, T);
          if (r && r.corr > best.corr + 1e-4) { best = r; Q = T; moved = true; }
        }
        if (!moved) break;
      }
    }
    return {Q, best};
  }
  tryQuad(d, quad, hint) {
    const L = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const Q = L(quad[0], quad[1]) >= L(quad[0], quad[3]) ? quad : [quad[1], quad[2], quad[3], quad[0]];
    const syms = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
    const tries = hint ? [[hint.p, 0]] : [];
    if (!hint) for (const p of [PRESETS[1], PRESETS[2], PRESETS[3], PRESETS[0]]) for (let o = 0; o < 4; o++) tries.push([p, o]);
    const px = [0, 0, 0];
    let best = null;
    for (const [p, o] of tries) {
      const Qo = syms[o].map(i => Q[i]), r = this.pilotScore(d, p, Qo);
      if (r && (!best || r.corr > best.corr)) best = {...r, p, Qo};
    }
    if (!best || best.corr < 0.5) return null;
    { const a = this.align(d, best.p, best.Qo, best); best = {...a.best, p: best.p, Qo: a.Q}; }
    if (best.corr < 0.7) return {quad: best.Qo, corr: best.corr};
    const {p, H, meas, exp} = best, g = geom(p), Qo = best.Qo;
    // 案内のマスで色の基準を作る(画面の色合いやカメラの色のくせに合わせる)
    const cen = [0, 1, 2, 3].map(() => [0, 0, 0, 0]);
    meas.forEach((m, i) => { const c = cen[exp[i]]; c[0] += m[0]; c[1] += m[1]; c[2] += m[2]; c[3]++; });
    if (cen.some(c => !c[3])) return {quad: Qo, corr: best.corr};
    cen.forEach(c => { c[0] /= c[3]; c[1] /= c[3]; c[2] /= c[3]; });
    const smp = this.sampler(d, H), cells = new Uint8Array(g.dataCells); let k = 0;
    for (let r = 1; r < p.rows - 1; r++) for (let c = 0; c < p.cols; c++) {
      if (!smp(c + 0.5, r + 0.5, px)) return {quad: Qo, corr: best.corr};
      let bi = 0, bd = 1e18;
      for (let q = 0; q < 4; q++) { const e = cen[q], dd = (px[0] - e[0]) ** 2 + (px[1] - e[1]) ** 2 + (px[2] - e[2]) ** 2; if (dd < bd) { bd = dd; bi = q; } }
      cells[k++] = bi;
    }
    this.last = {quad: Qo, p};
    const pl = payloadFrom(p, cells);
    const res = {quad: Qo, corr: best.corr, preset: p.id};
    if (!pl || pl[0] !== 0xB7 || pl[1] !== OPT_VER) return res;
    const dv = new DataView(pl.buffer);
    if (dv.getUint32(g.P - 4, true) !== crc32(pl, 0, g.P - 4)) return res;
    res.payload = {session: dv.getUint16(2, true), seq: dv.getUint32(4, true), len: dv.getUint32(8, true), sym: pl.slice(12, 12 + g.S), S: g.S, fixed: pl.fixed};
    return res;
  }
}
// ---------- 受け取り画面(Otobaco 本体で使う) ----------
const CSS = `
.obo-back{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}
.obo-card{width:min(1040px,100%);max-height:calc(100vh - 24px);overflow:auto;background:#fff;color:#141a26;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.4);font-family:"Segoe UI","Hiragino Sans","Noto Sans JP",system-ui,sans-serif}
.obo-h{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#1f3a8a;color:#fff;border-radius:14px 14px 0 0;position:sticky;top:0;z-index:2}
.obo-h b{flex:1;font-size:18px}.obo-h small{opacity:.8;font-weight:400;margin-left:8px}
.obo-back .obo-x:hover{background:rgba(255,255,255,.3)}
.obo-back .obo-x{width:40px;padding:0;height:40px;border-radius:8px;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}
.obo-b{padding:14px 16px 18px}
.obo-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:16px;align-items:start}
@media (max-width:720px){.obo-grid{grid-template-columns:1fr}}
.obo-qr{text-align:center}.obo-qr canvas{width:100%;max-width:300px;height:auto;image-rendering:pixelated;border:1px solid #dde2ea;border-radius:10px}
.obo-ol{margin:8px 0;padding-left:1.4em;line-height:1.7;font-size:15px}.obo-ol li{margin:2px 0}
.obo-cam{position:relative;background:#111;border-radius:12px;overflow:hidden;aspect-ratio:16/9}
.obo-cam video,.obo-cam canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:scaleX(-1)}
.obo-st{margin:8px 0 0;font-size:15px;font-weight:600;min-height:1.5em}
.obo-big{font-size:clamp(28px,4vw,44px);font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1}
.obo-bar{height:14px;border-radius:7px;background:#e6eaf0;overflow:hidden;margin:8px 0}.obo-bar>i{display:block;height:100%;width:0;background:#1f6feb;transition:width .3s}
.obo-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:14px;margin:6px 0}.obo-kv span{color:#5b6474}.obo-kv b{font-variant-numeric:tabular-nums}
.obo-files{margin:8px 0;padding-left:1.2em;font-size:14px;line-height:1.6}
.obo-tip{font-size:13px;color:#5b6474;line-height:1.6;margin:8px 0 0}
.obo-back .obo-btn:hover{filter:brightness(1.08);background:#1f6feb}
.obo-back .obo-btn.sub:hover{background:#e2e7ef}
.obo-back .obo-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:10px;border:0;background:#1f6feb;color:#fff;font-size:16px;font-weight:700;cursor:pointer;margin:10px 8px 0 0}
.obo-back .obo-btn.sub{background:#eef1f6;color:#141a26}
.obo-err{color:#c42b1c;font-weight:700}
@media (prefers-color-scheme:dark){.obo-card{background:#181c24;color:#eef1f6}.obo-bar{background:#2a303b}.obo-kv span,.obo-tip{color:#9aa3b2}.obo-btn.sub{background:#2a303b;color:#eef1f6}.obo-qr canvas{border-color:#2a303b}}
`;
function el(tag, attrs, ...kids) { const e = document.createElement(tag); if (attrs) for (const k in attrs) { if (k.startsWith('on')) e[k] = attrs[k]; else e.setAttribute(k, attrs[k]); } for (const k of kids) if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k))); return e; }
const fmtB = b => b >= 1048576 ? (b / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(b / 1024)) + 'KB';
const fmtT = s => { s = Math.max(0, Math.round(s)); return s >= 60 ? `${Math.floor(s / 60)}分${String(s % 60).padStart(2, '0')}秒` : `${s}秒`; };
function openReceive(opt = {}) {
  if (!document.getElementById('obo-css')) document.head.append(el('style', {id: 'obo-css'}, CSS));
  let stream = null, alive = true, col = null, reader = new Reader(), t0 = 0, hist = [], lastSeen = 0, man = null, finished = false, busy = false;
  const cap = document.createElement('canvas'), cctx = cap.getContext('2d', {willReadFrequently: true});
  const video = el('video', {playsinline: '', muted: '', autoplay: ''}); video.muted = true;
  const ov = el('canvas'), octx = ov.getContext('2d');
  const st = el('p', {class: 'obo-st'}, 'カメラを準備しています…');
  const close = () => { alive = false; try { stream?.getTracks().forEach(t => t.stop()); } catch {} back.remove(); opt.onClose?.(); };
  const body = el('div', {class: 'obo-b'});
  const back = el('div', {class: 'obo-back'}, el('div', {class: 'obo-card', role: 'dialog'},
    el('div', {class: 'obo-h'}, el('b', null, '画面のコードで受け取る', el('small', null, '試験版・Wi-Fi不要')), el('button', {class: 'obo-x', 'aria-label': '閉じる', onclick: close}, '×')), body));
  document.body.append(back);
  const cam = el('div', {class: 'obo-cam'}, video, ov);
  // はじめの画面:QR+カメラ
  const qr = opt.url && opt.qr ? opt.qr(opt.url) : null;
  const left = el('div', null,
    qr ? el('div', {class: 'obo-qr'}, qr) : null,
    el('ol', {class: 'obo-ol'},
      el('li', null, 'スマホのカメラで左のQRを読み、出てきたリンクを開く'),
      el('li', null, '開いたページで曲を選び、「コードを表示する」を押す'),
      el('li', null, 'スマホを横向きにして、画面の明るさを最大にする'),
      el('li', null, 'スマホの画面を、このChromebookのカメラに向けて固定する(20〜40cm)')));
  const right = el('div', null, cam, st, el('p', {class: 'obo-tip'}, '読み取りが始まると、自動で受け取りの画面に変わります。スマホはコップや本に立てかけると安定します。'));
  body.append(el('div', {class: 'obo-grid'}, left, right));
  // 受け取り中の画面
  const big = el('div', {class: 'obo-big'}, '0%'), bar = el('i'), kv = el('div', {class: 'obo-kv'}), files = el('ul', {class: 'obo-files'});
  function showReading() {
    body.replaceChildren(el('div', {class: 'obo-grid'},
      el('div', null, el('div', null, '受け取り中'), big, el('div', {class: 'obo-bar'}, bar), kv, files,
        el('p', {class: 'obo-tip'}, '読めない画面があっても、あとの画面で自動的に埋め合わせます。スマホは動かさずにそのままにしてください。うまく進まないときは、スマホ側で「粗い」に変えるか、少し近づけてください。')),
      el('div', null, cam, st)));
  }
  function updStats() {
    if (!col) return;
    const now = performance.now(), pct = Math.floor(col.count / col.K * 100);
    hist.push([now, col.count]); while (hist.length > 2 && now - hist[0][0] > 6000) hist.shift();
    const dt = (now - hist[0][0]) / 1000, rate = dt > 1 ? (col.count - hist[0][1]) / dt : 0;
    big.textContent = pct + '%'; bar.style.width = pct + '%';
    const left = rate > 0.05 ? (col.K - col.count) / rate : null;
    kv.replaceChildren(
      el('span', null, '受け取ったデータ'), el('b', null, `${fmtB(Math.min(col.len, col.count * col.S))} / ${fmtB(col.len)}`),
      el('span', null, '速さ'), el('b', null, rate > 0 ? `${fmtB(rate * col.S)}/秒` : '—'),
      el('span', null, '残り時間(目安)'), el('b', null, left != null ? '約' + fmtT(left * 1.15) : '—'),
      el('span', null, '読めた画面'), el('b', null, `${col.frames}枚`));
    if (!man) { const m = readManifest(col.prefix()); if (m) { man = m.man; files.replaceChildren(...man.files.map(f => el('li', null, `${f.n}(${fmtB(f.s)})`))); } }
  }
  async function finish() {
    finished = true; try { stream?.getTracks().forEach(t => t.stop()); } catch {}
    const all = col.bundle(), m = readManifest(all);
    const ok = [], bad = [];
    if (m) { let o = m.off; for (const f of m.man.files) { const b = all.slice(o, o + f.s); o += f.s; if (b.length === f.s && crc32(b) === f.c) ok.push(new File([b], f.n, {type: f.t || ''})); else bad.push(f.n); } }
    body.replaceChildren(el('div', null,
      el('div', {class: 'obo-big'}, m ? `${ok.length}曲を受け取りました` : '受け取りに失敗しました'),
      bad.length ? el('p', {class: 'obo-err'}, `壊れていた曲:${bad.join('、')}`) : null,
      el('ul', {class: 'obo-files'}, ...ok.map(f => el('li', null, `${f.name}(${fmtB(f.size)})`))),
      el('p', {class: 'obo-tip'}, `かかった時間:${fmtT((performance.now() - t0) / 1000)}。スマホの画面で「止める」を押してください。`),
      el('button', {class: 'obo-btn', onclick: close}, '閉じる')));
    for (const f of ok) { try { await opt.onFile?.(f); } catch {} }
    opt.onDone?.({files: ok.length, bad});
  }
  function drawQuad(q, good) {
    ov.width = cap.width; ov.height = cap.height; octx.clearRect(0, 0, ov.width, ov.height);
    if (!q) return;
    octx.lineWidth = Math.max(3, cap.width / 300); octx.strokeStyle = good ? '#22c55e' : '#f59e0b';
    octx.beginPath(); q.forEach(([x, y], i) => i ? octx.lineTo(x, y) : octx.moveTo(x, y)); octx.closePath(); octx.stroke();
  }
  function tick() {
    if (!alive || finished) return;
    const next = () => alive && !finished && (video.requestVideoFrameCallback ? video.requestVideoFrameCallback(tick) : requestAnimationFrame(tick));
    if (busy || video.readyState < 2 || !video.videoWidth) return next();
    busy = true;
    try {
      if (cap.width !== video.videoWidth) { cap.width = video.videoWidth; cap.height = video.videoHeight; }
      cctx.drawImage(video, 0, 0);
      const res = reader.read(cctx.getImageData(0, 0, cap.width, cap.height));
      drawQuad(res?.quad, !!res?.payload);
      if (res?.payload) {
        const pl = res.payload;
        if (!col || col.session !== pl.session) {
          if (col) st.textContent = '新しい送信が始まったので、はじめから受け取り直します';
          col = new Collector(pl.session, pl.len, pl.S); man = null; t0 = performance.now(); hist = []; showReading();
        }
        col.add(pl.seq, pl.sym); lastSeen = performance.now();
        st.textContent = 'コードを読み取っています';
        updStats();
        if (col.done()) { busy = false; finish(); return; }
      } else {
        const lost = performance.now() - lastSeen > 1500;
        if (lost) st.textContent = res ? 'コードは見えています。ピントや明るさを調整中…' : (col ? 'コードが見えません。スマホの位置を確かめてください' : 'スマホのコードを探しています…');
        if (col && lost) updStats();
      }
    } catch (e) { st.textContent = '読み取りでエラー:' + (e?.message || e); }
    busy = false; next();
  }
  (async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio: false, video: {width: {ideal: 1920}, height: {ideal: 1080}, frameRate: {ideal: 30}}});
      if (!alive) { stream.getTracks().forEach(t => t.stop()); return; }
      video.srcObject = stream; await video.play().catch(() => {});
      st.textContent = 'スマホのコードを探しています…'; tick();
    } catch (e) { st.innerHTML = ''; st.append(el('span', {class: 'obo-err'}, 'カメラを使えませんでした。ブラウザのカメラの許可を確認してください。')); }
  })();
  return {close};
}
self.OtobacoOptical = {version: '1.1', PRESETS, geom, Encoder, paint, makeBundle, readManifest, Reader, Collector, crc32, openReceive};
})();
