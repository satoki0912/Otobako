// おとばこ(Otobaco) 本体
'use strict';
{
const $ = id => document.getElementById(id);
const VERSION = '4.6.0';

/* ========== 設定 ========== */
const DEF = {
  autoNext: true, fadeIn: false, fadeInSec: 1.5, fadeOut: true, fadeOutSec: 2, seekSec: 10,
  trackVol: false, silence: true, convQ: 'hi', smartSort: true, sortDir: 'asc',
  yomiOn: false, catView: 'list', catIcon: 'm', cdOn: false, cdSec: 5,
  pracLock: true, pracConfirm: true, bkAuto: true, bkRemind: 14, updMode: 'ask',
  eqOn: true, eq: [0, 0, 0, 0, 0],
  nextBig: true, speak: false, clock: true, marquee: true,
  skin: 'win', mode: 'auto', accent: 'blue', fs: 'm', den: 'normal', btn: 'l', libShow: 'both',
  keys: null, lang: 'ja'
};
const KEY_DEF = {play: 'Space', next: 'Shift+ArrowRight', prev: 'Shift+ArrowLeft', fwd: 'ArrowRight', back: 'ArrowLeft', volUp: 'ArrowUp', volDown: 'ArrowDown', prog: 'KeyF', stop: 'KeyS'};
let S = {...DEF};
try { Object.assign(S, JSON.parse(localStorage.getItem('otobako-settings') || '{}')); } catch {}
try { if (!localStorage.getItem('otobako-settings')) { const o = localStorage.getItem('otobako-skin'); if (o) S.skin = o; } } catch {}
S.keys = {...KEY_DEF, ...(S.keys || {})};
if (!Array.isArray(S.eq) || S.eq.length !== 5) S.eq = [0, 0, 0, 0, 0];
const saveS = () => { try { localStorage.setItem('otobako-settings', JSON.stringify(S)); } catch {} };

/* ========== ことば ========== */
let L = I18N[S.lang] ? S.lang : 'ja';
const t = (k, v) => {
  let s = I18N[L]?.[k] ?? I18N.ja[k] ?? k;
  if (v) for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b);
  return s;
};
function applyI18n() {
  document.documentElement.lang = {zht: 'zh-Hant', zhs: 'zh-Hans'}[L] || L;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-t-ph]').forEach(el => { el.placeholder = t(el.dataset.tPh); });
  document.querySelectorAll('[data-t-title]').forEach(el => { el.title = t(el.dataset.tTitle); });
  document.querySelectorAll('[data-t-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.tAria)); });
}

