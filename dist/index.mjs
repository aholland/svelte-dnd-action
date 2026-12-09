function y(e) {
  return e.ownerDocument.defaultView || window;
}
function Ne(e, t, n) {
  return { win: e, id: e.setTimeout(t, n) };
}
function we(e) {
  e && e.win.clearTimeout(e.id);
}
function N(e) {
  return JSON.stringify(e, null, 2);
}
function Ce(e) {
  if (!e)
    throw new Error("cannot get depth of a falsy node");
  return Ct(e, 0);
}
function Ct(e, t = 0) {
  return e.parentElement ? Ct(e.parentElement, t + 1) : t - 1;
}
function sn(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length)
    return !1;
  for (const n in e)
    if (!{}.hasOwnProperty.call(t, n) || t[n] !== e[n])
      return !1;
  return !0;
}
function an(e, t) {
  if (e.length !== t.length)
    return !1;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t[n])
      return !1;
  return !0;
}
const cn = "finalize", ln = "consider";
function fe(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(cn, {
      detail: { items: t, info: n }
    })
  );
}
function ee(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(ln, {
      detail: { items: t, info: n }
    })
  );
}
const Ue = "draggedEntered", Oe = "draggedLeft", Ye = "draggedOverIndex", lt = "draggedLeftDocument", Me = {
  LEFT_FOR_ANOTHER: "leftForAnother",
  OUTSIDE_OF_ANY: "outsideOfAny"
};
function dn(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Ue, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function un(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Oe, {
      detail: { draggedEl: t, type: Me.LEFT_FOR_ANOTHER, theOtherDz: n }
    })
  );
}
function fn(e, t) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Oe, {
      detail: { draggedEl: t, type: Me.OUTSIDE_OF_ANY }
    })
  );
}
function gn(e, t, n) {
  e.dispatchEvent(
    new (y(e)).CustomEvent(Ye, {
      detail: { indexObj: t, draggedEl: n }
    })
  );
}
function pn(e) {
  const t = y(e);
  t.dispatchEvent(
    new t.CustomEvent(lt, {
      detail: { draggedEl: e }
    })
  );
}
const C = {
  DRAG_STARTED: "dragStarted",
  DRAGGED_ENTERED: Ue,
  DRAGGED_ENTERED_ANOTHER: "dragEnteredAnother",
  DRAGGED_OVER_INDEX: Ye,
  DRAGGED_LEFT: Oe,
  DRAGGED_LEFT_ALL: "draggedLeftAll",
  DROPPED_INTO_ZONE: "droppedIntoZone",
  DROPPED_INTO_ANOTHER: "droppedIntoAnother",
  DROPPED_OUTSIDE_OF_ANY: "droppedOutsideOfAny",
  DRAG_STOPPED: "dragStopped"
}, M = {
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
}, Ie = "isDndShadowItem", Ze = "data-is-dnd-shadow-item-internal", mn = "data-is-dnd-shadow-item-hint", Dn = "id:dnd-shadow-placeholder-0000", En = "dnd-action-dragged-el", Qe = "dndShadowBackupId";
let T = "id", Pe = 0;
function Mt() {
  Pe++;
}
function Pt() {
  if (Pe === 0)
    throw new Error("Bug! trying to decrement when there are no dropzones");
  Pe--;
}
function br(e) {
  if (Pe > 0)
    throw new Error("can only override the id key before initialising any dndzone");
  if (typeof e != "string")
    throw new Error("item id key has to be a string");
  g(() => ["overriding item id key name", e]), T = e;
}
function Tr(e) {
  return e[Qe] ? e[Qe] : e[T];
}
const We = typeof window > "u";
let g = () => {
};
function vr(e) {
  e ? g = (t, n = console.debug) => {
    const r = t();
    Array.isArray(r) ? n(...r) : n(r);
  } : g = () => {
  };
}
function et(e, t = !0) {
  let n;
  const r = t ? Tn(e) : e.getBoundingClientRect(), o = y(e).getComputedStyle(e), i = o.transform;
  if (i) {
    let a, s, c, u;
    if (i.startsWith("matrix3d("))
      n = i.slice(9, -1).split(/, /), a = +n[0], s = +n[5], c = +n[12], u = +n[13];
    else if (i.startsWith("matrix("))
      n = i.slice(7, -1).split(/, /), a = +n[0], s = +n[3], c = +n[4], u = +n[5];
    else
      return r;
    const p = o.transformOrigin, E = r.left - c - (1 - a) * parseFloat(p), d = r.top - u - (1 - s) * parseFloat(p.slice(p.indexOf(" ") + 1)), l = a ? r.width / a : e.offsetWidth, f = s ? r.height / s : e.offsetHeight;
    return {
      x: E,
      y: d,
      width: l,
      height: f,
      top: d,
      right: E + l,
      bottom: d + f,
      left: E
    };
  } else
    return r;
}
function tt(e) {
  const t = et(e), n = y(e);
  return {
    top: t.top + n.scrollY,
    bottom: t.bottom + n.scrollY,
    left: t.left + n.scrollX,
    right: t.right + n.scrollX
  };
}
function Ft(e) {
  const t = e.getBoundingClientRect(), n = y(e);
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
function yn(e, t) {
  return Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
}
function ye(e, t) {
  return e.y <= t.bottom && e.y >= t.top && e.x >= t.left && e.x <= t.right;
}
function zt(e) {
  return $t(Ft(e));
}
function Tt(e, t) {
  const n = zt(t);
  return yn(e, n);
}
function bn(e) {
  const t = Ft(e), { documentElement: n } = e.ownerDocument;
  return t.right < 0 || t.left > n.scrollWidth || t.bottom < 0 || t.top > n.scrollHeight;
}
function Tn(e) {
  const t = e.getBoundingClientRect();
  let n = {
    top: t.top,
    bottom: t.bottom,
    left: t.left,
    right: t.right
  }, r = !1, o = !1, i = e.parentElement;
  for (; i && i !== e.ownerDocument.body; ) {
    const a = y(i).getComputedStyle(i), s = a.overflowY, c = a.overflowX, u = s === "scroll" || s === "auto", p = c === "scroll" || c === "auto";
    if (u || p) {
      const E = i.getBoundingClientRect();
      if (u) {
        const d = Math.max(n.top, E.top), l = Math.min(n.bottom, E.bottom);
        (d !== n.top || l !== n.bottom) && (r = !0), n.top = d, n.bottom = l;
      }
      if (p) {
        const d = Math.max(n.left, E.left), l = Math.min(n.right, E.right);
        (d !== n.left || l !== n.right) && (o = !0), n.left = d, n.right = l;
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
let ce;
function He() {
  g(() => "resetting indexes cache"), ce = /* @__PURE__ */ new Map();
}
He();
function vn(e) {
  const t = Array.from(e.children).findIndex((n) => n.getAttribute(Ze));
  if (t >= 0)
    return ce.has(e) || ce.set(e, /* @__PURE__ */ new Map()), ce.get(e).set(t, tt(e.children[t])), t;
}
function wn(e, t) {
  const n = tt(t);
  if (!ye(e, n))
    return null;
  const r = t.children;
  if (r.length === 0)
    return { index: 0, isProximityBased: !0 };
  const o = vn(t);
  for (let s = 0; s < r.length; s++) {
    const c = tt(r[s]);
    if (ye(e, c)) {
      const u = ce.has(t) && ce.get(t).get(s);
      return u && !ye(e, u) ? { index: o, isProximityBased: !1 } : { index: s, isProximityBased: !1 };
    }
  }
  let i = Number.MAX_VALUE, a;
  for (let s = 0; s < r.length; s++) {
    const c = Tt(e, r[s]);
    c < i && (i = c, a = s);
  }
  if (r.length > 0) {
    const s = r.length, u = r[s - 1].cloneNode(!1);
    u.style.visibility = "hidden", u.style.pointerEvents = "none", t.appendChild(u), Tt(e, u) < i && (a = s), t.removeChild(u);
  }
  return { index: a, isProximityBased: !0 };
}
const In = 200, vt = 10;
let Fe, xe;
function An(e, t, n = In, r, o) {
  let i, a, s = !1, c;
  const u = y(e), p = {};
  xe = p;
  const E = Array.from(t).sort((l, f) => Ce(f) - Ce(l));
  function d() {
    const l = o(), f = r.multiScrollIfNeeded();
    if (!f && c && Math.abs(c.x - l.x) < vt && Math.abs(c.y - l.y) < vt) {
      Fe = Ne(u, d, n);
      return;
    }
    if (bn(e)) {
      g(() => "off document"), pn(e);
      return;
    }
    c = l;
    let h = !1;
    for (const v of E) {
      f && He();
      const x = wn(l, v);
      if (x === null)
        continue;
      const { index: G } = x;
      if (h = !0, v !== i) {
        if (i && un(i, e, v), xe !== p) return;
        dn(v, x, e), i = v;
      } else G !== a && (gn(v, x, e), a = G);
      break;
    }
    !h && s && i ? (fn(i, e), i = void 0, a = void 0, s = !1) : s = !0, xe === p && (Fe = Ne(u, d, n));
  }
  d();
}
function _n() {
  g(() => "unobserving"), xe = void 0, we(Fe), Fe = void 0, He();
}
const me = 30;
function On() {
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
    return me - i;
  }
  function o(i, a) {
    if (!a)
      return !1;
    const s = Rn(i, a), c = !!e.directionObj;
    if (s === null)
      return c && t(), !1;
    let [u, p] = [!1, !1];
    return a.scrollHeight > a.clientHeight && (s.bottom < me ? (u = !0, e.directionObj = { x: 0, y: 1 }, e.stepPx = r(s.bottom)) : s.top < me && (u = !0, e.directionObj = { x: 0, y: -1 }, e.stepPx = r(s.top)), !c && u) || a.scrollWidth > a.clientWidth && (s.right < me ? (p = !0, e.directionObj = { x: 1, y: 0 }, e.stepPx = r(s.right)) : s.left < me && (p = !0, e.directionObj = { x: -1, y: 0 }, e.stepPx = r(s.left)), !c && p) ? (n(a), !0) : (t(), !1);
  }
  return {
    scrollIfNeeded: o,
    resetScrolling: t
  };
}
function Rn(e, t) {
  const n = t === t.ownerDocument.scrollingElement ? {
    top: 0,
    bottom: y(t).innerHeight,
    left: 0,
    right: y(t).innerWidth
  } : t.getBoundingClientRect();
  return ye(e, n) ? {
    top: e.y - n.top,
    bottom: n.bottom - e.y,
    left: e.x - n.left,
    right: n.right - e.x
  } : null;
}
function Sn(e = [], t) {
  g(() => "creating multi-scroller");
  const n = Ln(e), r = Array.from(n).sort((s, c) => Ce(c) - Ce(s)), { scrollIfNeeded: o, resetScrolling: i } = On();
  function a() {
    const s = t();
    if (!s || !r)
      return !1;
    const c = r.filter(
      (u) => ye(s, u.getBoundingClientRect()) || u === u.ownerDocument.scrollingElement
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
function xn(e) {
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
function Ln(e) {
  const t = /* @__PURE__ */ new Set();
  for (let n of e) {
    xn(n).forEach((o) => t.add(o));
    const { scrollingElement: r } = n.ownerDocument;
    (r.scrollHeight > r.clientHeight || r.scrollWidth > r.clientHeight) && t.add(r);
  }
  return t;
}
function Nn(e) {
  const t = e.cloneNode(!0), n = [], r = e.tagName === "SELECT", o = r ? [e] : [...e.querySelectorAll("select")];
  for (const s of o)
    n.push(s.value);
  if (o.length > 0) {
    const s = r ? [t] : [...t.querySelectorAll("select")];
    for (let c = 0; c < s.length; c++) {
      const u = s[c], p = n[c], E = u.querySelector(`option[value="${p}"`);
      E && E.setAttribute("selected", !0);
    }
  }
  const i = e.tagName === "CANVAS", a = i ? [e] : [...e.querySelectorAll("canvas")];
  if (a.length > 0) {
    const s = i ? [t] : [...t.querySelectorAll("canvas")];
    for (let c = 0; c < s.length; c++) {
      const u = a[c], p = s[c];
      p.width = u.width, p.height = u.height, u.width > 0 && u.height > 0 && p.getContext("2d").drawImage(u, 0, 0);
    }
  }
  return t;
}
const re = Object.freeze({
  // This flag exists as a workaround for issue 454 (basically a browser bug) - seems like these rect values take time to update when in grid layout. Setting it to true can cause strange behaviour in the REPL for non-grid zones, see issue 470
  USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT: "USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT"
}), Gt = {
  [re.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT]: !1
};
function wr(e, t) {
  if (!re[e])
    throw new Error(`Can't set non existing feature flag ${e}! Supported flags: ${Object.keys(re)}`);
  Gt[e] = !!t;
}
function kt(e) {
  if (!re[e])
    throw new Error(`Can't get non existing feature flag ${e}! Supported flags: ${Object.keys(re)}`);
  return Gt[e];
}
const Cn = 0.2;
function te(e) {
  return `${e} ${Cn}s ease`;
}
function Bt(e) {
  const t = e.style.transitionProperty.split(",").map((n) => n.trim());
  t.includes("all") || (t.includes("width") || (e.style.transition += `, ${te("width")}`), t.includes("height") || (e.style.transition += `, ${te("height")}`));
}
function Mn(e, t) {
  const n = e.getBoundingClientRect(), r = y(e), o = Nn(e);
  Ut(e, o), o.id = En, o.style.position = "fixed";
  let i = n.top, a = n.left;
  if (o.style.top = `${i}px`, o.style.left = `${a}px`, t) {
    const s = $t(n);
    i -= s.y - t.y, a -= s.x - t.x, r.setTimeout(() => {
      o.style.top = `${i}px`, o.style.left = `${a}px`;
    }, 0);
  }
  return o.style.margin = "0", o.style.boxSizing = "border-box", o.style.height = `${n.height}px`, o.style.width = `${n.width}px`, o.style.transition = `${te("top")}, ${te("left")}, ${te("background-color")}, ${te("opacity")}, ${te("color")} `, r.setTimeout(() => Bt(o), 0), o.style.zIndex = "9999", o.style.cursor = "grabbing", o;
}
function Pn(e) {
  e.style.cursor = "grab";
}
function Fn(e, t, n, r) {
  Bt(e), Ut(t, e);
  const o = t.getBoundingClientRect(), i = e.getBoundingClientRect(), a = y(e).getComputedStyle(e), s = parseFloat(a.left), c = parseFloat(a.top), u = o.width - i.width, p = o.height - i.height;
  if (u || p) {
    const E = {
      left: i.width ? (n - i.left) / i.width : 0,
      top: i.height ? (r - i.top) / i.height : 0
    };
    kt(re.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) || (e.style.height = `${o.height}px`, e.style.width = `${o.width}px`), e.style.left = `${s - E.left * u}px`, e.style.top = `${c - E.top * p}px`;
  }
}
function Ut(e, t) {
  const n = y(e).getComputedStyle(e);
  Array.from(n).filter(
    (r) => r.startsWith("background") || r.startsWith("padding") || r.startsWith("font") || r.startsWith("text") || r.startsWith("align") || r.startsWith("justify") || r.startsWith("display") || r.startsWith("flex") || r.startsWith("border") || r === "opacity" || r === "color" || r === "list-style-type" || // copying with and height to make up for rect update timing issues in some browsers
    kt(re.USE_COMPUTED_STYLE_INSTEAD_OF_BOUNDING_RECT) && (r === "width" || r === "height")
  ).forEach((r) => t.style.setProperty(r, n.getPropertyValue(r), n.getPropertyPriority(r)));
}
function $n(e, t) {
  e.draggable = !1, e.ondragstart = () => !1, t ? (e.style.userSelect = "", e.style.WebkitUserSelect = "", e.style.cursor = "") : (e.style.userSelect = "none", e.style.WebkitUserSelect = "none", e.style.cursor = "grab");
}
function Yt(e) {
  e.style.display = "none", e.style.position = "fixed", e.style.zIndex = "-5";
}
function zn(e) {
  e.style.visibility = "hidden", e.setAttribute(Ze, "true");
}
function Gn(e) {
  e.style.visibility = "", e.removeAttribute(Ze);
}
function nt(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((i) => {
      r.style[i] = o[i];
    }), n(r).forEach((i) => r.classList.add(i));
  });
}
function ut(e, t = () => {
}, n = () => []) {
  e.forEach((r) => {
    const o = t(r);
    Object.keys(o).forEach((i) => {
      r.style[i] = "";
    }), n(r).forEach((i) => r.classList.contains(i) && r.classList.remove(i));
  });
}
function kn(e) {
  const t = e.style.minHeight, n = y(e).getComputedStyle(e);
  e.style.minHeight = n.getPropertyValue("height");
  const r = e.style.minWidth;
  return e.style.minWidth = n.getPropertyValue("width"), function() {
    e.style.minHeight = t, e.style.minWidth = r;
  };
}
const Bn = "--any--", Un = 100, Yn = 20, Se = 3, Zn = 80, wt = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
}, It = "data-is-dnd-original-dragged-item";
let A, b, z, be, D, Ve, ge, O, Z, _, W = !1, Ae = !1, ft, Re = !1, se = [], Te, X, Ee = !1, gt = !1, Y, q = /* @__PURE__ */ new Set(), m, _e;
const ne = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new WeakMap();
function Wn(e, t) {
  g(() => "registering drop-zone if absent"), ne.has(t) || ne.set(t, /* @__PURE__ */ new Set()), ne.get(t).has(e) || (ne.get(t).add(e), Mt());
}
function At(e, t) {
  const n = ne.get(t);
  !n || !n.delete(e) || (Pt(), n.size === 0 && ne.delete(t));
}
function pt(e) {
  return Array.from(ne.get(e) || []).filter((t) => t.ownerDocument.defaultView === m);
}
function Hn() {
  g(() => "watching dragged element");
  const e = pt(be);
  if (e.length === 0) return;
  q.size > 0 && rt(), q = new Set(e);
  for (const o of q)
    o.addEventListener(Ue, Zt), o.addEventListener(Oe, Wt), o.addEventListener(Ye, Ht);
  m.addEventListener(lt, oe);
  const t = Math.max(...Array.from(q).map((o) => I.get(o).dropAnimationDurationMs)), n = t === 0 ? Yn : Math.max(t, Un);
  Te = Sn(q, () => _);
  const r = gt ? () => ({
    x: _.x + m.scrollX,
    y: _.y + m.scrollY
  }) : () => zt(b);
  An(b, q, n * 1.07, Te, r);
}
function rt() {
  g(() => "unwatching dragged element");
  for (const e of q)
    e.removeEventListener(Ue, Zt), e.removeEventListener(Oe, Wt), e.removeEventListener(Ye, Ht);
  q = /* @__PURE__ */ new Set(), m.removeEventListener(lt, oe), Te && (Te.destroy(), Te = void 0), _n();
}
function Ke(e) {
  return e.findIndex((t) => !!t[Ie]);
}
function Vn(e) {
  return {
    ...e,
    [Ie]: !0,
    [T]: Dn,
    [Qe]: e[T]
  };
}
function Zt(e) {
  g(() => ["dragged entered", e.currentTarget, e.detail]);
  let { items: t, dropFromOthersDisabled: n } = I.get(e.currentTarget);
  if (n && e.currentTarget !== D) {
    g(() => "ignoring dragged entered because drop is currently disabled");
    return;
  }
  if (Re = !1, t = t.filter((o) => !o[Ie]), g(() => `dragged entered items ${N(t)}`), D !== e.currentTarget) {
    const i = I.get(D).items.filter((a) => !a[Ie]);
    if (ee(D, i, {
      trigger: C.DRAGGED_ENTERED_ANOTHER,
      id: z[T],
      source: M.POINTER
    }), !W) return;
  }
  const { index: r } = e.detail.indexObj;
  O = e.currentTarget, t.splice(r, 0, ge), ee(e.currentTarget, t, { trigger: C.DRAGGED_ENTERED, id: z[T], source: M.POINTER });
}
function Wt(e) {
  if (!W) return;
  g(() => ["dragged left", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = I.get(e.currentTarget);
  if (n && e.currentTarget !== D && e.currentTarget !== O) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t], o = Ke(r);
  o !== -1 && r.splice(o, 1);
  const i = O;
  O = void 0;
  const { type: a, theOtherDz: s } = e.detail;
  if (a === Me.OUTSIDE_OF_ANY || a === Me.LEFT_FOR_ANOTHER && s !== D && I.get(s).dropFromOthersDisabled) {
    g(() => "dragged left all, putting shadow element back in the origin dz"), Re = !0, O = D;
    const c = i === D ? r : [...I.get(D).items];
    if (c.splice(Ve, 0, ge), ee(D, c, {
      trigger: C.DRAGGED_LEFT_ALL,
      id: z[T],
      source: M.POINTER
    }), !W) return;
  }
  ee(e.currentTarget, r, {
    trigger: C.DRAGGED_LEFT,
    id: z[T],
    source: M.POINTER
  });
}
function Ht(e) {
  g(() => ["dragged is over index", e.currentTarget, e.detail]);
  const { items: t, dropFromOthersDisabled: n } = I.get(e.currentTarget);
  if (n && e.currentTarget !== D) {
    g(() => "drop is currently disabled");
    return;
  }
  const r = [...t];
  Re = !1;
  const { index: o } = e.detail.indexObj, i = Ke(r);
  i !== -1 && r.splice(i, 1), r.splice(o, 0, ge), ee(e.currentTarget, r, { trigger: C.DRAGGED_OVER_INDEX, id: z[T], source: M.POINTER });
}
function $e(e) {
  e.preventDefault();
  const t = e.touches ? e.touches[0] : e;
  _ = { x: t.clientX, y: t.clientY }, b.style.transform = `translate3d(${_.x - Z.x}px, ${_.y - Z.y}px, 0)`;
}
function oe() {
  g(() => "dropped"), Ae = !0, m.removeEventListener("mousemove", $e), m.removeEventListener("touchmove", $e), m.removeEventListener("mouseup", oe), m.removeEventListener("touchend", oe), rt(), Pn(b), O || (g(() => "element was dropped right after it left origin but before entering somewhere else"), O = D), g(() => ["dropped in dz", O]);
  let { items: e, type: t } = I.get(O);
  ut(
    pt(t),
    (o) => I.get(o).dropTargetStyle,
    (o) => I.get(o).dropTargetClasses
  );
  let n = Ke(e);
  n === -1 && O === D && (n = Ve), e = e.map((o) => o[Ie] ? z : o);
  function r() {
    rt(), ft(), fe(O, e, {
      trigger: Re ? C.DROPPED_OUTSIDE_OF_ANY : C.DROPPED_INTO_ZONE,
      id: z[T],
      source: M.POINTER
    }), O !== D && fe(D, I.get(D).items, {
      trigger: C.DROPPED_INTO_ANOTHER,
      id: z[T],
      source: M.POINTER
    });
    const o = Array.from(O.children).find((i) => i.getAttribute(Ze));
    o && Gn(o), Xn();
  }
  I.get(O).dropAnimationDisabled ? r() : Kn(n, r);
}
function Kn(e, t) {
  const n = e > -1 ? et(O.children[e], !1) : et(O, !1), r = {
    x: n.left - parseFloat(b.style.left),
    y: n.top - parseFloat(b.style.top)
  }, { dropAnimationDurationMs: o } = I.get(O), i = `transform ${o}ms ease`;
  b.style.transition = b.style.transition ? b.style.transition + "," + i : i, b.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`, _e = { timeout: Ne(m, Vt, o), finalize: t };
}
function Vt() {
  const { finalize: e } = _e;
  _e = void 0, e();
}
function Kt() {
  g(() => "the drag's window is going away"), Ae || oe(), _e && (we(_e.timeout), Vt());
}
function jn(e, t) {
  const n = { dz: e, destroy: t };
  se.push(n), y(e).requestAnimationFrame(() => {
    se.includes(n) && (Yt(e), e.ownerDocument.body.appendChild(e));
  });
}
function Xn() {
  b && b.remove && b.remove(), A && A.remove && A.remove(), b = void 0, A = void 0, z = void 0, be = void 0, D = void 0, Ve = void 0, ge = void 0, O = void 0, Z = void 0, _ = void 0, W = !1, Ae = !1, ft = void 0, Re = !1, m.removeEventListener("pagehide", Kt), m = void 0, we(X), X = void 0, Ee = !1, gt = !1, Y = void 0, se.length && (g(() => ["will destroy zones that were removed during drag", se]), se.forEach(({ dz: e, destroy: t }) => {
    t(), e.remove();
  }), se = []);
}
function qn(e, t) {
  let n = !1, r = !1;
  const o = {
    items: void 0,
    type: void 0,
    flipDurationMs: 0,
    dragDisabled: !1,
    morphDisabled: !1,
    dropFromOthersDisabled: !1,
    dropTargetStyle: wt,
    dropTargetClasses: [],
    transformDraggedElement: () => {
    },
    centreDraggedOnCursor: !1,
    useCursorForDetection: !1,
    dropAnimationDisabled: !1,
    delayTouchStartMs: 0
  };
  g(() => [`dndzone good to go options: ${N(t)}, config: ${N(o)}`, { node: e }]);
  function i() {
    m.addEventListener("mousemove", u, { passive: !1 }), m.addEventListener("touchmove", u, { passive: !1, capture: !1 }), m.addEventListener("mouseup", c, { passive: !1 }), m.addEventListener("touchend", c, { passive: !1 }), m.addEventListener("pagehide", s);
  }
  function a() {
    m.removeEventListener("mousemove", u), m.removeEventListener("touchmove", u), m.removeEventListener("mouseup", c), m.removeEventListener("touchend", c), m.removeEventListener("pagehide", s), X && (we(X), X = void 0, Ee = !1);
  }
  function s() {
    Y === e && (a(), m = void 0, Y = void 0, A = void 0, Z = void 0, _ = void 0);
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
    const f = !!l.touches, h = f ? l.touches[0] : l;
    if (f && o.delayTouchStartMs > 0 && !Ee) {
      _ = { x: h.clientX, y: h.clientY }, (Math.abs(_.x - Z.x) >= Se || Math.abs(_.y - Z.y) >= Se) && (we(X), X = void 0, c(l));
      return;
    }
    l.preventDefault(), _ = { x: h.clientX, y: h.clientY }, (Math.abs(_.x - Z.x) >= Se || Math.abs(_.y - Z.y) >= Se) && E();
  }
  function p(l) {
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
    const f = !!l.touches, h = f && o.delayTouchStartMs > 0;
    h || l.preventDefault(), l.stopPropagation(), Y = e;
    const v = f ? l.touches[0] : l;
    if (Z = { x: v.clientX, y: v.clientY }, _ = { ...Z }, A = l.currentTarget, m = y(A), h) {
      const x = A;
      Ee = !1, X = Ne(
        m,
        () => {
          r || Y !== e || A !== x || (Ee = !0, E());
        },
        o.delayTouchStartMs
      );
    }
    i();
  }
  function E() {
    if (r || Y !== e || W || !A?.parentElement) {
      s();
      return;
    }
    a(), Y = void 0, g(() => [`drag start config: ${N(o)}`, A]), W = !0, He(), D = A.parentElement;
    const l = Array.prototype.indexOf.call(D.children, A);
    Ve = l;
    const f = D.closest("dialog") || D.closest("[popover]") || D.getRootNode(), h = f.body || f, { items: v, type: x, centreDraggedOnCursor: G, useCursorForDetection: k } = o, F = [...v];
    z = F[l], be = x, ge = Vn(z), gt = k, b = Mn(A, G && _), h.appendChild(b);
    function j() {
      if (!(!b || Ae))
        if (A.parentElement)
          m.requestAnimationFrame(j);
        else {
          if (A.setAttribute(It, !0), h.appendChild(A), Hn(), !b) return;
          Yt(A), b.focus();
        }
    }
    m.requestAnimationFrame(j), nt(
      pt(o.type).filter((L) => L === D || !I.get(L).dropFromOthersDisabled),
      (L) => I.get(L).dropTargetStyle,
      (L) => I.get(L).dropTargetClasses
    ), F.splice(l, 1, ge), ft = kn(D), m.addEventListener("mousemove", $e, { passive: !1 }), m.addEventListener("touchmove", $e, { passive: !1, capture: !1 }), m.addEventListener("mouseup", oe, { passive: !1 }), m.addEventListener("touchend", oe, { passive: !1 }), m.addEventListener("pagehide", Kt), ee(D, F, { trigger: C.DRAG_STARTED, id: z[T], source: M.POINTER });
  }
  function d({
    items: l = void 0,
    flipDurationMs: f = 0,
    type: h = Bn,
    dragDisabled: v = !1,
    morphDisabled: x = !1,
    dropFromOthersDisabled: G = !1,
    dropTargetStyle: k = wt,
    dropTargetClasses: F = [],
    transformDraggedElement: j = () => {
    },
    centreDraggedOnCursor: L = !1,
    useCursorForDetection: P = !1,
    dropAnimationDisabled: nn = !1,
    delayTouchStart: pe = !1
  }) {
    const rn = W && e.ownerDocument.defaultView === m, yt = e === D || o.type === be && !o.dropFromOthersDisabled, bt = e === D || h === be && !G;
    o.dropAnimationDurationMs = f;
    let je = 0;
    pe === !0 ? je = Zn : typeof pe == "number" && isFinite(pe) && pe >= 0 && (je = pe), o.delayTouchStartMs = je, o.type && h !== o.type && At(e, o.type), o.type = h, o.items = [...l], o.dragDisabled = v, o.morphDisabled = x, o.transformDraggedElement = j, o.centreDraggedOnCursor = L, o.useCursorForDetection = P, o.dropAnimationDisabled = nn, n && rn && !Ae && (yt !== bt || !sn(k, o.dropTargetStyle) || !an(F, o.dropTargetClasses)) && (yt && ut(
      [e],
      () => o.dropTargetStyle,
      () => o.dropTargetClasses
    ), bt && nt(
      [e],
      () => k,
      () => F
    )), o.dropTargetStyle = k, o.dropTargetClasses = [...F], o.dropFromOthersDisabled = G, I.set(e, o), Wn(e, h);
    const on = W ? Ke(o.items) : -1;
    for (let he = 0; he < e.children.length; he++) {
      const U = e.children[he];
      if ($n(U, v), he === on) {
        x || Fn(b, U, _.x, _.y), o.transformDraggedElement(b, z, he), zn(U);
        continue;
      }
      U.removeEventListener("mousedown", De.get(U)), U.removeEventListener("touchstart", De.get(U)), v || (U.addEventListener("mousedown", p), U.addEventListener("touchstart", p), De.set(U, p));
    }
    n = !0;
  }
  return d(t), {
    update: (l) => {
      g(() => `pointer dndzone will update newOptions: ${N(l)}`), d(l);
    },
    destroy: () => {
      if (r) return;
      r = !0, s();
      for (const f of e.children)
        f.removeEventListener("mousedown", De.get(f)), f.removeEventListener("touchstart", De.get(f));
      function l() {
        g(() => "pointer dndzone will destroy");
        const f = I.get(e);
        f && (At(e, f.type), I.delete(e));
      }
      W && !e.closest(`[${It}]`) ? (g(() => "pointer dndzone will be scheduled for destruction"), jn(e, l)) : l();
    }
  };
}
const ot = {
  DND_ZONE_ACTIVE: "dnd-zone-active",
  DND_ZONE_DRAG_DISABLED: "dnd-zone-drag-disabled"
}, ht = {
  [ot.DND_ZONE_ACTIVE]: "zoneActiveInstruction",
  [ot.DND_ZONE_DRAG_DISABLED]: "zoneDragDisabledInstruction"
}, ae = {
  dragStarted: ({ itemLabel: e, zoneLabel: t, canMoveBetweenZones: n }) => `Started dragging item ${e}. Use the arrow keys to move it within its list ${t}` + (n ? ", or tab to another list in order to move the item into it" : ""),
  movedToPosition: ({ itemLabel: e, zoneLabel: t, position: n }) => `Moved item ${e} to position ${n} in the list ${t}`,
  movedToZoneEnd: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the end of the list ${t}`,
  movedToZoneStart: ({ itemLabel: e, zoneLabel: t }) => `Moved item ${e} to the beginning of the list ${t}`,
  dropped: ({ itemLabel: e }) => `Stopped dragging item ${e}`,
  zoneActiveInstruction: ({ keyboardDragTrigger: e }) => `Tab to one the items and press ${hn[e]} to start dragging it`,
  zoneDragDisabledInstruction: "This is a disabled drag and drop list"
}, Jn = ["dragStarted", "movedToPosition", "movedToZoneEnd", "movedToZoneStart", "dropped"], Qn = ["zoneActiveInstruction"], er = ["zoneDragDisabledInstruction"];
let it = { ...ae }, mt = { keyboardDragTrigger: dt };
const tr = "dnd-action-aria-alert", K = /* @__PURE__ */ new Map();
function st(e) {
  if (K.has(e))
    return;
  const t = e.createElement("div");
  (function() {
    t.id = tr, t.style.position = "fixed", t.style.bottom = "0", t.style.left = "0", t.style.zIndex = "-5", t.style.opacity = "0", t.style.height = "0", t.style.width = "0", t.setAttribute("role", "alert");
  })(), e.body.prepend(t), K.forEach((n, r) => !r.defaultView && K.delete(r)), K.set(e, t), Object.entries(ht).forEach(
    ([n, r]) => e.body.prepend(or(e, n, Dt(r, mt)))
  );
}
function nr(e) {
  return We ? null : (e = e || document, e.readyState !== "loading" ? st(e) : e.addEventListener("DOMContentLoaded", () => st(e), { once: !0 }), { ...ot });
}
function rr(e) {
  if (We) return;
  e = e || document;
  const t = K.get(e);
  t && (Object.keys(ht).forEach((n) => e.getElementById(n)?.remove()), t.remove(), K.delete(e));
}
function or(e, t, n) {
  const r = e.createElement("div");
  return r.id = t, jt(r, n), r.style.display = "none", r.style.position = "fixed", r.style.zIndex = "-5", r;
}
function jt(e, t) {
  e.replaceChildren();
  const n = e.ownerDocument.createElement("p");
  n.textContent = t, e.appendChild(n);
}
function ir(e, t) {
  if (We) return;
  t = t || document, K.has(t) || st(t);
  const n = K.get(t);
  n.innerHTML = "";
  const r = t.createTextNode(e);
  n.appendChild(r), n.style.display = "none", n.style.display = "inline";
}
function Ir(e) {
  if (e == null)
    it = { ...ae };
  else {
    if (typeof e != "object" || Array.isArray(e))
      throw new Error(`setAriaStrings expects an object or null but instead got a ${typeof e}, ${N(e)}`);
    Object.keys(e).forEach((t) => {
      if (!Object.prototype.hasOwnProperty.call(ae, t))
        throw new Error(`Can't set non existing aria string ${t}! Supported strings: ${Object.keys(ae)}`);
      const n = e[t];
      if (Jn.includes(t) && typeof n != "function")
        throw new Error(`${t} should be a function but instead it is a ${typeof n}, ${N(n)}`);
      if (Qn.includes(t) && typeof n != "string" && typeof n != "function")
        throw new Error(`${t} should be a string or a function but instead it is a ${typeof n}, ${N(n)}`);
      if (er.includes(t) && typeof n != "string")
        throw new Error(`${t} should be a string but instead it is a ${typeof n}, ${N(n)}`);
    }), it = { ...ae, ...e };
  }
  Xt();
}
function _t(e, t, n) {
  const r = e[t];
  return typeof r == "function" ? r(n) : r;
}
function Dt(e, t) {
  try {
    return _t(it, e, t);
  } catch (n) {
    g(() => [`aria string formatter for "${e}" threw, falling back to the default`, n]);
    try {
      return _t(ae, e, t);
    } catch (r) {
      return g(() => [`default aria string formatter for "${e}" also threw`, r]), "";
    }
  }
}
function Xt() {
  We || K.forEach(
    (e, t) => Object.entries(ht).forEach(([n, r]) => {
      const o = t.getElementById(n);
      o && jt(o, Dt(r, mt));
    })
  );
}
function sr(e) {
  mt = { ...e }, Xt();
}
function le(e, t, n) {
  ir(Dt(e, t), n);
}
let Le = dt;
function Ar(e) {
  if (e == null)
    Le = dt;
  else {
    if (typeof e != "string" || !Object.prototype.hasOwnProperty.call(Je, e))
      throw new Error(
        `setKeyboardDragTrigger expects one of ${Object.keys(Je).map((t) => `"${t}"`).join(", ")} or null but instead got a ${typeof e}, ${N(e)}`
      );
    Le = e;
  }
  sr({ keyboardDragTrigger: Le });
}
function qt(e) {
  return Je[Le].includes(e);
}
const ar = "--any--", Ot = {
  outline: "rgba(255, 255, 102, 0.7) solid 2px"
};
let S = !1, de, R, H = "", V, $, J = "", ze;
const Ge = /* @__PURE__ */ new WeakSet(), Xe = /* @__PURE__ */ new WeakMap(), qe = /* @__PURE__ */ new WeakMap(), at = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), ke = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Map();
let ct;
function cr(e) {
  const t = [e];
  for (let n = e.defaultView?.frameElement; n && t[t.length - 1] !== document; n = y(n).frameElement)
    t.push(n.ownerDocument);
  return t;
}
function lr(e) {
  const t = cr(e.ownerDocument);
  t.forEach((n, r) => {
    let o = Be.get(n);
    if (!o) {
      g(() => "adding global keydown and click handlers");
      const i = { keydown: ur, click: fr, pagehide: gr };
      o = { win: n.defaultView, zoneCount: 0, documentCount: 0, handlers: {} }, Object.entries(i).forEach(([a, s]) => {
        o.handlers[a] = (c) => s(c), o.win?.addEventListener(a, o.handlers[a]);
      }), Be.set(n, o);
    }
    o.documentCount++, r === 0 && o.zoneCount++ === 0 && (ct = nr(n));
  }), ke.set(e, t);
}
function Jt(e) {
  const t = ke.get(e);
  t && (ke.delete(e), t.forEach((n, r) => {
    const o = Be.get(n);
    r === 0 && --o.zoneCount === 0 && rr(n), !(--o.documentCount > 0) && (g(() => "removing global keydown and click handlers"), Be.delete(n), Object.entries(o.handlers).forEach(([i, a]) => o.win?.removeEventListener(i, a)));
  }));
}
function dr(e, t) {
  g(() => "registering drop-zone if absent"), Q.has(t) || Q.set(t, /* @__PURE__ */ new Set()), Q.get(t).has(e) || (Q.get(t).add(e), Mt()), ke.get(e)?.[0] !== e.ownerDocument && (Jt(e), lr(e));
}
function Rt(e, t) {
  g(() => "unregistering drop-zone"), S && R === e && ie();
  const n = Q.get(t);
  !n || !n.delete(e) || (Pt(), n.size === 0 && Q.delete(t), Jt(e));
}
function ur(e) {
  if (S)
    switch (e.key) {
      case "Escape": {
        ie();
        break;
      }
    }
}
function fr(e) {
  S && (Ge.has(e.currentTarget.document.activeElement) || (g(() => "clicked outside of any draggable"), ie()));
}
function gr(e) {
  S && R && y(R) === e.currentTarget && (g(() => "the focused zone's window is going away"), ie());
}
function ve(e, t = ze) {
  return e.ownerDocument === t;
}
function pr(e, t) {
  const n = e.getBoundingClientRect(), r = t.getBoundingClientRect();
  return n.top < r.top || n.left < r.left;
}
function Et(e) {
  const t = w.get(e);
  return t.type === de && !t.dropFromOthersDisabled && !V.contains(e) && ve(e);
}
function Qt(e) {
  return e !== R && Et(e) ? 0 : -1;
}
function hr() {
  w.forEach((e, t) => {
    t.tabIndex = Qt(t);
  });
}
function mr() {
  return w.get(R)?.items.some((t) => t[T] === $) ? !0 : (g(() => "dragged item is gone, dropping"), ie(), !1);
}
function St(e) {
  if (g(() => "zone focus"), !S) return;
  const t = e.currentTarget;
  if (t === R || !Et(t) || !mr()) return;
  const n = R, r = $;
  H = t.getAttribute("aria-label") || "";
  const { items: o } = w.get(R), i = o.find((p) => p[T] === $), a = o.indexOf(i), s = o.splice(a, 1)[0], { items: c, autoAriaDisabled: u } = w.get(t);
  pr(t, R) ? (c.push(s), u || le(
    "movedToZoneEnd",
    {
      itemLabel: J,
      zoneLabel: H,
      position: c.length,
      count: c.length
    },
    t.ownerDocument
  )) : (c.unshift(s), u || le(
    "movedToZoneStart",
    {
      itemLabel: J,
      zoneLabel: H,
      position: 1,
      count: c.length
    },
    t.ownerDocument
  )), S && (R = t), fe(n, o, { trigger: C.DROPPED_INTO_ANOTHER, id: r, source: M.KEYBOARD }), w.has(t) && fe(t, c, { trigger: C.DROPPED_INTO_ZONE, id: r, source: M.KEYBOARD });
}
function en() {
  at.forEach(({ update: e }, t) => e(w.get(t)));
}
function ie(e = !0) {
  if (!S || !R) return;
  g(() => "drop");
  const t = R, n = w.get(t), r = $, o = de;
  if (!n) return;
  const i = J, a = H, s = ze;
  if (V = null, $ = null, J = "", de = null, R = null, H = "", ze = void 0, S = !1, !n.autoAriaDisabled) {
    const p = n.items, E = p.findIndex((d) => d[T] === r);
    le(
      "dropped",
      {
        itemLabel: i,
        zoneLabel: a,
        position: (E < 0 ? 0 : E) + 1,
        count: p.length
      },
      t.ownerDocument
    );
  }
  const { activeElement: c } = t.ownerDocument;
  Ge.has(c) && c.blur(), e && ee(t, n.items, {
    trigger: C.DRAG_STOPPED,
    id: r,
    source: M.KEYBOARD
  });
  const u = Q.get(o);
  u && ut(
    Array.from(u).filter((p) => ve(p, s)),
    (p) => w.get(p).dropTargetStyle,
    (p) => w.get(p).dropTargetClasses
  ), en();
}
function Dr(e, t) {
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
  function o(d, l, f) {
    d.length <= 1 || d.splice(f, 1, d.splice(l, 1, d[f])[0]);
  }
  function i(d) {
    return S && e === R && ve(e) && d.currentTarget === V && d.target === V;
  }
  function a(d) {
    switch (g(() => ["handling key down", d.key]), d.key) {
      case "Enter":
      case " ": {
        if (!qt(d.key) || (d.target.disabled !== void 0 || d.target.href || d.target.isContentEditable) && !Ge.has(d.target))
          return;
        d.preventDefault(), d.stopPropagation(), S ? ie() : s(d);
        break;
      }
      case "ArrowDown":
      case "ArrowRight": {
        if (!i(d)) return;
        d.preventDefault(), d.stopPropagation();
        const { items: l } = w.get(e), f = Array.from(e.children), h = f.indexOf(d.currentTarget);
        if (g(() => ["arrow down", h]), h < f.length - 1) {
          if (r.autoAriaDisabled || le(
            "movedToPosition",
            {
              itemLabel: J,
              zoneLabel: H,
              position: h + 2,
              count: l.length
            },
            e.ownerDocument
          ), !i(d)) break;
          o(l, h, h + 1), fe(e, l, { trigger: C.DROPPED_INTO_ZONE, id: $, source: M.KEYBOARD });
        }
        break;
      }
      case "ArrowUp":
      case "ArrowLeft": {
        if (!i(d)) return;
        d.preventDefault(), d.stopPropagation();
        const { items: l } = w.get(e), h = Array.from(e.children).indexOf(d.currentTarget);
        if (g(() => ["arrow up", h]), h > 0) {
          if (r.autoAriaDisabled || le(
            "movedToPosition",
            {
              itemLabel: J,
              zoneLabel: H,
              position: h,
              count: l.length
            },
            e.ownerDocument
          ), !i(d)) break;
          o(l, h, h - 1), fe(e, l, { trigger: C.DROPPED_INTO_ZONE, id: $, source: M.KEYBOARD });
        }
        break;
      }
    }
  }
  function s(d) {
    g(() => "drag start"), u(d.currentTarget), R = e, H = e.getAttribute("aria-label") || "", de = r.type, S = !0, ze = e.ownerDocument;
    const l = Array.from(Q.get(r.type)).filter((f) => f === R || Et(f));
    if (nt(
      l,
      (f) => w.get(f).dropTargetStyle,
      (f) => w.get(f).dropTargetClasses
    ), !r.autoAriaDisabled) {
      const f = w.get(e).items, h = f.findIndex((v) => v[T] === $);
      le(
        "dragStarted",
        {
          itemLabel: J,
          zoneLabel: H,
          position: (h < 0 ? 0 : h) + 1,
          count: f.length,
          canMoveBetweenZones: l.length > 1
        },
        e.ownerDocument
      );
    }
    S && (ee(e, w.get(e).items, { trigger: C.DRAG_STARTED, id: $, source: M.KEYBOARD }), en());
  }
  function c(d) {
    S && d.currentTarget !== V && (d.stopPropagation(), ie(!1), s(d));
  }
  function u(d) {
    const { items: l } = w.get(e), f = Array.from(e.children), h = f.indexOf(d);
    V = d, V.tabIndex = r.zoneItemTabIndex, $ = l[h][T], J = f[h].getAttribute("aria-label") || "";
  }
  function p({
    items: d = [],
    type: l = ar,
    dragDisabled: f = !1,
    zoneTabIndex: h = 0,
    zoneItemTabIndex: v = 0,
    dropFromOthersDisabled: x = !1,
    dropTargetStyle: G = Ot,
    dropTargetClasses: k = [],
    autoAriaDisabled: F = !1
  }) {
    r.items = [...d], r.dragDisabled = f, r.dropFromOthersDisabled = x, r.zoneTabIndex = h, r.zoneItemTabIndex = v, r.dropTargetStyle = G, r.dropTargetClasses = k, r.autoAriaDisabled = F, r.type && l !== r.type && Rt(e, r.type), r.type = l, dr(e, l), F || (e.setAttribute("role", "list"), e.setAttribute("aria-describedby", f ? ct.DND_ZONE_DRAG_DISABLED : ct.DND_ZONE_ACTIVE)), w.set(e, r);
    let j = !1;
    S ? (j = ve(e) && r.type === de && r.items.some((L) => L[T] === $) && e !== R, j && (R = e, H = e.getAttribute("aria-label") || ""), e.tabIndex = Qt(e)) : e.tabIndex = r.zoneTabIndex, e.addEventListener("focus", St);
    for (let L = 0; L < e.children.length; L++) {
      const P = e.children[L];
      Ge.add(P), P.tabIndex = S ? -1 : r.zoneItemTabIndex, F || P.setAttribute("role", "listitem"), P.removeEventListener("keydown", Xe.get(P)), P.removeEventListener("click", qe.get(P)), f || (P.addEventListener("keydown", a), Xe.set(P, a), P.addEventListener("click", c), qe.set(P, c)), S && ve(e) && r.type === de && r.items[L]?.[T] === $ && (g(() => ["focusing on", { i: L, focusedItemId: $ }]), V = P, V.tabIndex = r.zoneItemTabIndex, P.focus());
    }
    j && S && hr();
  }
  p(t);
  const E = {
    update: (d) => {
      g(() => `keyboard dndzone will update newOptions: ${N(d)}`), p(d);
    },
    destroy: () => {
      if (!n) {
        n = !0, g(() => "keyboard dndzone will destroy"), e.removeEventListener("focus", St);
        for (const d of e.children)
          d.removeEventListener("keydown", Xe.get(d)), d.removeEventListener("click", qe.get(d));
        Rt(e, r.type), w.delete(e), at.delete(e);
      }
    }
  };
  return at.set(e, E), E;
}
function Er(e, t) {
  if (yr(e))
    return {
      update: () => {
      },
      destroy: () => {
      }
    };
  xt(t);
  const n = qn(e, t), r = Dr(e, t);
  return {
    update: (o) => {
      xt(o), n.update(o), r.update(o);
    },
    destroy: () => {
      n.destroy(), r.destroy();
    }
  };
}
function yr(e) {
  return !!e.closest(`[${mn}="true"]`);
}
function xt(e) {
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
    dropTargetClasses: p,
    transformDraggedElement: E,
    autoAriaDisabled: d,
    centreDraggedOnCursor: l,
    useCursorForDetection: f,
    delayTouchStart: h,
    dropAnimationDisabled: v,
    ...x
  } = e;
  if (Object.keys(x).length > 0 && console.warn("dndzone will ignore unknown options", x), !t)
    throw new Error("no 'items' key provided to dndzone");
  const G = t.find((k) => !(T in k));
  if (G)
    throw new Error(`missing '${T}' property for item ${N(G)}`);
  if (p && !Array.isArray(p))
    throw new Error(`dropTargetClasses should be an array but instead it is a ${typeof p}, ${N(p)}`);
  if (s && !Lt(s))
    throw new Error(`zoneTabIndex should be a number but instead it is a ${typeof s}, ${N(s)}`);
  if (c && !Lt(c))
    throw new Error(`zoneItemTabIndex should be a number but instead it is a ${typeof c}, ${N(c)}`);
  if (h !== void 0 && h !== !1) {
    const k = h === !0, F = typeof h == "number" && isFinite(h) && h >= 0;
    if (!k && !F)
      throw new Error(
        `delayTouchStart should be a boolean (true/false) or a non-negative number but instead it is a ${typeof h}, ${N(
          h
        )}`
      );
  }
}
function Lt(e) {
  return !isNaN(e) && function(t) {
    return (t | 0) === t;
  }(parseFloat(e));
}
function tn(e) {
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
const B = tn(!0), ue = tn(!1);
function Nt() {
  return {
    dragDisabled: ue.get() || B.get(),
    zoneItemTabIndex: -1
  };
}
function _r(e, t) {
  ue.set(t?.dragDisabled ?? !1);
  let n = t;
  const r = Er(e, {
    ...n,
    ...Nt()
  });
  function o() {
    r.update({
      ...n,
      ...Nt()
    });
  }
  B.subscribe(o);
  function i(s) {
    const {
      info: { source: c, trigger: u }
    } = s.detail;
    c === M.KEYBOARD && u === C.DRAG_STOPPED && B.set(!0);
  }
  function a(s) {
    const {
      info: { source: c }
    } = s.detail;
    c === M.POINTER && B.set(!0);
  }
  return e.addEventListener("consider", i), e.addEventListener("finalize", a), {
    update: (s) => {
      n = s, ue.set(n?.dragDisabled ?? !1), o();
    },
    destroy: () => {
      r.destroy(), e.removeEventListener("consider", i), e.removeEventListener("finalize", a), B.unsubscribe(o);
    }
  };
}
function Or(e) {
  e.setAttribute("role", "button");
  let t;
  function n(a) {
    a.preventDefault(), B.set(!1), t = y(e), t.addEventListener("mouseup", o), t.addEventListener("touchend", o), t.addEventListener("pagehide", o);
  }
  function r(a) {
    qt(a.key) && B.set(!1);
  }
  function o() {
    B.set(!0), t.removeEventListener("mouseup", o), t.removeEventListener("touchend", o), t.removeEventListener("pagehide", o);
  }
  const i = () => {
    const a = ue.get(), s = B.get();
    a ? (e.tabIndex = -1, e.style.cursor = "") : (e.tabIndex = s ? 0 : -1, e.style.cursor = s ? "grab" : "grabbing");
  };
  return ue.subscribe(i), B.subscribe(i), e.addEventListener("mousedown", n), e.addEventListener("touchstart", n), e.addEventListener("keydown", r), {
    update: () => {
    },
    destroy: () => {
      e.removeEventListener("mousedown", n), e.removeEventListener("touchstart", n), e.removeEventListener("keydown", r), ue.unsubscribe(i), B.unsubscribe(i);
    }
  };
}
export {
  En as DRAGGED_ELEMENT_ID,
  re as FEATURE_FLAG_NAMES,
  Qe as SHADOW_BACKUP_ID_PROPERTY_NAME,
  Ie as SHADOW_ITEM_MARKER_PROPERTY_NAME,
  Dn as SHADOW_PLACEHOLDER_ITEM_ID,
  M as SOURCES,
  C as TRIGGERS,
  ir as alertToScreenReader,
  Er as dndzone,
  Or as dragHandle,
  _r as dragHandleZone,
  Tr as getOriginallySuppliedItemId,
  br as overrideItemIdKeyNameBeforeInitialisingDndZones,
  Ir as setAriaStrings,
  vr as setDebugMode,
  wr as setFeatureFlag,
  Ar as setKeyboardDragTrigger
};
//# sourceMappingURL=index.mjs.map
