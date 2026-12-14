(function() {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) n(r);
  new MutationObserver((r) => {
    for (const s of r) if (s.type === "childList") for (const o of s.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && n(o);
  }).observe(document, { childList: true, subtree: true });
  function t(r) {
    const s = {};
    return r.integrity && (s.integrity = r.integrity), r.referrerPolicy && (s.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? s.credentials = "include" : r.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s;
  }
  function n(r) {
    if (r.ep) return;
    r.ep = true;
    const s = t(r);
    fetch(r.href, s);
  }
})();
const vn = [["living", "dining", "kitchen", "bedroom", "hall", "bath", "craft", "hall", "living", "kitchen", "dining"], ["office", "landing", "bath", "wc", "office"]], th = [...new Set(vn.flat())];
function nn(i) {
  const e = i.current || {};
  return { ...i, now: e, openKitchen: !e.kitchen && i.openKitchen, partition: !e.living && i.partition, tile: e.kitchen ? "existing" : i.tile, bathUp: !e.bath && i.bathUp !== false, art: e.living ? null : i.art };
}
function nh(i, e, t) {
  return t === "1-plant-overloop" ? "landing" : t === "0-plant-salon" || t === "0-plant-raam" ? "living" : e === 1 ? ["waskast", "fauteuil", "leeslamp", "boekenkast"].includes(i) ? "landing" : "office" : /^(bed|kledingkast|ladekast|kaptafel|krukje|slaapplanken)/.test(i) ? "bedroom" : /^(haak|garen)/.test(i) ? "craft" : /^(buffetkast|eettafel|domaso|leesfauteuil|leeslamp|plant|pendant)/.test(i) ? "dining" : i === "schoenenbank" ? "hall" : i === "hoge" ? "kitchen" : "living";
}
function ih(i, e) {
  return i === 1 ? /^(stelling berging|opbergdoos)/.test(e) ? "storage" : /^(tapijt|kunst logeerbed|bureau |kantoor accentwand)/.test(e) ? "design-office" : /^(wc verf|print wc|wc tegels)/.test(e) ? "design-wc" : "" : /^(bad |handdoek |douche|regendouche|plantje badkamer|radiator 15)/.test(e) ? "oldBath" : /^(haak|garen)/.test(e) ? "design-craft" : /^(eigenprent|portret|vakkenwand (boek|vaasje|klok|wijzer|uur))/.test(e) ? "design-living" : /^(halspiegel|kapstokjas|kapstok|loper|lambrisering|wandlamp hal|print hal)/.test(e) ? "design-hall" : /^(slaapkamer achterwand|slaapkamer zachte wand|print boven bed|kleed slaapkamer|slaapplanken)/.test(e) ? "design-bedroom" : /^keuken voeg/.test(e) ? "design-kitchen" : "";
}
const la = "180", Oi = { ROTATE: 0, DOLLY: 1, PAN: 2 }, Ii = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, rh = 0, Fa = 1, sh = 2, Ql = 1, ec = 2, Pn = 3, Xn = 0, Xt = 1, Wt = 2, Vn = 0, ki = 1, Oa = 2, ka = 3, Ba = 4, oh = 5, si = 100, ah = 101, lh = 102, ch = 103, hh = 104, uh = 200, fh = 201, dh = 202, ph = 203, po = 204, mo = 205, mh = 206, gh = 207, _h = 208, vh = 209, xh = 210, Mh = 211, Sh = 212, yh = 213, Eh = 214, go = 0, _o = 1, vo = 2, Hi = 3, xo = 4, Mo = 5, So = 6, yo = 7, tc = 0, bh = 1, Th = 2, Gn = 0, wh = 1, Ah = 2, Rh = 3, Ch = 4, Ph = 5, Dh = 6, Lh = 7, nc = 300, Vi = 301, Gi = 302, Eo = 303, bo = 304, _s = 306, Wi = 1e3, ai = 1001, To = 1002, hn = 1003, Uh = 1004, Rr = 1005, mn = 1006, Ps = 1007, li = 1008, Mn = 1009, ic = 1010, rc = 1011, dr = 1012, ca = 1013, ci = 1014, Ln = 1015, Tr = 1016, ha = 1017, ua = 1018, pr = 1020, sc = 35902, oc = 35899, ac = 1021, lc = 1022, ln = 1023, mr = 1026, gr = 1027, cc = 1028, fa = 1029, hc = 1030, da = 1031, pa = 1033, ns = 33776, is = 33777, rs = 33778, ss = 33779, wo = 35840, Ao = 35841, Ro = 35842, Co = 35843, Po = 36196, Do = 37492, Lo = 37496, Uo = 37808, Io = 37809, No = 37810, Fo = 37811, Oo = 37812, ko = 37813, Bo = 37814, zo = 37815, Ho = 37816, Vo = 37817, Go = 37818, Wo = 37819, Xo = 37820, jo = 37821, qo = 36492, Yo = 36494, Ko = 36495, Zo = 36283, Jo = 36284, $o = 36285, Qo = 36286, Ih = 3200, Nh = 3201, uc = 0, Fh = 1, Hn = "", Ct = "srgb", Xi = "srgb-linear", cs = "linear", st = "srgb", vi = 7680, za = 519, Oh = 512, kh = 513, Bh = 514, fc = 515, zh = 516, Hh = 517, Vh = 518, Gh = 519, Ha = 35044, Va = "300 es", gn = 2e3, hs = 2001;
class di {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    const n = this._listeners;
    return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    const n = this._listeners;
    if (n === void 0) return;
    const r = n[e];
    if (r !== void 0) {
      const s = r.indexOf(t);
      s !== -1 && r.splice(s, 1);
    }
  }
  dispatchEvent(e) {
    const t = this._listeners;
    if (t === void 0) return;
    const n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      const r = n.slice(0);
      for (let s = 0, o = r.length; s < o; s++) r[s].call(this, e);
      e.target = null;
    }
  }
}
const Pt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
let Ga = 1234567;
const ar = Math.PI / 180, _r = 180 / Math.PI;
function pi() {
  const i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Pt[i & 255] + Pt[i >> 8 & 255] + Pt[i >> 16 & 255] + Pt[i >> 24 & 255] + "-" + Pt[e & 255] + Pt[e >> 8 & 255] + "-" + Pt[e >> 16 & 15 | 64] + Pt[e >> 24 & 255] + "-" + Pt[t & 63 | 128] + Pt[t >> 8 & 255] + "-" + Pt[t >> 16 & 255] + Pt[t >> 24 & 255] + Pt[n & 255] + Pt[n >> 8 & 255] + Pt[n >> 16 & 255] + Pt[n >> 24 & 255]).toLowerCase();
}
function Ke(i, e, t) {
  return Math.max(e, Math.min(t, i));
}
function ma(i, e) {
  return (i % e + e) % e;
}
function Wh(i, e, t, n, r) {
  return n + (i - e) * (r - n) / (t - e);
}
function Xh(i, e, t) {
  return i !== e ? (t - i) / (e - i) : 0;
}
function lr(i, e, t) {
  return (1 - t) * i + t * e;
}
function jh(i, e, t, n) {
  return lr(i, e, 1 - Math.exp(-t * n));
}
function qh(i, e = 1) {
  return e - Math.abs(ma(i, e * 2) - e);
}
function Yh(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
}
function Kh(i, e, t) {
  return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
}
function Zh(i, e) {
  return i + Math.floor(Math.random() * (e - i + 1));
}
function Jh(i, e) {
  return i + Math.random() * (e - i);
}
function $h(i) {
  return i * (0.5 - Math.random());
}
function Qh(i) {
  i !== void 0 && (Ga = i);
  let e = Ga += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function eu(i) {
  return i * ar;
}
function tu(i) {
  return i * _r;
}
function nu(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function iu(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function ru(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function su(i, e, t, n, r) {
  const s = Math.cos, o = Math.sin, a = s(t / 2), l = o(t / 2), c = s((e + n) / 2), h = o((e + n) / 2), u = s((e - n) / 2), d = o((e - n) / 2), f = s((n - e) / 2), g = o((n - e) / 2);
  switch (r) {
    case "XYX":
      i.set(a * h, l * u, l * d, a * c);
      break;
    case "YZY":
      i.set(l * d, a * h, l * u, a * c);
      break;
    case "ZXZ":
      i.set(l * u, l * d, a * h, a * c);
      break;
    case "XZX":
      i.set(a * h, l * g, l * f, a * c);
      break;
    case "YXY":
      i.set(l * f, a * h, l * g, a * c);
      break;
    case "ZYZ":
      i.set(l * g, l * f, a * h, a * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + r);
  }
}
function Ui(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function kt(i, e) {
  switch (e.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const ea = { DEG2RAD: ar, RAD2DEG: _r, generateUUID: pi, clamp: Ke, euclideanModulo: ma, mapLinear: Wh, inverseLerp: Xh, lerp: lr, damp: jh, pingpong: qh, smoothstep: Yh, smootherstep: Kh, randInt: Zh, randFloat: Jh, randFloatSpread: $h, seededRandom: Qh, degToRad: eu, radToDeg: tu, isPowerOfTwo: nu, ceilPowerOfTwo: iu, floorPowerOfTwo: ru, setQuaternionFromProperEuler: su, normalize: kt, denormalize: Ui };
class pe {
  constructor(e = 0, t = 0) {
    pe.prototype.isVector2 = true, this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Ke(this.x, e.x, t.x), this.y = Ke(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Ke(this.x, e, t), this.y = Ke(this.y, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ke(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Ke(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = this.x - e.x, o = this.y - e.y;
    return this.x = s * n - o * r + e.x, this.y = s * r + o * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class hi {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = r;
  }
  static slerpFlat(e, t, n, r, s, o, a) {
    let l = n[r + 0], c = n[r + 1], h = n[r + 2], u = n[r + 3];
    const d = s[o + 0], f = s[o + 1], g = s[o + 2], _ = s[o + 3];
    if (a === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
      return;
    }
    if (a === 1) {
      e[t + 0] = d, e[t + 1] = f, e[t + 2] = g, e[t + 3] = _;
      return;
    }
    if (u !== _ || l !== d || c !== f || h !== g) {
      let m = 1 - a;
      const p = l * d + c * f + h * g + u * _, T = p >= 0 ? 1 : -1, E = 1 - p * p;
      if (E > Number.EPSILON) {
        const C = Math.sqrt(E), R = Math.atan2(C, p * T);
        m = Math.sin(m * R) / C, a = Math.sin(a * R) / C;
      }
      const S = a * T;
      if (l = l * m + d * S, c = c * m + f * S, h = h * m + g * S, u = u * m + _ * S, m === 1 - a) {
        const C = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= C, c *= C, h *= C, u *= C;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = u;
  }
  static multiplyQuaternionsFlat(e, t, n, r, s, o) {
    const a = n[r], l = n[r + 1], c = n[r + 2], h = n[r + 3], u = s[o], d = s[o + 1], f = s[o + 2], g = s[o + 3];
    return e[t] = a * g + h * u + l * f - c * d, e[t + 1] = l * g + h * d + c * u - a * f, e[t + 2] = c * g + h * f + a * d - l * u, e[t + 3] = h * g - a * u - l * d - c * f, e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, n, r) {
    return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    const n = e._x, r = e._y, s = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(r / 2), u = a(s / 2), d = l(n / 2), f = l(r / 2), g = l(s / 2);
    switch (o) {
      case "XYZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u + d * f * g;
        break;
      case "YZX":
        this._x = d * h * u + c * f * g, this._y = c * f * u + d * h * g, this._z = c * h * g - d * f * u, this._w = c * h * u - d * f * g;
        break;
      case "XZY":
        this._x = d * h * u - c * f * g, this._y = c * f * u - d * h * g, this._z = c * h * g + d * f * u, this._w = c * h * u + d * f * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    const n = t / 2, r = Math.sin(n);
    return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    const t = e.elements, n = t[0], r = t[4], s = t[8], o = t[1], a = t[5], l = t[9], c = t[2], h = t[6], u = t[10], d = n + a + u;
    if (d > 0) {
      const f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (s - c) * f, this._z = (o - r) * f;
    } else if (n > a && n > u) {
      const f = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (r + o) / f, this._z = (s + c) / f;
    } else if (a > u) {
      const f = 2 * Math.sqrt(1 + a - n - u);
      this._w = (s - c) / f, this._x = (r + o) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - r) / f, this._x = (s + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Ke(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    const n = this.angleTo(e);
    if (n === 0) return this;
    const r = Math.min(1, t / n);
    return this.slerp(e, r), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    const n = e._x, r = e._y, s = e._z, o = e._w, a = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + o * a + r * c - s * l, this._y = r * h + o * l + s * a - n * c, this._z = s * h + o * c + n * l - r * a, this._w = o * h - n * a - r * l - s * c, this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    const n = this._x, r = this._y, s = this._z, o = this._w;
    let a = o * e._w + n * e._x + r * e._y + s * e._z;
    if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1) return this._w = o, this._x = n, this._y = r, this._z = s, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const f = 1 - t;
      return this._w = f * o + t * this._w, this._x = f * n + t * this._x, this._y = f * r + t * this._y, this._z = f * s + t * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - t) * h) / c, d = Math.sin(t * h) / c;
    return this._w = o * u + this._w * d, this._x = n * u + this._x * d, this._y = r * u + this._y * d, this._z = s * u + this._z * d, this._onChangeCallback(), this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), s = Math.sqrt(n);
    return this.set(r * Math.sin(e), r * Math.cos(e), s * Math.sin(t), s * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class N {
  constructor(e = 0, t = 0, n = 0) {
    N.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(Wa.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(Wa.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6] * r, this.y = s[1] * t + s[4] * n + s[7] * r, this.z = s[2] * t + s[5] * n + s[8] * r, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements, o = 1 / (s[3] * t + s[7] * n + s[11] * r + s[15]);
    return this.x = (s[0] * t + s[4] * n + s[8] * r + s[12]) * o, this.y = (s[1] * t + s[5] * n + s[9] * r + s[13]) * o, this.z = (s[2] * t + s[6] * n + s[10] * r + s[14]) * o, this;
  }
  applyQuaternion(e) {
    const t = this.x, n = this.y, r = this.z, s = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * r - a * n), h = 2 * (a * t - s * r), u = 2 * (s * n - o * t);
    return this.x = t + l * c + o * u - a * h, this.y = n + l * h + a * c - s * u, this.z = r + l * u + s * h - o * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    const t = this.x, n = this.y, r = this.z, s = e.elements;
    return this.x = s[0] * t + s[4] * n + s[8] * r, this.y = s[1] * t + s[5] * n + s[9] * r, this.z = s[2] * t + s[6] * n + s[10] * r, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Ke(this.x, e.x, t.x), this.y = Ke(this.y, e.y, t.y), this.z = Ke(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Ke(this.x, e, t), this.y = Ke(this.y, e, t), this.z = Ke(this.z, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ke(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    const n = e.x, r = e.y, s = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = r * l - s * a, this.y = s * o - n * l, this.z = n * a - r * o, this;
  }
  projectOnVector(e) {
    const t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    const n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return Ds.copy(this).projectOnVector(e), this.sub(Ds);
  }
  reflect(e) {
    return this.sub(Ds.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    const t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    const n = this.dot(e) / t;
    return Math.acos(Ke(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    const t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
    return t * t + n * n + r * r;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    const r = Math.sin(t) * e;
    return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    const t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = r, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const Ds = new N(), Wa = new hi();
class We {
  constructor(e, t, n, r, s, o, a, l, c) {
    We.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, r, s, o, a, l, c);
  }
  set(e, t, n, r, s, o, a, l, c) {
    const h = this.elements;
    return h[0] = e, h[1] = r, h[2] = a, h[3] = t, h[4] = s, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    const t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], g = n[8], _ = r[0], m = r[3], p = r[6], T = r[1], E = r[4], S = r[7], C = r[2], R = r[5], A = r[8];
    return s[0] = o * _ + a * T + l * C, s[3] = o * m + a * E + l * R, s[6] = o * p + a * S + l * A, s[1] = c * _ + h * T + u * C, s[4] = c * m + h * E + u * R, s[7] = c * p + h * S + u * A, s[2] = d * _ + f * T + g * C, s[5] = d * m + f * E + g * R, s[8] = d * p + f * S + g * A, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8];
    return t * o * h - t * a * c - n * s * h + n * a * l + r * s * c - r * o * l;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], u = h * o - a * c, d = a * l - h * s, f = c * s - o * l, g = t * u + n * d + r * f;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const _ = 1 / g;
    return e[0] = u * _, e[1] = (r * c - h * n) * _, e[2] = (a * n - r * o) * _, e[3] = d * _, e[4] = (h * t - r * l) * _, e[5] = (r * s - a * t) * _, e[6] = f * _, e[7] = (n * l - c * t) * _, e[8] = (o * t - n * s) * _, this;
  }
  transpose() {
    let e;
    const t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    const t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, n, r, s, o, a) {
    const l = Math.cos(s), c = Math.sin(s);
    return this.set(n * l, n * c, -n * (l * o + c * a) + o + e, -r * c, r * l, -r * (-c * o + l * a) + a + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return this.premultiply(Ls.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(Ls.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(Ls.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 9; r++) if (t[r] !== n[r]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Ls = new We();
function dc(i) {
  for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return true;
  return false;
}
function vr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function ou() {
  const i = vr("canvas");
  return i.style.display = "block", i;
}
const Xa = {};
function xr(i) {
  i in Xa || (Xa[i] = true, console.warn(i));
}
function au(i, e, t) {
  return new Promise(function(n, r) {
    function s() {
      switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          r();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(s, t);
          break;
        default:
          n();
      }
    }
    setTimeout(s, t);
  });
}
const ja = new We().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), qa = new We().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function lu() {
  const i = { enabled: true, workingColorSpace: Xi, spaces: {}, convert: function(r, s, o) {
    return this.enabled === false || s === o || !s || !o || (this.spaces[s].transfer === st && (r.r = Un(r.r), r.g = Un(r.g), r.b = Un(r.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === st && (r.r = Bi(r.r), r.g = Bi(r.g), r.b = Bi(r.b))), r;
  }, workingToColorSpace: function(r, s) {
    return this.convert(r, this.workingColorSpace, s);
  }, colorSpaceToWorking: function(r, s) {
    return this.convert(r, s, this.workingColorSpace);
  }, getPrimaries: function(r) {
    return this.spaces[r].primaries;
  }, getTransfer: function(r) {
    return r === Hn ? cs : this.spaces[r].transfer;
  }, getToneMappingMode: function(r) {
    return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
    return r.fromArray(this.spaces[s].luminanceCoefficients);
  }, define: function(r) {
    Object.assign(this.spaces, r);
  }, _getMatrix: function(r, s, o) {
    return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
  }, _getDrawingBufferColorSpace: function(r) {
    return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(r = this.workingColorSpace) {
    return this.spaces[r].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(r, s) {
    return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i.workingToColorSpace(r, s);
  }, toWorkingColorSpace: function(r, s) {
    return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i.colorSpaceToWorking(r, s);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i.define({ [Xi]: { primaries: e, whitePoint: n, transfer: cs, toXYZ: ja, fromXYZ: qa, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: Ct }, outputColorSpaceConfig: { drawingBufferColorSpace: Ct } }, [Ct]: { primaries: e, whitePoint: n, transfer: st, toXYZ: ja, fromXYZ: qa, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Ct } } }), i;
}
const tt = lu();
function Un(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Bi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let xi;
class cu {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      xi === void 0 && (xi = vr("canvas")), xi.width = e.width, xi.height = e.height;
      const r = xi.getContext("2d");
      e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = xi;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
      const t = vr("canvas");
      t.width = e.width, t.height = e.height;
      const n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      const r = n.getImageData(0, 0, e.width, e.height), s = r.data;
      for (let o = 0; o < s.length; o++) s[o] = Un(s[o] / 255) * 255;
      return n.putImageData(r, 0, 0), t;
    } else if (e.data) {
      const t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Un(t[n] / 255) * 255) : t[n] = Un(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}
let hu = 0;
class ga {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: hu++ }), this.uuid = pi(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    const t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight, t.displayWidth, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    const n = { uuid: this.uuid, url: "" }, r = this.data;
    if (r !== null) {
      let s;
      if (Array.isArray(r)) {
        s = [];
        for (let o = 0, a = r.length; o < a; o++) r[o].isDataTexture ? s.push(Us(r[o].image)) : s.push(Us(r[o]));
      } else s = Us(r);
      n.url = s;
    }
    return t || (e.images[this.uuid] = n), n;
  }
}
function Us(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? cu.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let uu = 0;
const Is = new N();
class It extends di {
  constructor(e = It.DEFAULT_IMAGE, t = It.DEFAULT_MAPPING, n = ai, r = ai, s = mn, o = li, a = ln, l = Mn, c = It.DEFAULT_ANISOTROPY, h = Hn) {
    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: uu++ }), this.uuid = pi(), this.name = "", this.source = new ga(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = r, this.magFilter = s, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new pe(0, 0), this.repeat = new pe(1, 1), this.center = new pe(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new We(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Is).x;
  }
  get height() {
    return this.source.getSize(Is).y;
  }
  get depth() {
    return this.source.getSize(Is).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
  }
  setValues(e) {
    for (const t in e) {
      const n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      r && n && r.isVector2 && n.isVector2 || r && n && r.isVector3 && n.isVector3 || r && n && r.isMatrix3 && n.isMatrix3 ? r.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    const n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== nc) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Wi:
        e.x = e.x - Math.floor(e.x);
        break;
      case ai:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case To:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Wi:
        e.y = e.y - Math.floor(e.y);
        break;
      case ai:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case To:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
}
It.DEFAULT_IMAGE = null;
It.DEFAULT_MAPPING = nc;
It.DEFAULT_ANISOTROPY = 1;
class xt {
  constructor(e = 0, t = 0, n = 0, r = 1) {
    xt.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = r;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, n, r) {
    return this.x = e, this.y = t, this.z = n, this.w = r, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    const t = this.x, n = this.y, r = this.z, s = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * n + o[8] * r + o[12] * s, this.y = o[1] * t + o[5] * n + o[9] * r + o[13] * s, this.z = o[2] * t + o[6] * n + o[10] * r + o[14] * s, this.w = o[3] * t + o[7] * n + o[11] * r + o[15] * s, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    const t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, n, r, s;
    const l = e.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], g = l[9], _ = l[2], m = l[6], p = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + f + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
      t = Math.PI;
      const E = (c + 1) / 2, S = (f + 1) / 2, C = (p + 1) / 2, R = (h + d) / 4, A = (u + _) / 4, I = (g + m) / 4;
      return E > S && E > C ? E < 0.01 ? (n = 0, r = 0.707106781, s = 0.707106781) : (n = Math.sqrt(E), r = R / n, s = A / n) : S > C ? S < 0.01 ? (n = 0.707106781, r = 0, s = 0.707106781) : (r = Math.sqrt(S), n = R / r, s = I / r) : C < 0.01 ? (n = 0.707106781, r = 0.707106781, s = 0) : (s = Math.sqrt(C), n = A / s, r = I / s), this.set(n, r, s, t), this;
    }
    let T = Math.sqrt((m - g) * (m - g) + (u - _) * (u - _) + (d - h) * (d - h));
    return Math.abs(T) < 1e-3 && (T = 1), this.x = (m - g) / T, this.y = (u - _) / T, this.z = (d - h) / T, this.w = Math.acos((c + f + p - 1) / 2), this;
  }
  setFromMatrixPosition(e) {
    const t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Ke(this.x, e.x, t.x), this.y = Ke(this.y, e.y, t.y), this.z = Ke(this.z, e.z, t.z), this.w = Ke(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Ke(this.x, e, t), this.y = Ke(this.y, e, t), this.z = Ke(this.z, e, t), this.w = Ke(this.w, e, t), this;
  }
  clampLength(e, t) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Ke(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class fu extends di {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: mn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true, resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new xt(0, 0, e, t), this.scissorTest = false, this.viewport = new xt(0, 0, e, t);
    const r = { width: e, height: t, depth: n.depth }, s = new It(r);
    this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++) this.textures[a] = s.clone(), this.textures[a].isRenderTargetTexture = true, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    const t = { minFilter: mn, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let r = 0, s = this.textures.length; r < s; r++) this.textures[r].image.width = e, this.textures[r].image.height = t, this.textures[r].image.depth = n, this.textures[r].isArrayTexture = this.textures[r].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      const r = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new ga(r);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class ui extends fu {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}
class pc extends It {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = hn, this.minFilter = hn, this.wrapR = ai, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class du extends It {
  constructor(e = null, t = 1, n = 1, r = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: r }, this.magFilter = hn, this.minFilter = hn, this.wrapR = ai, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
}
class mi {
  constructor(e = new N(1 / 0, 1 / 0, 1 / 0), t = new N(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(rn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(rn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    const n = rn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    const n = e.geometry;
    if (n !== void 0) {
      const s = n.getAttribute("position");
      if (t === true && s !== void 0 && e.isInstancedMesh !== true) for (let o = 0, a = s.count; o < a; o++) e.isMesh === true ? e.getVertexPosition(o, rn) : rn.fromBufferAttribute(s, o), rn.applyMatrix4(e.matrixWorld), this.expandByPoint(rn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Cr.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Cr.copy(n.boundingBox)), Cr.applyMatrix4(e.matrixWorld), this.union(Cr);
    }
    const r = e.children;
    for (let s = 0, o = r.length; s < o; s++) this.expandByObject(r[s], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, rn), rn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter($i), Pr.subVectors(this.max, $i), Mi.subVectors(e.a, $i), Si.subVectors(e.b, $i), yi.subVectors(e.c, $i), Nn.subVectors(Si, Mi), Fn.subVectors(yi, Si), Jn.subVectors(Mi, yi);
    let t = [0, -Nn.z, Nn.y, 0, -Fn.z, Fn.y, 0, -Jn.z, Jn.y, Nn.z, 0, -Nn.x, Fn.z, 0, -Fn.x, Jn.z, 0, -Jn.x, -Nn.y, Nn.x, 0, -Fn.y, Fn.x, 0, -Jn.y, Jn.x, 0];
    return !Ns(t, Mi, Si, yi, Pr) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Ns(t, Mi, Si, yi, Pr)) ? false : (Dr.crossVectors(Nn, Fn), t = [Dr.x, Dr.y, Dr.z], Ns(t, Mi, Si, yi, Pr));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, rn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(rn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (bn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), bn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), bn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), bn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), bn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), bn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), bn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), bn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(bn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}
const bn = [new N(), new N(), new N(), new N(), new N(), new N(), new N(), new N()], rn = new N(), Cr = new mi(), Mi = new N(), Si = new N(), yi = new N(), Nn = new N(), Fn = new N(), Jn = new N(), $i = new N(), Pr = new N(), Dr = new N(), $n = new N();
function Ns(i, e, t, n, r) {
  for (let s = 0, o = i.length - 3; s <= o; s += 3) {
    $n.fromArray(i, s);
    const a = r.x * Math.abs($n.x) + r.y * Math.abs($n.y) + r.z * Math.abs($n.z), l = e.dot($n), c = t.dot($n), h = n.dot($n);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return false;
  }
  return true;
}
const pu = new mi(), Qi = new N(), Fs = new N();
class vs {
  constructor(e = new N(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    const n = this.center;
    t !== void 0 ? n.copy(t) : pu.setFromPoints(e).getCenter(n);
    let r = 0;
    for (let s = 0, o = e.length; s < o; s++) r = Math.max(r, n.distanceToSquared(e[s]));
    return this.radius = Math.sqrt(r), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    const t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    const n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    Qi.subVectors(e, this.center);
    const t = Qi.lengthSq();
    if (t > this.radius * this.radius) {
      const n = Math.sqrt(t), r = (n - this.radius) * 0.5;
      this.center.addScaledVector(Qi, r / n), this.radius += r;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (Fs.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Qi.copy(e.center).add(Fs)), this.expandByPoint(Qi.copy(e.center).sub(Fs))), this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}
const Tn = new N(), Os = new N(), Lr = new N(), On = new N(), ks = new N(), Ur = new N(), Bs = new N();
class xs {
  constructor(e = new N(), t = new N(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Tn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    const n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    const t = Tn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Tn.copy(this.origin).addScaledVector(this.direction, t), Tn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, r) {
    Os.copy(e).add(t).multiplyScalar(0.5), Lr.copy(t).sub(e).normalize(), On.copy(this.origin).sub(Os);
    const s = e.distanceTo(t) * 0.5, o = -this.direction.dot(Lr), a = On.dot(this.direction), l = -On.dot(Lr), c = On.lengthSq(), h = Math.abs(1 - o * o);
    let u, d, f, g;
    if (h > 0) if (u = o * l - a, d = o * a - l, g = s * h, u >= 0) if (d >= -g) if (d <= g) {
      const _ = 1 / h;
      u *= _, d *= _, f = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c;
    } else d = s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
    else d = -s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
    else d <= -g ? (u = Math.max(0, -(-o * s + a)), d = u > 0 ? -s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c) : d <= g ? (u = 0, d = Math.min(Math.max(-s, -l), s), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(o * s + a)), d = u > 0 ? s : Math.min(Math.max(-s, -l), s), f = -u * u + d * (d + 2 * l) + c);
    else d = o > 0 ? -s : s, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), r && r.copy(Os).addScaledVector(Lr, d), f;
  }
  intersectSphere(e, t) {
    Tn.subVectors(e.center, this.origin);
    const n = Tn.dot(this.direction), r = Tn.dot(Tn) - n * n, s = e.radius * e.radius;
    if (r > s) return null;
    const o = Math.sqrt(s - r), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    const t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    const n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    const t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, r, s, o, a, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), h >= 0 ? (s = (e.min.y - d.y) * h, o = (e.max.y - d.y) * h) : (s = (e.max.y - d.y) * h, o = (e.min.y - d.y) * h), n > o || s > r || ((s > n || isNaN(n)) && (n = s), (o < r || isNaN(r)) && (r = o), u >= 0 ? (a = (e.min.z - d.z) * u, l = (e.max.z - d.z) * u) : (a = (e.max.z - d.z) * u, l = (e.min.z - d.z) * u), n > l || a > r) || ((a > n || n !== n) && (n = a), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(n >= 0 ? n : r, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Tn) !== null;
  }
  intersectTriangle(e, t, n, r, s) {
    ks.subVectors(t, e), Ur.subVectors(n, e), Bs.crossVectors(ks, Ur);
    let o = this.direction.dot(Bs), a;
    if (o > 0) {
      if (r) return null;
      a = 1;
    } else if (o < 0) a = -1, o = -o;
    else return null;
    On.subVectors(this.origin, e);
    const l = a * this.direction.dot(Ur.crossVectors(On, Ur));
    if (l < 0) return null;
    const c = a * this.direction.dot(ks.cross(On));
    if (c < 0 || l + c > o) return null;
    const h = -a * On.dot(Bs);
    return h < 0 ? null : this.at(h / o, s);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ut {
  constructor(e, t, n, r, s, o, a, l, c, h, u, d, f, g, _, m) {
    ut.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, r, s, o, a, l, c, h, u, d, f, g, _, m);
  }
  set(e, t, n, r, s, o, a, l, c, h, u, d, f, g, _, m) {
    const p = this.elements;
    return p[0] = e, p[4] = t, p[8] = n, p[12] = r, p[1] = s, p[5] = o, p[9] = a, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = g, p[11] = _, p[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new ut().fromArray(this.elements);
  }
  copy(e) {
    const t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    const t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    const t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(e, t, n) {
    return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    const t = this.elements, n = e.elements, r = 1 / Ei.setFromMatrixColumn(e, 0).length(), s = 1 / Ei.setFromMatrixColumn(e, 1).length(), o = 1 / Ei.setFromMatrixColumn(e, 2).length();
    return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * s, t[5] = n[5] * s, t[6] = n[6] * s, t[7] = 0, t[8] = n[8] * o, t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(r), c = Math.sin(r), h = Math.cos(s), u = Math.sin(s);
    if (e.order === "XYZ") {
      const d = o * h, f = o * u, g = a * h, _ = a * u;
      t[0] = l * h, t[4] = -l * u, t[8] = c, t[1] = f + g * c, t[5] = d - _ * c, t[9] = -a * l, t[2] = _ - d * c, t[6] = g + f * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      const d = l * h, f = l * u, g = c * h, _ = c * u;
      t[0] = d + _ * a, t[4] = g * a - f, t[8] = o * c, t[1] = o * u, t[5] = o * h, t[9] = -a, t[2] = f * a - g, t[6] = _ + d * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      const d = l * h, f = l * u, g = c * h, _ = c * u;
      t[0] = d - _ * a, t[4] = -o * u, t[8] = g + f * a, t[1] = f + g * a, t[5] = o * h, t[9] = _ - d * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      const d = o * h, f = o * u, g = a * h, _ = a * u;
      t[0] = l * h, t[4] = g * c - f, t[8] = d * c + _, t[1] = l * u, t[5] = _ * c + d, t[9] = f * c - g, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      const d = o * l, f = o * c, g = a * l, _ = a * c;
      t[0] = l * h, t[4] = _ - d * u, t[8] = g * u + f, t[1] = u, t[5] = o * h, t[9] = -a * h, t[2] = -c * h, t[6] = f * u + g, t[10] = d - _ * u;
    } else if (e.order === "XZY") {
      const d = o * l, f = o * c, g = a * l, _ = a * c;
      t[0] = l * h, t[4] = -u, t[8] = c * h, t[1] = d * u + _, t[5] = o * h, t[9] = f * u - g, t[2] = g * u - f, t[6] = a * h, t[10] = _ * u + d;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(mu, e, gu);
  }
  lookAt(e, t, n) {
    const r = this.elements;
    return Yt.subVectors(e, t), Yt.lengthSq() === 0 && (Yt.z = 1), Yt.normalize(), kn.crossVectors(n, Yt), kn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Yt.x += 1e-4 : Yt.z += 1e-4, Yt.normalize(), kn.crossVectors(n, Yt)), kn.normalize(), Ir.crossVectors(Yt, kn), r[0] = kn.x, r[4] = Ir.x, r[8] = Yt.x, r[1] = kn.y, r[5] = Ir.y, r[9] = Yt.y, r[2] = kn.z, r[6] = Ir.z, r[10] = Yt.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    const n = e.elements, r = t.elements, s = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], g = n[2], _ = n[6], m = n[10], p = n[14], T = n[3], E = n[7], S = n[11], C = n[15], R = r[0], A = r[4], I = r[8], v = r[12], x = r[1], w = r[5], L = r[9], U = r[13], D = r[2], H = r[6], k = r[10], q = r[14], G = r[3], te = r[7], $ = r[11], ae = r[15];
    return s[0] = o * R + a * x + l * D + c * G, s[4] = o * A + a * w + l * H + c * te, s[8] = o * I + a * L + l * k + c * $, s[12] = o * v + a * U + l * q + c * ae, s[1] = h * R + u * x + d * D + f * G, s[5] = h * A + u * w + d * H + f * te, s[9] = h * I + u * L + d * k + f * $, s[13] = h * v + u * U + d * q + f * ae, s[2] = g * R + _ * x + m * D + p * G, s[6] = g * A + _ * w + m * H + p * te, s[10] = g * I + _ * L + m * k + p * $, s[14] = g * v + _ * U + m * q + p * ae, s[3] = T * R + E * x + S * D + C * G, s[7] = T * A + E * w + S * H + C * te, s[11] = T * I + E * L + S * k + C * $, s[15] = T * v + E * U + S * q + C * ae, this;
  }
  multiplyScalar(e) {
    const t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    const e = this.elements, t = e[0], n = e[4], r = e[8], s = e[12], o = e[1], a = e[5], l = e[9], c = e[13], h = e[2], u = e[6], d = e[10], f = e[14], g = e[3], _ = e[7], m = e[11], p = e[15];
    return g * (+s * l * u - r * c * u - s * a * d + n * c * d + r * a * f - n * l * f) + _ * (+t * l * f - t * c * d + s * o * d - r * o * f + r * c * h - s * l * h) + m * (+t * c * u - t * a * f - s * o * u + n * o * f + s * a * h - n * c * h) + p * (-r * a * h - t * l * u + t * a * d + r * o * u - n * o * d + n * l * h);
  }
  transpose() {
    const e = this.elements;
    let t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    const r = this.elements;
    return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
  }
  invert() {
    const e = this.elements, t = e[0], n = e[1], r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], u = e[9], d = e[10], f = e[11], g = e[12], _ = e[13], m = e[14], p = e[15], T = u * m * c - _ * d * c + _ * l * f - a * m * f - u * l * p + a * d * p, E = g * d * c - h * m * c - g * l * f + o * m * f + h * l * p - o * d * p, S = h * _ * c - g * u * c + g * a * f - o * _ * f - h * a * p + o * u * p, C = g * u * l - h * _ * l - g * a * d + o * _ * d + h * a * m - o * u * m, R = t * T + n * E + r * S + s * C;
    if (R === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / R;
    return e[0] = T * A, e[1] = (_ * d * s - u * m * s - _ * r * f + n * m * f + u * r * p - n * d * p) * A, e[2] = (a * m * s - _ * l * s + _ * r * c - n * m * c - a * r * p + n * l * p) * A, e[3] = (u * l * s - a * d * s - u * r * c + n * d * c + a * r * f - n * l * f) * A, e[4] = E * A, e[5] = (h * m * s - g * d * s + g * r * f - t * m * f - h * r * p + t * d * p) * A, e[6] = (g * l * s - o * m * s - g * r * c + t * m * c + o * r * p - t * l * p) * A, e[7] = (o * d * s - h * l * s + h * r * c - t * d * c - o * r * f + t * l * f) * A, e[8] = S * A, e[9] = (g * u * s - h * _ * s - g * n * f + t * _ * f + h * n * p - t * u * p) * A, e[10] = (o * _ * s - g * a * s + g * n * c - t * _ * c - o * n * p + t * a * p) * A, e[11] = (h * a * s - o * u * s - h * n * c + t * u * c + o * n * f - t * a * f) * A, e[12] = C * A, e[13] = (h * _ * r - g * u * r + g * n * d - t * _ * d - h * n * m + t * u * m) * A, e[14] = (g * a * r - o * _ * r - g * n * l + t * _ * l + o * n * m - t * a * m) * A, e[15] = (o * u * r - h * a * r + h * n * l - t * u * l - o * n * d + t * a * d) * A, this;
  }
  scale(e) {
    const t = this.elements, n = e.x, r = e.y, s = e.z;
    return t[0] *= n, t[4] *= r, t[8] *= s, t[1] *= n, t[5] *= r, t[9] *= s, t[2] *= n, t[6] *= r, t[10] *= s, t[3] *= n, t[7] *= r, t[11] *= s, this;
  }
  getMaxScaleOnAxis() {
    const e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, r));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
  }
  makeRotationX(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    const t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    const n = Math.cos(t), r = Math.sin(t), s = 1 - n, o = e.x, a = e.y, l = e.z, c = s * o, h = s * a;
    return this.set(c * o + n, c * a - r * l, c * l + r * a, 0, c * a + r * l, h * a + n, h * l - r * o, 0, c * l - r * a, h * l + r * o, s * l * l + n, 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, r, s, o) {
    return this.set(1, n, s, 0, e, 1, o, 0, t, r, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    const r = this.elements, s = t._x, o = t._y, a = t._z, l = t._w, c = s + s, h = o + o, u = a + a, d = s * c, f = s * h, g = s * u, _ = o * h, m = o * u, p = a * u, T = l * c, E = l * h, S = l * u, C = n.x, R = n.y, A = n.z;
    return r[0] = (1 - (_ + p)) * C, r[1] = (f + S) * C, r[2] = (g - E) * C, r[3] = 0, r[4] = (f - S) * R, r[5] = (1 - (d + p)) * R, r[6] = (m + T) * R, r[7] = 0, r[8] = (g + E) * A, r[9] = (m - T) * A, r[10] = (1 - (d + _)) * A, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
  }
  decompose(e, t, n) {
    const r = this.elements;
    let s = Ei.set(r[0], r[1], r[2]).length();
    const o = Ei.set(r[4], r[5], r[6]).length(), a = Ei.set(r[8], r[9], r[10]).length();
    this.determinant() < 0 && (s = -s), e.x = r[12], e.y = r[13], e.z = r[14], sn.copy(this);
    const c = 1 / s, h = 1 / o, u = 1 / a;
    return sn.elements[0] *= c, sn.elements[1] *= c, sn.elements[2] *= c, sn.elements[4] *= h, sn.elements[5] *= h, sn.elements[6] *= h, sn.elements[8] *= u, sn.elements[9] *= u, sn.elements[10] *= u, t.setFromRotationMatrix(sn), n.x = s, n.y = o, n.z = a, this;
  }
  makePerspective(e, t, n, r, s, o, a = gn, l = false) {
    const c = this.elements, h = 2 * s / (t - e), u = 2 * s / (n - r), d = (t + e) / (t - e), f = (n + r) / (n - r);
    let g, _;
    if (l) g = s / (o - s), _ = o * s / (o - s);
    else if (a === gn) g = -(o + s) / (o - s), _ = -2 * o * s / (o - s);
    else if (a === hs) g = -o / (o - s), _ = -o * s / (o - s);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = u, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = _, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, r, s, o, a = gn, l = false) {
    const c = this.elements, h = 2 / (t - e), u = 2 / (n - r), d = -(t + e) / (t - e), f = -(n + r) / (n - r);
    let g, _;
    if (l) g = 1 / (o - s), _ = o / (o - s);
    else if (a === gn) g = -2 / (o - s), _ = -(o + s) / (o - s);
    else if (a === hs) g = -1 / (o - s), _ = -s / (o - s);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = u, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = g, c[14] = _, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    const t = this.elements, n = e.elements;
    for (let r = 0; r < 16; r++) if (t[r] !== n[r]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    const n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
  }
}
const Ei = new N(), sn = new ut(), mu = new N(0, 0, 0), gu = new N(1, 1, 1), kn = new N(), Ir = new N(), Yt = new N(), Ya = new ut(), Ka = new hi();
class Sn {
  constructor(e = 0, t = 0, n = 0, r = Sn.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = r;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, n, r = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = r, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    const r = e.elements, s = r[0], o = r[4], a = r[8], l = r[1], c = r[5], h = r[9], u = r[2], d = r[6], f = r[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Ke(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ke(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, s), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ke(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, s));
        break;
      case "ZYX":
        this._y = Math.asin(-Ke(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Ke(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, s)) : (this._x = 0, this._y = Math.atan2(a, f));
        break;
      case "XZY":
        this._z = Math.asin(-Ke(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, s)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return Ya.makeRotationFromQuaternion(e), this.setFromRotationMatrix(Ya, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return Ka.setFromEuler(this), this.setFromQuaternion(Ka, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
Sn.DEFAULT_ORDER = "XYZ";
class _a {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}
let _u = 0;
const Za = new N(), bi = new hi(), wn = new ut(), Nr = new N(), er = new N(), vu = new N(), xu = new hi(), Ja = new N(1, 0, 0), $a = new N(0, 1, 0), Qa = new N(0, 0, 1), el = { type: "added" }, Mu = { type: "removed" }, Ti = { type: "childadded", child: null }, zs = { type: "childremoved", child: null };
class Rt extends di {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: _u++ }), this.uuid = pi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Rt.DEFAULT_UP.clone();
    const e = new N(), t = new Sn(), n = new hi(), r = new N(1, 1, 1);
    function s() {
      n.setFromEuler(t, false);
    }
    function o() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(s), n._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: r }, modelViewMatrix: { value: new ut() }, normalMatrix: { value: new We() } }), this.matrix = new ut(), this.matrixWorld = new ut(), this.matrixAutoUpdate = Rt.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false, this.layers = new _a(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return bi.setFromAxisAngle(e, t), this.quaternion.multiply(bi), this;
  }
  rotateOnWorldAxis(e, t) {
    return bi.setFromAxisAngle(e, t), this.quaternion.premultiply(bi), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(Ja, e);
  }
  rotateY(e) {
    return this.rotateOnAxis($a, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(Qa, e);
  }
  translateOnAxis(e, t) {
    return Za.copy(e).applyQuaternion(this.quaternion), this.position.add(Za.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(Ja, e);
  }
  translateY(e) {
    return this.translateOnAxis($a, e);
  }
  translateZ(e) {
    return this.translateOnAxis(Qa, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(wn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? Nr.copy(e) : Nr.set(e, t, n);
    const r = this.parent;
    this.updateWorldMatrix(true, false), er.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? wn.lookAt(er, Nr, this.up) : wn.lookAt(Nr, er, this.up), this.quaternion.setFromRotationMatrix(wn), r && (wn.extractRotation(r.matrixWorld), bi.setFromRotationMatrix(wn), this.quaternion.premultiply(bi.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(el), Ti.child = e, this.dispatchEvent(Ti), Ti.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    const t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Mu), zs.child = e, this.dispatchEvent(zs), zs.child = null), this;
  }
  removeFromParent() {
    const e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), wn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), wn.multiply(e.parent.matrixWorld)), e.applyMatrix4(wn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(el), Ti.child = e, this.dispatchEvent(Ti), Ti.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, r = this.children.length; n < r; n++) {
      const o = this.children[n].getObjectByProperty(e, t);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    const r = this.children;
    for (let s = 0, o = r.length; s < o; s++) r[s].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(er, e, vu), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(er, xu, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    const t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    const t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    const t = this.children;
    for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    const n = this.parent;
    if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), t === true) {
      const r = this.children;
      for (let s = 0, o = r.length; s < o; s++) r[s].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    const r = {};
    r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === true && (r.castShadow = true), this.receiveShadow === true && (r.receiveShadow = true), this.visible === false && (r.visible = false), this.frustumCulled === false && (r.frustumCulled = false), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.matrixAutoUpdate === false && (r.matrixAutoUpdate = false), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map((a) => ({ ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })), r.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));
    function s(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (r.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      r.geometry = s(e.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          const u = l[c];
          s(e.shapes, u);
        }
        else s(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      const a = [];
      for (let l = 0, c = this.material.length; l < c; l++) a.push(s(e.materials, this.material[l]));
      r.material = a;
    } else r.material = s(e.materials, this.material);
    if (this.children.length > 0) {
      r.children = [];
      for (let a = 0; a < this.children.length; a++) r.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      r.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        r.animations.push(s(e.animations, l));
      }
    }
    if (t) {
      const a = o(e.geometries), l = o(e.materials), c = o(e.textures), h = o(e.images), u = o(e.shapes), d = o(e.skeletons), f = o(e.animations), g = o(e.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), g.length > 0 && (n.nodes = g);
    }
    return n.object = r, n;
    function o(a) {
      const l = [];
      for (const c in a) {
        const h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
      const r = e.children[n];
      this.add(r.clone());
    }
    return this;
  }
}
Rt.DEFAULT_UP = new N(0, 1, 0);
Rt.DEFAULT_MATRIX_AUTO_UPDATE = true;
Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
const on = new N(), An = new N(), Hs = new N(), Rn = new N(), wi = new N(), Ai = new N(), tl = new N(), Vs = new N(), Gs = new N(), Ws = new N(), Xs = new xt(), js = new xt(), qs = new xt();
class an {
  constructor(e = new N(), t = new N(), n = new N()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, r) {
    r.subVectors(n, t), on.subVectors(e, t), r.cross(on);
    const s = r.lengthSq();
    return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, r, s) {
    on.subVectors(r, t), An.subVectors(n, t), Hs.subVectors(e, t);
    const o = on.dot(on), a = on.dot(An), l = on.dot(Hs), c = An.dot(An), h = An.dot(Hs), u = o * c - a * a;
    if (u === 0) return s.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - a * h) * d, g = (o * h - a * l) * d;
    return s.set(1 - f - g, g, f);
  }
  static containsPoint(e, t, n, r) {
    return this.getBarycoord(e, t, n, r, Rn) === null ? false : Rn.x >= 0 && Rn.y >= 0 && Rn.x + Rn.y <= 1;
  }
  static getInterpolation(e, t, n, r, s, o, a, l) {
    return this.getBarycoord(e, t, n, r, Rn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, Rn.x), l.addScaledVector(o, Rn.y), l.addScaledVector(a, Rn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, r, s, o) {
    return Xs.setScalar(0), js.setScalar(0), qs.setScalar(0), Xs.fromBufferAttribute(e, t), js.fromBufferAttribute(e, n), qs.fromBufferAttribute(e, r), o.setScalar(0), o.addScaledVector(Xs, s.x), o.addScaledVector(js, s.y), o.addScaledVector(qs, s.z), o;
  }
  static isFrontFacing(e, t, n, r) {
    return on.subVectors(n, t), An.subVectors(e, t), on.cross(An).dot(r) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, r) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
  }
  setFromAttributeAndIndices(e, t, n, r) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, r), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return on.subVectors(this.c, this.b), An.subVectors(this.a, this.b), on.cross(An).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return an.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return an.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, r, s) {
    return an.getInterpolation(e, this.a, this.b, this.c, t, n, r, s);
  }
  containsPoint(e) {
    return an.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return an.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    const n = this.a, r = this.b, s = this.c;
    let o, a;
    wi.subVectors(r, n), Ai.subVectors(s, n), Vs.subVectors(e, n);
    const l = wi.dot(Vs), c = Ai.dot(Vs);
    if (l <= 0 && c <= 0) return t.copy(n);
    Gs.subVectors(e, r);
    const h = wi.dot(Gs), u = Ai.dot(Gs);
    if (h >= 0 && u <= h) return t.copy(r);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0) return o = l / (l - h), t.copy(n).addScaledVector(wi, o);
    Ws.subVectors(e, s);
    const f = wi.dot(Ws), g = Ai.dot(Ws);
    if (g >= 0 && f <= g) return t.copy(s);
    const _ = f * c - l * g;
    if (_ <= 0 && c >= 0 && g <= 0) return a = c / (c - g), t.copy(n).addScaledVector(Ai, a);
    const m = h * g - f * u;
    if (m <= 0 && u - h >= 0 && f - g >= 0) return tl.subVectors(s, r), a = (u - h) / (u - h + (f - g)), t.copy(r).addScaledVector(tl, a);
    const p = 1 / (m + _ + d);
    return o = _ * p, a = d * p, t.copy(n).addScaledVector(wi, o).addScaledVector(Ai, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}
const mc = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, Bn = { h: 0, s: 0, l: 0 }, Fr = { h: 0, s: 0, l: 0 };
function Ys(i, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
}
class Je {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      const r = e;
      r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Ct) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, tt.colorSpaceToWorking(this, t), this;
  }
  setRGB(e, t, n, r = tt.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, tt.colorSpaceToWorking(this, r), this;
  }
  setHSL(e, t, n, r = tt.workingColorSpace) {
    if (e = ma(e, 1), t = Ke(t, 0, 1), n = Ke(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      const s = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - s;
      this.r = Ys(o, s, e + 1 / 3), this.g = Ys(o, s, e), this.b = Ys(o, s, e - 1 / 3);
    }
    return tt.colorSpaceToWorking(this, r), this;
  }
  setStyle(e, t = Ct) {
    function n(s) {
      s !== void 0 && parseFloat(s) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let r;
    if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let s;
      const o = r[1], a = r[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, t);
          if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(s[4]), this.setRGB(Math.min(100, parseInt(s[1], 10)) / 100, Math.min(100, parseInt(s[2], 10)) / 100, Math.min(100, parseInt(s[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, t);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      const s = r[1], o = s.length;
      if (o === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, t);
      if (o === 6) return this.setHex(parseInt(s, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Ct) {
    const n = mc[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Un(e.r), this.g = Un(e.g), this.b = Un(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = Bi(e.r), this.g = Bi(e.g), this.b = Bi(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Ct) {
    return tt.workingToColorSpace(Dt.copy(this), e), Math.round(Ke(Dt.r * 255, 0, 255)) * 65536 + Math.round(Ke(Dt.g * 255, 0, 255)) * 256 + Math.round(Ke(Dt.b * 255, 0, 255));
  }
  getHexString(e = Ct) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = tt.workingColorSpace) {
    tt.workingToColorSpace(Dt.copy(this), t);
    const n = Dt.r, r = Dt.g, s = Dt.b, o = Math.max(n, r, s), a = Math.min(n, r, s);
    let l, c;
    const h = (a + o) / 2;
    if (a === o) l = 0, c = 0;
    else {
      const u = o - a;
      switch (c = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case n:
          l = (r - s) / u + (r < s ? 6 : 0);
          break;
        case r:
          l = (s - n) / u + 2;
          break;
        case s:
          l = (n - r) / u + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = tt.workingColorSpace) {
    return tt.workingToColorSpace(Dt.copy(this), t), e.r = Dt.r, e.g = Dt.g, e.b = Dt.b, e;
  }
  getStyle(e = Ct) {
    tt.workingToColorSpace(Dt.copy(this), e);
    const t = Dt.r, n = Dt.g, r = Dt.b;
    return e !== Ct ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(Bn), this.setHSL(Bn.h + e, Bn.s + t, Bn.l + n);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(Bn), e.getHSL(Fr);
    const n = lr(Bn.h, Fr.h, t), r = lr(Bn.s, Fr.s, t), s = lr(Bn.l, Fr.l, t);
    return this.setHSL(n, r, s), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    const t = this.r, n = this.g, r = this.b, s = e.elements;
    return this.r = s[0] * t + s[3] * n + s[6] * r, this.g = s[1] * t + s[4] * n + s[7] * r, this.b = s[2] * t + s[5] * n + s[8] * r, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Dt = new Je();
Je.NAMES = mc;
let Su = 0;
class gi extends di {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: Su++ }), this.uuid = pi(), this.name = "", this.type = "Material", this.blending = ki, this.side = Xn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = po, this.blendDst = mo, this.blendEquation = si, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Je(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Hi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = za, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = vi, this.stencilZFail = vi, this.stencilZPass = vi, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (const t in e) {
      const n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      const r = this[t];
      if (r === void 0) {
        console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    const t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    const n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== ki && (n.blending = this.blending), this.side !== Xn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== po && (n.blendSrc = this.blendSrc), this.blendDst !== mo && (n.blendDst = this.blendDst), this.blendEquation !== si && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== Hi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite), this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== za && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== vi && (n.stencilFail = this.stencilFail), this.stencilZFail !== vi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== vi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true), this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true), this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false), this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function r(s) {
      const o = [];
      for (const a in s) {
        const l = s[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      const s = r(e.textures), o = r(e.images);
      s.length > 0 && (n.textures = s), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    const t = e.clippingPlanes;
    let n = null;
    if (t !== null) {
      const r = t.length;
      n = new Array(r);
      for (let s = 0; s !== r; ++s) n[s] = t[s].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}
class Ms extends gi {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Je(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Sn(), this.combine = tc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
  }
}
const Mt = new N(), Or = new pe();
let yu = 0;
class Nt {
  constructor(e, t, n = false) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: yu++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = Ha, this.updateRanges = [], this.gpuType = Ln, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let r = 0, s = this.itemSize; r < s; r++) this.array[e + r] = t.array[n + r];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) Or.fromBufferAttribute(this, t), Or.applyMatrix3(e), this.setXY(t, Or.x, Or.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Mt.fromBufferAttribute(this, t), Mt.applyMatrix3(e), this.setXYZ(t, Mt.x, Mt.y, Mt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) Mt.fromBufferAttribute(this, t), Mt.applyMatrix4(e), this.setXYZ(t, Mt.x, Mt.y, Mt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Mt.fromBufferAttribute(this, t), Mt.applyNormalMatrix(e), this.setXYZ(t, Mt.x, Mt.y, Mt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Mt.fromBufferAttribute(this, t), Mt.transformDirection(e), this.setXYZ(t, Mt.x, Mt.y, Mt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Ui(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = kt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Ui(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Ui(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Ui(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Ui(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), n = kt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, r) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), n = kt(n, this.array), r = kt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
  }
  setXYZW(e, t, n, r, s) {
    return e *= this.itemSize, this.normalized && (t = kt(t, this.array), n = kt(n, this.array), r = kt(r, this.array), s = kt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = s, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== Ha && (e.usage = this.usage), e;
  }
}
class gc extends Nt {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
}
class _c extends Nt {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
}
class dt extends Nt {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}
let Eu = 0;
const Qt = new ut(), Ks = new Rt(), Ri = new N(), Kt = new mi(), tr = new mi(), At = new N();
class Ft extends di {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Eu++ }), this.uuid = pi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (dc(e) ? _c : gc)(e, 1) : this.index = e, this;
  }
  setIndirect(e) {
    return this.indirect = e, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, n = 0) {
    this.groups.push({ start: e, count: t, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    const t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const s = new We().getNormalMatrix(e);
      n.applyNormalMatrix(s), n.needsUpdate = true;
    }
    const r = this.attributes.tangent;
    return r !== void 0 && (r.transformDirection(e), r.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(e) {
    return Qt.makeRotationFromQuaternion(e), this.applyMatrix4(Qt), this;
  }
  rotateX(e) {
    return Qt.makeRotationX(e), this.applyMatrix4(Qt), this;
  }
  rotateY(e) {
    return Qt.makeRotationY(e), this.applyMatrix4(Qt), this;
  }
  rotateZ(e) {
    return Qt.makeRotationZ(e), this.applyMatrix4(Qt), this;
  }
  translate(e, t, n) {
    return Qt.makeTranslation(e, t, n), this.applyMatrix4(Qt), this;
  }
  scale(e, t, n) {
    return Qt.makeScale(e, t, n), this.applyMatrix4(Qt), this;
  }
  lookAt(e) {
    return Ks.lookAt(e), Ks.updateMatrix(), this.applyMatrix4(Ks.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ri).negate(), this.translate(Ri.x, Ri.y, Ri.z), this;
  }
  setFromPoints(e) {
    const t = this.getAttribute("position");
    if (t === void 0) {
      const n = [];
      for (let r = 0, s = e.length; r < s; r++) {
        const o = e[r];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new dt(n, 3));
    } else {
      const n = Math.min(e.length, t.count);
      for (let r = 0; r < n; r++) {
        const s = e[r];
        t.setXYZ(r, s.x, s.y, s.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new mi());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new N(-1 / 0, -1 / 0, -1 / 0), new N(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, r = t.length; n < r; n++) {
        const s = t[n];
        Kt.setFromBufferAttribute(s), this.morphTargetsRelative ? (At.addVectors(this.boundingBox.min, Kt.min), this.boundingBox.expandByPoint(At), At.addVectors(this.boundingBox.max, Kt.max), this.boundingBox.expandByPoint(At)) : (this.boundingBox.expandByPoint(Kt.min), this.boundingBox.expandByPoint(Kt.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new vs());
    const e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new N(), 1 / 0);
      return;
    }
    if (e) {
      const n = this.boundingSphere.center;
      if (Kt.setFromBufferAttribute(e), t) for (let s = 0, o = t.length; s < o; s++) {
        const a = t[s];
        tr.setFromBufferAttribute(a), this.morphTargetsRelative ? (At.addVectors(Kt.min, tr.min), Kt.expandByPoint(At), At.addVectors(Kt.max, tr.max), Kt.expandByPoint(At)) : (Kt.expandByPoint(tr.min), Kt.expandByPoint(tr.max));
      }
      Kt.getCenter(n);
      let r = 0;
      for (let s = 0, o = e.count; s < o; s++) At.fromBufferAttribute(e, s), r = Math.max(r, n.distanceToSquared(At));
      if (t) for (let s = 0, o = t.length; s < o; s++) {
        const a = t[s], l = this.morphTargetsRelative;
        for (let c = 0, h = a.count; c < h; c++) At.fromBufferAttribute(a, c), l && (Ri.fromBufferAttribute(e, c), At.add(Ri)), r = Math.max(r, n.distanceToSquared(At));
      }
      this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.position, r = t.normal, s = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Nt(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let I = 0; I < n.count; I++) a[I] = new N(), l[I] = new N();
    const c = new N(), h = new N(), u = new N(), d = new pe(), f = new pe(), g = new pe(), _ = new N(), m = new N();
    function p(I, v, x) {
      c.fromBufferAttribute(n, I), h.fromBufferAttribute(n, v), u.fromBufferAttribute(n, x), d.fromBufferAttribute(s, I), f.fromBufferAttribute(s, v), g.fromBufferAttribute(s, x), h.sub(c), u.sub(c), f.sub(d), g.sub(d);
      const w = 1 / (f.x * g.y - g.x * f.y);
      isFinite(w) && (_.copy(h).multiplyScalar(g.y).addScaledVector(u, -f.y).multiplyScalar(w), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -g.x).multiplyScalar(w), a[I].add(_), a[v].add(_), a[x].add(_), l[I].add(m), l[v].add(m), l[x].add(m));
    }
    let T = this.groups;
    T.length === 0 && (T = [{ start: 0, count: e.count }]);
    for (let I = 0, v = T.length; I < v; ++I) {
      const x = T[I], w = x.start, L = x.count;
      for (let U = w, D = w + L; U < D; U += 3) p(e.getX(U + 0), e.getX(U + 1), e.getX(U + 2));
    }
    const E = new N(), S = new N(), C = new N(), R = new N();
    function A(I) {
      C.fromBufferAttribute(r, I), R.copy(C);
      const v = a[I];
      E.copy(v), E.sub(C.multiplyScalar(C.dot(v))).normalize(), S.crossVectors(R, v);
      const w = S.dot(l[I]) < 0 ? -1 : 1;
      o.setXYZW(I, E.x, E.y, E.z, w);
    }
    for (let I = 0, v = T.length; I < v; ++I) {
      const x = T[I], w = x.start, L = x.count;
      for (let U = w, D = w + L; U < D; U += 3) A(e.getX(U + 0)), A(e.getX(U + 1)), A(e.getX(U + 2));
    }
  }
  computeVertexNormals() {
    const e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new Nt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let d = 0, f = n.count; d < f; d++) n.setXYZ(d, 0, 0, 0);
      const r = new N(), s = new N(), o = new N(), a = new N(), l = new N(), c = new N(), h = new N(), u = new N();
      if (e) for (let d = 0, f = e.count; d < f; d += 3) {
        const g = e.getX(d + 0), _ = e.getX(d + 1), m = e.getX(d + 2);
        r.fromBufferAttribute(t, g), s.fromBufferAttribute(t, _), o.fromBufferAttribute(t, m), h.subVectors(o, s), u.subVectors(r, s), h.cross(u), a.fromBufferAttribute(n, g), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, m), a.add(h), l.add(h), c.add(h), n.setXYZ(g, a.x, a.y, a.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let d = 0, f = t.count; d < f; d += 3) r.fromBufferAttribute(t, d + 0), s.fromBufferAttribute(t, d + 1), o.fromBufferAttribute(t, d + 2), h.subVectors(o, s), u.subVectors(r, s), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    const e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) At.fromBufferAttribute(e, t), At.normalize(), e.setXYZ(t, At.x, At.y, At.z);
  }
  toNonIndexed() {
    function e(a, l) {
      const c = a.array, h = a.itemSize, u = a.normalized, d = new c.constructor(l.length * h);
      let f = 0, g = 0;
      for (let _ = 0, m = l.length; _ < m; _++) {
        a.isInterleavedBufferAttribute ? f = l[_] * a.data.stride + a.offset : f = l[_] * h;
        for (let p = 0; p < h; p++) d[g++] = c[f++];
      }
      return new Nt(d, h, u);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const t = new Ft(), n = this.index.array, r = this.attributes;
    for (const a in r) {
      const l = r[a], c = e(l, n);
      t.setAttribute(a, c);
    }
    const s = this.morphAttributes;
    for (const a in s) {
      const l = [], c = s[a];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h], f = e(d, n);
        l.push(f);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    const t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    const r = {};
    let s = false;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        const f = c[u];
        h.push(f.toJSON(e.data));
      }
      h.length > 0 && (r[l] = h, s = true);
    }
    s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const t = {};
    this.name = e.name;
    const n = e.index;
    n !== null && this.setIndex(n.clone());
    const r = e.attributes;
    for (const c in r) {
      const h = r[c];
      this.setAttribute(c, h.clone(t));
    }
    const s = e.morphAttributes;
    for (const c in s) {
      const h = [], u = s[c];
      for (let d = 0, f = u.length; d < f; d++) h.push(u[d].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    const o = e.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      const u = o[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const nl = new ut(), Qn = new xs(), kr = new vs(), il = new N(), Br = new N(), zr = new N(), Hr = new N(), Zs = new N(), Vr = new N(), rl = new N(), Gr = new N();
class yt extends Rt {
  constructor(e = new Ft(), t = new Ms()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    const n = this.geometry, r = n.attributes.position, s = n.morphAttributes.position, o = n.morphTargetsRelative;
    t.fromBufferAttribute(r, e);
    const a = this.morphTargetInfluences;
    if (s && a) {
      Vr.set(0, 0, 0);
      for (let l = 0, c = s.length; l < c; l++) {
        const h = a[l], u = s[l];
        h !== 0 && (Zs.fromBufferAttribute(u, e), o ? Vr.addScaledVector(Zs, h) : Vr.addScaledVector(Zs.sub(t), h));
      }
      t.add(Vr);
    }
    return t;
  }
  raycast(e, t) {
    const n = this.geometry, r = this.material, s = this.matrixWorld;
    r !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), kr.copy(n.boundingSphere), kr.applyMatrix4(s), Qn.copy(e.ray).recast(e.near), !(kr.containsPoint(Qn.origin) === false && (Qn.intersectSphere(kr, il) === null || Qn.origin.distanceToSquared(il) > (e.far - e.near) ** 2)) && (nl.copy(s).invert(), Qn.copy(e.ray).applyMatrix4(nl), !(n.boundingBox !== null && Qn.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t, Qn)));
  }
  _computeIntersections(e, t, n) {
    let r;
    const s = this.geometry, o = this.material, a = s.index, l = s.attributes.position, c = s.attributes.uv, h = s.attributes.uv1, u = s.attributes.normal, d = s.groups, f = s.drawRange;
    if (a !== null) if (Array.isArray(o)) for (let g = 0, _ = d.length; g < _; g++) {
      const m = d[g], p = o[m.materialIndex], T = Math.max(m.start, f.start), E = Math.min(a.count, Math.min(m.start + m.count, f.start + f.count));
      for (let S = T, C = E; S < C; S += 3) {
        const R = a.getX(S), A = a.getX(S + 1), I = a.getX(S + 2);
        r = Wr(this, p, e, n, c, h, u, R, A, I), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = m.materialIndex, t.push(r));
      }
    }
    else {
      const g = Math.max(0, f.start), _ = Math.min(a.count, f.start + f.count);
      for (let m = g, p = _; m < p; m += 3) {
        const T = a.getX(m), E = a.getX(m + 1), S = a.getX(m + 2);
        r = Wr(this, o, e, n, c, h, u, T, E, S), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
      }
    }
    else if (l !== void 0) if (Array.isArray(o)) for (let g = 0, _ = d.length; g < _; g++) {
      const m = d[g], p = o[m.materialIndex], T = Math.max(m.start, f.start), E = Math.min(l.count, Math.min(m.start + m.count, f.start + f.count));
      for (let S = T, C = E; S < C; S += 3) {
        const R = S, A = S + 1, I = S + 2;
        r = Wr(this, p, e, n, c, h, u, R, A, I), r && (r.faceIndex = Math.floor(S / 3), r.face.materialIndex = m.materialIndex, t.push(r));
      }
    }
    else {
      const g = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count);
      for (let m = g, p = _; m < p; m += 3) {
        const T = m, E = m + 1, S = m + 2;
        r = Wr(this, o, e, n, c, h, u, T, E, S), r && (r.faceIndex = Math.floor(m / 3), t.push(r));
      }
    }
  }
}
function bu(i, e, t, n, r, s, o, a) {
  let l;
  if (e.side === Xt ? l = n.intersectTriangle(o, s, r, true, a) : l = n.intersectTriangle(r, s, o, e.side === Xn, a), l === null) return null;
  Gr.copy(a), Gr.applyMatrix4(i.matrixWorld);
  const c = t.ray.origin.distanceTo(Gr);
  return c < t.near || c > t.far ? null : { distance: c, point: Gr.clone(), object: i };
}
function Wr(i, e, t, n, r, s, o, a, l, c) {
  i.getVertexPosition(a, Br), i.getVertexPosition(l, zr), i.getVertexPosition(c, Hr);
  const h = bu(i, e, t, n, Br, zr, Hr, rl);
  if (h) {
    const u = new N();
    an.getBarycoord(rl, Br, zr, Hr, u), r && (h.uv = an.getInterpolatedAttribute(r, a, l, c, u, new pe())), s && (h.uv1 = an.getInterpolatedAttribute(s, a, l, c, u, new pe())), o && (h.normal = an.getInterpolatedAttribute(o, a, l, c, u, new N()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = { a, b: l, c, normal: new N(), materialIndex: 0 };
    an.getNormal(Br, zr, Hr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class un extends Ft {
  constructor(e = 1, t = 1, n = 1, r = 1, s = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: r, heightSegments: s, depthSegments: o };
    const a = this;
    r = Math.floor(r), s = Math.floor(s), o = Math.floor(o);
    const l = [], c = [], h = [], u = [];
    let d = 0, f = 0;
    g("z", "y", "x", -1, -1, n, t, e, o, s, 0), g("z", "y", "x", 1, -1, n, t, -e, o, s, 1), g("x", "z", "y", 1, 1, e, n, t, r, o, 2), g("x", "z", "y", 1, -1, e, n, -t, r, o, 3), g("x", "y", "z", 1, -1, e, t, n, r, s, 4), g("x", "y", "z", -1, -1, e, t, -n, r, s, 5), this.setIndex(l), this.setAttribute("position", new dt(c, 3)), this.setAttribute("normal", new dt(h, 3)), this.setAttribute("uv", new dt(u, 2));
    function g(_, m, p, T, E, S, C, R, A, I, v) {
      const x = S / A, w = C / I, L = S / 2, U = C / 2, D = R / 2, H = A + 1, k = I + 1;
      let q = 0, G = 0;
      const te = new N();
      for (let $ = 0; $ < k; $++) {
        const ae = $ * w - U;
        for (let we = 0; we < H; we++) {
          const fe = we * x - L;
          te[_] = fe * T, te[m] = ae * E, te[p] = D, c.push(te.x, te.y, te.z), te[_] = 0, te[m] = 0, te[p] = R > 0 ? 1 : -1, h.push(te.x, te.y, te.z), u.push(we / A), u.push(1 - $ / I), q += 1;
        }
      }
      for (let $ = 0; $ < I; $++) for (let ae = 0; ae < A; ae++) {
        const we = d + ae + H * $, fe = d + ae + H * ($ + 1), Xe = d + (ae + 1) + H * ($ + 1), qe = d + (ae + 1) + H * $;
        l.push(we, fe, qe), l.push(fe, Xe, qe), G += 6;
      }
      a.addGroup(f, G, v), f += G, d += q;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new un(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
}
function ji(i) {
  const e = {};
  for (const t in i) {
    e[t] = {};
    for (const n in i[t]) {
      const r = i[t][n];
      r && (r.isColor || r.isMatrix3 || r.isMatrix4 || r.isVector2 || r.isVector3 || r.isVector4 || r.isTexture || r.isQuaternion) ? r.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = r.clone() : Array.isArray(r) ? e[t][n] = r.slice() : e[t][n] = r;
    }
  }
  return e;
}
function Bt(i) {
  const e = {};
  for (let t = 0; t < i.length; t++) {
    const n = ji(i[t]);
    for (const r in n) e[r] = n[r];
  }
  return e;
}
function Tu(i) {
  const e = [];
  for (let t = 0; t < i.length; t++) e.push(i[t].clone());
  return e;
}
function vc(i) {
  const e = i.getRenderTarget();
  return e === null ? i.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : tt.workingColorSpace;
}
const wu = { clone: ji, merge: Bt };
var Au = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Ru = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class jn extends gi {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Au, this.fragmentShader = Ru, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = ji(e.uniforms), this.uniformsGroups = Tu(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (const r in this.uniforms) {
      const o = this.uniforms[r].value;
      o && o.isTexture ? t.uniforms[r] = { type: "t", value: o.toJSON(e).uuid } : o && o.isColor ? t.uniforms[r] = { type: "c", value: o.getHex() } : o && o.isVector2 ? t.uniforms[r] = { type: "v2", value: o.toArray() } : o && o.isVector3 ? t.uniforms[r] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? t.uniforms[r] = { type: "v4", value: o.toArray() } : o && o.isMatrix3 ? t.uniforms[r] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? t.uniforms[r] = { type: "m4", value: o.toArray() } : t.uniforms[r] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
    const n = {};
    for (const r in this.extensions) this.extensions[r] === true && (n[r] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}
class xc extends Rt {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new ut(), this.projectionMatrix = new ut(), this.projectionMatrixInverse = new ut(), this.coordinateSystem = gn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const zn = new N(), sl = new pe(), ol = new pe();
class tn extends xc {
  constructor(e = 50, t = 1, n = 0.1, r = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    const t = 0.5 * this.getFilmHeight() / e;
    this.fov = _r * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    const e = Math.tan(ar * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return _r * 2 * Math.atan(Math.tan(ar * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    zn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(zn.x, zn.y).multiplyScalar(-e / zn.z), zn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(zn.x, zn.y).multiplyScalar(-e / zn.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, sl, ol), t.subVectors(ol, sl);
  }
  setViewOffset(e, t, n, r, s, o) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = this.near;
    let t = e * Math.tan(ar * 0.5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, s = -0.5 * r;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      s += o.offsetX * r / l, t -= o.offsetY * n / c, r *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (s += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
  }
}
const Ci = -90, Pi = 1;
class Cu extends Rt {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const r = new tn(Ci, Pi, e, t);
    r.layers = this.layers, this.add(r);
    const s = new tn(Ci, Pi, e, t);
    s.layers = this.layers, this.add(s);
    const o = new tn(Ci, Pi, e, t);
    o.layers = this.layers, this.add(o);
    const a = new tn(Ci, Pi, e, t);
    a.layers = this.layers, this.add(a);
    const l = new tn(Ci, Pi, e, t);
    l.layers = this.layers, this.add(l);
    const c = new tn(Ci, Pi, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const e = this.coordinateSystem, t = this.children.concat(), [n, r, s, o, a, l] = t;
    for (const c of t) this.remove(c);
    if (e === gn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === hs) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (const c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: r } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    const [s, o, a, l, c, h] = this.children, u = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    const _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, r), e.render(t, s), e.setRenderTarget(n, 1, r), e.render(t, o), e.setRenderTarget(n, 2, r), e.render(t, a), e.setRenderTarget(n, 3, r), e.render(t, l), e.setRenderTarget(n, 4, r), e.render(t, c), n.texture.generateMipmaps = _, e.setRenderTarget(n, 5, r), e.render(t, h), e.setRenderTarget(u, d, f), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}
class Mc extends It {
  constructor(e = [], t = Vi, n, r, s, o, a, l, c, h) {
    super(e, t, n, r, s, o, a, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}
class Pu extends ui {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    const n = { width: e, height: e, depth: 1 }, r = [n, n, n, n, n, n];
    this.texture = new Mc(r), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
    const n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, r = new un(5, 5, 5), s = new jn({ name: "CubemapFromEquirect", uniforms: ji(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Xt, blending: Vn });
    s.uniforms.tEquirect.value = t;
    const o = new yt(r, s), a = t.minFilter;
    return t.minFilter === li && (t.minFilter = mn), new Cu(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(e, t = true, n = true, r = true) {
    const s = e.getRenderTarget();
    for (let o = 0; o < 6; o++) e.setRenderTarget(this, o), e.clear(t, n, r);
    e.setRenderTarget(s);
  }
}
class Ut extends Rt {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}
const Du = { type: "move" };
class Js {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Ut(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Ut(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new N(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new N()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Ut(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new N(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new N()), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
  }
  connect(e) {
    if (e && e.hand) {
      const t = this._hand;
      if (t) for (const n of e.hand.values()) this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, n) {
    let r = null, s = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = true;
        for (const _ of e.hand.values()) {
          const m = t.getJointPose(_, n), p = this._getHandJoint(c, _);
          m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = true, p.jointRadius = m.radius), p.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, g = 5e-3;
        c.inputState.pinching && d > f + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && d <= f - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
      } else l !== null && e.gripSpace && (s = t.getPose(e.gripSpace, n), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, s.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = false, s.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = false));
      a !== null && (r = t.getPose(e.targetRaySpace, n), r === null && s !== null && (r = s), r !== null && (a.matrix.fromArray(r.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = true, r.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(r.linearVelocity)) : a.hasLinearVelocity = false, r.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(r.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(Du)));
    }
    return a !== null && (a.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = o !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      const n = new Ut();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}
class va {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Je(e), this.density = t;
  }
  clone() {
    return new va(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
}
class Lu extends Rt {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Sn(), this.environmentIntensity = 1, this.environmentRotation = new Sn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(), t;
  }
}
const $s = new N(), Uu = new N(), Iu = new We();
class Dn {
  constructor(e = new N(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, r) {
    return this.normal.set(e, t, n), this.constant = r, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    const r = $s.subVectors(n, t).cross(Uu.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(r, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    const e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t) {
    const n = e.delta($s), r = this.normal.dot(n);
    if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    const s = -(e.start.dot(this.normal) + this.constant) / r;
    return s < 0 || s > 1 ? null : t.copy(e.start).addScaledVector(n, s);
  }
  intersectsLine(e) {
    const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    const n = t || Iu.getNormalMatrix(e), r = this.coplanarPoint($s).applyMatrix4(e), s = this.normal.applyMatrix3(n).normalize();
    return this.constant = -r.dot(s), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ei = new vs(), Nu = new pe(0.5, 0.5), Xr = new N();
class xa {
  constructor(e = new Dn(), t = new Dn(), n = new Dn(), r = new Dn(), s = new Dn(), o = new Dn()) {
    this.planes = [e, t, n, r, s, o];
  }
  set(e, t, n, r, s, o) {
    const a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(r), a[4].copy(s), a[5].copy(o), this;
  }
  copy(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = gn, n = false) {
    const r = this.planes, s = e.elements, o = s[0], a = s[1], l = s[2], c = s[3], h = s[4], u = s[5], d = s[6], f = s[7], g = s[8], _ = s[9], m = s[10], p = s[11], T = s[12], E = s[13], S = s[14], C = s[15];
    if (r[0].setComponents(c - o, f - h, p - g, C - T).normalize(), r[1].setComponents(c + o, f + h, p + g, C + T).normalize(), r[2].setComponents(c + a, f + u, p + _, C + E).normalize(), r[3].setComponents(c - a, f - u, p - _, C - E).normalize(), n) r[4].setComponents(l, d, m, S).normalize(), r[5].setComponents(c - l, f - d, p - m, C - S).normalize();
    else if (r[4].setComponents(c - l, f - d, p - m, C - S).normalize(), t === gn) r[5].setComponents(c + l, f + d, p + m, C + S).normalize();
    else if (t === hs) r[5].setComponents(l, d, m, S).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      const t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(ei);
  }
  intersectsSprite(e) {
    ei.center.set(0, 0, 0);
    const t = Nu.distanceTo(e.center);
    return ei.radius = 0.7071067811865476 + t, ei.applyMatrix4(e.matrixWorld), this.intersectsSphere(ei);
  }
  intersectsSphere(e) {
    const t = this.planes, n = e.center, r = -e.radius;
    for (let s = 0; s < 6; s++) if (t[s].distanceToPoint(n) < r) return false;
    return true;
  }
  intersectsBox(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) {
      const r = t[n];
      if (Xr.x = r.normal.x > 0 ? e.max.x : e.min.x, Xr.y = r.normal.y > 0 ? e.max.y : e.min.y, Xr.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Xr) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    const t = this.planes;
    for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Sc extends gi {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new Je(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.fog = e.fog, this;
  }
}
const us = new N(), fs = new N(), al = new ut(), nr = new xs(), jr = new vs(), Qs = new N(), ll = new N();
class Fu extends Rt {
  constructor(e = new Ft(), t = new Sc()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [0];
      for (let r = 1, s = t.count; r < s; r++) us.fromBufferAttribute(t, r - 1), fs.fromBufferAttribute(t, r), n[r] = n[r - 1], n[r] += us.distanceTo(fs);
      e.setAttribute("lineDistance", new dt(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    const n = this.geometry, r = this.matrixWorld, s = e.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), jr.copy(n.boundingSphere), jr.applyMatrix4(r), jr.radius += s, e.ray.intersectsSphere(jr) === false) return;
    al.copy(r).invert(), nr.copy(e.ray).applyMatrix4(al);
    const a = s / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, o.start), g = Math.min(h.count, o.start + o.count);
      for (let _ = f, m = g - 1; _ < m; _ += c) {
        const p = h.getX(_), T = h.getX(_ + 1), E = qr(this, e, nr, l, p, T, _);
        E && t.push(E);
      }
      if (this.isLineLoop) {
        const _ = h.getX(g - 1), m = h.getX(f), p = qr(this, e, nr, l, _, m, g - 1);
        p && t.push(p);
      }
    } else {
      const f = Math.max(0, o.start), g = Math.min(d.count, o.start + o.count);
      for (let _ = f, m = g - 1; _ < m; _ += c) {
        const p = qr(this, e, nr, l, _, _ + 1, _);
        p && t.push(p);
      }
      if (this.isLineLoop) {
        const _ = qr(this, e, nr, l, g - 1, f, g - 1);
        _ && t.push(_);
      }
    }
  }
  updateMorphTargets() {
    const t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      const r = t[n[0]];
      if (r !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let s = 0, o = r.length; s < o; s++) {
          const a = r[s].name || String(s);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = s;
        }
      }
    }
  }
}
function qr(i, e, t, n, r, s, o) {
  const a = i.geometry.attributes.position;
  if (us.fromBufferAttribute(a, r), fs.fromBufferAttribute(a, s), t.distanceSqToSegment(us, fs, Qs, ll) > n) return;
  Qs.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Qs);
  if (!(c < e.near || c > e.far)) return { distance: c, point: ll.clone().applyMatrix4(i.matrixWorld), index: o, face: null, faceIndex: null, barycoord: null, object: i };
}
const cl = new N(), hl = new N();
class Ou extends Fu {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    const e = this.geometry;
    if (e.index === null) {
      const t = e.attributes.position, n = [];
      for (let r = 0, s = t.count; r < s; r += 2) cl.fromBufferAttribute(t, r), hl.fromBufferAttribute(t, r + 1), n[r] = r === 0 ? 0 : n[r - 1], n[r + 1] = n[r] + cl.distanceTo(hl);
      e.setAttribute("lineDistance", new dt(n, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Ma extends It {
  constructor(e, t, n, r, s, o, a, l, c) {
    super(e, t, n, r, s, o, a, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}
class yc extends It {
  constructor(e, t, n = ci, r, s, o, a = hn, l = hn, c, h = mr, u = 1) {
    if (h !== mr && h !== gr) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    const d = { width: e, height: t, depth: u };
    super(d, r, s, o, a, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new ga(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}
class Ec extends It {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}
class Sa extends Ft {
  constructor(e = 1, t = 1, n = 4, r = 8, s = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = { radius: e, height: t, capSegments: n, radialSegments: r, heightSegments: s }, t = Math.max(0, t), n = Math.max(1, Math.floor(n)), r = Math.max(3, Math.floor(r)), s = Math.max(1, Math.floor(s));
    const o = [], a = [], l = [], c = [], h = t / 2, u = Math.PI / 2 * e, d = t, f = 2 * u + d, g = n * 2 + s, _ = r + 1, m = new N(), p = new N();
    for (let T = 0; T <= g; T++) {
      let E = 0, S = 0, C = 0, R = 0;
      if (T <= n) {
        const v = T / n, x = v * Math.PI / 2;
        S = -h - e * Math.cos(x), C = e * Math.sin(x), R = -e * Math.cos(x), E = v * u;
      } else if (T <= n + s) {
        const v = (T - n) / s;
        S = -h + v * t, C = e, R = 0, E = u + v * d;
      } else {
        const v = (T - n - s) / n, x = v * Math.PI / 2;
        S = h + e * Math.sin(x), C = e * Math.cos(x), R = e * Math.sin(x), E = u + d + v * u;
      }
      const A = Math.max(0, Math.min(1, E / f));
      let I = 0;
      T === 0 ? I = 0.5 / r : T === g && (I = -0.5 / r);
      for (let v = 0; v <= r; v++) {
        const x = v / r, w = x * Math.PI * 2, L = Math.sin(w), U = Math.cos(w);
        p.x = -C * U, p.y = S, p.z = C * L, a.push(p.x, p.y, p.z), m.set(-C * U, R, C * L), m.normalize(), l.push(m.x, m.y, m.z), c.push(x + I, A);
      }
      if (T > 0) {
        const v = (T - 1) * _;
        for (let x = 0; x < r; x++) {
          const w = v + x, L = v + x + 1, U = T * _ + x, D = T * _ + x + 1;
          o.push(w, L, U), o.push(L, D, U);
        }
      }
    }
    this.setIndex(o), this.setAttribute("position", new dt(a, 3)), this.setAttribute("normal", new dt(l, 3)), this.setAttribute("uv", new dt(c, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Sa(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
  }
}
class Ss extends Ft {
  constructor(e = 1, t = 1, n = 1, r = 32, s = 1, o = false, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: r, heightSegments: s, openEnded: o, thetaStart: a, thetaLength: l };
    const c = this;
    r = Math.floor(r), s = Math.floor(s);
    const h = [], u = [], d = [], f = [];
    let g = 0;
    const _ = [], m = n / 2;
    let p = 0;
    T(), o === false && (e > 0 && E(true), t > 0 && E(false)), this.setIndex(h), this.setAttribute("position", new dt(u, 3)), this.setAttribute("normal", new dt(d, 3)), this.setAttribute("uv", new dt(f, 2));
    function T() {
      const S = new N(), C = new N();
      let R = 0;
      const A = (t - e) / n;
      for (let I = 0; I <= s; I++) {
        const v = [], x = I / s, w = x * (t - e) + e;
        for (let L = 0; L <= r; L++) {
          const U = L / r, D = U * l + a, H = Math.sin(D), k = Math.cos(D);
          C.x = w * H, C.y = -x * n + m, C.z = w * k, u.push(C.x, C.y, C.z), S.set(H, A, k).normalize(), d.push(S.x, S.y, S.z), f.push(U, 1 - x), v.push(g++);
        }
        _.push(v);
      }
      for (let I = 0; I < r; I++) for (let v = 0; v < s; v++) {
        const x = _[v][I], w = _[v + 1][I], L = _[v + 1][I + 1], U = _[v][I + 1];
        (e > 0 || v !== 0) && (h.push(x, w, U), R += 3), (t > 0 || v !== s - 1) && (h.push(w, L, U), R += 3);
      }
      c.addGroup(p, R, 0), p += R;
    }
    function E(S) {
      const C = g, R = new pe(), A = new N();
      let I = 0;
      const v = S === true ? e : t, x = S === true ? 1 : -1;
      for (let L = 1; L <= r; L++) u.push(0, m * x, 0), d.push(0, x, 0), f.push(0.5, 0.5), g++;
      const w = g;
      for (let L = 0; L <= r; L++) {
        const D = L / r * l + a, H = Math.cos(D), k = Math.sin(D);
        A.x = v * k, A.y = m * x, A.z = v * H, u.push(A.x, A.y, A.z), d.push(0, x, 0), R.x = H * 0.5 + 0.5, R.y = k * 0.5 * x + 0.5, f.push(R.x, R.y), g++;
      }
      for (let L = 0; L < r; L++) {
        const U = C + L, D = w + L;
        S === true ? h.push(D, D + 1, U) : h.push(D + 1, D, U), I += 3;
      }
      c.addGroup(p, I, S === true ? 1 : 2), p += I;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new Ss(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}
class yn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  getPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    const t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
    return t;
  }
  getLength() {
    const e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    const t = [];
    let n, r = this.getPoint(0), s = 0;
    t.push(0);
    for (let o = 1; o <= e; o++) n = this.getPoint(o / e), s += n.distanceTo(r), t.push(s), r = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    const n = this.getLengths();
    let r = 0;
    const s = n.length;
    let o;
    t ? o = t : o = e * n[s - 1];
    let a = 0, l = s - 1, c;
    for (; a <= l; ) if (r = Math.floor(a + (l - a) / 2), c = n[r] - o, c < 0) a = r + 1;
    else if (c > 0) l = r - 1;
    else {
      l = r;
      break;
    }
    if (r = l, n[r] === o) return r / (s - 1);
    const h = n[r], d = n[r + 1] - h, f = (o - h) / d;
    return (r + f) / (s - 1);
  }
  getTangent(e, t) {
    let r = e - 1e-4, s = e + 1e-4;
    r < 0 && (r = 0), s > 1 && (s = 1);
    const o = this.getPoint(r), a = this.getPoint(s), l = t || (o.isVector2 ? new pe() : new N());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(e, t) {
    const n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = false) {
    const n = new N(), r = [], s = [], o = [], a = new N(), l = new ut();
    for (let f = 0; f <= e; f++) {
      const g = f / e;
      r[f] = this.getTangentAt(g, new N());
    }
    s[0] = new N(), o[0] = new N();
    let c = Number.MAX_VALUE;
    const h = Math.abs(r[0].x), u = Math.abs(r[0].y), d = Math.abs(r[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), a.crossVectors(r[0], n).normalize(), s[0].crossVectors(r[0], a), o[0].crossVectors(r[0], s[0]);
    for (let f = 1; f <= e; f++) {
      if (s[f] = s[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(r[f - 1], r[f]), a.length() > Number.EPSILON) {
        a.normalize();
        const g = Math.acos(Ke(r[f - 1].dot(r[f]), -1, 1));
        s[f].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[f].crossVectors(r[f], s[f]);
    }
    if (t === true) {
      let f = Math.acos(Ke(s[0].dot(s[e]), -1, 1));
      f /= e, r[0].dot(a.crossVectors(s[0], s[e])) > 0 && (f = -f);
      for (let g = 1; g <= e; g++) s[g].applyMatrix4(l.makeRotationAxis(r[g], f * g)), o[g].crossVectors(r[g], s[g]);
    }
    return { tangents: r, normals: s, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  toJSON() {
    const e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}
class ya extends yn {
  constructor(e = 0, t = 0, n = 1, r = 1, s = 0, o = Math.PI * 2, a = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = s, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(e, t = new pe()) {
    const n = t, r = Math.PI * 2;
    let s = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(s) < Number.EPSILON;
    for (; s < 0; ) s += r;
    for (; s > r; ) s -= r;
    s < Number.EPSILON && (o ? s = 0 : s = r), this.aClockwise === true && !o && (s === r ? s = -r : s = s - r);
    const a = this.aStartAngle + e * s;
    let l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
      l = d * h - f * u + this.aX, c = d * u + f * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}
class ku extends ya {
  constructor(e, t, n, r, s, o) {
    super(e, t, n, n, r, s, o), this.isArcCurve = true, this.type = "ArcCurve";
  }
}
function Ea() {
  let i = 0, e = 0, t = 0, n = 0;
  function r(s, o, a, l) {
    i = s, e = a, t = -3 * s + 3 * o - 2 * a - l, n = 2 * s - 2 * o + a + l;
  }
  return { initCatmullRom: function(s, o, a, l, c) {
    r(o, a, c * (a - s), c * (l - o));
  }, initNonuniformCatmullRom: function(s, o, a, l, c, h, u) {
    let d = (o - s) / c - (a - s) / (c + h) + (a - o) / h, f = (a - o) / h - (l - o) / (h + u) + (l - a) / u;
    d *= h, f *= h, r(o, a, d, f);
  }, calc: function(s) {
    const o = s * s, a = o * s;
    return i + e * s + t * o + n * a;
  } };
}
const Yr = new N(), eo = new Ea(), to = new Ea(), no = new Ea();
class Bu extends yn {
  constructor(e = [], t = false, n = "centripetal", r = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
  }
  getPoint(e, t = new N()) {
    const n = t, r = this.points, s = r.length, o = (s - (this.closed ? 0 : 1)) * e;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / s) + 1) * s : l === 0 && a === s - 1 && (a = s - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = r[(a - 1) % s] : (Yr.subVectors(r[0], r[1]).add(r[0]), c = Yr);
    const u = r[a % s], d = r[(a + 1) % s];
    if (this.closed || a + 2 < s ? h = r[(a + 2) % s] : (Yr.subVectors(r[s - 1], r[s - 2]).add(r[s - 1]), h = Yr), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(d), f), m = Math.pow(d.distanceToSquared(h), f);
      _ < 1e-4 && (_ = 1), g < 1e-4 && (g = _), m < 1e-4 && (m = _), eo.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, g, _, m), to.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, g, _, m), no.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, g, _, m);
    } else this.curveType === "catmullrom" && (eo.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), to.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), no.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(eo.calc(l), to.calc(l), no.calc(l)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new N().fromArray(r));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
}
function ul(i, e, t, n, r) {
  const s = (n - e) * 0.5, o = (r - t) * 0.5, a = i * i, l = i * a;
  return (2 * t - 2 * n + s + o) * l + (-3 * t + 3 * n - 2 * s - o) * a + s * i + t;
}
function zu(i, e) {
  const t = 1 - i;
  return t * t * e;
}
function Hu(i, e) {
  return 2 * (1 - i) * i * e;
}
function Vu(i, e) {
  return i * i * e;
}
function cr(i, e, t, n) {
  return zu(i, e) + Hu(i, t) + Vu(i, n);
}
function Gu(i, e) {
  const t = 1 - i;
  return t * t * t * e;
}
function Wu(i, e) {
  const t = 1 - i;
  return 3 * t * t * i * e;
}
function Xu(i, e) {
  return 3 * (1 - i) * i * i * e;
}
function ju(i, e) {
  return i * i * i * e;
}
function hr(i, e, t, n, r) {
  return Gu(i, e) + Wu(i, t) + Xu(i, n) + ju(i, r);
}
class bc extends yn {
  constructor(e = new pe(), t = new pe(), n = new pe(), r = new pe()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  getPoint(e, t = new pe()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(hr(e, r.x, s.x, o.x, a.x), hr(e, r.y, s.y, o.y, a.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class qu extends yn {
  constructor(e = new N(), t = new N(), n = new N(), r = new N()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
  }
  getPoint(e, t = new N()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2, a = this.v3;
    return n.set(hr(e, r.x, s.x, o.x, a.x), hr(e, r.y, s.y, o.y, a.y), hr(e, r.z, s.z, o.z, a.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}
class Tc extends yn {
  constructor(e = new pe(), t = new pe()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new pe()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new pe()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Yu extends yn {
  constructor(e = new N(), t = new N()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new N()) {
    const n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new N()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class wc extends yn {
  constructor(e = new pe(), t = new pe(), n = new pe()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new pe()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(cr(e, r.x, s.x, o.x), cr(e, r.y, s.y, o.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Ku extends yn {
  constructor(e = new N(), t = new N(), n = new N()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new N()) {
    const n = t, r = this.v0, s = this.v1, o = this.v2;
    return n.set(cr(e, r.x, s.x, o.x), cr(e, r.y, s.y, o.y), cr(e, r.z, s.z, o.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}
class Ac extends yn {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new pe()) {
    const n = t, r = this.points, s = (r.length - 1) * e, o = Math.floor(s), a = s - o, l = r[o === 0 ? o : o - 1], c = r[o], h = r[o > r.length - 2 ? r.length - 1 : o + 1], u = r[o > r.length - 3 ? r.length - 1 : o + 2];
    return n.set(ul(a, l.x, c.x, h.x, u.x), ul(a, l.y, c.y, h.y, u.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      const r = this.points[t];
      e.points.push(r.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      const r = e.points[t];
      this.points.push(new pe().fromArray(r));
    }
    return this;
  }
}
var ta = Object.freeze({ __proto__: null, ArcCurve: ku, CatmullRomCurve3: Bu, CubicBezierCurve: bc, CubicBezierCurve3: qu, EllipseCurve: ya, LineCurve: Tc, LineCurve3: Yu, QuadraticBezierCurve: wc, QuadraticBezierCurve3: Ku, SplineCurve: Ac });
class Zu extends yn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    const e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      const n = e.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new ta[n](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    const n = e * this.getLength(), r = this.getCurveLengths();
    let s = 0;
    for (; s < r.length; ) {
      if (r[s] >= n) {
        const o = r[s] - n, a = this.curves[s], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, t);
      }
      s++;
    }
    return null;
  }
  getLength() {
    const e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    const e = [];
    let t = 0;
    for (let n = 0, r = this.curves.length; n < r; n++) t += this.curves[n].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    const t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    const t = [];
    let n;
    for (let r = 0, s = this.curves; r < s.length; r++) {
      const o = s[r], a = o.isEllipseCurve ? e * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? e * o.points.length : e, l = o.getPoints(a);
      for (let c = 0; c < l.length; c++) {
        const h = l[c];
        n && n.equals(h) || (t.push(h), n = h);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      const r = e.curves[t];
      this.curves.push(r.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    const e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, n = this.curves.length; t < n; t++) {
      const r = this.curves[t];
      e.curves.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      const r = e.curves[t];
      this.curves.push(new ta[r.type]().fromJSON(r));
    }
    return this;
  }
}
class fl extends Zu {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new pe(), e && this.setFromPoints(e);
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
    return this;
  }
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  lineTo(e, t) {
    const n = new Tc(this.currentPoint.clone(), new pe(e, t));
    return this.curves.push(n), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, n, r) {
    const s = new wc(this.currentPoint.clone(), new pe(e, t), new pe(n, r));
    return this.curves.push(s), this.currentPoint.set(n, r), this;
  }
  bezierCurveTo(e, t, n, r, s, o) {
    const a = new bc(this.currentPoint.clone(), new pe(e, t), new pe(n, r), new pe(s, o));
    return this.curves.push(a), this.currentPoint.set(s, o), this;
  }
  splineThru(e) {
    const t = [this.currentPoint.clone()].concat(e), n = new Ac(t);
    return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, n, r, s, o) {
    const a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + a, t + l, n, r, s, o), this;
  }
  absarc(e, t, n, r, s, o) {
    return this.absellipse(e, t, n, n, r, s, o), this;
  }
  ellipse(e, t, n, r, s, o, a, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(e + c, t + h, n, r, s, o, a, l), this;
  }
  absellipse(e, t, n, r, s, o, a, l) {
    const c = new ya(e, t, n, r, s, o, a, l);
    if (this.curves.length > 0) {
      const u = c.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(c);
    const h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    const e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
}
class Rc extends fl {
  constructor(e) {
    super(e), this.uuid = pi(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    const t = [];
    for (let n = 0, r = this.holes.length; n < r; n++) t[n] = this.holes[n].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      const r = e.holes[t];
      this.holes.push(r.clone());
    }
    return this;
  }
  toJSON() {
    const e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      const r = this.holes[t];
      e.holes.push(r.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      const r = e.holes[t];
      this.holes.push(new fl().fromJSON(r));
    }
    return this;
  }
}
function Ju(i, e, t = 2) {
  const n = e && e.length, r = n ? e[0] * t : i.length;
  let s = Cc(i, 0, r, t, true);
  const o = [];
  if (!s || s.next === s.prev) return o;
  let a, l, c;
  if (n && (s = nf(i, e, s, t)), i.length > 80 * t) {
    a = 1 / 0, l = 1 / 0;
    let h = -1 / 0, u = -1 / 0;
    for (let d = t; d < r; d += t) {
      const f = i[d], g = i[d + 1];
      f < a && (a = f), g < l && (l = g), f > h && (h = f), g > u && (u = g);
    }
    c = Math.max(h - a, u - l), c = c !== 0 ? 32767 / c : 0;
  }
  return Mr(s, o, t, a, l, c, 0), o;
}
function Cc(i, e, t, n, r) {
  let s;
  if (r === pf(i, e, t, n) > 0) for (let o = e; o < t; o += n) s = dl(o / n | 0, i[o], i[o + 1], s);
  else for (let o = t - n; o >= e; o -= n) s = dl(o / n | 0, i[o], i[o + 1], s);
  return s && qi(s, s.next) && (yr(s), s = s.next), s;
}
function fi(i, e) {
  if (!i) return i;
  e || (e = i);
  let t = i, n;
  do
    if (n = false, !t.steiner && (qi(t, t.next) || gt(t.prev, t, t.next) === 0)) {
      if (yr(t), t = e = t.prev, t === t.next) break;
      n = true;
    } else t = t.next;
  while (n || t !== e);
  return e;
}
function Mr(i, e, t, n, r, s, o) {
  if (!i) return;
  !o && s && lf(i, n, r, s);
  let a = i;
  for (; i.prev !== i.next; ) {
    const l = i.prev, c = i.next;
    if (s ? Qu(i, n, r, s) : $u(i)) {
      e.push(l.i, i.i, c.i), yr(i), i = c.next, a = c.next;
      continue;
    }
    if (i = c, i === a) {
      o ? o === 1 ? (i = ef(fi(i), e), Mr(i, e, t, n, r, s, 2)) : o === 2 && tf(i, e, t, n, r, s) : Mr(fi(i), e, t, n, r, s, 1);
      break;
    }
  }
}
function $u(i) {
  const e = i.prev, t = i, n = i.next;
  if (gt(e, t, n) >= 0) return false;
  const r = e.x, s = t.x, o = n.x, a = e.y, l = t.y, c = n.y, h = Math.min(r, s, o), u = Math.min(a, l, c), d = Math.max(r, s, o), f = Math.max(a, l, c);
  let g = n.next;
  for (; g !== e; ) {
    if (g.x >= h && g.x <= d && g.y >= u && g.y <= f && rr(r, a, s, l, o, c, g.x, g.y) && gt(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function Qu(i, e, t, n) {
  const r = i.prev, s = i, o = i.next;
  if (gt(r, s, o) >= 0) return false;
  const a = r.x, l = s.x, c = o.x, h = r.y, u = s.y, d = o.y, f = Math.min(a, l, c), g = Math.min(h, u, d), _ = Math.max(a, l, c), m = Math.max(h, u, d), p = na(f, g, e, t, n), T = na(_, m, e, t, n);
  let E = i.prevZ, S = i.nextZ;
  for (; E && E.z >= p && S && S.z <= T; ) {
    if (E.x >= f && E.x <= _ && E.y >= g && E.y <= m && E !== r && E !== o && rr(a, h, l, u, c, d, E.x, E.y) && gt(E.prev, E, E.next) >= 0 || (E = E.prevZ, S.x >= f && S.x <= _ && S.y >= g && S.y <= m && S !== r && S !== o && rr(a, h, l, u, c, d, S.x, S.y) && gt(S.prev, S, S.next) >= 0)) return false;
    S = S.nextZ;
  }
  for (; E && E.z >= p; ) {
    if (E.x >= f && E.x <= _ && E.y >= g && E.y <= m && E !== r && E !== o && rr(a, h, l, u, c, d, E.x, E.y) && gt(E.prev, E, E.next) >= 0) return false;
    E = E.prevZ;
  }
  for (; S && S.z <= T; ) {
    if (S.x >= f && S.x <= _ && S.y >= g && S.y <= m && S !== r && S !== o && rr(a, h, l, u, c, d, S.x, S.y) && gt(S.prev, S, S.next) >= 0) return false;
    S = S.nextZ;
  }
  return true;
}
function ef(i, e) {
  let t = i;
  do {
    const n = t.prev, r = t.next.next;
    !qi(n, r) && Dc(n, t, t.next, r) && Sr(n, r) && Sr(r, n) && (e.push(n.i, t.i, r.i), yr(t), yr(t.next), t = i = r), t = t.next;
  } while (t !== i);
  return fi(t);
}
function tf(i, e, t, n, r, s) {
  let o = i;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && uf(o, a)) {
        let l = Lc(o, a);
        o = fi(o, o.next), l = fi(l, l.next), Mr(o, e, t, n, r, s, 0), Mr(l, e, t, n, r, s, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== i);
}
function nf(i, e, t, n) {
  const r = [];
  for (let s = 0, o = e.length; s < o; s++) {
    const a = e[s] * n, l = s < o - 1 ? e[s + 1] * n : i.length, c = Cc(i, a, l, n, false);
    c === c.next && (c.steiner = true), r.push(hf(c));
  }
  r.sort(rf);
  for (let s = 0; s < r.length; s++) t = sf(r[s], t);
  return t;
}
function rf(i, e) {
  let t = i.x - e.x;
  if (t === 0 && (t = i.y - e.y, t === 0)) {
    const n = (i.next.y - i.y) / (i.next.x - i.x), r = (e.next.y - e.y) / (e.next.x - e.x);
    t = n - r;
  }
  return t;
}
function sf(i, e) {
  const t = of(i, e);
  if (!t) return e;
  const n = Lc(t, i);
  return fi(n, n.next), fi(t, t.next);
}
function of(i, e) {
  let t = e;
  const n = i.x, r = i.y;
  let s = -1 / 0, o;
  if (qi(i, t)) return t;
  do {
    if (qi(i, t.next)) return t.next;
    if (r <= t.y && r >= t.next.y && t.next.y !== t.y) {
      const u = t.x + (r - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (u <= n && u > s && (s = u, o = t.x < t.next.x ? t : t.next, u === n)) return o;
    }
    t = t.next;
  } while (t !== e);
  if (!o) return null;
  const a = o, l = o.x, c = o.y;
  let h = 1 / 0;
  t = o;
  do {
    if (n >= t.x && t.x >= l && n !== t.x && Pc(r < c ? n : s, r, l, c, r < c ? s : n, r, t.x, t.y)) {
      const u = Math.abs(r - t.y) / (n - t.x);
      Sr(t, i) && (u < h || u === h && (t.x > o.x || t.x === o.x && af(o, t))) && (o = t, h = u);
    }
    t = t.next;
  } while (t !== a);
  return o;
}
function af(i, e) {
  return gt(i.prev, i, e.prev) < 0 && gt(e.next, i, i.next) < 0;
}
function lf(i, e, t, n) {
  let r = i;
  do
    r.z === 0 && (r.z = na(r.x, r.y, e, t, n)), r.prevZ = r.prev, r.nextZ = r.next, r = r.next;
  while (r !== i);
  r.prevZ.nextZ = null, r.prevZ = null, cf(r);
}
function cf(i) {
  let e, t = 1;
  do {
    let n = i, r;
    i = null;
    let s = null;
    for (e = 0; n; ) {
      e++;
      let o = n, a = 0;
      for (let c = 0; c < t && (a++, o = o.nextZ, !!o); c++) ;
      let l = t;
      for (; a > 0 || l > 0 && o; ) a !== 0 && (l === 0 || !o || n.z <= o.z) ? (r = n, n = n.nextZ, a--) : (r = o, o = o.nextZ, l--), s ? s.nextZ = r : i = r, r.prevZ = s, s = r;
      n = o;
    }
    s.nextZ = null, t *= 2;
  } while (e > 1);
  return i;
}
function na(i, e, t, n, r) {
  return i = (i - t) * r | 0, e = (e - n) * r | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765, i | e << 1;
}
function hf(i) {
  let e = i, t = i;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== i);
  return t;
}
function Pc(i, e, t, n, r, s, o, a) {
  return (r - o) * (e - a) >= (i - o) * (s - a) && (i - o) * (n - a) >= (t - o) * (e - a) && (t - o) * (s - a) >= (r - o) * (n - a);
}
function rr(i, e, t, n, r, s, o, a) {
  return !(i === o && e === a) && Pc(i, e, t, n, r, s, o, a);
}
function uf(i, e) {
  return i.next.i !== e.i && i.prev.i !== e.i && !ff(i, e) && (Sr(i, e) && Sr(e, i) && df(i, e) && (gt(i.prev, i, e.prev) || gt(i, e.prev, e)) || qi(i, e) && gt(i.prev, i, i.next) > 0 && gt(e.prev, e, e.next) > 0);
}
function gt(i, e, t) {
  return (e.y - i.y) * (t.x - e.x) - (e.x - i.x) * (t.y - e.y);
}
function qi(i, e) {
  return i.x === e.x && i.y === e.y;
}
function Dc(i, e, t, n) {
  const r = Zr(gt(i, e, t)), s = Zr(gt(i, e, n)), o = Zr(gt(t, n, i)), a = Zr(gt(t, n, e));
  return !!(r !== s && o !== a || r === 0 && Kr(i, t, e) || s === 0 && Kr(i, n, e) || o === 0 && Kr(t, i, n) || a === 0 && Kr(t, e, n));
}
function Kr(i, e, t) {
  return e.x <= Math.max(i.x, t.x) && e.x >= Math.min(i.x, t.x) && e.y <= Math.max(i.y, t.y) && e.y >= Math.min(i.y, t.y);
}
function Zr(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function ff(i, e) {
  let t = i;
  do {
    if (t.i !== i.i && t.next.i !== i.i && t.i !== e.i && t.next.i !== e.i && Dc(t, t.next, i, e)) return true;
    t = t.next;
  } while (t !== i);
  return false;
}
function Sr(i, e) {
  return gt(i.prev, i, i.next) < 0 ? gt(i, e, i.next) >= 0 && gt(i, i.prev, e) >= 0 : gt(i, e, i.prev) < 0 || gt(i, i.next, e) < 0;
}
function df(i, e) {
  let t = i, n = false;
  const r = (i.x + e.x) / 2, s = (i.y + e.y) / 2;
  do
    t.y > s != t.next.y > s && t.next.y !== t.y && r < (t.next.x - t.x) * (s - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
  while (t !== i);
  return n;
}
function Lc(i, e) {
  const t = ia(i.i, i.x, i.y), n = ia(e.i, e.x, e.y), r = i.next, s = e.prev;
  return i.next = e, e.prev = i, t.next = r, r.prev = t, n.next = t, t.prev = n, s.next = n, n.prev = s, n;
}
function dl(i, e, t, n) {
  const r = ia(i, e, t);
  return n ? (r.next = n.next, r.prev = n, n.next.prev = r, n.next = r) : (r.prev = r, r.next = r), r;
}
function yr(i) {
  i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function ia(i, e, t) {
  return { i, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function pf(i, e, t, n) {
  let r = 0;
  for (let s = e, o = t - n; s < t; s += n) r += (i[o] - i[s]) * (i[s + 1] + i[o + 1]), o = s;
  return r;
}
class mf {
  static triangulate(e, t, n = 2) {
    return Ju(e, t, n);
  }
}
class Ni {
  static area(e) {
    const t = e.length;
    let n = 0;
    for (let r = t - 1, s = 0; s < t; r = s++) n += e[r].x * e[s].y - e[s].x * e[r].y;
    return n * 0.5;
  }
  static isClockWise(e) {
    return Ni.area(e) < 0;
  }
  static triangulateShape(e, t) {
    const n = [], r = [], s = [];
    pl(e), ml(n, e);
    let o = e.length;
    t.forEach(pl);
    for (let l = 0; l < t.length; l++) r.push(o), o += t[l].length, ml(n, t[l]);
    const a = mf.triangulate(n, r);
    for (let l = 0; l < a.length; l += 3) s.push(a.slice(l, l + 3));
    return s;
  }
}
function pl(i) {
  const e = i.length;
  e > 2 && i[e - 1].equals(i[0]) && i.pop();
}
function ml(i, e) {
  for (let t = 0; t < e.length; t++) i.push(e[t].x), i.push(e[t].y);
}
class ba extends Ft {
  constructor(e = new Rc([new pe(0.5, 0.5), new pe(-0.5, 0.5), new pe(-0.5, -0.5), new pe(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    const n = this, r = [], s = [];
    for (let a = 0, l = e.length; a < l; a++) {
      const c = e[a];
      o(c);
    }
    this.setAttribute("position", new dt(r, 3)), this.setAttribute("uv", new dt(s, 2)), this.computeVertexNormals();
    function o(a) {
      const l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, u = t.depth !== void 0 ? t.depth : 1;
      let d = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, f = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : f - 0.1, _ = t.bevelOffset !== void 0 ? t.bevelOffset : 0, m = t.bevelSegments !== void 0 ? t.bevelSegments : 3;
      const p = t.extrudePath, T = t.UVGenerator !== void 0 ? t.UVGenerator : gf;
      let E, S = false, C, R, A, I;
      p && (E = p.getSpacedPoints(h), S = true, d = false, C = p.computeFrenetFrames(h, false), R = new N(), A = new N(), I = new N()), d || (m = 0, f = 0, g = 0, _ = 0);
      const v = a.extractPoints(c);
      let x = v.shape;
      const w = v.holes;
      if (!Ni.isClockWise(x)) {
        x = x.reverse();
        for (let B = 0, O = w.length; B < O; B++) {
          const X = w[B];
          Ni.isClockWise(X) && (w[B] = X.reverse());
        }
      }
      function U(B) {
        const X = 10000000000000001e-36;
        let j = B[0];
        for (let se = 1; se <= B.length; se++) {
          const ne = se % B.length, le = B[ne], Oe = le.x - j.x, Ne = le.y - j.y, b = Oe * Oe + Ne * Ne, M = Math.max(Math.abs(le.x), Math.abs(le.y), Math.abs(j.x), Math.abs(j.y)), W = X * M * M;
          if (b <= W) {
            B.splice(ne, 1), se--;
            continue;
          }
          j = le;
        }
      }
      U(x), w.forEach(U);
      const D = w.length, H = x;
      for (let B = 0; B < D; B++) {
        const O = w[B];
        x = x.concat(O);
      }
      function k(B, O, X) {
        return O || console.error("THREE.ExtrudeGeometry: vec does not exist"), B.clone().addScaledVector(O, X);
      }
      const q = x.length;
      function G(B, O, X) {
        let j, se, ne;
        const le = B.x - O.x, Oe = B.y - O.y, Ne = X.x - B.x, b = X.y - B.y, M = le * le + Oe * Oe, W = le * b - Oe * Ne;
        if (Math.abs(W) > Number.EPSILON) {
          const J = Math.sqrt(M), oe = Math.sqrt(Ne * Ne + b * b), Q = O.x - Oe / J, Le = O.y + le / J, me = X.x - b / oe, Re = X.y + Ne / oe, Ce = ((me - Q) * b - (Re - Le) * Ne) / (le * b - Oe * Ne);
          j = Q + le * Ce - B.x, se = Le + Oe * Ce - B.y;
          const ce = j * j + se * se;
          if (ce <= 2) return new pe(j, se);
          ne = Math.sqrt(ce / 2);
        } else {
          let J = false;
          le > Number.EPSILON ? Ne > Number.EPSILON && (J = true) : le < -Number.EPSILON ? Ne < -Number.EPSILON && (J = true) : Math.sign(Oe) === Math.sign(b) && (J = true), J ? (j = -Oe, se = le, ne = Math.sqrt(M)) : (j = le, se = Oe, ne = Math.sqrt(M / 2));
        }
        return new pe(j / ne, se / ne);
      }
      const te = [];
      for (let B = 0, O = H.length, X = O - 1, j = B + 1; B < O; B++, X++, j++) X === O && (X = 0), j === O && (j = 0), te[B] = G(H[B], H[X], H[j]);
      const $ = [];
      let ae, we = te.concat();
      for (let B = 0, O = D; B < O; B++) {
        const X = w[B];
        ae = [];
        for (let j = 0, se = X.length, ne = se - 1, le = j + 1; j < se; j++, ne++, le++) ne === se && (ne = 0), le === se && (le = 0), ae[j] = G(X[j], X[ne], X[le]);
        $.push(ae), we = we.concat(ae);
      }
      let fe;
      if (m === 0) fe = Ni.triangulateShape(H, w);
      else {
        const B = [], O = [];
        for (let X = 0; X < m; X++) {
          const j = X / m, se = f * Math.cos(j * Math.PI / 2), ne = g * Math.sin(j * Math.PI / 2) + _;
          for (let le = 0, Oe = H.length; le < Oe; le++) {
            const Ne = k(H[le], te[le], ne);
            De(Ne.x, Ne.y, -se), j === 0 && B.push(Ne);
          }
          for (let le = 0, Oe = D; le < Oe; le++) {
            const Ne = w[le];
            ae = $[le];
            const b = [];
            for (let M = 0, W = Ne.length; M < W; M++) {
              const J = k(Ne[M], ae[M], ne);
              De(J.x, J.y, -se), j === 0 && b.push(J);
            }
            j === 0 && O.push(b);
          }
        }
        fe = Ni.triangulateShape(B, O);
      }
      const Xe = fe.length, qe = g + _;
      for (let B = 0; B < q; B++) {
        const O = d ? k(x[B], we[B], qe) : x[B];
        S ? (A.copy(C.normals[0]).multiplyScalar(O.x), R.copy(C.binormals[0]).multiplyScalar(O.y), I.copy(E[0]).add(A).add(R), De(I.x, I.y, I.z)) : De(O.x, O.y, 0);
      }
      for (let B = 1; B <= h; B++) for (let O = 0; O < q; O++) {
        const X = d ? k(x[O], we[O], qe) : x[O];
        S ? (A.copy(C.normals[B]).multiplyScalar(X.x), R.copy(C.binormals[B]).multiplyScalar(X.y), I.copy(E[B]).add(A).add(R), De(I.x, I.y, I.z)) : De(X.x, X.y, u / h * B);
      }
      for (let B = m - 1; B >= 0; B--) {
        const O = B / m, X = f * Math.cos(O * Math.PI / 2), j = g * Math.sin(O * Math.PI / 2) + _;
        for (let se = 0, ne = H.length; se < ne; se++) {
          const le = k(H[se], te[se], j);
          De(le.x, le.y, u + X);
        }
        for (let se = 0, ne = w.length; se < ne; se++) {
          const le = w[se];
          ae = $[se];
          for (let Oe = 0, Ne = le.length; Oe < Ne; Oe++) {
            const b = k(le[Oe], ae[Oe], j);
            S ? De(b.x, b.y + E[h - 1].y, E[h - 1].x + X) : De(b.x, b.y, u + X);
          }
        }
      }
      ee(), re();
      function ee() {
        const B = r.length / 3;
        if (d) {
          let O = 0, X = q * O;
          for (let j = 0; j < Xe; j++) {
            const se = fe[j];
            be(se[2] + X, se[1] + X, se[0] + X);
          }
          O = h + m * 2, X = q * O;
          for (let j = 0; j < Xe; j++) {
            const se = fe[j];
            be(se[0] + X, se[1] + X, se[2] + X);
          }
        } else {
          for (let O = 0; O < Xe; O++) {
            const X = fe[O];
            be(X[2], X[1], X[0]);
          }
          for (let O = 0; O < Xe; O++) {
            const X = fe[O];
            be(X[0] + q * h, X[1] + q * h, X[2] + q * h);
          }
        }
        n.addGroup(B, r.length / 3 - B, 0);
      }
      function re() {
        const B = r.length / 3;
        let O = 0;
        ye(H, O), O += H.length;
        for (let X = 0, j = w.length; X < j; X++) {
          const se = w[X];
          ye(se, O), O += se.length;
        }
        n.addGroup(B, r.length / 3 - B, 1);
      }
      function ye(B, O) {
        let X = B.length;
        for (; --X >= 0; ) {
          const j = X;
          let se = X - 1;
          se < 0 && (se = B.length - 1);
          for (let ne = 0, le = h + m * 2; ne < le; ne++) {
            const Oe = q * ne, Ne = q * (ne + 1), b = O + j + Oe, M = O + se + Oe, W = O + se + Ne, J = O + j + Ne;
            Ze(b, M, W, J);
          }
        }
      }
      function De(B, O, X) {
        l.push(B), l.push(O), l.push(X);
      }
      function be(B, O, X) {
        it(B), it(O), it(X);
        const j = r.length / 3, se = T.generateTopUV(n, r, j - 3, j - 2, j - 1);
        P(se[0]), P(se[1]), P(se[2]);
      }
      function Ze(B, O, X, j) {
        it(B), it(O), it(j), it(O), it(X), it(j);
        const se = r.length / 3, ne = T.generateSideWallUV(n, r, se - 6, se - 3, se - 2, se - 1);
        P(ne[0]), P(ne[1]), P(ne[3]), P(ne[1]), P(ne[2]), P(ne[3]);
      }
      function it(B) {
        r.push(l[B * 3 + 0]), r.push(l[B * 3 + 1]), r.push(l[B * 3 + 2]);
      }
      function P(B) {
        s.push(B.x), s.push(B.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    const e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
    return _f(t, n, e);
  }
  static fromJSON(e, t) {
    const n = [];
    for (let s = 0, o = e.shapes.length; s < o; s++) {
      const a = t[e.shapes[s]];
      n.push(a);
    }
    const r = e.options.extrudePath;
    return r !== void 0 && (e.options.extrudePath = new ta[r.type]().fromJSON(r)), new ba(n, e.options);
  }
}
const gf = { generateTopUV: function(i, e, t, n, r) {
  const s = e[t * 3], o = e[t * 3 + 1], a = e[n * 3], l = e[n * 3 + 1], c = e[r * 3], h = e[r * 3 + 1];
  return [new pe(s, o), new pe(a, l), new pe(c, h)];
}, generateSideWallUV: function(i, e, t, n, r, s) {
  const o = e[t * 3], a = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], h = e[n * 3 + 1], u = e[n * 3 + 2], d = e[r * 3], f = e[r * 3 + 1], g = e[r * 3 + 2], _ = e[s * 3], m = e[s * 3 + 1], p = e[s * 3 + 2];
  return Math.abs(a - h) < Math.abs(o - c) ? [new pe(o, 1 - l), new pe(c, 1 - u), new pe(d, 1 - g), new pe(_, 1 - p)] : [new pe(a, 1 - l), new pe(h, 1 - u), new pe(f, 1 - g), new pe(m, 1 - p)];
} };
function _f(i, e, t) {
  if (t.shapes = [], Array.isArray(i)) for (let n = 0, r = i.length; n < r; n++) {
    const s = i[n];
    t.shapes.push(s.uuid);
  }
  else t.shapes.push(i.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
class qn extends Ft {
  constructor(e = 1, t = 1, n = 1, r = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: r };
    const s = e / 2, o = t / 2, a = Math.floor(n), l = Math.floor(r), c = a + 1, h = l + 1, u = e / a, d = t / l, f = [], g = [], _ = [], m = [];
    for (let p = 0; p < h; p++) {
      const T = p * d - o;
      for (let E = 0; E < c; E++) {
        const S = E * u - s;
        g.push(S, -T, 0), _.push(0, 0, 1), m.push(E / a), m.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++) for (let T = 0; T < a; T++) {
      const E = T + c * p, S = T + c * (p + 1), C = T + 1 + c * (p + 1), R = T + 1 + c * p;
      f.push(E, S, R), f.push(S, C, R);
    }
    this.setIndex(f), this.setAttribute("position", new dt(g, 3)), this.setAttribute("normal", new dt(_, 3)), this.setAttribute("uv", new dt(m, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new qn(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}
class ds extends Ft {
  constructor(e = 1, t = 0.4, n = 12, r = 48, s = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: n, tubularSegments: r, arc: s }, n = Math.floor(n), r = Math.floor(r);
    const o = [], a = [], l = [], c = [], h = new N(), u = new N(), d = new N();
    for (let f = 0; f <= n; f++) for (let g = 0; g <= r; g++) {
      const _ = g / r * s, m = f / n * Math.PI * 2;
      u.x = (e + t * Math.cos(m)) * Math.cos(_), u.y = (e + t * Math.cos(m)) * Math.sin(_), u.z = t * Math.sin(m), a.push(u.x, u.y, u.z), h.x = e * Math.cos(_), h.y = e * Math.sin(_), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(g / r), c.push(f / n);
    }
    for (let f = 1; f <= n; f++) for (let g = 1; g <= r; g++) {
      const _ = (r + 1) * f + g - 1, m = (r + 1) * (f - 1) + g - 1, p = (r + 1) * (f - 1) + g, T = (r + 1) * f + g;
      o.push(_, m, T), o.push(m, p, T);
    }
    this.setIndex(o), this.setAttribute("position", new dt(a, 3)), this.setAttribute("normal", new dt(l, 3)), this.setAttribute("uv", new dt(c, 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new ds(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
}
class vf extends gi {
  constructor(e) {
    super(), this.isShadowMaterial = true, this.type = "ShadowMaterial", this.color = new Je(0), this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.fog = e.fog, this;
  }
}
class xn extends gi {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Je(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Je(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = uc, this.normalScale = new pe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Sn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}
class xf extends gi {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Ih, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
  }
}
class Mf extends gi {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
  }
}
const io = { enabled: false, files: {}, add: function(i, e) {
  this.enabled !== false && (this.files[i] = e);
}, get: function(i) {
  if (this.enabled !== false) return this.files[i];
}, remove: function(i) {
  delete this.files[i];
}, clear: function() {
  this.files = {};
} };
class Sf {
  constructor(e, t, n) {
    const r = this;
    let s = false, o = 0, a = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {
      a++, s === false && r.onStart !== void 0 && r.onStart(h, o, a), s = true;
    }, this.itemEnd = function(h) {
      o++, r.onProgress !== void 0 && r.onProgress(h, o, a), o === a && (s = false, r.onLoad !== void 0 && r.onLoad());
    }, this.itemError = function(h) {
      r.onError !== void 0 && r.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, u) {
      return c.push(h, u), this;
    }, this.removeHandler = function(h) {
      const u = c.indexOf(h);
      return u !== -1 && c.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, d = c.length; u < d; u += 2) {
        const f = c[u], g = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}
const Uc = new Sf();
class Ta {
  constructor(e) {
    this.manager = e !== void 0 ? e : Uc, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(e, t) {
    const n = this;
    return new Promise(function(r, s) {
      n.load(e, r, t, s);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  abort() {
    return this;
  }
}
Ta.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Di = /* @__PURE__ */ new WeakMap();
class yf extends Ta {
  constructor(e) {
    super(e);
  }
  load(e, t, n, r) {
    this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
    const s = this, o = io.get(`image:${e}`);
    if (o !== void 0) {
      if (o.complete === true) s.manager.itemStart(e), setTimeout(function() {
        t && t(o), s.manager.itemEnd(e);
      }, 0);
      else {
        let u = Di.get(o);
        u === void 0 && (u = [], Di.set(o, u)), u.push({ onLoad: t, onError: r });
      }
      return o;
    }
    const a = vr("img");
    function l() {
      h(), t && t(this);
      const u = Di.get(this) || [];
      for (let d = 0; d < u.length; d++) {
        const f = u[d];
        f.onLoad && f.onLoad(this);
      }
      Di.delete(this), s.manager.itemEnd(e);
    }
    function c(u) {
      h(), r && r(u), io.remove(`image:${e}`);
      const d = Di.get(this) || [];
      for (let f = 0; f < d.length; f++) {
        const g = d[f];
        g.onError && g.onError(u);
      }
      Di.delete(this), s.manager.itemError(e), s.manager.itemEnd(e);
    }
    function h() {
      a.removeEventListener("load", l, false), a.removeEventListener("error", c, false);
    }
    return a.addEventListener("load", l, false), a.addEventListener("error", c, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), io.add(`image:${e}`, a), s.manager.itemStart(e), a.src = e, a;
  }
}
class Ic extends Ta {
  constructor(e) {
    super(e);
  }
  load(e, t, n, r) {
    const s = new It(), o = new yf(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(e, function(a) {
      s.image = a, s.needsUpdate = true, t !== void 0 && t(s);
    }, n, r), s;
  }
}
class Nc extends Rt {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Je(e), this.intensity = t;
  }
  dispose() {
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid), t;
  }
}
class Ef extends Nc {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Rt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Je(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}
const ro = new ut(), gl = new N(), _l = new N();
class bf {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new pe(512, 512), this.mapType = Mn, this.map = null, this.mapPass = null, this.matrix = new ut(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new xa(), this._frameExtents = new pe(1, 1), this._viewportCount = 1, this._viewports = [new xt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    const t = this.camera, n = this.matrix;
    gl.setFromMatrixPosition(e.matrixWorld), t.position.copy(gl), _l.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(_l), t.updateMatrixWorld(), ro.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ro, t.coordinateSystem, t.reversedDepth), t.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1), n.multiply(ro);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const e = {};
    return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
  }
}
class Fc extends xc {
  constructor(e = -1, t = 1, n = 1, r = -1, s = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = s, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, r, s, o) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = s, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2;
    let s = n - e, o = n + e, a = r + t, l = r - t;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      s += c * this.view.offsetX, o = s + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(s, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    const t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}
class Tf extends bf {
  constructor() {
    super(new Fc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}
class wf extends Nc {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Rt.DEFAULT_UP), this.updateMatrix(), this.target = new Rt(), this.shadow = new Tf();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
}
class Af extends tn {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e;
  }
}
const vl = new ut();
class xl {
  constructor(e, t, n = 0, r = 1 / 0) {
    this.ray = new xs(e, t), this.near = n, this.far = r, this.camera = null, this.layers = new _a(), this.params = { Mesh: {}, Line: { threshold: 1 }, LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(e, t) {
    this.ray.set(e, t);
  }
  setFromCamera(e, t) {
    t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(), this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, (t.near + t.far) / (t.near - t.far)).unproject(t), this.ray.direction.set(0, 0, -1).transformDirection(t.matrixWorld), this.camera = t) : console.error("THREE.Raycaster: Unsupported camera type: " + t.type);
  }
  setFromXRController(e) {
    return vl.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(vl), this;
  }
  intersectObject(e, t = true, n = []) {
    return ra(e, this, n, t), n.sort(Ml), n;
  }
  intersectObjects(e, t = true, n = []) {
    for (let r = 0, s = e.length; r < s; r++) ra(e[r], this, n, t);
    return n.sort(Ml), n;
  }
}
function Ml(i, e) {
  return i.distance - e.distance;
}
function ra(i, e, t, n) {
  let r = true;
  if (i.layers.test(e.layers) && i.raycast(e, t) === false && (r = false), r === true && n === true) {
    const s = i.children;
    for (let o = 0, a = s.length; o < a; o++) ra(s[o], e, t, true);
  }
}
class Sl {
  constructor(e = 1, t = 0, n = 0) {
    this.radius = e, this.phi = t, this.theta = n;
  }
  set(e, t, n) {
    return this.radius = e, this.phi = t, this.theta = n, this;
  }
  copy(e) {
    return this.radius = e.radius, this.phi = e.phi, this.theta = e.theta, this;
  }
  makeSafe() {
    return this.phi = Ke(this.phi, 1e-6, Math.PI - 1e-6), this;
  }
  setFromVector3(e) {
    return this.setFromCartesianCoords(e.x, e.y, e.z);
  }
  setFromCartesianCoords(e, t, n) {
    return this.radius = Math.sqrt(e * e + t * t + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(e, n), this.phi = Math.acos(Ke(t / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Jr = new mi();
class Rf extends Ou {
  constructor(e, t = 16776960) {
    const n = new Uint16Array([0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7]), r = new Float32Array(24), s = new Ft();
    s.setIndex(new Nt(n, 1)), s.setAttribute("position", new Nt(r, 3)), super(s, new Sc({ color: t, toneMapped: false })), this.object = e, this.type = "BoxHelper", this.matrixAutoUpdate = false, this.update();
  }
  update() {
    if (this.object !== void 0 && Jr.setFromObject(this.object), Jr.isEmpty()) return;
    const e = Jr.min, t = Jr.max, n = this.geometry.attributes.position, r = n.array;
    r[0] = t.x, r[1] = t.y, r[2] = t.z, r[3] = e.x, r[4] = t.y, r[5] = t.z, r[6] = e.x, r[7] = e.y, r[8] = t.z, r[9] = t.x, r[10] = e.y, r[11] = t.z, r[12] = t.x, r[13] = t.y, r[14] = e.z, r[15] = e.x, r[16] = t.y, r[17] = e.z, r[18] = e.x, r[19] = e.y, r[20] = e.z, r[21] = t.x, r[22] = e.y, r[23] = e.z, n.needsUpdate = true, this.geometry.computeBoundingSphere();
  }
  setFromObject(e) {
    return this.object = e, this.update(), this;
  }
  copy(e, t) {
    return super.copy(e, t), this.object = e.object, this;
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose();
  }
}
class Cf extends di {
  constructor(e, t = null) {
    super(), this.object = e, this.domElement = t, this.enabled = true, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect(e) {
    if (e === void 0) {
      console.warn("THREE.Controls: connect() now requires an element.");
      return;
    }
    this.domElement !== null && this.disconnect(), this.domElement = e;
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
}
function yl(i, e, t, n) {
  const r = Pf(n);
  switch (t) {
    case ac:
      return i * e;
    case cc:
      return i * e / r.components * r.byteLength;
    case fa:
      return i * e / r.components * r.byteLength;
    case hc:
      return i * e * 2 / r.components * r.byteLength;
    case da:
      return i * e * 2 / r.components * r.byteLength;
    case lc:
      return i * e * 3 / r.components * r.byteLength;
    case ln:
      return i * e * 4 / r.components * r.byteLength;
    case pa:
      return i * e * 4 / r.components * r.byteLength;
    case ns:
    case is:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case rs:
    case ss:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ao:
    case Co:
      return Math.max(i, 16) * Math.max(e, 8) / 4;
    case wo:
    case Ro:
      return Math.max(i, 8) * Math.max(e, 8) / 2;
    case Po:
    case Do:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Lo:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Uo:
      return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Io:
      return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case No:
      return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Fo:
      return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Oo:
      return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case ko:
      return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Bo:
      return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case zo:
      return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Ho:
      return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Vo:
      return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Go:
      return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Wo:
      return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case Xo:
      return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case jo:
      return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case qo:
    case Yo:
    case Ko:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
    case Zo:
    case Jo:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
    case $o:
    case Qo:
      return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Pf(i) {
  switch (i) {
    case Mn:
    case ic:
      return { byteLength: 1, components: 1 };
    case dr:
    case rc:
    case Tr:
      return { byteLength: 2, components: 1 };
    case ha:
    case ua:
      return { byteLength: 2, components: 4 };
    case ci:
    case ca:
    case Ln:
      return { byteLength: 4, components: 1 };
    case sc:
    case oc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: la } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = la);
function Oc() {
  let i = null, e = false, t = null, n = null;
  function r(s, o) {
    t(s, o), n = i.requestAnimationFrame(r);
  }
  return { start: function() {
    e !== true && t !== null && (n = i.requestAnimationFrame(r), e = true);
  }, stop: function() {
    i.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(s) {
    t = s;
  }, setContext: function(s) {
    i = s;
  } };
}
function Df(i) {
  const e = /* @__PURE__ */ new WeakMap();
  function t(a, l) {
    const c = a.array, h = a.usage, u = c.byteLength, d = i.createBuffer();
    i.bindBuffer(l, d), i.bufferData(l, c, h), a.onUploadCallback();
    let f;
    if (c instanceof Float32Array) f = i.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) f = i.HALF_FLOAT;
    else if (c instanceof Uint16Array) a.isFloat16BufferAttribute ? f = i.HALF_FLOAT : f = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) f = i.SHORT;
    else if (c instanceof Uint32Array) f = i.UNSIGNED_INT;
    else if (c instanceof Int32Array) f = i.INT;
    else if (c instanceof Int8Array) f = i.BYTE;
    else if (c instanceof Uint8Array) f = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) f = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: d, type: f, bytesPerElement: c.BYTES_PER_ELEMENT, version: a.version, size: u };
  }
  function n(a, l, c) {
    const h = l.array, u = l.updateRanges;
    if (i.bindBuffer(c, a), u.length === 0) i.bufferSubData(c, 0, h);
    else {
      u.sort((f, g) => f.start - g.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        const g = u[d], _ = u[f];
        _.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, _.start + _.count - g.start) : (++d, u[d] = _);
      }
      u.length = d + 1;
      for (let f = 0, g = u.length; f < g; f++) {
        const _ = u[f];
        i.bufferSubData(c, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function r(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function s(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = e.get(a);
    l && (i.deleteBuffer(l.buffer), e.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = e.get(a);
      (!h || h.version < a.version) && e.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
      return;
    }
    const c = e.get(a);
    if (c === void 0) e.set(a, t(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return { get: r, remove: s, update: o };
}
var Lf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Uf = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, If = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Nf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Ff = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Of = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, kf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Bf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, zf = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Hf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Vf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Gf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Wf = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Xf = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, jf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, qf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Yf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Kf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Zf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Jf = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, $f = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Qf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, ed = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, td = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, nd = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, id = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, rd = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, sd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, od = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, ad = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, ld = "gl_FragColor = linearToOutputTexel( gl_FragColor );", cd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, hd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, ud = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, fd = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, dd = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, pd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, md = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, gd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, _d = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, vd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, xd = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Md = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Sd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, yd = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Ed = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, bd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Td = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, wd = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Ad = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Rd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Cd = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Pd = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Dd = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Ld = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Ud = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Id = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Nd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Fd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Od = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, kd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Bd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, zd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Hd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Vd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Gd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Wd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Xd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, jd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, qd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Yd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Kd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Zd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Jd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, $d = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Qd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, ep = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, tp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, np = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, ip = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, rp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, sp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, op = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, ap = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, lp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, cp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, hp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, up = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, fp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, dp = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, pp = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, mp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, gp = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, _p = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, vp = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, xp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Mp = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Sp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, yp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Ep = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, bp = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Tp = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, wp = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Ap = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Rp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Cp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Pp = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Dp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Lp = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Up = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Ip = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Np = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Fp = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Op = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, kp = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Bp = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, zp = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Hp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Vp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Gp = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Wp = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Xp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, jp = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, qp = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Yp = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Kp = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Zp = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Jp = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, $p = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Qp = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, em = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, tm = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, nm = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, im = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, rm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, sm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, om = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, am = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, lm = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, cm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, hm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ye = { alphahash_fragment: Lf, alphahash_pars_fragment: Uf, alphamap_fragment: If, alphamap_pars_fragment: Nf, alphatest_fragment: Ff, alphatest_pars_fragment: Of, aomap_fragment: kf, aomap_pars_fragment: Bf, batching_pars_vertex: zf, batching_vertex: Hf, begin_vertex: Vf, beginnormal_vertex: Gf, bsdfs: Wf, iridescence_fragment: Xf, bumpmap_pars_fragment: jf, clipping_planes_fragment: qf, clipping_planes_pars_fragment: Yf, clipping_planes_pars_vertex: Kf, clipping_planes_vertex: Zf, color_fragment: Jf, color_pars_fragment: $f, color_pars_vertex: Qf, color_vertex: ed, common: td, cube_uv_reflection_fragment: nd, defaultnormal_vertex: id, displacementmap_pars_vertex: rd, displacementmap_vertex: sd, emissivemap_fragment: od, emissivemap_pars_fragment: ad, colorspace_fragment: ld, colorspace_pars_fragment: cd, envmap_fragment: hd, envmap_common_pars_fragment: ud, envmap_pars_fragment: fd, envmap_pars_vertex: dd, envmap_physical_pars_fragment: bd, envmap_vertex: pd, fog_vertex: md, fog_pars_vertex: gd, fog_fragment: _d, fog_pars_fragment: vd, gradientmap_pars_fragment: xd, lightmap_pars_fragment: Md, lights_lambert_fragment: Sd, lights_lambert_pars_fragment: yd, lights_pars_begin: Ed, lights_toon_fragment: Td, lights_toon_pars_fragment: wd, lights_phong_fragment: Ad, lights_phong_pars_fragment: Rd, lights_physical_fragment: Cd, lights_physical_pars_fragment: Pd, lights_fragment_begin: Dd, lights_fragment_maps: Ld, lights_fragment_end: Ud, logdepthbuf_fragment: Id, logdepthbuf_pars_fragment: Nd, logdepthbuf_pars_vertex: Fd, logdepthbuf_vertex: Od, map_fragment: kd, map_pars_fragment: Bd, map_particle_fragment: zd, map_particle_pars_fragment: Hd, metalnessmap_fragment: Vd, metalnessmap_pars_fragment: Gd, morphinstance_vertex: Wd, morphcolor_vertex: Xd, morphnormal_vertex: jd, morphtarget_pars_vertex: qd, morphtarget_vertex: Yd, normal_fragment_begin: Kd, normal_fragment_maps: Zd, normal_pars_fragment: Jd, normal_pars_vertex: $d, normal_vertex: Qd, normalmap_pars_fragment: ep, clearcoat_normal_fragment_begin: tp, clearcoat_normal_fragment_maps: np, clearcoat_pars_fragment: ip, iridescence_pars_fragment: rp, opaque_fragment: sp, packing: op, premultiplied_alpha_fragment: ap, project_vertex: lp, dithering_fragment: cp, dithering_pars_fragment: hp, roughnessmap_fragment: up, roughnessmap_pars_fragment: fp, shadowmap_pars_fragment: dp, shadowmap_pars_vertex: pp, shadowmap_vertex: mp, shadowmask_pars_fragment: gp, skinbase_vertex: _p, skinning_pars_vertex: vp, skinning_vertex: xp, skinnormal_vertex: Mp, specularmap_fragment: Sp, specularmap_pars_fragment: yp, tonemapping_fragment: Ep, tonemapping_pars_fragment: bp, transmission_fragment: Tp, transmission_pars_fragment: wp, uv_pars_fragment: Ap, uv_pars_vertex: Rp, uv_vertex: Cp, worldpos_vertex: Pp, background_vert: Dp, background_frag: Lp, backgroundCube_vert: Up, backgroundCube_frag: Ip, cube_vert: Np, cube_frag: Fp, depth_vert: Op, depth_frag: kp, distanceRGBA_vert: Bp, distanceRGBA_frag: zp, equirect_vert: Hp, equirect_frag: Vp, linedashed_vert: Gp, linedashed_frag: Wp, meshbasic_vert: Xp, meshbasic_frag: jp, meshlambert_vert: qp, meshlambert_frag: Yp, meshmatcap_vert: Kp, meshmatcap_frag: Zp, meshnormal_vert: Jp, meshnormal_frag: $p, meshphong_vert: Qp, meshphong_frag: em, meshphysical_vert: tm, meshphysical_frag: nm, meshtoon_vert: im, meshtoon_frag: rm, points_vert: sm, points_frag: om, shadow_vert: am, shadow_frag: lm, sprite_vert: cm, sprite_frag: hm }, _e = { common: { diffuse: { value: new Je(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new We() }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new We() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new We() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new We() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new We() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new We() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new We() }, normalScale: { value: new pe(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new We() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new We() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new We() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new We() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Je(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Je(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 }, uvTransform: { value: new We() } }, sprite: { diffuse: { value: new Je(16777215) }, opacity: { value: 1 }, center: { value: new pe(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new We() }, alphaMap: { value: null }, alphaMapTransform: { value: new We() }, alphaTest: { value: 0 } } }, dn = { basic: { uniforms: Bt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.fog]), vertexShader: Ye.meshbasic_vert, fragmentShader: Ye.meshbasic_frag }, lambert: { uniforms: Bt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, _e.lights, { emissive: { value: new Je(0) } }]), vertexShader: Ye.meshlambert_vert, fragmentShader: Ye.meshlambert_frag }, phong: { uniforms: Bt([_e.common, _e.specularmap, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, _e.lights, { emissive: { value: new Je(0) }, specular: { value: new Je(1118481) }, shininess: { value: 30 } }]), vertexShader: Ye.meshphong_vert, fragmentShader: Ye.meshphong_frag }, standard: { uniforms: Bt([_e.common, _e.envmap, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.roughnessmap, _e.metalnessmap, _e.fog, _e.lights, { emissive: { value: new Je(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ye.meshphysical_vert, fragmentShader: Ye.meshphysical_frag }, toon: { uniforms: Bt([_e.common, _e.aomap, _e.lightmap, _e.emissivemap, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.gradientmap, _e.fog, _e.lights, { emissive: { value: new Je(0) } }]), vertexShader: Ye.meshtoon_vert, fragmentShader: Ye.meshtoon_frag }, matcap: { uniforms: Bt([_e.common, _e.bumpmap, _e.normalmap, _e.displacementmap, _e.fog, { matcap: { value: null } }]), vertexShader: Ye.meshmatcap_vert, fragmentShader: Ye.meshmatcap_frag }, points: { uniforms: Bt([_e.points, _e.fog]), vertexShader: Ye.points_vert, fragmentShader: Ye.points_frag }, dashed: { uniforms: Bt([_e.common, _e.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ye.linedashed_vert, fragmentShader: Ye.linedashed_frag }, depth: { uniforms: Bt([_e.common, _e.displacementmap]), vertexShader: Ye.depth_vert, fragmentShader: Ye.depth_frag }, normal: { uniforms: Bt([_e.common, _e.bumpmap, _e.normalmap, _e.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ye.meshnormal_vert, fragmentShader: Ye.meshnormal_frag }, sprite: { uniforms: Bt([_e.sprite, _e.fog]), vertexShader: Ye.sprite_vert, fragmentShader: Ye.sprite_frag }, background: { uniforms: { uvTransform: { value: new We() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ye.background_vert, fragmentShader: Ye.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new We() } }, vertexShader: Ye.backgroundCube_vert, fragmentShader: Ye.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ye.cube_vert, fragmentShader: Ye.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Ye.equirect_vert, fragmentShader: Ye.equirect_frag }, distanceRGBA: { uniforms: Bt([_e.common, _e.displacementmap, { referencePosition: { value: new N() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ye.distanceRGBA_vert, fragmentShader: Ye.distanceRGBA_frag }, shadow: { uniforms: Bt([_e.lights, _e.fog, { color: { value: new Je(0) }, opacity: { value: 1 } }]), vertexShader: Ye.shadow_vert, fragmentShader: Ye.shadow_frag } };
dn.physical = { uniforms: Bt([dn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new We() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new We() }, clearcoatNormalScale: { value: new pe(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new We() }, dispersion: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new We() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new We() }, sheen: { value: 0 }, sheenColor: { value: new Je(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new We() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new We() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new We() }, transmissionSamplerSize: { value: new pe() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new We() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Je(0) }, specularColor: { value: new Je(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new We() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new We() }, anisotropyVector: { value: new pe() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new We() } }]), vertexShader: Ye.meshphysical_vert, fragmentShader: Ye.meshphysical_frag };
const $r = { r: 0, b: 0, g: 0 }, ti = new Sn(), um = new ut();
function fm(i, e, t, n, r, s, o) {
  const a = new Je(0);
  let l = s === true ? 0 : 1, c, h, u = null, d = 0, f = null;
  function g(E) {
    let S = E.isScene === true ? E.background : null;
    return S && S.isTexture && (S = (E.backgroundBlurriness > 0 ? t : e).get(S)), S;
  }
  function _(E) {
    let S = false;
    const C = g(E);
    C === null ? p(a, l) : C && C.isColor && (p(C, 1), S = true);
    const R = i.xr.getEnvironmentBlendMode();
    R === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : R === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || S) && (n.buffers.depth.setTest(true), n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function m(E, S) {
    const C = g(S);
    C && (C.isCubeTexture || C.mapping === _s) ? (h === void 0 && (h = new yt(new un(1, 1, 1), new jn({ name: "BackgroundCubeMaterial", uniforms: ji(dn.backgroundCube.uniforms), vertexShader: dn.backgroundCube.vertexShader, fragmentShader: dn.backgroundCube.fragmentShader, side: Xt, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(R, A, I) {
      this.matrixWorld.copyPosition(I.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), r.update(h)), ti.copy(S.backgroundRotation), ti.x *= -1, ti.y *= -1, ti.z *= -1, C.isCubeTexture && C.isRenderTargetTexture === false && (ti.y *= -1, ti.z *= -1), h.material.uniforms.envMap.value = C, h.material.uniforms.flipEnvMap.value = C.isCubeTexture && C.isRenderTargetTexture === false ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(ti)), h.material.toneMapped = tt.getTransfer(C.colorSpace) !== st, (u !== C || d !== C.version || f !== i.toneMapping) && (h.material.needsUpdate = true, u = C, d = C.version, f = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : C && C.isTexture && (c === void 0 && (c = new yt(new qn(2, 2), new jn({ name: "BackgroundMaterial", uniforms: ji(dn.background.uniforms), vertexShader: dn.background.vertexShader, fragmentShader: dn.background.fragmentShader, side: Xn, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {
      return this.uniforms.t2D.value;
    } }), r.update(c)), c.material.uniforms.t2D.value = C, c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, c.material.toneMapped = tt.getTransfer(C.colorSpace) !== st, C.matrixAutoUpdate === true && C.updateMatrix(), c.material.uniforms.uvTransform.value.copy(C.matrix), (u !== C || d !== C.version || f !== i.toneMapping) && (c.material.needsUpdate = true, u = C, d = C.version, f = i.toneMapping), c.layers.enableAll(), E.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(E, S) {
    E.getRGB($r, vc(i)), n.buffers.color.setClear($r.r, $r.g, $r.b, S, o);
  }
  function T() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(E, S = 1) {
    a.set(E), l = S, p(a, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(E) {
    l = E, p(a, l);
  }, render: _, addToRenderList: m, dispose: T };
}
function dm(i, e) {
  const t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, r = d(null);
  let s = r, o = false;
  function a(x, w, L, U, D) {
    let H = false;
    const k = u(U, L, w);
    s !== k && (s = k, c(s.object)), H = f(x, U, L, D), H && g(x, U, L, D), D !== null && e.update(D, i.ELEMENT_ARRAY_BUFFER), (H || o) && (o = false, S(x, w, L, U), D !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(D).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(x) {
    return i.bindVertexArray(x);
  }
  function h(x) {
    return i.deleteVertexArray(x);
  }
  function u(x, w, L) {
    const U = L.wireframe === true;
    let D = n[x.id];
    D === void 0 && (D = {}, n[x.id] = D);
    let H = D[w.id];
    H === void 0 && (H = {}, D[w.id] = H);
    let k = H[U];
    return k === void 0 && (k = d(l()), H[U] = k), k;
  }
  function d(x) {
    const w = [], L = [], U = [];
    for (let D = 0; D < t; D++) w[D] = 0, L[D] = 0, U[D] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: w, enabledAttributes: L, attributeDivisors: U, object: x, attributes: {}, index: null };
  }
  function f(x, w, L, U) {
    const D = s.attributes, H = w.attributes;
    let k = 0;
    const q = L.getAttributes();
    for (const G in q) if (q[G].location >= 0) {
      const $ = D[G];
      let ae = H[G];
      if (ae === void 0 && (G === "instanceMatrix" && x.instanceMatrix && (ae = x.instanceMatrix), G === "instanceColor" && x.instanceColor && (ae = x.instanceColor)), $ === void 0 || $.attribute !== ae || ae && $.data !== ae.data) return true;
      k++;
    }
    return s.attributesNum !== k || s.index !== U;
  }
  function g(x, w, L, U) {
    const D = {}, H = w.attributes;
    let k = 0;
    const q = L.getAttributes();
    for (const G in q) if (q[G].location >= 0) {
      let $ = H[G];
      $ === void 0 && (G === "instanceMatrix" && x.instanceMatrix && ($ = x.instanceMatrix), G === "instanceColor" && x.instanceColor && ($ = x.instanceColor));
      const ae = {};
      ae.attribute = $, $ && $.data && (ae.data = $.data), D[G] = ae, k++;
    }
    s.attributes = D, s.attributesNum = k, s.index = U;
  }
  function _() {
    const x = s.newAttributes;
    for (let w = 0, L = x.length; w < L; w++) x[w] = 0;
  }
  function m(x) {
    p(x, 0);
  }
  function p(x, w) {
    const L = s.newAttributes, U = s.enabledAttributes, D = s.attributeDivisors;
    L[x] = 1, U[x] === 0 && (i.enableVertexAttribArray(x), U[x] = 1), D[x] !== w && (i.vertexAttribDivisor(x, w), D[x] = w);
  }
  function T() {
    const x = s.newAttributes, w = s.enabledAttributes;
    for (let L = 0, U = w.length; L < U; L++) w[L] !== x[L] && (i.disableVertexAttribArray(L), w[L] = 0);
  }
  function E(x, w, L, U, D, H, k) {
    k === true ? i.vertexAttribIPointer(x, w, L, D, H) : i.vertexAttribPointer(x, w, L, U, D, H);
  }
  function S(x, w, L, U) {
    _();
    const D = U.attributes, H = L.getAttributes(), k = w.defaultAttributeValues;
    for (const q in H) {
      const G = H[q];
      if (G.location >= 0) {
        let te = D[q];
        if (te === void 0 && (q === "instanceMatrix" && x.instanceMatrix && (te = x.instanceMatrix), q === "instanceColor" && x.instanceColor && (te = x.instanceColor)), te !== void 0) {
          const $ = te.normalized, ae = te.itemSize, we = e.get(te);
          if (we === void 0) continue;
          const fe = we.buffer, Xe = we.type, qe = we.bytesPerElement, ee = Xe === i.INT || Xe === i.UNSIGNED_INT || te.gpuType === ca;
          if (te.isInterleavedBufferAttribute) {
            const re = te.data, ye = re.stride, De = te.offset;
            if (re.isInstancedInterleavedBuffer) {
              for (let be = 0; be < G.locationSize; be++) p(G.location + be, re.meshPerAttribute);
              x.isInstancedMesh !== true && U._maxInstanceCount === void 0 && (U._maxInstanceCount = re.meshPerAttribute * re.count);
            } else for (let be = 0; be < G.locationSize; be++) m(G.location + be);
            i.bindBuffer(i.ARRAY_BUFFER, fe);
            for (let be = 0; be < G.locationSize; be++) E(G.location + be, ae / G.locationSize, Xe, $, ye * qe, (De + ae / G.locationSize * be) * qe, ee);
          } else {
            if (te.isInstancedBufferAttribute) {
              for (let re = 0; re < G.locationSize; re++) p(G.location + re, te.meshPerAttribute);
              x.isInstancedMesh !== true && U._maxInstanceCount === void 0 && (U._maxInstanceCount = te.meshPerAttribute * te.count);
            } else for (let re = 0; re < G.locationSize; re++) m(G.location + re);
            i.bindBuffer(i.ARRAY_BUFFER, fe);
            for (let re = 0; re < G.locationSize; re++) E(G.location + re, ae / G.locationSize, Xe, $, ae * qe, ae / G.locationSize * re * qe, ee);
          }
        } else if (k !== void 0) {
          const $ = k[q];
          if ($ !== void 0) switch ($.length) {
            case 2:
              i.vertexAttrib2fv(G.location, $);
              break;
            case 3:
              i.vertexAttrib3fv(G.location, $);
              break;
            case 4:
              i.vertexAttrib4fv(G.location, $);
              break;
            default:
              i.vertexAttrib1fv(G.location, $);
          }
        }
      }
    }
    T();
  }
  function C() {
    I();
    for (const x in n) {
      const w = n[x];
      for (const L in w) {
        const U = w[L];
        for (const D in U) h(U[D].object), delete U[D];
        delete w[L];
      }
      delete n[x];
    }
  }
  function R(x) {
    if (n[x.id] === void 0) return;
    const w = n[x.id];
    for (const L in w) {
      const U = w[L];
      for (const D in U) h(U[D].object), delete U[D];
      delete w[L];
    }
    delete n[x.id];
  }
  function A(x) {
    for (const w in n) {
      const L = n[w];
      if (L[x.id] === void 0) continue;
      const U = L[x.id];
      for (const D in U) h(U[D].object), delete U[D];
      delete L[x.id];
    }
  }
  function I() {
    v(), o = true, s !== r && (s = r, c(s.object));
  }
  function v() {
    r.geometry = null, r.program = null, r.wireframe = false;
  }
  return { setup: a, reset: I, resetDefaultState: v, dispose: C, releaseStatesOfGeometry: R, releaseStatesOfProgram: A, initAttributes: _, enableAttribute: m, disableUnusedAttributes: T };
}
function pm(i, e, t) {
  let n;
  function r(c) {
    n = c;
  }
  function s(c, h) {
    i.drawArrays(n, c, h), t.update(h, n, 1);
  }
  function o(c, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, h, u), t.update(h, n, u));
  }
  function a(c, h, u) {
    if (u === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let f = 0;
    for (let g = 0; g < u; g++) f += h[g];
    t.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = e.get("WEBGL_multi_draw");
    if (f === null) for (let g = 0; g < c.length; g++) o(c[g], h[g], d[g]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let g = 0;
      for (let _ = 0; _ < u; _++) g += h[_] * d[_];
      t.update(g, n, 1);
    }
  }
  this.setMode = r, this.render = s, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function mm(i, e, t, n) {
  let r;
  function s() {
    if (r !== void 0) return r;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      const A = e.get("EXT_texture_filter_anisotropic");
      r = i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else r = 0;
    return r;
  }
  function o(A) {
    return !(A !== ln && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(A) {
    const I = A === Tr && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(A !== Mn && n.convert(A) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && A !== Ln && !I);
  }
  function l(A) {
    if (A === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
      A = "mediump";
    }
    return A === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = t.logarithmicDepthBuffer === true, d = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), E = i.getParameter(i.MAX_VARYING_VECTORS), S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), C = g > 0, R = i.getParameter(i.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: s, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: u, reversedDepthBuffer: d, maxTextures: f, maxVertexTextures: g, maxTextureSize: _, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: T, maxVaryings: E, maxFragmentUniforms: S, vertexTextures: C, maxSamples: R };
}
function gm(i) {
  const e = this;
  let t = null, n = 0, r = false, s = false;
  const o = new Dn(), a = new We(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const f = u.length !== 0 || d || n !== 0 || r;
    return r = d, n = u.length, f;
  }, this.beginShadows = function() {
    s = true, h(null);
  }, this.endShadows = function() {
    s = false;
  }, this.setGlobalState = function(u, d) {
    t = h(u, d, 0);
  }, this.setState = function(u, d, f) {
    const g = u.clippingPlanes, _ = u.clipIntersection, m = u.clipShadows, p = i.get(u);
    if (!r || g === null || g.length === 0 || s && !m) s ? h(null) : c();
    else {
      const T = s ? 0 : n, E = T * 4;
      let S = p.clippingState || null;
      l.value = S, S = h(g, d, E, f);
      for (let C = 0; C !== E; ++C) S[C] = t[C];
      p.clippingState = S, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += T;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(u, d, f, g) {
    const _ = u !== null ? u.length : 0;
    let m = null;
    if (_ !== 0) {
      if (m = l.value, g !== true || m === null) {
        const p = f + _ * 4, T = d.matrixWorldInverse;
        a.getNormalMatrix(T), (m === null || m.length < p) && (m = new Float32Array(p));
        for (let E = 0, S = f; E !== _; ++E, S += 4) o.copy(u[E]).applyMatrix4(T, a), o.normal.toArray(m, S), m[S + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return e.numPlanes = _, e.numIntersection = 0, m;
  }
}
function _m(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, a) {
    return a === Eo ? o.mapping = Vi : a === bo && (o.mapping = Gi), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === Eo || a === bo) if (e.has(o)) {
        const l = e.get(o).texture;
        return t(l, o.mapping);
      } else {
        const l = o.image;
        if (l && l.height > 0) {
          const c = new Pu(l.height);
          return c.fromEquirectangularTexture(i, o), e.set(o, c), o.addEventListener("dispose", r), t(c.texture, o.mapping);
        } else return null;
      }
    }
    return o;
  }
  function r(o) {
    const a = o.target;
    a.removeEventListener("dispose", r);
    const l = e.get(a);
    l !== void 0 && (e.delete(a), l.dispose());
  }
  function s() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: s };
}
const Fi = 4, El = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], oi = 20, so = new Fc(), bl = new Je();
let oo = null, ao = 0, lo = 0, co = false;
const ii = (1 + Math.sqrt(5)) / 2, Li = 1 / ii, Tl = [new N(-ii, Li, 0), new N(ii, Li, 0), new N(-Li, 0, ii), new N(Li, 0, ii), new N(0, ii, -Li), new N(0, ii, Li), new N(-1, 1, -1), new N(1, 1, -1), new N(-1, 1, 1), new N(1, 1, 1)], vm = new N();
class wl {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(e, t = 0, n = 0.1, r = 100, s = {}) {
    const { size: o = 256, position: a = vm } = s;
    oo = this._renderer.getRenderTarget(), ao = this._renderer.getActiveCubeFace(), lo = this._renderer.getActiveMipmapLevel(), co = this._renderer.xr.enabled, this._renderer.xr.enabled = false, this._setSize(o);
    const l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(e, n, r, l, a), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l), l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Cl(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Rl(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(oo, ao, lo), this._renderer.xr.enabled = co, e.scissorTest = false, Qr(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Vi || e.mapping === Gi ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4), oo = this._renderer.getRenderTarget(), ao = this._renderer.getActiveCubeFace(), lo = this._renderer.getActiveMipmapLevel(), co = this._renderer.xr.enabled, this._renderer.xr.enabled = false;
    const n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: mn, minFilter: mn, generateMipmaps: false, type: Tr, format: ln, colorSpace: Xi, depthBuffer: false }, r = Al(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Al(e, t, n);
      const { _lodMax: s } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = xm(s)), this._blurMaterial = Mm(s, e, t);
    }
    return r;
  }
  _compileMaterial(e) {
    const t = new yt(this._lodPlanes[0], e);
    this._renderer.compile(t, so);
  }
  _sceneToCubeUV(e, t, n, r, s) {
    const l = new tn(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], u = this._renderer, d = u.autoClear, f = u.toneMapping;
    u.getClearColor(bl), u.toneMapping = Gn, u.autoClear = false, u.state.buffers.depth.getReversed() && (u.setRenderTarget(r), u.clearDepth(), u.setRenderTarget(null));
    const _ = new Ms({ name: "PMREM.Background", side: Xt, depthWrite: false, depthTest: false }), m = new yt(new un(), _);
    let p = false;
    const T = e.background;
    T ? T.isColor && (_.color.copy(T), e.background = null, p = true) : (_.color.copy(bl), p = true);
    for (let E = 0; E < 6; E++) {
      const S = E % 3;
      S === 0 ? (l.up.set(0, c[E], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x + h[E], s.y, s.z)) : S === 1 ? (l.up.set(0, 0, c[E]), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y + h[E], s.z)) : (l.up.set(0, c[E], 0), l.position.set(s.x, s.y, s.z), l.lookAt(s.x, s.y, s.z + h[E]));
      const C = this._cubeSize;
      Qr(r, S * C, E > 2 ? C : 0, C, C), u.setRenderTarget(r), p && u.render(m, l), u.render(e, l);
    }
    m.geometry.dispose(), m.material.dispose(), u.toneMapping = f, u.autoClear = d, e.background = T;
  }
  _textureToCubeUV(e, t) {
    const n = this._renderer, r = e.mapping === Vi || e.mapping === Gi;
    r ? (this._cubemapMaterial === null && (this._cubemapMaterial = Cl()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Rl());
    const s = r ? this._cubemapMaterial : this._equirectMaterial, o = new yt(this._lodPlanes[0], s), a = s.uniforms;
    a.envMap.value = e;
    const l = this._cubeSize;
    Qr(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(o, so);
  }
  _applyPMREM(e) {
    const t = this._renderer, n = t.autoClear;
    t.autoClear = false;
    const r = this._lodPlanes.length;
    for (let s = 1; s < r; s++) {
      const o = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), a = Tl[(r - s - 1) % Tl.length];
      this._blur(e, s - 1, s, o, a);
    }
    t.autoClear = n;
  }
  _blur(e, t, n, r, s) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(e, o, t, n, r, "latitudinal", s), this._halfBlur(o, e, n, n, r, "longitudinal", s);
  }
  _halfBlur(e, t, n, r, s, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    const h = 3, u = new yt(this._lodPlanes[r], c), d = c.uniforms, f = this._sizeLods[n] - 1, g = isFinite(s) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * oi - 1), _ = s / g, m = isFinite(s) ? 1 + Math.floor(h * _) : oi;
    m > oi && console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);
    const p = [];
    let T = 0;
    for (let A = 0; A < oi; ++A) {
      const I = A / _, v = Math.exp(-I * I / 2);
      p.push(v), A === 0 ? T += v : A < m && (T += 2 * v);
    }
    for (let A = 0; A < p.length; A++) p[A] = p[A] / T;
    d.envMap.value = e.texture, d.samples.value = m, d.weights.value = p, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a);
    const { _lodMax: E } = this;
    d.dTheta.value = g, d.mipInt.value = E - n;
    const S = this._sizeLods[r], C = 3 * S * (r > E - Fi ? r - E + Fi : 0), R = 4 * (this._cubeSize - S);
    Qr(t, C, R, 3 * S, 2 * S), l.setRenderTarget(t), l.render(u, so);
  }
}
function xm(i) {
  const e = [], t = [], n = [];
  let r = i;
  const s = i - Fi + 1 + El.length;
  for (let o = 0; o < s; o++) {
    const a = Math.pow(2, r);
    t.push(a);
    let l = 1 / a;
    o > i - Fi ? l = El[o - i + Fi - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, g = 6, _ = 3, m = 2, p = 1, T = new Float32Array(_ * g * f), E = new Float32Array(m * g * f), S = new Float32Array(p * g * f);
    for (let R = 0; R < f; R++) {
      const A = R % 3 * 2 / 3 - 1, I = R > 2 ? 0 : -1, v = [A, I, 0, A + 2 / 3, I, 0, A + 2 / 3, I + 1, 0, A, I, 0, A + 2 / 3, I + 1, 0, A, I + 1, 0];
      T.set(v, _ * g * R), E.set(d, m * g * R);
      const x = [R, R, R, R, R, R];
      S.set(x, p * g * R);
    }
    const C = new Ft();
    C.setAttribute("position", new Nt(T, _)), C.setAttribute("uv", new Nt(E, m)), C.setAttribute("faceIndex", new Nt(S, p)), e.push(C), r > Fi && r--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function Al(i, e, t) {
  const n = new ui(i, e, t);
  return n.texture.mapping = _s, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function Qr(i, e, t, n, r) {
  i.viewport.set(e, t, n, r), i.scissor.set(e, t, n, r);
}
function Mm(i, e, t) {
  const n = new Float32Array(oi), r = new N(0, 1, 0);
  return new jn({ name: "SphericalGaussianBlur", defines: { n: oi, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${i}.0` }, uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: { value: 0 }, poleAxis: { value: r } }, vertexShader: wa(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: Vn, depthTest: false, depthWrite: false });
}
function Rl() {
  return new jn({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: wa(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: Vn, depthTest: false, depthWrite: false });
}
function Cl() {
  return new jn({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: wa(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Vn, depthTest: false, depthWrite: false });
}
function wa() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function Sm(i) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === Eo || l === bo, h = l === Vi || l === Gi;
      if (c || h) {
        let u = e.get(a);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d) return t === null && (t = new wl(i)), u = c ? t.fromEquirectangular(a, u) : t.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, e.set(a, u), u.texture;
        if (u !== void 0) return u.texture;
        {
          const f = a.image;
          return c && f && f.height > 0 || h && f && r(f) ? (t === null && (t = new wl(i)), u = c ? t.fromEquirectangular(a) : t.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, e.set(a, u), a.addEventListener("dispose", s), u.texture) : null;
        }
      }
    }
    return a;
  }
  function r(a) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++) a[h] !== void 0 && l++;
    return l === c;
  }
  function s(a) {
    const l = a.target;
    l.removeEventListener("dispose", s);
    const c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function o() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return { get: n, dispose: o };
}
function ym(i) {
  const e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let r;
    switch (n) {
      case "WEBGL_depth_texture":
        r = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        r = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        r = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        r = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        r = i.getExtension(n);
    }
    return e[n] = r, r;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    const r = t(n);
    return r === null && xr("THREE.WebGLRenderer: " + n + " extension not supported."), r;
  } };
}
function Em(i, e, t, n) {
  const r = {}, s = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const d = u.target;
    d.index !== null && e.remove(d.index);
    for (const g in d.attributes) e.remove(d.attributes[g]);
    d.removeEventListener("dispose", o), delete r[d.id];
    const f = s.get(d);
    f && (e.remove(f), s.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === true && delete d._maxInstanceCount, t.memory.geometries--;
  }
  function a(u, d) {
    return r[d.id] === true || (d.addEventListener("dispose", o), r[d.id] = true, t.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const f in d) e.update(d[f], i.ARRAY_BUFFER);
  }
  function c(u) {
    const d = [], f = u.index, g = u.attributes.position;
    let _ = 0;
    if (f !== null) {
      const T = f.array;
      _ = f.version;
      for (let E = 0, S = T.length; E < S; E += 3) {
        const C = T[E + 0], R = T[E + 1], A = T[E + 2];
        d.push(C, R, R, A, A, C);
      }
    } else if (g !== void 0) {
      const T = g.array;
      _ = g.version;
      for (let E = 0, S = T.length / 3 - 1; E < S; E += 3) {
        const C = E + 0, R = E + 1, A = E + 2;
        d.push(C, R, R, A, A, C);
      }
    } else return;
    const m = new (dc(d) ? _c : gc)(d, 1);
    m.version = _;
    const p = s.get(u);
    p && e.remove(p), s.set(u, m);
  }
  function h(u) {
    const d = s.get(u);
    if (d) {
      const f = u.index;
      f !== null && d.version < f.version && c(u);
    } else c(u);
    return s.get(u);
  }
  return { get: a, update: l, getWireframeAttribute: h };
}
function bm(i, e, t) {
  let n;
  function r(d) {
    n = d;
  }
  let s, o;
  function a(d) {
    s = d.type, o = d.bytesPerElement;
  }
  function l(d, f) {
    i.drawElements(n, f, s, d * o), t.update(f, n, 1);
  }
  function c(d, f, g) {
    g !== 0 && (i.drawElementsInstanced(n, f, s, d * o, g), t.update(f, n, g));
  }
  function h(d, f, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, s, d, 0, g);
    let m = 0;
    for (let p = 0; p < g; p++) m += f[p];
    t.update(m, n, 1);
  }
  function u(d, f, g, _) {
    if (g === 0) return;
    const m = e.get("WEBGL_multi_draw");
    if (m === null) for (let p = 0; p < d.length; p++) c(d[p] / o, f[p], _[p]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, s, d, 0, _, 0, g);
      let p = 0;
      for (let T = 0; T < g; T++) p += f[T] * _[T];
      t.update(p, n, 1);
    }
  }
  this.setMode = r, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Tm(i) {
  const e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(s, o, a) {
    switch (t.calls++, o) {
      case i.TRIANGLES:
        t.triangles += a * (s / 3);
        break;
      case i.LINES:
        t.lines += a * (s / 2);
        break;
      case i.LINE_STRIP:
        t.lines += a * (s - 1);
        break;
      case i.LINE_LOOP:
        t.lines += a * s;
        break;
      case i.POINTS:
        t.points += a * s;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function r() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: r, update: n };
}
function wm(i, e, t) {
  const n = /* @__PURE__ */ new WeakMap(), r = new xt();
  function s(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(a);
    if (d === void 0 || d.count !== u) {
      let v = function() {
        A.dispose(), n.delete(a), a.removeEventListener("dispose", v);
      };
      d !== void 0 && d.texture.dispose();
      const f = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, _ = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], p = a.morphAttributes.normal || [], T = a.morphAttributes.color || [];
      let E = 0;
      f === true && (E = 1), g === true && (E = 2), _ === true && (E = 3);
      let S = a.attributes.position.count * E, C = 1;
      S > e.maxTextureSize && (C = Math.ceil(S / e.maxTextureSize), S = e.maxTextureSize);
      const R = new Float32Array(S * C * 4 * u), A = new pc(R, S, C, u);
      A.type = Ln, A.needsUpdate = true;
      const I = E * 4;
      for (let x = 0; x < u; x++) {
        const w = m[x], L = p[x], U = T[x], D = S * C * 4 * x;
        for (let H = 0; H < w.count; H++) {
          const k = H * I;
          f === true && (r.fromBufferAttribute(w, H), R[D + k + 0] = r.x, R[D + k + 1] = r.y, R[D + k + 2] = r.z, R[D + k + 3] = 0), g === true && (r.fromBufferAttribute(L, H), R[D + k + 4] = r.x, R[D + k + 5] = r.y, R[D + k + 6] = r.z, R[D + k + 7] = 0), _ === true && (r.fromBufferAttribute(U, H), R[D + k + 8] = r.x, R[D + k + 9] = r.y, R[D + k + 10] = r.z, R[D + k + 11] = U.itemSize === 4 ? r.w : 1);
        }
      }
      d = { count: u, texture: A, size: new pe(S, C) }, n.set(a, d), a.addEventListener("dispose", v);
    }
    if (o.isInstancedMesh === true && o.morphTexture !== null) l.getUniforms().setValue(i, "morphTexture", o.morphTexture, t);
    else {
      let f = 0;
      for (let _ = 0; _ < c.length; _++) f += c[_];
      const g = a.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", g), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size);
  }
  return { update: s };
}
function Am(i, e, t, n) {
  let r = /* @__PURE__ */ new WeakMap();
  function s(l) {
    const c = n.render.frame, h = l.geometry, u = e.get(l, h);
    if (r.get(u) !== c && (e.update(u), r.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === false && l.addEventListener("dispose", a), r.get(l) !== c && (t.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i.ARRAY_BUFFER), r.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      r.get(d) !== c && (d.update(), r.set(d, c));
    }
    return u;
  }
  function o() {
    r = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: s, dispose: o };
}
const kc = new It(), Pl = new yc(1, 1), Bc = new pc(), zc = new du(), Hc = new Mc(), Dl = [], Ll = [], Ul = new Float32Array(16), Il = new Float32Array(9), Nl = new Float32Array(4);
function Zi(i, e, t) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const r = e * t;
  let s = Dl[r];
  if (s === void 0 && (s = new Float32Array(r), Dl[r] = s), e !== 0) {
    n.toArray(s, 0);
    for (let o = 1, a = 0; o !== e; ++o) a += t, i[o].toArray(s, a);
  }
  return s;
}
function Tt(i, e) {
  if (i.length !== e.length) return false;
  for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return false;
  return true;
}
function wt(i, e) {
  for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
}
function ys(i, e) {
  let t = Ll[e];
  t === void 0 && (t = new Int32Array(e), Ll[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
  return t;
}
function Rm(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
}
function Cm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i.uniform2fv(this.addr, e), wt(t, e);
  }
}
function Pm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
  else {
    if (Tt(t, e)) return;
    i.uniform3fv(this.addr, e), wt(t, e);
  }
}
function Dm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i.uniform4fv(this.addr, e), wt(t, e);
  }
}
function Lm(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i.uniformMatrix2fv(this.addr, false, e), wt(t, e);
  } else {
    if (Tt(t, n)) return;
    Nl.set(n), i.uniformMatrix2fv(this.addr, false, Nl), wt(t, n);
  }
}
function Um(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i.uniformMatrix3fv(this.addr, false, e), wt(t, e);
  } else {
    if (Tt(t, n)) return;
    Il.set(n), i.uniformMatrix3fv(this.addr, false, Il), wt(t, n);
  }
}
function Im(i, e) {
  const t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Tt(t, e)) return;
    i.uniformMatrix4fv(this.addr, false, e), wt(t, e);
  } else {
    if (Tt(t, n)) return;
    Ul.set(n), i.uniformMatrix4fv(this.addr, false, Ul), wt(t, n);
  }
}
function Nm(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
}
function Fm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i.uniform2iv(this.addr, e), wt(t, e);
  }
}
function Om(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Tt(t, e)) return;
    i.uniform3iv(this.addr, e), wt(t, e);
  }
}
function km(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i.uniform4iv(this.addr, e), wt(t, e);
  }
}
function Bm(i, e) {
  const t = this.cache;
  t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
}
function zm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Tt(t, e)) return;
    i.uniform2uiv(this.addr, e), wt(t, e);
  }
}
function Hm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Tt(t, e)) return;
    i.uniform3uiv(this.addr, e), wt(t, e);
  }
}
function Vm(i, e) {
  const t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Tt(t, e)) return;
    i.uniform4uiv(this.addr, e), wt(t, e);
  }
}
function Gm(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r);
  let s;
  this.type === i.SAMPLER_2D_SHADOW ? (Pl.compareFunction = fc, s = Pl) : s = kc, t.setTexture2D(e || s, r);
}
function Wm(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture3D(e || zc, r);
}
function Xm(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTextureCube(e || Hc, r);
}
function jm(i, e, t) {
  const n = this.cache, r = t.allocateTextureUnit();
  n[0] !== r && (i.uniform1i(this.addr, r), n[0] = r), t.setTexture2DArray(e || Bc, r);
}
function qm(i) {
  switch (i) {
    case 5126:
      return Rm;
    case 35664:
      return Cm;
    case 35665:
      return Pm;
    case 35666:
      return Dm;
    case 35674:
      return Lm;
    case 35675:
      return Um;
    case 35676:
      return Im;
    case 5124:
    case 35670:
      return Nm;
    case 35667:
    case 35671:
      return Fm;
    case 35668:
    case 35672:
      return Om;
    case 35669:
    case 35673:
      return km;
    case 5125:
      return Bm;
    case 36294:
      return zm;
    case 36295:
      return Hm;
    case 36296:
      return Vm;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Gm;
    case 35679:
    case 36299:
    case 36307:
      return Wm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Xm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return jm;
  }
}
function Ym(i, e) {
  i.uniform1fv(this.addr, e);
}
function Km(i, e) {
  const t = Zi(e, this.size, 2);
  i.uniform2fv(this.addr, t);
}
function Zm(i, e) {
  const t = Zi(e, this.size, 3);
  i.uniform3fv(this.addr, t);
}
function Jm(i, e) {
  const t = Zi(e, this.size, 4);
  i.uniform4fv(this.addr, t);
}
function $m(i, e) {
  const t = Zi(e, this.size, 4);
  i.uniformMatrix2fv(this.addr, false, t);
}
function Qm(i, e) {
  const t = Zi(e, this.size, 9);
  i.uniformMatrix3fv(this.addr, false, t);
}
function eg(i, e) {
  const t = Zi(e, this.size, 16);
  i.uniformMatrix4fv(this.addr, false, t);
}
function tg(i, e) {
  i.uniform1iv(this.addr, e);
}
function ng(i, e) {
  i.uniform2iv(this.addr, e);
}
function ig(i, e) {
  i.uniform3iv(this.addr, e);
}
function rg(i, e) {
  i.uniform4iv(this.addr, e);
}
function sg(i, e) {
  i.uniform1uiv(this.addr, e);
}
function og(i, e) {
  i.uniform2uiv(this.addr, e);
}
function ag(i, e) {
  i.uniform3uiv(this.addr, e);
}
function lg(i, e) {
  i.uniform4uiv(this.addr, e);
}
function cg(i, e, t) {
  const n = this.cache, r = e.length, s = ys(t, r);
  Tt(n, s) || (i.uniform1iv(this.addr, s), wt(n, s));
  for (let o = 0; o !== r; ++o) t.setTexture2D(e[o] || kc, s[o]);
}
function hg(i, e, t) {
  const n = this.cache, r = e.length, s = ys(t, r);
  Tt(n, s) || (i.uniform1iv(this.addr, s), wt(n, s));
  for (let o = 0; o !== r; ++o) t.setTexture3D(e[o] || zc, s[o]);
}
function ug(i, e, t) {
  const n = this.cache, r = e.length, s = ys(t, r);
  Tt(n, s) || (i.uniform1iv(this.addr, s), wt(n, s));
  for (let o = 0; o !== r; ++o) t.setTextureCube(e[o] || Hc, s[o]);
}
function fg(i, e, t) {
  const n = this.cache, r = e.length, s = ys(t, r);
  Tt(n, s) || (i.uniform1iv(this.addr, s), wt(n, s));
  for (let o = 0; o !== r; ++o) t.setTexture2DArray(e[o] || Bc, s[o]);
}
function dg(i) {
  switch (i) {
    case 5126:
      return Ym;
    case 35664:
      return Km;
    case 35665:
      return Zm;
    case 35666:
      return Jm;
    case 35674:
      return $m;
    case 35675:
      return Qm;
    case 35676:
      return eg;
    case 5124:
    case 35670:
      return tg;
    case 35667:
    case 35671:
      return ng;
    case 35668:
    case 35672:
      return ig;
    case 35669:
    case 35673:
      return rg;
    case 5125:
      return sg;
    case 36294:
      return og;
    case 36295:
      return ag;
    case 36296:
      return lg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return cg;
    case 35679:
    case 36299:
    case 36307:
      return hg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return ug;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return fg;
  }
}
class pg {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = qm(t.type);
  }
}
class mg {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = dg(t.type);
  }
}
class gg {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    const r = this.seq;
    for (let s = 0, o = r.length; s !== o; ++s) {
      const a = r[s];
      a.setValue(e, t[a.id], n);
    }
  }
}
const ho = /(\w+)(\])?(\[|\.)?/g;
function Fl(i, e) {
  i.seq.push(e), i.map[e.id] = e;
}
function _g(i, e, t) {
  const n = i.name, r = n.length;
  for (ho.lastIndex = 0; ; ) {
    const s = ho.exec(n), o = ho.lastIndex;
    let a = s[1];
    const l = s[2] === "]", c = s[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === r) {
      Fl(t, c === void 0 ? new pg(a, i, e) : new mg(a, i, e));
      break;
    } else {
      let u = t.map[a];
      u === void 0 && (u = new gg(a), Fl(t, u)), t = u;
    }
  }
}
class os {
  constructor(e, t) {
    this.seq = [], this.map = {};
    const n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let r = 0; r < n; ++r) {
      const s = e.getActiveUniform(t, r), o = e.getUniformLocation(t, s.name);
      _g(s, o, this);
    }
  }
  setValue(e, t, n, r) {
    const s = this.map[t];
    s !== void 0 && s.setValue(e, n, r);
  }
  setOptional(e, t, n) {
    const r = t[n];
    r !== void 0 && this.setValue(e, n, r);
  }
  static upload(e, t, n, r) {
    for (let s = 0, o = t.length; s !== o; ++s) {
      const a = t[s], l = n[a.id];
      l.needsUpdate !== false && a.setValue(e, l.value, r);
    }
  }
  static seqWithValue(e, t) {
    const n = [];
    for (let r = 0, s = e.length; r !== s; ++r) {
      const o = e[r];
      o.id in t && n.push(o);
    }
    return n;
  }
}
function Ol(i, e, t) {
  const n = i.createShader(e);
  return i.shaderSource(n, t), i.compileShader(n), n;
}
const vg = 37297;
let xg = 0;
function Mg(i, e) {
  const t = i.split(`
`), n = [], r = Math.max(e - 6, 0), s = Math.min(e + 6, t.length);
  for (let o = r; o < s; o++) {
    const a = o + 1;
    n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return n.join(`
`);
}
const kl = new We();
function Sg(i) {
  tt._getMatrix(kl, tt.workingColorSpace, i);
  const e = `mat3( ${kl.elements.map((t) => t.toFixed(4))} )`;
  switch (tt.getTransfer(i)) {
    case cs:
      return [e, "LinearTransferOETF"];
    case st:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
  }
}
function Bl(i, e, t) {
  const n = i.getShaderParameter(e, i.COMPILE_STATUS), s = (i.getShaderInfoLog(e) || "").trim();
  if (n && s === "") return "";
  const o = /ERROR: 0:(\d+)/.exec(s);
  if (o) {
    const a = parseInt(o[1]);
    return t.toUpperCase() + `

` + s + `

` + Mg(i.getShaderSource(e), a);
  } else return s;
}
function yg(i, e) {
  const t = Sg(e);
  return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
function Eg(i, e) {
  let t;
  switch (e) {
    case wh:
      t = "Linear";
      break;
    case Ah:
      t = "Reinhard";
      break;
    case Rh:
      t = "Cineon";
      break;
    case Ch:
      t = "ACESFilmic";
      break;
    case Dh:
      t = "AgX";
      break;
    case Lh:
      t = "Neutral";
      break;
    case Ph:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
const es = new N();
function bg() {
  tt.getLuminanceCoefficients(es);
  const i = es.x.toFixed(4), e = es.y.toFixed(4), t = es.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Tg(i) {
  return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(sr).join(`
`);
}
function wg(i) {
  const e = [];
  for (const t in i) {
    const n = i[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Ag(i, e) {
  const t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
  for (let r = 0; r < n; r++) {
    const s = i.getActiveAttrib(e, r), o = s.name;
    let a = 1;
    s.type === i.FLOAT_MAT2 && (a = 2), s.type === i.FLOAT_MAT3 && (a = 3), s.type === i.FLOAT_MAT4 && (a = 4), t[o] = { type: s.type, location: i.getAttribLocation(e, o), locationSize: a };
  }
  return t;
}
function sr(i) {
  return i !== "";
}
function zl(i, e) {
  const t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows);
}
function Hl(i, e) {
  return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
const Rg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function sa(i) {
  return i.replace(Rg, Pg);
}
const Cg = /* @__PURE__ */ new Map();
function Pg(i, e) {
  let t = Ye[e];
  if (t === void 0) {
    const n = Cg.get(e);
    if (n !== void 0) t = Ye[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return sa(t);
}
const Dg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Vl(i) {
  return i.replace(Dg, Lg);
}
function Lg(i, e, t, n) {
  let r = "";
  for (let s = parseInt(e); s < parseInt(t); s++) r += n.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
  return r;
}
function Gl(i) {
  let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function Ug(i) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === Ql ? e = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === ec ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === Pn && (e = "SHADOWMAP_TYPE_VSM"), e;
}
function Ig(i) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i.envMap) switch (i.envMapMode) {
    case Vi:
    case Gi:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case _s:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function Ng(i) {
  let e = "ENVMAP_MODE_REFLECTION";
  return i.envMap && i.envMapMode === Gi && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function Fg(i) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i.envMap) switch (i.combine) {
    case tc:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case bh:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case Th:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function Og(i) {
  const e = i.envMapCubeUVHeight;
  if (e === null) return null;
  const t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function kg(i, e, t, n) {
  const r = i.getContext(), s = t.defines;
  let o = t.vertexShader, a = t.fragmentShader;
  const l = Ug(t), c = Ig(t), h = Ng(t), u = Fg(t), d = Og(t), f = Tg(t), g = wg(s), _ = r.createProgram();
  let m, p, T = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(sr).join(`
`), m.length > 0 && (m += `
`), p = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(sr).join(`
`), p.length > 0 && (p += `
`)) : (m = [Gl(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(sr).join(`
`), p = [Gl(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + u : "", d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "", d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "", d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Gn ? "#define TONE_MAPPING" : "", t.toneMapping !== Gn ? Ye.tonemapping_pars_fragment : "", t.toneMapping !== Gn ? Eg("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Ye.colorspace_pars_fragment, yg("linearToOutputTexel", t.outputColorSpace), bg(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(sr).join(`
`)), o = sa(o), o = zl(o, t), o = Hl(o, t), a = sa(a), a = zl(a, t), a = Hl(a, t), o = Vl(o), a = Vl(a), t.isRawShaderMaterial !== true && (T = `#version 300 es
`, m = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, p = ["#define varying in", t.glslVersion === Va ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Va ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  const E = T + m + o, S = T + p + a, C = Ol(r, r.VERTEX_SHADER, E), R = Ol(r, r.FRAGMENT_SHADER, S);
  r.attachShader(_, C), r.attachShader(_, R), t.index0AttributeName !== void 0 ? r.bindAttribLocation(_, 0, t.index0AttributeName) : t.morphTargets === true && r.bindAttribLocation(_, 0, "position"), r.linkProgram(_);
  function A(w) {
    if (i.debug.checkShaderErrors) {
      const L = r.getProgramInfoLog(_) || "", U = r.getShaderInfoLog(C) || "", D = r.getShaderInfoLog(R) || "", H = L.trim(), k = U.trim(), q = D.trim();
      let G = true, te = true;
      if (r.getProgramParameter(_, r.LINK_STATUS) === false) if (G = false, typeof i.debug.onShaderError == "function") i.debug.onShaderError(r, _, C, R);
      else {
        const $ = Bl(r, C, "vertex"), ae = Bl(r, R, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(_, r.VALIDATE_STATUS) + `

Material Name: ` + w.name + `
Material Type: ` + w.type + `

Program Info Log: ` + H + `
` + $ + `
` + ae);
      }
      else H !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", H) : (k === "" || q === "") && (te = false);
      te && (w.diagnostics = { runnable: G, programLog: H, vertexShader: { log: k, prefix: m }, fragmentShader: { log: q, prefix: p } });
    }
    r.deleteShader(C), r.deleteShader(R), I = new os(r, _), v = Ag(r, _);
  }
  let I;
  this.getUniforms = function() {
    return I === void 0 && A(this), I;
  };
  let v;
  this.getAttributes = function() {
    return v === void 0 && A(this), v;
  };
  let x = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return x === false && (x = r.getProgramParameter(_, vg)), x;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), r.deleteProgram(_), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = xg++, this.cacheKey = e, this.usedTimes = 1, this.program = _, this.vertexShader = C, this.fragmentShader = R, this;
}
let Bg = 0;
class zg {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    const t = e.vertexShader, n = e.fragmentShader, r = this._getShaderStage(t), s = this._getShaderStage(n), o = this._getShaderCacheForMaterial(e);
    return o.has(r) === false && (o.add(r), r.usedTimes++), o.has(s) === false && (o.add(s), s.usedTimes++), this;
  }
  remove(e) {
    const t = this.materialCache.get(e);
    for (const n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    const t = this.materialCache;
    let n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    const t = this.shaderCache;
    let n = t.get(e);
    return n === void 0 && (n = new Hg(e), t.set(e, n)), n;
  }
}
class Hg {
  constructor(e) {
    this.id = Bg++, this.code = e, this.usedTimes = 0;
  }
}
function Vg(i, e, t, n, r, s, o) {
  const a = new _a(), l = new zg(), c = /* @__PURE__ */ new Set(), h = [], u = r.logarithmicDepthBuffer, d = r.vertexTextures;
  let f = r.precision;
  const g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(v) {
    return c.add(v), v === 0 ? "uv" : `uv${v}`;
  }
  function m(v, x, w, L, U) {
    const D = L.fog, H = U.geometry, k = v.isMeshStandardMaterial ? L.environment : null, q = (v.isMeshStandardMaterial ? t : e).get(v.envMap || k), G = q && q.mapping === _s ? q.image.height : null, te = g[v.type];
    v.precision !== null && (f = r.getMaxPrecision(v.precision), f !== v.precision && console.warn("THREE.WebGLProgram.getParameters:", v.precision, "not supported, using", f, "instead."));
    const $ = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color, ae = $ !== void 0 ? $.length : 0;
    let we = 0;
    H.morphAttributes.position !== void 0 && (we = 1), H.morphAttributes.normal !== void 0 && (we = 2), H.morphAttributes.color !== void 0 && (we = 3);
    let fe, Xe, qe, ee;
    if (te) {
      const nt = dn[te];
      fe = nt.vertexShader, Xe = nt.fragmentShader;
    } else fe = v.vertexShader, Xe = v.fragmentShader, l.update(v), qe = l.getVertexShaderID(v), ee = l.getFragmentShaderID(v);
    const re = i.getRenderTarget(), ye = i.state.buffers.depth.getReversed(), De = U.isInstancedMesh === true, be = U.isBatchedMesh === true, Ze = !!v.map, it = !!v.matcap, P = !!q, B = !!v.aoMap, O = !!v.lightMap, X = !!v.bumpMap, j = !!v.normalMap, se = !!v.displacementMap, ne = !!v.emissiveMap, le = !!v.metalnessMap, Oe = !!v.roughnessMap, Ne = v.anisotropy > 0, b = v.clearcoat > 0, M = v.dispersion > 0, W = v.iridescence > 0, J = v.sheen > 0, oe = v.transmission > 0, Q = Ne && !!v.anisotropyMap, Le = b && !!v.clearcoatMap, me = b && !!v.clearcoatNormalMap, Re = b && !!v.clearcoatRoughnessMap, Ce = W && !!v.iridescenceMap, ce = W && !!v.iridescenceThicknessMap, Me = J && !!v.sheenColorMap, He = J && !!v.sheenRoughnessMap, Ue = !!v.specularMap, ve = !!v.specularColorMap, je = !!v.specularIntensityMap, F = oe && !!v.transmissionMap, de = oe && !!v.thicknessMap, ge = !!v.gradientMap, Te = !!v.alphaMap, he = v.alphaTest > 0, ie = !!v.alphaHash, Pe = !!v.extensions;
    let Ge = Gn;
    v.toneMapped && (re === null || re.isXRRenderTarget === true) && (Ge = i.toneMapping);
    const ct = { shaderID: te, shaderType: v.type, shaderName: v.name, vertexShader: fe, fragmentShader: Xe, defines: v.defines, customVertexShaderID: qe, customFragmentShaderID: ee, isRawShaderMaterial: v.isRawShaderMaterial === true, glslVersion: v.glslVersion, precision: f, batching: be, batchingColor: be && U._colorsTexture !== null, instancing: De, instancingColor: De && U.instanceColor !== null, instancingMorph: De && U.morphTexture !== null, supportsVertexTextures: d, outputColorSpace: re === null ? i.outputColorSpace : re.isXRRenderTarget === true ? re.texture.colorSpace : Xi, alphaToCoverage: !!v.alphaToCoverage, map: Ze, matcap: it, envMap: P, envMapMode: P && q.mapping, envMapCubeUVHeight: G, aoMap: B, lightMap: O, bumpMap: X, normalMap: j, displacementMap: d && se, emissiveMap: ne, normalMapObjectSpace: j && v.normalMapType === Fh, normalMapTangentSpace: j && v.normalMapType === uc, metalnessMap: le, roughnessMap: Oe, anisotropy: Ne, anisotropyMap: Q, clearcoat: b, clearcoatMap: Le, clearcoatNormalMap: me, clearcoatRoughnessMap: Re, dispersion: M, iridescence: W, iridescenceMap: Ce, iridescenceThicknessMap: ce, sheen: J, sheenColorMap: Me, sheenRoughnessMap: He, specularMap: Ue, specularColorMap: ve, specularIntensityMap: je, transmission: oe, transmissionMap: F, thicknessMap: de, gradientMap: ge, opaque: v.transparent === false && v.blending === ki && v.alphaToCoverage === false, alphaMap: Te, alphaTest: he, alphaHash: ie, combine: v.combine, mapUv: Ze && _(v.map.channel), aoMapUv: B && _(v.aoMap.channel), lightMapUv: O && _(v.lightMap.channel), bumpMapUv: X && _(v.bumpMap.channel), normalMapUv: j && _(v.normalMap.channel), displacementMapUv: se && _(v.displacementMap.channel), emissiveMapUv: ne && _(v.emissiveMap.channel), metalnessMapUv: le && _(v.metalnessMap.channel), roughnessMapUv: Oe && _(v.roughnessMap.channel), anisotropyMapUv: Q && _(v.anisotropyMap.channel), clearcoatMapUv: Le && _(v.clearcoatMap.channel), clearcoatNormalMapUv: me && _(v.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Re && _(v.clearcoatRoughnessMap.channel), iridescenceMapUv: Ce && _(v.iridescenceMap.channel), iridescenceThicknessMapUv: ce && _(v.iridescenceThicknessMap.channel), sheenColorMapUv: Me && _(v.sheenColorMap.channel), sheenRoughnessMapUv: He && _(v.sheenRoughnessMap.channel), specularMapUv: Ue && _(v.specularMap.channel), specularColorMapUv: ve && _(v.specularColorMap.channel), specularIntensityMapUv: je && _(v.specularIntensityMap.channel), transmissionMapUv: F && _(v.transmissionMap.channel), thicknessMapUv: de && _(v.thicknessMap.channel), alphaMapUv: Te && _(v.alphaMap.channel), vertexTangents: !!H.attributes.tangent && (j || Ne), vertexColors: v.vertexColors, vertexAlphas: v.vertexColors === true && !!H.attributes.color && H.attributes.color.itemSize === 4, pointsUvs: U.isPoints === true && !!H.attributes.uv && (Ze || Te), fog: !!D, useFog: v.fog === true, fogExp2: !!D && D.isFogExp2, flatShading: v.flatShading === true && v.wireframe === false, sizeAttenuation: v.sizeAttenuation === true, logarithmicDepthBuffer: u, reversedDepthBuffer: ye, skinning: U.isSkinnedMesh === true, morphTargets: H.morphAttributes.position !== void 0, morphNormals: H.morphAttributes.normal !== void 0, morphColors: H.morphAttributes.color !== void 0, morphTargetsCount: ae, morphTextureStride: we, numDirLights: x.directional.length, numPointLights: x.point.length, numSpotLights: x.spot.length, numSpotLightMaps: x.spotLightMap.length, numRectAreaLights: x.rectArea.length, numHemiLights: x.hemi.length, numDirLightShadows: x.directionalShadowMap.length, numPointLightShadows: x.pointShadowMap.length, numSpotLightShadows: x.spotShadowMap.length, numSpotLightShadowsWithMaps: x.numSpotLightShadowsWithMaps, numLightProbes: x.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection, dithering: v.dithering, shadowMapEnabled: i.shadowMap.enabled && w.length > 0, shadowMapType: i.shadowMap.type, toneMapping: Ge, decodeVideoTexture: Ze && v.map.isVideoTexture === true && tt.getTransfer(v.map.colorSpace) === st, decodeVideoTextureEmissive: ne && v.emissiveMap.isVideoTexture === true && tt.getTransfer(v.emissiveMap.colorSpace) === st, premultipliedAlpha: v.premultipliedAlpha, doubleSided: v.side === Wt, flipSided: v.side === Xt, useDepthPacking: v.depthPacking >= 0, depthPacking: v.depthPacking || 0, index0AttributeName: v.index0AttributeName, extensionClipCullDistance: Pe && v.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Pe && v.extensions.multiDraw === true || be) && n.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: v.customProgramCacheKey() };
    return ct.vertexUv1s = c.has(1), ct.vertexUv2s = c.has(2), ct.vertexUv3s = c.has(3), c.clear(), ct;
  }
  function p(v) {
    const x = [];
    if (v.shaderID ? x.push(v.shaderID) : (x.push(v.customVertexShaderID), x.push(v.customFragmentShaderID)), v.defines !== void 0) for (const w in v.defines) x.push(w), x.push(v.defines[w]);
    return v.isRawShaderMaterial === false && (T(x, v), E(x, v), x.push(i.outputColorSpace)), x.push(v.customProgramCacheKey), x.join();
  }
  function T(v, x) {
    v.push(x.precision), v.push(x.outputColorSpace), v.push(x.envMapMode), v.push(x.envMapCubeUVHeight), v.push(x.mapUv), v.push(x.alphaMapUv), v.push(x.lightMapUv), v.push(x.aoMapUv), v.push(x.bumpMapUv), v.push(x.normalMapUv), v.push(x.displacementMapUv), v.push(x.emissiveMapUv), v.push(x.metalnessMapUv), v.push(x.roughnessMapUv), v.push(x.anisotropyMapUv), v.push(x.clearcoatMapUv), v.push(x.clearcoatNormalMapUv), v.push(x.clearcoatRoughnessMapUv), v.push(x.iridescenceMapUv), v.push(x.iridescenceThicknessMapUv), v.push(x.sheenColorMapUv), v.push(x.sheenRoughnessMapUv), v.push(x.specularMapUv), v.push(x.specularColorMapUv), v.push(x.specularIntensityMapUv), v.push(x.transmissionMapUv), v.push(x.thicknessMapUv), v.push(x.combine), v.push(x.fogExp2), v.push(x.sizeAttenuation), v.push(x.morphTargetsCount), v.push(x.morphAttributeCount), v.push(x.numDirLights), v.push(x.numPointLights), v.push(x.numSpotLights), v.push(x.numSpotLightMaps), v.push(x.numHemiLights), v.push(x.numRectAreaLights), v.push(x.numDirLightShadows), v.push(x.numPointLightShadows), v.push(x.numSpotLightShadows), v.push(x.numSpotLightShadowsWithMaps), v.push(x.numLightProbes), v.push(x.shadowMapType), v.push(x.toneMapping), v.push(x.numClippingPlanes), v.push(x.numClipIntersection), v.push(x.depthPacking);
  }
  function E(v, x) {
    a.disableAll(), x.supportsVertexTextures && a.enable(0), x.instancing && a.enable(1), x.instancingColor && a.enable(2), x.instancingMorph && a.enable(3), x.matcap && a.enable(4), x.envMap && a.enable(5), x.normalMapObjectSpace && a.enable(6), x.normalMapTangentSpace && a.enable(7), x.clearcoat && a.enable(8), x.iridescence && a.enable(9), x.alphaTest && a.enable(10), x.vertexColors && a.enable(11), x.vertexAlphas && a.enable(12), x.vertexUv1s && a.enable(13), x.vertexUv2s && a.enable(14), x.vertexUv3s && a.enable(15), x.vertexTangents && a.enable(16), x.anisotropy && a.enable(17), x.alphaHash && a.enable(18), x.batching && a.enable(19), x.dispersion && a.enable(20), x.batchingColor && a.enable(21), x.gradientMap && a.enable(22), v.push(a.mask), a.disableAll(), x.fog && a.enable(0), x.useFog && a.enable(1), x.flatShading && a.enable(2), x.logarithmicDepthBuffer && a.enable(3), x.reversedDepthBuffer && a.enable(4), x.skinning && a.enable(5), x.morphTargets && a.enable(6), x.morphNormals && a.enable(7), x.morphColors && a.enable(8), x.premultipliedAlpha && a.enable(9), x.shadowMapEnabled && a.enable(10), x.doubleSided && a.enable(11), x.flipSided && a.enable(12), x.useDepthPacking && a.enable(13), x.dithering && a.enable(14), x.transmission && a.enable(15), x.sheen && a.enable(16), x.opaque && a.enable(17), x.pointsUvs && a.enable(18), x.decodeVideoTexture && a.enable(19), x.decodeVideoTextureEmissive && a.enable(20), x.alphaToCoverage && a.enable(21), v.push(a.mask);
  }
  function S(v) {
    const x = g[v.type];
    let w;
    if (x) {
      const L = dn[x];
      w = wu.clone(L.uniforms);
    } else w = v.uniforms;
    return w;
  }
  function C(v, x) {
    let w;
    for (let L = 0, U = h.length; L < U; L++) {
      const D = h[L];
      if (D.cacheKey === x) {
        w = D, ++w.usedTimes;
        break;
      }
    }
    return w === void 0 && (w = new kg(i, x, v, s), h.push(w)), w;
  }
  function R(v) {
    if (--v.usedTimes === 0) {
      const x = h.indexOf(v);
      h[x] = h[h.length - 1], h.pop(), v.destroy();
    }
  }
  function A(v) {
    l.remove(v);
  }
  function I() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: p, getUniforms: S, acquireProgram: C, releaseProgram: R, releaseShaderCache: A, programs: h, dispose: I };
}
function Gg() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return i.has(o);
  }
  function t(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function r(o, a, l) {
    i.get(o)[a] = l;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: r, dispose: s };
}
function Wg(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.z !== e.z ? i.z - e.z : i.id - e.id;
}
function Wl(i, e) {
  return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
}
function Xl() {
  const i = [];
  let e = 0;
  const t = [], n = [], r = [];
  function s() {
    e = 0, t.length = 0, n.length = 0, r.length = 0;
  }
  function o(u, d, f, g, _, m) {
    let p = i[e];
    return p === void 0 ? (p = { id: u.id, object: u, geometry: d, material: f, groupOrder: g, renderOrder: u.renderOrder, z: _, group: m }, i[e] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = g, p.renderOrder = u.renderOrder, p.z = _, p.group = m), e++, p;
  }
  function a(u, d, f, g, _, m) {
    const p = o(u, d, f, g, _, m);
    f.transmission > 0 ? n.push(p) : f.transparent === true ? r.push(p) : t.push(p);
  }
  function l(u, d, f, g, _, m) {
    const p = o(u, d, f, g, _, m);
    f.transmission > 0 ? n.unshift(p) : f.transparent === true ? r.unshift(p) : t.unshift(p);
  }
  function c(u, d) {
    t.length > 1 && t.sort(u || Wg), n.length > 1 && n.sort(d || Wl), r.length > 1 && r.sort(d || Wl);
  }
  function h() {
    for (let u = e, d = i.length; u < d; u++) {
      const f = i[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: r, init: s, push: a, unshift: l, finish: h, sort: c };
}
function Xg() {
  let i = /* @__PURE__ */ new WeakMap();
  function e(n, r) {
    const s = i.get(n);
    let o;
    return s === void 0 ? (o = new Xl(), i.set(n, [o])) : r >= s.length ? (o = new Xl(), s.push(o)) : o = s[r], o;
  }
  function t() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function jg() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0) return i[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new N(), color: new Je() };
        break;
      case "SpotLight":
        t = { position: new N(), direction: new N(), color: new Je(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new N(), color: new Je(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new N(), skyColor: new Je(), groundColor: new Je() };
        break;
      case "RectAreaLight":
        t = { color: new Je(), position: new N(), halfWidth: new N(), halfHeight: new N() };
        break;
    }
    return i[e.id] = t, t;
  } };
}
function qg() {
  const i = {};
  return { get: function(e) {
    if (i[e.id] !== void 0) return i[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new pe() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new pe() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new pe(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i[e.id] = t, t;
  } };
}
let Yg = 0;
function Kg(i, e) {
  return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Zg(i) {
  const e = new jg(), t = qg(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new N());
  const r = new N(), s = new ut(), o = new ut();
  function a(c) {
    let h = 0, u = 0, d = 0;
    for (let v = 0; v < 9; v++) n.probe[v].set(0, 0, 0);
    let f = 0, g = 0, _ = 0, m = 0, p = 0, T = 0, E = 0, S = 0, C = 0, R = 0, A = 0;
    c.sort(Kg);
    for (let v = 0, x = c.length; v < x; v++) {
      const w = c[v], L = w.color, U = w.intensity, D = w.distance, H = w.shadow && w.shadow.map ? w.shadow.map.texture : null;
      if (w.isAmbientLight) h += L.r * U, u += L.g * U, d += L.b * U;
      else if (w.isLightProbe) {
        for (let k = 0; k < 9; k++) n.probe[k].addScaledVector(w.sh.coefficients[k], U);
        A++;
      } else if (w.isDirectionalLight) {
        const k = e.get(w);
        if (k.color.copy(w.color).multiplyScalar(w.intensity), w.castShadow) {
          const q = w.shadow, G = t.get(w);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize, n.directionalShadow[f] = G, n.directionalShadowMap[f] = H, n.directionalShadowMatrix[f] = w.shadow.matrix, T++;
        }
        n.directional[f] = k, f++;
      } else if (w.isSpotLight) {
        const k = e.get(w);
        k.position.setFromMatrixPosition(w.matrixWorld), k.color.copy(L).multiplyScalar(U), k.distance = D, k.coneCos = Math.cos(w.angle), k.penumbraCos = Math.cos(w.angle * (1 - w.penumbra)), k.decay = w.decay, n.spot[_] = k;
        const q = w.shadow;
        if (w.map && (n.spotLightMap[C] = w.map, C++, q.updateMatrices(w), w.castShadow && R++), n.spotLightMatrix[_] = q.matrix, w.castShadow) {
          const G = t.get(w);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize, n.spotShadow[_] = G, n.spotShadowMap[_] = H, S++;
        }
        _++;
      } else if (w.isRectAreaLight) {
        const k = e.get(w);
        k.color.copy(L).multiplyScalar(U), k.halfWidth.set(w.width * 0.5, 0, 0), k.halfHeight.set(0, w.height * 0.5, 0), n.rectArea[m] = k, m++;
      } else if (w.isPointLight) {
        const k = e.get(w);
        if (k.color.copy(w.color).multiplyScalar(w.intensity), k.distance = w.distance, k.decay = w.decay, w.castShadow) {
          const q = w.shadow, G = t.get(w);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize, G.shadowCameraNear = q.camera.near, G.shadowCameraFar = q.camera.far, n.pointShadow[g] = G, n.pointShadowMap[g] = H, n.pointShadowMatrix[g] = w.shadow.matrix, E++;
        }
        n.point[g] = k, g++;
      } else if (w.isHemisphereLight) {
        const k = e.get(w);
        k.skyColor.copy(w.color).multiplyScalar(U), k.groundColor.copy(w.groundColor).multiplyScalar(U), n.hemi[p] = k, p++;
      }
    }
    m > 0 && (i.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = _e.LTC_FLOAT_1, n.rectAreaLTC2 = _e.LTC_FLOAT_2) : (n.rectAreaLTC1 = _e.LTC_HALF_1, n.rectAreaLTC2 = _e.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const I = n.hash;
    (I.directionalLength !== f || I.pointLength !== g || I.spotLength !== _ || I.rectAreaLength !== m || I.hemiLength !== p || I.numDirectionalShadows !== T || I.numPointShadows !== E || I.numSpotShadows !== S || I.numSpotMaps !== C || I.numLightProbes !== A) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = m, n.point.length = g, n.hemi.length = p, n.directionalShadow.length = T, n.directionalShadowMap.length = T, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = S, n.spotShadowMap.length = S, n.directionalShadowMatrix.length = T, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = S + C - R, n.spotLightMap.length = C, n.numSpotLightShadowsWithMaps = R, n.numLightProbes = A, I.directionalLength = f, I.pointLength = g, I.spotLength = _, I.rectAreaLength = m, I.hemiLength = p, I.numDirectionalShadows = T, I.numPointShadows = E, I.numSpotShadows = S, I.numSpotMaps = C, I.numLightProbes = A, n.version = Yg++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, g = 0, _ = 0;
    const m = h.matrixWorldInverse;
    for (let p = 0, T = c.length; p < T; p++) {
      const E = c[p];
      if (E.isDirectionalLight) {
        const S = n.directional[u];
        S.direction.setFromMatrixPosition(E.matrixWorld), r.setFromMatrixPosition(E.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(m), u++;
      } else if (E.isSpotLight) {
        const S = n.spot[f];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), S.direction.setFromMatrixPosition(E.matrixWorld), r.setFromMatrixPosition(E.target.matrixWorld), S.direction.sub(r), S.direction.transformDirection(m), f++;
      } else if (E.isRectAreaLight) {
        const S = n.rectArea[g];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), o.identity(), s.copy(E.matrixWorld), s.premultiply(m), o.extractRotation(s), S.halfWidth.set(E.width * 0.5, 0, 0), S.halfHeight.set(0, E.height * 0.5, 0), S.halfWidth.applyMatrix4(o), S.halfHeight.applyMatrix4(o), g++;
      } else if (E.isPointLight) {
        const S = n.point[d];
        S.position.setFromMatrixPosition(E.matrixWorld), S.position.applyMatrix4(m), d++;
      } else if (E.isHemisphereLight) {
        const S = n.hemi[_];
        S.direction.setFromMatrixPosition(E.matrixWorld), S.direction.transformDirection(m), _++;
      }
    }
  }
  return { setup: a, setupView: l, state: n };
}
function jl(i) {
  const e = new Zg(i), t = [], n = [];
  function r(h) {
    c.camera = h, t.length = 0, n.length = 0;
  }
  function s(h) {
    t.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    e.setup(t);
  }
  function l(h) {
    e.setupView(t, h);
  }
  const c = { lightsArray: t, shadowsArray: n, camera: null, lights: e, transmissionRenderTarget: {} };
  return { init: r, state: c, setupLights: a, setupLightsView: l, pushLight: s, pushShadow: o };
}
function Jg(i) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(r, s = 0) {
    const o = e.get(r);
    let a;
    return o === void 0 ? (a = new jl(i), e.set(r, [a])) : s >= o.length ? (a = new jl(i), o.push(a)) : a = o[s], a;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
const $g = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Qg = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function e_(i, e, t) {
  let n = new xa();
  const r = new pe(), s = new pe(), o = new xt(), a = new xf({ depthPacking: Nh }), l = new Mf(), c = {}, h = t.maxTextureSize, u = { [Xn]: Xt, [Xt]: Xn, [Wt]: Wt }, d = new jn({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new pe() }, radius: { value: 4 } }, vertexShader: $g, fragmentShader: Qg }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const g = new Ft();
  g.setAttribute("position", new Nt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  const _ = new yt(g, d), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Ql;
  let p = this.type;
  this.render = function(R, A, I) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || R.length === 0) return;
    const v = i.getRenderTarget(), x = i.getActiveCubeFace(), w = i.getActiveMipmapLevel(), L = i.state;
    L.setBlending(Vn), L.buffers.depth.getReversed() === true ? L.buffers.color.setClear(0, 0, 0, 0) : L.buffers.color.setClear(1, 1, 1, 1), L.buffers.depth.setTest(true), L.setScissorTest(false);
    const U = p !== Pn && this.type === Pn, D = p === Pn && this.type !== Pn;
    for (let H = 0, k = R.length; H < k; H++) {
      const q = R[H], G = q.shadow;
      if (G === void 0) {
        console.warn("THREE.WebGLShadowMap:", q, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === false && G.needsUpdate === false) continue;
      r.copy(G.mapSize);
      const te = G.getFrameExtents();
      if (r.multiply(te), s.copy(G.mapSize), (r.x > h || r.y > h) && (r.x > h && (s.x = Math.floor(h / te.x), r.x = s.x * te.x, G.mapSize.x = s.x), r.y > h && (s.y = Math.floor(h / te.y), r.y = s.y * te.y, G.mapSize.y = s.y)), G.map === null || U === true || D === true) {
        const ae = this.type !== Pn ? { minFilter: hn, magFilter: hn } : {};
        G.map !== null && G.map.dispose(), G.map = new ui(r.x, r.y, ae), G.map.texture.name = q.name + ".shadowMap", G.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(G.map), i.clear();
      const $ = G.getViewportCount();
      for (let ae = 0; ae < $; ae++) {
        const we = G.getViewport(ae);
        o.set(s.x * we.x, s.y * we.y, s.x * we.z, s.y * we.w), L.viewport(o), G.updateMatrices(q, ae), n = G.getFrustum(), S(A, I, G.camera, q, this.type);
      }
      G.isPointLightShadow !== true && this.type === Pn && T(G, I), G.needsUpdate = false;
    }
    p = this.type, m.needsUpdate = false, i.setRenderTarget(v, x, w);
  };
  function T(R, A) {
    const I = e.update(_);
    d.defines.VSM_SAMPLES !== R.blurSamples && (d.defines.VSM_SAMPLES = R.blurSamples, f.defines.VSM_SAMPLES = R.blurSamples, d.needsUpdate = true, f.needsUpdate = true), R.mapPass === null && (R.mapPass = new ui(r.x, r.y)), d.uniforms.shadow_pass.value = R.map.texture, d.uniforms.resolution.value = R.mapSize, d.uniforms.radius.value = R.radius, i.setRenderTarget(R.mapPass), i.clear(), i.renderBufferDirect(A, null, I, d, _, null), f.uniforms.shadow_pass.value = R.mapPass.texture, f.uniforms.resolution.value = R.mapSize, f.uniforms.radius.value = R.radius, i.setRenderTarget(R.map), i.clear(), i.renderBufferDirect(A, null, I, f, _, null);
  }
  function E(R, A, I, v) {
    let x = null;
    const w = I.isPointLight === true ? R.customDistanceMaterial : R.customDepthMaterial;
    if (w !== void 0) x = w;
    else if (x = I.isPointLight === true ? l : a, i.localClippingEnabled && A.clipShadows === true && Array.isArray(A.clippingPlanes) && A.clippingPlanes.length !== 0 || A.displacementMap && A.displacementScale !== 0 || A.alphaMap && A.alphaTest > 0 || A.map && A.alphaTest > 0 || A.alphaToCoverage === true) {
      const L = x.uuid, U = A.uuid;
      let D = c[L];
      D === void 0 && (D = {}, c[L] = D);
      let H = D[U];
      H === void 0 && (H = x.clone(), D[U] = H, A.addEventListener("dispose", C)), x = H;
    }
    if (x.visible = A.visible, x.wireframe = A.wireframe, v === Pn ? x.side = A.shadowSide !== null ? A.shadowSide : A.side : x.side = A.shadowSide !== null ? A.shadowSide : u[A.side], x.alphaMap = A.alphaMap, x.alphaTest = A.alphaToCoverage === true ? 0.5 : A.alphaTest, x.map = A.map, x.clipShadows = A.clipShadows, x.clippingPlanes = A.clippingPlanes, x.clipIntersection = A.clipIntersection, x.displacementMap = A.displacementMap, x.displacementScale = A.displacementScale, x.displacementBias = A.displacementBias, x.wireframeLinewidth = A.wireframeLinewidth, x.linewidth = A.linewidth, I.isPointLight === true && x.isMeshDistanceMaterial === true) {
      const L = i.properties.get(x);
      L.light = I;
    }
    return x;
  }
  function S(R, A, I, v, x) {
    if (R.visible === false) return;
    if (R.layers.test(A.layers) && (R.isMesh || R.isLine || R.isPoints) && (R.castShadow || R.receiveShadow && x === Pn) && (!R.frustumCulled || n.intersectsObject(R))) {
      R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse, R.matrixWorld);
      const U = e.update(R), D = R.material;
      if (Array.isArray(D)) {
        const H = U.groups;
        for (let k = 0, q = H.length; k < q; k++) {
          const G = H[k], te = D[G.materialIndex];
          if (te && te.visible) {
            const $ = E(R, te, v, x);
            R.onBeforeShadow(i, R, A, I, U, $, G), i.renderBufferDirect(I, null, U, $, R, G), R.onAfterShadow(i, R, A, I, U, $, G);
          }
        }
      } else if (D.visible) {
        const H = E(R, D, v, x);
        R.onBeforeShadow(i, R, A, I, U, H, null), i.renderBufferDirect(I, null, U, H, R, null), R.onAfterShadow(i, R, A, I, U, H, null);
      }
    }
    const L = R.children;
    for (let U = 0, D = L.length; U < D; U++) S(L[U], A, I, v, x);
  }
  function C(R) {
    R.target.removeEventListener("dispose", C);
    for (const I in c) {
      const v = c[I], x = R.target.uuid;
      x in v && (v[x].dispose(), delete v[x]);
    }
  }
}
const t_ = { [go]: _o, [vo]: So, [xo]: yo, [Hi]: Mo, [_o]: go, [So]: vo, [yo]: xo, [Mo]: Hi };
function n_(i, e) {
  function t() {
    let F = false;
    const de = new xt();
    let ge = null;
    const Te = new xt(0, 0, 0, 0);
    return { setMask: function(he) {
      ge !== he && !F && (i.colorMask(he, he, he, he), ge = he);
    }, setLocked: function(he) {
      F = he;
    }, setClear: function(he, ie, Pe, Ge, ct) {
      ct === true && (he *= Ge, ie *= Ge, Pe *= Ge), de.set(he, ie, Pe, Ge), Te.equals(de) === false && (i.clearColor(he, ie, Pe, Ge), Te.copy(de));
    }, reset: function() {
      F = false, ge = null, Te.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let F = false, de = false, ge = null, Te = null, he = null;
    return { setReversed: function(ie) {
      if (de !== ie) {
        const Pe = e.get("EXT_clip_control");
        ie ? Pe.clipControlEXT(Pe.LOWER_LEFT_EXT, Pe.ZERO_TO_ONE_EXT) : Pe.clipControlEXT(Pe.LOWER_LEFT_EXT, Pe.NEGATIVE_ONE_TO_ONE_EXT), de = ie;
        const Ge = he;
        he = null, this.setClear(Ge);
      }
    }, getReversed: function() {
      return de;
    }, setTest: function(ie) {
      ie ? re(i.DEPTH_TEST) : ye(i.DEPTH_TEST);
    }, setMask: function(ie) {
      ge !== ie && !F && (i.depthMask(ie), ge = ie);
    }, setFunc: function(ie) {
      if (de && (ie = t_[ie]), Te !== ie) {
        switch (ie) {
          case go:
            i.depthFunc(i.NEVER);
            break;
          case _o:
            i.depthFunc(i.ALWAYS);
            break;
          case vo:
            i.depthFunc(i.LESS);
            break;
          case Hi:
            i.depthFunc(i.LEQUAL);
            break;
          case xo:
            i.depthFunc(i.EQUAL);
            break;
          case Mo:
            i.depthFunc(i.GEQUAL);
            break;
          case So:
            i.depthFunc(i.GREATER);
            break;
          case yo:
            i.depthFunc(i.NOTEQUAL);
            break;
          default:
            i.depthFunc(i.LEQUAL);
        }
        Te = ie;
      }
    }, setLocked: function(ie) {
      F = ie;
    }, setClear: function(ie) {
      he !== ie && (de && (ie = 1 - ie), i.clearDepth(ie), he = ie);
    }, reset: function() {
      F = false, ge = null, Te = null, he = null, de = false;
    } };
  }
  function r() {
    let F = false, de = null, ge = null, Te = null, he = null, ie = null, Pe = null, Ge = null, ct = null;
    return { setTest: function(nt) {
      F || (nt ? re(i.STENCIL_TEST) : ye(i.STENCIL_TEST));
    }, setMask: function(nt) {
      de !== nt && !F && (i.stencilMask(nt), de = nt);
    }, setFunc: function(nt, En, fn) {
      (ge !== nt || Te !== En || he !== fn) && (i.stencilFunc(nt, En, fn), ge = nt, Te = En, he = fn);
    }, setOp: function(nt, En, fn) {
      (ie !== nt || Pe !== En || Ge !== fn) && (i.stencilOp(nt, En, fn), ie = nt, Pe = En, Ge = fn);
    }, setLocked: function(nt) {
      F = nt;
    }, setClear: function(nt) {
      ct !== nt && (i.clearStencil(nt), ct = nt);
    }, reset: function() {
      F = false, de = null, ge = null, Te = null, he = null, ie = null, Pe = null, Ge = null, ct = null;
    } };
  }
  const s = new t(), o = new n(), a = new r(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, _ = false, m = null, p = null, T = null, E = null, S = null, C = null, R = null, A = new Je(0, 0, 0), I = 0, v = false, x = null, w = null, L = null, U = null, D = null;
  const H = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let k = false, q = 0;
  const G = i.getParameter(i.VERSION);
  G.indexOf("WebGL") !== -1 ? (q = parseFloat(/^WebGL (\d)/.exec(G)[1]), k = q >= 1) : G.indexOf("OpenGL ES") !== -1 && (q = parseFloat(/^OpenGL ES (\d)/.exec(G)[1]), k = q >= 2);
  let te = null, $ = {};
  const ae = i.getParameter(i.SCISSOR_BOX), we = i.getParameter(i.VIEWPORT), fe = new xt().fromArray(ae), Xe = new xt().fromArray(we);
  function qe(F, de, ge, Te) {
    const he = new Uint8Array(4), ie = i.createTexture();
    i.bindTexture(F, ie), i.texParameteri(F, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(F, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Pe = 0; Pe < ge; Pe++) F === i.TEXTURE_3D || F === i.TEXTURE_2D_ARRAY ? i.texImage3D(de, 0, i.RGBA, 1, 1, Te, 0, i.RGBA, i.UNSIGNED_BYTE, he) : i.texImage2D(de + Pe, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, he);
    return ie;
  }
  const ee = {};
  ee[i.TEXTURE_2D] = qe(i.TEXTURE_2D, i.TEXTURE_2D, 1), ee[i.TEXTURE_CUBE_MAP] = qe(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), ee[i.TEXTURE_2D_ARRAY] = qe(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), ee[i.TEXTURE_3D] = qe(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), re(i.DEPTH_TEST), o.setFunc(Hi), X(false), j(Fa), re(i.CULL_FACE), B(Vn);
  function re(F) {
    h[F] !== true && (i.enable(F), h[F] = true);
  }
  function ye(F) {
    h[F] !== false && (i.disable(F), h[F] = false);
  }
  function De(F, de) {
    return u[F] !== de ? (i.bindFramebuffer(F, de), u[F] = de, F === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = de), F === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = de), true) : false;
  }
  function be(F, de) {
    let ge = f, Te = false;
    if (F) {
      ge = d.get(de), ge === void 0 && (ge = [], d.set(de, ge));
      const he = F.textures;
      if (ge.length !== he.length || ge[0] !== i.COLOR_ATTACHMENT0) {
        for (let ie = 0, Pe = he.length; ie < Pe; ie++) ge[ie] = i.COLOR_ATTACHMENT0 + ie;
        ge.length = he.length, Te = true;
      }
    } else ge[0] !== i.BACK && (ge[0] = i.BACK, Te = true);
    Te && i.drawBuffers(ge);
  }
  function Ze(F) {
    return g !== F ? (i.useProgram(F), g = F, true) : false;
  }
  const it = { [si]: i.FUNC_ADD, [ah]: i.FUNC_SUBTRACT, [lh]: i.FUNC_REVERSE_SUBTRACT };
  it[ch] = i.MIN, it[hh] = i.MAX;
  const P = { [uh]: i.ZERO, [fh]: i.ONE, [dh]: i.SRC_COLOR, [po]: i.SRC_ALPHA, [xh]: i.SRC_ALPHA_SATURATE, [_h]: i.DST_COLOR, [mh]: i.DST_ALPHA, [ph]: i.ONE_MINUS_SRC_COLOR, [mo]: i.ONE_MINUS_SRC_ALPHA, [vh]: i.ONE_MINUS_DST_COLOR, [gh]: i.ONE_MINUS_DST_ALPHA, [Mh]: i.CONSTANT_COLOR, [Sh]: i.ONE_MINUS_CONSTANT_COLOR, [yh]: i.CONSTANT_ALPHA, [Eh]: i.ONE_MINUS_CONSTANT_ALPHA };
  function B(F, de, ge, Te, he, ie, Pe, Ge, ct, nt) {
    if (F === Vn) {
      _ === true && (ye(i.BLEND), _ = false);
      return;
    }
    if (_ === false && (re(i.BLEND), _ = true), F !== oh) {
      if (F !== m || nt !== v) {
        if ((p !== si || S !== si) && (i.blendEquation(i.FUNC_ADD), p = si, S = si), nt) switch (F) {
          case ki:
            i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case Oa:
            i.blendFunc(i.ONE, i.ONE);
            break;
          case ka:
            i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
            break;
          case Ba:
            i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", F);
            break;
        }
        else switch (F) {
          case ki:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
            break;
          case Oa:
            i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
            break;
          case ka:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Ba:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", F);
            break;
        }
        T = null, E = null, C = null, R = null, A.set(0, 0, 0), I = 0, m = F, v = nt;
      }
      return;
    }
    he = he || de, ie = ie || ge, Pe = Pe || Te, (de !== p || he !== S) && (i.blendEquationSeparate(it[de], it[he]), p = de, S = he), (ge !== T || Te !== E || ie !== C || Pe !== R) && (i.blendFuncSeparate(P[ge], P[Te], P[ie], P[Pe]), T = ge, E = Te, C = ie, R = Pe), (Ge.equals(A) === false || ct !== I) && (i.blendColor(Ge.r, Ge.g, Ge.b, ct), A.copy(Ge), I = ct), m = F, v = false;
  }
  function O(F, de) {
    F.side === Wt ? ye(i.CULL_FACE) : re(i.CULL_FACE);
    let ge = F.side === Xt;
    de && (ge = !ge), X(ge), F.blending === ki && F.transparent === false ? B(Vn) : B(F.blending, F.blendEquation, F.blendSrc, F.blendDst, F.blendEquationAlpha, F.blendSrcAlpha, F.blendDstAlpha, F.blendColor, F.blendAlpha, F.premultipliedAlpha), o.setFunc(F.depthFunc), o.setTest(F.depthTest), o.setMask(F.depthWrite), s.setMask(F.colorWrite);
    const Te = F.stencilWrite;
    a.setTest(Te), Te && (a.setMask(F.stencilWriteMask), a.setFunc(F.stencilFunc, F.stencilRef, F.stencilFuncMask), a.setOp(F.stencilFail, F.stencilZFail, F.stencilZPass)), ne(F.polygonOffset, F.polygonOffsetFactor, F.polygonOffsetUnits), F.alphaToCoverage === true ? re(i.SAMPLE_ALPHA_TO_COVERAGE) : ye(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function X(F) {
    x !== F && (F ? i.frontFace(i.CW) : i.frontFace(i.CCW), x = F);
  }
  function j(F) {
    F !== rh ? (re(i.CULL_FACE), F !== w && (F === Fa ? i.cullFace(i.BACK) : F === sh ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : ye(i.CULL_FACE), w = F;
  }
  function se(F) {
    F !== L && (k && i.lineWidth(F), L = F);
  }
  function ne(F, de, ge) {
    F ? (re(i.POLYGON_OFFSET_FILL), (U !== de || D !== ge) && (i.polygonOffset(de, ge), U = de, D = ge)) : ye(i.POLYGON_OFFSET_FILL);
  }
  function le(F) {
    F ? re(i.SCISSOR_TEST) : ye(i.SCISSOR_TEST);
  }
  function Oe(F) {
    F === void 0 && (F = i.TEXTURE0 + H - 1), te !== F && (i.activeTexture(F), te = F);
  }
  function Ne(F, de, ge) {
    ge === void 0 && (te === null ? ge = i.TEXTURE0 + H - 1 : ge = te);
    let Te = $[ge];
    Te === void 0 && (Te = { type: void 0, texture: void 0 }, $[ge] = Te), (Te.type !== F || Te.texture !== de) && (te !== ge && (i.activeTexture(ge), te = ge), i.bindTexture(F, de || ee[F]), Te.type = F, Te.texture = de);
  }
  function b() {
    const F = $[te];
    F !== void 0 && F.type !== void 0 && (i.bindTexture(F.type, null), F.type = void 0, F.texture = void 0);
  }
  function M() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function W() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function J() {
    try {
      i.texSubImage2D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function oe() {
    try {
      i.texSubImage3D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Q() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Le() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function me() {
    try {
      i.texStorage2D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Re() {
    try {
      i.texStorage3D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Ce() {
    try {
      i.texImage2D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function ce() {
    try {
      i.texImage3D(...arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Me(F) {
    fe.equals(F) === false && (i.scissor(F.x, F.y, F.z, F.w), fe.copy(F));
  }
  function He(F) {
    Xe.equals(F) === false && (i.viewport(F.x, F.y, F.z, F.w), Xe.copy(F));
  }
  function Ue(F, de) {
    let ge = c.get(de);
    ge === void 0 && (ge = /* @__PURE__ */ new WeakMap(), c.set(de, ge));
    let Te = ge.get(F);
    Te === void 0 && (Te = i.getUniformBlockIndex(de, F.name), ge.set(F, Te));
  }
  function ve(F, de) {
    const Te = c.get(de).get(F);
    l.get(de) !== Te && (i.uniformBlockBinding(de, Te, F.__bindingPointIndex), l.set(de, Te));
  }
  function je() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(true, true, true, true), i.clearColor(0, 0, 0, 0), i.depthMask(true), i.depthFunc(i.LESS), o.setReversed(false), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, te = null, $ = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], g = null, _ = false, m = null, p = null, T = null, E = null, S = null, C = null, R = null, A = new Je(0, 0, 0), I = 0, v = false, x = null, w = null, L = null, U = null, D = null, fe.set(0, 0, i.canvas.width, i.canvas.height), Xe.set(0, 0, i.canvas.width, i.canvas.height), s.reset(), o.reset(), a.reset();
  }
  return { buffers: { color: s, depth: o, stencil: a }, enable: re, disable: ye, bindFramebuffer: De, drawBuffers: be, useProgram: Ze, setBlending: B, setMaterial: O, setFlipSided: X, setCullFace: j, setLineWidth: se, setPolygonOffset: ne, setScissorTest: le, activeTexture: Oe, bindTexture: Ne, unbindTexture: b, compressedTexImage2D: M, compressedTexImage3D: W, texImage2D: Ce, texImage3D: ce, updateUBOMapping: Ue, uniformBlockBinding: ve, texStorage2D: me, texStorage3D: Re, texSubImage2D: J, texSubImage3D: oe, compressedTexSubImage2D: Q, compressedTexSubImage3D: Le, scissor: Me, viewport: He, reset: je };
}
function i_(i, e, t, n, r, s, o) {
  const a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new pe(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = false;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(b, M) {
    return f ? new OffscreenCanvas(b, M) : vr("canvas");
  }
  function _(b, M, W) {
    let J = 1;
    const oe = Ne(b);
    if ((oe.width > W || oe.height > W) && (J = W / Math.max(oe.width, oe.height)), J < 1) if (typeof HTMLImageElement < "u" && b instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && b instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && b instanceof ImageBitmap || typeof VideoFrame < "u" && b instanceof VideoFrame) {
      const Q = Math.floor(J * oe.width), Le = Math.floor(J * oe.height);
      u === void 0 && (u = g(Q, Le));
      const me = M ? g(Q, Le) : u;
      return me.width = Q, me.height = Le, me.getContext("2d").drawImage(b, 0, 0, Q, Le), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + oe.width + "x" + oe.height + ") to (" + Q + "x" + Le + ")."), me;
    } else return "data" in b && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + oe.width + "x" + oe.height + ")."), b;
    return b;
  }
  function m(b) {
    return b.generateMipmaps;
  }
  function p(b) {
    i.generateMipmap(b);
  }
  function T(b) {
    return b.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : b.isWebGL3DRenderTarget ? i.TEXTURE_3D : b.isWebGLArrayRenderTarget || b.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function E(b, M, W, J, oe = false) {
    if (b !== null) {
      if (i[b] !== void 0) return i[b];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + b + "'");
    }
    let Q = M;
    if (M === i.RED && (W === i.FLOAT && (Q = i.R32F), W === i.HALF_FLOAT && (Q = i.R16F), W === i.UNSIGNED_BYTE && (Q = i.R8)), M === i.RED_INTEGER && (W === i.UNSIGNED_BYTE && (Q = i.R8UI), W === i.UNSIGNED_SHORT && (Q = i.R16UI), W === i.UNSIGNED_INT && (Q = i.R32UI), W === i.BYTE && (Q = i.R8I), W === i.SHORT && (Q = i.R16I), W === i.INT && (Q = i.R32I)), M === i.RG && (W === i.FLOAT && (Q = i.RG32F), W === i.HALF_FLOAT && (Q = i.RG16F), W === i.UNSIGNED_BYTE && (Q = i.RG8)), M === i.RG_INTEGER && (W === i.UNSIGNED_BYTE && (Q = i.RG8UI), W === i.UNSIGNED_SHORT && (Q = i.RG16UI), W === i.UNSIGNED_INT && (Q = i.RG32UI), W === i.BYTE && (Q = i.RG8I), W === i.SHORT && (Q = i.RG16I), W === i.INT && (Q = i.RG32I)), M === i.RGB_INTEGER && (W === i.UNSIGNED_BYTE && (Q = i.RGB8UI), W === i.UNSIGNED_SHORT && (Q = i.RGB16UI), W === i.UNSIGNED_INT && (Q = i.RGB32UI), W === i.BYTE && (Q = i.RGB8I), W === i.SHORT && (Q = i.RGB16I), W === i.INT && (Q = i.RGB32I)), M === i.RGBA_INTEGER && (W === i.UNSIGNED_BYTE && (Q = i.RGBA8UI), W === i.UNSIGNED_SHORT && (Q = i.RGBA16UI), W === i.UNSIGNED_INT && (Q = i.RGBA32UI), W === i.BYTE && (Q = i.RGBA8I), W === i.SHORT && (Q = i.RGBA16I), W === i.INT && (Q = i.RGBA32I)), M === i.RGB && (W === i.UNSIGNED_INT_5_9_9_9_REV && (Q = i.RGB9_E5), W === i.UNSIGNED_INT_10F_11F_11F_REV && (Q = i.R11F_G11F_B10F)), M === i.RGBA) {
      const Le = oe ? cs : tt.getTransfer(J);
      W === i.FLOAT && (Q = i.RGBA32F), W === i.HALF_FLOAT && (Q = i.RGBA16F), W === i.UNSIGNED_BYTE && (Q = Le === st ? i.SRGB8_ALPHA8 : i.RGBA8), W === i.UNSIGNED_SHORT_4_4_4_4 && (Q = i.RGBA4), W === i.UNSIGNED_SHORT_5_5_5_1 && (Q = i.RGB5_A1);
    }
    return (Q === i.R16F || Q === i.R32F || Q === i.RG16F || Q === i.RG32F || Q === i.RGBA16F || Q === i.RGBA32F) && e.get("EXT_color_buffer_float"), Q;
  }
  function S(b, M) {
    let W;
    return b ? M === null || M === ci || M === pr ? W = i.DEPTH24_STENCIL8 : M === Ln ? W = i.DEPTH32F_STENCIL8 : M === dr && (W = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : M === null || M === ci || M === pr ? W = i.DEPTH_COMPONENT24 : M === Ln ? W = i.DEPTH_COMPONENT32F : M === dr && (W = i.DEPTH_COMPONENT16), W;
  }
  function C(b, M) {
    return m(b) === true || b.isFramebufferTexture && b.minFilter !== hn && b.minFilter !== mn ? Math.log2(Math.max(M.width, M.height)) + 1 : b.mipmaps !== void 0 && b.mipmaps.length > 0 ? b.mipmaps.length : b.isCompressedTexture && Array.isArray(b.image) ? M.mipmaps.length : 1;
  }
  function R(b) {
    const M = b.target;
    M.removeEventListener("dispose", R), I(M), M.isVideoTexture && h.delete(M);
  }
  function A(b) {
    const M = b.target;
    M.removeEventListener("dispose", A), x(M);
  }
  function I(b) {
    const M = n.get(b);
    if (M.__webglInit === void 0) return;
    const W = b.source, J = d.get(W);
    if (J) {
      const oe = J[M.__cacheKey];
      oe.usedTimes--, oe.usedTimes === 0 && v(b), Object.keys(J).length === 0 && d.delete(W);
    }
    n.remove(b);
  }
  function v(b) {
    const M = n.get(b);
    i.deleteTexture(M.__webglTexture);
    const W = b.source, J = d.get(W);
    delete J[M.__cacheKey], o.memory.textures--;
  }
  function x(b) {
    const M = n.get(b);
    if (b.depthTexture && (b.depthTexture.dispose(), n.remove(b.depthTexture)), b.isWebGLCubeRenderTarget) for (let J = 0; J < 6; J++) {
      if (Array.isArray(M.__webglFramebuffer[J])) for (let oe = 0; oe < M.__webglFramebuffer[J].length; oe++) i.deleteFramebuffer(M.__webglFramebuffer[J][oe]);
      else i.deleteFramebuffer(M.__webglFramebuffer[J]);
      M.__webglDepthbuffer && i.deleteRenderbuffer(M.__webglDepthbuffer[J]);
    }
    else {
      if (Array.isArray(M.__webglFramebuffer)) for (let J = 0; J < M.__webglFramebuffer.length; J++) i.deleteFramebuffer(M.__webglFramebuffer[J]);
      else i.deleteFramebuffer(M.__webglFramebuffer);
      if (M.__webglDepthbuffer && i.deleteRenderbuffer(M.__webglDepthbuffer), M.__webglMultisampledFramebuffer && i.deleteFramebuffer(M.__webglMultisampledFramebuffer), M.__webglColorRenderbuffer) for (let J = 0; J < M.__webglColorRenderbuffer.length; J++) M.__webglColorRenderbuffer[J] && i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);
      M.__webglDepthRenderbuffer && i.deleteRenderbuffer(M.__webglDepthRenderbuffer);
    }
    const W = b.textures;
    for (let J = 0, oe = W.length; J < oe; J++) {
      const Q = n.get(W[J]);
      Q.__webglTexture && (i.deleteTexture(Q.__webglTexture), o.memory.textures--), n.remove(W[J]);
    }
    n.remove(b);
  }
  let w = 0;
  function L() {
    w = 0;
  }
  function U() {
    const b = w;
    return b >= r.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + b + " texture units while this GPU supports only " + r.maxTextures), w += 1, b;
  }
  function D(b) {
    const M = [];
    return M.push(b.wrapS), M.push(b.wrapT), M.push(b.wrapR || 0), M.push(b.magFilter), M.push(b.minFilter), M.push(b.anisotropy), M.push(b.internalFormat), M.push(b.format), M.push(b.type), M.push(b.generateMipmaps), M.push(b.premultiplyAlpha), M.push(b.flipY), M.push(b.unpackAlignment), M.push(b.colorSpace), M.join();
  }
  function H(b, M) {
    const W = n.get(b);
    if (b.isVideoTexture && le(b), b.isRenderTargetTexture === false && b.isExternalTexture !== true && b.version > 0 && W.__version !== b.version) {
      const J = b.image;
      if (J === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (J.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        ee(W, b, M);
        return;
      }
    } else b.isExternalTexture && (W.__webglTexture = b.sourceTexture ? b.sourceTexture : null);
    t.bindTexture(i.TEXTURE_2D, W.__webglTexture, i.TEXTURE0 + M);
  }
  function k(b, M) {
    const W = n.get(b);
    if (b.isRenderTargetTexture === false && b.version > 0 && W.__version !== b.version) {
      ee(W, b, M);
      return;
    }
    t.bindTexture(i.TEXTURE_2D_ARRAY, W.__webglTexture, i.TEXTURE0 + M);
  }
  function q(b, M) {
    const W = n.get(b);
    if (b.isRenderTargetTexture === false && b.version > 0 && W.__version !== b.version) {
      ee(W, b, M);
      return;
    }
    t.bindTexture(i.TEXTURE_3D, W.__webglTexture, i.TEXTURE0 + M);
  }
  function G(b, M) {
    const W = n.get(b);
    if (b.version > 0 && W.__version !== b.version) {
      re(W, b, M);
      return;
    }
    t.bindTexture(i.TEXTURE_CUBE_MAP, W.__webglTexture, i.TEXTURE0 + M);
  }
  const te = { [Wi]: i.REPEAT, [ai]: i.CLAMP_TO_EDGE, [To]: i.MIRRORED_REPEAT }, $ = { [hn]: i.NEAREST, [Uh]: i.NEAREST_MIPMAP_NEAREST, [Rr]: i.NEAREST_MIPMAP_LINEAR, [mn]: i.LINEAR, [Ps]: i.LINEAR_MIPMAP_NEAREST, [li]: i.LINEAR_MIPMAP_LINEAR }, ae = { [Oh]: i.NEVER, [Gh]: i.ALWAYS, [kh]: i.LESS, [fc]: i.LEQUAL, [Bh]: i.EQUAL, [Vh]: i.GEQUAL, [zh]: i.GREATER, [Hh]: i.NOTEQUAL };
  function we(b, M) {
    if (M.type === Ln && e.has("OES_texture_float_linear") === false && (M.magFilter === mn || M.magFilter === Ps || M.magFilter === Rr || M.magFilter === li || M.minFilter === mn || M.minFilter === Ps || M.minFilter === Rr || M.minFilter === li) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(b, i.TEXTURE_WRAP_S, te[M.wrapS]), i.texParameteri(b, i.TEXTURE_WRAP_T, te[M.wrapT]), (b === i.TEXTURE_3D || b === i.TEXTURE_2D_ARRAY) && i.texParameteri(b, i.TEXTURE_WRAP_R, te[M.wrapR]), i.texParameteri(b, i.TEXTURE_MAG_FILTER, $[M.magFilter]), i.texParameteri(b, i.TEXTURE_MIN_FILTER, $[M.minFilter]), M.compareFunction && (i.texParameteri(b, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(b, i.TEXTURE_COMPARE_FUNC, ae[M.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (M.magFilter === hn || M.minFilter !== Rr && M.minFilter !== li || M.type === Ln && e.has("OES_texture_float_linear") === false) return;
      if (M.anisotropy > 1 || n.get(M).__currentAnisotropy) {
        const W = e.get("EXT_texture_filter_anisotropic");
        i.texParameterf(b, W.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(M.anisotropy, r.getMaxAnisotropy())), n.get(M).__currentAnisotropy = M.anisotropy;
      }
    }
  }
  function fe(b, M) {
    let W = false;
    b.__webglInit === void 0 && (b.__webglInit = true, M.addEventListener("dispose", R));
    const J = M.source;
    let oe = d.get(J);
    oe === void 0 && (oe = {}, d.set(J, oe));
    const Q = D(M);
    if (Q !== b.__cacheKey) {
      oe[Q] === void 0 && (oe[Q] = { texture: i.createTexture(), usedTimes: 0 }, o.memory.textures++, W = true), oe[Q].usedTimes++;
      const Le = oe[b.__cacheKey];
      Le !== void 0 && (oe[b.__cacheKey].usedTimes--, Le.usedTimes === 0 && v(M)), b.__cacheKey = Q, b.__webglTexture = oe[Q].texture;
    }
    return W;
  }
  function Xe(b, M, W) {
    return Math.floor(Math.floor(b / W) / M);
  }
  function qe(b, M, W, J) {
    const Q = b.updateRanges;
    if (Q.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, M.width, M.height, W, J, M.data);
    else {
      Q.sort((ce, Me) => ce.start - Me.start);
      let Le = 0;
      for (let ce = 1; ce < Q.length; ce++) {
        const Me = Q[Le], He = Q[ce], Ue = Me.start + Me.count, ve = Xe(He.start, M.width, 4), je = Xe(Me.start, M.width, 4);
        He.start <= Ue + 1 && ve === je && Xe(He.start + He.count - 1, M.width, 4) === ve ? Me.count = Math.max(Me.count, He.start + He.count - Me.start) : (++Le, Q[Le] = He);
      }
      Q.length = Le + 1;
      const me = i.getParameter(i.UNPACK_ROW_LENGTH), Re = i.getParameter(i.UNPACK_SKIP_PIXELS), Ce = i.getParameter(i.UNPACK_SKIP_ROWS);
      i.pixelStorei(i.UNPACK_ROW_LENGTH, M.width);
      for (let ce = 0, Me = Q.length; ce < Me; ce++) {
        const He = Q[ce], Ue = Math.floor(He.start / 4), ve = Math.ceil(He.count / 4), je = Ue % M.width, F = Math.floor(Ue / M.width), de = ve, ge = 1;
        i.pixelStorei(i.UNPACK_SKIP_PIXELS, je), i.pixelStorei(i.UNPACK_SKIP_ROWS, F), t.texSubImage2D(i.TEXTURE_2D, 0, je, F, de, ge, W, J, M.data);
      }
      b.clearUpdateRanges(), i.pixelStorei(i.UNPACK_ROW_LENGTH, me), i.pixelStorei(i.UNPACK_SKIP_PIXELS, Re), i.pixelStorei(i.UNPACK_SKIP_ROWS, Ce);
    }
  }
  function ee(b, M, W) {
    let J = i.TEXTURE_2D;
    (M.isDataArrayTexture || M.isCompressedArrayTexture) && (J = i.TEXTURE_2D_ARRAY), M.isData3DTexture && (J = i.TEXTURE_3D);
    const oe = fe(b, M), Q = M.source;
    t.bindTexture(J, b.__webglTexture, i.TEXTURE0 + W);
    const Le = n.get(Q);
    if (Q.version !== Le.__version || oe === true) {
      t.activeTexture(i.TEXTURE0 + W);
      const me = tt.getPrimaries(tt.workingColorSpace), Re = M.colorSpace === Hn ? null : tt.getPrimaries(M.colorSpace), Ce = M.colorSpace === Hn || me === Re ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, M.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, M.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ce);
      let ce = _(M.image, false, r.maxTextureSize);
      ce = Oe(M, ce);
      const Me = s.convert(M.format, M.colorSpace), He = s.convert(M.type);
      let Ue = E(M.internalFormat, Me, He, M.colorSpace, M.isVideoTexture);
      we(J, M);
      let ve;
      const je = M.mipmaps, F = M.isVideoTexture !== true, de = Le.__version === void 0 || oe === true, ge = Q.dataReady, Te = C(M, ce);
      if (M.isDepthTexture) Ue = S(M.format === gr, M.type), de && (F ? t.texStorage2D(i.TEXTURE_2D, 1, Ue, ce.width, ce.height) : t.texImage2D(i.TEXTURE_2D, 0, Ue, ce.width, ce.height, 0, Me, He, null));
      else if (M.isDataTexture) if (je.length > 0) {
        F && de && t.texStorage2D(i.TEXTURE_2D, Te, Ue, je[0].width, je[0].height);
        for (let he = 0, ie = je.length; he < ie; he++) ve = je[he], F ? ge && t.texSubImage2D(i.TEXTURE_2D, he, 0, 0, ve.width, ve.height, Me, He, ve.data) : t.texImage2D(i.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, Me, He, ve.data);
        M.generateMipmaps = false;
      } else F ? (de && t.texStorage2D(i.TEXTURE_2D, Te, Ue, ce.width, ce.height), ge && qe(M, ce, Me, He)) : t.texImage2D(i.TEXTURE_2D, 0, Ue, ce.width, ce.height, 0, Me, He, ce.data);
      else if (M.isCompressedTexture) if (M.isCompressedArrayTexture) {
        F && de && t.texStorage3D(i.TEXTURE_2D_ARRAY, Te, Ue, je[0].width, je[0].height, ce.depth);
        for (let he = 0, ie = je.length; he < ie; he++) if (ve = je[he], M.format !== ln) if (Me !== null) if (F) {
          if (ge) if (M.layerUpdates.size > 0) {
            const Pe = yl(ve.width, ve.height, M.format, M.type);
            for (const Ge of M.layerUpdates) {
              const ct = ve.data.subarray(Ge * Pe / ve.data.BYTES_PER_ELEMENT, (Ge + 1) * Pe / ve.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, he, 0, 0, Ge, ve.width, ve.height, 1, Me, ct);
            }
            M.clearLayerUpdates();
          } else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, he, 0, 0, 0, ve.width, ve.height, ce.depth, Me, ve.data);
        } else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, he, Ue, ve.width, ve.height, ce.depth, 0, ve.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else F ? ge && t.texSubImage3D(i.TEXTURE_2D_ARRAY, he, 0, 0, 0, ve.width, ve.height, ce.depth, Me, He, ve.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, he, Ue, ve.width, ve.height, ce.depth, 0, Me, He, ve.data);
      } else {
        F && de && t.texStorage2D(i.TEXTURE_2D, Te, Ue, je[0].width, je[0].height);
        for (let he = 0, ie = je.length; he < ie; he++) ve = je[he], M.format !== ln ? Me !== null ? F ? ge && t.compressedTexSubImage2D(i.TEXTURE_2D, he, 0, 0, ve.width, ve.height, Me, ve.data) : t.compressedTexImage2D(i.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, ve.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : F ? ge && t.texSubImage2D(i.TEXTURE_2D, he, 0, 0, ve.width, ve.height, Me, He, ve.data) : t.texImage2D(i.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, Me, He, ve.data);
      }
      else if (M.isDataArrayTexture) if (F) {
        if (de && t.texStorage3D(i.TEXTURE_2D_ARRAY, Te, Ue, ce.width, ce.height, ce.depth), ge) if (M.layerUpdates.size > 0) {
          const he = yl(ce.width, ce.height, M.format, M.type);
          for (const ie of M.layerUpdates) {
            const Pe = ce.data.subarray(ie * he / ce.data.BYTES_PER_ELEMENT, (ie + 1) * he / ce.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, ie, ce.width, ce.height, 1, Me, He, Pe);
          }
          M.clearLayerUpdates();
        } else t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ce.width, ce.height, ce.depth, Me, He, ce.data);
      } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, Ue, ce.width, ce.height, ce.depth, 0, Me, He, ce.data);
      else if (M.isData3DTexture) F ? (de && t.texStorage3D(i.TEXTURE_3D, Te, Ue, ce.width, ce.height, ce.depth), ge && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ce.width, ce.height, ce.depth, Me, He, ce.data)) : t.texImage3D(i.TEXTURE_3D, 0, Ue, ce.width, ce.height, ce.depth, 0, Me, He, ce.data);
      else if (M.isFramebufferTexture) {
        if (de) if (F) t.texStorage2D(i.TEXTURE_2D, Te, Ue, ce.width, ce.height);
        else {
          let he = ce.width, ie = ce.height;
          for (let Pe = 0; Pe < Te; Pe++) t.texImage2D(i.TEXTURE_2D, Pe, Ue, he, ie, 0, Me, He, null), he >>= 1, ie >>= 1;
        }
      } else if (je.length > 0) {
        if (F && de) {
          const he = Ne(je[0]);
          t.texStorage2D(i.TEXTURE_2D, Te, Ue, he.width, he.height);
        }
        for (let he = 0, ie = je.length; he < ie; he++) ve = je[he], F ? ge && t.texSubImage2D(i.TEXTURE_2D, he, 0, 0, Me, He, ve) : t.texImage2D(i.TEXTURE_2D, he, Ue, Me, He, ve);
        M.generateMipmaps = false;
      } else if (F) {
        if (de) {
          const he = Ne(ce);
          t.texStorage2D(i.TEXTURE_2D, Te, Ue, he.width, he.height);
        }
        ge && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Me, He, ce);
      } else t.texImage2D(i.TEXTURE_2D, 0, Ue, Me, He, ce);
      m(M) && p(J), Le.__version = Q.version, M.onUpdate && M.onUpdate(M);
    }
    b.__version = M.version;
  }
  function re(b, M, W) {
    if (M.image.length !== 6) return;
    const J = fe(b, M), oe = M.source;
    t.bindTexture(i.TEXTURE_CUBE_MAP, b.__webglTexture, i.TEXTURE0 + W);
    const Q = n.get(oe);
    if (oe.version !== Q.__version || J === true) {
      t.activeTexture(i.TEXTURE0 + W);
      const Le = tt.getPrimaries(tt.workingColorSpace), me = M.colorSpace === Hn ? null : tt.getPrimaries(M.colorSpace), Re = M.colorSpace === Hn || Le === me ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, M.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, M.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Re);
      const Ce = M.isCompressedTexture || M.image[0].isCompressedTexture, ce = M.image[0] && M.image[0].isDataTexture, Me = [];
      for (let ie = 0; ie < 6; ie++) !Ce && !ce ? Me[ie] = _(M.image[ie], true, r.maxCubemapSize) : Me[ie] = ce ? M.image[ie].image : M.image[ie], Me[ie] = Oe(M, Me[ie]);
      const He = Me[0], Ue = s.convert(M.format, M.colorSpace), ve = s.convert(M.type), je = E(M.internalFormat, Ue, ve, M.colorSpace), F = M.isVideoTexture !== true, de = Q.__version === void 0 || J === true, ge = oe.dataReady;
      let Te = C(M, He);
      we(i.TEXTURE_CUBE_MAP, M);
      let he;
      if (Ce) {
        F && de && t.texStorage2D(i.TEXTURE_CUBE_MAP, Te, je, He.width, He.height);
        for (let ie = 0; ie < 6; ie++) {
          he = Me[ie].mipmaps;
          for (let Pe = 0; Pe < he.length; Pe++) {
            const Ge = he[Pe];
            M.format !== ln ? Ue !== null ? F ? ge && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe, 0, 0, Ge.width, Ge.height, Ue, Ge.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe, je, Ge.width, Ge.height, 0, Ge.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : F ? ge && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe, 0, 0, Ge.width, Ge.height, Ue, ve, Ge.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe, je, Ge.width, Ge.height, 0, Ue, ve, Ge.data);
          }
        }
      } else {
        if (he = M.mipmaps, F && de) {
          he.length > 0 && Te++;
          const ie = Ne(Me[0]);
          t.texStorage2D(i.TEXTURE_CUBE_MAP, Te, je, ie.width, ie.height);
        }
        for (let ie = 0; ie < 6; ie++) if (ce) {
          F ? ge && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, Me[ie].width, Me[ie].height, Ue, ve, Me[ie].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, je, Me[ie].width, Me[ie].height, 0, Ue, ve, Me[ie].data);
          for (let Pe = 0; Pe < he.length; Pe++) {
            const ct = he[Pe].image[ie].image;
            F ? ge && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe + 1, 0, 0, ct.width, ct.height, Ue, ve, ct.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe + 1, je, ct.width, ct.height, 0, Ue, ve, ct.data);
          }
        } else {
          F ? ge && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, 0, 0, Ue, ve, Me[ie]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, 0, je, Ue, ve, Me[ie]);
          for (let Pe = 0; Pe < he.length; Pe++) {
            const Ge = he[Pe];
            F ? ge && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe + 1, 0, 0, Ue, ve, Ge.image[ie]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ie, Pe + 1, je, Ue, ve, Ge.image[ie]);
          }
        }
      }
      m(M) && p(i.TEXTURE_CUBE_MAP), Q.__version = oe.version, M.onUpdate && M.onUpdate(M);
    }
    b.__version = M.version;
  }
  function ye(b, M, W, J, oe, Q) {
    const Le = s.convert(W.format, W.colorSpace), me = s.convert(W.type), Re = E(W.internalFormat, Le, me, W.colorSpace), Ce = n.get(M), ce = n.get(W);
    if (ce.__renderTarget = M, !Ce.__hasExternalTextures) {
      const Me = Math.max(1, M.width >> Q), He = Math.max(1, M.height >> Q);
      oe === i.TEXTURE_3D || oe === i.TEXTURE_2D_ARRAY ? t.texImage3D(oe, Q, Re, Me, He, M.depth, 0, Le, me, null) : t.texImage2D(oe, Q, Re, Me, He, 0, Le, me, null);
    }
    t.bindFramebuffer(i.FRAMEBUFFER, b), ne(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, J, oe, ce.__webglTexture, 0, se(M)) : (oe === i.TEXTURE_2D || oe >= i.TEXTURE_CUBE_MAP_POSITIVE_X && oe <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, J, oe, ce.__webglTexture, Q), t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function De(b, M, W) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, b), M.depthBuffer) {
      const J = M.depthTexture, oe = J && J.isDepthTexture ? J.type : null, Q = S(M.stencilBuffer, oe), Le = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, me = se(M);
      ne(M) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, me, Q, M.width, M.height) : W ? i.renderbufferStorageMultisample(i.RENDERBUFFER, me, Q, M.width, M.height) : i.renderbufferStorage(i.RENDERBUFFER, Q, M.width, M.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Le, i.RENDERBUFFER, b);
    } else {
      const J = M.textures;
      for (let oe = 0; oe < J.length; oe++) {
        const Q = J[oe], Le = s.convert(Q.format, Q.colorSpace), me = s.convert(Q.type), Re = E(Q.internalFormat, Le, me, Q.colorSpace), Ce = se(M);
        W && ne(M) === false ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Ce, Re, M.width, M.height) : ne(M) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Ce, Re, M.width, M.height) : i.renderbufferStorage(i.RENDERBUFFER, Re, M.width, M.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function be(b, M) {
    if (M && M.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i.FRAMEBUFFER, b), !(M.depthTexture && M.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const J = n.get(M.depthTexture);
    J.__renderTarget = M, (!J.__webglTexture || M.depthTexture.image.width !== M.width || M.depthTexture.image.height !== M.height) && (M.depthTexture.image.width = M.width, M.depthTexture.image.height = M.height, M.depthTexture.needsUpdate = true), H(M.depthTexture, 0);
    const oe = J.__webglTexture, Q = se(M);
    if (M.depthTexture.format === mr) ne(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, oe, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, oe, 0);
    else if (M.depthTexture.format === gr) ne(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, oe, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, oe, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function Ze(b) {
    const M = n.get(b), W = b.isWebGLCubeRenderTarget === true;
    if (M.__boundDepthTexture !== b.depthTexture) {
      const J = b.depthTexture;
      if (M.__depthDisposeCallback && M.__depthDisposeCallback(), J) {
        const oe = () => {
          delete M.__boundDepthTexture, delete M.__depthDisposeCallback, J.removeEventListener("dispose", oe);
        };
        J.addEventListener("dispose", oe), M.__depthDisposeCallback = oe;
      }
      M.__boundDepthTexture = J;
    }
    if (b.depthTexture && !M.__autoAllocateDepthBuffer) {
      if (W) throw new Error("target.depthTexture not supported in Cube render targets");
      const J = b.texture.mipmaps;
      J && J.length > 0 ? be(M.__webglFramebuffer[0], b) : be(M.__webglFramebuffer, b);
    } else if (W) {
      M.__webglDepthbuffer = [];
      for (let J = 0; J < 6; J++) if (t.bindFramebuffer(i.FRAMEBUFFER, M.__webglFramebuffer[J]), M.__webglDepthbuffer[J] === void 0) M.__webglDepthbuffer[J] = i.createRenderbuffer(), De(M.__webglDepthbuffer[J], b, false);
      else {
        const oe = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Q = M.__webglDepthbuffer[J];
        i.bindRenderbuffer(i.RENDERBUFFER, Q), i.framebufferRenderbuffer(i.FRAMEBUFFER, oe, i.RENDERBUFFER, Q);
      }
    } else {
      const J = b.texture.mipmaps;
      if (J && J.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, M.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, M.__webglFramebuffer), M.__webglDepthbuffer === void 0) M.__webglDepthbuffer = i.createRenderbuffer(), De(M.__webglDepthbuffer, b, false);
      else {
        const oe = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Q = M.__webglDepthbuffer;
        i.bindRenderbuffer(i.RENDERBUFFER, Q), i.framebufferRenderbuffer(i.FRAMEBUFFER, oe, i.RENDERBUFFER, Q);
      }
    }
    t.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function it(b, M, W) {
    const J = n.get(b);
    M !== void 0 && ye(J.__webglFramebuffer, b, b.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), W !== void 0 && Ze(b);
  }
  function P(b) {
    const M = b.texture, W = n.get(b), J = n.get(M);
    b.addEventListener("dispose", A);
    const oe = b.textures, Q = b.isWebGLCubeRenderTarget === true, Le = oe.length > 1;
    if (Le || (J.__webglTexture === void 0 && (J.__webglTexture = i.createTexture()), J.__version = M.version, o.memory.textures++), Q) {
      W.__webglFramebuffer = [];
      for (let me = 0; me < 6; me++) if (M.mipmaps && M.mipmaps.length > 0) {
        W.__webglFramebuffer[me] = [];
        for (let Re = 0; Re < M.mipmaps.length; Re++) W.__webglFramebuffer[me][Re] = i.createFramebuffer();
      } else W.__webglFramebuffer[me] = i.createFramebuffer();
    } else {
      if (M.mipmaps && M.mipmaps.length > 0) {
        W.__webglFramebuffer = [];
        for (let me = 0; me < M.mipmaps.length; me++) W.__webglFramebuffer[me] = i.createFramebuffer();
      } else W.__webglFramebuffer = i.createFramebuffer();
      if (Le) for (let me = 0, Re = oe.length; me < Re; me++) {
        const Ce = n.get(oe[me]);
        Ce.__webglTexture === void 0 && (Ce.__webglTexture = i.createTexture(), o.memory.textures++);
      }
      if (b.samples > 0 && ne(b) === false) {
        W.__webglMultisampledFramebuffer = i.createFramebuffer(), W.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, W.__webglMultisampledFramebuffer);
        for (let me = 0; me < oe.length; me++) {
          const Re = oe[me];
          W.__webglColorRenderbuffer[me] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, W.__webglColorRenderbuffer[me]);
          const Ce = s.convert(Re.format, Re.colorSpace), ce = s.convert(Re.type), Me = E(Re.internalFormat, Ce, ce, Re.colorSpace, b.isXRRenderTarget === true), He = se(b);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, He, Me, b.width, b.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + me, i.RENDERBUFFER, W.__webglColorRenderbuffer[me]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), b.depthBuffer && (W.__webglDepthRenderbuffer = i.createRenderbuffer(), De(W.__webglDepthRenderbuffer, b, true)), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      t.bindTexture(i.TEXTURE_CUBE_MAP, J.__webglTexture), we(i.TEXTURE_CUBE_MAP, M);
      for (let me = 0; me < 6; me++) if (M.mipmaps && M.mipmaps.length > 0) for (let Re = 0; Re < M.mipmaps.length; Re++) ye(W.__webglFramebuffer[me][Re], b, M, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + me, Re);
      else ye(W.__webglFramebuffer[me], b, M, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0);
      m(M) && p(i.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (Le) {
      for (let me = 0, Re = oe.length; me < Re; me++) {
        const Ce = oe[me], ce = n.get(Ce);
        let Me = i.TEXTURE_2D;
        (b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (Me = b.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(Me, ce.__webglTexture), we(Me, Ce), ye(W.__webglFramebuffer, b, Ce, i.COLOR_ATTACHMENT0 + me, Me, 0), m(Ce) && p(Me);
      }
      t.unbindTexture();
    } else {
      let me = i.TEXTURE_2D;
      if ((b.isWebGL3DRenderTarget || b.isWebGLArrayRenderTarget) && (me = b.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(me, J.__webglTexture), we(me, M), M.mipmaps && M.mipmaps.length > 0) for (let Re = 0; Re < M.mipmaps.length; Re++) ye(W.__webglFramebuffer[Re], b, M, i.COLOR_ATTACHMENT0, me, Re);
      else ye(W.__webglFramebuffer, b, M, i.COLOR_ATTACHMENT0, me, 0);
      m(M) && p(me), t.unbindTexture();
    }
    b.depthBuffer && Ze(b);
  }
  function B(b) {
    const M = b.textures;
    for (let W = 0, J = M.length; W < J; W++) {
      const oe = M[W];
      if (m(oe)) {
        const Q = T(b), Le = n.get(oe).__webglTexture;
        t.bindTexture(Q, Le), p(Q), t.unbindTexture();
      }
    }
  }
  const O = [], X = [];
  function j(b) {
    if (b.samples > 0) {
      if (ne(b) === false) {
        const M = b.textures, W = b.width, J = b.height;
        let oe = i.COLOR_BUFFER_BIT;
        const Q = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Le = n.get(b), me = M.length > 1;
        if (me) for (let Ce = 0; Ce < M.length; Ce++) t.bindFramebuffer(i.FRAMEBUFFER, Le.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ce, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, Le.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ce, i.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i.READ_FRAMEBUFFER, Le.__webglMultisampledFramebuffer);
        const Re = b.texture.mipmaps;
        Re && Re.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Le.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Le.__webglFramebuffer);
        for (let Ce = 0; Ce < M.length; Ce++) {
          if (b.resolveDepthBuffer && (b.depthBuffer && (oe |= i.DEPTH_BUFFER_BIT), b.stencilBuffer && b.resolveStencilBuffer && (oe |= i.STENCIL_BUFFER_BIT)), me) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Le.__webglColorRenderbuffer[Ce]);
            const ce = n.get(M[Ce]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ce, 0);
          }
          i.blitFramebuffer(0, 0, W, J, 0, 0, W, J, oe, i.NEAREST), l === true && (O.length = 0, X.length = 0, O.push(i.COLOR_ATTACHMENT0 + Ce), b.depthBuffer && b.resolveDepthBuffer === false && (O.push(Q), X.push(Q), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, X)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, O));
        }
        if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), me) for (let Ce = 0; Ce < M.length; Ce++) {
          t.bindFramebuffer(i.FRAMEBUFFER, Le.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ce, i.RENDERBUFFER, Le.__webglColorRenderbuffer[Ce]);
          const ce = n.get(M[Ce]).__webglTexture;
          t.bindFramebuffer(i.FRAMEBUFFER, Le.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ce, i.TEXTURE_2D, ce, 0);
        }
        t.bindFramebuffer(i.DRAW_FRAMEBUFFER, Le.__webglMultisampledFramebuffer);
      } else if (b.depthBuffer && b.resolveDepthBuffer === false && l) {
        const M = b.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [M]);
      }
    }
  }
  function se(b) {
    return Math.min(r.maxSamples, b.samples);
  }
  function ne(b) {
    const M = n.get(b);
    return b.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && M.__useRenderToTexture !== false;
  }
  function le(b) {
    const M = o.render.frame;
    h.get(b) !== M && (h.set(b, M), b.update());
  }
  function Oe(b, M) {
    const W = b.colorSpace, J = b.format, oe = b.type;
    return b.isCompressedTexture === true || b.isVideoTexture === true || W !== Xi && W !== Hn && (tt.getTransfer(W) === st ? (J !== ln || oe !== Mn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", W)), M;
  }
  function Ne(b) {
    return typeof HTMLImageElement < "u" && b instanceof HTMLImageElement ? (c.width = b.naturalWidth || b.width, c.height = b.naturalHeight || b.height) : typeof VideoFrame < "u" && b instanceof VideoFrame ? (c.width = b.displayWidth, c.height = b.displayHeight) : (c.width = b.width, c.height = b.height), c;
  }
  this.allocateTextureUnit = U, this.resetTextureUnits = L, this.setTexture2D = H, this.setTexture2DArray = k, this.setTexture3D = q, this.setTextureCube = G, this.rebindTextures = it, this.setupRenderTarget = P, this.updateRenderTargetMipmap = B, this.updateMultisampleRenderTarget = j, this.setupDepthRenderbuffer = Ze, this.setupFrameBufferTexture = ye, this.useMultisampledRTT = ne;
}
function r_(i, e) {
  function t(n, r = Hn) {
    let s;
    const o = tt.getTransfer(r);
    if (n === Mn) return i.UNSIGNED_BYTE;
    if (n === ha) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === ua) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === sc) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === oc) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === ic) return i.BYTE;
    if (n === rc) return i.SHORT;
    if (n === dr) return i.UNSIGNED_SHORT;
    if (n === ca) return i.INT;
    if (n === ci) return i.UNSIGNED_INT;
    if (n === Ln) return i.FLOAT;
    if (n === Tr) return i.HALF_FLOAT;
    if (n === ac) return i.ALPHA;
    if (n === lc) return i.RGB;
    if (n === ln) return i.RGBA;
    if (n === mr) return i.DEPTH_COMPONENT;
    if (n === gr) return i.DEPTH_STENCIL;
    if (n === cc) return i.RED;
    if (n === fa) return i.RED_INTEGER;
    if (n === hc) return i.RG;
    if (n === da) return i.RG_INTEGER;
    if (n === pa) return i.RGBA_INTEGER;
    if (n === ns || n === is || n === rs || n === ss) if (o === st) if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
      if (n === ns) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === is) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === rs) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === ss) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
      if (n === ns) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === is) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === rs) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === ss) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === wo || n === Ao || n === Ro || n === Co) if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
      if (n === wo) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Ao) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === Ro) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Co) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Po || n === Do || n === Lo) if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
      if (n === Po || n === Do) return o === st ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
      if (n === Lo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === Uo || n === Io || n === No || n === Fo || n === Oo || n === ko || n === Bo || n === zo || n === Ho || n === Vo || n === Go || n === Wo || n === Xo || n === jo) if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
      if (n === Uo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Io) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === No) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Fo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Oo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === ko) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Bo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === zo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Ho) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Vo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Go) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Wo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === Xo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === jo) return o === st ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === qo || n === Yo || n === Ko) if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
      if (n === qo) return o === st ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === Yo) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === Ko) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === Zo || n === Jo || n === $o || n === Qo) if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
      if (n === Zo) return s.COMPRESSED_RED_RGTC1_EXT;
      if (n === Jo) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === $o) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === Qo) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === pr ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: t };
}
const s_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, o_ = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class a_ {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      const n = new Ec(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      const t = e.cameras[0].viewport, n = new jn({ vertexShader: s_, fragmentShader: o_, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new yt(new qn(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class l_ extends di {
  constructor(e, t) {
    super();
    const n = this;
    let r = null, s = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, g = null;
    const _ = typeof XRWebGLBinding < "u", m = new a_(), p = {}, T = t.getContextAttributes();
    let E = null, S = null;
    const C = [], R = [], A = new pe();
    let I = null;
    const v = new tn();
    v.viewport = new xt();
    const x = new tn();
    x.viewport = new xt();
    const w = [v, x], L = new Af();
    let U = null, D = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(ee) {
      let re = C[ee];
      return re === void 0 && (re = new Js(), C[ee] = re), re.getTargetRaySpace();
    }, this.getControllerGrip = function(ee) {
      let re = C[ee];
      return re === void 0 && (re = new Js(), C[ee] = re), re.getGripSpace();
    }, this.getHand = function(ee) {
      let re = C[ee];
      return re === void 0 && (re = new Js(), C[ee] = re), re.getHandSpace();
    };
    function H(ee) {
      const re = R.indexOf(ee.inputSource);
      if (re === -1) return;
      const ye = C[re];
      ye !== void 0 && (ye.update(ee.inputSource, ee.frame, c || o), ye.dispatchEvent({ type: ee.type, data: ee.inputSource }));
    }
    function k() {
      r.removeEventListener("select", H), r.removeEventListener("selectstart", H), r.removeEventListener("selectend", H), r.removeEventListener("squeeze", H), r.removeEventListener("squeezestart", H), r.removeEventListener("squeezeend", H), r.removeEventListener("end", k), r.removeEventListener("inputsourceschange", q);
      for (let ee = 0; ee < C.length; ee++) {
        const re = R[ee];
        re !== null && (R[ee] = null, C[ee].disconnect(re));
      }
      U = null, D = null, m.reset();
      for (const ee in p) delete p[ee];
      e.setRenderTarget(E), f = null, d = null, u = null, r = null, S = null, qe.stop(), n.isPresenting = false, e.setPixelRatio(I), e.setSize(A.width, A.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(ee) {
      s = ee, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(ee) {
      a = ee, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(ee) {
      c = ee;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u === null && _ && (u = new XRWebGLBinding(r, t)), u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return r;
    }, this.setSession = async function(ee) {
      if (r = ee, r !== null) {
        if (E = e.getRenderTarget(), r.addEventListener("select", H), r.addEventListener("selectstart", H), r.addEventListener("selectend", H), r.addEventListener("squeeze", H), r.addEventListener("squeezestart", H), r.addEventListener("squeezeend", H), r.addEventListener("end", k), r.addEventListener("inputsourceschange", q), T.xrCompatible !== true && await t.makeXRCompatible(), I = e.getPixelRatio(), e.getSize(A), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {
          let ye = null, De = null, be = null;
          T.depth && (be = T.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ye = T.stencil ? gr : mr, De = T.stencil ? pr : ci);
          const Ze = { colorFormat: t.RGBA8, depthFormat: be, scaleFactor: s };
          u = this.getBinding(), d = u.createProjectionLayer(Ze), r.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth, d.textureHeight, false), S = new ui(d.textureWidth, d.textureHeight, { format: ln, type: Mn, depthTexture: new yc(d.textureWidth, d.textureHeight, De, void 0, void 0, void 0, void 0, void 0, void 0, ye), stencilBuffer: T.stencil, colorSpace: e.outputColorSpace, samples: T.antialias ? 4 : 0, resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false });
        } else {
          const ye = { antialias: T.antialias, alpha: true, depth: T.depth, stencil: T.stencil, framebufferScaleFactor: s };
          f = new XRWebGLLayer(r, t, ye), r.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight, false), S = new ui(f.framebufferWidth, f.framebufferHeight, { format: ln, type: Mn, colorSpace: e.outputColorSpace, stencilBuffer: T.stencil, resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        }
        S.isXRRenderTarget = true, this.setFoveation(l), c = null, o = await r.requestReferenceSpace(a), qe.setContext(r), qe.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (r !== null) return r.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function q(ee) {
      for (let re = 0; re < ee.removed.length; re++) {
        const ye = ee.removed[re], De = R.indexOf(ye);
        De >= 0 && (R[De] = null, C[De].disconnect(ye));
      }
      for (let re = 0; re < ee.added.length; re++) {
        const ye = ee.added[re];
        let De = R.indexOf(ye);
        if (De === -1) {
          for (let Ze = 0; Ze < C.length; Ze++) if (Ze >= R.length) {
            R.push(ye), De = Ze;
            break;
          } else if (R[Ze] === null) {
            R[Ze] = ye, De = Ze;
            break;
          }
          if (De === -1) break;
        }
        const be = C[De];
        be && be.connect(ye);
      }
    }
    const G = new N(), te = new N();
    function $(ee, re, ye) {
      G.setFromMatrixPosition(re.matrixWorld), te.setFromMatrixPosition(ye.matrixWorld);
      const De = G.distanceTo(te), be = re.projectionMatrix.elements, Ze = ye.projectionMatrix.elements, it = be[14] / (be[10] - 1), P = be[14] / (be[10] + 1), B = (be[9] + 1) / be[5], O = (be[9] - 1) / be[5], X = (be[8] - 1) / be[0], j = (Ze[8] + 1) / Ze[0], se = it * X, ne = it * j, le = De / (-X + j), Oe = le * -X;
      if (re.matrixWorld.decompose(ee.position, ee.quaternion, ee.scale), ee.translateX(Oe), ee.translateZ(le), ee.matrixWorld.compose(ee.position, ee.quaternion, ee.scale), ee.matrixWorldInverse.copy(ee.matrixWorld).invert(), be[10] === -1) ee.projectionMatrix.copy(re.projectionMatrix), ee.projectionMatrixInverse.copy(re.projectionMatrixInverse);
      else {
        const Ne = it + le, b = P + le, M = se - Oe, W = ne + (De - Oe), J = B * P / b * Ne, oe = O * P / b * Ne;
        ee.projectionMatrix.makePerspective(M, W, J, oe, Ne, b), ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert();
      }
    }
    function ae(ee, re) {
      re === null ? ee.matrixWorld.copy(ee.matrix) : ee.matrixWorld.multiplyMatrices(re.matrixWorld, ee.matrix), ee.matrixWorldInverse.copy(ee.matrixWorld).invert();
    }
    this.updateCamera = function(ee) {
      if (r === null) return;
      let re = ee.near, ye = ee.far;
      m.texture !== null && (m.depthNear > 0 && (re = m.depthNear), m.depthFar > 0 && (ye = m.depthFar)), L.near = x.near = v.near = re, L.far = x.far = v.far = ye, (U !== L.near || D !== L.far) && (r.updateRenderState({ depthNear: L.near, depthFar: L.far }), U = L.near, D = L.far), L.layers.mask = ee.layers.mask | 6, v.layers.mask = L.layers.mask & 3, x.layers.mask = L.layers.mask & 5;
      const De = ee.parent, be = L.cameras;
      ae(L, De);
      for (let Ze = 0; Ze < be.length; Ze++) ae(be[Ze], De);
      be.length === 2 ? $(L, v, x) : L.projectionMatrix.copy(v.projectionMatrix), we(ee, L, De);
    };
    function we(ee, re, ye) {
      ye === null ? ee.matrix.copy(re.matrixWorld) : (ee.matrix.copy(ye.matrixWorld), ee.matrix.invert(), ee.matrix.multiply(re.matrixWorld)), ee.matrix.decompose(ee.position, ee.quaternion, ee.scale), ee.updateMatrixWorld(true), ee.projectionMatrix.copy(re.projectionMatrix), ee.projectionMatrixInverse.copy(re.projectionMatrixInverse), ee.isPerspectiveCamera && (ee.fov = _r * 2 * Math.atan(1 / ee.projectionMatrix.elements[5]), ee.zoom = 1);
    }
    this.getCamera = function() {
      return L;
    }, this.getFoveation = function() {
      if (!(d === null && f === null)) return l;
    }, this.setFoveation = function(ee) {
      l = ee, d !== null && (d.fixedFoveation = ee), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = ee);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(L);
    }, this.getCameraTexture = function(ee) {
      return p[ee];
    };
    let fe = null;
    function Xe(ee, re) {
      if (h = re.getViewerPose(c || o), g = re, h !== null) {
        const ye = h.views;
        f !== null && (e.setRenderTargetFramebuffer(S, f.framebuffer), e.setRenderTarget(S));
        let De = false;
        ye.length !== L.cameras.length && (L.cameras.length = 0, De = true);
        for (let P = 0; P < ye.length; P++) {
          const B = ye[P];
          let O = null;
          if (f !== null) O = f.getViewport(B);
          else {
            const j = u.getViewSubImage(d, B);
            O = j.viewport, P === 0 && (e.setRenderTargetTextures(S, j.colorTexture, j.depthStencilTexture), e.setRenderTarget(S));
          }
          let X = w[P];
          X === void 0 && (X = new tn(), X.layers.enable(P), X.viewport = new xt(), w[P] = X), X.matrix.fromArray(B.transform.matrix), X.matrix.decompose(X.position, X.quaternion, X.scale), X.projectionMatrix.fromArray(B.projectionMatrix), X.projectionMatrixInverse.copy(X.projectionMatrix).invert(), X.viewport.set(O.x, O.y, O.width, O.height), P === 0 && (L.matrix.copy(X.matrix), L.matrix.decompose(L.position, L.quaternion, L.scale)), De === true && L.cameras.push(X);
        }
        const be = r.enabledFeatures;
        if (be && be.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && _) {
          u = n.getBinding();
          const P = u.getDepthInformation(ye[0]);
          P && P.isValid && P.texture && m.init(P, r.renderState);
        }
        if (be && be.includes("camera-access") && _) {
          e.state.unbindTexture(), u = n.getBinding();
          for (let P = 0; P < ye.length; P++) {
            const B = ye[P].camera;
            if (B) {
              let O = p[B];
              O || (O = new Ec(), p[B] = O);
              const X = u.getCameraImage(B);
              O.sourceTexture = X;
            }
          }
        }
      }
      for (let ye = 0; ye < C.length; ye++) {
        const De = R[ye], be = C[ye];
        De !== null && be !== void 0 && be.update(De, re, c || o);
      }
      fe && fe(ee, re), re.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: re }), g = null;
    }
    const qe = new Oc();
    qe.setAnimationLoop(Xe), this.setAnimationLoop = function(ee) {
      fe = ee;
    }, this.dispose = function() {
    };
  }
}
const ni = new Sn(), c_ = new ut();
function h_(i, e) {
  function t(m, p) {
    m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
  }
  function n(m, p) {
    p.color.getRGB(m.fogColor.value, vc(i)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
  }
  function r(m, p, T, E, S) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? s(m, p) : p.isMeshToonMaterial ? (s(m, p), u(m, p)) : p.isMeshPhongMaterial ? (s(m, p), h(m, p)) : p.isMeshStandardMaterial ? (s(m, p), d(m, p), p.isMeshPhysicalMaterial && f(m, p, S)) : p.isMeshMatcapMaterial ? (s(m, p), g(m, p)) : p.isMeshDepthMaterial ? s(m, p) : p.isMeshDistanceMaterial ? (s(m, p), _(m, p)) : p.isMeshNormalMaterial ? s(m, p) : p.isLineBasicMaterial ? (o(m, p), p.isLineDashedMaterial && a(m, p)) : p.isPointsMaterial ? l(m, p, T, E) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function s(m, p) {
    m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Xt && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Xt && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
    const T = e.get(p), E = T.envMap, S = T.envMapRotation;
    E && (m.envMap.value = E, ni.copy(S), ni.x *= -1, ni.y *= -1, ni.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === false && (ni.y *= -1, ni.z *= -1), m.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(ni)), m.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === false ? -1 : 1, m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
  }
  function o(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
  }
  function a(m, p) {
    m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
  }
  function l(m, p, T, E) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * T, m.scale.value = E * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function c(m, p) {
    m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
  }
  function h(m, p) {
    m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(m, p) {
    p.gradientMap && (m.gradientMap.value = p.gradientMap);
  }
  function d(m, p) {
    m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
  }
  function f(m, p, T) {
    m.ior.value = p.ior, p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Xt && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = T.texture, m.transmissionSamplerSize.value.set(T.width, T.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, p) {
    p.matcap && (m.matcap.value = p.matcap);
  }
  function _(m, p) {
    const T = e.get(p).light;
    m.referencePosition.value.setFromMatrixPosition(T.matrixWorld), m.nearDistance.value = T.shadow.camera.near, m.farDistance.value = T.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: r };
}
function u_(i, e, t, n) {
  let r = {}, s = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(T, E) {
    const S = E.program;
    n.uniformBlockBinding(T, S);
  }
  function c(T, E) {
    let S = r[T.id];
    S === void 0 && (g(T), S = h(T), r[T.id] = S, T.addEventListener("dispose", m));
    const C = E.program;
    n.updateUBOMapping(T, C);
    const R = e.render.frame;
    s[T.id] !== R && (d(T), s[T.id] = R);
  }
  function h(T) {
    const E = u();
    T.__bindingPointIndex = E;
    const S = i.createBuffer(), C = T.__size, R = T.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, S), i.bufferData(i.UNIFORM_BUFFER, C, R), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, E, S), S;
  }
  function u() {
    for (let T = 0; T < a; T++) if (o.indexOf(T) === -1) return o.push(T), T;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(T) {
    const E = r[T.id], S = T.uniforms, C = T.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, E);
    for (let R = 0, A = S.length; R < A; R++) {
      const I = Array.isArray(S[R]) ? S[R] : [S[R]];
      for (let v = 0, x = I.length; v < x; v++) {
        const w = I[v];
        if (f(w, R, v, C) === true) {
          const L = w.__offset, U = Array.isArray(w.value) ? w.value : [w.value];
          let D = 0;
          for (let H = 0; H < U.length; H++) {
            const k = U[H], q = _(k);
            typeof k == "number" || typeof k == "boolean" ? (w.__data[0] = k, i.bufferSubData(i.UNIFORM_BUFFER, L + D, w.__data)) : k.isMatrix3 ? (w.__data[0] = k.elements[0], w.__data[1] = k.elements[1], w.__data[2] = k.elements[2], w.__data[3] = 0, w.__data[4] = k.elements[3], w.__data[5] = k.elements[4], w.__data[6] = k.elements[5], w.__data[7] = 0, w.__data[8] = k.elements[6], w.__data[9] = k.elements[7], w.__data[10] = k.elements[8], w.__data[11] = 0) : (k.toArray(w.__data, D), D += q.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, L, w.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function f(T, E, S, C) {
    const R = T.value, A = E + "_" + S;
    if (C[A] === void 0) return typeof R == "number" || typeof R == "boolean" ? C[A] = R : C[A] = R.clone(), true;
    {
      const I = C[A];
      if (typeof R == "number" || typeof R == "boolean") {
        if (I !== R) return C[A] = R, true;
      } else if (I.equals(R) === false) return I.copy(R), true;
    }
    return false;
  }
  function g(T) {
    const E = T.uniforms;
    let S = 0;
    const C = 16;
    for (let A = 0, I = E.length; A < I; A++) {
      const v = Array.isArray(E[A]) ? E[A] : [E[A]];
      for (let x = 0, w = v.length; x < w; x++) {
        const L = v[x], U = Array.isArray(L.value) ? L.value : [L.value];
        for (let D = 0, H = U.length; D < H; D++) {
          const k = U[D], q = _(k), G = S % C, te = G % q.boundary, $ = G + te;
          S += te, $ !== 0 && C - $ < q.storage && (S += C - $), L.__data = new Float32Array(q.storage / Float32Array.BYTES_PER_ELEMENT), L.__offset = S, S += q.storage;
        }
      }
    }
    const R = S % C;
    return R > 0 && (S += C - R), T.__size = S, T.__cache = {}, this;
  }
  function _(T) {
    const E = { boundary: 0, storage: 0 };
    return typeof T == "number" || typeof T == "boolean" ? (E.boundary = 4, E.storage = 4) : T.isVector2 ? (E.boundary = 8, E.storage = 8) : T.isVector3 || T.isColor ? (E.boundary = 16, E.storage = 12) : T.isVector4 ? (E.boundary = 16, E.storage = 16) : T.isMatrix3 ? (E.boundary = 48, E.storage = 48) : T.isMatrix4 ? (E.boundary = 64, E.storage = 64) : T.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", T), E;
  }
  function m(T) {
    const E = T.target;
    E.removeEventListener("dispose", m);
    const S = o.indexOf(E.__bindingPointIndex);
    o.splice(S, 1), i.deleteBuffer(r[E.id]), delete r[E.id], delete s[E.id];
  }
  function p() {
    for (const T in r) i.deleteBuffer(r[T]);
    o = [], r = {}, s = {};
  }
  return { bind: l, update: c, dispose: p };
}
class f_ {
  constructor(e = {}) {
    const { canvas: t = ou(), context: n = null, depth: r = true, stencil: s = false, alpha: o = false, antialias: a = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: u = false, reversedDepthBuffer: d = false } = e;
    this.isWebGLRenderer = true;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else f = o;
    const g = new Uint32Array(4), _ = new Int32Array(4);
    let m = null, p = null;
    const T = [], E = [];
    this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Gn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
    const S = this;
    let C = false;
    this._outputColorSpace = Ct;
    let R = 0, A = 0, I = null, v = -1, x = null;
    const w = new xt(), L = new xt();
    let U = null;
    const D = new Je(0);
    let H = 0, k = t.width, q = t.height, G = 1, te = null, $ = null;
    const ae = new xt(0, 0, k, q), we = new xt(0, 0, k, q);
    let fe = false;
    const Xe = new xa();
    let qe = false, ee = false;
    const re = new ut(), ye = new N(), De = new xt(), be = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true };
    let Ze = false;
    function it() {
      return I === null ? G : 1;
    }
    let P = n;
    function B(y, z) {
      return t.getContext(y, z);
    }
    try {
      const y = { alpha: true, depth: r, stencil: s, antialias: a, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: u };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${la}`), t.addEventListener("webglcontextlost", ge, false), t.addEventListener("webglcontextrestored", Te, false), t.addEventListener("webglcontextcreationerror", he, false), P === null) {
        const z = "webgl2";
        if (P = B(z, y), P === null) throw B(z) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (y) {
      throw console.error("THREE.WebGLRenderer: " + y.message), y;
    }
    let O, X, j, se, ne, le, Oe, Ne, b, M, W, J, oe, Q, Le, me, Re, Ce, ce, Me, He, Ue, ve, je;
    function F() {
      O = new ym(P), O.init(), Ue = new r_(P, O), X = new mm(P, O, e, Ue), j = new n_(P, O), X.reversedDepthBuffer && d && j.buffers.depth.setReversed(true), se = new Tm(P), ne = new Gg(), le = new i_(P, O, j, ne, X, Ue, se), Oe = new _m(S), Ne = new Sm(S), b = new Df(P), ve = new dm(P, b), M = new Em(P, b, se, ve), W = new Am(P, M, b, se), ce = new wm(P, X, le), me = new gm(ne), J = new Vg(S, Oe, Ne, O, X, ve, me), oe = new h_(S, ne), Q = new Xg(), Le = new Jg(O), Ce = new fm(S, Oe, Ne, j, W, f, l), Re = new e_(S, W, X), je = new u_(P, se, X, j), Me = new pm(P, O, se), He = new bm(P, O, se), se.programs = J.programs, S.capabilities = X, S.extensions = O, S.properties = ne, S.renderLists = Q, S.shadowMap = Re, S.state = j, S.info = se;
    }
    F();
    const de = new l_(S, P);
    this.xr = de, this.getContext = function() {
      return P;
    }, this.getContextAttributes = function() {
      return P.getContextAttributes();
    }, this.forceContextLoss = function() {
      const y = O.get("WEBGL_lose_context");
      y && y.loseContext();
    }, this.forceContextRestore = function() {
      const y = O.get("WEBGL_lose_context");
      y && y.restoreContext();
    }, this.getPixelRatio = function() {
      return G;
    }, this.setPixelRatio = function(y) {
      y !== void 0 && (G = y, this.setSize(k, q, false));
    }, this.getSize = function(y) {
      return y.set(k, q);
    }, this.setSize = function(y, z, K = true) {
      if (de.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = y, q = z, t.width = Math.floor(y * G), t.height = Math.floor(z * G), K === true && (t.style.width = y + "px", t.style.height = z + "px"), this.setViewport(0, 0, y, z);
    }, this.getDrawingBufferSize = function(y) {
      return y.set(k * G, q * G).floor();
    }, this.setDrawingBufferSize = function(y, z, K) {
      k = y, q = z, G = K, t.width = Math.floor(y * K), t.height = Math.floor(z * K), this.setViewport(0, 0, y, z);
    }, this.getCurrentViewport = function(y) {
      return y.copy(w);
    }, this.getViewport = function(y) {
      return y.copy(ae);
    }, this.setViewport = function(y, z, K, Z) {
      y.isVector4 ? ae.set(y.x, y.y, y.z, y.w) : ae.set(y, z, K, Z), j.viewport(w.copy(ae).multiplyScalar(G).round());
    }, this.getScissor = function(y) {
      return y.copy(we);
    }, this.setScissor = function(y, z, K, Z) {
      y.isVector4 ? we.set(y.x, y.y, y.z, y.w) : we.set(y, z, K, Z), j.scissor(L.copy(we).multiplyScalar(G).round());
    }, this.getScissorTest = function() {
      return fe;
    }, this.setScissorTest = function(y) {
      j.setScissorTest(fe = y);
    }, this.setOpaqueSort = function(y) {
      te = y;
    }, this.setTransparentSort = function(y) {
      $ = y;
    }, this.getClearColor = function(y) {
      return y.copy(Ce.getClearColor());
    }, this.setClearColor = function() {
      Ce.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ce.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ce.setClearAlpha(...arguments);
    }, this.clear = function(y = true, z = true, K = true) {
      let Z = 0;
      if (y) {
        let V = false;
        if (I !== null) {
          const ue = I.texture.format;
          V = ue === pa || ue === da || ue === fa;
        }
        if (V) {
          const ue = I.texture.type, xe = ue === Mn || ue === ci || ue === dr || ue === pr || ue === ha || ue === ua, Ae = Ce.getClearColor(), Ee = Ce.getClearAlpha(), ze = Ae.r, Ve = Ae.g, Fe = Ae.b;
          xe ? (g[0] = ze, g[1] = Ve, g[2] = Fe, g[3] = Ee, P.clearBufferuiv(P.COLOR, 0, g)) : (_[0] = ze, _[1] = Ve, _[2] = Fe, _[3] = Ee, P.clearBufferiv(P.COLOR, 0, _));
        } else Z |= P.COLOR_BUFFER_BIT;
      }
      z && (Z |= P.DEPTH_BUFFER_BIT), K && (Z |= P.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), P.clear(Z);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", ge, false), t.removeEventListener("webglcontextrestored", Te, false), t.removeEventListener("webglcontextcreationerror", he, false), Ce.dispose(), Q.dispose(), Le.dispose(), ne.dispose(), Oe.dispose(), Ne.dispose(), W.dispose(), ve.dispose(), je.dispose(), J.dispose(), de.dispose(), de.removeEventListener("sessionstart", fn), de.removeEventListener("sessionend", Pa), Kn.stop();
    };
    function ge(y) {
      y.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), C = true;
    }
    function Te() {
      console.log("THREE.WebGLRenderer: Context Restored."), C = false;
      const y = se.autoReset, z = Re.enabled, K = Re.autoUpdate, Z = Re.needsUpdate, V = Re.type;
      F(), se.autoReset = y, Re.enabled = z, Re.autoUpdate = K, Re.needsUpdate = Z, Re.type = V;
    }
    function he(y) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", y.statusMessage);
    }
    function ie(y) {
      const z = y.target;
      z.removeEventListener("dispose", ie), Pe(z);
    }
    function Pe(y) {
      Ge(y), ne.remove(y);
    }
    function Ge(y) {
      const z = ne.get(y).programs;
      z !== void 0 && (z.forEach(function(K) {
        J.releaseProgram(K);
      }), y.isShaderMaterial && J.releaseShaderCache(y));
    }
    this.renderBufferDirect = function(y, z, K, Z, V, ue) {
      z === null && (z = be);
      const xe = V.isMesh && V.matrixWorld.determinant() < 0, Ae = Kc(y, z, K, Z, V);
      j.setMaterial(Z, xe);
      let Ee = K.index, ze = 1;
      if (Z.wireframe === true) {
        if (Ee = M.getWireframeAttribute(K), Ee === void 0) return;
        ze = 2;
      }
      const Ve = K.drawRange, Fe = K.attributes.position;
      let $e = Ve.start * ze, rt = (Ve.start + Ve.count) * ze;
      ue !== null && ($e = Math.max($e, ue.start * ze), rt = Math.min(rt, (ue.start + ue.count) * ze)), Ee !== null ? ($e = Math.max($e, 0), rt = Math.min(rt, Ee.count)) : Fe != null && ($e = Math.max($e, 0), rt = Math.min(rt, Fe.count));
      const _t = rt - $e;
      if (_t < 0 || _t === 1 / 0) return;
      ve.setup(V, Z, Ae, K, Ee);
      let ft, lt = Me;
      if (Ee !== null && (ft = b.get(Ee), lt = He, lt.setIndex(ft)), V.isMesh) Z.wireframe === true ? (j.setLineWidth(Z.wireframeLinewidth * it()), lt.setMode(P.LINES)) : lt.setMode(P.TRIANGLES);
      else if (V.isLine) {
        let ke = Z.linewidth;
        ke === void 0 && (ke = 1), j.setLineWidth(ke * it()), V.isLineSegments ? lt.setMode(P.LINES) : V.isLineLoop ? lt.setMode(P.LINE_LOOP) : lt.setMode(P.LINE_STRIP);
      } else V.isPoints ? lt.setMode(P.POINTS) : V.isSprite && lt.setMode(P.TRIANGLES);
      if (V.isBatchedMesh) if (V._multiDrawInstances !== null) xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), lt.renderMultiDrawInstances(V._multiDrawStarts, V._multiDrawCounts, V._multiDrawCount, V._multiDrawInstances);
      else if (O.get("WEBGL_multi_draw")) lt.renderMultiDraw(V._multiDrawStarts, V._multiDrawCounts, V._multiDrawCount);
      else {
        const ke = V._multiDrawStarts, pt = V._multiDrawCounts, Qe = V._multiDrawCount, jt = Ee ? b.get(Ee).bytesPerElement : 1, _i = ne.get(Z).currentProgram.getUniforms();
        for (let qt = 0; qt < Qe; qt++) _i.setValue(P, "_gl_DrawID", qt), lt.render(ke[qt] / jt, pt[qt]);
      }
      else if (V.isInstancedMesh) lt.renderInstances($e, _t, V.count);
      else if (K.isInstancedBufferGeometry) {
        const ke = K._maxInstanceCount !== void 0 ? K._maxInstanceCount : 1 / 0, pt = Math.min(K.instanceCount, ke);
        lt.renderInstances($e, _t, pt);
      } else lt.render($e, _t);
    };
    function ct(y, z, K) {
      y.transparent === true && y.side === Wt && y.forceSinglePass === false ? (y.side = Xt, y.needsUpdate = true, Ar(y, z, K), y.side = Xn, y.needsUpdate = true, Ar(y, z, K), y.side = Wt) : Ar(y, z, K);
    }
    this.compile = function(y, z, K = null) {
      K === null && (K = y), p = Le.get(K), p.init(z), E.push(p), K.traverseVisible(function(V) {
        V.isLight && V.layers.test(z.layers) && (p.pushLight(V), V.castShadow && p.pushShadow(V));
      }), y !== K && y.traverseVisible(function(V) {
        V.isLight && V.layers.test(z.layers) && (p.pushLight(V), V.castShadow && p.pushShadow(V));
      }), p.setupLights();
      const Z = /* @__PURE__ */ new Set();
      return y.traverse(function(V) {
        if (!(V.isMesh || V.isPoints || V.isLine || V.isSprite)) return;
        const ue = V.material;
        if (ue) if (Array.isArray(ue)) for (let xe = 0; xe < ue.length; xe++) {
          const Ae = ue[xe];
          ct(Ae, K, V), Z.add(Ae);
        }
        else ct(ue, K, V), Z.add(ue);
      }), p = E.pop(), Z;
    }, this.compileAsync = function(y, z, K = null) {
      const Z = this.compile(y, z, K);
      return new Promise((V) => {
        function ue() {
          if (Z.forEach(function(xe) {
            ne.get(xe).currentProgram.isReady() && Z.delete(xe);
          }), Z.size === 0) {
            V(y);
            return;
          }
          setTimeout(ue, 10);
        }
        O.get("KHR_parallel_shader_compile") !== null ? ue() : setTimeout(ue, 10);
      });
    };
    let nt = null;
    function En(y) {
      nt && nt(y);
    }
    function fn() {
      Kn.stop();
    }
    function Pa() {
      Kn.start();
    }
    const Kn = new Oc();
    Kn.setAnimationLoop(En), typeof self < "u" && Kn.setContext(self), this.setAnimationLoop = function(y) {
      nt = y, de.setAnimationLoop(y), y === null ? Kn.stop() : Kn.start();
    }, de.addEventListener("sessionstart", fn), de.addEventListener("sessionend", Pa), this.render = function(y, z) {
      if (z !== void 0 && z.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === true) return;
      if (y.matrixWorldAutoUpdate === true && y.updateMatrixWorld(), z.parent === null && z.matrixWorldAutoUpdate === true && z.updateMatrixWorld(), de.enabled === true && de.isPresenting === true && (de.cameraAutoUpdate === true && de.updateCamera(z), z = de.getCamera()), y.isScene === true && y.onBeforeRender(S, y, z, I), p = Le.get(y, E.length), p.init(z), E.push(p), re.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse), Xe.setFromProjectionMatrix(re, gn, z.reversedDepth), ee = this.localClippingEnabled, qe = me.init(this.clippingPlanes, ee), m = Q.get(y, T.length), m.init(), T.push(m), de.enabled === true && de.isPresenting === true) {
        const ue = S.xr.getDepthSensingMesh();
        ue !== null && Rs(ue, z, -1 / 0, S.sortObjects);
      }
      Rs(y, z, 0, S.sortObjects), m.finish(), S.sortObjects === true && m.sort(te, $), Ze = de.enabled === false || de.isPresenting === false || de.hasDepthSensing() === false, Ze && Ce.addToRenderList(m, y), this.info.render.frame++, qe === true && me.beginShadows();
      const K = p.state.shadowsArray;
      Re.render(K, y, z), qe === true && me.endShadows(), this.info.autoReset === true && this.info.reset();
      const Z = m.opaque, V = m.transmissive;
      if (p.setupLights(), z.isArrayCamera) {
        const ue = z.cameras;
        if (V.length > 0) for (let xe = 0, Ae = ue.length; xe < Ae; xe++) {
          const Ee = ue[xe];
          La(Z, V, y, Ee);
        }
        Ze && Ce.render(y);
        for (let xe = 0, Ae = ue.length; xe < Ae; xe++) {
          const Ee = ue[xe];
          Da(m, y, Ee, Ee.viewport);
        }
      } else V.length > 0 && La(Z, V, y, z), Ze && Ce.render(y), Da(m, y, z);
      I !== null && A === 0 && (le.updateMultisampleRenderTarget(I), le.updateRenderTargetMipmap(I)), y.isScene === true && y.onAfterRender(S, y, z), ve.resetDefaultState(), v = -1, x = null, E.pop(), E.length > 0 ? (p = E[E.length - 1], qe === true && me.setGlobalState(S.clippingPlanes, p.state.camera)) : p = null, T.pop(), T.length > 0 ? m = T[T.length - 1] : m = null;
    };
    function Rs(y, z, K, Z) {
      if (y.visible === false) return;
      if (y.layers.test(z.layers)) {
        if (y.isGroup) K = y.renderOrder;
        else if (y.isLOD) y.autoUpdate === true && y.update(z);
        else if (y.isLight) p.pushLight(y), y.castShadow && p.pushShadow(y);
        else if (y.isSprite) {
          if (!y.frustumCulled || Xe.intersectsSprite(y)) {
            Z && De.setFromMatrixPosition(y.matrixWorld).applyMatrix4(re);
            const xe = W.update(y), Ae = y.material;
            Ae.visible && m.push(y, xe, Ae, K, De.z, null);
          }
        } else if ((y.isMesh || y.isLine || y.isPoints) && (!y.frustumCulled || Xe.intersectsObject(y))) {
          const xe = W.update(y), Ae = y.material;
          if (Z && (y.boundingSphere !== void 0 ? (y.boundingSphere === null && y.computeBoundingSphere(), De.copy(y.boundingSphere.center)) : (xe.boundingSphere === null && xe.computeBoundingSphere(), De.copy(xe.boundingSphere.center)), De.applyMatrix4(y.matrixWorld).applyMatrix4(re)), Array.isArray(Ae)) {
            const Ee = xe.groups;
            for (let ze = 0, Ve = Ee.length; ze < Ve; ze++) {
              const Fe = Ee[ze], $e = Ae[Fe.materialIndex];
              $e && $e.visible && m.push(y, xe, $e, K, De.z, Fe);
            }
          } else Ae.visible && m.push(y, xe, Ae, K, De.z, null);
        }
      }
      const ue = y.children;
      for (let xe = 0, Ae = ue.length; xe < Ae; xe++) Rs(ue[xe], z, K, Z);
    }
    function Da(y, z, K, Z) {
      const V = y.opaque, ue = y.transmissive, xe = y.transparent;
      p.setupLightsView(K), qe === true && me.setGlobalState(S.clippingPlanes, K), Z && j.viewport(w.copy(Z)), V.length > 0 && wr(V, z, K), ue.length > 0 && wr(ue, z, K), xe.length > 0 && wr(xe, z, K), j.buffers.depth.setTest(true), j.buffers.depth.setMask(true), j.buffers.color.setMask(true), j.setPolygonOffset(false);
    }
    function La(y, z, K, Z) {
      if ((K.isScene === true ? K.overrideMaterial : null) !== null) return;
      p.state.transmissionRenderTarget[Z.id] === void 0 && (p.state.transmissionRenderTarget[Z.id] = new ui(1, 1, { generateMipmaps: true, type: O.has("EXT_color_buffer_half_float") || O.has("EXT_color_buffer_float") ? Tr : Mn, minFilter: li, samples: 4, stencilBuffer: s, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: tt.workingColorSpace }));
      const ue = p.state.transmissionRenderTarget[Z.id], xe = Z.viewport || w;
      ue.setSize(xe.z * S.transmissionResolutionScale, xe.w * S.transmissionResolutionScale);
      const Ae = S.getRenderTarget(), Ee = S.getActiveCubeFace(), ze = S.getActiveMipmapLevel();
      S.setRenderTarget(ue), S.getClearColor(D), H = S.getClearAlpha(), H < 1 && S.setClearColor(16777215, 0.5), S.clear(), Ze && Ce.render(K);
      const Ve = S.toneMapping;
      S.toneMapping = Gn;
      const Fe = Z.viewport;
      if (Z.viewport !== void 0 && (Z.viewport = void 0), p.setupLightsView(Z), qe === true && me.setGlobalState(S.clippingPlanes, Z), wr(y, K, Z), le.updateMultisampleRenderTarget(ue), le.updateRenderTargetMipmap(ue), O.has("WEBGL_multisampled_render_to_texture") === false) {
        let $e = false;
        for (let rt = 0, _t = z.length; rt < _t; rt++) {
          const ft = z[rt], lt = ft.object, ke = ft.geometry, pt = ft.material, Qe = ft.group;
          if (pt.side === Wt && lt.layers.test(Z.layers)) {
            const jt = pt.side;
            pt.side = Xt, pt.needsUpdate = true, Ua(lt, K, Z, ke, pt, Qe), pt.side = jt, pt.needsUpdate = true, $e = true;
          }
        }
        $e === true && (le.updateMultisampleRenderTarget(ue), le.updateRenderTargetMipmap(ue));
      }
      S.setRenderTarget(Ae, Ee, ze), S.setClearColor(D, H), Fe !== void 0 && (Z.viewport = Fe), S.toneMapping = Ve;
    }
    function wr(y, z, K) {
      const Z = z.isScene === true ? z.overrideMaterial : null;
      for (let V = 0, ue = y.length; V < ue; V++) {
        const xe = y[V], Ae = xe.object, Ee = xe.geometry, ze = xe.group;
        let Ve = xe.material;
        Ve.allowOverride === true && Z !== null && (Ve = Z), Ae.layers.test(K.layers) && Ua(Ae, z, K, Ee, Ve, ze);
      }
    }
    function Ua(y, z, K, Z, V, ue) {
      y.onBeforeRender(S, z, K, Z, V, ue), y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse, y.matrixWorld), y.normalMatrix.getNormalMatrix(y.modelViewMatrix), V.onBeforeRender(S, z, K, Z, y, ue), V.transparent === true && V.side === Wt && V.forceSinglePass === false ? (V.side = Xt, V.needsUpdate = true, S.renderBufferDirect(K, z, Z, V, y, ue), V.side = Xn, V.needsUpdate = true, S.renderBufferDirect(K, z, Z, V, y, ue), V.side = Wt) : S.renderBufferDirect(K, z, Z, V, y, ue), y.onAfterRender(S, z, K, Z, V, ue);
    }
    function Ar(y, z, K) {
      z.isScene !== true && (z = be);
      const Z = ne.get(y), V = p.state.lights, ue = p.state.shadowsArray, xe = V.state.version, Ae = J.getParameters(y, V.state, ue, z, K), Ee = J.getProgramCacheKey(Ae);
      let ze = Z.programs;
      Z.environment = y.isMeshStandardMaterial ? z.environment : null, Z.fog = z.fog, Z.envMap = (y.isMeshStandardMaterial ? Ne : Oe).get(y.envMap || Z.environment), Z.envMapRotation = Z.environment !== null && y.envMap === null ? z.environmentRotation : y.envMapRotation, ze === void 0 && (y.addEventListener("dispose", ie), ze = /* @__PURE__ */ new Map(), Z.programs = ze);
      let Ve = ze.get(Ee);
      if (Ve !== void 0) {
        if (Z.currentProgram === Ve && Z.lightsStateVersion === xe) return Na(y, Ae), Ve;
      } else Ae.uniforms = J.getUniforms(y), y.onBeforeCompile(Ae, S), Ve = J.acquireProgram(Ae, Ee), ze.set(Ee, Ve), Z.uniforms = Ae.uniforms;
      const Fe = Z.uniforms;
      return (!y.isShaderMaterial && !y.isRawShaderMaterial || y.clipping === true) && (Fe.clippingPlanes = me.uniform), Na(y, Ae), Z.needsLights = Jc(y), Z.lightsStateVersion = xe, Z.needsLights && (Fe.ambientLightColor.value = V.state.ambient, Fe.lightProbe.value = V.state.probe, Fe.directionalLights.value = V.state.directional, Fe.directionalLightShadows.value = V.state.directionalShadow, Fe.spotLights.value = V.state.spot, Fe.spotLightShadows.value = V.state.spotShadow, Fe.rectAreaLights.value = V.state.rectArea, Fe.ltc_1.value = V.state.rectAreaLTC1, Fe.ltc_2.value = V.state.rectAreaLTC2, Fe.pointLights.value = V.state.point, Fe.pointLightShadows.value = V.state.pointShadow, Fe.hemisphereLights.value = V.state.hemi, Fe.directionalShadowMap.value = V.state.directionalShadowMap, Fe.directionalShadowMatrix.value = V.state.directionalShadowMatrix, Fe.spotShadowMap.value = V.state.spotShadowMap, Fe.spotLightMatrix.value = V.state.spotLightMatrix, Fe.spotLightMap.value = V.state.spotLightMap, Fe.pointShadowMap.value = V.state.pointShadowMap, Fe.pointShadowMatrix.value = V.state.pointShadowMatrix), Z.currentProgram = Ve, Z.uniformsList = null, Ve;
    }
    function Ia(y) {
      if (y.uniformsList === null) {
        const z = y.currentProgram.getUniforms();
        y.uniformsList = os.seqWithValue(z.seq, y.uniforms);
      }
      return y.uniformsList;
    }
    function Na(y, z) {
      const K = ne.get(y);
      K.outputColorSpace = z.outputColorSpace, K.batching = z.batching, K.batchingColor = z.batchingColor, K.instancing = z.instancing, K.instancingColor = z.instancingColor, K.instancingMorph = z.instancingMorph, K.skinning = z.skinning, K.morphTargets = z.morphTargets, K.morphNormals = z.morphNormals, K.morphColors = z.morphColors, K.morphTargetsCount = z.morphTargetsCount, K.numClippingPlanes = z.numClippingPlanes, K.numIntersection = z.numClipIntersection, K.vertexAlphas = z.vertexAlphas, K.vertexTangents = z.vertexTangents, K.toneMapping = z.toneMapping;
    }
    function Kc(y, z, K, Z, V) {
      z.isScene !== true && (z = be), le.resetTextureUnits();
      const ue = z.fog, xe = Z.isMeshStandardMaterial ? z.environment : null, Ae = I === null ? S.outputColorSpace : I.isXRRenderTarget === true ? I.texture.colorSpace : Xi, Ee = (Z.isMeshStandardMaterial ? Ne : Oe).get(Z.envMap || xe), ze = Z.vertexColors === true && !!K.attributes.color && K.attributes.color.itemSize === 4, Ve = !!K.attributes.tangent && (!!Z.normalMap || Z.anisotropy > 0), Fe = !!K.morphAttributes.position, $e = !!K.morphAttributes.normal, rt = !!K.morphAttributes.color;
      let _t = Gn;
      Z.toneMapped && (I === null || I.isXRRenderTarget === true) && (_t = S.toneMapping);
      const ft = K.morphAttributes.position || K.morphAttributes.normal || K.morphAttributes.color, lt = ft !== void 0 ? ft.length : 0, ke = ne.get(Z), pt = p.state.lights;
      if (qe === true && (ee === true || y !== x)) {
        const Ot = y === x && Z.id === v;
        me.setState(Z, y, Ot);
      }
      let Qe = false;
      Z.version === ke.__version ? (ke.needsLights && ke.lightsStateVersion !== pt.state.version || ke.outputColorSpace !== Ae || V.isBatchedMesh && ke.batching === false || !V.isBatchedMesh && ke.batching === true || V.isBatchedMesh && ke.batchingColor === true && V.colorTexture === null || V.isBatchedMesh && ke.batchingColor === false && V.colorTexture !== null || V.isInstancedMesh && ke.instancing === false || !V.isInstancedMesh && ke.instancing === true || V.isSkinnedMesh && ke.skinning === false || !V.isSkinnedMesh && ke.skinning === true || V.isInstancedMesh && ke.instancingColor === true && V.instanceColor === null || V.isInstancedMesh && ke.instancingColor === false && V.instanceColor !== null || V.isInstancedMesh && ke.instancingMorph === true && V.morphTexture === null || V.isInstancedMesh && ke.instancingMorph === false && V.morphTexture !== null || ke.envMap !== Ee || Z.fog === true && ke.fog !== ue || ke.numClippingPlanes !== void 0 && (ke.numClippingPlanes !== me.numPlanes || ke.numIntersection !== me.numIntersection) || ke.vertexAlphas !== ze || ke.vertexTangents !== Ve || ke.morphTargets !== Fe || ke.morphNormals !== $e || ke.morphColors !== rt || ke.toneMapping !== _t || ke.morphTargetsCount !== lt) && (Qe = true) : (Qe = true, ke.__version = Z.version);
      let jt = ke.currentProgram;
      Qe === true && (jt = Ar(Z, z, V));
      let _i = false, qt = false, Ji = false;
      const mt = jt.getUniforms(), Jt = ke.uniforms;
      if (j.useProgram(jt.program) && (_i = true, qt = true, Ji = true), Z.id !== v && (v = Z.id, qt = true), _i || x !== y) {
        j.buffers.depth.getReversed() && y.reversedDepth !== true && (y._reversedDepth = true, y.updateProjectionMatrix()), mt.setValue(P, "projectionMatrix", y.projectionMatrix), mt.setValue(P, "viewMatrix", y.matrixWorldInverse);
        const Vt = mt.map.cameraPosition;
        Vt !== void 0 && Vt.setValue(P, ye.setFromMatrixPosition(y.matrixWorld)), X.logarithmicDepthBuffer && mt.setValue(P, "logDepthBufFC", 2 / (Math.log(y.far + 1) / Math.LN2)), (Z.isMeshPhongMaterial || Z.isMeshToonMaterial || Z.isMeshLambertMaterial || Z.isMeshBasicMaterial || Z.isMeshStandardMaterial || Z.isShaderMaterial) && mt.setValue(P, "isOrthographic", y.isOrthographicCamera === true), x !== y && (x = y, qt = true, Ji = true);
      }
      if (V.isSkinnedMesh) {
        mt.setOptional(P, V, "bindMatrix"), mt.setOptional(P, V, "bindMatrixInverse");
        const Ot = V.skeleton;
        Ot && (Ot.boneTexture === null && Ot.computeBoneTexture(), mt.setValue(P, "boneTexture", Ot.boneTexture, le));
      }
      V.isBatchedMesh && (mt.setOptional(P, V, "batchingTexture"), mt.setValue(P, "batchingTexture", V._matricesTexture, le), mt.setOptional(P, V, "batchingIdTexture"), mt.setValue(P, "batchingIdTexture", V._indirectTexture, le), mt.setOptional(P, V, "batchingColorTexture"), V._colorsTexture !== null && mt.setValue(P, "batchingColorTexture", V._colorsTexture, le));
      const $t = K.morphAttributes;
      if (($t.position !== void 0 || $t.normal !== void 0 || $t.color !== void 0) && ce.update(V, K, jt), (qt || ke.receiveShadow !== V.receiveShadow) && (ke.receiveShadow = V.receiveShadow, mt.setValue(P, "receiveShadow", V.receiveShadow)), Z.isMeshGouraudMaterial && Z.envMap !== null && (Jt.envMap.value = Ee, Jt.flipEnvMap.value = Ee.isCubeTexture && Ee.isRenderTargetTexture === false ? -1 : 1), Z.isMeshStandardMaterial && Z.envMap === null && z.environment !== null && (Jt.envMapIntensity.value = z.environmentIntensity), qt && (mt.setValue(P, "toneMappingExposure", S.toneMappingExposure), ke.needsLights && Zc(Jt, Ji), ue && Z.fog === true && oe.refreshFogUniforms(Jt, ue), oe.refreshMaterialUniforms(Jt, Z, G, q, p.state.transmissionRenderTarget[y.id]), os.upload(P, Ia(ke), Jt, le)), Z.isShaderMaterial && Z.uniformsNeedUpdate === true && (os.upload(P, Ia(ke), Jt, le), Z.uniformsNeedUpdate = false), Z.isSpriteMaterial && mt.setValue(P, "center", V.center), mt.setValue(P, "modelViewMatrix", V.modelViewMatrix), mt.setValue(P, "normalMatrix", V.normalMatrix), mt.setValue(P, "modelMatrix", V.matrixWorld), Z.isShaderMaterial || Z.isRawShaderMaterial) {
        const Ot = Z.uniformsGroups;
        for (let Vt = 0, Cs = Ot.length; Vt < Cs; Vt++) {
          const Zn = Ot[Vt];
          je.update(Zn, jt), je.bind(Zn, jt);
        }
      }
      return jt;
    }
    function Zc(y, z) {
      y.ambientLightColor.needsUpdate = z, y.lightProbe.needsUpdate = z, y.directionalLights.needsUpdate = z, y.directionalLightShadows.needsUpdate = z, y.pointLights.needsUpdate = z, y.pointLightShadows.needsUpdate = z, y.spotLights.needsUpdate = z, y.spotLightShadows.needsUpdate = z, y.rectAreaLights.needsUpdate = z, y.hemisphereLights.needsUpdate = z;
    }
    function Jc(y) {
      return y.isMeshLambertMaterial || y.isMeshToonMaterial || y.isMeshPhongMaterial || y.isMeshStandardMaterial || y.isShadowMaterial || y.isShaderMaterial && y.lights === true;
    }
    this.getActiveCubeFace = function() {
      return R;
    }, this.getActiveMipmapLevel = function() {
      return A;
    }, this.getRenderTarget = function() {
      return I;
    }, this.setRenderTargetTextures = function(y, z, K) {
      const Z = ne.get(y);
      Z.__autoAllocateDepthBuffer = y.resolveDepthBuffer === false, Z.__autoAllocateDepthBuffer === false && (Z.__useRenderToTexture = false), ne.get(y.texture).__webglTexture = z, ne.get(y.depthTexture).__webglTexture = Z.__autoAllocateDepthBuffer ? void 0 : K, Z.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(y, z) {
      const K = ne.get(y);
      K.__webglFramebuffer = z, K.__useDefaultFramebuffer = z === void 0;
    };
    const $c = P.createFramebuffer();
    this.setRenderTarget = function(y, z = 0, K = 0) {
      I = y, R = z, A = K;
      let Z = true, V = null, ue = false, xe = false;
      if (y) {
        const Ee = ne.get(y);
        if (Ee.__useDefaultFramebuffer !== void 0) j.bindFramebuffer(P.FRAMEBUFFER, null), Z = false;
        else if (Ee.__webglFramebuffer === void 0) le.setupRenderTarget(y);
        else if (Ee.__hasExternalTextures) le.rebindTextures(y, ne.get(y.texture).__webglTexture, ne.get(y.depthTexture).__webglTexture);
        else if (y.depthBuffer) {
          const Fe = y.depthTexture;
          if (Ee.__boundDepthTexture !== Fe) {
            if (Fe !== null && ne.has(Fe) && (y.width !== Fe.image.width || y.height !== Fe.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            le.setupDepthRenderbuffer(y);
          }
        }
        const ze = y.texture;
        (ze.isData3DTexture || ze.isDataArrayTexture || ze.isCompressedArrayTexture) && (xe = true);
        const Ve = ne.get(y).__webglFramebuffer;
        y.isWebGLCubeRenderTarget ? (Array.isArray(Ve[z]) ? V = Ve[z][K] : V = Ve[z], ue = true) : y.samples > 0 && le.useMultisampledRTT(y) === false ? V = ne.get(y).__webglMultisampledFramebuffer : Array.isArray(Ve) ? V = Ve[K] : V = Ve, w.copy(y.viewport), L.copy(y.scissor), U = y.scissorTest;
      } else w.copy(ae).multiplyScalar(G).floor(), L.copy(we).multiplyScalar(G).floor(), U = fe;
      if (K !== 0 && (V = $c), j.bindFramebuffer(P.FRAMEBUFFER, V) && Z && j.drawBuffers(y, V), j.viewport(w), j.scissor(L), j.setScissorTest(U), ue) {
        const Ee = ne.get(y.texture);
        P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_CUBE_MAP_POSITIVE_X + z, Ee.__webglTexture, K);
      } else if (xe) {
        const Ee = z;
        for (let ze = 0; ze < y.textures.length; ze++) {
          const Ve = ne.get(y.textures[ze]);
          P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0 + ze, Ve.__webglTexture, K, Ee);
        }
      } else if (y !== null && K !== 0) {
        const Ee = ne.get(y.texture);
        P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Ee.__webglTexture, K);
      }
      v = -1;
    }, this.readRenderTargetPixels = function(y, z, K, Z, V, ue, xe, Ae = 0) {
      if (!(y && y.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ee = ne.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && xe !== void 0 && (Ee = Ee[xe]), Ee) {
        j.bindFramebuffer(P.FRAMEBUFFER, Ee);
        try {
          const ze = y.textures[Ae], Ve = ze.format, Fe = ze.type;
          if (!X.textureFormatReadable(Ve)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!X.textureTypeReadable(Fe)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          z >= 0 && z <= y.width - Z && K >= 0 && K <= y.height - V && (y.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Ae), P.readPixels(z, K, Z, V, Ue.convert(Ve), Ue.convert(Fe), ue));
        } finally {
          const ze = I !== null ? ne.get(I).__webglFramebuffer : null;
          j.bindFramebuffer(P.FRAMEBUFFER, ze);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(y, z, K, Z, V, ue, xe, Ae = 0) {
      if (!(y && y.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ee = ne.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && xe !== void 0 && (Ee = Ee[xe]), Ee) if (z >= 0 && z <= y.width - Z && K >= 0 && K <= y.height - V) {
        j.bindFramebuffer(P.FRAMEBUFFER, Ee);
        const ze = y.textures[Ae], Ve = ze.format, Fe = ze.type;
        if (!X.textureFormatReadable(Ve)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!X.textureTypeReadable(Fe)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        const $e = P.createBuffer();
        P.bindBuffer(P.PIXEL_PACK_BUFFER, $e), P.bufferData(P.PIXEL_PACK_BUFFER, ue.byteLength, P.STREAM_READ), y.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + Ae), P.readPixels(z, K, Z, V, Ue.convert(Ve), Ue.convert(Fe), 0);
        const rt = I !== null ? ne.get(I).__webglFramebuffer : null;
        j.bindFramebuffer(P.FRAMEBUFFER, rt);
        const _t = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return P.flush(), await au(P, _t, 4), P.bindBuffer(P.PIXEL_PACK_BUFFER, $e), P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, ue), P.deleteBuffer($e), P.deleteSync(_t), ue;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(y, z = null, K = 0) {
      const Z = Math.pow(2, -K), V = Math.floor(y.image.width * Z), ue = Math.floor(y.image.height * Z), xe = z !== null ? z.x : 0, Ae = z !== null ? z.y : 0;
      le.setTexture2D(y, 0), P.copyTexSubImage2D(P.TEXTURE_2D, K, 0, 0, xe, Ae, V, ue), j.unbindTexture();
    };
    const Qc = P.createFramebuffer(), eh = P.createFramebuffer();
    this.copyTextureToTexture = function(y, z, K = null, Z = null, V = 0, ue = null) {
      ue === null && (V !== 0 ? (xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), ue = V, V = 0) : ue = 0);
      let xe, Ae, Ee, ze, Ve, Fe, $e, rt, _t;
      const ft = y.isCompressedTexture ? y.mipmaps[ue] : y.image;
      if (K !== null) xe = K.max.x - K.min.x, Ae = K.max.y - K.min.y, Ee = K.isBox3 ? K.max.z - K.min.z : 1, ze = K.min.x, Ve = K.min.y, Fe = K.isBox3 ? K.min.z : 0;
      else {
        const $t = Math.pow(2, -V);
        xe = Math.floor(ft.width * $t), Ae = Math.floor(ft.height * $t), y.isDataArrayTexture ? Ee = ft.depth : y.isData3DTexture ? Ee = Math.floor(ft.depth * $t) : Ee = 1, ze = 0, Ve = 0, Fe = 0;
      }
      Z !== null ? ($e = Z.x, rt = Z.y, _t = Z.z) : ($e = 0, rt = 0, _t = 0);
      const lt = Ue.convert(z.format), ke = Ue.convert(z.type);
      let pt;
      z.isData3DTexture ? (le.setTexture3D(z, 0), pt = P.TEXTURE_3D) : z.isDataArrayTexture || z.isCompressedArrayTexture ? (le.setTexture2DArray(z, 0), pt = P.TEXTURE_2D_ARRAY) : (le.setTexture2D(z, 0), pt = P.TEXTURE_2D), P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, z.flipY), P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), P.pixelStorei(P.UNPACK_ALIGNMENT, z.unpackAlignment);
      const Qe = P.getParameter(P.UNPACK_ROW_LENGTH), jt = P.getParameter(P.UNPACK_IMAGE_HEIGHT), _i = P.getParameter(P.UNPACK_SKIP_PIXELS), qt = P.getParameter(P.UNPACK_SKIP_ROWS), Ji = P.getParameter(P.UNPACK_SKIP_IMAGES);
      P.pixelStorei(P.UNPACK_ROW_LENGTH, ft.width), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, ft.height), P.pixelStorei(P.UNPACK_SKIP_PIXELS, ze), P.pixelStorei(P.UNPACK_SKIP_ROWS, Ve), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Fe);
      const mt = y.isDataArrayTexture || y.isData3DTexture, Jt = z.isDataArrayTexture || z.isData3DTexture;
      if (y.isDepthTexture) {
        const $t = ne.get(y), Ot = ne.get(z), Vt = ne.get($t.__renderTarget), Cs = ne.get(Ot.__renderTarget);
        j.bindFramebuffer(P.READ_FRAMEBUFFER, Vt.__webglFramebuffer), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, Cs.__webglFramebuffer);
        for (let Zn = 0; Zn < Ee; Zn++) mt && (P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, ne.get(y).__webglTexture, V, Fe + Zn), P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, ne.get(z).__webglTexture, ue, _t + Zn)), P.blitFramebuffer(ze, Ve, xe, Ae, $e, rt, xe, Ae, P.DEPTH_BUFFER_BIT, P.NEAREST);
        j.bindFramebuffer(P.READ_FRAMEBUFFER, null), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
      } else if (V !== 0 || y.isRenderTargetTexture || ne.has(y)) {
        const $t = ne.get(y), Ot = ne.get(z);
        j.bindFramebuffer(P.READ_FRAMEBUFFER, Qc), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, eh);
        for (let Vt = 0; Vt < Ee; Vt++) mt ? P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, $t.__webglTexture, V, Fe + Vt) : P.framebufferTexture2D(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, $t.__webglTexture, V), Jt ? P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Ot.__webglTexture, ue, _t + Vt) : P.framebufferTexture2D(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, Ot.__webglTexture, ue), V !== 0 ? P.blitFramebuffer(ze, Ve, xe, Ae, $e, rt, xe, Ae, P.COLOR_BUFFER_BIT, P.NEAREST) : Jt ? P.copyTexSubImage3D(pt, ue, $e, rt, _t + Vt, ze, Ve, xe, Ae) : P.copyTexSubImage2D(pt, ue, $e, rt, ze, Ve, xe, Ae);
        j.bindFramebuffer(P.READ_FRAMEBUFFER, null), j.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
      } else Jt ? y.isDataTexture || y.isData3DTexture ? P.texSubImage3D(pt, ue, $e, rt, _t, xe, Ae, Ee, lt, ke, ft.data) : z.isCompressedArrayTexture ? P.compressedTexSubImage3D(pt, ue, $e, rt, _t, xe, Ae, Ee, lt, ft.data) : P.texSubImage3D(pt, ue, $e, rt, _t, xe, Ae, Ee, lt, ke, ft) : y.isDataTexture ? P.texSubImage2D(P.TEXTURE_2D, ue, $e, rt, xe, Ae, lt, ke, ft.data) : y.isCompressedTexture ? P.compressedTexSubImage2D(P.TEXTURE_2D, ue, $e, rt, ft.width, ft.height, lt, ft.data) : P.texSubImage2D(P.TEXTURE_2D, ue, $e, rt, xe, Ae, lt, ke, ft);
      P.pixelStorei(P.UNPACK_ROW_LENGTH, Qe), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, jt), P.pixelStorei(P.UNPACK_SKIP_PIXELS, _i), P.pixelStorei(P.UNPACK_SKIP_ROWS, qt), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Ji), ue === 0 && z.generateMipmaps && P.generateMipmap(pt), j.unbindTexture();
    }, this.initRenderTarget = function(y) {
      ne.get(y).__webglFramebuffer === void 0 && le.setupRenderTarget(y);
    }, this.initTexture = function(y) {
      y.isCubeTexture ? le.setTextureCube(y, 0) : y.isData3DTexture ? le.setTexture3D(y, 0) : y.isDataArrayTexture || y.isCompressedArrayTexture ? le.setTexture2DArray(y, 0) : le.setTexture2D(y, 0), j.unbindTexture();
    }, this.resetState = function() {
      R = 0, A = 0, I = null, j.reset(), ve.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return gn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    const t = this.getContext();
    t.drawingBufferColorSpace = tt._getDrawingBufferColorSpace(e), t.unpackColorSpace = tt._getUnpackColorSpace();
  }
}
const Yi = [{ name: "Woonkamer", room: 0, eye: [6.5, -6.66, 9.25, -5.27], runs: [[9.256, -5.39, -90, 3.54, 0.74]] }, { name: "Eetkamer", room: 1, eye: [5.55, -8.22, 8.35, -10.65], runs: [[9.256, -8.51, -90, 2.38, 0.74], [8.53, -10.43, -45, 1.76, 0.74], [5.35, -11.15, 0, 4.78, 0.74]] }, { name: "Slaapkamer", room: 3, eye: [5.26, -1.7, 8.87, -1.8], runs: [[8.87, -1.85, -90, 3.26, 0]] }, { name: "Hobbykamer", room: 6, eye: [1.53, -1.18, 0.56, 0], runs: [[0.554, 0, 180, 0.94, 0]] }, { name: "Keuken", room: 2, eye: [1.85, -7.75, 1.6, -10.77], runs: [[1.5, -10.775, 0, 2.59, 0]] }, { name: "Kantoor", room: 0, level: 1, eye: [4.67, -1.78, 8.54, -1.76], runs: [[8.54, -1.85, -90, 3.26, 0]] }];
function d_(i) {
  const e = [], t = new xn({ color: "#827f76", side: Wt }), n = new xn({ color: "#e4ddce" });
  for (const { name: r, level: s = 0, runs: o } of Yi) {
    const a = new xn({ color: r === "Woonkamer" ? "#b76b52" : r === "Eetkamer" ? "#c98263" : r === "Kantoor" ? "#c0ada0" : r === "Slaapkamer" ? "#ddceb8" : "#782237", side: Wt, vertexColors: true, roughness: 1 });
    for (const [l, c, h, u, d] of o) {
      const f = new Ut();
      i[s].add(f), f.position.set(l, 0, c), f.rotation.y = h * Math.PI / 180;
      const g = (x, w, L, U) => {
        const D = new yt(x, w);
        return D.position.set(0, L, U), D.castShadow = D.receiveShadow = true, f.add(D), D;
      }, _ = 2.41, m = u + 0.04, p = Math.ceil((_ - d) / 0.048), T = new qn(m, _ - d, 1, p * 2), E = T.attributes.position;
      for (let x = 0; x < E.count; x++) E.setZ(x, Math.floor(x / 2) % 2 ? 8e-3 : 0);
      const S = [];
      for (let x = 0; x < E.count; x++) {
        const w = Math.floor(x / 2) % 2 ? 1.27 : 0.66;
        S.push(w, w, w);
      }
      T.setAttribute("color", new dt(S, 3));
      const C = T.toNonIndexed();
      C.computeVertexNormals();
      const R = t.clone();
      R.vertexColors = true;
      const A = g(C, R, (_ + d) / 2, -0.19);
      g(new un(m, 0.146, 0.14), t, _ + 0.066, -0.19);
      const I = [];
      if (r !== "Keuken") {
        const x = r === "Woonkamer" ? 0.73 : 0.025;
        g(new un(u, 0.028, 0.05), n, 2.485, 0.196);
        const w = Math.ceil(u / 0.31);
        for (const L of [-1, 1]) {
          const U = new qn(1, 2.475 - x, w * 10, 8), D = U.attributes.position, H = [];
          for (let q = 0; q < D.count; q++) {
            const G = D.getX(q) * w * Math.PI * 2, te = 0.5 - D.getY(q) / (2.475 - x), $ = 0.78 + 0.22 * Math.cos(G + 0.42 * te * Math.sin(G * 0.31));
            H.push($, $, $), D.setZ(q, Math.cos(G + 0.42 * te * Math.sin(G * 0.31)) * (0.035 + 0.018 * te)), D.setY(q, D.getY(q) + 7e-3 * te * Math.sin(G * 0.33));
          }
          U.setAttribute("color", new dt(H, 3)), U.computeVertexNormals();
          const k = g(U, a, (2.475 + x) / 2, 0.196);
          I.push([k, L]);
        }
      }
      const v = { Woonkamer: "living", Eetkamer: "dining", Keuken: "kitchen", Slaapkamer: "bedroom", Kantoor: "office", Hobbykamer: "craft" }[r];
      e.push((x, w, L) => {
        f.visible = !x.now[v] && (w || L >= 2.4);
        const { curtain: U = 0, blind: D = 0 } = x.shades?.[r] || {};
        C.setDrawRange(0, 6 * Math.round(p * 2 * D / 100)), A.visible = D > 0;
        for (const [H, k] of I) {
          const q = u * (0.084 + 0.416 * U / 100);
          H.scale.x = q, H.position.x = k * (u - q) / 2;
        }
      });
    }
  }
  return (...r) => e.forEach((s) => s(...r));
}
function uo(i) {
  const e = document.createElement("canvas");
  e.width = e.height = 512;
  const t = e.getContext("2d");
  let n = 115;
  const r = () => (n = n * 16807 % 2147483647) / 2147483647;
  if (t.fillStyle = "#fff", t.fillRect(0, 0, 512, 512), i === "terrazzo") for (let o = 0; o < 1650; o++) {
    t.save(), t.translate(r() * 512, r() * 512), t.rotate(r() * 6), t.fillStyle = ["#a35439", "#dbb38e", "#685550", "#c49879", "#fbf3de"][o % 5];
    const a = 1 + Math.pow(r(), 2) * 7;
    t.beginPath(), t.moveTo(-a, 0), t.lineTo(-0.5 * a, a), t.lineTo(a, 0.5 * a), t.lineTo(a * 0.27, -a), t.fill(), t.restore();
  }
  else if (i === "maze") {
    t.strokeStyle = "#914f31", t.lineWidth = 44;
    for (let o = 0; o < 2; o++) for (let a = 0; a < 2; a++) t.save(), t.translate(a * 256 + 128, o * 256 + 128), t.rotate(Math.PI / 2 * (a + 2 * o)), t.beginPath(), t.moveTo(-128, -95), t.lineTo(91, -95), t.lineTo(91, 128), t.moveTo(-128, 0), t.lineTo(0, 0), t.lineTo(0, 128), t.stroke(), t.restore();
  } else {
    const o = t.createImageData(512, 512);
    for (let a = 0; a < o.data.length; a += 4) {
      const l = 188 + 67 * r();
      o.data.set([l, l, l, 255], a);
    }
    t.putImageData(o, 0, 0);
  }
  const s = new Ma(e);
  return s.colorSpace = Ct, s.wrapS = s.wrapT = Wi, s.anisotropy = 4, s;
}
function p_(i) {
  const e = new Ic();
  function t(h) {
    const u = e.load(h);
    return u.colorSpace = Ct, new Ms({ map: u, side: Wt, fog: false });
  }
  const n = new Ut(), r = new Ut();
  i.add(n, r);
  function s(h, u, d, f) {
    const g = new Ft();
    g.setAttribute("position", new dt(d.flat(), 3)), g.setAttribute("uv", new dt(f.flat(), 2)), g.setIndex([0, 1, 2, 0, 2, 3]), g.computeVertexNormals(), h.add(new yt(g, u));
  }
  s(n, t("./media/17.webp"), [[-12, -9, -23], [22, -9, -23], [22, 13, -23], [-12, 13, -23]], [[0.01, 0.04], [0.81, 0.04], [0.81, 0.97], [0.01, 0.97]]), s(n, t("./media/21.webp"), [[22, -12, -23], [22, -12, 13], [22, 13, 13], [22, 13, -23]], [[0.21, 0.06], [0.99, 0.06], [0.99, 0.99], [0.21, 0.99]]);
  const a = new Ut();
  const l = t("./media/02.webp"), c = [[9.39, 0.01, 396, 140, 352], [9.41, -9.84, 536, 106, 354], [7.98, -11.3, 559, 106, 354], [-0.59, -11.28, 633, 146, 351]];
  for (let h = 0; h < 3; h++) {
    let C = function(R) {
      const A = R * (S - E) / ((1 - R) * (_ - g) + R * (S - E));
      return { x: u + R * (m - u), z: d + R * (p - d), u: (f + A * (T - f)) / 800, top: 1 - (g + A * (E - g)) / 533, bottom: 1 - (_ + A * (S - _)) / 533 };
    };
    const [u, d, f, g, _] = c[h], [m, p, T, E, S] = c[h + 1];
    for (let R = 0; R < 20; R++) {
      const A = C(R / 20), I = C((R + 1) / 20);
      s(r, l, [[A.x, -16.18, A.z], [I.x, -16.18, I.z], [I.x, -0.1, I.z], [A.x, -0.1, A.z]], [[A.u, A.bottom], [I.u, I.bottom], [I.u, I.top], [A.u, A.top]]);
    }
  }
  return { views: n, facade: r, art: a };
}
function m_() {
  const i = document.createElement("canvas"), e = i.getContext("2d"), t = new ut(), n = new ut(), r = new We(), s = new N(0.5, 0.8, 0.32).normalize(), o = new N();
  let a, l, c, h, u;
  function d(m, p) {
    const T = Math.min(1, 1050 / Math.max(m, p));
    a = i.width = Math.max(1, Math.round(m * T)), l = i.height = Math.max(1, Math.round(p * T)), c = e.createImageData(a, l), h = new Float32Array(a * l), u = new Uint32Array(c.data.buffer);
  }
  function f(m, p, T, E, S, C, R, A, I, v) {
    const x = Math.max(0, Math.ceil(Math.min(m, E, R))), w = Math.min(a - 1, Math.floor(Math.max(m, E, R))), L = Math.max(0, Math.ceil(Math.min(p, S, A))), U = Math.min(l - 1, Math.floor(Math.max(p, S, A)));
    if (x > w || L > U) return;
    const D = E - m, H = S - p, k = R - m, q = A - p, G = D * q - k * H;
    if (Math.abs(G) < 0.01) return;
    const te = q / G, $ = -H / G;
    for (let ae = L; ae <= U; ae++) {
      let we = (x - m) * te - (ae - p) * k / G, fe = (x - m) * $ + (ae - p) * D / G;
      for (let Xe = x, qe = ae * a + Xe; Xe <= w; Xe++, qe++, we += te, fe += $) {
        if (we < -1e-5 || fe < -1e-5 || we + fe > 1.00001) continue;
        const ee = T + we * (C - T) + fe * (I - T);
        ee < h[qe] && ee >= -1 && (h[qe] = ee, u[qe] = v);
      }
    }
  }
  const g = (m) => Math.min(255, Math.round(255 * Math.max(0, m)));
  function _(m, p) {
    m.updateMatrixWorld(), p.updateMatrixWorld(), t.multiplyMatrices(p.projectionMatrix, p.matrixWorldInverse), h.fill(1), u.fill(m.background ? 4293713859 : 0), m.traverseVisible((T) => {
      if (!T.isMesh || T.material.transparent || T.material.isShadowMaterial) return;
      const E = T.geometry, S = E.attributes.position, C = E.attributes.normal, R = E.index;
      if (!S || !C || S.count > 9e4) return;
      n.multiplyMatrices(t, T.matrixWorld), r.getNormalMatrix(T.matrixWorld);
      const A = n.elements, I = T.material.color.clone().convertLinearToSRGB(), v = Math.min(E.drawRange.count, R ? R.count : S.count);
      for (let x = 0; x < v; x += 3) {
        const w = [];
        for (let te = 0; te < 3; te++) {
          const $ = R ? R.getX(x + te) : x + te, ae = S.getX($), we = S.getY($), fe = S.getZ($);
          te || o.fromBufferAttribute(C, $).applyNormalMatrix(r), w.push([A[0] * ae + A[4] * we + A[8] * fe + A[12], A[1] * ae + A[5] * we + A[9] * fe + A[13], A[2] * ae + A[6] * we + A[10] * fe + A[14], A[3] * ae + A[7] * we + A[11] * fe + A[15]]);
        }
        const L = [];
        for (let te = 0; te < 3; te++) {
          const $ = w[te], ae = w[(te + 1) % 3];
          if ($[3] >= 0.026 && L.push($), $[3] >= 0.026 != ae[3] >= 0.026) {
            const we = (0.026 - $[3]) / (ae[3] - $[3]);
            L.push($.map((fe, Xe) => fe + we * (ae[Xe] - fe)));
          }
        }
        if (L.length < 3) continue;
        const U = 0.68 + 0.34 * Math.max(0, o.dot(s)), D = 255 << 24 | g(I.b * U) << 16 | g(I.g * U) << 8 | g(I.r * U);
        for (const te of L) te[0] = (1 + te[0] / te[3]) * a / 2, te[1] = (1 - te[1] / te[3]) * l / 2, te[2] /= te[3];
        const [H, k, q, G] = L;
        f(H[0], H[1], H[2], k[0], k[1], k[2], q[0], q[1], q[2], D), G && f(H[0], H[1], H[2], q[0], q[1], q[2], G[0], G[1], G[2], D);
      }
    }), e.putImageData(c, 0, 0);
  }
  return { domElement: i, setSize: d, render: _, shadowMap: {}, setPixelRatio() {
  } };
}
const ql = { type: "change" }, Aa = { type: "start" }, Vc = { type: "end" }, ts = new xs(), Yl = new Dn(), g_ = Math.cos(70 * ea.DEG2RAD), Et = new N(), Gt = 2 * Math.PI, at = { NONE: -1, ROTATE: 0, DOLLY: 1, PAN: 2, TOUCH_ROTATE: 3, TOUCH_PAN: 4, TOUCH_DOLLY_PAN: 5, TOUCH_DOLLY_ROTATE: 6 }, fo = 1e-6;
class __ extends Cf {
  constructor(e, t = null) {
    super(e, t), this.state = at.NONE, this.target = new N(), this.cursor = new N(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = false, this.dampingFactor = 0.05, this.enableZoom = true, this.zoomSpeed = 1, this.enableRotate = true, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = true, this.panSpeed = 1, this.screenSpacePanning = true, this.keyPanSpeed = 7, this.zoomToCursor = false, this.autoRotate = false, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: Oi.ROTATE, MIDDLE: Oi.DOLLY, RIGHT: Oi.PAN }, this.touches = { ONE: Ii.ROTATE, TWO: Ii.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new N(), this._lastQuaternion = new hi(), this._lastTargetPosition = new N(), this._quat = new hi().setFromUnitVectors(e.up, new N(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new Sl(), this._sphericalDelta = new Sl(), this._scale = 1, this._panOffset = new N(), this._rotateStart = new pe(), this._rotateEnd = new pe(), this._rotateDelta = new pe(), this._panStart = new pe(), this._panEnd = new pe(), this._panDelta = new pe(), this._dollyStart = new pe(), this._dollyEnd = new pe(), this._dollyDelta = new pe(), this._dollyDirection = new N(), this._mouse = new pe(), this._performCursorZoom = false, this._pointers = [], this._pointerPositions = {}, this._controlActive = false, this._onPointerMove = x_.bind(this), this._onPointerDown = v_.bind(this), this._onPointerUp = M_.bind(this), this._onContextMenu = A_.bind(this), this._onMouseWheel = E_.bind(this), this._onKeyDown = b_.bind(this), this._onTouchStart = T_.bind(this), this._onTouchMove = w_.bind(this), this._onMouseDown = S_.bind(this), this._onMouseMove = y_.bind(this), this._interceptControlDown = R_.bind(this), this._interceptControlUp = C_.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
  }
  connect(e) {
    super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: true }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(e) {
    e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(ql), this.update(), this.state = at.NONE;
  }
  update(e = null) {
    const t = this.object.position;
    Et.copy(t).sub(this.target), Et.applyQuaternion(this._quat), this._spherical.setFromVector3(Et), this.autoRotate && this.state === at.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
    isFinite(n) && isFinite(r) && (n < -Math.PI ? n += Gt : n > Math.PI && (n -= Gt), r < -Math.PI ? r += Gt : r > Math.PI && (r -= Gt), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === true ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let s = false;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), s = o != this._spherical.radius;
    }
    if (Et.setFromSpherical(this._spherical), Et.applyQuaternion(this._quatInverse), t.copy(this.target).add(Et), this.object.lookAt(this.target), this.enableDamping === true ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = Et.length();
        o = this._clampDistance(a * this._scale);
        const l = a - o;
        this.object.position.addScaledVector(this._dollyDirection, l), this.object.updateMatrixWorld(), s = !!l;
      } else if (this.object.isOrthographicCamera) {
        const a = new N(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const l = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), s = l !== this.object.zoom;
        const c = new N(this._mouse.x, this._mouse.y, 0);
        c.unproject(this.object), this.object.position.sub(c).add(a), this.object.updateMatrixWorld(), o = Et.length();
      } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = false;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (ts.origin.copy(this.object.position), ts.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(ts.direction)) < g_ ? this.object.lookAt(this.target) : (Yl.setFromNormalAndCoplanarPoint(this.object.up, this.target), ts.intersectPlane(Yl, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), s = true);
    }
    return this._scale = 1, this._performCursorZoom = false, s || this._lastPosition.distanceToSquared(this.object.position) > fo || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > fo || this._lastTargetPosition.distanceToSquared(this.target) > fo ? (this.dispatchEvent(ql), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), true) : false;
  }
  _getAutoRotationAngle(e) {
    return e !== null ? Gt / 60 * this.autoRotateSpeed * e : Gt / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(e) {
    const t = Math.abs(e * 0.01);
    return Math.pow(0.95, this.zoomSpeed * t);
  }
  _rotateLeft(e) {
    this._sphericalDelta.theta -= e;
  }
  _rotateUp(e) {
    this._sphericalDelta.phi -= e;
  }
  _panLeft(e, t) {
    Et.setFromMatrixColumn(t, 0), Et.multiplyScalar(-e), this._panOffset.add(Et);
  }
  _panUp(e, t) {
    this.screenSpacePanning === true ? Et.setFromMatrixColumn(t, 1) : (Et.setFromMatrixColumn(t, 0), Et.crossVectors(this.object.up, Et)), Et.multiplyScalar(e), this._panOffset.add(Et);
  }
  _pan(e, t) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const r = this.object.position;
      Et.copy(r).sub(this.target);
      let s = Et.length();
      s *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * s / n.clientHeight, this.object.matrix), this._panUp(2 * t * s / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = false);
  }
  _dollyOut(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _dollyIn(e) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = false);
  }
  _updateZoomParameters(e, t) {
    if (!this.zoomToCursor) return;
    this._performCursorZoom = true;
    const n = this.domElement.getBoundingClientRect(), r = e - n.left, s = t - n.top, o = n.width, a = n.height;
    this._mouse.x = r / o * 2 - 1, this._mouse.y = -(s / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(e) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, e));
  }
  _handleMouseDownRotate(e) {
    this._rotateStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownDolly(e) {
    this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY);
  }
  _handleMouseDownPan(e) {
    this._panStart.set(e.clientX, e.clientY);
  }
  _handleMouseMoveRotate(e) {
    this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Gt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Gt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(e) {
    this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(e) {
    this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(e) {
    this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
  }
  _handleKeyDown(e) {
    let t = false;
    switch (e.code) {
      case this.keys.UP:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(Gt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = true;
        break;
      case this.keys.BOTTOM:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-Gt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = true;
        break;
      case this.keys.LEFT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(Gt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = true;
        break;
      case this.keys.RIGHT:
        e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-Gt * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = true;
        break;
    }
    t && (e.preventDefault(), this.update());
  }
  _handleTouchStartRotate(e) {
    if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._rotateStart.set(n, r);
    }
  }
  _handleTouchStartPan(e) {
    if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panStart.set(n, r);
    }
  }
  _handleTouchStartDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(n * n + r * r);
    this._dollyStart.set(0, s);
  }
  _handleTouchStartDollyPan(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
  }
  _handleTouchStartDollyRotate(e) {
    this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
  }
  _handleTouchMoveRotate(e) {
    if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
    else {
      const n = this._getSecondPointerPosition(e), r = 0.5 * (e.pageX + n.x), s = 0.5 * (e.pageY + n.y);
      this._rotateEnd.set(r, s);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const t = this.domElement;
    this._rotateLeft(Gt * this._rotateDelta.x / t.clientHeight), this._rotateUp(Gt * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(e) {
    if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
    else {
      const t = this._getSecondPointerPosition(e), n = 0.5 * (e.pageX + t.x), r = 0.5 * (e.pageY + t.y);
      this._panEnd.set(n, r);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(e) {
    const t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, s = Math.sqrt(n * n + r * r);
    this._dollyEnd.set(0, s), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (e.pageX + t.x) * 0.5, a = (e.pageY + t.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
  }
  _handleTouchMoveDollyRotate(e) {
    this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
  }
  _addPointer(e) {
    this._pointers.push(e.pointerId);
  }
  _removePointer(e) {
    delete this._pointerPositions[e.pointerId];
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
      this._pointers.splice(t, 1);
      return;
    }
  }
  _isTrackingPointer(e) {
    for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return true;
    return false;
  }
  _trackPointer(e) {
    let t = this._pointerPositions[e.pointerId];
    t === void 0 && (t = new pe(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
  }
  _getSecondPointerPosition(e) {
    const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[t];
  }
  _customWheelEvent(e) {
    const t = e.deltaMode, n = { clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY };
    switch (t) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function v_(i) {
  this.enabled !== false && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i)));
}
function x_(i) {
  this.enabled !== false && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function M_(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(Vc), this.state = at.NONE;
      break;
    case 1:
      const e = this._pointers[0], t = this._pointerPositions[e];
      this._onTouchStart({ pointerId: e, pageX: t.x, pageY: t.y });
      break;
  }
}
function S_(i) {
  let e;
  switch (i.button) {
    case 0:
      e = this.mouseButtons.LEFT;
      break;
    case 1:
      e = this.mouseButtons.MIDDLE;
      break;
    case 2:
      e = this.mouseButtons.RIGHT;
      break;
    default:
      e = -1;
  }
  switch (e) {
    case Oi.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseDownDolly(i), this.state = at.DOLLY;
      break;
    case Oi.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(i), this.state = at.PAN;
      } else {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(i), this.state = at.ROTATE;
      }
      break;
    case Oi.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(i), this.state = at.ROTATE;
      } else {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(i), this.state = at.PAN;
      }
      break;
    default:
      this.state = at.NONE;
  }
  this.state !== at.NONE && this.dispatchEvent(Aa);
}
function y_(i) {
  switch (this.state) {
    case at.ROTATE:
      if (this.enableRotate === false) return;
      this._handleMouseMoveRotate(i);
      break;
    case at.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseMoveDolly(i);
      break;
    case at.PAN:
      if (this.enablePan === false) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function E_(i) {
  this.enabled === false || this.enableZoom === false || this.state !== at.NONE || (i.preventDefault(), this.dispatchEvent(Aa), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(Vc));
}
function b_(i) {
  this.enabled !== false && this._handleKeyDown(i);
}
function T_(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case Ii.ROTATE:
          if (this.enableRotate === false) return;
          this._handleTouchStartRotate(i), this.state = at.TOUCH_ROTATE;
          break;
        case Ii.PAN:
          if (this.enablePan === false) return;
          this._handleTouchStartPan(i), this.state = at.TOUCH_PAN;
          break;
        default:
          this.state = at.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case Ii.DOLLY_PAN:
          if (this.enableZoom === false && this.enablePan === false) return;
          this._handleTouchStartDollyPan(i), this.state = at.TOUCH_DOLLY_PAN;
          break;
        case Ii.DOLLY_ROTATE:
          if (this.enableZoom === false && this.enableRotate === false) return;
          this._handleTouchStartDollyRotate(i), this.state = at.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = at.NONE;
      }
      break;
    default:
      this.state = at.NONE;
  }
  this.state !== at.NONE && this.dispatchEvent(Aa);
}
function w_(i) {
  switch (this._trackPointer(i), this.state) {
    case at.TOUCH_ROTATE:
      if (this.enableRotate === false) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case at.TOUCH_PAN:
      if (this.enablePan === false) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case at.TOUCH_DOLLY_PAN:
      if (this.enableZoom === false && this.enablePan === false) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case at.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === false && this.enableRotate === false) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = at.NONE;
  }
}
function A_(i) {
  this.enabled !== false && i.preventDefault();
}
function R_(i) {
  i.key === "Control" && (this._controlActive = true, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
function C_(i) {
  i.key === "Control" && (this._controlActive = false, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true }));
}
const P_ = ["#b4603d", "#71272f", "#ad5d47", "#76472e", "#dec39e", "#f4e7d6", "#a55640"], D_ = { "slaapkamer klei": "#ada064", "kantoor kaneel": "#b18a72", "badkamer klei": "#b6664d", "toilet wijn": "#7f3b3d", "hoofdbord cacao": "#754837", "kussen roest": "#b65c39", "linnen haver": "#dbbe9f", "linnen room": "#fff0da", "sprei wijn": "#81383c", "schrijftafel klei": "#be8061", "boucle karamel": "#b98160", plafond: "#fff8ec", kozijn: "#fff6e8", "kast wit": "#eddfca", keukenfront: "#f7eddc", "print blauw": "#823b36", wandtegel: "#e9d8bf", handdoek: "#a34d36", vloerkleed: "#d4b28e", "tapijt kiezel": "#c5ad93", buitenstof: "#ecdbbd", pot: "#cea581" }, Gc = { palette: P_, finishes: D_ }, ir = new N();
function en(i, e, t, n, r, s) {
  const o = 2 * Math.PI * r / 4, a = Math.max(s - 2 * r, 0), l = Math.PI / 4;
  ir.copy(e), ir[n] = 0, ir.normalize();
  const c = 0.5 * o / (o + a), h = 1 - ir.angleTo(i) / l;
  return Math.sign(ir[t]) === 1 ? h * c : a / (o + a) + c + c * (1 - h);
}
class Es extends un {
  constructor(e = 1, t = 1, n = 1, r = 2, s = 0.1) {
    const o = r * 2 + 1;
    if (s = Math.min(e / 2, t / 2, n / 2, s), super(1, 1, 1, o, o, o), this.type = "RoundedBoxGeometry", this.parameters = { width: e, height: t, depth: n, segments: r, radius: s }, o === 1) return;
    const a = this.toNonIndexed();
    this.index = null, this.attributes.position = a.attributes.position, this.attributes.normal = a.attributes.normal, this.attributes.uv = a.attributes.uv;
    const l = new N(), c = new N(), h = new N(e, t, n).divideScalar(2).subScalar(s), u = this.attributes.position.array, d = this.attributes.normal.array, f = this.attributes.uv.array, g = u.length / 6, _ = new N(), m = 0.5 / o;
    for (let p = 0, T = 0; p < u.length; p += 3, T += 2) switch (l.fromArray(u, p), c.copy(l), c.x -= Math.sign(c.x) * m, c.y -= Math.sign(c.y) * m, c.z -= Math.sign(c.z) * m, c.normalize(), u[p + 0] = h.x * Math.sign(l.x) + c.x * s, u[p + 1] = h.y * Math.sign(l.y) + c.y * s, u[p + 2] = h.z * Math.sign(l.z) + c.z * s, d[p + 0] = c.x, d[p + 1] = c.y, d[p + 2] = c.z, Math.floor(p / g)) {
      case 0:
        _.set(1, 0, 0), f[T + 0] = en(_, c, "z", "y", s, n), f[T + 1] = 1 - en(_, c, "y", "z", s, t);
        break;
      case 1:
        _.set(-1, 0, 0), f[T + 0] = 1 - en(_, c, "z", "y", s, n), f[T + 1] = 1 - en(_, c, "y", "z", s, t);
        break;
      case 2:
        _.set(0, 1, 0), f[T + 0] = 1 - en(_, c, "x", "z", s, e), f[T + 1] = en(_, c, "z", "x", s, n);
        break;
      case 3:
        _.set(0, -1, 0), f[T + 0] = 1 - en(_, c, "x", "z", s, e), f[T + 1] = 1 - en(_, c, "z", "x", s, n);
        break;
      case 4:
        _.set(0, 0, 1), f[T + 0] = 1 - en(_, c, "x", "y", s, e), f[T + 1] = 1 - en(_, c, "y", "x", s, t);
        break;
      case 5:
        _.set(0, 0, -1), f[T + 0] = en(_, c, "x", "y", s, e), f[T + 1] = 1 - en(_, c, "y", "x", s, t);
        break;
    }
  }
  static fromJSON(e) {
    return new Es(e.width, e.height, e.depth, e.segments, e.radius);
  }
}
function L_(i) {
  const e = new Ut();
  i.add(e);
  const t = (_, m = 0.65) => new xn({ color: _, roughness: m }), n = t("#d7c8b3"), r = t("#b6664d", 0.25), s = t("#ae7752"), o = t("#fcf8ef", 0.25), a = t("#9e7447", 0.23), l = t("#443d31"), c = t("#bba895"), h = t("#b0c6c6", 0.18), u = new xn({ color: "#a9dcd2", transparent: true, opacity: 0.2, depthWrite: false });
  function d(_, m, p, T, E) {
    const S = new yt(_, m);
    return S.position.set(p, T, -E), S.receiveShadow = true, S.castShadow = m !== u, e.add(S), S;
  }
  function f(_, m, p, T, E, S, C, R = 0) {
    return d(R ? new Es(E, S, C, 2, R) : new un(E, S, C), _, m, p, T);
  }
  function g(_, m, p, T, E, S) {
    return d(new Ss(E, E, S, 40), _, m, p, T);
  }
  f(c, 1, 9e-3, 4.055, 1.84, 0.018, 1.59), f(c, 2.426, 9e-3, 3.85, 1.01, 0.018, 1.18);
  for (let _ = 0; _ < 6; _++) f(n, 0.32 + 0.458 * _, 0.021, 3.85, 0.454, 0.012, 1.17);
  for (let _ = 0; _ < 4; _++) f(n, 0.32 + 0.458 * _, 0.021, 4.64, 0.454, 0.012, 0.4);
  f(l, 0.243, 0.028, 4.04, 0.07, 4e-3, 1.08), e.userData.tile = r;
  for (let _ = 0; _ < 16; _++) f(r, 0.094, 1.154, 3.31 + _ * 0.099, 0.025, 2.26, 0.096, 6e-3);
  for (let _ = 0; _ < 9; _++) f(r, 0.156 + _ * 0.097, 1.154, 4.83, 0.094, 2.26, 0.024, 6e-3);
  f(u, 0.98, 1.046, 4.385, 0.012, 2.04, 0.9), f(a, 0.98, 1.046, 3.934, 0.018, 2.04, 0.018), f(a, 0.98, 2.06, 4.385, 0.019, 0.018, 0.91), f(a, 0.54, 2.04, 3.945, 0.889, 0.016, 0.018), g(a, 0.172, 1.585, 4.31, 0.016, 1.11), f(a, 0.35, 2.135, 4.31, 0.39, 0.032, 0.032), g(a, 0.54, 2.11, 4.31, 0.145, 0.035), f(a, 0.166, 1.04, 4.31, 0.07, 0.055, 0.296, 0.02);
  for (let _ = 0; _ < 3; _++) g(_ === 0 ? o : a, 0.196, 0.84, 4.58 + _ * 0.083, 0.034, 0.17), g(l, 0.196, 0.94, 4.58 + _ * 0.083, 0.018, 0.034);
  f(s, 0.21, 0.73, 4.662, 0.214, 0.05, 0.297), f(s, 1.457, 0.51, 4.612, 0.844, 0.472, 0.438, 0.015);
  for (const _ of [0.404, 0.632]) f(s, 1.457, _, 4.387, 0.827, 0.215, 0.024, 8e-3);
  f(n, 1.457, 0.767, 4.596, 0.873, 0.044, 0.49, 9e-3), g(o, 1.459, 0.845, 4.558, 0.186, 0.115), g(c, 1.459, 0.903, 4.558, 0.165, 3e-3), g(a, 1.459, 0.905, 4.558, 0.024, 4e-3), g(a, 1.46, 0.92, 4.778, 0.017, 0.26), f(a, 1.46, 1.046, 4.699, 0.032, 0.032, 0.18), g(a, 1.46, 1.533, 4.81, 0.381, 0.043).rotation.x = Math.PI / 2, g(h, 1.46, 1.533, 4.781, 0.363, 0.018).rotation.x = Math.PI / 2;
  for (let _ = 0; _ < 7; _++) f(a, 2.899, 0.63 + _ * 0.132, 3.87, 0.032, 0.021, 0.64);
  for (const _ of [3.56, 4.18]) f(a, 2.899, 1.022, _, 0.032, 0.84, 0.022);
  return f(o, 2.857, 0.946, 3.87, 0.057, 0.695, 0.408, 0.022), e;
}
function U_() {
  const i = new Ut();
  i.name = "1-waskast", i.userData = { code: "waskast", l: 1 };
  const e = (h, u = 0.55) => new xn({ color: h, roughness: u }), t = e("#f6f5f1"), n = e("#272931"), r = e("#969897", 0.28), s = e("#233344", 0.13), o = e("#546878", 0.22);
  function a(h, u, d, f, g = 0) {
    h.translate(d, f, g - 0.92);
    const _ = new yt(h, u);
    _.castShadow = _.receiveShadow = true, i.add(_);
  }
  const l = (h, u, d, f, g, _, m) => a(new un(f, g, _), m, h, u, d), c = (h, u, d, f, g, _) => a(new Ss(f, f, g, 48).rotateZ(-Math.PI / 2), _, h, u, d);
  for (const h of [0, 0.89]) {
    a(new Es(0.61, 0.85, 0.6, 2, 0.012), t, 0.395, h + 0.425), l(0.706, h + 0.704, 0, 0.014, 4e-3, 0.58, r), l(0.703, h + 0.78, 0.183, 0.013, 0.091, 0.195, r), l(0.712, h + 0.787, 0.183, 0.012, 0.079, 0.186, t), l(0.714, h + 0.775, -0.166, 0.021, 0.088, 0.212, n);
    for (let d = 0; d < 4; d++) l(0.726, h + 0.78, -0.235 + d * 0.017, 3e-3, 0.026, 8e-3, o);
    c(0.721, h + 0.775, 0.01, 0.044, 0.036, r), c(0.742, h + 0.775, 0.01, 0.038, 9e-3, t), l(0.748, h + 0.801, 9e-3, 4e-3, 0.019, 4e-3, n);
    const u = h + 0.408;
    if (c(0.712, u, 0, 0.237, 0.03, r), c(0.73, u, 0, 0.223, 0.022, n), c(0.744, u, 0, 0.178, 0.017, s), a(new ds(0.181, 8e-3, 8, 56).rotateY(Math.PI / 2), r, 0.755, u), a(new ds(0.146, 6e-3, 8, 28, 1.58).rotateZ(0.42).rotateY(Math.PI / 2), o, 0.756, u), h) for (let d = 0; d < 6; d++) l(0.705, h + 0.034 + d * 9e-3, 0.13, 0.012, 4e-3, 0.24, r);
    else c(0.704, 0.078, -0.203, 0.05, 0.01, r);
  }
  return l(0.409, 0.87, 0, 0.636, 0.04, 0.606, r), l(0.727, 0.87, 0, 9e-3, 0.026, 0.6, t), i;
}
function I_(i, e = false) {
  const t = i[0].index !== null, n = new Set(Object.keys(i[0].attributes)), r = new Set(Object.keys(i[0].morphAttributes)), s = {}, o = {}, a = i[0].morphTargetsRelative, l = new Ft();
  let c = 0;
  for (let h = 0; h < i.length; ++h) {
    const u = i[h];
    let d = 0;
    if (t !== (u.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const f in u.attributes) {
      if (!n.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + '. All geometries must have compatible attributes; make sure "' + f + '" attribute exists among all geometries, or in none of them.'), null;
      s[f] === void 0 && (s[f] = []), s[f].push(u.attributes[f]), d++;
    }
    if (d !== n.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". Make sure all geometries have the same number of attributes."), null;
    if (a !== u.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const f in u.morphAttributes) {
      if (!r.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ".  .morphAttributes must be consistent throughout all geometries."), null;
      o[f] === void 0 && (o[f] = []), o[f].push(u.morphAttributes[f]);
    }
    if (e) {
      let f;
      if (t) f = u.index.count;
      else if (u.attributes.position !== void 0) f = u.attributes.position.count;
      else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + h + ". The geometry must have either an index or a position attribute"), null;
      l.addGroup(c, f, h), c += f;
    }
  }
  if (t) {
    let h = 0;
    const u = [];
    for (let d = 0; d < i.length; ++d) {
      const f = i[d].index;
      for (let g = 0; g < f.count; ++g) u.push(f.getX(g) + h);
      h += i[d].attributes.position.count;
    }
    l.setIndex(u);
  }
  for (const h in s) {
    const u = Kl(s[h]);
    if (!u) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " attribute."), null;
    l.setAttribute(h, u);
  }
  for (const h in o) {
    const u = o[h][0].length;
    if (u === 0) break;
    l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[h] = [];
    for (let d = 0; d < u; ++d) {
      const f = [];
      for (let _ = 0; _ < o[h].length; ++_) f.push(o[h][_][d]);
      const g = Kl(f);
      if (!g) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + h + " morphAttribute."), null;
      l.morphAttributes[h].push(g);
    }
  }
  return l;
}
function Kl(i) {
  let e, t, n, r = -1, s = 0;
  for (let c = 0; c < i.length; ++c) {
    const h = i[c];
    if (e === void 0 && (e = h.array.constructor), e !== h.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (t === void 0 && (t = h.itemSize), t !== h.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (n === void 0 && (n = h.normalized), n !== h.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (r === -1 && (r = h.gpuType), r !== h.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    s += h.count * t;
  }
  const o = new e(s), a = new Nt(o, t, n);
  let l = 0;
  for (let c = 0; c < i.length; ++c) {
    const h = i[c];
    if (h.isInterleavedBufferAttribute) {
      const u = l / t;
      for (let d = 0, f = h.count; d < f; d++) for (let g = 0; g < t; g++) {
        const _ = h.getComponent(d, g);
        a.setComponent(d + u, g, _);
      }
    } else o.set(h.array, l);
    l += h.count * t;
  }
  return r !== void 0 && (a.gpuType = r), a;
}
const as = { ladekast: "R\xC5DMANS\xD6 \xB7 ladekast 159 cm", buffetkast: "Vintage buffetkast \xB7 teak", regalo: "Hoekbank Regalo", salontafel: "Druppeltafel", vloerkleed: "Vloerkleed", eettafel: "Mitchel \xB7 walnoot \xB7 240 \xD7 100 cm", domaso: "Stoel Domaso", woonconsole: "Zwevend walnootkastje met spiegel", leesplank: "Leeshoekplank met hangplant", tafellicht: "Bruine bolvormige tafellamp", overloopkast: "Gesloten kast op de overloop", slaapplanken: "Slaapkamerplanken met planten", eetplanken: "Walnootplanken met hangplanten", "tv-meubel": "Breed walnoot tv-meubel \xB7 ca. 240 cm", leesfauteuil: "Relaxfauteuil", paradijsvogel: "Strelitzia", boekenkast: "Boekenkast", plant: "Plant", leeslamp: "Olijfgroene vloerlamp", vloerlamp: "Vloerlamp", bed: "Tweepersoonsbed", kledingkast: "Kledingkast", schoenenbank: "Schoenenbank", garenkast: "Garenkast", haaktafel: "Haaktafel", haakstoel: "Haakstoel", haakkruk: "Krukje", haakmand: "Haakmand", werkstoel1: "Bureaustoel links", werkstoel2: "Bureaustoel rechts", logeerbed: "Logeerbed", hoge: "Keukenkasten", bureau: "Duobureau", fauteuil: "Fauteuil", waskast: "Wasmachine + droger", loungebank: "Loungebank", tuintafel: "Tuintafel", tuinstoel: "Tuinstoel", loungetafel: "Loungetafel", parasol: "Parasol", bbq: "Barbecue", kaptafel: "Kaptafel", krukje: "Krukje" }, bs = "Roest & linnen", ps = Gc.finishes, Wc = { "slaapkamer klei": "Wand slaapkamer", "kantoor kaneel": "Wand kantoor", "schrijftafel klei": "Prikbord en laden", "toilet wijn": "Wand toilet boven", "hoofdbord cacao": "Hoofdborden", "linnen room": "Dekbedden", "kussen roest": "Sierkussens", "sprei wijn": "Sprei en rolkussens", "boucle karamel": "Werkstoelen", "linnen haver": "Linnen en schoenenbank", "badkamer klei": "Douchetegels" }, ur = { [bs]: Gc.palette, Statenweg: ["#b4603d", "#71272f", "#ad5d47", "#76472e", "#dec39e", "#f3eee6", "#838154"], Duinzand: ["#dfd0ba", "#ded2be", "#b7926a", "#b48c64", "#e2c89f", "#fff8ec", "#acb499"], Botanisch: ["#547563", "#d6ae77", "#426752", "#784831", "#c5a67c", "#f0eadc", "#394e40"], Bauhaus: ["#bc3022", "#e1b641", "#254d93", "#312821", "#e6c698", "#faf6ef", "#237463"], Amsterdam: ["#93515a", "#bb7343", "#93404b", "#53392e", "#b6936e", "#e4d7c7", "#384555"], Nachtblauw: ["#253e53", "#a67f6f", "#456274", "#453129", "#ad8968", "#dedfdc", "#576259"] }, N_ = ["Bank", "Vakkenwand", "Stoelen", "Walnoot", "Vloer", "Muren", "Lambrisering"], F_ = ["regalo roest", "vakkenwand diep bordeaux", "domaso roest tweed", "walnoot", "pvc eiken", "muur", "lambrisering"];
function Zl(i) {
  const e = document.createElement("canvas");
  e.width = e.height = 512;
  const t = e.getContext("2d");
  if (t.fillStyle = "#fff", t.fillRect(0, 0, 512, 512), i === "rug") {
    t.fillStyle = "#955b42";
    for (let r = 0; r < 8; r++) for (let s = 0; s < 8; s++) (r + s) % 2 && t.fillRect(r * 64, s * 64, 64, 64);
  } else {
    let r = 5;
    const s = () => (r = r * 16807 % 2147483647) / 2147483647;
    if (i !== "oak") for (let o = 0; o < 8; o++) t.fillStyle = "rgba(60,30,10," + s() * 0.1 + ")", t.fillRect(o * 64, 0, 64, 512), t.fillStyle = "#33221546", t.fillRect(o * 64, 0, 1.5, 512), t.fillRect(o * 64, s() * 512, 64, 1.2);
    for (let o = 0; o < 8e3; o++) t.fillStyle = "rgba(95,55,25," + s() * 0.1 + ")", t.fillRect(s() * 512, s() * 512, s() * 2, s() * 130);
  }
  const n = new Ma(e);
  return n.wrapS = n.wrapT = Wi, n.colorSpace = Ct, n.anisotropy = 4, n;
}
const shopCatalog = {
  mitchel: { title: "Eettafel Mitchel", info: "Walnoot \xB7 240 \xD7 100 cm", store: "Giga Meubel", url: "https://www.gigameubel.nl/deja-eettafel-mitchel-walnoot-240cm" },
  malaga: { title: "Bistroset Malaga", info: "Klaptafel 55 \xD7 54 cm en twee stoelen", store: "sweeek", url: "https://www.sweeek.nl/product/houten-bistro-tuintafel-55-x-54-cm" },
  radmanso: { title: "R\xC5DMANS\xD6 ladekast", info: "Zes lades \xB7 159 \xD7 48 \xD7 81 cm", store: "IKEA", url: "https://www.ikea.com/nl/nl/p/radmanso-ladekast-met-6-lades-bruin-walnootpatroon-90593605/" }
};
const shopSelectors = [["eettafel ", "mitchel"], ["malaga balkon ", "malaga"], ["ladekast ", "radmanso"]];
function showFurnitureShop(key) {
  const dialog = document.querySelector("#furniture-shop"), body = dialog.querySelector(".shop-entries");
  const one = Object.hasOwn(shopCatalog, key) ? shopCatalog[key] : null;
  dialog.querySelector("#furniture-shop-title").textContent = one?.title || "Meubels met winkelpagina";
  body.replaceChildren();
  for (const product of one ? [one] : Object.values(shopCatalog)) {
    const card = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = one ? product.store : product.title;
    const detail = document.createElement("p");
    detail.textContent = product.info + (one ? "" : " \xB7 " + product.store);
    const a = document.createElement("a");
    a.textContent = "Ga naar winkel";
    a.href = product.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Ga naar winkel: " + product.title + " bij " + product.store);
    card.append(title, detail, a);
    body.append(card);
  }
  if (!dialog.open) dialog.showModal();
}
document.querySelector("#furniture-shop-open").addEventListener("click", () => showFurnitureShop());
document.querySelector("#furniture-shop-close").addEventListener("click", () => document.querySelector("#furniture-shop").close());
const wallHEX = (value) => {
  const hex = String(value ?? "").trim().replace(/^#/, "");
  return /^[0-9a-f]{6}$/i.test(hex) ? "#" + hex.toUpperCase() : null;
};
const coveragePercent = (value) => {
  const number = Number(value ?? 100);
  return Number.isFinite(number) ? Math.max(1, Math.min(100, Math.round(number))) : 100;
};
function updateWallExtent(extents, key, geometry) {
  const face = key.split(":").at(-1);
  const [axis, sign] = face === "front" || face === "bed_north" ? [0, 1] : face === "back" || face === "headboard" ? [0, -1] : face === "right" || face === "bed_west" ? [2, -1] : face === "left" || face === "bed_east" ? [2, 1] : [null, 1];
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const direction = axis ?? (max.x - min.x >= max.z - min.z ? 0 : 2);
  const extent = extents.get(key) || { axis: direction, sign, left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity };
  const pos = geometry.getAttribute("position").array;
  for (let j = 0; j < pos.length; j += 3) {
    const u = pos[j + extent.axis] * extent.sign, y = pos[j + 1];
    extent.left = Math.min(extent.left, u);
    extent.right = Math.max(extent.right, u);
    extent.bottom = Math.min(extent.bottom, y);
    extent.top = Math.max(extent.top, y);
  }
  extents.set(key, extent);
}
function clipPaintPolygon(poly, signed) {
  const next = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da2 = signed(a), db = signed(b);
    if (da2 >= -1e-8) next.push(a);
    if (da2 < 0 !== db < 0) {
      const t = da2 / (da2 - db);
      next.push(a.map((x, j) => x + (b[j] - x) * t));
    }
  }
  return next;
}
function wallOverlayPoints(points, extent, width, height) {
  const stopX = extent.left + (extent.right - extent.left) * width / 100;
  const stopY = extent.bottom + (extent.top - extent.bottom) * height / 100;
  const dest = [];
  for (let i = 0; i < points.length; i += 9) {
    const pts = Array.from({ length: 3 }, (_, j) => Array.from(points.slice(i + j * 3, i + j * 3 + 3)));
    const u = pts[1].map((x, j) => x - pts[0][j]), v = pts[2].map((x, j) => x - pts[0][j]);
    const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const length = Math.hypot(...normal);
    if (length < 1e-8) continue;
    const boundary = clipPaintPolygon(clipPaintPolygon(pts, (p) => stopX - p[extent.axis] * extent.sign), (p) => stopY - p[1]);
    for (let n = 1; n + 1 < boundary.length; n++) {
      for (const p of [boundary[0], boundary[n], boundary[n + 1]]) dest.push(...p.map((x, j) => x + normal[j] * 7e-4 / length));
    }
  }
  return new Float32Array(dest);
}
function updatePaintOverlay(wall, points, extent, hex, width, height, cutKey) {
  let overlay = wall.userData.paintOverlay;
  if (!hex || !extent || width === 100 && height === 100) {
    if (overlay) overlay.visible = false;
    return;
  }
  const signature = [hex, width, height, cutKey].join("-");
  if (!overlay) {
    overlay = new yt(new Ft(), new xn({ color: hex, roughness: 0.88, side: Wt, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
    overlay.receiveShadow = true;
    overlay.castShadow = false;
    wall.add(overlay);
    wall.userData.paintOverlay = overlay;
  }
  overlay.visible = true;
  if (overlay.userData.signature === signature) return;
  overlay.userData.signature = signature;
  const geometry = new Ft();
  geometry.setAttribute("position", new Nt(wallOverlayPoints(points, extent, width, height), 3));
  geometry.computeVertexNormals();
  overlay.geometry.dispose();
  overlay.geometry = geometry;
  overlay.material.color.set(hex);
}
const paintLevel = ["3e verdieping", "4e verdieping", "Dak"];
const paintNames = { headboard: "Achter het hoofdbord", bed_north: "Slaapkamer \xB7 muur tegenover het bed", bed_west: "Slaapkamer \xB7 zijwand bij de deur", bed_east: "Slaapkamer \xB7 raamwand", office: "Kantoor \xB7 lange wand", tv: "Woonkamer \xB7 tv-wand", wc: "Toilet boven", stair: "Trapgat", passage: "Nieuwe doorgang", return: "Omranding" };
function wallTitle(key) {
  const [level, name, side] = key.split(":");
  return (paintNames[name] || name.replace(/^muur /, "Muur ")) + (side ? " \xB7 " + ({ left: "zijde \u2212X", right: "zijde +X", front: "zijde +Z", back: "zijde \u2212Z" }[side] || side) : "");
}
function paintIsCurrent() {
  return ot >= 2 ? !!Y.current?.[vn[Se]?.[et]] : th.every((room) => !!Y.current?.[room]);
}
function paintDescriptor(floor, name) {
  if (!/^(muur \d|muur 30 doorgang|slaapkamer achterwand|slaapkamer zachte wand|kantoor accentwand|tv-wand|wc verf|borstwering trapgat|plan penant|plan bovenstrook)/.test(name) || floor > 1) return null;
  if (name.startsWith("slaapkamer zachte wand")) {
    const num = +(name.match(/muur (\d+)/)?.[1] || 0);
    return [floor, num === 20 ? "bed_east" : num >= 56 ? "bed_west" : "bed_north", false];
  }
  if (name.startsWith("slaapkamer achterwand")) return [floor, "headboard", false];
  if (name.startsWith("kantoor accentwand")) return [floor, "office", false];
  if (name.startsWith("tv-wand")) return [floor, "tv", false];
  if (name.startsWith("wc verf")) return [floor, "wc", false];
  if (name.startsWith("borstwering trapgat")) return [floor, "stair", false];
  if (/^(plan penant|plan bovenstrook|muur 30 doorgang)/.test(name)) return [floor, "passage", false];
  const m = name.match(/^(muur \d+)/);
  return m ? [floor, m[1], true] : null;
}
function wallPieces(geometry, descriptor) {
  if (!descriptor) return [["", geometry]];
  const [level, wall, twoSides] = descriptor, base = level + ":" + wall;
  if (!twoSides) return [[base, geometry]];
  const places = geometry.getAttribute("position"), normals = geometry.getAttribute("normal");
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox, axis = bounds.max.x - bounds.min.x < bounds.max.z - bounds.min.z ? "x" : "z";
  const bins = /* @__PURE__ */ new Map();
  for (let i = 0; i < places.count; i += 3) {
    const n = axis === "x" ? normals.getX(i) : normals.getZ(i);
    const key = Math.abs(n) > 0.75 ? base + ":" + (axis === "x" ? n > 0 ? "right" : "left" : n > 0 ? "front" : "back") : "";
    if (!bins.has(key)) bins.set(key, []);
    bins.get(key).push(i);
  }
  return [...bins].map(([key, faces]) => {
    const piece = new Ft();
    for (const [attr, buf] of Object.entries(geometry.attributes)) {
      const size = buf.itemSize, data = new Float32Array(faces.length * 3 * size);
      faces.forEach((v, j) => data.set(buf.array.subarray(v * size, (v + 3) * size), j * 3 * size));
      piece.setAttribute(attr, new Nt(data, size));
    }
    return [key, piece];
  });
}
const paintDialog = document.querySelector("#wall-paint");
const paintCode = paintDialog.querySelector("#wall-hex"), paintSample = paintDialog.querySelector("#wall-swatch");
const paintProduct = paintDialog.querySelector("#wall-product"), paintStatus = paintDialog.querySelector("#wall-status");
const paintWidth = paintDialog.querySelector("#wall-width"), paintHeight = paintDialog.querySelector("#wall-height");
function setCoverage(field, value) {
  field.value = coveragePercent(value);
  paintDialog.querySelector('output[for="' + field.id + '"]').value = field.value + "%";
}
let selectedWall = null;
function paintEntry(key) {
  const item = Y.wallPaint?.[key];
  return item && typeof item === "object" ? item : {};
}
function syncPaintInput() {
  const value = wallHEX(paintCode.value);
  paintCode.setCustomValidity(value ? "" : "Vul zes hexadecimale tekens in, bijvoorbeeld #ACA36B.");
  if (value) paintSample.value = value;
  return value;
}
function finishPaintText(text) {
  paintStatus.textContent = text;
}
function showWallPaint(mesh) {
  const key = mesh?.userData?.paint;
  if (!key) return;
  const existing = paintEntry(key), base = mesh.userData.original?.color || mesh.material.color;
  selectedWall = { key, mesh };
  paintDialog.querySelector("#wall-paint-title").textContent = wallTitle(key);
  paintDialog.querySelector("#wall-paint-level").textContent = paintLevel[Number(key[0])] || "";
  paintDialog.querySelector("#wall-form").hidden = false;
  paintDialog.querySelector("#wall-list").hidden = true;
  paintCode.value = wallHEX(existing.hex) || "#" + base.getHexString().toUpperCase();
  paintProduct.value = typeof existing.product === "string" ? existing.product.slice(0, 120) : "";
  setCoverage(paintWidth, existing.width);
  setCoverage(paintHeight, existing.height);
  syncPaintInput();
  finishPaintText(paintIsCurrent() ? "Kies Plan om de wijziging in je ontwerp te zien." : "");
  if (!paintDialog.open) paintDialog.showModal();
}
async function copyPaint(text) {
  try {
    if (!navigator.clipboard?.writeText) throw Error();
    await navigator.clipboard.writeText(text);
    finishPaintText("Gekopieerd: " + text);
  } catch {
    const fallback = paintDialog.querySelector("#wall-copy-fallback");
    fallback.value = text;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    finishPaintText("Selectie klaar om handmatig te kopi\xEBren.");
  }
}
function showSavedPaint() {
  if (!ht?.home) return;
  selectedWall = null;
  paintDialog.querySelector("#wall-paint-title").textContent = "Verf in je ontwerp";
  paintDialog.querySelector("#wall-paint-level").textContent = "Tik of klik in het 3D-model op een muur om de kleur te wijzigen.";
  paintDialog.querySelector("#wall-form").hidden = true;
  finishPaintText("");
  const list = paintDialog.querySelector("#wall-list"), fallback = paintDialog.querySelector("#wall-copy-fallback");
  fallback.hidden = true;
  list.hidden = false;
  list.replaceChildren();
  const entries = Object.entries(Y.wallPaint || {}).filter(([, data]) => wallHEX(data?.hex));
  if (!entries.length) {
    const p = document.createElement("p");
    p.textContent = "Nog geen eigen muurkleuren bewaard.";
    list.append(p);
  }
  for (const [key, data] of entries) {
    const item = document.createElement("li"), name = document.createElement("strong"), value = document.createElement("span");
    name.textContent = wallTitle(key) + " \xB7 " + (paintLevel[Number(key[0])] || "");
    value.textContent = wallHEX(data.hex) + (data.product ? " \xB7 " + data.product : "");
    const width = coveragePercent(data.width), height = coveragePercent(data.height);
    if (width !== 100 || height !== 100) {
      const p = document.createElement("small");
      p.textContent = width + "% breed \xD7 " + height + "% hoog";
      item.append(p);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Kopieer kleurgegevens";
    button.addEventListener("click", () => copyPaint(value.textContent));
    item.append(name, value, button);
    list.append(item);
  }
  if (!paintDialog.open) paintDialog.showModal();
}
document.querySelector("#wall-paint-open").addEventListener("click", showSavedPaint);
paintDialog.querySelector("#wall-close").addEventListener("click", () => paintDialog.close());
paintCode.addEventListener("input", syncPaintInput);
for (const field of [paintWidth, paintHeight]) field.addEventListener("input", () => setCoverage(field, field.value));
for (const button of paintDialog.querySelectorAll("[data-coverage]")) button.addEventListener("click", () => {
  const field = button.dataset.coverage === "width" ? paintWidth : paintHeight;
  setCoverage(field, button.dataset.percent);
});
paintSample.addEventListener("input", () => {
  paintCode.value = paintSample.value.toUpperCase();
  syncPaintInput();
});
paintDialog.querySelector("#wall-copy").addEventListener("click", () => {
  const hex = syncPaintInput();
  if (hex) copyPaint(hex);
  else paintCode.reportValidity();
});
paintDialog.querySelector("#wall-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const hex = syncPaintInput();
  if (!selectedWall || !hex) {
    paintCode.reportValidity();
    return;
  }
  const { key } = selectedWall, product = paintProduct.value.trim().slice(0, 120);
  const width = coveragePercent(paintWidth.value), height = coveragePercent(paintHeight.value);
  vt(() => {
    Y.wallPaint = { ...Y.wallPaint, [key]: { hex, product, width, height } };
  });
  paintDialog.close();
  Wn("Muurkleur bewaard \xB7 " + hex);
});
paintDialog.querySelector("#wall-reset").addEventListener("click", () => {
  if (!selectedWall) return;
  const { key } = selectedWall;
  vt(() => {
    Y.wallPaint = { ...Y.wallPaint };
    delete Y.wallPaint[key];
  });
  paintDialog.close();
  Wn("Standaardkleur hersteld");
});
paintDialog.addEventListener("close", () => {
  selectedWall = null;
  paintDialog.querySelector("#wall-copy-fallback").hidden = true;
});
async function O_(i) {
  const e = await fetch("./home-e792789e4c.bin"), t = await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json(), n = Zl("wood"), r = Zl("oak"), s = uo("maze"), o = uo("terrazzo"), a = uo("wool"), l = document.createElement("canvas");
  l.width = l.height = 128;
  const c = l.getContext("2d");
  c.fillStyle = "#eddac9", c.fillRect(0, 0, 128, 128), c.fillStyle = "#fafafa", c.fillRect(17, 21, 94, 77), c.fillStyle = "#506b79", c.fillRect(20, 25, 42, 69), c.fillRect(65, 25, 42, 69);
  const h = new Ma(l);
  h.wrapS = h.wrapT = Wi, h.colorSpace = Ct;
  const u = [], d = {}, f = {}, g = /* @__PURE__ */ new Map(), _ = [], m = [], p = [], T = [];
  const sceneControls = /* @__PURE__ */ new Map(), clickParts = [], effectGroups = [], shopParts = [], paintParts = [], paintExtents = /* @__PURE__ */ new Map();
  for (let v = 0; v < 4; v++) _.push(new Ut()), i.add(_[v]);
  for (const [v, x] of Object.entries(t.colors)) {
    const w = v === "glas" || v === "geweven kap", L = new Je(...x);
    v === "naturel eiken" && L.set("#dab279"), v === "slaapkamer goudgroen zacht" && L.set("#b6b28a"), v === "werkblad" && L.set("#6b6d70"), v === "boucle room" && L.set("#fff2d6"), v === "boucle leeshoek salie" && L.set("#c7804e"), v === "linnen leeshoek haver" && L.set("#dbc9ad"), v === "gloeilamp" && L.set("#fff0bc"), v.startsWith("gevel") && L.set("#b19680"), v.startsWith("kleed blokken") && L.set("#ffeacf"), v === "hardhouten vlonder" && L.set("#ae805e"), d[v] = new xn({ color: L, emissive: v === "gloeilamp" ? 16763761 : 0, vertexColors: v === "bordeaux" || v === "vakkenwand diep bordeaux", roughness: v === "okerrood" || v.startsWith("lakkap") || v.startsWith("lakvoet") || v.startsWith("zz ") ? 0.24 : 0.85, side: Wt, transparent: w, opacity: v === "geweven kap" ? 0.32 : w ? 0.13 : 1, depthWrite: !w, map: v === "naturel eiken" ? r : v === "terrazzo" ? o : /linnen |hoofdbord|sprei|kussen roest|boucle|tapijt|wol |salie|vlas|regalo roest/.test(v) ? a : v.startsWith("gevel") ? h : /vlonder|pvc|walnoot/.test(v) ? n : v.startsWith("kleed blokken") ? s : null });
  }
  for (const [key, file] of [["prent tempeltuin", "prent-tempeltuin.webp"], ["prent herfstbos", "prent-herfstbos.webp"]]) {
    const tex = new Ic().load("./assets/" + file);
    tex.colorSpace = Ct;
    tex.anisotropy = 4;
    d[key].map = tex;
  }
  const planPaint = { "dining warm greige": ["dining", "#d7ccbd"], "living warm neutral": ["living", "#e3dace"], "hall warm white": ["hall", "#f2e9e2"], "office warm cream": ["office", "#eee5dc"] };
  for (const paint of Object.keys(planPaint)) d[paint] = d.muur.clone();
  for (const [v, x, sourceKey, L, U] of t.meshes) {
    const w = v === 1 && sourceKey === "muur" && /^muur (13\.001|1\.1[0-9][0-9]|3\.)/.test(x) ? "office warm cream" : v !== 0 || sourceKey !== "muur" ? sourceKey : /^muur (22|23|27|29|30|35)\.|^muur 30 doorgang |^plan (penant|bovenstrook)|^pui bovenlicht/.test(x) ? "dining warm greige" : /^muur 28\./.test(x) ? "living warm neutral" : /^muur (43|44|59)\./.test(x) ? "hall warm white" : sourceKey;
    if (v === 1 && /^(bureau voet$|kunst logeerbed )/.test(x)) continue;
    if (x.startsWith("waskast") || x.startsWith("wasmachine ") || /^(hoofddak|dak\b|buurwoning)/.test(x) || x.startsWith("trapopgang") && Math.min(...L.filter((fe, Xe) => Xe % 3 === 2)) < -3230) continue;
    let D = x.split(" ")[0].split(".")[0];
    const door = x.match(/^door (\d+) (deurblad|greep|glas)/), air = x.match(/^airco (\w+)/);
    const closet = x.match(/^overloopkast (?:deur|greep) (links|rechts)$/), cabinet2 = x.match(/^tv-meubel (?:glad schuiffront|fijne nerf) ([01])$/);
    const control = /^window (4|20|23|27|28|37) glas/.test(x) && (v===1 || +x.split(" ")[1]>10) ? "glass-"+v+"-"+x.replaceAll(" ","-") : x.startsWith("overloop droogrek klap ") ? "droogrek" : x.startsWith("hoge oven deur ") ? "oven-door" : closet ? "closet-" + closet[1] : cabinet2 ? "cabinet-" + cabinet2[1] : v > 1 ? "" : /^keukendeur blad /.test(x) ? "kitchendoor" : door ? "door-" + v + "-" + door[1] : x === "window 6 glas" && v === 1 ? "upperwindow" : air ? "air-" + v + "-" + air[1] : x === "regendouche" && v === 0 ? "showerdown" : v === 0 && x.startsWith("tv ") ? "living-tv" : v === 0 && x.startsWith("soundbar Bose") ? "living-soundbar" : "";
    if (control && !sceneControls.has(control)) sceneControls.set(control, { level: v, bounds: [], handles: [], meshes: [], on: false });
    if (control) {
      const record = sceneControls.get(control);
      if (door?.[2] === "greep") record.handles.push(L);
      else if (!record.bounds.length) record.bounds = L;
    }
    if (/^tv( |$)|^speaker/.test(x) && !v && (D = "tv-meubel"), D === "bedlamp" && (D = "bed"), D === "hanglamp" && (D = "pendant"), (x.startsWith("bureau wandplank") || x.startsWith("bureau nieuw wandplank") || x.startsWith("bureau nieuw boek") || x.startsWith("bureau boek") || x.startsWith("bureau groen")) && (D = "wandplank"), x.startsWith("vloerlamp bank")) continue;
    (x.startsWith("haaktafel prikbord") || /^haaktafel (peg|plank|garen)/.test(x)) && (D = "pegboard");
    const H = as[D] ? v + "-" + D + (["domaso", "plant", "tuinstoel"].includes(D) ? "-" + x.split(" ")[1] : "") : "";
    if (H && !f[H]) {
      const fe = f[H] = new Ut();
      fe.name = H, fe.userData = { code: D, l: v }, _[v].add(fe);
    }
    const k = new Ft(), q = new Float32Array(L.length), G = new Float32Array(L.length / 3 * 2);
    for (let fe = 0; fe < L.length; fe += 3) {
      q[fe] = L[fe] / 1e3, q[fe + 1] = L[fe + 1] / 1e3 - (v === 2 ? 5.83 : 0), q[fe + 2] = L[fe + 2] / 1e3;
      if (v === 1 && /^(bureau |werkstoel[12])/.test(x)) {
        const origX = q[fe], origZ = q[fe + 2];
        q[fe] = 4.39 - (origZ + 0.555);
        q[fe + 2] = -1.24 + (origX - 5.59) * 0.73;
      }
      if (v === 0 && x.startsWith("leesfauteuil ") && !/poef|voet\.001|as\.001/.test(x)) q[fe + 1] *= 0.83;
      if (v === 0 && x.startsWith("leeslamp ")) q[fe + 2] -= 0.12;
      G[fe / 3 * 2] = q[fe] / 2, G[fe / 3 * 2 + 1] = q[fe + 2] / 2, w === "naturel eiken" ? (G[fe / 3 * 2] = q[fe + 2] / 1.3, G[fe / 3 * 2 + 1] = q[fe] / 3) : /boucle|linnen |hoofdbord|sprei|kussen roest/.test(w) && (G[fe / 3 * 2] = (q[fe] + 0.49 * q[fe + 2]) / 0.92, G[fe / 3 * 2 + 1] = (q[fe + 1] + 0.64 * q[fe + 2]) / 0.92);
    }
    if (x === "overloop schilderij afbeelding") {
      for (let j = 0; j < q.length; j += 3) {
        G[j / 3 * 2] = (q[j] - 0.518) / 0.424;
        G[j / 3 * 2 + 1] = (q[j + 1] - 1.19) / 0.64;
      }
    } else if (w === "prent tempeltuin" || w === "prent herfstbos") {
      const x0 = w === "prent tempeltuin" ? 6.64 : 7.32;
      for (let j = 0; j < q.length; j += 3) {
        G[j / 3 * 2] = 1 - (q[j] - x0) / 0.475;
        G[j / 3 * 2 + 1] = (q[j + 1] - 1.177) / 0.716;
      }
    }
    if (k.setAttribute("position", new Nt(q, 3)), k.setIndex(U), k.setAttribute("uv", new Nt(G, 2)), w.startsWith("gevel")) for (let fe = 0; fe < L.length; fe += 3) G[fe / 3 * 2] = (q[fe] + q[fe + 2] * 0.74) / 2.45, G[fe / 3 * 2 + 1] = q[fe + 1] / 2.9;
    const te = /^(keukendeur|borstwering trapgat|plan penant|plan bovenstrook|muur|window|door |tv-wand|slaapkamer achterwand|slaapkamer zachte wand|kantoor accentwand|wc verf|wandtegels|lambrisering)/.test(x) ? "wall" : x.startsWith("plafond") ? "ceiling" : "other", $ = ih(v, x) || (v !== 0 ? "" : x === "muur 30.0" ? "compact-original" : /^(muur 30 doorgang |keukendeur )/.test(x) ? "compact-door" : /^muur (2|3|10|11|30|35)\.0$/.test(x) ? "original" : x === "plan bovenstrook" ? "lintel" : x === "plan plafond" ? "soffit" : x.startsWith("plan ") ? "opening" : /^(ruit|spikkel|pui)/.test(x) ? D : ""), shop = v === 0 ? shopSelectors.find(([prefix]) => x.startsWith(prefix))?.[1] || "" : "", _unused = 0;
    const we = k.toNonIndexed();
    if (we.computeVertexNormals(), w === "bordeaux" || w === "vakkenwand diep bordeaux") {
      const fe = x.startsWith("vakkenwand rug") ? 0.54 : /^vakkenwand (romp|flank)/.test(x) ? 0.62 : /^vakkenwand (stijl|horizontaal|midden|blad)/.test(x) ? 1.38 : 1;
      we.setAttribute("color", new Nt(new Float32Array(we.attributes.position.count * 3).fill(fe), 3));
    }
    for (const [paint, part] of wallPieces(we, paintDescriptor(v, x))) {
      const piece=/^(muur |aanrecht|wastafel|bad |vakkenwand romp|toilet |douchewand|voorraadkast|regalo onderbak|bed frame|bed nachtkastje|tv-wand|borstwering|vloer |pui[0-3] |hek |plan penant)/.test(x)?x:""
      const ae = [v, H, w, te, $, control, shop, paint,piece].join("/");
      if (!g.has(ae)) g.set(ae, []);
      part.userData.label=x;g.get(ae).push(part);
    }
  }
  for (const [v, x] of g) {
    const [w, L, U, D, H, control, shop, paint,piece] = v.split("/"), k = new yt(I_(x), d[U]);
    let offset=0
    k.userData.parts=x.map((part,index)=>{
      const first=offset,count=part.attributes.position.count
      offset+=count
      return {first,count,name:part.userData.label,key:v+'@'+index}
    })
    k.userData.part=piece;k.userData.finish=U;k.userData.level=+w;
    if (paint) {
      k.userData.paint = paint;
      paintParts.push(k);
      updateWallExtent(paintExtents, paint, k.geometry);
    }
    k.castShadow = U !== "slaapkamer goudgroen zacht" && U !== "geweven kap" && U !== "glas" && D !== "ceiling" && w !== "3", k.receiveShadow = true, H && (u.push({ mesh: k, feature: H }), H.startsWith("pui") && U === "glas" && T.push(k)), D === "ceiling" && p.push(k), D === "wall" && (m.push(k), (U === "muur" || Object.hasOwn(planPaint, U) || U === "bordeaux" || U === "kantoor kaneel" || U === "toilet wijn") && T.push(k)), (f[L] || _[w]).add(k);
    if (shop) {
      k.userData.shop = shop;
      shopParts.push(k);
    }
    if (control) {
      sceneControls.get(control).meshes.push(k);
      k.userData.control = control;
      k.userData.screen = U === "woon-tv paneel";
      clickParts.push(k);
    }
    if (H === "pui1" || H === "pui2") {
      k.userData.control = "pui";
      clickParts.push(k);
    }
  }
  ;
  const office = new Ut();
  _[1].add(office);
  const mat = (color, emissive = 0) => new xn({ color, emissive, roughness: 0.65 });
  const fanRoot = new Ut(), fanRotor = new Ut();
  fanRoot.position.set(6.4, 2.47, -1.13);
  _[0].add(fanRoot);
  fanRoot.add(fanRotor);
  const fanMetal = mat("#b1a38a"), fanOak = mat("#947753"), fanGlass = mat("#f7ecdb");
  function fanPart(parent, geo, material, x, y, z) {
    const mesh = new yt(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    mesh.userData.control = "bed-fan";
    mesh.castShadow = mesh.receiveShadow = true;
    clickParts.push(mesh);
    return mesh;
  }
  fanPart(fanRoot, new un(0.22, 0.075, 0.22), fanMetal, 0, 0.14, 0);
  fanPart(fanRoot, new un(0.044, 0.12, 0.044), fanMetal, 0, 0.063, 0);
  fanPart(fanRotor, new un(0.24, 0.065, 0.24), fanGlass, 0, -0.045, 0);
  for (let i2 = 0; i2 < 3; i2++) {
    const a2 = i2 * Math.PI * 2 / 3, blade = fanPart(fanRotor, new un(0.42, 0.027, 0.115), fanOak, Math.cos(a2) * 0.292, 0, Math.sin(a2) * 0.292);
    blade.rotation.y = -a2;
  }
  const bedroomFan = { level: 0, bounds: [], handles: [], meshes: [], on: false };
  sceneControls.set("bed-fan", bedroomFan);
  const oakSlat = mat("#b28a5d"), felt = mat("#292e28"), green = mat("#eee5dc"), amber = mat("#ffd29a", 16754250);
  function officeBox(m2, x, y, z, w, h2, d2) {
    const o2 = new yt(new un(w, h2, d2), m2);
    o2.position.set(x, y, z);
    o2.castShadow = o2.receiveShadow = true;
    o2.userData.baseY = y;
    o2.userData.wallFinish = m2 === green || m2 === felt || m2 === oakSlat && h2 > 2;
    office.add(o2);
    return o2;
  }
  officeBox(green, 4.004, 1.305, -1.23, 0.018, 2.61, 2.16);
  officeBox(felt, 4.022, 1.305, -1.22, 0.025, 2.61, 2.04);
  for (let i2 = 0; i2 < 34; i2++) officeBox(oakSlat, 4.045, 1.305, -0.23 - i2 * 0.06, 0.035, 2.61, 0.035);
  officeBox(amber, 4.07, 1.53, -1.22, 0.012, 0.014, 1.99);
  officeBox(green, 6.23, 1.305, -0.151, 4.46, 2.61, 0.012);
  function addOfficePlant(x, y, z, scale, rotation) {
    const plant = new Ut();
    plant.position.set(x, y, z);
    plant.scale.setScalar(scale);
    plant.rotation.y = rotation;
    const grouped = /* @__PURE__ */ new Map();
    for (const [floor, name, material, vertices, indices] of t.meshes) {
      if (floor !== 1 || !name.startsWith("plant logeerkamer ")) continue;
      const geo = new Ft(), points = new Float32Array(vertices.length);
      for (let j = 0; j < vertices.length; j += 3) {
        points[j] = vertices[j] / 1e3 - 7.84;
        points[j + 1] = vertices[j + 1] / 1e3;
        points[j + 2] = vertices[j + 2] / 1e3 + 0.56;
      }
      geo.setAttribute("position", new Nt(points, 3));
      geo.setIndex(indices);
      const triangles = geo.toNonIndexed();
      triangles.computeVertexNormals();
      if (!grouped.has(material)) grouped.set(material, []);
      grouped.get(material).push(triangles);
    }
    for (const [material, parts] of grouped) {
      const mesh = new yt(I_(parts), d[material]);
      mesh.castShadow = mesh.receiveShadow = true;
      plant.add(mesh);
    }
    office.add(plant);
  }
  addOfficePlant(4.18, 1.65, -0.43, 0.17, 1.2);
  addOfficePlant(4.53, 0.762, -0.35, 0.2, -0.9);
  officeBox(mat("#eeeae2"), 4.18, 0.922, -0.52, 0.23, 0.32, 0.103);
  officeBox(mat("#222426"), 4.18, 0.92, -0.464, 0.22, 0.28, 0.014);
  const monitorArm = mat("#2a2927"), softGlow = new xn({ color: "#fff1d2", emissive: "#ffbc70", emissiveIntensity: 0.24, roughness: 0.7 });
  officeBox(monitorArm, 4.14, 0.912, -0.62, 0.043, 0.3, 0.043);
  officeBox(monitorArm, 4.22, 1.065, -0.59, 0.18, 0.035, 0.038);
  officeBox(softGlow, 4.074, 1.13, -0.59, 0.01, 0.018, 0.58);
  const matteBlack = mat("#262526"), tvPanel = mat("#242b35");
  const veneer = mat("#644935"), edge = mat("#4b382d"), linenFront = mat("#b9a489"), pull = mat("#8d714c");
  const cabinet = new Ut();
  office.add(cabinet);
  function cabinetBox(material, x, y, z, w, h2, d2, parent = cabinet) {
    const o2 = new yt(new un(w, h2, d2), material);
    o2.position.set(x, y, z);
    o2.castShadow = o2.receiveShadow = true;
    parent.add(o2);
    return o2;
  }
  cabinetBox(edge, 5.384, 0.049, -3.258, 1.016, 0.098, 0.337);
  cabinetBox(veneer, 5.383, 0.116, -3.252, 1.091, 0.055, 0.407);
  cabinetBox(veneer, 5.383, 1.959, -3.252, 1.091, 0.052, 0.407);
  cabinetBox(veneer, 4.846, 1.04, -3.252, 0.023, 1.811, 0.407);
  cabinetBox(veneer, 5.92, 1.04, -3.252, 0.023, 1.811, 0.407);
  cabinetBox(veneer, 5.383, 1.04, -3.447, 1.045, 1.811, 0.017);
  for (const y of [0.239, 0.68, 1.08, 1.47]) cabinetBox(veneer, 5.383, y, -3.267, 1.045, 0.025, 0.35);
  for (const [key, hinge, dir] of [["west", 4.864, 1], ["east", 5.902, -1]]) {
    const pivot = new Ut();
    pivot.position.set(hinge, 0, -3.035);
    cabinet.add(pivot);
    const a2 = dir * 0.254;
    const front = cabinetBox(veneer, a2, 1.046, 0, 0.512, 1.78, 0.036, pivot);
    const inset = cabinetBox(linenFront, a2, 1.046, 0.022, 0.46, 1.716, 0.01, pivot);
    const grip = cabinetBox(pull, dir * 0.423, 1.03, 0.04, 0.016, 0.205, 0.03, pivot);
    for (const z of [front, inset, grip]) {
      z.userData.control = "guest-cab-" + key;
      clickParts.push(z);
    }
    sceneControls.set("guest-cab-" + key, { level: 1, bounds: [], handles: [], meshes: [], on: false, hinge: pivot, angle: -Math.PI * 0.43 * dir });
  }
  officeBox(mat("#bdad98"), 4.47, 0.782, -1.402, 0.43, 9e-3, 0.82).rotation.y = Math.PI / 2;
  officeBox(matteBlack, 6.85, 1.22, -3.429, 0.93, 0.533, 0.036);
  officeBox(tvPanel, 6.85, 1.22, -3.407, 0.904, 0.508, 9e-3);
  const benchBody = mat("#8f766e"), benchSeat = mat("#ae9385"), benchPlinth = mat("#534032");
  function softOfficeBox(material, x, y, z, w, h2, d2, r2) {
    const geom = new un(w, h2, d2, 12, 10, 12), points = geom.getAttribute("position"), p2 = new N(), b = new N();
    for (let i2 = 0; i2 < points.count; i2++) {
      p2.fromBufferAttribute(points, i2);
      b.set(Math.max(-w / 2 + r2, Math.min(w / 2 - r2, p2.x)), Math.max(-h2 / 2 + r2, Math.min(h2 / 2 - r2, p2.y)), Math.max(-d2 / 2 + r2, Math.min(d2 / 2 - r2, p2.z)));
      p2.sub(b).normalize().multiplyScalar(r2).add(b);
      points.setXYZ(i2, p2.x, p2.y, p2.z);
    }
    geom.computeVertexNormals();
    const o2 = new yt(geom, material);
    o2.position.set(x, y, z);
    o2.castShadow = o2.receiveShadow = true;
    office.add(o2);
    return o2;
  }
  softOfficeBox(benchPlinth, 6.85, 0.087, -2.671, 1.05, 0.118, 0.415, 0.04);
  softOfficeBox(benchBody, 6.85, 0.25, -2.667, 1.13, 0.295, 0.52, 0.091);
  softOfficeBox(benchSeat, 6.85, 0.414, -2.712, 1.092, 0.126, 0.445, 0.059);
  softOfficeBox(benchBody, 6.85, 0.59, -2.445, 1.124, 0.447, 0.116, 0.056).rotation.x = 0.075;
  softOfficeBox(benchSeat, 6.85, 0.586, -2.508, 1.035, 0.312, 0.107, 0.051).rotation.x = 0.075;
  ;
  const E = U_();
  f[E.name] = E, _[1].add(E);
  for (const v of Object.values(f)) {
    if (v.name === "1-logeerbed") {
      for (const child of v.children) child.geometry.rotateY(Math.PI).translate(13.91, 0, -3.62);
    }
    const x = new mi().setFromObject(v), w = x.getCenter(new N());
    w.y = 0, v.userData.dim = x.getSize(new N()), v.userData.bottom = x.min.y, v.children.forEach((L) => L.geometry.translate(-w.x, 0, -w.z)), v.position.copy(w), v.userData.origin = w;
  }
  const S = new yt(new qn(1.48, 1), new Ms({ side: Wt }));
  S.position.set(8.15, 1.94, -7.1), _[0].add(S);
  const C = L_(_[1]), R = d_(_);
  let A;
  const registerEffect = (id2, host, x, y, z, water = false) => {
    const group = new Ut(), mat2 = new xn({ color: water ? "#94d9fa" : "#b9ecf7", emissive: water ? "#173d61" : "#245168", transparent: true, opacity: water ? 0.6 : 0.34, depthWrite: false, roughness: 0.5 });
    const geo = new un(water ? 8e-3 : 0.015, water ? 0.065 : 0.013, water ? 8e-3 : 0.12);
    for (let j = 0; j < (water ? 34 : 27); j++) {
      const mesh = new yt(geo, mat2);
      mesh.userData.i = j;
      group.add(mesh);
    }
    group.position.set(x, y, z);
    group.visible = false;
    host.add(group);
    effectGroups.push({ id: id2, group, water });
  };
  {
    const mesh = new yt(new un(0.25, 0.34, 0.36), new xn({ transparent: true, opacity: 0, depthWrite: false }));
    mesh.position.set(0.26, 1.1, -4.3);
    mesh.userData.control = "showerup";
    C.add(mesh);
    clickParts.push(mesh);
  }
  function boundsOf(vertices) {
    const lo2 = [Infinity, Infinity, Infinity], hi2 = [-Infinity, -Infinity, -Infinity];
    for (let j = 0; j < vertices.length; j++) {
      const v = vertices[j] / 1e3, k = j % 3;
      lo2[k] = Math.min(lo2[k], v);
      hi2[k] = Math.max(hi2[k], v);
    }
    return { lo: lo2, hi: hi2 };
  }
  function hingedMesh(width, height, depth, mat2, x, y, z, parent, id2) {
    const p2 = new yt(new un(width, height, depth), mat2);
    p2.position.set(x, y, z);
    p2.castShadow = p2.receiveShadow = true;
    p2.userData.control = id2;
    parent.add(p2);
    clickParts.push(p2);
    return p2;
  }
  for (const [id2, rec] of sceneControls) {
    if (!rec.bounds.length || id2 === "living-tv" || id2 === "living-soundbar") continue;
    if (id2 === "droogrek") {
      rec.amount = 0;
      rec.motion = "rack";
      rec.pivot = new N(0.112, 1.56, -2.7);
      continue;
    }
    if (id2 === "oven-door") {
      rec.amount = 0;
      rec.motion = "oven";
      rec.pivot = new N(2.22, 0.907, -8.85);
      continue;
    }
    if (id2.startsWith("closet-") || id2.startsWith("cabinet-")) {
      rec.amount = 0;
      rec.motion = id2.startsWith("closet-") ? "hinge" : "slide";
      rec.pivot = new N(3.518, 0, id2.endsWith("links") ? -1.07 : -2.109);
      continue;
    }
    const { lo: lo2, hi: hi2 } = boundsOf(rec.bounds), cx = (lo2[0] + hi2[0]) / 2, cz = (lo2[2] + hi2[2]) / 2;
    if (id2.startsWith("air-")) {
      registerEffect(id2, _[rec.level], cx, lo2[1] + 0.045, lo2[2] - 0.035);
      continue;
    }
    if (id2 === "showerdown") {
      registerEffect(id2, _[0], cx, lo2[1] - 0.02, cz, true);
      continue;
    }
    const alongX = hi2[0] - lo2[0] > hi2[2] - lo2[2], axis = alongX ? 0 : 2, hasHandle = rec.handles.length > 0;
    let low = true;
    if (hasHandle) {
      const hh2 = boundsOf(rec.handles[0]);
      low = (hh2.lo[axis] + hh2.hi[axis]) / 2 > (lo2[axis] + hi2[axis]) / 2;
    }
    if (id2 === "kitchendoor" || id2 === "upperwindow") low = false;
    const pivot = new N(alongX ? low ? lo2[0] + 0.012 : hi2[0] - 0.012 : cx, 0, alongX ? cz : low ? lo2[2] + 0.012 : hi2[2] - 0.012);
    const group = new Ut();
    group.position.copy(pivot);
    _[rec.level].add(group);
    rec.hinge = group;
    rec.angle = (alongX ? low ? 1 : -1 : low ? -1 : 1) * (id2 === "upperwindow" ? 0.49 : 1.4);
    for (const mesh of rec.meshes) {
      group.add(mesh);
      mesh.position.sub(pivot);
      if (!id2.startsWith("glass-") && id2 !== "upperwindow" && !T.includes(mesh)) T.push(mesh);
    }
    const glazed = id2 === "upperwindow" || ["door-0-9", "door-0-20", "door-0-37", "door-1-4"].includes(id2);
    if (glazed) {
      const glassMat = d.kozijn, ww = hi2[0] - lo2[0], hh2 = hi2[1] - lo2[1], dd2 = hi2[2] - lo2[2];
      for (const y of [lo2[1] + 0.012, hi2[1] - 0.012]) hingedMesh(alongX ? ww : 0.034, 0.024, alongX ? 0.034 : dd2, glassMat, cx - pivot.x, y, cz - pivot.z, group, id2);
      for (const side of [-1, 1]) hingedMesh(alongX ? 0.022 : 0.033, hh2, alongX ? 0.033 : 0.022, glassMat, cx - pivot.x + (alongX ? side * (ww - 0.019) / 2 : 0), lo2[1] + hh2 / 2, cz - pivot.z + (alongX ? 0 : side * (dd2 - 0.019) / 2), group, id2);
    }
    if(id2.startsWith("glass-")){const ww=hi2[0]-lo2[0],hh2=hi2[1]-lo2[1],dd2=hi2[2]-lo2[2];rec.angle=alongX?.29:-.29; for(const side of [-1,1]) hingedMesh(alongX?.037:.04,hh2,alongX?.04:.037,d.kozijn||d.muur,cx-pivot.x+(alongX?side*ww/2:0),lo2[1]+hh2/2,cz-pivot.z+(alongX?0:side*dd2/2),group,id2);hingedMesh(.035,.18,.045,d.messing,cx-pivot.x+(alongX?ww/2-.04:-.045),1.31,cz-pivot.z+(alongX?.045:dd2/2-.04),group,id2)}
    if (id2 === "upperwindow") hingedMesh(0.018, 0.075, 0.037, d.messing, lo2[0] + 0.043 - pivot.x, 1.63, cz - 0.028 - pivot.z, group, id2);
  }
  registerEffect("showerup", C, 0.54, 2.08, -4.31, true);
  function visibleInScene(mesh) {
    for (let p2 = mesh; p2; p2 = p2.parent) if (!p2.visible) return false;
    return true;
  }
  function toggleControl(id2) {
    const rec = sceneControls.get(id2), fx = effectGroups.find((e2) => e2.id === id2);
    if (id2 === "bed-fan") {
      bedroomFan.on = !bedroomFan.on;
      return bedroomFan.on ? "Plafondventilator aan" : "Plafondventilator uit";
    }
    if (id2 === "living-tv" || id2 === "living-soundbar") {
      rec.on = !rec.on;
      for (const mesh of rec.meshes) if (mesh.userData.screen || id2 === "living-soundbar" && mesh.material === d.zwart) {
        if (!mesh.userData.uniqueEffect) {
          mesh.material = mesh.material.clone();
          mesh.userData.uniqueEffect = true;
        }
        mesh.material.emissive.set(rec.on ? id2 === "living-tv" ? "#4a6d83" : "#0e151a" : "#000");
      }
      return (id2 === "living-tv" ? "Tv" : "Bose-soundbar") + (rec.on ? " aan" : " uit");
    }
    if (rec?.motion) {
      rec.on = !rec.on;
      if (rec.on && rec.motion === "slide") {
        const other = sceneControls.get(id2 === "cabinet-0" ? "cabinet-1" : "cabinet-0");
        if (other) other.on = false;
      }
      if (id2 === "droogrek") return rec.on ? "Droogrek uitgeklapt" : "Droogrek ingeklapt";
      return (id2 === "oven-door" ? "Oven" : "Kastdeur") + (rec.on ? " open" : " dicht");
    }
    if (rec?.hinge) {
      rec.on = !rec.on;
      rec.hinge.rotation.y = rec.on ? rec.angle : 0;
      rec.hinge.updateMatrixWorld(true);
      return id2 === "upperwindow" ? rec.on ? "Raam open" : "Raam dicht" : rec.on ? "Deur open" : "Deur dicht";
    }
    if (fx) {
      fx.group.visible = !fx.group.visible;
      return id2.startsWith("air") ? fx.group.visible ? "Airco aan \xB7 koele lucht" : "Airco uit" : fx.group.visible ? "Douche aan" : "Douche uit";
    }
  }
  function stepEffects(time) {
    let active = false;
    if (bedroomFan.on && visibleInScene(fanRoot)) {
      fanRotor.rotation.y = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : time * 3.1;
      active = true;
    }
    for (const [id2, rec] of sceneControls) {
      if (!rec.motion) continue;
      const goal = +rec.on, delta = goal - rec.amount;
      if (Math.abs(delta) < 2e-4 && rec.amount === goal) continue;
      rec.amount = Math.abs(delta) < 0.012 ? goal : rec.amount + delta * 0.22;
      active = true;
      for (const mesh of rec.meshes) {
        if (rec.motion === "slide") mesh.position.set((id2.endsWith("-0") ? 0.766 : -0.766) * rec.amount, 0, (id2.endsWith("-0") ? 0.023 : 0.011) * rec.amount);
        else {
          const origin = mesh.parent.userData.origin || (rec.motion === "rack" ? new N(0, 0, 0) : null);
          if (!origin) continue;
          if (rec.motion === "oven" || rec.motion === "rack") {
            const a3 = (rec.motion === "rack" ? -Math.PI / 2 : 1.4) * rec.amount, p3 = rec.pivot.clone().sub(origin);
            mesh.rotation.z = a3;
            mesh.position.set(p3.x - (p3.x * Math.cos(a3) - p3.y * Math.sin(a3)), p3.y - (p3.x * Math.sin(a3) + p3.y * Math.cos(a3)), 0);
            continue;
          }
          const a2 = (id2.endsWith("links") ? 1 : -1) * 1.31 * rec.amount, p2 = rec.pivot.clone().sub(origin);
          mesh.rotation.y = a2;
          mesh.position.set(p2.x - (p2.x * Math.cos(a2) + p2.z * Math.sin(a2)), 0, p2.z - (-p2.x * Math.sin(a2) + p2.z * Math.cos(a2)));
        }
      }
    }
    for (const { group, water } of effectGroups) {
      if (!visibleInScene(group)) continue;
      active = true;
      for (const mesh of group.children) {
        const i2 = mesh.userData.i, t2 = (time * (water ? 1.38 : 0.66) + i2 * 0.173) % 1;
        if (water) {
          const angle = i2 * 2.39996, r2 = 0.133 * Math.sqrt((i2 + 0.5) / 34);
          mesh.position.set(Math.sin(angle) * (r2 + t2 * 0.035), -0.06 - t2 * 1.83, Math.cos(angle) * (r2 + t2 * 0.035));
        } else {
          mesh.position.set((i2 % 9 - 4) * 0.08 + Math.sin(t2 * 5 + i2) * 0.037, -t2 * 0.54 + Math.sin(t2 * 5 + i2) * 0.045, -t2 * 0.92);
          mesh.scale.setScalar(Math.sin(Math.PI * t2) * 0.75 + 0.25);
        }
      }
    }
    return active;
  }
  function I(v, x, w, L) {
    fanRoot.visible = !v.now.bedroom && (w || L >= 2.4);
    office.visible = !v.now.office;
    const compactDoor = !v.openKitchen && !v.now.dining && !v.now.kitchen;
    for (const obj of office.children) {
      if (!obj.userData.wallFinish) continue;
      const height = obj.geometry.parameters.height, bottom = obj.userData.baseY - height / 2, visibleHeight = w ? height : Math.max(0, Math.min(height, L - bottom));
      obj.scale.y = visibleHeight / height;
      obj.position.y = bottom + visibleHeight / 2;
      obj.visible = visibleHeight > 0;
    }
    C.visible = v.bathUp, R(v, w, L), _.forEach((U, D) => U.visible = D === x || D === 3 && w), _[3].position.y = -[0, 2.77, 5.83][x], p.forEach((U) => U.visible = w), F_.forEach((U, D) => d[U].color.set(D === 1 && v.colors[D] === "#71272f" ? "#4f1729" : v.colors[D])), d.bordeaux.color.set(v.colors[1] === "#4f1729" ? "#71272f" : v.colors[1]), Object.entries(planPaint).forEach(([paint, [room, color]]) => {
      d[paint].color.copy(d.muur.color);
      if (!v.now[room]) d[paint].color.set(color);
    }), v.now.living && d.bordeaux.color.set("#ede9df");
    for (const { mesh: U, feature: D } of u) U.visible = D === "storage" || D === "oldBath" ? !v.bathUp : D.startsWith("design-") ? !v.now[D.slice(7)] : D === "lintel" ? (w || L >= 2.3) && !!v.openKitchen : D === "soffit" ? w && !!v.openKitchen : D === "compact-original" ? !v.openKitchen && !compactDoor : D === "compact-door" ? compactDoor : D === "original" ? !v.openKitchen : D === "opening" ? !!v.openKitchen : D.startsWith("pui") ? !!v.partition : D === (v.tile || "ruit"), (D === "pui1" || D === "pui2") && (U.position.x = (D === "pui1" ? -1 : 1) * 0.824 * (v.slide || 0) / 100);
    for (const [U, D] of Object.entries(ps)) d[U] && d[U].color.set(v.accents?.[U] || D);
    C.userData.tile.color.set(v.accents?.["badkamer klei"] || ps["badkamer klei"]), d["kantoor kaneel"] && !v.now.office && !v.accents?.["kantoor kaneel"] && d["kantoor kaneel"].color.set("#eee5dc"), v.carpet && d["tapijt kiezel"].color.set(v.carpet);
    for (const [U, D] of Object.entries(v.objects)) if (D.from && !f[U]) {
      const H = f[D.from];
      if (!H) continue;
      const k = new Ut();
      for (const q of H.children) {
        const G = new yt(q.geometry, q.userData.baseMaterial || q.material);
        G.userData.parts=q.userData.parts;G.userData.part=q.userData.part;G.castShadow = G.receiveShadow = true, k.add(G);
      }
      k.userData = { ...H.userData, l: D.level, origin: H.userData.origin.clone(), added: true }, k.name = U, f[U] = k, _[D.level].add(k);
    }
    for (const [U, D] of Object.entries(f)) D.userData.added && !v.objects[U] && (D.removeFromParent(), delete f[U]);
    for (const U of m) {
      U.userData.original || (U.userData.original = U.material, U.material = U.material.clone()), U.material.color.copy(U.userData.original.color);
      const wallKey = U.userData.paint, currentRoom = wallKey?.includes(":bed_") || wallKey?.includes(":headboard") ? "bedroom" : wallKey?.includes(":office") ? "office" : wallKey?.includes(":tv") ? "living" : wallKey?.includes(":wc") ? "wc" : "";
      const override = wallKey && !(currentRoom && v.now[currentRoom] || th.every((room) => v.now[room])) && wallHEX(v.wallPaint?.[wallKey]?.hex);
      const paintData = v.wallPaint?.[wallKey], width = coveragePercent(paintData?.width), height = coveragePercent(paintData?.height);
      if (override && width === 100 && height === 100) U.material.color.set(override);
      const D = U.geometry.attributes.position;
      U.userData.originalPoints ??= D.array.slice();
      for (let H = 1; H < D.array.length; H += 3) D.array[H] = w ? U.userData.originalPoints[H] : Math.min(L, U.userData.originalPoints[H]);
      D.needsUpdate = true;U.geometry.computeBoundingBox();U.geometry.computeBoundingSphere();
      if (wallKey) updatePaintOverlay(U, D.array, paintExtents.get(wallKey), override, width, height, w ? "full" : L);
    }
    for (const [U, D] of Object.entries(f)) {
      const H = D.userData.code, k = !!v.now[nh(H, D.userData.l, U)], q = k ? {} : v.objects[U] || {};
      D.userData.current = k, D.userData.removedByPlan = v.openKitchen && (U === "0-hoge" || q.from === "0-hoge" && D.userData.l === 0 || U === "0-buffetkast" && q.x == null && q.z == null), D.visible = !q.hidden && !D.userData.removedByPlan && (!k || !D.userData.added && ["hoge", "waskast"].includes(H));
      for (const $ of D.children) q.tint ? ($.userData.baseMaterial || ($.userData.baseMaterial = $.material, $.material = $.material.clone()), $.material.color.set(q.tint)) : $.userData.baseMaterial && ($.material.dispose(), $.material = $.userData.baseMaterial, delete $.userData.baseMaterial);
      D.position.set(q.x ?? D.userData.origin.x, 0, q.z ?? D.userData.origin.z), D.rotation.y = (q.r || 0) * Math.PI / 180;
      const G = q.size || 1, te = q.height ? q.height / 100 / D.userData.dim.y : G;
      D.scale.set(G, te, G), D.position.y = D.userData.bottom * (1 - te);
    }
    S.visible = !!v.art, A !== v.art && (A = v.art, S.material.map?.dispose(), A ? (S.material.map = new Ic().load(A), S.material.map.colorSpace = Ct) : S.material.map = null, S.material.needsUpdate = true);
  }
  return { sceneControls,items: f, layers: _, plans: t.plans, apply: I, obstacles: T, clickParts, shopParts, paintParts, visibleInScene, toggleControl, stepEffects };
}
const Cn = N, fr = [[-0.59, -11.28], [7.98, -11.3], [9.41, -9.84], [9.39, 0.01], [-0.56, 0.12]];
function k_() {
  const i = new Ut(), e = new Rc(fr.map(([r, s]) => new pe(r, -s))), t = new yt(new ba(e, { depth: 0.22, bevelEnabled: false }), new xn({ color: "#585656" }));
  t.rotation.x = -Math.PI / 2, t.position.y = -0.32, t.receiveShadow = true, i.add(t);
  function n(r, s, o, a, l, c) {
    const h = new yt(new un(o, l, a), new xn({ color: c }));
    return h.position.set(r, l / 2 - 0.1, s), h.castShadow = h.receiveShadow = true, i.add(h), h;
  }
  for (let r = 0; r < 3; r++) {
    const [s, o] = fr[r], [a, l] = fr[r + 1];
    n((s + a) / 2, (o + l) / 2, Math.hypot(a - s, l - o), 0.12, 0.44, "#c9c8bf").rotation.y = -Math.atan2(l - o, a - s);
  }
  for (const [r, s, o, a, l] of [[3.9, -9.9, 0.45, 1, 0.95], [7.95, -4.55, 1.25, 0.4, 0.9], [5.7, -0.28, 1.05, 0.46, 0.88], [1.24, -3.04, 0.83, 0.8, 0.28], [0.22, -3.05, 0.78, 0.8, 0.3], [2.55, -4.86, 0.8, 1, 0.41], [2.86, -6, 1.04, 0.88, 0.36], [3.64, -4.72, 0.18, 0.18, 0.35]]) n(r, s, o, a, l, "#8e8d86"), n(r, s, o + 0.06, a + 0.06, 0.075, "#e1e4df").position.y = l - 0.08;
  return i;
}
async function z_(i, e, t) {
  const n = document.createElement("canvas"), r = n.getContext("webgl2", { antialias: true, alpha: true, preserveDrawingBuffer: true }), s = r ? new f_({ canvas: n, context: r, alpha: true, antialias: true, preserveDrawingBuffer: true }) : m_();
  r || (document.querySelector("#address small").textContent = "Blijdorp \xB7 lichte 3D-weergave"), s.setPixelRatio(Math.min(1.7, devicePixelRatio)), s.localClippingEnabled = true, s.shadowMap.enabled = true, s.shadowMap.type = ec;
  const o = s.domElement;
  i.append(o);
  const a = new Lu(), l = new tn(36, 1, 0.025, 400), c = new __(l, o);
  c.maxPolarAngle = Math.PI * 0.48, c.minDistance = 2, c.maxDistance = 115;
  const h = new wf(16773081, 2.1);
  h.position.set(13, 17, 1), h.target.position.set(4, 0, -5), h.castShadow = true, Object.assign(h.shadow.camera, { left: -10, right: 10, bottom: -10, top: 10, near: 0.1, far: 45 }), h.shadow.mapSize.set(2048, 2048), h.shadow.normalBias = 0.018, h.shadow.bias = -15e-5, h.shadow.radius = 4, a.add(h, h.target, new Ef(16775935, 16113612, 1.9));
  const u = new yt(new qn(60, 60), new vf({ opacity: 0.16 }));
  u.rotation.x = -Math.PI / 2, u.position.y = -0.35, u.receiveShadow = true, a.add(u);
  const d = p_(a), f = await O_(a), g = walkingFigure(), _ = k_();
  a.add(g, _);
  let m = false, p = false, T = false, E = false, S = 0, C = 0, R = 1.24, A = false, I = true, v = null, x, w, L = 0, U = 0, D = 0;
  let stair = null;
  const H = {}, k = new Cn(), q = new xl(), G = new Dn(new Cn(0, 1, 0), 0), te = document.querySelector("#map"), $ = te.getContext("2d"), ae = () => I = true;
  c.addEventListener("change", ae), Uc.onLoad = ae;
  function we() {
    const { clientWidth: B, clientHeight: O } = i;
    l.aspect = B / O, l.updateProjectionMatrix(), s.setSize(B, O, false), ae();
  }
  we(), new ResizeObserver(() => {
    we(), A || fe();
  }).observe(i);
  function fe() {
    if (A) {
      Xe(x), l.fov = 76, l.updateProjectionMatrix();
      return;
    }
    if (T) {
      l.fov = 36, l.updateProjectionMatrix(), c.target.set(4.4, -7.75, -5.7), l.position.copy(c.target).addScaledVector(new Cn(0.53, 0.15, -0.83).normalize(), Math.max(35, 25 / l.aspect)), c.update(), ae();
      return;
    }
    const B = new Cn(4.55, -0.15, S === 1 ? -2.05 : p ? -2.46 : -5.22);
    E && (B.y = -2.6);
    const O = (E ? 1.26 : 1) * Math.max(S === 1 ? 16.8 : p ? 15 : 25.5, (S === 1 ? 21 : p ? 18 : 25.5) / l.aspect), X = C === 1 ? new Cn(0, 1, 1e-4) : new Cn(-0.41, E ? 0.46 : 1, 0.56);
    l.fov = 36, l.updateProjectionMatrix(), c.target.copy(B), l.position.copy(B).addScaledVector(X.normalize(), O), c.update(), ae();
  }
  function Xe(B) {
    sim?.leave(false); x = B;
    stair = null;
    const [, O, X, j, se, ne] = B;
    k.set(X, 1.57, j), L = Math.atan2(se - X, j - ne), U = O === 18 ? -0.42 : O === 39 ? -0.28 : -0.15, C === 3 && S === 0 && O === 5 && (k.set(5.15, 1.57, -6.63), L = 0.24), sim?.settle(),ae();
  }
  let sim; function qe(B, O, X, j) {
    const se = nn(B), ne = O === 2 && X === 0 && !!se.stack, le = !!se.street && O === 2 && X === 0 && !!r, Oe = T !== le || S !== O || C !== X || !x || E !== ne;
    T = le, E = ne, S = O, C = X, A = X >= 2, p = O === 2 && !!se.terrace && !ne, m = O === 0 && !!se.openKitchen, f.apply(se, O, A, E ? 3 : C === 1 ? 0.37 : R), f.layers[2].visible = O === 2 && !!se.terrace, _.visible = O === 2, d.views.visible = !!r && A && O < 2 && se.photos !== false, d.views.position.y = O === 1 ? -2.25 : 0, d.art.visible = false, d.facade.visible = T, d.views.visible && (f.layers[3].visible = false);
    for (let Ne = 0; Ne < 2; Ne++) f.layers[Ne].position.y = E ? Ne === 0 ? -5.83 : -3.06 : 0, E && (f.layers[Ne].visible = true);
    u.position.y = T ? -16.23 : E ? -6.02 : -0.35, g.visible = X === 3, u.visible = !A, c.enabled = !A, c.enableRotate = C === 0, a.background = A ? new Je("#c3dfec") : null, a.fog = A ? new va(14279910, 0.012) : null, Oe && (a.updateMatrixWorld(true), Xe(j), l.fov = A ? 76 : 36, l.updateProjectionMatrix(), fe()), ae();
    sim?.sync(Oe);
  }
  function ee() {
    $.clearRect(0, 0, 240, 270), $.save(), $.translate(26, 248), $.scale(19, 19), $.strokeStyle = "#5e716b", $.fillStyle = "#efece3", $.lineWidth = 0.09;
    const B = S === 2 ? [fr] : f.plans[S];
    for (const O of B) {
      $.beginPath();
      for (const [X, j] of O) $.lineTo(X / (S === 2 ? 1 : 100), j / (S === 2 ? 1 : 100));
      $.closePath(), $.fill(), $.stroke();
    }
    m && $.fillRect(2.78, -10.22, 0.55, 2.4), $.translate(k.x, k.z), $.rotate(L), $.beginPath(), $.moveTo(0, 0), $.lineTo(-1, -1.7), $.lineTo(1, -1.7), $.fillStyle = "#25876e66", $.fill(), $.beginPath(), $.arc(0, 0, 0.32, 0, Math.PI * 2), $.fillStyle = "#115643", $.fill(), $.restore();
  }
  const re = (B, O) => S === 2 ? B > -0.32 && B < 9.18 && O > -11 && O < -0.15 && B - O < 18.94 : m && B > 2.78 && B < 3.33 && O < -7.82 && O > -10.22 || f.plans[S].some((X) => {
    let j = false;
    for (let se = 0, ne = X.length - 1; se < X.length; ne = se++) {
      const [le, Oe] = X[se], [Ne, b] = X[ne];
      Oe > O * 100 != b > O * 100 && B * 100 < (Ne - le) * (O * 100 - Oe) / (b - Oe) + le && (j = !j);
    }
    return j;
  });
  te.onclick = (B) => {
    const O = te.getBoundingClientRect(), X = ((B.clientX - O.left) * 240 / O.width - 26) / 19, j = ((B.clientY - O.top) * 270 / O.height - 248) / 19;
    re(X, j) && sim.free(X,j) && (sim.leave(false),stair = null, k.set(X, 1.57, j), f.layers[1 - S]?.position.setY(0), f.layers[1 - S] && (f.layers[1 - S].visible = false), ae());
  };
  function ye(B) {
    const O = o.getBoundingClientRect();
    return q.setFromCamera(new pe((B.clientX - O.left) / O.width * 2 - 1, 1 - (B.clientY - O.top) / O.height * 2), l), q.ray.intersectPlane(G, new Cn());
  }
  let shopPointer = null;
  o.addEventListener("pointerdown", (B) => {
    if (B.button !== 0 || v) return;
    shopPointer = { id: B.pointerId, x: B.clientX, y: B.clientY };
    const O = ye(B), X = E||sim.measuring()||sim.picking() ? null : q.intersectObjects(Object.values(f.items).filter((j) => j.visible && !j.userData.current && j.userData.l === S && j.parent.visible), true)[0]?.object.parent;
    !A && !X || (c.enabled = false, o.setPointerCapture(B.pointerId), v = { x: B.clientX, y: B.clientY, p: O, hit: X, id: B.pointerId, angle: L, pitch: U });
  }, true), o.onpointermove = (B) => {
    if (v?.id !== B.pointerId) return;
    const O = B.clientX - v.x, X = B.clientY - v.y;
    if (A) L = v.angle - O * 6e-3, U = ea.clamp(v.pitch - X * 6e-3, -1.32, 1.32);
    else if (v.hit && v.p) {
      const j = ye(B);
      if (j && Math.hypot(O, X) > 4) {
        const se = v.hit, ne = se.position.clone().add(j).sub(v.p);
        re(ne.x, ne.z) && (se.position.copy(ne), v.p = j, v.moved = true);
      }
    }
    ae();
  }, o.onpointercancel = (B) => {
    if (shopPointer?.id === B.pointerId) shopPointer = null;
    if (v?.id === B.pointerId) {
      v = null;
      c.enabled = !A;
    }
  };
  o.onpointerup = (B) => {
    const tap = shopPointer;
    shopPointer = null;
    if(tap?.id===B.pointerId&&!v?.moved&&Math.hypot(B.clientX-tap.x,B.clientY-tap.y)<=7){
      ye(B)
      if(sim.tap(q)){v=null;c.enabled=!A;return}
    }
    if (!A && tap?.id === B.pointerId && !v?.moved && Math.hypot(B.clientX - tap.x, B.clientY - tap.y) <= 7) {
      ye(B);
      const item = q.intersectObjects([.../* @__PURE__ */ new Set([...f.clickParts, ...f.shopParts, ...f.paintParts, ...f.obstacles])].filter(f.visibleInScene), false)[0]?.object;
      if (item?.userData.shop && !v?.hit) {
        v = null;
        c.enabled = true;
        showFurnitureShop(item.userData.shop);
        return;
      }
      if (item?.userData.paint && !item.userData.control) {
        v = null;
        c.enabled = true;
        sim.inspect({object:item});
        return;
      }
    }
    if (v?.id !== B.pointerId) return;
    const { hit: O, moved: X, x: downX, y: downY } = v;
    v = null;
    c.enabled = !A;
    if (!A) {
      if (O) {
        if (X) t(O);
        e(O.name);
      }
      return;
    }
    if (Math.hypot(B.clientX - downX, B.clientY - downY) > 7) return;
    ye(B);
    q.far = 6.4;
    const candidates = [.../* @__PURE__ */ new Set([...f.clickParts, ...f.shopParts, ...f.paintParts, ...f.obstacles])].filter(f.visibleInScene);
    const hit = q.intersectObjects(candidates, false)[0]?.object;
    q.far = Infinity;
    if (hit?.userData.shop) {
      showFurnitureShop(hit.userData.shop);
      return;
    }
    const id2 = hit?.userData.control;
    if (id2 === "pui") {
      vt(() => {
        Y.slide = (Y.slide || 0) > 60 ? 0 : 100;
      });
      Wn(Y.slide ? "Schuifpui open" : "Schuifpui dicht");
    } else if (id2) {
      const label = f.toggleControl(id2);
      if (label) {
        ae();
        Wn(label);
      }
    } else if (hit?.userData.paint) showWallPaint(hit);
  }, window.addEventListener("keydown", (B) => {
    if (!A || document.querySelector("dialog[open]") || B.target.matches('input:not([type=checkbox]):not([type=range]),select')||B.target.matches('input[type=range]')&&B.key.startsWith('Arrow')) return;
    const O = B.key.toLowerCase();
    O.startsWith("arrow") && B.preventDefault(), H[O] = true;
  }), window.addEventListener("keyup", (B) => H[B.key.toLowerCase()] = false), window.addEventListener("blur", () => Object.keys(H).forEach((B) => H[B] = false));
  for (const B of document.querySelectorAll("[data-key]")) B.onpointerdown = (O) => {
    B.setPointerCapture(O.pointerId), H[B.dataset.key] = true;
  }, B.onlostpointercapture = () => H[B.dataset.key] = false;
  const De = new xl();
  function be(B, O) {
    De.set(k, B), De.far = O;
    const X = f.obstacles.filter(f.visibleInScene);
    if (O > 1) for (const j of Object.values(f.items)) j.visible && j.parent.visible && X.push(...j.children);
    return De.intersectObjects(X, false)[0]?.distance ?? O;
  }
  function stairStep(direction, dt2) {
    if (S > 1) return false;
    const band = k.z > -2.37 && k.z < -1.47;
    if (!stair && band && (S === 0 && k.x > 0.36 && k.x < 0.61 && direction.x > 0.16 || S === 1 && k.x > 1.92 && k.x < 2.26 && direction.x < -0.16)) {
      stair = { from: S };
      k.x = S === 0 ? 0.535 : 2.035;
    }
    if (!stair) return false;
    const from = stair.from;
    if (Math.abs(direction.x) < 0.09) return true;
    const min = 0.51, max = 2.06, delta = 2.77;
    k.x = Math.max(min, Math.min(max, k.x + direction.x * dt2 * 1.35));
    k.z += (-1.91 - k.z) * Math.min(1, dt2 * 5);
    const progress = (k.x - min) / (max - min);
    k.y = sim.eyeHeight() + progress * delta - from * delta;
    f.layers[1 - from].position.y = from ? -delta : delta;
    f.layers[1 - from].visible = true;
    if (from === 0 && k.x >= max || from === 1 && k.x <= min) {
      const yaw = L, pitch = U, upper = from === 0;
      stair = null;
      Se = upper ? 1 : 0;
      et = upper ? 1 : 7;
      Lt = "";
      Ht();
      k.set(upper ? 2.12 : 0.45, sim.eyeHeight(), -1.91);
      L = yaw;
      U = pitch;
    } else if (from === 0 && k.x <= min || from === 1 && k.x >= max) {
      f.layers[1 - from].position.y = 0;
      f.layers[1 - from].visible = false;
      stair = null;
      k.set(from ? 2.14 : 0.46, 1.57, -1.91);
    }
    return true;
  }
  function Ze(B) {
    const O = (ne, le) => +!!(H[ne] || H[le]), X = O("arrowright") - O("arrowleft");
    X && (L += X * B * 1.65, ae());
    const j = O("w", "arrowup") - O("s", "arrowdown"), se = O("d") - O("a");
    if (j || se) {
      const ne = new Cn(Math.sin(L) * j + Math.cos(L) * se, 0, -Math.cos(L) * j + Math.sin(L) * se).normalize(), le = k.clone().addScaledVector(ne, B * 1.75);
      if (sim.resting()) {sim.leave();return}
      if (stairStep(ne, B)) {
        D += B * 8;
        ae();
        return;
      }
      const stairApproach = S === 0 && le.x > 0.28 && le.x < 0.61 && le.z > -2.37 && le.z < -1.42;
      sim.walk(le,ne,stairApproach) && (D+=B*8), ae();
    } else D && (D = 0, ae());
  }
  sim=installSimulation({home:f,scene:a,views:d.views,renderer:s,gpu:!!r,sun:h,eye:k,camera:l,canvas:o,inside:re,redraw:ae,keys:H,ray:q,person:g,
    get yaw(){return L},get floor(){return S},get walk(){return A},get stairs(){return stair},get cut(){return A?3:C===1?.37:R},
    cancelDrag(){v=null;shopPointer=null;c.enabled=!A},turn(y,pitch){L=y;U=pitch},refresh:()=>{I=true}
  })
  let it = 0;
  function P(B) {
    const O = Math.min(0.06, (B - it) / 1e3);
    sim.tick(O,B);if (it = B, A && !document.querySelector("dialog[open]") && Ze(O), C===3&&g.animate(O,D!==0,stair,sim.pose(),sim.height())&&(I=true), f.stepEffects(B / 1e3) && (I = true), I) {
      if (A) {
        g.visible=false;
        l.position.copy(k)
        if(C===3&&sim.resting()){
          const pose=sim.pose(),dir=new N(-Math.sin(L),0,Math.cos(L))
          const dist=Math.min(2.4,Math.max(.04,be(dir,2.5)-.12))
          g.position.set(k.x,0,k.z);g.rotation.y=-pose.yaw
          g.visible=dist>.52;l.position.addScaledVector(dir,dist);l.position.y+=dist*.49
        }else if(C===3){
          g.position.set(k.x, k.y - sim.eyeHeight(), k.z);g.rotation.y = -L;
          const X = new Cn(-Math.sin(L), 0, Math.cos(L)), j = Math.max(0.04, be(X, 2.25) - 0.2);
          g.visible = j > 0.6, l.position.addScaledVector(X, j), l.position.y += j * 0.23;
        }
        l.rotation.order = "YXZ", l.rotation.set(U - (C === 3 ? sim.resting()?.48:.24 : 0), -L, 0), ee();
      }
      w?.update(), s.render(a, l), I = false;
    }
    requestAnimationFrame(P);
  }
  return requestAnimationFrame(P), { sim, gpu: !!r, home: f, apply: qe, visit: Xe, reset: fe, inside: re, select(B) {
    w && (a.remove(w), w.dispose(), w = null), B && f.items[B]?.visible && f.visibleInScene(f.items[B]) && (w = new Rf(f.items[B], 1542250), a.add(w)), ae();
  }, zoom(B) {
    A ? (l.fov = ea.clamp(l.fov * B, 38, 100), l.updateProjectionMatrix()) : (l.position.sub(c.target).multiplyScalar(B).add(c.target), c.update()), ae();
  }, cut() {
    R = R === 1.24 ? 3 : R === 3 ? 0.52 : 1.24;
  }, save() {
    s.render(a, l);
    const B = document.createElement("a");
    B.download = "Statenweg.png", B.href = o.toDataURL(), B.click();
  } };
}
const Be = (i) => document.querySelector(i), _n = [[["Woonkamer", 5, 4.35, -6.8, 6.51, -4.28], ["Eethoek", 9, 3.61, -7.88, 5.84, -9.42], ["Keuken", 1, 2.12, -7.53, 0.76, -9.68], ["Slaapkamer", 3, 4.69, -2.64, 6.56, -0.8], ["Hal", 27, 2.34, -2.33, 2.97, -4.31], ["Badkamer", 18, 0.51, -3.57, 1.54, -4.49], ["Hobbykamer", 25, 0.6, -1.25, 3.15, -0.59], ["Trap", 26, 0.44, -1.91, 2.12, -1.91], ["Schuifpui", 8, 5.47, -4.98, 5.92, -8.35], ["Keukenwand", 14, 6.56, -8.07, 2.43, -8.97], ["Relaxhoek", 5, 6.92, -7.59, 8.41, -8.61]], [["Kantoor", 23, 4.2, -3.09, 6.33, -0.81], ["Overloop", 22, 2.42, -1.98, 0.58, -0.91], ["Berging", 39, 2.37, -3.43, 1.08, -4.6], ["Toilet", 22, 3.52, -3.42, 3.4, -4.8], ["Logeerbed", 23, 4.22, -2.03, 7.06, -2.54]], [["Dakterras", 30, 6, -3.54, 7.93, -1.49], ["Uitzicht", 29, 2.15, -3.9, 5.95, -1.3], ["Daklichten", 28, 5.3, -2.2, 1, -5]]], H_ = ["3D-model", "Bovenaan", "Rondlopen", "Volgen"], V_ = ["Ruimtes", "Stijl", "Meubels", "Plan", "Ramen", "Beleven", "Bouwen"], Ra = () => ({ layout: 6, colors: [...ur[bs]], objects: {}, terrace: true, partition: true, openKitchen: false, slide: 40, tile: "ruit" });
let Y = Ra(), Se = 0, ot = 0, bt = 0, et = 0, Lt = "", Jl, zi = [], ms = [], ht;
const Ts = () => innerWidth <= 850, Yn = (i) => document.body.classList.toggle("collapsed", i);
Yn(Ts());
const Xc = (i) => "./media/" + String(i).padStart(2, "0") + ".webp", or = (i) => '<img loading="lazy" alt="" src="' + Xc(i) + '">', Ie = (i, e, t = "") => {
  const n = document.createElement("button");
  return n.innerHTML = i, n.onclick = e, n.className = t, n;
};
function Wn(i, e = 3200) {
  clearTimeout(Jl), Be("#status").hidden = false, Be("#status").textContent = i, Jl = setTimeout(() => Be("#status").hidden = true, e);
}
function St() {
  zi.push(structuredClone(Y)), zi.length > 35 && zi.shift(), ms = [];
}
function vt(i) {
  St(), i(), Ht();
}
function $l(i, e) {
  i.length && (e.push(Y), Y = i.pop(), Ht());
}
function G_() {
  try {
    localStorage.setItem("sw115.draft", JSON.stringify(Y));
  } catch {
    Wn("Opslag vol. Download het ontwerp via \u2630.");
  }
}
function pn() {
  ht.apply(Y, Se, ot, _n[Se][et]), ht.select(Lt), Be("#undo").disabled = !zi.length, Be("#redo").disabled = !ms.length, G_();
}
function W_(i) {
  ot = i, Lt = "", Ht(), i >= 2 ? (ht.visit(_n[Se][et]), Wn("WASD of pijltjes om te lopen \xB7 tik op een deur, raam, airco of douche")) : Wn(i ? "Sleep meubels \xB7 scroll om in te zoomen" : "Sleep om te draaien \xB7 sleep een meubel om het te verplaatsen");
}
function cn(i) {
  (bt === 4||bt===2) && (bt = 0), et = i, ot = ot < 2 ? 2 : ot, Lt = "", Ht(), ht.visit(_n[Se][i]), Ts() && Yn(true);
}
function X_() {
  const i = Be("#compare");
  if (i.hidden = Se === 2, Se === 2) return;
  const e = ot >= 2, t = e ? [vn[Se][et]] : th, n = Y.current || {}, r = e ? oa(et) : "Hele woning";
  i.replaceChildren();
  const s = document.createElement("span");
  s.textContent = r, i.append(s);
  for (const o of [true, false]) {
    const a = t.every((c) => !!n[c] === o), l = Ie(o ? "Nu" : "Plan", () => vt(() => {
      Y.current = { ...n };
      for (const c of t) Y.current[c] = o;
      Lt = "", o && bt !== 0 && (bt = 0);
    }), a ? "active" : "");
    l.setAttribute("role", "radio"), l.setAttribute("aria-checked", String(a)), i.append(l);
  }
}
function oa(i) {
  return vn[Se]?.[i] === "bath" && nn(Y).bathUp ? Se ? "Badkamer boven" : "Toilet beneden" : _n[Se][i][0];
}
function aa(i) {
  Se = i, bt = 0, cn(i ? 2 : 5);
}
function jc(i) {
  const e = document.createElement("label");
  e.textContent = "Badkamer naar boven";
  const t = document.createElement("input");
  t.type = "checkbox", t.checked = nn(Y).bathUp, t.onchange = () => vt(() => {
    Y.bathUp = t.checked, Y.current = { ...Y.current, bath: false };
  }), e.append(t), i.append(e);
  const n = document.createElement("div");
  n.className = "palette", n.append(Ie("Bekijk beneden", () => aa(0)), Ie("Bekijk boven", () => aa(1))), i.append(n), i.insertAdjacentHTML("beforeend", "<small>De berging naast de wc wordt een badkamer met inloopdouche. Beneden blijven het toilet, de wastafel en de spiegel staan. Afvoer, ventilatie en draagkracht zijn nog niet onderzocht.</small>");
}
function Ht(){
  if(Be("#inspectPart"))Be("main").append(Be("#inspectPart"))
  const panel=Be("aside article"),prev=panel.scrollTop,key=[Se,bt,Lt].join("/")
  if(Lt&&(!ht.home.items[Lt]&&!Y.objects[Lt]||ht.home.items[Lt]&&ht.home.items[Lt].userData.l!==Se))Lt=""
  renderStudio()
  ht.sim.panel(panel)
  panel.scrollTop=key===panel.dataset.key?prev:0
  panel.dataset.key=key
}
function renderStudio() {
  X_(), Yc(), pn(), Be("select").selectedIndex = Se, document.body.classList.toggle("walk", ot >= 2), document.body.classList.toggle("window-mode", bt === 4), Be("#cut").hidden = ot !== 0 || Se === 2, Be("#modes").replaceChildren(...H_.map((r, s) => Ie(r, () => W_(s), s === ot ? "active" : ""))), Be("#tabs").replaceChildren(...V_.map((r, s) => Ie(r, () => {
    if(s===4&&Se!==2){br();return} bt=s; if(s!==2)Lt="";Ht();
  }, bt === s ? "active" : "")));
  const i = Se === 0 ? [0, 8, 2, 6, 1, 10] : Se === 1 ? [0, 4, 1, 2] : [0, 1, 2], e = (r) => {
    if (Y.current?.[vn[Se]?.[r]]) return or(_n[Se][r][1]);
    const s = Se === 0 ? { 0: "woonkamer", 1: "eettafel", 10: "relax", 2: Y.tile || "ruit", 3: "slaapkamer", 4: "schoenenbank", 6: "hobbykamer", 8: "schuifpui", 9: nn(Y).openKitchen ? "open-keuken" : "keukenwand" }[r] : Se === 1 ? { 0: "kantoor", 4: "logeerbed" }[r] : r === 0 && Y.terrace ? "terras" : null;
    return s ? '<img alt="" src="' + Er(s) + '">' : or(_n[Se][r][1]);
  };
  Be("#tray").replaceChildren(...i.map((r) => Ie(e(r) + oa(r), () => cn(r), ot >= 2 && et === r ? "active" : "")), Ie(or(Se === 1 ? 39 : Se === 2 ? 30 : 38) + (Se === 2 ? "Luchtfoto" : "Plattegrond"), () => Se === 2 ? ls() : zt(38 + Se)), Ie(or(2) + "Alle foto\u2019s", () => zt(0)));
  const t = Be("article");
  t.replaceChildren();
  const n = (r) => t.insertAdjacentHTML("beforeend", r);
  if(bt>=5)return; if (Se === 2 && bt===0 && (n("<h3>Hoofddak \xB7 schets</h3><p>De dakvorm volgt 3D BAG. De posities van koepels en afvoeren zijn geschat. De terrasgrens en toegang zijn onbekend.</p>"), t.append(Ie("Bekijk luchtfoto en contouren", ls, "field")), t.append(Ie(Y.terrace ? "Terrasidee verbergen" : "Toon terrasidee", () => {
    vt(() => Y.terrace = !Y.terrace), ht.reset();
  }, "field primary")), ot === 0 && t.append(Ie(Y.stack ? "Alleen dak" : "Toon verdiepingen onder het dak", () => vt(() => {
    Y.street = false, Y.stack = !Y.stack;
  }), "field")), Y.stack && ot === 0 && n("<p>Alleen de eigen woonlagen zijn weergegeven. Het aangrenzende appartement op de vierde verdieping ontbreekt in deze doorsnede.</p>"), Y.terrace && t.append(Ie("Bekijk de loungehoek", () => cn(0), "field")), Y.terrace && n("<p>Loungehoek met lichtsnoer, groen, buitenkleed en eettafel voor zes onder de parasol. De vlonder kan dakobjecten overlappen.</p>")), bt === 4) j_(t);
  else if (bt === 3) {if(Se===0)q_(t);else if(Se===1){jc(t);t.append(Ie("Naar het woonplan beneden",()=>{Se=0;cn(0)},"field"))}else t.append(Ie("Terras en dak bekijken",()=>{bt=0;Ht()},"field"))}
  else if (bt === 0) Se !== 2 && (ot >= 2 && vn[Se][et] === "bath" && jc(t), ot < 2 && n("<small>Nu / Plan vergelijkt de hele woning. Kies een kamer om alleen daar te wisselen.</small>"), ot >= 2 && Y.current?.[vn[Se][et]] && n("<p>Nu toont de bestaande indeling zonder losse ontwerpmeubels. De foto\u2019s en plattegronden tonen de verkoopsituatie.</p>"), t.append(Ie("Sfeerbeelden en voorbeelden", () => Ki(Se === 1 ? 6 : 0), "field primary")), t.append(Ie("Gordijnen en rolluiken", () => br(), "field")), Se === 0 && t.append(Ie("Verbouwplan en tegels", () => {
    bt = 3, Ht();
  }, "field"))), Se === 2 && (t.append(Ie(Y.street ? "Naar de dakweergave" : "Bekijk straatgevel", () => Y.street ? As(2) : Ca(), "field")), Y.street && n("<p>De straatfoto is op de drie zichtbare geveldelen geprojecteerd. De achterzijde is niet gefotografeerd.</p>")), n("<h3>" + ["Derde verdieping", "Vierde verdieping", "Dak"][Se] + "</h3>"), _n[Se].forEach(([r, s], o) => t.append(Ie(e(o) + "<span>" + oa(o) + "</span>\u203A", () => cn(o), "item " + (ot >= 2 && o === et ? "active" : "")))), n("<p>Tik op een ruimte voor het 3D-beeld. De miniaturen combineren verkoopfoto\u2019s en ontwerpbeelden.</p>"), t.append(Ie("Foto\u2019s en tekeningen \xB7 44", () => zt(0), "field")), Se !== 2 && (t.append(Ie("Dak en luchtfoto", ls, "field"), Ie("Straatfoto", () => zt(2), "field"), Ie("Bekijk uitzichtfoto\u2019s", () => zt(16), "field")), ht.gpu && t.append(Ie(Y.photos === false ? "Gebruik verkoopfoto\u2019s buiten" : "Gebruik 3D-buurt buiten", () => vt(() => Y.photos = Y.photos === false), "field")), n("<small>Fotodecor uit de verkoopserie. De kijkhoeken zijn bij benadering.</small>"));
  else if (bt === 1) {
    n('<h3>Roest &amp; linnen</h3><p>Roomwit en terracotta in de hal, roze klei in de slaapkamer en kaneel bij het logeerbed.</p><div id="lookbook"></div>');
    for (const [s, o, a, l] of [["Hal", 0, 4, "schoenenbank"], ["Slaapkamer", 0, 3, "slaapkamer"], ["Logeerbed", 1, 4, "logeerbed"]]) Be("#lookbook").append(Ie('<img alt="" src="' + Er(l) + '">' + s, () => {
      Se = o, Y.street = false, cn(a);
    }));
    n('<h3>Kleurenpaletten</h3><div class="palette"></div>');
    for (const [s, o] of Object.entries(ur)) Be(".palette").append(Ie("<span>" + o.map((a) => '<i style="background:' + a + '"></i>').join("") + "</span>" + s, () => vt(() => {
      Y.colors = [...o], s === bs && (delete Y.accents, delete Y.carpet);
    }), o.join() === Y.colors.join() ? "active" : ""));
    n("<h3>Materialen</h3>"), N_.forEach((s, o) => {
      n("<label>" + s + '<input type="color" value="' + Y.colors[o] + '"></label>');
      const a = t.lastChild.lastChild;
      a.onfocus = () => St(), a.oninput = () => {
        Y.colors[o] = a.value, pn();
      }, a.onchange = Ht;
    }), n("<h3>Wanden en textiel</h3>");
    for (const [s, o] of Object.entries(Wc)) {
      n("<label>" + o + '<input type="color" aria-label="' + o + '"></label>');
      const a = t.lastChild.lastChild;
      a.value = Y.accents?.[s] || ps[s], a.onfocus = St, a.oninput = () => {
        Y.accents ??= {}, Y.accents[s] = a.value, pn();
      };
    }
    n('<label>Tapijt kantoor<input aria-label="Tapijt kantoor" type="color" value="' + (Y.carpet || ps["tapijt kiezel"]) + '"></label>');
    const r = t.lastChild.lastChild;
    r.onfocus = St, r.oninput = () => {
      Y.carpet = r.value, pn();
    }, n('<h3>Eigen kunst \xB7 boven de tv</h3><input id="art" type="file" accept="image/*">'), Be("#art").onchange = async (s) => {
      const o = s.target.files[0];
      if (o) try {
        const a = await createImageBitmap(o), l = document.createElement("canvas");
        l.width = 888, l.height = 600;
        const c = Math.max(888 / a.width, 600 / a.height);
        l.getContext("2d").drawImage(a, (888 - a.width * c) / 2, (600 - a.height * c) / 2, a.width * c, a.height * c), a.close(), vt(() => Y.art = l.toDataURL("image/jpeg", 0.84)), Wn("Kunst toegevoegd boven de tv");
      } catch {
        Wn("Deze afbeelding kan niet worden geopend");
      }
    }, Y.art && (n('<img style="width:100%" alt="Je kunstwerk" src="' + Y.art + '">'), t.append(Ie("Verwijder kunst", () => vt(() => delete Y.art))));
  } else {
    const r = Object.entries(ht.home.items).filter(([, o]) => o.userData.l === Se && o.parent.visible && !o.userData.current && !o.userData.removedByPlan);
    if (Se !== 2 || Y.terrace) {
      const o = Object.entries(ht.home.items).filter(([, l]) => !l.userData.added), a = o.filter(([, l], c) => o.findIndex(([, h]) => h.userData.code === l.userData.code) === c);
      n('<h3>Meubel toevoegen</h3><div class="inline"><select aria-label="Catalogus">' + a.map(([l, c]) => '<option value="' + l + '">' + as[c.userData.code] + "</option>").join("") + "</select></div>"), t.lastChild.append(Ie("+", () => {
        const l = Be("article select").value, c = "extra-" + Array.from(crypto.getRandomValues(new Uint32Array(4)), (d) => d.toString(16)).join("-"), [, , h, u] = _n[Se][et];
        Lt = c, vt(() => Y.objects[c] = { from: l, level: Se, x: h, z: u }), Wn("Toegevoegd \xB7 sleep het meubel naar de juiste plek");
      }));
    }
    if (Lt && r.some(([key])=>key===Lt)) {
      const o = Lt, a = ht.home.items[o], l = Y.objects[o] || {}, c = (_) => Object.assign(Y.objects[o] ??= {}, _);
      n("<h3>" + as[a.userData.code] + "</h3>");
      const h = a.userData.dim.y * 100;
      n('<label>Hoogte in cm<input type="number" aria-label="Hoogte in cm" min="1" max="250" value="' + Math.round(l.height || h * (l.size || 1)) + '"></label><small>Modelmaat \xB7 hele selectie inclusief accessoires. Pas de hoogte apart aan zonder breedte of diepte te wijzigen.</small>');
      const d = t.querySelector("input[type=number]");
      d.onchange = () => vt(() => c({ height: Math.min(250, Math.max(1, Math.round(Number(d.value) || h))) }));
      const f = document.createElement("div");
      f.className = "inline", t.append(f), f.append(Ie(l.hidden ? "Tonen" : "Verbergen", () => vt(() => c({ hidden: !l.hidden }))), Ie(a.userData.added ? "Verwijder" : "Herstel", () => vt(() => {
        delete Y.objects[o], Lt = "";
      }))), n('<label>Eigen kleur<input aria-label="Eigen kleur" type="color" value="' + (l.tint || "#ac7952") + '"></label>');
      const g = t.lastChild.lastChild;
      g.onfocus = St, g.oninput = () => {
        c({ tint: g.value }), pn();
      };
      for (const [_, m, p, T, E, S] of [["Draai \xB0", "r", -180, 180, 5, l.r || 0], ["Schaal %", "size", 50, 160, 1, (l.size || 1) * 100], ["X (cm)", "x", 0, 940, 1, a.position.x * 100], ["Y (cm)", "z", -1130, 0, 1, a.position.z * 100]]) {
        n("<label>" + _ + '<input aria-label="' + _ + '" type="range" min="' + p + '" max="' + T + '" step="' + E + '" value="' + S + '"><output>' + Math.round(S) + "</output></label>");
        const C = t.lastChild.querySelector("input");
        C.onpointerdown = St, C.onkeydown = (R) => {
          R.repeat || St();
        }, C.oninput = () => {
          C.nextSibling.value = C.value, c({ [m]: Number(C.value) / (m === "r" ? 1 : 100) }), m === "size" && (delete Y.objects[o].height, d.value = Math.round(h * C.value / 100)), pn();
        };
      }
    }
    n("<h3>Inrichting \xB7 " + r.length + "</h3><p>Klik rechts op een meubel in het model voor acties. Op je telefoon houd je het even ingedrukt.</p>");
    const s = {};
    for (const [o, a] of r) {
      const l = a.userData.code, c = s[l] = (s[l] || 0) + 1;
      t.append(Ie("<span>" + as[l] + (c > 1 ? " " + c : "") + "</span>" + (Y.objects[o]?.hidden ? "Verborgen" : "\u203A"), () => qc(o), "item " + (o === Lt ? "active" : "")));t.lastChild.dataset.furniture=o;
    }
  }
}
function qc(i) {
  Lt = i, bt = 2, Ht(), Be("article").scrollTop = 0, Yn(false);
}
const Er = (i) => "./ontwerp/" + i + ".webp";
function Ki(i, e = false) {
  const t = nn(Y).openKitchen, n = [["woonkamer", "Woonkamer", "referentie-wand"], ["ruit", "Dambord & staand", "referentie-ruit"], ["spikkel", "Terrazzo & vierkant", "referentie-spikkel"], ["schuifpui", "Glazen schuifpui"], t ? ["open-keuken", "Keukenopening"] : ["keukenwand", "Keukenwand"], ["hobbykamer", "Hobbykamer"], ["kantoor", "Duobureau"], ["logeerbed", "Tweepersoonsbed \xB7 140 \xD7 200 cm"], ["schoenenbank", "Schoenenbank"], ["eettafel", "Eiken eettafel"], ["relax", "Relaxhoek"], ["terras", "Dakterras"], ["slaapkamer", "Slaapkamer"]], [r, s, o] = n[i];
  ws(s + " \xB7 " + (e ? "jouw voorbeeld" : "ontwerpbeeld"));
  const a = document.createElement("img");
  a.src = Er(e ? o : r), a.className = "large", a.alt = s;
  const l = document.createElement("div");
  l.id = "strip", n.forEach(([h, u], d) => l.append(Ie('<img alt="" src="' + Er(h) + '">' + u, () => Ki(d), i === d ? "active" : "")));
  const c = document.createElement("div");
  c.id = "options", o && c.append(Ie(e ? "Bekijk ontwerp" : "Jouw voorbeeld", () => Ki(i, !e), "field")), c.append(Ie("Open in 3D", () => {
    In.close(), Se = i === 11 ? 2 : [6, 7].includes(i) ? 1 : 0, bt = Se === 0 ? 3 : 0, St(), Y.current = { ...Y.current };
    for (const h of [["living"], ["kitchen"], ["kitchen"], ["living", "dining"], ["kitchen", "dining"], ["craft"], ["office"], ["office"], ["hall"], ["dining"], ["dining"], [], ["bedroom"]][i]) Y.current[h] = false;
    (i === 1 || i === 2) && (Y.tile = r), i === 3 && (Y.partition = true, Y.slide = 0), i === 4 && (Y.openKitchen = t), i === 11 && (Y.terrace = true, Y.street = false), cn([0, 2, 2, 8, 9, 6, 0, 4, 4, 1, 10, 0, 3][i]);
  }, "primary")), Zt.append(a, l, c), Zt.insertAdjacentHTML("beforeend", "<small>Vaste sfeerbeelden van het voorstel. Je eigen wijzigingen zie je in het 3D-model.</small>"), l.querySelector(".active").scrollIntoView({ block: "nearest", inline: "center" });
}
function j_(i) {
  const e = Yi.find((r) => (r.level || 0) === Se && r.room === et);
  if (!e) {
    i.append(Ie("Kies een raam", () => br(), "field"));
    return;
  }
  const { name: t } = e;
  i.insertAdjacentHTML("beforeend", '<h3>Gordijnen en rolluiken</h3><div class="palette" id="windowRooms"></div>');
  for (const r of Yi) Be("#windowRooms").append(Ie(r.name, () => br(r), r === e ? "active" : ""));
  i.insertAdjacentHTML("beforeend", "<h3>" + t + "</h3>");
  function n(r, s) {
    const o = Y.shades?.[t]?.[s] || 0;
    i.insertAdjacentHTML("beforeend", "<label>" + r + '<input type="range" min="0" max="100" aria-label="' + r + ' dicht" value="' + o + '"><output>' + o + "%</output></label>");
    const a = i.lastElementChild.querySelector("input"), l = document.createElement("div");
    l.className = "palette";
    function c(u) {
      Y.shades ??= {}, Y.shades[t] ??= {}, Y.shades[t][s] = u, a.value = u, a.nextSibling.value = u + "%";
    }
    let h;
    a.onpointerdown = () => {
      cancelAnimationFrame(h), St();
    }, a.onkeydown = (u) => {
      cancelAnimationFrame(h), u.repeat || St();
    }, a.oninput = () => {
      c(+a.value), pn();
    };
    for (const u of [0, 100]) l.append(Ie(u ? "Sluiten" : "Openen", () => {
      cancelAnimationFrame(h), St();
      const d = +a.value, f = performance.now();
      function g(_) {
        if (!a.isConnected) return;
        const m = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : Math.min(1, (_ - f) / 650);
        c(Math.round(d + (u - d) * m * m * (3 - 2 * m))), pn(), m < 1 && (h = requestAnimationFrame(g));
      }
      h = requestAnimationFrame(g);
    }));
    i.append(l);
  }
  t !== "Keuken" && n("Gordijnen", "curtain"), n("Rolluiken", "blind"), i.insertAdjacentHTML("beforeend", "<p>0% is helemaal open. De plaats en kleur zijn een voorstel. Je ziet de wijzigingen bij het rondlopen en met de muren op volle hoogte.</p>"), i.append(Ie("Terug naar ruimtes", () => {
    bt = 0, Ht();
  }, "field"));
}
function br(i = Yi.find((e) => (e.level || 0) === Se && e.room === et) || Yi[Se === 1 ? 5 : 0]) {
  Se = i.level || 0, et = i.room, ot = 2, Lt = "", bt = 4, Ht(), ht.visit([i.name, 0, ...i.eye]), Yn(false), Be("article").scrollTop = 0;
}
function q_(i) {
  const e = (n) => i.insertAdjacentHTML("beforeend", n);
  i.append(Ie("Gordijnen en rolluiken", () => br(), "field")), e("<h3>Badkamer</h3>"), jc(i), e("<h3>Woonkamer en keuken</h3>"), i.append(Ie("Bekijk de bordeauxrode vakkenwand", () => cn(0), "field")), e("<p>Vier deuren, verspringende planken en de bestaande nis. De tv staat op het vaste deel van de scheidingswand.</p>");
  const t = (n, r) => {
    const s = document.createElement("label");
    s.textContent = n;
    const o = document.createElement("input");
    o.type = "checkbox", o.checked = !!nn(Y)[r], o.onchange = () => vt(() => {
      Y.current = { ...Y.current, [r === "partition" ? "living" : "kitchen"]: false }, Y[r] = o.checked;
    }), s.append(o), i.append(s);
  };
  if (e("<h3>Verbouwplan</h3>"), t("Glazen schuifpui", "partition"), nn(Y).partition) {
    e('<label>Open<input aria-label="Schuifpui openen" type="range" min="0" max="100" step="1" value="' + (Y.slide || 0) + '"><output>' + (Y.slide || 0) + "%</output></label>");
    const n = i.querySelector("input[type=range]");
    n.onpointerdown = St, n.onkeydown = (r) => {
      r.repeat || St();
    }, n.oninput = () => {
      Y.slide = Number(n.value), n.nextSibling.value = Y.slide + "%", pn(), Yc();
    }, i.append(Ie("Kijk naar de schuifpui", () => cn(8), "field"));
  }
  t("Brede keukenopening", "openKitchen"), i.append(Ie("Kijk vanuit de eetkamer", () => cn(9), "field")), nn(Y).openKitchen ? e("<p>Doorgang van 240 \xD7 230 cm, met aan beide kanten 48 cm muur en een strook erboven. De hoge keukenkasten verdwijnen. Het aanrecht blijft staan. In de tekening staat hier een schacht. Verplaatsing van leidingen en constructieve haalbaarheid zijn niet onderzocht.</p>") : e("<p>De wand tussen eetkamer en keuken blijft dicht. De hoge keukenkasten blijven staan. Aan de raamzijde staat een vintage teakhouten buffetkast (ca. 90 \xD7 35 \xD7 155 cm).</p>"), e('<h3>Keukentegels</h3><div class="palette" id="tiles"></div>');
  for (const [n, r] of [["ruit", "Dambord \xB7 staand"], ["spikkel", "Terrazzo \xB7 vierkant"]]) Be("#tiles").append(Ie('<img alt="" src="' + Er("referentie-" + n) + '">' + r, () => {
    vt(() => {
      Y.current = { ...Y.current, kitchen: false }, Y.tile = n;
    }), cn(2);
  }, (Y.tile || "ruit") === n ? "active" : ""));
  i.append(Ie("Vergelijk met je foto\u2019s", () => Ki(Y.tile === "spikkel" ? 2 : 1, true), "field")), e("<h3>Airconditioning</h3><p>In de woonkamer, slaapkamer en het kantoor. De posities en hoogtes zijn geschat aan de hand van de foto\u2019s.</p>"), i.append(Ie("Bekijk de gevel", Ca, "field"));
}
function Ca() {
  if (!ht.gpu) {
    zt(2);
    return;
  }
  Se = 2, et = 0, ot = 0, bt = 0, Lt = "", Y.stack = false, Y.street = true, Ht(), ht.reset(), Ts() && Yn(true);
}
function Yc() {
  const i = Be("#quick");
  i.replaceChildren();
  const e = (t, n) => i.append(Ie(t, n));
  if (Se < 2 && ot >= 2 && Y.current?.[vn[Se][et]]) {
    e("Verkoopbeeld", () => zt(_n[Se][et][1])), e("Hele woning in plan", () => vt(() => Y.current = {})), i.hidden = false;
    return;
  }
  if (Se < 2 && ot >= 2 && vn[Se][et] === "bath") {
    e(Se ? "Bekijk beneden" : "Bekijk boven", () => aa(1 - Se)), e(nn(Y).bathUp ? "Badkamer terug" : "Badkamer boven", () => vt(() => {
      Y.bathUp = !nn(Y).bathUp;
    })), i.hidden = false;
    return;
  }
  if (Se === 0 && ot >= 2 && (et === 8 || et === 9 || et === 1) ? (e(Y.partition ? Y.slide > 49 ? "Pui sluiten" : "Pui openen" : "Pui plaatsen", () => {
    if (St(), !Y.partition) {
      Y.partition = true, Y.slide = 0, Ht();
      return;
    }
    const t = Y.slide || 0, n = t > 49 ? 0 : 100, r = performance.now(), s = (o) => {
      const a = Math.min(1, (o - r) / 550);
      Y.slide = Math.round(t + (n - t) * a * a * (3 - 2 * a)), ht.apply(Y, Se, ot, _n[Se][et]), a < 1 ? requestAnimationFrame(s) : Ht();
    };
    i.querySelector("button").disabled = true, requestAnimationFrame(s);
  }), e(nn(Y).openKitchen ? "Keuken sluiten" : "Keuken openen", () => vt(() => {
    Y.openKitchen = !nn(Y).openKitchen, Y.current = { ...Y.current, kitchen: false };
  }))) : Se === 0 && ot >= 2 && et === 2 ? (e("Dambord", () => vt(() => Y.tile = "ruit")), e("Terrazzo", () => vt(() => Y.tile = "spikkel"))) : Se === 0 && ot >= 2 && et === 0 ? e("Naar schuifpui", () => {
    Y.partition || (St(), Y.partition = true), cn(8);
  }) : Se === 2 && ot === 0 && e(Y.street ? "Naar het dak" : "Straatgevel", () => Y.street ? As(2) : Ca()), Se === 2 && Y.terrace && !Y.street && e("Sfeerbeeld terras", () => Ki(11)), Se < 2) {
    const t = Se === 1 ? [6, 6, 6, 6, 7][et] : [0, 9, Y.tile === "spikkel" ? 2 : 1, 12, 8, 8, 5, 8, 3, 4, 10][et];
    ot === 2 && Yi.some((n) => (n.level || 0) === Se && n.room === et) && et !== 1 && et !== 2 && e("Ramen", () => br()), e("Sfeerbeelden", () => Ki(t ?? 0));
  }
  i.hidden = !i.children.length;
}
const In = Be("dialog"), Zt = Be("#body");
function ws(i) {
  Be("h2").textContent = i, Zt.replaceChildren(), In.open || In.showModal();
}
let ri = 0;
function zt(i) {
  ri = (44 + i) % 44, ws("Statenweg 115-A  \xB7  " + (ri + 1) + " / 44"), Zt.innerHTML = '<img id="hero" alt="Verkoopbeeld"><div id="strip"></div><div id="options"></div>', Be("#hero").src = Xc(ri);
  for (let e = 0; e < 44; e++) Be("#strip").append(Ie(or(e), () => zt(e), e === ri ? "active" : ""));
  Be("#strip .active").scrollIntoView({ block: "nearest", inline: "center" }), Be("#options").append(Ie("\u2190 Vorige", () => zt(ri - 1)), Ie("Plattegronden", () => zt(38)), Ie("Luchtfoto", ls), Ie("Volgende \u2192", () => zt(ri + 1))), Zt.insertAdjacentHTML("beforeend", "<small>Voorberg Makelaars \xB7 beelden 7 en 11 zijn sfeerimpressies \xB7 39\u201342 plattegronden \xB7 43\u201344 ruimtelijke tekeningen</small>");
}
function ls() {
  ws("Dak boven Statenweg 115-A"), Zt.innerHTML = '<div class="roof"><canvas width="800" height="800"></canvas><div><h3>PDOK \xB7 luchtfoto 2025</h3><p>De schuine straathoek ligt rechtsboven, zoals op de plattegrond. Het dak loopt door boven aangrenzende ruimten.</p><div id="layers"></div><p>De lijnen zijn indicatief. Het perspectief van de luchtfoto is handmatig gecorrigeerd bij de gevelhoek. De BAG-contour geeft het pand aan en bepaalt geen eigendomsgrens.</p><p>De tekening toont een berging en een overloop met stippellijnen. De twee vaste daktrappen uit Blender zijn niet bevestigd en daarom weggelaten.</p></div></div>';
  const i = Be(".roof canvas"), e = i.getContext("2d"), t = new Image(), n = [["BAG-pand", "#ffe193", [fr], true], ["Vierde verdieping", "#57e8e1", ht.home.plans[1].map((s) => s.map(([o, a]) => [o / 100, a / 100])), true], ["Terrasidee uit Blender", "#ff8052", [[[0, -4.92], [9.41, -4.92], [9.41, 0], [0, 0]]], false]];
  function r() {
    e.drawImage(t, 0, 0);
    for (const [, s, o, a] of n) if (a) for (const l of o) {
      e.beginPath();
      for (const [c, h] of l) e.lineTo(30 + c * 50, 675 + h * 50);
      e.closePath(), e.fillStyle = s + "29", e.strokeStyle = s, e.lineWidth = 4, e.fill(), e.stroke();
    }
  }
  for (const s of n) {
    const o = document.createElement("label");
    o.innerHTML = '<span style="border-left:8px solid ' + s[1] + ';padding-left:8px">' + s[0] + '</span><input type="checkbox">', o.lastChild.checked = s[3], o.lastChild.onchange = (a) => {
      s[3] = a.target.checked, r();
    }, Be("#layers").append(o);
  }
  t.onload = r, t.src = "./dak.jpg", Be("#layers").parentNode.append(Ie("Dakfoto\u2019s", () => zt(28), "field"), Ie("Plan vierde verdieping", () => zt(39), "field"), Ie("Bekijk dak in 3D", () => {
    In.close(), As(2), Yn(false);
  }, "primary field"));
}
function gs(i = false) {
  ws("Mijn ontwerpen");
  const e = JSON.parse(localStorage.getItem("sw115.saved") || "[]");
  Zt.innerHTML = '<p>Ontwerpen blijven in deze browser. Download een kopie om die op een ander apparaat te openen.</p><input type="text" maxlength="60" placeholder="Naam van ontwerp">', Zt.append(Ie("Bewaar kopie", () => {
    const t = Zt.querySelector("input").value.trim() || "Ontwerp " + (e.length + 1);
    try {
      localStorage.setItem("sw115.saved", JSON.stringify([{ name: t, state: Y }, ...e])), gs(), Wn("Bewaard");
    } catch {
      alert("Opslag vol. Download een kopie.");
    }
  }, "primary"), Ie("Download JSON", () => {
    const t = document.createElement("a");
    t.href = URL.createObjectURL(new Blob([JSON.stringify(Y)], { type: "application/json" })), t.download = "Statenweg-ontwerp.json", t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e3);
  }), Ie("Begin opnieuw", () => {
    vt(() => Y = Ra()), In.close();
  })), Zt.insertAdjacentHTML("beforeend", '<h3>Ontwerp importeren</h3><input type="file" accept=".json"><h3>Bewaard</h3>'), Zt.querySelector("[type=file]").onchange = async (t) => {
    try {
      const n = JSON.parse(await t.target.files[0].text());
      if (!Array.isArray(n.colors) || n.colors.length !== 7 || !n.colors.every((r) => typeof r == "string" && /^#[a-f0-9]{6}$/i.test(r)) || !n.objects || typeof n.objects != "object" || n.art && !(typeof n.art == "string" && /^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(n.art)) || n.accents !== void 0 && (!n.accents || typeof n.accents != "object" || Array.isArray(n.accents) || Object.entries(n.accents).some(([r, s]) => !Object.hasOwn(Wc, r) || typeof s != "string" || !/^#[a-f0-9]{6}$/i.test(s))) || n.tile !== void 0 && !["ruit", "spikkel"].includes(n.tile) || n.carpet !== void 0 && !/^#[a-f0-9]{6}$/i.test(n.carpet) || n.slide !== void 0 && (!Number.isFinite(n.slide) || n.slide < 0 || n.slide > 100)) throw Error();
      for (const [r, s] of Object.entries(n.objects)) {
        if (r === "0-boekenkast" || s?.from === "0-boekenkast") {
          delete n.objects[r];
          continue;
        }
        const o = /^extra-[a-f0-9-]+$/.test(r);
        if (!s || typeof s != "object" || (o ? !Object.hasOwn(ht.home.items, s.from) || ht.home.items[s.from].userData.added || ![0, 1, 2].includes(s.level) : !Object.hasOwn(ht.home.items, r) || "from" in s)) throw Error();
        for (const [a, l] of Object.entries(s)) if (!(a === "from" || a === "level") && !(a === "tint" && typeof l == "string" && /^#[a-f0-9]{6}$/i.test(l)) && !(a === "hidden" && typeof l == "boolean") && !(a === "height" && Number.isFinite(l) && l > 0 && l <= 250) && (!["x", "z", "r", "size"].includes(a) || !Number.isFinite(l) || Math.abs(l) > 180)) throw Error();
      }
      if(n.structures&&!validWalls(n.structures))throw Error("wand");vt(() => Y = n), In.close();
    } catch {
      alert("Ongeldig ontwerpbestand");
    }
  }, e.forEach(({ name: t, state: n }, r) => {
    const s = document.createElement("div");
    s.className = "row";
    const o = Ie("", () => {
      vt(() => Y = structuredClone(n)), In.close();
    }, "item");
    o.textContent = t, s.append(o, Ie("Verwijder", () => {
      e.splice(r, 1), localStorage.setItem("sw115.saved", JSON.stringify(e)), gs();
    })), Zt.append(s);
  }), i && Zt.querySelector("input").focus();
}
function As(i) {
  Y.street = false, Be("#status").hidden = true, Se = i, et = 0, Lt = "", ot = ot>=2?ot:0, bt = bt>=5?bt:0, Ht(), ht.reset(), i === 2 && Wn("Dakterras \xB7 ontwerpstudie", 4500);
}
Be("#exit").onclick = () => In.close();
In.onkeydown = (i) => {
  Be("#hero") && ["ArrowLeft", "ArrowRight"].includes(i.key) && zt(ri + (i.key === "ArrowLeft" ? -1 : 1));
};
Be("#address").onclick = () => zt(0);
Be("#edit").onclick = () => {if(bt===4){bt=0;Ht()}Yn(false)};
Be("#close").onclick = () => {ht.sim.cancelEdit();if(bt===4){bt=0;Ht()}Yn(true)};
try {
  if (ht = await z_(Be("#stage"), qc, (i) => {
    St(), Object.assign(Y.objects[i.name] ??= {}, { x: i.position.x, z: i.position.z });
  }), Y = JSON.parse(localStorage.getItem("sw115.draft") || "null") || Ra(), !Y.layout) {
    St(), Y.layout = 3;
    for (const i of ["0-regalo", "0-salontafel"]) {
      const e = Y.objects[i];
      if (e) for (const t of ["x", "z", "r"]) delete e[t];
    }
  }
  if (Y.tile || (Y.colors[1] === "#ab5839" && (Y.colors[1] = "#71272f"), Object.assign(Y, { tile: "ruit", partition: true, openKitchen: false, slide: 40 })), Y.layout < 4) {
    St(), Y.layout = 4, Y.terrace = true, Y.colors[2] === "#913f27" && (Y.colors[2] = ur.Statenweg[2]);
    for (const [i, e] of Object.entries(Y.objects)) if (/^(1-(logeerbed|werkstoel1|werkstoel2|bureau)|0-(leesfauteuil|eettafel|domaso-\d))$/.test(i)) for (const t of ["r", "x", "z"]) delete e[t];
  }
  Y.layout < 5 && (St(), Y.layout = 5, Y.openKitchen = false), Y.layout < 6 && (Y.colors.join() === ur.Statenweg.join() && (Y.colors = [...ur[bs]]), Y.layout = 6), Y.layout < 8 && (() => {
    const bed = Y.objects["1-logeerbed"];
    if (bed) {
      delete bed.r;
      delete bed.x;
      delete bed.z;
    }
    Y.layout = 8;
    G_();
  })(), Y.layout < 9 && (() => {
    if (Y.colors[2] === "#e1d3bf") Y.colors[2] = "#ad5d47";
    Y.layout = 9;
    G_();
  })(), Be("select").onchange = (i) => As(i.target.selectedIndex), Be("#undo").onclick = () => $l(zi, ms), Be("#redo").onclick = () => $l(ms, zi), Be("#save").onclick = () => gs(true), Be("#files").onclick = () => gs(), Be("#home").onclick = () => ht.reset(), Be("#snap").onclick = () => ht.save(), Be("#cut").onclick = () => {
    ht.cut(), pn();
  }, Be("#plus").onclick = () => ht.zoom(0.85), Be("#minus").onclick = () => ht.zoom(1 / 0.85), Ht(), Be("#status").hidden = true;
} catch (i) {
  console.error(i), Be("#status").textContent = "3D laden mislukt. Controleer WebGL 2 en herlaad de pagina. De foto\u2019s openen via het adres.";
}
