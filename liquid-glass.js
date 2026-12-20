/* おとばこ:iOS 26「Liquid Glass」の屈折(レンズ効果)と、押したときの光
 *
 * 仕組み
 *  1. ガラスの板ごとに「縁に近いほど内側へ引き寄せる」変位マップ(画像)を作る
 *  2. SVG の feDisplacementMap でその画像を使い、backdrop-filter で背後の景色を歪ませる
 *     → 縁のあたりで背景が曲がって見える(本物のガラスのレンズのような見た目)
 *  3. ボタンを押した位置を --px/--py に入れ、CSS側で押した場所が光るようにする
 *
 * 屈折は Chromium 系(Chromebook の Chrome など)だけ。Safari/Firefox では
 * 自動的に、ぼかし+縁の光だけのガラスになります。設定の「ガラス効果」を「軽め」にすると屈折を止めます。
 */
(function () {
  'use strict';
  var doc = document.documentElement;
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- 押した位置の光(全ブラウザ) ---------- */
  addEventListener('pointerdown', function (e) {
    var el = e.target && e.target.closest && e.target.closest('button');
    if (!el) return;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    el.style.setProperty('--px', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    el.style.setProperty('--py', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, true);

  /* ---------- 屈折が使えるか ---------- */
  var ua = navigator.userAgent || '';
  var can = false;
  try {
    can = /Chrome\/\d+/.test(ua) && !/CriOS|EdgiOS|FxiOS|OPiOS/.test(ua) &&
      !!(window.CSS && CSS.supports && CSS.supports('backdrop-filter', 'url(#a)')) &&
      !!document.createElement('canvas').getContext;
  } catch (e) { can = false; }
  if (!can) return;

  /* 屈折をかける板(外側の板だけ。板の中の部品には付けない) */
  var SEL = 'main>section, footer, #nextBar, #playWarn, .tabs, .set, .tut, .pop, .toast';

  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  var defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);

  var items = new Map();   // 要素 → {id, w, h, r}
  var seq = 0;
  var ro = null, mo = null, queued = false;

  function enabled() {
    return doc.dataset.skin === 'ios' && doc.dataset.glass !== 'lite';
  }

  /* 角丸の長方形までの距離から、縁の内側向きの変位マップを作る */
  function makeMap(w, h, r, bevel) {
    var k = (w * h > 260000) ? 0.5 : 1;          // 大きい板は半分の解像度で十分
    var cw = Math.max(2, Math.round(w * k)), ch = Math.max(2, Math.round(h * k));
    var cv = document.createElement('canvas');
    cv.width = cw; cv.height = ch;
    var cx = cv.getContext('2d');
    var img = cx.createImageData(cw, ch), d = img.data;
    var hw = w / 2, hh = h / 2, ix = hw - r, iy = hh - r;
    for (var y = 0; y < ch; y++) {
      var py = (y + 0.5) / k - hh;
      for (var x = 0; x < cw; x++) {
        var px = (x + 0.5) / k - hw;
        var qx = Math.abs(px) - ix, qy = Math.abs(py) - iy;
        var ox = qx > 0 ? qx : 0, oy = qy > 0 ? qy : 0;
        var out = Math.sqrt(ox * ox + oy * oy);
        var sd = out + Math.min(Math.max(qx, qy), 0) - r;   // 縁までの符号つき距離(内側は負)
        var dist = -sd;                                     // 縁から内側への距離
        var o = (y * cw + x) * 4;
        var vx = 0, vy = 0;
        if (dist >= 0 && dist < bevel) {
          var t = dist / bevel;                             // 0(縁)〜1(内側)
          var m = Math.pow(1 - t, 2.2);                     // 縁ほど強く曲げる
          var nx, ny;                                       // 外向きの法線
          if (qx > 0 && qy > 0) { nx = qx / out; ny = qy / out; }
          else if (qx > qy) { nx = 1; ny = 0; }
          else { nx = 0; ny = 1; }
          if (px < 0) nx = -nx;
          if (py < 0) ny = -ny;
          vx = -nx * m; vy = -ny * m;                       // 内側向き
        }
        d[o] = 128 + Math.round(vx * 127);
        d[o + 1] = 128 + Math.round(vy * 127);
        d[o + 2] = 128; d[o + 3] = 255;
      }
    }
    cx.putImageData(img, 0, 0);
    return cv.toDataURL('image/png');
  }

  function build(el, st) {
    var cs = getComputedStyle(el);
    var rect = el.getBoundingClientRect();
    var w = Math.round(rect.width), h = Math.round(rect.height);
    if (w < 24 || h < 24) return false;
    var r = parseFloat(cs.borderTopLeftRadius) || 0;
    r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
    if (st.w === w && st.h === h && Math.abs((st.r || 0) - r) < 1) return true;
    var bevel = Math.max(10, Math.min(Math.min(w, h) * 0.24, 38));
    var disp = Math.min(bevel * 1.25, 44);
    var url = makeMap(w, h, r, bevel);
    var f = st.f;
    if (!f) {
      f = document.createElementNS(NS, 'filter');
      f.setAttribute('id', st.id);
      f.setAttribute('color-interpolation-filters', 'sRGB');
      f.setAttribute('primitiveUnits', 'userSpaceOnUse');
      f.setAttribute('filterUnits', 'userSpaceOnUse');
      defs.appendChild(f);
      st.f = f;
    }
    f.setAttribute('x', '0'); f.setAttribute('y', '0');
    f.setAttribute('width', w); f.setAttribute('height', h);
    f.innerHTML = '';
    var fi = document.createElementNS(NS, 'feImage');
    fi.setAttribute('href', url);
    fi.setAttribute('x', '0'); fi.setAttribute('y', '0');
    fi.setAttribute('width', w); fi.setAttribute('height', h);
    fi.setAttribute('preserveAspectRatio', 'none');
    fi.setAttribute('result', 'map');
    var dm = document.createElementNS(NS, 'feDisplacementMap');
    dm.setAttribute('in', 'SourceGraphic'); dm.setAttribute('in2', 'map');
    dm.setAttribute('scale', String(Math.round(disp * 2)));
    dm.setAttribute('xChannelSelector', 'R'); dm.setAttribute('yChannelSelector', 'G');
    f.appendChild(fi); f.appendChild(dm);
    st.w = w; st.h = h; st.r = r;
    return true;
  }

  /* ぼかしなどの既存の指定の先頭に、屈折を差し込む */
  function apply(el, st) {
    var cs = getComputedStyle(el);
    var base = el.dataset.lgBase;
    if (base === undefined) {
      base = cs.backdropFilter && cs.backdropFilter !== 'none' ? cs.backdropFilter : (cs.webkitBackdropFilter || '');
      if (base === 'none') base = '';
      el.dataset.lgBase = base;
    }
    var v = 'url(#' + st.id + ') ' + base;
    el.style.setProperty('backdrop-filter', v);
    el.style.setProperty('-webkit-backdrop-filter', v);
    el.setAttribute('data-lg-refract', '');
  }

  function clear(el) {
    el.style.removeProperty('backdrop-filter');
    el.style.removeProperty('-webkit-backdrop-filter');
    el.removeAttribute('data-lg-refract');
    delete el.dataset.lgBase;
  }

  function attach(el) {
    if (items.has(el)) return;
    var st = { id: 'lg-f' + (++seq) };
    items.set(el, st);
    if (ro) ro.observe(el);
  }

  function refresh() {
    queued = false;
    if (!svg.isConnected) document.body.appendChild(svg);
    var on = enabled();
    items.forEach(function (st, el) {
      if (!el.isConnected) {            // 消えた板の部品を片づける
        if (st.f && st.f.parentNode) st.f.parentNode.removeChild(st.f);
        if (ro) ro.unobserve(el);
        items.delete(el);
        return;
      }
      if (!on) { clear(el); return; }
      if (build(el, st)) apply(el, st); else clear(el);
    });
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(refresh);
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(SEL)) attach(root);
    if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(attach);
  }

  function start() {
    document.body.appendChild(svg);
    ro = new ResizeObserver(schedule);
    scan(document.body);
    mo = new MutationObserver(function (list) {
      var any = false;
      list.forEach(function (m) {
        m.addedNodes.forEach(function (n) { scan(n); any = true; });
      });
      if (any) schedule();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    new MutationObserver(schedule).observe(doc, { attributes: true, attributeFilter: ['data-skin', 'data-glass', 'data-mode', 'data-acc'] });
    addEventListener('resize', schedule);
    schedule();
  }

  if (document.body) start();
  else addEventListener('DOMContentLoaded', start);
})();