/* ========== 見た目の基本 ========== */
const P = {
  play:'<path class="f" d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11.3-7.2c.6-.4.6-1.4 0-1.8L8.6 3.9C7.9 3.5 7 4 7 4.8z"/>',
  pause:'<rect class="f" x="6" y="4" width="4" height="16" rx="1.2"/><rect class="f" x="14" y="4" width="4" height="16" rx="1.2"/>',
  prev:'<path class="f" d="M19 5.2v13.6c0 .8-.9 1.3-1.6.8L8 12.8c-.6-.4-.6-1.2 0-1.6l9.4-6.8c.7-.5 1.6 0 1.6.8z"/><rect class="f" x="5" y="4.5" width="2" height="15" rx="1"/>',
  next:'<path class="f" d="M5 5.2v13.6c0 .8.9 1.3 1.6.8l9.4-6.8c.6-.4.6-1.2 0-1.6L6.6 4.4C5.9 3.9 5 4.4 5 5.2z"/><rect class="f" x="17" y="4.5" width="2" height="15" rx="1"/>',
  shuffle:'<path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 4.8C14.3 16 15.5 17 17.5 17H21M3 17h3.5c1.4 0 2.4-.5 3.2-1.4M14.3 8.4c.8-.9 1.8-1.4 3.2-1.4H21M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/>',
  repeat:'<path d="M17 2.5 20 5.5l-3 3M20 5.5H8a4 4 0 0 0-4 4v1M7 21.5l-3-3 3-3M4 18.5h12a4 4 0 0 0 4-4v-1"/>',
  repeat1:'<path d="M17 2.5 20 5.5l-3 3M20 5.5H8a4 4 0 0 0-4 4v1M7 21.5l-3-3 3-3M4 18.5h12a4 4 0 0 0 4-4v-1M11.2 10.2l1.3-.9v5.4"/>',
  trash:'<path d="M4 6.5h16M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7M6.2 6.5l.9 12.3c.1 1 .9 1.7 1.9 1.7h6c1 0 1.8-.7 1.9-1.7l.9-12.3M10 10.5v6M14 10.5v6"/>',
  add:'<path d="M12 4.5v15M4.5 12h15"/>',
  folder:'<path d="M3.5 7.2c0-1.2 1-2.2 2.2-2.2h3.6l2 2.2h7c1.2 0 2.2 1 2.2 2.2v7.8c0 1.2-1 2.2-2.2 2.2H5.7c-1.2 0-2.2-1-2.2-2.2z"/>',
  note:'<path d="M9 18V6.2l11-2.2v11.8"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="15.8" r="2.5"/>',
  person:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>',
  grip:'<circle class="f" cx="9" cy="6" r="1.3"/><circle class="f" cx="15" cy="6" r="1.3"/><circle class="f" cx="9" cy="12" r="1.3"/><circle class="f" cx="15" cy="12" r="1.3"/><circle class="f" cx="9" cy="18" r="1.3"/><circle class="f" cx="15" cy="18" r="1.3"/>',
  edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  chev:'<path d="m6 9 6 6 6-6"/>', right:'<path d="m9 6 6 6-6 6"/>',
  up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>', x:'<path d="m6 6 12 12M18 6 6 18"/>',
  vol:'<path d="M4 9.5h3l4.5-4v13L7 14.5H4z"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.8 6.5a8 8 0 0 1 0 11"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.6"/>',
  dots:'<circle class="f" cx="5.5" cy="12" r="1.8"/><circle class="f" cx="12" cy="12" r="1.8"/><circle class="f" cx="18.5" cy="12" r="1.8"/>',
  warn:'<path d="M12 3.5 21.5 20h-19z"/><path d="M12 9.5v5M12 17.2v.3"/>',
  cut:'<circle cx="6.5" cy="6.5" r="2.7"/><circle cx="6.5" cy="17.5" r="2.7"/><path d="M8.6 8.3 20 18M8.6 15.7 20 6"/>',
  lib:'<path d="M4 5h4v14H4zM10 5h4v14h-4zM16.2 5.6l3.8-1 3 13.6-3.8 1z"/>',
  eq:'<path d="M5 20v-6M5 10V4M12 20v-9M12 7V4M19 20v-4M19 12V4M2.5 14h5M9.5 7h5M16.5 16h5"/>',
  eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  key:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.5M9.5 10h.5M13 10h.5M16.5 10h1M7 14h10"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  backup:'<path d="M4 14.5v3.3c0 1.2 1 2.2 2.2 2.2h11.6c1.2 0 2.2-1 2.2-2.2v-3.3"/><path d="M12 4v10.5M7.8 10.3 12 14.5l4.2-4.2"/>',
  convert:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.4"/><path d="M11 18.5h2"/>',
  grid:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h2v2H7zM11 9h2v2h-2zM15 13h2v2h-2zM9 13h2v2H9z"/>',
  share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.3"/>',
  wave:'<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0"/>',
  skate:'<path d="M5 15h11c2 0 3.5 1 3.5 2.5H4.5z"/><path d="M7 15V8l5-1 1 4h3"/><path d="M5 20h15"/>',
  shield:'<path d="M12 3 4.5 6v5.5c0 4.5 3 8 7.5 9.5 4.5-1.5 7.5-5 7.5-9.5V6z"/><path d="m8.8 12 2.4 2.4 4-4.4"/>',
  prac:'<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.5V20M10.5 8.8v3.4l3-1.7z"/>',
  stop:'<rect class="f" x="6" y="6" width="12" height="12" rx="2.2"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${(P[n] || '').replace(/class="f"/g,'style="fill:currentColor;stroke:none"')}</svg>`;
document.querySelectorAll('[data-ic]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = sec => {
  if (!isFinite(sec) || sec < 0) sec = 0;
  sec = Math.round(sec);
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  return h ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${m}:${String(s).padStart(2,'0')}`;
};
const fill = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
const clock = d => `${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm|mp4|weba|wma|aiff?)$/i;
const jaSort = (a, b) => a.localeCompare(b, 'ja', {numeric: true});
const secTxt = g => t('secN', {n: Number.isInteger(g) ? g : g.toFixed(1)});

function applyLook() {
  const h = document.documentElement.dataset;
  h.skin = S.skin; h.clock = S.clock ? 'on' : 'off'; h.mode = S.mode; h.acc = S.accent; h.fs = S.fs; h.den = S.den; h.btn = S.btn; h.lib = S.libShow;
  placeStatus();
}
function placeStatus() {
  const st = $('status'); if (!st) return;
  const libHidden = innerWidth > 820 && S.libShow === 'pl' && !document.documentElement.classList.contains('libopen');
  const target = libHidden ? $('sPl') : $('sLib');
  if (st.parentElement !== target) target.appendChild(st);
}
addEventListener('resize', placeStatus);

/* ========== 異常の記録(診断用。曲名や人名は書かない) ========== */
const LOG_KEY = 'otobaco-log', OPS_KEY = 'otobaco-ops';
const scrub = x => String(x ?? '').replace(/[^\s"'\\/]+\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm|mp4|wma|aiff?)/gi, '[file]').slice(0, 160);
function logErr(area, err, info) {
  try {
    const a = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
    a.push({t: new Date().toISOString(), a: area, m: scrub(err?.name ? err.name + ': ' + (err.message || '') : err), i: info ? scrub(info) : undefined, v: VERSION});
    localStorage.setItem(LOG_KEY, JSON.stringify(a.slice(-100)));
  } catch {}
}
const readLog = () => { try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch { return []; } };
let errToastAt = 0;
const errToast = msg => { if (Date.now() - errToastAt > 4000) { errToastAt = Date.now(); toast(msg, 3500); } };
addEventListener('error', e => { logErr('app', e.error || e.message); });
addEventListener('unhandledrejection', e => { logErr('app', e.reason); if (e.reason?.name !== 'QuotaExceededError') errToast(t('err.generic')); });
// 練習中の操作の履歴(端末の中だけに残る)
let opsLog = []; try { opsLog = JSON.parse(localStorage.getItem(OPS_KEY) || '[]'); } catch {}
function logOp(text) {
  opsLog.push({t: Date.now(), x: String(text).slice(0, 120)}); if (opsLog.length > 60) opsLog.shift();
  try { localStorage.setItem(OPS_KEY, JSON.stringify(opsLog)); } catch {}
  prRenderLog?.();
}
let prRenderLog = null;

/* ========== 保存(IndexedDB) ========== */
// DB_VER=入れ物の版、SCHEMA=中身の形の版。形を変えるときは SCHEMA を上げて migrate() に手順を足す
let db;
const DB_NAME = 'otobako', DB_VER = 3, SCHEMA = 4;
const STORES = {tracks: 'id', files: 'id', playlists: 'id', skaters: 'id', kv: null};
const openDB = () => new Promise((res, rej) => {
  const r = indexedDB.open(DB_NAME, DB_VER);
  r.onupgradeneeded = () => {
    const d = r.result;
    for (const [n, k] of Object.entries(STORES)) if (!d.objectStoreNames.contains(n)) d.createObjectStore(n, k ? {keyPath: k} : undefined);
  };
  r.onsuccess = () => { const d = r.result; d.onclose = () => { db = null; }; d.onversionchange = () => { d.close(); db = null; }; res(d); };
  r.onerror = () => rej(r.error);
  r.onblocked = () => toast(t('db.blocked'), 5000);
});
const run = (store, mode, fn) => new Promise((res, rej) => {
  const tr = db.transaction(store, mode);
  const out = fn(tr.objectStore(store));
  tr.oncomplete = () => res(out instanceof IDBRequest ? out.result : out);
  tr.onerror = () => rej(tr.error);
  tr.onabort = () => rej(tr.error || new Error('abort'));
});
// 複数の入れ物をまとめて1回で書く(途中で失敗したら全部なかったことになる)
const runMulti = (stores, mode, fn) => new Promise((res, rej) => {
  const tr = db.transaction(stores, mode);
  let out;
  try { out = fn(...stores.map(n => tr.objectStore(n))); } catch (e) { try { tr.abort(); } catch {} rej(e); return; }
  tr.oncomplete = () => res(out instanceof IDBRequest ? out.result : out);
  tr.onerror = () => rej(tr.error);
  tr.onabort = () => rej(tr.error || new Error('abort'));
});
function dbFail(e) { logErr('save', e); if (e?.name === 'QuotaExceededError') errToast(t('saveFail')); }
async function tx(store, mode, fn) {
  for (let a = 0; ; a++) {
    try { if (!db) db = await openDB(); return await run(store, mode, fn); }
    catch (e) { if (a >= 2 || e?.name === 'QuotaExceededError') { dbFail(e); throw e; } db = null; await new Promise(r => setTimeout(r, 200)); }
  }
}
async function txm(stores, mode, fn) {
  for (let a = 0; ; a++) {
    try { if (!db) db = await openDB(); return await runMulti(stores, mode, fn); }
    catch (e) { if (a >= 2 || e?.name === 'QuotaExceededError') { dbFail(e); throw e; } db = null; await new Promise(r => setTimeout(r, 200)); }
  }
}
const getAll = s => tx(s, 'readonly', st => st.getAll());
const put = (s, v, k) => tx(s, 'readwrite', st => { st.put(v, k); });
const del = (s, k) => tx(s, 'readwrite', st => { st.delete(k); });
const getOne = (s, k) => tx(s, 'readonly', st => st.get(k));

/* 分類(1曲が複数の分類に入れる。どれにも入っていない曲は「未分類」) */
const UNC = '__uncat__';
const UNCAT_WORDS = new Set(['未分類', 'Uncategorized', '미분류', '未分类']);
const catsOf = x => x.cats && x.cats.length ? x.cats : [UNC];
const catLabel = c => c === UNC ? t('uncat') : c;
const catText = x => x.cats && x.cats.length ? x.cats.join('・') : t('uncat');
function normTrack(x) {
  if (!Array.isArray(x.cats)) { const c = typeof x.cat === 'string' ? x.cat.trim() : ''; x.cats = c ? [c] : []; }
  x.cats = [...new Set(x.cats.map(v => String(v).trim()).filter(v => v && !UNCAT_WORDS.has(v)))];
  delete x.cat;
  return x;
}
// 古い形のデータを新しい形へ(何度実行しても同じ結果。変えるものはまとめて1回で書く)
async function migrate() {
  const changed = tracks.filter(x => !Array.isArray(x.cats) || 'cat' in x);
  if (changed.length) {
    const next = changed.map(x => normTrack({...x}));
    await txm(['tracks'], 'readwrite', ts => { next.forEach(x => ts.put(x)); });
    next.forEach((n, i) => Object.assign(changed[i], n)); changed.forEach(x => { delete x.cat; });
    logErr('db', 'migrated tracks', String(changed.length));
  }
  if ((await getOne('kv', 'schema')) !== SCHEMA) await put('kv', SCHEMA, 'schema');
}
// データのつじつまの検査(音声の中身は読まないので速い)
async function checkIntegrity() {
  const [fk, trs, sks, pl] = await Promise.all([tx('files', 'readonly', st => st.getAllKeys()), getAll('tracks'), getAll('skaters'), getAll('playlists')]);
  const fset = new Set(fk), tset = new Set(trs.map(x => x.id)), sset = new Set(sks.map(x => x.id));
  const r = {tracks: trs.length, files: fk.length, skaters: sks.length, playlists: pl.length,
    noFile: trs.filter(x => !fset.has(x.id)).map(x => x.id), orphan: fk.filter(k => !tset.has(k)), badSkRef: 0, badPlRef: 0};
  for (const s of sks) for (const id of [...(s.songs || []), s.fp, s.sp].filter(Boolean)) if (!tset.has(id)) r.badSkRef++;
  for (const p of pl) for (const e of p.ids || []) if (typeof e === 'string' && e.startsWith('s:') ? !sset.has(e.slice(2)) : !tset.has(e)) r.badPlRef++;
  r.ok = !r.noFile.length && !r.orphan.length && !r.badSkRef && !r.badPlRef;
  return r;
}
async function repairData() {
  const [trs, sks, pl, fk] = await Promise.all([getAll('tracks'), getAll('skaters'), getAll('playlists'), tx('files', 'readonly', st => st.getAllKeys())]);
  const tset = new Set(trs.map(x => x.id)), sset = new Set(sks.map(x => x.id));
  const fixSk = [], fixPl = [], orphans = fk.filter(k => !tset.has(k));
  for (const s of sks) {
    const songs = (s.songs || []).filter(id => tset.has(id)), fp = tset.has(s.fp) ? s.fp : null, sp = tset.has(s.sp) ? s.sp : null;
    if (songs.length !== (s.songs || []).length || fp !== s.fp || sp !== s.sp) fixSk.push({...s, songs, fp, sp});
  }
  for (const p of pl) {
    const ids = (p.ids || []).filter(e => typeof e === 'string' && e.startsWith('s:') ? sset.has(e.slice(2)) : tset.has(e));
    if (ids.length !== (p.ids || []).length) fixPl.push({...p, ids});
  }
  await txm(['files', 'skaters', 'playlists'], 'readwrite', (fs, ss, ps) => { orphans.forEach(k => fs.delete(k)); fixSk.forEach(x => ss.put(x)); fixPl.forEach(x => ps.put(x)); });
  for (const f of fixSk) Object.assign(skById(f.id) || {}, f);
  for (const f of fixPl) { const p = pls.find(x => x.id === f.id); if (p) p.ids = f.ids; }
  logErr('db', 'repaired', `${orphans.length}/${fixSk.length}/${fixPl.length}`);
  return {orphans: orphans.length, sk: fixSk.length, pl: fixPl.length};
}
async function storageLevel() {
  try { const e = await navigator.storage.estimate(); const free = e.quota - e.usage; return {usage: e.usage, quota: e.quota, free, low: free < Math.max(200e6, e.quota * 0.05)}; } catch { return null; }
}
// 音声の中身を表す指紋(同じ曲かどうかを内容で見分ける)
async function hashBlob(b) {
  try {
    if (self.crypto?.subtle) {
      const d = await crypto.subtle.digest('SHA-256', await b.arrayBuffer());
      return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  let h = 2166136261 >>> 0; const n = b.size, pick = [0, Math.max(0, (n >> 1) - 32768), Math.max(0, n - 65536)];
  for (const o of pick) { const u = new Uint8Array(await b.slice(o, o + 65536).arrayBuffer()); for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u[i], 16777619) >>> 0; }
  return 'f:' + n + ':' + h.toString(16);
}
function openSheet(title, html) {
  const el = document.createElement('div'); el.className = 'sheet-back';
  el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="sheet-h"><h3></h3><button class="ic ghost" data-x aria-label="${t('close')}">${ic('x')}</button></div><div class="sheet-b">${html}</div><div class="sheet-f"><button class="pri" data-x>${t('close')}</button></div></div>`;
  el.querySelector('h3').textContent = title;
  el.onclick = e => { if (e.target === el || e.target.closest('[data-x]')) el.remove(); };
  document.body.appendChild(el); return el;
}

/* ========== 状態 ========== */
let tracks = [];   // {id,title,file,cats:[分類...],dur,size,added,hash, silChecked,silH,silT,silDec, gainDb}
let skaters = [];  // {id,name,club,songs:[trackId],fp,sp}
let pls = [];      // {id,name,ids:[trackId | 's:'+skaterId],prog,round,cycle}
let curPl = null;
const sel = new Set(), skSel = new Set(), openSk = new Set();
let collapsed = new Set();
let queue = [], qi = -1, ctx = null;
let shuffle = false, repeat = 0, order = [];
let gap = 1, gapT = null, limit = 0;
const LIMITS = [0, 15, 30, 45, 60, 75, 90, 105, 120, 150, 180, 210, 240, 300];
const SIL_H = 1.0, SIL_T = 2.0;
let curUrl = null, libView = 'songs';
const au = $('au');
const byId = id => tracks.find(x => x.id === id);
const skById = id => skaters.find(s => s.id === id);
const curP = () => pls.find(p => p.id === curPl);
const isSk = e => typeof e === 'string' && e.startsWith('s:');
const cycleEnd = p => p ? (p.cycle && p.cycle < p.ids.length ? p.cycle : p.ids.length) : queue.length;
const ctxPl = () => ctx?.type === 'pl' ? ctx.id : null;

/* 曲の長さ(無音カット・時間で次へを反映) */
const silFound = tr => tr && tr.silChecked && ((tr.silH || 0) >= SIL_H || (tr.silT || 0) >= SIL_T);
const trS = tr => tr && tr.silDec === 'cut' && (tr.silH || 0) >= SIL_H ? tr.silH : 0;
const trE = tr => tr && tr.silDec === 'cut' && (tr.silT || 0) >= SIL_T ? tr.silT : 0;
const tLen = tr => tr ? Math.max(0, (tr.dur || 0) - trS(tr) - trE(tr)) : 0;
const effDur = d => limit && d > limit ? limit : d;

function skPick(sk, prog) {
  if (!sk) return {tid: null, prog: null};
  const ok = id => id && byId(id) ? id : null;
  const fp = ok(sk.fp), sp = ok(sk.sp);
  if (prog === 'SP' && sp) return {tid: sp, prog: 'SP'};
  if (fp) return {tid: fp, prog: 'FP'};
  if (sp) return {tid: sp, prog: 'SP'};
  return {tid: null, prog: null};
}
function progOf(plId) { return (pls.find(p => p.id === plId)?.prog) || 'FP'; }
function resolve(e, plId, prog) {
  if (isSk(e)) return skPick(skById(e.slice(2)), prog || progOf(plId)).tid;
  return byId(e) ? e : null;
}
const nowTid = () => qi >= 0 ? resolve(queue[qi], ctxPl()) : null;

/* ========== 音の通り道(音量・フェード・イコライザー) ========== */
let actx = null, gTrack = null, gFade = null, eqN = [];
const EQF = [[60, 'lowshelf'], [250, 'peaking'], [1000, 'peaking'], [4000, 'peaking'], [12000, 'highshelf']];
function initAudio() {
  if (actx || !window.AudioContext) return;
  try {
    actx = new AudioContext();
    const src = actx.createMediaElementSource(au);
    gTrack = actx.createGain(); gFade = actx.createGain();
    eqN = EQF.map(([f, type]) => { const b = actx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (type === 'peaking') b.Q.value = 0.9; return b; });
    let n = src.connect(gTrack);
    for (const b of eqN) n = n.connect(b);
    n.connect(gFade).connect(actx.destination);
    applyEq(); applyTrackGain(); applyFadeVal();
  } catch { actx = null; gTrack = gFade = null; eqN = []; }
}
const master = () => +$('vol').value;
function applyEq() { eqN.forEach((b, i) => { b.gain.value = S.eqOn ? S.eq[i] : 0; }); }
const dbToG = db => Math.pow(10, db / 20);
function applyTrackGain() {
  const g = S.trackVol ? dbToG(byId(nowTid())?.gainDb || 0) : 1;
  if (gTrack) gTrack.gain.value = g;
}
let fadeVal = 1, fadeTimer = null, fadingOut = false;
function applyFadeVal() {
  if (gFade) { gFade.gain.cancelScheduledValues(0); gFade.gain.value = fadeVal; au.volume = master(); }
  else au.volume = Math.max(0, Math.min(1, master() * fadeVal));
}
function ramp(to, sec, done) {
  clearTimeout(fadeTimer); clearInterval(fadeTimer);
  if (gFade && actx) {
    const p = gFade.gain, now = actx.currentTime;
    p.cancelScheduledValues(now); p.setValueAtTime(p.value, now); p.linearRampToValueAtTime(to, now + sec);
    fadeVal = to;
    fadeTimer = setTimeout(() => { fadeTimer = null; done && done(); }, sec * 1000);
  } else {
    const from = fadeVal, t0 = performance.now(), ms = Math.max(1, sec * 1000);
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      fadeVal = from + (to - from) * k; au.volume = Math.max(0, Math.min(1, master() * fadeVal));
      if (k >= 1) { clearInterval(fadeTimer); fadeTimer = null; done && done(); }
    }, 30);
  }
}
let fadeCb = null;
function fadeOutThen(cb) {
  if (fadingOut) { clearTimeout(fadeTimer); clearInterval(fadeTimer); fadingOut = false; fadeCb = null; cb(); return; }
  if (!S.fadeOut || au.paused || !curUrl) { cb(); return; }
  fadingOut = true; fadeCb = cb;
  ramp(0, S.fadeOutSec, () => { fadingOut = false; const f = fadeCb; fadeCb = null; f && f(); });
}
// フェード中に曲が自然に終わったら、頼まれていた操作をすぐ行う
function flushFade() {
  if (!fadingOut) return false;
  clearTimeout(fadeTimer); clearInterval(fadeTimer); fadingOut = false;
  const f = fadeCb; fadeCb = null; f && f(); return true;
}
let pendingFadeIn = false;
function prepFadeIn() { if (S.fadeIn) { fadeVal = 0; applyFadeVal(); pendingFadeIn = true; } else { fadeVal = 1; applyFadeVal(); } }

/* ========== 取り込み ========== */
const getDuration = file => new Promise(res => {
  const a = new Audio(), u = URL.createObjectURL(file);
  let done = false;
  const fin = d => { if (done) return; done = true; URL.revokeObjectURL(u); a.src = ''; res(isFinite(d) ? d : 0); };
  a.preload = 'metadata';
  a.onloadedmetadata = () => {
    if (a.duration === Infinity) { a.currentTime = 1e7; a.ontimeupdate = () => fin(a.duration); }
    else fin(a.duration);
  };
  a.onerror = () => fin(0);
  setTimeout(() => fin(0), 15000);
  a.src = u;
});
let impQ = Promise.resolve(), impStop = false, impBox = null;
function impUI(n, m, name) {
  if (!impBox) {
    impBox = document.createElement('div'); impBox.className = 'cvbox'; impBox.id = 'impBox'; impBox.setAttribute('role', 'status');
    impBox.innerHTML = `<span class="cv-ic">${ic('add')}</span><div class="cv-m"><b class="cv-t"></b><span class="cv-s"></span><i class="cv-bar"><i></i></i></div><button class="ghost cv-x">${t('imp.stop')}</button>`;
    impBox.querySelector('.cv-x').onclick = () => { impStop = true; impBox.querySelector('.cv-x').disabled = true; };
    document.body.appendChild(impBox);
  }
  impBox.querySelector('.cv-t').textContent = t('imp.now', {n, m});
  impBox.querySelector('.cv-s').textContent = name ? t('quote', {x: name}) : '';
  impBox.querySelector('.cv-bar>i').style.width = Math.round(n / m * 100) + '%';
}
const impHide = () => { impBox?.remove(); impBox = null; };
// 取り込みは1つずつ順番に行う(同時に走らせない)。結果 {added:[id], skipped, failed:[{name,why}], warn:[{name,why}], cancelled}
function importFiles(list, opt = {}) {
  list = [...list]; // 入力欄を空にしても失われないよう、先に配列へ写す
  const job = impQ.then(() => importCore(list, opt));
  impQ = job.catch(() => {});
  return job;
}
async function importCore(list, opt) {
  const res = {added: [], skipped: 0, failed: [], warn: [], cancelled: false};
  if (guard()) return res;
  const files = [...list].filter(f => f.type.startsWith('audio/') || AUDIO_EXT.test(f.name));
  if (!files.length) { if (!opt.quiet) toast(t('noAudio')); return res; }
  impStop = false;
  const hashes = new Set(tracks.map(x => x.hash).filter(Boolean));
  const origs = tracks.filter(x => x.conv);
  let n = 0;
  for (const f of files) {
    if (impStop) { res.cancelled = true; break; }
    n++;
    if (!opt.quiet) impUI(n, files.length, f.name);
    $('prog').style.width = (n / files.length * 100) + '%';
    try {
      if (!f.size) throw new Error(t('imp.empty'));
      const h = await hashBlob(f);
      // 古いデータは指紋が未計算なので、同じ大きさのものだけ中身を確かめる
      if (!hashes.has(h)) for (const x of tracks) if (!x.hash && x.size === f.size) {
        const xf = await getOne('files', x.id).catch(() => null);
        if (xf?.blob) { x.hash = await hashBlob(xf.blob); hashes.add(x.hash); await put('tracks', x); }
      }
      const wasConv = origs.some(x => x.conv.origHash ? x.conv.origHash === h : x.conv.orig === f.name && x.conv.origSize === f.size);
      if (hashes.has(h) || wasConv) {
        res.skipped++;
        // すでにある曲でも、行先の分類には入れておく
        if (opt.cat) { const ex = tracks.find(x => x.hash === h) || origs.find(x => x.conv.origHash === h || (x.conv.orig === f.name && x.conv.origSize === f.size)); if (ex && !catsOf(ex).includes(opt.cat)) { ex.cats = [...catsOf(ex), opt.cat]; await put('tracks', ex); } }
        continue;
      }
      const parts = (f.webkitRelativePath || '').split('/');
      const folder = parts.length > 1 ? parts[parts.length - 2] : '';
      const dur = await getDuration(f);
      const tr = normTrack({id: uid(), title: f.name.replace(/\.[^.]+$/, ''), file: f.name, cats: opt.cat ? [opt.cat] : folder ? [folder] : [], dur, size: f.size, added: Date.now(), hash: h});
      // 音声と曲の情報は、1回でいっしょに保存する
      await txm(['files', 'tracks'], 'readwrite', (fs, ts) => { fs.put({id: tr.id, blob: f}); ts.put(tr); });
      const back = await getOne('files', tr.id).catch(() => null);
      if (!back?.blob || back.blob.size !== f.size) {
        await txm(['files', 'tracks'], 'readwrite', (fs, ts) => { fs.delete(tr.id); ts.delete(tr.id); }).catch(() => {});
        throw new Error(t('imp.verify'));
      }
      tracks.push(tr); hashes.add(h); res.added.push(tr.id);
      if (tracks.some(x => x !== tr && x.file === f.name)) res.warn.push({name: f.name, why: t('imp.sameName')});
      else if (!dur && !CONV_EXT.test(f.name)) res.warn.push({name: f.name, why: t('imp.unreadable')});
    } catch (e) {
      logErr('save', e, 'import');
      res.failed.push({name: f.name, why: e?.name === 'QuotaExceededError' ? t('imp.quota') : (e?.message || String(e))});
      if (e?.name === 'QuotaExceededError') break;
    }
    if (n % 5 === 0) renderLib();
    await new Promise(r => setTimeout(r, 0));
  }
  impHide();
  $('prog').style.width = '100%';
  setTimeout(() => $('prog').style.width = '0', 500);
  sortTracks(); renderAll(); storage();
  if (res.added.length) logOp(t('op.import', {n: res.added.length}));
  if (opt.quiet) return res;
  toast((res.cancelled ? t('imp.cancelled') + ' ' : '') + t('imported', {n: res.added.length}) + (res.skipped ? t('importedSkip', {n: res.skipped}) : '') + (res.failed.length ? t('imp.failedN', {n: res.failed.length}) : ''), res.failed.length ? 5000 : 2200);
  if (res.failed.length) showImpReport(res);
  else if (res.warn.length) setTimeout(() => toast(`${res.warn[0].name}: ${res.warn[0].why}${res.warn.length > 1 ? ` (+${res.warn.length - 1})` : ''}`, 5000), 2300);
  storageLevel().then(l => { if (l?.low) toast(t('store.low'), 6000); });
  scanSilence();
  if (res.added.length) setTimeout(() => askConvert(res.added), 300);
  return res;
}
function showImpReport(res) {
  const li = a => a.map(f => `<li><b>${esc(f.name)}</b><span class="muted"> — ${esc(f.why)}</span></li>`).join('');
  openSheet(t('imp.report'), `<p>${t('imp.summary', {a: res.added.length, b: res.skipped, c: res.failed.length})}</p>`
    + (res.failed.length ? `<h4>${t('imp.failedH')}</h4><ul class="sheet-ul">${li(res.failed)}</ul>` : '')
    + (res.warn.length ? `<h4>${t('imp.warnH')}</h4><ul class="sheet-ul">${li(res.warn)}</ul>` : ''));
}
// まだ指紋のない曲に、すいているときに少しずつ指紋をつける
let hashing = false;
async function hashBackfill() {
  if (hashing) return; hashing = true;
  try {
    for (const tr of tracks.filter(x => !x.hash)) {
      while (isPlaying() || pracOn) await new Promise(r => setTimeout(r, 5000));
      const f = await getOne('files', tr.id).catch(() => null);
      if (f?.blob) { tr.hash = await hashBlob(f.blob); await put('tracks', tr).catch(() => {}); }
      await new Promise(r => setTimeout(r, 150));
    }
  } finally { hashing = false; }
}
$('bFiles').onclick = () => $('fFiles').click();
$('bDir').onclick = () => $('fDir').click();
$('fFiles').onchange = e => { importFiles(e.target.files); e.target.value = ''; };
$('fDir').onchange = e => { importFiles(e.target.files); e.target.value = ''; };
/* ===== 近くのスマホから取り込む(スマホのカメラでQRを読む→送信ページ send.html と Wi-Fi で直接つなぐ) ===== */
let linkLoad = null;
const loadLink = () => window.OtobakoLink ? Promise.resolve(true) : (linkLoad ||= new Promise(res => {
  const sc = document.createElement('script'); sc.src = 'otobako-link.js';
  sc.onload = () => res(!!window.OtobakoLink);
  sc.onerror = () => { linkLoad = null; sc.remove(); res(false); };
  document.head.appendChild(sc);
}));
let optLoad = null;
const loadOpt = () => window.OtobacoOptical ? Promise.resolve(true) : (optLoad ||= new Promise(res => {
  const sc = document.createElement('script'); sc.src = 'otobaco-optical.js';
  sc.onload = () => res(!!window.OtobacoOptical);
  sc.onerror = () => { optLoad = null; sc.remove(); res(false); };
  document.head.appendChild(sc);
}));
const pageUrl = f => new URL(f, location.href).href.split('#')[0].split('?')[0];
// スマホから受け取る:行先の分類を選んで、画面のコードの受け取りを始める
const DEST_KEY = 'otobaco-dest', NEW_DEST = '__otobaco_new_cat__';
function destOptions(sel) {
  const cats = [...new Set(tracks.flatMap(catsOf))].sort(catCmp);
  if (sel && sel !== UNC && !cats.includes(sel)) cats.push(sel);
  return `<option value="${UNC}"${sel === UNC || !sel ? ' selected' : ''}>${esc(catLabel(UNC))}</option>`
    + cats.map(c => `<option value="${esc(c)}"${c === sel ? ' selected' : ''}>${esc(catLabel(c))}</option>`).join('')
    + `<option value="${NEW_DEST}">${esc(t('link.destNew'))}</option>`;
}
$('bLink').onclick = () => {
  if (guard()) return;
  let dest = ''; try { dest = localStorage.getItem(DEST_KEY) || ''; } catch {}
  const sh = openSheet(t('link.choose'), `<div class="lkdest"><label for="lkDest">${ic('folder')}<b>${t('link.dest')}</b></label>
    <select id="lkDest" aria-label="${esc(t('link.dest'))}">${destOptions(dest)}</select><p class="set-d">${t('link.destD')}</p></div>
    <div class="lkch">
    <button class="lkc" data-m="opt">${ic('grid')}<span><b>${t('link.opt')}</b><small>${t('link.optD')}</small></span></button></div>`);
  const selEl = sh.querySelector('#lkDest');
  let prev = selEl.value;
  selEl.onchange = () => {
    if (selEl.value !== NEW_DEST) { prev = selEl.value; return; }
    const name = sNorm(prompt(t('link.destNewQ')) || '');
    if (!name || UNCAT_WORDS.has(name)) { selEl.value = prev; return; }
    selEl.innerHTML = destOptions(name); prev = name;
  };
  sh.querySelector('.lkch').onclick = e => {
    const m = e.target.closest('[data-m]')?.dataset.m; if (!m) return;
    const cat = selEl.value === UNC || selEl.value === NEW_DEST ? '' : selEl.value;
    try { localStorage.setItem(DEST_KEY, cat); } catch {}
    sh.remove(); optReceive(cat);
  };
};
// 受け取った曲を1曲ずつ順番に取り込み、最後にまとめて知らせる
function receiveSink(cat) {
  const tot = {added: [], skipped: 0, failed: [], warn: []}; let q = Promise.resolve();
  return {
    onFile: f => { q = q.then(() => importFiles([f], {quiet: true, cat})).then(r => { tot.added.push(...r.added); tot.skipped += r.skipped; tot.failed.push(...r.failed); tot.warn.push(...r.warn); }).catch(e => { tot.failed.push({name: f.name, why: String(e?.message || e)}); }); return q; },
    onDone: () => { q.then(() => {
      if (!tot.added.length && !tot.failed.length && !tot.skipped) return;
      toast(t('link.done', {n: tot.added.length}) + (tot.skipped ? t('importedSkip', {n: tot.skipped}) : '') + (tot.failed.length ? t('imp.failedN', {n: tot.failed.length}) : '') + (cat ? t('link.toDest', {c: cat}) : ''), 4500);
      if (cat) { libView = 'songs'; showLibView(); }
      logOp(t('op.import', {n: tot.added.length}));
      if (tot.failed.length) showImpReport(tot);
      scanSilence(); if (tot.added.length) setTimeout(() => askConvert(tot.added), 600);
    }); }
  };
}
async function optReceive(cat) {
  if (!(await loadOpt())) { toast(t('link.noMod'), 4500); return; }
  await loadLink(); // QRを作る部品
  const sink = receiveSink(cat);
  window.OtobacoOptical.openReceive({url: pageUrl('code.html'), qr: window.OtobakoLink?.qr, destLabel: catLabel(cat || UNC), onFile: sink.onFile, onDone: sink.onDone});
}
let dragN = 0;
addEventListener('dragenter', e => { if (e.dataTransfer?.types.includes('Files')) { dragN++; $('drop').classList.add('on'); } });
addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('drop').classList.remove('on'); } });
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => { e.preventDefault(); dragN = 0; $('drop').classList.remove('on'); if (e.dataTransfer.files.length) importFiles(e.dataTransfer.files); });
/* ========== 並び替え(50音順・スマート) ========== */
const COLL = new Intl.Collator('ja', {numeric: true});
const COLL_B = new Intl.Collator('ja', {sensitivity: 'base'});
const sNorm = x => String(x || '').normalize('NFKC').trim();
const sLead = /^[\s\p{P}\p{S}]+/u;
// 文字列の比較。スマートOFF=頭文字だけ(同じ頭文字は追加順)、ON=頭文字が同じなら違いが出るところまで見る
function kanaCmp(a, b) {
  a = sNorm(a); b = sNorm(b);
  if (S.smartSort) {
    const x = a.replace(sLead, '') || a, y = b.replace(sLead, '') || b;
    return COLL.compare(x, y) || COLL.compare(a, b);
  }
  return COLL_B.compare([...a][0] || '', [...b][0] || '');
}
// 並び順(昇順・降順・追加順)を反映した比較。x,y は {text, id}
function ordCmp(x, y) {
  const byId = x.id < y.id ? -1 : x.id > y.id ? 1 : 0;
  if (S.sortDir === 'added') return byId;
  const k = kanaCmp(x.text, y.text);
  return k ? (S.sortDir === 'desc' ? -k : k) : byId;
}
const trKey = x => ({text: x.title, id: x.id});
const skKey = x => ({text: x.yomi || x.name, id: x.id});
const catKey = c => ({text: catLabel(c), id: catFirstId[c] || ''});
let catFirstId = {};
const catCmp = (a, b) => a === b ? 0 : a === UNC ? 1 : b === UNC ? -1 : ordCmp(catKey(a), catKey(b));
const sortTracks = () => {
  catFirstId = {};
  for (const x of tracks) for (const c of catsOf(x)) if (!catFirstId[c] || x.id < catFirstId[c]) catFirstId[c] = x.id;
  const prim = new Map(tracks.map(x => [x, catsOf(x).slice().sort(catCmp)[0]]));
  tracks.sort((a, b) => catCmp(prim.get(a), prim.get(b)) || ordCmp(trKey(a), trKey(b)));
};
const sortSk = () => skaters.sort((a, b) => ordCmp(skKey(a), skKey(b)));

/* ========== 無音の検出 ========== */
let scanning = false, libSoonT = null;
const renderLibSoon = () => { clearTimeout(libSoonT); libSoonT = setTimeout(() => { renderLib(); renderPl(); }, 300); };
function measureSilence(ab) {
  const th = 0.004, sr = ab.sampleRate, n = ab.length;
  const chs = []; for (let c = 0; c < ab.numberOfChannels; c++) chs.push(ab.getChannelData(c));
  let first = n, last = -1;
  a: for (let i = 0; i < n; i += 4) for (const d of chs) if (Math.abs(d[i]) > th) { first = i; break a; }
  b: for (let i = n - 1; i >= 0; i -= 4) for (const d of chs) if (Math.abs(d[i]) > th) { last = i; break b; }
  if (last < 0) return {h: 0, e: 0};
  return {h: Math.max(0, first / sr - 0.05), e: Math.max(0, (n - 1 - last) / sr - 0.05)};
}
async function scanSilence(force) {
  if (scanning || !S.silence || !window.OfflineAudioContext) return;
  scanning = true; updScanInfo();
  try {
    for (const tr of tracks.filter(x => force || !x.silChecked)) {
      if (!S.silence) break;
      const f = await getOne('files', tr.id).catch(() => null);
      if (f) {
        try {
          const oc = new OfflineAudioContext(1, 1, 22050);
          const ab = await oc.decodeAudioData(await f.blob.arrayBuffer());
          const r = measureSilence(ab); tr.silH = Math.round(r.h * 10) / 10; tr.silT = Math.round(r.e * 10) / 10;
        } catch { tr.silH = 0; tr.silT = 0; }
      }
      tr.silChecked = true; await put('tracks', tr).catch(() => {});
      if (silFound(tr)) renderLibSoon();
      updScanInfo();
      await new Promise(r => setTimeout(r, 30));
    }
  } finally { scanning = false; updScanInfo(); }
}
function updScanInfo() {
  const el = document.getElementById('scanInfo'); if (!el) return;
  const left = tracks.filter(x => !x.silChecked).length, found = tracks.filter(x => silFound(x)).length;
  el.textContent = (scanning ? t('scanRunning', {n: left}) + ' ' : '') + t('scanFound', {n: found});
}

/* ========== その場で名前を編集 ========== */
function inlineEdit(el, value, onSave) {
  const inp = document.createElement('input');
  inp.type = 'text'; inp.className = 'ed'; inp.value = value;
  const keep = el.innerHTML;
  el.innerHTML = ''; el.appendChild(inp); inp.focus(); inp.select();
  let done = false;
  const fin = save => {
    if (done) return; done = true;
    const v = inp.value.trim();
    if (save && v && v !== value) onSave(v); else el.innerHTML = keep;
  };
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') fin(true); if (e.key === 'Escape') fin(false); };
  inp.onblur = () => fin(true);
  inp.onclick = e => e.stopPropagation();
  inp.ondblclick = e => e.stopPropagation();
  inp.onpointerdown = e => e.stopPropagation();
}
async function renameTrack(id, v) {
  const tr = byId(id); if (!tr) return;
  if (guard()) { renderAll(); return; }
  tr.title = v; await put('tracks', tr); sortTracks(); renderAll(); updateNp();
  toast(t('renamed', {v}));
}

/* ========== 小さなポップアップ ========== */
let pop = null;
function closePop() { if (pop) { pop.remove(); pop = null; removeEventListener('pointerdown', popOut, true); } }
function popOut(e) { if (pop && !pop.contains(e.target)) closePop(); }
function openPop(anchor, html, bind) {
  closePop();
  pop = document.createElement('div'); pop.className = 'pop'; pop.innerHTML = html;
  document.body.appendChild(pop);
  const r = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right - w)) + 'px';
  pop.style.top = (r.bottom + h + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - h - 6)) + 'px';
  bind(pop);
  setTimeout(() => addEventListener('pointerdown', popOut, true), 0);
}
function silPop(anchor, tr) {
  const cut = tr.silDec === 'cut';
  openPop(anchor, `<b>${esc(tr.title)}</b>
    <p>${t('silMsg', {h: (tr.silH || 0).toFixed(1), e: (tr.silT || 0).toFixed(1)})}</p>
    <p class="muted">${cut ? t('silNowCut') : t('silAsk')}</p>
    <div class="row"><button class="pri" data-a="cut">${t('silCut')}</button><button data-a="keep">${t('silKeep')}</button></div>`, p => {
    p.onclick = async e => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      tr.silDec = a; await put('tracks', tr); closePop(); renderAll();
      toast(a === 'cut' ? t('silCutDone') : t('silKeepDone'));
    };
  });
}
function volPop(anchor, tr) {
  const v = tr.gainDb || 0;
  openPop(anchor, `<b>${esc(tr.title)}</b>
    <div class="muted" style="margin:4px 0 6px">${t('trackVolT')}</div>
    <div class="row" style="flex-wrap:nowrap"><span>−</span><input type="range" id="pv" min="-12" max="12" step="1" value="${v}" style="flex:1"><span>＋</span><b id="pvv" style="min-width:4.2em;text-align:right">${v > 0 ? '+' : ''}${v} dB</b></div>
    <div class="row" style="justify-content:flex-end"><button data-a="reset">${t('reset')}</button><button class="pri" data-a="ok">OK</button></div>`, p => {
    const r = p.querySelector('#pv'); fill(r);
    r.oninput = () => { fill(r); const x = +r.value; p.querySelector('#pvv').textContent = `${x > 0 ? '+' : ''}${x} dB`; tr.gainDb = x; if (nowTid() === tr.id) applyTrackGain(); };
    r.onchange = () => { put('tracks', tr); renderLibSoon(); };
    p.onclick = e => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'reset') { r.value = 0; r.oninput(); r.onchange(); }
      else closePop();
    };
  });
}

/* ========== ライブラリ:曲 ========== */
function visibleTracks() {
  const q = $('q').value.trim().toLowerCase(), c = $('catF').value;
  return tracks.filter(x => (!c || catsOf(x).includes(c)) && (!q || x.title.toLowerCase().includes(q) || x.file.toLowerCase().includes(q)));
}
function assignChips(tid) {
  const out = [];
  for (const s of skaters) {
    if (s.fp === tid) out.push(`<span class="chip"><span class="pg FP">FP</span>${esc(s.name)}</span>`);
    if (s.sp === tid) out.push(`<span class="chip"><span class="pg SP">SP</span>${esc(s.name)}</span>`);
    if (s.fp !== tid && s.sp !== tid && s.songs.includes(tid)) out.push(`<span class="chip" style="padding-left:6px">${esc(s.name)}</span>`);
  }
  return out.join('');
}
function renderCats() {
  const cats = [...new Set(tracks.flatMap(catsOf))].sort(catCmp);
  const cur = $('catF').value;
  $('catF').innerHTML = `<option value="">${t('allCats', {n: tracks.length})}</option>` +
    cats.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}(${tracks.filter(x => catsOf(x).includes(c)).length})</option>`).join('');
  $('catF').value = cats.includes(cur) ? cur : '';
  $('catList').innerHTML = cats.filter(c => c !== UNC).map(c => `<option value="${esc(c)}">`).join('');
}
function trackFlags(tr) {
  let h = '';
  if (needsConv(tr)) h += `<button class="flag cvb" data-id="${tr.id}" title="${t('cv.rowT', {k: convExt(tr)})}">${ic('convert')}<span>${t('cv.row', {k: convExt(tr)})}</span></button>`;
  if (S.silence && silFound(tr)) {
    if (tr.silDec === 'cut') h += `<button class="flag cut sil" title="${t('silCutting')}">${ic('cut')}<span>${t('silCutShort')}</span></button>`;
    else if (tr.silDec === 'keep') h += `<button class="flag keep sil" title="${t('silKept')}">${ic('wave')}</button>`;
    else h += `<button class="flag warn sil" title="${t('silFoundT')}">${ic('warn')}<span>${t('silShort', {s: Math.max(tr.silH || 0, tr.silT || 0).toFixed(1)})}</span></button>`;
  }
  if (S.trackVol && tr.gainDb) h += `<span class="flag gain">${tr.gainDb > 0 ? '+' : ''}${tr.gainDb}dB</span>`;
  return h;
}
function songRow(x, now) {
  return `
          <div class="it lt${x.id === now ? ' now' : ''}" data-id="${x.id}">
            <input type="checkbox" class="ck" ${sel.has(x.id) ? 'checked' : ''} aria-label="${t('select')}">
            <div class="tt"><div class="t" title="${esc(x.file)}">${esc(x.title)}</div>${assignChips(x.id) || trackFlags(x) ? `<div class="chips">${trackFlags(x)}${assignChips(x.id)}</div>` : ''}</div>
            <span class="dur">${x.dur ? fmt(tLen(x)) : t('unplayable')}</span>
            <span class="acts">${S.trackVol ? `<button class="ic ghost vo1" title="${t('trackVolT')}">${ic('dots')}</button>` : ''}<button class="ic ghost ed1" title="${t('editTitle')}">${ic('edit')}</button><button class="ic ghost pl1" title="${t('playThis')}">${ic('play')}</button></span>
          </div>`;
}
let libOpenCat = null;
function tilesHtml(groups, keys, now) {
  if (libOpenCat != null && !groups[libOpenCat]) libOpenCat = null;
  if (libOpenCat != null) {
    const c = libOpenCat, list = groups[c], all = list.every(x => sel.has(x.id));
    return `<div class="grp fopen" data-cat="${esc(c)}">
      <div class="gh"><input type="checkbox" class="gck" ${all ? 'checked' : ''} title="${t('selCat')}">
        <button class="fback">${ic('chev')}<span class="t">${t('catBack')}</span><b>${esc(catLabel(c))}</b><span class="muted">${t('countSongs', {n: list.length, d: fmt(list.reduce((a, x) => a + x.dur, 0))})}</span></button></div>
      <div class="gb">${list.map(x => songRow(x, now)).join('')}</div></div>`;
  }
  return `<div class="ftiles s-${S.catIcon}">${keys.map(c => {
    const list = groups[c], all = list.every(x => sel.has(x.id));
    return `<div class="ftile${list.some(x => x.id === now) ? ' now' : ''}" data-cat="${esc(c)}" tabindex="0" role="button" aria-label="${esc(catLabel(c))}">
      <input type="checkbox" class="gck" ${all ? 'checked' : ''} title="${t('selCat')}" aria-label="${t('selCat')}">
      <span class="fic">${ic('folder')}</span><span class="fn">${esc(catLabel(c))}</span><span class="fc">${t('nSongs', {n: list.length})}</span></div>`;
  }).join('')}</div>`;
}
function renderLib() {
  renderCats();
  const v = visibleTracks();
  $('libCount').textContent = t('countSongs', {n: tracks.length, d: fmt(tracks.reduce((s, x) => s + x.dur, 0))});
  $('tLib').textContent = `${t('library')}(${tracks.length})`;
  const now = nowTid(), searching = !!$('q').value.trim(), icons = S.catView === 'icon';
  $('bFold').style.display = icons ? 'none' : '';
  $('libList').classList.toggle('tilemode', icons);
  if (!v.length) {
    $('libList').innerHTML = `<div class="empty">${tracks.length ? t('noMatchSong') : t('emptyLib')}</div>`;
  } else {
    const groups = {};
    for (const x of v) for (const c of catsOf(x)) (groups[c] ||= []).push(x);
    const keys = Object.keys(groups).sort(catCmp);
    $('libList').innerHTML = icons ? tilesHtml(groups, keys, now) : keys.map(c => {
      const list = groups[c], closed = collapsed.has(c) && !searching;
      const all = list.every(x => sel.has(x.id));
      return `<div class="grp${closed ? ' closed' : ''}" data-cat="${esc(c)}">
        <div class="gh"><input type="checkbox" class="gck" ${all ? 'checked' : ''} title="${t('selCat')}">
          <button class="gt">${ic('chev')}<span class="t">${esc(catLabel(c))}</span><span class="muted">${t('countSongs', {n: list.length, d: fmt(list.reduce((s, x) => s + x.dur, 0))})}</span></button></div>
        ${closed ? '' : `<div class="gb">${list.map(x => songRow(x, now)).join('')}</div>`}
      </div>`;
    }).join('');
  }
  $('selN').textContent = sel.size ? t('selSongs', {n: sel.size}) : ''; updSelBar(); marquee();
  $('selAll').checked = v.length > 0 && v.every(x => sel.has(x.id));
}
$('q').oninput = renderLib;
$('catF').onchange = renderLib;
$('bFold').onclick = () => {
  const cats = [...new Set(visibleTracks().flatMap(catsOf))];
  if (cats.every(c => collapsed.has(c))) cats.forEach(c => collapsed.delete(c)); else cats.forEach(c => collapsed.add(c));
  put('kv', [...collapsed], 'collapsed'); renderLib();
};
$('libList').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('ftile')) { e.preventDefault(); e.target.click(); } };
$('libList').onclick = e => {
  const tile = e.target.closest('.ftile');
  if (tile) {
    if (e.target.classList.contains('gck')) { visibleTracks().filter(x => catsOf(x).includes(tile.dataset.cat)).forEach(x => e.target.checked ? sel.add(x.id) : sel.delete(x.id)); renderLib(); return; }
    libOpenCat = tile.dataset.cat; renderLib(); $('libList').scrollTop = 0; return;
  }
  if (e.target.closest('.fback')) { libOpenCat = null; renderLib(); $('libList').scrollTop = 0; return; }
  const g = e.target.closest('.grp');
  if (e.target.closest('.gt')) {
    const c = g.dataset.cat; collapsed.has(c) ? collapsed.delete(c) : collapsed.add(c);
    put('kv', [...collapsed], 'collapsed'); renderLib(); return;
  }
  if (e.target.classList.contains('gck')) {
    visibleTracks().filter(x => catsOf(x).includes(g.dataset.cat)).forEach(x => e.target.checked ? sel.add(x.id) : sel.delete(x.id));
    renderLib(); return;
  }
  const row = e.target.closest('.lt'); if (!row) return;
  const id = row.dataset.id, tr = byId(id);
  if (e.target.classList.contains('ck')) { e.target.checked ? sel.add(id) : sel.delete(id); renderLib(); return; }
  if (e.target.closest('.sil')) { silPop(e.target.closest('.sil'), tr); return; }
  if (e.target.closest('.vo1')) { volPop(e.target.closest('.vo1'), tr); return; }
  if (e.target.closest('.ed1')) { inlineEdit(row.querySelector('.t'), tr.title, v => renameTrack(id, v)); return; }
  if (e.target.closest('.pl1')) { const ids = visibleTracks().map(x => x.id); userStart(ids, ids.indexOf(id), {type: 'lib'}); }
};
$('libList').ondblclick = e => {
  const row = e.target.closest('.lt'); if (!row || e.target.closest('input,button')) return;
  const ids = visibleTracks().map(x => x.id);
  userStart(ids, ids.indexOf(row.dataset.id), {type: 'lib'});
};
$('selAll').onchange = e => { visibleTracks().forEach(x => e.target.checked ? sel.add(x.id) : sel.delete(x.id)); renderLib(); };
// 分類する=選んだ曲に分類を足す(ほかの分類はそのまま)。外す=その分類から外す(どれにも入らなくなったら未分類)
async function editCats(fn) {
  const upd = [...sel].map(id => byId(id)).filter(Boolean).map(x => normTrack({...x, cats: fn(x.cats.slice())}));
  await txm(['tracks'], 'readwrite', ts => { upd.forEach(x => ts.put(x)); });
  upd.forEach(u => Object.assign(byId(u.id), u));
  sortTracks(); renderLib();
}
$('bCat').onclick = async () => {
  if (guard()) return;
  const c = $('catIn').value.trim();
  if (!sel.size) return toast(t('needSelSong'));
  if (!c) return toast(t('needCat'));
  const n = sel.size;
  if (UNCAT_WORDS.has(c)) { await editCats(() => []); return toast(t('catCleared', {n})); }
  await editCats(a => a.includes(c) ? a : [...a, c]);
  toast(t('catSet', {n, c}));
};
$('bUncat').onclick = async () => {
  if (guard()) return;
  const c = $('catIn').value.trim() || $('catF').value;
  if (!sel.size) return toast(t('needSelSong'));
  if (!c || c === UNC) return toast(t('needCat'));
  const n = sel.size;
  await editCats(a => a.filter(v => v !== c));
  toast(t('catRemoved', {n, c}));
};
async function addToPl(entries, label) {
  if (!entries.length || guard()) return;
  if (!curP()) await newPl(t('plDefault', {n: 1}));
  const p = curP();
  p.ids.push(...entries);
  await put('playlists', p);
  syncQueue(); renderPl(); toast(t('addedTo', {p: p.name, x: label}));
}
$('bAdd').onclick = async () => {
  if (guard()) return;
  if (!sel.size) return toast(t('needSelSong'));
  const ids = visibleTracks().map(x => x.id).filter(id => sel.has(id));
  const extra = [...sel].filter(id => !ids.includes(id));
  const n = sel.size;
  await addToPl([...ids, ...extra], t('nSongs', {n}));
  sel.clear(); renderLib();
};
$('bDel').onclick = async () => {
  if (guard()) return;
  if (!sel.size) return toast(t('needSelSong'));
  const playingHit = !!nowTid() && sel.has(nowTid()) && (isPlaying() || wantPlay);
  if (!confirm(t('delSongsQ', {n: sel.size}) + (playingHit ? '\n\n' + t('delPlaying') : ''))) return;
  const ids = [...sel], gone = new Set(ids);
  const plUp = pls.filter(p => p.ids.some(x => gone.has(x))).map(p => ({...p, ids: p.ids.filter(x => !gone.has(x))}));
  const skUp = skaters.filter(s => s.songs.some(x => gone.has(x)) || gone.has(s.fp) || gone.has(s.sp))
    .map(s => ({...s, songs: s.songs.filter(x => !gone.has(x)), fp: gone.has(s.fp) ? null : s.fp, sp: gone.has(s.sp) ? null : s.sp}));
  try {
    await txm(['tracks', 'files', 'playlists', 'skaters'], 'readwrite', (ts, fs, ps, ss) => { ids.forEach(id => { ts.delete(id); fs.delete(id); }); plUp.forEach(p => ps.put(p)); skUp.forEach(x => ss.put(x)); });
  } catch (e) { return toast(t('saveFail')); }
  if (playingHit) { wantPlay = false; try { au.pause(); } catch {} }
  tracks = tracks.filter(x => !gone.has(x.id));
  for (const u of plUp) Object.assign(pls.find(p => p.id === u.id), u);
  for (const u of skUp) Object.assign(skById(u.id), u);
  logOp(t('op.delSongs', {n: ids.length}));
  sel.clear(); syncQueue(); renderAll(); storage();
};

/* ========== ライブラリ:スケーター ========== */
$('libSeg').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  libView = b.dataset.v; put('kv', libView, 'libView'); showLibView();
};
function updSelBar() {
  const sk = libView === 'sk', n = sk ? skSel.size : sel.size;
  $('selBar').hidden = !n || !$('libMore').hidden;
  $('selMsg').textContent = n ? (sk ? t('selSk', {n}) : t('selSongs', {n})) : '';
}
const setLibMore = open => {
  $('libMore').hidden = !open; $('bLibMore').setAttribute('aria-expanded', !!open);
  try { localStorage.setItem('otobako-libmore', open ? '1' : ''); } catch {}
  updSelBar();
};
$('bLibMore').onclick = () => setLibMore($('libMore').hidden);
function updSortSeg() { [...$('sortSeg').children].forEach(b => b.classList.toggle('on', b.dataset.v === S.sortDir)); }
$('sortSeg').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.dataset.v === S.sortDir) return;
  S.sortDir = b.dataset.v; saveS(); updSortSeg(); sortTracks(); renderAll(); renderPl();
};
$('bSelAdd').onclick = () => (libView === 'sk' ? $('bSkAdd') : $('bAdd')).click();
$('bSelClr').onclick = () => { if (libView === 'sk') { skSel.clear(); renderSk(); } else { sel.clear(); renderLib(); } };
function showLibView() {
  const s = libView === 'sk';
  [...$('libSeg').children].forEach(b => b.classList.toggle('on', b.dataset.v === libView));
  $('barSongs').style.display = s ? 'none' : 'flex'; $('bDel').style.display = s ? 'none' : ''; $('libList').style.display = s ? 'none' : '';
  $('q').style.display = s ? 'none' : ''; $('skQ').style.display = s ? '' : 'none';
  $('barSk').style.display = s ? 'flex' : 'none'; $('skList').style.display = s ? '' : 'none';
  updSortSeg(); updSelBar();
}
const clubs = () => [...new Set(skaters.map(s => s.club).filter(Boolean))].sort((a, b) => ordCmp({text: a, id: a}, {text: b, id: b}));
function visibleSk() {
  const q = $('skQ').value.trim().toLowerCase(), c = $('skClub').value;
  return skaters.filter(s => (!c || (c === '\u0000' ? !s.club : s.club === c)) && (!q || s.name.toLowerCase().includes(q)));
}
function trackOptions() {
  const groups = {};
  for (const x of tracks) for (const c of catsOf(x)) (groups[c] ||= []).push(x);
  return Object.keys(groups).sort(catCmp).map(c => `<optgroup label="${esc(catLabel(c))}">${groups[c].map(x => `<option value="${x.id}" data-sub="${fmt(tLen(x))}">${esc(x.title)}</option>`).join('')}</optgroup>`).join('');
}
function renderSk() {
  sortSk();
  const cl = clubs(), cur = $('skClub').value;
  $('skClub').innerHTML = `<option value="">${t('allClubs', {n: skaters.length})}</option>` +
    cl.map(c => `<option value="${esc(c)}">${esc(c)}(${t('nPeople', {n: skaters.filter(s => s.club === c).length})})</option>`).join('') +
    (skaters.some(s => !s.club) ? `<option value="\u0000">${t('noClub')}</option>` : '');
  $('skClub').value = [...$('skClub').options].some(o => o.value === cur) ? cur : '';
  $('clubList').innerHTML = cl.map(c => `<option value="${esc(c)}">`).join('');
  const v = visibleSk();
  const nowE = qi >= 0 ? queue[qi] : null;
  const opts = trackOptions();
  $('skList').innerHTML = v.length ? v.map(s => {
    const fp = byId(s.fp), sp = byId(s.sp), open = openSk.has(s.id);
    return `<div class="sk${nowE === 's:' + s.id ? ' now' : ''}" data-id="${s.id}">
      <div class="skh">
        <input type="checkbox" class="sck" ${skSel.has(s.id) ? 'checked' : ''} aria-label="${t('select')}">
        <div style="display:grid;gap:2px;cursor:pointer" class="skt">
          <div class="skn">${esc(s.name)}${s.club ? `<span class="club">${esc(s.club)}</span>` : ''}<span class="muted" style="font-weight:400">${t('nSongs', {n: s.songs.length})}</span></div>
          <div class="skp"><span><span class="pg FP">FP</span><em>${fp ? esc(fp.title) : t('notSet')}</em></span><span><span class="pg SP">SP</span><em>${sp ? esc(sp.title) : t('none')}</em></span></div>
        </div>
        <span class="row" style="gap:2px;flex-wrap:nowrap">
          <button class="ic ghost skadd" title="${t('addToPlTitle')}">${ic('add')}</button>
          <button class="ic ghost skopen" title="${open ? t('close') : t('skEdit')}" style="${open ? 'transform:rotate(180deg)' : ''}">${ic('chev')}</button>
        </span>
      </div>
      ${open ? `<div class="skb">
        <div class="skf">
          <label>${t('name')}<input type="text" class="fName" value="${esc(s.name)}"></label>
          <label>${t('club')}<input type="text" class="fClub" list="clubList" value="${esc(s.club)}" placeholder="${t('clubEx')}"></label>
          ${S.yomiOn ? `<label class="skfw">${t('yomi')}<input type="text" class="fYomi" value="${esc(s.yomi || '')}" placeholder="${t('yomiEx')}"></label>` : ''}
        </div>
        <div style="display:grid;gap:4px">${s.songs.length ? s.songs.map(id => { const x = byId(id); return x ? `
          <div class="sks" data-tid="${id}">
            <div class="t" title="${esc(x.file)}">${esc(x.title)} <span class="muted">${fmt(tLen(x))}</span></div>
            <button class="tg FP${s.fp === id ? ' on' : ''}" title="${t('setFP')}">FP</button>
            <button class="tg SP${s.sp === id ? ' on' : ''}" title="${t('setSP')}">SP</button>
            <span class="row" style="gap:0;flex-wrap:nowrap"><button class="ic ghost spl" title="${t('playThis')}">${ic('play')}</button><button class="ic ghost srm" title="${t('removeFromSk')}">${ic('x')}</button></span>
          </div>` : ''; }).join('') : `<div class="muted">${t('skNoSongs')}</div>`}</div>
        <div class="row">
          <select class="fAddSong" style="flex:1 1 160px" aria-label="${esc(t('addSong'))}"><option value="" data-ph>${t('addSong')}</option>${opts}</select>
          <button class="danger skdel"><span>${ic('trash')}</span>${t('delSk')}</button>
        </div>
      </div>` : ''}
    </div>`;
  }).join('') : `<div class="empty">${skaters.length ? t('noMatchSk') : t('emptySk')}</div>`;
  $('skAll').checked = v.length > 0 && v.every(s => skSel.has(s.id));
  $('skSelN').textContent = skSel.size ? t('selSk', {n: skSel.size}) : ''; updSelBar(); marquee();
}
$('skQ').oninput = renderSk;
$('skClub').onchange = renderSk;
$('skAll').onchange = e => { visibleSk().forEach(s => e.target.checked ? skSel.add(s.id) : skSel.delete(s.id)); renderSk(); };
$('bSkNew').onclick = async () => {
  if (guard()) return;
  const c = $('skClub').value;
  const s = {id: uid(), name: t('skDefault', {n: skaters.length + 1}), club: c && c !== '\u0000' ? c : '', songs: [], fp: null, sp: null};
  skaters.push(s); await put('skaters', s);
  openSk.add(s.id); $('skQ').value = ''; renderSk();
  const inp = document.querySelector(`.sk[data-id="${s.id}"] .fName`);
  if (inp) { inp.scrollIntoView({block: 'nearest'}); inp.focus(); inp.select(); }
};
$('bSkAdd').onclick = async () => {
  if (!skSel.size) return toast(t('needSelSk'));
  const ids = visibleSk().map(s => s.id).filter(id => skSel.has(id)).concat([...skSel].filter(id => !visibleSk().some(s => s.id === id)));
  await addToPl(ids.map(id => 's:' + id), t('nPeople', {n: ids.length}));
  skSel.clear(); renderSk();
};
const saveSk = async s => { await put('skaters', s); renderAll(); };
$('skList').onclick = async e => {
  const card = e.target.closest('.sk'); if (!card) return;
  const s = skById(card.dataset.id);
  if (e.target.classList.contains('sck')) { e.target.checked ? skSel.add(s.id) : skSel.delete(s.id); renderSk(); return; }
  if (e.target.closest('.skopen') || e.target.closest('.skt')) { openSk.has(s.id) ? openSk.delete(s.id) : openSk.add(s.id); renderSk(); return; }
  if (e.target.closest('.skadd')) { await addToPl(['s:' + s.id], s.name); return; }
  if (e.target.closest('.skdel')) {
    if (guard()) return;
    if (!confirm(t('delSkQ', {n: s.name}))) return;
    skaters = skaters.filter(x => x !== s); await del('skaters', s.id);
    for (const p of pls) if (p.ids.includes('s:' + s.id)) { p.ids = p.ids.filter(x => x !== 's:' + s.id); await put('playlists', p); }
    skSel.delete(s.id); syncQueue(); renderAll(); return;
  }
  const row = e.target.closest('.sks'); if (!row) return;
  const tid = row.dataset.tid;
  if ((e.target.closest('.tg') || e.target.closest('.srm')) && guard()) return;
  if (e.target.closest('.tg.FP')) { s.fp = s.fp === tid ? null : tid; if (s.sp === tid && s.fp === tid) s.sp = null; await saveSk(s); return; }
  if (e.target.closest('.tg.SP')) { s.sp = s.sp === tid ? null : tid; if (s.fp === tid && s.sp === tid) s.fp = null; await saveSk(s); return; }
  if (e.target.closest('.spl')) { userStart([tid], 0, {type: 'lib'}); return; }
  if (e.target.closest('.srm')) {
    s.songs = s.songs.filter(x => x !== tid); if (s.fp === tid) s.fp = null; if (s.sp === tid) s.sp = null; await saveSk(s);
  }
};
$('skList').onchange = async e => {
  const card = e.target.closest('.sk'); if (!card) return;
  const s = skById(card.dataset.id);
  if (guard()) { renderSk(); return; }
  if (e.target.classList.contains('fName')) { const v = e.target.value.trim(); if (v) { s.name = v; await saveSk(s); } return; }
  if (e.target.classList.contains('fClub')) { s.club = e.target.value.trim(); await saveSk(s); return; }
  if (e.target.classList.contains('fYomi')) { s.yomi = e.target.value.trim(); await saveSk(s); return; }
  if (e.target.classList.contains('fAddSong')) {
    const tid = e.target.value; if (!tid) return;
    if (!s.songs.includes(tid)) s.songs.push(tid);
    if (!s.fp && s.sp !== tid) s.fp = tid;
    await saveSk(s); toast(t('skSongAdded', {n: s.name, s: byId(tid).title}));
  }
};
$('skList').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.fName,.fClub,.fYomi')) e.target.blur(); });

