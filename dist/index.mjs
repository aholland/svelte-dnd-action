function D(e) {
  return e.ownerDocument.defaultView || window;
}
function Ce(e, t, n) {
  return { win: e, id: e.setTimeout(t, n) };
}
function ve(e) {
  e && e.win.clearTimeout(e.id);
}
function P(e) {
  return JSON.stringify(e, null, 2);
}
function Me(e) {
  if (!e)
    throw new Error("cannot get depth of a falsy node");
  return Ct(e, 0);
}
function Ct(e, t = 0) {
  return e.parentElement ? Ct(e.parentElement, t + 1) : t - 1;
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
function he(e, t, n) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(an, {
      detail: { items: t, info: n }
    })
  );
}
function te(e, t, n) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(cn, {
      detail: { items: t, info: n }
    })
  );
}
const Ye = "draggedEntered", Oe = "draggedLeft", Ze = "draggedOverIndex", lt = "draggedLeftDocument", Pe = {
  LEFT_FOR_ANOTHER: "leftForAnother",
  OUTSIDE_OF_ANY: "outsideOfAny"
};
function ln(e, t, n) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(Ye, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function dn(e, t, n) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(Oe, {
      detail: { draggedEl: t, type: Pe.LEFT_FOR_ANOTHER, theOtherDz: n }
    })
  );
}
function un(e, t) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(Oe, {
      detail: { draggedEl: t, type: Pe.OUTSIDE_OF_ANY }
    })
  );
}
function fn(e, t, n) {
  e.dispatchEvent(
    new (D(e)).CustomEvent(Ze, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function gn(e) {
  const t = D(e);
  t.dispatchEvent(
    new t.CustomEvent(lt, {
      detail: { draggedEl: e }
    })
  );
}
const F = {
  DRAG_STARTED: "dragStarted",
  DRAGGED_ENTERED: Ye,
  DRAGGED_ENTERED_ANOTHER: "dragEnteredAnother",
  DRAGGED_OVER_INDEX: Ze,
  DRAGGED_LEFT: Oe,
  DRAGGED_LEFT_ALL: "draggedLeftAll",
  DROPPED_INTO_ZONE: "droppedIntoZone",
  DROPPED_INTO_ANOTHER: "droppedIntoAnother",
  DROPPED_OUTSIDE_OF_ANY: "droppedOutsideOfAny",
  DRAG_STOPPED: "dragStopped"
}, $ = {
  POINTER: "pointer",
  KEYBOARD: "keyboard"
}, Je = {
  space: [" "],
  enter: ["Enter"],
  space_or_enter: [" ", "Enter"]
}, dt = "space_or_enter", hn = {
  space: "space-bar",
  enter: "enter",
  space_or_enter: "space-bar or enter"
}, Ie = "isDndShadowItem", pe = "data-is-dnd-shadow-item-internal", pn = "data-is-dnd-shadow-item-hint", mn = "id:dnd-shadow-placeholder-0000", Dn = "dnd-action-dragged-el", Qe = "dndShadowBackupId";
let T = "id", Fe = 0;
function Mt() {
  Fe++;
}
function Pt() {
  if (Fe === 0)
    throw new Error("Bug! trying to decrement when there are no dropzones");
  Fe--;
}
function Er(e) {
  if (Fe > 0)
    throw new Error("can only override the id key before initialising any dndzone");
  if (typeof e != "string")
    throw new Error("item id key has to be a string");
  g(() => ["overriding item id key name", e]), T = e;
}
function yr(e) {
  return e[Qe] ? e[Qe] : e[T];
}
const We = typeof window > "u";
let g = () => {
};
function br(e) {
  e ? g = (t, n = console.debug) => {
    const r = t();
    Array.isArray(r) ? n(...r) : n(r);
  } : g = () => {
  };
}
function et(e, t = !0) {
  let n;
  const r = t ? bn(e) : e.getBoundingClientRect(), i = D(e).getComputedStyle(e), o = i.transform;
  if (o) {
    let a, s, c, f;
    if (o.startsWith("matrix3d("))
      n = o.slice(9, -1).split(/, /), a = +n[0], s = +n[5], c = +n[12], f = +n[13];
    else if (o.startsWith("matrix("))
      n = o.slice(7, -1).split(/, /), a = +n[0], s = +n[3], c = +n[4], f = +n[5];
    else
      return r;
    const h = i.transformOrigin, y = r.left - c - (1 - a) * parseFloat(h), w = r.top - f - (1 - s) * parseFloat(h.slice(h.indexOf(" ") + 1)), l = a ? r.width / a : e.offsetWidth, d = s ? r.height / s : e.offsetHeight;
    return {
      x: y,
      y: w,
      width: l,
      height: d,
      top: w,
      right: y + l,
      bottom: w + d,
      left: y
    };
  } else
    return r;
}
function tt(e) {
  const t = et(e), n = D(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function Ft(e) {
  const t = e.getBoundingClientRect(), n = D(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function $t(e) {
  return {
    x: (e.left + e.right) / 2,
    y: (e.top + e.bottom) / 2
  };
}
function En(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function be(e, t) {
  return e.y <= t.bottom && e.y >= t.top && e.x >= t.left && e.x <= t.right;
}
function zt(e) {
  return $t(Ft(e));
}
function Tt(e, t) {
  const n = zt(t);
  return En(e, n);
}
function yn(e) {
  const t = Ft(e), { documentElement: n } = e.ownerDocument;
  return t.right < 0 || t.left > n.scrollWidth || t.bottom < 0 || t.top > n.scrollHeight;
}
function bn(e) {
  const t = e.getBoundingClientRect();
  let n = {
    top: t.top,
    bottom: t.bottom,
    left: t.left,
    right: t.right
  }, r = !1, i = !1, o = e.parentElement;
  for (; o && o !== e.ownerDocument.body; ) {
    const a = D(o).getComputedStyle(o), s = a.overflowY, c = a.overflowX, f = s === "scroll" || s === "auto", h = c === "scroll" || c === "auto";
    if (f || h) {
      const y = o.getBoundingClientRect();
      if (f) {
        const w = Math.max(n.top, y.top), l = Math.min(n.bottom, y.bottom);
        (w !== n.top || l !== n.bottom) && (r = !0), n.top = w, n.bottom = l;
      }
      if (h) {
        const w = Math.max(n.left, y.left), l = Math.min(n.right, y.right);
        (w !== n.left || l !== n.right) && (i = !0), n.left = w, n.right = l;
      }
    }
    o = o.parentElement;
  }
  return r || i ? {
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
function He() {
  g(() => "resetting indexes cache"), ue = /* @__PURE__ */ new Map();
}
He();
function Tn(e) {
  const t = Array.from(e.children).findIndex((n) => n.getAttribute(pe));
  if (t >= 0)
    return ue.has(e) || ue.set(e, /* @__PURE__ */ new Map()), ue.get(e).set(t, tt(e.children[t])), t;
}
function wn(e, t) {
  const n = tt(t);
  if (!be(e, n))
    return null;
  const r = t.children;
  if (r.length === 0)
    return { index: 0, isProximityBased: !0 };
  const i = Tn(t);
  for (let s = 0; s < r.length; s++) {
    const c = tt(r[s]);
    if (be(e, c)) {
      const f = ue.has(t) && ue.get(t).get(s);
      return f && !be(e, f) ? { index: i, isProximityBased: !1 } : { index: s, isProximityBased: !1 };
    }
  }
  let o = Number.MAX_VALUE, a;
  for (let s = 0; s < r.length; s++) {
    const c = Tt(e, r[s]);
    c < o && (o = c, a = s);
  }
  if (r.length > 0) {
    const s = r.length, f = r[s - 1].cloneNode(!1);
    f.style.visibility = "hidden", f.style.pointerEvents = "none", t.appendChild(f), Tt(e, f) < o && (a = s), t.removeChild(f);
  }
  return { index: a, isProximityBased: !0 };
}
const vn = 200, wt = 10;
let $e, Le;
function In(e, t, n = vn, r, i) {
  let o, a, s = !1, c;
  const f = D(e), h = {};
  Le = h;
  const y = Array.from(t).sort((l, d) => Me(d) - Me(l));
  function w() {
    const l = i(), d = r.multiScrollIfNeeded();
    if (!d && c && Math.abs(c.x - l.x) < wt && Math.abs(c.y - l.y) < wt) {
      $e = Ce(f, w, n);
      return;
    }
    if (yn(e)) {
      g(() => "off document"), gn(e);
      return;
    }
    c = l;
    let u = !1;
    for (const p of y) {
      d && He();
      const v = wn(l, p);
      if (v === null)
        continue;
      const { index: I } = v;
      if (u = !0, p !== o) {
        if (o && dn(o, e, p), Le !== h) return;
        ln(p, v, e), o = p;
      } else I !== a && (fn(p, v, e), a = I);
      break;
    }
    !u && s && o ? (un(o, e), o = void 0, a = void 0, s = !1) : s = !0, Le === h && ($e = Ce(f, w, n));
  }
  w();
}
function An() {
  g(() => "unobserving"), Le = void 0, ve($e), $e = void 0, He();
}
const De = 30;
function _n() {
  let e;
  function t() {
    e = { directionObj: void 0, stepPx: 0 };
  }
  t();
  function n(o) {
    const { directionObj: a, stepPx: s } = e;
    a && (o.scrollBy(a.x * s, a.y * s), D(o).requestAnimationFrame(() => n(o)));
  }
  function r(o) {
    return De - o;
  }
  function i(o, a) {
    if (!a)
      return !1;
    const s = On(o, a), c = !!e.directionObj;
    if (s === null)
      return c && t(), !1;
    let [f, h] = [!1, !1];
    return a.scrollHeight > a.clientHeight && (s.bottom < De ? (f = !0, e.directionObj = { x: 0, y: 1 }, e.stepPx = r(s.bottom)) : s.top < De && (f = !0, e.directionObj = { x: 0, y: -1 }, e.stepPx = r(s.top)), !c && f) || a.scrollWidth > a.clientWidth && (s.right < De ? (h = !0, e.directionObj = { x: 1, y: 0 }, e.stepPx = r(s.right)) : s.left < De && (h = !0, e.directionObj = { x: -1, y: 0 }, e.stepPx = r(s.left)), !c && h) ? (n(a), !0) : (t(), !1);
  }
  return {
    scrollIfNeeded: i,
    resetScrolling: t
  };
}
function On(e, t) {
  const n = t === t.ownerDocument.scrollingElement ? {
    top: 0,
    bottom: D(t).innerHeight,
    left: 0,
    right: D(t).innerWidth
  } : t.getBoundingClientRect();
  return be(e, n) ? {
    top: e.y - n.top,
    bottom: n.bottom - e.y,
    left: e.x - n.left,
    right: n.right - e.x
  } : null;
}
function Rn(e = [], t) {
  g(() => "creating multi-scroller");
  const n = xn(e), r = Array.from(n).sort((s, c) => Me(c) - Me(s)), { scrollIfNeeded: i, resetScrolling: o } = _n();
  function a() {
    const s = t();
    if (!s || !r)
      return !1;
    const c = r.filter(
      (f) => be(s, f.getBoundingClientRect()) || f === f.ownerDocument.scrollingElement
    );
    for (let f = 0; f < c.length; f++)
      if (i(s, c[f]))
        return !0;
    return !1;
  }
  return {
    multiScrollIfNeeded: n.size > 0 ? a : () => !1,
    destroy: () => o()
  };
}
function Sn(e) {
  if (!e)
    return [];
  const t = [];
  let n = e;
  for (; n; ) {
    const { overflow: r } = D(n).getComputedStyle(n);
    r.split(" ").some((i) => i.includes("auto") || i.includes("scroll")) && t.push(n), n = n.parentElement;
  }
  return t;
}
function xn(e) {
  const t = /* @__PURE__ */ new Set();
  for (let n of e) {
    Sn(n).forEach((i) => t.add(i));
    const { scrollingElement: r } = n.ownerDocument;
    (r.scrollHeight > r.clientHeight || r.scrollWidth > r.clientHeight) && t.add(r);
  }
  return t;
}
function Ln(e) {
  const t = e.cloneNode(!0), n = [], r = e.tagName === "SELECT", i = r ? [e] : [...e.querySelectorAll("select")];
  for (const s of i)
    n.push(s.value);
  if (i.length > 0) {
    const s = r ? [t] : [...t.querySelectorAll("select")];
    for (let c = 0; c < s.length; c++) {
      const f = s[c], h = n[c], y = f.querySelector(`option[value="${h}"`);
      y && y.setAttribute("selected", !0);
    }
  }
  const o = e.tagName === "CANVAS", a = o ? [e] : [...e.querySelectorAll("canvas")];
  if (a.length > 0) {
    const s = o ? [t] : [...t.querySelectorAll("canvas")];
    for (let c = 0; c < s.length; c++) {
      const f = a[c], h = s[c];
      h.width = f.width, h.height = f.height, f.width > 0 && f.height > 0 && h.getContext("2d").drawImage(f, 0, 0);
    }
  }
  return t;
}
const oe = Object.freeze({
  // This flag exists as a workaround for issue 454 (basically a browser bug) - seems like these rect values take time to update when in grid layout. Setting it to true can cause strange behaviour in the REPL for non-grid zones, see issue 470
  USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT: "USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT"
}), Gt = {
  [oe.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT]: !1
};
function Tr(e, t) {
  if (!oe[e])
    throw new Error(`Can't set non existing feature flag ${e}! Supported flags: ${Object.keys(oe)}`);
  Gt[e] = !!t;
}
function kt(e) {
  if (!oe[e])
    throw new Error(`Can't get non existing feature flag ${e}! Supported flags: ${Object.keys(oe)}`);
  return Gt[e];
}
const Nn = 0.2;
function ne(e) {
  return `${e} ${Nn}s ease`;
}
function Bt(e) {
  const t = e.style.transitionProperty.split(",").map((n) => n.trim());
  t.includes("all") || (t.includes("width") || (e.style.transition += `, ${ne("width")}`), t.includes("height") || (e.style.transition += `, ${ne("height")}`));
}
function Cn(e, t) {
  const n = e.getBoundingClientRect(), r = D(e), i = Ln(e);
  Ut(e, i), i.id = Dn, i.style.position = "fixed";
  let o = n.top, a = n.left;
  if (i.style.top = `${o}px`, i.style.left = `${a}px`, t) {
    const s = $t(n);
    o -= s.y - t.y, a -= s.x - t.x, r.setTimeout(() => {
      i.style.top = `${o}px`, i.style.left = `${a}px`;
    }, 0);
  }
  return i.style.margin = "0", i.style.boxSizing = "border-box", i.style.height = `${n.height}px`, i.style.width = `${n.width}px`, i.style.transition = `${ne("top")}, ${ne("left")}, ${ne("background-color")}, ${ne("opacity")}, ${ne("color")} `, r.setTimeout(() => Bt(i), 0), i.style.zIndex = "9999", i.style.cursor = "grabbing", i;
}
function Mn(e) {
  e.style.cursor = "grab";
}
function Pn(e, t, n, r) {
  Bt(e), Ut(t, e);
  const i = t.getBoundingClientRect(), o = e.getBoundingClientRect(), a = D(e).getComputedStyle(e), s = parseFloat(a.left), c = parseFloat(a.top), f = i.width - o.width, h = i.height - o.height;
  if (f || h) {
    const y = {
      left: o.width ? (n - o.left) / o.width : 0,
      top: o.height ? (r - o.top) / o.height : 0
    };
    kt(oe.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) || (e.style.height = `${i.height}px`, e.style.width = `${i.width}px`), e.style.left = `${s - y.left * f}px`, e.style.top = `${c - y.top * h}px`;
  }
}
function Ut(e, t) {
  const n = D(e).getComputedStyle(e);
  Array.from(n).filter(
    (r) => r.startsWith("background") || r.startsWith("padding") || r.startsWith("font") || r.startsWith("text") || r.startsWith("align") || r.startsWith("justify") || r.startsWith("display") || r.startsWith("flex") || r.startsWith("border") || r === "opacity" || r === "color" || r === "list-style-type" || // copying with and height to make up for rect update timing issues in some browsers
    kt(oe.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) && (r === "width" || r === "height")
  ).forEach((r) => t.style.setProperty(r, n.getPropertyValue(r), n.getPropertyPriority(r)));
}
function Fn(e, t) {
  e.draggable = !1, e.ondragstart = () => !1, t ? (e.style.userSelect = "", e.style.WebkitUserSelect = "", e.style.cursor = "") : (e.style.userSelect = "none", e.style.WebkitUserSelect = "none", e.style.cursor = "grab");
}
function Yt(e) {
  e.style.display = "none", e.style.position = "fixed", e.style.zIndex = "-5";
}
function $n(e) {
  e.style.visibility = "hidden", e.setAttribute(pe, "true");
}
function Zt(e) {
  e.style.visibility = "", e.removeAttribute(pe);
}
function nt(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const i = t(r);
    Object.keys(i).forEach((o) => {
      r.style[o] = i[o];
    }), n(r).forEach((o) => r.classList.add(o));
  });
}
function ut(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const i = t(r);
    Object.keys(i).forEach((o) => {
      r.style[o] = "";
    }), n(r).forEach((o) => r.classList.contains(o) && r.classList.remove(o));
  });
}
function zn(e) {
  const t = e.style.minHeight, n = D(e).getComputedStyle(e);
  e.style.minHeight = n.getPropertyValue("height");
  const r = e.style.minWidth;
  return e.style.minWidth = n.getPropertyValue("width"), function() {
    e.style.minHeight = t, e.style.minWidth = r;
  };
}
const Gn = "--any--", kn = 100, Bn = 20, xe = 3, Un = 80, vt = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
}, It = "data-is-dnd-original-dragged-item";
let L, A, G, Te, E, Ve, me, C, W, N, H = !1, Ae = !1, ft, Re = !1, ce = [], we, q, ye = !1, gt = !1, Z, J = /* @__PURE__ */ new Set(), m, _e;
const re = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new WeakMap();
function Yn(e, t) {
  g(() => "registering drop-zone if absent"), re.has(t) || re.set(t, /* @__PURE__ */ new Set()), re.get(t).has(e) || (re.get(t).add(e), Mt());
}
function At(e, t) {
  const n = re.get(t);
  !n || !n.delete(e) || (Pt(), n.size === 0 && re.delete(t));
}
function ht(e) {
  return Array.from(re.get(e) || []).filter((t) => t.ownerDocument.defaultView === m);
}
function Zn() {
  g(() => "watching dragged element");
  const e = ht(Te);
  if (e.length === 0) return;
  J.size > 0 && rt(), J = new Set(e);
  for (const i of J)
    i.addEventListener(Ye, Wt), i.addEventListener(Oe, Ht), i.addEventListener(Ze, Vt);
  m.addEventListener(lt, se);
  const t = Math.max(...Array.from(J).map((i) => S.get(i).dropAnimationDurationMs)), n = t === 0 ? Bn : Math.max(t, kn);
  we = Rn(J, () => N);
  const r = gt ? () => ({
    x: N.x + m.scrollX,
    y: N.y + m.scrollY
  }) : () => zt(A);
  In(A, J, n * 1.07, we, r);
}
function rt() {
  g(() => "unwatching dragged element");
  for (const e of J)
    e.removeEventListener(Ye, Wt), e.removeEventListener(Oe, Ht), e.removeEventListener(Ze, Vt);
  J = /* @__PURE__ */ new Set(), m.removeEventListener(lt, se), we && (we.destroy(), we = void 0), An();
}
function Ke(e) {
  return e.findIndex((t) => !!t[Ie]);
}
function Wn(e) {
  return {
    ...e,
    [Ie]: !0,
    [T]: mn,
    [Qe]: e[T]
  };
}
function Wt(e) {
  g(() => ["dragged entered", e.currentTarget, e.detail]);
  let { items: t, dropFromOthersDisabled: n } = S.get(e.currentTarget);
  if (n && e.currentTarget !== E) {
    g(() => "ignoring dragged entered because drop is currently disabled");
    return;
  }
  if (Re = !1, t = t.filter((i) => !i[Ie]), g(() => `dragged entered items ${P(t)}`), E !== e.currentTarget) {
    const o = S.get(E).items.filter((a) => !a[Ie]);
    if (te(E, o, {
      trigger: F.DRAGGED_ENTERED_ANOTHER,
      id: G[T],
      source: $.POINTER
    }), !H) return;
  }
  const { index: r } = e.detail.indexObj;
  C = e.currentTarget, t.splice(r, 0, me), te(e.currentTarget, t, { trigger: F.DRAGGED_ENTERED, id: G[T], source: $.POINTER });
}
function Ht(e) {
  if (!H) return;
  g(() => ["dragged left", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = S.get(e.currentTarget);
  if (n && e.currentTarget !== E && e.currentTarget !== C) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t], i = Ke(r);
  i !== -1 && r.splice(i, 1);
  const o = C;
  C = void 0;
  const { type: a, theOtherDz: s } = e.detail;
  if (a === Pe.OUTSIDE_OF_ANY || a === Pe.LEFT_FOR_ANOTHER && s !== E && S.get(s).dropFromOthersDisabled) {
    g(() => "dragged left all, putting shadow element back in the origin dz"), Re = !0, C = E;
    const c = o === E ? r : [...S.get(E).items];
    if (c.splice(Ve, 0, me), te(E, c, {
      trigger: F.DRAGGED_LEFT_ALL,
      id: G[T],
      source: $.POINTER
    }), !H) return;
  }
  te(e.currentTarget, r, {
    trigger: F.DRAGGED_LEFT,
    id: G[T],
    source: $.POINTER
  });
}
function Vt(e) {
  g(() => ["dragged is over index", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = S.get(e.currentTarget);
  if (n && e.currentTarget !== E) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t];
  Re = !1;
  const { index: i } = e.detail.indexObj, o = Ke(r);
  o !== -1 && r.splice(o, 1), r.splice(i, 0, me), te(e.currentTarget, r, { trigger: F.DRAGGED_OVER_INDEX, id: G[T], source: $.POINTER });
}
function ze(e) {
  e.preventDefault();
  const t = e.touches ? e.touches[0] : e;
  N = { x: t.clientX, y: t.clientY }, A.style.transform = `translate3d(${N.x - W.x}px, ${N.y - W.y}px, 0)`;
}
function se() {
  g(() => "dropped"), Ae = !0, m.removeEventListener("mousemove", ze), m.removeEventListener("touchmove", ze), m.removeEventListener("mouseup", se), m.removeEventListener("touchend", se), rt(), Mn(A), C || (g(() => "element was dropped right after it left origin but before entering somewhere else"), C = E), g(() => ["dropped in dz", C]);
  let { items: e, type: t } = S.get(C);
  ut(
    ht(t),
    (i) => S.get(i).dropTargetStyle,
    (i) => S.get(i).dropTargetClasses
  );
  let n = Ke(e);
  n === -1 && C === E && (n = Ve), e = e.map((i) => i[Ie] ? G : i);
  function r() {
    rt(), ft(), he(C, e, {
      trigger: Re ? F.DROPPED_OUTSIDE_OF_ANY : F.DROPPED_INTO_ZONE,
      id: G[T],
      source: $.POINTER
    }), C !== E && he(E, S.get(E).items, {
      trigger: F.DROPPED_INTO_ANOTHER,
      id: G[T],
      source: $.POINTER
    });
    const i = Array.from(C.children).find((o) => o.getAttribute(pe));
    i && Zt(i), Kn();
  }
  S.get(C).dropAnimationDisabled ? r() : Hn(n, r);
}
function Hn(e, t) {
  const n = e > -1 ? et(C.children[e], !1) : et(C, !1), r = {
    x: n.left - parseFloat(A.style.left),
    y: n.top - parseFloat(A.style.top)
  }, { dropAnimationDurationMs: i } = S.get(C), o = `transform ${i}ms ease`;
  A.style.transition = A.style.transition ? A.style.transition + "," + o : o, A.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`, _e = { timeout: Ce(m, Kt, i), finalize: t };
}
function Kt() {
  const { finalize: e } = _e;
  _e = void 0, e();
}
function jt() {
  g(() => "the drag's window is going away"), Ae || se(), _e && (ve(_e.timeout), Kt());
}
function Vn(e, t) {
  const n = { dz: e, destroy: t };
  ce.push(n), D(e).requestAnimationFrame(() => {
    ce.includes(n) && (Yt(e), e.ownerDocument.body.appendChild(e));
  });
}
function Kn() {
  A && A.remove && A.remove(), L && L.remove && L.remove(), A = void 0, L = void 0, G = void 0, Te = void 0, E = void 0, Ve = void 0, me = void 0, C = void 0, W = void 0, N = void 0, H = !1, Ae = !1, ft = void 0, Re = !1, m.removeEventListener("pagehide", jt), m = void 0, ve(q), q = void 0, ye = !1, gt = !1, Z = void 0, ce.length && (g(() => ["will destroy zones that were removed during drag", ce]), ce.forEach(({ dz: e, destroy: t }) => {
    t(), e.remove();
  }), ce = []);
}
function jn(e, t) {
  let n = !1, r = !1;
  const i = {
    items: void 0,
    type: void 0,
    flipDurationMs: 0,
    dragDisabled: !1,
    morphDisabled: !1,
    dropFromOthersDisabled: !1,
    dropTargetStyle: vt,
    dropTargetClasses: [],
    transformDraggedElement: () => {
    },
    centreDraggedOnCursor: !1,
    useCursorForDetection: !1,
    dropAnimationDisabled: !1,
    delayTouchStartMs: 0
  };
  g(() => [`dndzone good to go options: ${P(t)}, config: ${P(i)}`, { node: e }]);
  function o() {
    m.addEventListener("mousemove", f, { passive: !1 }), m.addEventListener("touchmove", f, { passive: !1, capture: !1 }), m.addEventListener("mouseup", c, { passive: !1 }), m.addEventListener("touchend", c, { passive: !1 }), m.addEventListener("pagehide", s);
  }
  function a() {
    m.removeEventListener("mousemove", f), m.removeEventListener("touchmove", f), m.removeEventListener("mouseup", c), m.removeEventListener("touchend", c), m.removeEventListener("pagehide", s), q && (ve(q), q = void 0, ye = !1);
  }
  function s() {
    Z === e && (a(), m = void 0, Z = void 0, L = void 0, W = void 0, N = void 0);
  }
  function c(d) {
    if (Z === e && (s(), d.type === "touchend")) {
      const u = new (D(d.target)).Event("click", {
        bubbles: !0,
        cancelable: !0
      });
      d.target.dispatchEvent(u);
    }
  }
  function f(d) {
    if (r || Z !== e) return;
    const u = !!d.touches, p = u ? d.touches[0] : d;
    if (u && i.delayTouchStartMs > 0 && !ye) {
      N = { x: p.clientX, y: p.clientY }, (Math.abs(N.x - W.x) >= xe || Math.abs(N.y - W.y) >= xe) && (ve(q), q = void 0, c(d));
      return;
    }
    d.preventDefault(), N = { x: p.clientX, y: p.clientY }, (Math.abs(N.x - W.x) >= xe || Math.abs(N.y - W.y) >= xe) && y();
  }
  function h(d) {
    if (d.target !== d.currentTarget && (d.target.value !== void 0 || d.target.isContentEditable)) {
      g(() => "won't initiate drag on a nested input element");
      return;
    }
    if (d.button) {
      g(() => `ignoring none left click button: ${d.button}`);
      return;
    }
    if (r || H || Z) {
      g(() => "cannot start a new drag before finalizing the current drag or pending gesture");
      return;
    }
    const u = !!d.touches, p = u && i.delayTouchStartMs > 0;
    p || d.preventDefault(), d.stopPropagation(), Z = e;
    const v = u ? d.touches[0] : d;
    if (W = { x: v.clientX, y: v.clientY }, N = { ...W }, L = d.currentTarget, m = D(L), p) {
      const I = L;
      ye = !1, q = Ce(
        m,
        () => {
          r || Z !== e || L !== I || (ye = !0, y());
        },
        i.delayTouchStartMs
      );
    }
    o();
  }
  function y() {
    if (r || Z !== e || H || !L?.parentElement) {
      s();
      return;
    }
    a(), Z = void 0, g(() => [`drag start config: ${P(i)}`, L]), H = !0, He(), E = L.parentElement;
    const d = Array.prototype.indexOf.call(E.children, L);
    Ve = d;
    const u = E.closest("dialog") || E.closest("[popover]") || E.getRootNode(), p = u.body || u, { items: v, type: I, centreDraggedOnCursor: b, useCursorForDetection: K } = i, k = [...v];
    G = k[d], Te = I, me = Wn(G), gt = K, A = Cn(L, b && N), p.appendChild(A);
    function X() {
      if (!(!A || Ae))
        if (L.parentElement)
          m.requestAnimationFrame(X);
        else {
          if (L.setAttribute(It, !0), p.appendChild(L), Zn(), !A) return;
          Yt(L), A.focus();
        }
    }
    m.requestAnimationFrame(X), nt(
      ht(i.type).filter((B) => B === E || !S.get(B).dropFromOthersDisabled),
      (B) => S.get(B).dropTargetStyle,
      (B) => S.get(B).dropTargetClasses
    ), k.splice(d, 1, me), ft = zn(E), m.addEventListener("mousemove", ze, { passive: !1 }), m.addEventListener("touchmove", ze, { passive: !1, capture: !1 }), m.addEventListener("mouseup", se, { passive: !1 }), m.addEventListener("touchend", se, { passive: !1 }), m.addEventListener("pagehide", jt), te(E, k, { trigger: F.DRAG_STARTED, id: G[T], source: $.POINTER });
  }
  function w(d = !1) {
    const u = H ? Ke(i.items) : -1, p = u === -1 ? -1 : Array.prototype.findIndex.call(e.children, (I) => I.hasAttribute(pe)), v = !d && p !== -1 && p !== u;
    for (let I = 0; I < e.children.length; I++) {
      const b = e.children[I];
      if (Fn(b, i.dragDisabled), I === u && !v) {
        i.morphDisabled || Pn(A, b, N.x, N.y), i.transformDraggedElement(A, G, I), $n(b);
        continue;
      }
      d && u !== -1 && b.hasAttribute(pe) && Zt(b), b.removeEventListener("mousedown", Ee.get(b)), b.removeEventListener("touchstart", Ee.get(b)), i.dragDisabled || (b.addEventListener("mousedown", h), b.addEventListener("touchstart", h), Ee.set(b, h));
    }
    v && (g(() => "the rows have not caught up with the items yet, will mark the shadow element in a microtask"), D(e).queueMicrotask(() => {
      r || w(!0);
    }));
  }
  function l({
    items: d = void 0,
    flipDurationMs: u = 0,
    type: p = Gn,
    dragDisabled: v = !1,
    morphDisabled: I = !1,
    dropFromOthersDisabled: b = !1,
    dropTargetStyle: K = vt,
    dropTargetClasses: k = [],
    transformDraggedElement: X = () => {
    },
    centreDraggedOnCursor: B = !1,
    useCursorForDetection: Se = !1,
    dropAnimationDisabled: M = !1,
    delayTouchStart: _ = !1
  }) {
    const rn = H && e.ownerDocument.defaultView === m, yt = e === E || i.type === Te && !i.dropFromOthersDisabled, bt = e === E || p === Te && !b;
    i.dropAnimationDurationMs = u;
    let je = 0;
    _ === !0 ? je = Un : typeof _ == "number" && isFinite(_) && _ >= 0 && (je = _), i.delayTouchStartMs = je, i.type && p !== i.type && At(e, i.type), i.type = p, i.items = [...d], i.dragDisabled = v, i.morphDisabled = I, i.transformDraggedElement = X, i.centreDraggedOnCursor = B, i.useCursorForDetection = Se, i.dropAnimationDisabled = M, n && rn && !Ae && (yt !== bt || !on(K, i.dropTargetStyle) || !sn(k, i.dropTargetClasses)) && (yt && ut(
      [e],
      () => i.dropTargetStyle,
      () => i.dropTargetClasses
    ), bt && nt(
      [e],
      () => K,
      () => k
    )), i.dropTargetStyle = K, i.dropTargetClasses = [...k], i.dropFromOthersDisabled = b, S.set(e, i), Yn(e, p), w(), n = !0;
  }
  return l(t), {
    update: (d) => {
      g(() => `pointer dndzone will update newOptions: ${P(d)}`), l(d);
    },
    destroy: () => {
      if (r) return;
      r = !0, s();
      for (const u of e.children)
        u.removeEventListener("mousedown", Ee.get(u)), u.removeEventListener("touchstart", Ee.get(u));
      function d() {
        g(() => "pointer dndzone will destroy");
        const u = S.get(e);
        u && (At(e, u.type), S.delete(e));
      }
      H && !e.closest(`[${It}]`) ? (g(() => "pointer dndzone will be scheduled for destruction"), Vn(e, d)) : d();
    }
  };
}
const it = {
  DND_ZONE_ACTIVE: "dnd-zone-active",
  DND_ZONE_DRAG_DISABLED: "dnd-zone-drag-disabled"
}, pt = {
  [it.DND_ZONE_ACTIVE]: "zoneActiveInstruction",
  [it.DND_ZONE_DRAG_DISABLED]: "zoneDragDisabledInstruction"
}, le = {
  dragStarted: ({ itemLabel: e, zoneLabel: t, canMoveBetweenZones: n }) => `Started dragging item ${e}. Use the arrow keys to move it within its list ${t}` + (n ? ", or tab to another list in order to move the item into it" : ""),
  movedToPosition: ({ itemLabel: e, zoneLabel: t, position: n }) => `Moved item ${e} to position ${n} in the list ${t}`,
  movedToZoneEnd: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the end of the list ${t}`,
  movedToZoneStart: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the beginning of the list ${t}`,
  dropped: ({ itemLabel: e }) => `Stopped dragging item ${e}`,
  zoneActiveInstruction: ({ keyboardDragTrigger: e }) => `Tab to one the items and press ${hn[e]} to start dragging it`,
  zoneDragDisabledInstruction: "This is a disabled drag and drop list"
}, Xn = ["dragStarted", "movedToPosition", "movedToZoneEnd", "movedToZoneStart", "dropped"], qn = ["zoneActiveInstruction"], Jn = ["zoneDragDisabledInstruction"];
let ot = { ...le }, mt = { keyboardDragTrigger: dt };
const Qn = "dnd-action-aria-alert", j = /* @__PURE__ */ new Map();
function st(e) {
  if (j.has(e))
    return;
  const t = e.createElement("div");
  (function() {
    t.id = Qn, t.style.position = "fixed", t.style.bottom = "0", t.style.left = "0", t.style.zIndex = "-5", t.style.opacity = "0", t.style.height = "0", t.style.width = "0", t.setAttribute("role", "alert");
  })(), e.body.prepend(t), j.forEach((n, r) => !r.defaultView && j.delete(r)), j.set(e, t), Object.entries(pt).forEach(
    ([n, r]) => e.body.prepend(nr(e, n, Dt(r, mt)))
  );
}
function er(e) {
  return We ? null : (e = e || document, e.readyState !== "loading" ? st(e) : e.addEventListener("DOMContentLoaded", () => st(e), { once: !0 }), { ...it });
}
function tr(e) {
  if (We) return;
  e = e || document;
  const t = j.get(e);
  t && (Object.keys(pt).forEach((n) => e.getElementById(n)?.remove()), t.remove(), j.delete(e));
}
function nr(e, t, n) {
  const r = e.createElement("div");
  return r.id = t, Xt(r, n), r.style.display = "none", r.style.position = "fixed", r.style.zIndex = "-5", r;
}
function Xt(e, t) {
  e.replaceChildren();
  const n = e.ownerDocument.createElement("p");
  n.textContent = t, e.appendChild(n);
}
function rr(e, t) {
  if (We) return;
  t = t || document, j.has(t) || st(t);
  const n = j.get(t);
  n.innerHTML = "";
  const r = t.createTextNode(e);
  n.appendChild(r), n.style.display = "none", n.style.display = "inline";
}
function wr(e) {
  if (e == null)
    ot = { ...le };
  else {
    if (typeof e != "object" || Array.isArray(e))
      throw new Error(`setAriaStrings expects an object or null but instead got a ${typeof e}, ${P(e)}`);
    Object.keys(e).forEach((t) => {
      if (!Object.prototype.hasOwnProperty.call(le, t))
        throw new Error(`Can't set non existing aria string ${t}! Supported strings: ${Object.keys(le)}`);
      const n = e[t];
      if (Xn.includes(t) && typeof n != "function")
        throw new Error(`${t} should be a function but instead it is a ${typeof n}, ${P(n)}`);
      if (qn.includes(t) && typeof n != "string" && typeof n != "function")
        throw new Error(`${t} should be a string or a function but instead it is a ${typeof n}, ${P(n)}`);
      if (Jn.includes(t) && typeof n != "string")
        throw new Error(`${t} should be a string but instead it is a ${typeof n}, ${P(n)}`);
    }), ot = { ...le, ...e };
  }
  qt();
}
function _t(e, t, n) {
  const r = e[t];
  return typeof r == "function" ? r(n) : r;
}
function Dt(e, t) {
  try {
    return _t(ot, e, t);
  } catch (n) {
    g(() => [`aria string formatter for "${e}" threw, falling back to the default`, n]);
    try {
      return _t(le, e, t);
    } catch (r) {
      return g(() => [`default aria string formatter for "${e}" also threw`, r]), "";
    }
  }
}
function qt() {
  We || j.forEach(
    (e, t) => Object.entries(pt).forEach(([n, r]) => {
      const i = t.getElementById(n);
      i && Xt(i, Dt(r, mt));
    })
  );
}
function ir(e) {
  mt = { ...e }, qt();
}
function fe(e, t, n) {
  rr(Dt(e, t), n);
}
let Ne = dt;
function vr(e) {
  if (e == null)
    Ne = dt;
  else {
    if (typeof e != "string" || !Object.prototype.hasOwnProperty.call(Je, e))
      throw new Error(
        `setKeyboardDragTrigger expects one of ${Object.keys(Je).map((t) => `"${t}"`).join(", ")} or null but instead got a ${typeof e}, ${P(e)}`
      );
    Ne = e;
  }
  ir({ keyboardDragTrigger: Ne });
}
function Jt(e) {
  return Je[Ne].includes(e);
}
const or = "--any--", Ot = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
};
let O = !1, ie, x, V = "", U, z, Q = "", Ge;
const ke = /* @__PURE__ */ new WeakSet(), Xe = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Map(), Ue = /* @__PURE__ */ new Map();
let ct;
function sr(e) {
  const t = [e];
  for (let n = e.defaultView?.frameElement; n && t[t.length - 1] !== document; n = D(n).frameElement)
    t.push(n.ownerDocument);
  return t;
}
function ar(e) {
  const t = sr(e.ownerDocument);
  t.forEach((n, r) => {
    let i = Ue.get(n);
    if (!i) {
      g(() => "adding global keydown and click handlers");
      const o = { keydown: lr, click: dr, pagehide: ur };
      i = { win: n.defaultView, zoneCount: 0, documentCount: 0, handlers: {} }, Object.entries(o).forEach(([a, s]) => {
        i.handlers[a] = (c) => s(c), i.win?.addEventListener(a, i.handlers[a]);
      }), Ue.set(n, i);
    }
    i.documentCount++, r === 0 && i.zoneCount++ === 0 && (ct = er(n));
  }), Be.set(e, t);
}
function Qt(e) {
  const t = Be.get(e);
  t && (Be.delete(e), t.forEach((n, r) => {
    const i = Ue.get(n);
    r === 0 && --i.zoneCount === 0 && tr(n), !(--i.documentCount > 0) && (g(() => "removing global keydown and click handlers"), Ue.delete(n), Object.entries(i.handlers).forEach(([o, a]) => i.win?.removeEventListener(o, a)));
  }));
}
function cr(e, t) {
  g(() => "registering drop-zone if absent"), ee.has(t) || ee.set(t, /* @__PURE__ */ new Set()), ee.get(t).has(e) || (ee.get(t).add(e), Mt()), Be.get(e)?.[0] !== e.ownerDocument && (Qt(e), ar(e));
}
function Rt(e, t) {
  g(() => "unregistering drop-zone"), O && x === e && ae();
  const n = ee.get(t);
  !n || !n.delete(e) || (Pt(), n.size === 0 && ee.delete(t), Qt(e));
}
function lr(e) {
  if (O)
    switch (e.key) {
      case "Escape": {
        ae();
        break;
      }
    }
}
function dr(e) {
  O && (ke.has(e.currentTarget.document.activeElement) || (g(() => "clicked outside of any draggable"), ae()));
}
function ur(e) {
  O && x && D(x) === e.currentTarget && (g(() => "the focused zone's window is going away"), ae());
}
function de(e, t = Ge) {
  return e.ownerDocument === t;
}
function fr(e, t) {
  const n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
  return n.top < r.top || n.left < r.left;
}
function Et(e) {
  const t = R.get(e);
  return t.type === ie && !t.dropFromOthersDisabled && !U.contains(e) && de(e);
}
function en(e) {
  return e !== x && Et(e) ? 0 : -1;
}
function gr() {
  R.forEach((e, t) => {
    t.tabIndex = en(t);
  });
}
function hr() {
  return R.get(x)?.items.some((t) => t[T] === z) ? !0 : (g(() => "dragged item is gone, dropping"), ae(), !1);
}
function St(e) {
  if (g(() => "zone focus"), !O) return;
  const t = e.currentTarget;
  if (t === x || !Et(t) || !hr()) return;
  const n = x, r = z;
  V = t.getAttribute("aria-label") || "";
  const { items: i } = R.get(x), o = i.find((h) => h[T] === z), a = i.indexOf(o), s = i.splice(a, 1)[0], { items: c, autoAriaDisabled: f } = R.get(t);
  fr(t, x) ? (c.push(s), f || fe(
    "movedToZoneEnd",
    {
      itemLabel: Q,
      zoneLabel: V,
      position: c.length,
      count: c.length
    },
    t.ownerDocument
  )) : (c.unshift(s), f || fe(
    "movedToZoneStart",
    {
      itemLabel: Q,
      zoneLabel: V,
      position: 1,
      count: c.length
    },
    t.ownerDocument
  )), O && (x = t), he(n, i, { trigger: F.DROPPED_INTO_ANOTHER, id: r, source: $.KEYBOARD }), R.has(t) && he(t, c, { trigger: F.DROPPED_INTO_ZONE, id: r, source: $.KEYBOARD });
}
function tn() {
  at.forEach(({ update: e }, t) => e(R.get(t)));
}
function ae(e = !0) {
  if (!O || !x) return;
  g(() => "drop");
  const t = x, n = R.get(t), r = z, i = ie;
  if (!n) return;
  const o = Q, a = V, s = Ge;
  if (U = null, z = null, Q = "", ie = null, x = null, V = "", Ge = void 0, O = !1, !n.autoAriaDisabled) {
    const h = n.items, y = h.findIndex((w) => w[T] === r);
    fe(
      "dropped",
      {
        itemLabel: o,
        zoneLabel: a,
        position: (y < 0 ? 0 : y) + 1,
        count: h.length
      },
      t.ownerDocument
    );
  }
  const { activeElement: c } = t.ownerDocument;
  ke.has(c) && c.blur(), e && te(t, n.items, {
    trigger: F.DRAG_STOPPED,
    id: r,
    source: $.KEYBOARD
  });
  const f = ee.get(i);
  f && ut(
    Array.from(f).filter((h) => de(h, s)),
    (h) => R.get(h).dropTargetStyle,
    (h) => R.get(h).dropTargetClasses
  ), tn();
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
    dropTargetStyle: Ot,
    dropTargetClasses: [],
    autoAriaDisabled: !1
  };
  function i(l, d, u) {
    l.length <= 1 || l.splice(u, 1, l.splice(d, 1, l[u])[0]);
  }
  function o(l) {
    return O && e === x && de(e) && l.currentTarget === U && l.target === U;
  }
  function a(l) {
    switch (g(() => ["handling key down", l.key]), l.key) {
      case "Enter":
      case " ": {
        if (!Jt(l.key) || (l.target.disabled !== void 0 || l.target.href || l.target.isContentEditable) && !ke.has(l.target))
          return;
        l.preventDefault(), l.stopPropagation(), O ? ae() : s(l);
        break;
      }
      case "ArrowDown":
      case "ArrowRight": {
        if (!o(l)) return;
        l.preventDefault(), l.stopPropagation();
        const { items: d } = R.get(e), u = Array.from(e.children), p = u.indexOf(l.currentTarget);
        if (g(() => ["arrow down", p]), p < u.length - 1) {
          if (r.autoAriaDisabled || fe(
            "movedToPosition",
            {
              itemLabel: Q,
              zoneLabel: V,
              position: p + 2,
              count: d.length
            },
            e.ownerDocument
          ), !o(l)) break;
          i(d, p, p + 1), he(e, d, { trigger: F.DROPPED_INTO_ZONE, id: z, source: $.KEYBOARD });
        }
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        if (!o(l)) return;
        l.preventDefault(), l.stopPropagation();
        const { items: d } = R.get(e), p = Array.from(e.children).indexOf(l.currentTarget);
        if (g(() => ["arrow up", p]), p > 0) {
          if (r.autoAriaDisabled || fe(
            "movedToPosition",
            {
              itemLabel: Q,
              zoneLabel: V,
              position: p,
              count: d.length
            },
            e.ownerDocument
          ), !o(l)) break;
          i(d, p, p - 1), he(e, d, { trigger: F.DROPPED_INTO_ZONE, id: z, source: $.KEYBOARD });
        }
        break;
      }
    }
  }
  function s(l) {
    g(() => "drag start"), f(l.currentTarget), x = e, V = e.getAttribute("aria-label") || "", ie = r.type, O = !0, Ge = e.ownerDocument;
    const d = Array.from(ee.get(r.type)).filter((u) => u === x || Et(u));
    if (nt(
      d,
      (u) => R.get(u).dropTargetStyle,
      (u) => R.get(u).dropTargetClasses
    ), !r.autoAriaDisabled) {
      const u = R.get(e).items, p = u.findIndex((v) => v[T] === z);
      fe(
        "dragStarted",
        {
          itemLabel: Q,
          zoneLabel: V,
          position: (p < 0 ? 0 : p) + 1,
          count: u.length,
          canMoveBetweenZones: d.length > 1
        },
        e.ownerDocument
      );
    }
    O && (te(e, R.get(e).items, { trigger: F.DRAG_STARTED, id: z, source: $.KEYBOARD }), tn());
  }
  function c(l) {
    O && l.currentTarget !== U && (l.stopPropagation(), ae(!1), s(l));
  }
  function f(l) {
    const { items: d } = R.get(e), u = Array.from(e.children), p = u.indexOf(l);
    U = l, U.tabIndex = r.zoneItemTabIndex, z = d[p][T], Q = u[p].getAttribute("aria-label") || "";
  }
  function h(l, d) {
    g(() => ["focusing on", { idx: d, focusedItemId: z }]), U = l, U.tabIndex = r.zoneItemTabIndex, l.focus();
  }
  function y({
    items: l = [],
    type: d = or,
    dragDisabled: u = !1,
    zoneTabIndex: p = 0,
    zoneItemTabIndex: v = 0,
    dropFromOthersDisabled: I = !1,
    dropTargetStyle: b = Ot,
    dropTargetClasses: K = [],
    autoAriaDisabled: k = !1
  }) {
    r.items = [...l], r.dragDisabled = u, r.dropFromOthersDisabled = I, r.zoneTabIndex = p, r.zoneItemTabIndex = v, r.dropTargetStyle = b, r.dropTargetClasses = K, r.autoAriaDisabled = k, r.type && d !== r.type && Rt(e, r.type), r.type = d, cr(e, d), k || (e.setAttribute("role", "list"), e.setAttribute("aria-describedby", u ? ct.DND_ZONE_DRAG_DISABLED : ct.DND_ZONE_ACTIVE)), R.set(e, r);
    let X = !1;
    O ? (X = de(e) && r.type === ie && r.items.some((M) => M[T] === z) && e !== x, X && (x = e, V = e.getAttribute("aria-label") || ""), e.tabIndex = en(e)) : e.tabIndex = r.zoneTabIndex, e.addEventListener("focus", St);
    const B = O && de(e) && r.type === ie ? r.items.findIndex((M) => M[T] === z) : -1, Se = B !== -1 && U?.parentElement === e && e.children[B] !== U;
    for (let M = 0; M < e.children.length; M++) {
      const _ = e.children[M];
      ke.add(_), _.tabIndex = O ? -1 : r.zoneItemTabIndex, k || _.setAttribute("role", "listitem"), _.removeEventListener("keydown", Xe.get(_)), _.removeEventListener("click", qe.get(_)), u || (_.addEventListener("keydown", a), Xe.set(_, a), _.addEventListener("click", c), qe.set(_, c)), !Se && O && de(e) && r.type === ie && r.items[M]?.[T] === z && h(_, M);
    }
    Se && (g(() => "the rows have not caught up with the items yet, will find the grabbed row in a microtask"), D(e).queueMicrotask(() => {
      if (n || !O || x !== e) return;
      const M = r.items.findIndex((_) => _[T] === z);
      M !== -1 && e.children[M] && h(e.children[M], M);
    })), X && O && gr();
  }
  y(t);
  const w = {
    update: (l) => {
      g(() => `keyboard dndzone will update newOptions: ${P(l)}`), y(l);
    },
    destroy: () => {
      if (!n) {
        n = !0, g(() => "keyboard dndzone will destroy"), e.removeEventListener("focus", St);
        for (const l of e.children)
          l.removeEventListener("keydown", Xe.get(l)), l.removeEventListener("click", qe.get(l));
        Rt(e, r.type), R.delete(e), at.delete(e);
      }
    }
  };
  return at.set(e, w), w;
}
function mr(e, t) {
  if (Dr(e))
    return {
      update: () => {
      },
      destroy: () => {
      }
    };
  xt(t);
  const n = jn(e, t), r = pr(e, t);
  return {
    update: (i) => {
      xt(i), n.update(i), r.update(i);
    },
    destroy: () => {
      n.destroy(), r.destroy();
    }
  };
}
function Dr(e) {
  return !!e.closest(`[${pn}="true"]`);
}
function xt(e) {
  const {
    items: t,
    flipDurationMs: n,
    type: r,
    dragDisabled: i,
    morphDisabled: o,
    dropFromOthersDisabled: a,
    zoneTabIndex: s,
    zoneItemTabIndex: c,
    dropTargetStyle: f,
    dropTargetClasses: h,
    transformDraggedElement: y,
    autoAriaDisabled: w,
    centreDraggedOnCursor: l,
    useCursorForDetection: d,
    delayTouchStart: u,
    dropAnimationDisabled: p,
    ...v
  } = e;
  if (Object.keys(v).length > 0 && console.warn("dndzone will ignore unknown options", v), !t)
    throw new Error("no 'items' key provided to dndzone");
  const I = t.find((b) => !(T in b));
  if (I)
    throw new Error(`missing '${T}' property for item ${P(I)}`);
  if (h && !Array.isArray(h))
    throw new Error(`dropTargetClasses should be an array but instead it is a ${typeof h}, ${P(h)}`);
  if (s && !Lt(s))
    throw new Error(`zoneTabIndex should be a number but instead it is a ${typeof s}, ${P(s)}`);
  if (c && !Lt(c))
    throw new Error(`zoneItemTabIndex should be a number but instead it is a ${typeof c}, ${P(c)}`);
  if (u !== void 0 && u !== !1) {
    const b = u === !0, K = typeof u == "number" && isFinite(u) && u >= 0;
    if (!b && !K)
      throw new Error(
        `delayTouchStart should be a boolean (true/false) or a non-negative number but instead it is a ${typeof u}, ${P(
          u
        )}`
      );
  }
}
function Lt(e) {
  return !isNaN(e) && function(t) {
    return (t | 0) === t;
  }(parseFloat(e));
}
function nn(e) {
  let t = e;
  const n = /* @__PURE__ */ new Set();
  return {
    get: () => t,
    set: (r) => {
      t = r, Array.from(n).forEach((i) => i(t));
    },
    subscribe: (r) => {
      n.add(r), r(t);
    },
    unsubscribe: (r) => {
      n.delete(r);
    }
  };
}
const Y = nn(!0), ge = nn(!1);
function Nt() {
  return {
    dragDisabled: ge.get() || Y.get(),
    zoneItemTabIndex: -1
  };
}
function Ir(e, t) {
  ge.set(t?.dragDisabled ?? !1);
  let n = t;
  const r = mr(e, {
    ...n,
    ...Nt()
  });
  function i() {
    r.update({
      ...n,
      ...Nt()
    });
  }
  Y.subscribe(i);
  function o(s) {
    const {
      info: { source: c, trigger: f }
    } = s.detail;
    c === $.KEYBOARD && f === F.DRAG_STOPPED && Y.set(!0);
  }
  function a(s) {
    const {
      info: { source: c }
    } = s.detail;
    c === $.POINTER && Y.set(!0);
  }
  return e.addEventListener("consider", o), e.addEventListener("finalize", a), {
    update: (s) => {
      n = s, ge.set(n?.dragDisabled ?? !1), i();
    },
    destroy: () => {
      r.destroy(), e.removeEventListener("consider", o), e.removeEventListener("finalize", a), Y.unsubscribe(i);
    }
  };
}
function Ar(e) {
  e.setAttribute("role", "button");
  let t;
  function n(a) {
    a.preventDefault(), Y.set(!1), t = D(e), t.addEventListener("mouseup", i), t.addEventListener("touchend", i), t.addEventListener("pagehide", i);
  }
  function r(a) {
    Jt(a.key) && Y.set(!1);
  }
  function i() {
    Y.set(!0), t.removeEventListener("mouseup", i), t.removeEventListener("touchend", i), t.removeEventListener("pagehide", i);
  }
  const o = () => {
    const a = ge.get(), s = Y.get();
    a ? (e.tabIndex = -1, e.style.cursor = "") : (e.tabIndex = s ? 0 : -1, e.style.cursor = s ? "grab" : "grabbing");
  };
  return ge.subscribe(o), Y.subscribe(o), e.addEventListener("mousedown", n), e.addEventListener("touchstart", n), e.addEventListener("keydown", r), {
    update: () => {
    },
    destroy: () => {
      e.removeEventListener("mousedown", n), e.removeEventListener("touchstart", n), e.removeEventListener("keydown", r), ge.unsubscribe(o), Y.unsubscribe(o);
    }
  };
}
export {
  Dn as DRAGGED_ELEMENT_ID,
  oe as FEATURE_FLAG_NAMES,
  Qe as SHADOW_BACKUP_ID_PROPERTY_NAME,
  Ie as SHADOW_ITEM_MARKER_PROPERTY_NAME,
  mn as SHADOW_PLACEHOLDER_ITEM_ID,
  $ as SOURCES,
  F as TRIGGERS,
  rr as alertToScreenReader,
  mr as dndzone,
  Ar as dragHandle,
  Ir as dragHandleZone,
  yr as getOriginallySuppliedItemId,
  Er as overrideItemIdKeyNameBeforeInitialisingDndZones,
  wr as setAriaStrings,
  br as setDebugMode,
  Tr as setFeatureFlag,
  vr as setKeyboardDragTrigger
};
//# sourceMappingURL=index.mjs.map
