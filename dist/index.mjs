function y(e) {
  return e.ownerDocument.defaultView || window;
}
function Le(e, t, n) {
  return { win: e, id: e.setTimeout(t, n) };
}
function ve(e) {
  e && e.win.clearTimeout(e.id);
}
function M(e) {
  return JSON.stringify(e, null, 2);
}
function Ne(e) {
  if (!e)
    throw new Error("cannot get depth of a falsy node");
  return Lt(e, 0);
}
function Lt(e, t = 0) {
  return e.parentElement ? Lt(e.parentElement, t + 1) : t - 1;
}
function on(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length)
    return !1;
  for (const n in e)
    if (!{}.hasOwnProperty.call(t, n) || t[n] !== e[n])
      return !1;
  return !0;
}
function sn(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
const an = "finalize", cn = "consider";
function ue(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(an, {
      detail: { items: t, info: n }
    })
  );
}
function Q(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(cn, {
      detail: { items: t, info: n }
    })
  );
}
const Be = "draggedEntered", _e = "draggedLeft", Ue = "draggedOverIndex", at = "draggedLeftDocument", Ce = {
  LEFT_FOR_ANOTHER: "leftForAnother",
  OUTSIDE_OF_ANY: "outsideOfAny"
};
function ln(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Be, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function dn(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(_e, {
      detail: { draggedEl: t, type: Ce.LEFT_FOR_ANOTHER, theOtherDz: n }
    })
  );
}
function un(e, t) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(_e, {
      detail: { draggedEl: t, type: Ce.OUTSIDE_OF_ANY }
    })
  );
}
function fn(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Ue, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function gn(e) {
  const t = y(e);
  t.dispatchEvent(
    new t.CustomEvent(at, {
      detail: { draggedEl: e }
    })
  );
}
const P = {
  DRAG_STARTED: "dragStarted",
  DRAGGED_ENTERED: Be,
  DRAGGED_ENTERED_ANOTHER: "dragEnteredAnother",
  DRAGGED_OVER_INDEX: Ue,
  DRAGGED_LEFT: _e,
  DRAGGED_LEFT_ALL: "draggedLeftAll",
  DROPPED_INTO_ZONE: "droppedIntoZone",
  DROPPED_INTO_ANOTHER: "droppedIntoAnother",
  DROPPED_OUTSIDE_OF_ANY: "droppedOutsideOfAny",
  DRAG_STOPPED: "dragStopped"
}, F = {
  POINTER: "pointer",
  KEYBOARD: "keyboard"
}, Xe = {
  space: [" "],
  enter: ["Enter"],
  space_or_enter: [" ", "Enter"]
}, ct = "space_or_enter", hn = {
  space: "space-bar",
  enter: "enter",
  space_or_enter: "space-bar or enter"
}, we = "isDndShadowItem", fe = "data-is-dnd-shadow-item-internal", pn = "data-is-dnd-shadow-item-hint", mn = "id:dnd-shadow-placeholder-0000", Dn = "dnd-action-dragged-el", qe = "dndShadowBackupId";
let A = "id", Me = 0;
function Nt() {
  Me++;
}
function Ct() {
  if (Me === 0)
    throw new Error("Bug! trying to decrement when there are no dropzones");
  Me--;
}
function Er(e) {
  if (Me > 0)
    throw new Error("can only override the id key before initialising any dndzone");
  if (typeof e != "string")
    throw new Error("item id key has to be a string");
  g(() => ["overriding item id key name", e]), A = e;
}
function yr(e) {
  return e[qe] ? e[qe] : e[A];
}
const Ye = typeof window > "u";
let g = () => {
};
function br(e) {
  e ? g = (t, n = console.debug) => {
    const r = t();
    Array.isArray(r) ? n(...r) : n(r);
  } : g = () => {
  };
}
function Je(e, t = !0) {
  let n;
  const r = t ? bn(e) : e.getBoundingClientRect(), o = y(e).getComputedStyle(e), i = o.transform;
  if (i) {
    let a, s, c, u;
    if (i.startsWith("matrix3d("))
      n = i.slice(9, -1).split(/, /), a = +n[0], s = +n[5], c = +n[12], u = +n[13];
    else if (i.startsWith("matrix("))
      n = i.slice(7, -1).split(/, /), a = +n[0], s = +n[3], c = +n[4], u = +n[5];
    else
      return r;
    const h = o.transformOrigin, b = r.left - c - (1 - a) * parseFloat(h), d = r.top - u - (1 - s) * parseFloat(h.slice(h.indexOf(" ") + 1)), p = a ? r.width / a : e.offsetWidth, l = s ? r.height / s : e.offsetHeight;
    return {
      x: b,
      y: d,
      width: p,
      height: l,
      top: d,
      right: b + p,
      bottom: d + l,
      left: b
    };
  } else
    return r;
}
function Qe(e) {
  const t = Je(e), n = y(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function Mt(e) {
  const t = e.getBoundingClientRect(), n = y(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function Pt(e) {
  return {
    x: (e.left + e.right) / 2,
    y: (e.top + e.bottom) / 2
  };
}
function En(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function Ee(e, t) {
  return e.y <= t.bottom && e.y >= t.top && e.x >= t.left && e.x <= t.right;
}
function Ft(e) {
  return Pt(Mt(e));
}
function yt(e, t) {
  const n = Ft(t);
  return En(e, n);
}
function yn(e) {
  const t = Mt(e), { documentElement: n } = e.ownerDocument;
  return t.right < 0 || t.left > n.scrollWidth || t.bottom < 0 || t.top > n.scrollHeight;
}
function bn(e) {
  const t = e.getBoundingClientRect();
  let n = {
    top: t.top,
    bottom: t.bottom,
    left: t.left,
    right: t.right
  }, r = !1, o = !1, i = e.parentElement;
  for (; i && i !== e.ownerDocument.body; ) {
    const a = y(i).getComputedStyle(i), s = a.overflowY, c = a.overflowX, u = s === "scroll" || s === "auto", h = c === "scroll" || c === "auto";
    if (u || h) {
      const b = i.getBoundingClientRect();
      if (u) {
        const d = Math.max(n.top, b.top), p = Math.min(n.bottom, b.bottom);
        (d !== n.top || p !== n.bottom) && (r = !0), n.top = d, n.bottom = p;
      }
      if (h) {
        const d = Math.max(n.left, b.left), p = Math.min(n.right, b.right);
        (d !== n.left || p !== n.right) && (o = !0), n.left = d, n.right = p;
      }
    }
    i = i.parentElement;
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
let ae;
function Ze() {
  g(() => "resetting indexes cache"), ae = /* @__PURE__ */ new Map();
}
Ze();
function Tn(e) {
  const t = Array.from(e.children).findIndex((n) => n.getAttribute(fe));
  if (t >= 0)
    return ae.has(e) || ae.set(e, /* @__PURE__ */ new Map()), ae.get(e).set(t, Qe(e.children[t])), t;
}
function vn(e, t) {
  const n = Qe(t);
  if (!Ee(e, n))
    return null;
  const r = t.children;
  if (r.length === 0)
    return { index: 0, isProximityBased: !0 };
  const o = Tn(t);
  for (let s = 0; s < r.length; s++) {
    const c = Qe(r[s]);
    if (Ee(e, c)) {
      const u = ae.has(t) && ae.get(t).get(s);
      return u && !Ee(e, u) ? { index: o, isProximityBased: !1 } : { index: s, isProximityBased: !1 };
    }
  }
  let i = Number.MAX_VALUE, a;
  for (let s = 0; s < r.length; s++) {
    const c = yt(e, r[s]);
    c < i && (i = c, a = s);
  }
  if (r.length > 0) {
    const s = r.length, u = r[s - 1].cloneNode(!1);
    u.style.visibility = "hidden", u.style.pointerEvents = "none", t.appendChild(u), yt(e, u) < i && (a = s), t.removeChild(u);
  }
  return { index: a, isProximityBased: !0 };
}
const wn = 200, bt = 10;
let Pe, Se;
function In(e, t, n = wn, r, o) {
  let i, a, s = !1, c;
  const u = y(e), h = {};
  Se = h;
  const b = Array.from(t).sort((p, l) => Ne(l) - Ne(p));
  function d() {
    const p = o(), l = r.multiScrollIfNeeded();
    if (!l && c && Math.abs(c.x - p.x) < bt && Math.abs(c.y - p.y) < bt) {
      Pe = Le(u, d, n);
      return;
    }
    if (yn(e)) {
      g(() => "off document"), gn(e);
      return;
    }
    c = p;
    let f = !1;
    for (const D of b) {
      l && Ze();
      const _ = vn(p, D);
      if (_ === null)
        continue;
      const { index: w } = _;
      if (f = !0, D !== i) {
        if (i && dn(i, e, D), Se !== h) return;
        ln(D, _, e), i = D;
      } else w !== a && (fn(D, _, e), a = w);
      break;
    }
    !f && s && i ? (un(i, e), i = void 0, a = void 0, s = !1) : s = !0, Se === h && (Pe = Le(u, d, n));
  }
  d();
}
function An() {
  g(() => "unobserving"), Se = void 0, ve(Pe), Pe = void 0, Ze();
}
const pe = 30;
function _n() {
  let e;
  function t() {
    e = { directionObj: void 0, stepPx: 0 };
  }
  t();
  function n(i) {
    const { directionObj: a, stepPx: s } = e;
    a && (i.scrollBy(a.x * s, a.y * s), y(i).requestAnimationFrame(() => n(i)));
  }
  function r(i) {
    return pe - i;
  }
  function o(i, a) {
    if (!a)
      return !1;
    const s = On(i, a), c = !!e.directionObj;
    if (s === null)
      return c && t(), !1;
    let [u, h] = [!1, !1];
    return a.scrollHeight > a.clientHeight && (s.bottom < pe ? (u = !0, e.directionObj = { x: 0, y: 1 }, e.stepPx = r(s.bottom)) : s.top < pe && (u = !0, e.directionObj = { x: 0, y: -1 }, e.stepPx = r(s.top)), !c && u) || a.scrollWidth > a.clientWidth && (s.right < pe ? (h = !0, e.directionObj = { x: 1, y: 0 }, e.stepPx = r(s.right)) : s.left < pe && (h = !0, e.directionObj = { x: -1, y: 0 }, e.stepPx = r(s.left)), !c && h) ? (n(a), !0) : (t(), !1);
  }
  return {
    scrollIfNeeded: o,
    resetScrolling: t
  };
}
function On(e, t) {
  const n = t === t.ownerDocument.scrollingElement ? {
    top: 0,
    bottom: y(t).innerHeight,
    left: 0,
    right: y(t).innerWidth
  } : t.getBoundingClientRect();
  return Ee(e, n) ? {
    top: e.y - n.top,
    bottom: n.bottom - e.y,
    left: e.x - n.left,
    right: n.right - e.x
  } : null;
}
function Rn(e = [], t) {
  g(() => "creating multi-scroller");
  const n = xn(e), r = Array.from(n).sort((s, c) => Ne(c) - Ne(s)), { scrollIfNeeded: o, resetScrolling: i } = _n();
  function a() {
    const s = t();
    if (!s || !r)
      return !1;
    const c = r.filter(
      (u) => Ee(s, u.getBoundingClientRect()) || u === u.ownerDocument.scrollingElement
    );
    for (let u = 0; u < c.length; u++)
      if (o(s, c[u]))
        return !0;
    return !1;
  }
  return {
    multiScrollIfNeeded: n.size > 0 ? a : () => !1,
    destroy: () => i()
  };
}
function Sn(e) {
  if (!e)
    return [];
  const t = [];
  let n = e;
  for (; n; ) {
    const { overflow: r } = y(n).getComputedStyle(n);
    r.split(" ").some((o) => o.includes("auto") || o.includes("scroll")) && t.push(n), n = n.parentElement;
  }
  return t;
}
function xn(e) {
  const t = /* @__PURE__ */ new Set();
  for (let n of e) {
    Sn(n).forEach((o) => t.add(o));
    const { scrollingElement: r } = n.ownerDocument;
    (r.scrollHeight > r.clientHeight || r.scrollWidth > r.clientHeight) && t.add(r);
  }
  return t;
}
function Ln(e) {
  const t = e.cloneNode(!0), n = [], r = e.tagName === "SELECT", o = r ? [e] : [...e.querySelectorAll("select")];
  for (const s of o)
    n.push(s.value);
  if (o.length > 0) {
    const s = r ? [t] : [...t.querySelectorAll("select")];
    for (let c = 0; c < s.length; c++) {
      const u = s[c], h = n[c], b = u.querySelector(`option[value="${h}"`);
      b && b.setAttribute("selected", !0);
    }
  }
  const i = e.tagName === "CANVAS", a = i ? [e] : [...e.querySelectorAll("canvas")];
  if (a.length > 0) {
    const s = i ? [t] : [...t.querySelectorAll("canvas")];
    for (let c = 0; c < s.length; c++) {
      const u = a[c], h = s[c];
      h.width = u.width, h.height = u.height, u.width > 0 && u.height > 0 && h.getContext("2d").drawImage(u, 0, 0);
    }
  }
  return t;
}
const ne = Object.freeze({
  // This flag exists as a workaround for issue 454 (basically a browser bug) - seems like these rect values take time to update when in grid layout. Setting it to true can cause strange behaviour in the REPL for non-grid zones, see issue 470
  USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT: "USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT"
}), $t = {
  [ne.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT]: !1
};
function Tr(e, t) {
  if (!ne[e])
    throw new Error(`Can't set non existing feature flag ${e}! Supported flags: ${Object.keys(ne)}`);
  $t[e] = !!t;
}
function zt(e) {
  if (!ne[e])
    throw new Error(`Can't get non existing feature flag ${e}! Supported flags: ${Object.keys(ne)}`);
  return $t[e];
}
const Nn = 0.2;
function ee(e) {
  return `${e} ${Nn}s ease`;
}
function Gt(e) {
  const t = e.style.transitionProperty.split(",").map((n) => n.trim());
  t.includes("all") || (t.includes("width") || (e.style.transition += `, ${ee("width")}`), t.includes("height") || (e.style.transition += `, ${ee("height")}`));
}
function Cn(e, t) {
  const n = e.getBoundingClientRect(), r = y(e), o = Ln(e);
  kt(e, o), o.id = Dn, o.style.position = "fixed";
  let i = n.top, a = n.left;
  if (o.style.top = `${i}px`, o.style.left = `${a}px`, t) {
    const s = Pt(n);
    i -= s.y - t.y, a -= s.x - t.x, r.setTimeout(() => {
      o.style.top = `${i}px`, o.style.left = `${a}px`;
    }, 0);
  }
  return o.style.margin = "0", o.style.boxSizing = "border-box", o.style.height = `${n.height}px`, o.style.width = `${n.width}px`, o.style.transition = `${ee("top")}, ${ee("left")}, ${ee("background-color")}, ${ee("opacity")}, ${ee("color")} `, r.setTimeout(() => Gt(o), 0), o.style.zIndex = "9999", o.style.cursor = "grabbing", o;
}
function Mn(e) {
  e.style.cursor = "grab";
}
function Pn(e, t, n, r) {
  Gt(e), kt(t, e);
  const o = t.getBoundingClientRect(), i = e.getBoundingClientRect(), a = y(e).getComputedStyle(e), s = parseFloat(a.left), c = parseFloat(a.top), u = o.width - i.width, h = o.height - i.height;
  if (u || h) {
    const b = {
      left: i.width ? (n - i.left) / i.width : 0,
      top: i.height ? (r - i.top) / i.height : 0
    };
    zt(ne.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) || (e.style.height = `${o.height}px`, e.style.width = `${o.width}px`), e.style.left = `${s - b.left * u}px`, e.style.top = `${c - b.top * h}px`;
  }
}
function kt(e, t) {
  const n = y(e).getComputedStyle(e);
  Array.from(n).filter(
    (r) => r.startsWith("background") || r.startsWith("padding") || r.startsWith("font") || r.startsWith("text") || r.startsWith("align") || r.startsWith("justify") || r.startsWith("display") || r.startsWith("flex") || r.startsWith("border") || r === "opacity" || r === "color" || r === "list-style-type" || // copying with and height to make up for rect update timing issues in some browsers
    zt(ne.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) && (r === "width" || r === "height")
  ).forEach((r) => t.style.setProperty(r, n.getPropertyValue(r), n.getPropertyPriority(r)));
}
function Fn(e, t) {
  e.draggable = !1, e.ondragstart = () => !1, t ? (e.style.userSelect = "", e.style.WebkitUserSelect = "", e.style.cursor = "") : (e.style.userSelect = "none", e.style.WebkitUserSelect = "none", e.style.cursor = "grab");
}
function Bt(e) {
  e.style.display = "none", e.style.position = "fixed", e.style.zIndex = "-5";
}
function $n(e) {
  e.style.visibility = "hidden", e.setAttribute(fe, "true");
}
function Ut(e) {
  e.style.visibility = "", e.removeAttribute(fe);
}
function et(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((i) => {
      r.style[i] = o[i];
    }), n(r).forEach((i) => r.classList.add(i));
  });
}
function lt(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((i) => {
      r.style[i] = "";
    }), n(r).forEach((i) => r.classList.contains(i) && r.classList.remove(i));
  });
}
function zn(e) {
  const t = e.style.minHeight, n = y(e).getComputedStyle(e);
  e.style.minHeight = n.getPropertyValue("height");
  const r = e.style.minWidth;
  return e.style.minWidth = n.getPropertyValue("width"), function() {
    e.style.minHeight = t, e.style.minWidth = r;
  };
}
const Gn = "--any--", kn = 100, Bn = 20, Re = 3, Un = 80, Tt = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
}, vt = "data-is-dnd-original-dragged-item";
let S, I, z, ye, E, We, ge, L, Z, x, W = !1, Ie = !1, dt, Oe = !1, ie = [], be, j, De = !1, ut = !1, Y, X = /* @__PURE__ */ new Set(), m, Ae;
const te = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), me = /* @__PURE__ */ new WeakMap();
function Yn(e, t) {
  g(() => "registering drop-zone if absent"), te.has(t) || te.set(t, /* @__PURE__ */ new Set()), te.get(t).has(e) || (te.get(t).add(e), Nt());
}
function wt(e, t) {
  const n = te.get(t);
  !n || !n.delete(e) || (Ct(), n.size === 0 && te.delete(t));
}
function ft(e) {
  return Array.from(te.get(e) || []).filter((t) => t.ownerDocument.defaultView === m);
}
function Zn() {
  g(() => "watching dragged element");
  const e = ft(ye);
  if (e.length === 0) return;
  X.size > 0 && tt(), X = new Set(e);
  for (const o of X)
    o.addEventListener(Be, Yt), o.addEventListener(_e, Zt), o.addEventListener(Ue, Wt);
  m.addEventListener(at, re);
  const t = Math.max(...Array.from(X).map((o) => R.get(o).dropAnimationDurationMs)), n = t === 0 ? Bn : Math.max(t, kn);
  be = Rn(X, () => x);
  const r = ut ? () => ({
    x: x.x + m.scrollX,
    y: x.y + m.scrollY
  }) : () => Ft(I);
  In(I, X, n * 1.07, be, r);
}
function tt() {
  g(() => "unwatching dragged element");
  for (const e of X)
    e.removeEventListener(Be, Yt), e.removeEventListener(_e, Zt), e.removeEventListener(Ue, Wt);
  X = /* @__PURE__ */ new Set(), m.removeEventListener(at, re), be && (be.destroy(), be = void 0), An();
}
function He(e) {
  return e.findIndex((t) => !!t[we]);
}
function Wn(e) {
  return {
    ...e,
    [we]: !0,
    [A]: mn,
    [qe]: e[A]
  };
}
function Yt(e) {
  g(() => ["dragged entered", e.currentTarget, e.detail]);
  let { items: t, dropFromOthersDisabled: n } = R.get(e.currentTarget);
  if (n && e.currentTarget !== E) {
    g(() => "ignoring dragged entered because drop is currently disabled");
    return;
  }
  if (Oe = !1, t = t.filter((o) => !o[we]), g(() => `dragged entered items ${M(t)}`), E !== e.currentTarget) {
    const i = R.get(E).items.filter((a) => !a[we]);
    if (Q(E, i, {
      trigger: P.DRAGGED_ENTERED_ANOTHER,
      id: z[A],
      source: F.POINTER
    }), !W) return;
  }
  const { index: r } = e.detail.indexObj;
  L = e.currentTarget, t.splice(r, 0, ge), Q(e.currentTarget, t, { trigger: P.DRAGGED_ENTERED, id: z[A], source: F.POINTER });
}
function Zt(e) {
  if (!W) return;
  g(() => ["dragged left", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = R.get(e.currentTarget);
  if (n && e.currentTarget !== E && e.currentTarget !== L) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t], o = He(r);
  o !== -1 && r.splice(o, 1);
  const i = L;
  L = void 0;
  const { type: a, theOtherDz: s } = e.detail;
  if (a === Ce.OUTSIDE_OF_ANY || a === Ce.LEFT_FOR_ANOTHER && s !== E && R.get(s).dropFromOthersDisabled) {
    g(() => "dragged left all, putting shadow element back in the origin dz"), Oe = !0, L = E;
    const c = i === E ? r : [...R.get(E).items];
    if (c.splice(We, 0, ge), Q(E, c, {
      trigger: P.DRAGGED_LEFT_ALL,
      id: z[A],
      source: F.POINTER
    }), !W) return;
  }
  Q(e.currentTarget, r, {
    trigger: P.DRAGGED_LEFT,
    id: z[A],
    source: F.POINTER
  });
}
function Wt(e) {
  g(() => ["dragged is over index", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = R.get(e.currentTarget);
  if (n && e.currentTarget !== E) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t];
  Oe = !1;
  const { index: o } = e.detail.indexObj, i = He(r);
  i !== -1 && r.splice(i, 1), r.splice(o, 0, ge), Q(e.currentTarget, r, { trigger: P.DRAGGED_OVER_INDEX, id: z[A], source: F.POINTER });
}
function Fe(e) {
  e.preventDefault();
  const t = e.touches ? e.touches[0] : e;
  x = { x: t.clientX, y: t.clientY }, I.style.transform = `translate3d(${x.x - Z.x}px, ${x.y - Z.y}px, 0)`;
}
function re() {
  g(() => "dropped"), Ie = !0, m.removeEventListener("mousemove", Fe), m.removeEventListener("touchmove", Fe), m.removeEventListener("mouseup", re), m.removeEventListener("touchend", re), tt(), Mn(I), L || (g(() => "element was dropped right after it left origin but before entering somewhere else"), L = E), g(() => ["dropped in dz", L]);
  let { items: e, type: t } = R.get(L);
  lt(
    ft(t),
    (o) => R.get(o).dropTargetStyle,
    (o) => R.get(o).dropTargetClasses
  );
  let n = He(e);
  n === -1 && L === E && (n = We), e = e.map((o) => o[we] ? z : o);
  function r() {
    tt(), dt(), ue(L, e, {
      trigger: Oe ? P.DROPPED_OUTSIDE_OF_ANY : P.DROPPED_INTO_ZONE,
      id: z[A],
      source: F.POINTER
    }), L !== E && ue(E, R.get(E).items, {
      trigger: P.DROPPED_INTO_ANOTHER,
      id: z[A],
      source: F.POINTER
    });
    const o = Array.from(L.children).find((i) => i.getAttribute(fe));
    o && Ut(o), Kn();
  }
  R.get(L).dropAnimationDisabled ? r() : Hn(n, r);
}
function Hn(e, t) {
  const n = e > -1 ? Je(L.children[e], !1) : Je(L, !1), r = {
    x: n.left - parseFloat(I.style.left),
    y: n.top - parseFloat(I.style.top)
  }, { dropAnimationDurationMs: o } = R.get(L), i = `transform ${o}ms ease`;
  I.style.transition = I.style.transition ? I.style.transition + "," + i : i, I.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`, Ae = { timeout: Le(m, Ht, o), finalize: t };
}
function Ht() {
  const { finalize: e } = Ae;
  Ae = void 0, e();
}
function Vt() {
  g(() => "the drag's window is going away"), Ie || re(), Ae && (ve(Ae.timeout), Ht());
}
function Vn(e, t) {
  const n = { dz: e, destroy: t };
  ie.push(n), y(e).requestAnimationFrame(() => {
    ie.includes(n) && (Bt(e), e.ownerDocument.body.appendChild(e));
  });
}
function Kn() {
  I && I.remove && I.remove(), S && S.remove && S.remove(), I = void 0, S = void 0, z = void 0, ye = void 0, E = void 0, We = void 0, ge = void 0, L = void 0, Z = void 0, x = void 0, W = !1, Ie = !1, dt = void 0, Oe = !1, m.removeEventListener("pagehide", Vt), m = void 0, ve(j), j = void 0, De = !1, ut = !1, Y = void 0, ie.length && (g(() => ["will destroy zones that were removed during drag", ie]), ie.forEach(({ dz: e, destroy: t }) => {
    t(), e.remove();
  }), ie = []);
}
function jn(e, t) {
  let n = !1, r = !1;
  const o = {
    items: void 0,
    type: void 0,
    flipDurationMs: 0,
    dragDisabled: !1,
    morphDisabled: !1,
    dropFromOthersDisabled: !1,
    dropTargetStyle: Tt,
    dropTargetClasses: [],
    transformDraggedElement: () => {
    },
    centreDraggedOnCursor: !1,
    useCursorForDetection: !1,
    dropAnimationDisabled: !1,
    delayTouchStartMs: 0
  };
  g(() => [`dndzone good to go options: ${M(t)}, config: ${M(o)}`, { node: e }]);
  function i() {
    m.addEventListener("mousemove", u, { passive: !1 }), m.addEventListener("touchmove", u, { passive: !1, capture: !1 }), m.addEventListener("mouseup", c, { passive: !1 }), m.addEventListener("touchend", c, { passive: !1 }), m.addEventListener("pagehide", s);
  }
  function a() {
    m.removeEventListener("mousemove", u), m.removeEventListener("touchmove", u), m.removeEventListener("mouseup", c), m.removeEventListener("touchend", c), m.removeEventListener("pagehide", s), j && (ve(j), j = void 0, De = !1);
  }
  function s() {
    Y === e && (a(), m = void 0, Y = void 0, S = void 0, Z = void 0, x = void 0);
  }
  function c(l) {
    if (Y === e && (s(), l.type === "touchend")) {
      const f = new (y(l.target)).Event("click", {
        bubbles: !0,
        cancelable: !0
      });
      l.target.dispatchEvent(f);
    }
  }
  function u(l) {
    if (r || Y !== e) return;
    const f = !!l.touches, D = f ? l.touches[0] : l;
    if (f && o.delayTouchStartMs > 0 && !De) {
      x = { x: D.clientX, y: D.clientY }, (Math.abs(x.x - Z.x) >= Re || Math.abs(x.y - Z.y) >= Re) && (ve(j), j = void 0, c(l));
      return;
    }
    l.preventDefault(), x = { x: D.clientX, y: D.clientY }, (Math.abs(x.x - Z.x) >= Re || Math.abs(x.y - Z.y) >= Re) && b();
  }
  function h(l) {
    if (l.target !== l.currentTarget && (l.target.value !== void 0 || l.target.isContentEditable)) {
      g(() => "won't initiate drag on a nested input element");
      return;
    }
    if (l.button) {
      g(() => `ignoring none left click button: ${l.button}`);
      return;
    }
    if (r || W || Y) {
      g(() => "cannot start a new drag before finalizing the current drag or pending gesture");
      return;
    }
    const f = !!l.touches, D = f && o.delayTouchStartMs > 0;
    D || l.preventDefault(), l.stopPropagation(), Y = e;
    const _ = f ? l.touches[0] : l;
    if (Z = { x: _.clientX, y: _.clientY }, x = { ...Z }, S = l.currentTarget, m = y(S), D) {
      const w = S;
      De = !1, j = Le(
        m,
        () => {
          r || Y !== e || S !== w || (De = !0, b());
        },
        o.delayTouchStartMs
      );
    }
    i();
  }
  function b() {
    if (r || Y !== e || W || !S?.parentElement) {
      s();
      return;
    }
    a(), Y = void 0, g(() => [`drag start config: ${M(o)}`, S]), W = !0, Ze(), E = S.parentElement;
    const l = Array.prototype.indexOf.call(E.children, S);
    We = l;
    const f = E.closest("dialog") || E.closest("[popover]") || E.getRootNode(), D = f.body || f, { items: _, type: w, centreDraggedOnCursor: T, useCursorForDetection: k } = o, B = [..._];
    z = B[l], ye = w, ge = Wn(z), ut = k, I = Cn(S, T && x), D.appendChild(I);
    function G() {
      if (!(!I || Ie))
        if (S.parentElement)
          m.requestAnimationFrame(G);
        else {
          if (S.setAttribute(vt, !0), D.appendChild(S), Zn(), !I) return;
          Bt(S), I.focus();
        }
    }
    m.requestAnimationFrame(G), et(
      ft(o.type).filter((v) => v === E || !R.get(v).dropFromOthersDisabled),
      (v) => R.get(v).dropTargetStyle,
      (v) => R.get(v).dropTargetClasses
    ), B.splice(l, 1, ge), dt = zn(E), m.addEventListener("mousemove", Fe, { passive: !1 }), m.addEventListener("touchmove", Fe, { passive: !1, capture: !1 }), m.addEventListener("mouseup", re, { passive: !1 }), m.addEventListener("touchend", re, { passive: !1 }), m.addEventListener("pagehide", Vt), Q(E, B, { trigger: P.DRAG_STARTED, id: z[A], source: F.POINTER });
  }
  function d(l = !1) {
    const f = W ? He(o.items) : -1, D = f === -1 ? -1 : Array.prototype.findIndex.call(e.children, (w) => w.hasAttribute(fe)), _ = !l && D !== -1 && D !== f;
    for (let w = 0; w < e.children.length; w++) {
      const T = e.children[w];
      if (Fn(T, o.dragDisabled), w === f && !_) {
        o.morphDisabled || Pn(I, T, x.x, x.y), o.transformDraggedElement(I, z, w), $n(T);
        continue;
      }
      l && f !== -1 && T.hasAttribute(fe) && Ut(T), T.removeEventListener("mousedown", me.get(T)), T.removeEventListener("touchstart", me.get(T)), o.dragDisabled || (T.addEventListener("mousedown", h), T.addEventListener("touchstart", h), me.set(T, h));
    }
    _ && (g(() => "the rows have not caught up with the items yet, will mark the shadow element in a microtask"), y(e).queueMicrotask(() => {
      r || d(!0);
    }));
  }
  function p({
    items: l = void 0,
    flipDurationMs: f = 0,
    type: D = Gn,
    dragDisabled: _ = !1,
    morphDisabled: w = !1,
    dropFromOthersDisabled: T = !1,
    dropTargetStyle: k = Tt,
    dropTargetClasses: B = [],
    transformDraggedElement: G = () => {
    },
    centreDraggedOnCursor: v = !1,
    useCursorForDetection: tn = !1,
    dropAnimationDisabled: nn = !1,
    delayTouchStart: he = !1
  }) {
    const rn = W && e.ownerDocument.defaultView === m, Dt = e === E || o.type === ye && !o.dropFromOthersDisabled, Et = e === E || D === ye && !T;
    o.dropAnimationDurationMs = f;
    let Ve = 0;
    he === !0 ? Ve = Un : typeof he == "number" && isFinite(he) && he >= 0 && (Ve = he), o.delayTouchStartMs = Ve, o.type && D !== o.type && wt(e, o.type), o.type = D, o.items = [...l], o.dragDisabled = _, o.morphDisabled = w, o.transformDraggedElement = G, o.centreDraggedOnCursor = v, o.useCursorForDetection = tn, o.dropAnimationDisabled = nn, n && rn && !Ie && (Dt !== Et || !on(k, o.dropTargetStyle) || !sn(B, o.dropTargetClasses)) && (Dt && lt(
      [e],
      () => o.dropTargetStyle,
      () => o.dropTargetClasses
    ), Et && et(
      [e],
      () => k,
      () => B
    )), o.dropTargetStyle = k, o.dropTargetClasses = [...B], o.dropFromOthersDisabled = T, R.set(e, o), Yn(e, D), d(), n = !0;
  }
  return p(t), {
    update: (l) => {
      g(() => `pointer dndzone will update newOptions: ${M(l)}`), p(l);
    },
    destroy: () => {
      if (r) return;
      r = !0, s();
      for (const f of e.children)
        f.removeEventListener("mousedown", me.get(f)), f.removeEventListener("touchstart", me.get(f));
      function l() {
        g(() => "pointer dndzone will destroy");
        const f = R.get(e);
        f && (wt(e, f.type), R.delete(e));
      }
      W && !e.closest(`[${vt}]`) ? (g(() => "pointer dndzone will be scheduled for destruction"), Vn(e, l)) : l();
    }
  };
}
const nt = {
  DND_ZONE_ACTIVE: "dnd-zone-active",
  DND_ZONE_DRAG_DISABLED: "dnd-zone-drag-disabled"
}, gt = {
  [nt.DND_ZONE_ACTIVE]: "zoneActiveInstruction",
  [nt.DND_ZONE_DRAG_DISABLED]: "zoneDragDisabledInstruction"
}, se = {
  dragStarted: ({ itemLabel: e, zoneLabel: t, canMoveBetweenZones: n }) => `Started dragging item ${e}. Use the arrow keys to move it within its list ${t}` + (n ? ", or tab to another list in order to move the item into it" : ""),
  movedToPosition: ({ itemLabel: e, zoneLabel: t, position: n }) => `Moved item ${e} to position ${n} in the list ${t}`,
  movedToZoneEnd: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the end of the list ${t}`,
  movedToZoneStart: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the beginning of the list ${t}`,
  dropped: ({ itemLabel: e }) => `Stopped dragging item ${e}`,
  zoneActiveInstruction: ({ keyboardDragTrigger: e }) => `Tab to one the items and press ${hn[e]} to start dragging it`,
  zoneDragDisabledInstruction: "This is a disabled drag and drop list"
}, Xn = ["dragStarted", "movedToPosition", "movedToZoneEnd", "movedToZoneStart", "dropped"], qn = ["zoneActiveInstruction"], Jn = ["zoneDragDisabledInstruction"];
let rt = { ...se }, ht = { keyboardDragTrigger: ct };
const Qn = "dnd-action-aria-alert", K = /* @__PURE__ */ new Map();
function ot(e) {
  if (K.has(e))
    return;
  const t = e.createElement("div");
  (function() {
    t.id = Qn, t.style.position = "fixed", t.style.bottom = "0", t.style.left = "0", t.style.zIndex = "-5", t.style.opacity = "0", t.style.height = "0", t.style.width = "0", t.setAttribute("role", "alert");
  })(), e.body.prepend(t), K.forEach((n, r) => !r.defaultView && K.delete(r)), K.set(e, t), Object.entries(gt).forEach(
    ([n, r]) => e.body.prepend(nr(e, n, pt(r, ht)))
  );
}
function er(e) {
  return Ye ? null : (e = e || document, e.readyState !== "loading" ? ot(e) : e.addEventListener("DOMContentLoaded", () => ot(e), { once: !0 }), { ...nt });
}
function tr(e) {
  if (Ye) return;
  e = e || document;
  const t = K.get(e);
  t && (Object.keys(gt).forEach((n) => e.getElementById(n)?.remove()), t.remove(), K.delete(e));
}
function nr(e, t, n) {
  const r = e.createElement("div");
  return r.id = t, Kt(r, n), r.style.display = "none", r.style.position = "fixed", r.style.zIndex = "-5", r;
}
function Kt(e, t) {
  e.replaceChildren();
  const n = e.ownerDocument.createElement("p");
  n.textContent = t, e.appendChild(n);
}
function rr(e, t) {
  if (Ye) return;
  t = t || document, K.has(t) || ot(t);
  const n = K.get(t);
  n.innerHTML = "";
  const r = t.createTextNode(e);
  n.appendChild(r), n.style.display = "none", n.style.display = "inline";
}
function vr(e) {
  if (e == null)
    rt = { ...se };
  else {
    if (typeof e != "object" || Array.isArray(e))
      throw new Error(`setAriaStrings expects an object or null but instead got a ${typeof e}, ${M(e)}`);
    Object.keys(e).forEach((t) => {
      if (!Object.prototype.hasOwnProperty.call(se, t))
        throw new Error(`Can't set non existing aria string ${t}! Supported strings: ${Object.keys(se)}`);
      const n = e[t];
      if (Xn.includes(t) && typeof n != "function")
        throw new Error(`${t} should be a function but instead it is a ${typeof n}, ${M(n)}`);
      if (qn.includes(t) && typeof n != "string" && typeof n != "function")
        throw new Error(`${t} should be a string or a function but instead it is a ${typeof n}, ${M(n)}`);
      if (Jn.includes(t) && typeof n != "string")
        throw new Error(`${t} should be a string but instead it is a ${typeof n}, ${M(n)}`);
    }), rt = { ...se, ...e };
  }
  jt();
}
function It(e, t, n) {
  const r = e[t];
  return typeof r == "function" ? r(n) : r;
}
function pt(e, t) {
  try {
    return It(rt, e, t);
  } catch (n) {
    g(() => [`aria string formatter for "${e}" threw, falling back to the default`, n]);
    try {
      return It(se, e, t);
    } catch (r) {
      return g(() => [`default aria string formatter for "${e}" also threw`, r]), "";
    }
  }
}
function jt() {
  Ye || K.forEach(
    (e, t) => Object.entries(gt).forEach(([n, r]) => {
      const o = t.getElementById(n);
      o && Kt(o, pt(r, ht));
    })
  );
}
function or(e) {
  ht = { ...e }, jt();
}
function ce(e, t, n) {
  rr(pt(e, t), n);
}
let xe = ct;
function wr(e) {
  if (e == null)
    xe = ct;
  else {
    if (typeof e != "string" || !Object.prototype.hasOwnProperty.call(Xe, e))
      throw new Error(
        `setKeyboardDragTrigger expects one of ${Object.keys(Xe).map((t) => `"${t}"`).join(", ")} or null but instead got a ${typeof e}, ${M(e)}`
      );
    xe = e;
  }
  or({ keyboardDragTrigger: xe });
}
function Xt(e) {
  return Xe[xe].includes(e);
}
const ir = "--any--", At = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
};
let C = !1, le, N, H = "", V, $, q = "", $e;
const ze = /* @__PURE__ */ new WeakSet(), Ke = /* @__PURE__ */ new WeakMap(), je = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), J = /* @__PURE__ */ new Map(), Ge = /* @__PURE__ */ new Map(), ke = /* @__PURE__ */ new Map();
let st;
function sr(e) {
  const t = [e];
  for (let n = e.defaultView?.frameElement; n && t[t.length - 1] !== document; n = y(n).frameElement)
    t.push(n.ownerDocument);
  return t;
}
function ar(e) {
  const t = sr(e.ownerDocument);
  t.forEach((n, r) => {
    let o = ke.get(n);
    if (!o) {
      g(() => "adding global keydown and click handlers");
      const i = { keydown: lr, click: dr, pagehide: ur };
      o = { win: n.defaultView, zoneCount: 0, documentCount: 0, handlers: {} }, Object.entries(i).forEach(([a, s]) => {
        o.handlers[a] = (c) => s(c), o.win?.addEventListener(a, o.handlers[a]);
      }), ke.set(n, o);
    }
    o.documentCount++, r === 0 && o.zoneCount++ === 0 && (st = er(n));
  }), Ge.set(e, t);
}
function qt(e) {
  const t = Ge.get(e);
  t && (Ge.delete(e), t.forEach((n, r) => {
    const o = ke.get(n);
    r === 0 && --o.zoneCount === 0 && tr(n), !(--o.documentCount > 0) && (g(() => "removing global keydown and click handlers"), ke.delete(n), Object.entries(o.handlers).forEach(([i, a]) => o.win?.removeEventListener(i, a)));
  }));
}
function cr(e, t) {
  g(() => "registering drop-zone if absent"), J.has(t) || J.set(t, /* @__PURE__ */ new Set()), J.get(t).has(e) || (J.get(t).add(e), Nt()), Ge.get(e)?.[0] !== e.ownerDocument && (qt(e), ar(e));
}
function _t(e, t) {
  g(() => "unregistering drop-zone"), C && N === e && oe();
  const n = J.get(t);
  !n || !n.delete(e) || (Ct(), n.size === 0 && J.delete(t), qt(e));
}
function lr(e) {
  if (C)
    switch (e.key) {
      case "Escape": {
        oe();
        break;
      }
    }
}
function dr(e) {
  C && (ze.has(e.currentTarget.document.activeElement) || (g(() => "clicked outside of any draggable"), oe()));
}
function ur(e) {
  C && N && y(N) === e.currentTarget && (g(() => "the focused zone's window is going away"), oe());
}
function Te(e, t = $e) {
  return e.ownerDocument === t;
}
function fr(e, t) {
  const n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
  return n.top < r.top || n.left < r.left;
}
function mt(e) {
  const t = O.get(e);
  return t.type === le && !t.dropFromOthersDisabled && !V.contains(e) && Te(e);
}
function Jt(e) {
  return e !== N && mt(e) ? 0 : -1;
}
function gr() {
  O.forEach((e, t) => {
    t.tabIndex = Jt(t);
  });
}
function hr() {
  return O.get(N)?.items.some((t) => t[A] === $) ? !0 : (g(() => "dragged item is gone, dropping"), oe(), !1);
}
function Ot(e) {
  if (g(() => "zone focus"), !C) return;
  const t = e.currentTarget;
  if (t === N || !mt(t) || !hr()) return;
  const n = N, r = $;
  H = t.getAttribute("aria-label") || "";
  const { items: o } = O.get(N), i = o.find((h) => h[A] === $), a = o.indexOf(i), s = o.splice(a, 1)[0], { items: c, autoAriaDisabled: u } = O.get(t);
  fr(t, N) ? (c.push(s), u || ce(
    "movedToZoneEnd",
    {
      itemLabel: q,
      zoneLabel: H,
      position: c.length,
      count: c.length
    },
    t.ownerDocument
  )) : (c.unshift(s), u || ce(
    "movedToZoneStart",
    {
      itemLabel: q,
      zoneLabel: H,
      position: 1,
      count: c.length
    },
    t.ownerDocument
  )), C && (N = t), ue(n, o, { trigger: P.DROPPED_INTO_ANOTHER, id: r, source: F.KEYBOARD }), O.has(t) && ue(t, c, { trigger: P.DROPPED_INTO_ZONE, id: r, source: F.KEYBOARD });
}
function Qt() {
  it.forEach(({ update: e }, t) => e(O.get(t)));
}
function oe(e = !0) {
  if (!C || !N) return;
  g(() => "drop");
  const t = N, n = O.get(t), r = $, o = le;
  if (!n) return;
  const i = q, a = H, s = $e;
  if (V = null, $ = null, q = "", le = null, N = null, H = "", $e = void 0, C = !1, !n.autoAriaDisabled) {
    const h = n.items, b = h.findIndex((d) => d[A] === r);
    ce(
      "dropped",
      {
        itemLabel: i,
        zoneLabel: a,
        position: (b < 0 ? 0 : b) + 1,
        count: h.length
      },
      t.ownerDocument
    );
  }
  const { activeElement: c } = t.ownerDocument;
  ze.has(c) && c.blur(), e && Q(t, n.items, {
    trigger: P.DRAG_STOPPED,
    id: r,
    source: F.KEYBOARD
  });
  const u = J.get(o);
  u && lt(
    Array.from(u).filter((h) => Te(h, s)),
    (h) => O.get(h).dropTargetStyle,
    (h) => O.get(h).dropTargetClasses
  ), Qt();
}
function pr(e, t) {
  let n = !1;
  const r = {
    items: void 0,
    type: void 0,
    dragDisabled: !1,
    zoneTabIndex: 0,
    zoneItemTabIndex: 0,
    dropFromOthersDisabled: !1,
    dropTargetStyle: At,
    dropTargetClasses: [],
    autoAriaDisabled: !1
  };
  function o(d, p, l) {
    d.length <= 1 || d.splice(l, 1, d.splice(p, 1, d[l])[0]);
  }
  function i(d) {
    return C && e === N && Te(e) && d.currentTarget === V && d.target === V;
  }
  function a(d) {
    switch (g(() => ["handling key down", d.key]), d.key) {
      case "Enter":
      case " ": {
        if (!Xt(d.key) || (d.target.disabled !== void 0 || d.target.href || d.target.isContentEditable) && !ze.has(d.target))
          return;
        d.preventDefault(), d.stopPropagation(), C ? oe() : s(d);
        break;
      }
      case "ArrowDown":
      case "ArrowRight": {
        if (!i(d)) return;
        d.preventDefault(), d.stopPropagation();
        const { items: p } = O.get(e), l = Array.from(e.children), f = l.indexOf(d.currentTarget);
        if (g(() => ["arrow down", f]), f < l.length - 1) {
          if (r.autoAriaDisabled || ce(
            "movedToPosition",
            {
              itemLabel: q,
              zoneLabel: H,
              position: f + 2,
              count: p.length
            },
            e.ownerDocument
          ), !i(d)) break;
          o(p, f, f + 1), ue(e, p, { trigger: P.DROPPED_INTO_ZONE, id: $, source: F.KEYBOARD });
        }
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        if (!i(d)) return;
        d.preventDefault(), d.stopPropagation();
        const { items: p } = O.get(e), f = Array.from(e.children).indexOf(d.currentTarget);
        if (g(() => ["arrow up", f]), f > 0) {
          if (r.autoAriaDisabled || ce(
            "movedToPosition",
            {
              itemLabel: q,
              zoneLabel: H,
              position: f,
              count: p.length
            },
            e.ownerDocument
          ), !i(d)) break;
          o(p, f, f - 1), ue(e, p, { trigger: P.DROPPED_INTO_ZONE, id: $, source: F.KEYBOARD });
        }
        break;
      }
    }
  }
  function s(d) {
    g(() => "drag start"), u(d.currentTarget), N = e, H = e.getAttribute("aria-label") || "", le = r.type, C = !0, $e = e.ownerDocument;
    const p = Array.from(J.get(r.type)).filter((l) => l === N || mt(l));
    if (et(
      p,
      (l) => O.get(l).dropTargetStyle,
      (l) => O.get(l).dropTargetClasses
    ), !r.autoAriaDisabled) {
      const l = O.get(e).items, f = l.findIndex((D) => D[A] === $);
      ce(
        "dragStarted",
        {
          itemLabel: q,
          zoneLabel: H,
          position: (f < 0 ? 0 : f) + 1,
          count: l.length,
          canMoveBetweenZones: p.length > 1
        },
        e.ownerDocument
      );
    }
    C && (Q(e, O.get(e).items, { trigger: P.DRAG_STARTED, id: $, source: F.KEYBOARD }), Qt());
  }
  function c(d) {
    C && d.currentTarget !== V && (d.stopPropagation(), oe(!1), s(d));
  }
  function u(d) {
    const { items: p } = O.get(e), l = Array.from(e.children), f = l.indexOf(d);
    V = d, V.tabIndex = r.zoneItemTabIndex, $ = p[f][A], q = l[f].getAttribute("aria-label") || "";
  }
  function h({
    items: d = [],
    type: p = ir,
    dragDisabled: l = !1,
    zoneTabIndex: f = 0,
    zoneItemTabIndex: D = 0,
    dropFromOthersDisabled: _ = !1,
    dropTargetStyle: w = At,
    dropTargetClasses: T = [],
    autoAriaDisabled: k = !1
  }) {
    r.items = [...d], r.dragDisabled = l, r.dropFromOthersDisabled = _, r.zoneTabIndex = f, r.zoneItemTabIndex = D, r.dropTargetStyle = w, r.dropTargetClasses = T, r.autoAriaDisabled = k, r.type && p !== r.type && _t(e, r.type), r.type = p, cr(e, p), k || (e.setAttribute("role", "list"), e.setAttribute("aria-describedby", l ? st.DND_ZONE_DRAG_DISABLED : st.DND_ZONE_ACTIVE)), O.set(e, r);
    let B = !1;
    C ? (B = Te(e) && r.type === le && r.items.some((G) => G[A] === $) && e !== N, B && (N = e, H = e.getAttribute("aria-label") || ""), e.tabIndex = Jt(e)) : e.tabIndex = r.zoneTabIndex, e.addEventListener("focus", Ot);
    for (let G = 0; G < e.children.length; G++) {
      const v = e.children[G];
      ze.add(v), v.tabIndex = C ? -1 : r.zoneItemTabIndex, k || v.setAttribute("role", "listitem"), v.removeEventListener("keydown", Ke.get(v)), v.removeEventListener("click", je.get(v)), l || (v.addEventListener("keydown", a), Ke.set(v, a), v.addEventListener("click", c), je.set(v, c)), C && Te(e) && r.type === le && r.items[G]?.[A] === $ && (g(() => ["focusing on", { i: G, focusedItemId: $ }]), V = v, V.tabIndex = r.zoneItemTabIndex, v.focus());
    }
    B && C && gr();
  }
  h(t);
  const b = {
    update: (d) => {
      g(() => `keyboard dndzone will update newOptions: ${M(d)}`), h(d);
    },
    destroy: () => {
      if (!n) {
        n = !0, g(() => "keyboard dndzone will destroy"), e.removeEventListener("focus", Ot);
        for (const d of e.children)
          d.removeEventListener("keydown", Ke.get(d)), d.removeEventListener("click", je.get(d));
        _t(e, r.type), O.delete(e), it.delete(e);
      }
    }
  };
  return it.set(e, b), b;
}
function mr(e, t) {
  if (Dr(e))
    return {
      update: () => {
      },
      destroy: () => {
      }
    };
  Rt(t);
  const n = jn(e, t), r = pr(e, t);
  return {
    update: (o) => {
      Rt(o), n.update(o), r.update(o);
    },
    destroy: () => {
      n.destroy(), r.destroy();
    }
  };
}
function Dr(e) {
  return !!e.closest(`[${pn}="true"]`);
}
function Rt(e) {
  const {
    items: t,
    flipDurationMs: n,
    type: r,
    dragDisabled: o,
    morphDisabled: i,
    dropFromOthersDisabled: a,
    zoneTabIndex: s,
    zoneItemTabIndex: c,
    dropTargetStyle: u,
    dropTargetClasses: h,
    transformDraggedElement: b,
    autoAriaDisabled: d,
    centreDraggedOnCursor: p,
    useCursorForDetection: l,
    delayTouchStart: f,
    dropAnimationDisabled: D,
    ..._
  } = e;
  if (Object.keys(_).length > 0 && console.warn("dndzone will ignore unknown options", _), !t)
    throw new Error("no 'items' key provided to dndzone");
  const w = t.find((T) => !(A in T));
  if (w)
    throw new Error(`missing '${A}' property for item ${M(w)}`);
  if (h && !Array.isArray(h))
    throw new Error(`dropTargetClasses should be an array but instead it is a ${typeof h}, ${M(h)}`);
  if (s && !St(s))
    throw new Error(`zoneTabIndex should be a number but instead it is a ${typeof s}, ${M(s)}`);
  if (c && !St(c))
    throw new Error(`zoneItemTabIndex should be a number but instead it is a ${typeof c}, ${M(c)}`);
  if (f !== void 0 && f !== !1) {
    const T = f === !0, k = typeof f == "number" && isFinite(f) && f >= 0;
    if (!T && !k)
      throw new Error(
        `delayTouchStart should be a boolean (true/false) or a non-negative number but instead it is a ${typeof f}, ${M(
          f
        )}`
      );
  }
}
function St(e) {
  return !isNaN(e) && function(t) {
    return (t | 0) === t;
  }(parseFloat(e));
}
function en(e) {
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
const U = en(!0), de = en(!1);
function xt() {
  return {
    dragDisabled: de.get() || U.get(),
    zoneItemTabIndex: -1
  };
}
function Ir(e, t) {
  de.set(t?.dragDisabled ?? !1);
  let n = t;
  const r = mr(e, {
    ...n,
    ...xt()
  });
  function o() {
    r.update({
      ...n,
      ...xt()
    });
  }
  U.subscribe(o);
  function i(s) {
    const {
      info: { source: c, trigger: u }
    } = s.detail;
    c === F.KEYBOARD && u === P.DRAG_STOPPED && U.set(!0);
  }
  function a(s) {
    const {
      info: { source: c }
    } = s.detail;
    c === F.POINTER && U.set(!0);
  }
  return e.addEventListener("consider", i), e.addEventListener("finalize", a), {
    update: (s) => {
      n = s, de.set(n?.dragDisabled ?? !1), o();
    },
    destroy: () => {
      r.destroy(), e.removeEventListener("consider", i), e.removeEventListener("finalize", a), U.unsubscribe(o);
    }
  };
}
function Ar(e) {
  e.setAttribute("role", "button");
  let t;
  function n(a) {
    a.preventDefault(), U.set(!1), t = y(e), t.addEventListener("mouseup", o), t.addEventListener("touchend", o), t.addEventListener("pagehide", o);
  }
  function r(a) {
    Xt(a.key) && U.set(!1);
  }
  function o() {
    U.set(!0), t.removeEventListener("mouseup", o), t.removeEventListener("touchend", o), t.removeEventListener("pagehide", o);
  }
  const i = () => {
    const a = de.get(), s = U.get();
    a ? (e.tabIndex = -1, e.style.cursor = "") : (e.tabIndex = s ? 0 : -1, e.style.cursor = s ? "grab" : "grabbing");
  };
  return de.subscribe(i), U.subscribe(i), e.addEventListener("mousedown", n), e.addEventListener("touchstart", n), e.addEventListener("keydown", r), {
    update: () => {
    },
    destroy: () => {
      e.removeEventListener("mousedown", n), e.removeEventListener("touchstart", n), e.removeEventListener("keydown", r), de.unsubscribe(i), U.unsubscribe(i);
    }
  };
}
export {
  Dn as DRAGGED_ELEMENT_ID,
  ne as FEATURE_FLAG_NAMES,
  qe as SHADOW_BACKUP_ID_PROPERTY_NAME,
  we as SHADOW_ITEM_MARKER_PROPERTY_NAME,
  mn as SHADOW_PLACEHOLDER_ITEM_ID,
  F as SOURCES,
  P as TRIGGERS,
  rr as alertToScreenReader,
  mr as dndzone,
  Ar as dragHandle,
  Ir as dragHandleZone,
  yr as getOriginallySuppliedItemId,
  Er as overrideItemIdKeyNameBeforeInitialisingDndZones,
  vr as setAriaStrings,
  br as setDebugMode,
  Tr as setFeatureFlag,
  wr as setKeyboardDragTrigger
};
//# sourceMappingURL=index.mjs.map