/* ========== プレイリスト ========== */
async function newPl(name) {
  const p = {id: uid(), name, ids: [], prog: 'FP', round: 1, cycle: 0};
  pls.push(p); curPl = p.id; await put('playlists', p); await put('kv', curPl, 'curPl');
  return p;
}
$('bNew').onclick = async () => {
  if (guard()) return;
  const n = prompt(t('newPlQ'), t('plDefault', {n: pls.length + 1}));
  if (n && n.trim()) { uptoAuto = true; await newPl(n.trim()); renderPl(); }
};
$('bRen').onclick = async () => {
  if (guard()) return;
  const p = curP(); if (!p) return;
  const n = prompt(t('renPlQ'), p.name);
  if (n && n.trim()) { p.name = n.trim(); await put('playlists', p); renderPl(); updateNp(); }
};
$('bPlDel').onclick = async () => {
  if (guard()) return;
  const p = curP(); if (!p) return;
  if (!confirm(t('delPlQ', {n: p.name}))) return;
  await del('playlists', p.id); pls = pls.filter(x => x !== p);
  curPl = pls[0]?.id || null; await put('kv', curPl, 'curPl'); renderPl();
};
$('plSel').onchange = async e => { uptoAuto = true; curPl = e.target.value; await put('kv', curPl, 'curPl'); renderPl(); };
$('bPlay').onclick = () => { const p = curP(); if (p && p.ids.length) userStart(p.ids.slice(), 0, {type: 'pl', id: p.id}); };
$('bLibOpen').onclick = () => { document.documentElement.classList.toggle('libopen'); placeStatus(); };
let uptoAuto = true;
$('upto').oninput = () => { uptoAuto = false; renderCalc(); markUpto(); };
const stepUpto = d => { const p = curP(); if (!p) return; uptoAuto = false; $('upto').value = Math.max(1, Math.min(p.ids.length || 1, (+$('upto').value || 1) + d)); renderCalc(); markUpto(); };
$('uMinus').onclick = () => stepUpto(-1);
$('uPlus').onclick = () => stepUpto(1);
async function setProg(pg) {
  const p = curP(); if (!p) return;
  p.prog = pg; await put('playlists', p); renderPl(); updateNp(); logOp(t('op.prog', {p: pg}));
  toast(t('progSet', {p: pg}));
}
$('progSeg').onclick = e => { const b = e.target.closest('button'); if (b) setProg(b.dataset.p); };
async function setCycle(v) {
  const p = curP(); if (!p || !p.ids.length) return;
  p.cycle = v >= p.ids.length || v <= 0 ? 0 : v;
  uptoAuto = true; await put('playlists', p); if (shuffle && ctxPl() === p.id) makeOrder(); renderPl();
  toast(p.cycle ? t('cycleSet', {n: p.cycle}) : t('cycleAll'));
}
$('cyMinus').onclick = () => { const p = curP(); if (p) setCycle(Math.max(1, cycleEnd(p) - 1)); };
$('cyPlus').onclick = () => { const p = curP(); if (p) setCycle(cycleEnd(p) + 1); };
$('cyAll').onclick = () => setCycle(0);
const setDet = open => { $('det').hidden = !open; document.body.classList.toggle('detopen', !!open); $('bDet').setAttribute('aria-expanded', open); try { localStorage.setItem('otobako-det', open ? '1' : ''); } catch {} };
$('bDet').onclick = () => setDet($('det').hidden);
try { setDet(localStorage.getItem('otobako-det') === '1'); } catch {}
$('bRndReset').onclick = async () => {
  const p = curP(); if (!p) return;
  p.prog = 'FP'; p.round = 1; await put('playlists', p); renderPl(); updateNp(); toast(t('roundResetDone'));
};
async function nextRound(p) {
  p.round = (p.round || 1) + 1; p.prog = (p.prog || 'FP') === 'FP' ? 'SP' : 'FP';
  await put('playlists', p); logOp(t('op.round', {n: p.round, p: p.prog}));
  toast(t('roundNext', {n: p.round, p: p.prog}));
}
const entryDur = (e, plId) => effDur(tLen(byId(resolve(e, plId))));
function plDur(p, from, to) { let s = 0; for (let i = from; i <= to && i < p.ids.length; i++) s += entryDur(p.ids[i], p.id); return s; }
function entryHtml(e, plId) {
  if (isSk(e)) {
    const s = skById(e.slice(2));
    if (!s) return `<div class="pm"><div class="t">${t('deletedSk')}</div></div>`;
    const pk = skPick(s, progOf(plId)), x = byId(pk.tid);
    return `<div class="pm"><div class="t">${ic('person')} ${esc(s.name)} ${s.club ? `<span class="club">${esc(s.club)}</span>` : ''}</div>
      <div class="sub">${pk.prog ? `<span class="pg ${pk.prog}">${pk.prog}</span>` : `<span class="pg NO">${t('noSong')}</span>`}<em>${x ? esc(x.title) : t('noSongReg')}</em></div></div>`;
  }
  const x = byId(e);
  return `<div class="pm"><div class="t">${esc(x ? x.title : t('deletedSong'))}</div><div class="sub"><em>${x ? esc(catText(x)) : ''}</em></div></div>`;
}
function renderPl() {
  if (drag?.on || ld?.on) return;
  const p = curP();
  $('tPl').textContent = t('playlist') + (p ? `(${p.ids.length})` : '');
  $('plSel').innerHTML = pls.length ? pls.map(x => `<option value="${x.id}">${esc(x.name)}(${x.ids.length})</option>`).join('') : `<option value="">${t('noPl')}</option>`;
  if (curPl) $('plSel').value = curPl;
  const prog = p?.prog || 'FP';
  [...$('progSeg').children].forEach(b => b.classList.toggle('on', b.dataset.p === prog));
  $('rndN').textContent = t('roundN', {n: p?.round || 1});
  if (!p || !p.ids.length) {
    $('plList').innerHTML = `<div class="empty">${p ? t('emptyPl') : t('noPlYet')}</div>`;
    renderCalc(); updNextBar(); return;
  }
  $('upto').max = p.ids.length;
  const ce = cycleEnd(p);
  if (uptoAuto || +$('upto').value > p.ids.length) $('upto').value = ce;
  $('cyVal').textContent = p.cycle && p.cycle < p.ids.length ? p.cycle : t('allN', {n: p.ids.length});
  let cum = 0;
  const playing = ctxPl() === p.id ? qi : -1;
  $('plList').innerHTML = p.ids.map((e, i) => {
    const d = entryDur(e, p.id); cum += d + (i ? gap : 0);
    const raw = byId(resolve(e, p.id))?.dur || 0;
    return `${i === ce && ce < p.ids.length ? `<div class="cycline">${t('cycleLine')}</div>` : ''}<div class="it pi${isSk(e) ? ' isk' : ''}${i === playing ? ' now' : ''}${i >= ce ? ' offc' : ''}" data-i="${i}">
      <span class="hd" title="${t('dragTitle')}">${ic('grip')}</span>
      <span class="num" title="${t('numTitle')}">${i + 1}</span>
      ${entryHtml(e, p.id)}
      <span class="dur">${d ? fmt(d) : '—'}${raw > d + 0.5 ? `<small title="${t('origLen')}">/${fmt(raw)}</small>` : ''}</span>
      <span class="cum" title="${t('cumTitle')}">${t('cum', {d: fmt(cum)})}</span>
      <span class="mini"><button class="up" title="${t('moveUp')}">${ic('up')}</button><button class="dn" title="${t('moveDown')}">${ic('down')}</button><button class="rm" title="${t('removeFromPl')}">${ic('x')}</button></span>
    </div>`;
  }).join('');
  renderCalc(); markUpto(); updNextBar(); marquee();
}
function markUpto() {
  const n = +$('upto').value;
  document.querySelectorAll('#plList .pi').forEach(r => r.classList.toggle('mark', +r.dataset.i === n - 1));
}
function curEndAt() { // 今の曲がどこで終わるか(秒)
  const tr = byId(nowTid()); if (!tr) return au.duration || 0;
  const full = au.duration || tr.dur || 0;
  let end = full - trE(tr);
  if (limit) end = Math.min(end, trS(tr) + limit);
  return end;
}
function renderCalc() {
  const p = curP();
  if (!p || !p.ids.length) { $('cSum').textContent = ''; $('cTot').textContent = '0:00'; $('cNow').textContent = ''; $('cAll').textContent = ''; $('cGap').textContent = ''; return; }
  const n = Math.max(1, Math.min(p.ids.length, +$('upto').value || 1));
  $('cTot').textContent = fmt(plDur(p, 0, n - 1) + gap * (n - 1));
  const inc = [gap ? t('gapN', {g: secTxt(gap)}) : '', limit ? t('limitN', {l: fmt(limit)}) : ''].filter(Boolean);
  $('cGap').textContent = inc.length ? t('including', {x: inc.join('・')}) : '';
  const ce = cycleEnd(p);
  $('cAll').textContent = t('oneRound', {n: ce, d: fmt(plDur(p, 0, ce - 1) + gap * (ce - 1))}) + (ce < p.ids.length ? t('ofAll', {n: p.ids.length}) : '');
  const playing = ctxPl() === p.id && qi >= 0;
  let sum = '';
  if (playing && qi <= n - 1 && !shuffle) {
    const cur = gapT ? 0 : Math.max(0, curEndAt() - au.currentTime);
    const rest = cur + plDur(p, qi + 1, n - 1) + gap * (n - 1 - qi);
    const end = clock(new Date(Date.now() + rest * 1000));
    $('cNow').textContent = t('nowRest', {n, r: fmt(rest), w: au.paused && !gapT ? t('ifPlay') : '', e: end});
    sum = t('sumPlaying', {n, r: `<b>${fmt(rest)}</b>`, e: `<b>${end}</b>`});
  } else if (playing && shuffle) {
    $('cNow').textContent = t('shuffleNoCalc'); sum = t('shuffling');
  } else {
    const tot = plDur(p, 0, n - 1) + gap * (n - 1), end = clock(new Date(Date.now() + tot * 1000));
    $('cNow').textContent = t('fromTop', {e: end, n});
    sum = t('sumIdle', {n, d: `<b>${fmt(tot)}</b>`, e: `<b>${end}</b>`});
  }
  $('cSum').innerHTML = sum + (ce < p.ids.length ? ` <span class="muted">${t('cycleShort', {n: ce})}</span>` : '');
}
$('plList').onclick = async e => {
  if (Date.now() - dragEndedAt < 300) return;
  const row = e.target.closest('.pi'); if (!row) return;
  const p = curP(), i = +row.dataset.i;
  if (e.target.classList.contains('num')) { uptoAuto = false; $('upto').value = i + 1; renderCalc(); markUpto(); return; }
  const btn = e.target.closest('button');
  if (btn) {
    if (guard()) return;
    if (btn.classList.contains('up') && i > 0) [p.ids[i - 1], p.ids[i]] = [p.ids[i], p.ids[i - 1]];
    else if (btn.classList.contains('dn') && i < p.ids.length - 1) [p.ids[i + 1], p.ids[i]] = [p.ids[i], p.ids[i + 1]];
    else if (btn.classList.contains('rm')) p.ids.splice(i, 1);
    else return;
    await put('playlists', p); syncQueue(); renderPl();
  }
};
$('plList').ondblclick = e => {
  const row = e.target.closest('.pi'); if (!row || e.target.closest('button,.hd,.num')) return;
  const p = curP();
  userStart(p.ids.slice(), +row.dataset.i, {type: 'pl', id: p.id});
};

