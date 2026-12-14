let ga = "";
function Sr(e) {
  ga = typeof e == "string" ? e.replace(/\/+$/, "") : "";
}
function ao(e) {
  return ga + e;
}
function co(e, t) {
  return fetch(ao(e), t);
}
let vn = "";
function Mr(e) {
  vn = typeof e == "string" ? e.replace(/\/+$/, "") : "";
}
function fu() {
  return vn;
}
const hu = /^([a-z][a-z0-9+.-]*:|\/\/)/i;
function nt(e) {
  return !vn || e.startsWith("/") || hu.test(e) ? e : vn + "/" + e.replace(/^\.?\//, "");
}
function ya(e) {
  const t = nt(e);
  return t.endsWith("/") ? t : t + "/";
}
let lo = {};
function Ar(e) {
  lo = e && typeof e == "object" ? e : {};
}
function uo() {
  return lo.Hls ?? globalThis.Hls;
}
function pu() {
  return lo.p2pml ?? globalThis.p2pml;
}
function mu(e) {
  const t = pu();
  return () => {
    if (t) return Promise.resolve(t);
    if (!globalThis.isSecureContext || typeof document > "u") return Promise.reject(new Error("insecure"));
    let n = Xn.get(e);
    return n || (n = new Promise((r, o) => {
      const i = document.createElement("script"), s = setTimeout(() => {
        i.remove(), o(new Error("library timeout"));
      }, 1e4);
      i.src = e, i.onload = () => {
        clearTimeout(s), r(globalThis.p2pml);
      }, i.onerror = () => {
        clearTimeout(s), i.remove(), o(new Error("library unavailable"));
      }, document.head.append(i);
    }), Xn.set(e, n), n.catch(() => Xn.delete(e))), n;
  };
}
const Xn = /* @__PURE__ */ new Map();
function Jo() {
  return globalThis.isSecureContext === !0;
}
var fo = { storagePrefix: "emp", legacyStorageKeys: { "emp:clientId": "clientId", "empmux:on": "mux.enabled", "empmux:aheadsec": "mux.aheadSec", "empmux:concurrency": "mux.concurrency", "emptele:on": "telemetry.enabled", "emprules:sync": "rules.sync", "adhlsfilter:on": "hlsFilter.enabled", "empp2p:on": "p2p.enabled", "empp2p:trackers": "p2p.trackers", "adshield:test-src": "ui.testSrc", "adshield:effect-override": "ui.effectOverride" }, legacyStoragePrefixes: { "adshield:": "rules." } };
const va = fo.legacyStorageKeys, wa = {};
for (const [e, t] of Object.entries(va)) wa[t] = e;
const gu = fo.legacyStoragePrefixes;
function yt() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}
function Re(e) {
  return `${fo.storagePrefix}.${e}`;
}
function We(e, t = yt()) {
  if (!t) return null;
  try {
    const n = t.getItem(Re(e));
    if (n !== null) return n;
    const r = wa[e];
    return r ? t.getItem(r) : null;
  } catch {
    return null;
  }
}
function Ut(e, t, n = yt()) {
  if (!n) return !1;
  try {
    return n.setItem(Re(e), t), !0;
  } catch {
    return !1;
  }
}
function yu(e = yt()) {
  if (!e) return [];
  const t = [];
  for (const [n, r] of Object.entries(va))
    try {
      if (e.getItem(Re(r)) !== null) continue;
      const o = e.getItem(n);
      if (o === null) continue;
      e.setItem(Re(r), o), t.push(r);
    } catch {
    }
  return t;
}
function vu(e = yt()) {
  if (!e || typeof e.key != "function" || typeof e.length != "number") return [];
  const t = [], n = [];
  for (let r = 0; r < e.length; r++) {
    const o = e.key(r);
    o !== null && n.push(o);
  }
  for (const r of n)
    for (const [o, i] of Object.entries(gu)) {
      if (!r.startsWith(o)) continue;
      const s = r.slice(o.length);
      if (!s.includes("://")) continue;
      const a = Re(i + s);
      try {
        if (e.getItem(a) !== null) break;
        const c = e.getItem(r);
        if (c === null) break;
        e.setItem(a, c), t.push(a);
      } catch {
      }
      break;
    }
  return t;
}
function wu(e = yt()) {
  return [...yu(e), ...vu(e)];
}
function Xt(e, t) {
  return We(e, yt()) !== "0";
}
class bu {
  adapter;
  #e = /* @__PURE__ */ new Map();
  /** 能力间的数据通道。key → 取值函数（不是快照，理由见 types.ts） */
  #n = /* @__PURE__ */ new Map();
  /** 每个通道由谁提供，卸载该插件时一并撤掉——否则摘除后通道还在，
   *  消费方会拿着一个指向已卸载模块的闭包，那比拿不到更糟 */
  #t = /* @__PURE__ */ new Map();
  /** 正在注册的插件名，用于把 provide 记到它头上 */
  #i = null;
  constructor(t) {
    this.adapter = t;
  }
  async use(t) {
    if (this.#e.has(t.name))
      throw new Error(`插件重复注册：${t.name}`);
    this.#e.set(t.name, t);
    const n = this.#i;
    this.#i = t.name;
    try {
      await t.register(this);
    } catch (r) {
      throw this.#e.delete(t.name), this.#a(t.name), r;
    } finally {
      this.#i = n;
    }
  }
  provide(t, n) {
    this.#n.set(t, n), this.#i && this.#t.set(t, this.#i);
  }
  consume(t) {
    return this.#n.get(t);
  }
  #a(t) {
    for (const [n, r] of this.#t)
      r === t && (this.#n.delete(n), this.#t.delete(n));
  }
  async remove(t) {
    const n = this.#e.get(t);
    return n ? (this.#e.delete(t), this.#a(t), await n.dispose?.(), !0) : !1;
  }
  has(t) {
    return this.#e.has(t);
  }
  storageKey(t) {
    return Re(t);
  }
  async destroy() {
    for (const t of [...this.#e.keys()].reverse())
      await this.remove(t);
  }
}
async function Eu(e) {
  Sr(e.apiBase), Mr(e.assetBase), Ar(e.runtime);
  const t = wu();
  t.length && console.info("[EMP] 已迁移 " + t.length + " 个本地设置到新键名");
  const n = new bu(e.adapter);
  for (const r of e.plugins ?? [])
    await n.use(r);
  return n;
}
class xu {
  art;
  constructor(t) {
    this.art = t;
  }
  get video() {
    return this.art.video;
  }
  get url() {
    return this.art.option && this.art.option.url || "";
  }
  addLayer(t) {
    this.art.layers.add(t);
  }
  addControl(t) {
    this.art.controls.add(t);
  }
  /**
   * 提示。ArtPlayer notice 固定约 2 秒且相同文本不刷新计时器，
   * ms 超过默认时长时用交替零宽字符续期（视觉不可见）
   */
  notice(t, n) {
    if (this.art.notice.show = t, !n || n <= 2500) return;
    const r = Date.now() + n;
    let o = !1;
    const i = setInterval(() => {
      if (Date.now() >= r) return clearInterval(i);
      o = !o, this.art.notice.show = t + (o ? "​" : "");
    }, 1200);
  }
  on(t, n) {
    this.art.on(t, n);
  }
  pause() {
    this.art.pause();
  }
  /** 过渡期兼容通道：存量模块（ad-shield/ad-detect/debug-console）仍接收 art */
  compat() {
    return this.art;
  }
}
const Su = 60, Mu = 0.15, ge = (e) => e.toFixed(3);
function _r(e, t) {
  return !t || !e.length ? !1 : e.filter((n) => ge(n) === t).length * 2 >= e.length;
}
function Au(e, t, n, r) {
  if (!t || !(n > 0 && n <= Su && r) || _r(e, t))
    return !1;
  let o = 0, i = 0;
  for (const s of e) {
    if (ge(s) === t) {
      o++;
      continue;
    }
    s >= Mu && i++;
  }
  return o >= 1 && i >= 2;
}
const _u = 2, dn = 3, Tu = 3, ku = 0.75;
function Lu(e) {
  const t = e.filter((n) => n > 0).sort((n, r) => n - r);
  return t.length ? t[Math.floor((t.length - 1) / 2)] : 0;
}
function Ru(e, t, n, r, o, i, s, a, c) {
  return t < 2 || e < 0 || e >= t - 1 || !a || !i || r.length < _u || r.length > dn || !(n >= Tu && n < c) || s > 0 && n > ku * s || r.some((l) => ge(l) === i) ? !1 : e > 0 && o[e - 1] > dn || e + 1 < t && o[e + 1] > dn;
}
function Iu(e, t, n) {
  let r = 0, o = 0, i = 0;
  return e.forEach((s, a) => {
    !(s > 0) || t[a] === 0 || (r++, t[a] <= dn && o++, s > n && i++);
  }), r > 0 && 2 * o < r && i > 0;
}
const Fe = [24, 25, 30, 50, 60, 24e3 / 1001, 3e4 / 1001, 6e4 / 1001], Ee = (e, t) => e > 0 && Math.abs(e - Math.round(e * t) / t) <= 51e-5;
function Nu(e, t, n) {
  const r = e.flat(), o = e.map(() => !1);
  if (r.length < 100) return o;
  let i = 0, s = 0;
  for (const c of Fe) {
    const l = r.filter((u) => Ee(u, c)).length;
    l > s && (i = c, s = l);
  }
  if (s / r.length < 0.99) return o;
  const a = (c) => c.length > 0 && c.every((l) => Ee(l, i));
  for (let c = 1; c < e.length - 1; c++) {
    const l = e[c];
    if (!n(c) || l.length < 2 || l.length > 3) continue;
    const u = l.reduce((d, h) => d + h, 0);
    u >= 3 && u < 15 && l.at(-1) > 0 && l.at(-1) < 1 && (l.filter((d) => !Ee(d, i)).length < 2 || !a(e[c - 1]) || !a(e[c + 1]) || t[c].some((d) => d.startsWith("#") && !d.startsWith("#EXTINF:")) || (o[c] = Fe.some((d) => d !== i && l.every((h) => Ee(h, d)))));
  }
  return o;
}
function Ou(e, t, n) {
  const r = e.map(() => !1), o = e.flat();
  if (o.length < 100 || e.length < 3) return r;
  let i = 0, s = 0;
  for (const d of Fe) {
    const h = o.filter((p) => Ee(p, d)).length;
    h > s && (i = d, s = h);
  }
  if (s / o.length < 0.97) return r;
  const a = e.map((d) => d.reduce((h, p) => h + p, 0)), c = a.filter((d) => d > 0).sort((d, h) => d - h), l = c.length ? c[Math.floor((c.length - 1) / 2)] : 0, u = (d, h) => d.length > 0 && d.every((p) => Ee(p, h));
  for (let d = 1; d < e.length - 1; d++) {
    const h = e[d];
    if (!n(d) || h.length < 4 || h.length > 8) continue;
    const p = a[d];
    p >= 3 && p <= 30 && (l <= 0 || p <= 0.5 * l) && (u(h, i) || !u(e[d - 1], i) || !u(e[d + 1], i) || t[d]?.some((m) => m.startsWith("#") && !m.startsWith("#EXTINF:")) || (r[d] = Fe.some((m) => m !== i && u(h, m))));
  }
  return r;
}
function Pu(e, t, n) {
  const r = e.map(() => !1), o = e.flat();
  if (o.length < 100 || e.length < 3) return r;
  let i = 0, s = 0;
  for (const p of Fe) {
    const m = o.filter((g) => Ee(g, p)).length;
    m > s && (i = p, s = m);
  }
  if (s / o.length < 0.97) return r;
  const a = e.map((p) => p.reduce((m, g) => m + g, 0)), c = a.filter((p) => p > 0).sort((p, m) => p - m), l = c.length ? c[Math.floor((c.length - 1) / 2)] : 0, u = (p, m) => p.length > 0 && p.every((g) => Ee(g, m)), d = (p) => t[p]?.some((m) => m.startsWith("#") && !m.startsWith("#EXTINF:")) ?? !1, h = (p) => {
    const m = e[p];
    return n(p) && m.length >= 1 && m.length <= 3 && a[p] > 0 && a[p] < 15 && !u(m, i) && !d(p);
  };
  for (let p = 0; p < e.length; ) {
    if (!h(p)) {
      p++;
      continue;
    }
    let m = p + 1;
    for (; m < e.length && h(m); ) m++;
    const g = p;
    if (p = m, g === 0 || m >= e.length || !u(e[g - 1], i) || !u(e[m], i)) continue;
    const y = e.slice(g, m).flat(), w = a.slice(g, m).reduce((v, f) => v + f, 0);
    if (!(y.length < 4 || y.length > 8) && w >= 3 && w <= 30 && (l <= 0 || w <= l) && !u(y, i) && Fe.some((v) => v !== i && u(y, v)))
      for (let v = g; v < m; v++) r[v] = !0;
  }
  return r;
}
function Cu(e, t, n) {
  const r = e.map(() => !1), o = e.flat();
  if (o.length < 100 || e.length < 3) return r;
  let i = 0, s = 0;
  for (const w of Fe) {
    const v = o.filter((f) => Ee(f, w)).length;
    v > s && (i = w, s = v);
  }
  if (s === 0) return r;
  const a = e.map((w) => w.reduce((v, f) => v + f, 0)), c = a.filter((w) => w > 0).sort((w, v) => w - v), l = c.length ? c[Math.floor((c.length - 1) / 2)] : 0, u = (w, v) => w.length > 0 && w.every((f) => Ee(f, v)), d = e.map((w) => !u(w, i) && Fe.some((v) => v !== i && u(w, v))), h = e.reduce((w, v, f) => w + (d[f] ? v.length : 0), 0);
  if (h === 0 || h / o.length > 0.1) return r;
  let p = 0, m = 0;
  if (e.forEach((w, v) => {
    if (!d[v])
      for (const f of w)
        p++, Ee(f, i) && m++;
  }), p === 0 || m / p < 0.97) return r;
  const g = (w) => t[w]?.some((v) => v.startsWith("#") && !v.startsWith("#EXTINF:")) ?? !1, y = (w) => {
    let v;
    for (const f of w ?? []) {
      const b = f.trim();
      if (!b || b.startsWith("#")) continue;
      const x = b.lastIndexOf("/"), M = x >= 0 ? b.slice(0, x) : "";
      if (v === void 0) v = M;
      else if (v !== M) return !0;
    }
    return !1;
  };
  for (let w = 1; w < e.length - 1; w++) {
    const v = e[w], f = a[w];
    !d[w] || v.length < 9 || v.length > 16 || g(w) || y(t[w]) || f >= 3 && f <= 30 && (l <= 0 || f <= 0.5 * l) && (!u(e[w - 1], i) || !u(e[w + 1], i) || (r[w] = !0));
  }
  return r;
}
function ba(e, t) {
  if (!e.length || !t.length) return !1;
  const n = Fe.filter((r) => e.filter((o) => Ee(o, r)).length / e.length >= 0.99);
  return n.length > 0 && n.every((r) => !Ee(t.at(-1), r)) && Fe.some((r) => t.every((o) => Ee(o, r)));
}
function Fu(e, t, n, r, o) {
  if (e.length < 2 || !o.some((v) => v.trim() === "#EXT-X-ENDLIST")) return !1;
  const i = (v) => !/^#EXT-X-(KEY|MAP|BYTERANGE)/.test(v) || v.trim() === "#EXT-X-KEY:METHOD=NONE";
  if (!r.every(i) || !e.every((v) => v.every(i))) return !1;
  const s = (v) => v.startsWith("/") || /^https?:\/\//.test(v), a = n[0], c = n[1];
  if (!s(a) || !s(c) || a === c || n.slice(1).some((v) => v !== c)) return !1;
  const l = t[0];
  if (l.length < 7 || l.length > 16) return !1;
  const u = l[0], d = l.at(-1);
  if (!(u >= 2 && u <= 6 && d > 0 && d < u && d < 3)) return !1;
  const h = (v) => Math.round(v * 1e3);
  if (!l.slice(0, -1).every((v) => h(v) === h(u))) return !1;
  const p = l.reduce((v, f) => v + f, 0), m = t.slice(1).flat(), g = m.reduce((v, f) => v + f, 0);
  if (!(p > 0 && p <= 30 && g >= 120 && p / (p + g) <= 0.1)) return !1;
  const y = /* @__PURE__ */ new Map();
  for (const v of m) h(v) !== h(u) && y.set(h(v), (y.get(h(v)) ?? 0) + 1);
  const w = [...y.values()].filter((v) => v >= 3).length >= 3;
  return m.length >= 30 && (w || ba(m, l));
}
const Du = /^#EXT-X-KEY:METHOD=AES-128,URI="[^"]+",IV=0x[0-9a-fA-F]{32}$/, $u = "#EXT-X-KEY:METHOD=NONE", Zo = (e) => e.startsWith("/") || /^https?:\/\//.test(e), ei = (e) => e.reduce((t, n) => t + n, 0), Uu = (e) => e.some((t) => t.trim().startsWith("#EXT-X-KEY:"));
function ti(e, t, n) {
  const r = e.map((o) => o.trim()).filter((o) => o && !(o.startsWith("#") && !o.startsWith("#EXT")));
  if (r[0] === t) r.shift();
  else if (n) return null;
  if (!r.length || r.length % 2 !== 0) return null;
  for (let o = 0; o < r.length; o += 2)
    if (!/^#EXTINF:[0-9]+(?:\.[0-9]+)?,/.test(r[o]) || r[o + 1].startsWith("#")) return null;
  return r;
}
function Hu(e, t, n, r, o) {
  const i = e.map(() => !1);
  if (e.length < 3 || !o.some((v) => v.trim() === "#EXT-X-ENDLIST")) return i;
  const s = r.filter((v) => v.startsWith("#EXT-X-KEY:")), a = s.length === 0, c = s.length === 1 && Du.test(s[0]);
  if (!a && !c || r.some((v) => /^#EXT-X-(MAP|BYTERANGE|PART|SKIP)/.test(v))) return i;
  const l = n[0];
  if (l !== "" && !Zo(l)) return i;
  const u = c ? s[0] : "", d = $u, h = [], p = [...i];
  let m = "", g = 0, y = 0, w = 0;
  for (let v = 0; v < e.length; v++) {
    const f = t[v], b = ei(f);
    if (w += b, n[v] === l) {
      if (!(b > 0) || a && Uu(e[v]) || !ti(e[v], u, c && v > 0)) return i;
      h.push(...f);
      continue;
    }
    if (!Zo(n[v]) || v === 0 || n[v - 1] !== l || v + 1 < e.length && n[v + 1] !== l) return i;
    const x = ti(e[v], d, c);
    if (!x || f.length < 4 || f.length > 16 || b > 30) return i;
    const M = f[0], E = f.at(-1);
    if (!(M >= 2 && M <= 6 && E > 0 && E < 3 && E < M) || !f.slice(0, -1).every((_) => Math.round(_ * 1e3) === Math.round(M * 1e3))) return i;
    const S = x.join(`
`);
    if (m && S !== m) return i;
    m = S, p[v] = !0, g++, y += b;
  }
  if (g < 1 || g > 5 || h.length < 100 || ei(h) < 120 || y / w > 0.1) return i;
  if (l !== "") {
    for (let v = 0; v < p.length; v++)
      if (p[v] && !ba(h, t[v])) return i;
  }
  return p;
}
const ni = /^#EXT-X-KEY:METHOD=AES-128,URI="[^"]+",IV=0x[0-9a-fA-F]{32}$/, ri = "#EXT-X-KEY:METHOD=NONE", Bu = /^#EXTINF:[0-9]+(?:\.[0-9]+)?,/, Gu = (e) => e.startsWith("#") && !e.startsWith("#EXT"), oi = (e) => e.startsWith("/") || /^https?:\/\//.test(e);
function Wu(e, t, n, r, o) {
  const i = e.map(() => !1);
  if (e.length < 2 || !o.some((g) => g.trim() === "#EXT-X-ENDLIST")) return i;
  const s = ho(r);
  if (po(s)) return i;
  const a = qu(s);
  if (a === null) return i;
  const c = t.map((g) => g.reduce((y, w) => y + w, 0)), l = c.reduce((g, y) => g + y, 0), u = Xu(n, c, l);
  if (!oi(u)) return i;
  let d = "";
  for (let g = 0; g < e.length; g++) {
    if (n[g] !== u) continue;
    const y = Ku(e[g], g === 0, a);
    if (y === null || d !== "" && y !== d) return i;
    d = y;
  }
  if (d === "") return i;
  const h = [...i];
  let p = 0, m = 0;
  for (let g = 0; g < e.length; g++) {
    const y = n[g];
    y === u || !oi(y) || g > 0 && n[g - 1] !== u || g + 1 < e.length && n[g + 1] !== u || !Vu(t[g], c[g]) || !zu(e[g], g === 0, a) || (h[g] = !0, m++, p += c[g]);
  }
  return m === 0 || !(l > 0 && p / l <= 0.1 && m <= 5) ? i : h;
}
function ho(e) {
  return e.map((t) => t.trim()).filter((t) => t && !Gu(t));
}
function po(e) {
  return e.some((t) => /^#EXT-X-(MAP|BYTERANGE|PART|SKIP)/.test(t));
}
function qu(e) {
  const t = e.filter((n) => n.startsWith("#EXT-X-KEY:"));
  return t.length > 1 ? null : t[0] ?? "";
}
function Xu(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map();
  t.forEach((a, c) => {
    const l = e[c];
    !l || l === "\0mixed" || (o.has(l) || r.push(l), o.set(l, (o.get(l) ?? 0) + a));
  });
  let i = "", s = 0;
  for (const a of r) {
    const c = o.get(a);
    c > s && (i = a, s = c);
  }
  return n > 0 && s / n >= 0.5 ? i : "";
}
function wn(e) {
  if (!e.length || e.length % 2 !== 0) return !1;
  for (let t = 0; t < e.length; t += 2)
    if (!Bu.test(e[t]) || e[t + 1].startsWith("#")) return !1;
  return !0;
}
function Ku(e, t, n) {
  const r = ho(e);
  return po(r) ? null : t ? ni.test(n) && wn(r) ? n : null : r.length > 0 && ni.test(r[0]) && wn(r.slice(1)) ? r[0] : null;
}
function zu(e, t, n) {
  const r = ho(e);
  return po(r) ? !1 : t ? n === ri && wn(r) : r.length > 0 && r[0] === ri && wn(r.slice(1));
}
function Vu(e, t) {
  if (e.length < 4 || e.length > 16 || !(t > 0 && t <= 30)) return !1;
  const n = e[0], r = e.at(-1);
  if (!(n >= 2 && n <= 6 && r > 0 && r < 3 && r < n)) return !1;
  const o = Math.round(n * 1e3);
  return e.slice(0, -1).every((i) => Math.round(i * 1e3) === o);
}
const Ea = "#EXT-X-KEY:METHOD=NONE", ju = /^#EXTINF:[0-9]+(?:\.[0-9]+)?,/, Yu = (e) => e.startsWith("#") && !e.startsWith("#EXT"), ii = (e) => e.startsWith("/") || /^https?:\/\//.test(e), Tr = (e) => e.toFixed(3);
function Qu(e, t, n, r, o) {
  const i = e.map(() => !1);
  if (e.length < 3 || !o.some((f) => f.trim() === "#EXT-X-ENDLIST")) return i;
  const s = mo(r);
  if (go(s)) return i;
  const a = Ju(s);
  if (a === null || a !== "" && a !== Ea) return i;
  const c = t.map((f) => f.reduce((b, x) => b + x, 0)), l = c.reduce((f, b) => f + b, 0), u = Zu(n, c, l);
  if (!ii(u)) return i;
  const d = ed(t);
  let h = 0;
  for (let f = 0; f < e.length; f++)
    if (n[f] === u) {
      if (!nd(e[f])) return i;
      h += c[f];
    }
  if (h < 120) return i;
  const p = [], m = [], g = /* @__PURE__ */ new Map();
  for (let f = 0; f < e.length; f++) {
    const b = n[f];
    if (b === u || !ii(b) || !td(f, n, u)) continue;
    const x = rd(e[f], t[f], d);
    x !== null && (g.has(x.fp) || m.push(x.fp), g.set(x.fp, (g.get(x.fp) ?? 0) + 1), p.push({ i: f, fp: x.fp, d: x.d }));
  }
  let y = "";
  for (const f of m)
    if (!((g.get(f) ?? 0) < 2)) {
      if (y !== "") return i;
      y = f;
    }
  if (y === "") return i;
  const w = [...i];
  let v = 0;
  for (const f of p)
    f.fp === y && (w[f.i] = !0, v += f.d);
  return l > 0 && (v / l <= 0.15 || v <= 60) ? w : i;
}
function mo(e) {
  return e.map((t) => t.trim()).filter((t) => t && !Yu(t));
}
function go(e) {
  return e.some((t) => /^#EXT-X-(MAP|BYTERANGE|PART|SKIP)/.test(t));
}
function Ju(e) {
  const t = e.filter((n) => n.startsWith("#EXT-X-KEY:"));
  return t.length > 1 ? null : t[0] ?? "";
}
function Zu(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map();
  t.forEach((a, c) => {
    const l = e[c];
    !l || l === "\0mixed" || (o.has(l) || r.push(l), o.set(l, (o.get(l) ?? 0) + a));
  });
  let i = "", s = 0;
  for (const a of r) {
    const c = o.get(a);
    c > s && (i = a, s = c);
  }
  return n > 0 && s / n >= 0.5 ? i : "";
}
function ed(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  let r = 0;
  for (const s of e)
    for (const a of s) {
      const c = Tr(a);
      n.has(c) || t.push(c), n.set(c, (n.get(c) ?? 0) + 1), r++;
    }
  let o = "", i = 0;
  for (const s of t) {
    const a = n.get(s);
    a > i && (o = s, i = a);
  }
  return r > 0 && i / r >= 0.7 ? o : "";
}
function td(e, t, n) {
  const r = e > 0 && t[e - 1] === n, o = e + 1 < t.length && t[e + 1] === n;
  return e === 0 ? o : e === t.length - 1 ? r : r && o;
}
function xa(e) {
  if (!e.length || e.length % 2 !== 0) return !1;
  for (let t = 0; t < e.length; t += 2)
    if (!ju.test(e[t]) || e[t + 1].startsWith("#")) return !1;
  return !0;
}
function nd(e) {
  const t = mo(e);
  return t.some((n) => n.startsWith("#EXT-X-KEY:")) || go(t) ? !1 : xa(t);
}
function rd(e, t, n) {
  if (t.length < 2 || t.length > 3) return null;
  let r = 0;
  const o = [];
  for (const s of t) {
    if (Tr(s) === n) return null;
    r += s, o.push(Tr(s));
  }
  if (r < 3 || r > 30) return null;
  let i = mo(e);
  if (go(i)) return null;
  if (i[0]?.startsWith("#EXT-X-KEY:")) {
    if (i[0] !== Ea) return null;
    i = i.slice(1);
  }
  return xa(i) ? { fp: o.join(","), d: r } : null;
}
const si = "#EXT-X-KEY:METHOD=NONE", od = /^#EXTINF:[0-9]+(?:\.[0-9]+)?,/, id = (e) => e.startsWith("#") && !e.startsWith("#EXT"), ai = (e) => e.startsWith("/") || /^https?:\/\//.test(e), Sa = (e) => e.toFixed(3);
function sd(e, t, n, r, o) {
  const i = e.map(() => !1);
  if (e.length < 3 || !o.some((f) => f.trim() === "#EXT-X-ENDLIST")) return i;
  const s = Ma(r);
  if (Aa(s)) return i;
  const a = t.map((f) => f.reduce((b, x) => b + x, 0)), c = a.reduce((f, b) => f + b, 0), l = ad(n, a, c);
  if (!ai(l)) return i;
  const u = cd(t);
  if (u === "") return i;
  const d = dd(s);
  if (d === null) return i;
  let h = 0;
  for (let f = 0; f < e.length; f++) n[f] === l && (h += a[f]);
  if (h < 120) return i;
  const p = [], m = [], g = /* @__PURE__ */ new Map();
  for (let f = 0; f < e.length; f++) {
    const b = n[f];
    if (b === l || !ai(b) || !ld(f, n, l)) continue;
    const x = fd(e[f], t[f], u, f === 0, d);
    x !== null && (g.has(x.fp) || m.push(x.fp), g.set(x.fp, (g.get(x.fp) ?? 0) + 1), p.push({ i: f, fp: x.fp, d: x.d }));
  }
  let y = "";
  for (const f of m)
    if (!((g.get(f) ?? 0) < 2)) {
      if (y !== "") return i;
      y = f;
    }
  if (y === "") return i;
  const w = [...i];
  let v = 0;
  for (const f of p)
    f.fp === y && (w[f.i] = !0, v += f.d);
  return c > 0 && (v / c <= 0.1 || v <= 60) ? w : i;
}
function Ma(e) {
  return e.map((t) => t.trim()).filter((t) => t && !id(t));
}
function Aa(e) {
  return e.some((t) => /^#EXT-X-(MAP|BYTERANGE|PART|SKIP)/.test(t));
}
function ad(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map();
  t.forEach((a, c) => {
    const l = e[c];
    !l || l === "\0mixed" || (o.has(l) || r.push(l), o.set(l, (o.get(l) ?? 0) + a));
  });
  let i = "", s = 0;
  for (const a of r) {
    const c = o.get(a);
    c > s && (i = a, s = c);
  }
  return n > 0 && s / n >= 0.5 ? i : "";
}
function cd(e) {
  const t = [], n = /* @__PURE__ */ new Map();
  let r = 0;
  for (const s of e)
    for (const a of s) {
      const c = Sa(a);
      n.has(c) || t.push(c), n.set(c, (n.get(c) ?? 0) + 1), r++;
    }
  let o = "", i = 0;
  for (const s of t) {
    const a = n.get(s);
    a > i && (o = s, i = a);
  }
  return r > 0 && i / r >= 0.7 ? o : "";
}
function ld(e, t, n) {
  const r = e > 0 && t[e - 1] === n, o = e + 1 < t.length && t[e + 1] === n;
  return e === 0 ? o : e === t.length - 1 ? r : r && o;
}
function ud(e) {
  if (!e.length || e.length % 2 !== 0) return !1;
  for (let t = 0; t < e.length; t += 2)
    if (!od.test(e[t]) || e[t + 1].startsWith("#")) return !1;
  return !0;
}
function dd(e) {
  const t = e.filter((n) => n.startsWith("#EXT-X-KEY:"));
  return t.length > 1 ? null : t[0] ?? "";
}
function fd(e, t, n, r, o) {
  if (t.length < 4 || t.length > 8) return null;
  let i = 0, s = 0, a = 0;
  const c = [];
  for (const u of t) {
    i += u;
    const d = Sa(u);
    c.push(d), d === n ? s++ : a++;
  }
  if (s === 0 || a === 0 || i < 3 || i > 30) return null;
  let l = Ma(e);
  if (Aa(l)) return null;
  if (l[0]?.startsWith("#EXT-X-KEY:")) {
    if (l[0] !== si) return null;
    l = l.slice(1);
  } else if (!r || o !== "" && o !== si) return null;
  return ud(l) ? { fp: c.join(","), d: i } : null;
}
const bn = "#EXT-X-KEY:METHOD=NONE", hd = /^#EXTINF:[0-9]+(?:\.[0-9]+)?,/, pd = (e) => e.startsWith("#") && !e.startsWith("#EXT"), md = (e) => /^https?:\/\//.test(e);
function gd(e, t, n, r, o) {
  const i = { shape: !1, hits: e.map(() => !1) };
  if (e.length < 3 || !o.some((b) => b.trim() === "#EXT-X-ENDLIST")) return i;
  const s = _a(r);
  if (Ta(s)) return i;
  const a = s.filter((b) => b.startsWith("#EXT-X-KEY:"));
  if (a.length > 1) return i;
  const c = a[0] ?? "";
  if (c !== "" && c !== bn) return i;
  const l = t.map((b) => b.reduce((x, M) => x + M, 0)), u = l.reduce((b, x) => b + x, 0), d = vd(n, l, u);
  if (d === "") return i;
  const h = e.map(() => ""), p = [], m = /* @__PURE__ */ new Map();
  for (let b = 0; b < e.length; b++) {
    if (n[b] === d || !md(n[b])) continue;
    const x = yd(e[b], t[b], b === 0, c);
    x !== null && (m.has(x) || p.push(x), m.set(x, (m.get(x) ?? 0) + 1), h[b] = x);
  }
  let g = "";
  for (const b of p)
    if (!((m.get(b) ?? 0) < 2)) {
      if (g !== "") return i;
      g = b;
    }
  if (g === "") return i;
  const y = { shape: !0, hits: e.map(() => !1) }, w = e.map(() => !1);
  let v = 0, f = 0;
  for (let b = 0; b < e.length; b++) {
    if (h[b] === g) {
      w[b] = !0, v += l[b], f++;
      continue;
    }
    if (e[b].some((x) => {
      const M = x.trim();
      return M.startsWith("#EXT-X-KEY:") && M !== bn;
    })) return y;
  }
  return f > 30 || !(u > 0) || v / u > 0.1 || u - v < 600 ? y : { shape: !0, hits: w };
}
function yd(e, t, n, r) {
  if (t.length < 4 || t.length > 8) return null;
  const o = t.reduce((a, c) => a + c, 0);
  if (o < 3 || o > 30) return null;
  let i = _a(e);
  if (Ta(i)) return null;
  if (i[0]?.startsWith("#EXT-X-KEY:")) {
    if (i[0] !== bn) return null;
    i = i.slice(1);
  } else if (!n || r !== bn) return null;
  if (!i.length || i.length % 2 !== 0) return null;
  const s = [];
  for (let a = 0; a < i.length; a += 2) {
    if (!hd.test(i[a]) || i[a + 1].startsWith("#")) return null;
    s.push((parseFloat(i[a].slice(8)) || 0).toFixed(3) + " " + i[a + 1]);
  }
  return s.join(`
`);
}
function _a(e) {
  return e.map((t) => t.trim()).filter((t) => t && !pd(t));
}
function Ta(e) {
  return e.some((t) => /^#EXT-X-(MAP|BYTERANGE|PART|SKIP)/.test(t));
}
function vd(e, t, n) {
  const r = [], o = /* @__PURE__ */ new Map();
  t.forEach((a, c) => {
    const l = e[c];
    !l || l === "\0mixed" || (o.has(l) || r.push(l), o.set(l, (o.get(l) ?? 0) + a));
  });
  let i = "", s = 0;
  for (const a of r) {
    const c = o.get(a);
    c > s && (i = a, s = c);
  }
  return n > 0 && s / n >= 0.5 ? i : "";
}
const ka = "# interstitials-stripped";
function wd(e) {
  return e.some((t) => t.trim() === ka);
}
function bd(e, t, n, r) {
  const o = t.map((a, c) => (c ? `#EXT-X-DISCONTINUITY
` : "") + a.join(`
`)).join(`
`), s = (e.length ? e.join(`
`) + `
` : "") + (r ? ka + `
` : "") + o;
  return n.length ? s + `
` + n.join(`
`) : s;
}
function Ed(e, t, n = kr, r) {
  class o extends e {
    load(s, a, c) {
      if (s.type === "manifest" || s.type === "level") {
        const u = c.onSuccess;
        c.onSuccess = (d, h, p, m) => {
          const g = typeof d.url == "string" && d.url ? d.url : void 0;
          d.data, typeof d.data == "string" && n(g) && (d.data = Gd(d.data, t)), u(d, h, p, m);
        };
      }
      super.load(s, a, c);
    }
  }
  return o;
}
const ut = 60, Kn = 0.3, Xe = 5, xd = 0.5, Sd = 0.7, Md = 3, wt = 0.1, Ad = 0.8, ci = 15, _d = 0.15, Td = /(?:^|\/)209[0-9]\/(?:0[1-9]|1[0-2])\/video(?:\/|$)/, yo = "\0mixed", kr = () => Xt("hlsFilter.enabled"), kd = (e) => e.reduce((t, n) => t + (n.startsWith("#EXTINF") && parseFloat(n.slice(8)) || 0), 0);
function Ld(e) {
  let t = null;
  for (const n of e) {
    const r = n.trim();
    if (!r || r.startsWith("#")) continue;
    const o = r.lastIndexOf("/"), i = o < 0 ? "" : r.slice(0, o);
    if (t === null) t = i;
    else if (t !== i) return yo;
  }
  return t ?? "";
}
function Rd(e) {
  const t = e.findIndex((n) => n.startsWith("#EXTINF"));
  return t < 0 ? [e, []] : [e.slice(0, t), e.slice(t)];
}
function Id(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t].trim();
    if (n && !n.startsWith("#")) return [e.slice(0, t + 1), e.slice(t + 1)];
  }
  return [e, []];
}
function me(e) {
  const t = [];
  for (const n of e) {
    if (!n.startsWith("#EXTINF")) continue;
    const r = parseFloat(n.slice(8));
    r > 0 && t.push(r);
  }
  return t;
}
function La(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  for (const i of e)
    for (const s of me(i)) {
      const a = ge(s);
      t.set(a, (t.get(a) ?? 0) + 1), n++;
    }
  let r = "", o = 0;
  for (const [i, s] of t) s > o && (r = i, o = s);
  return { main: r, best: o, total: n };
}
function Nd(e) {
  const { main: t, best: n, total: r } = La(e);
  return r > 0 && n / r >= Sd ? t : "";
}
function Od(e) {
  const { main: t, total: n } = La(e);
  return n > 0 ? t : "";
}
function Pd(e) {
  if (!e.length) return !1;
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  for (const r of e) {
    const o = ge(r), i = (t.get(o) ?? 0) + 1;
    t.set(o, i), i > n && (n = i);
  }
  return n >= Math.max(Md, Math.ceil(e.length / 2));
}
function Cd(e, t) {
  return !e.length || e.some((n) => ge(n) === t) ? !1 : Pd(e);
}
function Fd(e, t, n) {
  return !e.length || !t || t.endsWith("0") || !(n > 0 && n <= ut) ? !1 : e.every((r) => {
    const o = ge(r);
    return o !== t && o.endsWith("0");
  });
}
function Dd(e, t, n) {
  if (!Ra(e, t, n)) return !1;
  const r = e[e.length - 1];
  return r < e[0] && ge(r) !== ge(e[0]);
}
function Ra(e, t, n) {
  if (e.length < 7 || e.length > 9) return !1;
  const r = e[e.length - 1];
  if (!(r > 0 && r < 3)) return !1;
  const o = ge(e[0]);
  return !(!e.slice(0, -1).every((i) => ge(i) === o) || (e.length === 9 || !n) && (!t || o === t));
}
function $d(e, t) {
  if (!t || e.length < 4 || e.length > 8) return !1;
  const n = ge(e[0]);
  return !n || n === t ? !1 : e.every((r) => ge(r) === n);
}
function Ud(e, t, n, r, o) {
  const i = n > 0 && n <= ut;
  return i && Dd(e, t, r) || i && r && $d(e, o) ? !0 : !r || !t ? !1 : Cd(e, t) || Fd(e, t, n);
}
function Hd(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  for (const i of e) {
    if (!(i > 0)) continue;
    const s = ge(i);
    t.set(s, (t.get(s) ?? 0) + 1), n++;
  }
  let r = "", o = 0;
  for (const [i, s] of t) s > o && (r = i, o = s);
  return n > 0 && o / n >= Ad ? r : "";
}
function Bd(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  e.forEach((s, a) => {
    s && s !== yo && r.set(s, (r.get(s) ?? 0) + t[a]);
  });
  let o = "", i = 0;
  for (const [s, a] of r) a > i && (o = s, i = a);
  return n > 0 && i / n >= xd ? o : "";
}
function Gd(e, t) {
  if (!e.includes("#EXT-X-DISCONTINUITY")) return e;
  const n = e.split(/\r?\n/);
  if (wd(n)) return e;
  const r = [[]];
  for (const $ of n)
    $.trim() === "#EXT-X-DISCONTINUITY" ? r.push([]) : r[r.length - 1].push($);
  const [o, i] = Rd(r[0]), s = i.length ? [i, ...r.slice(1)] : r.slice(1);
  let a = [];
  if (s.length) {
    const [$, j] = Id(s[s.length - 1]);
    s[s.length - 1] = $, a = j;
  }
  const c = ($) => {
    const j = Math.floor($ / 60), re = String(Math.round($) % 60).padStart(2, "0");
    return j >= 60 ? Math.floor(j / 60) + ":" + String(j % 60).padStart(2, "0") + ":" + re : j + ":" + re;
  }, l = s.map(kd), u = s.map(Ld), d = l.reduce(($, j) => $ + j, 0), h = Bd(u, l, d), p = Nd(s), m = Hd(l), g = ($) => {
    const j = u[$];
    return j === yo ? !1 : h === "" ? j === "" : j === h;
  }, y = ($) => {
    const j = l[$];
    return j > 0 && j <= ut && g($);
  }, w = ($) => !(!y($) || _r(me(s[$]), p)), v = ($) => l[$] > 0 && h !== "" && u[$] !== "" && u[$] !== h && Td.test(u[$]), f = Od(s), b = ($) => Ud(me(s[$]), p, l[$], g($), f), x = ($) => b($) || l[$] > 0 && l[$] <= ut && Ra(me(s[$]), p, g($)), M = ($) => {
    if (m === "" || p === "" || !g($)) return !1;
    const j = l[$];
    if (!(j >= ci && j <= ut) || ge(j) === m || _r(me(s[$]), p)) return !1;
    const re = me(s[$]).filter((Ne) => Ne >= _d);
    return re.length > 0 && re.some((Ne) => ge(Ne) !== p);
  }, E = Hu(s, s.map(me), u, o, a), S = E.some(Boolean), _ = s.map(me), A = Wu(s, _, u, o, a), T = A.some(Boolean), I = Qu(s, _, u, o, a), R = I.some(Boolean), k = gd(s, _, u, o, a), L = sd(s, _, u, o, a).map(($, j) => $ || k.hits[j]), P = L.some(Boolean), D = Fu(s, s.map(me), u, o, a), H = Nu(s.map(me), s, g), K = Ou(s.map(me), s, g), W = ($) => {
    const j = l.reduce((re, Ne, du) => re + ($[du] ? Ne : 0), 0);
    return d > 0 && j / d <= wt && $.filter(Boolean).length <= Xe;
  }, z = W(H), Q = W(K), ie = s.map(($) => me($).length), se = Lu(l), V = ($) => Ru($, s.length, l[$], me(s[$]), ie, f, se, g($), ci), te = l.reduce(($, j, re) => $ + (V(re) ? j : 0), 0), ee = l.reduce(($, j, re) => $ + (V(re) ? 1 : 0), 0), ae = d > 0 && te / d <= wt && ee <= Xe && Iu(l, ie, ut), F = l.reduce(($, j, re) => $ + (y(re) ? j : 0), 0), O = l.reduce(($, j, re) => $ + (v(re) ? j : 0), 0), q = l.reduce(($, j, re) => $ + (x(re) ? j : 0), 0), Y = l.reduce(($, j, re) => $ + (M(re) ? j : 0), 0), C = l.reduce(($, j, re) => $ + (y(re) ? 1 : 0), 0), U = l.reduce(($, j, re) => $ + (v(re) ? 1 : 0), 0), B = l.reduce(($, j, re) => $ + (x(re) ? 1 : 0), 0), ne = l.reduce(($, j, re) => $ + (M(re) ? 1 : 0), 0), oe = !(p === "" && k.shape) && d > 0 && F / d <= Kn && C <= Xe, X = s.map(
    ($, j) => Au(me(s[j]), p, l[j], g(j))
  ), Z = l.reduce(($, j, re) => $ + (X[re] ? j : 0), 0), fe = X.filter(Boolean).length, ve = !oe && p !== "" && fe > 0 && d > 0 && Z / d <= Kn && fe <= Xe, De = d > 0 && O / d <= Kn && U <= Xe, qe = d > 0 && q / d <= wt && B <= Xe, xe = d > 0 && Y / d <= wt && ne <= Xe, Se = Pu(s.map(me), s, g);
  let zt = 0;
  const qn = l.reduce(($, j, re) => Se[re] ? ((re === 0 || !Se[re - 1]) && (zt += 1), $ + j) : $, 0), le = d > 0 && qn / d <= wt && zt <= Xe, $e = Cu(s.map(me), s), ot = W($e), lu = ($) => (
    // H validates every retained group; a near-edge insertion must not let A delete its short movie neighbor.
    S ? E[$] : oe && w($) || ve && X[$] || De && v($) || qe && b($) || xe && M($) || ae && V($) || z && H[$] || Q && K[$] || le && Se[$] || ot && $e[$] || D && $ === 0 || T && A[$] || R && I[$] || P && L[$]
  );
  if (!oe && !ve && !De && !qe && !xe && !ae && !z && !Q && !le && !ot && !D && !S && !T && !R && !P) return e;
  let Qo = 0;
  const Vt = [], uu = s.filter(($, j) => {
    const re = Qo;
    return Qo += l[j], lu(j) ? (Vt.push({
      pos: c(re),
      dur: +l[j].toFixed(1),
      files: $.filter((Ne) => Ne && !Ne.startsWith("#")).map((Ne) => Ne.trim().split("/").pop() ?? "")
    }), !1) : !0;
  });
  return Vt.length && t && t(Vt), bd(o, uu, a, Vt.length > 0);
}
const Wd = 2e4, qd = 1, li = 30;
function Xd(e, t) {
  return e.start - li <= t.end && t.start - li <= e.end;
}
function ui(e, t, n, r) {
  const o = Math.max(e, n), i = Math.min(t, r);
  return i > o ? i - o : 0;
}
function Kd(e, t) {
  const n = ui(e.x, e.x + e.w, t.x, t.x + t.w) * ui(e.y, e.y + e.h, t.y, t.y + t.h), r = e.w * e.h + t.w * t.h - n;
  return r > 0 ? n / r : 0;
}
function zd(e, t, n) {
  if (e.mode === "skip" && n) {
    n({
      start: e.start,
      end: e.end,
      reason: "shared-rule",
      disposition: "skip"
    });
    return;
  }
  return t.add(e), e;
}
function di(e, t) {
  return t.some((n) => n.mode === "skip" != (e.mode === "skip") || !Xd(n, e) ? !1 : e.mode === "skip" || Kd(n, e) >= 0.5);
}
function Vd(e) {
  const t = e.shield, n = [], r = /* @__PURE__ */ new Set();
  let o = null, i = !1;
  const s = new AbortController(), a = t.remove.bind(t);
  t.remove = (l) => {
    l && l.source === "crowd" && n.push(l), a(l);
  };
  async function c() {
    if (!i)
      try {
        const l = await co(
          "/api/rules?merged=1&url=" + encodeURIComponent(e.videoUrl ?? ""),
          { signal: s.signal }
        );
        if (i || !l.ok) return;
        const u = await l.json();
        if (i) return;
        const d = (u.rules || []).filter(
          (h) => h.confirmations >= qd && !di(h, t.rules) && !di(h, n)
        );
        if (!d.length) return;
        d.forEach((h) => {
          const p = zd({
            start: h.start,
            end: h.end,
            x: h.x,
            y: h.y,
            w: h.w,
            h: h.h,
            mode: h.mode || void 0,
            source: "crowd",
            confirmations: h.confirmations
            // 溯源：调试台"规则清单"展示确认数
          }, t, e.onInterstitial);
          p && r.add(p);
        }), console.info("[EMPRulesSync] 同步 " + d.length + " 条众包规则:", JSON.stringify(d)), e.notice && e.notice("已同步 " + d.length + " 条其他观众的屏蔽规则", 6e3);
      } catch {
      }
  }
  return Xt("rules.sync") ? (c(), o = setInterval(c, Wd)) : console.info("[EMPRulesSync] 未启动（" + Re("rules.sync") + "=0）"), {
    pull: c,
    stop() {
      if (!i) {
        i = !0, s.abort(), o && clearInterval(o);
        for (const l of r) a(l);
        r.clear(), t.remove !== a && (t.remove = a);
      }
    }
  };
}
const Me = Symbol.for("player.media.preroll");
function jd(e) {
  const t = e, n = { ads: [], epoch: 0, known: !0 };
  t[Me] = n;
  const r = () => {
    n.ads.length && n.epoch++;
  }, o = e;
  return o.addEventListener?.("seeking", r), () => {
    n.epoch++, o.removeEventListener?.("seeking", r);
  };
}
function Le(e) {
  return e[Me]?.ads ?? [];
}
function fi(e, t, n = !0) {
  const r = e;
  r[Me] ??= { ads: [], epoch: 0, known: !0 }, JSON.stringify(r[Me].ads) !== JSON.stringify(t) && r[Me].epoch++, r[Me].ads = t, r[Me].known = n;
}
function ce(e, t = e.currentTime) {
  return Le(e).some((n) => t >= n.start && t < n.start + n.duration);
}
function J(e, t = e.currentTime) {
  const n = Le(e), r = n.reduce((o, i) => o + Math.min(i.duration, Math.max(0, t - i.start)), 0);
  return n.length ? Math.max(0, t - r) : t;
}
function mt(e, t) {
  let n = 0;
  for (const r of Le(e)) {
    if (r.start - n > t) break;
    n += r.duration;
  }
  return t + n;
}
function Ve(e) {
  const t = Le(e);
  return t.length ? Math.max(0, Number(e.duration) - t.reduce((n, r) => n + r.duration, 0)) : Number(e.duration);
}
function vo(e) {
  const t = e[Me], n = t?.epoch;
  return () => !ce(e) && e[Me] === t && t?.epoch === n;
}
function Lr(e, t) {
  const n = Le(e);
  if (t.url) {
    const r = t.byteRange?.length ? `${t.byteRange[0]}-${t.byteRange[1] - 1}` : "";
    return n.some((o) => o.segments.some((i) => i.url === t.url && i.byteRange === r));
  }
  return n.some((r) => Number(t.start) < r.start + r.duration && Number(t.start) + Number(t.duration) > r.start);
}
function zn(e) {
  return e[Me]?.known !== !1;
}
function Yd(e, t = !1) {
  const n = e[Me];
  t && n && n.epoch++;
  const r = n?.epoch;
  return () => e[Me] === n && n?.epoch === r;
}
function Qd(e, t, n) {
  if (!Array.isArray(n) || n.length > 5 || !e.includes("#EXT-X-ENDLIST") || e.includes("#EXT-X-STREAM-INF:")) return [];
  const r = [];
  let o = 0, i = 0, s = 0, a = "", c = 0, l = "";
  for (const p of e.split(/\r?\n/)) {
    const m = p.trim();
    if (m.startsWith("#EXT-X-MEDIA-SEQUENCE:")) s = Number(m.slice(22));
    else if (m.startsWith("#EXTINF:")) i = Number(m.slice(8).split(",")[0]);
    else if (m.startsWith("#EXT-X-BYTERANGE:")) a = m.slice(17);
    else if (m && !m.startsWith("#")) {
      if (!Number.isFinite(i) || i <= 0) return [];
      let g;
      try {
        g = new URL(m, t).href;
      } catch {
        return [];
      }
      let y = "";
      if (a) {
        const [w, v] = a.split("@").map(Number), f = v ?? (g === l ? c : 0);
        if (!w || w < 0 || !Number.isFinite(f)) return [];
        c = f + w, y = `${f}-${c - 1}`;
      } else c = 0;
      r.push({ url: g, byteRange: y, start: o, duration: i }), l = g, o += i, i = 0, a = "";
    }
  }
  const u = [], d = /* @__PURE__ */ new Set();
  let h = s - 1;
  for (const p of n) {
    const m = p;
    if (!m || typeof m.id != "string" || !m.id || m.id.length > 128 || d.has(m.id) || !Number.isSafeInteger(m.first) || !Number.isSafeInteger(m.last) || m.first < s || m.first <= h || m.last < m.first || m.last - s >= r.length || !Number.isFinite(m.start) || !Number.isFinite(m.duration) || m.duration <= 0) return [];
    const g = r.slice(m.first - s, m.last - s + 1);
    if (Math.abs(g[0].start - m.start) > 1e-3 || Math.abs(g.reduce((y, w) => y + w.duration, 0) - m.duration) > 1e-3) return [];
    u.push({ id: m.id, start: m.start, duration: m.duration, segments: g.map(({ url: y, byteRange: w }) => ({ url: y, byteRange: w })) }), h = m.last, d.add(m.id);
  }
  return u;
}
const En = /* @__PURE__ */ (() => {
  let e = null;
  return () => {
    if (e) return e;
    const t = new URLSearchParams(location.search).get("client");
    if (t) return e = t;
    let n = We("clientId");
    return n || (n = "c-" + (crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10)), Ut("clientId", n)), e = n;
  };
})();
let wo = () => ({
  enabled: !1,
  reason: "P2P 未接入",
  trackers: [],
  peers: 0,
  p2pBytes: 0,
  httpBytes: 0,
  uploadBytes: 0,
  segsP2p: 0,
  segsHttp: 0,
  p2pRatio: 0,
  storeMb: 0,
  storeSegs: 0,
  trimmedLast: 0,
  trimOk: !1
});
function Jd(e) {
  wo = e;
}
const Zd = () => uo(), ef = 30, tf = 15e3;
let Ge = null, $n = !0;
function hi(e = !0) {
  $n = e, e || (Ge = null);
}
function Ia() {
  return {
    url: "",
    video: null,
    measuredBps: 0,
    fragHash: null,
    quality: null,
    speed: [],
    ttffMs: null,
    stallCount: 0,
    stallMs: 0,
    removedGroups: [],
    rulesProvider: null
  };
}
function nf(e, t, n) {
  if (!$n) return Ia();
  const r = {
    url: n,
    video: t,
    measuredBps: 0,
    fragHash: null,
    quality: null,
    speed: [],
    ttffMs: null,
    stallCount: 0,
    stallMs: 0,
    removedGroups: [],
    rulesProvider: Ge ? Ge.rulesProvider : null
    // 换片保留 provider
  };
  Ge = r;
  const o = Zd().Events, i = [];
  e.on(o.FRAG_LOADED, (d, h) => {
    if (!h.frag || h.frag.type !== "main") return;
    const p = h.frag.stats;
    if (p && p.loading && p.loading.end > p.loading.start) {
      const g = p.loading.end - p.loading.start;
      r.speed.push({
        mbps: +(p.loaded * 8 / g / 1e3).toFixed(2),
        // bytes*8 / ms / 1000 = Mbps
        ttfbMs: Math.round(p.loading.first - p.loading.start)
      }), r.speed.length > ef && r.speed.shift();
    }
    const m = p && (p.total || p.loaded);
    if (h.frag.duration > 0 && m && (i.push(m * 8 / h.frag.duration), i.length > 5 && i.shift(), r.measuredBps = i.reduce((g, y) => g + y, 0) / i.length), !Lr(t, h.frag) && !r.fragHash && h.payload && h.payload.byteLength > 0) {
      const g = h.payload.slice(0);
      of(g).then((y) => {
        r.fragHash = y, console.info("[EMPTelemetry] 内容指纹分片 hash=" + y);
      });
    }
  }), e.on(o.LEVEL_SWITCHED, (d, h) => {
    const p = e.levels && e.levels[h.level];
    p && (r.quality = {
      level: h.level,
      width: p.width || 0,
      height: p.height || 0,
      bitrateKbps: Math.round((p.bitrate || 0) / 1e3)
    });
  });
  let s = null, a = null;
  const c = () => {
    s === null && (s = performance.now());
  }, l = () => {
    s !== null && r.ttffMs === null && (r.ttffMs = Math.round(performance.now() - s)), a !== null && (r.stallMs += Math.round(performance.now() - a), a = null);
  }, u = () => {
    r.ttffMs !== null && a === null && (a = performance.now(), r.stallCount++);
  };
  return t.addEventListener("play", c), t.addEventListener("playing", l), t.addEventListener("waiting", u), e.on(o.DESTROYING, () => {
    t.removeEventListener("play", c), t.removeEventListener("playing", l), t.removeEventListener("waiting", u);
  }), r.setRemoved = (d) => {
    r.removedGroups = d || [], sf(r);
  }, r.snapshot = () => rf(r, t), r;
}
function bo(e, t) {
  const n = Math.round(Ve(t) || 0);
  return e.fragHash && n ? e.fragHash + "_" + n : null;
}
function rf(e, t) {
  const n = e.rulesProvider ? e.rulesProvider() : [], r = n.filter((d) => d.mode !== "skip"), o = n.filter((d) => d.mode === "skip"), i = (d) => d.reduce((h, p) => h + Math.max(0, (p.end || 0) - (p.start || 0)), 0), s = e.removedGroups.reduce((d, h) => d + h.dur, 0), a = s + i(o) + i(r), c = Ve(t) || 0, l = [];
  r.length && l.push("叠加贴片"), o.length && l.push("压制插播"), e.removedGroups.length && l.push("分片插播");
  const u = (d) => d.length ? d.reduce((h, p) => h + p, 0) / d.length : 0;
  return {
    videoUrl: e.url,
    fingerprint: bo(e, t),
    quality: e.quality,
    speed: {
      avgMbps: e.speed.length ? +u(e.speed.map((d) => d.mbps)).toFixed(2) : null,
      ttfbMs: e.speed.length ? Math.round(u(e.speed.map((d) => d.ttfbMs))) : null,
      samples: e.speed.length
    },
    qoe: { ttffMs: e.ttffMs, stallCount: e.stallCount, stallMs: e.stallMs },
    ads: {
      segmentGroups: e.removedGroups.length,
      segmentSec: +s.toFixed(1),
      overlayRules: r.length,
      skipRules: o.length,
      forms: l,
      densityPct: c ? +(a / c * 100).toFixed(1) : null
    },
    // 迁移前此处是 `global.EMPP2P ? ... : null`（p2p 脚本可能没加载）。
    // 现在走注入：未注入或 P2P 被摘除时是全零快照，消费侧读到的数值不变
    p2p: wo(),
    generatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function of(e) {
  try {
    const t = await crypto.subtle.digest("SHA-256", e);
    return [...new Uint8Array(t).slice(0, 8)].map((n) => n.toString(16).padStart(2, "0")).join("");
  } catch {
    const n = new Uint8Array(e);
    let r = 5381;
    for (let o = 0; o < n.length; o += 7) r = (r * 33 ^ n[o]) >>> 0;
    return "djb2-" + r.toString(16);
  }
}
function sf(e) {
  if (!$n || !e.removedGroups.length || e.adIntelSent || !/^https?:$/.test(location.protocol) || !Xt("telemetry.enabled")) return;
  e.adIntelSent = !0;
  const t = {
    clientId: En(),
    fingerprint: e.video && bo(e, e.video) || "",
    // 清单阶段指纹通常未就绪，允许为空
    url: e.url,
    groups: e.removedGroups.map((n) => ({ pos: n.pos, dur: n.dur, files: n.files }))
  };
  co("/api/adintel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  }).then(
    (n) => console.info(
      n.ok ? "[EMPTelemetry] 🧠 已上报清单广告情报（" + t.groups.length + " 组插播）" : "[EMPTelemetry] 广告情报上报失败 HTTP " + n.status
    )
  ).catch((n) => console.info("[EMPTelemetry] 广告情报上报失败: " + n.message));
}
let pi = 0, mi = 0, gi = 0, Vn = 0;
function af() {
  if (!$n) return;
  const e = Ge;
  if (!e || !e.video || !e.url || !/^https?:$/.test(location.protocol) || !Xt("telemetry.enabled")) return;
  const t = e.video;
  if (t.paused || !t.videoWidth) return;
  const n = wo(), r = performance.now(), o = n.uploadBytes, i = Math.max(0, o - pi), s = Math.max(0, n.p2pBytes - mi), a = Math.max(0, n.httpBytes - gi), c = Vn ? +(i * 8 / (r - Vn) / 1e3).toFixed(2) : 0;
  pi = o, mi = n.p2pBytes, gi = n.httpBytes, Vn = r;
  const l = e.speed.length ? e.speed.reduce((d, h) => d + h.mbps, 0) / e.speed.length : 0, u = {
    clientId: En(),
    role: new URLSearchParams(location.search).get("role") === "nas" ? "nas" : "web",
    fingerprint: bo(e, t) || e.url,
    // 指纹未就绪时用 URL 占位聚合
    url: e.url,
    width: t.videoWidth,
    height: t.videoHeight,
    bitrateKbps: e.quality && e.quality.bitrateKbps || Math.round(e.measuredBps / 1e3),
    p2pBytes: n.p2pBytes,
    httpBytes: n.httpBytes,
    p2pRatio: n.p2pRatio,
    downMbps: +l.toFixed(2),
    upMbps: c,
    upDeltaBytes: i,
    p2pDeltaBytes: s,
    httpDeltaBytes: a
  };
  co("/api/telemetry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(u)
  }).then(
    (d) => console.info(
      d.ok ? `[EMPTelemetry] 已上报质量快照（P2P占比 ${u.p2pRatio}%，下 ${u.downMbps}/上 ${u.upMbps} Mbps）` : "[EMPTelemetry] 上报失败 HTTP " + d.status
    )
  ).catch((d) => console.info("[EMPTelemetry] 上报失败: " + d.message));
}
typeof localStorage < "u" && setInterval(af, tf);
function cf() {
  return Ge;
}
function lf(e) {
  Ge ? Ge.rulesProvider = e : Ge = { ...Ia(), rulesProvider: e };
}
function Na(e, t) {
  return class extends e {
    request = 0;
    canceled = !1;
    load(n, r, o) {
      const i = ++this.request;
      let s = !1;
      this.canceled = !1;
      const a = t();
      super.load(n, r, { ...o, onSuccess: (...c) => {
        if (!s && !this.canceled && i === this.request) {
          s = !0;
          const l = c[0]?.data?.byteLength;
          Number.isSafeInteger(l) && l > 0 && a(l);
        }
        o.onSuccess?.(...c);
      } });
    }
    abort() {
      this.canceled = !0, super.abort?.();
    }
    destroy() {
      this.canceled = !0, super.destroy?.();
    }
  };
}
function uf(e, t) {
  const n = e.core?.webTorrentSocketPool;
  return !n?.addEventListener || !n?.removeEventListener ? () => {
  } : (n.addEventListener("error", t), () => n.removeEventListener("error", t));
}
const df = {
  now: Date.now,
  later: (e, t) => setTimeout(e, t),
  cancel: (e) => clearTimeout(e)
};
function ff(e, t, n = df) {
  if (!t) return;
  let r = "pending", o = "", i = "", s = 0, a = -1 / 0, c, l = !1, u = !1;
  const d = [];
  let h = 0;
  const p = () => {
    if (l || !u) return;
    n.cancel(c), c = void 0, a = n.now();
    const g = e.read();
    s = g.peers;
    const y = d.length < 60 ? d : [...d.slice(h), ...d.slice(0, h)];
    try {
      t({
        state: r,
        reason: o,
        lastPeerError: i,
        peers: g.peers,
        p2pDownBytes: g.p2pDown,
        httpDownBytes: g.httpDown,
        upBytes: g.up,
        recent: y.map((w) => ({ ...w }))
      });
    } catch {
    }
  }, m = e.subscribe((g) => {
    l || (g && (d[h] = { at: n.now(), ...g }, h = (h + 1) % 60), u && (e.read().peers !== s || n.now() - a >= 1e3 ? p() : c === void 0 && (c = n.later(p, 1e3 - (n.now() - a)))));
  });
  return {
    state(g, y = "") {
      l || r === g && o === y && a !== -1 / 0 || (u = !0, r = g, o = y, p());
    },
    peerError(g) {
      l || (i = g?.type === "connection-failed" ? "connection-failed" : "unknown", p());
    },
    reset() {
      n.cancel(c), c = void 0, d.length = 0, h = 0, a = -1 / 0, r = "pending", o = "", i = "", s = 0, u = !1;
    },
    dispose() {
      l = !0, m(), n.cancel(c), d.length = 0;
    }
  };
}
function hf(e) {
  try {
    e?.({
      state: "off",
      reason: "feature-off",
      peers: 0,
      lastPeerError: "",
      p2pDownBytes: 0,
      httpDownBytes: 0,
      upBytes: 0,
      recent: []
    });
  } catch {
  }
}
function pf() {
  const e = new Uint8Array(16);
  if (typeof crypto < "u" && crypto.getRandomValues) crypto.getRandomValues(e);
  else for (let t = 0; t < e.length; t++) e[t] = Math.floor(Math.random() * 256);
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function mf(e = pf) {
  let t;
  const n = (s) => {
    if (t) for (const a of t) a(s);
  };
  let r;
  const o = () => {
    r = { sid: e(), p2pDown: 0, httpDown: 0, up: 0, peers: 0 };
  }, i = (s, a) => {
    Number.isSafeInteger(a) && a > 0 && (r[s] = Math.min(Number.MAX_SAFE_INTEGER, r[s] + a));
  };
  return o(), {
    reset: o,
    subscribe(s) {
      return t ??= /* @__PURE__ */ new Set(), t.add(s), () => {
        t?.delete(s);
      };
    },
    segment(s, a) {
      t?.size && Number.isSafeInteger(s) && s > 0 && n({ source: a === "p2p" ? "p2p" : "http", bytes: s });
    },
    downloaded(s, a) {
      i(a === "p2p" ? "p2pDown" : "httpDown", s), n();
    },
    uploaded(s) {
      i("up", s), n();
    },
    connected() {
      r.peers++, n();
    },
    disconnected() {
      r.peers = Math.max(0, r.peers - 1), n();
    },
    stopped() {
      r.peers = 0;
    },
    read() {
      return { ...r };
    }
  };
}
function gf(e) {
  const t = new URL(e);
  if (t.protocol !== "ws:" && t.protocol !== "wss:") throw new TypeError("Invalid tracker protocol");
  return t.protocol = t.protocol === "wss:" ? "https:" : "http:", t.pathname = "/report", t.search = "", t.hash = "", t.href;
}
function yi(e, t, n) {
  const r = { sid: e.sid, client: t, p2pDown: e.p2pDown, httpDown: e.httpDown, up: e.up, peers: e.peers }, o = (s) => new TextEncoder().encode(s).length;
  if (o(n) <= 2048) {
    const s = JSON.stringify({ ...r, m: n });
    if (o(s) <= 2048) return s;
  }
  const i = JSON.stringify(r);
  return o(i) <= 2048 ? i : null;
}
const yf = () => ({
  now: () => performance.now(),
  later: (e, t) => setTimeout(e, t),
  every: (e, t) => setInterval(e, t),
  cancel: (e) => clearInterval(e),
  post: (e, t, n) => fetch(e, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: t,
    credentials: "omit",
    signal: AbortSignal.any([n, AbortSignal.timeout(5e3)])
  }),
  beacon: (e, t) => typeof navigator < "u" && !!navigator.sendBeacon?.(e, t),
  ...typeof document < "u" ? { page: document } : {},
  ...typeof window < "u" ? { window } : {}
});
function vf(e, t, n, r, o = yf()) {
  let i, s, a, c, l = 0, u = !1, d;
  const h = () => {
    if (!u || d || s !== void 0 || !a || !t()) return;
    const v = l - o.now();
    v > 0 ? s = o.later(() => {
      s = void 0, p();
    }, v) : p();
  }, p = () => {
    if (!(!a || !t())) {
      if (d || o.now() < l) {
        u = !0, h();
        return;
      }
      u = !1;
      try {
        const v = yi(e(), n(), r);
        if (!v) return;
        const f = d = new AbortController(), b = c;
        Promise.resolve(o.post(a, v, f.signal)).catch(() => {
        }).finally(() => {
          b === c && (l = o.now() + 5500), d === f && (d = void 0), h();
        });
      } catch {
        d = void 0, l = o.now() + 5500;
      }
    }
  }, m = () => {
    a && t() && (u = !0, h());
  }, g = () => {
    if (!(!a || !t() || d || o.now() < l))
      try {
        const v = yi(e(), n(), r);
        v && (o.beacon(a, new Blob([v], { type: "text/plain" })), l = o.now() + 5500);
      } catch {
      }
  }, y = () => {
    o.page?.visibilityState === "hidden" && m();
  }, w = () => {
    a = void 0, u = !1, o.cancel(i), o.cancel(s), s = void 0, d?.abort(), o.page?.removeEventListener?.("visibilitychange", y), o.window?.removeEventListener?.("pagehide", g);
  };
  return {
    start(v) {
      w();
      const f = e().sid;
      f !== c && (c = f, l = 0, d = void 0), a = gf(v), i = o.every(m, 6e4), o.page?.addEventListener?.("visibilitychange", y), o.window?.addEventListener?.("pagehide", g), m();
    },
    changed: m,
    stop: w
  };
}
const wf = () => uo();
function Oa(e, t) {
  const n = parseInt(We(e) ?? "", 10);
  return Number.isFinite(n) && n > 0 ? n : t;
}
function Pa() {
  return Xt("mux.enabled");
}
function jn() {
  return Oa("mux.concurrency", 4);
}
function Yn() {
  return Oa("mux.aheadSec", 120);
}
const vi = 256;
function bf(e, t, n, r) {
  const o = n + r;
  let i = 0, s = 0;
  for (const c of e) {
    if (!c?.url || !Number.isFinite(c.start)) continue;
    const l = c.start ?? 0, u = Math.max(l, n), d = Math.min(l + (c.duration || 0), o);
    if (d <= u) continue;
    const h = d - u;
    s += h, t(c.url) && (i += h);
  }
  const a = Math.max(1, Math.round(s > 0 ? Math.min(r, s) : r));
  return { cachedSec: Math.min(a, Math.round(i)), targetSec: a };
}
const xn = /* @__PURE__ */ new Set();
function Ef(e) {
  return xn.add(e), () => {
    xn.delete(e);
  };
}
function xf(e) {
  for (const t of xn)
    try {
      t(e);
    } catch {
    }
}
const Te = /* @__PURE__ */ new WeakMap(), wi = /* @__PURE__ */ new Set();
function Sf(e, t) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = [], a = { prefetched: 0, hits: 0, misses: 0, bytes: 0, evicted: 0 }, c = (A) => {
    i.get(A)?.resolve(), i.delete(A);
  };
  let l;
  const u = () => l?.() ?? (() => {
  });
  let d, h = !1;
  const p = () => h ? Math.min(Yn(), 25) : Yn();
  let m = !1, g = !1, y = () => {
  };
  function w(A, T) {
    if (!(!T || n.has(A)))
      for (n.set(A, { data: T, at: Date.now() }), a.prefetched++, a.bytes += T.byteLength, y(); n.size > vi; ) {
        let I = null, R = 1 / 0;
        for (const [k, L] of n) L.at < R && (R = L.at, I = k);
        if (I == null) break;
        n.delete(I), a.evicted++;
      }
  }
  function v(A) {
    !A || n.has(A) || r.has(A) || i.has(A) || s.includes(A) || s.push(A);
  }
  function f() {
    for (; !m && !g && r.size < jn() && s.length; ) {
      const A = s.shift();
      if (n.has(A) || r.has(A) || i.has(A)) continue;
      const T = new AbortController();
      o.set(A, T);
      const I = u(), R = (
        // credentials:'omit' 避免与 CORS ACAO:* 冲突；hls.js 能播即 CORS 允许，故此处也能读
        fetch(A, { credentials: "omit", signal: T.signal }).then((k) => k.ok ? k.arrayBuffer() : null).then((k) => {
          k && !g && (I(k.byteLength), w(A, k));
        }).catch(() => {
        }).finally(() => {
          r.delete(A), o.delete(A), f();
        })
      );
      r.set(A, R);
    }
  }
  const b = 8e3;
  function x(A) {
    const T = Na(A.DefaultConfig.loader, u);
    return class extends T {
      _aborted;
      requestUrl;
      waited = !1;
      yieldSettled = !1;
      yieldTimer = null;
      pendingYield = null;
      claim(R) {
        if (R && (this.requestUrl = R), R && !i.has(R)) {
          let k;
          const L = new Promise((P) => {
            k = P;
          });
          i.set(R, { promise: L, resolve: k });
        }
      }
      deliverCached(R, k, L, P) {
        a.hits++;
        const D = performance.now(), H = {
          aborted: !1,
          loaded: R.data.byteLength,
          retry: 0,
          total: R.data.byteLength,
          chunkCount: 1,
          bwEstimate: 0,
          loading: { start: D, first: D, end: D },
          parsing: { start: D, end: D },
          buffering: { start: D, first: D, end: D }
        };
        this.context = k, Object.assign(this.stats, H), Promise.resolve().then(() => {
          this._aborted || (c(P), L.onSuccess({ url: P, data: R.data.slice(0) }, this.stats, k, null));
        });
      }
      /** 让路只发生一次。超时、中止，或预取结束，都必须回调 hls，不能把这次请求吞掉。 */
      settleYield(R) {
        if (this.yieldSettled) return;
        this.yieldSettled = !0, this.yieldTimer !== null && clearTimeout(this.yieldTimer), this.yieldTimer = null;
        const k = this.pendingYield;
        if (this.pendingYield = null, !!k) {
          if (R === "timeout") {
            k.callbacks.onTimeout?.({ code: 0, text: "prefetch yield timeout" }, k.context, null);
            return;
          }
          if (R === "abort" || this._aborted) {
            k.callbacks.onError?.({ code: 0, text: "aborted" }, k.context, null);
            return;
          }
          this.load(k.context, k.config, k.callbacks);
        }
      }
      yieldToInflight(R, k, L, P) {
        this.pendingYield = { url: R, context: k, config: L, callbacks: P }, o.get(R)?.abort();
        const D = Number(L?.timeout) > 0 ? Number(L.timeout) : b;
        this.yieldTimer = setTimeout(() => this.settleYield("timeout"), D), r.get(R).then(() => this.settleYield("ready"), () => this.settleYield("ready"));
      }
      cancelYield() {
        this.pendingYield && this.settleYield("abort");
      }
      load(R, k, L) {
        try {
          const D = R && R.url, H = R && (R.rangeStart || R.rangeEnd), K = D && !H ? n.get(D) : null;
          if (K) {
            this.claim(D), this.deliverCached(K, R, L, D);
            return;
          }
          if (D && !H && r.has(D) && !this.waited) {
            this.waited = !0, this.yieldToInflight(D, R, k, L);
            return;
          }
          this.claim(D), a.misses++;
          const W = L.onSuccess;
          L.onSuccess = (z, Q, ie, se) => {
            try {
              z && z.data instanceof ArrayBuffer && !H && w(ie.url, z.data.slice(0));
            } catch {
            }
            c(D), this._aborted || W(z, Q, ie, se);
          };
        } catch {
        }
        const P = (D) => (...H) => {
          this.requestUrl && c(this.requestUrl), this._aborted || L[D]?.(...H);
        };
        super.load(R, k, { ...L, onError: P("onError"), onTimeout: P("onTimeout") });
      }
      abort() {
        this._aborted = !0, this.cancelYield(), this.requestUrl && c(this.requestUrl), super.abort && super.abort();
      }
      destroy() {
        this._aborted = !0, this.cancelYield(), this.requestUrl && c(this.requestUrl), super.destroy?.();
      }
    };
  }
  function M(A) {
    d = A;
    const T = wf().Events;
    let I = [];
    const R = () => {
      const D = A.currentLevel >= 0 ? A.currentLevel : A.loadLevel >= 0 ? A.loadLevel : 0, H = A.levels && A.levels[D];
      H && H.details && H.details.fragments && (I = H.details.fragments);
    }, k = () => {
      if (m || g || !I.length) return;
      const D = A.media ? A.media.currentTime : 0, H = D + p();
      for (const W of I)
        if (!(!W || !W.url)) {
          if (W.start + (W.duration || 0) >= D - 10) break;
          n.delete(W.url) && a.evicted++;
        }
      let K = vi - n.size - r.size - s.length;
      for (const W of I) {
        if (K <= 0) break;
        if (!(!W || !W.url) && !(W.start < D)) {
          if (W.start > H) break;
          !n.has(W.url) && !r.has(W.url) && !s.includes(W.url) && (v(W.url), K--);
        }
      }
      f(), L();
    }, L = () => {
      if (xn.size === 0) return;
      const D = A.media ? A.media.currentTime : 0;
      xf(bf(I, (H) => n.has(H), D, p()));
    };
    y = L, A.on(T.LEVEL_LOADED, R), A.on(T.LEVEL_UPDATED, R), A.on(T.MANIFEST_PARSED, () => {
      R(), k();
    });
    const P = setInterval(k, 1e3);
    A.on(T.DESTROYING, () => {
      clearInterval(P), g = !0, y = () => {
      }, _.pause(), n.clear(), wi.delete(_);
    }), console.info("[EMPPrefetch] 多路复用预取已启用（并发 " + jn() + "，提前缓存 " + Yn() + " 秒）");
  }
  function E(A, T) {
    T.fLoader = x(A);
  }
  function S() {
    const A = a.hits + a.misses;
    return {
      enabled: Pa(),
      concurrency: jn(),
      aheadSec: p(),
      cached: n.size,
      prefetched: a.prefetched,
      hits: a.hits,
      misses: a.misses,
      hitRate: A ? Math.round(a.hits / A * 100) : 0,
      bytes: a.bytes,
      evicted: a.evicted
    };
  }
  const _ = {
    p2pBudget(A) {
      if (h !== A) {
        if (h = A, s.length = 0, A && d) {
          const T = d.currentLevel >= 0 ? d.currentLevel : Math.max(0, d.loadLevel ?? 0), I = d.levels?.[T]?.details?.fragments ?? [], R = (d.media?.currentTime ?? 0) + p();
          for (const [k, L] of o)
            I.find((P) => P.url === k)?.start > R && L.abort();
        }
        y();
      }
    },
    observeHttp(A) {
      return l = A, () => {
        l === A && (l = void 0);
      };
    },
    pause() {
      m = !0, s.length = 0;
      for (const A of o.values()) A.abort();
      return Promise.allSettled([...r.values(), ...[...i.values()].map((A) => A.promise)]).then(() => {
      });
    },
    resume() {
      g || (m = !1);
    },
    cached: (A) => n.has(A) || i.has(A),
    data: (A) => n.get(A)?.data.slice(0),
    snapshot: S,
    attach: M
  };
  return E(e, t), wi.add(_), _;
}
function Mf(e, t) {
  const n = Sf(e, t);
  Te.set(t, n), Te.set(t.fLoader, n);
}
function Af(e) {
  const t = Te.get(e.config.fLoader) ?? Te.get(e.userConfig) ?? Te.get(e.config);
  t && (Te.set(e, t), t.attach(e));
}
function _f(e) {
  return Te.get(e)?.pause() ?? Promise.resolve();
}
function bi(e) {
  Te.get(e)?.resume();
}
function Tf(e, t) {
  return Te.get(e)?.data(t);
}
function kf(e, t) {
  return Te.get(e)?.observeHttp(t);
}
function Ei(e, t) {
  Te.get(e)?.p2pBudget(t);
}
class Lf {
  cache = /* @__PURE__ */ new Map();
  currentStorageUsage = 0;
  limit = 96;
  callback;
  position = 0;
  destroyed = !1;
  async initialize(t) {
    this.limit = t.segmentMemoryStorageLimit ?? 96, this.prune();
  }
  key(t, n) {
    return JSON.stringify([t, n]);
  }
  seed(t, n, r, o, i) {
    this.put(t, n, r, o, i);
  }
  put(t, n, r, o, i) {
    if (this.destroyed || r.byteLength > this.limit * 1048576) return;
    const s = this.key(t, n), a = this.cache.get(s);
    a && this.decreaseStorageUsage(a.data.byteLength), this.cache.delete(s), this.cache.set(s, { streamId: t, segmentId: n, data: r, startTime: o, endTime: i }), this.currentStorageUsage += r.byteLength / 1048576, this.prune(), this.callback?.(t);
  }
  prune() {
    const t = /* @__PURE__ */ new Set();
    for (const [n, r] of this.cache)
      this.currentStorageUsage <= this.limit && r.endTime >= this.position - 150 && r.startTime <= this.position + 300 || (this.cache.delete(n), this.decreaseStorageUsage(r.data.byteLength), t.add(r.streamId));
    this.sendUpdatesToAffectedStreams(t);
  }
  decreaseStorageUsage(t) {
    this.currentStorageUsage = Math.max(0, this.currentStorageUsage - t / 1048576);
  }
  sendUpdatesToAffectedStreams(t) {
    for (const n of t) this.callback?.(n);
  }
  onPlaybackUpdated(t) {
    this.position = t, this.prune();
  }
  onSegmentRequested() {
  }
  async storeSegment(t, n, r, o, i, s) {
    this.put(n, r, o, i, s);
  }
  async getSegmentData(t, n, r) {
    return this.cache.get(this.key(n, r))?.data;
  }
  hasSegment(t, n, r) {
    return this.cache.has(this.key(n, r));
  }
  getStoredSegmentIds(t, n) {
    return [...this.cache.values()].filter((r) => r.streamId === n).map((r) => r.segmentId);
  }
  getUsage() {
    return { totalCapacity: this.limit, usedCapacity: this.currentStorageUsage };
  }
  setSegmentChangeCallback(t) {
    this.callback = t;
  }
  destroy() {
    this.destroyed = !0, this.callback = void 0, this.cache.clear(), this.currentStorageUsage = 0;
  }
}
function Rf(e, t, n, r, o) {
  const i = `v2-${t}-${n.type}-${n.index}`;
  r.forEach((s, a) => {
    const c = o(s.url);
    c && !s.byteRange?.length && e.seed(i, a, c, s.start, s.end);
  });
}
function If(e, t) {
  const n = e.currentLevel >= 0 ? e.currentLevel : Math.max(0, e.loadLevel ?? 0);
  return (e.levels?.[n]?.details?.fragments ?? []).find((o) => o?.url && o.sn !== "initSegment" && !o.byteRange?.length && Number.isFinite(o.start) && Number.isFinite(o.duration) && o.start + o.duration > t);
}
function Nf(e, t, n, r) {
  let o, i, s = !1, a;
  const c = new Promise((u) => {
    a = u;
  }), l = () => {
    if (!s) {
      s = !0, clearTimeout(i), r.removeEventListener("seeking", l);
      try {
        o?.abort();
      } catch {
      }
      try {
        o?.destroy();
      } catch {
      }
      a();
    }
  };
  if (!n) l();
  else {
    r.addEventListener("seeking", l), i = setTimeout(l, 1500);
    try {
      o = new e(t), o.load(
        { url: n.url, responseType: "arraybuffer", frag: n },
        { timeout: 1500 },
        { onSuccess: l, onError: l, onTimeout: l, onAbort: l }
      );
    } catch {
      l();
    }
  }
  return { done: c, cancel: l };
}
function Of(e, t, n) {
  const r = /* @__PURE__ */ new Map(), o = new Proxy(t, {
    get(a, c) {
      if (c === "on") return (u, d) => {
        const h = d;
        r.set(u, h), a.on(u, h);
      };
      const l = Reflect.get(a, c, a);
      return typeof l == "function" ? l.bind(a) : l;
    }
  });
  let i = !1;
  const s = () => {
    if (!i) {
      i = !0;
      for (const [a, c] of r) t.off(a, c);
      r.clear(), e.destroy();
    }
  };
  try {
    e.bindHls(o);
    const a = e.getConfigForHlsJs();
    new a.pLoader(t.config).destroy();
    for (const [l, u] of n) r.get(l)?.(l, u);
    return { Loader: a.fLoader, dispose: s };
  } catch (a) {
    throw s(), a;
  }
}
function Pf(e, t, n, r = () => {
}, o = () => !0) {
  return class {
    delegate;
    config;
    active = !0;
    terminal = !1;
    fallbackStarted = !1;
    timer;
    constructor(i) {
      this.config = i;
      try {
        this.delegate = new e(i);
      } catch {
        this.delegate = new t(i), this.fallbackStarted = !0, r();
      }
    }
    get stats() {
      return this.delegate.stats;
    }
    get context() {
      return this.delegate.context;
    }
    get response() {
      return this.delegate.response;
    }
    load(i, s, a) {
      if (!this.active || !o() || this.terminal) return;
      const c = (d) => (...h) => {
        !this.active || !o() || this.terminal || (this.terminal = !0, clearTimeout(this.timer), a[d]?.(...h));
      }, l = {
        ...a,
        onSuccess: c("onSuccess"),
        onError: c("onError"),
        onTimeout: c("onTimeout"),
        onAbort: c("onAbort"),
        onProgress: (...d) => {
          this.active && o() && !this.terminal && a.onProgress?.(...d);
        }
      }, u = () => {
        if (!this.active || !o() || this.terminal || this.fallbackStarted) return;
        this.fallbackStarted = !0, clearTimeout(this.timer);
        const d = this.delegate.stats;
        try {
          this.delegate.destroy();
        } catch {
        }
        try {
          this.delegate = new t(this.config), this.delegate.stats = d, r(), this.delegate.load(i, s, l);
        } catch (h) {
          l.onError({ code: 0, text: String(h) }, i, null, d);
        }
      };
      if (this.fallbackStarted) {
        try {
          this.delegate.load(i, s, l);
        } catch (d) {
          l.onError({ code: 0, text: String(d) }, i, null, this.stats);
        }
        return;
      }
      this.timer = setTimeout(u, n());
      try {
        this.delegate.load(i, s, {
          ...l,
          onSuccess: (...d) => {
            this.fallbackStarted || l.onSuccess(...d);
          },
          onError: u,
          onTimeout: u,
          onAbort: u,
          onProgress: (...d) => {
            this.fallbackStarted || l.onProgress(...d);
          }
        });
      } catch {
        u();
      }
    }
    abort() {
      this.active = !1, clearTimeout(this.timer);
      try {
        this.delegate.abort();
      } catch {
      }
    }
    destroy() {
      this.active = !1, clearTimeout(this.timer);
      try {
        this.delegate.destroy();
      } catch {
      }
    }
  };
}
function Cf(e) {
  const t = e.currentTime;
  let n = 0;
  try {
    for (let r = 0; r < e.buffered.length; r++)
      e.buffered.start(r) <= t && e.buffered.end(r) > t && (n = e.buffered.end(r) - t);
  } catch {
  }
  return n < 2 ? 0 : Math.min(1500, Math.max(0, (n - 1) * 500));
}
function Ca(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = t.policy;
  if (t.enabled !== !0 || !Number.isSafeInteger(t.shardVersion) || t.shardVersion < 1 || !n || typeof n.cellular != "boolean" || typeof n.unknownNetwork != "boolean" || !Number.isSafeInteger(n.maxPeers) || n.maxPeers <= 0 || !Number.isSafeInteger(n.maxUploads) || n.maxUploads < 0 || !Array.isArray(t.trackerUrls) || !t.trackerUrls.length || !Array.isArray(t.stunUrls) || t.stunUrls.some((r) => typeof r != "string")) return null;
  try {
    if (t.trackerUrls.some((r) => typeof r != "string" || !/^wss?:$/.test(new URL(r).protocol))) return null;
  } catch {
    return null;
  }
  return { ...t, trackerUrls: [...t.trackerUrls], stunUrls: t.stunUrls.filter((r) => r.startsWith("stun:")), policy: { ...n } };
}
function Fa() {
  return typeof navigator > "u" ? void 0 : navigator.connection?.type;
}
function Ff(e) {
  const t = e.userAgent ?? "";
  return e.userAgentData?.mobile === !0 || /Mobi|Android|iPhone|iPad|iPod/i.test(t) || /Macintosh|Mac OS X/i.test(t) && (e.maxTouchPoints ?? 0) > 1;
}
function It(e, t = Fa(), n = typeof navigator > "u" ? {} : navigator) {
  if (!e) return !1;
  const r = We("p2p.enabled");
  return r === "0" || r === "1" ? r === "1" : t === "cellular" ? e.policy.cellular : t && t !== "unknown" && t !== "none" ? !0 : !Ff(n) || e.policy.unknownNetwork;
}
function Sn() {
  return We("p2p.sharing") !== "0";
}
function Df(e, t = []) {
  const n = t.find((r) => r.srcId === e)?.ruleVersion;
  return typeof n == "string" && n.length ? n : "none";
}
function $f(e) {
  try {
    const t = new URL(e).pathname;
    if (/^\/public\/playback\/[0-9a-f]{32}\/lines\/line[0-9]+\.m3u8$/.test(t)) return "own-path:" + t;
  } catch {
  }
  return e;
}
async function Uf(e, t, n = [], r = !0) {
  let o = (r ? $f(e) : e) + `
` + t;
  if (n.length) {
    const s = await Promise.all(n.map(async (a) => {
      const c = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(a.segments))), l = Array.from(new Uint8Array(c), (u) => u.toString(16).padStart(2, "0")).join("");
      return [a.id, a.start, a.duration, l];
    }));
    o += `
ad-breaks:` + JSON.stringify(s);
  }
  const i = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(o));
  return "emp1:" + Array.from(new Uint8Array(i), (s) => s.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
function Hf(e) {
  let t = 2166136261;
  for (const n of new TextEncoder().encode(e)) t = Math.imul(t ^ n, 16777619) >>> 0;
  return t;
}
function Bf(e, t, n, r) {
  const o = new URL(e.trackerUrls[Hf(t) % e.trackerUrls.length]);
  o.searchParams.delete("m"), o.searchParams.delete("client");
  const i = [];
  return new TextEncoder().encode(n).length <= 2048 && i.push("m=" + encodeURIComponent(n)), i.push("client=" + encodeURIComponent(r)), o.search = [o.search.slice(1), ...i].filter(Boolean).join("&"), o.href;
}
function Da(e) {
  const t = typeof navigator > "u" ? void 0 : navigator.connection;
  return t?.addEventListener?.("change", e), () => t?.removeEventListener?.("change", e);
}
const Rr = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new Set(), Ir = () => ({
  enabled: !1,
  reason: "disabled",
  trackers: [],
  peers: 0,
  p2pBytes: 0,
  httpBytes: 0,
  uploadBytes: 0,
  segsP2p: 0,
  segsHttp: 0,
  p2pRatio: 0,
  storeMb: 0,
  storeSegs: 0,
  trimmedLast: 0,
  trimOk: !0
});
function Gf(e, t, n, r, o = {}) {
  const i = Ca(o.config), s = t.Events, a = /* @__PURE__ */ new Map(), c = [], l = Ir(), u = mf(), d = ff(u, o.onP2PStats), h = e.config.fLoader || t.DefaultConfig.loader, p = mu(nt("./vendor/p2p-media-loader-hlsjs.iife.min.js?v=3.0.1"));
  let m = () => {
  }, g = () => {
  }, y = 0, w = 0, v = !1, f = !1, b = !1;
  const x = () => {
    const X = y;
    return (Z) => {
      v || X !== y || (u.downloaded(Z, "http"), u.segment(Z, "http"));
    };
  }, M = kf(e, x), E = M ? h : Na(h, x);
  e.config.fLoader = E;
  let S;
  const _ = () => JSON.stringify([zn(n), Le(n)]);
  let A = _(), T = null, I, R, k;
  const L = () => {
    clearTimeout(k), k = void 0;
  };
  let P;
  const D = () => {
    P !== void 0 && n.cancelVideoFrameCallback?.(P), P = void 0;
  };
  let H, K;
  const W = () => {
    K && Object.assign(e.config, K), K = void 0, Ei(e, !1);
  }, z = (X, Z) => {
    X && (e.on(X, Z), c.push([X, Z]));
  }, Q = () => {
    L(), D(), R?.cancel(), R = void 0, F.stop(), u.stopped(), w++, g(), g = () => {
    }, b = !1, e.config.fLoader = E, W(), clearInterval(H);
    try {
      I?.dispose();
    } catch {
    }
    S?.destroy(), S = void 0, I = void 0, T = null, l.enabled = !1, l.peers = 0, bi(e);
  }, ie = () => [...a.values()].some(([, X]) => X.details?.live === !0), se = () => [...a.values()].some(([, X]) => X.details?.live === !1 && X.details.fragments?.length > 0), V = () => !v && It(i) && Jo() && !ie(), te = (X) => {
    const Z = X ? X.live === !1 && X.fragments?.length > 0 : se();
    !V() || !Z || (K ??= { maxBufferLength: e.config.maxBufferLength, maxMaxBufferLength: e.config.maxMaxBufferLength }, e.config.maxBufferLength = e.config.maxMaxBufferLength = 20, Ei(e, !0));
  }, ee = () => i ? We("p2p.enabled") === "0" ? "viewer-off" : It(i) ? Jo() ? ie() ? "live-stream" : "" : "insecure-context" : Fa() === "cellular" ? "policy-cellular" : "policy-unknown-network" : "server-off", ae = () => {
    const X = ee();
    X && d?.state(X === "server-off" ? "unavailable" : "off", X);
  }, F = vf(u.read, () => l.enabled && V(), En, r), O = () => {
    try {
      const X = S, Z = X?.cache;
      if (!X || !Z) return;
      const fe = n.currentTime, ve = /* @__PURE__ */ new Set();
      let De = 0;
      for (const [qe, xe] of Z)
        !xe.data || !(xe.endTime < fe - 150 || xe.startTime > fe + 300) || (Z.delete(qe), De++, X.decreaseStorageUsage?.(xe.data.byteLength), xe.streamId && ve.add(xe.streamId));
      ve.size && X.sendUpdatesToAffectedStreams?.(ve), l.storeMb = X.currentStorageUsage ?? 0, l.storeSegs = Z.size, l.trimmedLast = De;
    } catch {
      l.trimOk = !1;
    }
  };
  async function q() {
    if (!f || b || T || !se() || !V() || !i || !zn(n)) return;
    b = !0, d?.state("pending");
    const X = w;
    A = _();
    let Z, fe = !1;
    try {
      const [ve, De] = await Promise.all([p(), Uf(r, Df(r, o.rules), Le(n), zn(n))]);
      if (X !== w || !V() || (await _f(e), X !== w || !V())) return;
      const qe = Bf(i, De, r, En()), xe = new Lf();
      S = xe, Z = new ve.hlsjs.HlsJsP2PEngine({ core: {
        customSegmentStorageFactory: () => xe,
        swarmId: De,
        announceTrackers: [qe],
        p2pMaxPeers: i.policy.maxPeers,
        p2pChurnMaxPeersMultiplier: 1,
        isP2PUploadDisabled: !Sn() || i.policy.maxUploads === 0,
        // 3.0.1 has no concurrent-upload cap; maxUploads>0 cannot be mapped. See integration report.
        rtcConfig: { iceServers: i.stunUrls.map((le) => ({ urls: le })) },
        segmentMemoryStorageLimit: Xf(),
        highDemandTimeWindow: 4,
        httpDownloadTimeWindow: 30,
        p2pDownloadTimeWindow: 60,
        simultaneousHttpDownloads: 1
      } });
      const Se = (le, $e) => Z.addEventListener(
        le,
        (...ot) => {
          X === w && !v && $e(...ot);
        }
      );
      if (Se("onChunkDownloaded", u.downloaded), Se("onChunkUploaded", u.uploaded), Se("onPeerConnect", () => {
        u.connected(), F.changed(), fe = !1, d?.state("active");
      }), Se("onPeerClose", () => {
        u.disconnected(), F.changed();
      }), Se("onSegmentLoaded", (le) => {
        le.downloadSource === "p2p" ? l.segsP2p++ : l.segsHttp++, d && u.segment(le.bytesLength, le.downloadSource);
      }), d) {
        Se("onPeerConnectError", ($e) => d.peerError($e?.error));
        const le = () => {
          X !== w || v || (fe = !0, d.state("unavailable", "tracker-unreachable"));
        };
        Se("onTrackerError", le), Se("onTrackerWarning", le), g = uf(Z, le);
      }
      I = Of(Z, e, a.values());
      for (const [, le] of a.values()) {
        if (!le?.details?.fragments) continue;
        const $e = Z.core.getStream(le.details.url);
        $e && Rf(xe, De, $e, le.details.fragments, (ot) => Tf(e, ot));
      }
      if (T = Z, te(), l.enabled = !0, l.reason = "", l.trackers = [qe], H = setInterval(O, 1e4), F.start(qe), d?.state(fe ? "unavailable" : "active", fe ? "tracker-unreachable" : ""), R = Nf(I.Loader, e.config, If(e, n.currentTime), n), await R.done, X !== w || !V()) return;
      R = void 0;
      const zt = y, qn = Pf(
        I.Loader,
        E,
        () => Cf(n),
        void 0,
        () => !v && zt === y
      );
      e.config.fLoader = class {
        delegate;
        constructor(le) {
          this.delegate = new (V() && X === w ? qn : E)(le);
        }
        get stats() {
          return this.delegate.stats;
        }
        get context() {
          return this.delegate.context;
        }
        load(...le) {
          return this.delegate.load(...le);
        }
        abort() {
          this.delegate.abort();
        }
        destroy() {
          this.delegate.destroy();
        }
      };
    } catch (ve) {
      if (X === w) {
        g(), g = () => {
        };
        try {
          I ? I.dispose() : Z?.destroy();
        } catch {
        }
        S?.destroy(), S = void 0, I = void 0, T = null, e.config.fLoader = E, W(), l.reason = String(ve), bi(e), d?.state("unavailable", "library-failed");
      }
    } finally {
      X === w && (b = !1);
    }
  }
  const Y = () => n.paused === !1 && n.readyState >= 2 && V() && se(), C = () => {
    if (f || !Y()) {
      L();
      return;
    }
    if (U(), k !== void 0) return;
    const X = w;
    k = setTimeout(() => {
      k = void 0, !(X !== w || f || !Y()) && (f = !0, q());
    }, 1e3);
  }, U = () => {
    if (v || P !== void 0 || f) return;
    const X = w;
    n.requestVideoFrameCallback && (P = n.requestVideoFrameCallback(() => {
      if (!(v || X !== w || f)) {
        if (P = void 0, n.paused !== !1 || n.readyState < 2) {
          U();
          return;
        }
        f = !0, L(), q();
      }
    }));
  }, B = () => {
    !n.requestVideoFrameCallback && !f && Y() && n.getVideoPlaybackQuality?.().totalVideoFrames > 0 ? (f = !0, L(), q()) : C();
  };
  z(s.MANIFEST_LOADING, (X, Z) => {
    if (y++, Q(), d?.reset(), u.reset(), a.clear(), Object.assign(l, Ir()), f = !1, ae(), Z?.url && Z.url !== r) {
      ne();
      return;
    }
    U();
  }), z(s.LEVEL_LOADED, (X, Z) => {
    Z?.details?.live === !1 && Z.details.fragments?.length && te(Z.details);
  });
  for (const X of [s.MANIFEST_LOADED, s.LEVEL_SWITCHING, s.LEVEL_UPDATED, s.AUDIO_TRACK_LOADED])
    z(X, (Z, fe) => {
      const ve = X === s.LEVEL_UPDATED || X === s.AUDIO_TRACK_LOADED ? `${X}:${fe.level ?? fe.id}` : X;
      if (fe?.details?.fragments && (T || b) && _() !== A && Q(), a.set(ve, [X, fe]), X === s.LEVEL_SWITCHING && R?.cancel(), ie()) {
        Q(), l.reason = "live", ae();
        return;
      }
      q(), C();
    });
  function ne() {
    if (!v) {
      v = !0, d?.dispose(), Q(), a.clear(), n.removeEventListener("timeupdate", B);
      for (const X of ["playing", "loadeddata", "pause"]) n.removeEventListener(X, C);
      n.ownerDocument?.removeEventListener("visibilitychange", C), m(), M?.();
      for (const [X, Z] of c) e.off?.(X, Z);
      Mn.delete(oe);
    }
  }
  const oe = { collection: u, snapshot: l, dispose: ne, refresh() {
    V() ? T ? T.applyDynamicConfig({ core: { isP2PUploadDisabled: !Sn() || i?.policy.maxUploads === 0 } }) : (te(), q(), C()) : (Q(), ae());
  } };
  m = Da(() => oe.refresh()), Rr.set(n, oe), Rr.set(e, oe), Mn.add(oe), z(s.DESTROYING, ne), n.addEventListener("timeupdate", B);
  for (const X of ["playing", "loadeddata", "pause"]) n.addEventListener(X, C);
  n.ownerDocument?.addEventListener("visibilitychange", C), ae(), U();
}
function Wf(e) {
  for (const t of Mn) t.refresh();
}
function qf(e) {
  const t = e ? Rr.get(e) : Mn.values().next().value, n = t?.collection.read(), r = {
    ...t?.snapshot ?? Ir(),
    p2pBytes: n?.p2pDown ?? 0,
    httpBytes: n?.httpDown ?? 0,
    uploadBytes: n?.up ?? 0,
    peers: n?.peers ?? 0
  };
  return r.p2pRatio = r.p2pBytes + r.httpBytes ? Math.round(r.p2pBytes / (r.p2pBytes + r.httpBytes) * 100) : 0, r;
}
function Xf() {
  const e = Number(We("p2p.memLimitMb"));
  return Number.isFinite(e) && e > 0 ? e : 96;
}
async function $a(e, t, n, r = () => !0) {
  fi(e, [], !1);
  const o = Yd(e, !0), i = new AbortController(), s = setTimeout(() => i.abort(), 800);
  try {
    const a = new URL(t), c = a.searchParams.get("session");
    if (!c || !/^[a-f\d]{64}$/i.test(c)) return;
    a.searchParams.set("representation", "timeline"), n === void 0 && a.searchParams.set("latest", "1");
    const l = await fetch(a.href, { signal: i.signal, cache: "no-store", redirect: "error" });
    if (!l.ok) return;
    const u = await l.text();
    if (u.length > 65536) return;
    const d = JSON.parse(u);
    if (!d || d.contract !== "playback-layout.v1" || d.session !== c || !d.proof || !Array.isArray(d.ranges) || d.ranges.length > 5) return;
    let h;
    if (n !== void 0) {
      const p = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n));
      if (Array.from(new Uint8Array(p), (g) => g.toString(16).padStart(2, "0")).join("") !== d.digest || (h = Qd(n, t, d.ranges), h.length !== d.ranges.length)) return;
    } else {
      let p = 0;
      h = d.ranges.map((m) => {
        if (typeof m.id != "string" || !m.id || !Number.isFinite(m.start) || !Number.isFinite(m.duration) || m.start < p || m.duration <= 0) throw new Error("invalid layout");
        return p = m.start + m.duration, { id: m.id, start: m.start, duration: m.duration, segments: [] };
      });
    }
    o() && r() && fi(e, h);
  } catch {
  } finally {
    clearTimeout(s);
  }
}
function Kf(e, t, n) {
  return class extends e {
    epoch = 0;
    load(r, o, i) {
      const s = ++this.epoch, a = i.onSuccess, c = { ...i, onSuccess: async (l, ...u) => {
        typeof l.data == "string" && l.data.includes("#EXT-X-ENDLIST") && n?.(l.url) && await $a(t, l.url, l.data), s === this.epoch && a(l, ...u);
      } };
      super.load(r, o, c);
    }
    abort() {
      this.epoch++, super.abort();
    }
    destroy() {
      this.epoch++, super.destroy();
    }
  };
}
const zf = 60, Vf = 120, xi = 1;
function Qn(e) {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : void 0;
}
function Ua(e, t) {
  let n = 0;
  return e.width && e.height && t.width && t.height && (e.width !== t.width || e.height !== t.height) && n++, e.audioSampleRate && t.audioSampleRate && e.audioSampleRate !== t.audioSampleRate && n++, e.videoCodec && t.videoCodec && e.videoCodec !== t.videoCodec && n++, e.audioCodec && t.audioCodec && e.audioCodec !== t.audioCodec && n++, e.videoInitHash && t.videoInitHash && e.videoInitHash !== t.videoInitHash && n++, e.audioInitHash && t.audioInitHash && e.audioInitHash !== t.audioInitHash && n++, n;
}
function jf(e, t) {
  const n = !!(e.videoInitHash && t.videoInitHash && e.videoInitHash !== t.videoInitHash), r = !!(e.audioInitHash && t.audioInitHash && e.audioInitHash !== t.audioInitHash);
  return n && r && Ua(e, t) >= 3;
}
function Yf() {
  let e = null, t = null, n = "";
  const r = (o) => {
    e = {
      cc: o.cc,
      end: o.groupEnd,
      fingerprint: o.fingerprint,
      stableSeconds: o.groupEnd - o.groupStart
    }, t = null;
  };
  return {
    observe(o) {
      if (!o.singleLevel || !Number.isFinite(o.groupStart) || !Number.isFinite(o.groupEnd))
        return e = null, t = null, n = "", null;
      const i = o.groupEnd - o.groupStart;
      if (i <= 0) return null;
      const s = `${o.cc}:${o.groupStart}:${o.groupEnd}`;
      if (s === n) return null;
      if (n = s, !e)
        return r(o), null;
      if (t) {
        const l = Math.abs(o.groupStart - t.end) <= xi, u = Ua(e.fingerprint, o.fingerprint) === 0;
        if (l && u) {
          const d = t;
          return t = null, e.cc = o.cc, e.end = o.groupEnd, e.stableSeconds += i, d;
        }
        return r(o), null;
      }
      return Math.abs(o.groupStart - e.end) <= xi ? jf(e.fingerprint, o.fingerprint) ? i > zf || e.stableSeconds < Vf ? (r(o), null) : (t = {
        start: o.groupStart,
        end: o.groupEnd,
        reason: "media-fingerprint",
        disposition: "observe"
      }, null) : (e.cc = o.cc, e.end = o.groupEnd, e.stableSeconds += i, null) : (r(o), null);
    }
  };
}
function Si(e) {
  const t = e?.video, n = e?.audio, r = Qn(t?.width), o = Qn(t?.height), i = Qn(n?.samplerate), s = Mi(t?.initSegment), a = Mi(n?.initSegment);
  return {
    ...r ? { width: r } : {},
    ...o ? { height: o } : {},
    ...t?.codec ? { videoCodec: String(t.codec) } : {},
    ...s ? { videoInitHash: s } : {},
    ...i ? { audioSampleRate: i } : {},
    ...n?.codec ? { audioCodec: String(n.codec) } : {},
    ...a ? { audioInitHash: a } : {}
  };
}
function Mi(e) {
  if (!(e instanceof Uint8Array) || !e.length) return;
  let t = 2166136261;
  for (const n of e)
    t ^= n, t = Math.imul(t, 16777619);
  return (t >>> 0).toString(16).padStart(8, "0");
}
function Qf(e, t) {
  const r = e?.levels?.[t?.level]?.details?.fragments, o = Array.isArray(r) ? r.filter((a) => a?.cc === t?.cc) : [];
  if (!o.length) return null;
  const i = o.map((a) => Number(a.start)).filter(Number.isFinite), s = o.map((a) => Number(a.start) + Number(a.duration)).filter(Number.isFinite);
  return !i.length || !s.length ? null : { start: +Math.min(...i).toFixed(3), end: +Math.max(...s).toFixed(3) };
}
function Jf(e, t, n, r) {
  const o = t?.FRAG_PARSING_INIT_SEGMENT;
  if (!o || typeof e?.on != "function") return;
  const i = Yf(), s = /* @__PURE__ */ new Map(), a = (l) => {
    const u = l?.frag;
    if (r && Lr(r, u ?? {})) return;
    const d = Qf(e, u);
    if (!d || !Number.isFinite(u?.cc)) return;
    const h = i.observe({
      singleLevel: e.levels?.length === 1,
      cc: Number(u.cc),
      groupStart: r ? J(r, d.start) : d.start,
      groupEnd: r ? J(r, d.end) : d.end,
      fingerprint: Si(l?.tracks)
    });
    console.info("[EMPInterstitial] 媒体指纹观测 " + JSON.stringify({
      cc: Number(u.cc),
      start: d.start,
      end: d.end,
      fingerprint: Si(l?.tracks),
      candidate: !!h
    })), h && n(h);
  }, c = () => {
    if (!(r && ce(r))) {
      for (const l of s.values()) a(l);
      s.clear();
    }
  };
  e.on(o, (l, u) => {
    if (!(r && Lr(r, u?.frag ?? {}))) {
      if (r && ce(r)) {
        s.set(u?.frag?.cc, u);
        return;
      }
      c(), a(u);
    }
  }), r?.addEventListener?.("timeupdate", c), t?.DESTROYING && e.on(t.DESTROYING, () => {
    s.clear(), r?.removeEventListener?.("timeupdate", c);
  });
}
const Zf = () => uo();
function Jn() {
  return {
    default: {
      errorRetry: {
        backoff: "linear",
        maxNumRetry: 1,
        maxRetryDelayMs: 500,
        retryDelayMs: 500
      },
      maxLoadTimeMs: 8e3,
      maxTimeToFirstByteMs: 8e3,
      timeoutRetry: {
        backoff: "linear",
        maxNumRetry: 1,
        maxRetryDelayMs: 500,
        retryDelayMs: 500
      }
    }
  };
}
function eh(e) {
  const t = String(e?.type ?? "").toLowerCase(), n = t.includes("network") ? "network" : t.includes("media") ? "media" : "unknown", r = String(e?.details ?? "unknown").replace(/[^a-zA-Z0-9]+/g, "_").toUpperCase(), o = e?.error?.message || e?.reason || `HLS 播放失败（${e?.details ?? "unknown"}）`;
  return {
    ...e === void 0 ? {} : { cause: e },
    code: `HLS_${r || "UNKNOWN"}`,
    kind: n,
    message: o
  };
}
function th(e, t, n = {}) {
  const r = Zf();
  if (!r || !r.isSupported()) return null;
  const o = (h) => {
    n.onSegmentsRemoved && n.onSegmentsRemoved(h);
    const p = n.telemetry === !1 ? null : cf();
    p && p.setRemoved && p.setRemoved(h);
  }, i = {};
  i.backBufferLength = 30, i.manifestLoadPolicy = Jn(), i.playlistLoadPolicy = Jn(), i.fragLoadPolicy = Jn();
  const s = Pa();
  s && Mf(r, i);
  const a = new r(i);
  let c = !1;
  const l = r.Events?.ERROR;
  l && typeof a.on == "function" && a.on(l, (h, p) => {
    !p?.fatal || c || (c = !0, n.onFatalError?.(eh(p)));
  });
  const u = a.constructor?.Events?.MANIFEST_PARSED ?? r.Events?.MANIFEST_PARSED;
  u && n.onManifestReady && typeof a.on == "function" && a.on(u, n.onManifestReady), n.onInterstitial && Jf(a, a.constructor?.Events ?? r.Events, n.onInterstitial, e), s && Af(a);
  const d = a.config.pLoader || r.DefaultConfig.loader;
  return a.config.pLoader = Kf(Ed(d, o, n.filterEnabled), e, n.trustedPlaylist), n.telemetry !== !1 && nf(a, e, t), n.p2p !== !1 ? Gf(a, r, e, t, n.p2pOptions) : hf(n.p2pOptions?.onP2PStats), a.loadSource(t), a.attachMedia(e), a;
}
function nh(e) {
  const t = e.split(/\r?\n/);
  for (let n = 0; n < t.length; n += 1) {
    const r = t[n]?.trim();
    if (!(!r || !r.startsWith("#EXT-X-STREAM-INF")))
      for (let o = n + 1; o < t.length; o += 1) {
        const i = t[o]?.trim();
        if (!(!i || i.startsWith("#")))
          return i;
      }
  }
}
function rh(e) {
  const t = e.split(/\r?\n/);
  let n = !1;
  for (const r of t) {
    const o = r.trim();
    if (o) {
      if (o.startsWith("#EXTINF:")) {
        n = !0;
        continue;
      }
      if (!o.startsWith("#") && n)
        return o;
    }
  }
}
function Ha(e, t) {
  const n = t.trim();
  if (n)
    try {
      const r = globalThis.location?.href || "http://localhost/";
      return new URL(n, new URL(e, r)).href;
    } catch {
      return;
    }
}
function oh(e) {
  return /#EXT-X-STREAM-INF/i.test(e);
}
function Ba(e) {
  return /#EXTINF/i.test(e) || /#EXT-X-TARGETDURATION/i.test(e);
}
function ih(e) {
  return /^(?:\uFEFF)?[\t ]*#EXTM3U(?:[\t ]*\r?\n|[\t ]*$)/.test(e) ? /^#EXT-X-(?:I-FRAME-STREAM-INF|STREAM-INF|TARGETDURATION):/im.test(e) : !1;
}
function st(e, t) {
  return e.match(new RegExp(`(?:^|[:,])${t}=(?:"([^"]*)"|([^,]*))`, "i"))?.slice(1).find(Boolean);
}
const Ai = 16, _i = 8192;
class Ga {
  #e;
  #n = 0;
  constructor(t) {
    this.#e = t;
  }
  u(t) {
    let n = 0;
    for (let r = 0; r < t; r += 1) {
      const o = this.#e[this.#n >> 3];
      if (o === void 0) throw new RangeError("sps truncated");
      n = n * 2 + (o >> 7 - (this.#n & 7) & 1), this.#n += 1;
    }
    return n;
  }
  skip(t) {
    if (this.#n + t > this.#e.length * 8) throw new RangeError("sps truncated");
    this.#n += t;
  }
  ue() {
    let t = 0;
    for (; this.u(1) === 0; )
      if (t += 1, t > 31) throw new RangeError("sps exp-golomb overflow");
    return 2 ** t - 1 + this.u(t);
  }
  se() {
    const t = this.ue();
    return t & 1 ? (t + 1) / 2 : -(t / 2);
  }
}
function Wa(e) {
  const t = new Uint8Array(e.length);
  let n = 0, r = 0;
  for (const o of e) {
    if (r >= 2 && o === 3) {
      r = 0;
      continue;
    }
    t[n++] = o, r = o === 0 ? r + 1 : 0;
  }
  return t.subarray(0, n);
}
function Eo(e, t) {
  if (!(!Number.isInteger(e) || !Number.isInteger(t)) && !(e < Ai || t < Ai || e > _i || t > _i))
    return { width: e, height: t };
}
const sh = /* @__PURE__ */ new Set([100, 110, 122, 244, 44, 83, 86, 118, 128, 138, 139, 134, 135]);
function ah(e, t) {
  let n = 8, r = 8;
  for (let o = 0; o < t; o += 1)
    r !== 0 && (r = (n + e.se() + 256) % 256), n = r === 0 ? n : r;
}
function ch(e) {
  try {
    const t = new Ga(Wa(e));
    t.skip(8);
    const n = t.u(8);
    t.skip(16), t.ue();
    let r = 1;
    if (sh.has(n)) {
      const u = t.ue();
      if (r = (u === 3 ? t.u(1) === 1 : !1) ? 0 : u, t.ue(), t.ue(), t.skip(1), t.u(1))
        for (let h = 0; h < (u === 3 ? 12 : 8); h += 1)
          t.u(1) && ah(t, h < 6 ? 16 : 64);
    }
    t.ue();
    const o = t.ue();
    if (o === 0)
      t.ue();
    else if (o === 1) {
      t.skip(1), t.se(), t.se();
      const u = t.ue();
      for (let d = 0; d < u; d += 1) t.se();
    }
    t.ue(), t.skip(1);
    const i = t.ue() + 1, s = t.ue() + 1, a = t.u(1);
    a || t.skip(1), t.skip(1);
    let c = i * 16, l = (2 - a) * s * 16;
    if (t.u(1)) {
      const [u, d, h, p] = [t.ue(), t.ue(), t.ue(), t.ue()], m = r === 0 || r === 3 ? 1 : 2, y = (r === 0 ? 1 : r === 1 ? 2 : 1) * (2 - a);
      c -= m * (u + d), l -= y * (h + p);
    }
    return Eo(c, l);
  } catch {
    return;
  }
}
function lh(e, t) {
  e.skip(96);
  const n = [], r = [];
  for (let o = 0; o < t; o += 1)
    n.push(e.u(1)), r.push(e.u(1));
  t > 0 && e.skip(2 * (8 - t));
  for (let o = 0; o < t; o += 1)
    n[o] && e.skip(88), r[o] && e.skip(8);
}
function uh(e) {
  try {
    const t = new Ga(Wa(e));
    t.skip(16), t.skip(4);
    const n = t.u(3);
    t.skip(1), lh(t, n), t.ue();
    const r = t.ue(), i = (r === 3 ? t.u(1) === 1 : !1) ? 0 : r;
    let s = t.ue(), a = t.ue();
    if (t.u(1)) {
      const [c, l, u, d] = [t.ue(), t.ue(), t.ue(), t.ue()], h = i === 1 || i === 2 ? 2 : 1, p = i === 1 ? 2 : 1;
      s -= h * (c + l), a -= p * (u + d);
    }
    return Eo(s, a);
  } catch {
    return;
  }
}
function dh(e, t) {
  return Eo(e, t);
}
const ft = 188, fh = 64 * 1024;
function hh(e) {
  try {
    const t = ph(e);
    return t >= 0 ? mh(e, t) : Ka(e, 0, e.length);
  } catch {
    return;
  }
}
function ph(e) {
  const t = Math.min(e.length - ft * 2, fh);
  for (let n = 0; n <= t; n += 1)
    if (e[n] === 71 && e[n + ft] === 71 && e[n + ft * 2] === 71)
      return n;
  return -1;
}
function mh(e, t) {
  let n = -1, r = -1, o = "unknown";
  const i = [];
  for (let s = t; s + ft <= e.length; s += ft) {
    if (e[s] !== 71) continue;
    const a = (e[s + 1] & 64) !== 0, c = (e[s + 1] & 31) << 8 | e[s + 2], l = e[s + 3] >> 4 & 3;
    if (!(l & 1)) continue;
    const u = l & 2 ? s + 5 + e[s + 4] : s + 4, d = s + ft;
    if (u >= d) continue;
    if (c === 0 && a && n < 0)
      n = gh(e, u, d);
    else if (c === n && a && r < 0) {
      const p = yh(e, u, d);
      p && ([r, o] = [p.pid, p.codec]);
    } else r < 0 && a && Xa(e, u) && (r = c);
    if (c !== r) continue;
    const h = a ? vh(e, u, d) : u;
    h < d && i.push(e.subarray(h, d));
  }
  return i.length ? bh(wh(i), o) : void 0;
}
function qa(e, t) {
  return t + 1 + e[t];
}
function gh(e, t, n) {
  const r = qa(e, t), o = Math.min(n, r + 3 + ((e[r + 1] & 15) << 8 | e[r + 2]) - 4);
  for (let i = r + 8; i + 4 <= o; i += 4)
    if ((e[i] << 8 | e[i + 1]) !== 0) return (e[i + 2] & 31) << 8 | e[i + 3];
  return -1;
}
function yh(e, t, n) {
  const r = qa(e, t), o = Math.min(n, r + 3 + ((e[r + 1] & 15) << 8 | e[r + 2]) - 4), i = (e[r + 10] & 15) << 8 | e[r + 11];
  for (let s = r + 12 + i; s + 5 <= o; ) {
    const a = e[s], c = (e[s + 1] & 31) << 8 | e[s + 2];
    if (a === 27) return { codec: "h264", pid: c };
    if (a === 36) return { codec: "hevc", pid: c };
    s += 5 + ((e[s + 3] & 15) << 8 | e[s + 4]);
  }
}
function Xa(e, t) {
  return e[t] === 0 && e[t + 1] === 0 && e[t + 2] === 1 && (e[t + 3] & 240) === 224;
}
function vh(e, t, n) {
  return Xa(e, t) ? t + 9 + (e[t + 8] ?? 0) : n;
}
function wh(e) {
  const t = new Uint8Array(e.reduce((r, o) => r + o.length, 0));
  let n = 0;
  for (const r of e)
    t.set(r, n), n += r.length;
  return t;
}
function bh(e, t) {
  for (const n of Eh(e)) {
    const r = n[0];
    if (r !== void 0) {
      if (t !== "hevc" && (r & 159) === 7) {
        const o = ch(n);
        if (o) return o;
      }
      if (t !== "h264" && (r >> 1 & 63) === 33 && !(r & 128)) {
        const o = uh(n);
        if (o) return o;
      }
    }
  }
}
function* Eh(e) {
  let t = -1;
  for (let n = 0; n + 2 < e.length; n += 1)
    e[n] !== 0 || e[n + 1] !== 0 || e[n + 2] !== 1 || (t >= 0 && (yield e.subarray(t, e[n - 1] === 0 ? n - 1 : n)), t = n + 3, n += 2);
  t >= 0 && t < e.length && (yield e.subarray(t));
}
const xh = /* @__PURE__ */ new Set(["moov", "trak", "mdia", "minf", "stbl"]);
function Ka(e, t, n) {
  for (const r of za(e, t, n))
    if (r.type === "trak") {
      const o = Sh(e, r.body, r.end);
      if (o) return o;
    } else if (xh.has(r.type)) {
      const o = Ka(e, r.body, r.end);
      if (o) return o;
    }
}
function Sh(e, t, n) {
  let r, o = !1;
  const i = (s, a) => {
    for (const c of za(e, s, a))
      c.type === "tkhd" ? r = Mh(e, c.body, c.end) : c.type === "hdlr" ? o = Va(e, c.body + 8) === "vide" : c.type === "mdia" && i(c.body, c.end);
  };
  return i(t, n), o ? r : void 0;
}
function Mh(e, t, n) {
  const r = t + (e[t] === 1 ? 88 : 76);
  if (r + 8 > n) return;
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength);
  return dh(o.getUint32(r) >>> 16, o.getUint32(r + 4) >>> 16);
}
function* za(e, t, n) {
  const r = new DataView(e.buffer, e.byteOffset, e.byteLength);
  let o = t;
  for (; o + 8 <= n; ) {
    let i = r.getUint32(o), s = 8;
    if (i === 1) {
      if (o + 16 > n) return;
      i = r.getUint32(o + 8) * 2 ** 32 + r.getUint32(o + 12), s = 16;
    } else i === 0 && (i = n - o);
    if (i < s) return;
    const a = Va(e, o + 4);
    if (!/^[\x20-\x7e]{4}$/.test(a)) return;
    yield { type: a, body: o + s, end: Math.min(o + i, n) }, o += i;
  }
}
function Va(e, t) {
  return t + 4 > e.length ? "" : String.fromCharCode(e[t], e[t + 1], e[t + 2], e[t + 3]);
}
const Ah = 3, _h = 5e3, Th = 64 * 1024, Ti = 256 * 1024, ki = 6;
function kh(e) {
  return e.filter(
    (t) => t.probeEnabled !== !1 && /^line\d+$/.test(t.id)
  );
}
function Lh(e) {
  if (!/#EXT-X-STREAM-INF:/i.test(e)) return;
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  for (const o of e.split(/\r?\n/)) {
    if (/^#EXT-X-STREAM-INF:/i.test(o)) {
      const i = st(o, "RESOLUTION")?.match(/^(\d+)x(\d+)$/i);
      if (i) {
        const a = Number(i[1]), c = Number(i[2]);
        t.set(`${a}x${c}`, { height: c, width: a });
      }
      const s = Number(st(o, "BANDWIDTH"));
      s > 0 && n.add(s);
    }
    if (/^#EXT-X-MEDIA:/i.test(o) && st(o, "TYPE")?.toUpperCase() === "AUDIO") {
      const i = `${st(o, "LANGUAGE") || ""} ${st(o, "NAME") || ""}`.toLowerCase();
      /\b(yue|zh-yue|cantonese)\b|粤语|广东话/.test(i) && r.add("zh_cantonese"), /\b(cmn|zh-cmn|mandarin)\b|国语|普通话/.test(i) && r.add("zh_mandarin");
    }
  }
  return {
    audioLanguages: [...r],
    bandwidths: [...n].sort((o, i) => o - i),
    resolutions: [...t.values()].sort((o, i) => o.height - i.height)
  };
}
function Rh(e) {
  return e !== void 0 ? `${e}ms` : void 0;
}
function Ih(e) {
  if (e.reachable !== !1 && e.latencyMs !== void 0)
    return Rh(e.latencyMs);
  if (e.error === "timeout") return "超时";
  if (e.error !== "aborted" && (e.reachable === !1 || e.error === "http" || e.error === "network"))
    return "不可用";
}
async function Nh(e, t = {}) {
  const n = kh(e);
  if (n.length === 0) return [];
  const r = [];
  let o = 0, i = 0;
  async function s() {
    for (; i < n.length && !t.signal?.aborted; ) {
      const a = n[i++];
      if (!a) return;
      r.push(await Oh(a, t.signal, t.timeoutMs ?? _h)), o += 1, t.onProgress?.(o, n.length);
    }
  }
  return await Promise.all(Array.from({ length: Math.min(Ah, n.length) }, s)), r.sort((a, c) => a.index - c.index);
}
async function Oh(e, t, n) {
  const r = new AbortController();
  let o = !1;
  const i = () => r.abort();
  if (t?.aborted)
    return { error: "aborted", id: e.id, index: e.index };
  t?.addEventListener("abort", i, { once: !0 });
  const s = setTimeout(() => {
    o = !0, r.abort();
  }, n), a = Nt();
  let c;
  try {
    const l = await Ph(e.url, r.signal);
    if (!l.ok)
      return {
        error: l.error ?? "network",
        ...l.httpStatus === void 0 ? {} : { httpStatus: l.httpStatus },
        id: e.id,
        index: e.index,
        reachable: !1
      };
    const u = Math.max(1, Math.round(Nt() - a));
    if (c = {
      id: e.id,
      index: e.index,
      latencyMs: u,
      reachable: !0,
      ...l.facts ? { manifestFacts: l.facts } : {}
    }, n - Math.round(Nt() - a) >= 100 && !r.signal.aborted) {
      const h = await Ch(
        l.manifest,
        l.manifestURL,
        r.signal
      );
      h?.throughputKbps !== void 0 && (c.throughputKbps = h.throughputKbps), h && Fh(c, l.manifest, h.data);
    }
    return c;
  } catch {
    return c?.reachable ? c : { error: o ? "timeout" : t?.aborted ? "aborted" : "network", id: e.id, index: e.index, reachable: !1 };
  } finally {
    clearTimeout(s), t?.removeEventListener("abort", i);
  }
}
async function Ph(e, t) {
  let n = e;
  const r = /* @__PURE__ */ new Set();
  let o;
  for (let i = 0; i <= ki; i += 1) {
    if (r.has(n))
      return { error: "network", manifest: "", manifestURL: n, ok: !1 };
    r.add(n);
    const s = await fetch(n, {
      cache: "no-store",
      headers: { Accept: "application/vnd.apple.mpegurl, */*" },
      redirect: "follow",
      signal: t
    });
    if (!s.ok)
      return {
        error: "http",
        ...i === 0 ? { httpStatus: s.status } : {},
        manifest: "",
        manifestURL: n,
        ok: !1
      };
    const a = await $h(s, t, Th), c = s.url || n;
    if (!ih(a))
      return { error: "network", manifest: a, manifestURL: c, ok: !1 };
    if (Ba(a))
      return o ? { facts: o, manifest: a, manifestURL: c, ok: !0 } : { manifest: a, manifestURL: c, ok: !0 };
    if (!oh(a) || i === ki)
      return { error: "network", manifest: a, manifestURL: c, ok: !1 };
    const l = Lh(a);
    l && (o = l);
    const u = nh(a), d = u ? Ha(c, u) : void 0;
    if (!d)
      return { error: "network", manifest: a, manifestURL: c, ok: !1 };
    n = d;
  }
  return { error: "network", manifest: "", manifestURL: n, ok: !1 };
}
async function Ch(e, t, n) {
  try {
    if (!Ba(e)) return;
    const r = rh(e), o = r ? Ha(t, r) : void 0;
    if (!o) return;
    const i = Nt(), s = await fetch(o, {
      cache: "no-store",
      headers: { Range: `bytes=0-${Ti - 1}` },
      redirect: "follow",
      signal: n
    });
    if (!s.ok) return;
    const a = await ja(s, n, Ti), c = Math.max(1, Nt() - i);
    return a.byteLength <= 0 ? void 0 : { data: a, throughputKbps: Math.max(1, Math.round(a.byteLength * 8 / c)) };
  } catch {
    return;
  }
}
function Fh(e, t, n) {
  if (e.manifestFacts?.resolutions.length || Dh(t)) return;
  const r = hh(n);
  r && (e.manifestFacts = {
    audioLanguages: e.manifestFacts?.audioLanguages ?? [],
    bandwidths: e.manifestFacts?.bandwidths ?? [],
    resolutions: [{ height: r.height, width: r.width }]
  });
}
function Dh(e) {
  for (const t of e.split(/\r?\n/)) {
    if (!/^#EXT-X-KEY:/i.test(t)) continue;
    const n = st(t, "METHOD")?.toUpperCase();
    if (n && n !== "NONE") return !0;
  }
  return !1;
}
async function $h(e, t, n) {
  return new TextDecoder().decode(await ja(e, t, n));
}
async function ja(e, t, n) {
  const r = e.body?.getReader();
  if (!r)
    return new Uint8Array((await e.arrayBuffer()).slice(0, n));
  const o = [];
  let i = 0;
  for (; i < n; ) {
    if (t.aborted) throw new DOMException("Aborted", "AbortError");
    const { done: c, value: l } = await r.read();
    if (c) break;
    const u = l.slice(0, n - i);
    if (o.push(u), i += u.byteLength, u.byteLength < l.byteLength) {
      await r.cancel();
      break;
    }
  }
  i >= n && await r.cancel().catch(() => {
  });
  const s = new Uint8Array(i);
  let a = 0;
  for (const c of o)
    s.set(c, a), a += c.byteLength;
  return s;
}
function Nt() {
  return typeof performance < "u" ? performance.now() : Date.now();
}
const Uh = 4e3, Hh = 5e3, Bh = 0.25;
function Gh(e) {
  const t = e.hintMs ?? Uh, n = e.autoSwitchMs ?? Hh, r = e.now ?? Date.now, o = e.schedule ?? ((f, b) => setTimeout(f, b)), i = e.cancel ?? ((f) => clearTimeout(f));
  let s, a, c, l, u, d, h;
  function p() {
    l && i(l), u && i(u), l = void 0, u = void 0;
  }
  function m() {
    a = void 0, c = void 0, d = void 0, p();
  }
  function g(f) {
    return Math.abs(f.currentTime - (c ?? 0)) > Bh;
  }
  function y() {
    if (!s || s.paused || s.ended) return;
    const f = e.currentIndex();
    a !== void 0 && d === f || (p(), a = r(), c = s.currentTime, d = f, l = o(() => v(), t));
  }
  function w() {
    if (!(a === void 0 || !s)) {
      if (s.paused || s.ended) {
        m();
        return;
      }
      g(s) && m();
    }
  }
  function v() {
    if (d === e.currentIndex()) {
      if (!s || s.paused || s.ended) {
        m();
        return;
      }
      if (g(s) || s.readyState >= 3) {
        m();
        return;
      }
      e.onHint(), u = o(() => {
        d === e.currentIndex() && (m(), e.onAutoSwitch());
      }, n);
    }
  }
  return {
    attach(f) {
      if (h?.(), h = void 0, s = f, m(), !f) return;
      const b = () => y(), x = () => w();
      f.addEventListener("waiting", b), f.addEventListener("stalled", b), f.addEventListener("playing", x), f.addEventListener("timeupdate", x), h = () => {
        f.removeEventListener("waiting", b), f.removeEventListener("stalled", b), f.removeEventListener("playing", x), f.removeEventListener("timeupdate", x);
      };
    },
    detach() {
      h?.(), h = void 0, s = void 0, m();
    },
    destroy() {
      this.detach();
    }
  };
}
const Ya = "p2p.stats", Qa = "shield.rules", Ja = "shield.diagnostics", Za = "stream.interstitials";
function Wh() {
  return {
    name: "p2p",
    register(e) {
      e.provide(Ya, () => qf(e.adapter.video));
    }
    // 无 dispose：本插件不建定时器也不挂监听，通道由内核在 remove 时自动撤掉。
    // 已建立的 P2P 连接随 hls 实例销毁而断，不归插件管。
  };
}
function qh() {
  return {
    name: "telemetry",
    register(e) {
      const t = e.consume(Ya);
      t && Jd(t);
      const n = e.consume(Qa);
      n && lf(n);
    }
  };
}
function ec(e, t) {
  return Number.isFinite(e) && e > 0 ? e : Number.isFinite(t) && t > 0 ? t : 0;
}
function Xh(e, t, n) {
  return e ? ec(t, n) : 0;
}
function tc(e, t) {
  return !Number.isFinite(e) || e <= 0 ? 0 : Number.isFinite(t) && t > 0 ? Math.min(e, Math.max(0, t - 0.25)) : e;
}
function An(e) {
  return e.some((t) => t.httpStatus === 429);
}
function nc(e, t) {
  const n = e;
  if (n?.response?.code !== 429 || n.details !== "manifestLoadError" && n.details !== "levelLoadError") return !1;
  const r = n.context?.url || n.response.url;
  if (!r || !t) return !1;
  try {
    const o = new URL(t, typeof location > "u" ? void 0 : location.href);
    return new URL(r, o).origin === o.origin;
  } catch {
    return !1;
  }
}
function xo(e) {
  return e.some((t) => t.error === "http") ? "UNAVAILABLE" : e.length > 0 && e.every((t) => t.error === "network" || t.error === "timeout") ? "NETWORK" : "UNKNOWN";
}
function Kh(e) {
  const t = typeof e == "string" ? { url: e } : e, n = typeof t?.url == "string" ? t.url.trim() : "";
  return n ? {
    id: t.id?.trim() || n,
    url: n,
    label: t.label?.trim() || "",
    rewritten: t.rewritten === !0,
    quality: t.quality,
    hints: t.hints
  } : null;
}
function Li(e) {
  if (!e) return [];
  const t = Array.isArray(e) ? e : [e], n = [], r = /* @__PURE__ */ new Set();
  for (const o of t) {
    const i = Kh(o);
    !i || r.has(i.id) || (r.add(i.id), n.push(i));
  }
  return n;
}
function zh() {
  return "s-" + (typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10));
}
function Vh(e, t = {}) {
  const n = t.now || (() => Date.now()), r = e.slice();
  let o = Number.isInteger(t.index) && t.index >= 0 && t.index < r.length ? t.index : 0;
  const i = /* @__PURE__ */ new Set();
  return r.length && i.add(o), {
    id: t.id?.trim() || zh(),
    startedAt: n(),
    sources: r,
    current: () => r[o],
    currentIndex: () => o,
    select(s) {
      return !Number.isInteger(s) || s < 0 || s >= r.length || s === o ? !1 : (o = s, i.add(s), !0);
    },
    nextUntried() {
      for (let s = 1; s <= r.length; s += 1) {
        const a = (o + s) % r.length;
        if (!i.has(a)) return a;
      }
    },
    tried: () => [...i].sort((s, a) => s - a),
    resetTried() {
      i.clear(), r.length && i.add(o);
    },
    replaceSources(s, a = 0) {
      r.splice(0, r.length, ...s.slice()), o = Number.isInteger(a) && a >= 0 && a < r.length ? a : 0, i.clear(), r.length && i.add(o);
    }
  };
}
const it = 36e5, jh = 2e3, Ri = 1e-7;
function Yh(e) {
  let t, n = 0, r = 0, o = !1, i = !1, s = l(e);
  s.attempted = !0;
  let a = !0;
  const c = [];
  function l(d) {
    return {
      hour: Math.floor(d / it) * it,
      watchedMs: 0,
      attempted: !1,
      firstFrame: !1,
      validPlay: !1
    };
  }
  function u(d) {
    return Math.floor(d / it) * it > s.hour && (a && c.push({ ...s }), c.length > 2 && c.shift(), s = l(d), a = !1), s;
  }
  return {
    sample(d) {
      const h = t;
      if (t = d, !h || !d.playing || !h.playing) return !1;
      const p = d.monotonicMs - h.monotonicMs, m = (d.positionSeconds - h.positionSeconds) * 1e3, g = h.playbackRate;
      if (!Number.isFinite(p) || !Number.isFinite(m) || !Number.isFinite(g) || p <= 0 || p > jh || g <= 0 || d.playbackRate !== g || m <= 0 || m > p * g + 250 || Math.abs(d.epochMs - h.epochMs - p) > 250) return !1;
      const y = Math.min(p, m / g), w = d.epochMs, v = w - y, f = (Math.floor(v / it) + 1) * it;
      f <= w ? (u(v).watchedMs += f - v, a = !0, w > f && (u(w).watchedMs += w - f)) : u(w).watchedMs += y, a = !0, n += y, r += Math.min(m, p * g);
      let b = !1;
      o || (o = !0, u(w).firstFrame = !0, a = !0, b = !0);
      const x = d.durationSeconds, M = Number.isFinite(x) && x > 0 && x < 30 ? r + Ri >= x * 900 : n + Ri >= 3e4;
      return !i && M && (i = !0, u(w).validPlay = !0, a = !0, b = !0), b;
    },
    interrupt() {
      t = void 0;
    },
    drain() {
      const d = c.splice(0);
      return a && d.push({ ...s, watchedMs: Math.floor(s.watchedMs) }), a = !1, d.map((h) => ({ ...h, watchedMs: Math.floor(h.watchedMs) }));
    }
  };
}
const Qh = 40, rc = 0.15, oc = 150, _n = 2, Jh = 1, ic = 0;
function Nr(e, t) {
  if (t.length === 0)
    return { degraded: !0, index: 0, reason: "INSUFFICIENT_EVIDENCE" };
  let n = Ii(t, !0);
  if (n.length === 0 && (n = Ii(t, !1)), n.length === 0)
    return { degraded: !0, index: t[0].index, reason: "INSUFFICIENT_EVIDENCE" };
  e === "BALANCED" ? n = tp(n) : e === "CLARITY_FIRST" && (n = np(n));
  const r = n.map((s) => ac(s));
  if (e === "SPEED_FIRST") return jt(r, e, "FASTEST_REACHABLE");
  if (e === "CLARITY_FIRST") return jt(r, e, "HIGHEST_RESOLUTION");
  if (e === "LOW_AD_FIRST") {
    const s = jt(r, e, "LOWEST_AD_DENSITY");
    return r.find((c) => c.index === s.index)?.adSourceTagOnly ? { ...s, degraded: !0, reason: "SOURCE_TAG_ONLY" } : s;
  }
  const o = jt(r, e, "BALANCED_EVIDENCE"), i = r.find((s) => s.index === o.index);
  return { ...o, degraded: o.degraded || (i?.available ?? 0) < 3 };
}
function fn(e, t) {
  const n = new Map(t.map((i) => [i.index, i])), r = e.map((i, s) => {
    const a = n.get(s);
    return {
      index: s,
      ...i.hints?.editionKind ? { editionKind: i.hints.editionKind } : {},
      ...i.hints ? { hints: i.hints } : {},
      ...a ? { probe: a } : {},
      ...i.quality ? { quality: i.quality } : {}
    };
  }), o = r.filter((i, s) => {
    const a = e[s];
    return !!(a && /^line\d+$/.test(a.id) && a.hints?.probeEnabled !== !1 && !sc(a));
  });
  return o.length > 0 ? o : r;
}
function sc(e) {
  return e?.hints?.schedulable === !1;
}
function Zh(e, t, n) {
  let r;
  for (let o = 1; o <= e.length; o += 1) {
    const i = (n + o) % e.length;
    if (!t.has(i)) {
      if (!sc(e[i])) return i;
      r ??= i;
    }
  }
  return r;
}
function ep(e, t, n) {
  const r = e.filter((i) => !t.has(i.index) && i.probe?.reachable !== !1);
  if (r.length === 0) return;
  const o = r.map((i) => ac(i));
  if (o.some((i) => ip(i)))
    return o.reduce(
      (i, s) => sp(s, i, n) ? s : i
    ).index;
}
function Ii(e, t) {
  return e.filter((n) => !(n.probe?.reachable === !1 || t && n.quality?.healthScore !== void 0 && n.quality.healthScore < Qh));
}
function tp(e) {
  return e.some(
    (n) => Ht(n.editionKind ?? n.hints?.editionKind) === _n
  ) ? e.filter(
    (n) => Ht(n.editionKind ?? n.hints?.editionKind) === _n
  ) : e;
}
function np(e) {
  return e.some(
    (n) => Ht(n.editionKind ?? n.hints?.editionKind) === _n
  ) ? e.filter(
    (n) => Ht(n.editionKind ?? n.hints?.editionKind) !== ic
  ) : e;
}
function jt(e, t, n) {
  if (e.length === 0)
    return { degraded: !0, index: 0, reason: "INSUFFICIENT_EVIDENCE" };
  const r = e.reduce(
    (i, s) => rp(s, i, t) ? s : i
  ), o = t === "SPEED_FIRST" && r.speed === void 0 && r.latencyMs === void 0 || t === "CLARITY_FIRST" && r.clarityHeight <= 0 && r.clarity === void 0 || t === "LOW_AD_FIRST" && r.lowAd === void 0 || t === "BALANCED" && r.available === 0;
  return {
    degraded: o,
    index: r.index,
    reason: o ? "INSUFFICIENT_EVIDENCE" : n
  };
}
function ac(e) {
  const t = Math.max(
    0,
    ...e.probe?.manifestFacts?.resolutions.map((g) => g.height) || []
  ), n = e.quality?.dominantResolutionHeight || 0, r = e.hints?.declaredScope === "OBSERVED", o = r ? 0 : Zn(e.hints?.declaredResolution), i = e.hints?.qualityProfile === "UHD_4K" ? 2160 : e.hints?.qualityProfile === "HD" ? 1080 : 0, s = Zn(e.observedResolution) || (r ? Zn(e.hints?.declaredResolution) : 0), a = t || n || o || i || s;
  let c;
  const l = e.probe?.throughputKbps ?? e.quality?.throughputKbps, u = e.probe?.latencyMs;
  l !== void 0 ? c = Math.min(100, l / 50) : u !== void 0 && u > 0 ? c = Math.min(100, 1e4 / u) : e.quality?.speedScore !== void 0 && (c = e.quality.speedScore);
  const d = a > 0 ? Math.min(100, a / 21.6) : e.quality?.clarityScore, h = e.quality?.adDensityScore, p = up(e.hints), m = h === void 0 ? p : 100 - h;
  return {
    adSourceTagOnly: h === void 0 && p !== void 0,
    available: [c, d, m].filter((g) => g !== void 0).length,
    ...d !== void 0 ? { clarity: d } : {},
    clarityHeight: a,
    editionBand: Ht(e.editionKind ?? e.hints?.editionKind),
    index: e.index,
    languages: ap(e),
    ...u !== void 0 ? { latencyMs: u } : {},
    ...m !== void 0 ? { lowAd: m } : {},
    ...c !== void 0 ? { speed: c } : {},
    ...l !== void 0 ? { throughputKbps: l } : {}
  };
}
function rp(e, t, n) {
  switch (n) {
    case "SPEED_FIRST": {
      const r = Yt(e, t);
      if (r !== 0) return r > 0;
      if (e.editionBand !== t.editionBand) return e.editionBand > t.editionBand;
      const o = at(e.lowAd, t.lowAd);
      if (o !== 0) return o > 0;
      break;
    }
    case "CLARITY_FIRST": {
      if (e.clarityHeight !== t.clarityHeight) return e.clarityHeight > t.clarityHeight;
      const r = at(e.clarity, t.clarity);
      if (r !== 0) return r > 0;
      const o = Yt(e, t);
      if (o !== 0) return o > 0;
      const i = at(e.lowAd, t.lowAd);
      if (i !== 0) return i > 0;
      break;
    }
    case "LOW_AD_FIRST": {
      const r = at(e.lowAd, t.lowAd);
      if (r !== 0) return r > 0;
      if (e.editionBand !== t.editionBand) return e.editionBand > t.editionBand;
      const o = Yt(e, t);
      if (o !== 0) return o > 0;
      break;
    }
    default: {
      const r = op(e, t);
      if (r !== 0) return r > 0;
      const o = Yt(e, t);
      if (o !== 0) return o > 0;
      const i = at(e.lowAd, t.lowAd);
      if (i !== 0) return i > 0;
      break;
    }
  }
  return e.index < t.index;
}
function op(e, t) {
  const n = Ni(e), r = Ni(t);
  return n !== void 0 && r !== void 0 ? n === r ? 0 : n > r ? 1 : -1 : n !== void 0 ? 1 : r !== void 0 ? -1 : 0;
}
function Ni(e) {
  const n = [
    [e.speed, 0.4],
    [e.clarity, 0.35],
    [e.lowAd, 0.25]
  ].filter(([o]) => o !== void 0), r = n.reduce((o, [, i]) => o + i, 0);
  if (!(r <= 0))
    return n.reduce((o, [i, s]) => o + i * s, 0) / r;
}
function ip(e) {
  return e.clarityHeight > 0 || e.latencyMs !== void 0 || e.throughputKbps !== void 0;
}
function sp(e, t, n) {
  const r = Oi(e, n) - Oi(t, n);
  if (r !== 0) return r > 0;
  if (e.clarityHeight !== t.clarityHeight) return e.clarityHeight > t.clarityHeight;
  const o = cp(e, t);
  if (o !== 0) return o > 0;
  const i = lp(e, t);
  return i !== 0 ? i > 0 : e.index < t.index;
}
function Oi(e, t) {
  return t ? e.languages.includes(t) ? 2 : e.languages.length === 0 ? 1 : 0 : 0;
}
function ap(e) {
  const t = /* @__PURE__ */ new Set();
  e.hints?.audioLanguage && t.add(e.hints.audioLanguage);
  for (const n of e.probe?.manifestFacts?.audioLanguages ?? []) t.add(n);
  return [...t];
}
function cp(e, t) {
  return e.latencyMs !== void 0 && t.latencyMs !== void 0 ? Math.abs(e.latencyMs - t.latencyMs) <= oc ? 0 : e.latencyMs < t.latencyMs ? 1 : -1 : e.latencyMs !== void 0 ? 1 : t.latencyMs !== void 0 ? -1 : 0;
}
function lp(e, t) {
  if (e.throughputKbps !== void 0 && t.throughputKbps !== void 0) {
    const n = Math.max(e.throughputKbps, t.throughputKbps);
    return n > 0 && Math.abs(e.throughputKbps - t.throughputKbps) / n <= rc ? 0 : e.throughputKbps > t.throughputKbps ? 1 : -1;
  }
  return e.throughputKbps !== void 0 ? 1 : t.throughputKbps !== void 0 ? -1 : 0;
}
function Yt(e, t) {
  if (e.throughputKbps !== void 0 && t.throughputKbps !== void 0) {
    const n = Math.max(e.throughputKbps, t.throughputKbps);
    return n > 0 && Math.abs(e.throughputKbps - t.throughputKbps) / n <= rc ? 0 : e.throughputKbps > t.throughputKbps ? 1 : -1;
  }
  return e.latencyMs !== void 0 && t.latencyMs !== void 0 ? Math.abs(e.latencyMs - t.latencyMs) <= oc ? 0 : e.latencyMs < t.latencyMs ? 1 : -1 : at(e.speed, t.speed);
}
function at(e, t) {
  return e !== void 0 && t !== void 0 ? e === t ? 0 : e > t ? 1 : -1 : e !== void 0 ? 1 : t !== void 0 ? -1 : 0;
}
function Ht(e) {
  return e === "OFFICIAL" ? _n : e === "EARLY" ? ic : Jh;
}
function Zn(e) {
  const t = Number(e?.replace(/p$/i, ""));
  return Number.isFinite(t) ? t : 0;
}
function up(e) {
  if (e) {
    if (e.insertion === "INTERSTITIAL") return 20;
    if (e.overlay === "MARQUEE") return 45;
    if (e.insertion === "NONE" && e.overlay === "NONE") return 100;
    if (e.overlay === "NONE") return 75;
    if (e.insertion === "NONE") return 65;
    switch (e.advertisingProfile) {
      case "AD_FREE":
        return 100;
      case "LOW":
        return 75;
      case "NORMAL":
        return 50;
      case "HIGH":
        return 20;
      default:
        return;
    }
  }
}
function dp(e, t, n = {}) {
  const r = Nr(
    n.preference ?? "CLARITY_FIRST",
    fn(e, t)
  ), o = e[r.index] ? r.index : 0;
  return {
    decision: r,
    probes: [...t],
    session: Vh(e, {
      ...n.sessionId ? { id: n.sessionId } : {},
      index: o
    })
  };
}
function Or(e, t = {}) {
  return Nh(
    e.map((n, r) => ({
      id: n.id,
      index: r,
      url: n.url,
      ...n.hints?.probeEnabled === !1 ? { probeEnabled: !1 } : {}
    })),
    {
      ...t.signal ? { signal: t.signal } : {},
      ...t.onProgress ? { onProgress: t.onProgress } : {}
    }
  );
}
function fp(e) {
  let t = e.probes ?? [], n = e.preference ?? "CLARITY_FIRST", r = null, o = 0, i = !1, s = !1, a, c;
  function l() {
    a !== void 0 && clearTimeout(a), a = void 0;
  }
  function u() {
    l(), o = 0;
  }
  function d(y, w = e.remount) {
    const v = e.session.current();
    return v ? (e.onSwitch?.({ index: e.session.currentIndex(), reason: y }), w(v.url), !0) : !1;
  }
  function h(y, w, v = e.remount) {
    return i ? !1 : (l(), s = !1, e.session.select(y) || w === "PREFERENCE" && e.session.currentIndex() === y ? d(w, v) : !1);
  }
  function p() {
    const y = e.session.current(), w = t.find((v) => v.index === e.session.currentIndex());
    return y?.hints?.audioLanguage || w?.manifestFacts?.audioLanguages?.[0];
  }
  function m() {
    return l(), s = !0, e.onExhausted?.({ reason: xo(t), probes: [...t] }), !1;
  }
  function g(y) {
    if (i || s) return !1;
    if (An(t)) return m();
    if (a !== void 0) return !0;
    const w = new Set(e.session.tried()), v = ep(
      fn(e.session.sources, t),
      w,
      p()
    ) ?? Zh(e.session.sources, w, e.session.currentIndex());
    if (v === void 0)
      return m();
    const f = o === 0 ? 0 : Math.min(15e3, 1e3 * 2 ** Math.min(o - 1, 4));
    return o++, f === 0 ? h(v, y) : (a = setTimeout(() => {
      a = void 0, h(v, y);
    }, f), !0);
  }
  return {
    attachStall(y) {
      c?.(), c = void 0, !i && (y?.addEventListener("loadeddata", u), y?.addEventListener("playing", u), c = () => {
        y?.removeEventListener("loadeddata", u), y?.removeEventListener("playing", u);
      }, (y?.readyState ?? 0) >= 2 && u(), r?.destroy(), r = Gh({
        currentIndex: () => e.session.currentIndex(),
        onHint: () => e.onStallHint?.(),
        onAutoSwitch: () => {
          e.suspendAutoSwitch?.() || g("STALL");
        }
      }), r.attach(y));
    },
    destroy() {
      i = !0, l(), c?.(), c = void 0, r?.destroy(), r = null;
    },
    handleFatal(y, w = e.session.current()?.url) {
      return i || s ? !1 : nc(y, w) ? m() : g("FAILOVER");
    },
    resetFailover: u,
    probes: () => t,
    replaceProbes(y) {
      return t = y, s = !1, Nr(
        n,
        fn(e.session.sources, t)
      );
    },
    selectSource(y, w = "USER", v) {
      return h(y, w, v);
    },
    setPreference(y) {
      n = y, e.session.resetTried();
      const w = Nr(
        n,
        fn(e.session.sources, t)
      );
      return e.session.sources[w.index] ? h(w.index, "PREFERENCE") : !1;
    }
  };
}
function hp(e) {
  let t = null, n = null;
  const r = () => t?.abort(), o = () => {
    n = null, r();
  };
  async function i(s) {
    if (e.destroyed() || t) return !1;
    const a = e.video();
    if (!a) return !1;
    const c = new AbortController();
    t = c;
    const { signal: l } = c, u = J(a), d = s?.keepPosition === !1 ? 0 : u > 0 ? u : n?.position ?? 0, h = u > 0 ? a.paused : n?.paused ?? a.paused;
    n = { position: d, paused: h };
    const p = () => {
      const m = e.orchestrator.probes();
      e.on?.linesExhausted?.({ reason: xo(m), probes: [...m] });
    };
    try {
      e.beforeRetry(), e.session.resetTried();
      const m = await Or(e.session.sources, {
        signal: l,
        onProgress: (v, f) => {
          l.aborted || e.on?.probeProgress?.(v, f);
        }
      });
      if (l.aborted || e.destroyed()) return !1;
      const g = e.orchestrator.replaceProbes(m);
      if (e.on?.probeComplete?.(m, g), l.aborted || e.destroyed()) return !1;
      const y = m.find((v) => v.index === g.index);
      if (An(m) || !e.session.sources[g.index] || y?.reachable === !1 || y?.error)
        return p(), !1;
      const w = await pp(a, l, d, h, () => e.orchestrator.selectSource(g.index, "PREFERENCE", (v) => {
        l.aborted || e.mount(v);
      }));
      return !w && !l.aborted && !e.destroyed() && p(), w && (n = null), w;
    } catch {
      return !l.aborted && !e.destroyed() && p(), !1;
    } finally {
      t === c && (t = null);
    }
  }
  return { retryLines: i, cancel: o, fail: r, active: () => t !== null };
}
function pp(e, t, n, r, o) {
  return new Promise((i) => {
    let s = !1;
    const a = (h) => {
      s || (s = !0, clearTimeout(d), t.removeEventListener("abort", c), e.removeEventListener("loadedmetadata", u), e.removeEventListener("error", l), i(h));
    }, c = () => a(!1), l = () => a(!1), u = () => {
      if (t.aborted) return a(!1);
      try {
        const h = tc(n, Ve(e));
        h > 0 && (e.currentTime = mt(e, h)), r ? e.pause() : e.play()?.catch(() => {
        }), a(!0);
      } catch {
        a(!1);
      }
    }, d = setTimeout(l, 8e3);
    if (t.addEventListener("abort", c, { once: !0 }), e.addEventListener("loadedmetadata", u, { once: !0 }), e.addEventListener("error", l, { once: !0 }), t.aborted) return a(!1);
    try {
      o() || a(!1);
    } catch {
      a(!1);
    }
  });
}
const Ae = (e, t, n = Number.MAX_VALUE) => typeof e == "number" && Number.isFinite(e) && e >= t && e <= n, bt = (e, t) => Object.keys(e).every((n) => t.includes(n));
function cc(e) {
  if (e.placement === "PAUSE") return;
  const t = e.schedule;
  if (t === void 0)
    return e.placement === "CORNER" || e.placement === "BANNER" ? { mode: "ALWAYS" } : e.placement === "TIMED" && Ae(e.startSeconds, 0) && Ae(e.durationSeconds, 3, 600) ? { mode: "WINDOWS", windows: [{ startSeconds: e.startSeconds, durationSeconds: e.durationSeconds }] } : void 0;
  if (!t || typeof t != "object" || e.startSeconds !== void 0 || e.durationSeconds !== void 0) return;
  const n = t;
  let r = !1;
  switch (n.mode) {
    case "ALWAYS":
      r = e.placement !== "TIMED" && bt(n, ["mode"]);
      break;
    case "WINDOWS":
      r = bt(n, ["mode", "windows"]) && Array.isArray(n.windows) && n.windows.length >= 1 && n.windows.length <= 10 && n.windows.every((o) => o && typeof o == "object" && bt(o, ["startSeconds", "startPercent", "durationSeconds"]) && o.startSeconds === void 0 != (o.startPercent === void 0) && (o.startSeconds === void 0 ? Ae(o.startPercent, 0, 99) : Ae(o.startSeconds, 0)) && Ae(o.durationSeconds, 3, 600));
      break;
    case "RANDOM":
      r = bt(n, ["mode", "count", "durationSeconds", "minGapSeconds"]) && Ae(n.count, 1, 10) && Number.isInteger(n.count) && Ae(n.durationSeconds, 3, 600) && Ae(n.minGapSeconds, 30);
      break;
    case "INTERVAL":
      r = bt(n, ["mode", "firstSeconds", "everySeconds", "durationSeconds"]) && Ae(n.firstSeconds, 0) && Ae(n.everySeconds, 60) && Ae(n.durationSeconds, 3, 600) && n.durationSeconds < n.everySeconds;
  }
  return r ? t : void 0;
}
function mp(e, t, n = Math.random) {
  if (!Number.isFinite(t) || t <= 60) return [];
  const r = t - 60, o = e.durationSeconds + e.minGapSeconds, i = r < e.durationSeconds ? 0 : Math.min(e.count, 1 + Math.floor((r - e.durationSeconds) / o));
  if (i < 1) return [];
  const s = r - i * e.durationSeconds - (i - 1) * e.minGapSeconds;
  return Array.from({ length: i }, () => n() * s).sort((c, l) => c - l).map((c, l) => ({ start: 30 + l * o + c, duration: e.durationSeconds }));
}
function gp(e, t = Math.random) {
  let n;
  return (r, o) => {
    if (!Number.isFinite(r) || r < 0) return !1;
    if (e.mode === "ALWAYS") return !0;
    if (e.mode === "INTERVAL") {
      const i = r - e.firstSeconds;
      return i >= 0 && i % e.everySeconds < e.durationSeconds;
    }
    return e.mode === "RANDOM" ? !Number.isFinite(o) || o <= 0 ? !1 : (n ??= mp(e, o, t), n.some((i) => r >= i.start && r < i.start + i.duration)) : e.windows.some((i) => {
      const s = i.startSeconds ?? (Number.isFinite(o) && o > 0 ? o * (i.startPercent / 100) : NaN);
      return r >= s && r < s + i.durationSeconds;
    });
  };
}
var yp = { cssPrefix: "emp" };
const Pi = { S: 0.03, M: 0.045, L: 0.06, XL: 0.08 }, Ci = { SLOW: 30, MEDIUM: 60, FAST: 120 }, Fi = (e, t) => typeof e == "string" && /^#[0-9A-Fa-f]{6}$/.test(e) ? e : t;
function vp(e, t, n) {
  if (t.kind !== "TEXT") return;
  const r = Object.hasOwn(Pi, t.fontSize ?? "") ? Pi[t.fontSize] : void 0;
  if (r && Number.isFinite(n) && n > 0 && (e.style.fontSize = `${n * r}px`), t.placement !== "BANNER" || t.scroll !== !0 || !Object.hasOwn(Ci, t.scrollSpeed ?? "")) return;
  const o = e.firstElementChild, i = o.getBoundingClientRect().width;
  Number.isFinite(i) && i > 0 && (o.style.animationDuration = `${i / Ci[t.scrollSpeed]}s`);
}
function wp(e, t) {
  if (t.textColor !== void 0 && (e.style.color = Fi(t.textColor, "#FFFFFF")), t.bgColor !== void 0 || t.bgOpacity !== void 0) {
    const n = Fi(t.bgColor, "#000000"), r = Tt(t.bgOpacity, 0, 1) ? t.bgOpacity : 11 / 15;
    e.style.background = `rgba(${parseInt(n.slice(1, 3), 16)}, ${parseInt(n.slice(3, 5), 16)}, ${parseInt(n.slice(5, 7), 16)}, ${r})`;
  }
  t.bold === !0 && (e.style.fontWeight = "700"), t.outline === !0 && (e.style.textShadow = "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000");
}
const lc = ["TOP_LEFT", "TOP_RIGHT", "BOTTOM_LEFT", "BOTTOM_RIGHT"], bp = [...lc, "TOP", "BOTTOM", "CENTER"], Di = (e) => {
  try {
    return !!e && new URL(e).protocol === "https:";
  } catch {
    return !1;
  }
}, Tt = (e, t, n) => typeof e == "number" && Number.isFinite(e) && e >= t && e <= n;
function Ep(e, t, n) {
  if (!t || typeof t.id != "string" || !/^\d+$/.test(t.id) || !["IMAGE", "TEXT"].includes(t.kind)) return;
  const r = t.placement, o = t.kind === "IMAGE";
  if ((o ? !Di(t.imageUrl) : typeof t.text != "string" || !t.text.length) || r === "CORNER" && (!o || !lc.includes(t.position) || !Tt(t.widthPercent, 5, 40) || !Tt(t.opacity, 0.2, 1)) || r === "PAUSE" && (!o || !Tt(t.widthPercent, 20, 80)) || r === "BANNER" && (o || !["TOP", "BOTTOM"].includes(t.position)) || r === "TIMED" && (!bp.includes(t.position) || o && !Tt(t.widthPercent, 5, 40)) || !["CORNER", "PAUSE", "BANNER", "TIMED"].includes(r) || (r === "PAUSE" ? t.schedule !== void 0 : !cc(t))) return;
  const i = yp.cssPrefix, s = e.createElement("div");
  s.className = `${i}-ad-overlay ${i}-ad-overlay-${r.toLowerCase()}`, Object.assign(s.style, {
    position: "absolute",
    pointerEvents: "auto",
    overflow: "hidden",
    boxSizing: "border-box",
    color: "#fff",
    background: o ? "transparent" : "#000b",
    borderRadius: "4px",
    padding: o ? "0" : "8px 32px 8px 12px",
    maxHeight: "80%",
    width: o ? `${t.widthPercent}%` : "90%",
    opacity: String(t.opacity ?? 1)
  });
  const a = r === "PAUSE" ? "CENTER" : t.position;
  if (a.startsWith("TOP") && (s.style.top = "12px"), a.startsWith("BOTTOM") && (s.style.bottom = "56px"), a.endsWith("_LEFT") ? s.style.left = "12px" : a.endsWith("_RIGHT") ? s.style.right = "12px" : (s.style.left = "50%", s.style.transform = "translateX(-50%)"), a === "CENTER" && (s.style.top = "50%", s.style.transform = "translate(-50%, -50%)"), o) {
    const c = e.createElement("img");
    c.className = `${i}-ad-overlay-image`, c.src = t.imageUrl, c.alt = "", Object.assign(c.style, { display: "block", width: "100%", maxHeight: "100%", objectFit: "contain" }), c.addEventListener("error", () => s.remove(), { once: !0 }), s.appendChild(c);
  } else {
    wp(s, t);
    const c = e.createElement("span");
    if (c.className = `${i}-ad-overlay-text`, c.textContent = t.text, s.appendChild(c), r === "BANNER" && t.scroll) {
      const l = e.createElement("style");
      l.textContent = `@keyframes ${i}-ad-scroll{from{transform:translateX(0)}to{transform:translateX(-100%)}}`, Object.assign(c.style, {
        display: "inline-block",
        whiteSpace: "nowrap",
        paddingLeft: "100%",
        animation: `${i}-ad-scroll 20s linear infinite`
      }), s.appendChild(l);
    }
  }
  if (Di(t.linkUrl) && t.linkUrl.length <= 2048 && (s.style.cursor = "pointer", s.addEventListener("click", () => {
    try {
      window.open(t.linkUrl, "_blank", "noopener,noreferrer");
    } catch {
    }
  })), t.closable !== !1) {
    const c = e.createElement("button");
    c.className = `${i}-ad-overlay-close`, c.type = "button", c.textContent = "×", c.setAttribute("aria-label", "×"), Object.assign(c.style, {
      position: "absolute",
      right: "0",
      top: "0",
      border: "0",
      color: "#fff",
      background: "#000a",
      width: "28px",
      height: "28px",
      cursor: "pointer"
    }), c.addEventListener("click", (l) => {
      l.stopPropagation(), n();
    }), s.appendChild(c);
  }
  return s;
}
var $i = { id: "emp", displayName: "EMP Player", shortName: "EMP", globalName: "EMP", pkgScope: "@emp", artifactPrefix: "emp-player", storagePrefix: "emp", cssPrefix: "emp", httpHeaderPrefix: "X-Emp", endpoint: "https://ad.nodecache.net", p2pLabels: { title: "P2P", sharingActive: "开启 · 分享中", downloadOnly: "开启 · 仅下载", off: "关闭", unavailable: "不可用", acceleration: "P2P 加速", sharing: "参与分享" }, legacyStorageKeys: { "emp:clientId": "clientId", "empmux:on": "mux.enabled", "empmux:aheadsec": "mux.aheadSec", "empmux:concurrency": "mux.concurrency", "emptele:on": "telemetry.enabled", "emprules:sync": "rules.sync", "adhlsfilter:on": "hlsFilter.enabled", "empp2p:on": "p2p.enabled", "empp2p:trackers": "p2p.trackers", "adshield:test-src": "ui.testSrc", "adshield:effect-override": "ui.effectOverride" }, legacyStoragePrefixes: { "adshield:": "rules." } };
const Ui = /* @__PURE__ */ new WeakMap(), Hi = /* @__PURE__ */ new WeakMap();
function xp(e, t = fetch) {
  const n = e.video, r = n.ownerDocument, o = r && Ui.get(r) || /* @__PURE__ */ new Map();
  r && Ui.set(r, o);
  const i = r && Hi.get(r) || /* @__PURE__ */ new Map();
  r && Hi.set(r, i);
  let s = "", a = 0, c = !1, l = !1, u, d, h, p, m = [];
  const g = r?.defaultView, y = () => {
    const S = p?.getBoundingClientRect().height ?? 0;
    for (const { item: _, node: A } of m) vp(A, _, S);
  }, w = g?.ResizeObserver ? new g.ResizeObserver(y) : void 0;
  r?.addEventListener?.("fullscreenchange", y), g?.addEventListener("resize", y);
  const v = () => {
    w?.disconnect(), m = [], h?.replaceChildren();
  }, f = () => {
    const S = J(n), _ = Ve(n);
    for (const { item: A, node: T, visible: I } of m)
      T.hidden = !!o.get(s)?.has(A.id) || A.placement === "PAUSE" && !l || !!I && !I(S, _);
  }, b = () => {
    l = n.paused && !n.seeking && !n.ended && n.readyState >= 2, f();
  }, x = () => {
    l = !1, f();
  }, M = [
    ["pause", b],
    ["play", x],
    ["playing", x],
    ["seeking", x],
    ["waiting", x],
    ["stalled", x],
    ["emptied", x],
    ["timeupdate", f],
    ["seeked", f],
    ["loadedmetadata", f],
    ["durationchange", f]
  ];
  for (const [S, _] of M) n.addEventListener?.(S, _);
  async function E(S, _, A) {
    try {
      const T = await t(S, { signal: A.signal, credentials: "same-origin", cache: "no-store" });
      if (!T.ok) return;
      const I = await T.json();
      if (c || _ !== a || A.signal.aborted || !Array.isArray(I.items)) return;
      const R = n.ownerDocument;
      if (!R) return;
      for (const k of I.items) {
        if (o.get(s)?.has(k?.id)) continue;
        const L = s, P = Ep(R, k, () => {
          const W = o.get(L) ?? /* @__PURE__ */ new Set();
          W.add(k.id), o.set(L, W), P.hidden = !0;
        });
        if (!P) continue;
        h || (h = R.createElement("div"), h.className = `${$i.cssPrefix}-ad-overlays`, e.addLayer({
          name: `${$i.cssPrefix}-ad-overlays`,
          html: h,
          style: { position: "absolute", inset: "0", pointerEvents: "none" },
          mounted: (W) => {
            p = W;
          }
        })), h.appendChild(P);
        const D = cc(k), H = JSON.stringify([s, k.id, D]);
        let K = i.get(H);
        D && !K && (K = gp(D), i.set(H, K)), m.push({ item: k, node: P, visible: K }), p && w?.observe(p), k.kind === "TEXT" && k.scroll === !0 && w?.observe(P.firstElementChild);
      }
      y(), f();
    } catch {
    } finally {
      _ === a && (clearTimeout(d), d = void 0);
    }
  }
  return {
    setSource(S = "") {
      if (c || s === S || (s = S, a++, l = !1, u?.abort(), clearTimeout(d), v(), !S)) return;
      u = new AbortController();
      const _ = u;
      d = setTimeout(() => _.abort(), 3e3), E(S, a, _);
    },
    destroy() {
      if (!c) {
        c = !0, a++, u?.abort(), clearTimeout(d), v();
        for (const [S, _] of M) n.removeEventListener?.(S, _);
        r?.removeEventListener?.("fullscreenchange", y), g?.removeEventListener("resize", y), p?.remove(), h?.remove(), h = void 0, p = void 0;
      }
    }
  };
}
const N = {
  /* ---------- 节拍 ---------- */
  TICK_MS: 700,
  // CNN 推理节拍，与训练集抽帧 SAMPLE_S=0.7 同口径
  PATROL_MS: 2e3,
  // OCR 独立巡逻间隔（平时，每次轮巡一个先验槽）
  BLITZ_PATROL_MS: 800,
  // 闪电期巡逻间隔（开篇贴片是最高发场景）
  BLITZ_MS: 2e4,
  // 开篇闪电窗口
  // 暂停/首帧预览期的扫描预算（拍数）。**贴片广告在第 0 帧就在画面上**，
  // 而用户往往几秒后才点播放——旧实现 tick 开头就 `if (video.paused) return`，
  // 这段时间广告全程裸奔（用户实测截图：未播放的封面帧上"本片由 23207.com 赞助"
  // 清晰可见且无遮蔽）。给暂停位一个有限扫描预算：够四槽各验一轮即停，
  // 不在静止画面上空烧 CPU；暂停中 seek 到新位置则预算重置。
  PAUSED_SCAN_TICKS: 10,
  SEEK_BLITZ_MS: 15e3,
  // seek 后闪电窗口（落点常正处于广告中段）
  /* ---------- 生命周期（一律墙钟 performance.now，绝不用视频时间）----------
   * HLS 清单过滤剔插播段会让 currentTime 跳变，视频时间记账瞬间算炸
   * （实测事故：规则在跟踪中途悄然过期，广告裸奔） */
  PAD_S: 4,
  // 上报窗口回补：检测有延迟，但规则窗口必须覆盖广告真实起点
  GRACE_S: 6,
  // 证据宽限期：最后一次证据后维持遮蔽的秒数（治转场瞬断掉遮蔽）
  REVIVE_S: 6,
  // 断点续封窗口：收尾后同槽再确认视为同一条广告，复活原规则
  GONE_TICKS: 3,
  // 无遮蔽时信号消失多少拍后清空候选
  HOLD_TICKS: 5,
  // CNN-only 路径的连续确认拍数（3.5s）
  RULE_RECHECK_MS: 2500,
  // 活跃屏蔽的 OCR 复验周期（防误封 + 追移动广告的并集扩框）
  SUBTITLE_RECHECK_MS: 500,
  // 字幕槽活跃屏蔽的复验周期：赞助字幕瞬切，走后同槽即演职员字/台词（S1-d）。
  // 请求只在 CNN 节拍(TICK_MS 0.7s)里发，1000 实测间隔 1.5~2.2s、收尾 21.6/21.6/22.4s
  SUBTITLE_GRACE_MS: 1500,
  // 字幕槽读空经双帧复核确认后的宽限（S1-d，见 tracker.shouldFinish）
  // 字幕槽屏蔽中的调度权重（S1-d）。复核本身要 OCR_SAMPLE_GAP_MS(0.9s)，广告离场后 2s 内撤
  // 就要求离场后 ~1s 内读到，即复验近乎每秒一次；取 3（同 MARQUEE_PRIORITY）实测间隔仍 2.2s。
  // 挤压有上界：饿死闸让其余槽等待 ≤ PATROL_MAX_WAIT_MS(3s)，与五槽纯公平轮一圈 2.8~3.5s 相当
  SUBTITLE_PRIORITY: 6,
  // 字幕槽撤屏复核的两帧间隔（S1-d）。OCR_SAMPLE_GAP_MS(0.9s) 是给命中攒证据的（跑马灯在滚、
  // 字幕在换行）；撤屏复核只要确认"字真没了"、排除单帧误读，静止字幕槽 0.3s 足够
  SUBTITLE_PROBE_GAP_MS: 300,
  PROBATION_MS: 2500,
  // seek 考察期硬时限：等不到确认证据强制收尾，不许排队拖延
  MISS_TO_FINISH: 2,
  // 收尾所需的连续 OCR 读空次数（单次读空曾致"封→漏10s→再封"循环）
  // 跑马灯尾部退场的保持窗口（自最后一次铁证起算，墙钟毫秒）。
  // 窗口内读到**任何文字**（veto/weak 的截断碎片）都视为尾部仍在退场、清零离场分，
  // 只有连续读空才允许收尾（2026-07-27 用户定版：尾巴最左边没滚完不许撤）。
  // 上限防的是另一头：顶部常驻台标/栏目名会让"有字"永远为真，没上限遮蔽就焊死了
  // （铁律 1：遮住正片比不遮更糟）。20s ≈ 慢速跑马灯整幅横穿的时长，足够尾巴走完
  MARQUEE_TAIL_HOLD_MS: 2e4,
  /** 片头全屏赞助卡：中部铁证前 30 秒不走字幕槽两次 veto 秒拆。 */
  INTRO_HOLD_S: 30,
  /** 开篇第一秒：角标词库也要双帧。暂停封面同一帧连读两次不算独立证据。 */
  OPENING_HOLD_S: 1.2,
  // OCR 判字幕后的冷却。**语义边界（2026-07-25 实测修正）**：
  // 它只压制 CNN 引导的重复验证（省算力），不拦 OCR 独立巡逻（那是召回通道）。
  // 写成阻断整槽的时间闸曾让片头 logo 的 10s 压制盖住随后出场的贴片广告。
  VETO_COOL_MS: 1e4,
  /* ---------- 二维码巡逻（2026-07-25 新增，独立于先验槽）----------
   * 为什么出槽：四个先验槽是为**叠加**广告定的（角标/字幕条/跑马灯），
   * 而带二维码的多是**整屏贴片**广告，位置不守这个先验。实测人人视频贴片：
   * 两个码在 x20.4 / x66.8、y59，底中槽与左下槽扫描均 found:false——
   * 限在槽内等于白做。故二维码走独立通道全画面扫，且**不占 OCR 槽通道**
   * （占了就是 CNN 饿死巡逻那笔账换个主体重演）。
   * 中部检出照样自动屏蔽——这是对"画面中部永不自动屏蔽"的**显式豁免**，
   * 依据是二维码三道几何闸后误报极低，且已实测纯文字/人像/字幕区零误报。 */
  QR_SCAN_MS: 1e3,
  // 全画面扫描间隔（墙钟）
  QR_DOWNSCALE_W: 960,
  // 降采样宽度：实测 9.8ms 且坐标与原尺寸零偏差（1920 要 45ms）
  QR_CONFIRM_HITS: 2,
  // 连续命中多少次才定案——0 误杀纪律不因新通道松动
  QR_MISS_TO_FINISH: 2,
  // 连续多少次扫空后收尾（与 MISS_TO_FINISH 同理，防闪烁）
  QR_MATCH_TOL: 8,
  // 跨帧目标匹配容差（百分比坐标）：中心距小于此视为同一个码
  /* 深扫腿（jsQR 解码式，见 qr-deep.ts）。自研那条的模长下限 2px 与全局 Otsu
   * 一起，让"小而淡的角标推广码"整类漏检——实测 6a3789e9 21 分左上角：
   * 原生模长 2.1px、暗场 Otsu=107 而码的暗模块灰度 110~170，960 降采样下
   * 任何阈值都是 0 候选。两条腿能力互补，见 qr-deep.ts 的对照表。 */
  QR_DEEP_SCAN_MS: 2e3,
  // 深扫间隔：比自研慢一档，把 50ms 摊薄到 25ms/s
  QR_DEEP_MAX_W: 1920,
  // 深扫**不降采样**，此值只为拦 4K 片源。
  // 实测 1280 就断崖（26.8ms 检不出，1440/36.9ms 与
  // 1920/50.4ms 才检出）——这枚码正贴着 jsQR 的下限，
  // 想省这 50ms 就等于把本腿存在的理由一起省掉
  /* ---------- OCR 通道调度（2026-07-25 新增，治 CNN 引导饿死独立巡逻）----------
   * 旧实现里"谁能用通道"由**代码顺序**决定：槽循环按索引 0→3 先到先得
   * （顶部永久优先于右下），巡逻的代码位置又在槽循环之后（永远排最后），
   * 且 CNN 引导没有自己的节流而巡逻有——三者叠加 = CNN 引导系统性饿死巡逻，
   * 正是 playbook 第一章禁止的"OCR 被 CNN 门控"以资源争抢形式重现。
   * 现改为显式调度：按"距上次服务时长"择优派发（见 ocr-scheduler.js）。 */
  OCR_CONCURRENCY: 1,
  // 通道并发上限（1=单飞现状；放开需服务端先支持并限流）
  OCR_GAP_MS: 700,
  // 两次派发的全局最小间隔 → 四槽轮一圈约 2.8s
  OCR_GAP_BLITZ_MS: 300,
  // 闪电期派发间隔 → 轮一圈约 1.2s
  OCR_PUMP_MS: 150,
  // 调度泵的独立节拍。**不能挂在 CNN 的 TICK_MS 上**：
  // 挂上去后实际派发间隔会被抬到 ceil(gap/TICK)×TICK
  // （gap=1000 + tick=700 实测退化成 1400ms/次、轮一圈 5.6s）。
  // OCR 通道与 CNN 节拍解耦，各走各的。
  DISCOVER_MIN_MS: 1500,
  // 同槽两次"发现"验证的最小间隔（CNN 引导节流，防每拍连发）
  // 跑马灯快速重扫（2026-07-27 用户拍板）：顶部槽读到"有字无证据"（veto/weak）
  // 且未在屏蔽中时，同槽重扫间隔收紧到此值——滚动文字在变，早一拍重扫就早一拍
  // 逮到滚入的域名。实测 2405~2412s 案例里定案延迟主要由重扫节奏构成。
  // 只在"有滚动文字待判"时生效，静止槽仍走 DISCOVER_MIN_MS，OCR 占用增量 ~2%
  MARQUEE_RESCAN_MS: 800,
  // 同一信号在**排队侧**的旋钮（2026-07-30 新增）。上面那条只放开"允许多久后
  // 再扫"，但单飞通道四槽轮转时瓶颈从来不是节流而是排队：实测片源 3551cg
  // 从广告起点 180s 起，顶部槽读到字之后仍连续 6 次 veto、25 秒才定案，
  // 而这 6 次的间隔是 3.8s——远大于 MARQUEE_RESCAN_MS 的 0.8s，节流早就不生效了。
  //
  // 取 3：四槽纯公平时各占 1/4，加权后跑马灯约占 1/2（3/(3+1+1+1)），
  // 间隔 3.8s → ~1.9s。不取更大是因为收益递减而挤压别人是线性的——
  // 全局限速 OCR_GAP_MS 决定总吞吐，权重只决定分配。
  //
  // ⚠️ 它**不会**饿死别的槽：调度器 pump ③ 有 starving 闸，任一槽等待超过
  // PATROL_MAX_WAIT_MS 时全部权重当场失效。所以饿死时长的硬上界仍是下面那条，
  // 而那条本来就是验收指标（sched.stats().slots[].starved）。
  MARQUEE_PRIORITY: 3,
  /* ---------- 顶部「滚动 + 词库」建屏（2026-08-20：单靠词或单靠滚都会误判）----
   * 位移判据见 marquee-scroll.ts：连续读到文字且逐拍同向位移才算在滚。
   * 建屏还要词库/域名命中；建屏后只要还在滚就不撤（词库不会每拍都中）。 */
  MARQUEE_SCROLL_CONFIRM_CHANGES: 4,
  // 连续多少次"内容变化"定案（=5 拍有字且逐拍在变）。
  // 现场证明 3 拍连贯幻觉仍会出现在无字纹理上；顶部
  // 宁可多观察几拍，也不让短时画面运动触发误遮。
  MARQUEE_SCROLL_MIN_DELTA: 3,
  // 两拍字符多重集对称差下限。静止台标单字认错的
  // 抖动是"一出一进"=2，故取 3 才挡得住；真滚动
  // 每拍进出好几个字，远在门槛之上
  MARQUEE_SCROLL_MIN_OVERLAP: 0.5,
  // 同一性闸（2026-08-14 修误报）：两拍字符多重集
  // 交集不得低于较短串长度的这个比例。位移是"滚出
  // 几个进来几个，主体还在"，整批换掉的不是滚动
  // ——幻觉乱码/场景切换/镜头平移都卡在这道闸
  MARQUEE_SCROLL_GAP_MS: 6e3,
  // 两拍最大间隔，超过判链断裂重数（通道被占/卡顿
  // 时跨大间隔比变化没有意义）
  MARQUEE_SCROLL_STALL_MS: 5e3,
  // 生命周期侧：最近一次变化多久内仍算"在滚"。
  // 文字停住超过此值即失去续命资格，收尾交回
  // 尾部保持窗口 + 宽限期（防常驻台标焊死遮蔽）
  MARQUEE_SCROLL_MIN_W: 55,
  // 只比最宽一行，且它要够宽才是横带（S3，2026-09-26）。
  // 片尾/弹幕是短行；与 MARQUEE_FOREIGN_MIN_W 同口径
  MARQUEE_SCROLL_MAX_DY: 2.5,
  // 逐拍行框 y 不许跳：换一行不是同一行在位移
  // （竖向片尾字幕），与 MARQUEE_FOREIGN_MAX_DY 同口径
  // 表外文顶带（LiteCRNN 大量 UNK）：不走词库。行框扁宽 + 同向微移才建屏。
  MARQUEE_FOREIGN_MIN_RAW: 8,
  // 含 UNK 的原文至少这么长，才算有一条字
  MARQUEE_FOREIGN_MIN_UNK: 0.55,
  // UNK 占比。中文新闻条远低于此，不进这条
  MARQUEE_FOREIGN_MIN_LATIN: 0.35,
  // 域名数字/拉丁骨架。表外文滚到 www/1000k 时 UNK 会被稀释
  MARQUEE_FOREIGN_MAX_CJK: 2,
  // 剥 UNK 后最多 2 个汉字。表外行会被封闭集硬凑出一两字，再多退回滚动+词库
  MARQUEE_FOREIGN_MIN_W: 55,
  // 行框够宽才是横带，挡比分条/碎块
  MARQUEE_FOREIGN_MAX_H: 12,
  // 行框够扁；看台整块亮带会被高度挡下
  MARQUEE_FOREIGN_MIN_ASPECT: 6,
  // w/h
  MARQUEE_FOREIGN_MAX_Y: 10,
  // 只认贴顶的横带，槽下沿纹理不进
  MARQUEE_FOREIGN_MIN_DX: 1.2,
  // 每拍水平位移下限（百分画面），挡静止抖动
  MARQUEE_FOREIGN_MAX_DX: 16,
  // 上限：镜头大摇会超过；滚字每拍几个字宽
  MARQUEE_FOREIGN_MAX_DY: 2.5,
  // 同一条带，y 不许跳
  MARQUEE_FOREIGN_MIN_SKELETON: 6,
  // 剥 UNK 后骨架至少这么长才比衔接（S4）：拒识噪声里
  // 硬凑出的一两个字母会碰巧"首尾相接"
  MARQUEE_FOREIGN_CONFIRM_CHANGES: 4,
  MARQUEE_FOREIGN_MISS_RESET: 2,
  // 定案后连续几拍非表外才拆；单拍 OCR 抖会闪屏
  MARQUEE_FOREIGN_GAP_MS: 6e3,
  MARQUEE_FOREIGN_STALL_MS: 5e3,
  PATROL_MAX_WAIT_MS: 3e3,
  // 巡逻等待上界：超过即告警（HUD 可见），用于验收与排障
  /* ---------- 端侧 OCR 引擎（onnxruntime-web + PP-OCRv4，见 ocr-engine.js）----------
   * 服务端依赖是架构违规（CDN 播放器不可能依赖标注服务器），这组参数是替换后的口径。
   * 与服务端 rapidocr 的偏离都在 ocr-engine.js 的模块文档里有实测依据。 */
  OCR_DET_MAX_SIDE: 992,
  // det 输入长边上限。服务端的 min→736 上采样会把
  // 1000×248 放到 2976×736，WASM 实测 1117ms 不可用；
  // 按原生尺寸 992×256 只要 122ms（槽裁剪本就来自 1920 宽视频）
  OCR_DET_THRESH: 0.3,
  // DB 概率图二值化阈值（同服务端）
  OCR_DET_BOX_THRESH: 0.5,
  // 连通域框内均值下限（同服务端）
  OCR_DET_UNCLIP: 1.6,
  // DB 收缩补偿的外扩比例（同服务端）
  OCR_DET_MIN_AREA: 12,
  // 连通域最小像素数（滤噪点）
  OCR_REC_MIN_W: 320,
  // rec 输入宽下限。实测 320 会把"百家乐"读成"日家乐"，
  OCR_REC_MAX_W: 1200,
  // 故短行也垫到 320；长行封顶防单次推理过久
  OCR_MAX_LINES: 8,
  // 单次最多识别几行（槽裁剪正常 1~3 行）
  /* ---------- 轻量识别 ocr-lite（零模型文件，见 ocr-lite.js）---------- */
  LITE_LIT_TH: 140,
  // 亮像素门槛
  LITE_EDGE_TH: 16,
  // 与右邻的梯度门槛。"亮 且 有边缘"才算文字笔画——
  // 借 slot_scan 的判据，压掉墙面/天空这类均匀亮区。
  // 28→16（2026-08-02）：低对比小字（stYv6OtU 17:20 右下，
  // 行高 20px）在 28 下整行无 ink、零信号；16 能出行，
  // 负样本实测零新增误检，代价单槽 +37ms
  LITE_ROW_MIN_FRAC: 0.02,
  // 一行至少多少比例的列有 ink 才算文字行
  LITE_MIN_LINE_H: 6,
  // 最小行高（像素），滤噪
  LITE_KEEP_UNK_MIN: 8,
  // 全 UNK 长行仍上报：封闭集读表外文就是一串 ·，丢掉则表外滚动没行框
  // LiteCRNN 在主线程跑单线程 ORT/WASM：极宽细条若按原比例生成动态宽张量，
  // 会长时间占住播放页。单片宽、分片数和单次调用数三道上界共同保证可用性。
  LITE_REC_MAX_W: 640,
  LITE_REC_MAX_TILES: 4,
  LITE_REC_MAX_RUNS: 8,
  LITE_REC_TILE_OVERLAP: 0.06,
  LITE_STRIDE: 2,
  // 滑窗步长（归一化坐标系下）
  LITE_COARSE_TH: 0.45,
  // 一维列廓粗筛门槛（便宜，只用来挑候选位置）
  LITE_WORD_TH: 0.55,
  // 词模板二维 IoU 命中门槛
  LITE_CHAR_TH: 0.62,
  // 域名字符模板门槛（单字符信息量小，门槛更高）
  /* ---------- OCR ---------- */
  OCR_SAMPLE_GAP_MS: 900,
  // 多帧采样间隔（跑马灯滚动/字幕换行，攒证据并集）
  SERVER_OCR_MAX_FAIL: 3,
  // 服务端 OCR 连挂几次后本会话降级 tesseract
  OCR_MIN_TEXT_LEN: 4,
  // 读出多少字符才判"有字"（→ 字幕否决）
  PATROL_ORDER: [1, 0, 3, 2],
  // 巡逻优先级：底部中央 → 顶部 → 右下 → 左下（按广告高发位）
  /* ---------- 帧与网格（须与 dataset/model.py 一致）---------- */
  DS_W: 160,
  DS_H: 90,
  GW: 10,
  GH: 6,
  W_IN_SLOT: 1.15,
  // 先验槽内加权
  W_OUT: 0.75,
  // 槽外降权
  OUT_HOT_LOG: 2,
  // 槽外多少热格才记日志（永不自动屏蔽，只记录）
  OVERLAY_MAX: 0.45,
  // CNN-only 路径允许的 overlay 通道均值上限
  /* ---------- 双阈值（实测定版：真实播放分布比 val 帧偏冷）----------
   * 候选阈值放低没关系，误杀由 OCR 闸门兜底，不由 CNN 阈值兜底 */
  CAND_TH_CAP: 0.35,
  // 候选阈值上限
  CAND_TH_RATIO: 0.7,
  // 候选阈值 = min(CAND_TH_CAP, 出厂校准 × 此比例)
  /* ---------- 遮蔽框与特效 ---------- */
  /* ---------- 补绘帧率（2026-07-28 实测定版，两档分开是有原因的）----------
   * 逐帧补绘此前**从没进过性能预算**（fullChain 6% 只统计 CNN+OCR+码扫），
   * 于是它一路涨到用户报「抠字时 CPU 35.9%」才被看见。实测各档单次代价：
   *
   *     mirror 0.015ms · mosaic 0.010ms · glyph 2.5ms   ← 差 170 倍
   *
   * 差距不在算法，在**是否回读像素**：mirror/mosaic 全程在 GPU 内完成；抠字
   * 要算填充色必须 `getImageData`，那会强制一次 GPU→CPU 管线同步。而同步的
   * 代价与数据量几乎无关——实测「取帧后只读 1 个像素」也要 1.854ms，跟读整块
   * 的 2.5ms 是一个量级。所以抠字的帧率要单独压，压别的档纯属白牺牲观感。 */
  // 通用档（mirror/mosaic/blur/black）。这几档本就近乎免费，30 与 60 的差别
  // 在 0.04% 与 0.08% 之间，取 30 只是没必要更高。设 0 = 不节流。
  PATCH_FPS: 30,
  // 抠字档专用。12fps 下占空比 3.0%，30fps 则是 7.5%——而补丁里那层是**糊开的
  // 背景色**，不是画面细节，更新慢一点看不出来（字形边界由掩码决定，掩码另有
  // GLYPH_MASK_MS 节流，不受这里影响）。设 0 则回落到 PATCH_FPS。
  GLYPH_FPS: 12,
  // 字形抠图的**填充源**降采样倍数（掩码分辨率不受影响）。2026-07-28 加。
  // 抠字补丁 = 字形掩码（决定边界，要锐）+ 背景填充色（决定颜色，可以糊）。
  // 填充这一路原先和掩码同跑 480 宽，而 `fillFromBackground` 内部本来就按 8×8
  // 分块取平均色再双线性插值——喂它 480 宽是**白算**。降 2 倍＝每帧的 GPU 回读
  // 与填充计算各降到 1/4，字形边界一点不动。设 1 = 关掉（回到旧行为，用于对拍）。
  GLYPH_FILL_SCALE: 2,
  // 特效强制档位。null = 按框自动分档（见 mask-policy.effectFor）；
  // 设成 'glyph'|'mirror'|'blur'|'mosaic'|'black' 则所有自动规则一律用该特效。
  // **运行时可改**：player.html 顶栏的下拉与 `?effect=` 参数写的就是这里，
  // 用于同一片源上并排比观感（各档的代价差异见 ad-shield.js 的 drawGlyph 注释）
  // 类型必须显式写出：不写的话 TS 从初值推成字面量类型 `null`，
  // 于是"运行时可改"这句话在类型上是假的——赋任何档位都报错
  EFFECT_OVERRIDE: null,
  // 高 ≤ 此百分比**优先**走镜像补绘。2026-07-27 起它不再是最终判据——
  // 真正决定镜像好不好用的是"上下有没有干净画面可采样"，那个量只有绘制时才知道
  //（见 mask-policy.demote）。这里只定"偏好从哪一档起跳"
  MIRROR_MAX_H: 16,
  /* ---------- 复验扩框（2026-07-27 改：从历史全并集 → 滑动窗口）---------- */
  // 并集只看最近几次证据。**旧实现是单调的**：广告缩小/移走/OCR 某次读到别的行，
  // 框都只增不减，实测表现是"越看越宽"，最后一大片雾化盖住正片
  GROW_WINDOW: 4,
  // 规则框面积上限（占画面比例）。超了就收敛到最近一次证据框——
  // 框大到这个程度已经不是"遮广告"而是"遮画面"，宁可漏一点也不该糊半屏
  MAX_BOX_FRAC: 0.35,
  // 降级判定的迟滞窗口（毫秒）。取样净空逐帧在变，不加迟滞会在两档之间来回跳，
  // 而换档会作废掩码缓存并改 DOM 类——那是肉眼可见的闪烁
  DEMOTE_HOLD_MS: 1200,
  PAD_PRECISE: { x: 2, y: 4 },
  // OCR 行框（字级精度）的小幅外扩
  GROW_PAD: { x: 2, y: 3 },
  // 复验并集扩框的外扩
  // 顶部跑马灯：高度跟字（两侧各 pad.y）。宽度确认即铺满，不再用 pad.x 追滚动。
  // 不是槽高——槽 h=22 只是巡逻带（见 zones.SLOTS[0]）。
  MARQUEE_PAD: { x: 8, y: 3 },
  /* ---------- HUD ---------- */
  HUD_RENDER_MS: 1500,
  EVENTS_MAX: 12
}, Sp = 0.12, Mp = 0.3, Ap = 0.08, _p = 8, Tp = 0.5, uc = 0.4;
function kp(e) {
  return e > _p ? Ap : Mp;
}
function So(e) {
  if (e.snug) return { x: e.x, y: e.y, w: e.w, h: e.h };
  const t = e.w * Sp, n = e.effect === "glyph" ? 0 : e.h * kp(e.h), r = e.flushLeft ? e.x : Math.max(0, e.x - t), o = Math.max(0, e.y - n), i = e.flushRight ? e.x + e.w : Math.min(100, e.x + e.w + t);
  return {
    x: r,
    y: o,
    w: i - r,
    h: Math.min(100, e.y + e.h + n) - o
  };
}
function Bt(e) {
  const t = e.clientWidth, n = e.clientHeight, r = e.videoWidth, o = e.videoHeight;
  if (!r || !o || !t || !n)
    return { left: 0, top: 0, width: t, height: n };
  const i = Math.min(t / r, n / o), s = r * i, a = o * i;
  return { left: (t - s) / 2, top: (n - a) / 2, width: s, height: a };
}
function Lp(e) {
  const t = So(e), n = (r, o) => Math.max(0, r / o * 90);
  return {
    l: n(e.x - t.x, t.w),
    r: n(t.x + t.w - (e.x + e.w), t.w),
    t: n(e.y - t.y, t.h),
    b: n(t.y + t.h - (e.y + e.h), t.h)
  };
}
function Rp(e, t, n) {
  const r = e * t.y / 100, o = e * (t.y + t.h) / 100;
  let i = r, s = e - o;
  for (const a of n) {
    if (a.x >= t.x + t.w || a.x + a.w <= t.x) continue;
    const c = e * a.y / 100, l = e * (a.y + a.h) / 100;
    l <= r ? i = Math.min(i, r - l) : c < r && (i = 0), c >= o ? s = Math.min(s, c - o) : l > o && (s = 0);
  }
  return { above: Math.max(0, i), below: Math.max(0, s) };
}
function Ip(e, t) {
  const n = (i) => Math.max(0, Math.min(100, i)), r = n((e.x - t.left) / t.width * 100), o = n((e.y - t.top) / t.height * 100);
  return {
    x: +r.toFixed(1),
    y: +o.toFixed(1),
    w: +(n((e.x + e.w - t.left) / t.width * 100) - r).toFixed(1),
    h: +(n((e.y + e.h - t.top) / t.height * 100) - o).toFixed(1)
  };
}
const G = [
  // h=22 只是巡逻搜索带：不贴顶的横幅仍由顶部独吃，走滚动+词库。
  // 遮挡框：宽铺满顶带，从上沿铺到字底，h 不得等于本槽高。
  { x: 0, y: 0, w: 100, h: 22, name: "顶部", subtitle: !1, marquee: !0 },
  { x: 25, y: 62, w: 50, h: 38, name: "底部中央", subtitle: !0 },
  { x: 1, y: 66, w: 22, h: 34, name: "左下", subtitle: !1 },
  { x: 77, y: 66, w: 22, h: 34, name: "右下", subtitle: !1 },
  // ⚠️ 几何**待定版**：暂按实测两行赞助字（y≈27~33 / y≈45~52）取并集，
  // 定版前需跑 heur/slot_scan 出语料统计。烧录在画面中部的赞助浮层原先
  // 落在四槽之间的空带里，CNN 出热但无槽承接（旧 pipeline 只打一行
  // "画面中部检出·不动手"日志）。
  //
  // 本槽与其余四槽有两条**不同的**纪律，都不能省：
  //   1. `subtitle: true` —— 关掉 CNN-only 自行确认。正片自己的标题/字幕字
  //      与广告字占**同一块几何**（实测同一预告片 t=45s 中央是「她的秘密
  //      将颠覆一切」），几何上无从区分，只能由 OCR 词库铁证裁决。
  //   2. `wide` —— 本槽有半屏大，凡是建立在"槽很小"之上的宽容策略都要收紧
  //      （不许整槽兜底、seek 后不续开考察期，见 types.Slot.wide）。
  //
  // ⚠️ 已知限制：热力图网格 10×6，每格高 16.7%，而实测两行赞助字只隔约 15%
  //    —— **CNN 分辨率分不开它们**，外接框会连中间的正片一起罩住。精确到行
  //    只能靠 OCR 行框，而当前一个槽只挂一条规则、一个框。要根治需支持
  //    "一槽多框"，不在本次范围内。
  { x: 0, y: 22, w: 100, h: 40, name: "中部", subtitle: !0, wide: !0 }
];
let be = N.GW, _e = N.GH, kt = new Int8Array(0), hn = new Float32Array(0);
function dc(e, t) {
  be = e || be, _e = t || _e, kt = new Int8Array(be * _e), hn = new Float32Array(be * _e);
  for (let n = 0; n < _e; n++)
    for (let r = 0; r < be; r++) {
      const o = (r + 0.5) * 100 / be, i = (n + 0.5) * 100 / _e, s = n * be + r;
      kt[s] = G.findIndex((a) => o > a.x && o < a.x + a.w && i > a.y && i < a.y + a.h), hn[s] = kt[s] >= 0 ? N.W_IN_SLOT : N.W_OUT;
    }
  return ct.cellSlot = kt, ct.cellW = hn, ct.GW = be, ct.GH = _e, ct;
}
function pn(e) {
  let t = be, n = -1, r = _e, o = -1;
  for (let i = 0; i < e.length; i++) {
    if (!e[i]) continue;
    const s = i % be, a = i / be | 0;
    s < t && (t = s), s > n && (n = s), a < r && (r = a), a > o && (o = a);
  }
  return n < 0 ? null : {
    x: +(t * 100 / be).toFixed(1),
    y: +(r * 100 / _e).toFixed(1),
    w: +((n - t + 1) * 100 / be).toFixed(1),
    h: +((o - r + 1) * 100 / _e).toFixed(1)
  };
}
function Np(e) {
  const t = G[e];
  return { x: t.x, y: t.y, w: t.w, h: t.h };
}
const ct = { SLOTS: G, cellSlot: kt, cellW: hn, GW: be, GH: _e, rebuild: dc, cellsToBox: pn, slotRect: Np };
dc(N.GW, N.GH);
const we = ct;
function he(e) {
  return !e.subtitle && !e.marquee && !e.wide;
}
function Mo(e) {
  if (!he(e)) return { flushLeft: !1, flushRight: !1 };
  const t = e.x + e.w / 2 >= 50;
  return { flushLeft: t, flushRight: !t };
}
const Op = 15;
function Pr(e, t, n = !1) {
  if (e.subtitle || e.marquee || e.wide) return null;
  const r = t.find((i) => i.subtitle && !i.wide);
  if (!r || !(e.y < r.y + r.h && r.y < e.y + e.h)) return null;
  const o = n ? Op : 0;
  return e.x + e.w / 2 < r.x + r.w / 2 ? { x0: 0, x1: r.x + o } : { x0: r.x + r.w - o, x1: 100 };
}
function Ao(e, t = G) {
  const n = he(e) ? Pr(e, t, !0) : null;
  return n ? { x: n.x0, y: e.y, w: n.x1 - n.x0, h: e.h } : { x: e.x, y: e.y, w: e.w, h: e.h };
}
const Pp = 22, Cp = 16, fc = { w: Pp, h: Cp };
function Cr(e, t, n = G, r = fc) {
  const o = N.PAD_PRECISE, i = Ao(t, n), s = t.x + t.w / 2 >= 50;
  let a = Math.max(i.x, e.x - (s ? 0 : o.x)), c = Math.max(i.y, e.y - o.y);
  const l = Math.min(i.x + i.w, e.x + e.w + (s ? o.x : 0)), u = Math.min(i.y + i.h, e.y + e.h + o.y);
  let d = Math.max(1, l - a), h = Math.max(1, u - c);
  return d > r.w && (s && (a = l - r.w), d = r.w), h > r.h && (c = Math.max(i.y, u - r.h), h = Math.min(r.h, u - c)), a = Math.max(i.x, a), d = Math.min(d, i.x + i.w - a), {
    x: +a.toFixed(1),
    y: +c.toFixed(1),
    w: +Math.max(1, d).toFixed(1),
    h: +Math.max(1, h).toFixed(1)
  };
}
function Fp(e, t, n) {
  return e;
}
function _o(e, t, n, r = G, o = fc) {
  const i = Cr(e, t, r, o);
  return { ...Fp(i), ...Mo(t) };
}
function Bi(e, t, n) {
  return e;
}
function Gi(e, t) {
  const n = Math.max(e.x, t.x0), r = Math.min(e.x + e.w, t.x1);
  return r - n < 0.5 ? null : { x: +n.toFixed(1), w: +(r - n).toFixed(1) };
}
function Dp(e) {
  return !!(e.marquee || e.subtitle);
}
function Gt(e, t) {
  return t.marquee || e <= N.MIRROR_MAX_H ? "mirror" : "blur";
}
function $p(e, t, n) {
  const r = N.MARQUEE_PAD, o = e.y + e.h, i = e.y, a = t.h > 0 ? Math.min(o, t.y + t.h + r.y) : o, c = Math.max(1, a - i);
  return { x: e.x, y: i, w: e.w, h: c };
}
function Up(e, t, n) {
  const r = N.MARQUEE_PAD, o = n.y, i = Math.min(n.y + n.h, t.y + t.h + r.y), s = Math.max(e.h, Math.max(1, i - o));
  return { ...e, x: n.x, w: n.w, y: o, h: s };
}
function hc(e) {
  return he(e) || !!e.subtitle || !!e.marquee;
}
function Hp(e) {
  const t = N.PAD_PRECISE, n = Math.max(0, e.x - t.x), r = Math.max(0, e.y - t.y), o = Math.min(100, e.x + e.w + t.x), i = Math.min(100, e.y + e.h + t.y);
  return {
    x: +n.toFixed(1),
    y: +r.toFixed(1),
    w: +Math.max(1, o - n).toFixed(1),
    h: +Math.max(1, i - r).toFixed(1)
  };
}
const Wi = 7, qi = 1;
function pc(e, t, n) {
  if (!e.subtitle || e.wide) return n;
  let r = n.x, o = n.x + n.w;
  return t.x <= e.x + qi && (r = Math.min(r, e.x - Wi)), t.x + t.w >= e.x + e.w - qi && (o = Math.max(o, e.x + e.w + Wi)), r = Math.max(0, r), o = Math.min(100, o), { ...n, x: +r.toFixed(1), w: +(o - r).toFixed(1) };
}
function Bp(e, t, n) {
  if (!e.subtitle || e.wide) return { ...n };
  const o = (t.recentBoxes ?? []).concat({ x: n.x, y: n.y, w: n.w, h: n.h }).slice(-3);
  return { ...mn(o), recentBoxes: o };
}
function Gp(e, t, n) {
  if (e.marquee) return $p(e, t);
  if (he(e) && n) return { x: t.x, y: t.y, w: t.w, h: t.h };
  const r = n ? N.PAD_PRECISE : { x: 100 / N.GW, y: 100 / N.GH }, o = n ? { x: 0, y: 0, w: 100, h: 100 } : e, i = Math.max(o.x, t.x - r.x), s = Math.max(o.y, t.y - r.y), a = {
    x: i,
    y: s,
    w: Math.min(o.x + o.w, t.x + t.w + r.x) - i,
    h: Math.min(o.y + o.h, t.y + t.h + r.y) - s
  };
  return n ? pc(e, t, a) : a;
}
function mn(e, t = { x: 0, y: 0 }) {
  const n = t;
  let r = 100, o = 100, i = 0, s = 0;
  for (const a of e)
    r = Math.min(r, a.x - n.x), o = Math.min(o, a.y - n.y), i = Math.max(i, a.x + a.w + n.x), s = Math.max(s, a.y + a.h + n.y);
  return r = Math.max(0, r), o = Math.max(0, o), i = Math.min(100, i), s = Math.min(100, s), { x: +r.toFixed(1), y: +o.toFixed(1), w: +(i - r).toFixed(1), h: +(s - o).toFixed(1) };
}
function mc(e, t) {
  const n = { x: t.x, y: t.y, w: t.w, h: t.h }, r = e.seedBox || { x: e.x, y: e.y, w: e.w, h: e.h }, o = (e.recentBoxes || []).concat(n).slice(-N.GROW_WINDOW), i = mn(o, N.GROW_PAD), s = mn([r, i]);
  return { ...s.w * s.h <= N.MAX_BOX_FRAC * 100 * 100 ? s : mn([n], N.GROW_PAD), seedBox: r, recentBoxes: o };
}
function Wp(e, t) {
  return t.auto ? e === "auto" ? t.autoEffect || "mirror" : e : null;
}
function Ot(e, t) {
  const n = t || {};
  return N.EFFECT_OVERRIDE && !n.ignoreOverride ? N.EFFECT_OVERRIDE === "glyph" && Dp(n) ? Gt(e, n) : N.EFFECT_OVERRIDE : n.marquee ? "mirror" : n.subtitle ? Gt(e, n) : n.corner || e <= N.MIRROR_MAX_H ? "mirror" : "glyph";
}
function qp(e, t) {
  if (e === "glyph") return t.glyphOk === !1 ? "blur" : "glyph";
  if (e !== "mirror") return e;
  const n = t.patchH * uc;
  return Math.max(t.aboveAvail, t.belowAvail) >= n ? "mirror" : t.glyphOk === !1 ? "blur" : "glyph";
}
const Xp = 2.5;
function Kp(e, t, n) {
  return e >= n ? !1 : e <= t * Xp;
}
function Qt(e, t, n, r, o) {
  return e ? { box: e, precise: !0 } : o && !r ? { box: n, precise: !1 } : t && t.w ? { box: t, precise: !1 } : r ? null : { box: n, precise: !1 };
}
const To = 128, Un = 0.2, Tn = 0.01, Pt = 0.6, ko = 3;
function zp(e, t, n) {
  const r = t + 1, o = new Float64Array(r * (n + 1)), i = new Float64Array(r * (n + 1));
  for (let s = 0; s < n; s++) {
    let a = 0, c = 0;
    for (let l = 0; l < t; l++) {
      const u = e[s * t + l];
      a += u, c += u * u;
      const d = (s + 1) * r + (l + 1);
      o[d] = o[d - r] + a, i[d] = i[d - r] + c;
    }
  }
  return { sum: o, sq: i, W: r };
}
function Kt(e, t, n, r) {
  const o = r || {}, i = o.k == null ? Un : o.k, s = o.rad || Math.max(3, Math.round(n * 0.3)), a = t * n;
  if (!a) return { mask: new Uint8Array(0), polarity: "fallback", ratio: 0, rad: s };
  const { sum: c, sq: l, W: u } = zp(e, t, n), d = new Uint8Array(a), h = new Uint8Array(a);
  let p = 0, m = 0, g = 0, y = 0;
  for (let E = 0; E < n; E++) {
    const S = Math.max(0, E - s), _ = Math.min(n - 1, E + s), A = (_ + 1) * u, T = S * u;
    for (let I = 0; I < t; I++) {
      const R = Math.max(0, I - s), k = Math.min(t - 1, I + s), L = (k - R + 1) * (_ - S + 1), P = c[A + k + 1] - c[T + k + 1] - c[A + R] + c[T + R], D = l[A + k + 1] - l[T + k + 1] - l[A + R] + l[T + R], H = P / L, K = Math.sqrt(Math.max(0, D / L - H * H)), W = 1 + i * (K / To - 1), z = E * t + I, Q = e[z];
      Q <= H * W && (d[z] = 1, p++, g += H - Q), 255 - Q <= (255 - H) * W && (h[z] = 1, m++, y += Q - H);
    }
  }
  const w = p / a, v = m / a, f = w >= Tn && w <= Pt, b = v >= Tn && v <= Pt, x = { mask: d, polarity: "dark", ratio: w, rad: s, contrast: p ? g / p : 0 }, M = { mask: h, polarity: "light", ratio: v, rad: s, contrast: m ? y / m : 0 };
  if (f && b) {
    const E = M.contrast > x.contrast ? M : x, S = E === M ? x : M, _ = E === M ? m : p;
    let A = E.mask;
    for (let k = 0; k < ko; k++) A = Hn(A, t, n);
    const T = new Uint8Array(a);
    let I = 0;
    for (let k = 0; k < a; k++)
      (E.mask[k] || S.mask[k] && A[k]) && (T[k] = 1, I++);
    if (I === _) return E;
    const R = I / a;
    return R > Pt ? E : { mask: T, polarity: "both", ratio: R, rad: s, contrast: E.contrast };
  }
  return b ? M : f ? x : { mask: new Uint8Array(a).fill(1), polarity: "fallback", ratio: 1, rad: s, contrast: 0 };
}
function Hn(e, t, n) {
  const r = new Uint8Array(e.length);
  for (let o = 0; o < n; o++)
    for (let i = 0; i < t; i++) {
      const s = o * t + i;
      (e[s] || i > 0 && e[s - 1] || i < t - 1 && e[s + 1] || o > 0 && e[s - t] || o < n - 1 && e[s + t]) && (r[s] = 1);
    }
  return r;
}
function Lo(e, t, n, r, o) {
  const i = o || 8, s = Math.max(1, Math.round(t / i)), a = Math.max(1, Math.round(n / i)), c = s * a, l = new Float64Array(c * 3), u = new Float64Array(c);
  for (let g = 0; g < n; g++) {
    const y = Math.min(a - 1, g * a / n | 0);
    for (let w = 0; w < t; w++) {
      const v = g * t + w;
      if (r[v]) continue;
      const f = y * s + Math.min(s - 1, w * s / t | 0), b = v * 4;
      l[f * 3] = l[f * 3] + e[b], l[f * 3 + 1] = l[f * 3 + 1] + e[b + 1], l[f * 3 + 2] = l[f * 3 + 2] + e[b + 2], u[f] = u[f] + 1;
    }
  }
  const d = new Float64Array(c * 3), h = new Uint8Array(c);
  let p = 0;
  for (let g = 0; g < c; g++)
    if (u[g] > 0) {
      h[g] = 1;
      for (let y = 0; y < 3; y++) d[g * 3 + y] = l[g * 3 + y] / u[g];
    } else p++;
  for (let g = 0; p && g < 32; g++) {
    const y = Uint8Array.from(h);
    for (let w = 0; w < a; w++)
      for (let v = 0; v < s; v++) {
        const f = w * s + v;
        if (h[f]) continue;
        let b = 0, x = 0, M = 0, E = 0;
        v > 0 && h[f - 1] && (b += d[(f - 1) * 3], x += d[(f - 1) * 3 + 1], M += d[(f - 1) * 3 + 2], E++), v < s - 1 && h[f + 1] && (b += d[(f + 1) * 3], x += d[(f + 1) * 3 + 1], M += d[(f + 1) * 3 + 2], E++), w > 0 && h[f - s] && (b += d[(f - s) * 3], x += d[(f - s) * 3 + 1], M += d[(f - s) * 3 + 2], E++), w < a - 1 && h[f + s] && (b += d[(f + s) * 3], x += d[(f + s) * 3 + 1], M += d[(f + s) * 3 + 2], E++), E && (d[f * 3] = b / E, d[f * 3 + 1] = x / E, d[f * 3 + 2] = M / E, y[f] = 1, p--);
      }
    if (y.every((w, v) => w === h[v])) break;
    h.set(y);
  }
  const m = new Uint8ClampedArray(t * n * 4);
  for (let g = 0; g < n; g++) {
    const y = Math.min(a - 1.001, g * a / n), w = y | 0, v = y - w, f = Math.min(a - 1, w + 1);
    for (let b = 0; b < t; b++) {
      const x = Math.min(s - 1.001, b * s / t), M = x | 0, E = x - M, S = Math.min(s - 1, M + 1), _ = (g * t + b) * 4;
      for (let A = 0; A < 3; A++) {
        const T = d[(w * s + M) * 3 + A] * (1 - E) + d[(w * s + S) * 3 + A] * E, I = d[(f * s + M) * 3 + A] * (1 - E) + d[(f * s + S) * 3 + A] * E;
        m[_ + A] = T * (1 - v) + I * v;
      }
      m[_ + 3] = 255;
    }
  }
  return m;
}
const Vp = { compute: Kt, dilate: Hn, fillFromBackground: Lo, K: Un, R: To, MIN_FG: Tn, MAX_FG: Pt, UNION_REACH: ko }, jp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  GlyphMask: Vp,
  K: Un,
  MAX_FG: Pt,
  MIN_FG: Tn,
  R: To,
  UNION_REACH: ko,
  compute: Kt,
  dilate: Hn,
  fillFromBackground: Lo
}, Symbol.toStringTag, { value: "Module" }));
function Yp(e, t, n, r, o, i, s, a, c) {
  const l = a === 3 ? 1 : 0, u = Math.floor((n + 2 * l - a) / c) + 1, d = Math.floor((r + 2 * l - a) / c) + 1, h = new Float32Array(s * u * d), p = n * r;
  for (let m = 0; m < s; m++) {
    const g = m * t * a * a, y = i[m];
    for (let w = 0; w < u; w++) {
      const v = w * c - l;
      for (let f = 0; f < d; f++) {
        const b = f * c - l;
        let x = y;
        for (let M = 0; M < t; M++) {
          const E = M * p, S = g + M * a * a;
          for (let _ = 0; _ < a; _++) {
            const A = v + _;
            if (A < 0 || A >= n) continue;
            const T = E + A * r, I = S + _ * a;
            for (let R = 0; R < a; R++) {
              const k = b + R;
              k < 0 || k >= r || (x += o[I + R] * e[T + k]);
            }
          }
        }
        h[(m * u + w) * d + f] = x;
      }
    }
  }
  return { data: h, c: s, h: u, w: d };
}
function Qp(e) {
  for (let t = 0; t < e.data.length; t++) e.data[t] < 0 && (e.data[t] = 0);
  return e;
}
function Jp(e) {
  return 1 / (1 + Math.exp(-e));
}
function Zp(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++) n[r] = t.charCodeAt(r);
  return new Float32Array(n.buffer);
}
class Ro {
  header;
  weights;
  gridH;
  gridW;
  constructor(t, n) {
    this.header = t, this.weights = n, this.gridH = t.grid.h, this.gridW = t.grid.w;
  }
  _forward(t, n) {
    const r = this.header.input.h, o = this.header.input.w, i = this.header.input.c;
    let s = { data: t, c: i, h: r, w: o };
    const a = {};
    for (const c of this.header.layers) {
      const [l, u, d] = [c.shape[0], c.shape[1], c.shape[2]], h = this.weights.subarray(c.w_off, c.w_off + l * u * d * d), p = this.weights.subarray(c.b_off, c.b_off + l);
      s = Yp(s.data, s.c, s.h, s.w, h, p, l, d, c.stride), c.relu && Qp(s), n && (a[c.name] = { data: s.data.slice(), c: s.c, h: s.h, w: s.w });
    }
    return n ? a : s;
  }
  /** cur/prev: Float32Array(90*160) 灰度 0..255（与 ad-detect.js 同口径） */
  infer(t, n) {
    const r = performance.now(), o = t.length, i = new Float32Array(2 * o);
    for (let p = 0; p < o; p++)
      i[p] = t[p] / 255, i[o + p] = (t[p] - n[p]) / 255;
    const s = this._forward(i, !1), a = this.gridH * this.gridW, c = new Float32Array(a), l = new Float32Array(a);
    let u = 0, d = 0;
    const h = this.header.outputs || {};
    if (h.activation === "softmax" && s.c > 1) {
      const p = (h.det_class != null ? h.det_class : s.c - 1) * a;
      for (let m = 0; m < a; m++) {
        let g = -1 / 0;
        for (let w = 0; w < s.c; w++) g = Math.max(g, s.data[w * a + m]);
        let y = 0;
        for (let w = 0; w < s.c; w++) y += Math.exp(s.data[w * a + m] - g);
        c[m] = Math.exp(s.data[p + m] - g) / y, l[m] = Math.exp(s.data[a + m] - g) / y, c[m] > u && (u = c[m], d = m);
      }
    } else
      for (let p = 0; p < a; p++)
        c[p] = Jp(s.data[p]), c[p] > u && (u = c[p], d = p);
    return {
      heat: c,
      overlay: l,
      max: u,
      gx: d % this.gridW,
      gy: d / this.gridW | 0,
      ms: performance.now() - r
    };
  }
  /** 黄金向量自检：逐层 first16 + sum 比对，失败禁用模型 */
  async selftest(t, n) {
    const r = await (await fetch(t, n ? { signal: n } : void 0)).json();
    return this.selftestWith(r);
  }
  /**
   * 已解析好的黄金向量的自检主体。**纯函数，无 fetch**。
   *
   * 拆出来只是为了让离线单测不必垫 `fetch`——`selftest(url)` 就是它加一次取文件，
   * 判据与容差口径**逐字未变**。
   */
  selftestWith(t) {
    const n = Zp(t.input_b64), r = this._forward(n, !0), o = [];
    let i = !0;
    for (const s of t.layers) {
      const a = r[s.name];
      let c = 0;
      for (let h = 0; h < s.first16.length; h++)
        c = Math.max(c, Math.abs(a.data[h] - s.first16[h]));
      let l = 0;
      for (let h = 0; h < a.data.length; h++) l += a.data[h];
      const u = Math.abs(l - s.sum) / Math.max(1, Math.abs(s.sum)), d = c < (t.tolerance || 1e-5) && u < 1e-4;
      i = i && d, o.push({ layer: s.name, maxDiff: +c.toExponential(2), relSum: +u.toExponential(2), ok: d });
    }
    return { pass: i, detail: o, model_ver: t.model_ver };
  }
}
function gc(e) {
  const t = new DataView(e), n = String.fromCharCode(t.getUint8(0), t.getUint8(1), t.getUint8(2), t.getUint8(3));
  if (n !== "EMM1") throw new Error("不是 EMM1 容器: " + n);
  const r = t.getUint32(4, !0), o = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 8, r)));
  if (o.dtype !== "f32") throw new Error("暂只支持 f32 权重: " + o.dtype);
  const i = new Float32Array(e.slice(8 + r));
  return new Ro(o, i);
}
async function Io(e, t) {
  const n = await (await fetch(e, t ? { signal: t } : void 0)).arrayBuffer();
  return gc(n);
}
const em = { load: Io }, tm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EMPModel: em,
  Model: Ro,
  fromBuffer: gc,
  load: Io
}, Symbol.toStringTag, { value: "Module" })), yc = 960, vc = 8, wc = 0.35, bc = 0.7, Ec = 1, Lt = 96, xc = 640, Sc = 0.45, Mc = 1, Ac = 0.12, Ct = 45;
function _c(e, t, n, r, o) {
  const i = new Int32Array(n);
  let s = 0, a = -1;
  for (let d = 0; d < n; d++) {
    let h = 0;
    for (let p = r; p <= o; p++) e[d * t + p] && h++;
    i[d] = h, h > s && (s = h, a = d);
  }
  if (!s) return null;
  const c = Math.max(1, s * wc);
  let l = a, u = a;
  for (; l > 0 && i[l - 1] >= c; ) l--;
  for (; u < n - 1 && i[u + 1] >= c; ) u++;
  return { y0: l, y1: u };
}
function Tc(e, t, n, r, o) {
  const i = new Int32Array(t);
  for (let s = r; s <= o; s++) {
    const a = s * t;
    for (let c = 0; c < t; c++) e[a + c] && i[c]++;
  }
  return i;
}
function kc(e, t, n) {
  const r = [];
  for (let o = t; o <= n; o++) e[o] > 0 && r.push(e[o]);
  return r.length ? (r.sort((o, i) => o - i), r[r.length >> 1]) : 0;
}
function Lc(e, t, n, r, o) {
  let i = t, s = 0;
  for (let c = t - 1; c >= 0; c--)
    if (e[c] >= r)
      i = c, s = 0;
    else if (++s > o) break;
  let a = n;
  s = 0;
  for (let c = n + 1; c < e.length; c++)
    if (e[c] >= r)
      a = c, s = 0;
    else if (++s > o) break;
  return { x0: i, x1: a };
}
function kn(e, t, n, r = { compute: Kt }) {
  const o = e.videoWidth, i = e.videoHeight;
  if (!o || !i) return null;
  const s = Math.max(0, i * t.y / 100), a = Math.min(i - s, Math.max(1, i * t.h / 100)), c = yc, l = Math.max(vc, Math.round(a / o * c)), u = n || {}, d = u.cv || (u.cv = document.createElement("canvas"));
  (d.width !== c || d.height !== l) && (d.width = c, d.height = l);
  const h = u.cx || (u.cx = d.getContext("2d", { willReadFrequently: !0 }));
  h.drawImage(e, 0, s, o, a, 0, 0, c, l);
  let p;
  try {
    p = h.getImageData(0, 0, c, l).data;
  } catch {
    return null;
  }
  const m = c * l, g = new Uint8Array(m);
  for (let T = 0; T < m; T++) {
    const I = T * 4;
    g[T] = p[I] * 0.299 + p[I + 1] * 0.587 + p[I + 2] * 0.114;
  }
  const y = r.compute(g, c, l);
  if (y.polarity === "fallback") return null;
  const w = Math.max(0, Math.min(c - 1, Math.round(t.x / 100 * c))), v = Math.max(w, Math.min(c - 1, Math.round((t.x + t.w) / 100 * c))), f = _c(y.mask, c, l, w, v);
  if (!f) return null;
  const b = f.y1 - f.y0 + 1, x = Tc(y.mask, c, l, f.y0, f.y1), M = Math.max(1, Math.round(kc(x, w, v) * bc)), E = Math.max(4, Math.round(b * Ec)), S = Lc(x, w, v, M, E);
  if (S.x0 >= w && S.x1 <= v) return null;
  let _ = S.x0 / c * 100, A = (S.x1 - S.x0 + 1) / c * 100;
  if (A > Lt) {
    const T = t.x + t.w / 2;
    _ = Math.max(0, Math.min(100 - Lt, T - Lt / 2)), A = Lt;
  }
  return { x: +_.toFixed(1), w: +A.toFixed(1) };
}
function Rc(e, t, n, r, o) {
  const i = new Int32Array(n);
  for (let s = 0; s < n; s++) {
    const a = s * t;
    let c = 0;
    for (let l = r; l <= o; l++) e[a + l] && c++;
    i[s] = c;
  }
  return i;
}
function Ic(e) {
  if (!e.length) return 0;
  const t = Array.from(e).sort((n, r) => n - r);
  return t[t.length >> 1];
}
function No(e, t, n, r = { compute: Kt }) {
  const o = e.videoWidth, i = e.videoHeight;
  if (!o || !i) return null;
  const s = xc, a = Math.max(16, Math.round(o / i * s)), c = n || {}, l = c.vcv || (c.vcv = document.createElement("canvas"));
  (l.width !== a || l.height !== s) && (l.width = a, l.height = s);
  const u = c.vcx || (c.vcx = l.getContext("2d", { willReadFrequently: !0 }));
  u.drawImage(e, 0, 0, o, i, 0, 0, a, s);
  let d;
  try {
    d = u.getImageData(0, 0, a, s).data;
  } catch {
    return null;
  }
  const h = a * s, p = new Uint8Array(h);
  for (let L = 0; L < h; L++) {
    const P = L * 4;
    p[L] = d[P] * 0.299 + d[P + 1] * 0.587 + d[P + 2] * 0.114;
  }
  const m = r.compute(p, a, s);
  if (m.polarity === "fallback") return null;
  const g = Math.max(0, Math.min(a - 1, Math.round(t.x / 100 * a))), y = Math.max(g, Math.min(a - 1, Math.round((t.x + t.w) / 100 * a))), w = Math.max(0, Math.min(s - 1, Math.round(t.y / 100 * s))), v = Math.max(w, Math.min(s - 1, Math.round((t.y + t.h) / 100 * s))), f = Rc(m.mask, a, s, g, y), b = [];
  for (let L = w; L <= v; L++) f[L] > 0 && b.push(f[L]);
  const x = Ic(b);
  if (!x) return null;
  const M = Math.max(1, Math.round(x * Sc)), E = Math.max(3, Math.round((v - w + 1) * Mc / 5)), S = Math.max(1, Math.round((v - w + 1) * Ac));
  let _ = !1, A = !1;
  for (let L = w; L < w + S && L <= v; L++) f[L] >= M && (_ = !0);
  for (let L = v; L > v - S && L >= w; L--) f[L] >= M && (A = !0);
  if (!_ && !A) return null;
  let T = w, I = v;
  if (_) {
    let L = 0;
    for (let P = w - 1; P >= 0; P--)
      if (f[P] >= M)
        T = P, L = 0;
      else if (++L > E) break;
  }
  if (A) {
    let L = 0;
    for (let P = v + 1; P < s; P++)
      if (f[P] >= M)
        I = P, L = 0;
      else if (++L > E) break;
  }
  if (T >= w && I <= v) return null;
  let R = T / s * 100, k = (I - T + 1) / s * 100;
  if (k > Ct) {
    const L = R + k;
    R = Math.max(0, L - Ct), k = Math.min(Ct, L - R);
  }
  return { y: +R.toFixed(1), h: +k.toFixed(1) };
}
function nm(e, t, n) {
  let r = !1;
  const o = kn(t, e, n);
  o && (e.x = o.x, e.w = o.w, r = !0);
  const i = No(t, e, n);
  return i && (e.y = i.y, e.h = i.h, r = !0), r;
}
const rm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  COL_REF: bc,
  EDGE_ROWS: Ac,
  GAP_CHARS: Ec,
  GAP_ROWS: Mc,
  MAX_H: Ct,
  MAX_W: Lt,
  MIN_BAND_H: vc,
  PROBE_H: xc,
  PROBE_W: yc,
  ROW_ON: wc,
  ROW_REF: Sc,
  applyTo: nm,
  columnProfile: Tc,
  extendRange: Lc,
  median: Ic,
  probeHorizontal: kn,
  probeVertical: No,
  rowProfile: Rc,
  seedDensity: kc,
  textBand: _c
}, Symbol.toStringTag, { value: "Module" })), Ft = 2, Nc = 0.5, Oo = 0.4, Fr = 0.3, Oc = 3, He = { scans: 0, hits: 0, tooSmall: 0, ms: 0 };
function Pc(e) {
  const t = new Int32Array(256);
  for (let c = 0; c < e.length; c++) {
    const l = e[c];
    t[l] = t[l] + 1;
  }
  const n = e.length;
  let r = 0;
  for (let c = 0; c < 256; c++) r += c * t[c];
  let o = 0, i = 0, s = 0, a = 128;
  for (let c = 0; c < 256; c++) {
    if (i += t[c], !i) continue;
    const l = n - i;
    if (!l) break;
    o += c * t[c];
    const u = o / i, d = (r - o) / l, h = i * l * (u - d) * (u - d);
    h > s && (s = h, a = c);
  }
  return a;
}
function Dr(e, t, n, r, o) {
  const i = e + t + n + r + o;
  if (i < 7 * Ft) return 0;
  const s = i / 7, a = s * Nc;
  return Math.abs(s - e) > a || Math.abs(s - t) > a || Math.abs(3 * s - n) > a * 3 || Math.abs(s - r) > a || Math.abs(s - o) > a ? 0 : s;
}
function Po(e, t) {
  const n = [], r = [0, 0, 0, 0, 0];
  let o = 0;
  for (let i = 0; i < t; i++)
    if (e(i))
      o & 1 && o++, r[o] = r[o] + 1;
    else if (o & 1)
      r[o] = r[o] + 1;
    else if (o === 4) {
      const s = Dr(r[0], r[1], r[2], r[3], r[4]);
      if (s) {
        const a = r[0] + r[1] + r[2] + r[3] + r[4];
        n.push({ center: i - a / 2, module: s });
      }
      r[0] = r[2], r[1] = r[3], r[2] = r[4], r[3] = 1, r[4] = 0, o = 3;
    } else
      o++, r[o] = r[o] + 1;
  if (o === 4) {
    const i = Dr(r[0], r[1], r[2], r[3], r[4]);
    if (i) {
      const s = r[0] + r[1] + r[2] + r[3] + r[4];
      n.push({ center: t - s / 2, module: i });
    }
  }
  return n;
}
function Cc(e, t, n, r, o, i) {
  const s = Math.round(r);
  if (s < 0 || s >= t) return !1;
  const a = Math.ceil(i * 7), c = Math.max(0, Math.round(o - a)), l = Math.min(n - 1, Math.round(o + a));
  return Po((d) => e[(c + d) * t + s] === 1, l - c + 1).some((d) => Math.abs(c + d.center - o) <= i * 2 && Math.abs(d.module - i) <= i * Oo);
}
function Fc(e) {
  const t = [];
  for (const n of e) {
    const r = t.find((o) => Math.hypot(o.x - n.x, o.y - n.y) < Math.max(o.module, n.module) * Oc);
    r ? (r.x = (r.x * r.n + n.x) / (r.n + 1), r.y = (r.y * r.n + n.y) / (r.n + 1), r.module = (r.module * r.n + n.module) / (r.n + 1), r.n++) : t.push({ x: n.x, y: n.y, module: n.module, n: 1 });
  }
  return t.filter((n) => n.n >= 2);
}
function Dc(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    for (let r = n + 1; r < e.length; r++)
      for (let o = r + 1; o < e.length; o++) {
        const i = [e[n], e[r], e[o]], s = Math.max(i[0].module, i[1].module, i[2].module), a = Math.min(i[0].module, i[1].module, i[2].module);
        if ((s - a) / s > Oo) continue;
        const c = [
          Math.hypot(i[0].x - i[1].x, i[0].y - i[1].y),
          Math.hypot(i[0].x - i[2].x, i[0].y - i[2].y),
          Math.hypot(i[1].x - i[2].x, i[1].y - i[2].y)
        ].sort((u, d) => u - d);
        c[0] < s * 7 || Math.abs(c[0] - c[1]) / c[1] > Fr || Math.abs(c[2] - c[1] * Math.SQRT2) / c[2] > Fr || Math.abs((i[1].x - i[0].x) * (i[2].y - i[0].y) - (i[2].x - i[0].x) * (i[1].y - i[0].y)) / 2 < c[0] * c[1] * 0.35 || t.push(i);
      }
  return t;
}
function $c(e, t, n) {
  const r = e[0].module * 3.5, o = e.map((u) => u.x), i = e.map((u) => u.y), s = Math.max(0, Math.min(...o) - r), a = Math.min(t, Math.max(...o) + r), c = Math.max(0, Math.min(...i) - r), l = Math.min(n, Math.max(...i) + r);
  return [s / t, c / n, a / t, l / n];
}
function Uc(e) {
  const t = [];
  for (const n of e) {
    const r = t.find((o) => n[0] < o[2] && n[2] > o[0] && n[1] < o[3] && n[3] > o[1]);
    r ? (r[0] = Math.min(r[0], n[0]), r[1] = Math.min(r[1], n[1]), r[2] = Math.max(r[2], n[2]), r[3] = Math.max(r[3], n[3])) : t.push([n[0], n[1], n[2], n[3]]);
  }
  return t;
}
const Xi = { found: !1, boxes: [], count: 0 };
function om(e, t) {
  const n = performance.now();
  He.scans++;
  const r = e.width, o = e.height;
  if (r < 7 * Ft || o < 7 * Ft)
    return He.tooSmall++, Xi;
  const i = e.getContext("2d", { willReadFrequently: !0 }).getImageData(0, 0, r, o).data, s = new Uint8Array(r * o);
  for (let p = 0; p < s.length; p++) {
    const m = p * 4;
    s[p] = i[m] * 0.299 + i[m + 1] * 0.587 + i[m + 2] * 0.114 | 0;
  }
  const a = Pc(s), c = new Uint8Array(r * o);
  for (let p = 0; p < c.length; p++) c[p] = s[p] < a ? 1 : 0;
  const l = Math.max(1, t || 3), u = [];
  for (let p = 0; p < o; p += l) {
    const m = p * r;
    for (const g of Po((y) => c[m + y] === 1, r)) {
      if (g.module < Ft) {
        He.tooSmall++;
        continue;
      }
      Cc(c, r, o, g.center, p, g.module) && u.push({ x: g.center, y: p, module: g.module });
    }
  }
  const d = Dc(Fc(u)), h = Uc(d.map((p) => $c(p, r, o)));
  return He.ms += performance.now() - n, h.length ? (He.hits++, { found: !0, count: h.length, boxes: h }) : Xi;
}
function im() {
  return {
    ...He,
    avgMs: He.scans ? +(He.ms / He.scans).toFixed(2) : 0
  };
}
const Co = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  GEOM_TOL: Fr,
  MERGE_DIST: Oc,
  MIN_MODULE: Ft,
  RATIO_TOL: Nc,
  SIZE_TOL: Oo,
  cluster: Fc,
  group: Dc,
  groupToBox: $c,
  matchRatio: Dr,
  mergeBoxes: Uc,
  otsu: Pc,
  scan: om,
  scanLine: Po,
  stats: im,
  verifyColumn: Cc
}, Symbol.toStringTag, { value: "Module" })), sm = 1347243333, am = 1, Ki = 64, zi = 64, Vi = 64, Be = {
  conv2d_3x3: 1,
  conv2d_1x1: 2,
  relu: 3,
  upsample_bilinear: 4,
  concat: 5,
  sigmoid: 6,
  softmax: 7
};
function cm(e) {
  const t = new DataView(e), n = String.fromCharCode(t.getUint8(0), t.getUint8(1), t.getUint8(2), t.getUint8(3));
  if (n !== "EMM1") throw new Error("不是 EMM1 容器: " + n);
  const r = t.getUint32(4, !0), o = JSON.parse(new TextDecoder().decode(new Uint8Array(e, 8, r)));
  if (o.dtype !== "f32") throw new Error("暂只支持 f32 权重: " + o.dtype);
  return { header: o, weights: new Float32Array(e.slice(8 + r)) };
}
const Je = (e) => e + 3 & -4;
function ji(e, t, n) {
  return Math.floor((e + 2 * (t === 3 ? 1 : 0) - t) / n) + 1;
}
function Hc(e, t = {}) {
  const { header: n, weights: r } = e, o = um(n);
  if (o.length === 0 || o.length > Vi)
    throw new Error(`层数 ${o.length} 超出 ABI 允许的 1..${Vi}`);
  const i = Ki + o.length * zi, s = Je(i), a = Je(s + r.byteLength), { c, h: l, w: u } = n.input, d = c * l * u * 4, h = dm(o, c, l, u), p = Math.max(...h.map((T) => T.c * T.h * T.w * 4)), m = Je(a + d);
  let g = [], y;
  if (t.pinIntermediates) {
    let T = m;
    for (let I = 0; I < o.length; I++) {
      g.push(T);
      const R = h[I];
      T = Je(T + R.c * R.h * R.w * 4);
    }
    y = T;
  } else
    y = Je(Je(m + p) + p);
  const w = Je(m + p), v = y, f = [];
  let b = a, x = { c, h: l, w: u }, M = !0;
  for (let T = 0; T < o.length; T++) {
    const I = o[T], R = h[T], k = I.op === Be.relu || I.op === Be.sigmoid || I.op === Be.softmax, L = k ? b : t.pinIntermediates ? g[T] : M ? m : w;
    f.push({
      op: I.op,
      srcOff: b,
      srcC: x.c,
      srcH: x.h,
      srcW: x.w,
      dstOff: L,
      outC: I.outC,
      k: I.k,
      stride: I.stride
    }), k || (M = !M), b = L, x = R;
  }
  const E = new Uint8Array(v), S = new DataView(E.buffer), _ = f[f.length - 1], A = h[h.length - 1];
  S.setUint32(0, sm, !0), S.setUint16(4, am, !0), S.setUint16(6, o.length, !0), S.setUint32(8, a, !0), S.setUint32(12, c, !0), S.setUint32(16, l, !0), S.setUint32(20, u, !0), S.setUint32(24, _.dstOff, !0), S.setUint32(28, A.c, !0), S.setUint32(32, A.h, !0), S.setUint32(36, A.w, !0);
  for (let T = 0; T < f.length; T++) {
    const I = f[T], R = o[T], k = Ki + T * zi;
    S.setUint16(k, I.op, !0), S.setUint32(k + 4, I.srcOff, !0), S.setUint32(k + 8, I.srcC, !0), S.setUint32(k + 12, I.srcH, !0), S.setUint32(k + 16, I.srcW, !0), S.setUint32(k + 20, I.dstOff, !0), (I.op === Be.conv2d_3x3 || I.op === Be.conv2d_1x1) && (S.setUint32(k + 24, I.outC, !0), S.setUint32(k + 28, I.k, !0), S.setUint32(k + 32, I.stride, !0), S.setUint32(k + 44, s + R.wOff * 4, !0), S.setUint32(k + 48, s + R.bOff * 4, !0));
  }
  return E.set(new Uint8Array(r.buffer, r.byteOffset, r.byteLength), s), {
    bytes: E,
    inputOff: a,
    outputOff: _.dstOff,
    outputShape: A,
    totalBytes: v,
    layerOutputs: lm(n, f, h)
  };
}
function lm(e, t, n) {
  const r = [];
  let o = 0;
  for (const i of e.layers) {
    o += i.relu ? 2 : 1;
    const s = o - 1, a = n[s];
    r.push({ name: i.name, off: t[s].dstOff, c: a.c, h: a.h, w: a.w });
  }
  return r;
}
function um(e) {
  const t = [];
  for (const n of e.layers) {
    const r = Be[n.op];
    if (r === void 0)
      throw new Error(
        `未知算子 "${n.op}"。冻结算子集只有 7 个（ADR-013 §3），扩充必须先修订该 ADR`
      );
    const [o, , i] = n.shape;
    t.push({ op: r, outC: o, k: i, stride: n.stride, wOff: n.w_off, bOff: n.b_off }), n.relu && t.push({ op: Be.relu, outC: 0, k: 0, stride: 0, wOff: 0, bOff: 0 });
  }
  return t;
}
function dm(e, t, n, r) {
  const o = [];
  let i = { c: t, h: n, w: r };
  for (const s of e)
    (s.op === Be.conv2d_3x3 || s.op === Be.conv2d_1x1) && (i = {
      c: s.outC,
      h: ji(i.h, s.k, s.stride),
      w: ji(i.w, s.k, s.stride)
    }), o.push(i);
  return o;
}
let Fo = null;
function $r(e) {
  Fo = e;
}
function Bc() {
  return Fo !== null;
}
const ze = { wasm: 0, fellBack: 0 };
function fm() {
  return { ...ze };
}
function hm() {
  ze.wasm = 0, ze.fellBack = 0;
}
const pm = ["dark", "light", "both", "fallback"];
function Gc(e, t, n, r) {
  const o = Fo;
  if (o)
    try {
      const i = mm(o, e, t, n, r);
      if (i)
        return ze.wasm++, i;
    } catch {
    }
  return ze.fellBack++, Kt(e, t, n, r);
}
function mm(e, t, n, r, o) {
  const i = n * r;
  if (!i) return null;
  const s = o?.k ?? Un, a = o?.rad ?? 0, c = 0, l = Yi(c + i), u = Yi(l + i), d = gm(u + 16);
  if (d + e.glyphScratchBytes(n, r) > e.arenaSize) return null;
  const p = new Uint8Array(e.memory.buffer);
  if (p.set(t, e.arenaPtr + c), e.glyphCompute(c, n, r, s, a, l, d, u) !== 0) return null;
  const g = new DataView(e.memory.buffer), y = pm[g.getUint32(e.arenaPtr + u, !0)] ?? "fallback";
  return {
    // slice 而不是 subarray：竞技场是复用的，下一次调用就会把它覆盖掉，
    // 而掩码要活到补丁绘制完（**这条错了不报错，只是画面偶尔闪一下花**）
    mask: p.slice(e.arenaPtr + l, e.arenaPtr + l + i),
    polarity: y,
    rad: g.getUint32(e.arenaPtr + u + 4, !0),
    ratio: g.getFloat32(e.arenaPtr + u + 8, !0),
    contrast: g.getFloat32(e.arenaPtr + u + 12, !0)
  };
}
const Yi = (e) => e + 3 & -4, gm = (e) => e + 7 & -8;
class Wc extends Ro {
  #e = null;
  #n = null;
  #t;
  constructor(t) {
    super(t.header, t.weights);
    const n = t.header.input;
    this.#t = new Float32Array(n.c * n.h * n.w);
  }
  /**
   * 尝试挂上计算核。**失败返回 false 且不改变任何状态**——调用方据此继续用 JS。
   *
   * 这里做两实现互校：同一份输入分别跑 wasm 与 JS，最大绝对误差超 `tol` 就拒绝。
   * 拿黄金向量的输入而不是随机数，是因为它覆盖了真实激活分布；随机数会让
   * 每层都落在 relu 的同一侧，测不出什么。
   */
  tryAccelerate(t, n, r) {
    let o;
    try {
      o = Hc({ header: this.header, weights: this.weights });
    } catch (c) {
      return { ok: !1, maxDiff: NaN, reason: "计划构建失败：" + (c?.message ?? c) };
    }
    if (o.totalBytes > t.arenaSize)
      return { ok: !1, maxDiff: NaN, reason: `计划需 ${o.totalBytes}B，竞技场只有 ${t.arenaSize}B` };
    const i = Qi(t, o, n);
    if (!i) return { ok: !1, maxDiff: NaN, reason: "wasm forward 返回错误码" };
    const s = this._forward(n, !1);
    let a = 0;
    for (let c = 0; c < i.length; c++) {
      const l = Math.abs(i[c] - s.data[c]);
      l > a && (a = l);
    }
    return a <= r ? (this.#e = o, this.#n = t, { ok: !0, maxDiff: a }) : { ok: !1, maxDiff: a, reason: `两实现互校超差（容差 ${r}）` };
  }
  /** 与 JS 版逐字同一套后处理，只把前向换成 wasm。 */
  infer(t, n) {
    const r = this.#n, o = this.#e;
    if (!r || !o)
      return ze.fellBack++, super.infer(t, n);
    const i = performance.now(), s = t.length, a = this.#t;
    for (let u = 0; u < s; u++)
      a[u] = t[u] / 255, a[s + u] = (t[u] - n[u]) / 255;
    let c;
    try {
      c = Qi(r, o, a);
    } catch {
      c = null;
    }
    return c ? (ze.wasm++, { ...this.postprocess(c, o.outputShape.c), ms: performance.now() - i }) : (ze.fellBack++, super.infer(t, n));
  }
  /**
   * 前向之后的那一段（softmax / sigmoid → heat/overlay/argmax）。
   *
   * ⚠️ 它与 `Model.infer` 里那段**必须逐字一致**。抽成方法就是为了只有一份——
   * 复制一份出来的话，改阈值口径时漏改一边不会报错，只会让 wasm 与 JS 两条路
   * 给出不同的屏蔽决策，而那种偏差只在换实现时才显形。
   */
  postprocess(t, n) {
    const r = this.gridH * this.gridW, o = new Float32Array(r), i = new Float32Array(r);
    let s = 0, a = 0;
    const c = this.header.outputs || {};
    if (c.activation === "softmax" && n > 1) {
      const l = (c.det_class != null ? c.det_class : n - 1) * r;
      for (let u = 0; u < r; u++) {
        let d = -1 / 0;
        for (let p = 0; p < n; p++) d = Math.max(d, t[p * r + u]);
        let h = 0;
        for (let p = 0; p < n; p++) h += Math.exp(t[p * r + u] - d);
        o[u] = Math.exp(t[l + u] - d) / h, i[u] = Math.exp(t[r + u] - d) / h, o[u] > s && (s = o[u], a = u);
      }
    } else
      for (let l = 0; l < r; l++)
        o[l] = 1 / (1 + Math.exp(-t[l])), o[l] > s && (s = o[l], a = l);
    return { heat: o, overlay: i, max: s, gx: a % this.gridW, gy: a / this.gridW | 0 };
  }
}
function Qi(e, t, n) {
  if (new Uint8Array(e.memory.buffer).set(t.bytes, e.arenaPtr), new Float32Array(e.memory.buffer, e.arenaPtr + t.inputOff, n.length).set(n), e.forward() !== 0) return null;
  const { c: o, h: i, w: s } = t.outputShape;
  return new Float32Array(e.memory.buffer, e.arenaPtr + t.outputOff, o * i * s).slice();
}
const qc = 2;
async function Xc(e, t) {
  try {
    const r = (typeof e == "string" || e instanceof URL ? await WebAssembly.instantiateStreaming(fetch(e, t ? { signal: t } : void 0)) : await WebAssembly.instantiate(e)).instance.exports;
    return r.abi_version() !== qc ? null : {
      memory: r.memory,
      arenaPtr: r.arena_ptr(),
      arenaSize: r.arena_size(),
      checksum: (o, i) => r.arena_checksum(o, i),
      forward: () => r.forward(),
      glyphCompute: (o, i, s, a, c, l, u, d) => r.glyph_compute(o, i, s, a, c, l, u, d),
      glyphScratchBytes: (o, i) => r.glyph_scratch_bytes(o, i),
      qrScan: (o, i, s, a, c, l, u, d, h) => r.qr_scan(o, i, s, a, c, l, u, d, h),
      textProbe: (o, i, s, a, c, l, u, d, h, p, m, g) => r.text_probe(o, i, s, a, c, l, u, d, h, p, m, g)
    };
  } catch {
    return null;
  }
}
const ym = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AcceleratedModel: Wc,
  EXPECTED_ABI: qc,
  accelStats: fm,
  accelerated: Bc,
  buildPlan: Hc,
  fallbackEmpModel: tm,
  fallbackGlyphMask: jp,
  fallbackQrDetect: Co,
  fallbackTextExtent: rm,
  glyphCompute: Gc,
  loadComputeCore: Xc,
  parseEmm: cm,
  resetAccelStats: hm,
  useComputeCore: $r
}, Symbol.toStringTag, { value: "Module" })), vm = 200, wm = 5, bm = 155;
function Em(e, t, n, r) {
  const o = n * r, i = new Uint8Array(e);
  for (let s = 0; s < o; s++) {
    if (i[s]) continue;
    const a = s * 4, c = t[a], l = t[a + 1], u = t[a + 2];
    if (c * 0.299 + l * 0.587 + u * 0.114 >= bm) {
      i[s] = 1;
      continue;
    }
    c > 160 && l > 120 && u < 130 && c + l > 2 * u + 40 && (i[s] = 1);
  }
  return i;
}
let Jt = null;
const Ji = (e) => Jt && Jt.length === e ? Jt : Jt = new Uint8Array(e);
function xm(e, t) {
  const { l: n, r, t: o, b: i } = Lp(t);
  e.style.setProperty(
    "--feather-x",
    `linear-gradient(to right, transparent, #000 ${n.toFixed(2)}%, #000 ${(100 - r).toFixed(2)}%, transparent)`
  ), e.style.setProperty(
    "--feather-y",
    `linear-gradient(to bottom, transparent, #000 ${o.toFixed(2)}%, #000 ${(100 - i).toFixed(2)}%, transparent)`
  );
}
function Sm(e) {
  const t = document.createElement("div"), n = e.effect || "mirror";
  t.className = "ad-patch effect-" + n, xm(t, e);
  const r = (s) => {
    const a = document.createElement("canvas");
    return a.className = s, t.appendChild(a), { canvas: a, ctx: a.getContext("2d") };
  }, o = r("patch-bottom"), i = r("patch-top");
  return { cfg: e, el: t, top: i, bottom: o, eff: n };
}
function Zi(e, t, n, r, o, i, s, a) {
  if (o <= 0 || i <= 0 || s <= 0 || a <= 0) return;
  const { canvas: c, ctx: l } = e;
  (c.width !== s || c.height !== a) && (c.width = s, c.height = a), l.save(), l.translate(0, a), l.scale(1, -1), l.drawImage(t, n, r, o, i, 0, 0, s, a), l.restore();
}
function Mm(e, t, n, r, o, i) {
  const s = e.tmp || (e.tmp = document.createElement("canvas")), a = 32, c = Math.max(1, Math.round(i / o * a));
  (s.width !== a || s.height !== c) && (s.width = a, s.height = c), (e.tmpCtx || (e.tmpCtx = s.getContext("2d"))).drawImage(t, n, r, o, i, 0, 0, a, c);
  const { canvas: u, ctx: d } = e.bottom;
  (u.width !== o || u.height !== i) && (u.width = o, u.height = i), d.imageSmoothingEnabled = !1, d.drawImage(s, 0, 0, a, c, 0, 0, o, i);
}
function Am(e, t, n, r) {
  return !e || n - e > vm || t !== r;
}
function _m(e, t, n, r, o) {
  if (r === t && o === n) return e;
  const i = new Uint8Array(r * o), s = t / r, a = n / o;
  for (let c = 0; c < o; c++) {
    const l = Math.floor(c * a), u = Math.min(n, Math.max(l + 1, Math.ceil((c + 1) * a)));
    for (let d = 0; d < r; d++) {
      const h = Math.floor(d * s), p = Math.min(t, Math.max(h + 1, Math.ceil((d + 1) * s)));
      let m = 0;
      for (let g = l; g < u && !m; g++)
        for (let y = h; y < p; y++) if (e[g * t + y]) {
          m = 1;
          break;
        }
      i[c * r + d] = m;
    }
  }
  return i;
}
function Tm(e, t, n, r, o, i, s) {
  const a = Math.max(1, Math.min(480, o)), c = Math.max(1, Math.round(i / o * a)), l = Math.max(1, N.GLYPH_FILL_SCALE || 1), u = Math.max(1, Math.round(a / l)), d = Math.max(1, Math.round(c / l)), h = e.gMask || (e.gMask = document.createElement("canvas"));
  (h.width !== a || h.height !== c) && (h.width = a, h.height = c, e.gMaskAt = 0);
  const p = e.gMaskCtx || (e.gMaskCtx = h.getContext("2d")), m = a * c, g = !!e.cfg.glyphOff, y = s();
  if (Am(e.gMaskAt, e.gMaskOff, y, g)) {
    const T = e.gSmp || (e.gSmp = document.createElement("canvas"));
    (T.width !== a || T.height !== c) && (T.width = a, T.height = c);
    const I = e.gSmpCtx || (e.gSmpCtx = T.getContext("2d", { willReadFrequently: !0 }));
    I.drawImage(t, n, r, o, i, 0, 0, a, c);
    let R = null;
    try {
      R = I.getImageData(0, 0, a, c);
    } catch {
      return;
    }
    if (!R) return;
    const k = R.data;
    let L;
    if (g)
      L = new Uint8Array(m).fill(1);
    else {
      const H = new Uint8Array(m);
      for (let W = 0; W < m; W++) {
        const z = W * 4;
        H[W] = k[z] * 0.299 + k[z + 1] * 0.587 + k[z + 2] * 0.114;
      }
      const K = Gc(H, a, c);
      L = e.cfg.inkBoost ? Em(K.mask, k, a, c) : K.mask;
      for (let W = 0; W < wm; W++) L = Hn(L, a, c);
      e.glyphStat = K;
    }
    e.gFg = L;
    const P = p.createImageData(a, c), D = P.data;
    for (let H = 0; H < m; H++) L[H] && (D[H * 4 + 3] = 255);
    p.putImageData(P, 0, 0), e.gFgLo = _m(L, a, c, u, d), e.gMaskAt = y, e.gMaskOff = g;
  }
  const w = e.gSmpLo || (e.gSmpLo = document.createElement("canvas"));
  (w.width !== u || w.height !== d) && (w.width = u, w.height = d);
  const v = e.gSmpLoCtx || (e.gSmpLoCtx = w.getContext("2d", { willReadFrequently: !0 }));
  v.drawImage(t, n, r, o, i, 0, 0, u, d);
  let f = null;
  try {
    f = v.getImageData(0, 0, u, d);
  } catch {
    return;
  }
  if (!f) return;
  const b = u * d, x = g ? Ji(b) : e.gFgLo || Ji(b), M = Lo(f.data, u, d, x), E = e.gFillImg && e.gFillImg.width === u && e.gFillImg.height === d ? e.gFillImg : e.gFillImg = p.createImageData(u, d);
  E.data.set(M);
  const S = e.gFill || (e.gFill = document.createElement("canvas"));
  (S.width !== u || S.height !== d) && (S.width = u, S.height = d), (e.gFillCtx || (e.gFillCtx = S.getContext("2d"))).putImageData(E, 0, 0);
  const { canvas: _, ctx: A } = e.bottom;
  (_.width !== a || _.height !== c) && (_.width = a, _.height = c), A.globalCompositeOperation = "source-over", A.clearRect(0, 0, a, c), A.drawImage(S, 0, 0, u, d, 0, 0, a, c), A.globalCompositeOperation = "destination-in", A.drawImage(h, 0, 0), A.globalCompositeOperation = "source-over";
}
function km(e, t, n, r, o) {
  const i = e.cfg.effect || "mirror";
  if (N.EFFECT_OVERRIDE)
    return N.EFFECT_OVERRIDE === "glyph" && (e.cfg.marquee || e.cfg.subtitle) ? Gt(e.cfg.h || 0, { marquee: !!e.cfg.marquee, subtitle: !!e.cfg.subtitle }) : N.EFFECT_OVERRIDE;
  if (e.cfg.subtitle && i === "glyph")
    return Gt(e.cfg.h || 0, {});
  if (!e.cfg.auto) return i;
  const s = e.glyphStat ? e.glyphStat.polarity !== "fallback" : null, a = qp(e.cfg.autoEffect || i, {
    aboveAvail: t,
    belowAvail: n,
    patchH: r,
    glyphOk: s
  });
  if (a === i) return i;
  const c = o();
  return e.demotedAt != null && c - e.demotedAt < N.DEMOTE_HOLD_MS ? i : (e.demotedAt = c, e.cfg.effect = a, a);
}
function Lm(e, t, n, r, o = () => performance.now()) {
  const i = e.videoWidth, s = e.videoHeight;
  if (!i || !s) return;
  const a = So(t.cfg), c = Math.max(0, Math.round(i * a.x / 100)), l = Math.max(0, Math.round(s * a.y / 100)), u = Math.min(i - c, Math.round(i * a.w / 100)), d = Math.min(s - l, Math.round(s * a.h / 100));
  if (u <= 0 || d <= 0) return;
  const h = Rp(s, a, r || []), p = Math.min(l, Math.floor(h.above)), m = Math.min(s - (l + d), Math.floor(h.below));
  let g = km(t, p, m, d, o);
  if (t.cfg.subtitle && g === "glyph" && (g = Gt(t.cfg.h || 0, {}), t.cfg.effect = g), g === "blur" || g === "black") return;
  if (g === "mosaic") {
    Mm(t, e, c, l, u, d);
    return;
  }
  if (g === "glyph") {
    Tm(t, e, c, l, u, d, o);
    return;
  }
  const y = d * uc;
  let w = { sy: l - Math.min(d, p), sh: Math.min(d, p) }, v = { sy: l + d, sh: Math.min(d, m) };
  p < y && m >= y ? w = v : m < y && p >= y && (v = w);
  const f = Math.max(1.5, Math.min(4, (n || 100) / 50));
  t.soft !== f && (t.soft = f, t.top.canvas.style.filter = `blur(${f}px)`, t.bottom.canvas.style.filter = `blur(${f}px)`);
  const b = Math.round(u * 0.03), x = Math.min(i - u, Math.max(0, c + b)), M = Math.min(i - u, Math.max(0, c - b));
  Zi(t.top, e, x, w.sy, u, w.sh, u, d), Zi(t.bottom, e, M, v.sy, u, v.sh, u, d);
}
const Rm = Re("rules."), Kc = () => globalThis.localStorage;
function je(e) {
  const t = e.trim();
  if (!t) return "";
  try {
    const n = new URL(t);
    return n.origin + n.pathname;
  } catch {
    return t.split(/[?#]/, 1)[0] ?? t;
  }
}
function es(e, t) {
  const n = je(t);
  return e.filter((r) => !r.sourceUrl || je(r.sourceUrl) === n);
}
function Ur(e) {
  return Rm + (je(e) || e);
}
function ts(e) {
  return e + ":effect";
}
function ns(e, t = Kc()) {
  try {
    return JSON.parse(t.getItem(e)) || [];
  } catch {
    return [];
  }
}
function Im(e) {
  return e.filter((t) => t.source === "user").map(({ start: t, end: n, x: r, y: o, w: i, h: s, effect: a, mode: c, snug: l, auto: u, confidence: d }) => ({ start: t, end: n, x: r, y: o, w: i, h: s, effect: a, mode: c, snug: l, auto: u, confidence: d }));
}
function Zt(e, t, n = Kc()) {
  try {
    return n.setItem(e, JSON.stringify(Im(t))), !0;
  } catch (r) {
    return console.warn("[AdShield] 规则持久化失败（隐私模式或配额满），本次会话内仍生效：", r), !1;
  }
}
function Nm(e) {
  console.info("[AdShield] 上报屏蔽规则(演示):", JSON.stringify(e));
}
function Om(e, t, n) {
  return {
    videoUrl: e,
    // auto/confidence：自动屏蔽标记与置信分（服务端归并时 auto 权重低于用户亲手确认）
    rule: { start: t.start, end: t.end, x: t.x, y: t.y, w: t.w, h: t.h, mode: t.mode, auto: t.auto, confidence: t.confidence },
    reportedAt: n
  };
}
function Pm(e, t, n) {
  return {
    videoUrl: e,
    undo: !0,
    rule: { start: t.start, end: t.end, x: t.x, y: t.y, w: t.w, h: t.h, auto: t.auto },
    reportedAt: n
  };
}
function rs(e) {
  if (e == null) return null;
  const t = String(e).trim().split(":");
  return !t.length || t.some((n) => n === "" || isNaN(Number(n))) ? null : t.reduce((n, r) => n * 60 + parseFloat(r), 0);
}
function Ln(e) {
  e = Math.max(0, Math.round(e));
  const t = Math.floor(e / 60), n = e % 60, r = Math.floor(t / 60), o = (i) => String(i).padStart(2, "0");
  return r ? `${r}:${o(t % 60)}:${o(n)}` : `${t}:${o(n)}`;
}
var zc = { cssPrefix: "emp" };
function Cm(e, t, n = Bt) {
  const r = zc.cssPrefix, o = document.createElement("div");
  o.className = r + "-marker";
  const i = document.createElement("div");
  i.className = r + "-marker-box";
  const s = document.createElement("div");
  s.className = r + "-form", s.innerHTML = '开始<input class="t-start" placeholder="mm:ss">结束<input class="t-end" placeholder="mm:ss"><label><input type="checkbox" class="t-skip"> 跳过整段</label><button class="save">保存生效</button><button class="cancel">取消</button>', o.appendChild(i), o.appendChild(s), e.layers.add({
    name: r + "Marker",
    html: o,
    style: { position: "absolute", inset: "0", pointerEvents: "none" }
  });
  let a = null, c = null;
  function l(x) {
    i.style.left = x.x + "px", i.style.top = x.y + "px", i.style.width = x.w + "px", i.style.height = x.h + "px", i.style.display = "block";
  }
  const u = (x) => {
    if (x.target !== o) return;
    const M = o.getBoundingClientRect();
    a = { x0: x.clientX - M.left, y0: x.clientY - M.top, o: M }, c = null, s.style.display = "none", x.preventDefault(), x.stopPropagation();
  };
  o.addEventListener("mousedown", u);
  const d = (x) => {
    if (!a) return;
    const M = x.clientX - a.o.left, E = x.clientY - a.o.top;
    c = {
      x: Math.min(a.x0, M),
      y: Math.min(a.y0, E),
      w: Math.abs(M - a.x0),
      h: Math.abs(E - a.y0)
    }, l(c);
  };
  window.addEventListener("mousemove", d);
  const h = 6, p = 4;
  let m = !1;
  function g() {
    return Ip(c, n(e.video));
  }
  function y(x, M, E) {
    if (ce(e.video)) return;
    const S = Object.assign({ start: x, end: M }, g());
    E && (S.mode = "skip"), f(), t.add(S), !S.mode && t.autoTrack && t.autoTrack(S);
  }
  const w = () => {
    if (!a) return;
    if (a = null, !c || c.w < 12 || c.h < 8) {
      e.notice.show = "选框太小，请重新拖选", i.style.display = "none";
      return;
    }
    if (m) {
      const M = J(e.video);
      y(+Math.max(0, M - h).toFixed(1), +(M + p).toFixed(1), !1);
      return;
    }
    const x = e.video;
    s.querySelector(".t-start").value = Ln(Math.max(0, J(x) - 1)), s.querySelector(".t-end").value = Ln(J(x) + 15), s.style.display = "block";
  };
  window.addEventListener("mouseup", w), s.querySelector(".save").addEventListener("click", () => {
    const x = rs(s.querySelector(".t-start").value), M = rs(s.querySelector(".t-end").value);
    if (x == null || M == null || M <= x) {
      e.notice.show = "时间格式不对（支持 秒 或 mm:ss）";
      return;
    }
    y(x, M, s.querySelector(".t-skip").checked);
  }), s.querySelector(".cancel").addEventListener("click", () => f());
  function v(x) {
    m = !!(x && x.quick), e.pause(), o.classList.add("active"), i.style.display = "none", s.style.display = "none", e.notice.show = m ? "拖动圈出广告区域即可，时间自动识别" : "拖动鼠标圈出广告区域";
  }
  function f() {
    o.classList.remove("active"), i.style.display = "none", s.style.display = "none";
  }
  function b() {
    f(), o.removeEventListener("mousedown", u), window.removeEventListener("mousemove", d), window.removeEventListener("mouseup", w), o.remove();
  }
  return { start: v, stop: f, destroy: b };
}
function Fm(e, t) {
  const n = zc.cssPrefix, r = document.createElement("div");
  r.className = n + "-panel", r.innerHTML = '<h4>广告屏蔽规则</h4><ul></ul><div class="effect-row"><span>屏蔽效果</span><select class="effect"><option value="mirror">镜像补绘（推荐）</option><option value="glyph">字形抠图（只补文字，遮蔽最隐形）</option><option value="blur">雾化模糊</option><option value="mosaic">马赛克</option><option value="black">纯黑遮挡</option></select></div><div class="actions"><button class="mark">＋ 圈选广告位</button><button class="ghost close">收起</button></div>', e.layers.add({
    name: n + "Panel",
    html: r,
    style: { position: "absolute", inset: "0", pointerEvents: "none" }
  });
  const o = r.querySelector("ul"), i = r.querySelector(".effect");
  i.addEventListener("change", () => t.setEffect(i.value)), r.querySelector(".mark").addEventListener("click", () => {
    r.classList.remove("open"), t.editor.start();
  }), r.querySelector(".close").addEventListener("click", () => r.classList.remove("open")), o.addEventListener("click", (l) => {
    const u = l.target.dataset && l.target.dataset.i;
    if (u != null) {
      const d = t.rules[+u];
      d && t.remove(d);
    }
  });
  function s() {
    i.value = t.defaultEffect || "mirror", o.innerHTML = t.rules.map(
      (l, u) => `<li><span>${Ln(l.start)}–${Ln(l.end)} ｜ ${l.mode === "skip" ? "跳过" : l.source === "builtin" ? "内置" : "自定"}</span><span class="del" data-i="${u}" title="删除">✕</span></li>`
    ).join("") || "<li>暂无规则</li>";
  }
  function a() {
    r.classList.toggle("open");
  }
  function c() {
    r.classList.remove("open");
  }
  return { refresh: s, toggle: a, close: c, el: r };
}
var er = { cssPrefix: "emp" };
function Dm(e, t) {
  for (const n of e)
    if (n.mode === "skip" && t >= n.start && t < n.end - 0.3) return n;
  return null;
}
function Vc(e, t) {
  return t >= e.start - Tp && t <= e.end;
}
function $m(e, t) {
  return e.filter((n) => n.mode !== "skip" && Vc(n, t));
}
function Um(e, t) {
  return e ? t || Nm : () => {
  };
}
function os(e) {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
}
function Hm(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function Bm(e, t = {}) {
  let n = t.storageKey || Ur(e.option && e.option.url || "unknown-source"), r = ts(n), o = os(r) || t.effect || "mirror";
  const i = (t.rules || []).map((E) => Object.assign({}, E, { source: "builtin" })), s = [
    ...es(i, e.option && e.option.url || ""),
    ...ns(n).map((E) => Object.assign({}, E, { source: "user" }))
  ];
  [...i, ...s].forEach((E) => {
    E.effect || (E.effect = o);
  });
  const a = t.now || (() => performance.now()), c = () => e.option && e.option.url || "", l = Um(t.feedback !== !1, t.onReport);
  let u = !0;
  const d = document.createElement("div");
  d.className = "ad-patch-layer", e.layers.add({
    name: er.cssPrefix,
    // ArtPlayer 会把 name 写进 DOM，是对外面（ADR-014 §9）
    html: d,
    style: { position: "absolute", inset: "0", pointerEvents: "none" }
  });
  const h = /* @__PURE__ */ new Map(), p = {
    rules: s,
    /** 新增规则：本地实时生效 + 持久化 + 上报 */
    add(E) {
      ce(e.video) || (E.source = E.source || "user", E.effect = E.effect || p.defaultEffect, s.push(E), g(), Zt(n, s), E.source === "user" && (E.deferReport || m(E), e.notice.show = "屏蔽规则已生效"));
    },
    remove(E) {
      const S = s.indexOf(E);
      S >= 0 && s.splice(S, 1), g(), Zt(n, s);
    },
    /** 撤销自动屏蔽的负反馈上报：服务端归并 -1 票对冲确认票（防单端误报经同步扩散全网） */
    reportUndo(E) {
      ce(e.video) || l(Pm(c(), E, (/* @__PURE__ */ new Date()).toISOString()));
    },
    /** 切换全部规则的屏蔽效果并持久化（实时生效） */
    setEffect(E) {
      p.defaultEffect = E, Hm(r, E), [...i, ...s].forEach((S) => S.effect = E);
      for (const [, S] of [...h]) S.el.remove();
      h.clear(), g(), Zt(n, s), e.notice.show = "屏蔽效果已切换";
    },
    setEnabled(E) {
      u = E, d.style.display = E ? "" : "none", E || (y.stop(), w.close());
    },
    retarget(E) {
      const S = je(E) || E.trim() || "unknown-source", _ = Ur(S);
      if (_ === n) return;
      Zt(n, s), s.length = 0, s.push(...es(i, E)), n = _, r = ts(n);
      const A = os(r) || p.defaultEffect;
      p.defaultEffect = A;
      for (const T of ns(n))
        s.push(Object.assign({}, T, {
          source: "user",
          effect: T.effect || A
        }));
      g();
    },
    defaultEffect: o
  };
  function m(E) {
    if (ce(e.video)) return;
    const S = Om(c(), E, (/* @__PURE__ */ new Date()).toISOString());
    E.reported = S.reportedAt, l(S);
  }
  function g() {
    for (const [E, S] of [...h])
      s.includes(E) || (S.el.remove(), h.delete(E));
    for (const E of s)
      if (!h.has(E) && E.mode !== "skip") {
        const S = Sm(E);
        d.appendChild(S.el), h.set(E, S);
      }
    w.refresh();
  }
  const y = Cm(e, p, Bt);
  p.editor = y;
  const w = Fm(e, p);
  p.panel = w, t.controls !== !1 && e.controls.add({
    name: er.cssPrefix,
    position: "right",
    html: "屏蔽",
    tooltip: "广告屏蔽设置",
    click: () => w.toggle()
  }), g();
  let v = 0;
  const f = { frames: 0, draws: 0, drawMs: 0, since: a() };
  p.renderStats = (E) => {
    const S = (a() - f.since) / 1e3 || 1, _ = {
      windowSec: +S.toFixed(1),
      rafFps: +(f.frames / S).toFixed(1),
      drawFps: +(f.draws / S).toFixed(1),
      msPerDraw: +(f.draws ? f.drawMs / f.draws : 0).toFixed(2),
      /** 补绘占单核的百分比——要和 perf-baseline 的 dutyCyclePct 放一起看 */
      dutyPct: +(f.drawMs / S / 10).toFixed(1),
      patchFps: N.PATCH_FPS
    };
    return E && Object.assign(f, { frames: 0, draws: 0, drawMs: 0, since: a() }), _;
  };
  const b = (E) => {
    const S = E === "glyph" && N.GLYPH_FPS || N.PATCH_FPS;
    return S > 0 ? 1e3 / S : 0;
  };
  let x = 0;
  (function E() {
    f.frames++;
    const S = e.video;
    if (ce(S)) {
      for (const L of h.values())
        L.el.classList.remove("visible"), L.shown = !1;
      v = requestAnimationFrame(E);
      return;
    }
    if (!u) {
      v = requestAnimationFrame(E);
      return;
    }
    const _ = J(S);
    S.seeking || (x = _);
    const A = S.seeking ? x : _, T = Dm(s, _);
    if (T && (S.currentTime = mt(S, T.end), e.notice.show = "已跳过 " + Math.round(T.end - T.start) + " 秒插播广告"), !h.size) {
      v = requestAnimationFrame(E);
      return;
    }
    const I = Bt(S), R = a(), k = $m(s, A);
    for (const L of h.values()) {
      const P = So(L.cfg), D = I.left + "," + I.top + "," + I.width + "," + I.height + "," + P.x + "," + P.y + "," + P.w + "," + P.h;
      L.geomKey !== D && (L.geomKey = D, L.el.style.left = I.left + I.width * P.x / 100 + "px", L.el.style.top = I.top + I.height * P.y / 100 + "px", L.el.style.width = I.width * P.w / 100 + "px", L.el.style.height = I.height * P.h / 100 + "px");
      const H = N.EFFECT_OVERRIDE || L.cfg.effect || "mirror";
      L.eff !== H && (L.el.classList.remove("effect-" + L.eff), L.el.classList.add("effect-" + H), L.eff = H, L.gMaskAt = 0);
      const K = Vc(L.cfg, A);
      if (K !== !!L.shown && (L.el.style.transition = K ? "none" : "", L.el.classList.toggle("visible", K), L.shown = K), K && !S.seeking) {
        const W = _ + ":" + (I.width | 0) + "x" + (I.height | 0), z = S.paused, Q = b(H), ie = z || !Q || R - (L.drawnAt || 0) >= Q;
        if ((!z || L.pausedKey !== W) && ie) {
          const se = a();
          Lm(S, L, I.height * P.h / 100, k.filter((V) => V !== L.cfg), a), f.draws++, f.drawMs += a() - se, L.drawnAt = R, L.pausedKey = z ? W : null;
        }
      }
    }
    v = requestAnimationFrame(E);
  })();
  const M = () => cancelAnimationFrame(v);
  return e.on("destroy", M), p.destroy = () => {
    cancelAnimationFrame(v), v = 0, e.off?.("destroy", M), y.destroy();
    for (const [, E] of h) E.el.remove();
    h.clear(), d.remove(), e.template?.$player?.querySelector?.(".art-control-" + er.cssPrefix)?.remove(), w.el?.remove?.();
  }, p;
}
const Gm = 700, Hr = 4, jc = 150, Yc = 0.02, tr = 2, Wm = 0.4, is = 45, en = 64, tn = 36;
function qm(e, t, n) {
  let r = 0;
  for (let o = 0; o < t * n * 4; o += 4)
    e[o] * 0.299 + e[o + 1] * 0.587 + e[o + 2] * 0.114 > jc && r++;
  return r / (t * n);
}
function Xm(e, t) {
  return e >= Math.max(Yc, t * Wm);
}
function Km(e) {
  return e >= Yc;
}
function zm(e, t) {
  return +Math.max(e + 2, t).toFixed(1);
}
function Vm(e, t) {
  const n = e.video, r = document.createElement("canvas");
  r.width = en, r.height = tn;
  const o = r.getContext("2d", { willReadFrequently: !0 }), i = [];
  let s = !0, a = null;
  function c(m) {
    i.push({ rule: m, base: 0, warm: 0, rollingEnd: m.end });
  }
  function l(m) {
    const g = n.videoWidth, y = n.videoHeight;
    if (!g || !y) return null;
    const w = Math.round(g * m.x / 100), v = Math.round(y * m.y / 100), f = Math.max(1, Math.round(g * m.w / 100)), b = Math.max(1, Math.round(y * m.h / 100));
    return o.drawImage(n, w, v, f, b, 0, 0, en, tn), qm(o.getImageData(0, 0, en, tn).data, en, tn);
  }
  function u(m, g, y) {
    i.splice(i.indexOf(m), 1);
    const w = m.rule;
    if (!t.rules.includes(w)) return;
    const v = zm(w.start, g);
    t.remove(w), t.add({ start: w.start, end: v, x: w.x, y: w.y, w: w.w, h: w.h, effect: w.effect }), e.notice.show = y || "已自动校准广告结束时间 " + Math.round(v) + "s 并上报";
  }
  function d() {
    if (ce(n) || !s || !i.length || n.paused || n.readyState < 2) return;
    const m = J(n);
    for (const g of [...i]) {
      const y = g.rule;
      if (!t.rules.includes(y)) {
        i.splice(i.indexOf(g), 1);
        continue;
      }
      let w;
      try {
        w = l(y);
      } catch (v) {
        i.length = 0, console.warn("[AdZones] 取帧受限，结束时间跟踪停用:", v.message);
        return;
      }
      if (w != null) {
        if (g.warm < tr) {
          if (g.base += w, g.warm++, g.warm === tr && (g.base /= tr, !Km(g.base))) {
            u(g, y.start + is, "该区域无法自动识别结束时间，已按 " + is + " 秒屏蔽");
            continue;
          }
          g.rollingEnd = m + Hr;
          continue;
        }
        Xm(w, g.base) && (g.rollingEnd = m + Hr, g.rollingEnd > y.end && (y.end = +g.rollingEnd.toFixed(1))), (m > g.rollingEnd || m < y.start) && u(g, g.rollingEnd);
      }
    }
  }
  const h = () => {
    a === null && (a = setInterval(d, Gm));
  }, p = () => {
    a !== null && (clearInterval(a), a = null);
  };
  return h(), {
    track: c,
    tick: d,
    setEnabled(m) {
      s = m, s ? h() : p();
    },
    stop() {
      s = !1, p();
    },
    get active() {
      return i.length;
    }
  };
}
var jm = { cssPrefix: "emp" };
const nr = [
  { key: "top", name: "顶部横幅", x: 0, y: 0, w: 100, h: 16 },
  { key: "center", name: "底部中央", x: 25, y: 70, w: 50, h: 22 },
  { key: "left", name: "左下角", x: 1, y: 74, w: 22, h: 22 },
  { key: "right", name: "右下角", x: 77, y: 74, w: 22, h: 22 }
], Ym = 6, Qm = jc;
function Jm(e) {
  return {
    start: +Math.max(0, e - Ym).toFixed(1),
    end: +(e + Hr).toFixed(1)
    // 临时结束时间，跟踪中滚动延长
  };
}
function Zm(e, t, n, r, o = 1.5) {
  const i = (l) => Math.max(e.x, Math.min(e.x + e.w, l)), s = (l) => Math.max(e.y, Math.min(e.y + e.h, l)), a = i(e.x + t.x0 / n * e.w - o), c = s(e.y + t.y0 / r * e.h - o);
  return {
    x: +a.toFixed(1),
    y: +c.toFixed(1),
    w: +(i(e.x + (t.x1 + 1) / n * e.w + o) - a).toFixed(1),
    h: +(s(e.y + (t.y1 + 1) / r * e.h + o) - c).toFixed(1)
  };
}
function e0(e, t, n) {
  const r = document.createElement("div");
  r.className = "adzones-overlay";
  const o = document.createElement("div");
  o.className = "adzones-hint", o.innerHTML = '<span>点击区域立即屏蔽；拖动边角可调整范围</span><button class="confirm">屏蔽此区域</button><button class="free">自由圈选</button><button class="ghost cancel">取消</button>', r.appendChild(o);
  const i = o.querySelector(".confirm"), s = nr.map((f) => {
    const b = document.createElement("div");
    return b.className = "adzones-slot", b.innerHTML = "<span>" + f.name + '</span><i class="adzones-handle nw"></i><i class="adzones-handle se"></i><i class="adzones-edge n"></i><i class="adzones-edge s"></i>', r.appendChild(b), b;
  });
  e.layers.add({
    name: "adzones",
    html: r,
    style: { position: "absolute", inset: "0", pointerEvents: "none" }
  }), o.querySelector(".free").addEventListener("click", () => {
    w(), t.editor?.start();
  }), o.querySelector(".cancel").addEventListener("click", w), i.addEventListener("click", () => {
    c && p(c.slot, c.el);
  });
  let a = null, c = null;
  s.forEach((f, b) => {
    f.addEventListener("mousedown", (x) => {
      const M = x.target.classList;
      a = {
        mode: M.contains("se") ? "se" : M.contains("nw") ? "nw" : M.contains("n") ? "n" : M.contains("s") ? "s" : "move",
        x: x.clientX,
        y: x.clientY,
        el: f,
        slot: nr[b],
        moved: !1,
        rect: { left: f.offsetLeft, top: f.offsetTop, width: f.offsetWidth, height: f.offsetHeight }
      }, x.preventDefault(), x.stopPropagation();
    });
  });
  const l = (f) => {
    if (!a) return;
    const b = f.clientX - a.x, x = f.clientY - a.y;
    if (!a.moved && Math.abs(b) < 4 && Math.abs(x) < 4) return;
    a.moved = !0, a.el.classList.add("adjusting");
    const M = a.rect, E = a.el.style;
    a.mode === "move" ? (E.left = M.left + b + "px", E.top = M.top + x + "px") : a.mode === "se" ? (E.width = Math.max(24, M.width + b) + "px", E.height = Math.max(14, M.height + x) + "px") : a.mode === "nw" ? (E.left = M.left + b + "px", E.top = M.top + x + "px", E.width = Math.max(24, M.width - b) + "px", E.height = Math.max(14, M.height - x) + "px") : a.mode === "n" ? (E.top = M.top + x + "px", E.height = Math.max(14, M.height - x) + "px") : E.height = Math.max(14, M.height + x) + "px";
  };
  window.addEventListener("mousemove", l);
  const u = () => {
    if (!a) return;
    const f = a;
    if (a = null, !f.moved) {
      p(f.slot, f.el, !0);
      return;
    }
    c = { el: f.el, slot: f.slot }, o.querySelector("span").textContent = "范围已调整，确认后生效", i.style.display = "";
  };
  window.addEventListener("mouseup", u);
  function d(f) {
    const b = e.video, x = b.videoWidth, M = b.videoHeight;
    if (!x || !M) return f;
    const E = 96, S = 54, _ = document.createElement("canvas");
    _.width = E, _.height = S;
    try {
      const A = _.getContext("2d");
      A.drawImage(b, x * f.x / 100, M * f.y / 100, x * f.w / 100, M * f.h / 100, 0, 0, E, S);
      const T = A.getImageData(0, 0, E, S).data, I = (K, W) => {
        const z = (W * E + K) * 4;
        return T[z] * 0.299 + T[z + 1] * 0.587 + T[z + 2] * 0.114 > Qm;
      };
      let R = 0, k = E - 1, L = 0, P = S - 1;
      const D = (K) => {
        let W = 0;
        for (let z = R; z <= k; z++) I(z, K) && W++;
        return W >= 3;
      }, H = (K) => {
        for (let W = L; W <= P; W++) if (I(K, W)) return !0;
        return !1;
      };
      for (; L < P && !D(L); ) L++;
      for (; P > L && !D(P); ) P--;
      for (; R < k && !H(R); ) R++;
      for (; k > R && !H(k); ) k--;
      return P - L < 2 ? f : Zm(f, { x0: R, y0: L, x1: k, y1: P }, E, S);
    } catch {
      return f;
    }
  }
  function h(f) {
    const b = Bt(e.video), x = (S) => Math.max(0, Math.min(100, S)), M = x((f.offsetLeft - b.left) / b.width * 100), E = x((f.offsetTop - b.top) / b.height * 100);
    return {
      x: +M.toFixed(1),
      y: +E.toFixed(1),
      w: +(x((f.offsetLeft + f.offsetWidth - b.left) / b.width * 100) - M).toFixed(1),
      h: +(x((f.offsetTop + f.offsetHeight - b.top) / b.height * 100) - E).toFixed(1)
    };
  }
  function p(f, b, x) {
    if (ce(e.video)) return;
    let M = h(b);
    x && (M = d(M));
    const E = Jm(J(e.video)), S = {
      start: E.start,
      end: E.end,
      x: M.x,
      y: M.y,
      w: M.w,
      h: M.h
    };
    w(), S.deferReport = !0, t.add(S), n.track(S), e.notice.show = "已屏蔽" + f.name + "，正在自动识别广告结束时间…";
  }
  function m() {
    const f = Bt(e.video);
    nr.forEach((b, x) => {
      const M = s[x];
      M.classList.contains("adjusting") || (M.style.left = f.left + f.width * b.x / 100 + "px", M.style.top = f.top + f.height * b.y / 100 + "px", M.style.width = f.width * b.w / 100 + "px", M.style.height = f.height * b.h / 100 + "px");
    });
  }
  let g = 0;
  function y() {
    c = null, a = null, i.style.display = "none", o.querySelector("span").textContent = "点击区域立即屏蔽；拖动边角可调整范围", s.forEach((f) => f.classList.remove("adjusting")), r.classList.add("active"), (function f() {
      m(), g = requestAnimationFrame(f);
    })();
  }
  function w() {
    r.classList.remove("active"), cancelAnimationFrame(g);
  }
  function v() {
    w(), window.removeEventListener("mousemove", l), window.removeEventListener("mouseup", u), r.remove();
  }
  return { show: y, hide: w, destroy: v };
}
function t0(e, t, n = {}) {
  const r = Vm(e, t), o = e0(e, t, r);
  let i = !0;
  t.autoTrack = (d) => {
    i && r.track(d);
  };
  const s = document.querySelector("." + jm.cssPrefix + "-panel");
  let a = null;
  if (s && n.controls !== !1) {
    const d = s.querySelector(".actions"), h = document.createElement("button");
    a = h, h.textContent = "⚡ 快速屏蔽", h.addEventListener("click", () => {
      i && (s.classList.remove("open"), o.show());
    }), d.insertBefore(h, d.firstChild);
  }
  let c = !1;
  const l = () => {
    c || (c = !0, e.off?.("destroy", l), r.stop(), o.destroy(), a?.remove(), t.autoTrack && (t.autoTrack = void 0));
  };
  return e.on("destroy", l), { picker: o, tracker: r, setEnabled: (d) => {
    c || (i = d, r.setEnabled(d), d || o.hide(), a && (a.hidden = !d));
  }, stop: l };
}
const n0 = /[一-鿿]/, r0 = /·/g, o0 = /(?<!·)·(?!·)/g, ss = /(\d+)\.?(c{1,2})([o0]?)(m?)/gi;
function i0(e, t, n, r) {
  return t && n ? e >= 3 : n ? r ? e >= 3 : e >= 5 : t ? r && e >= 4 : !1;
}
function Qc(e) {
  const t = [];
  for (const n of [e, e.replace(o0, "")]) {
    ss.lastIndex = 0;
    let r;
    for (; r = ss.exec(n); )
      i0(r[1].length, !!r[3], !!r[4], r[0].includes(".")) && t.push(r[0]);
  }
  return [...new Set(t)];
}
function Do(e) {
  return Qc(e)[0] ?? null;
}
function s0(e) {
  const t = [];
  for (const n of [...e].sort((r, o) => o.length - r.length))
    t.some((r) => r.includes(n)) || t.push(n);
  return t;
}
function a0(e, t) {
  const n = s0(e), r = t.filter((o) => !n.some((i) => i.includes(o)));
  return n.length >= 2 || n.length >= 1 && r.length >= 1;
}
function c0(e, t) {
  const n = t.length;
  if (n < 3) return !1;
  const r = n === 3 ? 2 : Math.max(2, Math.ceil(n / 2)), o = n >= 4 ? 1 : 0, i = t[0];
  for (let s = 0; s < e.length; s++) {
    if (e[s] !== i) continue;
    let a = s + 1, c = 1, l = 1, u = 0, d = !1;
    for (; c < n && !(a >= e.length); ) {
      const h = e[a], p = t[c];
      if (h === p) {
        l++, c === n - 1 && (d = !0), a++, c++;
        continue;
      }
      if (h === "·" && c < n - 1) {
        a++, c++;
        continue;
      }
      if (u < o && c > 0 && c < n - 1) {
        u++, c++;
        continue;
      }
      break;
    }
    if (c === n && d && l >= r) return !0;
  }
  return !1;
}
function l0(e) {
  const t = nt(e?.url || "./models/ocr/lexicon.json");
  let n = null, r = null;
  function o() {
    return r || (r = fetch(t, {
      cache: "no-cache",
      ...e?.signal ? { signal: e.signal } : {}
    }).then((c) => c.json()).then((c) => {
      n = {
        ...c,
        domainRe: new RegExp(c.domain_re, c.domain_flags || "gi"),
        contactRe: c.contact_re ? new RegExp(c.contact_re, c.contact_flags || "gi") : null
      };
    }).catch((c) => {
      throw r = null, c;
    }), r);
  }
  function i(c, l) {
    const u = c.replace(/\s+/g, "").replace(r0, "");
    if (!u) return 0;
    const d = /* @__PURE__ */ new Set();
    for (const h of l) {
      let p = u.indexOf(h);
      for (; p >= 0; ) {
        for (let m = 0; m < h.length; m++) d.add(p + m);
        p = u.indexOf(h, p + 1);
      }
    }
    return d.size / u.length;
  }
  function s(c) {
    if (!n) throw new Error("词库未载入，先 await ready()");
    const l = c.join(" "), u = [];
    n.domainRe.lastIndex = 0;
    const d = l.match(n.domainRe) || [], h = Qc(l), p = [.../* @__PURE__ */ new Set([...d, ...h])];
    for (const f of p) u.push("域名:" + f);
    let m = [];
    if (n.contactRe) {
      n.contactRe.lastIndex = 0, m = l.match(n.contactRe) || [];
      for (const f of new Set(m)) u.push("联系方式:" + f);
    }
    const g = n.ad_strong.filter((f) => l.includes(f) || c0(l, f));
    u.push(...g);
    const y = n.ad_weak.filter((f) => l.includes(f)), w = () => (n.brand_allow || []).some((f) => l.includes(f)) ? !1 : y.length >= 2 && i(l, y) >= n.weak_density_min || c.some((f) => {
      const b = n.ad_weak.filter((x) => f.includes(x));
      return b.length >= 2 && i(f, b) >= n.weak_density_min;
    });
    if (p.length || m.length || a0(g, y) || w())
      return { proposal: "ad", evidence: u.concat(y), domain: p[0] || null, strong: g };
    const v = n.wm_words.filter((f) => l.includes(f));
    return v.length ? { proposal: "watermark", evidence: v, domain: null, strong: g } : n0.test(l) || l.trim().length >= (n.min_text_len || 4) ? { proposal: "text", evidence: u.concat(y), domain: null, strong: g } : { proposal: "none", evidence: [], domain: null, strong: [] };
  }
  function a() {
    if (!n) throw new Error("词库未载入");
    return n.ad_strong.concat(n.ad_weak, n.wm_words).filter((c, l, u) => u.indexOf(c) === l).sort((c, l) => l.length - c.length);
  }
  return { ready: o, classify: s, weakDensity: i, words: a, get loaded() {
    return !!n;
  } };
}
const u0 = /* @__PURE__ */ new Set(["官网", "赛车"]), d0 = /^\d{3,}[0-9a-z-]*\.[a-z]{2,}$/i, f0 = /^[0-9a-z-]{2,}\.(?:vip|app|cc|top|xyz)$/i, h0 = /\d{3,}[a-z0-9]*\s*[.。·]\s*(?:com|vip|cc|net|tv|top|xyz)\b|[a-z0-9]{2,}\s*[.。]\s*(?:vip|app|cc|top|xyz)\b|\d{5,}\s*vip|\d{3,}\s*c\s*[o0]\s*m/i;
function p0(e) {
  return (e || "").split(/[·,，]/).map((t) => t.replace(/^域名:/, "").trim()).filter(Boolean);
}
function m0(e) {
  const t = e.replace(/\s/g, "").replace(/^www\./i, "");
  return d0.test(t) || f0.test(t) || !!Do(t);
}
function g0(e, t) {
  const n = `${e || ""} ${t || ""}`;
  return n.trim() ? Do(n) ? !0 : h0.test(n) : !1;
}
function Jc(e) {
  return e.qr || e.domain && p0(e.match).some(m0) ? !0 : (e.hits ?? 0) >= 2 && g0(e.text, e.match);
}
function y0(e) {
  return (e || []).some((t) => !u0.has(t));
}
function v0(e, t, n = {}) {
  return !e.marquee || Jc(n) || t ? !0 : y0(n.strong);
}
function rr(e, t) {
  e.topProofW = t;
}
function w0(e, t) {
  return e.topProofW !== void 0 && t - e.topProofW < N.MARQUEE_TAIL_HOLD_MS;
}
function b0(e, t) {
  return Array.from({ length: e }, () => ({
    streak: 0,
    gone: 0,
    cells: new Uint8Array(t),
    rule: null,
    ocr: "none",
    ocrAt: 0,
    vetoUntil: 0,
    ev: null,
    cnnBacked: !1,
    miss: 0,
    lastEvT: 0,
    lastEvW: 0,
    lastFin: null,
    lastFinT: -99,
    lastFinIronclad: !1,
    probation: !1,
    probationAt: 0,
    vetoStreak: 0,
    finishProbe: !1,
    ironclad: !1,
    marqueeBacked: !1,
    cornerHits: 0,
    cornerCore: null
  }));
}
function E0(e) {
  const t = [];
  return e.forEach((n, r) => {
    n.vetoUntil = 0, n.miss = 0, n.ocrAt = 0, n.finishProbe = !1, n.rule && t.push(r);
  }), t;
}
function x0(e) {
  return e.pass ? "hit" : e.error ? "error" : (e.hits ?? 0) > 0 ? "weak" : (e.text || "").replace(/[|\s]/g, "").length >= N.OCR_MIN_TEXT_LEN ? "veto" : "silent";
}
function Br(e, t, n) {
  return e.probation && t - (e.probationAt || 0) > N.PROBATION_MS ? !0 : n && Wt(n) && e.ocr === "silent" && e.miss >= 1 && !e.finishProbe ? t - (e.lastEvW || 0) > N.SUBTITLE_GRACE_MS : t - (e.lastEvW || 0) > N.GRACE_S * 1e3 && e.miss >= N.MISS_TO_FINISH;
}
function Wt(e) {
  return !!e.subtitle && !e.wide;
}
function as(e) {
  return Wt(e) ? N.SUBTITLE_RECHECK_MS : N.RULE_RECHECK_MS;
}
function S0(e, t) {
  const n = Math.max(N.GRACE_S, e.end - e.start);
  return (t > e.end ? t - e.end : Math.max(0, e.start - t)) <= n;
}
function M0(e, t, n, r) {
  if (!e) return "reopen";
  if (t >= e.start && t <= e.end) return "keep";
  const o = t - e.end;
  return o > 0 && o <= N.GRACE_S && n - (r || 0) < N.GRACE_S * 1e3 ? "extend" : "reopen";
}
function A0(e, t, n) {
  return n <= e ? t : +Math.max(e + 0.1, Math.min(t, n)).toFixed(1);
}
function _0(e, t) {
  return !!e.lastFin && t - e.lastFinT < N.REVIVE_S && t >= e.lastFin.start;
}
function T0(e, t, n) {
  return e.rule && e.probation || n === "discover" && !e.rule || n === "recheck" ? 1 : t.subtitle || t.marquee ? 2 : 1;
}
function k0(e, t, n) {
  return t.marquee || e.ironclad && !t.subtitle || Zc(e, t, n) ? !1 : t.subtitle ? (e.vetoStreak || 0) >= 2 : !0;
}
function L0(e, t) {
  return !!t.subtitle && !t.wide && (e.vetoStreak || 0) === 1;
}
function R0(e, t) {
  return t !== void 0 && Number.isFinite(t) && t >= 0 ? t : e;
}
function Zc(e, t, n = e.lastEvT || 0) {
  return !!e.ironclad && !!e.rule && !!t.wide && !!t.subtitle && n < N.INTRO_HOLD_S;
}
function Gr(e, t, n = 999) {
  return t !== 1 ? !1 : e.subtitle || e.marquee ? !0 : !e.wide && n < N.OPENING_HOLD_S;
}
function I0(e, t, n) {
  return !!e.rule && !e.probation && !e.finishProbe && Gr(t, n);
}
function cs(e, t, n, r) {
  return t.marquee || t.subtitle && !Zc(e, t, r) ? !1 : !!e.ironclad && !!e.rule && n - (e.lastEvW || 0) < N.MARQUEE_TAIL_HOLD_MS;
}
function N0(e) {
  return !!e.rule && !e.ironclad;
}
function Wr(e, t, n) {
  e.lastEvT = t, e.lastEvW = n;
}
function O0(e) {
  const t = e.slots, n = e.run, r = e.concurrency || N.OCR_CONCURRENCY, o = e.now || (() => performance.now()), i = e.discoverMin || (() => N.DISCOVER_MIN_MS), s = e.priority || (() => 1), a = new Array(t).fill(null), c = new Float64Array(t), l = new Float64Array(t), u = new Uint8Array(t);
  let d = 0, h = 0;
  function p(f, b) {
    return u[f] ? !1 : (a[f] || (c[f] = o()), a[f] = b, !0);
  }
  function m(f) {
    return !!u[f] || !!a[f];
  }
  let g = !1;
  function y(f, b) {
    const x = a[f];
    a[f] = null, u[f] = 1, d++, l[f] = b, h = b;
    let M;
    try {
      M = n(f, x);
    } catch (E) {
      M = Promise.reject(E);
    }
    Promise.resolve(M).catch(() => null).then((E) => {
      u[f] = 0, d--, E && E.followUp && (p(f, E.followUp), w(g));
    });
  }
  function w(f) {
    g = !!f;
    const b = o();
    for (let _ = 0; _ < t && d < r; _++)
      a[_]?.urgent && y(_, b);
    if (d >= r) return;
    const x = f ? N.OCR_GAP_BLITZ_MS : N.OCR_GAP_MS;
    if (b - h < x) return;
    let M = !1;
    for (let _ = 0; _ < t; _++)
      if (a[_] && b - c[_] > N.PATROL_MAX_WAIT_MS) {
        M = !0;
        break;
      }
    let E = -1, S = -1;
    for (let _ = 0; _ < t; _++) {
      const A = a[_];
      if (!A || A.mode === "discover" && b - l[_] < i(_)) continue;
      const T = M ? 1 : Math.max(0, s(_)), I = (b - l[_]) * T;
      I > S && (S = I, E = _);
    }
    E >= 0 && y(E, b);
  }
  function v() {
    const f = o(), b = [];
    for (let x = 0; x < t; x++) {
      const M = a[x] ? f - c[x] : 0;
      b.push({
        si: x,
        sinceServedMs: Math.round(f - l[x]),
        waitingMs: Math.round(M),
        inflight: !!u[x],
        starved: M > N.PATROL_MAX_WAIT_MS
      });
    }
    return { running: d, concurrency: r, slots: b };
  }
  return { request: p, busy: m, pump: w, stats: v };
}
const P0 = "0123456789com", C0 = ["bold 32px Arial", 'bold 32px "PingFang SC", "Microsoft YaHei", sans-serif'], Et = 12, nn = 16, F0 = 0.72, D0 = 20;
function $0(e, t, n) {
  const r = new Uint8Array(t * n);
  for (let o = 0; o < r.length; o++) {
    const i = e[o * 4], s = e[o * 4 + 1], a = e[o * 4 + 2], c = i * 0.299 + s * 0.587 + a * 0.114;
    r[o] = c > 165 || i > 180 && s > 130 && a < 110 ? 1 : 0;
  }
  return r;
}
function U0(e, t, n) {
  const r = new Int32Array(t * n).fill(-1), o = [], i = [];
  for (let s = 0; s < e.length; s++) {
    if (!e[s] || r[s] >= 0) continue;
    const a = o.length, c = { n: 0, x0: t, y0: n, x1: 0, y1: 0 };
    for (i.length = 0, i.push(s), r[s] = a; i.length; ) {
      const l = i.pop(), u = l % t, d = l / t | 0;
      c.n++, u < c.x0 && (c.x0 = u), u > c.x1 && (c.x1 = u), d < c.y0 && (c.y0 = d), d > c.y1 && (c.y1 = d), u > 0 && e[l - 1] && r[l - 1] < 0 && (r[l - 1] = a, i.push(l - 1)), u < t - 1 && e[l + 1] && r[l + 1] < 0 && (r[l + 1] = a, i.push(l + 1)), d > 0 && e[l - t] && r[l - t] < 0 && (r[l - t] = a, i.push(l - t)), d < n - 1 && e[l + t] && r[l + t] < 0 && (r[l + t] = a, i.push(l + t));
    }
    o.push(c);
  }
  return o;
}
function H0(e, t) {
  return e.filter((n) => {
    const r = n.x1 - n.x0 + 1, o = n.y1 - n.y0 + 1;
    return n.n >= D0 && o >= 8 && o <= t && r <= o * 1.6 && n.n <= r * o * 0.95;
  });
}
function el(e, t, n, r) {
  let o = t, i = n, s = -1, a = -1;
  const c = r || { x: 0, y: 0, w: t, h: n };
  for (let h = c.y; h < c.y + c.h; h++)
    for (let p = c.x; p < c.x + c.w; p++)
      e[h * t + p] && (p < o && (o = p), p > s && (s = p), h < i && (i = h), h > a && (a = h));
  if (s < 0) return null;
  const l = s - o + 1, u = a - i + 1, d = new Uint8Array(Et * nn);
  for (let h = 0; h < nn; h++) {
    const p = i + Math.floor(h * u / nn), m = i + Math.max(p - i + 1, Math.ceil((h + 1) * u / nn));
    for (let g = 0; g < Et; g++) {
      const y = o + Math.floor(g * l / Et), w = o + Math.max(y - o + 1, Math.ceil((g + 1) * l / Et));
      let v = 0;
      for (let f = p; f < m && !v; f++) for (let b = y; b < w; b++) if (e[f * t + b]) {
        v = 1;
        break;
      }
      d[h * Et + g] = v;
    }
  }
  return d;
}
function B0(e, t) {
  let n = 0, r = 0, o = 0;
  for (let i = 0; i < e.length; i++)
    r += e[i], o += t[i], e[i] && t[i] && n++;
  return r + o ? 2 * n / (r + o) : 0;
}
function G0(e) {
  const t = e.match(/([0-9o?]{3,})\.?[o0?]?c[o0]m/i);
  return !t || (t[1].match(/\d/g) || []).length < 2 ? null : t[1].replace(/o/g, "0").replace(/\?/g, "");
}
function W0(e) {
  e.sort((o, i) => o.y0 + o.y1 - (i.y0 + i.y1));
  const t = e.map((o) => o.y1 - o.y0 + 1).sort((o, i) => o - i), n = t[t.length / 2 | 0], r = [];
  for (const o of e) {
    const i = (o.y0 + o.y1) / 2, s = r[r.length - 1];
    s && Math.abs(i - s.cy) < n * 0.6 ? (s.arr.push(o), s.cy = (s.cy + i) / 2) : r.push({ cy: i, arr: [o] });
  }
  return r;
}
function q0(e, t, n, r) {
  const o = H0(U0(e, t, n), n);
  if (o.length < 4) return { domain: !1, digits: "", text: "" };
  const i = W0(o);
  let s = "";
  for (const a of i.sort((c, l) => l.arr.length - c.arr.length).slice(0, 3)) {
    if (a.arr.length < 4) continue;
    a.arr.sort((u, d) => u.x0 - d.x0);
    let c = "";
    for (const u of a.arr.slice(0, 24)) {
      const d = u.x1 - u.x0 + 1, h = u.y1 - u.y0 + 1, p = el(e, t, n, { x: u.x0, y: u.y0, w: d, h });
      if (!p) continue;
      let m = "?", g = 0;
      for (const y of r) {
        const w = B0(p, y.bits);
        w > g && (g = w, m = y.ch);
      }
      /\d/.test(m) && d > h * 0.85 && (m = "?"), c += g >= F0 ? m : "?";
    }
    s += (s ? "|" : "") + c;
    const l = G0(c);
    if (l !== null) return { domain: !0, digits: l, text: s };
  }
  return { domain: !1, digits: "", text: s };
}
function X0(e, t) {
  const n = document.createElement("canvas");
  n.width = 48, n.height = 48;
  const r = n.getContext("2d", { willReadFrequently: !0 });
  r.fillStyle = "#000", r.fillRect(0, 0, 48, 48), r.fillStyle = "#fff", r.font = t, r.textBaseline = "middle", r.textAlign = "center", r.fillText(e, 24, 24);
  const o = r.getImageData(0, 0, 48, 48).data, i = new Uint8Array(2304);
  for (let s = 0; s < i.length; s++) i[s] = o[s * 4] > 128 ? 1 : 0;
  return el(i, 48, 48);
}
let rn = null;
function K0() {
  if (!rn) {
    rn = [];
    for (const e of P0) for (const t of C0) {
      const n = X0(e, t);
      n && rn.push({ ch: e, bits: n });
    }
  }
  return rn;
}
function tl(e, t, n) {
  const r = e.getImageData(0, 0, t, n).data;
  return q0($0(r, t, n), t, n, K0());
}
const or = { liteDomain: 0, tessDomain: 0, both: 0, liteOnly: 0, tessOnly: 0 }, z0 = typeof document < "u" && document.baseURI ? new URL("./vendor/", document.baseURI).href : "./vendor/";
function nl() {
  return fu() ? ya("./vendor/") : z0;
}
function vt(e) {
  return nl() + e;
}
const xt = globalThis;
vt("ort.min.js");
function V0(e, t, n) {
  const r = new Float32Array(t * n);
  for (let o = 0; o < t * n; o++) {
    const i = o * 4;
    r[o] = e[i] * 0.299 + e[i + 1] * 0.587 + e[i + 2] * 0.114;
  }
  return r;
}
function j0(e, t, n) {
  const r = Math.max(3, Math.round(t * N.LITE_ROW_MIN_FRAC)), o = [];
  let i = -1;
  for (let s = 0; s <= n; s++) {
    let a = 0;
    if (s < n)
      for (let l = 0; l < t - 1; l++) {
        const u = e[s * t + l];
        u > N.LITE_LIT_TH && Math.abs(u - e[s * t + l + 1]) > N.LITE_EDGE_TH && a++;
      }
    const c = s < n && a >= r;
    c && i < 0 ? i = s : !c && i >= 0 && (s - i >= N.LITE_MIN_LINE_H && o.push([i, s - 1]), i = -1);
  }
  return o;
}
function Y0(e, t, n, r) {
  let o = t, i = -1, s = r, a = n;
  for (let l = n; l <= r; l++)
    for (let u = 0; u < t; u++)
      e[l * t + u] > N.LITE_LIT_TH && (u < o && (o = u), u > i && (i = u), l < s && (s = l), l > a && (a = l));
  if (i < 0) return null;
  const c = Math.round((a - s) * 0.15);
  return [Math.max(0, o - c), s, Math.min(t - 1, i + c), a];
}
function Q0(e, t, n, r, o, i) {
  if (e <= 0 || t <= 0 || n <= 0 || r <= 0 || o <= 0 || i <= 0) return [];
  const s = Math.max(r, Math.floor(o / r) * r), a = Math.max(32, Math.round(e * n / t)), c = Math.min(i, Math.max(1, Math.ceil(a / s))), l = Math.round(e / c * N.LITE_REC_TILE_OVERLAP), u = [];
  for (let d = 0; d < c; d++) {
    const h = Math.floor(d * e / c), p = Math.ceil((d + 1) * e / c), m = Math.max(0, h - (d > 0 ? l : 0)), y = Math.min(e, p + (d + 1 < c ? l : 0)) - m, w = Math.max(32, Math.round(y * n / t)), v = Math.min(s, Math.ceil(w / r) * r);
    u.push({ x: m, width: y, inputWidth: v });
  }
  return u;
}
function J0(e) {
  let t = "";
  for (const n of e) {
    const r = n.trim();
    if (!r) continue;
    let o = Math.min(t.length, r.length);
    for (; o > 0 && t.slice(-o) !== r.slice(0, o); ) o--;
    t += r.slice(o);
  }
  return t;
}
function Z0(e) {
  const t = e.trim();
  if (!t) return !1;
  const n = t.replace(/[\s|]/g, "");
  return n.replace(/·/g, "").length ? !0 : n.length >= N.LITE_KEEP_UNK_MIN;
}
function eg(e, t) {
  const n = new Float32Array(3 * t);
  for (let r = 0; r < t; r++) {
    const o = r * 4;
    n[r] = (e[o] / 255 - 0.5) / 0.5, n[t + r] = (e[o + 1] / 255 - 0.5) / 0.5, n[2 * t + r] = (e[o + 2] / 255 - 0.5) / 0.5;
  }
  return n;
}
function tg(e, t, n, r, o) {
  let i = "", s = -1;
  for (let a = 0; a < t; a++) {
    let c = 0, l = -1;
    const u = a * n;
    for (let d = 0; d < n; d++) {
      const h = e[u + d];
      h > l && (l = h, c = d);
    }
    c !== s && c > 0 && (i += c === o ? "·" : r[c - 1]), s = c;
  }
  return i;
}
function ng(e) {
  const t = e.width, n = e.height, r = e.getContext("2d", { willReadFrequently: !0 }).getImageData(0, 0, t, n).data;
  return { g: V0(r, t, n), W: t, H: n };
}
function rg(e) {
  const t = e || {}, n = ya(t.modelBase || "./models/ocr/"), r = t.now || (() => performance.now());
  let o = null, i = null, s = null;
  const a = { ms: 0, lines: 0 };
  function c() {
    const d = new Error("OCR asset loading aborted");
    return d.name = "AbortError", d;
  }
  function l() {
    return s || (s = (async () => {
      if (t.signal?.aborted || (xt.ort || await new Promise((m, g) => {
        const y = document.createElement("script"), w = () => t.signal?.removeEventListener("abort", v), v = () => {
          w(), y.remove(), g(c());
        };
        y.src = vt("ort.min.js"), y.onload = () => {
          w(), m();
        }, y.onerror = () => {
          w(), g(new Error("ort 载入失败"));
        }, t.signal?.addEventListener("abort", v, { once: !0 }), document.head.appendChild(y);
      }), t.signal?.aborted)) throw c();
      xt.ort.env.wasm.wasmPaths = nl(), xt.ort.env.wasm.numThreads = 1;
      const [d, h] = await Promise.all([
        fetch(n + "litecrnn.onnx", t.signal ? { signal: t.signal } : void 0).then((m) => m.arrayBuffer()),
        fetch(n + "litecrnn.meta.json", t.signal ? { signal: t.signal } : void 0).then((m) => m.json())
      ]);
      if (t.signal?.aborted) throw c();
      const p = await xt.ort.InferenceSession.create(new Uint8Array(d), {
        executionProviders: ["wasm"]
      });
      if (t.signal?.aborted) throw c();
      o = p, i = h;
    })().catch((d) => {
      throw s = null, d;
    }), s);
  }
  async function u(d) {
    await l();
    const h = r(), { g: p, W: m, H: g } = ng(d), y = i, w = [], v = j0(p, m, g).slice(0, N.OCR_MAX_LINES);
    let f = 0;
    for (let b = 0; b < v.length; b++) {
      const [x, M] = v[b], E = Y0(p, m, x, M);
      if (!E) continue;
      const [S, _, A, T] = E, I = A - S + 1, R = T - _ + 1, k = y.img_h, L = v.length - b, P = N.LITE_REC_MAX_RUNS - f;
      if (P <= 0) break;
      const D = Math.min(N.LITE_REC_MAX_TILES, Math.max(1, P - L + 1)), H = Q0(I, R, k, y.down_w, N.LITE_REC_MAX_W, D), K = [];
      for (const z of H) {
        f > 0 && await new Promise((ee) => setTimeout(ee, 0));
        const Q = document.createElement("canvas");
        Q.width = z.inputWidth, Q.height = k, Q.getContext("2d").drawImage(
          d,
          S + z.x,
          _,
          z.width,
          R,
          0,
          0,
          z.inputWidth,
          k
        );
        const ie = Q.getContext("2d").getImageData(0, 0, z.inputWidth, k).data, se = eg(ie, z.inputWidth * k), V = await o.run({
          x: new xt.ort.Tensor("float32", se, [1, 3, k, z.inputWidth])
        });
        f++;
        const te = V[o.outputNames[0]];
        K.push(tg(te.data, te.dims[1], te.dims[2], y.chars, y.unk_index));
      }
      const W = J0(K).trim();
      Z0(W) && w.push({ text: W, box: [S / m, _ / g, (A + 1) / m, (T + 1) / g] });
    }
    return a.ms = Math.round(r() - h), a.lines = w.length, w;
  }
  return {
    ready: l,
    recognize: u,
    get loaded() {
      return !!o;
    },
    stats() {
      return { loaded: !!o, params: i && i.params || 0, ms: a.ms, lines: a.lines };
    }
  };
}
function og(e) {
  let t;
  return () => (t || (t = e().then(() => {
  }).catch((n) => {
    throw t = void 0, n;
  })), t);
}
const Ue = { pass: !1, error: !0, qr: !1, domain: !1, match: null, hits: 0, text: "" }, Rn = 0.2, ig = 0.25, rl = 0.18, sg = 0.08, ol = 0.12, ag = 150, cg = 20;
function lg(e, t) {
  const n = [];
  e && n.push(e);
  for (const r of t) {
    const o = r.replace(/^域名:/, "").trim();
    if (!(!o || n.includes(o)) && (n.push(o), n.length >= 3))
      break;
  }
  return n.join("·");
}
function ug(e, t, n) {
  const r = e.replace(/\s/g, ""), o = (n || "").replace(/\s/g, "");
  return t.some((i) => r.includes(i)) || !!(o && r.includes(o)) || !!Do(r);
}
function dg(e, t) {
  const n = [];
  for (const o of e) {
    const i = o.box;
    if (!i || !o.text) continue;
    const s = (i[1] + i[3]) / 2, a = i[3] - i[1], c = n.find((l) => Math.abs((l.y0 + l.y1) / 2 - s) <= Math.max(a, l.y1 - l.y0) / 2);
    c ? (c.parts.push({ x: i[0], text: o.text }), c.x0 = Math.min(c.x0, i[0]), c.y0 = Math.min(c.y0, i[1]), c.x1 = Math.max(c.x1, i[2]), c.y1 = Math.max(c.y1, i[3])) : n.push({ parts: [{ x: i[0], text: o.text }], x0: i[0], y0: i[1], x1: i[2], y1: i[3] });
  }
  let r = null;
  for (const o of n) (!r || o.x1 - o.x0 > r.x1 - r.x0) && (r = o);
  return r ? {
    text: r.parts.sort((o, i) => o.x - i.x).map((o) => o.text).join(" "),
    box: {
      x: +(t.x + r.x0 * t.w).toFixed(1),
      y: +(t.y + r.y0 * t.h).toFixed(1),
      w: +((r.x1 - r.x0) * t.w).toFixed(1),
      h: +((r.y1 - r.y0) * t.h).toFixed(1)
    }
  } : null;
}
function fg(e, t, n) {
  const r = e.filter((a) => a.box && ug(a.text, t, n));
  if (!r.length) return [];
  const o = r.map((a) => a.box), i = new Set(r);
  let s = !0;
  for (let a = 0; s && a < 3; a++) {
    s = !1;
    for (const c of e) {
      if (!c.box || i.has(c)) continue;
      const l = c.box;
      o.some((d) => {
        const h = d[1] - l[3], p = d[0] - l[2], m = l[1] < d[3] + 0.05 && d[1] < l[3] + 0.05, g = l[1] - d[3], y = l[2] - l[0] <= rl;
        return h >= -0.02 && h <= Rn || y && p >= -0.02 && p <= ig && (m || g >= -0.02 && g <= Rn);
      }) && (o.push(l), i.add(c), s = !0);
    }
  }
  return o;
}
function hg(e, t, n, r = ol, o = 0, i = 1) {
  const s = Math.max(1, Math.floor(t * r)), a = Math.max(0, Math.floor(n * o)), c = Math.min(n, Math.ceil(n * i));
  let l = n, u = -1, d = s, h = -1, p = 0;
  for (let m = a; m < c; m++)
    for (let g = 0; g < s; g++) {
      const y = (m * t + g) * 4;
      0.299 * e[y] + 0.587 * e[y + 1] + 0.114 * e[y + 2] < ag || (p++, g < d && (d = g), g > h && (h = g), m < l && (l = m), m > u && (u = m));
    }
  return p < cg || u < 0 ? null : [d / t, l / n, (h + 1) / t, (u + 1) / n];
}
function pg(e, t) {
  return e[0] === t[0] && e[1] === t[1] && e[2] === t[2] && e[3] === t[3];
}
function mg(e, t) {
  let n = 1, r = 0;
  for (const o of e) {
    const i = o.box;
    !i || t.some((s) => s === i || pg(s, i)) || (n = Math.min(n, i[0]), r = Math.max(r, i[2]));
  }
  return r <= n ? null : { left: n, right: r };
}
function gg(e) {
  const t = e.video, n = e.engine || rg({
    ...e.modelBase ? { modelBase: e.modelBase } : {},
    ...e.signal ? { signal: e.signal } : {}
  }), r = e.lexicon || l0({
    ...e.lexiconUrl ? { url: e.lexiconUrl } : {},
    ...e.signal ? { signal: e.signal } : {}
  }), o = e.qr !== void 0 ? e.qr : Co, i = e.fallback || null;
  let s = 0;
  const a = og(() => Promise.all([n.ready(), r.ready()]));
  function c(h) {
    const p = t.videoWidth, m = t.videoHeight;
    if (!p || !m) return null;
    const g = p * h.x / 100, y = m * h.y / 100, w = Math.max(1, p * h.w / 100), v = Math.max(1, m * h.h / 100), f = Math.max(1, Math.min(2, 1e3 / w)), b = document.createElement("canvas");
    return b.width = Math.round(w * f), b.height = Math.round(v * f), b.getContext("2d", { willReadFrequently: !0 }).drawImage(t, g, y, w, v, 0, 0, b.width, b.height), b;
  }
  function l(h, p) {
    if (!h.length) return null;
    let m = 1, g = 1, y = 0, w = 0;
    for (const v of h)
      m = Math.min(m, v[0]), g = Math.min(g, v[1]), y = Math.max(y, v[2]), w = Math.max(w, v[3]);
    return {
      x: +(p.x + m * p.w).toFixed(1),
      y: +(p.y + g * p.h).toFixed(1),
      w: +((y - m) * p.w).toFixed(1),
      h: +((w - g) * p.h).toFixed(1)
    };
  }
  async function u(h, p, m = N.OCR_SAMPLE_GAP_MS) {
    const g = vo(t);
    if (!g()) return Ue;
    await a();
    const y = {
      texts: [],
      ev: /* @__PURE__ */ new Set(),
      domain: null,
      ad: !1,
      adLines: [],
      dlgLeft: 1,
      dlgRight: 0,
      allBoxes: [],
      strong: /* @__PURE__ */ new Set(),
      row: null,
      lines: [],
      adTexted: []
    };
    for (let b = 0; b < p; b++) {
      if (e.signal?.aborted || (b && await new Promise((R) => setTimeout(R, m)), t.seeking || !g())) return Ue;
      const x = c(h);
      if (!x) return Ue;
      if (o) {
        const R = o.scan(x);
        if (R.found)
          return {
            pass: !0,
            qr: !0,
            domain: !1,
            match: "二维码",
            hits: 0,
            text: "",
            adBox: l(R.boxes, h)
          };
      }
      try {
        const R = x.getContext("2d", { willReadFrequently: !0 });
        if (R) {
          const k = tl(R, x.width, x.height);
          k.domain && !y.domain && (y.domain = k.digits + ".com");
        }
      } catch (R) {
        e.signal?.aborted || console.warn("[Shield] domain-ocr 失败，继续 LiteCRNN:", R.message);
      }
      const M = await n.recognize(x);
      if (!g() || e.signal?.aborted) return Ue;
      const E = M.map((R) => R.text);
      y.texts.push(...E);
      for (const R of M) R.box && y.allBoxes.push(R.box);
      for (const R of M) y.lines.push({ text: R.text, box: R.box ? l([R.box], h) : null });
      y.row = dg(M, h);
      const S = r.classify(E);
      (S.evidence || []).forEach((R) => y.ev.add(R));
      for (const R of S.strong || []) y.strong.add(R);
      if (S.domain && !y.domain && (y.domain = S.domain), S.proposal !== "ad" && !y.domain) continue;
      S.proposal === "ad" && (y.ad = !0);
      const _ = (S.evidence || []).map((R) => R.replace(/^域名:/, "")), A = fg(M, _, S.domain || y.domain);
      y.adLines.push(...A);
      for (const R of M) R.box && A.includes(R.box) && y.adTexted.push({ text: R.text, box: l([R.box], h) });
      const T = x.getContext("2d", { willReadFrequently: !0 });
      if (T && y.adLines.length) {
        const R = T.getImageData(0, 0, x.width, x.height), k = Math.max(0, Math.min(...y.adLines.map((K) => K[1])) - Rn), L = Math.min(1, Math.max(...y.adLines.map((K) => K[3])) + Rn), P = hg(R.data, x.width, x.height, ol, k, L), D = P ? P[2] - P[0] : 0, H = P && y.adLines.some((K) => {
          const W = K[0] - P[2];
          return W >= -0.02 && W <= sg;
        });
        P && D <= rl && H && (y.adLines.push(P), y.adTexted.push({ text: "", box: l([P], h), ink: !0 }));
      }
      const I = mg(M, y.adLines);
      I && (y.dlgLeft = Math.min(y.dlgLeft, h.x + I.left * h.w), y.dlgRight = Math.max(y.dlgRight, h.x + I.right * h.w));
    }
    s = 0;
    const w = l(y.adLines, h), v = l(y.allBoxes, h), f = y.dlgRight > y.dlgLeft ? {
      left: +y.dlgLeft.toFixed(1),
      right: +y.dlgRight.toFixed(1),
      ...w ? { adLeft: w.x } : {}
    } : null;
    return {
      pass: y.ad || !!y.domain,
      qr: !1,
      domain: !!y.domain,
      match: lg(y.domain, [...y.ev]),
      hits: y.ev.size,
      text: y.texts.join("|"),
      strong: [...y.strong],
      row: y.row,
      lines: y.lines,
      adLines: y.adTexted,
      adBox: w,
      textBox: v,
      dialogue: f
    };
  }
  function d(h, p) {
    return i ? i.verify(h, p) : Promise.resolve(Ue);
  }
  return {
    /** 预载端侧模型与词库。失败静默（后续调用会重试/降级）。 */
    warmup() {
      return a().then(() => {
        console.info("[Shield] 端侧 OCR 就绪", n.stats());
      }).catch((h) => {
        e.signal?.aborted || console.warn("[Shield] 端侧 OCR 预载失败:", h.message);
      });
    },
    /** 统一验证入口：端侧优先，连挂 SERVER_OCR_MAX_FAIL 次后本会话降级兜底线。 */
    verify(h, p, m) {
      return e.signal?.aborted ? Promise.resolve(Ue) : s >= N.SERVER_OCR_MAX_FAIL ? d(h, p) : u(h, p, m).catch((g) => e.signal?.aborted ? Ue : (s++, console.warn("[Shield] 端侧 OCR 失败(" + s + "/" + N.SERVER_OCR_MAX_FAIL + "):", g.message), d(h, p)));
    },
    stats() {
      return n.stats();
    },
    get downCount() {
      return s;
    }
  };
}
function yg(e) {
  const t = document.createElement("canvas");
  t.width = N.DS_W, t.height = N.DS_H;
  const n = t.getContext("2d", { willReadFrequently: !0 });
  return function() {
    if (e.readyState < 2 || e.seeking) return null;
    n.drawImage(e, 0, 0, N.DS_W, N.DS_H);
    let o;
    try {
      o = n.getImageData(0, 0, N.DS_W, N.DS_H).data;
    } catch {
      return null;
    }
    const i = new Float32Array(N.DS_W * N.DS_H);
    for (let s = 0; s < i.length; s++) {
      const a = s * 4;
      i[s] = o[a] * 0.299 + o[a + 1] * 0.587 + o[a + 2] * 0.114;
    }
    return i;
  };
}
function vg(e) {
  const { art: t, video: n, feedbackApi: r } = e, o = e.enabled !== !1, i = e.modelVer || (() => null);
  function s(a, c, l) {
    const u = Object.assign({
      fid: "live_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      action: a,
      verdict: c,
      url: t.option && t.option.url || "",
      t: +J(n).toFixed(1),
      model_ver: i(),
      source: "cnn-live"
    }, l);
    return o && !ce(n) && fetch(r, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(u)
    }).catch(() => {
    }), u.fid;
  }
  return {
    send: s,
    /** 机器自动确认（运营指标） */
    confirm(a, c, l) {
      return s("confirm", "ad", { rect: a, auto: !0, evidence: c, via: l });
    },
    /** 人工撤销（金标 hard_neg） */
    revoke(a, c) {
      return s("revoke", "none", { rect: a, auto: !1, ref_fid: c });
    }
  };
}
const wg = {
  el: null,
  render() {
  },
  tick() {
  },
  remove() {
  }
};
function bg(e, t, n, r = Sg) {
  return e ? r(t, n) : wg;
}
const Eg = { idle: "#555", cand: "#ffb74d", block: "#ef5350", veto: "#42a5f5" }, xg = { idle: "待机", cand: "候选", block: "屏蔽中", veto: "字幕压制" };
function Sg(e, t) {
  const n = document.createElement("div");
  n.className = "shield-hud", n.style.cssText = "position:fixed;top:52px;right:10px;z-index:99;width:250px;background:#000c;color:#ddd;font:11.5px/1.5 -apple-system,monospace;border:1px solid #333;border-radius:8px;padding:8px 10px;pointer-events:auto", document.body.appendChild(n);
  let r = !1, o = 0;
  function i() {
    n.innerHTML = '<b style="color:#8bc34a;cursor:pointer" data-tg>⛨ 实战线 ▸</b>' + (e.events.some((u) => u.live) ? ' <span style="color:#ef5350">屏蔽中</span>' : ""), n.querySelector("[data-tg]").onclick = () => {
      r = !1, l();
    };
  }
  function s() {
    if (!e.schedStats) return "";
    const u = e.schedStats(), d = u.slots.map((h, p) => {
      const m = e.slots[p] ? e.slots[p].name : p, g = (h.sinceServedMs / 1e3).toFixed(0) + "s";
      return h.starved ? '<span style="color:#ef5350">' + m + " " + g + "⚠</span>" : '<span style="color:#666">' + m + " " + g + "</span>";
    }).join(" ");
    return '<br><span style="color:#888">通道 ' + u.running + "/" + u.concurrency + "　</span>" + d;
  }
  function a() {
    if (!e.qrStats) return "";
    const u = e.qrStats(), d = u.deepScans ? "·深扫 " + u.deepScans + "次/" + (u.deepHits || 0) + "中·" + (u.deepMs || 0) + "ms" : "";
    return '<span style="color:#666">（码扫 ' + u.scans + "次·" + u.avgMs + "ms" + d + (u.tracking ? "·跟踪 " + u.tracking : "") + "）</span>";
  }
  function c() {
    if (!e.interstitials) return "";
    const u = e.interstitials().filter((m) => m.reason !== "media-fingerprint");
    if (!u.length) return '<br><span style="color:#666">✂ 插播 未剔到</span>';
    const d = Math.round(u.reduce((m, g) => m + g.end - g.start, 0)), h = (m) => Math.floor(m / 60) + ":" + String(Math.round(m) % 60).padStart(2, "0"), p = u.slice(0, 3).map((m) => h(m.start)).join(" ") + (u.length > 3 ? " …" : "");
    return '<br><span style="color:#8bc34a">✂ 插播 ' + u.length + " 段/" + d + 's</span> <span style="color:#888">' + p + "</span>";
  }
  function l() {
    if (r) return i();
    n.innerHTML = '<b style="color:#8bc34a;cursor:pointer" data-tg title="点击折叠">CNN+OCR 实战线 ▾</b> <span style="color:#888">' + e.modelVer + '</span><br><span style="color:#888">推理 ' + e.ms.toFixed(0) + "ms · 峰值 " + e.peak.toFixed(2) + " · OCR " + e.ocrHits + "/" + e.ocrRuns + " · 发现 CNN " + e.byVia.CNN引导 + "/巡逻 " + e.byVia.OCR巡逻 + "/码 " + e.byVia.二维码 + a() + "</span><br>" + e.slots.map((d) => '<span style="color:' + Eg[d.st] + '">●</span>' + d.name + " " + xg[d.st]).join("　") + s() + c() + '<hr style="border-color:#222;margin:6px 0">' + (e.events.length ? e.events.map((d, h) => "<div>" + (d.live ? "🔴" : d.undone ? "↩️" : "✅") + " " + d.at.toFixed(0) + "s " + d.slot + ' <span style="color:#888">' + d.why + "</span>" + (d.live ? ' <a href="#" data-undo="' + h + '" style="color:#ef9a9a">撤销</a>' : "") + "</div>").join("") : '<span style="color:#666">尚无自动屏蔽事件</span>');
    const u = n.querySelector("[data-tg]");
    u && (u.onclick = () => {
      r = !0, l();
    }), n.querySelectorAll("[data-undo]").forEach((d) => d.addEventListener("click", (h) => {
      h.preventDefault(), t(e.events[Number(d.dataset.undo ?? -1)]);
    }));
  }
  return {
    el: n,
    render: l,
    /** 每拍调用，限流到 HUD_RENDER_MS 免得抢推理的帧预算 */
    tick() {
      performance.now() - o > N.HUD_RENDER_MS && (o = performance.now(), l());
    },
    remove() {
      n.remove();
    }
  };
}
const il = "·", Mg = 40, Ag = 26, Bn = { w: Mg, h: Ag }, _g = 1.5, Tg = 0.4, kg = 0.5, Lg = 5, Rg = 3, Ig = 2;
function $o(e) {
  return e.x + e.w / 2 >= 50;
}
function Ng(e) {
  let t = 0;
  for (const n of e) n !== il && n.trim() && t++;
  return t;
}
function Og(e) {
  if (e.box.h < _g) return !0;
  const t = [...e.text.trim()].length, n = Ng(e.text);
  return n < 2 || n / Math.max(1, t) < Tg;
}
function Pg(e, t, n) {
  const r = t ? e.box.x : e.box.x + e.box.w;
  if (Math.abs(r - n) <= kg) return !1;
  const o = e.text.trim();
  return o ? (t ? o[0] : o[o.length - 1]) !== il : !1;
}
function Cg(e, t) {
  if (!e.length) return null;
  const n = [...e].sort((o, i) => o - i);
  if (n.length < Rg) return t ? n[0] : n[n.length - 1];
  const r = n.length >> 1;
  return n.length % 2 ? n[r] : +((n[r - 1] + n[r]) / 2).toFixed(1);
}
function Fg(e, t) {
  const n = e.flat().sort((s, a) => s.y - a.y), r = [];
  let o = -1 / 0;
  for (const s of n)
    (s.y - o > Ig || !r.length) && r.push([]), r[r.length - 1].push(s.e), o = s.y;
  let i = null;
  for (const s of r) {
    const a = Cg(s, t);
    a !== null && (i === null || (t ? a < i : a > i)) && (i = a);
  }
  return i;
}
function ls(e, t, n) {
  if (!he(t)) return null;
  const r = $o(t), o = Ao(t), i = r ? o.x : o.x + o.w, s = e.filter((g) => !g.ink && !Og(g));
  if (!s.length) return null;
  const a = s.filter((g) => Pg(g, r, i)), c = [...n];
  if (a.length)
    for (c.push(a.map((g) => ({
      y: +(g.box.y + g.box.h / 2).toFixed(1),
      e: r ? g.box.x : +(g.box.x + g.box.w).toFixed(1)
    }))); c.length > Lg; ) c.shift();
  const l = Fg(c, r);
  if (l === null) return null;
  let u = 100, d = 0, h = r ? 0 : 100;
  for (const g of s)
    u = Math.min(u, g.box.y), d = Math.max(d, g.box.y + g.box.h), h = r ? Math.max(h, g.box.x + g.box.w) : Math.min(h, g.box.x);
  const p = r ? l : h, m = r ? h : l;
  return m - p < 1 ? null : {
    box: { x: +p.toFixed(1), y: +u.toFixed(1), w: +(m - p).toFixed(1), h: +(d - u).toFixed(1) },
    edges: c,
    trusted: a.length > 0
  };
}
function sl(e, t, n, r = Bn) {
  let o, i;
  if (n) {
    const l = Math.max(e.x + e.w, t.x + t.w);
    o = Math.max(t.x, l - r.w), i = l - o;
  } else
    o = Math.min(e.x, t.x), i = Math.min(r.w, t.x + t.w - o);
  const s = Math.min(e.y, t.y), a = Math.max(e.y + e.h, t.y + t.h), c = a - s <= r.h + 0.05;
  return {
    x: +o.toFixed(1),
    y: +(c ? s : t.y).toFixed(1),
    w: +i.toFixed(1),
    h: +(c ? a - s : t.h).toFixed(1)
  };
}
const Dg = 3, $g = 0.5, Ug = 2, Hg = 200, al = 168 * 3600 * 1e3;
function Bg(e, t) {
  const n = Math.max(0, Math.min(e.x + e.w, t.x + t.w) - Math.max(e.x, t.x)), r = Math.max(0, Math.min(e.y + e.h, t.y + t.h) - Math.max(e.y, t.y)), o = n * r, i = e.w * e.h + t.w * t.h - o;
  return i > 0 ? o / i : 0;
}
function Gg(e, t) {
  return Bg(e.box, t) >= $g;
}
function cl(e) {
  return e && [e.x, e.y, e.w, e.h].every((t) => typeof t == "number" && Number.isFinite(t)) && e.w > 0 && e.h > 0;
}
function Wg(e) {
  return e && cl(e.box) && Array.isArray(e.edges) && typeof e.beats == "number" && typeof e.misses == "number" && e.edges.every((t) => Array.isArray(t) && t.every((n) => typeof n?.y == "number" && typeof n?.e == "number"));
}
function qg(e) {
  if (!e) return {};
  try {
    const t = JSON.parse(e);
    if (!t || typeof t != "object" || Array.isArray(t)) return {};
    const n = {};
    for (const [r, o] of Object.entries(t)) {
      if (!o || typeof o.t != "number" || !o.slots || typeof o.slots != "object") continue;
      const i = {};
      for (const [s, a] of Object.entries(o.slots)) Wg(a) && (i[s] = a);
      Object.keys(i).length && (n[r] = { t: o.t, slots: i });
    }
    return n;
  } catch {
    return {};
  }
}
function Uo(e, t) {
  const n = Object.entries(e).filter(([, r]) => t - r.t <= al);
  return n.sort((r, o) => o[1].t - r[1].t), Object.fromEntries(n.slice(0, Hg));
}
function Xg(e, t, n, r) {
  const o = e[t];
  return !o || r - o.t > al ? null : o.slots[n] ?? null;
}
function Kg(e, t, n, r, o) {
  if (!t || r.beats < Dg || !cl(r.box)) return e;
  const i = e[t] ?? { slots: {} }, s = {
    box: { x: r.box.x, y: r.box.y, w: r.box.w, h: r.box.h },
    edges: r.edges.map((a) => a.map((c) => ({ y: c.y, e: c.e }))),
    beats: r.beats,
    misses: 0
  };
  return Uo({ ...e, [t]: { t: o, slots: { ...i.slots, [n]: s } } }, o);
}
function zg(e, t, n, r) {
  const o = e[t], i = o?.slots[n];
  if (!o || !i) return e;
  const s = { ...o.slots };
  i.misses + 1 >= Ug ? delete s[n] : s[n] = { ...i, misses: i.misses + 1 };
  const a = { ...e };
  return Object.keys(s).length ? a[t] = { t: o.t, slots: s } : delete a[t], Uo(a, r);
}
function Vg(e, t, n) {
  const r = e[t];
  return r ? { ...e, [t]: { ...r, t: n } } : e;
}
const qr = 3, jg = 1.5, Yg = 3, Qg = 0.5, Jg = 0.55, In = 8;
function Gn(e) {
  return e.x + e.w / 2 >= 50;
}
function ll(e, t, n = Jg) {
  const r = +(e.x + e.w).toFixed(1), o = +Math.max(In, e.w * n).toFixed(1);
  return Gn(t) ? { x: +(r - o).toFixed(1), y: e.y, w: o, h: e.h } : { x: e.x, y: e.y, w: o, h: e.h };
}
function Zg(e, t, n, r = Yg) {
  return Gn(n) ? Math.abs(e.x + e.w - (t.x + t.w)) <= r : Math.abs(e.x - t.x) <= r;
}
function ey(e, t) {
  return e.x === t.x && e.y === t.y && e.w === t.w && e.h === t.h;
}
function us(e, t, n, r = null, o = jg) {
  if (!he(n) || !Zg(e, t, n) || t.w < e.w * Qg) return e;
  if (Gn(n)) {
    if (t.x <= e.x + o) return e;
    const c = e.x + e.w, l = +t.x.toFixed(1), u = +(c - l).toFixed(1);
    return u < In ? e : { ...e, x: l, w: u };
  }
  const i = e.x + e.w, s = t.x + t.w;
  if (s >= i - o) return e;
  const a = +(s - e.x).toFixed(1);
  return a < In ? e : { ...e, w: a };
}
function ty(e, t, n) {
  e.cornerHits = 1, e.cornerCore = ll(t, n);
}
function ds(e) {
  e.cornerHits = 0, e.cornerCore = null, e.cornerEdges = [], e.cornerBeats = 0, e.cornerMemo = !1;
}
function ul(e, t) {
  !t || e.cornerEdges?.length || (e.cornerEdges = t.edges.map((n) => n.map((r) => ({ y: r.y, e: r.e }))), e.cornerMemo = !0);
}
function fs(e, t, n, r) {
  const o = r?.get(n.name) ?? null;
  ul(e, o);
  let i = ls(t, n, e.cornerEdges ?? []), s = e.cornerMemo && o ? o.box : null;
  if (i?.trusted && e.cornerMemo) {
    e.cornerMemo = !1;
    const a = ls(t, n, []);
    o && a && !Gg(o, _o(a.box, n, null, G, Bn)) && (r?.miss(n.name), i = a, s = null);
  }
  return i && (e.cornerEdges = i.edges, i.trusted && (e.cornerBeats = (e.cornerBeats ?? 0) + 1)), { fit: i, memoBox: s };
}
function ny(e, t, n) {
  if (e) {
    const r = _o(e.box, n, null, G, Bn), o = t ? sl(t, r, $o(n)) : r;
    return { x: o.x, y: o.y, w: o.w, h: o.h };
  }
  return t ? { x: t.x, y: t.y, w: t.w, h: t.h } : null;
}
function hs(e) {
  e.cornerHits = qr;
}
function ry(e, t, n, r = null) {
  if (!e.rule || !he(n)) return null;
  if (r) {
    const l = Cr(r.box, n, G, Bn), u = sl(e.rule, l, $o(n));
    return e.cornerHits = Math.max(e.cornerHits, qr), u.x === e.rule.x && u.w === e.rule.w && u.y === e.rule.y && u.h === e.rule.h ? null : u;
  }
  const o = Cr(t, n);
  if (!e.cornerCore)
    return e.cornerHits = 1, e.cornerCore = ll(o, n), ey(e.rule, o) ? null : { x: o.x, y: o.y, w: o.w, h: o.h };
  let i = e.rule.x, s = e.rule.w;
  if (e.cornerHits < qr) {
    const l = us(e.rule, o, n, e.cornerCore);
    i = l.x, s = l.w, e.cornerHits += 1;
  } else {
    const l = us(e.rule, o, n, e.cornerCore);
    if (Gn(n)) {
      const u = e.rule.x + e.rule.w;
      i = l.x, s = +Math.max(In, u - i).toFixed(1);
    } else
      i = e.rule.x, s = l.w;
  }
  const a = o.y, c = o.h;
  return i === e.rule.x && s === e.rule.w && a === e.rule.y && c === e.rule.h ? null : { x: i, y: a, w: s, h: c };
}
function oy(e, t, n) {
  if (!he(G[e]) || t.qr || t.domain) return !1;
  const r = G.findIndex((o) => o.subtitle && !o.wide);
  return r >= 0 && n[r]?.rule ? !0 : /本片由|赞助|主营/.test(`${t.match || ""} ${t.text || ""}`);
}
function iy(e) {
  const {
    tracks: t,
    state: n,
    video: r,
    ocrClient: o,
    onConfirm: i,
    onFinish: s,
    onEmit: a,
    onRender: c,
    onRegrow: l,
    scroll: u,
    foreign: d,
    onOcrText: h,
    onOcrRun: p,
    fitMemory: m
  } = e;
  function g(v, f) {
    if (e.signal?.aborted || ce(r)) return Promise.resolve(null);
    const b = vo(r), x = f.box ?? null, M = f.mode, E = t[v];
    E.ocr = "pending";
    const S = G[v], _ = he(S) ? Ao(S) : we.slotRect(v), A = T0(E, S, M);
    let T = !1, I = !1;
    const R = J(r);
    return o.verify(_, A, f.gapMs).then((k) => {
      if (e.signal?.aborted || !b()) return;
      E.ocrAt = performance.now(), n.ocrRuns++, k.text && h?.(v, k.text);
      const L = x0(k);
      if (p)
        try {
          p({ si: v, mode: M, n: A, verdict: L, res: k });
        } catch {
        }
      u && G[v].marquee && L !== "error" && !k.qr && u.observe(v, k.row ?? null, E.ocrAt), d && G[v].marquee && L !== "error" && !k.qr && d.observe(v, k.text || "", k.textBox ?? k.adBox, E.ocrAt), L === "hit" ? (y(v, E, k, x, _, A, () => {
        T = !0;
      }, R), T || (E.probation = !1)) : w(v, E, L, A, () => {
        I = !0;
      }, k, R);
    }).catch(() => {
      !e.signal?.aborted && b() && (E.ocr = "none");
    }).then(() => {
      if (e.signal?.aborted || !b()) return null;
      if (c(), T || I) {
        const k = I && Wt(S) ? { gapMs: N.SUBTITLE_PROBE_GAP_MS } : {};
        return { followUp: { mode: "confirm", box: x, urgent: !0, ...k } };
      }
      return null;
    });
  }
  function y(v, f, b, x, M, E, S, _) {
    f.ocr = "hit", n.ocrHits++, f.miss = 0, f.vetoStreak = 0, f.finishProbe = !1, f.rule && (f.rule.glyphOff = !1), Wr(f, J(r), performance.now());
    const A = b.qr ? "二维码" : b.domain ? "域名 " + b.match : "词库 " + b.match;
    if (f.rule) {
      if (f.ironclad = !0, G[v].marquee && rr(f, f.ocrAt), he(G[v])) {
        const T = f.rule.h || 20;
        f.rule.effect = Ot(T, { corner: !0 }), f.rule.autoEffect = Ot(T, { corner: !0, ignoreOverride: !0 }), f.rule.inkBoost = !0;
      }
      if (f.rule.end = +(J(r) + N.GRACE_S + N.RULE_RECHECK_MS / 1e3).toFixed(1), b.adBox) {
        const T = G[v];
        if (T.marquee)
          Object.assign(f.rule, Up(f.rule, b.adBox, T));
        else if (he(T)) {
          const { fit: I } = fs(f, b.adLines ?? [], T, m), R = ry(f, b.adBox, T, I);
          R && Object.assign(f.rule, R, Mo(T));
        } else T.subtitle ? Object.assign(f.rule, Bp(T, f.rule, pc(T, b.adBox, Hp(b.adBox)))) : Object.assign(f.rule, mc(f.rule, b.adBox));
      }
      if (hc(G[v]) || l?.(f.rule, v), !f.ev) {
        const T = Qt(b.adBox, x, M, G[v].wide, G[v].marquee);
        f.ev = a(
          G[v].name,
          f.rule,
          T ? T.box : f.rule,
          A,
          J(r),
          "OCR巡逻"
        );
      }
    } else if (G[v].marquee) {
      const T = {
        qr: b.qr,
        domain: b.domain,
        match: b.match,
        text: b.text,
        hits: b.hits,
        strong: b.strong
      };
      if (v0(G[v], !!u?.confirmed(v), T)) {
        const I = Jc(T), R = !!u?.confirmed(v);
        if (!I && !R && Gr(G[v], E, J(r)))
          f.ocr = "none", S();
        else {
          const k = I || R, L = Qt(b.adBox, x, M, !k, k);
          L && (f.ironclad = !0, f.marqueeBacked = !0, f.fixedTop = !R, rr(f, f.ocrAt), i(v, L.box, A, L.precise, _));
        }
      }
    } else if (Gr(G[v], E, J(r)) && !b.domain && !b.qr)
      f.ocr = "none", S();
    else if (!oy(v, b, t)) {
      const T = Qt(
        b.adBox,
        x,
        M,
        !!(G[v].wide || G[v].subtitle)
      );
      if (T) {
        f.ironclad = !0;
        const I = he(G[v]), { fit: R, memoBox: k } = I ? fs(f, b.adLines ?? [], G[v], m) : { fit: null, memoBox: null }, L = I ? ny(R, k, G[v]) ?? _o(T.box, G[v]) : T.box;
        i(v, L, A, T.precise, _), he(G[v]) && ty(f, L, G[v]);
      }
    }
  }
  function w(v, f, b, x, M, E, S) {
    const _ = G[v], A = w0(f, f.ocrAt), T = !!(u && u.alive(v, f.ocrAt)), I = !!(d && d.alive(v, f.ocrAt)), R = !!(f.rule && f.marqueeBacked && _.marquee && A && b !== "error" && (T || I)), k = !!(f.rule && f.fixedTop && _.marquee && A && b === "weak");
    if (!f.rule && _.marquee && b !== "error" && d?.confirmed(v)) {
      const L = Qt(E.textBox ?? E.adBox, null, we.slotRect(v), !1, !0);
      if (L) {
        f.ocr = "hit", n.ocrHits++, f.miss = 0, f.ironclad = !0, f.marqueeBacked = !0, f.fixedTop = !1, rr(f, f.ocrAt), i(v, L.box, "表外滚动", L.precise, S);
        return;
      }
    }
    (R || k) && f.rule && (Wr(f, J(r), f.ocrAt), f.miss = 0, f.rule.end = +(J(r) + N.GRACE_S + N.RULE_RECHECK_MS / 1e3).toFixed(1)), f.rule && b !== "error" && (f.rule.glyphOff = !0), b === "error" ? f.ocr = "none" : b === "weak" ? (f.ocr = "weak", f.rule && (f.miss = R || k || cs(f, G[v], f.ocrAt, J(r)) ? 0 : f.miss + 1)) : b === "veto" ? (f.ocr = "veto", f.vetoUntil = performance.now() + N.VETO_COOL_MS, f.vetoStreak = (f.vetoStreak || 0) + 1, f.rule && (f.miss = R || k || cs(f, G[v], f.ocrAt, J(r)) ? 0 : f.miss + 1), f.rule && k0(f, G[v], J(r)) ? s(v) : f.rule && L0(f, G[v]) && M()) : (f.ocr = "silent", f.rule && I0(f, _, x) ? (f.finishProbe = !0, M()) : f.rule && (f.miss++, f.finishProbe = !1, Wt(_) && Br(f, performance.now(), _) && s(v)));
  }
  return { run: g };
}
const ir = globalThis, St = { found: !1, boxes: [], count: 0 };
function sy(e, t, n) {
  const r = [e?.topLeftCorner, e?.topRightCorner, e?.bottomLeftCorner, e?.bottomRightCorner];
  if (r.some((u) => !u || typeof u.x != "number" || typeof u.y != "number")) return null;
  const o = r.map((u) => u.x), i = r.map((u) => u.y), s = Math.max(0, Math.min(...o)), a = Math.min(t, Math.max(...o)), c = Math.max(0, Math.min(...i)), l = Math.min(n, Math.max(...i));
  return a <= s || l <= c ? null : [s / t, c / n, a / t, l / n];
}
function ay(e) {
  const t = {}, n = t.now || (() => performance.now());
  let r = t.jsqr || null, o = !1, i = !1;
  const s = { scans: 0, hits: 0, ms: 0 };
  function a() {
    if (r) return r;
    if (ir.jsQR) return ir.jsQR;
    if (i || o || typeof document > "u") return null;
    o = !0;
    try {
      const l = document.createElement("script");
      l.src = vt("jsQR.js"), l.onerror = () => {
        i = !0, o = !1;
      }, l.onload = () => {
        o = !1;
      }, document.head.appendChild(l);
    } catch {
      i = !0, o = !1;
    }
    return null;
  }
  function c(l) {
    const u = a();
    if (!u) return St;
    const d = n();
    let h;
    try {
      const p = l.width, m = l.height;
      if (!p || !m) return St;
      const g = l.getContext("2d", { willReadFrequently: !0 }).getImageData(0, 0, p, m);
      if (h = u(g.data, p, m, { inversionAttempts: "dontInvert" }), s.scans++, s.ms += n() - d, !h) return St;
      const y = sy(h.location, p, m);
      return y ? (s.hits++, { found: !0, boxes: [y], count: 1 }) : St;
    } catch {
      return St;
    }
  }
  return {
    scan: c,
    stats: () => ({
      loaded: !!(r || ir.jsQR),
      disabled: i,
      scans: s.scans,
      hits: s.hits,
      ms: s.ms,
      avgMs: s.scans ? +(s.ms / s.scans).toFixed(2) : 0
    })
  };
}
function cy(e) {
  const t = e.video, n = e.detector || Co, r = e.deepDetector !== void 0 ? e.deepDetector : ay(), o = [], i = { scans: 0, found: 0, confirmed: 0, ms: 0, lastAt: 0 }, s = { scans: 0, hits: 0, ms: 0 }, a = e.now || (() => performance.now());
  let c = 1, l = 0, u = 0, d = null, h = null, p = -1, m = 0;
  function g() {
    return w(Math.min(N.QR_DOWNSCALE_W, t.videoWidth), !1);
  }
  function y() {
    return w(Math.min(N.QR_DEEP_MAX_W, t.videoWidth), !0);
  }
  function w(x, M) {
    try {
      const E = t.videoWidth, S = t.videoHeight;
      if (!E || !S || !x) return null;
      const _ = Math.round(x * S / E);
      let A = M ? h : d;
      return A || (A = document.createElement("canvas"), M ? h = A : d = A), (A.width !== x || A.height !== _) && (A.width = x, A.height = _), A.getContext("2d", { willReadFrequently: !0 }).drawImage(t, 0, 0, x, _), A;
    } catch {
      return null;
    }
  }
  function v(x) {
    return {
      x: +(x[0] * 100).toFixed(1),
      y: +(x[1] * 100).toFixed(1),
      w: +((x[2] - x[0]) * 100).toFixed(1),
      h: +((x[3] - x[1]) * 100).toFixed(1)
    };
  }
  function f(x) {
    const M = x.x + x.w / 2, E = x.y + x.h / 2;
    return o.find((S) => Math.abs(S.x + S.w / 2 - M) < N.QR_MATCH_TOL && Math.abs(S.y + S.h / 2 - E) < N.QR_MATCH_TOL);
  }
  function b(x) {
    if (ce(t) || !n || x - l < N.QR_SCAN_MS) return !1;
    if (t.paused) {
      if (J(t) !== p && (p = J(t), m = N.QR_CONFIRM_HITS + 1), m <= 0) return !1;
      m--;
    } else
      p = -1;
    l = x;
    const M = g();
    if (!M) return !1;
    const E = a();
    let S;
    try {
      S = n.scan(M);
    } catch {
      return !1;
    }
    i.scans++, i.ms += a() - E, i.lastAt = x;
    const _ = S.boxes.slice(), A = _.length;
    let T = !1;
    if (r && x - u >= N.QR_DEEP_SCAN_MS) {
      u = x;
      const k = y();
      if (k) {
        const L = a();
        try {
          const P = r.scan(k);
          T = !0, s.scans++, s.ms += a() - L, P.found && (s.hits++, _.push(...P.boxes));
        } catch {
        }
      }
    }
    const I = [], R = /* @__PURE__ */ new Set();
    for (let k = 0; k < _.length; k++) {
      const L = k < A, P = v(_[k]), D = f(P);
      if (D && I.includes(D)) {
        L && R.add(D);
        continue;
      }
      if (D) {
        if (D.x = P.x, D.y = P.y, D.w = P.w, D.h = P.h, D.miss = 0, D.hits++, D.lastSeenT = J(t), I.push(D), L && R.add(D), D.handle) e.onRenew(D.handle, P);
        else if (D.hits >= N.QR_CONFIRM_HITS) {
          const H = e.onConfirm(P, D.id);
          if (!H) continue;
          D.handle = H, i.confirmed++;
        }
      } else {
        const H = {
          ...P,
          hits: 1,
          miss: 0,
          handle: null,
          id: c++,
          lastSeenT: J(t),
          deepOnly: !L
        };
        o.push(H), I.push(H), L && R.add(H);
      }
    }
    for (const k of I) k.deepOnly = !R.has(k);
    i.found += _.length;
    for (let k = o.length - 1; k >= 0; k--) {
      const L = o[k];
      I.includes(L) || L.deepOnly && !T || (L.miss++, L.hits = 0, !(L.miss < N.QR_MISS_TO_FINISH) && (L.handle && e.onFinish(L.handle, L.lastSeenT), o.splice(k, 1)));
    }
    return !0;
  }
  return {
    tick: b,
    /**
     * seek 后清空跟踪：新落点与旧目标无关，留着会让 findTarget 误配。
     *
     * **在途目标必须在此收尾**：二维码 rule 不挂 tracks[si]，pipeline 的 seek
     * 处理只遍历四个先验槽，够不着它们——只丢跟踪状态会让遮蔽永远停在 live，
     * 即僵尸遮罩（实测复现：tracking 归 0 而事件仍 live、区间停在 [0,6]）。
     *
     * 收尾时刻用目标**最后被看到的视频时间**而非当前 currentTime：seeked 触发
     * 时 currentTime 已是新落点，拿它算 end 就是把刚修掉的"跨 seek 拉伸"
     * 在二维码通道上重演一遍。
     */
    reset() {
      for (const x of o) x.handle && e.onFinish(x.handle, x.lastSeenT);
      o.length = 0;
    },
    stats: () => Object.assign({}, i, {
      tracking: o.length,
      avgMs: i.scans ? +(i.ms / i.scans).toFixed(2) : 0,
      deepScans: s.scans,
      deepHits: s.hits,
      deepMs: s.scans ? +(s.ms / s.scans).toFixed(2) : 0
    }),
    get targets() {
      return o;
    }
  };
}
function ly(e) {
  return e.replace(/[|\s]/g, "").replace(/·/g, "");
}
function uy(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const o of e) n.set(o, (n.get(o) || 0) + 1);
  for (const o of t) n.set(o, (n.get(o) || 0) - 1);
  let r = 0;
  for (const o of n.values()) r += Math.abs(o);
  return r;
}
function dy(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const o of e) n.set(o, (n.get(o) || 0) + 1);
  let r = 0;
  for (const o of t) {
    const i = n.get(o) || 0;
    i > 0 && (n.set(o, i - 1), r++);
  }
  return r;
}
function Nn(e, t) {
  for (let n = Math.min(e.length, t.length); n > 0; n--)
    if (e.slice(-n) === t.slice(0, n)) return n;
  return 0;
}
function fy(e, t) {
  if (uy(e, t) < N.MARQUEE_SCROLL_MIN_DELTA) return 0;
  const n = Math.ceil(Math.min(e.length, t.length) * N.MARQUEE_SCROLL_MIN_OVERLAP);
  if (dy(e, t) < n) return 0;
  const r = Nn(e, t), o = Nn(t, e);
  return r >= n && r > o ? -1 : o >= n && o > r ? 1 : 0;
}
function hy(e) {
  const t = Array.from({ length: e }, () => ({
    text: "",
    y: 0,
    textAt: 0,
    changes: 0,
    changeAt: 0,
    direction: 0
  }));
  function n(s, a, c) {
    const l = t[s], u = a ? ly(a.text) : "";
    if (!a || u.length < N.OCR_MIN_TEXT_LEN || a.box.w < N.MARQUEE_SCROLL_MIN_W) {
      l.text = "", l.changes = 0, l.direction = 0;
      return;
    }
    l.text && c - l.textAt > N.MARQUEE_SCROLL_GAP_MS && (l.text = "");
    const d = Math.abs(a.box.y - l.y) <= N.MARQUEE_SCROLL_MAX_DY;
    if (l.text) {
      const h = d ? fy(l.text, u) : 0;
      h ? (l.changes = l.direction === 0 || l.direction === h ? l.changes + 1 : 1, l.direction = h, l.changeAt = c) : (l.changes = 0, l.direction = 0);
    }
    l.text = u, l.y = a.box.y, l.textAt = c;
  }
  function r(s) {
    return t[s].changes >= N.MARQUEE_SCROLL_CONFIRM_CHANGES;
  }
  function o(s, a) {
    const c = t[s];
    return c.text.length > 0 && a - c.textAt <= N.MARQUEE_SCROLL_GAP_MS && a - c.changeAt <= N.MARQUEE_SCROLL_STALL_MS;
  }
  function i() {
    for (const s of t)
      s.text = "", s.y = 0, s.textAt = 0, s.changes = 0, s.changeAt = 0, s.direction = 0;
  }
  return {
    observe: n,
    confirmed: r,
    alive: o,
    reset: i,
    stats: () => t.map((s) => ({ changes: s.changes, text: s.text }))
  };
}
function py(e) {
  const t = e.replace(/[\s|]/g, "");
  if (!t.length) return 0;
  let n = 0;
  for (const r of t) r === "·" && n++;
  return n / t.length;
}
function my(e) {
  const t = e.replace(/[\s|·]/g, "");
  let n = 0;
  for (const r of t) /[\u4e00-\u9fff]/.test(r) && n++;
  return n;
}
function gy(e) {
  const t = e.replace(/[\s|]/g, "");
  if (!t.length) return 0;
  let n = 0;
  for (const r of t) /[0-9a-z.]/i.test(r) && n++;
  return n / t.length;
}
function yy(e) {
  return py(e) >= N.MARQUEE_FOREIGN_MIN_UNK || gy(e) >= N.MARQUEE_FOREIGN_MIN_LATIN;
}
function vy(e, t) {
  return !(!t || e.replace(/[\s|]/g, "").length < N.MARQUEE_FOREIGN_MIN_RAW || !yy(e) || my(e) > N.MARQUEE_FOREIGN_MAX_CJK || t.w < N.MARQUEE_FOREIGN_MIN_W || t.h > N.MARQUEE_FOREIGN_MAX_H || t.h <= 0 || t.w / t.h < N.MARQUEE_FOREIGN_MIN_ASPECT || t.y > N.MARQUEE_FOREIGN_MAX_Y);
}
function wy(e, t) {
  const n = t - e, r = Math.abs(n);
  return r < N.MARQUEE_FOREIGN_MIN_DX || r > N.MARQUEE_FOREIGN_MAX_DX ? 0 : n < 0 ? -1 : 1;
}
function by(e) {
  return e.replace(/[\s|]/g, "");
}
function ps(e) {
  return e.replace(/·/g, "");
}
function Ey(e, t) {
  if (!e || e === t) return -1;
  const n = ps(e), r = ps(t);
  if (n.length < N.MARQUEE_FOREIGN_MIN_SKELETON || r.length < N.MARQUEE_FOREIGN_MIN_SKELETON) return -1;
  if (n === r) return 0;
  const o = Math.ceil(Math.min(n.length, r.length) * N.MARQUEE_SCROLL_MIN_OVERLAP), i = Nn(n, r), s = Nn(r, n);
  return i !== s && Math.max(i, s) >= o ? 1 : -1;
}
function Mt() {
  return {
    x: 0,
    y: 0,
    compact: "",
    changes: 0,
    direction: 0,
    textAt: 0,
    changeAt: 0,
    ready: !1,
    held: !1,
    misses: 0
  };
}
function xy(e) {
  const t = Array.from({ length: e }, Mt);
  function n(a, c, l, u) {
    const d = t[a];
    if (!vy(c, l)) {
      if (!d.held) {
        t[a] = Mt();
        return;
      }
      d.misses++, d.misses >= N.MARQUEE_FOREIGN_MISS_RESET && (t[a] = Mt());
      return;
    }
    d.misses = 0;
    const h = l, p = by(c);
    if (d.ready && u - d.textAt > N.MARQUEE_FOREIGN_GAP_MS && (d.changes = 0, d.direction = 0), d.ready)
      if (Math.abs(h.y - d.y) > N.MARQUEE_FOREIGN_MAX_DY)
        d.held || (d.changes = 0, d.direction = 0);
      else {
        const m = wy(d.x, h.x);
        if (m)
          d.changes = d.direction === 0 || d.direction === m ? d.changes + 1 : 1, d.direction = m, d.changeAt = u;
        else {
          const g = Ey(d.compact, p);
          g === 1 ? (d.changes += 1, d.changeAt = u) : g === -1 && !d.held && (d.changes = 0, d.direction = 0);
        }
      }
    d.x = h.x, d.y = h.y, d.compact = p, d.textAt = u, d.ready = !0, d.changes >= N.MARQUEE_FOREIGN_CONFIRM_CHANGES && (d.held = !0);
  }
  function r(a) {
    return t[a].held || t[a].changes >= N.MARQUEE_FOREIGN_CONFIRM_CHANGES;
  }
  function o(a, c) {
    const l = t[a];
    return l.ready && c - l.textAt <= N.MARQUEE_FOREIGN_GAP_MS;
  }
  function i(a) {
    t[a] && (t[a] = Mt());
  }
  function s() {
    for (let a = 0; a < t.length; a++) t[a] = Mt();
  }
  return { observe: n, confirmed: r, alive: o, clear: i, reset: s };
}
const ms = globalThis, Sy = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
vt("jsQR.js");
const My = "chi_sim+eng", gs = /([a-z0-9]{2,}\s*[^a-z0-9\s]\s*|\d{3,}\s*)c\s*[o0]\s*m/i, Ay = ["彩票", "棋牌", "家乐", "六合", "金花", "龙虎", "红黑", "捕鱼", "赛车", "麻将", "骰宝", "牛牛", "首存", "快3", "站长", "主营", "网址", "注册"], _y = ["娱乐", "电子", "体育", "平台", "游戏", "存款", "提款", "到账", "直营", "大额", "信誉", "真人", "官网", "官方", "优惠", "推荐", "赞助"], Ty = 300;
function Ze() {
  const e = new Error("fallback OCR loading aborted");
  return e.name = "AbortError", e;
}
function ys(e, t, n) {
  return new Promise((r, o) => {
    if (n?.aborted) {
      o(Ze());
      return;
    }
    const i = document.createElement("script"), s = () => n?.removeEventListener("abort", a), a = () => {
      s(), i.remove(), o(Ze());
    };
    i.src = e, i.onload = () => {
      s(), r(t());
    }, i.onerror = () => {
      s(), o(new Error(e + " 加载失败"));
    }, n?.addEventListener("abort", a, { once: !0 }), document.head.appendChild(i);
  });
}
function ky(e, t, n, r) {
  return !!e || t >= 1 && n >= 2 || r < Ty && n >= 2;
}
function Ly(e, t) {
  let n = null, r = null;
  function o() {
    return n || (n = ys(
      Sy,
      () => ms.Tesseract.createWorker(My),
      t
    ).then(async (c) => {
      const l = await c;
      if (t?.aborted)
        throw await l?.terminate?.(), Ze();
      return t?.addEventListener("abort", () => {
        l?.terminate?.();
      }, { once: !0 }), l;
    })), n;
  }
  function i() {
    return r || (r = ys(vt("jsQR.js"), () => ms.jsQR, t)), r;
  }
  async function s(c) {
    if (t?.aborted) throw Ze();
    const l = e.videoWidth, u = e.videoHeight, d = Math.round(l * c.x / 100), h = Math.round(u * c.y / 100), p = Math.max(1, Math.round(l * c.w / 100)), m = Math.max(1, Math.round(u * c.h / 100)), g = Math.max(1, Math.min(2, 1e3 / p)), y = document.createElement("canvas");
    y.width = Math.max(1, Math.round(p * g)), y.height = Math.max(1, Math.round(m * g));
    const w = y.getContext("2d", { willReadFrequently: !0 });
    w.drawImage(e, d, h, p, m, 0, 0, y.width, y.height);
    try {
      const M = await i(), E = w.getImageData(0, 0, y.width, y.height), S = M(E.data, E.width, E.height);
      if (S) return { qr: !0, data: S.data || "", text: "" };
    } catch (M) {
      if (t?.aborted) throw Ze();
      console.warn("[AdOcr] jsQR 不可用，跳过二维码检测:", M.message);
    }
    let v = null;
    try {
      const M = tl(w, y.width, y.height);
      if (M.domain)
        return or.liteDomain++, console.info("[AdOcrLite] 域名命中(自研):", M.digits + ".com", "text=", M.text), { qr: !1, lite: !0, text: M.digits + ".com" };
      v = M;
    } catch (M) {
      console.warn("[AdOcrLite] 失败，回退 tesseract:", M.message);
    }
    const f = await o();
    if (t?.aborted) throw Ze();
    const { data: b } = await f.recognize(y), x = (b.text || "").replace(/\s+/g, "");
    return v && gs.test(x) && (or.tessOnly++, console.info("[AdOcrLite] A/B 假阴性: tess=", x.slice(0, 40), "lite=", v.text)), { qr: !1, text: x };
  }
  async function a(c, l) {
    const u = vo(e), d = Math.max(1, l || 1);
    try {
      const h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
      let m = null, g = "";
      for (let v = 0; v < d; v++) {
        if (t?.aborted) throw Ze();
        if (v && await new Promise((x) => setTimeout(x, 1e3)), !u()) return { pass: !1, qr: !1, domain: !1, match: null, hits: 0, text: "" };
        const f = await s(c);
        if (f.qr) return { pass: !0, qr: !0, domain: !1, match: "二维码", hits: 0, text: f.data ?? "" };
        if (f.lite) return { pass: !0, qr: !1, domain: !0, match: f.text, hits: 0, text: f.text };
        g += (v ? "|" : "") + f.text;
        const b = f.text.match(gs);
        b && !m && (m = b[0], or.tessDomain++);
        for (const x of Ay) f.text.includes(x) && h.add(x);
        for (const x of _y) f.text.includes(x) && p.add(x);
      }
      const y = h.size + p.size, w = ky(m, h.size, y, J(e));
      return {
        pass: w,
        qr: !1,
        domain: !!m,
        // 域名命中＝铁证，自动化打分权重最高
        match: m || (w ? [...h, ...p].slice(0, 3).join("·") : null),
        hits: y,
        text: g,
        strong: [...h]
        // 老线词表的强词：顶部静止顶栏判据要它（top-policy.ts）
      };
    } catch (h) {
      return t?.aborted || console.warn("[AdOcr] OCR 不可用，仅按启发式信号打分:", h.message), { pass: !1, error: !0, qr: !1, domain: !1, match: null, hits: 0, text: "" };
    }
  }
  return { verify: a };
}
const Ry = /* @__PURE__ */ new Set(["builtin", "crowd"]);
function vs(e, t, n, r) {
  const o = Math.max(e, n), i = Math.min(t, r);
  return i > o ? i - o : 0;
}
function Iy(e, t) {
  const n = vs(e.x, e.x + e.w, t.x, t.x + t.w) * vs(e.y, e.y + e.h, t.y, t.y + t.h), r = Math.min(e.w * e.h, t.w * t.h);
  return r > 0 && n / r >= 0.5;
}
function sr(e, t, n) {
  return !(n.w > 0) || !(n.h > 0) ? !1 : e.some((r) => Ry.has(r.source || "") && r.mode !== "skip" && t >= r.start && t < r.end && Iy(r, n));
}
function Ny(e) {
  const { art: t, video: n, shield: r, tracks: o, state: i, reporter: s, onRender: a, onRuleGone: c, fitMemory: l } = e, u = {};
  function d(f, b, x) {
    let M = kn(n, f, u);
    const E = Pr(G[x], G, o[x].ironclad);
    M && E && (M = Gi(M, E)), M && (f.x = M.x, f.w = M.w);
    const S = Bi(f, E, o[x].ironclad);
    if (f.x = S.x, f.w = S.w, G[x].marquee) return;
    const _ = No(n, f, u);
    !_ || !Kp(_.h, b, Ct) || (f.y = _.y, f.h = _.h);
  }
  function h(f, b, x, M, E) {
    if (ce(n)) return;
    const S = o[f], _ = J(n), A = Gp(G[f], b, !!M);
    if (sr(r.rules, _, A)) return;
    if (S.lastEvT = _, _0(S, _)) {
      S.rule = S.lastFin, S.rule.end = +(_ + N.GRACE_S + N.RULE_RECHECK_MS / 1e3).toFixed(1), hs(S), r.rules.includes(S.rule) || r.add(S.rule);
      const P = i.events.find((D) => D.rule === S.rule);
      P && (P.live = !0, S.ev = P), a();
      return;
    }
    const T = G[f].marquee, I = !!G[f].subtitle, R = !!S.ironclad && he(G[f]), k = R0(_, E), L = {
      start: Math.max(0, +(k - N.PAD_S).toFixed(1)),
      end: +(k + N.GRACE_S + N.RULE_RECHECK_MS / 1e3).toFixed(1),
      x: +A.x.toFixed(1),
      y: +A.y.toFixed(1),
      w: +A.w.toFixed(1),
      h: +A.h.toFixed(1),
      source: "auto-cnn",
      auto: !0,
      marquee: T,
      subtitle: I,
      effect: Ot(A.h, { marquee: T, corner: R, subtitle: I }),
      // 自动分档的结果单独留底：特效被强制成某一档后再切回"自动"靠它复原
      autoEffect: Ot(A.h, { marquee: T, corner: R, subtitle: I, ignoreOverride: !0 }),
      // 抠字回退时把左侧官网/黄字网址并进掩码（Sauvola 主极性在 QR 上够不着）
      inkBoost: R,
      ...Mo(G[f])
    };
    M && !hc(G[f]) && d(L, A.h, f), r.add(L), S.rule = L, S.ev = p(
      G[f].name,
      L,
      b,
      x,
      _,
      S.streak > 0 ? "CNN引导" : "OCR巡逻"
    ), a();
  }
  function p(f, b, x, M, E, S) {
    i.byVia[S] = (i.byVia[S] ?? 0) + 1;
    const _ = M === S ? M : M + "·" + S, A = {
      live: !0,
      rule: b,
      at: E,
      slot: f,
      why: _,
      box: x,
      fid: s.confirm(x, M, S)
    };
    return i.events.unshift(A), i.events.length > N.EVENTS_MAX && i.events.pop(), t.notice.show = "⛨ " + f + " 广告已屏蔽（" + M + "）", A;
  }
  function m(f) {
    if (ce(n)) return null;
    const b = J(n);
    if (sr(r.rules, b, f)) return null;
    const x = {
      start: Math.max(0, +(b - N.PAD_S).toFixed(1)),
      end: +(b + N.GRACE_S).toFixed(1),
      x: f.x,
      y: f.y,
      w: f.w,
      h: f.h,
      source: "auto-qr",
      auto: !0,
      effect: Ot(f.h)
    };
    return r.add(x), { rule: x, ev: p("二维码", x, f, "二维码", b, "二维码") };
  }
  function g(f, b, x, M) {
    if (!b) return;
    const E = o[f];
    if (!E.lastFinIronclad || sr(r.rules, x, b)) return;
    const S = {
      start: Math.max(0, +(x - N.PAD_S).toFixed(1)),
      end: +(x + N.GRACE_S).toFixed(1),
      x: b.x,
      y: b.y,
      w: b.w,
      h: b.h,
      source: b.source,
      auto: !0,
      effect: b.effect,
      flushLeft: b.flushLeft,
      flushRight: b.flushRight,
      inkBoost: b.inkBoost
    };
    b.end = A0(b.start, b.end, S.start), r.add(S), E.rule = S, E.ev = null, E.lastEvT = x, E.lastEvW = M, E.probation = !0, E.probationAt = M, E.marqueeBacked = !1, E.fixedTop = !1, E.lastFin = null, E.lastFinT = 0, hs(E), he(G[f]) && ul(E, l?.get(G[f].name) ?? null);
  }
  function y(f) {
    const b = o[f];
    if (!b.rule) return;
    b.lastFinIronclad = b.ironclad, b.lastFinIronclad ? (b.rule.end = +Math.max(b.rule.start + 1, Math.min(b.rule.end, b.lastEvT + 2)).toFixed(1), b.lastFin = b.rule, b.lastFinT = J(n)) : (r.remove(b.rule), b.lastFin = null, b.lastFinT = 0);
    const x = i.events.find((M) => M.rule === b.rule);
    x && (x.live = !1), b.lastFinIronclad && he(G[f]) && l?.remember(G[f].name, b.rule, b.cornerEdges ?? [], b.cornerBeats ?? 0), b.rule = null, b.ev = null, b.ocr = "none", b.cnnBacked = !1, b.miss = 0, b.vetoStreak = 0, b.probation = !1, b.finishProbe = !1, b.ironclad = !1, b.marqueeBacked = !1, b.fixedTop = !1, ds(b), c?.(f), a();
  }
  function w(f) {
    r.remove(f.rule), r.reportUndo && r.reportUndo(f.rule), s.revoke(f.box, f.fid);
    const b = G.findIndex((M) => M.name === f.slot), x = o[b];
    x && (x.rule = null, x.ev = null, x.vetoUntil = performance.now() + N.VETO_COOL_MS, x.ironclad = !1, x.marqueeBacked = !1, x.fixedTop = !1, he(G[b]) && l?.miss(G[b].name), ds(x), c?.(b)), f.live = !1, f.undone = !0, a();
  }
  function v(f, b) {
    let x = kn(n, f, u);
    if (!x) return;
    const M = Pr(G[b], G, o[b].ironclad);
    if (M) {
      const A = Gi(x, M);
      if (!A) return;
      x = A;
    }
    const E = Math.min(f.x, x.x), S = Math.max(f.x + f.w, x.x + x.w), _ = Bi(
      { x: +E.toFixed(1), w: +(S - E).toFixed(1) },
      M,
      o[b].ironclad
    );
    f.x = _.x, f.w = _.w;
  }
  return { confirmBlock: h, confirmQr: m, emitEvent: p, reopenAfterSeek: g, finishBlock: y, undo: w, regrowHorizontal: v };
}
const Oy = "./dist/player_compute.wasm";
async function Py(e, t, n) {
  try {
    const r = await Xc(nt(Oy), n);
    if (n?.aborted || !r) return e;
    $r(r);
    const o = await (await fetch(
      nt(t),
      n ? { signal: n } : void 0
    )).json();
    if (n?.aborted) return e;
    const i = new Float32Array(
      Uint8Array.from(atob(o.input_b64), (c) => c.charCodeAt(0)).buffer
    ), s = new Wc(e), a = s.tryAccelerate(r, i, o.tolerance || 1e-5);
    return a.ok ? (console.info("[Shield] 计算核已启用，前向互校最大误差 %s", a.maxDiff.toExponential(2)), s) : (console.warn("[Shield] 计算核互校未通过，前向留在 JS：%s（maxDiff=%s）", a.reason, a.maxDiff), e);
  } catch (r) {
    return $r(null), n?.aborted || console.warn("[Shield] 计算核挂载失败，全部走 JS：", r), e;
  }
}
function Cy(e, t, n, r, o) {
  return e(), t(n()), {
    tickTimer: setInterval(e, r),
    pumpTimer: setInterval(() => t(n()), o)
  };
}
const ws = 160, bs = 90;
function Fy(e) {
  const t = G.find((r) => r.marquee);
  let n = null;
  return () => {
    const r = e.videoWidth, o = e.videoHeight;
    if (!t || !r || !o || e.readyState < 2) return null;
    try {
      return n || (n = document.createElement("canvas"), n.width = ws, n.height = bs), n.getContext("2d").drawImage(
        e,
        r * t.x / 100,
        o * t.y / 100,
        r * t.w / 100,
        o * t.h / 100,
        0,
        0,
        ws,
        bs
      ), n.toDataURL("image/jpeg", 0.7);
    } catch {
      return null;
    }
  };
}
function Dy(e, t) {
  const n = Fy(t.video);
  return (r) => {
    try {
      const o = performance.now();
      e.record(r, {
        wall: Date.now(),
        vt: J(t.video),
        slot: G[r.si]?.name ?? String(r.si),
        scroll: t.scroll ? t.scroll.stats() : null,
        foreign: t.foreign ? G.map((i, s) => ({ confirmed: t.foreign.confirmed(s), alive: t.foreign.alive(s, o) })) : null,
        thumb: n()
      });
    } catch (o) {
      console.warn("[Shield][rec] 录制失败，已跳过本行:", o.message);
    }
  };
}
function $y(e, t, n, r) {
  r = r || {};
  let o = !1;
  const i = new AbortController(), s = nt(r.modelUrl || "./models/adnet.emm"), a = nt(r.goldenUrl || "./models/adnet.golden.json");
  let c = null, l = 0.5, u = N.CAND_TH_CAP, d = null, h = null, p = null, m = performance.now() + N.BLITZ_MS, g = -1, y = 0, w = null;
  const v = (F) => !!G[F].marquee && !E[F].rule && (E[F].ocr === "veto" || E[F].ocr === "weak"), f = O0({
    slots: G.length,
    run: (F, O) => w.run(F, O),
    // 跑马灯快速重扫：读到"有字无证据"且未在屏蔽中 → 文字在滚动，收紧重扫
    // 早逮滚入的域名（tracks 在下方赋值，闭包只在 pump 时求值，不受声明顺序影响）
    discoverMin: (F) => v(F) ? N.MARQUEE_RESCAN_MS : N.DISCOVER_MIN_MS,
    // 同一信号的另一面：不止"允许早点扫"，还要"轮到时优先给它"。
    // 实测（片源 3551cg，广告起点 180s）：顶部槽读到字之后仍连续 6 次 veto、
    // 耗时 25 秒才定案，而这 6 次的间隔是 3.8s——瓶颈在**排队**不在节流，
    // 只放开 MARQUEE_RESCAN_MS(0.8s) 一点用没有。饿死由调度器的 starving 闸兜住
    // 字幕槽屏蔽中同理：复验周期放到 1s 也要排得上队（S1-d，见 tracker.subtitleTail）
    priority: (F) => v(F) ? N.MARQUEE_PRIORITY : Wt(G[F]) && E[F].rule ? N.SUBTITLE_PRIORITY : 1
  }), b = gg({
    video: n,
    ...r.modelBase ? { modelBase: r.modelBase } : {},
    ...r.lexiconUrl ? { lexiconUrl: r.lexiconUrl } : {},
    // 兜底 OCR（tesseract + jsQR，端侧引擎失败时的最后一档）。原先惰性取老线全局量，
    // 转 ESM 后恒在模块图里——但它内部是**懒加载**的，不用就不下载脚本
    fallback: Ly(n, i.signal),
    signal: i.signal
  });
  b.warmup();
  const x = vg({
    art: e,
    video: n,
    enabled: r.feedback !== !1,
    // 默认打自家 `/api/feedback`（Go 侧已实装，ADR-012 §8）。此前默认是
    // `http://localhost:8940/api/feedback`——那是 Python 标注工作台，
    // 与 ocr-client 早就拔掉的服务端依赖同一个毛病：生产环境根本没有那台机器，
    // 于是这条"人在回路的金标"链路在线上一直是死的（404 被端侧 catch 吞掉）。
    // 本地要把反馈喂给 Python 训练管线，显式传那个地址即可。
    feedbackApi: r.feedbackApi || ao("/api/feedback"),
    modelVer: () => c ? c.header.model_ver : null
  }), M = {
    modelVer: "加载中…",
    ms: 0,
    peak: 0,
    ocrRuns: 0,
    ocrHits: 0,
    byVia: { CNN引导: 0, OCR巡逻: 0, 二维码: 0 },
    events: [],
    slots: G.map((F) => ({ name: F.name, st: "idle" }))
  }, E = b0(G.length, we.GW * we.GH);
  M.tracks = E, M.schedStats = () => f.stats(), r.interstitials && (M.interstitials = r.interstitials);
  const S = hy(G.length), _ = xy(G.length), { confirmBlock: A, confirmQr: T, emitEvent: I, reopenAfterSeek: R, finishBlock: k, undo: L, regrowHorizontal: P } = Ny({
    art: e,
    video: n,
    shield: t,
    tracks: E,
    state: M,
    reporter: x,
    onRender: () => D.render(),
    onRuleGone: (F) => _.clear(F),
    fitMemory: r.fitMemory
  }), D = bg(r.hud === !0, M, L);
  M.scrollStats = () => S.stats(), w = iy({
    tracks: E,
    state: M,
    video: n,
    ocrClient: b,
    signal: i.signal,
    onConfirm: A,
    onFinish: k,
    onEmit: I,
    onRender: () => D.render(),
    onRegrow: P,
    scroll: S,
    foreign: _,
    fitMemory: r.fitMemory,
    ...r.recorder ? { onOcrRun: Dy(r.recorder, { video: n, scroll: S, foreign: _ }) } : {},
    ...r.hud ? { onOcrText: (F, O) => console.info("[Shield][OCR]", G[F].name, O) } : {}
  });
  let H = -1;
  function K() {
    m = performance.now() + N.SEEK_BLITZ_MS, d = null;
    const F = J(n), O = performance.now();
    H = F, ee && ee.reset(), S.reset(), _.reset(), E0(E).forEach((q) => {
      const Y = E[q].rule, C = M0(Y, F, O, E[q].lastEvW || 0);
      if (C !== "keep") {
        if (C === "extend") {
          Y.end = +(F + N.GRACE_S).toFixed(1);
          return;
        }
        k(q), !ce(n) && (G[q].wide || G[q].subtitle && Y && !S0(Y, F) || R(q, Y, F, O));
      }
    });
  }
  n.addEventListener("seeking", K);
  const W = () => {
    Math.abs(J(n) - H) > 1 && K();
  };
  n.addEventListener("seeked", W), (async () => {
    try {
      const F = await Io(s, i.signal);
      if (o) return;
      if (!(await F.selftest(a, i.signal)).pass) {
        M.modelVer = "自检失败，已禁用", c = null;
        return;
      }
      if (c = await Py(F, a, i.signal), o) return;
      const q = c.header.grid;
      if (q && (q.w !== we.GW || q.h !== we.GH)) {
        we.rebuild(q.w, q.h);
        for (const Y of E) Y.cells = new Uint8Array(we.GW * we.GH);
        console.info("[Shield] 网格随模型重建为 %dx%d", q.w, q.h);
      }
      l = c.header.recommended_th || 0.5, u = Math.min(N.CAND_TH_CAP, l * N.CAND_TH_RATIO), M.modelVer = c.header.model_ver + " 候选@" + u.toFixed(2) + "/严格@" + l.toFixed(2) + (Bc() ? " · wasm" : " · js");
    } catch (F) {
      o || (M.modelVer = "模型加载失败: " + F.message);
    }
    o || D.render();
  })();
  const z = r.frameSource || yg(n);
  function Q(F, O, q) {
    f.request(F, { mode: q, box: O });
  }
  function ie() {
    const F = N.PATROL_ORDER;
    for (let O = 0; O < F.length; O++) {
      const q = F[O], Y = E[q];
      Y.rule || f.busy(q) || Q(q, pn(Y.cells), "discover");
    }
  }
  function se(F) {
    const O = G.map(() => 0), q = G.map(() => 0);
    let Y = 0;
    for (let C = 0; C < F.length; C++) {
      const U = we.cellSlot[C], B = F[C] * we.cellW[C];
      U >= 0 && B > q[U] && (q[U] = B), !(B < u) && (U >= 0 ? O[U]++ : Y++);
    }
    return { hot: O, peak: q, outHot: Y };
  }
  function V(F, O, q, Y) {
    const C = E[F], U = M.slots[F];
    if (C.rule) {
      const oe = performance.now();
      if (C.cnnBacked = !0, N0(C) && Wr(C, J(n), oe), oe - C.ocrAt > as(G[F]) && Q(F, q, "recheck"), Br(C, oe, G[F])) {
        k(F), C.streak = 0, C.cells.fill(0), U.st = "idle";
        return;
      }
      U.st = "block";
      return;
    }
    if (performance.now() < C.vetoUntil) {
      U.st = "veto";
      return;
    }
    if (U.st = "cand", C.streak >= 1 && (C.ocr === "none" || C.ocr === "weak" && performance.now() - C.ocrAt > N.RULE_RECHECK_MS) && Q(F, q, "discover"), G[F].subtitle || C.streak < N.HOLD_TICKS || C.ocr !== "silent" || Y < l) return;
    let B = 0, ne = 0;
    if (O.overlay)
      for (let oe = 0; oe < O.heat.length; oe++) C.cells[oe] && (B += O.overlay[oe], ne++);
    (!ne || B / ne < N.OVERLAY_MAX) && A(F, q ?? we.slotRect(F), "CNN持续" + C.streak + "拍·无字");
  }
  function te(F) {
    const O = E[F], q = M.slots[F];
    O.gone++, O.rule ? (q.st = "block", performance.now() - O.ocrAt > as(G[F]) && Q(F, pn(O.cells), "recheck"), Br(O, performance.now(), G[F]) && (k(F), O.streak = 0, O.cells.fill(0))) : O.gone >= N.GONE_TICKS && (O.streak = 0, O.cells.fill(0), O.ocr !== "veto" && (O.ocr = "none"), q.st = performance.now() < O.vetoUntil ? "veto" : "idle");
  }
  const ee = cy({
    video: n,
    onConfirm(F) {
      return T(F);
    },
    onRenew(F, O) {
      F.rule.end = +(J(n) + N.GRACE_S).toFixed(1), Object.assign(F.rule, mc(F.rule, O));
    },
    // lastSeenT 由 qr-patrol 给出（目标最后被看到的视频时刻），不取
    // video.currentTime——seek 后者已跳到新落点，会把区间拉成横跨 seek
    onFinish(F, O) {
      F.rule.end = +Math.max(F.rule.start + 1, O + 2).toFixed(1), F.ev.live = !1, D.render();
    }
  });
  ee && (M.qrStats = () => ee.stats());
  function ae() {
    if (ce(n)) {
      d = null;
      return;
    }
    if (ee && ee.tick(performance.now()), n.paused) {
      if (J(n) !== g && (g = J(n), y = N.PAUSED_SCAN_TICKS), y <= 0) return;
      y--;
    } else
      g = -1;
    if (c) {
      const F = z();
      if (F) {
        d || (d = F);
        const O = c.infer(F, d);
        d = F, M.ms = O.ms, M.peak = O.max;
        const { hot: q, peak: Y } = se(O.heat);
        M.slotPeak = Y;
        for (let C = 0; C < G.length; C++) {
          const U = E[C];
          if (U.rule && (U.rule.end = Math.max(U.rule.end, +(J(n) + 3).toFixed(1))), q[C] > 0) {
            U.gone = 0, U.streak++;
            for (let B = 0; B < O.heat.length; B++)
              we.cellSlot[B] === C && O.heat[B] * we.cellW[B] >= u && (U.cells[B] = 1);
            V(C, O, pn(U.cells), Y[C]);
          } else
            te(C);
        }
      }
    }
    ie(), D.tick();
  }
  return { tickTimer: h, pumpTimer: p } = Cy(ae, (F) => {
    ce(n) || f.pump(F);
  }, () => performance.now() < m, N.TICK_MS, N.OCR_PUMP_MS), {
    state: M,
    get canUndo() {
      return M.events.some((F) => F.live);
    },
    undoLatest() {
      const F = [...M.events].reverse().find((O) => O.live);
      F && L(F);
    },
    stop(F = !1) {
      o || (o = !0, i.abort(), F && E.forEach((O, q) => k(q)), h && clearInterval(h), p && clearInterval(p), n.removeEventListener("seeking", K), n.removeEventListener("seeked", W), D.remove());
    }
  };
}
const Uy = 2e3;
function Hy(e, t) {
  const n = e.res || {};
  return {
    wall: t.wall,
    vt: +t.vt.toFixed(2),
    slot: t.slot,
    mode: e.mode,
    n: e.n,
    verdict: e.verdict,
    text: n.text || "",
    lines: (n.lines || []).map((r) => ({ text: r.text, box: r.box ?? null })),
    row: n.row ?? null,
    textBox: n.textBox ?? null,
    adBox: n.adBox ?? null,
    scroll: t.scroll,
    foreign: t.foreign,
    thumb: t.thumb
  };
}
function By(e) {
  const t = Math.max(1, Math.floor(e)), n = [];
  let r = 0, o = 0;
  return {
    push(i) {
      if (n.length < t) {
        n.push(i);
        return;
      }
      n[r] = i, r = (r + 1) % t, o++;
    },
    items: () => n.slice(r).concat(n.slice(0, r)),
    get size() {
      return n.length;
    },
    get dropped() {
      return o;
    },
    clear() {
      n.length = 0, r = 0, o = 0;
    }
  };
}
function Gy(e) {
  return e.map((t) => JSON.stringify(t) + `
`).join("");
}
function Wy(e = {}) {
  const t = By(e.cap ?? Uy);
  return {
    record(n, r) {
      t.push(Hy(n, r));
    },
    dump: () => Gy(t.items()),
    rows: () => t.items(),
    get size() {
      return t.size;
    },
    get dropped() {
      return t.dropped;
    },
    clear: () => t.clear()
  };
}
const on = "shield.fitMemory";
function qy(e = {}) {
  const t = e.now ?? (() => Date.now()), n = e.store === void 0 ? void 0 : e.store;
  let r = null, o = "";
  const i = () => (r || (r = Uo(qg(n === void 0 ? We(on) : We(on, n)), t())), r), s = (a) => {
    r = a;
    const c = JSON.stringify(a);
    n === void 0 ? Ut(on, c) : Ut(on, c, n);
  };
  return {
    get identity() {
      return o;
    },
    bind(a) {
      o = je(a) || a.trim();
    },
    get(a) {
      if (!o) return null;
      const c = Xg(i(), o, a, t());
      return c && (r = Vg(i(), o, t())), c;
    },
    remember(a, c, l, u) {
      if (!o) return;
      const d = Kg(i(), o, a, { box: c, edges: l, beats: u }, t());
      d !== r && s(d);
    },
    miss(a) {
      if (!o) return;
      const c = zg(i(), o, a, t());
      c !== r && s(c);
    }
  };
}
vt("ort.min.js");
const Xy = /* @__PURE__ */ new Set([
  "auto",
  "glyph",
  "mirror",
  "blur",
  "mosaic",
  "black"
]);
function Ky(e) {
  return typeof e == "string" && Xy.has(e);
}
function zy(e = {}) {
  let t = "off", n = null, r = null, o = null, i = null, s = null, a = null, c = "", l = !0, u = null, d = e.enabled !== !1, h = e.detect === !1 ? "MANUAL_ONLY" : "SMART", p = e.sharedRules !== !1;
  const m = e.record === !0 ? Wy() : null, g = e.fitMemory === !1 ? null : qy(), y = {
    get detector() {
      return o;
    },
    get engine() {
      return n;
    },
    get zones() {
      return r;
    },
    config: N,
    compute: ym,
    recorder: m,
    fitMemory: g
  }, w = (S = !1) => {
    o?.stop?.(S), o = null;
  }, v = () => {
    r?.setEnabled?.(!1);
  }, f = () => {
    r?.stop?.(), r = null;
  }, b = () => {
    !d || !a || !n || (r ? r.setEnabled?.(!0) : r = t0(a, n, { controls: e.controls !== !1 }));
  }, x = () => {
    !l || !d || h !== "SMART" || o || !a || !s || !n || (o = $y(a, n, a.video, {
      ...e.detectOpts ?? {},
      feedback: e.feedback !== !1,
      hud: e.hud === !0,
      ...m ? { recorder: m } : {},
      ...g ? { fitMemory: g } : {},
      interstitials: () => s?.consume(Za)?.() ?? []
    }));
  }, M = () => {
    i?.stop(), i = null, e.onInterstitialRemoved?.("shared-rule");
  }, E = () => {
    e.pollSharedRules !== !1 && (!d || !p || i || !c || !n || !s || (i = Vd({
      shield: n,
      videoUrl: c,
      ...e.onInterstitial ? { onInterstitial: e.onInterstitial } : {},
      notice: (S, _) => s?.adapter.notice(S, _)
    })));
  };
  return {
    name: "shield",
    get effect() {
      return N.EFFECT_OVERRIDE || "auto";
    },
    setEffect(S, _) {
      if (Ky(S)) {
        N.EFFECT_OVERRIDE = S === "auto" ? null : S;
        for (const A of n?.rules ?? []) {
          const T = Wp(S, A);
          T && (A.effect = T);
        }
        _?.persist && Ut("ui.effectOverride", S);
      }
    },
    configure(S) {
      S.effect && this.setEffect(S.effect), S.enabled !== void 0 && (d = S.enabled), S.mode && (h = S.mode), S.sharedRules !== void 0 && (p = S.sharedRules), n?.setEnabled?.(d), d ? b() : v(), !d || h === "MANUAL_ONLY" ? w() : x(), !d || !p ? M() : E();
    },
    openManual(S) {
      d && (S === "quick" ? r?.picker?.show?.() : n?.editor?.start?.());
    },
    openRules() {
      d && n?.panel?.toggle?.();
    },
    undoLatest() {
      d && o?.undoLatest?.();
    },
    retarget(S) {
      const _ = S.trim();
      if (!_) return;
      if (je(_) !== je(c)) {
        w(!0), u?.();
        const T = a?.video;
        if (l = !T, T) {
          const I = () => {
            u?.(), l = !0, x();
          };
          u = () => {
            T.removeEventListener("loadeddata", I), u = null;
          }, T.addEventListener("loadeddata", I, { once: !0 });
        }
      }
      n?.retarget?.(_), g?.bind(_), c !== _ && (c = _, M(), E());
    },
    async register(S) {
      const _ = S.adapter;
      if (a = _.compat(), s = S, e.effect && this.setEffect(e.effect), n = Bm(a, {
        rules: e.rules ?? [],
        ...e.storageKey ? { storageKey: e.storageKey } : {},
        // exactOptionalPropertyTypes 下不能把 undefined 塞进可选属性——
        // 这条约束是对的：它逼着调用方明确"不传"与"传 undefined"的区别
        ...e.onReport ? { onReport: e.onReport } : {},
        feedback: e.feedback !== !1,
        controls: e.controls !== !1
      }), e.onObserved && typeof n.add == "function") {
        const A = n.add.bind(n);
        n.add = (T) => {
          try {
            ce(S.adapter.video) || e.onObserved?.(T);
          } catch {
          }
          return A(T);
        };
      }
      n.setEnabled?.(d), b(), S.provide(Qa, () => n.rules), S.provide(Ja, () => y), c = _.url, g?.bind(c), E(), x(), S.storageKey("shield.enabled"), t = "full";
    },
    /**
     * 干净卸载：定时器、事件监听、DOM 层三样都要退干净，否则"可插拔"只是说说。
     * 卸载顺序与装配相反——检测线在写 `engine.rules`，`zones` 的自动校准也依赖它还在。
     */
    dispose() {
      u?.(), o?.stop(), i?.stop(), f(), n?.destroy?.(), o = null, i = null, n = null, s = null, a = null, c = "", t = "off";
    },
    // 暴露当前档位与三个句柄供 HUD / 页面调试 / e2e 断言读取
    get currentTier() {
      return t;
    },
    get engine() {
      return n;
    },
    get zones() {
      return r;
    },
    get detector() {
      return o;
    },
    get ruleCount() {
      return Number(n?.rules?.length ?? 0);
    },
    get canUndo() {
      return o?.canUndo === !0;
    }
  };
}
function Vy(e) {
  const t = e.storage;
  if (!t?.get || !t?.set) return;
  const n = t.get.bind(t), r = t.set.bind(t), o = () => e.option.id || e.option.url;
  t.get = (s) => {
    const a = n(s);
    if (s !== "times" || !Le(e.video).length || !a) return a;
    const c = o();
    return typeof a[c] == "number" ? { ...a, [c]: mt(e.video, a[c]) } : a;
  };
  const i = () => {
    if (!Le(e.video).length) return;
    const s = e.layers?.["auto-playback"], a = n("times")?.[o()], c = s?.querySelector(".art-auto-playback-last");
    c && typeof a == "number" && (c.textContent = `${e.i18n.get("Last Seen")} ${e.constructor.utils.secondToTime(a)}`, s.style.display = a >= e.constructor.AUTO_PLAYBACK_MIN ? "flex" : "none");
  };
  e.on?.("ready", i), e.on?.("restart", i), t.set = (s, a) => {
    if (s !== "times" || !Le(e.video).length || !a) return r(s, a);
    const c = o(), l = { ...a };
    if (ce(e.video)) {
      const u = n("times");
      u && Object.hasOwn(u, c) ? l[c] = u[c] : delete l[c];
    } else typeof l[c] == "number" && (l[c] = J(e.video, l[c]));
    return r(s, l);
  };
}
var ar = { cssPrefix: "emp", p2pLabels: { title: "P2P", sharingActive: "开启 · 分享中", downloadOnly: "开启 · 仅下载", off: "关闭", unavailable: "不可用", acceleration: "P2P 加速", sharing: "参与分享" } };
function jy(e, t) {
  if (t.features?.p2p === !1) return e;
  const n = Array.isArray(e.settings) ? [...e.settings] : [], r = ar.p2pLabels, o = ar.cssPrefix + "-p2p";
  if (n.some((u) => u.name === o)) return e;
  const i = () => {
    try {
      return Ca(t.p2pOptions?.().config);
    } catch {
      return null;
    }
  };
  let s;
  const a = (u, d) => {
    u.disabled = d;
    const h = u.$item;
    h && (h.setAttribute("aria-disabled", String(d)), h.style.opacity = d ? "0.45" : "", h.style.pointerEvents = d ? "none" : "");
  }, c = () => {
    const u = i(), d = It(u), h = Sn();
    s.tooltip = u ? d ? h && u.policy.maxUploads !== 0 ? r.sharingActive : r.downloadOnly : r.off : r.unavailable, a(s, !u);
    const [p, m] = s.selector;
    p.switch = d, m.switch = h, a(p, !u), a(m, !u || !d);
  }, l = (u, d) => ({
    name: ar.cssPrefix + "-" + u.replace(".", "-"),
    html: d,
    switch: !1,
    mounted(h, p) {
      s.selector[u === "p2p.enabled" ? 0 : 1] = p, c();
    },
    onSwitch(h) {
      const p = i();
      if (!p || u === "p2p.sharing" && !It(p))
        return c(), u === "p2p.enabled" ? It(p) : Sn();
      const m = !h.switch;
      return Ut(u, m ? "1" : "0"), Wf(), c(), m;
    }
  });
  return s = {
    name: o,
    html: r.title,
    width: 280,
    selector: [l("p2p.enabled", r.acceleration), l("p2p.sharing", r.sharing)],
    mounted(u, d) {
      s = d, c(), this.on("setting", c), this.on("video:loadedmetadata", c);
      const h = Da(c);
      this.on("destroy", h);
    }
  }, c(), { ...e, setting: !0, settings: [...n, s] };
}
function Xr(e = typeof navigator > "u" ? "" : navigator.userAgent, t = typeof navigator > "u" ? "" : navigator.platform, n = typeof navigator > "u" ? 0 : navigator.maxTouchPoints) {
  const r = e || "";
  return !!(Ho(r, t, n) || /MicroMessenger|QQ\//i.test(r) || /Android/i.test(r) && /X5|MQQBrowser|UCBrowser/i.test(r));
}
function Ho(e = typeof navigator > "u" ? "" : navigator.userAgent, t = typeof navigator > "u" ? "" : navigator.platform, n = typeof navigator > "u" ? 0 : navigator.maxTouchPoints) {
  const r = e || "";
  return /iPhone|iPod|iPad/i.test(r) ? !0 : t === "MacIntel" && n > 1;
}
function dl() {
  try {
    return typeof window < "u" && window.self !== window.top;
  } catch {
    return !0;
  }
}
function fl() {
  if (typeof document > "u") return !1;
  const e = document;
  return !!(e.fullscreenEnabled ?? e.webkitFullscreenEnabled);
}
function Yy(e = typeof navigator > "u" ? "" : navigator.userAgent, t = typeof navigator > "u" ? "" : navigator.platform, n = typeof navigator > "u" ? 0 : navigator.maxTouchPoints, r = dl(), o = fl()) {
  const i = e || "", s = Ho(i, t, n);
  return r ? s || o : /iPhone|iPod/i.test(i) ? !1 : s;
}
function Qy(e = typeof navigator > "u" ? "" : navigator.userAgent) {
  const t = globalThis.Artplayer?.utils;
  return typeof t?.isMobile == "boolean" ? t.isMobile : /Android|iPhone|iPod|iPad|Mobile/i.test(e);
}
function Jy(e = Xr(), t = Qy(), n = Yy(), r = dl() && !fl()) {
  const o = (e || r) && !n;
  return {
    autoOrientation: o,
    fullscreen: !o,
    fullscreenWeb: o,
    pip: !t
  };
}
function Zy(e, t = Ho()) {
  e?.on?.("fullscreenError", () => {
    try {
      t ? e.video?.webkitEnterFullscreen?.() : e.fullscreenWeb = !0;
    } catch {
    }
  });
}
const cr = "artplayer_settings";
function e1() {
  try {
    return globalThis.localStorage;
  } catch {
    return;
  }
}
function Es(e, t) {
  const n = JSON.parse(e.getItem(t) || "null");
  return n && typeof n == "object" && !Array.isArray(n) ? n : {};
}
function t1(e, t = e1()) {
  if (!(!t || !e || e === cr))
    try {
      const n = Es(t, e).volume;
      if (typeof n != "number" || !Number.isFinite(n)) return;
      const r = Es(t, cr);
      if (r.volume === n) return;
      t.setItem(cr, JSON.stringify({ ...r, volume: n }));
    } catch {
    }
}
function n1(e, t) {
  t && e?.storage && (e.storage.name = t);
}
const r1 = {
  autoplay: !1,
  autoPlayback: !0,
  setting: !0,
  playbackRate: !0,
  aspectRatio: !0,
  flip: !0,
  playsInline: !0,
  fullscreen: !0,
  fullscreenWeb: !0,
  pip: !0,
  miniProgressBar: !0,
  autoSize: !1,
  moreVideoAttr: {
    playsInline: !0,
    "webkit-playsinline": !0,
    "x-webkit-airplay": "allow",
    "x5-video-player-type": "h5"
  },
  /**
   * ⚠️ **自带的隔空播放按钮必须关着**，投屏能力由 `cast.ts` 自己挂控件提供。
   *
   * ArtPlayer 的实现是直接调 `webkitShowPlaybackTargetPicker()`，缺了"先把
   * 播放源从 MSE 的 `blob:` 换成真实 URL"这一步——而 AirPlay 要把地址交给
   * 接收端自己去拉，`blob:` 对它毫无意义。于是 Safari 报 `not-available`，
   * 点了只得到一句"隔空播放不可用"（2026-08-14 实测）。
   *
   * 两个按钮同时在场只会让人分不清点的是哪个，故这里显式关闭。
   */
  airplay: !1
};
function o1(e, t) {
  return t ? { ...e, ...t } : { ...e };
}
function i1(e) {
  return e.artplayer ?? globalThis.Artplayer;
}
const s1 = 15e3;
function xs(e, t) {
  e.LOG_VERSION = !1;
  try {
    t?.contextmenu?.remove?.("version");
  } catch {
  }
}
function a1(e, t, n, r) {
  const o = i1(n);
  if (typeof o != "function")
    throw new TypeError(
      "ArtPlayer 未提供：SPA 宿主请传 createPlayer({ artplayer })，或在页面上以 <script> 提供全局量"
    );
  o.AUTO_PLAYBACK_TIMEOUT = s1, xs(o), n.storageName && t1(n.storageName);
  const i = new o({
    ...jy(o1(r1, n.artOptions), n),
    ...Jy(),
    // 这三项是装配的一部分，不是外观选项——宿主传了也覆盖掉
    container: e,
    url: t,
    type: "m3u8",
    customType: r
  });
  return n1(i, n.storageName), Zy(i), Vy(i), xs(o, i), i;
}
function Dt(e, t) {
  return e?.[t] !== !1;
}
function c1(e) {
  const t = Dt(e.features, "telemetry");
  Sr(e.apiBase), Mr(e.assetBase), Ar(e.runtime), hi(t), Sr(e.apiBase), Mr(e.assetBase), Ar(e.runtime), hi(t);
}
function l1(e, t) {
  const n = t ? je(t) || t : "";
  return {
    ...n ? { storageKey: Ur(n) } : {},
    ...e.shieldOptions ?? {},
    feedback: Dt(e.features, "feedback"),
    hud: e.shieldDiagnostics?.hud === !0,
    record: e.shieldDiagnostics?.record === !0
  };
}
async function u1(e, t, n, r, o, i, s) {
  const a = t.features;
  let c = null;
  try {
    const l = [];
    Dt(a, "shield") && (c = zy({
      ...l1(t, r),
      ...i ? { onInterstitial: i } : {},
      ...s ? { onInterstitialRemoved: s } : {}
    }), l.push(c)), Dt(a, "p2p") && l.push(Wh()), Dt(a, "telemetry") && l.push(qh());
    const u = await Eu({
      adapter: e,
      plugins: l,
      ...t.apiBase ? { apiBase: t.apiBase } : {},
      ...t.assetBase ? { assetBase: t.assetBase } : {},
      ...t.runtime ? { runtime: t.runtime } : {}
    });
    return o && u.provide(Za, o), { kernel: u, shield: c, degraded: !1 };
  } catch (l) {
    return n("增强能力装配失败，已退为最小可播", l), { kernel: null, shield: null, degraded: !0 };
  }
}
const Wn = "data-emp-airplay", Ss = "application/x-mpegURL";
function d1(e) {
  try {
    e.disableRemotePlayback = !1;
  } catch {
  }
  try {
    e.setAttribute("x-webkit-airplay", "allow");
  } catch {
  }
}
function hl(e, t) {
  const n = t.trim();
  if (!n) return;
  d1(e);
  const r = p1(e);
  if (r) {
    r.type = Ss, r.src = n;
    return;
  }
  const o = e.ownerDocument ?? (typeof document > "u" ? null : document);
  if (!o?.createElement || typeof e.appendChild != "function") return;
  const i = o.createElement("source");
  i.setAttribute(Wn, "1"), i.type = Ss, i.src = n, e.appendChild(i);
}
function f1(e) {
  for (const t of pl(e))
    t.getAttribute?.(Wn) && t.remove();
}
function h1(e) {
  for (const t of pl(e))
    t.getAttribute?.(Wn) || t.remove();
}
function p1(e) {
  return typeof e.querySelector != "function" ? null : e.querySelector(`source[${Wn}]`);
}
function pl(e) {
  return typeof e.querySelectorAll != "function" ? [] : [...e.querySelectorAll("source")];
}
function Ms(e) {
  return ao("/proxy.m3u8") + "?url=" + encodeURIComponent(e);
}
function m1(e, t) {
  try {
    return new URL(Ms(e), t).href;
  } catch {
    return Ms(e);
  }
}
function ml(e, t) {
  try {
    return new URL(e, t).href;
  } catch {
    return e;
  }
}
function As(e) {
  return e.find((r) => r.id === "smart")?.url?.trim() || null;
}
function gl(e) {
  try {
    const t = new URL(e).hostname.toLowerCase();
    return t === "localhost" || t === "127.0.0.1" || t === "::1" || t === "[::1]" || t.endsWith(".localhost");
  } catch {
    return !1;
  }
}
function g1(e) {
  const t = e, n = typeof t.webkitEnterFullscreen == "function";
  return Xr() && n ? "native-fullscreen" : typeof t.webkitShowPlaybackTargetPicker == "function" ? "picker" : n || Xr() ? "native-fullscreen" : null;
}
function y1(e) {
  try {
    e.playsInline = !1;
  } catch {
  }
  try {
    e.removeAttribute("playsinline"), e.removeAttribute("webkit-playsinline"), e.setAttribute("x-webkit-airplay", "allow");
  } catch {
  }
}
function v1(e) {
  try {
    e.playsInline = !0;
  } catch {
  }
  try {
    e.setAttribute("playsinline", ""), e.setAttribute("webkit-playsinline", ""), e.setAttribute("x-webkit-airplay", "allow");
  } catch {
  }
}
function w1(e) {
  const t = e;
  try {
    t.webkitExitFullscreen?.();
  } catch {
  }
}
function b1(e) {
  const { video: t, sourceUrl: n, remount: r } = e, o = e.pageUrl ?? (() => globalThis.location?.href ?? ""), i = g1(t);
  let s = !1;
  function a() {
    const m = e.castUrl?.()?.trim() || "", g = n();
    return !m && !g ? null : m ? ml(m, o()) : m1(g, o());
  }
  function c() {
    const m = t;
    try {
      if (i === "picker") {
        m.webkitShowPlaybackTargetPicker();
        return;
      }
      i === "native-fullscreen" && typeof m.webkitEnterFullscreen == "function" && m.webkitEnterFullscreen();
    } catch {
    }
  }
  function l(m, g, y = !1) {
    const w = () => {
      m > 0 && Number.isFinite(Ve(t)) ? t.currentTime = mt(t, Math.min(m, Math.max(0, Ve(t) - 1))) : m > 0 && (t.currentTime = mt(t, m)), g && t.play?.().catch(() => {
      });
    };
    !y && t.readyState >= 1 ? w() : t.addEventListener("loadedmetadata", w, { once: !0 });
  }
  const u = () => {
    if (t.webkitCurrentPlaybackTargetIsWireless) {
      try {
        e.hls?.()?.stopLoad?.();
      } catch {
      }
      return;
    }
    s && p();
  }, d = () => {
    s && p();
  };
  function h() {
    if (s) return;
    const m = a();
    if (!m) {
      e.notice?.("没有可投屏的播放地址");
      return;
    }
    if (gl(m)) {
      e.notice?.("投屏需要接收端能访问的地址，当前是本机回环地址；请改用局域网 IP 打开页面"), e.onDegraded?.("投屏地址不可达（回环）：" + m);
      return;
    }
    hl(t, m), y1(t), s = !0, c();
  }
  function p() {
    if (!s) return;
    const m = J(t), g = Le(t).length > 0, y = !t.paused;
    s = !1, v1(t), w1(t);
    const w = n();
    w && r(w), l(m, y, g);
  }
  return i && (t.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", u), t.addEventListener("webkitendfullscreen", d)), {
    supported: () => i !== null,
    active: () => s,
    start: h,
    stop: p,
    dispose() {
      t.removeEventListener("webkitcurrentplaybacktargetiswirelesschanged", u), t.removeEventListener("webkitendfullscreen", d);
    }
  };
}
function E1(e, t) {
  return {
    selectAudioTrack(n) {
      const r = t(), i = lr(r?.audioTracks).findIndex((c, l) => c?.id === n || l === n);
      if (r && i >= 0)
        return r.audioTrack = i, !0;
      const s = lr(e.audioTracks), a = s.findIndex(
        (c, l) => c?.id === n || l === n
      );
      return a < 0 ? !1 : (s.forEach((c, l) => {
        c.enabled = l === a;
      }), !0);
    },
    selectAutoLevel() {
      const n = t();
      return n ? (n.currentLevel = -1, !0) : !1;
    },
    selectLevel(n) {
      const r = t(), o = lr(r?.levels);
      return !r || !Number.isInteger(n) || n < 0 || n >= o.length ? !1 : (r.currentLevel = n, !0);
    }
  };
}
function lr(e) {
  if (!e || !Number.isFinite(e.length)) return [];
  const t = [];
  for (let n = 0; n < Math.min(Math.max(0, e.length), 32); n++)
    t.push(e[n]);
  return t;
}
function x1(e, t, n = !0) {
  return {
    configure(r) {
      const o = n ? r : { ...r, enabled: !1 };
      (o.enabled !== void 0 || !n) && t.configureEnabled(n && o.enabled === !0), n && e?.configure?.(o);
    },
    openManual(r) {
      e?.openManual?.(r);
    },
    openRules() {
      e?.openRules?.();
    },
    undoLatest() {
      e?.undoLatest?.();
    },
    get ruleCount() {
      return Number(e?.ruleCount ?? 0);
    },
    get canUndo() {
      return e?.canUndo === !0;
    }
  };
}
function S1(e, t, n) {
  let r = !0, o = !1, i = !1;
  const s = () => {
    o = !0;
  }, a = () => {
    i = !1;
  }, c = () => {
    const u = Number(e.currentTime), d = Number(e.duration);
    o && Number.isFinite(u) && Number.isFinite(d) && u < d - 0.25 && (o = !1);
  }, l = () => {
    !r || o || i || n() || (i = !0, t());
  };
  return e.addEventListener("seeking", s), e.addEventListener("playing", a), e.addEventListener("timeupdate", c), e.addEventListener("ended", l), {
    destroy() {
      r && (r = !1, e.removeEventListener("seeking", s), e.removeEventListener("playing", a), e.removeEventListener("timeupdate", c), e.removeEventListener("ended", l));
    }
  };
}
const M1 = 8e3;
function A1(e, t, n, r = M1) {
  const o = e?.video, i = () => !!(e?.isReady || (o?.readyState ?? 0) >= 1);
  return i() || n?.aborted ? Promise.resolve() : new Promise((s) => {
    let a = !1, c;
    function l() {
      c !== void 0 && clearTimeout(c), n?.removeEventListener("abort", h), o?.removeEventListener?.("loadedmetadata", d);
      try {
        e?.off?.("ready", d);
      } catch {
      }
    }
    function u(p) {
      a || (a = !0, l(), p && t("播放器就绪超时，增强能力照常装配"), s());
    }
    function d() {
      u(!1);
    }
    function h() {
      u(!1);
    }
    c = setTimeout(() => u(!0), r), n?.addEventListener("abort", h, { once: !0 }), o?.addEventListener?.("loadedmetadata", d, { once: !0 });
    try {
      e?.on?.("ready", d);
    } catch {
      u(!1);
      return;
    }
    (i() || n?.aborted) && u(!1);
  });
}
function _1(e, t) {
  let n = !0, r = !1, o = !1;
  const i = (l) => {
    if (n)
      try {
        t?.(l);
      } catch {
      }
  }, s = () => i("METADATA_READY"), a = () => i("CAN_PLAY"), c = () => {
    n && (r = !0, i("PLAYING"), o && i("ENHANCEMENTS_READY"));
  };
  return e.addEventListener("loadedmetadata", s), e.addEventListener("canplay", a), e.addEventListener("playing", c), e.readyState >= 1 && s(), e.readyState >= 3 && a(), e.readyState >= 3 && e.paused === !1 && e.ended !== !0 && c(), {
    enhancementsReady() {
      n && (o = !0, r && i("ENHANCEMENTS_READY"));
    },
    destroy() {
      n && (n = !1, e.removeEventListener("loadedmetadata", s), e.removeEventListener("canplay", a), e.removeEventListener("playing", c));
    }
  };
}
function T1(e) {
  const t = e.split(":").map(Number);
  return !t.length || t.some((n) => !Number.isFinite(n) || n < 0) ? null : t.reduce((n, r) => n * 60 + r, 0);
}
function k1() {
  const e = [];
  let t = null;
  const n = (i, s) => i.start < s.end && i.end > s.start;
  function r() {
    for (const i of e) {
      if (i.reason !== "media-fingerprint") continue;
      const s = e.some(
        (a) => a !== i && a.reason !== "media-fingerprint" && n(i, a)
      );
      i.disposition = s ? "skip" : "observe";
    }
  }
  function o(i) {
    if (!Number.isFinite(i.start) || !Number.isFinite(i.end) || i.end <= i.start) return;
    const s = i.reason === "media-fingerprint" ? { ...i, disposition: "observe" } : i;
    e.some((c) => c.reason === s.reason && n(s, c)) || (e.push(s), e.sort((c, l) => c.start - l.start), r(), s.reason !== "media-fingerprint" && s.disposition === "skip" && t?.(s));
  }
  return {
    add: o,
    addRemoved(i) {
      for (const s of i) {
        const a = T1(s.pos);
        a === null || !Number.isFinite(s.dur) || s.dur <= 0 || o({
          start: a,
          end: +(a + s.dur).toFixed(3),
          reason: "manifest-filter",
          disposition: "removed"
        });
      }
    },
    list: () => e,
    remove(i) {
      for (let s = e.length - 1; s >= 0; s -= 1)
        e[s]?.reason === i && e.splice(s, 1);
      r();
    },
    reset() {
      e.length = 0;
    },
    setSkipSink(i) {
      t = i, i && e.filter((s) => s.reason !== "media-fingerprint" && s.disposition === "skip").forEach(i);
    }
  };
}
function L1(e, t, n) {
  let r = e;
  return {
    enabled: () => r,
    configureEnabled(o) {
      const i = o ?? t();
      i !== r && (r = i, n());
    }
  };
}
function R1() {
  try {
    return Array.from(crypto.getRandomValues(new Uint8Array(32)), (e) => e.toString(16).padStart(2, "0")).join("");
  } catch {
    return "";
  }
}
function I1(e, t) {
  try {
    const n = new URL(e), r = n.searchParams.get("session") || n.searchParams.get("ad_session");
    return r && /^[a-f\d]{64}$/i.test(r) && (t = r), t ? (n.searchParams.delete("ad_session"), n.searchParams.set("session", t), n.href) : e;
  } catch {
    return e;
  }
}
const N1 = ["application/vnd.apple.mpegurl", "application/x-mpegURL"];
function O1(e, t, n = {}) {
  let r = !1, o = !1;
  const i = n.onManifestReady ? () => {
    if (!r) {
      o = !0;
      return;
    }
    n.onManifestReady?.();
  } : void 0, s = th(e, t, {
    ...n.p2pOptions ? { p2pOptions: n.p2pOptions } : {},
    ...n.p2p === void 0 ? {} : { p2p: n.p2p },
    ...n.telemetry === void 0 ? {} : { telemetry: n.telemetry },
    ...n.trustedPlaylist ? { trustedPlaylist: n.trustedPlaylist } : {},
    ...n.filterEnabled ? { filterEnabled: n.filterEnabled } : {},
    onSegmentsRemoved(a) {
      if (!n.onSegmentsRemoved) return;
      const c = Math.round(a.reduce((l, u) => l + u.dur, 0));
      n.onSegmentsRemoved(a.length, c, a);
    },
    onFatalError(a) {
      n.onFatalError?.({ ...a, fatal: !0 });
    },
    ...i ? { onManifestReady: i } : {},
    ...n.onInterstitial ? { onInterstitial: n.onInterstitial } : {}
  });
  if (r = !0, s)
    return { hls: s, native: !1, ...o ? { manifestReady: !0 } : {} };
  if (N1.some((a) => e.canPlayType(a))) {
    const a = () => {
      const u = e.error;
      n.onFatalError?.({
        ...u ? { cause: u } : {},
        code: `NATIVE_MEDIA_${u?.code || "UNKNOWN"}`,
        kind: "media",
        message: u?.message || "原生 HLS 播放失败",
        fatal: !0
      });
    };
    e.addEventListener?.("error", a);
    let c = !1;
    const l = () => {
      !c && n.trustedPlaylist?.(t) && $a(e, t, void 0, () => !c);
    };
    return e.addEventListener?.("loadedmetadata", l), e.src = t, {
      hls: null,
      native: !0,
      dispose: () => {
        c = !0, e.removeEventListener?.("loadedmetadata", l), e.removeEventListener?.("error", a);
      }
    };
  }
  return {
    code: "HLS_UNSUPPORTED",
    kind: "unsupported",
    message: "当前浏览器不支持 HLS 播放",
    fatal: !0
  };
}
function P1(e) {
  return e.code !== void 0;
}
const C1 = [
  "MANIFEST_PARSED",
  "LEVEL_SWITCHED",
  "LEVEL_UPDATED",
  "AUDIO_TRACKS_UPDATED",
  "AUDIO_TRACK_SWITCHED"
], _s = 32, F1 = 32, Ts = 64, ks = 128;
function Ce(e) {
  return typeof e == "number" && Number.isFinite(e) && e >= 0 ? e : void 0;
}
function sn(e, t) {
  return typeof e == "string" && e.length > 0 ? e.slice(0, t) : void 0;
}
function Kr(e, t) {
  if (!e || typeof e != "object") return [];
  try {
    const n = e, r = Ce(n.length);
    if (r === void 0) return [];
    const o = [], i = Math.min(Math.trunc(r), t);
    for (let s = 0; s < i; s++) o.push(n[s]);
    return o;
  } catch {
    return [];
  }
}
function D1(e, t, n) {
  const r = e && typeof e == "object" ? e : {}, o = r.id, i = typeof o == "string" || typeof o == "number" ? o : t, s = sn(r.lang, Ts) ?? sn(r.language, Ts), a = sn(r.name, ks) ?? sn(r.label, ks), c = n === void 0 ? r.enabled === !0 : n === i || typeof n == "number" && n === t;
  return {
    id: i,
    ...s ? { language: s } : {},
    ...a ? { label: a } : {},
    active: c
  };
}
function $1(e) {
  if (e) {
    if (typeof e.autoLevelEnabled == "boolean") return e.autoLevelEnabled;
    if (e.currentLevel === -1) return !0;
  }
}
function U1(e) {
  if (!e) return;
  const t = Ce(e.currentLevel);
  if (t === void 0) return;
  const n = Math.trunc(t);
  let r;
  try {
    r = e.levels?.[n];
  } catch {
    return { index: n };
  }
  const o = r && typeof r == "object" ? r : {}, i = Ce(o.width), s = Ce(o.height), a = Ce(o.bitrate);
  return {
    index: n,
    ...i !== void 0 ? { width: i } : {},
    ...s !== void 0 ? { height: s } : {},
    ...a !== void 0 ? { bitrate: a } : {}
  };
}
function H1(e) {
  return Kr(e?.levels, F1).flatMap((t, n) => {
    const r = t && typeof t == "object" ? t : {}, o = Ce(r.width), i = Ce(r.height), s = Ce(r.bitrate);
    return o === void 0 && i === void 0 && s === void 0 ? [] : [{
      index: n,
      ...o !== void 0 ? { width: o } : {},
      ...i !== void 0 ? { height: i } : {},
      ...s !== void 0 ? { bitrate: s } : {}
    }];
  });
}
function B1(e, t, n = {}) {
  const r = Math.max(0, n.throttleMs ?? 200), o = n.now ?? (() => Date.now()), i = n.schedule ?? ((f, b) => setTimeout(f, b)), s = n.cancel ?? ((f) => clearTimeout(f)), a = e.audioTracks;
  let c = null, l = [], u, d = Number.NEGATIVE_INFINITY, h = "", p = !1;
  const m = () => {
    const f = Kr(c?.audioTracks, _s), b = f.length > 0 ? f : Kr(a, _s), x = f.length > 0 ? c?.audioTrack : void 0, M = U1(c), E = H1(c), S = $1(c);
    return {
      videoWidth: Ce(e.videoWidth) ?? 0,
      videoHeight: Ce(e.videoHeight) ?? 0,
      ...S !== void 0 ? { autoLevel: S } : {},
      ...M ? { hlsLevel: M } : {},
      ...E.length > 0 ? { hlsLevels: E } : {},
      audioTracks: b.map((_, A) => D1(_, A, x))
    };
  }, g = () => {
    if (p) return;
    let f;
    try {
      f = m();
    } catch {
      return;
    }
    const b = JSON.stringify(f);
    if (b !== h) {
      h = b;
      try {
        d = o();
      } catch {
        d = Date.now();
      }
      try {
        t(f);
      } catch {
      }
    }
  }, y = () => {
    if (p) return;
    let f = 0;
    try {
      f = r - (o() - d);
    } catch {
      g();
      return;
    }
    if (f <= 0) {
      if (u !== void 0)
        try {
          s(u);
        } catch {
        }
      u = void 0, g();
      return;
    }
    if (u === void 0)
      try {
        u = i(() => {
          u = void 0, g();
        }, f);
      } catch {
        g();
      }
  }, w = () => y();
  for (const f of ["loadedmetadata", "resize"])
    try {
      e.addEventListener(f, w);
    } catch {
    }
  for (const f of ["addtrack", "removetrack", "change"])
    try {
      a?.addEventListener?.(f, w);
    } catch {
    }
  const v = () => {
    for (const f of l)
      try {
        c?.off?.(f.event, f.listener);
      } catch {
      }
    l = [];
  };
  return {
    setHls(f, b = !0) {
      if (p) return;
      v(), c = f;
      const x = f?.constructor?.Events, M = new Set(
        C1.map((E) => x?.[E]).filter(
          (E) => typeof E == "string" && E.length > 0
        )
      );
      for (const E of M)
        try {
          f?.on?.(E, w), l.push({ event: E, listener: w });
        } catch {
        }
      b && y();
    },
    reportNow: g,
    destroy() {
      if (!p) {
        p = !0, v(), c = null;
        for (const f of ["loadedmetadata", "resize"])
          try {
            e.removeEventListener(f, w);
          } catch {
          }
        for (const f of ["addtrack", "removetrack", "change"])
          try {
            a?.removeEventListener?.(f, w);
          } catch {
          }
        if (u !== void 0)
          try {
            s(u);
          } catch {
          }
        u = void 0;
      }
    }
  };
}
function Ls(e, t) {
  if (!e?.rewritten || !t) return !1;
  try {
    const n = new URL(t), r = new URL(e.url, n);
    return n.origin === r.origin && n.pathname === r.pathname;
  } catch {
    return !1;
  }
}
function G1(e) {
  const t = R1();
  let n = null, r = null, o = null, i = null, s = null, a = () => {
  }, c = null;
  function l() {
    const h = o;
    o = null, i = null;
    try {
      h?.destroy();
    } catch {
    }
  }
  function u() {
    try {
      o?.setHls(null, !1);
    } catch {
      l();
    }
    if (a(), r?.(), r = null, s && (f1(s), h1(s), s = null), !!n) {
      try {
        n.destroy?.();
      } catch {
      }
      n = null;
    }
  }
  function d(h, p) {
    u(), e.session.current()?.rewritten && (p = I1(p, t)), c = null, e.interstitials.reset(), a = jd(h);
    const m = O1(h, p, {
      ...e.options.p2pOptions ? { p2pOptions: e.options.p2pOptions() } : {},
      p2p: e.options.features?.p2p !== !1,
      telemetry: e.options.features?.telemetry !== !1,
      trustedPlaylist: (v) => Ls(e.session.current(), v),
      filterEnabled: (v) => e.filterEnabled() && !Ls(e.session.current(), v),
      onSegmentsRemoved: (v, f, b) => {
        b && e.interstitials.addRemoved(b), e.options.on?.segmentsRemoved?.(v, f), v > 0 && e.options.on?.interstitialDetected?.({
          reason: "manifest-filter",
          count: v,
          seconds: f
        });
      },
      onFatalError: (v) => e.reportFatal(v, p),
      onInterstitial: (v) => {
        if (e.interstitials.add(v), v.reason !== "media-fingerprint") {
          const f = Math.max(0, v.end - v.start);
          e.options.on?.interstitialDetected?.({
            reason: v.reason,
            count: 1,
            ...Number.isFinite(f) ? { seconds: f } : {}
          });
        }
      },
      onManifestReady: () => e.options.on?.transition?.("MANIFEST_READY")
    });
    if (P1(m)) {
      c = m;
      return;
    }
    n = m.hls, r = m.dispose ?? null, s = h;
    const g = e.pageUrl?.() ?? (typeof location > "u" ? "" : location.href), y = String(e.airplayUrl?.() || p || "").trim(), w = y ? ml(y, g) : "";
    if (w && !gl(w) && hl(h, w), e.options.on?.transition?.("STREAM_ATTACHED"), m.manifestReady && e.options.on?.transition?.("MANIFEST_READY"), e.options.on?.mediaFacts)
      try {
        (!o || i !== h) && (l(), i = h, o = B1(h, e.options.on.mediaFacts)), o.setHls(m.hls);
      } catch {
        l();
      }
    m.native && e.options.on?.degraded?.("浏览器已回退原生 HLS，端侧清单广告过滤不可用");
  }
  return {
    detach: u,
    destroyFacts: l,
    hls: () => n,
    mountTo: d,
    takeMountError: () => c
  };
}
const W1 = /* @__PURE__ */ new Set(["auto", "glyph", "mirror", "blur", "mosaic", "black"]);
function q1(e) {
  return typeof e == "string" && W1.has(e);
}
function X1(e, t, n) {
  try {
    e?.destroy?.(!0);
  } catch {
  }
  throw n?.error?.(t), new Error(t.message);
}
async function K1(e, t) {
  c1(t);
  let n = Li(t.sources);
  const r = new AbortController(), o = await Or(n, {
    signal: r.signal,
    onProgress: (C, U) => t.on?.probeProgress?.(C, U)
  }), i = dp(n, o, {
    ...t.sessionId ? { sessionId: t.sessionId } : {},
    ...t.preference ? { preference: t.preference } : {}
  }), s = i.session;
  t.on?.probeComplete?.(o, i.decision), t.on?.sourceSwitch?.({ index: s.currentIndex(), reason: "PREFERENCE" });
  const a = s.current();
  if (!a) {
    const C = {
      code: "NO_SOURCE",
      kind: "unsupported",
      message: "没有可播放的地址",
      fatal: !0
    };
    throw t.on?.error?.(C), new Error(C.message);
  }
  let c = null, l = null, u = !1;
  const d = Ef((C) => {
    u || t.on?.cacheProgress?.(C);
  });
  let h = !1, p, m = null;
  const g = k1(), y = t.shieldOptions?.enabled, w = t.features?.shield === !1 ? !1 : typeof y == "boolean" ? y : kr();
  let v = () => {
  };
  const f = L1(
    w,
    kr,
    () => v()
  );
  function b(C) {
    const U = m?.engine;
    !U || U.rules?.some((ne) => ne.mode === "skip" && ne.interstitialReason === C.reason && C.start < ne.end && C.end > ne.start) || U.add({
      start: C.start,
      end: C.end,
      x: 0,
      y: 0,
      w: 100,
      h: 100,
      mode: "skip",
      source: "builtin",
      auto: !0,
      interstitialReason: C.reason
    });
  }
  function x(C) {
    g.remove(C);
    const U = m?.engine;
    if (U)
      for (const B of [...U.rules ?? []])
        B.interstitialReason === C && U.remove(B);
  }
  const M = G1({
    session: s,
    options: t,
    interstitials: g,
    filterEnabled: () => f.enabled(),
    reportFatal: H,
    airplayUrl: () => As(s.sources),
    pageUrl: () => typeof location > "u" ? "" : location.href
  });
  let E, S = null, _ = 0, A = !1, T = 0, I = new AbortController();
  function R(C) {
    A || !C || (_ = ec(J(C), _));
  }
  function k(C) {
    try {
      m?.retarget?.(C);
    } catch {
    }
  }
  function L(C, U) {
    const B = E?.video;
    if (!B) return;
    R(B), S && (B.removeEventListener?.("loadedmetadata", S), S = null);
    const ne = Xh(U.time, J(B), _);
    U.time && ne > 0 ? _ = ne : U.time || (_ = 0);
    const oe = U.play;
    if (k(C), !U.time && !oe) {
      M.mountTo(B, C);
      return;
    }
    const X = () => {
      B.removeEventListener?.("loadedmetadata", X), S === X && (S = null), A = !1;
      const Z = tc(ne, Ve(B));
      if (U.time && Z > 0)
        try {
          B.currentTime = mt(B, Z);
        } catch {
        }
      oe && B.play?.()?.catch?.(() => {
      });
    };
    A = U.time && ne > 0, S = X, B.addEventListener?.("loadedmetadata", X, { once: !0 }), M.mountTo(B, C), oe && B.play?.()?.catch?.(() => {
    }), B.readyState >= 1 && !s.current()?.rewritten && X();
  }
  const P = fp({
    session: s,
    probes: i.probes,
    ...t.preference ? { preference: t.preference } : {},
    remount: (C) => L(C, {
      time: !0,
      play: E?.video?.paused === !1
    }),
    onSwitch: (C) => {
      C.reason === "FAILOVER" || C.reason, t.on?.sourceSwitch?.(C);
    },
    onExhausted: (C) => t.on?.linesExhausted?.(C),
    onStallHint: () => t.on?.stallHint?.(),
    suspendAutoSwitch: () => p?.active() === !0
  });
  async function D(C, U) {
    I.abort(), I = new AbortController();
    const B = ++T, ne = await Or(n, {
      signal: I.signal,
      onProgress: (fe, ve) => {
        u || B !== T || t.on?.probeProgress?.(fe, ve);
      }
    });
    if (u || B !== T) return;
    const oe = P.replaceProbes(ne);
    if (t.on?.probeComplete?.(ne, oe), An(ne)) {
      P.handleFatal(), h = !0;
      return;
    }
    const X = U && n[oe.index] ? oe.index : C;
    U && s.replaceSources(n, X);
    const Z = s.current();
    return U && Z && t.on?.sourceSwitch?.({ index: s.currentIndex(), reason: "PREFERENCE" }), Z ? { url: Z.url, index: s.currentIndex() } : void 0;
  }
  function H(C, U = s.current()?.url) {
    if (!u) {
      if (p?.active()) {
        if (p.fail(), h = !0, nc(C.cause, U)) {
          P.handleFatal(C.cause, U);
          return;
        }
        const B = P.probes();
        t.on?.linesExhausted?.({ reason: xo(B), probes: [...B] });
        return;
      }
      h || P.handleFatal(C.cause, U) || (h = !0, r.abort());
    }
  }
  An(o) && (P.handleFatal(), h = !0, r.abort());
  const K = { m3u8: (C, U) => {
    h || M.mountTo(C, U);
  } };
  try {
    E = a1(e, a.url, t, K);
  } catch (C) {
    d(), M.destroyFacts(), P.destroy();
    const U = {
      code: "UI_INIT_FAILED",
      kind: "unsupported",
      message: C instanceof Error ? C.message : "播放器界面初始化失败",
      fatal: !0,
      cause: C
    };
    throw t.on?.error?.(U), new Error(U.message);
  }
  const W = M.takeMountError();
  W && !P.handleFatal(W.cause) && (d(), M.destroyFacts(), P.destroy(), X1(E, W, t.on));
  const z = () => P.resetFailover();
  E.on?.("ready", z), E.isReady && !h && z(), P.attachStall(E.video), l = _1(E.video, t.on?.transition);
  const Q = new xu(E), ie = xp(Q);
  ie.setSource(t.overlaysUrl), await A1(E, (C) => t.on?.degraded?.(C), r.signal);
  const { kernel: se, shield: V, degraded: te } = await u1(
    Q,
    t,
    (C, U) => t.on?.degraded?.(C, U),
    a.url || a.id,
    g.list,
    g.add,
    x
  );
  m = V, g.setSkipSink(b), l?.enhancementsReady();
  const ee = b1({
    video: E.video,
    sourceUrl: () => s.current()?.url ?? a.url,
    castUrl: () => As(s.sources),
    remount: (C) => M.mountTo(E.video, C),
    hls: () => M.hls(),
    notice: (C) => {
      try {
        E.notice.show = C;
      } catch {
      }
    },
    onDegraded: (C, U) => t.on?.degraded?.(C, U)
  });
  if (t.on?.naturalEnd && (c = S1(
    E.video,
    t.on.naturalEnd,
    () => ee.active() || h || p?.active() === !0
  )), ee.supported())
    try {
      E.controls.add({
        name: "cast",
        position: "right",
        index: 45,
        html: E.icons?.airplay ?? "投屏",
        tooltip: "隔空播放",
        click: () => ee.active() ? ee.stop() : ee.start()
      });
    } catch (C) {
      t.on?.degraded?.("投屏控件挂载失败", C);
    }
  v = () => {
    L(s.current()?.url ?? a.url, {
      time: !0,
      play: E.video?.paused === !1
    });
  };
  const F = () => R(E.video);
  E.video?.addEventListener?.("timeupdate", F), E.video?.addEventListener?.("playing", F);
  const O = x1(
    V,
    f,
    t.features?.shield !== !1
  ), q = E1(E.video, () => M.hls());
  p = hp({
    session: s,
    orchestrator: P,
    video: () => E?.video,
    destroyed: () => u,
    beforeRetry: () => {
      P.resetFailover(), I.abort(), T += 1, h = !1, S && E.video?.removeEventListener?.("loadedmetadata", S), S = null, A = !1;
    },
    mount: (C) => {
      M.mountTo(E.video, C);
      const U = M.takeMountError();
      U && H(U);
    },
    on: {
      ...t.on,
      linesExhausted: (C) => {
        h = !0, t.on?.linesExhausted?.(C);
      }
    }
  });
  const Y = {
    setOverlaysUrl: (C) => ie.setSource(C),
    session: s,
    kernel: se,
    art: E,
    shieldControl: O,
    mediaControl: q,
    degraded: te,
    cast: ee,
    get probes() {
      return P.probes();
    },
    retryLines: (C) => p.retryLines(C),
    remount(C, U) {
      u || (P.resetFailover(), p?.cancel(), h = !1, L(C, {
        time: !1,
        play: U?.resume ?? E.video?.paused === !1
      }));
    },
    async replaceSources(C, U = 0, B) {
      if (u) return;
      P.resetFailover(), p?.cancel(), h = !1, n = Li(C);
      const ne = B?.rank !== !1;
      return s.replaceSources(n, ne ? 0 : U), D(U, ne);
    },
    selectSource(C) {
      return u ? !1 : (p?.cancel(), h = !1, P.selectSource(C));
    },
    setPreference(C) {
      return p?.cancel(), h = !1, u ? !1 : P.setPreference(C);
    },
    setEffect(C, U) {
      q1(C) && V?.setEffect?.(C, U);
    },
    async destroy() {
      if (!u) {
        u = !0, ie.destroy(), d(), p?.cancel(), r.abort(), P.destroy(), E.off?.("ready", z), c?.destroy(), c = null, l?.destroy(), l = null, I.abort(), S && E.video?.removeEventListener?.("loadedmetadata", S), S = null, E.video?.removeEventListener?.("timeupdate", F), E.video?.removeEventListener?.("playing", F);
        try {
          await se?.destroy?.();
        } catch (C) {
          t.on?.degraded?.("内核卸载时出错", C);
        }
        ee.dispose(), M.destroyFacts(), M.detach(), g.setSkipSink(null);
        try {
          E?.destroy?.(!0);
        } catch {
        }
      }
    }
  };
  return t.on?.ready?.(), Y;
}
function Rs(e) {
  for (const t of [e.source, ...e.sources ?? []])
    if (t.rewritten)
      try {
        const n = new URL(t.url, typeof location > "u" ? void 0 : location.href), r = n.pathname.match(/^(.*\/public\/playback\/[a-f0-9]{32})\/(?:smart|direct|lines\/line\d+)\.m3u8$/i);
        if (!r) continue;
        n.pathname = `${r[1]}/overlays.json`;
        const o = n.searchParams.get("channel");
        return n.search = "", n.hash = "", o && n.searchParams.set("channel", o), n.href;
      } catch {
      }
}
const Ie = (e) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`, z1 = Ie('<path d="M12 6H3M12 12H3M12 18H3"/><path d="m16 15 5 3-5 3v-6Z"/><path d="M16 6h5"/>'), V1 = Ie('<path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/>'), j1 = Ie('<path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-4"/>'), yl = Ie('<path d="M5 5v14l11-7L5 5Z"/><path d="M20 5v14"/>'), Y1 = Ie('<path d="M19 5v14L8 12 19 5Z"/><path d="M4 5v14"/>'), Q1 = Ie('<path d="m6 6 12 12M18 6 6 18"/>'), J1 = Ie('<path d="M4 18V8M9 18V4M14 18v-6M19 18V10"/>'), Z1 = Ie('<path d="M4 7h16M4 12h10M4 17h16M16 9l4 3-4 3"/>'), ev = Ie('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'), tv = Ie('<path d="M4 18V10M9 18V6M14 18v-6M19 18V8"/>'), nv = Ie('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'), de = Object.freeze({
  auto: "自动",
  autoNext: "自动连播",
  closeEpisodes: "关闭选集",
  currentPlaying: (e) => `正在播放 · ${e}`,
  danmakuUnavailable: "弹幕加载失败",
  effect: "遮蔽效果",
  effectAuto: "自动",
  effectBlack: "纯黑遮挡",
  effectBlur: "雾化模糊",
  effectGlyph: "字形抠图",
  effectMirror: "镜像补绘",
  effectMosaic: "马赛克",
  enableShield: "启用广告屏蔽",
  episode: (e) => `第${e}集`,
  episodes: "选集",
  freeSelect: "自由圈选",
  language: "语言",
  line: "线路",
  manageRules: "管理本线路规则",
  manualOnly: "仅手动",
  mediaControlsFailed: "媒体选择控件装配失败",
  minutes: (e) => `${e} 分钟`,
  mode: "模式",
  nextEpisode: "下一集",
  previousEpisode: "上一集",
  other: "其他",
  pendingDetection: "待探测",
  preferenceBalanced: "综合推荐",
  preferenceClarity: "清晰优先",
  preferenceLowAd: "低广告优先",
  preferenceSpeed: "速度优先",
  previousPlayerTeardownFailed: "旧播放器卸载失败",
  quality: "清晰度",
  quickShield: "快速屏蔽",
  season: (e) => `第 ${e} 季`,
  selectEpisode: "请选择剧集",
  sharedRules: "共享规则",
  shield: "广告屏蔽",
  smartMode: "智能模式",
  smartShield: "智能屏蔽",
  playerAssemblyFailed: "播放器装配失败",
  playerFacadeTeardownFailed: "播放器门面卸载失败",
  playerUiInitFailed: "播放器界面初始化失败",
  undoLatest: "撤销最近自动屏蔽"
});
function At(e) {
  return { ...de, ...e };
}
var rv = { cssPrefix: "emp" };
const Oe = rv.cssPrefix;
function ov(e) {
  const t = e.scrollTop + e.itemTop - (e.clientHeight - e.itemHeight) / 2;
  return Math.max(0, Math.min(Math.round(t), e.scrollHeight - e.clientHeight));
}
function On(e, t = de, n) {
  return e ? e.seasonNumber && e.episodeNumber && vl(n ?? [e]) ? `${t.season(e.seasonNumber)}${t.episode(e.episodeNumber)}` : e.episodeNumber ? t.episode(e.episodeNumber) : e.rangeStart && e.rangeEnd ? `${e.rangeStart}-${e.rangeEnd}` : e.label || t.episodes : t.episodes;
}
function tt(e, t, n = de) {
  return e.episodeLabelStyle === "title" && t?.label?.trim() || On(t, n, e.options);
}
function vl(e) {
  const t = new Set(e.map((n) => n.seasonNumber).filter((n) => !!n && n > 0));
  return t.size > 1 || t.size === 1 && !t.has(1);
}
function iv(e, t = de) {
  const n = /* @__PURE__ */ new Map();
  for (const o of e) {
    const i = o.seasonNumber && o.seasonNumber > 0 ? o.seasonNumber : void 0, s = i ? `season:${i}` : "other", a = n.get(s);
    if (a) {
      a.options.push(o);
      continue;
    }
    const c = {
      key: s,
      label: i ? t.season(i) : t.episodes,
      options: [o],
      ...i ? { season: i } : {}
    };
    n.set(s, c);
  }
  const r = [...n.values()].sort(
    (o, i) => (o.season ?? Number.MAX_SAFE_INTEGER) - (i.season ?? Number.MAX_SAFE_INTEGER)
  );
  return r.length > 1 && r.forEach((o) => {
    o.season || (o.label = t.other);
  }), r;
}
function sv(e, t) {
  return e?.options.find((n) => n.value === t?.value) ?? e?.options[0];
}
function wl(e = typeof window > "u" ? void 0 : window.matchMedia?.bind(window)) {
  return !!e?.("(hover: hover) and (pointer: fine) and (min-width: 721px)").matches;
}
function av(e, t) {
  return e.find((n) => n.options.some((r) => r.value === t?.value))?.key ?? e[0]?.key;
}
function pe(e, t) {
  const n = document.createElement(e);
  return t && (n.className = t), n;
}
function cv(e, t, n, r = de) {
  const o = pe("section", `${Oe}-episode-panel`);
  o.hidden = !0, o.setAttribute("aria-label", r.episodes), e.append(o);
  let i, s = !1, a, c = !1, l = !1, u;
  const d = () => {
    try {
      return t();
    } catch {
      return;
    }
  }, h = () => {
    a !== void 0 && window.clearTimeout(a), a = void 0;
  }, p = () => {
    s || (o.hidden = !0);
  }, m = () => {
    h(), a = window.setTimeout(p, 180);
  }, g = () => {
    if (o.hidden || window.matchMedia("(max-width: 720px)").matches) {
      o.style.removeProperty("left");
      return;
    }
    const E = e.getBoundingClientRect();
    if (d()?.episodeLabelStyle === "title" && E.width <= 720) {
      o.style.removeProperty("left");
      return;
    }
    const S = n.getBoundingClientRect(), _ = o.getBoundingClientRect().width, A = S.left - E.left + (S.width - _) / 2, T = Math.max(12, Math.min(A, E.width - _ - 12));
    o.style.left = `${Math.round(T)}px`;
  }, y = (E, S) => {
    if (!S) return;
    const _ = E.getBoundingClientRect(), A = S.getBoundingClientRect();
    E.scrollTop = ov({
      clientHeight: E.clientHeight,
      itemHeight: A.height,
      itemTop: A.top - _.top,
      scrollHeight: E.scrollHeight,
      scrollTop: E.scrollTop
    });
  };
  function w() {
    if (c) return;
    const E = d();
    if (!E) return;
    o.replaceChildren();
    const S = E.options.find((V) => V.value === E.activeValue), _ = iv(E.options, r);
    o.classList.toggle("is-multi-season", _.length > 1), o.classList.toggle("is-title-style", E.episodeLabelStyle === "title"), (!i || !_.some((V) => V.key === i)) && (i = av(_, S));
    const A = _.find((V) => V.key === i) ?? _[0], T = pe("header", `${Oe}-episode-panel__header`), I = pe("div"), R = pe("strong");
    R.textContent = E.contentTitle || r.episodes;
    const k = pe("span");
    k.textContent = S ? r.currentPlaying(tt(E, S, r)) : r.selectEpisode, I.append(R, k);
    const L = pe("button", `${Oe}-episode-panel__close`);
    L.type = "button", L.setAttribute("aria-label", r.closeEpisodes), L.innerHTML = Q1, L.onclick = () => {
      s = !1, o.hidden = !0;
    }, T.append(I, L), o.append(T);
    const P = pe("div", `${Oe}-episode-panel__content`);
    let D;
    if (_.length > 1) {
      const V = pe("div", `${Oe}-episode-panel__seasons`);
      V.setAttribute("role", "tablist");
      for (const te of _) {
        const ee = pe("button");
        ee.type = "button", ee.textContent = te.label, ee.classList.toggle("is-active", te === A), ee.setAttribute("aria-selected", String(te === A)), te === A && (D = ee), ee.onclick = () => {
          i = te.key, w();
        }, V.append(ee);
      }
      P.append(V);
    }
    const H = pe("div", `${Oe}-episode-panel__body`), K = pe("div", `${Oe}-episode-panel__grid`), W = pe("article", `${Oe}-episode-panel__preview`);
    let z;
    const Q = (V) => {
      W.replaceChildren();
      const te = !!(V.runtimeMinutes || V.summary);
      if (W.hidden = !1, !te) return;
      const ee = pe("strong");
      ee.textContent = `${On(V, r, E.options)} · ${V.label}`;
      const ae = pe("span");
      ae.textContent = V.runtimeMinutes ? r.minutes(V.runtimeMinutes) : "";
      const F = pe("p");
      F.textContent = V.summary || "", W.append(ee, ae, F);
    };
    for (const V of A?.options ?? []) {
      const te = pe("button", `${Oe}-episode-panel__episode`);
      te.type = "button", te.disabled = V.disabled === !0, te.classList.toggle("is-active", V.value === E.activeValue), V.value === E.activeValue && (z = te), te.textContent = E.episodeLabelStyle === "title" ? tt(E, V, r) : V.episodeNumber ? String(V.episodeNumber) : On(V, r, E.options), te.title = E.episodeLabelStyle === "title" ? tt(E, V, r) : V.label, te.onmouseenter = () => Q(V), te.onfocus = () => Q(V), te.onclick = () => {
        const ee = d(), ae = ee?.options.find((F) => F.value === V.value);
        ae && !ae.disabled && ae.value !== ee?.activeValue && ee?.onSelect(ae.value), s = !1, o.hidden = !0;
      }, K.append(te);
    }
    H.append(K, W), P.append(H), o.append(P);
    const ie = sv(A, S);
    ie && Q(ie), g(), y(H, z);
    const se = P.querySelector(`.${Oe}-episode-panel__seasons`);
    se && y(se, D);
  }
  async function v(E = !1) {
    c || (i = void 0, h(), s = s || E, o.hidden = !1, w(), l || (u ??= Promise.resolve().then(() => d()?.onOpen?.()).then(() => {
      l = !0;
    }).catch(() => {
      u = void 0;
    }), await u, w()));
  }
  const f = () => {
    h(), o.hidden && v(!1);
  }, b = () => m(), x = (E) => {
    E.key === "Escape" && (s = !1, o.hidden = !0);
  }, M = wl();
  return M && (o.addEventListener("mouseenter", h), o.addEventListener("mouseleave", b)), document.addEventListener("keydown", x), window.addEventListener("resize", g), {
    destroy() {
      c = !0, h(), M && (o.removeEventListener("mouseenter", h), o.removeEventListener("mouseleave", b)), document.removeEventListener("keydown", x), window.removeEventListener("resize", g), o.remove();
    },
    onEnter: f,
    onLeave: b,
    sync() {
      !c && !o.hidden && w();
    },
    toggle() {
      o.hidden ? v(!0) : s ? (s = !1, o.hidden = !0) : s = !0;
    }
  };
}
function lv(e) {
  return /季/.test(e) && /集/.test(e) || /第\s*\d+\s*集/.test(e) || /S\d+E\d+/i.test(e);
}
function uv(e, t) {
  if (!e) return "";
  if (e.unitKind && e.unitKind !== "EPISODE") return e.label?.trim() || "";
  const n = vl(t || [e]);
  let r = "";
  n && e.seasonNumber && e.seasonNumber > 0 && e.episodeNumber && e.episodeNumber > 0 ? r = `第${e.seasonNumber}季第${e.episodeNumber}集` : e.episodeNumber && e.episodeNumber > 0 && (r = `第${e.episodeNumber}集`);
  const o = e.label?.trim() || "";
  return r ? !o || o === r || lv(o) ? r : `${r} · ${o}` : o;
}
function dv(e, t, n) {
  const r = e === "AUTO_NEXT" ? "正在播放下一集" : "正在播放所选剧集", o = uv(t, n), i = o ? `${r}：${o}` : r, s = t?.summary?.trim() || "";
  return { headline: i, detail: s || i };
}
function fv(e, t) {
  return e?.play ? (Promise.resolve(e.play()).catch(() => {
  }), !0) : !1;
}
function hv(e) {
  const t = e.ownerDocument ?? globalThis.document, n = e.querySelector?.(".art-video-player") ?? t?.querySelector?.(".art-video-player");
  if (!(!n || typeof n.append != "function" || !t?.getElementById))
    for (const r of ["cover", "toast", "notice"]) {
      const o = t.getElementById(r);
      o && o.parentElement !== n && n.append(o);
    }
}
function pv(e, t, n) {
  const r = n ? `正在检测线路 ${t}/${n}…` : "正在检测线路…";
  return {
    headline: e.headline,
    detail: e.detail !== e.headline ? e.detail : r,
    ...n ? { completed: t ?? 0, total: n } : {}
  };
}
function mv(e, t) {
  const n = { ...e };
  return delete n.completed, delete n.total, n.detail?.startsWith("正在检测线路") && (n.detail = "正在连接播放器…"), { ...n, cacheCompleted: t.cachedSec, cacheTotal: t.targetSec };
}
const gv = "emp.share-boot.v1";
function yv(e) {
  try {
    const t = JSON.parse(e);
    return t?.contract === gv && t.shareKey ? t : void 0;
  } catch {
    return;
  }
}
function bl(e) {
  const t = e.indexOf('id="share-boot"'), n = t >= 0 ? e.indexOf(">", t) : -1, r = n >= 0 ? e.indexOf("<\/script>", n) : -1;
  if (!(n < 0 || r < 0))
    return yv(e.slice(n + 1, r));
}
const Rt = /* @__PURE__ */ new WeakMap();
function zr(e) {
  Rt.get(e)?.(), e.hidden = !0;
}
function lt(e, t, n = [], r) {
  Rt.get(e)?.();
  const o = e.ownerDocument ?? globalThis.document;
  if (!o?.createElement) {
    e.textContent = t, e.hidden = !1;
    return;
  }
  const i = o.createElement("div");
  i.className = "notice-card";
  const s = o.createElement("div");
  s.className = "notice-message", s.setAttribute("role", "status"), s.textContent = t, i.appendChild(s);
  const a = [];
  if (n.length) {
    const h = o.createElement("div");
    h.className = "notice-actions", n.forEach((p, m) => {
      const g = o.createElement("button");
      g.type = "button", g.className = m === 0 ? "is-primary" : "", g.textContent = p.label, g.disabled = !!p.disabled;
      const y = () => {
        !e.hidden && !g.disabled && p.onClick();
      };
      g.addEventListener("click", y), a.push(() => g.removeEventListener("click", y)), h.appendChild(g);
    }), i.appendChild(h);
  }
  const c = o.createElement("button");
  c.type = "button", c.className = "notice-close", c.setAttribute("aria-label", "关闭"), c.textContent = "×";
  const l = () => {
    e.hidden || (zr(e), r?.());
  };
  c.addEventListener("click", l), a.push(() => c.removeEventListener("click", l)), i.appendChild(c), e.replaceChildren(i), e.hidden = !1;
  const u = o.defaultView?.MutationObserver, d = u ? new u(() => {
    e.hidden && Rt.get(e)?.();
  }) : void 0;
  d?.observe(e, { attributes: !0, attributeFilter: ["hidden"] }), Rt.set(e, () => {
    a.forEach((h) => h()), d?.disconnect(), Rt.delete(e);
  });
}
function vv(e) {
  const t = document.getElementById("cover");
  if (!(t instanceof HTMLElement) || t.hidden) return;
  const n = () => {
    const a = e.querySelector("video");
    a && a.play().catch(() => {
    });
  };
  document.getElementById("cover-play")?.addEventListener("click", n);
  const r = (a) => {
    if (!a.paused && a.readyState >= 2) {
      t.hidden = !0;
      return;
    }
    a.addEventListener("playing", () => {
      t.hidden = !0;
    }, { once: !0 });
  }, o = e.querySelector("video");
  if (o) {
    r(o);
    return;
  }
  const i = Date.now(), s = setInterval(() => {
    const a = e.querySelector("video");
    if (a) {
      clearInterval(s), r(a);
      return;
    }
    Date.now() - i > 2500 && clearInterval(s);
  }, 50);
}
async function wv(e, t = globalThis.fetch.bind(globalThis)) {
  const n = await t(e, { headers: { Accept: "text/html" } });
  if (!n.ok) throw new Error("剧集不可用");
  const r = bl(await n.text());
  if (!r) throw new Error("剧集不可用");
  return r;
}
async function yx(e, t, n = fetch) {
  const r = new AbortController(), o = setTimeout(() => r.abort(), 3500);
  try {
    const i = new URL(t);
    if (i.searchParams.get("match") === "0") return;
    const s = new URL("/public/v1/parse/resolve", i);
    s.searchParams.set("url", e), s.searchParams.set("boot", "1");
    const a = i.searchParams.get("channel");
    a && s.searchParams.set("channel", a);
    const c = await n(s, { signal: r.signal, credentials: "same-origin" });
    if (!c.ok) return;
    const l = bl(await c.text());
    if (!l || !/^[a-f0-9]{32}$/.test(l.shareKey)) return;
    if (a) for (const u of l.navigation ?? []) {
      if (!u.sharePath) continue;
      const d = new URL(u.sharePath, i);
      d.searchParams.set("channel", a), u.sharePath = d.href;
    }
    return l;
  } catch {
    return;
  } finally {
    clearTimeout(o);
  }
}
const bv = /^\/public\/playback\/[a-f0-9]{32}\/.+\.m3u8$/i, Ev = 3500;
function El(e) {
  if (!e) return !1;
  try {
    return bv.test(new URL(e).pathname);
  } catch {
    return !1;
  }
}
function xv(e, t) {
  if (El(e.sources[0]?.url))
    return t.sources?.some((n) => !!n?.url) ? t : void 0;
}
async function Sv(e, t, n = Ev) {
  if (!El(e.sources[0]?.url)) return;
  let r;
  const o = new Promise((i) => {
    r = setTimeout(i, n, void 0);
  });
  try {
    const i = await Promise.race([t.catch(() => {
    }), o]);
    return i ? xv(e, i) : void 0;
  } finally {
    clearTimeout(r);
  }
}
function Mv(e, t) {
  const n = e.sources[0];
  return n ? {
    ...t,
    sources: [...t.sources.filter((r) => r.id !== n.id && r.url !== n.url), n],
    ...t.crowd ? { crowd: {
      ...t.crowd,
      ...t.crowd.rules ? { rules: t.crowd.rules.map((r) => r.srcId === n.url ? { ...r, sourceId: n.id } : r) } : {}
    } } : {}
  } : t;
}
const et = 2, Is = 30, xl = [
  { name: "顶部", x: 0, y: 0, w: 100, h: 22, axis: "marquee" },
  { name: "底部中央", x: 25, y: 62, w: 50, h: 38, axis: "subtitle" },
  { name: "左下", x: 1, y: 66, w: 22, h: 34, axis: "" },
  { name: "右下", x: 77, y: 66, w: 22, h: 34, axis: "corner_br" }
];
function Ns(e) {
  const t = {
    x: e.x ?? 0,
    y: e.y ?? 0,
    w: e.w ?? 0,
    h: e.h ?? 0
  }, n = kv(t), r = Sl(n), o = r.axis === "marquee" || r.axis === "corner_br" || r.axis === "subtitle";
  return {
    start: e.start,
    end: e.end,
    rect: n,
    slot: r.name,
    axis: r.axis,
    reportable: o
  };
}
function Av(e) {
  const t = [];
  for (const n of e) {
    const r = _v(n);
    r && t.push(r);
  }
  return Rv(t);
}
function _v(e) {
  if (!e.reportable || !(e.end > e.start)) return;
  if (e.axis !== "subtitle") return e;
  if (!(e.start < Is)) return;
  const t = Math.min(e.end, Is);
  if (t > e.start)
    return { ...e, end: t };
}
const an = xl[3], Tv = 60;
function kv(e) {
  const t = an.x - et, n = e.x + e.w;
  if (e.x >= t || e.x < Tv - et || n <= t || n > Math.min(100, an.x + an.w + et)) return e;
  const r = { ...e, x: t, w: +(n - t).toFixed(1) };
  return Sl(r).name === an.name ? r : e;
}
function Sl(e) {
  if (e.w <= 0 || e.h <= 0) return { name: "", x: 0, y: 0, w: 0, h: 0, axis: "" };
  let t;
  for (const n of xl)
    if (Lv(n, e)) {
      if (t) return { name: "", x: 0, y: 0, w: 0, h: 0, axis: "" };
      t = n;
    }
  return t ?? { name: "", x: 0, y: 0, w: 0, h: 0, axis: "" };
}
function Lv(e, t) {
  const n = Math.max(0, e.x - et), r = Math.max(0, e.y - et), o = Math.min(100, e.x + e.w + et), i = Math.min(100, e.y + e.h + et);
  return t.x >= n && t.y >= r && t.x + t.w <= o && t.y + t.h <= i;
}
function Rv(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) {
    const o = t.get(r.axis) ?? [];
    o.push(r), t.set(r.axis, o);
  }
  const n = [];
  for (const r of [...t.keys()].sort()) {
    const o = t.get(r).slice().sort((s, a) => s.start - a.start);
    let i = { ...o[0] };
    for (const s of o.slice(1)) {
      const a = s.start - i.end;
      if (!(a <= 6 || a <= 12 && Iv(i.rect, s.rect) >= 0.5)) {
        n.push(i), i = { ...s };
        continue;
      }
      s.end > i.end && (i = { ...i, end: s.end });
    }
    n.push(i);
  }
  return n;
}
function Iv(e, t) {
  const n = Os(e.x, e.x + e.w, t.x, t.x + t.w), r = Os(e.y, e.y + e.h, t.y, t.y + t.h), o = n * r, i = e.w * e.h + t.w * t.h - o;
  return i > 0 ? o / i : 0;
}
function Os(e, t, n, r) {
  const o = Math.max(e, n), i = Math.min(t, r);
  return i > o ? i - o : 0;
}
function Ps(e) {
  let t = "";
  for (const n of e) t += String.fromCharCode(n);
  return btoa(t);
}
function Nv(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++) n[r] = t.charCodeAt(r);
  return n;
}
async function Ov(e, t) {
  const n = Nv(e), r = await crypto.subtle.importKey("raw", n, "AES-GCM", !1, ["encrypt"]), o = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: o },
    r,
    new TextEncoder().encode(t)
  );
  return { nonce: Ps(o), ciphertext: Ps(new Uint8Array(i)) };
}
const Pv = "/open-api/v1/operations/crowd/session";
async function Cv(e, t = fetch) {
  if (e)
    try {
      const n = await t(Pv, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ page: e })
      });
      if (!n.ok) return;
      const r = await n.json(), o = r.code === 0 ? r.data : void 0;
      return o?.enabled && o.kid && o.key && o.url ? o : void 0;
    } catch {
      return;
    }
}
const Fv = 10 * 6e4, Dv = 3e4, $v = 4, Uv = 30 * 6e4;
function Hv(e) {
  const t = e.now ?? Date.now, n = e.setTimer ?? ((p, m) => setTimeout(p, m)), r = e.clearTimer ?? ((p) => clearTimeout(p)), o = e.page ?? (() => typeof document > "u" ? void 0 : document);
  let i = 0, s, a, c = Number.NEGATIVE_INFINITY;
  function l() {
    i++, s !== void 0 && r(s), s = void 0, a && a.page.removeEventListener("visibilitychange", a.listener), a = void 0;
  }
  function u(p, m, g) {
    s = n(() => {
      s = void 0, p === i && d(p, g);
    }, Math.max(0, m));
  }
  function d(p, m) {
    const g = o();
    if (!g || g.visibilityState !== "hidden") {
      m();
      return;
    }
    const y = () => {
      p !== i || g.visibilityState === "hidden" || (g.removeEventListener("visibilitychange", y), a = void 0, m());
    };
    a = { page: g, listener: y }, g.addEventListener("visibilitychange", y);
  }
  async function h(p, m) {
    let g;
    try {
      g = await e.load();
    } catch {
      g = void 0;
    }
    if (p === i) {
      if (g) {
        c = t(), e.apply(g);
        return;
      }
      m >= $v || u(p, Dv * 2 ** m, () => {
        h(p, m + 1);
      });
    }
  }
  return {
    /** 没有密钥就立即领取；有密钥按它的到期时刻排下一次续领，没有 expiresAt 就不续。 */
    arm(p) {
      l();
      const m = i;
      if (!p) {
        u(m, 0, () => {
          h(m, 0);
        });
        return;
      }
      const g = p.expiresAt;
      if (!g || !(g > 0)) return;
      const y = Math.max(g - Fv, c + Uv);
      u(m, y - t(), () => {
        h(m, 0);
      });
    },
    cancel: l
  };
}
var Bv = { storagePrefix: "emp" };
const Cs = 6e4;
function Gv(e) {
  const t = [];
  for (const n of e.crowd?.rules ?? [])
    if (n.srcId)
      for (const r of n.segments ?? [])
        !(r.end > r.start) || r.rect.w <= 0 || r.rect.h <= 0 || t.push({ ...r, sourceUrl: n.srcId });
  return t;
}
function Wv(e, t) {
  const n = /* @__PURE__ */ new Map();
  let r = t?.grant;
  const o = /* @__PURE__ */ new Map();
  let i;
  const s = t?.fetch ?? fetch, a = t?.clientId ?? Xv, c = () => t?.sourceUrl?.() ?? e.crowd?.rules?.find((m) => m.srcId)?.srcId ?? "";
  async function l() {
    const m = r;
    if (!m?.enabled || !m.kid || !m.key || !m.url || m.expiresAt && (t?.now ?? Date.now)() >= m.expiresAt || t?.participating && !t.participating()) return;
    const g = [];
    for (const [y, w] of n) {
      const v = Av([...w].map((b) => Ns(b))).map((b) => ({
        axis: b.axis,
        start: b.start,
        end: b.end,
        rect: b.rect
      }));
      if (!v.length) continue;
      const f = JSON.stringify([y, v]);
      f !== o.get(y) && (g.push({ sourceUrl: y, batch: f, previous: o.get(y), segments: v }), o.set(y, f));
    }
    for (const y of g) await u(m, y);
  }
  async function u(m, g) {
    const { sourceUrl: y, batch: w, previous: v, segments: f } = g;
    try {
      const b = JSON.stringify({
        v: 1,
        clientId: a(),
        sourceUrl: y,
        batchId: `${a()}|${y}|${Math.floor(Date.now() / (m.intervalMs || Cs))}`,
        auto: !0,
        segments: f
      }), x = await Ov(m.key, b);
      if (t?.participating && !t.participating()) throw new Error("crowd report suspended");
      await s(m.url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kid: m.kid, nonce: x.nonce, ciphertext: x.ciphertext })
      });
    } catch {
      o.get(y) === w && (v === void 0 ? o.delete(y) : o.set(y, v));
    }
  }
  function d() {
    typeof document < "u" && document.visibilityState === "hidden" && l();
  }
  function h() {
    return r?.intervalMs && r.intervalMs > 0 ? r.intervalMs : Cs;
  }
  const p = {
    record(m) {
      const g = c();
      if (!g) return;
      const y = n.get(g) ?? /* @__PURE__ */ new Set();
      y.add(m), n.set(g, y);
    },
    kept() {
      return [...n.values()].flatMap((m) => [...m].map((g) => Ns(g)));
    },
    grant() {
      return r;
    },
    start() {
      !e.crowd?.page || i || (i = setInterval(() => {
        l();
      }, h()), typeof document < "u" && document.addEventListener("visibilitychange", d));
    },
    stop() {
      typeof document < "u" && document.removeEventListener("visibilitychange", d), i && (clearInterval(i), i = void 0);
    },
    /**
     * 换上新密钥。已有密钥时：旧观测先随旧 kid 发走（flush 同步取齐材料后才进异步），新 kid 从空观测开始。
     * 首次领到时：此前攒下的观测从未发出，原样保留。
     */
    use(m) {
      const g = r ? l() : Promise.resolve();
      return r && (n.clear(), o.clear()), r = m, i && (p.stop(), p.start()), g;
    },
    flush: l
  };
  return p;
}
function qv(e, t) {
  const n = (u) => Wv(u, {
    ...t.fetch ? { fetch: t.fetch } : {},
    ...t.clientId ? { clientId: t.clientId } : {},
    ...t.participating ? { participating: t.participating } : {},
    ...t.clock?.now ? { now: t.clock.now } : {},
    // 地址只从本会话自己的 boot 取，保证和本会话的 kid 同源。
    sourceUrl: () => u.crowd?.rules?.find((d) => d.sourceId === t.activeSourceId())?.srcId ?? ""
  }), r = t.acquire ?? ((u) => Cv(u));
  let o = n(e), i = e, s = !1;
  const a = Hv({
    ...t.clock,
    load: () => r(i.crowd?.page),
    apply: (u) => {
      o.use(u), a.arm(u);
    }
  }), c = () => i.crowd?.page ? a.arm(o.grant()) : a.cancel();
  return {
    record(u) {
      o.record(u);
    },
    kept() {
      return o.kept();
    },
    flush() {
      return o.flush();
    },
    start() {
      const u = s;
      s = !0, o.start(), u || c();
    },
    stop() {
      s = !1, o.stop(), a.cancel();
    },
    replace(u) {
      const d = o, h = d.flush();
      return d.stop(), o = n(u), i = u, s ? (o.start(), c()) : a.cancel(), h;
    }
  };
}
function Xv() {
  const e = `${Bv.storagePrefix}.crowd.clientId`;
  try {
    const t = localStorage.getItem(e);
    if (t) return t;
    const n = crypto.randomUUID();
    return localStorage.setItem(e, n), n;
  } catch {
    return "";
  }
}
var Kv = { id: "emp", displayName: "EMP Player", shortName: "EMP", globalName: "EMP", pkgScope: "@emp", artifactPrefix: "emp-player", storagePrefix: "emp", cssPrefix: "emp", httpHeaderPrefix: "X-Emp", endpoint: "https://ad.nodecache.net", p2pLabels: { title: "P2P", sharingActive: "开启 · 分享中", downloadOnly: "开启 · 仅下载", off: "关闭", unavailable: "不可用", acceleration: "P2P 加速", sharing: "参与分享" }, legacyStorageKeys: { "emp:clientId": "clientId", "empmux:on": "mux.enabled", "empmux:aheadsec": "mux.aheadSec", "empmux:concurrency": "mux.concurrency", "emptele:on": "telemetry.enabled", "emprules:sync": "rules.sync", "adhlsfilter:on": "hlsFilter.enabled", "empp2p:on": "p2p.enabled", "empp2p:trackers": "p2p.trackers", "adshield:test-src": "ui.testSrc", "adshield:effect-override": "ui.effectOverride" }, legacyStoragePrefixes: { "adshield:": "rules." } };
function zv(e, t, n) {
  let r = "", o = !1, i = !1, s = 0, a = 0;
  const c = [];
  let l;
  const u = "/open-api/v1/analytics/", d = new URL(location.href).searchParams.get("channel"), h = d ? `?channel=${encodeURIComponent(d)}` : "";
  async function p(y, w, v = !1) {
    const f = new AbortController();
    l = f;
    const b = setTimeout(() => f.abort(), 5e3);
    try {
      const x = await fetch(u + y + h, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify(w),
        signal: f.signal,
        keepalive: v
      });
      if (!x.ok) throw new Error("watch unavailable");
      const M = await x.json();
      if (M.code !== 0) throw new Error("watch rejected");
      return M.data;
    } finally {
      clearTimeout(b);
    }
  }
  async function m(y = !1) {
    if (o || i || !r || !c.length || Date.now() < a) return;
    i = !0;
    const w = c.slice(0, 16);
    try {
      const v = await p("events", { token: r, events: w }, y);
      if (!Array.isArray(v.statuses) || v.statuses.length !== w.length) throw new Error("watch response");
      for (let f = w.length - 1; f >= 0; f--)
        ["accepted", "duplicate", "conflict", "rejected"].includes(v.statuses[f]) && c.splice(f, 1);
      if (v.statuses.some((f) => !["accepted", "duplicate", "conflict", "rejected"].includes(f))) throw new Error("watch backpressure");
      s = 0, a = Date.now() + 5e3;
    } catch {
      s++, a = Date.now() + Math.min(12e4, 5e3 * 2 ** s), s >= 5 && (o = !0, c.length = 0);
    } finally {
      i = !1;
    }
  }
  let g = "";
  try {
    const y = `${Kv.storagePrefix}:watch-browser`, w = JSON.parse(localStorage.getItem(y) || "null");
    typeof w?.id == "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(w.id) && w.expires > Date.now() ? g = w.id : (g = crypto.randomUUID(), localStorage.setItem(y, JSON.stringify({ id: g, expires: Date.now() + 30 * 864e5 })));
  } catch {
    g = "";
  }
  return p("sessions", { ...n ? { sourceUrl: n } : { shareKey: e }, startedAt: t, browserId: g }).then((y) => {
    if (r = y.token, typeof r != "string" || !r) {
      o = !0;
      return;
    }
    m();
  }).catch(() => {
    o = !0, c.length = 0;
  }), {
    enqueue(y, w = !1) {
      if (!o) {
        for (const v of y)
          c.length < 32 && c.push(v);
        m(w);
      }
    },
    tick() {
      m();
    },
    stop() {
      o = !0, c.length = 0, l?.abort();
    }
  };
}
function ur(e, t) {
  if (!e.watchEnabled) return { destroy() {
  }, refresh() {
  } };
  try {
    return Vv(e, t);
  } catch {
    return { destroy() {
    }, refresh() {
    } };
  }
}
function Vv(e, t) {
  const n = Date.now(), r = Yh(n), o = zv(e.shareKey, n, e.shareKey ? void 0 : e.sources[0]?.url);
  let i = 0, s = n, a, c = !1, l = !1;
  const u = (M = !1) => {
    const E = r.drain().map((S) => ({ ...S, sequence: ++i }));
    o.enqueue(E, M), s = Date.now();
  }, d = () => {
    w(!0), r.interrupt(), c = !1;
  }, h = () => {
    r.interrupt(), c = !0, w();
  }, p = ["pause", "waiting", "seeking", "emptied", "ended", "error"], m = ["playing"], g = () => {
    for (const M of p) a?.removeEventListener(M, d);
    for (const M of m) a?.removeEventListener(M, h);
  }, y = () => {
    r.interrupt(), c = !!a && !a.paused && a.readyState >= 3;
  }, w = (M = !1) => {
    if (!a) return;
    r.sample({
      monotonicMs: performance.now(),
      epochMs: Date.now(),
      positionSeconds: J(a),
      durationSeconds: Ve(a),
      playbackRate: a.playbackRate,
      playing: !ce(a) && c && (M || !a.paused && !a.seeking && a.readyState >= 3) && !document.hidden
    }) && u();
  }, v = () => {
    try {
      const M = t();
      if (M !== a) {
        g(), a?.removeEventListener("ratechange", y), a = M, r.interrupt(), c = !!a && !a.paused && a.readyState >= 3;
        for (const S of p) a?.addEventListener(S, d);
        for (const S of m) a?.addEventListener(S, h);
        a?.addEventListener("ratechange", y);
      }
      const E = Date.now();
      w(), E - s >= 12e4 && u(), o.tick();
    } catch {
    }
  }, f = () => {
    r.interrupt(), document.hidden && u(!0);
  }, b = () => {
    w(!0), r.interrupt(), u(!0);
  };
  document.addEventListener("visibilitychange", f), window.addEventListener("pagehide", b);
  const x = setInterval(v, 1e3);
  return u(), { refresh: v, destroy() {
    l || (l = !0, clearInterval(x), g(), a?.removeEventListener("ratechange", y), document.removeEventListener("visibilitychange", f), window.removeEventListener("pagehide", b), b(), setTimeout(() => o.stop(), 5500));
  } };
}
function jv(e, t, n, r) {
  t.clear(), n.clear();
  const o = [];
  for (const i of e) {
    const s = Ih(i);
    s && t.set(i.id, s);
    const a = i.manifestFacts?.audioLanguages ?? [], c = i.manifestFacts?.resolutions ?? [];
    (a.length || c.length) && n.set(i.id, {
      languages: [...a],
      resolutions: c.map((l) => ({ height: l.height, width: l.width }))
    });
    for (const l of c)
      o.some((u) => u.height === l.height && u.width === l.width) || o.push(l);
  }
  r.seedProbeResolutions(
    o.sort((i, s) => s.height - i.height),
    new Map(
      [...n].filter(([, i]) => i.resolutions.length).map(([i, s]) => [i, s.resolutions])
    )
  ), r.seedProbeLanguages(new Map(
    [...n].map(([i, s]) => [i, s.languages])
  ));
}
const Yv = "/public/playback/quality-grant", Qv = "emp.playback-quality.aggregate.v1";
function Jv(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), r = [];
  let o = "", i = !1, s = !1;
  function a(h) {
    c(), !s && (o ? h() : r.push(h));
  }
  function c() {
    if (i || typeof fetch != "function") return;
    const h = e.boot().shareKey ?? "";
    if (!/^[0-9a-f]{32}$/i.test(h)) {
      s = !0;
      return;
    }
    i = !0;
    try {
      fetch(Yv, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ shareKey: h })
      }).then(async (p) => {
        if (!p.ok) throw new Error("grant");
        const m = await p.json();
        if (m?.code !== 0 || typeof m.data?.endpoint != "string") throw new Error("grant");
        o = m.data.endpoint;
        for (const y of m.data.lines ?? [])
          typeof y?.lineCode == "string" && typeof y?.lineToken == "string" && y.lineToken && t.set(y.lineCode, y.lineToken);
        const g = r.splice(0);
        for (const y of g) y();
      }).catch(() => {
        s = !0, r.length = 0;
      });
    } catch {
      s = !0, r.length = 0;
    }
  }
  function l(h, p) {
    if (!o) return;
    const m = JSON.stringify({ schemaVersion: Qv, evidenceKind: h, items: [p] });
    try {
      if (typeof navigator < "u" && typeof navigator.sendBeacon == "function") {
        const g = new Blob([m], { type: "application/json" });
        if (navigator.sendBeacon(o, g)) return;
      }
    } catch {
    }
    try {
      fetch(o, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: m,
        keepalive: !0
      }).catch(() => {
      });
    } catch {
    }
  }
  function u(h) {
    return h.filter(Boolean).join(":").slice(0, 96);
  }
  function d(h, p, m, g) {
    const y = (/* @__PURE__ */ new Date()).toISOString();
    return {
      adBreakCount: 0,
      adDensityScore: null,
      adSampleCount: 0,
      adSecondsPerHour: null,
      claritySampleCount: 0,
      decisionReason: m.failure > 0 ? "PLAYBACK_ERROR" : "STABLE_WINDOW",
      dominantResolutionHeight: null,
      failureCount: m.failure,
      healthSampleCount: m.success + m.failure,
      lineToken: h,
      observedAt: y,
      speedSampleCount: 0,
      subjectKind: "LINE",
      successCount: m.success,
      throughputKbps: null,
      windowEndedAt: y,
      windowKey: p,
      windowStartedAt: y,
      ...g
    };
  }
  return {
    bind(h) {
      if (!h || typeof h.addEventListener != "function") return;
      const p = () => {
        const m = e.activeLineId(), g = h.videoHeight ?? 0;
        if (!m || g <= 0) return;
        const y = u([e.boot().resumeKey ?? "", m, "pb", String(Math.floor(Date.now() / 12e4))]);
        n.has(y) || a(() => {
          const w = t.get(m);
          !w || n.has(y) || (n.add(y), l("PLAYBACK", d(w, y, { failure: 0, success: 1 }, {
            claritySampleCount: 1,
            dominantResolutionHeight: g
          })));
        });
      };
      h.addEventListener("loadeddata", p), h.addEventListener("resize", p), h.addEventListener("error", () => {
        const m = e.activeLineId();
        if (!m) return;
        const g = u([e.boot().resumeKey ?? "", m, "pbf", String(Math.floor(Date.now() / 12e4))]);
        n.has(g) || [...n].some((y) => y.includes(`:${m}:pb:`)) || a(() => {
          const y = t.get(m);
          !y || n.has(g) || (n.add(g), l("PLAYBACK", d(y, g, { failure: 1, success: 0 }, {})));
        });
      });
    },
    destroy() {
      s = !0, r.length = 0;
    },
    reportProbes(h) {
      const p = e.boot().resumeKey ?? "";
      for (const m of h) {
        const g = m.reachable === !1 || m.error === "http" || m.error === "network" || m.error === "timeout", y = Zv(m.manifestFacts?.resolutions), w = m.throughputKbps !== void 0 || y !== void 0 || m.latencyMs !== void 0 && m.latencyMs > 0;
        if (!g && m.reachable !== !0 && !w) continue;
        const v = u([p, m.id, "ap"]);
        n.has(v) || a(() => {
          const f = t.get(m.id);
          if (!f || n.has(v)) return;
          n.add(v);
          const b = g ? 0 : m.reachable === !0 ? 1 : 0;
          l("ACTIVE_PROBE", d(f, v, { failure: g ? 1 : 0, success: b }, {
            ...y ? { claritySampleCount: 1, dominantResolutionHeight: y } : {},
            ...m.throughputKbps !== void 0 ? { speedSampleCount: 1, throughputKbps: Math.round(m.throughputKbps) } : {},
            ...m.throughputKbps === void 0 && m.latencyMs && m.latencyMs > 0 ? { latencyMs: Math.round(m.latencyMs) } : {}
          }));
        });
      }
    },
    start: c
  };
}
function Zv(e) {
  let t = 0;
  for (const n of e ?? []) n.height > t && (t = n.height);
  return t > 0 ? t : void 0;
}
const ew = {
  zh_cantonese: "粤语",
  zh_mandarin: "国语"
};
function Pn(e) {
  const t = String(e || "").trim().toLowerCase();
  if (t) {
    if (t === "zh_cantonese" || /\b(yue|zh-yue|cantonese)\b|粤语|广东话/.test(t))
      return "zh_cantonese";
    if (t === "zh_mandarin" || /\b(cmn|zh-cmn|mandarin)\b|国语|普通话/.test(t))
      return "zh_mandarin";
  }
}
function tw(e, t) {
  if (!t) return !1;
  const n = String(e || "").trim().toUpperCase();
  return n === "HIGH" || n === "MEDIUM";
}
function Ml(e, t, n) {
  const r = /* @__PURE__ */ new Set(), o = (i) => {
    const s = Pn(i);
    s && r.add(s);
  };
  tw(e.hints?.audioLanguageConfidence, e.hints?.audioLanguage) && o(e.hints?.audioLanguage);
  for (const i of t?.languages ?? []) o(i);
  for (const i of n ?? [])
    o(i.language), o(i.label);
  return [...r];
}
function nw(e) {
  const t = e.probeLanguages ?? /* @__PURE__ */ new Map(), n = e.sources.map((a, c) => {
    const l = t.get(a.id);
    return {
      index: c,
      languages: Ml(
        a,
        l ? { languages: l } : void 0,
        c === e.activeIndex ? e.tracks : void 0
      )
    };
  }), r = [...new Set(n.flatMap((a) => a.languages))];
  if (r.length < 2) return;
  const o = r.map((a) => ({ value: a, label: ew[a] })), i = e.tracks?.find((a) => a.active), s = Pn(i?.language || i?.label) || n[e.activeIndex]?.languages[0] || r[0];
  if (s)
    return {
      activeValue: s,
      options: o,
      onSelect: (a) => rw(a, {
        activeIndex: e.activeIndex,
        onSelectLine: e.onSelectLine,
        perLine: n,
        ...e.tracks ? { tracks: e.tracks } : {}
      })
    };
}
function rw(e, t) {
  const n = Pn(e);
  if (!n) return { kind: "UNCHANGED" };
  const r = (t.tracks ?? []).find((s) => Pn(s.language || s.label) === n && s.id !== void 0);
  if (r?.id !== void 0) return { kind: "AUDIO_TRACK", trackId: r.id };
  const i = [t.activeIndex, ...t.perLine.map((s) => s.index)].filter((s, a, c) => s >= 0 && c.indexOf(s) === a).find((s) => t.perLine[s]?.languages.includes(n));
  return i === void 0 || i === t.activeIndex ? { kind: "UNCHANGED" } : (t.onSelectLine(i), { kind: "LINE_REBUILD" });
}
function ow(e) {
  const t = e.setting;
  if (!t) return;
  for (const i of t.option ?? []) Vr(e, i);
  const n = t.add;
  if (!n || n.__shareNoticePatched) return;
  const r = n.bind(t), o = ((i) => (Vr(e, i), r(i)));
  o.__shareNoticePatched = !0, t.add = o;
}
function Vr(e, t) {
  if (t) {
    if (!t.__shareNoticeBound) {
      if (t.__shareNoticeBound = !0, typeof t.onSelect == "function") {
        const n = t.onSelect;
        t.onSelect = function(...r) {
          const o = t.tooltip, i = n.apply(this, r), s = Fs(i, t);
          return t.selector && s && s === o || Ds(e, s), i;
        };
      }
      if (typeof t.onSwitch == "function") {
        const n = t.onSwitch;
        t.onSwitch = function(...r) {
          const o = n.apply(this, r);
          return Ds(e, Fs(o, t)), o;
        };
      }
    }
    for (const n of t.selector ?? []) Vr(e, n);
  }
}
function Fs(e, t) {
  if (typeof e == "string" && e.trim()) return e.replace(/<[^>]*>/g, "").trim();
  const n = t.tooltip || t.html;
  return typeof n == "string" ? n.replace(/<[^>]*>/g, "").trim() : "";
}
function Ds(e, t) {
  if (t)
    try {
      e.setting && (e.setting.show = !1), e.notice && (e.notice.show = t);
    } catch {
    }
}
const Al = "emp.player.shield.v1", iw = "emp.playback.preference", _l = "emp.player.show-rate.v1", Tl = "emp.mux.enabled", kl = "emp.mux.concurrency", Ll = "emp.mux.aheadSec", dr = "emp-playback-rate", Rl = "emp-show-rate", sw = "emp-mux-prefetch", Bo = 64, aw = /* @__PURE__ */ new Set([
  "BALANCED",
  "CLARITY_FIRST",
  "LOW_AD_FIRST",
  "SPEED_FIRST"
]), qt = [
  { value: "off", label: "关闭", enabled: !1, concurrency: 4, aheadSec: 120 },
  { value: "light", label: "轻量 · 2路 / 30秒", enabled: !0, concurrency: 2, aheadSec: 30 },
  { value: "standard", label: "标准 · 4路 / 120秒", enabled: !0, concurrency: 4, aheadSec: 120 },
  { value: "high", label: "高 · 6路 / 180秒", enabled: !0, concurrency: 6, aheadSec: 180 },
  { value: "extreme", label: "极限 · 8路 / 240秒", enabled: !0, concurrency: 8, aheadSec: 240 }
], Il = /* @__PURE__ */ new Set(["auto", "black", "blur", "glyph", "mirror", "mosaic"]), Nl = /* @__PURE__ */ new Set(["MANUAL_ONLY", "SMART"]);
function Ol(e) {
  const t = String(e ?? "").trim().toUpperCase();
  return aw.has(t) ? t : void 0;
}
const cw = "CLARITY_FIRST";
function lw(e = globalThis.location?.search ?? "") {
  return Ol(new URLSearchParams(e).get("preference")) ?? cw;
}
function uw(e, t) {
  return {
    active: e,
    onSelect: (n) => {
      const r = Ol(n) ?? e;
      gn(iw, r), t(r);
    }
  };
}
function dw() {
  let e = Pw();
  return () => ({
    ...e,
    allowManual: !0,
    onChange: (t) => {
      e = {
        effect: t.effect && Il.has(t.effect) ? t.effect : e.effect,
        enabled: typeof t.enabled == "boolean" ? t.enabled : e.enabled,
        mode: t.mode && Nl.has(t.mode) ? t.mode : e.mode,
        sharedRules: typeof t.sharedRules == "boolean" ? t.sharedRules : e.sharedRules
      }, Uw(Al, e);
    }
  });
}
const fw = { EARLY: "抢先版", OFFICIAL: "正式版" }, hw = { zh_cantonese: "粤语", zh_mandarin: "国语" }, $s = {
  "2160p": { short: "4K", menu: "4K" },
  "1440p": { short: "2K", menu: "2K" },
  "1080p": { short: "超清", menu: "超清(1080P)" },
  "720p": { short: "高清", menu: "高清(720P)" },
  "576p": { short: "标清", menu: "标清(576P)" },
  "480p": { short: "标清", menu: "标清(480P)" },
  "360p": { short: "标清", menu: "标清(360P)" }
};
function Cn(e = 0, t = 0) {
  const n = e > 0 ? Math.round(e) : 0, r = t > 0 ? Math.round(t) : 0;
  if (n <= 0) return;
  const o = r > 0 ? Math.max(r, n) : n;
  let i = n;
  if (r > 0 && (o >= 3800 ? i = Math.max(n, 2160) : o >= 2500 ? i = Math.max(n, 1440) : o >= 1800 ? i = Math.max(n, 1080) : o >= 1080 && (i = Math.max(n, 720))), i >= 2e3) return "2160p";
  if (i >= 1360) return "1440p";
  if (i >= 1e3) return "1080p";
  if (i >= 700) return "720p";
  if (i >= 540) return "576p";
  if (i >= 440) return "480p";
  if (i >= 320) return "360p";
}
function jr(e, t, n) {
  return Pl(e, t, n, "short");
}
function pw(e, t, n) {
  return Pl(e, t, n, "menu");
}
function Pl(e, t, n, r) {
  const o = String(e || "").trim().toLowerCase(), i = o in $s ? o : Cn(t ?? 0, n ?? 0);
  return i ? $s[i][r] : "";
}
function mw(e, t, n = !1) {
  const r = t ?? {}, o = n && e.hints?.editionKind ? fw[e.hints.editionKind] : "", i = Ml(e, r).map((l) => hw[l]).join("/"), s = (r.resolutions ?? []).reduce((l, u) => !l || u.height > l.height ? u : l, void 0), a = s ? jr(void 0, s.height, s.width) : jr(e.hints?.declaredResolution);
  return [o, i, a].filter(Boolean).join(" · ") || void 0;
}
function gw() {
  const e = /* @__PURE__ */ new Set();
  return {
    channel: {
      subscribe(t) {
        return e.add(t), () => e.delete(t);
      }
    },
    emit() {
      for (const t of e)
        try {
          t();
        } catch {
        }
    }
  };
}
function yw(e = {}) {
  let t, n = [], r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  return {
    onMediaFacts: (i) => {
      t = i;
    },
    seedProbeLanguages(i) {
      o = i;
    },
    seedProbeResolutions(i, s) {
      n = i, r = s ?? /* @__PURE__ */ new Map();
    },
    mediaSelection: () => {
      const i = Sw(t), s = ww(e.sources?.() ?? [], r, i), a = i.resolution && vw(i) ? bw(i.resolution, s, e.onSelectLine) : Ew(n).resolution, c = nw({
        sources: e.sources?.() ?? [],
        activeIndex: e.activeIndex?.() ?? 0,
        probeLanguages: o,
        ...t?.audioTracks ? { tracks: t.audioTracks } : {},
        onSelectLine: e.onSelectLine ?? (() => {
        })
      }) ?? i.language;
      return {
        ...a ? { resolution: a } : {},
        ...c ? { language: c } : {}
      };
    }
  };
}
function vw(e) {
  return (e.resolution?.options ?? []).some((t) => (t.height ?? 0) > 0);
}
function ww(e, t, n) {
  const r = new Set(
    (n.resolution?.options ?? []).filter((i) => (i.height ?? 0) > 0).map((i) => Cn(i.height ?? 0, i.width ?? 0)).filter((i) => !!i)
  ), o = [];
  return e.forEach((i, s) => {
    for (const a of t.get(i.id) ?? []) {
      const c = Cn(a.height, a.width);
      !c || r.has(c) || (r.add(c), o.push({
        value: `line:${s}`,
        height: a.height,
        ...a.width !== void 0 ? { width: a.width } : {}
      }));
    }
  }), o;
}
function bw(e, t, n) {
  if (!t.length) return e;
  const r = e.activeValue === "auto" ? e.options.find((o) => o.value !== "auto" && (o.height ?? 0) > 0) : e.options.find((o) => o.value === e.activeValue);
  return {
    activeValue: e.activeValue ?? "auto",
    options: Go(
      [...e.options.filter((o) => o.value !== "auto"), ...t],
      r
    ),
    onSelect: (o) => {
      if (o.startsWith("line:")) {
        const i = Number(o.slice(5));
        return Number.isInteger(i) && n?.(i), { kind: "LINE_REBUILD" };
      }
      return e.onSelect(o);
    }
  };
}
function Go(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const o of e) {
    const s = Cn(o.height ?? 0, o.width ?? 0) ?? `raw:${o.value}`, a = n.get(s);
    (!a || (o.height ?? 0) >= (a.height ?? 0)) && n.set(s, o);
  }
  const r = jr(void 0, t?.height, t?.width);
  return [
    { value: "auto", label: r ? `自动 · 当前 ${r}` : de.auto },
    ...[...n.values()].sort((o, i) => (i.height ?? 0) - (o.height ?? 0)).map((o) => ({
      value: o.value,
      label: pw(void 0, o.height, o.width) || de.quality,
      ...o.width !== void 0 ? { width: o.width } : {},
      ...o.height !== void 0 ? { height: o.height } : {}
    }))
  ];
}
function Ew(e) {
  if (e.length < 1) return {};
  const t = e.reduce((n, r) => (r.height ?? 0) >= (n.height ?? 0) ? r : n);
  return {
    resolution: {
      activeValue: "auto",
      options: Go(
        e.map((n, r) => ({
          value: `probe:${r}`,
          height: n.height,
          ...n.width !== void 0 ? { width: n.width } : {}
        })),
        t
      ),
      onSelect: () => ({ kind: "UNCHANGED" })
    }
  };
}
function xw(e) {
  const t = e?.hlsLevels ?? [], n = e?.videoWidth ?? 0, r = e?.videoHeight ?? 0;
  if (r <= 0 || t.some((s) => (s.height ?? 0) > 0)) return t;
  const o = { height: r, ...n > 0 ? { width: n } : {} };
  if (!t.length) return [{ index: -1, ...o }];
  const i = e?.hlsLevel?.index ?? t[0]?.index;
  return t.map((s) => s.index === i ? { ...s, ...o } : s);
}
function Sw(e) {
  const t = xw(e), n = (e?.audioTracks ?? []).filter((o) => o.id !== void 0), r = {};
  if (t.length >= 1) {
    const o = e?.hlsLevel?.index, i = t.find((a) => a.index === o) ?? t[0], s = e?.autoLevel === !1 && o !== void 0;
    r.resolution = {
      activeValue: s ? String(o) : "auto",
      options: Go(
        t.map((a) => ({
          value: String(a.index),
          ...a.height !== void 0 ? { height: a.height } : {},
          ...a.width !== void 0 ? { width: a.width } : {}
        })),
        i
      ),
      onSelect: (a) => {
        if (a === "auto") return { kind: "HLS_AUTO" };
        const c = Number(a);
        return Number.isInteger(c) && c >= 0 ? { kind: "HLS_LEVEL", levelIndex: c } : { kind: "UNCHANGED" };
      }
    };
  }
  if (n.length >= 2) {
    const o = n.find((i) => i.active) ?? n[0];
    r.language = {
      activeValue: String(o?.id ?? ""),
      options: n.map((i) => ({
        value: String(i.id),
        label: i.label?.trim() || i.language || de.language
      })),
      onSelect: (i) => ({ kind: "AUDIO_TRACK", trackId: i })
    };
  }
  return r;
}
function Mw(e, t = "-- Mbps") {
  if (e === void 0 || !Number.isFinite(e) || e < Bo) return t;
  const n = e / 1e3;
  return `${n >= 10 ? n.toFixed(1) : n.toFixed(2)} Mbps`;
}
function Aw(e) {
  return /\.(m3u8|ts|m4s|mp4|m4v|cmfv|cmfa)(\?|#|$)/i.test(e);
}
function Wo(e) {
  const n = globalThis.Artplayer?.instances;
  if (!Array.isArray(n)) return;
  let r;
  for (const o of n) {
    const i = o.template?.$player, s = o.template?.$container;
    (i instanceof HTMLElement && e.contains(i) || s instanceof HTMLElement && (s === e || e.contains(s))) && (r = o);
  }
  return r;
}
function Cl(e) {
  const t = Yr(), n = Fw();
  return [
    {
      name: Rl,
      html: "显示速率",
      icon: J1,
      switch: t,
      tooltip: t ? "已显示速率" : "已隐藏速率",
      onSwitch: (r) => {
        const o = r.switch !== !0;
        return r.switch = o, r.tooltip = o ? "已显示速率" : "已隐藏速率", Cw(o), o;
      }
    },
    {
      name: sw,
      html: "多路预取",
      icon: Z1,
      tooltip: Us(n),
      width: 240,
      selector: qt.map((r) => ({
        default: r.value === n,
        html: r.label,
        value: r.value
      })),
      onSelect: (r) => {
        const o = Dw(String(r.value || ""));
        return Us(o);
      }
    }
  ];
}
function _w(e, t) {
  return Tw(e, t);
}
function Tw(e, t) {
  let n = !1, r;
  const o = performance.now() + 2500, i = () => {
    if (n) return;
    const s = Wo(e);
    if (s?.controls) {
      r = kw(s, t);
      return;
    }
    performance.now() < o && setTimeout(i, 50);
  };
  return i(), () => {
    n = !0, r?.();
  };
}
function kw(e, t) {
  let n = Yr(), r, o;
  Rw();
  const i = (u) => ({
    click: () => {
    },
    html: u,
    index: 21,
    name: dr,
    position: "right",
    style: {
      cursor: "default",
      fontVariantNumeric: "tabular-nums",
      minWidth: "4.8em",
      opacity: "0.95",
      paddingInline: "6px",
      pointerEvents: "none"
    }
  }), s = (u) => {
    try {
      const d = e.setting?.option?.find((h) => h.name === Rl);
      d && (d.tooltip = u);
    } catch {
    }
  }, a = () => {
    n = Yr();
    const u = Lw(e);
    u !== void 0 && (r = u);
    const d = Mw(r);
    n && s(d);
    const h = e.controls[dr];
    if (!n) {
      h && (h.style.display = "none");
      return;
    }
    if (h) {
      h.style.display = "", h.textContent = d;
      return;
    }
    try {
      e.controls.add(i(d));
    } catch {
    }
  }, c = () => {
    try {
      for (const u of Cl(t)) {
        const d = String(u.name || "");
        d && e.setting?.find?.(d) || e.setting?.add?.(u);
      }
    } catch {
    }
  }, l = () => {
    ow(e), c(), a(), o = setInterval(a, 1e3);
  };
  return e.isReady ? l() : e.once?.("ready", l), () => {
    o && clearInterval(o), Iw();
    try {
      e.controls.remove(dr);
    } catch {
    }
  };
}
function Lw(e) {
  const t = Nw();
  if (t !== void 0) return t;
  const n = Ow(e)?.bandwidthEstimate;
  if (typeof n == "number" && n > 0) {
    const a = n / 1e3;
    if (a >= Bo) return a;
  }
  const r = performance.now();
  let o = 0, i = r;
  for (const a of performance.getEntriesByType("resource")) {
    if (r - a.startTime > 8e3 || !Aw(a.name)) continue;
    const c = a.transferSize || a.encodedBodySize || a.decodedBodySize;
    c > 0 && (o += c, a.startTime < i && (i = a.startTime));
  }
  const s = Math.max(1, (r - i) / 1e3);
  if (!(o <= 0))
    return o * 8 / s / 1e3;
}
let Ke = [], ht = 0, pt;
function Rw() {
  ht += 1, !(ht !== 1 || typeof SourceBuffer > "u" || pt) && (pt = SourceBuffer.prototype.appendBuffer, SourceBuffer.prototype.appendBuffer = function(t) {
    const n = ArrayBuffer.isView(t) || t instanceof ArrayBuffer ? t.byteLength : 0;
    if (n > 0) {
      const r = performance.now();
      Ke.push({ at: r, bytes: n });
      const o = r - 1e4;
      (Ke.length > 64 || Ke[0] && Ke[0].at < o) && (Ke = Ke.filter((i) => i.at >= o));
    }
    return pt.call(this, t);
  });
}
function Iw() {
  ht = Math.max(0, ht - 1), !(ht > 0 || !pt || typeof SourceBuffer > "u") && (SourceBuffer.prototype.appendBuffer = pt, pt = void 0, Ke = []);
}
function Nw(e = 2500) {
  if (ht <= 0) return;
  const n = performance.now() - e;
  let r = 0;
  for (const i of Ke)
    i.at >= n && (r += i.bytes);
  if (r <= 0) return;
  const o = r * 8 / (e / 1e3) / 1e3;
  return o >= Bo ? o : void 0;
}
function Ow(e) {
  const t = e.video, n = [e.hls, e.Hls, e._hls, t?.hls];
  for (const r of n)
    if (r && typeof r.bandwidthEstimate == "number") return r;
}
function Pw() {
  const e = $w(Al);
  return {
    effect: e?.effect && Il.has(e.effect) ? e.effect : "auto",
    enabled: typeof e?.enabled == "boolean" ? e.enabled : !0,
    mode: e?.mode && Nl.has(e.mode) ? e.mode : "SMART",
    sharedRules: typeof e?.sharedRules == "boolean" ? e.sharedRules : !0
  };
}
function Yr() {
  try {
    return localStorage.getItem(_l) !== "0";
  } catch {
    return !0;
  }
}
function Cw(e) {
  try {
    localStorage.setItem(_l, e ? "1" : "0");
  } catch {
  }
}
function Fw() {
  if (!(fr(Tl) !== "0")) return "off";
  const t = Number.parseInt(fr(kl) || "", 10), n = Number.parseInt(fr(Ll) || "", 10);
  return qt.find((r) => r.enabled && r.concurrency === t && r.aheadSec === n)?.value ?? "standard";
}
function Dw(e) {
  const t = qt.find((n) => n.value === e) ?? qt[2];
  return gn(Tl, t.enabled ? "1" : "0"), gn(kl, String(t.concurrency)), gn(Ll, String(t.aheadSec)), t.value;
}
function Us(e) {
  return qt.find((t) => t.value === e)?.label ?? "标准 · 4路 / 120秒";
}
function fr(e) {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
}
function gn(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function $w(e) {
  try {
    const t = localStorage.getItem(e);
    return t ? JSON.parse(t) : void 0;
  } catch {
    return;
  }
}
function Uw(e, t) {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {
  }
}
function Hs(e) {
  return e?.reason === "NETWORK" ? "网络连接异常，请检查网络后重试" : e?.reason === "UNAVAILABLE" ? "当前线路暂时不可用" : "没有可播放的线路";
}
function Hw(e) {
  const { notice: t } = e, n = e.now ?? Date.now, r = e.schedule ?? setTimeout, o = e.cancel ?? clearTimeout;
  let i, s = 0, a = 0, c = !1, l = !1, u = 0, d = Hs(), h;
  const p = () => {
    i !== void 0 && o(i), i = void 0;
  }, m = () => {
    h?.(), h = void 0;
  }, g = () => {
    const x = e.video?.();
    return !!(x && x.paused === !1 && x.ended !== !0);
  }, y = () => {
    u++, c = !1, l = !1, s = 0, a = 0, p(), m(), zr(t);
  }, w = () => {
    u++, c = !1, p(), m(), zr(t);
  }, v = () => {
    m();
    const x = e.video?.();
    if (!x?.addEventListener) return;
    const M = () => {
      x.paused || x.ended || y();
    };
    x.addEventListener("playing", M), h = () => x.removeEventListener?.("playing", M);
  }, f = () => {
    p();
    const x = Math.max(0, Math.ceil((a - n()) / 1e3)), M = l ? [] : [
      {
        label: c ? "正在测速…" : x ? `重新测速（${x}秒）` : "重新测速",
        disabled: c || x > 0,
        onClick: () => {
          b();
        }
      },
      { label: "刷新页面", disabled: c, onClick: e.reload ?? (() => location.reload()) }
    ];
    lt(t, d, M, w), v(), !(l || t.hidden) && x > 0 && (i = r(() => {
      i = void 0, t.hidden || f();
    }, Math.min(1e3, Math.max(1, a - n()))));
  }, b = async () => {
    if (c || t.hidden || n() < a) return;
    c = !0;
    const x = u;
    f();
    let M = !1;
    try {
      M = await e.retry();
    } catch {
    }
    if (x === u) {
      if (c = !1, M) {
        y();
        return;
      }
      s++, a = n() + Math.min(3e4, 5e3 * 2 ** Math.min(s - 1, 3)), f();
    }
  };
  return {
    show(x) {
      if (l = !1, d = Hs(x), g()) {
        y();
        return;
      }
      e.onShow?.(), f();
    },
    showPlain(x) {
      if (l = !0, d = x, g()) {
        y();
        return;
      }
      f();
    },
    reset: y
  };
}
const Bw = "当前线路卡顿，准备切换线路";
function Gw(e, t) {
  const n = e?.trim();
  return t === "STALL" ? n ? `网络卡顿，已切换到 ${n}` : "网络卡顿，已切换线路" : t === "FAILOVER" ? n ? `线路不可用，已切换到 ${n}` : "线路不可用，已切换线路" : "";
}
function Fl(e, t) {
  if (!t) return !1;
  const n = Wo(e);
  if (!n?.notice) return !1;
  try {
    return n.notice.show = t, !0;
  } catch {
    return !1;
  }
}
function Ww(e, t, n) {
  Fl(e, Gw(n, t));
}
const qw = 3e3, Xw = 100;
function Kw(e) {
  const t = Math.max(0, Math.round(e));
  if (t < 60) return `${t} 秒`;
  const n = Math.floor(t / 60), r = t % 60;
  return r === 0 ? `${n} 分钟` : `${n} 分 ${r} 秒`;
}
function zw(e) {
  const t = e.count, n = e.seconds;
  return typeof t == "number" && t > 0 && typeof n == "number" && Number.isFinite(n) && n > 0 ? `已为您屏蔽 ${t} 段影视插播广告，共 ${Kw(n)}` : "已为您屏蔽影视插播广告";
}
function Vw(e, t) {
  const n = qw, r = Xw, o = setTimeout, i = clearTimeout;
  let s, a = "";
  const c = jw(e), l = () => {
    s !== void 0 && i(s), s = void 0;
  }, u = () => {
    l(), a = "", c && (c.hidden = !0, c.textContent = "");
  }, d = () => {
    if (s = void 0, !(!a || !c)) {
      if (Qw(e, c), !Yw(c, e)) {
        c.hidden = !0, s = o(d, r);
        return;
      }
      c.textContent = a, c.hidden = !1, s = o(() => {
        s = void 0, a = "", c.hidden = !0, c.textContent = "";
      }, n);
    }
  };
  return {
    show(h) {
      !h || !c || (a = h, l(), d());
    },
    destroy: u
  };
}
function jw(e) {
  const t = globalThis.document?.getElementById?.("toast");
  if (qo(t)) return t;
  const n = e.ownerDocument ?? globalThis.document;
  if (!n?.createElement) return;
  const r = n.createElement("div");
  return r.className = "emp-player-notice", r.hidden = !0, (e.parentElement ?? e).appendChild(r), r;
}
function Dl(e, t) {
  const r = (e.ownerDocument ?? t.ownerDocument ?? globalThis.document)?.getElementById?.("cover");
  return qo(r) ? r : void 0;
}
function Yw(e, t) {
  const n = Dl(e, t);
  return !n || n.hidden ? !0 : !!n.classList?.contains?.("is-ready");
}
function Qw(e, t) {
  const n = Wo(e)?.template?.$player;
  if (!qo(n) || t.parentElement === n) return;
  const r = Dl(t, e);
  r && !r.hidden && !n.contains(r) || n.appendChild(t);
}
function qo(e) {
  return !!e && typeof e.appendChild == "function";
}
function Ye(e = typeof navigator > "u" ? "" : navigator.userAgent) {
  const t = globalThis.Artplayer?.utils;
  return typeof t?.isMobile == "boolean" ? t.isMobile : /Android|iPhone|iPod|iPad|Mobile/i.test(e);
}
function ye(e) {
  return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
var Qe = { cssPrefix: "emp" };
const $l = Qe.cssPrefix + "-playback-episode", Jw = Qe.cssPrefix + "-playback-next-episode", Zw = Qe.cssPrefix + "-playback-prev-episode", eb = Qe.cssPrefix + "-playback-auto-next";
function ke(e) {
  try {
    return e?.();
  } catch {
    return;
  }
}
function Qr(e) {
  return e?.unitKind || "EPISODE";
}
function Bs(e) {
  if (!e || e.disabled) return !1;
  const t = Qr(e);
  return t === "EPISODE" || t === "RANGE_BUNDLE";
}
function Ul(e, t) {
  if (!e?.activeValue) return;
  const n = e.options.findIndex((i) => i.value === e.activeValue), r = e.options[n];
  if (n < 0 || !Bs(r)) return;
  const o = e.options[n + t];
  return Bs(o) && Qr(o) === Qr(r) ? o : void 0;
}
function tb(e) {
  return Ul(e, 1);
}
function nb(e) {
  return Ul(e, -1);
}
function Hl(e, t) {
  if (t.option(ke(e)))
    return {
      name: t.name,
      html: `<span class="${Qe.cssPrefix}-control-icon">${t.icon}</span>`,
      position: "left",
      index: t.index,
      tooltip: t.tooltip,
      click: () => {
        const n = ke(e), r = t.option(n);
        r && n?.onSelect(r.value);
      }
    };
}
function Bl(e, t = de) {
  return Hl(e, {
    icon: yl,
    index: 11,
    name: Jw,
    option: tb,
    tooltip: t.nextEpisode
  });
}
function Gl(e, t = de) {
  return Hl(e, {
    icon: Y1,
    index: 9,
    name: Zw,
    option: nb,
    tooltip: t.previousEpisode
  });
}
function Jr(e, t) {
  const n = e.options.find((s) => s.value === e.activeValue), r = On(n, t, e.options);
  if (e.episodeLabelStyle === "title") return t.currentPlaying(tt(e, n, t));
  const o = n?.label?.trim(), i = o && o !== r ? `${r} · ${o}` : r;
  return t.currentPlaying(i);
}
function Gs(e, t) {
  const n = `<span class="${Qe.cssPrefix}-control-icon">${z1}</span>`;
  if (Ye() && e.episodeLabelStyle !== "title") return n;
  const r = e.options.find((i) => i.value === e.activeValue), o = e.episodeLabelStyle === "title" ? ` class="${Qe.cssPrefix}-episode-title"` : "";
  return `${n}<span${o}>${ye(tt(e, r, t))}</span>`;
}
function Zr(e, t, n) {
  if (!e) return;
  e.classList.toggle("is-title-style", t.episodeLabelStyle === "title");
  const r = Jr(t, n);
  e.setAttribute("aria-label", r), Ye() || t.episodeLabelStyle === "title" ? e.title = r : e.removeAttribute?.("title");
}
function rb(e) {
  const t = e.querySelector('[class$="-control-icon"]'), n = e.querySelector("span:last-of-type");
  if (!(!n || n === t || t?.contains(n)))
    return n;
}
function Wl(e, t, n = !1) {
  let r = rb(e);
  if (Ye() && !n) {
    r?.remove();
    return;
  }
  !r && n && (r = document.createElement("span"), r.className = `${Qe.cssPrefix}-episode-title`, e.append(r)), r && (r.textContent = t);
}
function hr(e, t = de) {
  const n = ke(e);
  if (!n || typeof document > "u") return !1;
  const r = n.options.find((i) => i.value === n.activeValue), o = document.querySelector(`.art-control-${$l}`);
  return o instanceof HTMLElement ? (Wl(o, tt(n, r, t), n.episodeLabelStyle === "title"), Zr(o, n, t), !0) : !1;
}
function ob(e) {
  const t = ke(e);
  return !!(t && t.options.length >= 2);
}
function ql(e, t = de) {
  const n = ke(e);
  if (!n || n.options.length < 2) return;
  let r, o, i;
  return {
    name: $l,
    html: Gs(n, t),
    position: "left",
    index: 12,
    ...Ye() ? { tooltip: Jr(n, t) } : {},
    click: () => r?.toggle(),
    sync() {
      const s = ke(e);
      if (!s || s.options.length < 2) return !1;
      const a = s.options.find((c) => c.value === s.activeValue);
      return this.html = Gs(s, t), this.tooltip = Ye() ? Jr(s, t) : void 0, i && Wl(i, tt(s, a, t), s.episodeLabelStyle === "title"), Zr(i, s, t), r?.sync?.(), !0;
    },
    mounted(s) {
      i = s, Zr(s, ke(e) ?? n, t);
      const a = this.template?.$player ?? s.parentElement;
      if (!a) return;
      r = cv(a, () => ke(e), s, t);
      const c = wl();
      c && (s.addEventListener("mouseenter", r.onEnter), s.addEventListener("mouseleave", r.onLeave));
      const l = r;
      let u = !1;
      const d = () => {
        u || (u = !0, c && (s.removeEventListener("mouseenter", l.onEnter), s.removeEventListener("mouseleave", l.onLeave)), l.destroy(), r === l && (r = void 0), o === d && (o = void 0), i === s && (i = void 0));
      };
      o = d, this.once?.("destroy", d);
    },
    beforeUnmount() {
      o?.();
    }
  };
}
function ib(e, t = de) {
  const n = ke(e);
  if (n?.autoNext.available)
    return {
      name: eb,
      html: t.autoNext,
      icon: yl,
      switch: n.autoNext.enabled,
      tooltip: n.autoNext.enabled ? `${t.autoNext}已开启` : `${t.autoNext}已关闭`,
      onSwitch: (r) => {
        const o = ke(e);
        if (!o?.autoNext.available) return r.switch === !0;
        o.autoNext.onChange(r.switch !== !0);
        const i = ke(e), s = i?.autoNext.available ? i.autoNext.enabled : r.switch !== !0;
        return r.tooltip = s ? `${t.autoNext}已开启` : `${t.autoNext}已关闭`, s;
      }
    };
}
function sb(e, t) {
  return e && t?.Hls ? Promise.resolve() : new Promise((n, r) => {
    const o = Date.now(), i = () => {
      const s = e ?? globalThis.Artplayer, a = t?.Hls ?? globalThis.Hls;
      if (s && a) {
        n();
        return;
      }
      if (Date.now() - o > 8e3) {
        r(new Error("播放器运行时未就绪"));
        return;
      }
      requestAnimationFrame(i);
    };
    i();
  });
}
const Ws = "0", ab = "1";
function Xl() {
  return typeof localStorage > "u" ? void 0 : localStorage;
}
function cb(e, t = Xl) {
  return {
    enabled() {
      try {
        return t()?.getItem(e) !== Ws;
      } catch {
        return !0;
      }
    },
    set(n) {
      try {
        t()?.setItem(e, n ? ab : Ws);
      } catch {
      }
    }
  };
}
var lb = { cssPrefix: "emp" };
const qs = lb.cssPrefix + "-playback-danmaku", ub = "danmaku", db = "弹幕", cn = "已开启弹幕", ln = "已关闭弹幕";
function fb(e) {
  return `已加载 ${e} 条弹幕`;
}
const hb = "artplayerPluginDanmuku:show", pb = "artplayerPluginDanmuku:hide";
function Xs(e, t) {
  try {
    t ? e?.show() : e?.hide();
  } catch {
  }
}
function mb(e, t) {
  if (!e?.notice) return;
  const n = () => {
    try {
      e.notice && (e.notice.show = t);
    } catch {
    }
  };
  e.playing === !1 && typeof e.once == "function" ? e.once("video:playing", n) : n();
}
function gb(e = cb(Re(ub))) {
  let t, n, r = e.enabled();
  const o = /* @__PURE__ */ new WeakSet(), i = {
    name: qs,
    html: db,
    switch: r,
    tooltip: r ? cn : ln,
    onSwitch: (c) => {
      const l = c.switch !== !0;
      return c.switch = l, c.tooltip = l ? cn : ln, s(l), Xs(n, l), l;
    }
  };
  function s(c) {
    r = c, i.switch = c, i.tooltip = c ? cn : ln, e.set(c);
  }
  function a(c) {
    if (c !== r) {
      s(c);
      try {
        const l = t?.setting?.option?.find((u) => u.name === qs);
        l && l !== i && (l.switch = c, l.tooltip = c ? cn : ln);
      } catch {
      }
    }
  }
  return {
    setting: i,
    attach(c, l) {
      t = c, n = l, r = e.enabled(), Xs(n, r), !o.has(c) && typeof c.on == "function" && (o.add(c), c.on(hb, () => a(!0)), c.on(pb, () => a(!1)));
    },
    loaded(c) {
      c > 0 && e.enabled() && mb(t, fb(c));
    }
  };
}
function Ks(e) {
  return String(e).padStart(2, "0");
}
function Fn(e) {
  return typeof e == "number" && Number.isInteger(e) && e > 0 ? e : void 0;
}
function yb(e) {
  const t = Fn(e);
  return t && t >= 1900 && t <= 2100 ? t : void 0;
}
const vb = /(?:国语|粤语|泰语|韩语|日语|英语|普通话|国配|粤配|中字|中文字幕|原声)版?$/, wb = /无修版?$/, bb = /^(.*\D)((?:19|20)\d{2})$/;
function Kl(e, t) {
  let n = e.trim();
  for (const i of [vb, wb]) {
    const s = n.replace(i, "").trim();
    s.length >= 2 && (n = s);
  }
  const [, r = "", o = ""] = bb.exec(n) ?? [];
  return t && o && Number(o) !== t && r.trim().length >= 2 && (n = r.trim()), n;
}
function Eb(e) {
  const t = yb(e.year), n = Kl(e.title, t);
  if (!n) return "";
  const r = t ? `${n} (${t})` : n;
  if (e.unitKind && e.unitKind !== "EPISODE") return r;
  const o = Fn(e.episodeNumber);
  if (!o) return r;
  const i = Fn(e.seasonNumber) ?? 1;
  return `${r} S${Ks(i)}E${Ks(o)}`;
}
function xb(e) {
  if (!e || typeof e != "object") return;
  const { isMatched: t, matches: n } = e;
  if (t !== !0 || !Array.isArray(n) || !n.length) return;
  const r = n[0];
  return Fn(r?.episodeId);
}
async function Xo(e, t, n) {
  if (!e.ok) throw new Error(`${n} request failed`);
  if (Number(e.headers.get("content-length")) > t) throw new Error(`${n} too large`);
  if (!e.body) throw new Error(`Empty ${n} response`);
  const r = e.body.getReader(), o = new TextDecoder();
  let i = 0, s = "";
  try {
    for (; ; ) {
      const a = await r.read();
      if (a.done) break;
      if (i += a.value.byteLength, i > t) throw new Error(`${n} too large`);
      s += o.decode(a.value, { stream: !0 });
    }
    return s + o.decode();
  } catch (a) {
    throw await r.cancel().catch(() => {
    }), a;
  } finally {
    r.releaseLock();
  }
}
function Sb(e, t) {
  return Xo(e, t, "Thumbnail VTT");
}
class ue extends Error {
  reason;
  source;
  constructor(t, n, r) {
    super(`danmaku ${n}: ${t}`, r === void 0 ? void 0 : { cause: r }), this.reason = t, this.source = n;
  }
}
const Mb = 3e4, Ab = 25e3, _b = 2 * 1024 * 1024, Tb = 4 * 1024, kb = /* @__PURE__ */ new Set(["no_date_match", "variant_mismatch"]);
function Lb(e) {
  switch (e) {
    case "1":
    case "2":
    case "3":
      return 0;
    case "4":
      return 2;
    case "5":
      return 1;
    default:
      return;
  }
}
function Rb(e) {
  const t = Number(e);
  return !Number.isInteger(t) || t < 0 || t > 16777215 ? "#FFFFFF" : `#${t.toString(16).padStart(6, "0").toUpperCase()}`;
}
function zl(e) {
  const t = e?.comments;
  if (!Array.isArray(t)) return;
  const n = [];
  for (const r of t) {
    const { p: o, m: i } = r ?? {};
    if (typeof o != "string" || typeof i != "string") continue;
    const s = i.trim();
    if (!s) continue;
    const [a, c, l] = o.split(","), u = Number(a), d = Lb(c);
    !Number.isFinite(u) || u < 0 || d === void 0 || n.push({ text: s, time: u, mode: d, color: Rb(l) });
  }
  return n;
}
function Ib(e, t, n, r) {
  return e instanceof ue ? e : n ? new ue("timeout", t, e) : r.aborted ? new ue("aborted", t, e) : e instanceof Error && e.message.endsWith("too large") ? new ue("too_large", t, e) : e instanceof SyntaxError ? new ue("invalid", t, e) : new ue("fetch_failed", t, e);
}
function Nb(e) {
  const t = "third-party", n = e.apiBase.replace(/\/+$/, ""), r = e.fetch ?? globalThis.fetch.bind(globalThis), o = e.timeoutMs ?? Mb, i = e.maxBytes ?? _b, s = e.resolveTimeoutMs ?? Ab;
  async function a(u, d = i) {
    return JSON.parse(await Xo(u, d, "danmaku"));
  }
  async function c(u, d) {
    const { signal: h, done: p } = zs(d, s);
    try {
      const m = new URLSearchParams({ unit: u.unit, title: u.title }), g = await r(`${u.url}?${m}`, { signal: h });
      if (!g.ok) return;
      const y = await a(g, Tb), w = y?.episodeId;
      return typeof w == "number" && Number.isInteger(w) && w > 0 ? w : w === 0 && kb.has(y?.reason) ? "settled" : void 0;
    } catch {
      return;
    } finally {
      p();
    }
  }
  async function l(u, d, h) {
    if (!d) {
      const g = await r(`${n}/api/v2/match`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fileName: u }),
        signal: h
      });
      if (d = xb(await a(g)), !d) throw new ue("match_miss", t);
    }
    const p = await r(`${n}/api/v2/comment/${d}?format=json`, { signal: h }), m = zl(await a(p));
    if (!m) throw new ue("invalid", t);
    return m;
  }
  return {
    id: t,
    async load(u, d, h) {
      const p = h ? await c(h, d) : void 0;
      if (d.aborted) throw new ue("aborted", t);
      if (p === "settled") throw new ue("match_miss", t);
      const { signal: m, timedOut: g, done: y } = zs(d, o);
      try {
        return await l(u, p, m);
      } catch (w) {
        throw Ib(w, t, g(), d);
      } finally {
        y();
      }
    }
  };
}
function zs(e, t) {
  const n = new AbortController();
  let r = !1;
  const o = setTimeout(() => {
    r = !0, n.abort();
  }, t), i = () => n.abort();
  return e.aborted ? n.abort() : e.addEventListener("abort", i, { once: !0 }), {
    signal: n.signal,
    timedOut: () => r,
    done: () => {
      clearTimeout(o), e.removeEventListener("abort", i);
    }
  };
}
const Ob = 3e4, Pb = 4 * 1024 * 1024;
function Cb(e, t, n) {
  const r = e?.trim().replace(/\/+$/, ""), o = t?.trim(), i = n?.trim();
  return !r || !o || !i ? "" : `${r}/${encodeURIComponent(o)}/${encodeURIComponent(i)}`;
}
function Fb(e = {}) {
  const t = "asset", n = e.fetch ?? globalThis.fetch.bind(globalThis), r = e.timeoutMs ?? Ob, o = e.maxBytes ?? Pb;
  return {
    id: t,
    async load(i, s) {
      const a = new AbortController();
      let c = !1;
      const l = setTimeout(() => {
        c = !0, a.abort();
      }, r), u = () => a.abort();
      s.aborted ? a.abort() : s.addEventListener("abort", u, { once: !0 });
      try {
        const d = await n(i, { signal: a.signal });
        if (d.status === 404) throw new ue("match_miss", t);
        if (!d.ok) throw new ue("fetch_failed", t);
        const h = zl(JSON.parse(await Xo(d, o, "danmaku")));
        if (!h) throw new ue("invalid", t);
        return h;
      } catch (d) {
        throw d instanceof ue ? d : c ? new ue("timeout", t, d) : s.aborted ? new ue("aborted", t, d) : d instanceof Error && d.message.endsWith("too large") ? new ue("too_large", t, d) : d instanceof SyntaxError ? new ue("invalid", t, d) : new ue("fetch_failed", t, d);
      } finally {
        clearTimeout(l), s.removeEventListener("abort", u);
      }
    }
  };
}
function Db(e, t) {
  const n = e.contentTitle?.trim();
  return n || (t ? "" : e.title.trim());
}
function $b(e) {
  try {
    return new URLSearchParams(e).get("danmaku") === "0";
  } catch {
    return !1;
  }
}
function Ub() {
  return typeof location > "u" ? "" : location.search;
}
function Hb(e = (o) => Nb({ apiBase: o }), t = Ub, n = gb, r = Fb) {
  let o = "", i, s, a;
  return (c) => {
    const l = c.danmaku?.apiBase?.trim();
    if (!l || $b(t())) return;
    const u = Cb(c.danmaku?.unit, c.contentId, c.unit);
    if (u)
      return s ??= r(), a ??= n(), { keyword: u, sources: [s], display: a };
    (l !== o || !i) && (o = l, i = e(l)), a ??= n();
    const d = (c.navigation ?? []).find((w) => w.unitId === c.unit), h = !!d?.episodeNumber && (!d.unitKind || d.unitKind === "EPISODE"), p = Db(c, h), m = Eb({
      title: p,
      ...c.danmaku?.year ? { year: c.danmaku.year } : {},
      ...d?.seasonNumber ? { seasonNumber: d.seasonNumber } : {},
      ...d?.episodeNumber ? { episodeNumber: d.episodeNumber } : {},
      ...d?.unitKind ? { unitKind: d.unitKind } : {}
    });
    if (!m) return;
    const g = c.danmaku?.resolve?.trim(), y = Kl(p, c.danmaku?.year);
    return {
      keyword: m,
      sources: [i],
      display: a,
      ...g && d && y ? { resolve: { url: g, unit: d.unitId, title: y } } : {}
    };
  };
}
let Vl;
function Bb(e) {
  Vl = e;
}
function pr(e) {
  return (e.sources ?? []).filter((t) => !!t?.url && (t.targetKind ?? "HLS_MANIFEST") === "HLS_MANIFEST");
}
function Gb(e) {
  return `/s/${encodeURIComponent(e)}`;
}
function Vs(e, t) {
  const n = (e.navigation ?? []).find((r) => r.unitId === t.trim());
  return n?.sharePath ? n.sharePath : Gb(e.shareKey);
}
function vx(e, t) {
  if (e <= 0) return -1;
  const n = t + 1;
  return n < e ? n : -1;
}
function mr(e) {
  return {
    sourceCode: e.id,
    targetKind: "HLS_MANIFEST",
    url: e.url,
    ...e.rewritten ? { rewritten: !0 } : {},
    ...e.label ? { label: e.label } : {},
    ...e.hints ? { hints: e.hints } : {}
  };
}
async function wx(e) {
  let t = !1;
  const n = e.enrichment?.then((O) => (O && !t && e.onEnriched?.(O), O)).catch(() => {
  });
  let r = n && await Sv(e.boot, n) || e.boot, o = pr(r);
  if (!o.length)
    return lt(e.notice, "没有可播放的地址"), { engine: null };
  try {
    await sb(e.artplayer, e.runtime);
  } catch (O) {
    return lt(e.notice, O instanceof Error ? O.message : "播放器启动失败"), { engine: null };
  }
  const i = e.artplayer ?? globalThis.Artplayer, s = {
    Hls: e.runtime?.Hls ?? globalThis.Hls
  }, a = e.media ?? document.createElement("video");
  a.isConnected || e.container.after(a);
  const c = {
    container: e.container,
    media: a
  }, l = e.createProvider ?? Vl;
  if (!l)
    return lt(e.notice, "播放器未装配"), { engine: null };
  const u = dw();
  let d = 0, h = () => a;
  const p = qv(r, {
    participating: () => u().sharedRules && !ce(h()),
    activeSourceId: () => o[d]?.id ?? ""
  }), m = u().sharedRules, g = m ? Gv(r) : [], w = l({
    artplayer: i,
    runtime: s,
    ...r.apiBase ? { apiBase: r.apiBase } : {},
    ...r.assetBase ? { assetBase: r.assetBase } : {},
    features: { shield: !0, p2p: !0, telemetry: !1, feedback: !1 },
    shieldOptions: {
      pollSharedRules: !1,
      onObserved: (O) => {
        ce(h()) || p.record(O);
      },
      ...g.length ? { rules: g.map((O) => ({
        start: O.start,
        end: O.end,
        x: O.rect.x,
        y: O.rect.y,
        w: O.rect.w,
        h: O.rect.h,
        ...O.effect ? { effect: O.effect } : {},
        sourceUrl: O.sourceUrl,
        source: "crowd"
      })) } : {}
    },
    onDegraded: (O, q) => console.warn("[share] 能力降级：" + O, q || "")
  }).create();
  h = () => w.mediaElement?.() ?? a;
  let v = !1, f = ur(
    e.boot.watchEnabled ? e.boot : r,
    () => v ? w.mediaElement?.() ?? a : void 0
  );
  const b = Jv({ boot: () => r, activeLineId: () => o[d]?.id ?? "" });
  b.start(), b.bind(a);
  const x = w.destroy.bind(w);
  w.destroy = () => {
    t = !0, p.stop(), f.destroy(), b.destroy(), x();
  }, m && p.start();
  const M = gw(), E = () => {
    const O = u();
    return {
      ...O,
      onChange: (q) => {
        O.onChange(q), u().sharedRules ? p.start() : p.stop();
      }
    };
  }, S = Hb(), _ = Vw(e.container), A = Hw({
    notice: e.notice,
    retry: () => w.retryLines?.({ keepPosition: !0 }) ?? Promise.resolve(!1),
    onShow: () => Q({ hide: !0 }),
    video: () => w.mediaElement?.() ?? a
  });
  let T = lw(), I = !0;
  const R = uw(T, (O) => {
    if (O === T) return;
    T = O;
    const q = r.shareKey ? Vs(r, r.unit) : "";
    try {
      q && history.replaceState(null, "", q);
    } catch {
    }
    w.setPreference?.(O) || F("LINE_SWITCH");
  });
  let k;
  const L = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), D = o.some((O) => O.hints?.editionKind === "EARLY"), H = (O) => {
    O === d || !o[O] || (d = O, !w.selectSource?.(O) && F("LINE_SWITCH"));
  }, K = yw({
    sources: () => o,
    activeIndex: () => d,
    onSelectLine: H
  }), W = () => ({
    activeIndex: d,
    lines: o.map((O) => {
      const q = mw(O, P.get(O.id), D), Y = L.get(O.id);
      return {
        sourceCode: O.id,
        label: O.label,
        ...q ? { detailLabel: q } : {},
        ...Y ? { latencyLabel: Y } : {}
      };
    }),
    onSelect: H
  });
  let z = { headline: "正在准备播放", detail: "正在连接播放器…" };
  const Q = (O) => {
    z = O, hv(e.container), e.onTransition?.(O);
  }, ie = (O, q) => {
    Q({
      headline: "正在准备播放",
      detail: q ? `正在检测线路 ${O}/${q}…` : "正在检测线路…",
      ...q ? { completed: O ?? 0, total: q } : {}
    });
  };
  let se = { headline: "", detail: "" };
  const V = (O, q) => {
    se = dv(O, q, r.navigation), Q(se);
  };
  let te = !1;
  const ee = async (O, q) => {
    const Y = O.trim();
    if (!Y || Y === r.unit || te) return;
    const C = (r.navigation ?? []).find((U) => U.unitId === Y);
    V(q, C), te = !0;
    try {
      const U = Vs(r, Y), B = await (e.fetchBoot ?? wv)(U), ne = pr(B);
      if (!ne.length) throw new Error("没有可播放的地址");
      f.destroy(), p.replace(B), r = B, e.onEnriched?.(B), v = !1, f = ur(r, () => v ? w.mediaElement?.() ?? a : void 0), o = ne, d = 0, L.clear(), P.clear(), K.seedProbeResolutions([]), K.seedProbeLanguages(/* @__PURE__ */ new Map()), M.emit(), hr(ae);
      try {
        history.replaceState(null, "", U);
      } catch {
      }
      await F(q), q === "AUTO_NEXT" && fv(a), M.emit(), hr(ae), Q({ hide: !0 });
    } catch (U) {
      lt(e.notice, U instanceof Error ? U.message : "剧集不可用");
    } finally {
      te = !1;
    }
  }, ae = () => ({
    activeValue: r.unit,
    episodeLabelStyle: r.categoryCode === "variety" || r.categoryCode?.startsWith("variety.") ? "title" : "number",
    contentTitle: r.title,
    options: (r.navigation ?? []).map((O) => ({
      value: O.unitId,
      label: O.label,
      ...O.unitKind ? { unitKind: O.unitKind } : {},
      ...O.seasonNumber !== void 0 ? { seasonNumber: O.seasonNumber } : {},
      ...O.episodeNumber !== void 0 ? { episodeNumber: O.episodeNumber } : {},
      ...O.summary ? { summary: O.summary } : {},
      ...O.runtimeMinutes ? { runtimeMinutes: O.runtimeMinutes } : {}
    })),
    autoNext: {
      available: (r.navigation ?? []).length > 1,
      enabled: I,
      onChange: (O) => {
        I = O;
      }
    },
    onSelect: (O) => {
      ee(O, "EPISODE_SWITCH");
    }
  }), F = (O) => {
    A.reset();
    const q = o[d];
    if (!q) return Promise.resolve();
    let Y = !1, C = !1;
    O === "INITIAL_LOAD" && ie();
    const U = S(r);
    return w.load({
      p2p: r.p2p,
      ...r.thumbnails ? { thumbnails: r.thumbnails } : {},
      ...U ? { danmaku: U } : {},
      ...r.crowd?.rules ? { p2pRules: r.crowd.rules } : {},
      source: mr(q),
      sources: o.map(mr),
      preference: T,
      surface: c,
      sessionId: r.resumeKey,
      playbackMemoryId: r.resumeKey,
      lineSelection: W,
      episodeSelection: ae,
      mediaSelection: K.mediaSelection,
      selectionUpdates: M.channel,
      onMediaFacts: (B) => {
        K.onMediaFacts(B), M.emit();
      },
      onCacheProgress: (B) => {
        Y || B.targetSec <= 0 || Q(mv(z, B));
      },
      onProbeProgress: (B, ne) => {
        if (O === "INITIAL_LOAD" && !Y) {
          ie(B, ne);
          return;
        }
        (O === "EPISODE_SWITCH" || O === "AUTO_NEXT") && Q(pv(se, B, ne));
      },
      onTransition: (B) => {
        if (!(B.stage !== "CAN_PLAY" && B.stage !== "PLAYING")) {
          if (v = !0, f.refresh(), O === "INITIAL_LOAD") {
            if (Y = !0, C || !e.notice.hidden) return;
            Q({ idle: !0 });
            return;
          }
          (O === "EPISODE_SWITCH" || O === "AUTO_NEXT") && Q({ hide: !0 });
        }
      },
      onProbeComplete: (B) => {
        jv(B, L, P, K), b.reportProbes(B), M.emit(), O === "INITIAL_LOAD" && !Y && Q({
          headline: "正在准备播放",
          detail: z.total ? `正在检测线路 ${z.completed ?? 0}/${z.total}…` : "正在连接播放器…",
          ...z.total ? { completed: z.completed, total: z.total } : {}
        });
      },
      onSourceSwitch: (B) => {
        o[B.index] && (d = B.index, M.emit(), Ww(e.container, B.reason, o[B.index]?.label));
      },
      onStallHint: () => {
        Fl(e.container, Bw);
      },
      onInterstitialDetected: (B) => {
        _.show(zw(B));
      },
      preferenceSelection: R,
      hostSettings: Cl(),
      shieldSelection: E,
      transition: { id: `${O}:${q.id}`, intent: O },
      completionContext: {
        attempt: 1,
        contentId: r.shareKey,
        playSessionId: r.resumeKey,
        unitId: r.unit
      },
      onFatalError: (B) => {
        A.showPlain(B.message || "播放失败");
      },
      onLinesExhausted: (B) => {
        Y = !0, C = !0, A.show(B);
      },
      onPlaybackComplete: () => {
        if (!I) return;
        const B = r.navigation ?? [], ne = B.findIndex((X) => X.unitId === r.unit), oe = ne >= 0 ? B[ne + 1] : void 0;
        oe?.unitId && ee(oe.unitId, "AUTO_NEXT");
      }
    }).then(() => {
      v = !0, f.refresh(), k?.(), k = _w(e.container), O === "INITIAL_LOAD" && !C && e.notice.hidden && (Y = !0, Q({ idle: !0 }), vv(e.container));
    });
  };
  try {
    return await F("INITIAL_LOAD"), n && n.then(async (O) => {
      if (!O || t || te || r !== e.boot) return;
      const q = Mv(r, O);
      try {
        p.replace(q).catch((Y) => console.warn("[share] 众包会话切换失败", Y));
      } catch (Y) {
        console.warn("[share] 众包会话切换失败", Y);
      }
      r = q, w.updateThumbnails?.(r.thumbnails), o = pr(r), d = o.findIndex((Y) => Y.id === "input"), e.boot.watchEnabled || (f.destroy(), f = ur(r, () => v ? w.mediaElement?.() ?? a : void 0)), f.refresh(), M.emit(), hr(ae), await w.extendSources?.(o.map(mr), d, { rank: !0 });
    }).catch((O) => {
      console.warn("[share] 解析补全失败", O);
    }), { engine: w };
  } catch (O) {
    return _.destroy(), lt(e.notice, O instanceof Error ? O.message : "播放器启动失败"), w.destroy(), { engine: null };
  }
}
function Wb(e) {
  if (!e.video || !e.mask || !e.on) return;
  let t = !0, n = !1;
  const r = () => {
    n = !1;
    const s = e.video;
    if (!t || !s || s.error || s.readyState < 2 || s.seeking) return;
    const a = s.paused;
    try {
      e.mask.show !== a && (e.mask.show = a);
    } catch {
    }
  }, o = () => {
    !t || n || (n = !0, queueMicrotask(r));
  }, i = ["video:pause", "video:canplay", "video:seeked"];
  for (const s of i) e.on(s, o);
  e.on("destroy", () => {
    t = !1;
    for (const s of i) e.off?.(s, o);
  }), o();
}
var qb = { cssPrefix: "emp" };
function js() {
  let e = !0, t = null, n;
  return {
    attach(r) {
      e && (t = r, n && t.configure(n));
    },
    configure(r) {
      e && (n = { ...n, ...r }, t?.configure(n));
    },
    invoke(r) {
      !e || !t || (r === "quick" || r === "free" ? t.openManual(r) : r === "rules" ? t.openRules() : t.undoLatest());
    },
    destroy() {
      e = !1, t = null, n = void 0;
    }
  };
}
function Xb(e) {
  return [
    { value: "auto", label: e.effectAuto },
    { value: "glyph", label: e.effectGlyph },
    { value: "mirror", label: e.effectMirror },
    { value: "blur", label: e.effectBlur },
    { value: "mosaic", label: e.effectMosaic },
    { value: "black", label: e.effectBlack }
  ];
}
function _t(e) {
  try {
    return e?.();
  } catch {
    return;
  }
}
function Kb(e) {
  return {
    enabled: e.enabled,
    mode: e.mode,
    effect: e.effect,
    sharedRules: e.sharedRules
  };
}
function un(e, t, n) {
  return {
    html: e,
    // Artplayer 右侧始终渲染 tooltip；动作项没有状态值，空串才能避免显示 "undefined"。
    tooltip: "",
    value: t,
    onClick: () => (n.invoke(t), "")
  };
}
function zb(e, t, n = de) {
  const r = _t(e);
  if (!r) return;
  const o = Xb(n), i = (s) => {
    const a = _t(e);
    if (!a) return;
    try {
      a.onChange(s);
    } catch {
    }
    const c = _t(e);
    return c && t.configure(Kb(c)), c;
  };
  return {
    name: qb.cssPrefix + "-playback-shield",
    html: n.shield,
    icon: j1,
    width: 220,
    selector: [
      {
        html: n.enableShield,
        switch: r.enabled,
        onSwitch: (s) => i({ enabled: !s.switch })?.enabled ?? s.switch
      },
      {
        html: n.mode,
        tooltip: r.mode === "SMART" ? n.smartShield : n.manualOnly,
        selector: [
          { default: r.mode === "SMART", html: n.smartShield, value: "SMART" },
          { default: r.mode === "MANUAL_ONLY", html: n.manualOnly, value: "MANUAL_ONLY" }
        ],
        onSelect: (s) => (s.value === "SMART" || s.value === "MANUAL_ONLY" ? i({ mode: s.value }) : _t(e))?.mode === "SMART" ? n.smartShield : n.manualOnly
      },
      {
        html: n.effect,
        tooltip: ye(o.find((s) => s.value === r.effect)?.label ?? n.effectAuto),
        selector: o.map((s) => ({
          default: s.value === r.effect,
          html: ye(s.label),
          value: s.value
        })),
        onSelect: (s) => {
          const a = o.find((u) => u.value === s.value), c = a ? i({ effect: a.value }) : _t(e), l = o.find((u) => u.value === c?.effect)?.label ?? n.effectAuto;
          return ye(l);
        }
      },
      {
        html: n.sharedRules,
        switch: r.sharedRules,
        onSwitch: (s) => i({ sharedRules: !s.switch })?.sharedRules ?? s.switch
      },
      ...r.allowManual ? [
        un(n.quickShield, "quick", t),
        un(n.freeSelect, "free", t),
        un(n.manageRules, "rules", t),
        un(n.undoLatest, "undo", t)
      ] : []
    ]
  };
}
var rt = { cssPrefix: "emp" };
const Vb = rt.cssPrefix + "-playback-line", jb = rt.cssPrefix + "-playback-language", Yb = rt.cssPrefix + "-playback-quality";
function gt(e) {
  try {
    return typeof e == "function" ? e() : e;
  } catch {
    return;
  }
}
function Ko(e) {
  return e?.value;
}
function Dn(e, t) {
  const n = ye(e), r = t?.trim();
  return r ? `<span class="${rt.cssPrefix}-sel-label">${n}</span><span class="${rt.cssPrefix}-sel-meta">${ye(r)}</span>` : n;
}
function zo(e) {
  const t = `${e?.value ?? ""}`.toLowerCase(), n = e?.label?.trim() || "";
  return t === "auto" || n.startsWith("自动");
}
function Vo(e, t) {
  return e.label?.trim() || t.pendingDetection;
}
function Qb(e, t) {
  const r = (e ? Vo(e, t) : t.auto).match(/当前\s*(.+)$/);
  return r?.[1] ? `${t.auto} · 当前 ${r[1].trim()}` : t.auto;
}
function eo(e, t) {
  if (zo(e)) return Qb(e, t);
  const n = e ? Vo(e, t) : t.quality, r = n.match(/当前\s*(4K|2K|超清|高清|标清)/);
  if (r?.[1] === "超清") return "超清(1080P)";
  if (r?.[1] === "高清") return "高清(720P)";
  if (r?.[1] === "标清") return "标清";
  if (r?.[1]) return r[1];
  const o = n.match(/当前\s*(\d{3,4})\s*p/i);
  if (o) return `${o[1]}P`;
  const i = n.match(/^(\d{3,4})\s*p$/i);
  return i ? `${i[1]}P` : n;
}
function Ys(e) {
  if (zo(e) || e.value === "auto") return Number.POSITIVE_INFINITY;
  if (e.height && e.height > 0) return e.height;
  const t = Number.parseInt(`${e.value ?? ""}`, 10);
  return Number.isFinite(t) ? t : 0;
}
function Jb(e) {
  return [...e].sort((t, n) => Ys(n) - Ys(t));
}
function Zb(e, t) {
  if (zo(e)) {
    const n = Vo(e, t).match(/当前\s*(.+)$/)?.[1]?.trim();
    return Dn(t.auto, n ? `当前 ${n}` : void 0);
  }
  return Dn(eo(e, t));
}
function eE(e) {
  return Dn(e.label || "", [e.detailLabel, e.latencyLabel].filter(Boolean).join(" · "));
}
function jl(e) {
  const t = (n) => `<span class="${rt.cssPrefix}-bar-icon" aria-hidden="true">${e.icon || ""}</span><span class="${rt.cssPrefix}-bar-label">${n}</span>`;
  return {
    html: t(e.tooltip || e.html),
    mounted(n) {
      n.setAttribute("aria-label", e.html);
    },
    index: e.index,
    name: e.name,
    onSelect(...n) {
      const r = e.onSelect?.apply(this, n);
      return typeof r == "string" ? t(r) : r;
    },
    position: "right",
    selector: e.selector,
    style: { paddingInline: "12px" },
    width: e.width
  };
}
function to(e, t, n = de) {
  const r = gt(e);
  if (!r || r.options.length < 2) return;
  const o = r.options.find((s) => s.value === r.activeValue), i = o?.label?.trim() || n.auto;
  return {
    html: n.language,
    icon: nv,
    index: 20,
    name: jb,
    tooltip: ye(i),
    width: 200,
    onSelect: (s) => {
      const a = gt(e) || r, c = a.options.find((l) => l.value === Ko(s));
      if (c && c.value !== a.activeValue) {
        const l = a.onSelect(c.value);
        t?.apply(l);
      }
      return ye(c?.label?.trim() || a.options.find((l) => l.value === a.activeValue)?.label?.trim() || n.auto);
    },
    selector: r.options.map((s) => ({
      default: s.value === o?.value,
      html: Dn(s.label?.trim() || s.value),
      value: s.value
    }))
  };
}
function no(e, t, n = de) {
  const r = gt(e);
  if (!r || r.options.length < 2) return;
  const o = r.options.find((i) => i.value === r.activeValue);
  return {
    html: n.quality,
    icon: ev,
    index: 18,
    name: Yb,
    tooltip: ye(eo(o, n)),
    width: 200,
    onSelect: (i) => {
      const s = gt(e) || r, a = s.options.find((l) => l.value === Ko(i));
      if (a && a.value !== s.activeValue) {
        const l = s.onSelect(a.value);
        t?.apply(l);
      }
      const c = a || s.options.find((l) => l.value === s.activeValue);
      return ye(eo(c, n));
    },
    selector: Jb(r.options).map((i) => ({
      default: i.value === o?.value,
      html: Zb(i, n),
      value: i.value
    }))
  };
}
function ro(e, t = de) {
  const n = gt(e);
  if (!n || n.lines.length < 2) return;
  const r = n.lines[n.activeIndex];
  return {
    html: t.line,
    icon: tv,
    index: 19,
    name: Vb,
    tooltip: ye(r?.label || t.line),
    width: 260,
    onSelect: (o) => {
      const i = gt(e) || n, s = Number(Ko(o)), a = Number.isInteger(s) ? i.lines[s] : void 0;
      return a && s >= 0 && s < i.lines.length && s !== i.activeIndex && i.onSelect(s), ye(a?.label || i.lines[i.activeIndex]?.label || t.line);
    },
    selector: n.lines.map((o, i) => ({
      default: i === n.activeIndex,
      html: eE(o),
      value: i
    }))
  };
}
var Yl = { cssPrefix: "emp" };
const Ql = Yl.cssPrefix + "-playback-media-source", tE = Yl.cssPrefix + "-playback-preference";
function nE(e) {
  return [
    { label: e.preferenceBalanced, value: "BALANCED" },
    { label: e.preferenceClarity, value: "CLARITY_FIRST" },
    { label: e.preferenceLowAd, value: "LOW_AD_FIRST" },
    { label: e.preferenceSpeed, value: "SPEED_FIRST" }
  ];
}
function yn(e) {
  if (!e) return {};
  try {
    return e() ?? {};
  } catch {
    return {};
  }
}
function rE(e, t = de) {
  if (!e) return;
  const n = nE(t), r = n.find((o) => o.value === e.active)?.label ?? t.smartMode;
  return {
    html: t.smartMode,
    icon: V1,
    name: tE,
    onSelect: (o) => {
      const i = String(o.value ?? ""), s = n.find((a) => a.value === i);
      return s && s.value !== e.active && e.onSelect(s.value), ye(s?.label ?? r);
    },
    selector: n.map((o) => ({
      default: o.value === e.active,
      html: ye(o.label),
      value: o.value
    })),
    tooltip: ye(r),
    width: 180
  };
}
function oE(e, t, n, r = !0, o, i = de) {
  const s = { ...e ?? {} };
  t.playbackMemoryId && (s.autoPlayback = !0, s.id = t.playbackMemoryId);
  const a = t.poster?.trim();
  a && (s.poster = a);
  const c = () => yn(t.mediaSelection), l = ro(t.lineSelection, i), u = to(() => c().language, o, i), d = no(() => c().resolution, o, i), h = rE(t.preferenceSelection, i), p = ql(t.episodeSelection, i), m = Gl(t.episodeSelection, i), g = Bl(t.episodeSelection, i), y = ib(t.episodeSelection, i), w = n && r ? zb(t.shieldSelection, n, i) : void 0, v = Array.isArray(s.controls) ? [...s.controls] : [], f = Array.isArray(s.settings) ? [...s.settings] : [], b = v.some((S) => S?.name === Ql), x = (S) => v.some((_) => _?.name === S) || f.some((_) => _?.name === S);
  if (p && !x(p.name) && v.push(p), !b) {
    const S = !Ye();
    for (const _ of [d, l, u])
      !_ || x(_.name) || (S ? v.push(jl(_)) : f.push(_));
  }
  m && !x(m.name) && v.push(m), g && !x(g.name) && v.push(g), v.length > 0 && (s.controls = v);
  const M = t.danmaku?.display?.setting, E = [h, y, w, M, ...t.hostSettings ?? []].filter(Boolean);
  for (const S of E)
    x(S.name) || f.push(S);
  return f.length > 0 && (s.setting = !0, s.settings = f), s;
}
function iE(e) {
  if (Ye())
    try {
      e.controls?.remove?.("volume");
    } catch {
    }
}
function Qs() {
  let e = !0, t = null;
  return {
    apply(n) {
      !e || !t || !n || (n.kind === "AUDIO_TRACK" ? t.selectAudioTrack(n.trackId) : n.kind === "HLS_LEVEL" ? t.selectLevel(n.levelIndex) : n.kind === "HLS_AUTO" && t.selectAutoLevel());
    },
    attach(n) {
      e && (t = n);
    },
    destroy() {
      e = !1, t = null;
    }
  };
}
function Js(e) {
  let t = !0, n = e, r = null, o;
  return {
    attach(i) {
      if (!t) {
        i.destroy();
        return;
      }
      r !== i && r?.destroy(), r = i, o && r.update(o);
    },
    receive(i) {
      if (t) {
        o = i;
        try {
          n?.(i);
        } catch {
        }
        r?.update(i);
      }
    },
    retarget(i) {
      t && (n = i);
    },
    destroy() {
      t && (t = !1, o = void 0, n = void 0, r?.destroy(), r = null);
    }
  };
}
function Zs(e, t, n, r, o = de) {
  const i = Array.isArray(t?.controls) ? t.controls : [], s = Array.isArray(t?.settings) ? t.settings : [], a = new Set(
    [...i, ...s].map((A) => A?.name).filter(Boolean)
  ), c = a.has(Ql);
  let l = !1;
  const u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let p, m, g;
  const y = !Ye(), w = yn(n.mediaSelection), v = new Set([
    to(w.language, r, o)?.name,
    no(w.resolution, r, o)?.name,
    ro(n.lineSelection, o)?.name
  ].filter(Boolean));
  if (!y)
    for (const A of v) h.add(A);
  const f = (A) => {
    if (!A || a.has(A.name)) return;
    const T = JSON.stringify({ html: A.html, selector: A.selector });
    if (u.get(A.name) !== T)
      try {
        !v.has(A.name) && e?.controls?.add ? e.controls.add(A) : e?.controls?.update?.(A), v.add(A.name), u.set(A.name, T);
      } catch {
      }
  }, b = (A) => {
    if (!A || a.has(A.name)) return;
    const T = JSON.stringify({
      html: A.html,
      selector: A.selector,
      tooltip: A.tooltip
    });
    if (u.get(A.name) !== T && !(e?.setting?.show && (e.setting.find?.(A.name) || v.has(A.name))))
      try {
        !(!!e?.setting?.find?.(A.name) || v.has(A.name)) && e?.setting?.add ? e.setting.add(A) : e?.setting?.update?.(A), v.add(A.name), h.add(A.name), u.set(A.name, T);
      } catch {
      }
  }, x = (A) => {
    try {
      typeof e?.controls?.remove == "function" && e.controls.remove(A);
    } catch {
    }
    d.delete(A), v.delete(A), u.delete(A);
  }, M = (A) => {
    try {
      e?.setting?.find?.(A) && e.setting.remove(A);
    } catch {
    }
    h.delete(A), v.delete(A), u.delete(A);
  }, E = () => {
    ob(n.episodeSelection) ? p ? (p.sync?.(), u.delete(p.name), f(p)) : (p = ql(n.episodeSelection, o), f(p), p && d.add(p.name)) : p && (x(p.name), p = void 0);
    const A = (T, I, R) => {
      const k = T(n.episodeSelection, o);
      k && !I ? (R(k), f(k), d.add(k.name)) : !k && I && (x(I.name), R(void 0));
    };
    A(Gl, m, (T) => {
      m = T;
    }), A(Bl, g, (T) => {
      g = T;
    });
  }, S = () => {
    if (l || c) return;
    const A = [
      no(() => yn(n.mediaSelection).resolution, r, o),
      ro(n.lineSelection, o),
      to(() => yn(n.mediaSelection).language, r, o)
    ].filter(Boolean), T = new Set(A.map((I) => I.name));
    if (y) {
      for (const I of [...v])
        a.has(I) || T.has(I) || d.has(I) || x(I);
      A.forEach((I) => f(jl(I)));
    } else {
      for (const I of [...h])
        a.has(I) || T.has(I) || M(I);
      A.forEach(b);
    }
    E();
  };
  let _;
  try {
    _ = n.selectionUpdates?.subscribe(() => S());
  } catch {
  }
  return S(), {
    update: S,
    destroy() {
      l = !0, _?.(), _ = void 0, u.clear(), d.clear(), p = void 0, m = void 0, g = void 0;
    }
  };
}
class sE {
  #e = null;
  #n = Promise.resolve();
  #t(t) {
    const n = this.#n.then(t, t);
    return this.#n = n.catch(() => {
    }), n;
  }
  activate(t) {
    return this.#t(async () => {
      this.#e && this.#e !== t && await this.#e.teardown(), this.#e = t;
    });
  }
  deactivate(t) {
    return this.#t(async () => {
      await t.teardown(), this.#e === t && (this.#e = null);
    });
  }
}
function ea(e) {
  const t = /^(?:(\d{2,}):)?(\d{2}):(\d{2})\.(\d{3})$/.exec(e);
  if (!t) throw new Error("Invalid thumbnail timestamp");
  const n = Number(t[1] ?? 0), r = Number(t[2]), o = Number(t[3]), i = ((n * 60 + r) * 60 + o) * 1e3 + Number(t[4]);
  if (r > 59 || o > 59 || !Number.isSafeInteger(i))
    throw new Error("Invalid thumbnail timestamp range");
  return i;
}
function Jl(e, t) {
  const n = new URL(e, t);
  if (!["https:", "http:"].includes(n.protocol) || n.username || n.password)
    throw new Error("Thumbnail assets require HTTP(S)");
  return n.href;
}
function aE(e, t, n = 600) {
  if (!Number.isInteger(n) || n < 1 || n > 1e4) throw new Error("Invalid thumbnail cue cap");
  const r = e.replace(/^\uFEFF/, "").replace(/\r\n?/g, `
`).trim().split(/\n[\t ]*\n/), o = r.shift()?.split(`
`)[0];
  if (!o || !/^WEBVTT(?:[ \t].*)?$/.test(o)) throw new Error("Missing WEBVTT header");
  const i = [];
  for (const s of r) {
    if (/^(NOTE(?:[ \t\n]|$)|STYLE\n|REGION\n)/.test(s)) continue;
    const a = s.split(`
`);
    a[0]?.includes("-->") || a.shift();
    const c = /^(\S+)\s+-->\s+(\S+)(?:[ \t]+.*)?$/.exec(a[0] ?? ""), l = /^([^\s#]+)#xywh=(\d+),(\d+),(\d+),(\d+)$/.exec(a[1] ?? "");
    if (!c || !l || a.length !== 2) throw new Error("Invalid thumbnail cue");
    const u = ea(c[1]), d = ea(c[2]), [h, p, m, g] = l.slice(2).map(Number);
    if (u >= d || u < (i.at(-1)?.endMs ?? 0) || ![h, p, m, g].every(Number.isSafeInteger) || m < 1 || g < 1 || m > 4096 || g > 4096 || h + m > 65536 || p + g > 65536)
      throw new Error("Invalid thumbnail cue bounds or overlap");
    if (i.push({ startMs: u, endMs: d, x: h, y: p, width: m, height: g, url: Jl(l[1], t) }), i.length > n) throw new Error("Thumbnail cue cap exceeded");
  }
  if (!i.length) throw new Error("Empty thumbnail track");
  return { cues: i, durationMs: i.at(-1).endMs };
}
function cE(e, t) {
  if (!Number.isFinite(t) || t < 0) return;
  const n = t * 1e3;
  let r = 0, o = e.cues.length - 1;
  for (; r <= o; ) {
    const i = r + o >>> 1, s = e.cues[i];
    if (n < s.startMs) o = i - 1;
    else if (n >= s.endMs) r = i + 1;
    else return s;
  }
}
function bx(e, t, n = {}) {
  const r = n.ratio ?? 0, o = n.seconds ?? 3;
  return ![e, t, r, o].every(Number.isFinite) || e <= 0 || t <= 0 || r < 0 || o < 0 ? !1 : Math.abs(e * 1e3 - t) <= Math.max(t * r, o * 1e3);
}
var lE = { cssPrefix: "emp" };
function uE(e) {
  return (t) => fE(t, e);
}
const dE = 32;
function ta(e, t, n) {
  const r = Number.parseFloat(e?.getPropertyValue(t) ?? "");
  return Number.isFinite(r) ? r : n;
}
function na(e) {
  const t = e.ownerDocument.defaultView?.getComputedStyle?.(e);
  return ta(t, "--art-bottom-gap", 5) + ta(t, "--art-progress-height", 6) + dE;
}
function fE(e, t) {
  const n = lE.cssPrefix + "-vtt-thumbnails", r = e.template.$progress, o = r.ownerDocument, i = o.createElement("div"), s = o.createElement("img");
  i.className = n, i.setAttribute("aria-hidden", "true"), i.hidden = !0, Object.assign(i.style, { position: "absolute", bottom: `${na(r)}px`, overflow: "hidden", pointerEvents: "none", zIndex: "20" }), Object.assign(s.style, { position: "absolute", maxWidth: "none", maxHeight: "none" }), s.alt = "", i.append(s), r.append(i);
  let a = !1, c = 0, l, u, d = !1, h = e.video.readyState >= 1, p, m = "", g = "";
  const y = (I) => {
    try {
      t.onError?.(I);
    } catch {
    }
  }, w = () => {
    d = !1, i.hidden = !0;
  }, v = () => h && !!u, f = () => {
    h = e.video.readyState >= 1, v() || (i.hidden = !0);
  }, b = () => {
    h = !1, i.hidden = !0;
  }, x = () => {
    if (!(!p || !d || a || !v() || m !== p.url)) {
      if (p.x + p.width > s.naturalWidth || p.y + p.height > s.naturalHeight) {
        i.hidden = !0, y(new Error("Thumbnail rectangle exceeds sprite dimensions"));
        return;
      }
      Object.assign(s.style, { left: `${-p.x}px`, top: `${-p.y}px` }), i.hidden = !1;
    }
  }, M = () => {
    (s.currentSrc || s.src) === g && (m = g, x());
  }, E = () => {
    m = "", i.hidden = !0, y(new Error("Thumbnail sprite unavailable"));
  };
  s.addEventListener("load", M), s.addEventListener("error", E);
  const S = (I) => {
    if (a || !u || !v()) {
      w();
      return;
    }
    const R = r.getBoundingClientRect();
    if (R.width <= 0) {
      w();
      return;
    }
    const k = Math.max(0, Math.min(R.width, I.clientX - R.left)), L = Number.isFinite(e.video.duration) && e.video.duration > 0 ? e.video.duration : u.durationMs / 1e3, P = Math.min(L - 1e-3, k / R.width * L);
    if (p = cE(u, P), !p) {
      w();
      return;
    }
    d = !0, i.hidden = !0, Object.assign(i.style, {
      width: `${p.width}px`,
      height: `${p.height}px`,
      left: `${Math.max(0, Math.min(R.width - p.width, k - p.width / 2))}px`,
      bottom: `${na(r)}px`
    }), g !== p.url && (g = p.url, m = "", s.src = p.url), x();
  };
  r.addEventListener("pointermove", S), r.addEventListener("pointerleave", w);
  const _ = [
    ["video:loadedmetadata", f],
    ["video:durationchange", f],
    ["video:loadstart", b]
  ];
  for (const [I, R] of _) e.on(I, R);
  async function A(I) {
    if (a) return;
    const R = ++c;
    l?.abort(), l = new AbortController();
    const k = l;
    u = void 0, p = void 0, g = m = "", s.removeAttribute("src"), w();
    const L = t.timeoutMs ?? 5e3, P = t.maxVttBytes ?? 1 << 20;
    let D;
    try {
      if (!Number.isFinite(L) || L <= 0 || !Number.isSafeInteger(P) || P < 1 || P > 4 << 20)
        throw new Error("Invalid thumbnail fetch limits");
      const H = Jl(I, o.baseURI);
      D = setTimeout(() => k.abort(), L);
      const K = await (t.fetch ?? globalThis.fetch)(H, { signal: k.signal, credentials: "omit" }), W = await Sb(K, P), z = aE(W, K.url || H);
      if (a || R !== c || k.signal.aborted) return;
      u = z, f();
    } catch (H) {
      !a && R === c && y(H);
    } finally {
      D !== void 0 && clearTimeout(D), k.abort();
    }
  }
  function T() {
    if (!a) {
      a = !0, c++, l?.abort(), w(), r.removeEventListener("pointermove", S), r.removeEventListener("pointerleave", w), s.removeEventListener("load", M), s.removeEventListener("error", E), s.removeAttribute("src");
      for (const [I, R] of _) e.off(I, R);
      e.off("destroy", T), i.remove();
    }
  }
  return e.on("destroy", T), { name: n, load: A, destroy: T, ready: A(t.vttUrl) };
}
class hE {
  #e;
  #n = "";
  #t;
  update(t, n) {
    if (!t || !n?.vttUrl) {
      this.destroy();
      return;
    }
    try {
      this.#e === t && this.#t ? this.#n !== n.vttUrl && this.#t.load(n.vttUrl) : (this.destroy(), this.#t = uE({ vttUrl: n.vttUrl })(t), this.#e = t), this.#n = n.vttUrl;
    } catch {
      this.destroy();
    }
  }
  destroy() {
    try {
      this.#t?.destroy();
    } catch {
    }
    this.#t = void 0, this.#e = void 0, this.#n = "";
  }
}
/*!
 * artplayer-plugin-danmuku.js v5.3.0
 * Github: https://github.com/zhw2590582/ArtPlayer
 * (c) 2017-2026 Harvey Zhao
 * Released under the MIT License.
 */
function Zl(e) {
  switch (e) {
    case 1:
    case 2:
    case 3:
      return 0;
    case 4:
      return 2;
    case 5:
      return 1;
    default:
      return 0;
  }
}
function jo(e) {
  if (typeof e != "string")
    return [];
  const t = /<d[^>]*?p="(?<p>[^"]+)"[^>]*>(?<text>.*?)<\/d>/gs, n = e.matchAll(t);
  return Array.from(n).map((r) => {
    const o = r.groups.p.split(",");
    return o.length >= 8 ? {
      text: r.groups.text.trim().replaceAll("&quot;", '"').replaceAll("&apos;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&"),
      time: Number(o[0]),
      mode: Zl(Number(o[1])),
      fontSize: Number(o[2]),
      color: `#${Number(o[3]).toString(16)}`,
      timestamp: Number(o[4]),
      pool: Number(o[5]),
      userID: o[6],
      rowID: Number(o[7])
    } : null;
  }).filter(Boolean);
}
function pE({ data: e }) {
  const { xml: t, id: n } = e;
  if (!n || !t)
    return;
  const r = jo(t);
  globalThis.postMessage({ danmus: r, id: n });
}
function mE() {
  const e = `
        ${Zl.toString()}
        ${jo.toString()}
        onmessage = ${pE.toString()}
    `, t = new Blob([e], { type: "application/javascript" });
  return new Worker(URL.createObjectURL(t));
}
function gE(e) {
  return new Promise(async (t) => {
    const r = await (await fetch(e)).text();
    try {
      const o = mE();
      o.onmessage = (i) => {
        const { danmus: s, id: a } = i.data;
        !a || !s || (t(s), o.terminate());
      }, o.postMessage({ xml: r, id: Date.now() });
    } catch (o) {
      console.error("Error parsing Bilibili Danmu:", o);
      const i = jo(r);
      t(i);
    }
  });
}
const eu = `/*!
 * artplayer-plugin-danmuku.js v5.3.0
 * Github: https://github.com/zhw2590582/ArtPlayer
 * (c) 2017-2026 Harvey Zhao
 * Released under the MIT License.
 */
function getDanmuTop({ target, visibles, clientWidth, clientHeight, marginBottom, marginTop, antiOverlap }) {
  const maxTop = clientHeight - marginBottom;
  const danmus = visibles.filter((item) => item.mode === target.mode && item.top <= maxTop).sort((prev, next) => prev.top - next.top);
  if (danmus.length === 0) {
    if (target.mode === 2) {
      return maxTop - target.height;
    } else {
      return marginTop;
    }
  }
  danmus.unshift({
    type: "top",
    top: 0,
    left: 0,
    right: 0,
    height: marginTop,
    width: clientWidth,
    speed: 0,
    distance: clientWidth
  });
  danmus.push({
    type: "bottom",
    top: maxTop,
    left: 0,
    right: 0,
    height: marginBottom,
    width: clientWidth,
    speed: 0,
    distance: clientWidth
  });
  if (target.mode === 2) {
    for (let index = danmus.length - 2; index >= 0; index -= 1) {
      const item = danmus[index];
      const prev = danmus[index + 1];
      const itemBottom = item.top + item.height;
      const diff = prev.top - itemBottom;
      if (diff >= target.height) {
        return prev.top - target.height;
      }
    }
  } else {
    for (let index = 1; index < danmus.length; index += 1) {
      const item = danmus[index];
      const prev = danmus[index - 1];
      const prevBottom = prev.top + prev.height;
      const diff = item.top - prevBottom;
      if (diff >= target.height) {
        return prevBottom;
      }
    }
  }
  const topMap = [];
  for (let index = 1; index < danmus.length - 1; index += 1) {
    const item = danmus[index];
    if (topMap.length) {
      const last = topMap[topMap.length - 1];
      if (last[0].top === item.top) {
        last.push(item);
      } else {
        topMap.push([item]);
      }
    } else {
      topMap.push([item]);
    }
  }
  if (antiOverlap) {
    switch (target.mode) {
      case 0: {
        const result = topMap.find((list) => {
          return list.every((danmu) => {
            if (clientWidth < danmu.distance)
              return false;
            if (target.speed < danmu.speed)
              return true;
            const overlapTime = danmu.right / (target.speed - danmu.speed);
            if (overlapTime > danmu.time)
              return true;
            return false;
          });
        });
        return result && result[0] ? result[0].top : void 0;
      }
      // 静止弹幕没有重叠问题
      case 1:
      case 2:
        return void 0;
    }
  } else {
    switch (target.mode) {
      case 0:
        topMap.sort((prev, next) => {
          const nextMinRight = Math.min(...next.map((item) => item.right));
          const prevMinRight = Math.min(...prev.map((item) => item.right));
          return nextMinRight * next.length - prevMinRight * prev.length;
        });
        break;
      case 1:
      case 2:
        topMap.sort((prev, next) => {
          const nextMaxWidth = Math.max(...next.map((item) => item.width));
          const prevMaxWidth = Math.max(...prev.map((item) => item.width));
          return prevMaxWidth * prev.length - nextMaxWidth * next.length;
        });
        break;
    }
    return topMap[0][0].top;
  }
}
onmessage = (event) => {
  const { data } = event;
  if (!data.id || !data.type)
    return;
  const fns = { getDanmuTop };
  const fn = fns[data.type];
  const result = fn(data);
  globalThis.postMessage({
    result,
    id: data.id
  });
};
`, ra = typeof self < "u" && self.Blob && new Blob(["URL.revokeObjectURL(import.meta.url);", eu], { type: "text/javascript;charset=utf-8" });
function yE(e) {
  let t;
  try {
    if (t = ra && (self.URL || self.webkitURL).createObjectURL(ra), !t) throw "";
    const n = new Worker(t, {
      type: "module",
      name: e?.name
    });
    return n.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(t);
    }), n;
  } catch {
    return new Worker(
      "data:text/javascript;charset=utf-8," + encodeURIComponent(eu),
      {
        type: "module",
        name: e?.name
      }
    );
  }
}
class Pe {
  constructor(t, n) {
    const { constructor: r, template: o } = t;
    this.utils = r.utils, this.validator = r.validator, this.$danmuku = o.$danmuku, this.$player = o.$player, this.art = t, this.queue = [], this.$refs = [], this.isStop = !1, this.isHide = !1, this.timer = null, this.index = 0, this.option = Pe.option, this.states = { wait: [], ready: [], emit: [], stop: [] }, this.config(n, !0), this.worker = new yE(), this.start = this.start.bind(this), this.stop = this.stop.bind(this), this.reset = this.reset.bind(this), this.resize = this.resize.bind(this), this.destroy = this.destroy.bind(this), t.on("video:play", this.start), t.on("video:playing", this.start), t.on("video:pause", this.stop), t.on("video:waiting", this.stop), t.on("destroy", this.destroy), t.on("resize", this.resize), this.load();
  }
  // 默认配置
  static get option() {
    return {
      danmuku: [],
      // 弹幕数据
      speed: 5,
      // 弹幕持续时间，范围在[1 ~ 10]
      margin: [10, "25%"],
      // 弹幕上下边距，支持像素数字和百分比
      opacity: 1,
      // 弹幕透明度，范围在[0 ~ 1]
      color: "#FFFFFF",
      // 默认弹幕颜色，可以被单独弹幕项覆盖
      mode: 0,
      // 默认弹幕模式: 0: 滚动，1: 顶部，2: 底部
      modes: [0, 1, 2],
      // 弹幕可见的模式
      fontSize: 25,
      // 弹幕字体大小，支持像素数字和百分比
      antiOverlap: !0,
      // 弹幕是否防重叠
      synchronousPlayback: !1,
      // 是否同步播放速度
      mount: void 0,
      // 弹幕发射器挂载点, 默认为播放器控制栏中部
      heatmap: !1,
      // 是否开启热力图
      width: 512,
      // 当播放器宽度小于此值时，弹幕发射器置于播放器底部
      points: [],
      // 热力图数据
      filter: () => !0,
      // 弹幕载入前的过滤器，只支持返回布尔值
      beforeEmit: () => !0,
      // 弹幕发送前的过滤器，支持返回 Promise
      beforeVisible: () => !0,
      // 弹幕显示前的过滤器，支持返回 Promise
      visible: !0,
      // 弹幕层是否可见
      emitter: !0,
      // 是否开启弹幕发射器
      maxLength: 200,
      // 弹幕输入框最大长度, 范围在[1 ~ 1000]
      lockTime: 5,
      // 输入框锁定时间，范围在[1 ~ 60]
      theme: "dark",
      // 弹幕主题，支持 dark 和 light，只在自定义挂载时生效
      OPACITY: {},
      // 不透明度配置项
      FONT_SIZE: {},
      // 弹幕字号配置项
      MARGIN: {},
      // 显示区域配置项
      SPEED: {},
      // 弹幕速度配置项
      COLOR: []
      // 颜色列表配置项
    };
  }
  // 配置校验
  static get scheme() {
    return {
      danmuku: "array|function|string",
      speed: "number",
      margin: "array",
      opacity: "number",
      color: "string",
      mode: "number",
      modes: "array",
      fontSize: "number|string",
      antiOverlap: "boolean",
      synchronousPlayback: "boolean",
      mount: "?htmldivelement|string",
      heatmap: "object|boolean",
      width: "number",
      points: "array",
      filter: "function",
      beforeEmit: "function",
      beforeVisible: "function",
      visible: "boolean",
      emitter: "boolean",
      maxLength: "number",
      lockTime: "number",
      theme: "string",
      OPACITY: "object",
      FONT_SIZE: "object",
      MARGIN: "object",
      SPEED: "object",
      COLOR: "array"
    };
  }
  // 初始弹幕样式
  static get cssText() {
    return `
            user-select: none;
            position: absolute;
            white-space: pre;
            pointer-events: none;
            perspective: 500px;
            display: inline-block;
            will-change: transform;
            font-weight: normal;
            line-height: 1.125;
            visibility: hidden;
            font-family: SimHei, "Microsoft JhengHei", Arial, Helvetica, sans-serif;
            text-shadow: rgb(0, 0, 0) 1px 0px 1px, rgb(0, 0, 0) 0px 1px 1px, rgb(0, 0, 0) 0px -1px 1px, rgb(0, 0, 0) -1px 0px 1px;
        `;
  }
  // 是否在移动端使用了自动旋屏，会影响弹幕的left和top值
  get isRotate() {
    return this.art.plugins?.autoOrientation?.state;
  }
  // 计算上空白边距
  get marginTop() {
    const { clamp: t } = this.utils, n = this.option.margin[0], { clientHeight: r } = this.$player;
    if (typeof n == "number")
      return t(n, 0, r);
    if (typeof n == "string" && n.endsWith("%")) {
      const o = Number.parseFloat(n) / 100;
      return t(r * o, 0, r);
    }
    return Pe.option.margin[0];
  }
  // 计算下空白边距
  get marginBottom() {
    const { clamp: t } = this.utils, n = this.option.margin[1], { clientHeight: r } = this.$player;
    if (typeof n == "number")
      return t(n, 0, r);
    if (typeof n == "string" && n.endsWith("%")) {
      const o = Number.parseFloat(n) / 100;
      return t(r * o, 0, r);
    }
    return Pe.option.margin[1];
  }
  // 计算弹幕字体大小
  get fontSize() {
    const { clamp: t } = this.utils, { clientHeight: n } = this.$player, r = this.option.fontSize;
    if (typeof r == "number")
      return Math.round(t(r, 12, n));
    if (typeof r == "string" && r.endsWith("%")) {
      const o = Number.parseFloat(r) / 100;
      return Math.round(t(n * o, 12, n));
    }
    return Pe.option.fontSize;
  }
  // 获取弹幕DOM节点
  get $ref() {
    const t = this.$refs.pop() || document.createElement("div");
    return t.style.cssText = Pe.cssText, t.dataset.mode = "", t.dataset.id = "", t.className = "", t;
  }
  // 获取准备好发送的弹幕
  get readys() {
    const { currentTime: t } = this.art, n = [];
    return this.filter("ready", (r) => n.push(r)), this.filter("wait", (r) => {
      t + 0.1 >= r.time && r.time >= t - 0.1 && n.push(r);
    }), n;
  }
  // 可见的弹幕的数据，用于计算下一个弹幕的top值
  get visibles() {
    const t = [], { clientWidth: n } = this.$player, r = this.getLeft(this.$player);
    return this.filter("emit", (o) => {
      const i = o.$ref.offsetTop, s = this.getLeft(o.$ref) - r, a = o.$ref.clientHeight, c = o.$ref.clientWidth, l = s + c, u = n - l, d = l / o.$restTime, h = {};
      h.top = i, h.left = s, h.height = a, h.width = c, h.right = u, h.speed = d, h.distance = l, h.time = o.$restTime, h.mode = o.mode, t.push(h);
    }), t;
  }
  // 计算弹幕速度
  get speed() {
    return this.option.synchronousPlayback && this.art.playbackRate ? this.option.speed / Number(this.art.playbackRate) : this.option.speed;
  }
  // 加载弹幕
  async load(t) {
    const { errorHandle: n } = this.utils;
    let r = [];
    const o = t || this.option.danmuku;
    try {
      typeof o == "function" ? r = await o() : o instanceof Promise ? r = await o : typeof o == "string" ? r = await gE(o) : Array.isArray(o) && (r = o), n(Array.isArray(r), "Danmuku need return an array as result"), t === void 0 && (this.reset(), this.queue = [], this.states = { wait: [], ready: [], emit: [], stop: [] }, this.$refs = [], this.$danmuku.textContent = "");
      for (let i = 0; i < r.length; i++) {
        const s = r[i];
        await this.emit(s);
      }
      this.art.emit("artplayerPluginDanmuku:loaded", this.queue);
    } catch (i) {
      throw this.art.emit("artplayerPluginDanmuku:error", i), i;
    }
    return this;
  }
  // 把原始弹幕转换到弹幕队列
  async emit(t) {
    const { clamp: n } = this.utils;
    if (this.validator(t, {
      id: "?string",
      // 弹幕唯一标识
      text: "string",
      // 弹幕文本
      mode: "?number",
      // 弹幕模式: 0: 滚动，1: 顶部，2: 底部
      color: "?string",
      // 弹幕颜色
      time: "?number",
      // 弹幕时间
      border: "?boolean",
      // 弹幕是否有边框
      style: "?object"
      // 弹幕额外样式
    }), !t.text.trim())
      return this;
    if (t.time ? t.time = n(t.time, 0, 1 / 0) : t.time = this.art.currentTime + 0.5, t.mode === void 0 && (t.mode = this.option.mode), t.style === void 0 && (t.style = {}), t.color === void 0 && (t.color = this.option.color), ![0, 1, 2].includes(t.mode))
      return this;
    if (!this.option.filter(t))
      return this;
    const r = {
      ...t,
      $state: "wait",
      // 弹幕初始状态
      $index: this.index++,
      // 弹幕索引
      $ref: null,
      // 弹幕 DOM 节点
      $restTime: 0,
      // 弹幕剩余时间
      $lastStartTime: 0
      // 弹幕上次开始时间
    };
    return this.setState(r, "wait"), this.queue.push(r), this;
  }
  // 动态配置
  config(t, n = !1) {
    const { clamp: r } = this.utils, { $controlsCenter: o } = this.art.template;
    return !Object.keys(t).some(
      (s) => JSON.stringify(this.option[s]) !== JSON.stringify(t[s])
    ) && !n ? this : (this.option = Object.assign({}, Pe.option, this.option, t), this.validator(this.option, Pe.scheme), this.option.mode = r(this.option.mode, 0, 2), this.option.speed = r(this.option.speed, 1, 10), this.option.opacity = r(this.option.opacity, 0, 1), this.option.lockTime = r(this.option.lockTime, 1, 60), this.option.maxLength = r(this.option.maxLength, 1, 1e3), this.option.mount = this.option.mount || o, t.fontSize && this.reset(), this.option.visible ? this.show() : this.hide(), this.art.emit("artplayerPluginDanmuku:config", this.option), this);
  }
  // 计算DOM的left值，受到旋屏影响
  getLeft(t) {
    const n = t.getBoundingClientRect();
    return this.isRotate ? n.top : n.left;
  }
  // 复杂运算交给 Web Worker 处理
  postMessage(t = {}) {
    return new Promise((n) => {
      t.id = Date.now(), this.worker.postMessage(t), this.worker.onmessage = (r) => {
        const { data: o } = r;
        o.id === t.id && n(o);
      };
    });
  }
  // 根据状态获取弹幕
  filter(t, n) {
    const r = this.states[t] || [];
    for (let o = 0; o < r.length; o++)
      n(r[o]);
    return r;
  }
  // 设置弹幕状态
  setState(t, n) {
    this.states[t.$state] = this.states[t.$state].filter((r) => r !== t), t.$state = n, t.$ref && (t.$ref.dataset.state = n), this.states[n].push(t);
  }
  // 重置弹幕到wait状态，回收弹幕DOM节点
  makeWait(t) {
    this.setState(t, "wait"), t.$ref && (t.$ref.style.cssText = Pe.cssText, t.$ref.style.visibility = "hidden", t.$ref.style.marginLeft = "0px", t.$ref.style.transform = "translateX(0px)", t.$ref.style.transition = "transform 0s linear 0s", this.$refs.push(t.$ref), t.$ref = null);
  }
  // 实时更新弹幕
  update() {
    const { setStyles: t } = this.utils;
    return this.timer = window.requestAnimationFrame(async () => {
      if (this.art.playing && !this.isHide) {
        this.filter("emit", (r) => {
          const o = (Date.now() - r.$lastStartTime) / 1e3;
          r.$restTime -= o, r.$lastStartTime = Date.now(), r.$restTime <= 0 && this.makeWait(r);
        });
        const n = this.readys;
        for (let r = 0; r < n.length; r++) {
          const o = n[r];
          if (await this.option.beforeVisible(o)) {
            const { clientWidth: s, clientHeight: a } = this.$player;
            o.$ref = this.$ref, o.$ref.textContent = o.text, this.$danmuku.appendChild(o.$ref), o.$ref.style.opacity = this.option.opacity, o.$ref.style.fontSize = `${this.fontSize}px`, o.$ref.style.color = o.color, o.$ref.style.border = o.border ? `1px solid ${o.color}` : null, o.$ref.style.backgroundColor = o.border ? "rgb(0 0 0 / 50%)" : null, t(o.$ref, o.style), o.$lastStartTime = Date.now(), o.$restTime = this.speed;
            const c = s + o.$ref.clientWidth, { result: l } = await this.postMessage({
              type: "getDanmuTop",
              target: {
                mode: o.mode,
                height: o.$ref.clientHeight,
                speed: c / o.$restTime
              },
              // 当前弹幕信息
              visibles: this.visibles,
              // 可见的弹幕的数据
              antiOverlap: this.option.antiOverlap,
              clientWidth: s,
              clientHeight: a,
              marginBottom: this.marginBottom,
              marginTop: this.marginTop
            });
            if (o.$ref)
              if (!this.isStop && l !== void 0) {
                switch (this.setState(o, "emit"), o.$ref.style.top = `${l}px`, o.$ref.style.visibility = "visible", o.$ref.dataset.mode = o.mode, o.$ref.dataset.id = o.id || "", o.mode) {
                  // 滚动的弹幕
                  case 0: {
                    o.$ref.style.left = `${s}px`, o.$ref.style.marginLeft = "0px", o.$ref.style.transform = `translateX(${-c}px)`, o.$ref.style.transition = `transform ${o.$restTime}s linear 0s`;
                    break;
                  }
                  case 1:
                  // falls through
                  case 2:
                    o.$ref.style.left = "50%", o.$ref.style.marginLeft = `-${o.$ref.clientWidth / 2}px`;
                    break;
                }
                this.art.emit("artplayerPluginDanmuku:visible", o);
              } else
                this.setState(o, "ready"), this.$refs.push(o.$ref), o.$ref = null;
          }
        }
      }
      this.isStop || this.update();
    }), this;
  }
  // 重置正在显示的弹幕: stop/emit 状态的弹幕
  resize() {
    const { clientWidth: t } = this.$player;
    this.filter("stop", (n) => {
      switch (n.mode) {
        // 滚动的弹幕
        case 0:
          n.$ref.style.left = `${t}px`;
          break;
      }
    }), this.filter("emit", (n) => {
      switch (n.$lastStartTime = Date.now(), n.mode) {
        // 滚动的弹幕
        case 0: {
          const r = t + n.$ref.clientWidth;
          n.$ref.style.left = `${t}px`, n.$ref.style.transform = `translateX(${-r}px)`, n.$ref.style.transition = `transform ${n.$restTime}s linear 0s`;
          break;
        }
      }
    });
  }
  // 继续弹幕
  continue() {
    const { clientWidth: t } = this.$player;
    return this.filter("stop", (n) => {
      switch (this.setState(n, "emit"), n.$lastStartTime = Date.now(), n.mode) {
        // 继续滚动的弹幕
        case 0: {
          const r = t + n.$ref.clientWidth;
          n.$ref.style.transform = `translateX(${-r}px)`, n.$ref.style.transition = `transform ${n.$restTime}s linear 0s`;
          break;
        }
      }
    }), this;
  }
  // 暂停弹幕
  suspend() {
    const { clientWidth: t } = this.$player;
    return this.filter("emit", (n) => {
      switch (this.setState(n, "stop"), n.mode) {
        // 停止滚动的弹幕
        case 0: {
          const r = t - (this.getLeft(n.$ref) - this.getLeft(this.$player));
          n.$ref.style.transform = `translateX(${-r}px)`, n.$ref.style.transition = "transform 0s linear 0s";
          break;
        }
      }
    }), this;
  }
  stop() {
    return this.isStop = !0, this.suspend(), window.cancelAnimationFrame(this.timer), this.art.emit("artplayerPluginDanmuku:stop"), this;
  }
  start() {
    return this.isStop = !1, this.continue(), this.update(), this.art.emit("artplayerPluginDanmuku:start"), this;
  }
  reset() {
    return this.queue.forEach((t) => this.makeWait(t)), this.art.emit("artplayerPluginDanmuku:reset"), this;
  }
  show() {
    return this.isHide = !1, this.$danmuku.style.opacity = 1, this.option.visible = !0, this.art.emit("artplayerPluginDanmuku:show"), this;
  }
  hide() {
    return this.isHide = !0, this.$danmuku.style.opacity = 0, this.option.visible = !1, this.art.emit("artplayerPluginDanmuku:hide"), this;
  }
  destroy() {
    this.stop(), this.worker.terminate(), this.art.off("video:play", this.start), this.art.off("video:playing", this.start), this.art.off("video:pause", this.stop), this.art.off("video:waiting", this.stop), this.art.off("resize", this.reset), this.art.off("destroy", this.destroy), this.art.emit("artplayerPluginDanmuku:destroy");
  }
}
const gr = {
  map(e, t, n, r, o) {
    return (e - t) * (o - r) / (n - t) + r;
  },
  range(e, t, n) {
    const r = Math.round(e / n) * n;
    return Array.from(
      {
        length: Math.floor((t - e) / n)
      },
      (o, i) => i * n + r
    );
  }
};
function vE(e, t) {
  const n = t[0] - e[0], r = t[1] - e[1];
  return {
    length: Math.sqrt(n ** 2 + r ** 2),
    angle: Math.atan2(r, n)
  };
}
function wE(e, t, n) {
  const { query: r } = e.constructor.utils;
  e.controls.add({
    name: "heatmap",
    position: "top",
    html: "",
    style: {
      position: "absolute",
      top: "-100px",
      left: "0px",
      right: "0px",
      height: "100px",
      width: "100%",
      pointerEvents: "none"
    },
    mounted(o) {
      let i = null, s = null;
      function a(c = []) {
        if (i = null, s = null, o.innerHTML = "", !e.duration || e.option.isLive)
          return;
        const l = {
          w: o.offsetWidth,
          h: o.offsetHeight
        }, u = {
          xMin: 0,
          xMax: l.w,
          yMin: 0,
          yMax: 128,
          scale: 0.25,
          opacity: 0.2,
          minHeight: Math.floor(l.h * 0.05),
          sampling: Math.floor(l.w / 100),
          smoothing: 0.2,
          flattening: 0.2
        };
        typeof n == "object" && Object.assign(u, n);
        let d = [];
        if (Array.isArray(c) && c.length)
          d = [...c];
        else {
          const E = e.duration / l.w;
          for (let S = 0; S <= l.w; S += u.sampling) {
            const _ = t.queue.filter(
              ({ time: A }) => A > S * E && A <= (S + u.sampling) * E
            ).length;
            d.push([S, _]);
          }
        }
        if (d.length === 0)
          return;
        const h = d[d.length - 1], p = h[0], m = h[1];
        p !== l.w && d.push([l.w, m]);
        const g = d.map((E) => E[1]), y = Math.min(...g), w = Math.max(...g), v = (y + w) / 2;
        for (let E = 0; E < d.length; E++) {
          const S = d[E], _ = S[1];
          S[1] = _ * (_ > v ? 1 + u.scale : 1 - u.scale) + u.minHeight;
        }
        const f = (E, S, _, A) => {
          const R = vE(S || E, _ || E), k = gr.map(Math.cos(R.angle) * u.flattening, 0, 1, 1, 0), L = R.angle * k + (A ? Math.PI : 0), P = R.length * u.smoothing, D = E[0] + Math.cos(L) * P, H = E[1] + Math.sin(L) * P;
          return [D, H];
        }, b = (E, S, _) => {
          const A = f(_[S - 1], _[S - 2], E), T = f(E, _[S - 1], _[S + 1], !0), I = S === _.length - 1 ? " z" : "";
          return `C ${A[0]},${A[1]} ${T[0]},${T[1]} ${E[0]},${E[1]}${I}`;
        }, M = d.map((E) => {
          const S = gr.map(E[0], u.xMin, u.xMax, 0, l.w), _ = gr.map(E[1], u.yMin, u.yMax, l.h, 0);
          return [S, _];
        }).reduce(
          (E, S, _, A) => _ === 0 ? `M ${A[A.length - 1][0]},${l.h} L ${S[0]},${l.h} L ${S[0]},${S[1]}` : `${E} ${b(S, _, A)}`,
          ""
        );
        o.innerHTML = `
                    <svg viewBox="0 0 ${l.w} ${l.h}">
                        <defs>
                            <linearGradient id="heatmap-solids" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style="stop-color:var(--art-theme);stop-opacity:${u.opacity}" />
                                <stop offset="0%" style="stop-color:var(--art-theme);stop-opacity:${u.opacity}" id="heatmap-start" />
                                <stop offset="0%" style="stop-color:var(--art-progress-color);stop-opacity:1" id="heatmap-stop" />
                                <stop offset="100%" style="stop-color:var(--art-progress-color);stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        <path fill="url(#heatmap-solids)" d="${M}"></path>
                    </svg>
                `, i = r("#heatmap-start", o), s = r("#heatmap-stop", o), i.setAttribute("offset", `${e.played * 100}%`), s.setAttribute("offset", `${e.played * 100}%`);
      }
      e.on("video:timeupdate", () => {
        i && s && (i.setAttribute("offset", `${e.played * 100}%`), s.setAttribute("offset", `${e.played * 100}%`));
      }), e.on("setBar", (c, l) => {
        i && s && c === "played" && (i.setAttribute("offset", `${l * 100}%`), s.setAttribute("offset", `${l * 100}%`));
      }), e.on("ready", () => a()), e.on("resize", () => a()), e.on("artplayerPluginDanmuku:loaded", () => a()), e.on("artplayerPluginDanmuku:points", (c) => a(c));
    }
  });
}
const yr = '<svg  class="apd-icon apd-check-off" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" data-pointer="none" viewBox="0 0 32 32" width="32"  height="32" ><path d="M8 6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H8zm0-2h16c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4V8c0-2.21 1.79-4 4-4z" fill="#FFFFFF"></path></svg>', vr = '<svg class="apd-icon apd-check-on" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" data-pointer="none" viewBox="0 0 32 32" width="32"  height="32" ><path d="m13 18.25-1.8-1.8c-.6-.6-1.65-.6-2.25 0s-.6 1.5 0 2.25l2.85 2.85c.318.318.762.468 1.2.448.438.02.882-.13 1.2-.448l8.85-8.85c.6-.6.6-1.65 0-2.25s-1.65-.6-2.25 0l-7.8 7.8zM8 4h16c2.21 0 4 1.79 4 4v16c0 2.21-1.79 4-4 4H8c-2.21 0-4-1.79-4-4V8c0-2.21 1.79-4 4-4z" fill="#00AEEC"></path></svg>', oa = '<svg class="apd-icon apd-config-icon" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" data-pointer="none" viewBox="0 0 24 24" width="24"  height="24" ><path fill-rule="evenodd" d="m15.645 4.881 1.06-1.473a.998.998 0 1 0-1.622-1.166L13.22 4.835a110.67 110.67 0 0 0-1.1-.007h-.131c-.47 0-.975.004-1.515.012L8.783 2.3A.998.998 0 0 0 7.12 3.408l.988 1.484c-.688.019-1.418.042-2.188.069a4.013 4.013 0 0 0-3.83 3.44c-.165 1.15-.245 2.545-.245 4.185 0 1.965.115 3.67.35 5.116a4.012 4.012 0 0 0 3.763 3.363c1.903.094 3.317.141 5.513.141a.988.988 0 0 0 0-1.975 97.58 97.58 0 0 1-5.416-.139 2.037 2.037 0 0 1-1.91-1.708c-.216-1.324-.325-2.924-.325-4.798 0-1.563.076-2.864.225-3.904.14-.977.96-1.713 1.945-1.747 2.444-.087 4.465-.13 6.063-.131 1.598 0 3.62.044 6.064.13.96.034 1.71.81 1.855 1.814.075.524.113 1.962.141 3.065v.002c.005.183.01.07.014-.038.004-.096.008-.189.011-.081a.987.987 0 1 0 1.974-.069c-.004-.105-.007-.009-.011.09-.002.056-.004.112-.007.135l-.002.01a.574.574 0 0 1-.005-.091v-.027c-.03-1.118-.073-2.663-.16-3.276-.273-1.906-1.783-3.438-3.74-3.507-.905-.032-1.752-.058-2.543-.079Zm-3.113 4.703h-1.307v4.643h2.2v.04l.651-1.234c.113-.215.281-.389.482-.509v-.11h.235c.137-.049.283-.074.433-.074h1.553V9.584h-1.264a8.5 8.5 0 0 0 .741-1.405l-1.078-.381c-.24.631-.501 1.23-.806 1.786h-1.503l.686-.305c-.228-.501-.5-.959-.806-1.394l-1.034.348c.294.392.566.839.817 1.35Zm-1.7 5.502h2.16l-.564 1.068h-1.595v-1.068Zm-2.498-1.863.152-1.561h1.96V8.289H7.277v.969h2.048v1.435h-1.84l-.306 3.51h2.254c0 1.155-.043 1.906-.12 2.255-.076.348-.38.523-.925.523-.305 0-.61-.022-.893-.055l.294 1.056.061.005c.282.02.546.039.81.039.991-.065 1.547-.414 1.677-1.046.11-.631.175-1.883.175-3.757H8.334Zm5.09-.8v.85h-1.188v-.85h1.187Zm-1.188-.955h1.187v-.893h-1.187v.893Zm2.322.007v-.893h1.241v.893h-1.241Zm.528 2.757a1.26 1.26 0 0 1 1.087-.627l4.003-.009a1.26 1.26 0 0 1 1.094.63l1.721 2.982c.226.39.225.872-.001 1.263l-1.743 3a1.26 1.26 0 0 1-1.086.628l-4.003.009a1.26 1.26 0 0 1-1.094-.63l-1.722-2.982a1.26 1.26 0 0 1 .002-1.263l1.742-3Zm1.967.858a1.26 1.26 0 0 0-1.08.614l-.903 1.513a1.26 1.26 0 0 0-.002 1.289l.885 1.492c.227.384.64.62 1.086.618l2.192-.005a1.26 1.26 0 0 0 1.08-.615l.904-1.518a1.26 1.26 0 0 0 .001-1.288l-.884-1.489a1.26 1.26 0 0 0-1.086-.616l-2.193.005Zm2.517 2.76a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z" clip-rule="evenodd"></path></svg>', ia = '<svg class="apd-icon apd-mode-0-off" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 15c1.487 0 2.866.464 4 1.255V7a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h11.674A7 7 0 0 1 23 15zM11 9h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2zm-3 2H6V9h2v2zm4 4h-2v-2h2v2zm2-1a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1z" fill="#00AEEC"></path><path d="M26.536 18.464a5 5 0 0 0-7.071 0 5 5 0 0 0 0 7.071 5 5 0 1 0 7.071-7.071zm-5.657 5.657a3 3 0 0 1-.586-3.415l4.001 4.001a3 3 0 0 1-3.415-.586zm4.829-.827-4.001-4.001a3.002 3.002 0 0 1 4.001 4.001z" fill="#00AEEC"></path></svg>', wr = '<svg class="apd-icon apd-mode-0-on" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 3H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4zM11 9h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2zm-3 2H6V9h2v2zm4 4h-2v-2h2v2zm9 0h-6a1 1 0 0 1 0-2h6a1 1 0 0 1 0 2z" fill="#FFFFFF"></path></svg>', sa = '<svg class="apd-icon apd-mode-1-off" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 15c1.487 0 2.866.464 4 1.255V7a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h11.674A7 7 0 0 1 23 15zm-4-8h2v2h-2V7zM9 9H7V7h2v2zm4 0h-2V7h2v2zm2-2h2v2h-2V7z" fill="#00AEEC"></path><path d="M26.536 18.464a5 5 0 0 0-7.071 0 5 5 0 0 0 0 7.071 5 5 0 1 0 7.071-7.071zm-5.657 5.657a3 3 0 0 1-.586-3.415l4.001 4.001a3 3 0 0 1-3.415-.586zm4.829-.827-4.001-4.001a3.002 3.002 0 0 1 4.001 4.001z" fill="#00AEEC"></path></svg>', br = '<svg class="apd-icon apd-mode-1-on" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 3H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4zM9 9H7V7h2v2zm4 0h-2V7h2v2zm4 0h-2V7h2v2zm4 0h-2V7h2v2z" fill="#FFFFFF"></path></svg>', aa = '<svg class="apd-icon apd-mode-2-off" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 15c1.487 0 2.866.464 4 1.255V7a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h11.674A7 7 0 0 1 23 15zM9 21H7v-2h2v2zm4 0h-2v-2h2v2z" fill="#00AEEC"></path><path d="M26.536 18.464a5 5 0 0 0-7.071 0 5 5 0 0 0 0 7.071 5 5 0 1 0 7.071-7.071zm-5.657 5.657a3 3 0 0 1-.586-3.415l4.001 4.001a3 3 0 0 1-3.415-.586zm4.829-.827-4.001-4.001a3.002 3.002 0 0 1 4.001 4.001z" fill="#00AEEC"></path></svg>', Er = '<svg class="apd-icon apd-mode-2-on" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 28 28" viewBox="0 0 28 28" width="28"  height="28" ><path d="M23 3H5a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h18a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4zM9 21H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z" fill="#FFFFFF"></path></svg>', ca = '<svg class="apd-icon apd-toggle-off" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" data-pointer="none" viewBox="0 0 24 24" width="24"  height="24" ><path fill-rule="evenodd" d="m8.085 4.891-.999-1.499a1.008 1.008 0 0 1 1.679-1.118l1.709 2.566c.54-.008 1.045-.012 1.515-.012h.13c.345 0 .707.003 1.088.007l1.862-2.59a1.008 1.008 0 0 1 1.637 1.177l-1.049 1.46c.788.02 1.631.046 2.53.078 1.958.069 3.468 1.6 3.74 3.507.088.613.13 2.158.16 3.276l.001.027c.01.333.017.63.025.856a.987.987 0 0 1-1.974.069c-.008-.23-.016-.539-.025-.881v-.002c-.028-1.103-.066-2.541-.142-3.065-.143-1.004-.895-1.78-1.854-1.813-2.444-.087-4.466-.13-6.064-.131-1.598 0-3.619.044-6.063.13a2.037 2.037 0 0 0-1.945 1.748c-.15 1.04-.225 2.341-.225 3.904 0 1.874.11 3.474.325 4.798.154.949.95 1.66 1.91 1.708a97.58 97.58 0 0 0 5.416.139.988.988 0 0 1 0 1.975c-2.196 0-3.61-.047-5.513-.141A4.012 4.012 0 0 1 2.197 17.7c-.236-1.446-.351-3.151-.351-5.116 0-1.64.08-3.035.245-4.184A4.013 4.013 0 0 1 5.92 4.96c.761-.027 1.483-.05 2.164-.069Zm4.436 4.707h-1.32v4.63h2.222v.848h-2.618v1.078h2.431a5.01 5.01 0 0 1 3.575-3.115V9.598h-1.276a8.59 8.59 0 0 0 .748-1.42l-1.089-.384a14.232 14.232 0 0 1-.814 1.804h-1.518l.693-.308a8.862 8.862 0 0 0-.814-1.408l-1.045.352c.297.396.572.847.825 1.364Zm-4.18 3.564.154-1.485h1.98V8.289h-3.2v.979h2.067v1.43H7.483l-.308 3.454h2.277c0 1.166-.044 1.925-.12 2.277-.078.352-.386.528-.936.528-.308 0-.616-.022-.902-.055l.297 1.067.062.004c.285.02.551.04.818.04 1.001-.066 1.562-.418 1.694-1.056.11-.638.176-1.903.176-3.795h-2.2Zm7.458.11v-.858h-1.254v.858H15.8Zm-2.376-.858v.858h-1.199v-.858h1.2Zm-1.199-.946h1.2v-.902h-1.2v.902Zm2.321 0v-.902H15.8v.902h-1.254Zm3.517 10.594a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-.002-1.502a2.5 2.5 0 0 1-2.217-3.657l3.326 3.398a2.49 2.49 0 0 1-1.109.259Zm2.5-2.5c0 .42-.103.815-.286 1.162l-3.328-3.401a2.5 2.5 0 0 1 3.614 2.239Z" clip-rule="evenodd"></path></svg>', la = '<svg class="apd-icon apd-toggle-on" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" data-pointer="none" viewBox="0 0 24 24" width="24"  height="24" ><path fill-rule="evenodd" d="M11.989 4.828c-.47 0-.975.004-1.515.012l-1.71-2.566a1.008 1.008 0 0 0-1.678 1.118l.999 1.5c-.681.018-1.403.04-2.164.068a4.013 4.013 0 0 0-3.83 3.44c-.165 1.15-.245 2.545-.245 4.185 0 1.965.115 3.67.35 5.116a4.012 4.012 0 0 0 3.763 3.363l.906.046c1.205.063 1.808.095 3.607.095a.988.988 0 0 0 0-1.975c-1.758 0-2.339-.03-3.501-.092l-.915-.047a2.037 2.037 0 0 1-1.91-1.708c-.216-1.324-.325-2.924-.325-4.798 0-1.563.076-2.864.225-3.904.14-.977.96-1.713 1.945-1.747 2.444-.087 4.465-.13 6.063-.131 1.598 0 3.62.044 6.064.13.96.034 1.71.81 1.855 1.814.075.524.113 1.962.141 3.065v.002c.01.342.017.65.025.88a.987.987 0 1 0 1.974-.068c-.008-.226-.016-.523-.025-.856v-.027c-.03-1.118-.073-2.663-.16-3.276-.273-1.906-1.783-3.438-3.74-3.507-.9-.032-1.743-.058-2.531-.078l1.05-1.46a1.008 1.008 0 0 0-1.638-1.177l-1.862 2.59c-.38-.004-.744-.007-1.088-.007h-.13Zm.521 4.775h-1.32v4.631h2.222v.847h-2.618v1.078h2.618l.003.678c.36.026.714.163 1.01.407h.11v-1.085h2.694v-1.078h-2.695v-.847H16.8v-4.63h-1.276a8.59 8.59 0 0 0 .748-1.42L15.183 7.8a14.232 14.232 0 0 1-.814 1.804h-1.518l.693-.308a8.862 8.862 0 0 0-.814-1.408l-1.045.352c.297.396.572.847.825 1.364Zm-4.18 3.564.154-1.485h1.98V8.294h-3.2v.98H9.33v1.43H7.472l-.308 3.453h2.277c0 1.166-.044 1.925-.12 2.277-.078.352-.386.528-.936.528-.308 0-.616-.022-.902-.055l.297 1.067.062.005c.285.02.551.04.818.04 1.001-.067 1.562-.419 1.694-1.057.11-.638.176-1.903.176-3.795h-2.2Zm7.458.11v-.858h-1.254v.858h1.254Zm-2.376-.858v.858h-1.199v-.858h1.2Zm-1.199-.946h1.2v-.902h-1.2v.902Zm2.321 0v-.902h1.254v.902h-1.254Z" clip-rule="evenodd"></path><path fill="#00AEEC" fill-rule="evenodd" d="M22.846 14.627a1 1 0 0 0-1.412.075l-5.091 5.703-2.216-2.275-.097-.086-.008-.005a1 1 0 0 0-1.322 1.493l2.963 3.041.093.083.007.005c.407.315 1 .27 1.354-.124l5.81-6.505.08-.102.005-.008a1 1 0 0 0-.166-1.295Z" clip-rule="evenodd"></path></svg>', ua = '<svg class="apd-icon apd-style-icon" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" xml:space="preserve" data-pointer="none" style="enable-background:new 0 0 22 22" viewBox="0 0 22 22" width="36"  height="24" ><path d="M17 16H5c-.55 0-1 .45-1 1s.45 1 1 1h12c.55 0 1-.45 1-1s-.45-1-1-1zM6.96 15c.39 0 .74-.24.89-.6l.65-1.6h5l.66 1.6c.15.36.5.6.89.6.69 0 1.15-.71.88-1.34l-3.88-8.97C11.87 4.27 11.46 4 11 4s-.87.27-1.05.69l-3.88 8.97c-.27.63.2 1.34.89 1.34zM11 5.98 12.87 11H9.13L11 5.98z"></path></svg>', bE = `.artplayer-plugin-danmuku {
  display: flex;
  position: relative;
  z-index: 99;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  height: 32px;
  width: 100%;
  color: #fff;
  font-weight: 300;
  flex-shrink: 0;
  gap: 10px;
}
.artplayer-plugin-danmuku .apd-icon {
  cursor: pointer;
  opacity: 0.75;
  transition: all 0.2s ease;
  fill: #fff;
}
.artplayer-plugin-danmuku .apd-icon:hover {
  opacity: 1;
}
.artplayer-plugin-danmuku .apd-config {
  display: flex;
  position: relative;
}
.artplayer-plugin-danmuku .apd-config .apd-config-panel {
  position: absolute;
  bottom: 24px;
  left: 0;
  width: 320px;
  padding: 10px;
  opacity: 0;
  pointer-events: none;
}
.artplayer-plugin-danmuku .apd-config .apd-config-panel .apd-config-panel-inner {
  width: 100%;
  border-radius: 3px;
  background-color: rgba(0, 0, 0, 0.85);
  padding: 10px;
}
.artplayer-plugin-danmuku .apd-config:hover .apd-config-panel {
  opacity: 100;
  pointer-events: all;
}
.artplayer-plugin-danmuku .apd-config-mode,
.artplayer-plugin-danmuku .apd-config-slider,
.artplayer-plugin-danmuku .apd-config-other,
.artplayer-plugin-danmuku .apd-style-mode {
  margin-bottom: 15px;
}
.artplayer-plugin-danmuku .apd-modes {
  display: flex;
  align-items: center;
  margin-top: 5px;
  gap: 20px;
}
.artplayer-plugin-danmuku .apd-modes .apd-mode {
  cursor: pointer;
  text-align: center;
}
.artplayer-plugin-danmuku .apd-modes .apd-mode:hover {
  color: #00a1d6;
}
.artplayer-plugin-danmuku .apd-config-slider {
  display: flex;
  align-items: center;
  gap: 12px;
}
.artplayer-plugin-danmuku .apd-config-slider .apd-value {
  width: 32px;
  text-align: right;
}
.artplayer-plugin-danmuku .apd-slider {
  position: relative;
  flex: 1;
  display: flex;
  height: 20px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-line {
  position: relative;
  height: 2px;
  width: 100%;
  overflow: hidden;
  border-radius: 3px;
  background-color: rgba(255, 255, 255, 0.25);
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-points {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-points .apd-slider-point {
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-progress {
  width: 0%;
  height: 100%;
  background-color: #00a1d6;
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-dot {
  position: absolute;
  transform: translateX(-6px);
  left: 0%;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #00a1d6;
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: absolute;
  bottom: -12px;
  width: calc(100% + 32px);
  color: #777;
}
.artplayer-plugin-danmuku .apd-slider .apd-slider-steps .apd-slider-step {
  flex-shrink: 0;
  width: 36px;
  text-align: center;
  scale: 0.95;
}
.artplayer-plugin-danmuku .apd-config-other {
  display: flex;
  align-items: center;
  gap: 20px;
}
.artplayer-plugin-danmuku .apd-config-other .apd-check-off,
.artplayer-plugin-danmuku .apd-config-other .apd-check-on {
  width: 16px;
  height: 16px;
}
.artplayer-plugin-danmuku .apd-config-other .apd-other {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 2px;
}
.artplayer-plugin-danmuku .apd-config-other .apd-other:hover {
  color: #00a1d6;
}
.artplayer-plugin-danmuku .apd-emitter {
  display: flex;
  flex: 1;
  align-items: center;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.25);
  border-radius: 5px;
}
.artplayer-plugin-danmuku .apd-style {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.artplayer-plugin-danmuku .apd-style .apd-style-panel {
  position: absolute;
  bottom: 24px;
  left: 0;
  width: 200px;
  padding: 10px;
  opacity: 0;
  pointer-events: none;
}
.artplayer-plugin-danmuku .apd-style .apd-style-panel .apd-style-panel-inner {
  width: 100%;
  border-radius: 3px;
  background-color: rgba(0, 0, 0, 0.85);
  padding: 10px;
}
.artplayer-plugin-danmuku .apd-style:hover .apd-style-panel {
  opacity: 100;
  pointer-events: all;
}
.artplayer-plugin-danmuku .apd-colors {
  display: flex;
  flex-wrap: wrap;
  margin-top: 5px;
  gap: 8px;
}
.artplayer-plugin-danmuku .apd-colors .apd-color {
  width: 16px;
  height: 16px;
  border-radius: 2px;
  cursor: pointer;
}
.artplayer-plugin-danmuku .apd-colors .apd-color.apd-active {
  border: 1px solid black;
  box-shadow: 0 0 0 1px #fff;
}
.artplayer-plugin-danmuku .apd-input {
  outline: none;
  height: 100%;
  flex: 1;
  min-width: 0;
  width: auto;
  border: none;
  line-height: 1;
  color: #fff;
  background-color: transparent;
}
.artplayer-plugin-danmuku .apd-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}
.artplayer-plugin-danmuku .apd-send {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 60px;
  flex-shrink: 0;
  cursor: pointer;
  text-shadow: none;
  border-top-right-radius: 5px;
  border-bottom-right-radius: 5px;
  background-color: #00a1d6;
}
.artplayer-plugin-danmuku .apd-send.apd-lock {
  cursor: not-allowed;
  color: #666;
  background-color: #e7e7e7;
}
.art-controls-center .apd-emitter {
  width: 260px;
  flex: none;
}
.art-fullscreen .artplayer-plugin-danmuku,
.art-fullscreen-web .artplayer-plugin-danmuku {
  height: 38px;
  gap: 16px;
}
.art-fullscreen .artplayer-plugin-danmuku .apd-config-icon,
.art-fullscreen-web .artplayer-plugin-danmuku .apd-config-icon,
.art-fullscreen .artplayer-plugin-danmuku .apd-toggle-off,
.art-fullscreen-web .artplayer-plugin-danmuku .apd-toggle-off,
.art-fullscreen .artplayer-plugin-danmuku .apd-toggle-on,
.art-fullscreen-web .artplayer-plugin-danmuku .apd-toggle-on {
  width: 28px;
  height: 28px;
}
.art-fullscreen .artplayer-plugin-danmuku .apd-emitter,
.art-fullscreen-web .artplayer-plugin-danmuku .apd-emitter {
  width: 400px;
  flex: none;
}
.art-video-player > .artplayer-plugin-danmuku {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -40px;
  padding: 0 10px;
}
.art-video-player:has(> .artplayer-plugin-danmuku) {
  margin-bottom: 40px;
}
[data-danmuku-emitter='false'] .apd-emitter {
  display: none !important;
}
[data-danmuku-emitter='false'] .art-controls-center .artplayer-plugin-danmuku {
  justify-content: flex-end;
  gap: 18px;
}
[data-danmuku-emitter='false'].art-fullscreen .art-controls-center .artplayer-plugin-danmuku,
[data-danmuku-emitter='false'].art-fullscreen-web .art-controls-center .artplayer-plugin-danmuku {
  gap: 24px;
}
[data-danmuku-theme='light'] > .artplayer-plugin-danmuku .apd-icon {
  fill: #333;
}
[data-danmuku-theme='light'] > .artplayer-plugin-danmuku .apd-emitter {
  background-color: #f1f2f3;
}
[data-danmuku-theme='light'] > .artplayer-plugin-danmuku .apd-input {
  color: #000;
}
[data-danmuku-theme='light'] > .artplayer-plugin-danmuku .apd-input::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
[data-danmuku-visible='false'] .apd-toggle-off {
  display: block;
}
[data-danmuku-visible='false'] .apd-toggle-on {
  display: none;
}
[data-danmuku-visible='true'] .apd-toggle-off {
  display: none;
}
[data-danmuku-visible='true'] .apd-toggle-on {
  display: block;
}
[data-danmuku-anti-overlap='false'] .apd-anti-overlap .apd-check-on {
  display: none;
}
[data-danmuku-anti-overlap='false'] .apd-anti-overlap .apd-check-off {
  display: block;
}
[data-danmuku-anti-overlap='true'] .apd-anti-overlap .apd-check-on {
  display: block;
}
[data-danmuku-anti-overlap='true'] .apd-anti-overlap .apd-check-off {
  display: none;
}
[data-danmuku-sync-video='false'] .apd-sync-video .apd-check-on {
  display: none;
}
[data-danmuku-sync-video='false'] .apd-sync-video .apd-check-off {
  display: block;
}
[data-danmuku-sync-video='true'] .apd-sync-video .apd-check-on {
  display: block;
}
[data-danmuku-sync-video='true'] .apd-sync-video .apd-check-off {
  display: none;
}
[data-danmuku-mode0='false'] .apd-config-mode .apd-mode-0-off {
  display: block;
}
[data-danmuku-mode0='false'] .apd-config-mode .apd-mode-0-on {
  display: none;
}
[data-danmuku-mode0='false'] .art-danmuku [data-mode='0'] {
  opacity: 0 !important;
}
[data-danmuku-mode0='true'] .apd-config-mode .apd-mode-0-off {
  display: none;
}
[data-danmuku-mode0='true'] .apd-config-mode .apd-mode-0-on {
  display: block;
}
[data-danmuku-mode='0'] .apd-style-mode [data-mode='0'] {
  color: #00a1d6;
}
[data-danmuku-mode='0'] .apd-style-mode [data-mode='0'] path {
  fill: #00a1d6;
}
[data-danmuku-mode1='false'] .apd-config-mode .apd-mode-1-off {
  display: block;
}
[data-danmuku-mode1='false'] .apd-config-mode .apd-mode-1-on {
  display: none;
}
[data-danmuku-mode1='false'] .art-danmuku [data-mode='1'] {
  opacity: 0 !important;
}
[data-danmuku-mode1='true'] .apd-config-mode .apd-mode-1-off {
  display: none;
}
[data-danmuku-mode1='true'] .apd-config-mode .apd-mode-1-on {
  display: block;
}
[data-danmuku-mode='1'] .apd-style-mode [data-mode='1'] {
  color: #00a1d6;
}
[data-danmuku-mode='1'] .apd-style-mode [data-mode='1'] path {
  fill: #00a1d6;
}
[data-danmuku-mode2='false'] .apd-config-mode .apd-mode-2-off {
  display: block;
}
[data-danmuku-mode2='false'] .apd-config-mode .apd-mode-2-on {
  display: none;
}
[data-danmuku-mode2='false'] .art-danmuku [data-mode='2'] {
  opacity: 0 !important;
}
[data-danmuku-mode2='true'] .apd-config-mode .apd-mode-2-off {
  display: none;
}
[data-danmuku-mode2='true'] .apd-config-mode .apd-mode-2-on {
  display: block;
}
[data-danmuku-mode='2'] .apd-style-mode [data-mode='2'] {
  color: #00a1d6;
}
[data-danmuku-mode='2'] .apd-style-mode [data-mode='2'] path {
  fill: #00a1d6;
}
`;
class tu {
  constructor(t, n) {
    this.art = t, this.danmuku = n, this.utils = t.constructor.utils;
    const { setStyle: r } = this.utils, { $controlsCenter: o } = t.template;
    r(o, "display", "flex"), this.template = {
      $controlsCenter: o,
      $mount: o,
      $danmuku: null,
      $toggle: null,
      $config: null,
      $configPanel: null,
      $configModes: null,
      $style: null,
      $stylePanel: null,
      $styleModes: null,
      $colors: null,
      $opacitySlider: null,
      $opacityValue: null,
      $marginSlider: null,
      $marginValue: null,
      $fontSizeSlider: null,
      $fontSizeValue: null,
      $speedSlider: null,
      $speedValue: null,
      $input: null,
      $send: null
    }, this.slider = {
      opacity: null,
      margin: null,
      fontSize: null,
      speed: null
    }, this.emitting = !1, this.isLock = !1, this.timer = null, this.createTemplate(), this.createSliders(), this.createEvents(), this.mount(this.option.mount), t.on("resize", () => this.resize()), t.on("fullscreen", (i) => this.onFullscreen(i)), t.on("fullscreenWeb", (i) => this.onFullscreen(i)), t.proxy(this.template.$config, "mouseenter", () => {
      this.onMouseEnter({
        $control: this.template.$config,
        $panel: this.template.$configPanel
      });
    }), t.proxy(this.template.$style, "mouseenter", () => {
      this.onMouseEnter({
        $control: this.template.$style,
        $panel: this.template.$stylePanel
      });
    });
  }
  static get icons() {
    return {
      $on: la,
      $off: ca,
      $config: oa,
      $style: ua,
      $mode_0_off: ia,
      $mode_0_on: wr,
      $mode_1_off: sa,
      $mode_1_on: br,
      $mode_2_off: aa,
      $mode_2_on: Er,
      $check_on: vr,
      $check_off: yr
    };
  }
  get option() {
    return this.danmuku.option;
  }
  get outside() {
    return this.template.$mount !== this.template.$controlsCenter;
  }
  get TEMPLATE() {
    const { option: t } = this;
    return `
            <div class="apd-toggle">
                ${la}${ca}
            </div>
            <div class="apd-config">
                ${oa}
                <div class="apd-config-panel">
                    <div class="apd-config-panel-inner">
                        <div class="apd-config-mode">
                            按类型屏蔽
                            <div class="apd-modes">
                                <div data-mode="0" class="apd-mode">
                                    ${ia}${wr}
                                    <div>滚动</div>
                                </div>
                                <div data-mode="1" class="apd-mode">
                                    ${sa}${br}
                                    <div>顶部</div>
                                </div>
                                <div data-mode="2" class="apd-mode">
                                    ${aa}${Er}
                                    <div>底部</div>
                                </div>
                            </div>
                        </div>
                        <div class="apd-config-other">
                            <div class="apd-other apd-anti-overlap">
                                ${vr}${yr}
                                防止弹幕重叠
                            </div>
                            <div class="apd-other apd-sync-video">
                                ${vr}${yr}
                                同步视频速度
                            </div>
                        </div>
                        <div class="apd-config-slider apd-config-opacity">
                            不透明度
                            <div class="apd-slider"></div>
                            <div class="apd-value">未知</div>
                        </div>
                        <div class="apd-config-slider apd-config-margin">
                            显示区域
                            <div class="apd-slider"></div>
                            <div class="apd-value">未知</div>
                        </div>
                        <div class="apd-config-slider apd-config-fontSize">
                            弹幕字号
                            <div class="apd-slider"></div>
                            <div class="apd-value">未知</div>
                        </div>
                        <div class="apd-config-slider apd-config-speed">
                            弹幕速度
                            <div class="apd-slider"></div>
                            <div class="apd-value">未知</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="apd-emitter">
                <div class="apd-style">
                    ${ua}
                    <div class="apd-style-panel">
                        <div class="apd-style-panel-inner">
                            <div class="apd-style-mode">
                                模式
                                <div class="apd-modes">
                                    <div data-mode="0" class="apd-mode">
                                        ${wr}
                                        <div>滚动</div>
                                    </div>
                                    <div data-mode="1" class="apd-mode">
                                        ${br}
                                        <div>顶部</div>
                                    </div>
                                    <div data-mode="2" class="apd-mode">
                                        ${Er}
                                        <div>底部</div>
                                    </div>
                                </div>
                            </div>
                            <div class="apd-style-color">
                                颜色
                                <div class="apd-colors">
                                    ${this.COLOR.map((n) => `<div data-color="${n}" class="apd-color" style="background-color: ${n}"></div>`).join("")}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <input class="apd-input" placeholder="发个友善的弹幕见证当下" autocomplete="off" maxLength="${t.maxLength}" />
                <div class="apd-send">发送</div>
            </div>
        `;
  }
  get OPACITY() {
    return {
      min: 0,
      max: 100,
      steps: [],
      ...this.option.OPACITY
    };
  }
  get FONT_SIZE() {
    return {
      min: 12,
      max: 120,
      steps: [],
      ...this.option.FONT_SIZE
    };
  }
  get MARGIN() {
    return {
      min: 0,
      max: 3,
      steps: [
        {
          name: "1/4",
          value: [10, "75%"]
        },
        {
          name: "半屏",
          value: [10, "50%"]
        },
        {
          name: "3/4",
          value: [10, "25%"]
        },
        {
          name: "满屏",
          value: [10, 10]
        }
      ],
      ...this.option.MARGIN
    };
  }
  get SPEED() {
    return {
      min: 0,
      max: 4,
      steps: [
        {
          name: "极慢",
          value: 10
        },
        {
          name: "较慢",
          value: 7.5,
          hide: !0
        },
        {
          name: "适中",
          value: 5
        },
        {
          name: "较快",
          value: 2.5,
          hide: !0
        },
        {
          name: "极快",
          value: 1
        }
      ],
      ...this.option.SPEED
    };
  }
  get COLOR() {
    return this.option.COLOR.length ? this.option.COLOR : [
      "#FE0302",
      "#FF7204",
      "#FFAA02",
      "#FFD302",
      "#FFFF00",
      "#A0EE00",
      "#00CD00",
      "#019899",
      "#4266BE",
      "#89D5FF",
      "#CC0273",
      "#222222",
      "#9B9B9B",
      "#FFFFFF"
    ];
  }
  query(t) {
    const { query: n } = this.utils, { $danmuku: r } = this.template;
    return n(t, r);
  }
  append(t, n) {
    const { append: r } = this.utils;
    [...t.children].includes(n) || r(t, n);
  }
  setData(t, n) {
    const { $player: r } = this.art.template, { $mount: o } = this.template;
    r.dataset[t] = n, this.outside && (o.dataset[t] = n);
  }
  createTemplate() {
    const { createElement: t, tooltip: n } = this.utils, r = t("div");
    r.className = "artplayer-plugin-danmuku", r.innerHTML = this.TEMPLATE, this.template.$danmuku = r, this.template.$toggle = this.query(".apd-toggle"), this.template.$config = this.query(".apd-config"), this.template.$configPanel = this.query(".apd-config-panel"), this.template.$configModes = this.query(".apd-config-mode .apd-modes"), this.template.$style = this.query(".apd-style"), this.template.$stylePanel = this.query(".apd-style-panel"), this.template.$styleModes = this.query(".apd-style-mode .apd-modes"), this.template.$colors = this.query(".apd-colors"), this.template.$antiOverlap = this.query(".apd-anti-overlap"), this.template.$syncVideo = this.query(".apd-sync-video"), this.template.$opacitySlider = this.query(".apd-config-opacity .apd-slider"), this.template.$opacityValue = this.query(".apd-config-opacity .apd-value"), this.template.$marginSlider = this.query(".apd-config-margin .apd-slider"), this.template.$marginValue = this.query(".apd-config-margin .apd-value"), this.template.$fontSizeSlider = this.query(".apd-config-fontSize .apd-slider"), this.template.$fontSizeValue = this.query(".apd-config-fontSize .apd-value"), this.template.$speedSlider = this.query(".apd-config-speed .apd-slider"), this.template.$speedValue = this.query(".apd-config-speed .apd-value"), this.template.$input = this.query(".apd-input"), this.template.$send = this.query(".apd-send");
    const { $toggle: o } = this.template;
    this.art.on("artplayerPluginDanmuku:show", () => {
      n(o, "关闭弹幕");
    }), this.art.on("artplayerPluginDanmuku:hide", () => {
      n(o, "打开弹幕");
    });
  }
  createEvents() {
    const { $toggle: t, $configModes: n, $styleModes: r, $colors: o, $antiOverlap: i, $syncVideo: s, $send: a, $input: c } = this.template;
    this.art.proxy(t, "click", () => {
      this.danmuku.config({
        visible: !this.option.visible
      }), this.reset();
    }), this.art.proxy(n, "click", (l) => {
      const u = l.target.closest(".apd-mode");
      if (!u)
        return;
      const d = Number(u.dataset.mode);
      this.option.modes.includes(d) ? this.danmuku.config({
        modes: this.option.modes.filter((h) => h !== d)
      }) : this.danmuku.config({
        modes: [...this.option.modes, d]
      }), this.reset();
    }), this.art.proxy(i, "click", () => {
      this.danmuku.config({
        antiOverlap: !this.option.antiOverlap
      }), this.reset();
    }), this.art.proxy(s, "click", () => {
      this.danmuku.config({
        synchronousPlayback: !this.option.synchronousPlayback
      }), this.reset();
    }), this.art.proxy(r, "click", (l) => {
      const u = l.target.closest(".apd-mode");
      if (!u)
        return;
      const d = Number(u.dataset.mode);
      this.danmuku.config({
        mode: d
      }), this.reset();
    }), this.art.proxy(o, "click", (l) => {
      const u = l.target.closest(".apd-color");
      u && (this.danmuku.config({
        color: u.dataset.color
      }), this.reset());
    }), this.art.proxy(a, "click", () => this.emit()), this.art.proxy(c, "keypress", (l) => {
      l.key === "Enter" && (l.preventDefault(), this.emit());
    });
  }
  createSliders() {
    this.slider.opacity = this.createSlider({
      ...this.OPACITY,
      container: this.template.$opacitySlider,
      findIndex: () => Math.round(this.option.opacity * 100),
      onChange: (t) => {
        const { $opacityValue: n } = this.template;
        n.textContent = `${t}%`, this.danmuku.config({
          opacity: t / 100
        });
      }
    }), this.slider.margin = this.createSlider({
      ...this.MARGIN,
      container: this.template.$marginSlider,
      findIndex: () => this.MARGIN.steps.findIndex(
        (t) => t.value[0] === this.option.margin[0] && t.value[1] === this.option.margin[1]
      ),
      onChange: (t) => {
        const n = this.MARGIN.steps[t];
        if (!n)
          return;
        const { $marginValue: r } = this.template;
        r.textContent = n.name, this.danmuku.config({
          margin: n.value
        });
      }
    }), this.slider.fontSize = this.createSlider({
      ...this.FONT_SIZE,
      container: this.template.$fontSizeSlider,
      findIndex: () => this.danmuku.fontSize,
      onChange: (t) => {
        const { $fontSizeValue: n } = this.template;
        n.textContent = `${t}px`, t !== this.danmuku.fontSize && this.danmuku.config({
          fontSize: t
        });
      }
    }), this.slider.speed = this.createSlider({
      ...this.SPEED,
      container: this.template.$speedSlider,
      findIndex: () => this.SPEED.steps.findIndex((t) => t.value === this.option.speed),
      onChange: (t) => {
        const n = this.SPEED.steps[t];
        if (!n)
          return;
        const { $speedValue: r } = this.template;
        r.textContent = n.name, this.danmuku.config({
          speed: n.value
        });
      }
    });
  }
  createSlider({ min: t, max: n, container: r, findIndex: o, onChange: i, steps: s = [] }) {
    const { query: a, clamp: c, setStyle: l } = this.utils;
    l(r, "touch-action", "none"), r.innerHTML = `
            <div class="apd-slider-line">
                <div class="apd-slider-points">
                    ${s.map(() => '<div class="apd-slider-point"></div>').join("")}
                </div>
                <div class="apd-slider-progress"></div>
            </div>
            <div class="apd-slider-dot"></div>
            <div class="apd-slider-steps">
                ${s.map((g) => g.hide ? "" : `<div class="apd-slider-step">${g.name}</div>`).join("")}
            </div>
        `;
    const u = a(".apd-slider-dot", r), d = a(".apd-slider-progress", r);
    let h = !1;
    function p(g = o()) {
      if (g < t || g > n)
        return;
      const y = (g - t) / (n - t);
      u.style.left = `${y * 100}%`, s.length === 0 && (d.style.width = u.style.left), i(g);
    }
    function m(g) {
      const { top: y, height: w, left: v, width: f } = r.getBoundingClientRect();
      if (this.art.isRotate) {
        const b = c(g.clientY - y, 0, w), x = Math.round(b / w * (n - t) + t);
        p(x);
      } else {
        const b = c(g.clientX - v, 0, f), x = Math.round(b / f * (n - t) + t);
        p(x);
      }
    }
    return this.art.proxy(r, "click", (g) => {
      m.call(this, g);
    }), this.art.proxy(r, "pointerdown", (g) => {
      h = g.button === 0;
    }), this.art.on("document:pointermove", (g) => {
      h && m.call(this, g);
    }), this.art.on("document:pointerup", (g) => {
      h && (h = !1, m.call(this, g));
    }), { reset: p };
  }
  onFullscreen(t) {
    const { $danmuku: n, $controlsCenter: r, $mount: o } = this.template;
    this.outside ? t ? this.append(r, n) : this.append(o, n) : this.append(r, n);
  }
  onMouseEnter({ $control: t, $panel: n }) {
    const { $player: r } = this.art.template, o = t.getBoundingClientRect(), i = n.getBoundingClientRect(), s = r.getBoundingClientRect(), a = i.width / 2 - o.width / 2, c = s.left - (o.left - a), l = o.right + a - s.right;
    c > 0 ? n.style.left = `${-a + c}px` : l > 0 ? n.style.left = `${-a - l}px` : n.style.left = `${-a}px`;
  }
  async emit() {
    const { $input: t } = this.template, n = t.value.trim();
    if (!n.length || this.isLock || this.emitting)
      return;
    const r = {
      text: n,
      mode: this.option.mode,
      color: this.option.color,
      time: this.art.currentTime
    };
    try {
      this.emitting = !0;
      const o = await this.option.beforeEmit(r);
      if (this.emitting = !1, o !== !0)
        return;
      r.border = !0, delete r.time, this.danmuku.emit(r), t.value = "", this.lock();
    } catch (o) {
      console.error("Error emitting danmuku:", o), this.emitting = !1;
    }
  }
  lock() {
    const { addClass: t } = this.utils, { $send: n } = this.template;
    this.isLock = !0;
    let r = this.option.lockTime;
    n.textContent = r, t(n, "apd-lock");
    const o = () => {
      this.timer = setTimeout(() => {
        r === 0 ? this.unlock() : (r -= 1, n.textContent = r, o());
      }, 1e3);
    };
    o();
  }
  unlock() {
    const { removeClass: t } = this.utils, { $send: n } = this.template;
    clearTimeout(this.timer), this.isLock = !1, n.textContent = "发送", t(n, "apd-lock");
  }
  resize() {
    if (this.outside || this.art.fullscreen || this.art.fullscreenWeb)
      return;
    const { $player: t, $controlsCenter: n } = this.art.template, { $danmuku: r } = this.template;
    this.art.width < this.option.width ? this.append(t, r) : this.append(n, r);
  }
  reset() {
    const { inverseClass: t, tooltip: n } = this.utils, { $toggle: r, $colors: o } = this.template;
    this.slider.opacity.reset(), this.slider.margin.reset(), this.slider.fontSize.reset(), this.slider.speed.reset(), this.setData("danmukuVisible", this.option.visible), this.setData("danmukuMode", this.option.mode), this.setData("danmukuColor", this.option.color), this.setData("danmukuMode0", this.option.modes.includes(0)), this.setData("danmukuMode1", this.option.modes.includes(1)), this.setData("danmukuMode2", this.option.modes.includes(2)), this.setData("danmukuAntiOverlap", this.option.antiOverlap), this.setData("danmukuSyncVideo", this.option.synchronousPlayback), this.setData("danmukuTheme", this.option.theme), this.setData("danmukuEmitter", this.option.emitter);
    const i = o.children, s = Array.from(i).find((a) => a.dataset.color === this.option.color.toUpperCase());
    s && t(s, "apd-active"), n(r, this.option.visible ? "关闭弹幕" : "打开弹幕"), this.resize();
  }
  mount(t) {
    const { errorHandle: n } = this.utils, r = typeof t == "string" ? document.querySelector(t) : t;
    n(r, `Can not find the mount point: ${t}`), this.append(r, this.template.$danmuku), this.template.$mount = r, this.reset();
  }
}
if (typeof document < "u") {
  const e = "artplayer-plugin-danmuku";
  let t = document.getElementById(e);
  t || (t = document.createElement("style"), t.id = e, document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
    document.head.appendChild(t);
  }) : (document.head || document.documentElement).appendChild(t)), t.textContent = bE;
}
function nu(e) {
  return (t) => {
    const n = new Pe(t, e), r = new tu(t, n);
    return n.option.heatmap && wE(t, n, n.option.heatmap), {
      name: "artplayerPluginDanmuku",
      emit: n.emit.bind(n),
      load: n.load.bind(n),
      config: n.config.bind(n),
      hide: n.hide.bind(n),
      show: n.show.bind(n),
      reset: n.reset.bind(n),
      mount: r.mount.bind(r),
      get option() {
        return n.option;
      },
      get isHide() {
        return n.isHide;
      },
      get isStop() {
        return n.isStop;
      }
    };
  };
}
nu.icons = tu.icons;
const Yo = [0.25, 0.5, 0.75, 1], EE = Object.freeze({
  modes: [0, 1, 2],
  opacity: 1,
  area: 0.75,
  fontScale: 1,
  speed: 5,
  antiOverlap: !0,
  synchronousPlayback: !1
}), xE = 0.3, SE = 6, ME = 1, AE = 10, ru = 1, $t = (e) => typeof e == "number" && Number.isFinite(e), xr = (e, t, n) => Math.min(n, Math.max(t, e));
function dt(e) {
  const t = EE, n = Array.isArray(e.modes) ? [0, 1, 2].filter((o) => e.modes.includes(o)) : [...t.modes], r = Yo.find((o) => o === e.area) ?? t.area;
  return {
    modes: n,
    opacity: $t(e.opacity) ? xr(e.opacity, 0, 1) : t.opacity,
    area: r,
    fontScale: $t(e.fontScale) && e.fontScale > 0 ? xr(e.fontScale, xE, SE) : t.fontScale,
    speed: $t(e.speed) ? xr(e.speed, ME, AE) : t.speed,
    antiOverlap: typeof e.antiOverlap == "boolean" ? e.antiOverlap : t.antiOverlap,
    synchronousPlayback: typeof e.synchronousPlayback == "boolean" ? e.synchronousPlayback : t.synchronousPlayback
  };
}
function _E(e) {
  if (!e) return dt({});
  try {
    const t = JSON.parse(e);
    return !t || typeof t != "object" || t.v !== ru ? dt({}) : dt(t);
  } catch {
    return dt({});
  }
}
function oo(e) {
  return JSON.stringify({ v: ru, ...e });
}
function TE(e, t) {
  return oo(e) === oo(t);
}
function kE(e) {
  return {
    modes: [...e.modes],
    opacity: e.opacity,
    speed: e.speed,
    antiOverlap: e.antiOverlap,
    synchronousPlayback: e.synchronousPlayback
  };
}
function LE(e, t, n) {
  const r = e.MARGIN?.steps ?? [], o = JSON.stringify(e.margin), i = r.findIndex((l) => JSON.stringify(l.value) === o), { baseFont: s, fontChanged: a } = n, c = a && $t(e.fontSize) && $t(s) && s > 0 ? e.fontSize / s : t.fontScale;
  return dt({
    modes: e.modes ?? t.modes,
    opacity: e.opacity ?? t.opacity,
    speed: e.speed ?? t.speed,
    antiOverlap: e.antiOverlap ?? t.antiOverlap,
    synchronousPlayback: e.synchronousPlayback ?? t.synchronousPlayback,
    area: i >= 0 ? Yo[i] : t.area,
    fontScale: c
  });
}
function RE(e, t = Xl) {
  return {
    read() {
      try {
        return _E(t()?.getItem(e));
      } catch {
        return dt({});
      }
    },
    write(n) {
      try {
        t()?.setItem(e, oo(n));
      } catch {
      }
    }
  };
}
const IE = 0.04, NE = 14, OE = 12, PE = 120, da = 10, CE = ["1/4", "半屏", "3/4", "满屏"], ou = { fontScale: 1, area: 0.75 };
function iu(e) {
  const { playerWidth: t, playerHeight: n, videoWidth: r, videoHeight: o } = e;
  if (!(t > 0 && n > 0)) return;
  const i = r > 0 && o > 0, s = i ? Math.min(t / r, n / o) : 0, a = i ? Math.min(n, o * s) : n;
  return { height: a, letterbox: (n - a) / 2 };
}
function su(e) {
  const t = iu(e);
  return t && Math.max(NE, t.height * IE);
}
function fa(e, t) {
  const n = Math.round(e.letterbox + da), r = t >= 1 ? e.letterbox + da : e.letterbox + e.height * (1 - t);
  return [n, Math.round(r)];
}
function FE(e, t = ou) {
  const n = iu(e), r = su(e);
  if (!n || r === void 0) return;
  const o = Yo.map((i, s) => ({ name: CE[s], value: fa(n, i) }));
  return {
    fontSize: Math.min(PE, Math.max(OE, Math.round(r * t.fontScale))),
    margin: fa(n, t.area),
    MARGIN: { steps: o }
  };
}
function au(e) {
  const t = e.template?.$player;
  if (t)
    return {
      playerWidth: t.clientWidth,
      playerHeight: t.clientHeight,
      videoWidth: e.video?.videoWidth ?? 0,
      videoHeight: e.video?.videoHeight ?? 0
    };
}
function DE(e, t, n = () => ou) {
  const r = () => {
    try {
      const o = au(e), i = o && FE(o, n());
      i && t.config({ ...i });
    } catch {
    }
  };
  r(), typeof e.on == "function" && (e.on("resize", r), e.on("video:loadedmetadata", r));
}
const io = 8e3, $E = 100;
function UE(e) {
  return !Number.isFinite(e) || e <= 0 ? io : Math.min(io, Math.ceil(e / 60 * $E));
}
const HE = 1.5, BE = 300, GE = 60;
function WE(e, t) {
  if (!Number.isFinite(t) || t < GE || !e.length) return !1;
  let n = 0;
  for (const r of e) n = Math.max(n, r.time);
  return n > t * HE && n - t > BE;
}
function qE(e) {
  return `${Math.round(e.time * 10)}|${e.mode}|${e.text}`;
}
function XE(e, t = io) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const i of e)
    for (const s of i) {
      const a = qE(s);
      n.has(a) || (n.add(a), r.push(s));
    }
  if (r.sort((i, s) => i.time - s.time), t <= 0) return [];
  if (r.length <= t) return r;
  const o = [];
  for (let i = 0; i < t; i++)
    o.push(r[Math.floor(i * r.length / t)]);
  return o;
}
const KE = "artplayerPluginDanmuku:config", zE = "artplayerPluginDanmuku:show", VE = "artplayerPluginDanmuku:hide";
function jE(e, t, n) {
  let r = n.read(), o = 0, i;
  const s = (u) => {
    o++;
    try {
      u();
    } catch {
    } finally {
      o--;
    }
  }, a = () => s(() => {
    const u = e.template?.$controlsCenter;
    u && typeof t.mount == "function" && t.mount(u);
  }), c = (u) => s(() => {
    "fontSize" in u && (i = u.fontSize), t.config(u), a();
  }), l = (u) => {
    if (!(o > 0 || !u || typeof u != "object"))
      try {
        const d = u, h = d.fontSize !== i, p = au(e), m = p && su(p), g = LE(d, r, {
          ...m === void 0 ? {} : { baseFont: m },
          fontChanged: h
        });
        if (h && (i = d.fontSize), TE(g, r)) return;
        r = g, n.write(r);
      } catch {
      }
  };
  return typeof e.on == "function" && (e.on(KE, l), e.on(zE, a), e.on(VE, a)), {
    plugin: { config: c },
    layoutStyle: () => ({ fontScale: r.fontScale, area: r.area }),
    restore: () => c(kE(r))
  };
}
const YE = 0, QE = "danmaku-style", JE = 1e-3, ZE = "4%";
function ex(e) {
  return e instanceof ue && (e.reason === "match_miss" || e.reason === "aborted");
}
class tx {
  #e;
  #n;
  #t;
  #i;
  #a = "";
  #c = 0;
  #l;
  /** 插件逐条 await 入队；只放行当前批次，旧批次的残余循环在 filter 处被丢弃 */
  #d = /* @__PURE__ */ new WeakSet();
  /** 排版监听挂在 art 上、随 art 销毁；forget 后同一 art 再进来不能重复挂 */
  #f = /* @__PURE__ */ new WeakSet();
  #r;
  constructor(t, n = nu, r = () => RE(Re(QE))) {
    this.#n = t, this.#e = n, this.#r = r;
  }
  update(t, n) {
    const r = n?.sources.length ? n.keyword.trim() : "";
    if (t && t === this.#t && this.#i && r === this.#a) return;
    this.#l?.abort(), this.#l = void 0;
    const o = ++this.#c;
    if (this.#a = "", !t || !r || !n) {
      t && t === this.#t && this.#i ? this.#o(this.#i, [], o) : this.#u();
      return;
    }
    try {
      const i = this.#h(t);
      n.display?.attach(t, i), this.#a = r, this.#s(i, n, r, o);
    } catch (i) {
      this.#u(), this.#n(i);
    }
  }
  /** 插件随 art 的 destroy 事件自行卸载；这里只断开引用并取消在途请求 */
  destroy() {
    this.#l?.abort(), this.#l = void 0, this.#c++, this.#u();
  }
  #u() {
    this.#t = void 0, this.#i = void 0, this.#a = "", this.#d = /* @__PURE__ */ new WeakSet();
  }
  #h(t) {
    if (this.#t === t && this.#i) return this.#i;
    t.plugins.artplayerPluginDanmuku || t.plugins.add(this.#e({
      danmuku: [],
      emitter: !1,
      fontSize: ZE,
      width: YE,
      filter: (r) => this.#d.has(r)
    }));
    const n = t.plugins.artplayerPluginDanmuku;
    if (!n) throw new Error("danmaku plugin unavailable");
    if (!this.#f.has(t)) {
      this.#f.add(t);
      const r = jE(t, n, this.#r());
      r.restore(), DE(t, r.plugin, r.layoutStyle);
    }
    return this.#t = t, this.#i = n, n;
  }
  async #s(t, n, r, o) {
    const i = new AbortController();
    this.#l = i, await this.#o(t, [], o);
    const s = await Promise.allSettled(n.sources.map((u) => u.load(r, i.signal, n.resolve)));
    if (o !== this.#c) return;
    this.#l === i && (this.#l = void 0);
    const a = Number(this.#t?.duration), c = [];
    if (s.forEach((u, d) => {
      u.status === "rejected" ? ex(u.reason) || this.#n(u.reason) : WE(u.value, a) ? this.#n(new ue("mismatch", n.sources[d]?.id ?? "")) : c.push(u.value);
    }), !c.length) return;
    const l = await this.#o(t, XE(c, UE(a)), o);
    l && o === this.#c && n.display?.loaded(l);
  }
  /** 返回本批实际交给插件的条数；批次已过期或失败时返回 0 */
  async #o(t, n, r) {
    if (r !== this.#c) return 0;
    const o = n.map((i) => ({ ...i, time: Math.max(i.time, JE) }));
    this.#d = new WeakSet(o);
    try {
      return await t.load(), !o.length || r !== this.#c ? 0 : (await t.load(o), o.length);
    } catch (i) {
      return r === this.#c && this.#n(i), 0;
    }
  }
}
const nx = 8e3;
function rx(e, t, n, r = nx) {
  return e ? new Promise((o) => {
    let i = !1, s;
    const a = () => {
      i || (i = !0, s !== void 0 && clearTimeout(s), e.removeEventListener("loadedmetadata", l), e.removeEventListener("canplay", u), e.removeEventListener("playing", d), o());
    }, c = () => {
      if (!n()) {
        a();
        return;
      }
      t?.emit("CAN_PLAY"), t?.emit("PLAYING"), a();
    }, l = () => {
      n() && t?.emit("METADATA_READY");
    }, u = () => {
      c();
    }, d = () => {
      c();
    };
    s = setTimeout(() => {
      if (!n()) {
        a();
        return;
      }
      e.readyState >= 1 && t?.emit("METADATA_READY"), c();
    }, r), e.addEventListener("loadedmetadata", l), e.addEventListener("canplay", u), e.addEventListener("playing", d), e.readyState >= 1 && l(), e.readyState >= 3 && c();
  }) : (t?.emit("CAN_PLAY"), t?.emit("PLAYING"), Promise.resolve());
}
const ox = {
  ENGINE_LOADING: 0,
  STREAM_ATTACHED: 1,
  MANIFEST_READY: 2,
  METADATA_READY: 3,
  CAN_PLAY: 4,
  PLAYING: 5,
  ENHANCEMENTS_READY: 6,
  FAILED: 7,
  CANCELLED: 7
}, cu = { kind: "INDETERMINATE" };
function ix(e) {
  return e.kind === "STEPS" && Number.isFinite(e.completed) && e.completed >= 0 && Number.isFinite(e.total) && e.total > 0 ? {
    kind: "STEPS",
    completed: Math.min(e.completed, e.total),
    total: e.total
  } : cu;
}
class sx {
  #e = 0;
  begin(t, n) {
    const r = ++this.#e;
    let o = 0, i = -1, s = !1;
    return {
      emit: (a, c = cu) => {
        if (r !== this.#e || s) return;
        const l = ox[a];
        if (l === void 0 || l <= i) return;
        i = l, s = a === "FAILED" || a === "CANCELLED";
        const u = {
          transitionId: t.id,
          sequence: ++o,
          stage: a,
          progress: ix(c)
        };
        try {
          n?.(u);
        } catch {
        }
      }
    };
  }
}
function so(e) {
  const t = e.sourceCode?.trim();
  return {
    url: e.url,
    // sourceCode 缺席时退回 url：与现状（按 URL 隔离）等价，不比现在更差
    ...t ? { id: t } : {},
    // rewritten=true 时门面跳过清单二次 strip；CNN/OCR/指纹仍开（ADR-018 §9）
    ...e.rewritten === !0 ? { rewritten: !0 } : {},
    ...e.label ? { label: e.label } : {},
    ...e.quality ? { quality: e.quality } : {},
    ...e.hints ? { hints: e.hints } : {}
  };
}
function ax(e) {
  return e.fatal ? {
    code: e.code,
    kind: e.kind,
    message: e.message,
    fatal: !0,
    ...e.cause !== void 0 ? { cause: e.cause } : {}
  } : null;
}
function ha(e, t = "播放器装配失败") {
  return {
    code: "PLAYER_ASSEMBLE_FAILED",
    kind: "unknown",
    message: e instanceof Error ? e.message : t,
    fatal: !0,
    cause: e
  };
}
function cx(e) {
  const t = () => e.isCurrent();
  return {
    error: (n) => {
      const r = ax(n);
      r?.code === "UI_INIT_FAILED" && (r.message = e.labels.playerUiInitFailed), r ? e.fatal(r) : e.onDegraded?.(n.message, n.cause);
    },
    degraded: (n, r) => e.onDegraded?.(n, r),
    transition: (n) => e.transition?.emit(n),
    ...e.activeLoad()?.onMediaFacts || e.activeLoad()?.mediaSelection ? { mediaFacts: e.mediaFacts } : {},
    ...e.activeLoad()?.onInterstitialDetected ? {
      interstitialDetected: (n) => {
        t() && e.activeLoad()?.onInterstitialDetected?.(n);
      }
    } : {},
    probeProgress: (n, r) => {
      t() && e.activeLoad()?.onProbeProgress?.(n, r);
    },
    cacheProgress: (n) => {
      t() && e.activeLoad()?.onCacheProgress?.(n);
    },
    probeComplete: (n) => {
      t() && e.activeLoad()?.onProbeComplete?.(n);
    },
    sourceSwitch: (n) => {
      t() && e.activeLoad()?.onSourceSwitch?.(n);
    },
    linesExhausted: (n) => {
      t() && e.activeLoad()?.onLinesExhausted?.(n);
    },
    stallHint: () => {
      t() && e.activeLoad()?.onStallHint?.();
    },
    naturalEnd: () => {
      const n = e.activeLoad();
      !t() || !n?.completionContext || !n.onPlaybackComplete || n.onPlaybackComplete({ cause: "NATURAL_END", ...n.completionContext });
    }
  };
}
async function lx(e) {
  const t = e.load.preference ?? e.load.preferenceSelection?.active;
  if (t && t !== e.currentPreference && e.player.setPreference)
    return e.player.setPreference(t), t;
  const n = e.load.sources, r = e.load.transition?.intent, o = n?.map(so) ?? [], i = n?.findIndex((a) => a.sourceCode === e.load.source.sourceCode) ?? -1, s = i >= 0 ? i : 0;
  if (r === "EPISODE_SWITCH" || r === "AUTO_NEXT") {
    const a = o.length && e.player.replaceSources ? await e.player.replaceSources(o, s, { rank: !0 }) : void 0;
    return e.player.remount(
      a?.url || e.load.source.url,
      { resume: !0 }
    ), t;
  }
  return o.length && e.player.replaceSources && e.player.replaceSources(o, s, { rank: !1 }), o.length && e.player.selectSource && i >= 0 && e.player.selectSource(i) || e.player.remount(e.load.source.url), t;
}
const pa = /* @__PURE__ */ new WeakMap();
function ux(e, t = "") {
  if (!e || typeof e != "object") return [];
  const n = e.consume(Ja)?.();
  let r = pa.get(e);
  (!r || r.source !== t) && (r = { source: t, events: /* @__PURE__ */ new Set() }, pa.set(e, r));
  for (const o of n?.detector?.state?.events ?? []) r.events.add(o);
  return [...r.events].flatMap((o) => {
    const i = o.rule;
    return o.undone || !i || !Number.isFinite(i.start) || !Number.isFinite(i.end) || i.start < 0 || i.end <= i.start ? [] : [{
      start: i.start,
      end: i.end,
      active: o.live === !0,
      kind: i.marquee ? "marquee" : i.subtitle ? "subtitle" : "overlay"
    }];
  });
}
function dx(e) {
  try {
    const t = e?.();
    return t ? {
      controls: !1,
      enabled: t.enabled,
      detect: t.mode === "SMART",
      effect: t.effect,
      sharedRules: t.sharedRules
    } : {};
  } catch {
    return {};
  }
}
const fx = Object.freeze({
  readiness: "STAGED",
  lineSwitch: "IN_PLACE",
  qualitySwitch: "IN_PLACE",
  episodeSwitch: "IN_PLACE",
  cancellableLoad: !1
});
var hx = { id: "emp" };
const ma = Re("player");
class px {
  #e = new hE();
  #n = new tx((t) => {
    this.options.onDegraded?.(At(this.options.labels).danmakuUnavailable, t);
  });
  key;
  transitionCapabilities = fx;
  #t = null;
  #i = null;
  #a = null;
  #c = null;
  #l = null;
  #d = null;
  #f = null;
  #r = null;
  #u;
  #h = new sx();
  #s = 0;
  #o = 0;
  /** 整机重建/销毁才递增；原地切集不得作废首播探测与 ended。 */
  #p = 0;
  /** 显式字段：单测跑源码，构造函数参数属性要代码生成。 */
  options;
  lifecycle;
  constructor(t, n, r) {
    this.options = t, this.key = n, this.lifecycle = r;
  }
  load(t) {
    const n = ++this.#o, r = ++this.#s;
    this.#m();
    const o = t.transition ? this.#h.begin(t.transition, t.onTransition) : null;
    this.#f = o, o?.emit("ENGINE_LOADING");
    const i = this.#i, s = (async () => {
      await i?.catch(() => {
      }), !(r !== this.#s || n !== this.#o) && await this.#b(t, o, n, r);
    })();
    return this.#i = s, s;
  }
  #v(t) {
    if (!this.#t || !this.#a || this.#a.container !== t.surface.container) return !1;
    const n = t.transition?.intent;
    return n === "AUTO_NEXT" || n === "EPISODE_SWITCH" || n === "LINE_SWITCH" || n === "QUALITY_SWITCH" || n === "FAILOVER";
  }
  async #w(t, n, r, o) {
    const i = this.#t;
    if (!i) {
      await this.#g(t, n, r, o);
      return;
    }
    this.#r = t, this.#e.update(i.art, t.thumbnails), this.#n.update(i.art, t.danmaku);
    const s = At(this.options.labels);
    i.setOverlaysUrl?.(Rs(t));
    try {
      this.#l?.destroy();
      const a = this.#c ?? Js(t.onMediaFacts);
      a.retarget(t.onMediaFacts);
      const c = Qs(), l = this.#d ?? js();
      this.#c = a, this.#l = c, this.#d = l, l.attach(i.shieldControl), c.attach(i.mediaControl);
      try {
        const u = t.shieldSelection?.();
        u && l.configure({
          enabled: u.enabled,
          mode: u.mode,
          effect: u.effect,
          sharedRules: u.sharedRules
        });
      } catch {
      }
      if (a.attach(
        Zs(i.art, this.options.artOptions, t, c, s)
      ), n?.emit("STREAM_ATTACHED"), this.#u = await lx({
        ...this.#u ? { currentPreference: this.#u } : {},
        load: t,
        player: i
      }) ?? this.#u, t.playbackMemoryId && i.art?.storage && (i.art.storage.name = ma), o !== this.#s || r !== this.#o || (await rx(
        i.art?.video,
        n,
        () => o === this.#s && r === this.#o
      ), o !== this.#s || r !== this.#o)) return;
      n?.emit("ENHANCEMENTS_READY");
    } catch (a) {
      if (o !== this.#s || r !== this.#o) throw a;
      const c = ha(a, s.playerAssemblyFailed);
      throw n?.emit("FAILED"), t.onFatalError(c), a;
    }
  }
  async #b(t, n, r, o) {
    if (o === this.#s && r === this.#o && (await this.lifecycle.activate(this), !(o !== this.#s || r !== this.#o))) {
      if (this.#v(t)) {
        await this.#w(t, n, r, o);
        return;
      }
      await this.#y(n), !(o !== this.#s || r !== this.#o) && await this.#g(t, n, r, o);
    }
  }
  async #g(t, n, r, o) {
    const { container: i, media: s } = t.surface;
    i.hidden = !1, s.hidden = !0, this.#r = t;
    const a = ++this.#p;
    let c = !1;
    const l = Js(t.onMediaFacts), u = Qs(), d = js(), h = At(this.options.labels), p = (g) => {
      c || r !== this.#o || o !== this.#s || (c = !0, n?.emit("FAILED"), l.destroy(), u.destroy(), this.#r?.onFatalError(g));
    }, m = l.receive;
    try {
      const g = t.preference ?? t.preferenceSelection?.active, y = Rs(t), w = await K1(i, {
        ...y ? { overlaysUrl: y } : {},
        p2pOptions: () => ({
          config: this.#r?.p2p,
          rules: this.#r?.p2pRules,
          ...this.#r?.onP2PStats ? { onP2PStats: this.#r.onP2PStats } : {}
        }),
        sources: (t.sources?.length ? t.sources : [t.source]).map(so),
        ...g ? { preference: g } : {},
        ...t.sessionId ? { sessionId: t.sessionId } : {},
        ...this.options.runtime ? { runtime: this.options.runtime } : {},
        ...this.options.artplayer ? { artplayer: this.options.artplayer } : {},
        ...t.playbackMemoryId ? { storageName: ma } : {},
        artOptions: oE(
          this.options.artOptions,
          t,
          d,
          this.options.features?.shield !== !1,
          u,
          h
        ),
        ...this.options.apiBase ? { apiBase: this.options.apiBase } : {},
        ...this.options.assetBase ? { assetBase: this.options.assetBase } : {},
        ...this.options.features ? { features: this.options.features } : {},
        shieldOptions: {
          ...this.options.shieldOptions ?? {},
          ...dx(t.shieldSelection)
        },
        ...t.shieldDiagnostics ? { shieldDiagnostics: t.shieldDiagnostics } : {},
        on: cx({
          activeLoad: () => this.#r,
          fatal: p,
          generation: o,
          isCurrent: () => a === this.#p,
          labels: h,
          mediaFacts: m,
          ...this.options.onDegraded ? { onDegraded: this.options.onDegraded } : {},
          ownershipEpoch: r,
          transition: n
        })
      });
      if (o !== this.#s || r !== this.#o) {
        l.destroy(), u.destroy(), d.destroy(), await w.destroy().catch(() => {
        }), i.replaceChildren(), i.hidden = !0, s.hidden = !1;
        return;
      }
      this.#t = w, this.#e.update(w.art, t.thumbnails), this.#n.update(w.art, t.danmaku), iE(w.art), Wb(w.art), this.#u = t.preference ?? t.preferenceSelection?.active, this.#a = t.surface, n?.emit("STREAM_ATTACHED"), n?.emit("METADATA_READY"), n?.emit("CAN_PLAY"), this.#c = l, this.#l = u, this.#d = d, d.attach(w.shieldControl), u.attach(w.mediaControl);
      try {
        l.attach(
          Zs(w.art, this.options.artOptions, t, u, h)
        );
      } catch (v) {
        this.options.onDegraded?.(h.mediaControlsFailed, v);
      }
    } catch (g) {
      throw l.destroy(), u.destroy(), d.destroy(), o !== this.#s || r !== this.#o || p(ha(g, h.playerAssemblyFailed)), g;
    }
  }
  mediaElement() {
    return this.#t?.art?.video;
  }
  retryLines(t) {
    return this.#t?.retryLines(t) ?? Promise.resolve(!1);
  }
  selectSource(t) {
    return this.#t?.selectSource(t) ?? !1;
  }
  async extendSources(t, n, r) {
    const o = this.#t, i = this.#o;
    if (!o) return;
    this.#r && (this.#r.sources = t);
    const s = this.#r?.source.url, a = await o.replaceSources(t.map(so), n, { rank: r?.rank === !0 });
    r?.rank && a && a.url !== s && i === this.#o && o.remount(a.url);
  }
  updateThumbnails(t) {
    !this.#t || !this.#r || (t ? this.#r.thumbnails = t : delete this.#r.thumbnails, this.#e.update(this.#t.art, t));
  }
  setPreference(t) {
    return this.#u = t, this.#t?.setPreference(t) ?? !1;
  }
  destroy() {
    this.#o++, this.#s++, this.#m(), this.lifecycle.deactivate(this).catch((t) => {
      this.options.onDegraded?.(
        At(this.options.labels).previousPlayerTeardownFailed,
        t
      );
    });
  }
  async teardown() {
    const t = this.#i;
    t && await t.catch(() => {
    }), await this.#y();
  }
  shieldObservations() {
    return ux(this.#t?.kernel, this.#r?.source.url);
  }
  #m() {
    this.#f?.emit("CANCELLED"), this.#f = null;
  }
  async #y(t) {
    this.#f !== t && this.#m(), this.#p += 1, this.#r = null, this.#e.destroy(), this.#n.destroy(), this.#c?.destroy(), this.#c = null, this.#l?.destroy(), this.#l = null, this.#d?.destroy(), this.#d = null;
    const n = this.#t, r = this.#a;
    this.#t = null, this.#a = null, await n?.destroy().catch((o) => {
      this.options.onDegraded?.(
        At(this.options.labels).playerFacadeTeardownFailed,
        o
      );
    }), r && (r.container.replaceChildren(), r.container.hidden = !0, r.media.hidden = !1);
  }
}
function mx(e = {}) {
  const t = hx.id + "-player", n = new sE();
  return {
    key: t,
    priority: e.priority ?? 300,
    create: () => new px(e, t, n),
    supports: (r, o) => r.targetKind === "HLS_MANIFEST" && !!r.url
  };
}
Bb(mx);
export {
  wx as bootShare,
  mx as createEmpPlayerProvider,
  uE as createVttThumbnails,
  vx as nextPlayableIndex,
  aE as parseThumbnailVtt,
  pr as playableShareSources,
  yx as resolveM3U8,
  Vs as resolveShareUnitPath,
  Gb as shareUnitPath,
  cE as thumbnailAt,
  bx as thumbnailTimelineMatches,
  ax as toPlaybackError,
  so as toSource,
  ha as unknownPlaybackError
};
//# sourceMappingURL=index.js.map
