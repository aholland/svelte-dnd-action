function E(e) {
  return e.ownerDocument.defaultView || window;
}
function Pe(e, t, n) {
  return { win: e, id: e.setTimeout(t, n) };
}
function _e(e) {
  e && e.win.clearTimeout(e.id);
}
function M(e) {
  return JSON.stringify(e, null, 2);
}
function Fe(e) {
  if (!e)
    throw new Error("cannot get depth of a falsy node");
  return Ft(e, 0);
}
function Ft(e, t = 0) {
  return e.parentElement ? Ft(e.parentElement, t + 1) : t - 1;
}
function ln(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length)
    return !1;
  for (const n in e)
    if (!{}.hasOwnProperty.call(t, n) || t[n] !== e[n])
      return !1;
  return !0;
}
function dn(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
const un = "finalize", fn = "consider";
function pe(e, t, n) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(un, {
      detail: { items: t, info: n }
    })
  );
}
function te(e, t, n) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(fn, {
      detail: { items: t, info: n }
    })
  );
}
const We = "draggedEntered", xe = "draggedLeft", He = "draggedOverIndex", ft = "draggedLeftDocument", $e = {
  LEFT_FOR_ANOTHER: "leftForAnother",
  OUTSIDE_OF_ANY: "outsideOfAny"
};
function gn(e, t, n) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(We, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function hn(e, t, n) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(xe, {
      detail: { draggedEl: t, type: $e.LEFT_FOR_ANOTHER, theOtherDz: n }
    })
  );
}
function pn(e, t) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(xe, {
      detail: { draggedEl: t, type: $e.OUTSIDE_OF_ANY }
    })
  );
}
function mn(e, t, n) {
  e.dispatchEvent(
    new (E(e)).CustomEvent(He, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function Dn(e) {
  const t = E(e);
  t.dispatchEvent(
    new t.CustomEvent(ft, {
      detail: { draggedEl: e }
    })
  );
}
const P = {
  DRAG_STARTED: "dragStarted",
  DRAGGED_ENTERED: We,
  DRAGGED_ENTERED_ANOTHER: "dragEnteredAnother",
  DRAGGED_OVER_INDEX: He,
  DRAGGED_LEFT: xe,
  DRAGGED_LEFT_ALL: "draggedLeftAll",
  DROPPED_INTO_ZONE: "droppedIntoZone",
  DROPPED_INTO_ANOTHER: "droppedIntoAnother",
  DROPPED_OUTSIDE_OF_ANY: "droppedOutsideOfAny",
  DRAG_STOPPED: "dragStopped"
}, F = {
  POINTER: "pointer",
  KEYBOARD: "keyboard"
}, tt = {
  space: [" "],
  enter: ["Enter"],
  space_or_enter: [" ", "Enter"]
}, gt = "space_or_enter", En = {
  space: "space-bar",
  enter: "enter",
  space_or_enter: "space-bar or enter"
}, Oe = "isDndShadowItem", me = "data-is-dnd-shadow-item-internal", yn = "data-is-dnd-shadow-item-hint", bn = "id:dnd-shadow-placeholder-0000", Tn = "dnd-action-dragged-el", nt = "dndShadowBackupId";
let A = "id", ze = 0;
function $t() {
  ze++;
}
function zt() {
  if (ze === 0)
    throw new Error("Bug! trying to decrement when there are no dropzones");
  ze--;
}
function wr(e) {
  if (ze > 0)
    throw new Error("can only override the id key before initialising any dndzone");
  if (typeof e != "string")
    throw new Error("item id key has to be a string");
  f(() => ["overriding item id key name", e]), A = e;
}
function vr(e) {
  return e[nt] ? e[nt] : e[A];
}
const Ve = typeof window > "u";
let f = () => {
};
function Ar(e) {
  e ? f = (t, n = console.debug) => {
    const r = t();
    Array.isArray(r) ? n(...r) : n(r);
  } : f = () => {
  };
}
function rt(e, t = !0) {
  let n;
  const r = t ? An(e) : e.getBoundingClientRect(), o = E(e).getComputedStyle(e), s = o.transform;
  if (s) {
    let c, a, l, d;
    if (s.startsWith("matrix3d("))
      n = s.slice(9, -1).split(/, /), c = +n[0], a = +n[5], l = +n[12], d = +n[13];
    else if (s.startsWith("matrix("))
      n = s.slice(7, -1).split(/, /), c = +n[0], a = +n[3], l = +n[4], d = +n[5];
    else
      return r;
    const h = o.transformOrigin, y = r.left - l - (1 - c) * parseFloat(h), w = r.top - d - (1 - a) * parseFloat(h.slice(h.indexOf(" ") + 1)), v = c ? r.width / c : e.offsetWidth, $ = a ? r.height / a : e.offsetHeight;
    return {
      x: y,
      y: w,
      width: v,
      height: $,
      top: w,
      right: y + v,
      bottom: w + $,
      left: y
    };
  } else
    return r;
}
function ot(e) {
  const t = rt(e), n = E(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function Gt(e) {
  const t = e.getBoundingClientRect(), n = E(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function kt(e) {
  return {
    x: (e.left + e.right) / 2,
    y: (e.top + e.bottom) / 2
  };
}
function wn(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function we(e, t) {
  return e.y <= t.bottom && e.y >= t.top && e.x >= t.left && e.x <= t.right;
}
function Bt(e) {
  return kt(Gt(e));
}
function At(e, t) {
  const n = Bt(t);
  return wn(e, n);
}
function vn(e) {
  const t = Gt(e), { documentElement: n } = e.ownerDocument;
  return t.right < 0 || t.left > n.scrollWidth || t.bottom < 0 || t.top > n.scrollHeight;
}
function An(e) {
  const t = e.getBoundingClientRect();
  let n = {
    top: t.top,
    bottom: t.bottom,
    left: t.left,
    right: t.right
  }, r = !1, o = !1, s = e.parentElement;
  for (; s && s !== e.ownerDocument.body; ) {
    const c = E(s).getComputedStyle(s), a = c.overflowY, l = c.overflowX, d = a === "scroll" || a === "auto", h = l === "scroll" || l === "auto";
    if (d || h) {
      const y = s.getBoundingClientRect();
      if (d) {
        const w = Math.max(n.top, y.top), v = Math.min(n.bottom, y.bottom);
        (w !== n.top || v !== n.bottom) && (r = !0), n.top = w, n.bottom = v;
      }
      if (h) {
        const w = Math.max(n.left, y.left), v = Math.min(n.right, y.right);
        (w !== n.left || v !== n.right) && (o = !0), n.left = w, n.right = v;
      }
    }
    s = s.parentElement;
  }
  return r || o ? {
    top: n.top,
    bottom: n.bottom,
    left: n.left,
    right: n.right,
    width: Math.max(0, n.right - n.left),
    height: Math.max(0, n.bottom - n.top)
  } : {
    top: t.top,
    bottom: t.bottom,
    left: t.left,
    right: t.right,
    width: Math.max(0, t.right - t.left),
    height: Math.max(0, t.bottom - t.top)
  };
}
let ue;
function Ke() {
  f(() => "resetting indexes cache"), ue = /* @__PURE__ */ new Map();
}
Ke();
function In(e) {
  const t = Array.from(e.children).findIndex((n) => n.getAttribute(me));
  if (t >= 0)
    return ue.has(e) || ue.set(e, /* @__PURE__ */ new Map()), ue.get(e).set(t, ot(e.children[t])), t;
}
function _n(e, t) {
  const n = ot(t);
  if (!we(e, n))
    return null;
  const r = t.children;
  if (r.length === 0)
    return { index: 0, isProximityBased: !0 };
  const o = In(t);
  for (let a = 0; a < r.length; a++) {
    const l = ot(r[a]);
    if (we(e, l)) {
      const d = ue.has(t) && ue.get(t).get(a);
      return d && !we(e, d) ? { index: o, isProximityBased: !1 } : { index: a, isProximityBased: !1 };
    }
  }
  let s = Number.MAX_VALUE, c;
  for (let a = 0; a < r.length; a++) {
    const l = At(e, r[a]);
    l < s && (s = l, c = a);
  }
  if (r.length > 0) {
    const a = r.length, d = r[a - 1].cloneNode(!1);
    d.style.visibility = "hidden", d.style.pointerEvents = "none", t.appendChild(d), At(e, d) < s && (c = a), t.removeChild(d);
  }
  return { index: c, isProximityBased: !0 };
}
const On = 200, It = 10;
let Ge, Ce;
function Rn(e, t, n = On, r, o) {
  let s, c, a = !1, l;
  const d = E(e), h = {};
  Ce = h;
  const y = Array.from(t).sort((v, $) => Fe($) - Fe(v));
  function w() {
    const v = o(), $ = r.multiScrollIfNeeded();
    if (!$ && s && l && Math.abs(l.x - v.x) < It && Math.abs(l.y - v.y) < It) {
      Ge = Pe(d, w, n);
      return;
    }
    if (vn(e)) {
      f(() => "off document"), Dn(e);
      return;
    }
    l = v;
    let N = !1;
    for (const G of y) {
      $ && Ke();
      const k = _n(v, G);
      if (k === null)
        continue;
      const { index: i } = k;
      if (N = !0, G !== s) {
        if (s && hn(s, e, G), Ce !== h) return;
        gn(G, k, e), s = G;
      } else i !== c && (mn(G, k, e), c = i);
      break;
    }
    !N && a && s ? (pn(s, e), s = void 0, c = void 0, a = !1) : a = !0, Ce === h && (Ge = Pe(d, w, n));
  }
  w();
}
function Sn() {
  f(() => "unobserving"), Ce = void 0, _e(Ge), Ge = void 0, Ke();
}
const ye = 30;
function xn() {
  let e;
  function t() {
    e = { directionObj: void 0, stepPx: 0 };
  }
  t();
  function n(s) {
    const { directionObj: c, stepPx: a } = e;
    c && (s.scrollBy(c.x * a, c.y * a), E(s).requestAnimationFrame(() => n(s)));
  }
  function r(s) {
    return ye - s;
  }
  function o(s, c) {
    if (!c)
      return !1;
    const a = Ln(s, c), l = !!e.directionObj;
    if (a === null)
      return l && t(), !1;
    let [d, h] = [!1, !1];
    return c.scrollHeight > c.clientHeight && (a.bottom < ye ? (d = !0, e.directionObj = { x: 0, y: 1 }, e.stepPx = r(a.bottom)) : a.top < ye && (d = !0, e.directionObj = { x: 0, y: -1 }, e.stepPx = r(a.top)), !l && d) || c.scrollWidth > c.clientWidth && (a.right < ye ? (h = !0, e.directionObj = { x: 1, y: 0 }, e.stepPx = r(a.right)) : a.left < ye && (h = !0, e.directionObj = { x: -1, y: 0 }, e.stepPx = r(a.left)), !l && h) ? (n(c), !0) : (t(), !1);
  }
  return {
    scrollIfNeeded: o,
    resetScrolling: t
  };
}
function Ln(e, t) {
  const n = t === t.ownerDocument.scrollingElement ? {
    top: 0,
    bottom: E(t).innerHeight,
    left: 0,
    right: E(t).innerWidth
  } : t.getBoundingClientRect();
  return we(e, n) ? {
    top: e.y - n.top,
    bottom: n.bottom - e.y,
    left: e.x - n.left,
    right: n.right - e.x
  } : null;
}
function Nn(e = [], t) {
  f(() => "creating multi-scroller");
  const n = Mn(e), r = Array.from(n).sort((a, l) => Fe(l) - Fe(a)), { scrollIfNeeded: o, resetScrolling: s } = xn();
  function c() {
    const a = t();
    if (!a || !r)
      return !1;
    const l = r.filter(
      (d) => we(a, d.getBoundingClientRect()) || d === d.ownerDocument.scrollingElement
    );
    for (let d = 0; d < l.length; d++)
      if (o(a, l[d]))
        return !0;
    return !1;
  }
  return {
    multiScrollIfNeeded: n.size > 0 ? c : () => !1,
    destroy: () => s()
  };
}
function Cn(e) {
  if (!e)
    return [];
  const t = [];
  let n = e;
  for (; n; ) {
    const { overflow: r } = E(n).getComputedStyle(n);
    r.split(" ").some((o) => o.includes("auto") || o.includes("scroll")) && t.push(n), n = n.parentElement;
  }
  return t;
}
function Mn(e) {
  const t = /* @__PURE__ */ new Set();
  for (let n of e) {
    Cn(n).forEach((o) => t.add(o));
    const { scrollingElement: r } = n.ownerDocument;
    (r.scrollHeight > r.clientHeight || r.scrollWidth > r.clientHeight) && t.add(r);
  }
  return t;
}
function Pn(e) {
  const t = e.cloneNode(!0), n = [], r = e.tagName === "SELECT", o = r ? [e] : [...e.querySelectorAll("select")];
  for (const a of o)
    n.push(a.value);
  if (o.length > 0) {
    const a = r ? [t] : [...t.querySelectorAll("select")];
    for (let l = 0; l < a.length; l++) {
      const d = a[l], h = n[l], y = d.querySelector(`option[value="${h}"`);
      y && y.setAttribute("selected", !0);
    }
  }
  const s = e.tagName === "CANVAS", c = s ? [e] : [...e.querySelectorAll("canvas")];
  if (c.length > 0) {
    const a = s ? [t] : [...t.querySelectorAll("canvas")];
    for (let l = 0; l < a.length; l++) {
      const d = c[l], h = a[l];
      h.width = d.width, h.height = d.height, d.width > 0 && d.height > 0 && h.getContext("2d").drawImage(d, 0, 0);
    }
  }
  return t;
}
const se = Object.freeze({
  // This flag exists as a workaround for issue 454 (basically a browser bug) - seems like these rect values take time to update when in grid layout. Setting it to true can cause strange behaviour in the REPL for non-grid zones, see issue 470
  USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT: "USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT"
}), Ut = {
  [se.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT]: !1
};
function Ir(e, t) {
  if (!se[e])
    throw new Error(`Can't set non existing feature flag ${e}! Supported flags: ${Object.keys(se)}`);
  Ut[e] = !!t;
}
function Yt(e) {
  if (!se[e])
    throw new Error(`Can't get non existing feature flag ${e}! Supported flags: ${Object.keys(se)}`);
  return Ut[e];
}
const Fn = 0.2;
function oe(e) {
  return `${e} ${Fn}s ease`;
}
function Zt(e) {
  const t = e.style.transitionProperty.split(",").map((n) => n.trim());
  t.includes("all") || (t.includes("width") || (e.style.transition += `, ${oe("width")}`), t.includes("height") || (e.style.transition += `, ${oe("height")}`));
}
function $n(e, t) {
  const n = e.getBoundingClientRect(), r = E(e), o = Pn(e);
  Wt(e, o), o.id = Tn, o.style.position = "fixed";
  let s = n.top, c = n.left;
  if (o.style.top = `${s}px`, o.style.left = `${c}px`, t) {
    const a = kt(n);
    s -= a.y - t.y, c -= a.x - t.x, r.setTimeout(() => {
      o.style.top = `${s}px`, o.style.left = `${c}px`;
    }, 0);
  }
  return o.style.margin = "0", o.style.boxSizing = "border-box", o.style.height = `${n.height}px`, o.style.width = `${n.width}px`, o.style.transition = `${oe("top")}, ${oe("left")}, ${oe("background-color")}, ${oe("opacity")}, ${oe("color")} `, r.setTimeout(() => Zt(o), 0), o.style.zIndex = "9999", o.style.cursor = "grabbing", o;
}
function zn(e) {
  e.style.cursor = "grab";
}
function Gn(e, t, n, r) {
  Zt(e), Wt(t, e);
  const o = t.getBoundingClientRect(), s = e.getBoundingClientRect(), c = E(e).getComputedStyle(e), a = parseFloat(c.left), l = parseFloat(c.top), d = o.width - s.width, h = o.height - s.height;
  if (d || h) {
    const y = {
      left: s.width ? (n - s.left) / s.width : 0,
      top: s.height ? (r - s.top) / s.height : 0
    };
    Yt(se.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) || (e.style.height = `${o.height}px`, e.style.width = `${o.width}px`), e.style.left = `${a - y.left * d}px`, e.style.top = `${l - y.top * h}px`;
  }
}
function Wt(e, t) {
  const n = E(e).getComputedStyle(e);
  Array.from(n).filter(
    (r) => r.startsWith("background") || r.startsWith("padding") || r.startsWith("font") || r.startsWith("text") || r.startsWith("align") || r.startsWith("justify") || r.startsWith("display") || r.startsWith("flex") || r.startsWith("border") || r === "opacity" || r === "color" || r === "list-style-type" || // copying with and height to make up for rect update timing issues in some browsers
    Yt(se.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) && (r === "width" || r === "height")
  ).forEach((r) => t.style.setProperty(r, n.getPropertyValue(r), n.getPropertyPriority(r)));
}
function kn(e, t) {
  e.draggable = !1, e.ondragstart = () => !1, t ? (e.style.userSelect = "", e.style.WebkitUserSelect = "", e.style.cursor = "") : (e.style.userSelect = "none", e.style.WebkitUserSelect = "none", e.style.cursor = "grab");
}
function Ht(e) {
  e.style.display = "none", e.style.position = "fixed", e.style.zIndex = "-5";
}
function Bn(e) {
  e.style.visibility = "hidden", e.setAttribute(me, "true");
}
function Vt(e) {
  e.style.visibility = "", e.removeAttribute(me);
}
function it(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((s) => {
      r.style[s] = o[s];
    }), n(r).forEach((s) => r.classList.add(s));
  });
}
function ht(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((s) => {
      r.style[s] = "";
    }), n(r).forEach((s) => r.classList.contains(s) && r.classList.remove(s));
  });
}
function Un(e) {
  const t = e.style.minHeight, n = E(e).getComputedStyle(e);
  e.style.minHeight = n.getPropertyValue("height");
  const r = e.style.minWidth;
  return e.style.minWidth = n.getPropertyValue("width"), function() {
    e.style.minHeight = t, e.style.minWidth = r;
  };
}
const Yn = "--any--", Zn = 100, Wn = 20, Ne = 3, Hn = 80, _t = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
}, Ot = "data-is-dnd-original-dragged-item";
let R, I, B, ve, b, je, De, x, H, S, V = !1, Re = !1, pt, Le = !1, le = [], Ae, q, Te = !1, mt = !1, W, J = /* @__PURE__ */ new Set(), m, Se;
const ie = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), be = /* @__PURE__ */ new WeakMap();
function Vn(e, t) {
  f(() => "registering drop-zone if absent"), ie.has(t) || ie.set(t, /* @__PURE__ */ new Set()), ie.get(t).has(e) || (ie.get(t).add(e), $t());
}
function Rt(e, t) {
  const n = ie.get(t);
  !n || !n.delete(e) || (zt(), n.size === 0 && ie.delete(t));
}
function Dt(e) {
  return Array.from(ie.get(e) || []).filter((t) => t.ownerDocument.defaultView === m);
}
function Kn() {
  f(() => "watching dragged element");
  const e = Dt(ve);
  if (e.length === 0) return;
  J.size > 0 && st(), J = new Set(e);
  for (const o of J)
    o.addEventListener(We, Kt), o.addEventListener(xe, jt), o.addEventListener(He, Xt);
  m.addEventListener(ft, ae);
  const t = Math.max(...Array.from(J).map((o) => O.get(o).dropAnimationDurationMs)), n = t === 0 ? Wn : Math.max(t, Zn);
  Ae = Nn(J, () => S);
  const r = mt ? () => ({
    x: S.x + m.scrollX,
    y: S.y + m.scrollY
  }) : () => Bt(I);
  Rn(I, J, n * 1.07, Ae, r);
}
function st() {
  f(() => "unwatching dragged element");
  for (const e of J)
    e.removeEventListener(We, Kt), e.removeEventListener(xe, jt), e.removeEventListener(He, Xt);
  J = /* @__PURE__ */ new Set(), m.removeEventListener(ft, ae), Ae && (Ae.destroy(), Ae = void 0), Sn();
}
function Xe(e) {
  return e.findIndex((t) => !!t[Oe]);
}
function jn(e) {
  return {
    ...e,
    [Oe]: !0,
    [A]: bn,
    [nt]: e[A]
  };
}
function Kt(e) {
  f(() => ["dragged entered", e.currentTarget, e.detail]);
  let { items: t, dropFromOthersDisabled: n } = O.get(e.currentTarget);
  if (n && e.currentTarget !== b) {
    f(() => "ignoring dragged entered because drop is currently disabled");
    return;
  }
  if (Le = !1, t = t.filter((o) => !o[Oe]), f(() => `dragged entered items ${M(t)}`), b !== e.currentTarget) {
    const s = O.get(b).items.filter((c) => !c[Oe]);
    if (te(b, s, {
      trigger: P.DRAGGED_ENTERED_ANOTHER,
      id: B[A],
      source: F.POINTER
    }), !V) return;
  }
  const { index: r } = e.detail.indexObj;
  x = e.currentTarget, t.splice(r, 0, De), te(e.currentTarget, t, { trigger: P.DRAGGED_ENTERED, id: B[A], source: F.POINTER });
}
function jt(e) {
  if (!V) return;
  f(() => ["dragged left", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = O.get(e.currentTarget);
  if (n && e.currentTarget !== b && e.currentTarget !== x) {
    f(() => "drop is currently disabled");
    return;
  }
  const r = [...t], o = Xe(r);
  o !== -1 && r.splice(o, 1);
  const s = x;
  x = void 0;
  const { type: c, theOtherDz: a } = e.detail;
  if (c === $e.OUTSIDE_OF_ANY || c === $e.LEFT_FOR_ANOTHER && a !== b && O.get(a).dropFromOthersDisabled) {
    f(() => "dragged left all, putting shadow element back in the origin dz"), Le = !0, x = b;
    const l = s === b ? r : [...O.get(b).items];
    if (l.splice(je, 0, De), te(b, l, {
      trigger: P.DRAGGED_LEFT_ALL,
      id: B[A],
      source: F.POINTER
    }), !V) return;
  }
  te(e.currentTarget, r, {
    trigger: P.DRAGGED_LEFT,
    id: B[A],
    source: F.POINTER
  });
}
function Xt(e) {
  f(() => ["dragged is over index", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = O.get(e.currentTarget);
  if (n && e.currentTarget !== b) {
    f(() => "drop is currently disabled");
    return;
  }
  const r = [...t];
  Le = !1;
  const { index: o } = e.detail.indexObj, s = Xe(r);
  s !== -1 && r.splice(s, 1), r.splice(o, 0, De), te(e.currentTarget, r, { trigger: P.DRAGGED_OVER_INDEX, id: B[A], source: F.POINTER });
}
function ke(e) {
  e.preventDefault();
  const t = e.touches ? e.touches[0] : e;
  S = { x: t.clientX, y: t.clientY }, I.style.transform = `translate3d(${S.x - H.x}px, ${S.y - H.y}px, 0)`;
}
function ae() {
  f(() => "dropped"), Re = !0, m.removeEventListener("mousemove", ke), m.removeEventListener("touchmove", ke), m.removeEventListener("mouseup", ae), m.removeEventListener("touchend", ae), st(), zn(I), x || (f(() => "element was dropped right after it left origin but before entering somewhere else"), x = b), f(() => ["dropped in dz", x]);
  let { items: e, type: t } = O.get(x);
  ht(
    Dt(t),
    (o) => O.get(o).dropTargetStyle,
    (o) => O.get(o).dropTargetClasses
  );
  let n = Xe(e);
  n === -1 && x === b && (n = je), e = e.map((o) => o[Oe] ? B : o);
  function r() {
    st(), pt(), pe(x, e, {
      trigger: Le ? P.DROPPED_OUTSIDE_OF_ANY : P.DROPPED_INTO_ZONE,
      id: B[A],
      source: F.POINTER
    }), x !== b && pe(b, O.get(b).items, {
      trigger: P.DROPPED_INTO_ANOTHER,
      id: B[A],
      source: F.POINTER
    });
    const o = Array.from(x.children).find((s) => s.getAttribute(me));
    o && Vt(o), Jn();
  }
  O.get(x).dropAnimationDisabled ? r() : Xn(n, r);
}
function Xn(e, t) {
  const n = e > -1 ? rt(x.children[e], !1) : rt(x, !1), r = {
    x: n.left - parseFloat(I.style.left),
    y: n.top - parseFloat(I.style.top)
  }, { dropAnimationDurationMs: o } = O.get(x), s = `transform ${o}ms ease`;
  I.style.transition = I.style.transition ? I.style.transition + "," + s : s, I.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`, Se = { timeout: Pe(m, qt, o), finalize: t };
}
function qt() {
  const { finalize: e } = Se;
  Se = void 0, e();
}
function Jt() {
  f(() => "the drag's window is going away"), Re || ae(), Se && (_e(Se.timeout), qt());
}
function qn(e, t) {
  const n = { dz: e, destroy: t };
  le.push(n), E(e).requestAnimationFrame(() => {
    le.includes(n) && (Ht(e), e.ownerDocument.body.appendChild(e));
  });
}
function Jn() {
  I && I.remove && I.remove(), R && R.remove && R.remove(), I = void 0, R = void 0, B = void 0, ve = void 0, b = void 0, je = void 0, De = void 0, x = void 0, H = void 0, S = void 0, V = !1, Re = !1, pt = void 0, Le = !1, m.removeEventListener("pagehide", Jt), m = void 0, _e(q), q = void 0, Te = !1, mt = !1, W = void 0, le.length && (f(() => ["will destroy zones that were removed during drag", le]), le.forEach(({ dz: e, destroy: t }) => {
    t(), e.remove();
  }), le = []);
}
function Qn(e, t) {
  let n = !1, r = !1;
  const o = {
    items: void 0,
    type: void 0,
    flipDurationMs: 0,
    dragDisabled: !1,
    morphDisabled: !1,
    dropFromOthersDisabled: !1,
    dropTargetStyle: _t,
    dropTargetClasses: [],
    transformDraggedElement: () => {
    },
    centreDraggedOnCursor: !1,
    useCursorForDetection: !1,
    dropAnimationDisabled: !1,
    delayTouchStartMs: 0
  };
  f(() => [`dndzone good to go options: ${M(t)}, config: ${M(o)}`, { node: e }]);
  function s() {
    m.addEventListener("mousemove", d, { passive: !1 }), m.addEventListener("touchmove", d, { passive: !1, capture: !1 }), m.addEventListener("mouseup", l, { passive: !1 }), m.addEventListener("touchend", l, { passive: !1 }), m.addEventListener("pagehide", a);
  }
  function c() {
    m.removeEventListener("mousemove", d), m.removeEventListener("touchmove", d), m.removeEventListener("mouseup", l), m.removeEventListener("touchend", l), m.removeEventListener("pagehide", a), q && (_e(q), q = void 0, Te = !1);
  }
  function a() {
    W === e && (c(), m = void 0, W = void 0, R = void 0, H = void 0, S = void 0);
  }
  function l(i) {
    if (W === e && (a(), i.type === "touchend")) {
      const u = new (E(i.target)).Event("click", {
        bubbles: !0,
        cancelable: !0
      });
      i.target.dispatchEvent(u);
    }
  }
  function d(i) {
    if (r || W !== e) return;
    const u = !!i.touches, g = u ? i.touches[0] : i;
    if (u && o.delayTouchStartMs > 0 && !Te) {
      S = { x: g.clientX, y: g.clientY }, (Math.abs(S.x - H.x) >= Ne || Math.abs(S.y - H.y) >= Ne) && (_e(q), q = void 0, l(i));
      return;
    }
    i.preventDefault(), S = { x: g.clientX, y: g.clientY }, (Math.abs(S.x - H.x) >= Ne || Math.abs(S.y - H.y) >= Ne) && y();
  }
  function h(i) {
    if (i.target !== i.currentTarget && (i.target.value !== void 0 || i.target.isContentEditable)) {
      f(() => "won't initiate drag on a nested input element");
      return;
    }
    if (i.button) {
      f(() => `ignoring none left click button: ${i.button}`);
      return;
    }
    if (r || V || W) {
      f(() => "cannot start a new drag before finalizing the current drag or pending gesture");
      return;
    }
    const u = !!i.touches, g = u && o.delayTouchStartMs > 0;
    g || i.preventDefault(), i.stopPropagation(), W = e;
    const p = u ? i.touches[0] : i;
    if (H = { x: p.clientX, y: p.clientY }, S = { ...H }, R = i.currentTarget, m = E(R), g) {
      const T = R;
      Te = !1, q = Pe(
        m,
        () => {
          r || W !== e || R !== T || (Te = !0, y());
        },
        o.delayTouchStartMs
      );
    }
    s();
  }
  function y() {
    if (r || W !== e || V || !R?.parentElement) {
      a();
      return;
    }
    c(), W = void 0, f(() => [`drag start config: ${M(o)}`, R]), V = !0, Ke(), b = R.parentElement;
    const i = Array.prototype.indexOf.call(b.children, R);
    je = i;
    const u = b.closest("dialog") || b.closest("[popover]") || b.getRootNode(), g = u.body || u, { items: p, type: T, centreDraggedOnCursor: D, useCursorForDetection: ne } = o, j = [...p];
    B = j[i], ve = T, De = jn(B), mt = ne, I = $n(R, D && S), g.appendChild(I);
    function re() {
      if (!(!I || Re))
        if (R.parentElement)
          m.requestAnimationFrame(re);
        else {
          if (R.setAttribute(Ot, !0), g.appendChild(R), Kn(), !I) return;
          Ht(R), I.focus();
        }
    }
    m.requestAnimationFrame(re), it(
      Dt(o.type).filter((U) => U === b || !O.get(U).dropFromOthersDisabled),
      (U) => O.get(U).dropTargetStyle,
      (U) => O.get(U).dropTargetClasses
    ), j.splice(i, 1, De), pt = Un(b), m.addEventListener("mousemove", ke, { passive: !1 }), m.addEventListener("touchmove", ke, { passive: !1, capture: !1 }), m.addEventListener("mouseup", ae, { passive: !1 }), m.addEventListener("touchend", ae, { passive: !1 }), m.addEventListener("pagehide", Jt), te(b, j, { trigger: P.DRAG_STARTED, id: B[A], source: F.POINTER });
  }
  let w = [], v = !1, $ = !1;
  function N(i = !1) {
    const u = V ? Xe(o.items) : -1, g = u === -1 ? -1 : Array.prototype.findIndex.call(e.children, (T) => T.hasAttribute(me)), p = !i && g !== -1 && g !== u;
    for (let T = 0; T < e.children.length; T++) {
      const D = e.children[T];
      if (kn(D, o.dragDisabled), T === u && !p) {
        o.morphDisabled || Gn(I, D, S.x, S.y), o.transformDraggedElement(I, B, T), Bn(D);
        continue;
      }
      i && u !== -1 && D.hasAttribute(me) && Vt(D), D.removeEventListener("mousedown", be.get(D)), D.removeEventListener("touchstart", be.get(D)), o.dragDisabled || (D.addEventListener("mousedown", h), D.addEventListener("touchstart", h), be.set(D, h));
    }
    w = Array.from(e.children), v = p;
  }
  function G() {
    $ || ($ = !0, E(e).queueMicrotask(() => {
      if ($ = !1, r) return;
      const i = e.children, u = i.length !== w.length || w.some((g, p) => g !== i[p]);
      (v || u) && (f(() => "the rows changed after the zone was updated, going over them again"), N(!0));
    }));
  }
  function k({
    items: i = void 0,
    flipDurationMs: u = 0,
    type: g = Yn,
    dragDisabled: p = !1,
    morphDisabled: T = !1,
    dropFromOthersDisabled: D = !1,
    dropTargetStyle: ne = _t,
    dropTargetClasses: j = [],
    transformDraggedElement: re = () => {
    },
    centreDraggedOnCursor: U = !1,
    useCursorForDetection: qe = !1,
    dropAnimationDisabled: an = !1,
    delayTouchStart: Ee = !1
  }) {
    const cn = V && e.ownerDocument.defaultView === m, wt = e === b || o.type === ve && !o.dropFromOthersDisabled, vt = e === b || g === ve && !D;
    o.dropAnimationDurationMs = u;
    let Je = 0;
    Ee === !0 ? Je = Hn : typeof Ee == "number" && isFinite(Ee) && Ee >= 0 && (Je = Ee), o.delayTouchStartMs = Je, o.type && g !== o.type && Rt(e, o.type), o.type = g, o.items = [...i], o.dragDisabled = p, o.morphDisabled = T, o.transformDraggedElement = re, o.centreDraggedOnCursor = U, o.useCursorForDetection = qe, o.dropAnimationDisabled = an, n && cn && !Re && (wt !== vt || !ln(ne, o.dropTargetStyle) || !dn(j, o.dropTargetClasses)) && (wt && ht(
      [e],
      () => o.dropTargetStyle,
      () => o.dropTargetClasses
    ), vt && it(
      [e],
      () => ne,
      () => j
    )), o.dropTargetStyle = ne, o.dropTargetClasses = [...j], o.dropFromOthersDisabled = D, O.set(e, o), Vn(e, g), N(), n = !0;
  }
  return k(t), G(), {
    update: (i) => {
      f(() => `pointer dndzone will update newOptions: ${M(i)}`), k(i), G();
    },
    destroy: () => {
      if (r) return;
      r = !0, a();
      for (const u of e.children)
        u.removeEventListener("mousedown", be.get(u)), u.removeEventListener("touchstart", be.get(u));
      function i() {
        f(() => "pointer dndzone will destroy");
        const u = O.get(e);
        u && (Rt(e, u.type), O.delete(e));
      }
      V && !e.closest(`[${Ot}]`) ? (f(() => "pointer dndzone will be scheduled for destruction"), qn(e, i)) : i();
    }
  };
}
const at = {
  DND_ZONE_ACTIVE: "dnd-zone-active",
  DND_ZONE_DRAG_DISABLED: "dnd-zone-drag-disabled"
}, Et = {
  [at.DND_ZONE_ACTIVE]: "zoneActiveInstruction",
  [at.DND_ZONE_DRAG_DISABLED]: "zoneDragDisabledInstruction"
}, de = {
  dragStarted: ({ itemLabel: e, zoneLabel: t, canMoveBetweenZones: n }) => `Started dragging item ${e}. Use the arrow keys to move it within its list ${t}` + (n ? ", or tab to another list in order to move the item into it" : ""),
  movedToPosition: ({ itemLabel: e, zoneLabel: t, position: n }) => `Moved item ${e} to position ${n} in the list ${t}`,
  movedToZoneEnd: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the end of the list ${t}`,
  movedToZoneStart: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the beginning of the list ${t}`,
  dropped: ({ itemLabel: e }) => `Stopped dragging item ${e}`,
  zoneActiveInstruction: ({ keyboardDragTrigger: e }) => `Tab to one the items and press ${En[e]} to start dragging it`,
  zoneDragDisabledInstruction: "This is a disabled drag and drop list"
}, er = ["dragStarted", "movedToPosition", "movedToZoneEnd", "movedToZoneStart", "dropped"], tr = ["zoneActiveInstruction"], nr = ["zoneDragDisabledInstruction"];
let ct = { ...de }, yt = { keyboardDragTrigger: gt };
const rr = "dnd-action-aria-alert", X = /* @__PURE__ */ new Map();
function lt(e) {
  if (X.has(e))
    return;
  const t = e.createElement("div");
  (function() {
    t.id = rr, t.style.position = "fixed", t.style.bottom = "0", t.style.left = "0", t.style.zIndex = "-5", t.style.opacity = "0", t.style.height = "0", t.style.width = "0", t.setAttribute("role", "alert");
  })(), e.body.prepend(t), X.forEach((n, r) => !r.defaultView && X.delete(r)), X.set(e, t), Object.entries(Et).forEach(
    ([n, r]) => e.body.prepend(sr(e, n, bt(r, yt)))
  );
}
function or(e) {
  return Ve ? null : (e = e || document, e.readyState !== "loading" ? lt(e) : e.addEventListener("DOMContentLoaded", () => lt(e), { once: !0 }), { ...at });
}
function ir(e) {
  if (Ve) return;
  e = e || document;
  const t = X.get(e);
  t && (Object.keys(Et).forEach((n) => e.getElementById(n)?.remove()), t.remove(), X.delete(e));
}
function sr(e, t, n) {
  const r = e.createElement("div");
  return r.id = t, Qt(r, n), r.style.display = "none", r.style.position = "fixed", r.style.zIndex = "-5", r;
}
function Qt(e, t) {
  e.replaceChildren();
  const n = e.ownerDocument.createElement("p");
  n.textContent = t, e.appendChild(n);
}
function ar(e, t) {
  if (Ve) return;
  t = t || document, X.has(t) || lt(t);
  const n = X.get(t);
  n.innerHTML = "";
  const r = t.createTextNode(e);
  n.appendChild(r), n.style.display = "none", n.style.display = "inline";
}
function _r(e) {
  if (e == null)
    ct = { ...de };
  else {
    if (typeof e != "object" || Array.isArray(e))
      throw new Error(`setAriaStrings expects an object or null but instead got a ${typeof e}, ${M(e)}`);
    Object.keys(e).forEach((t) => {
      if (!Object.prototype.hasOwnProperty.call(de, t))
        throw new Error(`Can't set non existing aria string ${t}! Supported strings: ${Object.keys(de)}`);
      const n = e[t];
      if (er.includes(t) && typeof n != "function")
        throw new Error(`${t} should be a function but instead it is a ${typeof n}, ${M(n)}`);
      if (tr.includes(t) && typeof n != "string" && typeof n != "function")
        throw new Error(`${t} should be a string or a function but instead it is a ${typeof n}, ${M(n)}`);
      if (nr.includes(t) && typeof n != "string")
        throw new Error(`${t} should be a string but instead it is a ${typeof n}, ${M(n)}`);
    }), ct = { ...de, ...e };
  }
  en();
}
function St(e, t, n) {
  const r = e[t];
  return typeof r == "function" ? r(n) : r;
}
function bt(e, t) {
  try {
    return St(ct, e, t);
  } catch (n) {
    f(() => [`aria string formatter for "${e}" threw, falling back to the default`, n]);
    try {
      return St(de, e, t);
    } catch (r) {
      return f(() => [`default aria string formatter for "${e}" also threw`, r]), "";
    }
  }
}
function en() {
  Ve || X.forEach(
    (e, t) => Object.entries(Et).forEach(([n, r]) => {
      const o = t.getElementById(n);
      o && Qt(o, bt(r, yt));
    })
  );
}
function cr(e) {
  yt = { ...e }, en();
}
function fe(e, t, n) {
  ar(bt(e, t), n);
}
let Me = gt;
function Or(e) {
  if (e == null)
    Me = gt;
  else {
    if (typeof e != "string" || !Object.prototype.hasOwnProperty.call(tt, e))
      throw new Error(
        `setKeyboardDragTrigger expects one of ${Object.keys(tt).map((t) => `"${t}"`).join(", ")} or null but instead got a ${typeof e}, ${M(e)}`
      );
    Me = e;
  }
  cr({ keyboardDragTrigger: Me });
}
function tn(e) {
  return tt[Me].includes(e);
}
const lr = "--any--", xt = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
};
let C = !1, ge, L, K = "", Y, z, Q = "", Be;
const Ue = /* @__PURE__ */ new WeakSet(), Qe = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), Ye = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Map();
let ut;
function dr(e) {
  const t = [e];
  for (let n = e.defaultView?.frameElement; n && t[t.length - 1] !== document; n = E(n).frameElement)
    t.push(n.ownerDocument);
  return t;
}
function ur(e) {
  const t = dr(e.ownerDocument);
  t.forEach((n, r) => {
    let o = Ze.get(n);
    if (!o) {
      f(() => "adding global keydown and click handlers");
      const s = { keydown: gr, click: hr, pagehide: pr };
      o = { win: n.defaultView, zoneCount: 0, documentCount: 0, handlers: {} }, Object.entries(s).forEach(([c, a]) => {
        o.handlers[c] = (l) => a(l), o.win?.addEventListener(c, o.handlers[c]);
      }), Ze.set(n, o);
    }
    o.documentCount++, r === 0 && o.zoneCount++ === 0 && (ut = or(n));
  }), Ye.set(e, t);
}
function nn(e) {
  const t = Ye.get(e);
  t && (Ye.delete(e), t.forEach((n, r) => {
    const o = Ze.get(n);
    r === 0 && --o.zoneCount === 0 && ir(n), !(--o.documentCount > 0) && (f(() => "removing global keydown and click handlers"), Ze.delete(n), Object.entries(o.handlers).forEach(([s, c]) => o.win?.removeEventListener(s, c)));
  }));
}
function fr(e, t) {
  f(() => "registering drop-zone if absent"), ee.has(t) || ee.set(t, /* @__PURE__ */ new Set()), ee.get(t).has(e) || (ee.get(t).add(e), $t()), Ye.get(e)?.[0] !== e.ownerDocument && (nn(e), ur(e));
}
function Lt(e, t) {
  f(() => "unregistering drop-zone"), C && L === e && ce();
  const n = ee.get(t);
  !n || !n.delete(e) || (zt(), n.size === 0 && ee.delete(t), nn(e));
}
function gr(e) {
  if (C)
    switch (e.key) {
      case "Escape": {
        ce();
        break;
      }
    }
}
function hr(e) {
  C && (Ue.has(e.currentTarget.document.activeElement) || (f(() => "clicked outside of any draggable"), ce()));
}
function pr(e) {
  C && L && E(L) === e.currentTarget && (f(() => "the focused zone's window is going away"), ce());
}
function Ie(e, t = Be) {
  return e.ownerDocument === t;
}
function mr(e, t) {
  const n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
  return n.top < r.top || n.left < r.left;
}
function Tt(e) {
  const t = _.get(e);
  return t.type === ge && !t.dropFromOthersDisabled && !Y.contains(e) && Ie(e);
}
function rn(e) {
  return e !== L && Tt(e) ? 0 : -1;
}
function Dr() {
  _.forEach((e, t) => {
    t.tabIndex = rn(t);
  });
}
function Er() {
  return _.get(L)?.items.some((t) => t[A] === z) ? !0 : (f(() => "dragged item is gone, dropping"), ce(), !1);
}
function Nt(e) {
  if (f(() => "zone focus"), !C) return;
  const t = e.currentTarget;
  if (t === L || !Tt(t) || !Er()) return;
  const n = L, r = z;
  K = t.getAttribute("aria-label") || "";
  const { items: o } = _.get(L), s = o.find((h) => h[A] === z), c = o.indexOf(s), a = o.splice(c, 1)[0], { items: l, autoAriaDisabled: d } = _.get(t);
  mr(t, L) ? (l.push(a), d || fe(
    "movedToZoneEnd",
    {
      itemLabel: Q,
      zoneLabel: K,
      position: l.length,
      count: l.length
    },
    t.ownerDocument
  )) : (l.unshift(a), d || fe(
    "movedToZoneStart",
    {
      itemLabel: Q,
      zoneLabel: K,
      position: 1,
      count: l.length
    },
    t.ownerDocument
  )), C && (L = t), pe(n, o, { trigger: P.DROPPED_INTO_ANOTHER, id: r, source: F.KEYBOARD }), _.has(t) && pe(t, l, { trigger: P.DROPPED_INTO_ZONE, id: r, source: F.KEYBOARD });
}
function on() {
  dt.forEach(({ update: e }, t) => e(_.get(t)));
}
function ce(e = !0) {
  if (!C || !L) return;
  f(() => "drop");
  const t = L, n = _.get(t), r = z, o = ge;
  if (!n) return;
  const s = Q, c = K, a = Be;
  if (Y = null, z = null, Q = "", ge = null, L = null, K = "", Be = void 0, C = !1, !n.autoAriaDisabled) {
    const h = n.items, y = h.findIndex((w) => w[A] === r);
    fe(
      "dropped",
      {
        itemLabel: s,
        zoneLabel: c,
        position: (y < 0 ? 0 : y) + 1,
        count: h.length
      },
      t.ownerDocument
    );
  }
  const { activeElement: l } = t.ownerDocument;
  Ue.has(l) && l.blur(), e && te(t, n.items, {
    trigger: P.DRAG_STOPPED,
    id: r,
    source: F.KEYBOARD
  });
  const d = ee.get(o);
  d && ht(
    Array.from(d).filter((h) => Ie(h, a)),
    (h) => _.get(h).dropTargetStyle,
    (h) => _.get(h).dropTargetClasses
  ), on();
}
function yr(e, t) {
  let n = !1;
  const r = {
    items: void 0,
    type: void 0,
    dragDisabled: !1,
    zoneTabIndex: 0,
    zoneItemTabIndex: 0,
    dropFromOthersDisabled: !1,
    dropTargetStyle: xt,
    dropTargetClasses: [],
    autoAriaDisabled: !1
  };
  function o(i, u, g) {
    i.length <= 1 || i.splice(g, 1, i.splice(u, 1, i[g])[0]);
  }
  function s(i) {
    return C && e === L && Ie(e) && i.currentTarget === Y && i.target === Y;
  }
  function c(i) {
    switch (f(() => ["handling key down", i.key]), i.key) {
      case "Enter":
      case " ": {
        if (!tn(i.key) || (i.target.disabled !== void 0 || i.target.href || i.target.isContentEditable) && !Ue.has(i.target))
          return;
        i.preventDefault(), i.stopPropagation(), C ? ce() : a(i);
        break;
      }
      case "ArrowDown":
      case "ArrowRight": {
        if (!s(i)) return;
        i.preventDefault(), i.stopPropagation();
        const { items: u } = _.get(e), g = Array.from(e.children), p = g.indexOf(i.currentTarget);
        if (f(() => ["arrow down", p]), p < g.length - 1) {
          if (r.autoAriaDisabled || fe(
            "movedToPosition",
            {
              itemLabel: Q,
              zoneLabel: K,
              position: p + 2,
              count: u.length
            },
            e.ownerDocument
          ), !s(i)) break;
          o(u, p, p + 1), pe(e, u, { trigger: P.DROPPED_INTO_ZONE, id: z, source: F.KEYBOARD });
        }
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        if (!s(i)) return;
        i.preventDefault(), i.stopPropagation();
        const { items: u } = _.get(e), p = Array.from(e.children).indexOf(i.currentTarget);
        if (f(() => ["arrow up", p]), p > 0) {
          if (r.autoAriaDisabled || fe(
            "movedToPosition",
            {
              itemLabel: Q,
              zoneLabel: K,
              position: p,
              count: u.length
            },
            e.ownerDocument
          ), !s(i)) break;
          o(u, p, p - 1), pe(e, u, { trigger: P.DROPPED_INTO_ZONE, id: z, source: F.KEYBOARD });
        }
        break;
      }
    }
  }
  function a(i) {
    f(() => "drag start"), d(i.currentTarget), L = e, K = e.getAttribute("aria-label") || "", ge = r.type, C = !0, Be = e.ownerDocument;
    const u = Array.from(ee.get(r.type)).filter((g) => g === L || Tt(g));
    if (it(
      u,
      (g) => _.get(g).dropTargetStyle,
      (g) => _.get(g).dropTargetClasses
    ), !r.autoAriaDisabled) {
      const g = _.get(e).items, p = g.findIndex((T) => T[A] === z);
      fe(
        "dragStarted",
        {
          itemLabel: Q,
          zoneLabel: K,
          position: (p < 0 ? 0 : p) + 1,
          count: g.length,
          canMoveBetweenZones: u.length > 1
        },
        e.ownerDocument
      );
    }
    C && (te(e, _.get(e).items, { trigger: P.DRAG_STARTED, id: z, source: F.KEYBOARD }), on());
  }
  function l(i) {
    C && i.currentTarget !== Y && (i.stopPropagation(), ce(!1), a(i));
  }
  function d(i) {
    const { items: u } = _.get(e), g = Array.from(e.children), p = g.indexOf(i);
    Y = i, Y.tabIndex = r.zoneItemTabIndex, z = u[p][A], Q = g[p].getAttribute("aria-label") || "";
  }
  function h(i, u) {
    f(() => ["focusing on", { idx: u, focusedItemId: z }]), Y = i, Y.tabIndex = r.zoneItemTabIndex, i.focus();
  }
  let y = [], w = !1, v = !1;
  function $(i = !1) {
    const u = C && Ie(e) && r.type === ge, g = u ? r.items.findIndex((T) => T[A] === z) : -1, p = !i && g !== -1 && Y?.parentElement === e && e.children[g] !== Y;
    for (let T = 0; T < e.children.length; T++) {
      const D = e.children[T];
      Ue.add(D), D.tabIndex = C ? -1 : r.zoneItemTabIndex, r.autoAriaDisabled || D.setAttribute("role", "listitem"), D.removeEventListener("keydown", Qe.get(D)), D.removeEventListener("click", et.get(D)), r.dragDisabled || (D.addEventListener("keydown", c), Qe.set(D, c), D.addEventListener("click", l), et.set(D, l)), !p && u && r.items[T]?.[A] === z && h(D, T);
    }
    y = Array.from(e.children), w = p;
  }
  function N() {
    v || (v = !0, E(e).queueMicrotask(() => {
      if (v = !1, n) return;
      const i = e.children, u = i.length !== y.length || y.some((g, p) => g !== i[p]);
      (w || u) && (f(() => "the rows changed after the zone was updated, going over them again"), $(!0));
    }));
  }
  function G({
    items: i = [],
    type: u = lr,
    dragDisabled: g = !1,
    zoneTabIndex: p = 0,
    zoneItemTabIndex: T = 0,
    dropFromOthersDisabled: D = !1,
    dropTargetStyle: ne = xt,
    dropTargetClasses: j = [],
    autoAriaDisabled: re = !1
  }) {
    r.items = [...i], r.dragDisabled = g, r.dropFromOthersDisabled = D, r.zoneTabIndex = p, r.zoneItemTabIndex = T, r.dropTargetStyle = ne, r.dropTargetClasses = j, r.autoAriaDisabled = re, r.type && u !== r.type && Lt(e, r.type), r.type = u, fr(e, u), re || (e.setAttribute("role", "list"), e.setAttribute("aria-describedby", g ? ut.DND_ZONE_DRAG_DISABLED : ut.DND_ZONE_ACTIVE)), _.set(e, r);
    let U = !1;
    C ? (U = Ie(e) && r.type === ge && r.items.some((qe) => qe[A] === z) && e !== L, U && (L = e, K = e.getAttribute("aria-label") || ""), e.tabIndex = rn(e)) : e.tabIndex = r.zoneTabIndex, e.addEventListener("focus", Nt), $(), U && C && Dr();
  }
  G(t), N();
  const k = {
    update: (i) => {
      f(() => `keyboard dndzone will update newOptions: ${M(i)}`), G(i), N();
    },
    destroy: () => {
      if (!n) {
        n = !0, f(() => "keyboard dndzone will destroy"), e.removeEventListener("focus", Nt);
        for (const i of e.children)
          i.removeEventListener("keydown", Qe.get(i)), i.removeEventListener("click", et.get(i));
        Lt(e, r.type), _.delete(e), dt.delete(e);
      }
    }
  };
  return dt.set(e, k), k;
}
function br(e, t) {
  if (Tr(e))
    return {
      update: () => {
      },
      destroy: () => {
      }
    };
  Ct(t);
  const n = Qn(e, t), r = yr(e, t);
  return {
    update: (o) => {
      Ct(o), n.update(o), r.update(o);
    },
    destroy: () => {
      n.destroy(), r.destroy();
    }
  };
}
function Tr(e) {
  return !!e.closest(`[${yn}="true"]`);
}
function Ct(e) {
  const {
    items: t,
    flipDurationMs: n,
    type: r,
    dragDisabled: o,
    morphDisabled: s,
    dropFromOthersDisabled: c,
    zoneTabIndex: a,
    zoneItemTabIndex: l,
    dropTargetStyle: d,
    dropTargetClasses: h,
    transformDraggedElement: y,
    autoAriaDisabled: w,
    centreDraggedOnCursor: v,
    useCursorForDetection: $,
    delayTouchStart: N,
    dropAnimationDisabled: G,
    ...k
  } = e;
  if (Object.keys(k).length > 0 && console.warn("dndzone will ignore unknown options", k), !t)
    throw new Error("no 'items' key provided to dndzone");
  const i = t.find((u) => !(A in u));
  if (i)
    throw new Error(`missing '${A}' property for item ${M(i)}`);
  if (h && !Array.isArray(h))
    throw new Error(`dropTargetClasses should be an array but instead it is a ${typeof h}, ${M(h)}`);
  if (a && !Mt(a))
    throw new Error(`zoneTabIndex should be a number but instead it is a ${typeof a}, ${M(a)}`);
  if (l && !Mt(l))
    throw new Error(`zoneItemTabIndex should be a number but instead it is a ${typeof l}, ${M(l)}`);
  if (N !== void 0 && N !== !1) {
    const u = N === !0, g = typeof N == "number" && isFinite(N) && N >= 0;
    if (!u && !g)
      throw new Error(
        `delayTouchStart should be a boolean (true/false) or a non-negative number but instead it is a ${typeof N}, ${M(
          N
        )}`
      );
  }
}
function Mt(e) {
  return !isNaN(e) && function(t) {
    return (t | 0) === t;
  }(parseFloat(e));
}
function sn(e) {
  let t = e;
  const n = /* @__PURE__ */ new Set();
  return {
    get: () => t,
    set: (r) => {
      t = r, Array.from(n).forEach((o) => o(t));
    },
    subscribe: (r) => {
      n.add(r), r(t);
    },
    unsubscribe: (r) => {
      n.delete(r);
    }
  };
}
const Z = sn(!0), he = sn(!1);
function Pt() {
  return {
    dragDisabled: he.get() || Z.get(),
    zoneItemTabIndex: -1
  };
}
function Rr(e, t) {
  he.set(t?.dragDisabled ?? !1);
  let n = t;
  const r = br(e, {
    ...n,
    ...Pt()
  });
  function o() {
    r.update({
      ...n,
      ...Pt()
    });
  }
  Z.subscribe(o);
  function s(a) {
    const {
      info: { source: l, trigger: d }
    } = a.detail;
    l === F.KEYBOARD && d === P.DRAG_STOPPED && Z.set(!0);
  }
  function c(a) {
    const {
      info: { source: l }
    } = a.detail;
    l === F.POINTER && Z.set(!0);
  }
  return e.addEventListener("consider", s), e.addEventListener("finalize", c), {
    update: (a) => {
      n = a, he.set(n?.dragDisabled ?? !1), o();
    },
    destroy: () => {
      r.destroy(), e.removeEventListener("consider", s), e.removeEventListener("finalize", c), Z.unsubscribe(o);
    }
  };
}
function Sr(e) {
  e.setAttribute("role", "button");
  let t;
  function n(c) {
    c.preventDefault(), Z.set(!1), t = E(e), t.addEventListener("mouseup", o), t.addEventListener("touchend", o), t.addEventListener("pagehide", o);
  }
  function r(c) {
    tn(c.key) && Z.set(!1);
  }
  function o() {
    Z.set(!0), t.removeEventListener("mouseup", o), t.removeEventListener("touchend", o), t.removeEventListener("pagehide", o);
  }
  const s = () => {
    const c = he.get(), a = Z.get();
    c ? (e.tabIndex = -1, e.style.cursor = "") : (e.tabIndex = a ? 0 : -1, e.style.cursor = a ? "grab" : "grabbing");
  };
  return he.subscribe(s), Z.subscribe(s), e.addEventListener("mousedown", n), e.addEventListener("touchstart", n), e.addEventListener("keydown", r), {
    update: () => {
    },
    destroy: () => {
      e.removeEventListener("mousedown", n), e.removeEventListener("touchstart", n), e.removeEventListener("keydown", r), he.unsubscribe(s), Z.unsubscribe(s);
    }
  };
}
export {
  Tn as DRAGGED_ELEMENT_ID,
  se as FEATURE_FLAG_NAMES,
  nt as SHADOW_BACKUP_ID_PROPERTY_NAME,
  Oe as SHADOW_ITEM_MARKER_PROPERTY_NAME,
  bn as SHADOW_PLACEHOLDER_ITEM_ID,
  F as SOURCES,
  P as TRIGGERS,
  ar as alertToScreenReader,
  br as dndzone,
  Sr as dragHandle,
  Rr as dragHandleZone,
  vr as getOriginallySuppliedItemId,
  wr as overrideItemIdKeyNameBeforeInitialisingDndZones,
  _r as setAriaStrings,
  Ar as setDebugMode,
  Ir as setFeatureFlag,
  Or as setKeyboardDragTrigger
};
//# sourceMappingURL=index.mjs.map