/* ドラッグで並び替え(マウスは行のどこでも、タッチは⠿から) */
let drag = null, dragEndedAt = 0;
const plList = $('plList');
plList.addEventListener('pointerdown', e => {
  if (e.button > 0 || locked()) return;
  const row = e.target.closest('.pi'); if (!row) return;
  if (e.target.closest('button,input')) return;
  const onHandle = !!e.target.closest('.hd');
  if (e.pointerType !== 'mouse' && !onHandle) return;
  drag = {row, sx: e.clientX, sy: e.clientY, id: e.pointerId, on: false, from: +row.dataset.i};
  if (onHandle) e.preventDefault();
});
function beginDrag(e) {
  const d = drag, r = d.row.getBoundingClientRect();
  d.on = true; d.dy = e.clientY - r.top;
  d.ghost = d.row.cloneNode(true);
  d.ghost.classList.add('dghost'); d.ghost.classList.remove('now');
  d.badge = document.createElement('span'); d.badge.className = 'gbadge'; d.ghost.appendChild(d.badge);
  d.ghost.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
  document.body.appendChild(d.ghost);
  d.ph = document.createElement('div');
  d.ph.className = 'ph'; d.ph.style.height = r.height + 'px';
  d.row.before(d.ph); d.row.remove();
  document.body.classList.add('dragging');
  try { plList.setPointerCapture(d.id); } catch {}
  d.scroll = 0;
  const loop = () => { if (!drag?.on) return; if (drag.scroll) { plList.scrollTop += drag.scroll; placePh(drag.lastY); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
function placePh(y) {
  const d = drag; if (!d) return;
  d.ghost.style.top = (y - d.dy) + 'px';
  const rows = [...plList.querySelectorAll('.pi')];
  let before = null;
  for (const r of rows) { const b = r.getBoundingClientRect(); if (y < b.top + b.height / 2) { before = r; break; } }
  if (before) { if (d.ph.nextSibling !== before) plList.insertBefore(d.ph, before); }
  else if (plList.lastElementChild !== d.ph) plList.appendChild(d.ph);
  const to = [...plList.querySelectorAll('.pi,.ph')].indexOf(d.ph) + 1;
  let k = 0; for (const el of plList.querySelectorAll('.pi,.ph')) { k++; const n = el.querySelector('.num'); if (n) n.textContent = k; }
  d.ghost.querySelector('.num').textContent = to;
  d.to = to;
  d.ph.textContent = to - 1 === d.from ? t('dragSame', {n: to}) : t('dragHere', {n: to});
  d.badge.textContent = to - 1 === d.from ? t('dragOrig') : t('dragTo', {n: to});
  const lr = plList.getBoundingClientRect(), edge = 48;
  d.scroll = y < lr.top + edge ? -Math.ceil((lr.top + edge - y) / 4) : y > lr.bottom - edge ? Math.ceil((y - lr.bottom + edge) / 4) : 0;
}
plList.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.on) {
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
    beginDrag(e);
  }
  e.preventDefault();
  drag.lastY = e.clientY; placePh(e.clientY);
});
async function finishDrag(cancel) {
  const d = drag; drag = null;
  if (!d || !d.on) return;
  dragEndedAt = Date.now();
  d.ghost.remove(); document.body.classList.remove('dragging');
  d.ph.replaceWith(d.row);
  const p = curP();
  if (!cancel && p) {
    const old = p.ids.slice();
    p.ids = [...plList.querySelectorAll('.pi')].map(r => old[+r.dataset.i]);
    if (d.to && d.to - 1 !== d.from) toast(t('moved', {a: d.from + 1, b: d.to}));
    await put('playlists', p); syncQueue();
  }
  renderPl();
}
plList.addEventListener('pointerup', e => { if (drag && e.pointerId === drag.id) finishDrag(false); });
plList.addEventListener('pointercancel', () => finishDrag(true));
addEventListener('keydown', e => { if (e.key === 'Escape' && drag?.on) finishDrag(true); });

/* ライブラリ → プレイリストへドラッグで追加(マウスは行をつかむ、タッチは長押ししてから) */
let ld = null, ldEndedAt = 0;
const shown = el => el && el.getClientRects().length > 0 && getComputedStyle(el).display !== 'none';
$('sLib').addEventListener('pointerdown', e => {
  if (e.button > 0 || drag || ld || locked()) return;
  const row = e.target.closest('#libList .lt, #libList .ftile, #skList .skh'); if (!row) return;
  if (e.target.closest('button,input,select,label,textarea,a')) return;
  if (!shown($('sPl')) || !shown($('plList'))) return;
  ld = {row, sx: e.clientX, sy: e.clientY, id: e.pointerId, on: false, touch: e.pointerType !== 'mouse'};
  if (ld.touch) ld.timer = setTimeout(() => {
    if (ld && !ld.on) { ld.armed = true; row.classList.add('lhold'); try { navigator.vibrate?.(15); } catch {} }
  }, 320);
});
function ldEntries(row) {
  if (row.classList.contains('ftile')) {
    const c = row.dataset.cat, ids = visibleTracks().filter(x => catsOf(x).includes(c)).map(x => x.id);
    return {ids, kind: 'song', label: t('quote', {x: catLabel(c)}) + ' ' + t('nSongs', {n: ids.length}), name: catLabel(c)};
  }
  if (row.classList.contains('lt')) {
    const id = row.dataset.id;
    if (sel.has(id) && sel.size > 1) {
      const vis = visibleTracks().map(x => x.id).filter(x => sel.has(x));
      const ids = vis.concat([...sel].filter(x => !vis.includes(x)));
      return {ids, kind: 'song', label: t('nSongs', {n: ids.length}), name: byId(id)?.title || ''};
    }
    return {ids: [id], kind: 'song', label: t('quote', {x: byId(id)?.title || ''}), name: byId(id)?.title || ''};
  }
  const sid = row.closest('.sk').dataset.id, sk = skaters.find(s => s.id === sid);
  if (skSel.has(sid) && skSel.size > 1) {
    const vis = visibleSk().map(s => s.id).filter(x => skSel.has(x));
    const ids = vis.concat([...skSel].filter(x => !vis.includes(x)));
    return {ids: ids.map(x => 's:' + x), kind: 'sk', label: t('nPeople', {n: ids.length}), name: sk?.name || ''};
  }
  return {ids: ['s:' + sid], kind: 'sk', label: t('quote', {x: sk?.name || ''}), name: sk?.name || ''};
}
function ldBegin(e) {
  const d = ld; d.on = true; clearTimeout(d.timer); d.row.classList.remove('lhold');
  Object.assign(d, ldEntries(d.row));
  const g = document.createElement('div'); g.className = 'ldghost';
  g.innerHTML = `<span class="lg-ic">${ic(d.kind === 'sk' ? 'person' : 'note')}</span><span class="lg-t"></span>${d.ids.length > 1 ? `<span class="lg-n">${d.ids.length}</span>` : ''}<span class="gbadge"></span>`;
  g.querySelector('.lg-t').textContent = d.ids.length > 1 ? d.name + ' ' + t('andMore', {n: d.ids.length - 1}) : d.name;
  d.ghost = g; d.badge = g.querySelector('.gbadge'); document.body.appendChild(g);
  d.ph = document.createElement('div'); d.ph.className = 'ph lph';
  document.body.classList.add('dragging', 'ldragging'); $('sPl').classList.add('dropzone');
  try { $('sLib').setPointerCapture(d.id); } catch {}
  d.scroll = 0;
  const loop = () => { if (ld !== d || !d.on) return; if (d.scroll) { plList.scrollTop += d.scroll; ldMove(d.x, d.y); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
function ldMove(x, y) {
  const d = ld; if (!d) return; d.x = x; d.y = y;
  d.ghost.style.transform = `translate(${x + 14}px,${y - (d.touch ? 64 : 18)}px)`;
  const pr = $('sPl').getBoundingClientRect();
  const inside = x >= pr.left && x <= pr.right && y >= pr.top && y <= pr.bottom;
  $('sPl').classList.toggle('dropover', inside); d.ghost.classList.toggle('ok', inside);
  if (!inside) { d.ph.remove(); d.to = -1; d.scroll = 0; d.badge.textContent = t('dropHint'); plList.classList.remove('hasph'); return; }
  const rows = [...plList.querySelectorAll('.pi')];
  let before = null;
  for (const r of rows) { const b = r.getBoundingClientRect(); if (y < b.top + b.height / 2) { before = r; break; } }
  if (before) { const prev = before.previousElementSibling?.classList.contains('cycline') ? before.previousElementSibling : before; if (d.ph.nextSibling !== prev) plList.insertBefore(d.ph, prev); }
  else if (plList.lastElementChild !== d.ph) plList.appendChild(d.ph);
  plList.classList.add('hasph');
  const to = before ? rows.indexOf(before) : rows.length;
  d.to = to;
  d.ph.textContent = t('dropHere', {n: to + 1});
  d.badge.textContent = t('dragTo', {n: to + 1});
  const lr = plList.getBoundingClientRect(), edge = 56;
  d.scroll = y < lr.top + edge && y > lr.top - 80 ? -Math.ceil((lr.top + edge - y) / 4) : y > lr.bottom - edge ? Math.ceil((y - lr.bottom + edge) / 4) : 0;
}
addEventListener('pointermove', e => {
  if (!ld || e.pointerId !== ld.id) return;
  if (!ld.on) {
    const dist = Math.hypot(e.clientX - ld.sx, e.clientY - ld.sy);
    if (ld.touch && !ld.armed) { if (dist > 10) ldCancel(); return; }
    if (dist < 6) return;
    ldBegin(e);
  }
  e.preventDefault(); ldMove(e.clientX, e.clientY);
}, {passive: false});
addEventListener('touchmove', e => { if (ld && (ld.armed || ld.on)) e.preventDefault(); }, {passive: false});
addEventListener('contextmenu', e => { if (ld && ld.touch) e.preventDefault(); });
function ldCancel() {
  const d = ld; ld = null; if (!d) return;
  clearTimeout(d.timer); d.row.classList.remove('lhold');
  if (!d.on) return;
  ldEndedAt = Date.now();
  d.ghost.remove(); d.ph.remove(); plList.classList.remove('hasph');
  document.body.classList.remove('dragging', 'ldragging'); $('sPl').classList.remove('dropzone', 'dropover');
}
async function ldDrop() {
  const d = ld; if (!d) return;
  const to = d.on ? d.to : -1;
  ldCancel();
  if (to == null || to < 0 || !d.ids?.length) return;
  if (!curP()) await newPl(t('plDefault', {n: 1}));
  const p = curP();
  const playingHere = ctx?.type === 'pl' && ctx.id === p.id && qi >= 0;
  p.ids.splice(to, 0, ...d.ids);
  await put('playlists', p);
  if (playingHere) { queue = p.ids.slice(); if (qi >= to) qi += d.ids.length; if (shuffle) makeOrder(); }
  else syncQueue();
  if (d.ids.length > 1) { if (d.kind === 'sk') { skSel.clear(); renderSk(); } else { sel.clear(); renderLib(); } }
  renderPl();
  toast(t('addedAtN', {p: p.name, x: d.label, n: to + 1}));
  const rows = plList.querySelectorAll('.pi');
  for (let i = to; i < to + d.ids.length && i < rows.length; i++) rows[i].classList.add('flash');
  rows[to]?.scrollIntoView({block: 'nearest'});
}
addEventListener('pointerup', e => { if (ld && e.pointerId === ld.id) ldDrop(); });
addEventListener('pointercancel', e => { if (ld && e.pointerId === ld.id) ldCancel(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && ld?.on) ldCancel(); });
addEventListener('pointerdown', () => { if (!ld) ldEndedAt = 0; }, true);
addEventListener('click', e => { if (ldEndedAt && Date.now() - ldEndedAt < 1000) { ldEndedAt = 0; e.stopPropagation(); e.preventDefault(); } }, true);

/* ========== 再生 ========== */
function makeOrder() {
  const lim = ctx?.type === 'pl' ? cycleEnd(pls.find(x => x.id === ctx.id)) : queue.length;
  order = queue.map((_, i) => i).filter(i => i !== qi && i < lim);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
}
function startQueue(ids, i, c) {
  cancelGap();
  queue = ids; ctx = c; if (shuffle) { qi = i; makeOrder(); }
  playAt(i < 0 ? 0 : i);
}
const isPlaying = () => !au.paused && !!curUrl;
function userStart(ids, i, c) { if (isPlaying()) fadeOutThen(() => startQueue(ids, i, c)); else { cdArm = Date.now(); startQueue(ids, i, c); } }
function syncQueue() {
  if (ctx?.type !== 'pl') return;
  const p = pls.find(x => x.id === ctx.id), cur = queue[qi];
  if (!p) { ctx = null; return; }
  const occ = queue.slice(0, qi).filter(x => x === cur).length;
  queue = p.ids.slice();
  let k = -1, seen = 0;
  for (let i = 0; i < queue.length; i++) if (queue[i] === cur) { if (seen === occ) { k = i; break; } seen++; }
  qi = k >= 0 ? k : queue.indexOf(cur);
  if (shuffle) makeOrder();
}
let loadSeq = 0, wantPlay = false, lastPos = 0, recov = 0, fails = 0, endFired = false, limitHit = false;
let busyHold = false, cdT = null, cdArm = 0, cdLeft = 0, pwShown = false, pwT = null;
function setSrc(blob, pos, autoplay) {
  clearTimeout(fadeTimer); clearInterval(fadeTimer); fadingOut = false; fadeCb = null;
  endFired = false; limitHit = false;
  const old = curUrl;
  curUrl = URL.createObjectURL(blob);
  au.src = curUrl;
  if (old) setTimeout(() => URL.revokeObjectURL(old), 1000);
  const tr = byId(nowTid()), start = Math.max(pos || 0, trS(tr));
  if (start > 0) au.addEventListener('loadedmetadata', () => { try { au.currentTime = start; } catch {} }, {once: true});
  applyTrackGain();
  wantPlay = autoplay;
  if (autoplay) playSafe(); else { fadeVal = 1; applyFadeVal(); }
}
function playSafe() {
  initAudio(); actx?.resume?.().catch(() => {});
  wantPlay = true; prepFadeIn();
  au.play().catch(e => { if (e.name === 'NotAllowedError') { wantPlay = false; toast(t('pressPlay')); } else if (e.name !== 'AbortError') logErr('play', e); });
}
function skipBad() {
  logErr('play', 'skip', String(fails + 1));
  if (++fails >= queue.length) { fails = 0; wantPlay = false; au.pause(); toast(t('nothingPlayable')); return; }
  next(false);
}
async function recover(msg) {
  const tid = nowTid(), tr = byId(tid); if (!tr) return;
  if (++recov > 2) { toast(t('cantPlaySkip', {s: tr.title})); skipBad(); return; }
  const seq = loadSeq;
  const f = await getOne('files', tr.id).catch(() => null);
  if (seq !== loadSeq) return;
  if (!f) { toast(t('noDataSkip', {s: tr.title})); skipBad(); return; }
  setSrc(f.blob, lastPos, wantPlay);
  if (msg) toast(msg);
}
au.onerror = () => {
  if (!curUrl || !au.error) return;
  logErr('play', 'media error ' + au.error.code);
  if (au.error.code === 4 && lastPos === 0) { toast(t('badFormat', {s: byId(nowTid())?.title || ''})); skipBad(); return; }
  recover(t('recovered'));
};
au.onplaying = () => { fails = 0; hidePlayWarn(); if (pendingFadeIn) { pendingFadeIn = false; ramp(1, S.fadeInSec); } };
let lastT = -1, stuck = 0;
setInterval(() => {
  if (wantPlay && !au.paused && !au.ended && curUrl) {
    if (au.currentTime === lastT) { if (++stuck >= 6) { stuck = 0; recover(t('stuckRecovered')); } }
    else stuck = 0;
    lastT = au.currentTime;
  } else stuck = 0;
}, 1000);
function updateNp() {
  const e = qi >= 0 ? queue[qi] : null;
  const pl = ctxPl(), p = pls.find(x => x.id === pl);
  if (e == null) { $('bNpEd').hidden = true; $('npT').textContent = t('noTrack'); $('npS').textContent = t('npHint'); return; }
  const tid = resolve(e, pl), tr = byId(tid);
  $('bNpEd').hidden = !tr;
  const pos = `${p ? esc(p.name) : t('library')}・${qi + 1}/${queue.length}`;
  const wait = gapT ? `<span class="pg NO">${t('nextIn', {g: secTxt(gap)})}</span>` : '';
  if (isSk(e)) {
    const s = skById(e.slice(2)), pk = skPick(s, progOf(pl));
    $('npT').innerHTML = `${esc(s?.name || '')} ${s?.club ? `<span class="club">${esc(s.club)}</span>` : ''}`;
    $('npS').innerHTML = `${wait}${pk.prog ? `<span class="pg ${pk.prog}">${pk.prog}</span>` : ''}<em>${tr ? esc(tr.title) : t('noSong')} ・ ${pos}</em>`;
    document.title = `${s?.name || ''} ${pk.prog || ''} - ${t('appName')}`;
  } else {
    $('npT').textContent = tr ? tr.title : '';
    $('npS').innerHTML = `${wait}<em>${tr ? esc(catText(tr)) : ''} ・ ${pos}</em>`;
    document.title = `${tr ? tr.title : ''} - ${t('appName')}`;
  }
  updNextBar(); marquee();
}
$('bNpEd').onclick = () => {
  const tid = nowTid(), tr = byId(tid); if (!tr) return;
  const holder = isSk(queue[qi]) ? $('npS').querySelector('em') : $('npT');
  inlineEdit(holder, tr.title, v => renameTrack(tid, v));
};

/* 読み上げ(試験版) */
function speakName(s, prog) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t(prog === 'SP' ? 'sayShort' : 'sayFree', {n: s.name}));
      u.lang = {ja: 'ja-JP', en: 'en-US', ko: 'ko-KR', zht: 'zh-TW', zhs: 'zh-CN'}[L]; u.rate = 0.95;
      const vs = speechSynthesis.getVoices(), v = vs.find(x => x.lang === u.lang) || vs.find(x => x.lang?.toLowerCase().startsWith(u.lang.slice(0, 2)));
      if (v) u.voice = v;
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
      setTimeout(fin, 7000);
    } catch { fin(); }
  });
}
async function playAt(i, autoplay = true) {
  if (i < 0 || i >= queue.length) return;
  cancelGap(); cancelCd(true);
  qi = i; lastPos = 0; recov = 0;
  const seq = ++loadSeq;
  const e = queue[i], tid = resolve(e, ctxPl()), tr = byId(tid);
  if (!tr) {
    const s = isSk(e) ? skById(e.slice(2)) : null;
    toast(s ? t('skNoSongSkip', {n: s.name}) : t('songMissingSkip'));
    updateNp(); skipBad(); return;
  }
  if (needsConv(tr)) { toast(t('cv.cantPlay', {s: tr.title, k: convExt(tr)}), 4500); updateNp(); skipBad(); return; }
  const f = await getOne('files', tr.id).catch(() => null);
  if (seq !== loadSeq) return;
  if (!f) { toast(t('noDataSkip', {s: tr.title})); skipBad(); return; }
  const sk = isSk(e) ? skById(e.slice(2)) : null;
  const say = autoplay && S.speak && sk;
  const arm = autoplay && S.cdOn && cdArm && Date.now() - cdArm < 4000; cdArm = 0;
  const speakThenPlay = () => { busyHold = true; speakName(sk, skPick(sk, progOf(ctxPl())).prog).then(() => { busyHold = false; if (seq === loadSeq && wantPlay) playSafe(); }); };
  if (arm) { setSrc(f.blob, 0, false); startCountdown(() => { if (seq !== loadSeq) return; if (say) speakThenPlay(); else playSafe(); }); }
  else { setSrc(f.blob, 0, autoplay && !say); if (say) { wantPlay = true; speakThenPlay(); } }
  updateNp();
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({title: sk ? `${sk.name}(${skPick(sk, progOf(ctxPl())).prog})` : tr.title, artist: sk ? tr.title : catText(tr), album: t('appName')});
  }
  put('kv', {queue, qi, ctx}, 'last').catch(() => {});
  renderLib(); renderPl(); if (libView === 'sk') renderSk();
}
async function next(auto, play = true) {
  cancelGap();
  if (!queue.length) return;
  if (auto && repeat === 2) { try { au.currentTime = trS(byId(nowTid())); } catch {} endFired = false; limitHit = false; if (play) playSafe(); return; }
  const p = ctx?.type === 'pl' ? pls.find(x => x.id === ctx.id) : null;
  if (shuffle) {
    while (order.length && order[0] >= cycleEnd(p)) order.shift();
    if (!order.length) {
      if (p) await nextRound(p);
      if (repeat !== 1 && auto) { stopEnd(); return; }
      makeOrder();
    }
    playAt(order.shift(), play); return;
  }
  const end = p && qi < cycleEnd(p) ? cycleEnd(p) : queue.length;
  if (qi + 1 < end) { playAt(qi + 1, play); return; }
  if (p) await nextRound(p);
  if (repeat === 1 || !auto) playAt(0, play);
  else stopEnd();
}
function prev() {
  cancelGap();
  if (!queue.length) return;
  const tr = byId(nowTid());
  if (au.currentTime > trS(tr) + 3) {
    au.currentTime = trS(tr); endFired = false; limitHit = false;
    if (!au.paused) { prepFadeIn(); if (pendingFadeIn) { pendingFadeIn = false; ramp(1, S.fadeInSec); } }
    else { fadeVal = 1; applyFadeVal(); }
    return;
  }
  playAt(qi > 0 ? qi - 1 : queue.length - 1, !au.paused || wantPlay);
}
const goNext = () => { logOp(t('op.next')); if (isPlaying()) fadeOutThen(() => next(false)); else next(false); };
const goPrev = () => { logOp(t('op.prev')); if (isPlaying()) fadeOutThen(prev); else prev(); };
function stopEnd() {
  wantPlay = false; au.pause();
  toast(t('endReached'));
  playAt(0, false);
}
function cancelGap() { if (gapT) { clearTimeout(gapT); gapT = null; updateNp(); } }
function toggle() {
  if (cdT) { cancelCd(); return; }
  if (gapT) { next(true); return; }
  if (!au.src) {
    const p = curP();
    cdArm = Date.now();
    if (p && p.ids.length) startQueue(p.ids.slice(), 0, {type: 'pl', id: p.id});
    else if (tracks.length) startQueue(visibleTracks().map(x => x.id), 0, {type: 'lib'});
    return;
  }
  if (au.error) { wantPlay = true; recover(''); return; }
  if (au.paused) {
    const atStart = endFired || au.currentTime <= trS(byId(nowTid())) + 0.5;
    if (endFired) { endFired = false; limitHit = false; try { au.currentTime = trS(byId(nowTid())); } catch {} }
    hidePlayWarn(); logOp(t('op.play'));
    if (S.cdOn && atStart) { wantPlay = true; startCountdown(playSafe); } else playSafe();
  }
  else { wantPlay = false; logOp(t('op.pause')); if (fadingOut) { clearTimeout(fadeTimer); clearInterval(fadeTimer); fadingOut = false; fadeCb = null; } au.pause(); fadeVal = 1; applyFadeVal(); } // 一時停止はフェードせずすぐ止める
}
$('bPP').onclick = toggle;
$('bNext').onclick = goNext;
$('bPrev').onclick = goPrev;
$('bShuf').onclick = () => { shuffle = !shuffle; $('bShuf').classList.toggle('on', shuffle); if (shuffle) makeOrder(); renderCalc(); updNextBar(); put('kv', shuffle, 'shuffle'); };
const setRep = () => { $('bRep').innerHTML = ic(repeat === 2 ? 'repeat1' : 'repeat'); $('bRep').classList.toggle('on', repeat > 0); $('bRep').title = t('rep' + repeat); };
$('bRep').onclick = () => { repeat = (repeat + 1) % 3; setRep(); toast(t('rep' + repeat)); put('kv', repeat, 'repeat'); updNextBar(); };
function onEnded() {
  if (flushFade()) return;
  cancelGap(); endFired = true;
  fadeVal = 1; applyFadeVal();
  if (!S.autoNext && repeat !== 2) { next(true, false).then(() => { if (au.paused) toast(t('readyNext')); }); return; }
  if (gap <= 0) { next(true); return; }
  gapT = setTimeout(() => { gapT = null; next(true); }, gap * 1000);
  updateNp(); renderCalc();
}
au.onended = () => { if (!endFired) onEnded(); };
function endNow() { au.pause(); onEnded(); }
au.onplay = () => { $('bPP').innerHTML = ic('pause'); renderCalc(); };
au.onpause = () => { $('bPP').innerHTML = ic('play'); renderCalc(); watchPause(); };
let seeking = false;
au.ontimeupdate = () => {
  if (!au.paused && !endFired && curUrl && !fadingOut) {
    const tr = byId(nowTid());
    if (limit && !limitHit && au.currentTime >= trS(tr) + limit) { limitHit = true; fadeOutThen(endNow); }
    else if (trE(tr) && au.duration && au.currentTime >= au.duration - trE(tr)) { endFired = true; endNow(); }
  }
  if (au.currentTime > 0 && !au.seeking) lastPos = au.currentTime;
  $('tCur').textContent = fmt(au.currentTime);
  $('tDur').textContent = fmt(au.duration);
  if (!seeking && au.duration) { $('seek').value = au.currentTime / au.duration * 1000; fill($('seek')); }
};
setInterval(() => { if (!au.paused) renderCalc(); }, 1000);
$('seek').oninput = () => { seeking = true; fill($('seek')); $('tCur').textContent = fmt($('seek').value / 1000 * (au.duration || 0)); };
$('seek').onchange = () => { if (au.duration) au.currentTime = $('seek').value / 1000 * au.duration; limitHit = false; endFired = false; seeking = false; renderCalc(); };
$('vol').oninput = () => { fill($('vol')); applyFadeVal(); put('kv', master(), 'vol'); };
const setGap = g => { gap = Math.max(0, Math.min(30, Math.round(g * 2) / 2)); $('gVal').textContent = secTxt(gap); put('kv', gap, 'gap'); renderPl(); };
const limTxt = l => l ? fmt(l) : t('off');
const setLimit = l => { limit = l; $('lVal').textContent = limTxt(limit); put('kv', limit, 'limit'); limitHit = false; renderPl(); };
$('lMinus').onclick = () => setLimit(LIMITS[Math.max(0, LIMITS.indexOf(limit) - 1)] ?? 0);
$('lPlus').onclick = () => setLimit(LIMITS[Math.min(LIMITS.length - 1, LIMITS.indexOf(limit) + 1)]);
$('gMinus').onclick = () => setGap(gap - 0.5);
$('gPlus').onclick = () => setGap(gap + 0.5);
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler('play', toggle); ms.setActionHandler('pause', toggle);
  ms.setActionHandler('nexttrack', goNext); ms.setActionHandler('previoustrack', goPrev);
}

/* ========== 再生前のカウントダウン(設定でオンのときだけ。手動で再生を始めたときに限る) ========== */
function startCountdown(then) {
  cancelCd(true);
  cdLeft = S.cdSec; wantPlay = true; busyHold = true; fadeVal = 1; applyFadeVal();
  const box = $('cd'); box.hidden = false; box.textContent = t('cd.msg', {n: cdLeft});
  $('bPP').innerHTML = ic('pause'); logOp(t('op.cd', {n: S.cdSec}));
  cdT = setInterval(() => {
    cdLeft--;
    if (cdLeft <= 0) { cancelCd(true); then(); } else box.textContent = t('cd.msg', {n: cdLeft});
  }, 1000);
}
function cancelCd(done) {
  if (!cdT) return;
  clearInterval(cdT); cdT = null; $('cd').hidden = true; busyHold = false;
  if (!done) { wantPlay = false; $('bPP').innerHTML = ic('play'); logOp(t('op.cdCancel')); toast(t('cd.cancelled')); }
}
/* ========== 緊急停止(すぐ止める。フェードなし) ========== */
function emergencyStop() {
  wantPlay = false; cancelCd(true); cancelGap(); busyHold = false;
  clearTimeout(fadeTimer); clearInterval(fadeTimer); fadingOut = false; fadeCb = null; pendingFadeIn = false;
  try { au.pause(); } catch {}
  fadeVal = 1; applyFadeVal(); hidePlayWarn();
  try { speechSynthesis?.cancel?.(); } catch {}
  logOp(t('op.stop')); toast(t('prac.stopped'));
}
/* ========== 再生が思わず止まったときの見張り(出力先の切断・他アプリの割り込みなど) ========== */
function showPlayWarn(msg) {
  pwShown = true; const el = $('playWarn'); if (!el) return;
  el.hidden = false; $('pwMsg').textContent = msg || t('pw.paused');
}
function hidePlayWarn() { pwShown = false; const el = $('playWarn'); if (el) el.hidden = true; }
function watchPause() {
  clearTimeout(pwT);
  pwT = setTimeout(() => {
    if (wantPlay && au.paused && !au.ended && !endFired && !gapT && !cdT && !busyHold && curUrl && !fadingOut && !au.seeking && !au.error) {
      logErr('play', 'unexpected pause'); showPlayWarn();
    }
  }, 1100);
}
function resumeFromWarn() { hidePlayWarn(); wantPlay = true; playSafe(); }
$('pwGo').onclick = resumeFromWarn; $('pwX').onclick = hidePlayWarn;
try {
  navigator.mediaDevices?.addEventListener?.('devicechange', () => {
    logErr('play', 'devicechange');
    if (wantPlay || isPlaying()) { toast(t('pw.dev'), 3500); watchPause(); }
    if (pwShown) setTimeout(() => { if (wantPlay && au.paused) playSafe(); }, 1200);
  });
} catch {}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (wantPlay) { actx?.resume?.().catch(() => {}); watchPause(); }
});
addEventListener('pageshow', () => { if (wantPlay) watchPause(); });

/* 次の人の表示 */
function peekNext() {
  if (!queue.length || qi < 0) return null;
  const p = ctx?.type === 'pl' ? pls.find(x => x.id === ctx.id) : null;
  let prog = p?.prog || 'FP';
  if (repeat === 2) return {e: queue[qi], prog, wrap: false};
  let i, wrap = false;
  if (shuffle) { i = order.find(x => x < queue.length && (!p || x < cycleEnd(p))); if (i == null) { if (repeat !== 1) return null; wrap = true; i = 0; } }
  else {
    const end = p && qi < cycleEnd(p) ? cycleEnd(p) : queue.length;
    if (qi + 1 < end) i = qi + 1; else { i = 0; wrap = true; }
  }
  if (wrap && p) prog = prog === 'FP' ? 'SP' : 'FP';
  return {e: queue[i], prog, wrap, round: (p?.round || 1) + (wrap ? 1 : 0)};
}
function updNextBar() {
  const bar = $('nextBar');
  if (!S.nextBig || qi < 0) { bar.hidden = true; return; }
  const n = peekNext(); if (!n) { bar.hidden = true; return; }
  bar.hidden = false;
  let main = '', sub = '';
  if (isSk(n.e)) {
    const s = skById(n.e.slice(2)), pk = skPick(s, n.prog), tr = byId(pk.tid);
    main = `${ic('person')}<b>${esc(s?.name || '')}</b>${s?.club ? `<span class="club">${esc(s.club)}</span>` : ''}`;
    sub = `${pk.prog ? `<span class="pg ${pk.prog}">${pk.prog}</span>` : ''}<em>${tr ? esc(tr.title) : t('noSong')}</em>`;
  } else {
    const tr = byId(n.e);
    main = `${ic('note')}<b>${esc(tr?.title || '')}</b>`; sub = `<em>${tr ? esc(catText(tr)) : ''}</em>`;
  }
  const lab = gapT ? t('nextSoon') : t('nextLabel');
  bar.innerHTML = `<span class="nlab">${lab}${ic('right')}</span><span class="nmain">${main}</span><span class="nsub">${sub}</span>${n.wrap && ctxPl() ? `<span class="nr">${t('roundN', {n: n.round})}</span>` : ''}${!S.autoNext ? `<span class="nr">${t('manualStart')}</span>` : ''}`;
  marquee();
}

/* ========== 見切れた文字を流して表示 ========== */
const MQ_SEL = '#libList .tt .t, #skList .skn, #skList .skp em, #skList .sks .t, #plList .pm .t, #plList .pm .sub em, #npT, #npS em, #nextBar .nmain b, #nextBar .nsub em';
const MQ_AUTO = '#npT, #npS em, #nextBar .nmain b, #nextBar .nsub em';
let mqT = null;
function marquee() {
  cancelAnimationFrame(mqT);
  mqT = requestAnimationFrame(() => {
    for (const el of document.querySelectorAll(MQ_SEL)) {
      const old = el.firstElementChild;
      if (old && old.classList.contains('mq') && el.childElementCount === 1) { old.replaceWith(...old.childNodes); }
      el.classList.remove('mqon');
      if (!S.marquee || el.closest('.dghost')) continue;
      const over = el.scrollWidth - el.clientWidth;
      if (over <= 3) continue;
      const w = document.createElement('span'); w.className = 'mq';
      if (!el.matches(MQ_AUTO) && !el.closest('.now')) w.classList.add('hov');
      w.append(...el.childNodes); el.appendChild(w); el.classList.add('mqon');
      w.style.setProperty('--mqd', `-${over + 6}px`);
      w.style.setProperty('--mqt', `${Math.max(5, over / 28 + 3).toFixed(1)}s`);
    }
  });
}
addEventListener('resize', marquee);

/* ========== 時計 ========== */
const LOCALE = {ja: 'ja-JP', en: 'en-US', ko: 'ko-KR', zht: 'zh-TW', zhs: 'zh-CN'};
function tickClock() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  $('clkT').innerHTML = `${p(d.getHours())}:${p(d.getMinutes())}<i>:${p(d.getSeconds())}</i>`;
  try { $('clkD').textContent = d.toLocaleDateString(LOCALE[L] || 'ja-JP', {month: 'numeric', day: 'numeric', weekday: 'short'}); } catch { $('clkD').textContent = ''; }
  setTimeout(tickClock, 1000 - d.getMilliseconds() + 5); // 秒の切り替わりぴったりに更新
}
tickClock();

/* ========== 練習運営モード(貸切練習など、複数のスタッフで使う画面) ========== */
let pracOn = false, pracT0 = 0, pracEl = null, pracChip = null, pracTick = null, prSnap = null;
const PRAC_KEY = 'otobaco-prac', SES_KEY = 'otobaco-sessions';
const locked = () => pracOn && S.pracLock;
function guard() { if (locked()) { toast(t('prac.locked')); return true; } return false; }
const readSessions = () => { try { return JSON.parse(localStorage.getItem(SES_KEY) || '[]'); } catch { return []; } };
function entryView(e, prog) {
  if (isSk(e)) {
    const sk = skById(e.slice(2)), pk = skPick(sk, prog), tr = byId(pk.tid);
    return {name: sk?.name || t('deletedSk'), club: sk?.club || '', pg: pk.prog, sub: tr ? tr.title : t('noSong')};
  }
  const x = byId(e); return {name: x ? x.title : t('deletedSong'), club: '', pg: '', sub: x ? catText(x) : ''};
}
const pad2 = n => String(n).padStart(2, '0');
function openPrac() {
  if (pracOn) { showPrac(); return; }
  const p = curP(); if (!p || !p.ids.length) return toast(t('prac.needPl'));
  closeSettings(); closeTut();
  pracOn = true; pracT0 = Date.now(); prSnap = null;
  try { localStorage.setItem(PRAC_KEY, JSON.stringify({t0: pracT0})); } catch {}
  logOp(t('op.pracStart', {p: p.name})); buildPrac();
}
function buildPrac() {
  pracEl = document.createElement('div'); pracEl.className = 'prac-back'; pracEl.id = 'prac';
  pracEl.innerHTML = `<div class="prac" role="dialog" aria-label="${t('prac.title')}">
    <div class="pr-top">
      <div class="pr-clk" id="prClk"></div>
      <div class="pr-end"><span>${t('prac.endAt')}</span><b id="prEnd">--:--</b><small id="prRest"></small></div>
      <div class="pr-el"><span>${t('prac.elapsed')}</span><b id="prEl">0:00</b></div>
      <div class="pr-acts"><button class="ghost" id="prMin">${t('prac.min2')}</button><button class="danger" id="prExit">${t('prac.exit')}</button></div>
    </div>
    <div class="pr-warn" id="prWarn" hidden></div>
    <div class="pr-info" id="prInfo"></div>
    <div class="pr-now"><div class="pr-lab">${t('prac.now')}</div><div class="pr-name" id="prName"></div><div class="pr-sub" id="prSub"></div>
      <div class="pr-bar"><i><i id="prBar"></i></i><span id="prTime">0:00 / 0:00</span></div><div class="pr-cd" id="prCd" hidden></div></div>
    <div class="pr-next"><div class="pr-lab">${t('prac.next')}</div><div class="pr-nname" id="prNName"></div><div class="pr-sub" id="prNSub"></div></div>
    <div class="pr-ctl">
      <button id="prPrev" class="pr-b">${ic('prev')}<span>${t('prac.prev')}</span></button>
      <button id="prPP" class="pr-b big pri"></button>
      <button id="prNextB" class="pr-b">${ic('next')}<span>${t('prac.nextB')}</span></button>
      <button id="prStop" class="pr-b stop">${ic('stop')}<span>${t('prac.stop')}</span></button>
    </div>
    <div class="pr-row"><span class="seg" id="prProg"><button data-p="FP">FP</button><button data-p="SP">SP</button></span>
      <button id="prUndo" class="ghost">${t('prac.undo')}</button>
      <details class="pr-log"><summary>${t('prac.log')}</summary><ol id="prLog"></ol></details></div>
  </div>`;
  document.body.appendChild(pracEl);
  pracChip = document.createElement('button'); pracChip.className = 'pracchip'; pracChip.id = 'pracChip'; pracChip.hidden = true;
  pracChip.innerHTML = `${ic('prac')}<span>${t('prac.chip')}</span>`; pracChip.onclick = showPrac;
  document.body.appendChild(pracChip);
  pracEl.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'prPP') toggle();
    else if (b.id === 'prNextB') tapConfirm(b, () => { snap(); goNext(); });
    else if (b.id === 'prPrev') tapConfirm(b, () => { snap(); goPrev(); });
    else if (b.id === 'prStop') emergencyStop();
    else if (b.id === 'prUndo') undoNav();
    else if (b.id === 'prMin') hidePrac();
    else if (b.id === 'prExit') pracEnd();
    else if (b.closest('#prProg')) { if (b.dataset.p !== (curP()?.prog || 'FP')) tapConfirm(b, () => { snap(); setProg(b.dataset.p); }); }
    prRender();
  };
  prRenderLog = () => {
    const ol = pracEl?.querySelector('#prLog'); if (!ol) return;
    ol.innerHTML = opsLog.slice(-30).reverse().map(o => { const d = new Date(o.t); return `<li><b>${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}</b> ${esc(o.x)}</li>`; }).join('');
  };
  prRenderLog(); prRender();
  clearInterval(pracTick); pracTick = setInterval(prRender, 400);
}
function tapConfirm(btn, fn) {
  if (!S.pracConfirm) return fn();
  const lab = btn.querySelector('span') || btn;
  if (btn.dataset.arm) { clearTimeout(+btn.dataset.arm); delete btn.dataset.arm; btn.classList.remove('arm'); lab.textContent = btn.dataset.lab; fn(); return; }
  btn.dataset.lab = lab.textContent; btn.classList.add('arm'); lab.textContent = t('prac.again');
  btn.dataset.arm = String(setTimeout(() => { delete btn.dataset.arm; btn.classList.remove('arm'); lab.textContent = btn.dataset.lab; }, 3000));
}
function snap() { const p = curP(); prSnap = {pl: ctxPl(), qi, prog: p?.prog, round: p?.round}; }
async function undoNav() {
  const sn = prSnap; if (!sn) return toast(t('prac.noUndo'));
  const p = pls.find(x => x.id === sn.pl) || curP(); if (!p) return;
  p.prog = sn.prog || 'FP'; p.round = sn.round || 1; await put('playlists', p);
  if (ctx?.type === 'pl' && ctx.id === p.id && sn.qi >= 0 && sn.qi < queue.length) { cancelGap(); playAt(sn.qi, false); }
  renderPl(); updateNp(); logOp(t('op.undo')); prSnap = null; toast(t('prac.undone'));
}
function prRender() {
  if (!pracEl) return;
  const q = id => pracEl.querySelector('#' + id);
  const p = curP(), pl = ctxPl(), e = qi >= 0 ? queue[qi] : null;
  const d = new Date();
  q('prClk').textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  q('prEl').textContent = fmt((Date.now() - pracT0) / 1000);
  let endTxt = '--:--', rest = '';
  if (p && p.ids.length && !shuffle) {
    const ce = cycleEnd(p);
    if (pl === p.id && qi >= 0) {
      const cur = gapT ? 0 : Math.max(0, curEndAt() - au.currentTime), r = cur + plDur(p, qi + 1, ce - 1) + gap * Math.max(0, ce - 1 - qi);
      endTxt = clock(new Date(Date.now() + r * 1000)); rest = t('prac.rest', {r: fmt(r)});
    } else { const tot = plDur(p, 0, ce - 1) + gap * Math.max(0, ce - 1); endTxt = clock(new Date(Date.now() + tot * 1000)); rest = t('prac.total', {r: fmt(tot)}); }
  } else if (shuffle) rest = t('shuffling');
  q('prEnd').textContent = endTxt; q('prRest').textContent = rest;
  // 状態の一覧(スタッフ交代のときの確認用)
  const prog = p?.prog || 'FP', ce = p ? cycleEnd(p) : 0;
  q('prInfo').innerHTML = p ? `<span class="pc">${esc(p.name)}</span><span class="pc">${t('roundN', {n: p.round || 1})}</span><span class="pg ${prog}">${prog}</span>`
    + `<span class="pc">${t('prac.cycle', {n: ce, m: p.ids.length})}</span><span class="pc">${t('prac.gap', {g: secTxt(gap)})}</span>`
    + `<span class="pc">${S.autoNext ? t('prac.autoOn') : t('prac.autoOff')}</span>${limit ? `<span class="pc">${t('limitN', {l: fmt(limit)})}</span>` : ''}${shuffle ? `<span class="pc">${t('prac.shuffleOn')}</span>` : ''}` : '';
  [...q('prProg').children].forEach(b => b.classList.toggle('on', b.dataset.p === prog));
  const now = e != null ? entryView(e, progOf(pl)) : null;
  q('prName').innerHTML = now ? `${esc(now.name)}${now.club ? ` <span class="club">${esc(now.club)}</span>` : ''}` : t('prac.notYet');
  q('prSub').innerHTML = now ? `${now.pg ? `<span class="pg ${now.pg}">${now.pg}</span>` : ''}<em>${esc(now.sub)}</em>` : t('prac.pressPlay');
  q('prBar').style.width = au.duration ? Math.min(100, au.currentTime / au.duration * 100) + '%' : '0';
  q('prTime').textContent = `${fmt(au.currentTime)} / ${fmt(au.duration)}`;
  let n = peekNext(); if (!n && qi < 0 && p?.ids.length) n = {e: p.ids[0], prog: p.prog || 'FP'};
  const nv = n ? entryView(n.e, n.prog) : null;
  q('prNName').innerHTML = nv ? `${esc(nv.name)}${nv.club ? ` <span class="club">${esc(nv.club)}</span>` : ''}${n.wrap ? `<span class="pc">${t('roundN', {n: n.round})}</span>` : ''}` : '—';
  q('prNSub').innerHTML = nv ? `${nv.pg ? `<span class="pg ${nv.pg}">${nv.pg}</span>` : ''}<em>${esc(nv.sub)}</em>` : '';
  const playing = !!cdT || !au.paused;
  q('prPP').innerHTML = `${ic(playing ? 'pause' : 'play')}<span>${cdT ? t('prac.cancelCd') : playing ? t('prac.pause') : t('prac.play')}</span>`;
  const cd = q('prCd'); cd.hidden = !cdT; if (cdT) cd.textContent = cdLeft;
  const w = q('prWarn'); w.hidden = !pwShown; if (pwShown) w.innerHTML = `${esc($('pwMsg').textContent)} <button class="pri" id="prResume">${t('pw.resume')}</button>`;
}
document.addEventListener('click', e => { if (e.target.closest?.('#prResume')) resumeFromWarn(); });
function hidePrac() { if (pracEl) pracEl.style.display = 'none'; if (pracChip) pracChip.hidden = false; }
function showPrac() { if (pracEl) { pracEl.style.display = ''; prRender(); } if (pracChip) pracChip.hidden = true; }
function pracEnd() {
  if (!confirm(t('prac.endQ'))) return;
  const ses = readSessions(); ses.push({t0: pracT0, t1: Date.now(), ops: opsLog.filter(o => o.t >= pracT0).length});
  try { localStorage.setItem(SES_KEY, JSON.stringify(ses.slice(-20))); localStorage.removeItem(PRAC_KEY); } catch {}
  logOp(t('op.pracEnd'));
  pracOn = false; clearInterval(pracTick); pracEl?.remove(); pracChip?.remove(); pracEl = pracChip = null; prRenderLog = null;
  toast(t('prac.ended', {m: Math.round((Date.now() - pracT0) / 60000)}), 3500);
}
function restorePrac() {
  try { const r = JSON.parse(localStorage.getItem(PRAC_KEY) || 'null'); if (r?.t0) { pracOn = true; pracT0 = r.t0; buildPrac(); } } catch {}
}
$('bPrac').onclick = () => openPrac();
$('bPrac2').onclick = () => openPrac();

/* ========== キーボード ========== */
const comboOf = e => (e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + e.code;
const keyLabel = c => c.split('+').map(x => ({ArrowRight: '→', ArrowLeft: '←', ArrowUp: '↑', ArrowDown: '↓', Space: 'Space'})[x] || x.replace(/^Key/, '').replace(/^Digit/, '')).join(' + ');
const ACTIONS = {
  play: toggle, next: goNext, prev: goPrev,
  fwd: () => { if (au.src) au.currentTime = Math.min((au.duration || 0) - 0.2, au.currentTime + S.seekSec); },
  back: () => { if (au.src) au.currentTime = Math.max(0, au.currentTime - S.seekSec); },
  volUp: () => { $('vol').value = Math.min(1, master() + 0.05); $('vol').oninput(); },
  volDown: () => { $('vol').value = Math.max(0, master() - 0.05); $('vol').oninput(); },
  prog: () => { const p = curP(); if (p) setProg((p.prog || 'FP') === 'FP' ? 'SP' : 'FP'); },
  stop: () => emergencyStop()
};
let keyCap = null;
addEventListener('keydown', e => {
  if (keyCap) {
    e.preventDefault(); e.stopPropagation();
    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(e.code)) return;
    if (e.code !== 'Escape') {
      const c = comboOf(e);
      for (const k in S.keys) if (S.keys[k] === c) S.keys[k] = '';
      S.keys[keyCap] = c; saveS();
    }
    keyCap = null; renderSetBody(); return;
  }
  if (setEl && !setEl.hidden) return;
  if (tutEl && !tutEl.hidden) return;
  if (document.querySelector('.obl-back')) return;
  if (e.target.closest('input,select,textarea')) return;
  const c = comboOf(e);
  const a = Object.keys(S.keys).find(k => S.keys[k] === c);
  if (a) { e.preventDefault(); ACTIONS[a](); }
}, true);

/* ========== 設定画面 ========== */
const ACCENTS = {blue: ['#007aff', '#0a84ff'], indigo: ['#5856d6', '#5e5ce6'], purple: ['#af52de', '#bf5af2'], pink: ['#ff2d55', '#ff375f'], red: ['#ff3b30', '#ff453a'], orange: ['#ff9500', '#ff9f0a'], green: ['#34c759', '#30d158'], teal: ['#30b0c7', '#40c8e0']};
const EQ_PRESETS = {flat: [0, 0, 0, 0, 0], bass: [6, 3, 0, 0, 1], vocal: [-2, 0, 3, 4, 2], rink: [-3, -2, 0, 2, 3], small: [4, 2, 0, 1, 2]};
const SET = [
  {id: 'play', icon: 'play', items: [
    {k: 'autoNext', type: 'sw'},
    {k: 'fadeIn', type: 'sw', num: {k: 'fadeInSec', min: 0.5, max: 5, step: 0.5}},
    {k: 'fadeOut', type: 'sw', num: {k: 'fadeOutSec', min: 0.5, max: 5, step: 0.5}},
    {k: 'seekSec', type: 'seg', opts: [5, 10, 15]},
    {k: 'cdOn', type: 'sw', extra: 'cd'}]},
  {id: 'tracks', icon: 'note', items: [{k: 'smartSort', type: 'sw'}, {k: 'trackVol', type: 'sw'}, {k: 'silence', type: 'sw', extra: 'scan'}, {k: 'convQ', type: 'seg', opts: ['hi', 'lo'], extra: 'conv'}]},
  {id: 'sound', icon: 'eq', items: [{k: 'eqOn', type: 'sw', extra: 'eq'}]},
  {id: 'skate', icon: 'skate', items: [{k: 'nextBig', type: 'sw'}, {k: 'yomiOn', type: 'sw'}, {k: 'speak', type: 'sw', beta: true, extra: 'speakTest'}]},
  {id: 'prac', icon: 'prac', items: [{k: 'pracLock', type: 'sw'}, {k: 'pracConfirm', type: 'sw'}, {type: 'prac'}]},
  {id: 'display', icon: 'eye', items: [
    {k: 'skin', type: 'seg', opts: ['win', 'ios']},
    {k: 'mode', type: 'seg', opts: ['auto', 'light', 'dark']},
    {k: 'accent', type: 'color'},
    {k: 'fs', type: 'seg', opts: ['s', 'm', 'l', 'xl']},
    {k: 'den', type: 'seg', opts: ['compact', 'normal', 'comfy']},
    {k: 'btn', type: 'seg', opts: ['l', 's']},
    {k: 'libShow', type: 'seg', opts: ['both', 'pl']},
    {k: 'catView', type: 'seg', opts: ['list', 'icon']},
    {k: 'catIcon', type: 'seg', opts: ['s', 'm', 'l']},
    {k: 'clock', type: 'sw'},
    {k: 'marquee', type: 'sw'}]},
  {id: 'keys', icon: 'key', items: [{type: 'keys'}]},
  {id: 'lang', icon: 'globe', items: [{k: 'lang', type: 'seg', opts: ['ja', 'en', 'ko', 'zht', 'zhs']}]},
  {id: 'backup', icon: 'backup', items: [{type: 'backup'}, {k: 'bkAuto', type: 'sw'}, {k: 'bkRemind', type: 'seg', opts: [0, 7, 14, 30]}]},
  {id: 'diag', icon: 'shield', items: [{type: 'diag'}]},
  {id: 'about', icon: 'info', items: [{type: 'about'}, {k: 'updMode', type: 'seg', opts: ['ask', 'auto']}]}
];
let setEl = null, setCat = 'play';
function openSettings(cat) {
  closePop();
  if (!setEl) {
    setEl = document.createElement('div'); setEl.className = 'set-back';
    setEl.innerHTML = `<div class="set" role="dialog" aria-modal="true" aria-labelledby="setT">
      <div class="set-h"><span class="set-ic">${ic('gear')}</span><h3 id="setT"></h3><button class="ic ghost" id="setX">${ic('x')}</button></div>
      <div class="set-m"><nav class="set-nav" id="setNav"></nav><div class="set-b" id="setB"></div></div></div>`;
    document.body.appendChild(setEl);
    setEl.onclick = e => { if (e.target === setEl) closeSettings(); };
    setEl.querySelector('#setX').onclick = closeSettings;
    setEl.querySelector('#setNav').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { setCat = b.dataset.c; renderSettings(); } };
    setEl.querySelector('#setB').addEventListener('click', onSetClick);
    setEl.querySelector('#setB').addEventListener('input', onSetInput);
    setEl.addEventListener('keydown', e => { if (e.key === 'Escape' && !keyCap) closeSettings(); });
  }
  if (cat) setCat = cat;
  setEl.hidden = false; renderSettings();
}
function closeSettings() { if (setEl) { setEl.hidden = true; keyCap = null; } }
function renderSettings() {
  setEl.querySelector('#setT').textContent = t('settings');
  setEl.querySelector('#setX').setAttribute('aria-label', t('close'));
  setEl.querySelector('#setNav').innerHTML = SET.map(c => `<button data-c="${c.id}" class="${c.id === setCat ? 'on' : ''}">${ic(c.icon)}<span>${t('cat.' + c.id)}</span></button>`).join('');
  renderSetBody();
}
function swHtml(k) { return `<button class="sw${S[k] ? ' on' : ''}" data-sw="${k}" role="switch" aria-checked="${!!S[k]}"><i></i></button>`; }
function segHtml(k, opts) { return `<span class="seg set-seg">${opts.map(v => `<button data-seg="${k}" data-v="${v}" class="${String(S[k]) === String(v) ? 'on' : ''}">${esc(t('opt.' + k + '.' + v))}</button>`).join('')}</span>`; }
function renderSetBody() {
  if (!setEl) return;
  const c = SET.find(x => x.id === setCat);
  const rows = c.items.map(it => {
    if (it.type === 'keys') {
      return `<p class="set-d">${t('keysDesc')}</p>` + Object.keys(KEY_DEF).map(a => `<div class="set-r"><div class="set-l"><b>${t('act.' + a)}</b></div><div class="set-c"><kbd class="${keyCap === a ? 'cap' : ''}">${keyCap === a ? t('pressKey') : (S.keys[a] ? esc(keyLabel(S.keys[a])) : t('unset'))}</kbd><button data-key="${a}">${t('change')}</button></div></div>`).join('') +
        `<div class="set-r end"><button data-act="keysReset">${t('resetDefault')}</button></div>`;
    }
    if (it.type === 'backup') {
      return `<div class="set-r"><div class="set-l"><b>${t('bk.exp')}</b><span class="set-d">${t('bk.exp.d')}</span><span class="set-d bksum">${t('bk.sum2', {a: tracks.length, b: skaters.length, c: pls.length, d: bkMB(tracks.reduce((x, y) => x + (y.size || 0), 0))})}</span><span class="set-d bklast">${esc(bkLastText())}</span></div>
          <div class="set-c"><button class="pri" data-act="bkSave">${ic('backup')}${t('bk.save')}</button>${bkCanShare() ? `<button data-act="bkShare">${ic('share')}${t('bk.share')}</button>` : ''}</div></div>
        <div class="set-r"><div class="set-l"><b>${t('bk.imp')}</b><span class="set-d">${t('bk.imp.d')}</span></div>
          <div class="set-c"><button data-act="bkPick">${ic('folder')}${t('bk.pick')}</button><button data-act="bkCheck">${ic('shield')}${t('bk.check')}</button></div></div>
        <div class="bkprog" id="bkProgW" hidden><i class="bkbar"><i id="bkBar"></i></i><button data-act="bkCancel">${t('bk.cancel')}</button></div>
        <p class="bkmsg" id="bkMsg" aria-live="polite"></p>
        <p class="set-d bktip">${t('bk.tip')}</p>`;
    }
    if (it.type === 'prac') {
      const ses = readSessions();
      return `<div class="set-r"><div class="set-l"><b>${t('prac.start')}</b><span class="set-d">${t('prac.start.d')}</span></div><div class="set-c"><button class="pri" data-act="pracOpen">${ic('prac')}${pracOn ? t('prac.show') : t('prac.go')}</button></div></div>`
        + (ses.length ? `<div class="set-r"><div class="set-l"><b>${t('prac.hist')}</b><ul class="sheet-ul">${ses.slice(-5).reverse().map(x => `<li>${esc(new Date(x.t0).toLocaleString(L === 'ja' ? 'ja-JP' : undefined))} — ${t('prac.min', {n: Math.round((x.t1 - x.t0) / 60000)})} / ${t('prac.ops', {n: x.ops})}</li>`).join('')}</ul></div></div>` : '');
    }
    if (it.type === 'diag') return `<div id="diagBody" class="diag"><p class="set-d">${t('diag.loading')}</p></div>`;
    if (it.type === 'about') {
      return `<div class="set-r"><div class="set-l"><b>${t('appName')}</b><span class="set-d">${t('version')} ${VERSION}</span></div></div>
        <div class="set-r"><div class="set-l"><b>${t('tutorial')}</b><span class="set-d">${t('tutorialD')}</span></div><div class="set-c"><button data-act="tut">${t('open')}</button></div></div>
        <div class="set-r"><div class="set-l"><b>${t('storage')}</b><span class="set-d">${esc($('store').textContent)}</span></div></div>`;
    }
    const k = it.k;
    let ctl = '';
    if (it.type === 'sw') ctl = swHtml(k);
    if (it.type === 'seg') ctl = segHtml(k, it.opts);
    if (it.type === 'color') ctl = `<span class="swatches">${Object.entries(ACCENTS).map(([n, [a, b]]) => `<button class="swc${S.accent === n ? ' on' : ''}" data-acc="${n}" style="--c:${a};--c2:${b}" title="${t('opt.accent.' + n)}" ${S.skin !== 'ios' ? 'disabled' : ''}></button>`).join('')}</span>`;
    let more = '';
    if (it.num && S[k]) more = `<div class="set-sub"><span>${t('set.' + it.num.k)}</span><span class="stpw"><button class="stp" data-num="${it.num.k}" data-d="-${it.num.step}" data-min="${it.num.min}" data-max="${it.num.max}">−</button><b>${secTxt(S[it.num.k])}</b><button class="stp" data-num="${it.num.k}" data-d="${it.num.step}" data-min="${it.num.min}" data-max="${it.num.max}">+</button></span></div>`;
    if (it.extra === 'cd' && S.cdOn) more = `<div class="set-sub"><span>${t('set.cdSec')}</span>${segHtml('cdSec', [3, 5, 10])}</div>`;
    if (it.extra === 'conv') more = `<div class="set-sub ffinfo" id="ffInfo"></div>`;
    if (it.extra === 'scan' && S.silence) more = `<div class="set-sub"><span id="scanInfo"></span><button data-act="scan">${t('scanNow')}</button></div>`;
    if (it.extra === 'speakTest' && S.speak) more = `<div class="set-sub"><span class="muted">${t('speakNote')}</span><button data-act="speakTest">${t('speakTest')}</button></div>`;
    if (it.extra === 'eq') more = `<div class="eq${S.eqOn ? '' : ' off'}">${EQF.map(([f], i) => `<label><b>${S.eq[i] > 0 ? '+' : ''}${S.eq[i]}</b><input type="range" min="-12" max="12" step="1" value="${S.eq[i]}" data-eq="${i}" ${S.eqOn ? '' : 'disabled'}><span>${f >= 1000 ? f / 1000 + 'k' : f}Hz</span></label>`).join('')}</div>
      <div class="set-sub"><span>${t('presets')}</span><span class="row">${Object.keys(EQ_PRESETS).map(p => `<button data-eqp="${p}" ${S.eqOn ? '' : 'disabled'}>${t('eqp.' + p)}</button>`).join('')}</span></div>`;
    return `<div class="set-r${it.beta ? ' beta' : ''}"><div class="set-l"><b>${it.beta ? `<span class="betab">${t('beta')}</span>` : ''}${t('set.' + k)}</b><span class="set-d">${t('set.' + k + '.d')}</span></div><div class="set-c">${ctl}</div>${more}</div>`;
  }).join('');
  setEl.querySelector('#setB').innerHTML = `<h4>${ic(c.icon)}${t('cat.' + c.id)}</h4>${rows}`;
  setEl.querySelectorAll('#setB input[type=range]').forEach(fill);
  updScanInfo();
  if (typeof updConvUI === 'function') updConvUI();
  if (c.id === 'diag') { diagBusy = false; diagFill(); }
}
function setVal(k, v) {
  S[k] = v; saveS();
  if (['skin', 'mode', 'accent', 'fs', 'den', 'btn', 'libShow', 'clock'].includes(k)) { applyLook(); if (k === 'libShow') document.documentElement.classList.remove('libopen'), placeStatus(); }
  if (k === 'lang') { L = v; applyI18n(); netChip(); setRep(); $('gVal').textContent = secTxt(gap); $('lVal').textContent = limTxt(limit); renderAll(); updateNp(); storage(); renderSettings(); return; }
  if (k === 'eqOn') applyEq();
  if (k === 'trackVol') { applyTrackGain(); renderLib(); }
  if (k === 'smartSort') { sortTracks(); renderAll(); renderPl(); }
  if (k === 'yomiOn' || k === 'catView' || k === 'catIcon') { libOpenCat = null; renderAll(); }
  if (k === 'silence') { renderAll(); if (v) scanSilence(); }
  if (k === 'nextBig') updNextBar();
  if (k === 'marquee') marquee();
  if (k === 'autoNext') updNextBar();
  if (k === 'speak' && v && 'speechSynthesis' in window) speechSynthesis.getVoices();
  renderSetBody();
}
function onSetClick(e) {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.sw) return setVal(b.dataset.sw, !S[b.dataset.sw]);
  if (b.dataset.seg) { const v = b.dataset.v; return setVal(b.dataset.seg, isNaN(+v) ? v : +v); }
  if (b.dataset.acc) return setVal('accent', b.dataset.acc);
  if (b.dataset.num) { const k = b.dataset.num; return setVal(k, Math.max(+b.dataset.min, Math.min(+b.dataset.max, Math.round((S[k] + +b.dataset.d) * 2) / 2))); }
  if (b.dataset.key) { keyCap = b.dataset.key; renderSetBody(); return; }
  if (b.dataset.eqp) { S.eq = EQ_PRESETS[b.dataset.eqp].slice(); saveS(); applyEq(); renderSetBody(); return; }
  const a = b.dataset.act;
  if (a === 'keysReset') { S.keys = {...KEY_DEF}; saveS(); renderSetBody(); }
  if (a === 'tut') { closeSettings(); openTut(0); }
  if (a === 'scan') { scanSilence(true); }
  if (a === 'ffPrep') ffPrepare();
  if (a === 'convAll') convert(tracks.filter(needsConv).map(x => x.id));
  if (a === 'bkSave') bkExport(false);
  if (a === 'bkShare') bkExport(true);
  if (a === 'bkPick') { bkMode = 'restore'; $('fBk').click(); }
  if (a === 'bkCheck') { bkMode = 'check'; $('fBk').click(); }
  if (a === 'bkCancel') bkStop = true;
  if (a === 'speakTest') speakName({name: t('ex.skA')}, 'FP');
  if (a === 'pracOpen') { closeSettings(); openPrac(); }
  if (a?.startsWith('diag') || a === 'cacheRebuild') diagAct(a);
}
function onSetInput(e) {
  const r = e.target; if (r.dataset.eq == null) return;
  S.eq[+r.dataset.eq] = +r.value; saveS(); applyEq(); fill(r);
  r.parentElement.querySelector('b').textContent = (+r.value > 0 ? '+' : '') + r.value;
}
$('bSet').onclick = () => openSettings();
$('bSet2').onclick = () => openSettings();

/* ========== 診断(技術者が原因を調べるための画面) ========== */
const PRE_FILES = ['./', './index.html', './app.js', './i18n.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './otobako-link.js', './code.html', './otobaco-optical.js'];
const CACHE_NAME = 'otobaco-' + VERSION;
async function cacheStatus() {
  try {
    if (!(await caches.has(CACHE_NAME))) return {ok: false, miss: ['(cache)']};
    const c = await caches.open(CACHE_NAME), miss = [];
    for (const f of PRE_FILES) if (!(await c.match(f, {ignoreSearch: true}))) miss.push(f);
    return {ok: !miss.length, miss};
  } catch { return {ok: false, miss: ['?']}; }
}
async function diagInfo() {
  const d = {app: 'Otobaco', version: VERSION, schema: SCHEMA, time: new Date().toISOString(), ua: navigator.userAgent, lang: L, online: navigator.onLine, secure: self.isSecureContext, practice: pracOn};
  const l = await storageLevel();
  d.storage = l ? {usageMB: Math.round(l.usage / 1e6), quotaMB: Math.round(l.quota / 1e6), freeMB: Math.round(l.free / 1e6), low: l.low} : null;
  try { d.persisted = await navigator.storage.persisted(); } catch { d.persisted = null; }
  d.db = {name: DB_NAME, version: DB_VER, open: !!db};
  try { const r = await checkIntegrity(); d.integrity = {ok: r.ok, tracks: r.tracks, files: r.files, skaters: r.skaters, playlists: r.playlists, noFile: r.noFile.length, orphan: r.orphan.length, badSkRef: r.badSkRef, badPlRef: r.badPlRef}; }
  catch (e) { d.integrity = {ok: false, error: scrub(e?.message || e)}; }
  const sw = {supported: 'serviceWorker' in navigator, controller: !!navigator.serviceWorker?.controller};
  try { const reg = await navigator.serviceWorker?.getRegistration?.(); sw.active = reg?.active?.state || null; sw.waiting = !!reg?.waiting; } catch {}
  d.sw = sw;
  try { d.caches = await caches.keys(); } catch { d.caches = []; }
  d.offlineReady = await cacheStatus();
  d.converter = ffState;
  const a = {ctx: actx?.state || 'none', outputs: null};
  try { a.outputs = (await navigator.mediaDevices.enumerateDevices()).filter(x => x.kind === 'audiooutput').length; } catch {}
  d.audio = a;
  let lb = 0; try { lb = +localStorage.getItem(LASTBK) || 0; } catch {}
  d.lastBackup = lb ? new Date(lb).toISOString() : null;
  d.errors = readLog().slice(-20);
  return d;
}
let diagBusy = false;
async function diagFill() {
  const el = document.getElementById('diagBody'); if (!el || diagBusy) return;
  diagBusy = true;
  try {
    const d = await diagInfo();
    if (!document.getElementById('diagBody')) return;
    const row = (k, v, bad) => `<div class="dg-r${bad ? ' bad' : ''}"><span>${esc(k)}</span><b>${esc(v)}</b></div>`;
    const I = d.integrity, st = d.storage;
    el.innerHTML = `<div class="dg-grid">
      ${row(t('diag.ver'), `${VERSION}(${t('diag.schema')} ${SCHEMA})`)}
      ${row(t('diag.browser'), d.ua.replace(/^Mozilla\/5\.0 /, '').slice(0, 90))}
      ${row(t('diag.storage'), st ? t('diag.storageV', {u: st.usageMB, q: st.quotaMB, f: st.freeMB}) + (st.low ? ' ' + t('store.lowShort') : '') : '—', st?.low)}
      ${row(t('diag.persist'), d.persisted == null ? '—' : d.persisted ? t('diag.yes') : t('diag.no'), d.persisted === false)}
      ${row(t('diag.db'), `${d.db.name} v${d.db.version} / ${d.db.open ? t('diag.open') : t('diag.closed')}`)}
      ${row(t('diag.counts'), `${t('songs')} ${I.tracks ?? '?'} / ${t('skaters')} ${I.skaters ?? '?'} / ${t('playlist')} ${I.playlists ?? '?'}`)}
      ${row(t('diag.integ'), I.ok ? t('diag.ok') : t('diag.integBad', {a: I.noFile || 0, b: I.orphan || 0, c: (I.badSkRef || 0) + (I.badPlRef || 0)}), !I.ok)}
      ${row(t('diag.sw'), d.sw.supported ? (d.sw.controller ? t('diag.swOn') : t('diag.swOff')) : t('diag.swNo'), d.sw.supported && !d.sw.controller)}
      ${row(t('diag.offline'), d.offlineReady.ok ? t('diag.ok') : t('diag.offlineBad', {x: d.offlineReady.miss.join(', ')}), !d.offlineReady.ok && d.sw.controller)}
      ${row(t('diag.audio'), `${d.audio.ctx}${d.audio.outputs != null ? ' / ' + t('diag.outputs', {n: d.audio.outputs}) : ''}`)}
      ${row(t('diag.lastbk'), bkLastText())}
      ${row(t('diag.conv'), d.converter)}</div>
      <h4>${t('diag.errors')}</h4>
      ${d.errors.length ? `<ul class="dg-log">${d.errors.slice().reverse().map(x => `<li><b>${esc(x.a)}</b> <span>${esc(new Date(x.t).toLocaleString())}</span><br>${esc(x.m)}${x.i ? ' (' + esc(x.i) + ')' : ''}</li>`).join('')}</ul>` : `<p class="set-d">${t('diag.noErr')}</p>`}
      <div class="row dg-btns"><button data-act="diagRun">${t('diag.rerun')}</button>${I.ok ? '' : `<button class="pri" data-act="diagRepair">${t('diag.repair')}</button>`}
        <button data-act="diagExport">${t('diag.export')}</button><button data-act="diagClear">${t('diag.clear')}</button><button data-act="cacheRebuild">${t('diag.rebuild')}</button></div>
      <p class="set-d">${t('diag.privacy')}</p><p class="bkmsg" id="diagMsg" aria-live="polite"></p>`;
  } catch (e) { el.innerHTML = `<p class="bkmsg err">${esc(e?.message || e)}</p>`; }
  finally { diagBusy = false; }
}
function downloadText(name, text, type = 'application/json') {
  const u = URL.createObjectURL(new Blob([text], {type})), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
}
async function diagAct(a) {
  const msg = m => { const el = document.getElementById('diagMsg'); if (el) el.textContent = m; };
  if (a === 'diagRun') { diagBusy = false; return diagFill(); }
  if (a === 'diagExport') { downloadText(`otobaco-diag-${bkStamp()}.json`, JSON.stringify(await diagInfo(), null, 2)); return msg(t('diag.exported')); }
  if (a === 'diagClear') { try { localStorage.removeItem(LOG_KEY); } catch {} return diagFill(); }
  if (a === 'diagRepair') {
    if (guard()) return;
    if (!confirm(t('diag.repairQ'))) return;
    try { const r = await repairData(); renderAll(); msg(t('diag.repaired', {a: r.orphans, b: r.sk, c: r.pl})); diagBusy = false; setTimeout(diagFill, 1200); } catch (e) { msg(String(e?.message || e)); }
    return;
  }
  if (a === 'cacheRebuild') {
    if (!navigator.onLine) return msg(t('diag.needNet'));
    if (!confirm(t('diag.rebuildQ'))) return;
    try { for (const k of await caches.keys()) if (k.startsWith('otobaco-')) await caches.delete(k); const reg = await navigator.serviceWorker?.getRegistration?.(); await reg?.update?.(); } catch (e) { logErr('sw', e); }
    location.reload();
  }
}

/* ========== バックアップと復元 ========== */
// ファイルの形: "OTBK" + 見出しの長さ(4バイト) + 見出し(JSON) + 音声ファイルを順につなげたもの
// fmt:2 では、音声ごとに指紋(h)を入れ、復元の前にファイルが壊れていないか確かめる
const BK_MAGIC = 'OTBK', BK_EXT = '.otobako', BK_FMT = 2;
let bkFile = null, bkBusy = false, bkStop = false, bkMode = 'restore';
const bkMB = x => x >= 1e9 ? (x / 1e9).toFixed(2) + 'GB' : x >= 1e6 ? (x / 1e6).toFixed(1) + 'MB' : Math.max(1, Math.round(x / 1e3)) + 'KB';
const kvAll = () => tx('kv', 'readonly', st => { const out = []; st.openCursor().onsuccess = e => { const c = e.target.result; if (c) { out.push([c.key, c.value]); c.continue(); } }; return out; });
const bkCanShare = () => { try { return !!navigator.canShare?.({files: [new File(['x'], 'a' + BK_EXT, {type: 'application/octet-stream'})]}); } catch { return false; } };
function bkStamp(d = new Date()) { const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`; }
function bkSet(msg, err) { const el = document.getElementById('bkMsg'); if (el) { el.textContent = msg || ''; el.classList.toggle('err', !!err); } }
function bkProg(msg, p) {
  bkSet(msg);
  const w = document.getElementById('bkProgW'), bar = document.getElementById('bkBar');
  if (w) w.hidden = p == null; if (bar && p != null) bar.style.width = Math.round(Math.min(1, p) * 100) + '%';
}
const LASTBK = 'otobaco-lastbk';
const bkMarkDone = () => { try { localStorage.setItem(LASTBK, String(Date.now())); } catch {} };
function bkLastText() {
  let v = 0; try { v = +localStorage.getItem(LASTBK) || 0; } catch {}
  if (!v) return t('bk.never');
  const d = Math.floor((Date.now() - v) / 86400000);
  return t('bk.last', {d: new Date(v).toLocaleString(L === 'ja' ? 'ja-JP' : undefined), n: d});
}
async function bkMake(onProg) {
  const files = await getAll('files'), kv = await kvAll();
  const ls = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('otobako-')) ls[k] = localStorage.getItem(k); } } catch {}
  const hmap = new Map(tracks.map(x => [x.id, x.hash]));
  let off = 0, i = 0; const parts = [], fl = [];
  for (const f of files) {
    if (!f?.blob) continue;
    onProg?.(++i, files.length);
    const h = hmap.get(f.id) || await hashBlob(f.blob);
    fl.push({id: f.id, off, size: f.blob.size, type: f.blob.type || '', name: f.blob.name || '', h});
    parts.push(f.blob); off += f.blob.size;
  }
  const head = {app: 'otobako', fmt: BK_FMT, schema: SCHEMA, ver: VERSION, date: new Date().toISOString(),
    tracks: await getAll('tracks'), playlists: await getAll('playlists'), skaters: await getAll('skaters'), kv, ls, files: fl, total: off};
  const hb = new TextEncoder().encode(JSON.stringify(head));
  const pre = new Uint8Array(8); pre.set(new TextEncoder().encode(BK_MAGIC)); new DataView(pre.buffer).setUint32(4, hb.length, true);
  return new File([pre, hb, ...parts], `otobaco-backup-${bkStamp()}${BK_EXT}`, {type: 'application/octet-stream'});
}
async function bkExport(share) {
  if (bkBusy) return;
  if (!tracks.length && !skaters.length && !pls.length) return bkSet(t('bk.empty'), true);
  bkBusy = true; bkSet(t('bk.making'));
  try {
    if (!bkFile) bkFile = await bkMake((i, n) => bkProg(t('bk.making') + ` ${i}/${n}`, i / n));
    bkProg('', null);
    if (share) {
      try { await navigator.share({files: [bkFile], title: bkFile.name}); bkMarkDone(); bkSet(t('bk.sent', {f: bkFile.name})); }
      catch (e) { if (e?.name !== 'AbortError') { bkDownload(bkFile); bkMarkDone(); bkSet(t('bk.shareNo'), true); } else bkSet(''); }
    } else { bkDownload(bkFile); bkMarkDone(); bkSet(t('bk.saved', {f: bkFile.name, d: bkMB(bkFile.size)})); }
  } catch (e) { logErr('save', e, 'backup'); bkProg('', null); bkSet(t('bk.fail', {e: e?.message || e}), true); }
  bkBusy = false;
  setTimeout(() => { bkFile = null; }, 120000);
}
function bkDownload(f) {
  const u = URL.createObjectURL(f), a = document.createElement('a');
  a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60000);
}
async function bkReadHead(file) {
  if (file.size < 8) throw 0;
  const pre = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (new TextDecoder().decode(pre.slice(0, 4)) !== BK_MAGIC) throw 0;
  const n = new DataView(pre.buffer).getUint32(4, true);
  if (n <= 0 || 8 + n > file.size) throw 0;
  const head = JSON.parse(new TextDecoder().decode(await file.slice(8, 8 + n).arrayBuffer()));
  if (head.app !== 'otobako' || !Array.isArray(head.tracks) || !Array.isArray(head.files)) throw 0;
  if ((head.fmt || 1) > BK_FMT) throw 'new';
  if (8 + n + (head.total || 0) > file.size) throw 0;
  head.base = 8 + n;
  return head;
}
// バックアップファイルが壊れていないか確かめる(書き込みはしない)。deep=音声の指紋まで照らし合わせる
async function bkVerify(file, opt = {}) {
  const head = await bkReadHead(file);
  const problems = [], warns = [], ids = new Set(); let sum = 0;
  for (const f of head.files) {
    if (!f || typeof f.id !== 'string' || !(f.size >= 0) || !(f.off >= 0) || f.off + f.size > (head.total || 0)) { problems.push(t('bk.v.layout')); break; }
    if (ids.has(f.id)) { problems.push(t('bk.v.dup')); break; }
    ids.add(f.id); sum += f.size;
  }
  if (!problems.length && sum !== (head.total || 0)) problems.push(t('bk.v.total'));
  for (const k of ['playlists', 'skaters']) if (head[k] != null && !Array.isArray(head[k])) problems.push(t('bk.v.layout'));
  if (head.kv != null && !Array.isArray(head.kv)) problems.push(t('bk.v.layout'));
  const noFile = head.tracks.filter(x => !ids.has(x.id)).length;
  if (noFile) warns.push(t('bk.v.noFile', {n: noFile}));
  if (!problems.length && opt.deep) {
    let i = 0, bad = 0;
    for (const f of head.files) {
      if (opt.stop?.()) throw 'stop';
      opt.onProgress?.(++i, head.files.length);
      if (!f.h) continue;
      const h2 = await hashBlob(file.slice(head.base + f.off, head.base + f.off + f.size));
      if (h2.startsWith('f:') === String(f.h).startsWith('f:') && h2 !== f.h) bad++;
      if (i % 4 === 0) await new Promise(r => setTimeout(r, 0));
    }
    if (bad) problems.push(t('bk.v.hash', {n: bad}));
  }
  return {head, problems, warns};
}
async function bkCheckOnly(file) {
  if (bkBusy || !file) return;
  bkBusy = true; bkStop = false;
  try {
    const v = await bkVerify(file, {deep: true, onProgress: (i, n) => bkProg(t('bk.verifying', {n: i, m: n}), i / n), stop: () => bkStop});
    bkProg('', null);
    if (v.problems.length) bkSet(t('bk.invalid', {x: v.problems.join(' / ')}), true);
    else bkSet(t('bk.valid', {a: v.head.tracks.length, b: v.head.skaters?.length || 0, c: v.head.playlists?.length || 0}) + (v.warns.length ? ' ' + v.warns.join(' ') : ''));
  } catch (e) { bkProg('', null); bkSet(e === 'stop' ? t('bk.cancelled') : t(e === 'new' ? 'bk.newer' : 'bk.bad'), true); }
  bkBusy = false;
}
async function bkRestore(file) {
  if (guard()) return;
  if (bkBusy || !file) return;
  bkBusy = true; bkStop = false;
  try { await bkRestoreCore(file); } finally { bkBusy = false; }
}
async function bkRestoreCore(file) {
  try {
    // 1) ファイル全体を先に検査する(まだ今のデータには触らない)
    let v;
    try { v = await bkVerify(file, {deep: true, onProgress: (i, n) => bkProg(t('bk.verifying', {n: i, m: n}), i / n), stop: () => bkStop}); }
    catch (e) { bkProg('', null); return bkSet(e === 'stop' ? t('bk.cancelled') : t(e === 'new' ? 'bk.newer' : 'bk.bad'), true); }
    bkProg('', null);
    if (v.problems.length) return bkSet(t('bk.invalid', {x: v.problems.join(' / ')}), true);
    const head = v.head, d = new Date(head.date);
    const q = t('bk.confirm2', {date: isNaN(d) ? '?' : d.toLocaleString(L === 'ja' ? 'ja-JP' : undefined), a: head.tracks.length, b: head.skaters?.length || 0, c: head.playlists?.length || 0,
      A: tracks.length, B: skaters.length, C: pls.length}) + (S.bkAuto && (tracks.length || skaters.length || pls.length) ? '\n\n' + t('bk.autoNote') : '') + (v.warns.length ? '\n\n' + v.warns.join('\n') : '');
    if (!confirm(q)) return bkSet('');
    const l = await storageLevel();
    if (l && l.free < (head.total || 0) * 1.1 && !confirm(t('bk.space', {d: bkMB(head.total || 0)}))) return bkSet('');
    // 2) 今のデータを、念のためファイルに保存する
    if (S.bkAuto && (tracks.length || skaters.length || pls.length)) {
      try { bkProg(t('bk.autoMaking'), 0); const f = await bkMake((i, n) => bkProg(t('bk.autoMaking') + ` ${i}/${n}`, i / n)); bkDownload(f); bkMarkDone(); }
      catch (e) { logErr('save', e, 'prebackup'); bkProg('', null); if (!confirm(t('bk.autoFail'))) return bkSet(''); }
    }
    // 3) 全部を1回で書き換える。途中で失敗したら、今のデータはそのまま残る
    wantPlay = false; try { au.pause(); } catch {}
    bkProg(t('bk.writing'), null); bkSet(t('bk.writing'));
    const stores = Object.keys(STORES);
    const recs = head.files.map(f => ({id: f.id, blob: new File([file.slice(head.base + f.off, head.base + f.off + f.size, f.type)], f.name || f.id, {type: f.type})}));
    const trs = head.tracks.map(x => normTrack({...x}));
    const before = {t: tracks.length, s: skaters.length, p: pls.length};
    try {
      await txm(stores, 'readwrite', (ts, fs, ps, ss, kv) => {
        ts.clear(); fs.clear(); ps.clear(); ss.clear(); kv.clear();
        trs.forEach(x => ts.put(x)); recs.forEach(x => fs.put(x));
        (head.playlists || []).forEach(x => ps.put(x)); (head.skaters || []).forEach(x => ss.put(x));
        (head.kv || []).forEach(([k, val]) => kv.put(val, k));
      });
    } catch (e) {
      logErr('save', e, 'restore'); bkBusy = false; bkProg('', null);
      return bkSet(t('bk.failSafe', {e: e?.name === 'QuotaExceededError' ? t('imp.quota') : (e?.message || e)}), true);
    }
    // 4) 書けたか数えて確かめる
    const chk = await checkIntegrity();
    try {
      for (const k of Object.keys(localStorage)) if (k.startsWith('otobako-')) localStorage.removeItem(k);
      for (const [k, val] of Object.entries(head.ls || {})) localStorage.setItem(k, val);
      localStorage.setItem('otobako-tut', '1');
    } catch {}
    bkProg('', null);
    const same = chk.tracks === trs.length && chk.files === recs.length && chk.skaters === (head.skaters || []).length && chk.playlists === (head.playlists || []).length;
    bkSet(t(same ? 'bk.done2' : 'bk.doneDiff', {a: before.t, b: chk.tracks, c: before.s, d: chk.skaters, e: before.p, f: chk.playlists}) + (chk.noFile.length ? ' ' + t('bk.v.noFile', {n: chk.noFile.length}) : ''), !same);
    logErr('save', 'restored', `${chk.tracks}/${chk.files}`);
    setTimeout(() => location.reload(), 2200);
  } catch (e) { logErr('save', e, 'restore'); bkProg('', null); bkSet(t('bk.failSafe', {e: e?.message || e}), true); bkBusy = false; }
}
$('fBk').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (bkMode === 'check') bkCheckOnly(f); else bkRestore(f); };

/* ========== 変換(WMA・AIFF → MP3)========== */
// 変換部品(ffmpeg.wasm)はアプリに同梱。ネットにつながっているときに端末へ取り込んで保存し、以後はオフラインで使う
const FF_VER = '0.12.10', FF_CACHE = 'otobako-ff';
const FF_FILES = ['ffworker.js', 'ffmpeg-1.wasm', 'ffmpeg-2.wasm'];
const FF_SIZE = 32345000;
const CONV_EXT = /\.(wma|aiff?)$/i;
const needsConv = tr => !!tr && CONV_EXT.test(tr.file || '') && !tr.conv;
const convExt = tr => ((tr.file || '').match(/\.([^.]+)$/)?.[1] || '').toUpperCase();
const ffUrl = f => new URL(f + '?v=' + FF_VER, location.href).href;
let ffState = 'none', ffGot = 0, ffPrepP = null, ffWorker = null, ffReadyP = null;
let cvQueue = [], cvBusy = false, cvStop = false, cvCur = null, cvDone = 0, cvTotal = 0, cvFail = [], cvRej = null, cvCancelled = 0, cvBefore = 0, cvAfter = 0;
async function ffHas() {
  try { const c = await caches.open(FF_CACHE); return (await Promise.all(FF_FILES.map(f => c.match(ffUrl(f))))).every(Boolean); } catch { return false; }
}
function ffPrepare() {
  if (ffPrepP) return ffPrepP;
  ffPrepP = (async () => {
    if (await ffHas()) { ffState = 'ready'; updConvUI(); return true; }
    if (!('caches' in self)) { ffState = 'error'; updConvUI(); return false; }
    if (!navigator.onLine) { ffState = 'none'; updConvUI(); return false; }
    ffState = 'loading'; ffGot = 0; updConvUI();
    try {
      const c = await caches.open(FF_CACHE);
      for (const f of FF_FILES) {
        if (await c.match(ffUrl(f))) { ffGot += f.endsWith('.js') ? 113000 : FF_SIZE / 2; updConvUI(); continue; }
        const res = await fetch(ffUrl(f), {cache: 'no-store'});
        if (!res.ok) throw new Error(res.status);
        // 少しずつ読んで進み具合を出す
        const rd = res.body.getReader(), parts = [];
        for (;;) { const {done, value} = await rd.read(); if (done) break; parts.push(value); ffGot += value.length; updConvUI(); }
        const blob = new Blob(parts, {type: f.endsWith('.js') ? 'text/javascript' : 'application/wasm'});
        if (blob.size < (f.endsWith('.js') ? 50000 : 10000000)) throw new Error('size');
        await c.put(ffUrl(f), new Response(blob, {headers: {'Content-Type': blob.type, 'Content-Length': String(blob.size)}}));
      }
      // 古い版の部品は消す
      for (const k of await c.keys()) if (!k.url.includes('v=' + FF_VER)) await c.delete(k);
      ffState = 'ready'; updConvUI(); return true;
    } catch (e) { ffState = 'error'; updConvUI(); return false; }
    finally { ffPrepP = null; }
  })();
  return ffPrepP;
}
async function ffStart() {
  if (ffReadyP) return ffReadyP;
  ffReadyP = (async () => {
    const c = await caches.open(FF_CACHE);
    const [js, w1, w2] = await Promise.all(FF_FILES.map(f => c.match(ffUrl(f)).then(r => r ? r.blob() : Promise.reject(new Error('nofile')))));
    const wasm = await new Blob([w1, w2]).arrayBuffer();
    const url = URL.createObjectURL(js);
    ffWorker = new Worker(url);
    await new Promise((ok, ng) => {
      ffWorker.onmessage = e => { if (e.data.type === 'ready') ok(); else if (e.data.type === 'err') ng(new Error(e.data.log)); };
      ffWorker.onerror = e => ng(new Error(e.message || 'worker'));
      ffWorker.postMessage({type: 'load', wasm}, [wasm]);
    });
    URL.revokeObjectURL(url);
    return ffWorker;
  })();
  ffReadyP.catch(() => { ffReadyP = null; try { ffWorker?.terminate(); } catch {} ffWorker = null; });
  return ffReadyP;
}
function ffStop() { try { ffWorker?.terminate(); } catch {} ffWorker = null; ffReadyP = null; }
function ffConvOne(tr, data) {
  return new Promise((ok, ng) => {
    const id = tr.id, dur = tr.dur || 0;
    cvRej = ng;
    ffWorker.onmessage = e => {
      const m = e.data; if (m.id !== id) return;
      if (m.type === 'prog') { let p = m.p; if (!(p >= 0 && p <= 1) && dur && m.t > 0) p = m.t / 1e6 / dur; cvCur.p = Math.max(0, Math.min(1, p || 0)); updConvBox(); }
      if (m.type === 'done') ok(m.out);
      if (m.type === 'err') ng(new Error(m.log || 'convert'));
    };
    ffWorker.onerror = e => ng(new Error(e.message || 'worker'));
    ffWorker.postMessage({type: 'conv', id, data, ext: convExt(tr).toLowerCase(), br: S.convQ === 'lo' ? '128k' : '256k'}, [data]);
  });
}
async function convert(ids) {
  if (guard()) return;
  ids = ids.filter(id => needsConv(byId(id)) && !cvQueue.includes(id) && cvCur?.id !== id);
  if (!ids.length) return;
  cvQueue.push(...ids); cvTotal += ids.length; updConvBox();
  if (cvBusy) return;
  cvBusy = true; cvStop = false;
  try {
    if (!(await ffHas())) {
      cvCur = {id: null, prep: true, p: 0}; updConvBox();
      if (!navigator.onLine || !(await ffPrepare())) { toast(t('cv.noFF')); cvQueue = []; return; }
    }
    cvCur = {id: null, start: true, p: 0}; updConvBox();
    try { await ffStart(); } catch (e) { toast(t('cv.fail', {s: '', e: e.message})); cvQueue = []; return; }
    while (cvQueue.length && !cvStop) {
      const id = cvQueue.shift(), tr = byId(id);
      if (!needsConv(tr)) { cvDone++; continue; }
      cvCur = {id, title: tr.title, p: 0}; updConvBox();
      try {
        const f = await getOne('files', id);
        if (!f?.blob) throw new Error(t('noDataSkip', {s: tr.title}));
        if (f.blob.size > 400e6) throw new Error(t('cv.tooBig'));
        const origHash = tr.hash || await hashBlob(f.blob);
        const out = await ffConvOne(tr, await f.blob.arrayBuffer());
        const name = tr.file.replace(/\.[^.]+$/, '') + '.mp3';
        const file = new File([out], name, {type: 'audio/mpeg'});
        const dur = await getDuration(file);
        if (!dur) throw new Error('decode');
        // 変換後の音声が最後まで読めるか確かめてから、元のファイルと入れ替える
        if (dur < 1800 && window.OfflineAudioContext) { try { await new OfflineAudioContext(1, 1, 22050).decodeAudioData(await file.arrayBuffer()); } catch { throw new Error('decode'); } }
        const nt = {...tr, conv: {from: convExt(tr), q: S.convQ, orig: tr.file, origSize: tr.size, origHash}, file: name, size: file.size, dur};
        delete nt.silChecked; delete nt.silH; delete nt.silT; delete nt.silDec; delete nt.hash;
        await txm(['files', 'tracks'], 'readwrite', (fs, ts) => { fs.put({id, blob: file}); ts.put(nt); });
        cvBefore += tr.size || 0; cvAfter += file.size;
        for (const k of ['silChecked', 'silH', 'silT', 'silDec', 'hash']) delete tr[k];
        Object.assign(tr, nt);
        if (nowTid() === id && au.paused) { setSrc(file, 0, false); updateNp(); }
      } catch (e) {
        if (cvStop) cvCancelled++;
        else { cvFail.push(tr.title); logErr('convert', e); }
        ffStop(); if (!cvStop) { try { await ffStart(); } catch {} }
      }
      cvDone++; renderLibSoon(); updConvBox();
    }
  } finally {
    const ok = cvDone - cvFail.length - cvCancelled, failed = cvFail.slice(), sz = cvBefore ? ' ' + t('cv.sizes', {a: bkMB(cvBefore), b: bkMB(cvAfter)}) : '', cancelled = cvCancelled;
    cvBusy = false; cvCur = null; cvQueue = []; cvDone = 0; cvTotal = 0; cvFail = []; cvCancelled = 0; cvBefore = 0; cvAfter = 0; cvRej = null;
    ffStop(); updConvBox(); renderAll(); storage(); updConvUI();
    if (cancelled) toast(t('cv.cancelled', {n: cancelled}), 4000);
    else if (ok > 0) toast(t('cv.done', {n: ok}) + sz + (failed.length ? ' ' + t('cv.failN', {n: failed.length, s: failed.slice(0, 3).join('、')}) : ''), 6000);
    else if (failed.length) toast(t('cv.failN', {n: failed.length, s: failed.slice(0, 3).join('、')}), 6000);
    if (ok > 0) scanSilence();
  }
}
function updConvBox() {
  let b = document.getElementById('cvBox');
  if (!cvBusy && !cvCur) { b?.remove(); return; }
  if (!b) {
    b = document.createElement('div'); b.id = 'cvBox'; b.className = 'cvbox'; b.setAttribute('role', 'status');
    b.innerHTML = `<span class="cv-ic">${ic('convert')}</span><div class="cv-m"><b class="cv-t"></b><span class="cv-s"></span><i class="cv-bar"><i></i></i></div><button class="ghost cv-x">${t('cv.stop')}</button>`;
    b.querySelector('.cv-x').onclick = () => { cvStop = true; cvQueue = []; b.querySelector('.cv-x').disabled = true; if (cvCur?.id) { ffStop(); cvRej?.(new Error('cancel')); } };
    document.body.appendChild(b);
  }
  const c = cvCur || {};
  b.querySelector('.cv-t').textContent = c.prep ? t('cv.prep', {p: Math.round(ffGot / FF_SIZE * 100)}) : c.start ? t('cv.starting') : t('cv.now', {n: Math.min(cvDone + 1, cvTotal), m: cvTotal});
  b.querySelector('.cv-s').textContent = c.title ? t('quote', {x: c.title}) + ' ' + Math.round((c.p || 0) * 100) + '%' : '';
  const p = c.prep ? ffGot / FF_SIZE : cvTotal ? (cvDone + (c.p || 0)) / cvTotal : 0;
  b.querySelector('.cv-bar>i').style.width = Math.round(Math.min(1, p) * 100) + '%';
}
function updConvUI() {
  updConvBox();
  const el = document.getElementById('ffInfo'); if (!el) return;
  const n = tracks.filter(needsConv).length;
  el.innerHTML = `<span class="ffst ${ffState}">${ffState === 'ready' ? t('cv.st.ready') : ffState === 'loading' ? t('cv.st.loading', {p: Math.round(ffGot / FF_SIZE * 100)}) : ffState === 'error' ? t('cv.st.error') : t('cv.st.none')}</span>`
    + (ffState === 'none' || ffState === 'error' ? `<button data-act="ffPrep">${t('cv.prepNow')}</button>` : '')
    + `<span class="ffneed">${n ? t('cv.need', {n}) : t('cv.needNone')}</span>`
    + (n ? `<button class="pri" data-act="convAll">${ic('convert')}${t('cv.convAll', {n})}</button>` : '');
}
// 取り込んだ直後に聞く
async function askConvert(newIds) {
  const ids = newIds.filter(id => needsConv(byId(id)));
  if (!ids.length) return;
  const kinds = [...new Set(ids.map(id => convExt(byId(id))))].join('・');
  if (confirm(t('cv.ask', {n: ids.length, k: kinds, q: t('opt.convQ.' + (S.convQ || 'hi'))}))) convert(ids);
  else toast(t('cv.later'), 5000);
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('.cvb'); if (!b) return;
  e.stopPropagation();
  const id = b.dataset.id || b.closest('[data-id]')?.dataset.id;
  if (id) convert([id]);
}, true);
// 起動して少したったら、ネットにつながっていれば変換部品を取り込んでおく
setTimeout(() => { if (navigator.onLine) ffPrepare(); else ffHas().then(h => { ffState = h ? 'ready' : 'none'; updConvUI(); }); }, 6000);
addEventListener('online', () => { if (ffState !== 'ready') ffPrepare(); });

/* ========== 使い方(チュートリアル) ========== */
const toView = v => { libView = v; showLibView(); };
const openMore = () => setLibMore(true);
const TUT_META = [
  {}, {sel: '#bFiles', prep: () => { toView('songs'); openMore(); }}, {sel: '#libList', prep: () => { toView('songs'); openMore(); }},
  {sel: '#bSkNew', prep: () => { toView('sk'); openMore(); }}, {sel: '#skClub', prep: () => { toView('sk'); openMore(); }},
  {sel: '#plList'}, {sel: '#plList'}, {sel: '#progSeg'}, {sel: '#bDet', prep: () => setDet(true)},
  {sel: '.ctl'}, {sel: '.gap'}, {sel: '#bSet'}, {sel: '#bPrac'}, {sel: '#bHelp'}
];
const exHelpers = () => ({
  sk: (n, c, pg, s) => `<div class="ex-row"><b>${ic('person')} ${n}</b><span class="club">${c}</span><span class="pg ${pg}">${pg}</span><span>${s}</span></div>`,
  song: (n, sub = '') => `<div class="ex-row">${ic('note')}<b>${n}</b>${sub ? `<span class="muted">${sub}</span>` : ''}</div>`,
  n: {sa: t('ex.songA'), sb: t('ex.songB'), sc: t('ex.songC'), sd: t('ex.songD'), ka: t('ex.skA'), kb: t('ex.skB'), ca: t('ex.clubA'), cb: t('ex.clubB')}
});
let tutI = 0, tutEl = null, tutHl = null;
const tutPages = () => (TUT_I18N[L] || TUT_I18N.ja);
function openTut(i = 0) {
  closeSettings();
  if (!tutEl) {
    tutEl = document.createElement('div'); tutEl.className = 'tut-back';
    tutEl.innerHTML = `<div class="tut" role="dialog" aria-modal="true" aria-labelledby="tutT">
      <div class="tut-h"><span class="tut-n" id="tutN"></span><h3 id="tutT"></h3><button class="ic ghost" id="tutX">${ic('x')}</button></div>
      <div class="tut-b" id="tutB"></div>
      <div class="tut-f"><button id="tutToc" class="ghost"></button><span class="tut-dots" id="tutDots"></span><button id="tutP"></button><button id="tutNx" class="pri"></button></div></div>`;
    document.body.appendChild(tutEl);
    tutEl.onclick = e => { if (e.target === tutEl) closeTut(); };
    tutEl.querySelector('#tutX').onclick = closeTut;
    tutEl.querySelector('#tutP').onclick = () => showTut(tutI - 1);
    tutEl.querySelector('#tutNx').onclick = () => tutI >= tutPages().length - 1 ? closeTut() : showTut(tutI + 1);
    tutEl.querySelector('#tutToc').onclick = () => showTut(0);
    tutEl.querySelector('#tutDots').onclick = e => { const d = e.target.closest('[data-i]'); if (d) showTut(+d.dataset.i); };
    tutEl.addEventListener('click', e => { const a = e.target.closest('.toc [data-i]'); if (a) showTut(+a.dataset.i); });
  }
  tutEl.hidden = false; showTut(i);
}
function showTut(i) {
  const pages = tutPages();
  tutI = Math.max(0, Math.min(pages.length - 1, i));
  const pg = pages[tutI], meta = TUT_META[tutI] || {};
  meta.prep?.();
  tutEl.querySelector('#tutX').setAttribute('aria-label', t('close'));
  tutEl.querySelector('#tutToc').textContent = t('toc');
  tutEl.querySelector('#tutP').textContent = t('prev');
  tutEl.querySelector('#tutN').textContent = `${tutI + 1} / ${pages.length}`;
  tutEl.querySelector('#tutT').textContent = pg.t;
  tutEl.querySelector('#tutB').innerHTML = pg.b(exHelpers());
  const toc = tutEl.querySelector('.toc');
  if (toc) toc.innerHTML = pages.slice(1).map((x, k) => `<button data-i="${k + 1}">${esc(x.t)}</button>`).join('');
  tutEl.querySelector('#tutB').scrollTop = 0;
  tutEl.querySelector('#tutP').disabled = tutI === 0;
  tutEl.querySelector('#tutNx').textContent = tutI >= pages.length - 1 ? t('finish') : t('next');
  tutEl.querySelector('#tutDots').innerHTML = pages.map((_, k) => `<i data-i="${k}" class="${k === tutI ? 'on' : ''}"></i>`).join('');
  tutHl?.classList.remove('tut-hl'); tutHl = null;
  const card = tutEl.querySelector('.tut');
  card.classList.remove('left', 'right');
  if (meta.sel) {
    const el = document.querySelector(meta.sel);
    if (el && el.offsetParent !== null) {
      tutHl = el; el.classList.add('tut-hl');
      const r = el.getBoundingClientRect();
      if (innerWidth > 900) card.classList.add(r.left + r.width / 2 < innerWidth / 2 ? 'right' : 'left');
    }
  }
}
function closeTut() {
  if (!tutEl) return;
  tutEl.hidden = true; tutHl?.classList.remove('tut-hl'); tutHl = null;
  try { localStorage.setItem('otobako-tut', '1'); } catch {}
}
$('bHelp').onclick = () => openTut(0);
$('bHelp2').onclick = () => openTut(0);
addEventListener('keydown', e => {
  if (!tutEl || tutEl.hidden) return;
  if (e.key === 'Escape') closeTut();
  else if (e.key === 'ArrowRight') showTut(tutI + 1);
  else if (e.key === 'ArrowLeft') showTut(tutI - 1);
}, true);

/* ========== その他 ========== */
function renderAll() { renderLib(); renderSk(); renderPl(); }
$('tLib').onclick = () => { $('sLib').classList.add('show'); $('sPl').classList.remove('show'); $('tLib').classList.add('on'); $('tPl').classList.remove('on'); };
$('tPl').onclick = () => { $('sPl').classList.add('show'); $('sLib').classList.remove('show'); $('tPl').classList.add('on'); $('tLib').classList.remove('on'); };
let toastEl;
function toast(msg, ms = 2200) {
  if (!toastEl) {
    toastEl = document.createElement('div'); toastEl.className = 'toast';
    toastEl.style.cssText = 'position:fixed;left:50%;top:10px;transform:translateX(-50%);font-size:16px;background:var(--card);color:var(--ink);border:1px solid var(--line);box-shadow:0 8px 24px rgba(0,0,0,.22);padding:10px 16px;border-radius:8px;z-index:90;max-width:90vw;transition:opacity .3s;pointer-events:none';
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg; toastEl.style.opacity = 1;
  clearTimeout(toastEl.t); toastEl.t = setTimeout(() => toastEl.style.opacity = 0, ms);
}
let persistNG = false;
async function storage() {
  try {
    const l = await storageLevel(); if (!l) throw 0;
    const mb = x => x > 1e9 ? (x / 1e9).toFixed(1) + 'GB' : Math.round(x / 1e6) + 'MB';
    $('ver').textContent = 'v' + VERSION;
    $('store').textContent = t('storeUse', {u: mb(l.usage), f: mb(l.free)}) + (persistNG ? t('notPersist') : '') + (l.low ? ' ' + t('store.lowShort') : '');
    $('store').title = l.low ? t('store.low') : persistNG ? t('notPersistT') : '';
    $('store').classList.toggle('lowst', l.low);
  } catch { $('store').textContent = ''; }
}


/* ========== 選択の一覧(ブラウザ標準の一覧の代わりに、Otobaco の見た目で出す) ==========
   値の受け渡しは元の <select> のまま使う。押したときに開く一覧だけを差し替える */
const OSel = (() => {
  let open = null; // {sel, panel, rows, hl}
  const close = (focus = true) => {
    if (!open) return;
    const {sel, panel} = open; open = null;
    panel.remove(); sel.closest('.osel')?.setAttribute('aria-expanded', 'false');
    if (focus) sel.focus({preventScroll: true});
  };
  const collapsed = new Map(); // select ごとに、たたんだ分類を覚える
  function build(sel) {
    const items = [], groups = [];
    for (const ch of sel.children) {
      if (ch.tagName === 'OPTGROUP') { const g = {label: ch.label, opts: [...ch.children].filter(o => !o.hasAttribute('data-ph'))}; groups.push(g); items.push(g); }
      else if (ch.tagName === 'OPTION' && !ch.hasAttribute('data-ph')) items.push(ch);
    }
    return {items, groups, total: sel.options.length};
  }
  function show(sel) {
    close(false);
    const wrap = sel.closest('.osel'), {items, groups, total} = build(sel);
    const key = sel.id || sel.className, col = collapsed.get(key) || new Set();
    // 分類が多いときは、選んでいる曲の分類以外をたたんでおく
    if (!collapsed.has(key) && groups.length > 1) for (const g of groups) if (!g.opts.some(o => o.value === sel.value)) col.add(g.label);
    collapsed.set(key, col);
    const panel = document.createElement('div'); panel.className = 'osel-panel'; panel.setAttribute('role', 'listbox');
    const title = sel.getAttribute('aria-label') || '';
    panel.innerHTML = `<div class="osel-head"><b>${esc(title)}</b><button type="button" class="ic ghost osel-x" aria-label="${esc(t('close'))}">✕</button></div>` + (total > 8 ? `<div class="osel-search"><input type="search" placeholder="${esc(t('osel.search'))}" aria-label="${esc(t('osel.search'))}"></div>` : '') + '<div class="osel-list"></div>';
    document.body.appendChild(panel);
    const list = panel.querySelector('.osel-list'), q = panel.querySelector('input');
    const row = o => `<button type="button" class="osel-o${o.value === sel.value ? ' on' : ''}" role="option" aria-selected="${o.value === sel.value}" data-v="${esc(o.value)}"><span class="osel-ck">${o.value === sel.value ? '✓' : ''}</span><span class="osel-t">${esc(o.textContent)}</span>${o.dataset.sub ? `<small>${esc(o.dataset.sub)}</small>` : ''}</button>`;
    function render() {
      const f = (q?.value || '').trim().toLowerCase(), hit = o => !f || o.textContent.toLowerCase().includes(f);
      let h = '';
      for (const it of items) {
        if (it.opts) {
          const gHit = f && it.label.toLowerCase().includes(f), os = it.opts.filter(o => gHit || hit(o));
          if (!os.length) continue;
          const shut = !f && col.has(it.label);
          h += `<button type="button" class="osel-g" data-g="${esc(it.label)}" aria-expanded="${!shut}"><span class="osel-car">›</span><b>${esc(it.label)}</b><small>${t('osel.n', {n: it.opts.length})}</small></button>`;
          if (!shut) h += `<div class="osel-gi">${os.map(row).join('')}</div>`;
        } else if (hit(it)) h += row(it);
      }
      list.innerHTML = h || `<p class="osel-none">${esc(t('osel.none'))}</p>`;
      open && (open.hl = -1);
    }
    render();
    list.onclick = e => {
      const g = e.target.closest('.osel-g');
      if (g) { const l = g.dataset.g; col.has(l) ? col.delete(l) : col.add(l); render(); return; }
      const o = e.target.closest('.osel-o'); if (!o) return;
      const changed = sel.value !== o.dataset.v;
      sel.value = o.dataset.v; close();
      if (changed || sel.querySelector('[data-ph]')) sel.dispatchEvent(new Event('change', {bubbles: true}));
    };
    panel.querySelector('.osel-x').onclick = () => close();
    q && (q.oninput = render);
    panel.onkeydown = e => {
      const rows = [...list.querySelectorAll('.osel-o,.osel-g')];
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!rows.length) return;
        let i = rows.indexOf(document.activeElement); i = e.key === 'ArrowDown' ? Math.min(rows.length - 1, i + 1) : Math.max(0, i - 1);
        rows[i].focus(); rows[i].scrollIntoView({block: 'nearest'});
      }
    };
    // 置き場所:ボタンの下(入らなければ上)。狭い画面では下から出る
    const r = wrap.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    if (vw < 560) panel.classList.add('sheet-mode');
    else {
      const w = Math.min(vw - 16, Math.max(r.width, 300)), below = vh - r.bottom - 12, above = r.top - 12, up = below < 260 && above > below;
      panel.style.width = w + 'px'; panel.style.left = Math.max(8, Math.min(vw - w - 8, r.left)) + 'px';
      panel.style.maxHeight = Math.min(520, up ? above : below) + 'px';
      if (up) panel.style.bottom = (vh - r.top + 4) + 'px'; else panel.style.top = (r.bottom + 4) + 'px';
    }
    wrap.setAttribute('aria-expanded', 'true');
    open = {sel, panel};
    const cur = list.querySelector('.osel-o.on'); cur?.scrollIntoView({block: 'center'});
    (q && total > 20 ? q : cur || list.querySelector('.osel-o,.osel-g'))?.focus({preventScroll: true});
  }
  function enhance(sel) {
    if (sel.dataset.osel || sel.hasAttribute('data-native')) return;
    sel.dataset.osel = '1';
    const wrap = document.createElement('span'); wrap.className = 'osel'; wrap.setAttribute('aria-haspopup', 'listbox'); wrap.setAttribute('aria-expanded', 'false');
    if (sel.style.flex) { wrap.style.flex = sel.style.flex; sel.style.flex = ''; }
    sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
    wrap.addEventListener('click', e => { if (sel.disabled) return; e.preventDefault(); open?.sel === sel ? close() : show(sel); });
    sel.addEventListener('keydown', e => { if ([' ', 'Enter', 'ArrowDown', 'ArrowUp', 'F4'].includes(e.key) || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); show(sel); } });
    sel.addEventListener('mousedown', e => e.preventDefault());
  }
  const scan = root => { if (root.tagName === 'SELECT') enhance(root); else root.querySelectorAll?.('select').forEach(enhance); };
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) scan(n); }).observe(document.body, {childList: true, subtree: true});
  scan(document.body);
  document.addEventListener('pointerdown', e => { if (open && !open.panel.contains(e.target) && !e.target.closest?.('.osel')) close(false); }, true);
  addEventListener('resize', () => close(false));
  return {close};
})();

/* ========== 起動 ========== */
let integBad = null;
const netChip = () => { const n = $('net'); if (!n) return; n.hidden = navigator.onLine; n.textContent = t('net.off'); n.title = t('net.offT'); };
addEventListener('online', netChip); addEventListener('offline', netChip);
// ファイルの版がそろっているか(古いファイルと新しいファイルが混ざると動作が乱れる)
function verCheck() {
  const meta = document.querySelector('meta[name=otobaco-ver]')?.content, iv = window.OTOBACO_I18N_VER;
  if ((meta && meta !== VERSION) || (iv && iv !== VERSION)) {
    logErr('sw', 'version mismatch', `${meta}/${VERSION}/${iv}`);
    let tried = ''; try { tried = sessionStorage.getItem('otobaco-vr'); } catch {}
    if (!tried) {
      try { sessionStorage.setItem('otobaco-vr', '1'); } catch {}
      (self.caches ? caches.keys() : Promise.resolve([])).then(ks => Promise.all(ks.filter(k => k.startsWith('otobaco-')).map(k => caches.delete(k)))).catch(() => {}).finally(() => location.reload());
      return true;
    }
    setTimeout(() => toast(t('ver.mixed'), 9000), 800);
  }
  return false;
}
function bkReminder() {
  if (!S.bkRemind || !tracks.length) return;
  let base = 0;
  try {
    const last = +localStorage.getItem(LASTBK) || 0; let first = +localStorage.getItem('otobaco-first') || 0;
    if (!first) { first = Date.now(); localStorage.setItem('otobaco-first', String(first)); }
    if (localStorage.getItem('otobaco-bkr') === new Date().toDateString()) return;
    base = last || first;
  } catch { return; }
  const days = Math.floor((Date.now() - base) / 86400000);
  if (days >= S.bkRemind) { try { localStorage.setItem('otobaco-bkr', new Date().toDateString()); } catch {} setTimeout(() => toast(t('bk.remind', {n: days}), 7000), 2500); }
}
(async () => {
  if (verCheck()) return;
  applyLook(); applyI18n(); setRep(); netChip();
  try { db = await openDB(); }
  catch (e) { logErr('db', e, 'open'); toast(t('noStorage'), 6000); return; }
  try { if (navigator.storage?.persist && !(await navigator.storage.persist())) persistNG = true; } catch {}
  tracks = await getAll('tracks');
  try { await migrate(); } catch (e) { logErr('db', e, 'migrate'); tracks.forEach(normTrack); }
  sortTracks();
  skaters = (await getAll('skaters')).map(s => ({club: '', songs: [], fp: null, sp: null, ...s}));
  sortSk();
  pls = (await getAll('playlists')).map(p => ({prog: 'FP', round: 1, cycle: 0, ...p}));
  curPl = await getOne('kv', 'curPl');
  if (!pls.find(p => p.id === curPl)) curPl = pls[0]?.id || null;
  collapsed = new Set((await getOne('kv', 'collapsed')) || []);
  libView = (await getOne('kv', 'libView')) || 'songs'; showLibView();
  let lmo = ''; try { lmo = localStorage.getItem('otobako-libmore'); } catch {}
  setLibMore(lmo === '1' || !tracks.length);
  const v = await getOne('kv', 'vol'); if (v != null) $('vol').value = v;
  fill($('vol')); fill($('seek')); applyFadeVal();
  const lm = await getOne('kv', 'limit'); limit = LIMITS.includes(lm) ? lm : 0; $('lVal').textContent = limTxt(limit);
  const g = await getOne('kv', 'gap'); gap = g != null ? g : 1; $('gVal').textContent = secTxt(gap);
  shuffle = !!(await getOne('kv', 'shuffle')); $('bShuf').classList.toggle('on', shuffle);
  repeat = (await getOne('kv', 'repeat')) || 0; setRep();
  const last = await getOne('kv', 'last');
  renderAll(); storage(); updateNp();
  let seen = ''; try { seen = localStorage.getItem('otobako-tut'); } catch {}
  if (!seen && !tracks.length) setTimeout(() => openTut(0), 400);
  if (last && last.queue?.length) {
    ctx = last.ctx;
    queue = last.queue.filter(e => isSk(e) ? skById(e.slice(2)) : byId(e));
    const i = queue.indexOf(last.queue[last.qi]);
    if (i >= 0) { if (shuffle) { qi = i; makeOrder(); } playAt(i, false); }
  }
  restorePrac();
  setTimeout(scanSilence, 1500);
  // 起動時の点検(音声の中身は読まないので速い)
  checkIntegrity().then(r => {
    integBad = r.ok ? null : r;
    if (!r.ok) { logErr('db', 'integrity', `${r.noFile.length}/${r.orphan.length}/${r.badSkRef}/${r.badPlRef}`); toast(t('integ.warn', {n: r.noFile.length + r.orphan.length + r.badSkRef + r.badPlRef}), 8000); }
  }).catch(e => logErr('db', e, 'integrity'));
  storageLevel().then(l => { if (l?.low) toast(t('store.low'), 7000); });
  bkReminder();
  setTimeout(hashBackfill, 4000);
  setTimeout(async () => { if (navigator.serviceWorker?.controller) { const c = await cacheStatus(); if (!c.ok) logErr('sw', 'cache incomplete', c.miss.join(',')); } }, 5000);
})();

/* ========== アプリの更新(再生中・練習中には勝手に切り替えない) ========== */
let updPending = false, reloading = false, updBar = null;
function reloadForUpdate() { if (reloading) return; reloading = true; location.reload(); }
function showUpdBar() {
  if (updBar) return;
  updBar = document.createElement('div'); updBar.id = 'updBar'; updBar.setAttribute('role', 'status');
  updBar.innerHTML = `<span>${t('upd.msg')}</span><button class="pri" data-a="now">${t('upd.now')}</button><button class="ghost" data-a="later">${t('upd.later')}</button>`;
  updBar.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'later') { updBar.remove(); updBar = null; return; }
    if ((isPlaying() || pracOn) && !confirm(t('upd.confirmPlaying'))) return;
    reloadForUpdate();
  };
  document.body.appendChild(updBar);
}
const offerUpdate = () => { if (S.updMode === 'auto' && !isPlaying() && !wantPlay && !pracOn) reloadForUpdate(); else showUpdBar(); };
setInterval(() => { if (updPending && S.updMode === 'auto' && !isPlaying() && !wantPlay && !pracOn) reloadForUpdate(); }, 20000);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const hadCtl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(reg => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => { if (nw.state === 'redundant') { logErr('sw', 'install failed'); if (navigator.onLine) toast(t('sw.prepFail'), 7000); } });
    });
  }).catch(e => { logErr('sw', e); if (navigator.onLine) toast(t('sw.prepFail'), 7000); });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadCtl) { setTimeout(async () => { const c = await cacheStatus(); if (!c.ok) { logErr('sw', 'cache incomplete', c.miss.join(',')); toast(t('sw.prepFail'), 7000); } }, 2000); return; }
    updPending = true; offerUpdate();
  });
}
}
