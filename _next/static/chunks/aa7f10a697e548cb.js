(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  81875,
  (t) => {
    t.v({
      className: "londrina_solid_650572aa-module__s5_IZq__className",
      variable: "londrina_solid_650572aa-module__s5_IZq__variable",
    });
  },
  60531,
  (t, e, i) => {
    e.exports = function () {
      var t = document.getSelection();
      if (!t.rangeCount) return function () {};
      for (var e = document.activeElement, i = [], n = 0; n < t.rangeCount; n++)
        i.push(t.getRangeAt(n));
      switch (e.tagName.toUpperCase()) {
        case "INPUT":
        case "TEXTAREA":
          e.blur();
          break;
        default:
          e = null;
      }
      return (
        t.removeAllRanges(),
        function () {
          "Caret" === t.type && t.removeAllRanges(),
            t.rangeCount ||
              i.forEach(function (e) {
                t.addRange(e);
              }),
            e && e.focus();
        }
      );
    };
  },
  8328,
  (t, e, i) => {
    "use strict";
    var n = t.r(60531),
      s = { "text/plain": "Text", "text/html": "Url", default: "Text" };
    e.exports = function (t, e) {
      var i,
        r,
        a,
        o,
        l,
        u,
        h,
        c,
        d = !1;
      e || (e = {}), (a = e.debug || !1);
      try {
        if (
          ((l = n()),
          (u = document.createRange()),
          (h = document.getSelection()),
          ((c = document.createElement("span")).textContent = t),
          (c.ariaHidden = "true"),
          (c.style.all = "unset"),
          (c.style.position = "fixed"),
          (c.style.top = 0),
          (c.style.clip = "rect(0, 0, 0, 0)"),
          (c.style.whiteSpace = "pre"),
          (c.style.webkitUserSelect = "text"),
          (c.style.MozUserSelect = "text"),
          (c.style.msUserSelect = "text"),
          (c.style.userSelect = "text"),
          c.addEventListener("copy", function (i) {
            if ((i.stopPropagation(), e.format))
              if ((i.preventDefault(), void 0 === i.clipboardData)) {
                a && console.warn("unable to use e.clipboardData"),
                  a && console.warn("trying IE specific stuff"),
                  window.clipboardData.clearData();
                var n = s[e.format] || s.default;
                window.clipboardData.setData(n, t);
              } else
                i.clipboardData.clearData(),
                  i.clipboardData.setData(e.format, t);
            e.onCopy && (i.preventDefault(), e.onCopy(i.clipboardData));
          }),
          document.body.appendChild(c),
          u.selectNodeContents(c),
          h.addRange(u),
          !document.execCommand("copy"))
        )
          throw Error("copy command was unsuccessful");
        d = !0;
      } catch (n) {
        a && console.error("unable to copy using execCommand: ", n),
          a && console.warn("trying IE specific stuff");
        try {
          window.clipboardData.setData(e.format || "text", t),
            e.onCopy && e.onCopy(window.clipboardData),
            (d = !0);
        } catch (n) {
          a && console.error("unable to copy using clipboardData: ", n),
            a && console.error("falling back to prompt"),
            (i =
              "message" in e ? e.message : "Copy to clipboard: #{key}, Enter"),
            (r = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C"),
            (o = i.replace(/#{\s*key\s*}/g, r)),
            window.prompt(o, t);
        }
      } finally {
        h &&
          ("function" == typeof h.removeRange
            ? h.removeRange(u)
            : h.removeAllRanges()),
          c && document.body.removeChild(c),
          l();
      }
      return d;
    };
  },
  6335,
  (t, e, i) => {
    "use strict";
    function n(t) {
      return (n =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
          ? function (t) {
              return typeof t;
            }
          : function (t) {
              return t &&
                "function" == typeof Symbol &&
                t.constructor === Symbol &&
                t !== Symbol.prototype
                ? "symbol"
                : typeof t;
            })(t);
    }
    Object.defineProperty(i, "__esModule", { value: !0 }),
      (i.CopyToClipboard = void 0);
    var s = o(t.r(91788)),
      r = o(t.r(8328)),
      a = ["text", "onCopy", "options", "children"];
    function o(t) {
      return t && t.__esModule ? t : { default: t };
    }
    function l(t, e) {
      var i = Object.keys(t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(t);
        e &&
          (n = n.filter(function (e) {
            return Object.getOwnPropertyDescriptor(t, e).enumerable;
          })),
          i.push.apply(i, n);
      }
      return i;
    }
    function u(t) {
      for (var e = 1; e < arguments.length; e++) {
        var i = null != arguments[e] ? arguments[e] : {};
        e % 2
          ? l(Object(i), !0).forEach(function (e) {
              p(t, e, i[e]);
            })
          : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i))
          : l(Object(i)).forEach(function (e) {
              Object.defineProperty(
                t,
                e,
                Object.getOwnPropertyDescriptor(i, e)
              );
            });
      }
      return t;
    }
    function h(t, e) {
      return (h =
        Object.setPrototypeOf ||
        function (t, e) {
          return (t.__proto__ = e), t;
        })(t, e);
    }
    function c(t) {
      if (void 0 === t)
        throw ReferenceError(
          "this hasn't been initialised - super() hasn't been called"
        );
      return t;
    }
    function d(t) {
      return (d = Object.setPrototypeOf
        ? Object.getPrototypeOf
        : function (t) {
            return t.__proto__ || Object.getPrototypeOf(t);
          })(t);
    }
    function p(t, e, i) {
      return (
        e in t
          ? Object.defineProperty(t, e, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (t[e] = i),
        t
      );
    }
    var m = (function (t) {
      if ("function" != typeof t && null !== t)
        throw TypeError("Super expression must either be null or a function");
      (l.prototype = Object.create(t && t.prototype, {
        constructor: { value: l, writable: !0, configurable: !0 },
      })),
        Object.defineProperty(l, "prototype", { writable: !1 }),
        t && h(l, t);
      var e,
        i,
        o =
          ((e = (function () {
            if (
              "undefined" == typeof Reflect ||
              !Reflect.construct ||
              Reflect.construct.sham
            )
              return !1;
            if ("function" == typeof Proxy) return !0;
            try {
              return (
                Boolean.prototype.valueOf.call(
                  Reflect.construct(Boolean, [], function () {})
                ),
                !0
              );
            } catch (t) {
              return !1;
            }
          })()),
          function () {
            var t,
              i = d(l);
            return (
              (t = e
                ? Reflect.construct(i, arguments, d(this).constructor)
                : i.apply(this, arguments)),
              (function (t, e) {
                if (e && ("object" === n(e) || "function" == typeof e))
                  return e;
                if (void 0 !== e)
                  throw TypeError(
                    "Derived constructors may only return object or undefined"
                  );
                return c(t);
              })(this, t)
            );
          });
      function l() {
        var t;
        if (!(this instanceof l))
          throw TypeError("Cannot call a class as a function");
        for (var e = arguments.length, i = Array(e), n = 0; n < e; n++)
          i[n] = arguments[n];
        return (
          p(
            c((t = o.call.apply(o, [this].concat(i)))),
            "onClick",
            function (e) {
              var i = t.props,
                n = i.text,
                a = i.onCopy,
                o = i.children,
                l = i.options,
                u = s.default.Children.only(o),
                h = (0, r.default)(n, l);
              a && a(n, h),
                u &&
                  u.props &&
                  "function" == typeof u.props.onClick &&
                  u.props.onClick(e);
            }
          ),
          t
        );
      }
      return (
        (i = [
          {
            key: "render",
            value: function () {
              var t = this.props,
                e = (t.text, t.onCopy, t.options, t.children),
                i = (function (t, e) {
                  if (null == t) return {};
                  var i,
                    n,
                    s = (function (t, e) {
                      if (null == t) return {};
                      var i,
                        n,
                        s = {},
                        r = Object.keys(t);
                      for (n = 0; n < r.length; n++)
                        (i = r[n]), e.indexOf(i) >= 0 || (s[i] = t[i]);
                      return s;
                    })(t, e);
                  if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    for (n = 0; n < r.length; n++)
                      (i = r[n]),
                        !(e.indexOf(i) >= 0) &&
                          Object.prototype.propertyIsEnumerable.call(t, i) &&
                          (s[i] = t[i]);
                  }
                  return s;
                })(t, a),
                n = s.default.Children.only(e);
              return s.default.cloneElement(
                n,
                u(u({}, i), {}, { onClick: this.onClick })
              );
            },
          },
        ]),
        (function (t, e) {
          for (var i = 0; i < e.length; i++) {
            var n = e[i];
            (n.enumerable = n.enumerable || !1),
              (n.configurable = !0),
              "value" in n && (n.writable = !0),
              Object.defineProperty(t, n.key, n);
          }
        })(l.prototype, i),
        Object.defineProperty(l, "prototype", { writable: !1 }),
        l
      );
    })(s.default.PureComponent);
    (i.CopyToClipboard = m),
      p(m, "defaultProps", { onCopy: void 0, options: void 0 });
  },
  58925,
  (t, e, i) => {
    "use strict";
    var n = t.r(6335).CopyToClipboard;
    (n.CopyToClipboard = n), (e.exports = n);
  },
  10477,
  (t) => {
    "use strict";
    let e;
    t.s(["default", () => rm], 10477);
    var i = t.i(91398),
      n = t.i(81875);
    let s = {
      className: n.default.className,
      style: {
        fontFamily: "'Londrina Solid', 'Londrina Solid Fallback'",
        fontStyle: "normal",
      },
    };
    null != n.default.variable && (s.variable = n.default.variable);
    var r = t.i(91788);
    let a = [
        "transformPerspective",
        "x",
        "y",
        "z",
        "translateX",
        "translateY",
        "translateZ",
        "scale",
        "scaleX",
        "scaleY",
        "rotate",
        "rotateX",
        "rotateY",
        "rotateZ",
        "skew",
        "skewX",
        "skewY",
      ],
      o = new Set(a),
      l = (t) => (180 * t) / Math.PI,
      u = (t) => c(l(Math.atan2(t[1], t[0]))),
      h = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
        rotate: u,
        rotateZ: u,
        skewX: (t) => l(Math.atan(t[1])),
        skewY: (t) => l(Math.atan(t[2])),
        skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
      },
      c = (t) => ((t %= 360) < 0 && (t += 360), t),
      d = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
      p = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
      m = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: d,
        scaleY: p,
        scale: (t) => (d(t) + p(t)) / 2,
        rotateX: (t) => c(l(Math.atan2(t[6], t[5]))),
        rotateY: (t) => c(l(Math.atan2(-t[2], t[0]))),
        rotateZ: u,
        rotate: u,
        skewX: (t) => l(Math.atan(t[4])),
        skewY: (t) => l(Math.atan(t[1])),
        skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
      };
    function f(t) {
      return +!!t.includes("scale");
    }
    function g(t, e) {
      let i, n;
      if (!t || "none" === t) return f(e);
      let s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
      if (s) (i = m), (n = s);
      else {
        let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        (i = h), (n = e);
      }
      if (!n) return f(e);
      let r = i[e],
        a = n[1].split(",").map(v);
      return "function" == typeof r ? r(a) : a[r];
    }
    function v(t) {
      return parseFloat(t.trim());
    }
    let y = (t) => (e) => "string" == typeof e && e.startsWith(t),
      x = y("--"),
      w = y("var(--"),
      b = (t) => !!w(t) && T.test(t.split("/*")[0].trim()),
      T =
        /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    function P(t) {
      let { top: e, left: i, right: n, bottom: s } = t;
      return { x: { min: i, max: n }, y: { min: e, max: s } };
    }
    let S = (t, e, i) => t + (e - t) * i;
    function j(t) {
      return void 0 === t || 1 === t;
    }
    function A(t) {
      let { scale: e, scaleX: i, scaleY: n } = t;
      return !j(e) || !j(i) || !j(n);
    }
    function C(t) {
      return (
        A(t) ||
        V(t) ||
        t.z ||
        t.rotate ||
        t.rotateX ||
        t.rotateY ||
        t.skewX ||
        t.skewY
      );
    }
    function V(t) {
      var e, i;
      return ((e = t.x) && "0%" !== e) || ((i = t.y) && "0%" !== i);
    }
    function M(t, e, i, n, s) {
      return void 0 !== s && (t = n + s * (t - n)), n + i * (t - n) + e;
    }
    function k(t) {
      let e =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        n = arguments.length > 3 ? arguments[3] : void 0,
        s = arguments.length > 4 ? arguments[4] : void 0;
      (t.min = M(t.min, e, i, n, s)), (t.max = M(t.max, e, i, n, s));
    }
    function E(t, e) {
      let { x: i, y: n } = e;
      k(t.x, i.translate, i.scale, i.originPoint),
        k(t.y, n.translate, n.scale, n.originPoint);
    }
    function D(t, e) {
      (t.min = t.min + e), (t.max = t.max + e);
    }
    function R(t, e, i, n) {
      let s =
          arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0.5,
        r = S(t.min, t.max, s);
      k(t, e, i, r, n);
    }
    function F(t, e) {
      R(t.x, e.x, e.scaleX, e.scale, e.originX),
        R(t.y, e.y, e.scaleY, e.scale, e.originY);
    }
    function O(t, e) {
      return P(
        (function (t, e) {
          if (!e) return t;
          let i = e({ x: t.left, y: t.top }),
            n = e({ x: t.right, y: t.bottom });
          return { top: i.y, left: i.x, bottom: n.y, right: n.x };
        })(t.getBoundingClientRect(), e)
      );
    }
    let N = new Set([
        "width",
        "height",
        "top",
        "left",
        "right",
        "bottom",
        ...a,
      ]),
      B = (t, e, i) => (i > e ? e : i < t ? t : i),
      L = {
        test: (t) => "number" == typeof t,
        parse: parseFloat,
        transform: (t) => t,
      },
      I = { ...L, transform: (t) => B(0, 1, t) },
      U = { ...L, default: 1 },
      W = (t) => ({
        test: (e) =>
          "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
        parse: parseFloat,
        transform: (e) => "".concat(e).concat(t),
      }),
      _ = W("deg"),
      z = W("%"),
      H = W("px"),
      Y = W("vh"),
      X = W("vw"),
      K = {
        ...z,
        parse: (t) => z.parse(t) / 100,
        transform: (t) => z.transform(100 * t),
      },
      q = (t) => (e) => e.test(t),
      G = [L, H, z, _, X, Y, { test: (t) => "auto" === t, parse: (t) => t }],
      Z = (t) => G.find(q(t));
    t.i(50461);
    let $ = () => {},
      J = () => {},
      Q = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),
      tt = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
      te = (t) => t === L || t === H,
      ti = new Set(["x", "y", "z"]),
      tn = a.filter((t) => !ti.has(t)),
      ts = {
        width: (t, e) => {
          let { x: i } = t,
            { paddingLeft: n = "0", paddingRight: s = "0" } = e;
          return i.max - i.min - parseFloat(n) - parseFloat(s);
        },
        height: (t, e) => {
          let { y: i } = t,
            { paddingTop: n = "0", paddingBottom: s = "0" } = e;
          return i.max - i.min - parseFloat(n) - parseFloat(s);
        },
        top: (t, e) => {
          let { top: i } = e;
          return parseFloat(i);
        },
        left: (t, e) => {
          let { left: i } = e;
          return parseFloat(i);
        },
        bottom: (t, e) => {
          let { y: i } = t,
            { top: n } = e;
          return parseFloat(n) + (i.max - i.min);
        },
        right: (t, e) => {
          let { x: i } = t,
            { left: n } = e;
          return parseFloat(n) + (i.max - i.min);
        },
        x: (t, e) => {
          let { transform: i } = e;
          return g(i, "x");
        },
        y: (t, e) => {
          let { transform: i } = e;
          return g(i, "y");
        },
      };
    (ts.translateX = ts.x), (ts.translateY = ts.y);
    let tr = (t) => t,
      ta = {},
      to = [
        "setup",
        "read",
        "resolveKeyframes",
        "preUpdate",
        "update",
        "preRender",
        "render",
        "postRender",
      ],
      tl = { value: null, addProjectionMetrics: null };
    function tu(t, e) {
      let i = !1,
        n = !0,
        s = { delta: 0, timestamp: 0, isProcessing: !1 },
        r = () => (i = !0),
        a = to.reduce(
          (t, i) => (
            (t[i] = (function (t, e) {
              let i = new Set(),
                n = new Set(),
                s = !1,
                r = !1,
                a = new WeakSet(),
                o = { delta: 0, timestamp: 0, isProcessing: !1 },
                l = 0;
              function u(e) {
                a.has(e) && (h.schedule(e), t()), l++, e(o);
              }
              let h = {
                schedule: function (t) {
                  let e =
                      arguments.length > 1 &&
                      void 0 !== arguments[1] &&
                      arguments[1],
                    r =
                      arguments.length > 2 &&
                      void 0 !== arguments[2] &&
                      arguments[2],
                    o = r && s ? i : n;
                  return e && a.add(t), o.has(t) || o.add(t), t;
                },
                cancel: (t) => {
                  n.delete(t), a.delete(t);
                },
                process: (t) => {
                  if (((o = t), s)) {
                    r = !0;
                    return;
                  }
                  (s = !0),
                    ([i, n] = [n, i]),
                    i.forEach(u),
                    e && tl.value && tl.value.frameloop[e].push(l),
                    (l = 0),
                    i.clear(),
                    (s = !1),
                    r && ((r = !1), h.process(t));
                },
              };
              return h;
            })(r, e ? i : void 0)),
            t
          ),
          {}
        ),
        {
          setup: o,
          read: l,
          resolveKeyframes: u,
          preUpdate: h,
          update: c,
          preRender: d,
          render: p,
          postRender: m,
        } = a,
        f = () => {
          let r = ta.useManualTiming ? s.timestamp : performance.now();
          (i = !1),
            ta.useManualTiming ||
              (s.delta = n
                ? 1e3 / 60
                : Math.max(Math.min(r - s.timestamp, 40), 1)),
            (s.timestamp = r),
            (s.isProcessing = !0),
            o.process(s),
            l.process(s),
            u.process(s),
            h.process(s),
            c.process(s),
            d.process(s),
            p.process(s),
            m.process(s),
            (s.isProcessing = !1),
            i && e && ((n = !1), t(f));
        };
      return {
        schedule: to.reduce((e, r) => {
          let o = a[r];
          return (
            (e[r] = function (e) {
              let r =
                  arguments.length > 1 &&
                  void 0 !== arguments[1] &&
                  arguments[1],
                a =
                  arguments.length > 2 &&
                  void 0 !== arguments[2] &&
                  arguments[2];
              return (
                !i && ((i = !0), (n = !0), s.isProcessing || t(f)),
                o.schedule(e, r, a)
              );
            }),
            e
          );
        }, {}),
        cancel: (t) => {
          for (let e = 0; e < to.length; e++) a[to[e]].cancel(t);
        },
        state: s,
        steps: a,
      };
    }
    let {
        schedule: th,
        cancel: tc,
        state: td,
        steps: tp,
      } = tu(
        "undefined" != typeof requestAnimationFrame
          ? requestAnimationFrame
          : tr,
        !0
      ),
      tm = new Set(),
      tf = !1,
      tg = !1,
      tv = !1;
    function ty() {
      if (tg) {
        let t = Array.from(tm).filter((t) => t.needsMeasurement),
          e = new Set(t.map((t) => t.element)),
          i = new Map();
        e.forEach((t) => {
          let e = (function (t) {
            let e = [];
            return (
              tn.forEach((i) => {
                let n = t.getValue(i);
                void 0 !== n &&
                  (e.push([i, n.get()]), n.set(+!!i.startsWith("scale")));
              }),
              e
            );
          })(t);
          e.length && (i.set(t, e), t.render());
        }),
          t.forEach((t) => t.measureInitialState()),
          e.forEach((t) => {
            t.render();
            let e = i.get(t);
            e &&
              e.forEach((e) => {
                var i;
                let [n, s] = e;
                null == (i = t.getValue(n)) || i.set(s);
              });
          }),
          t.forEach((t) => t.measureEndState()),
          t.forEach((t) => {
            void 0 !== t.suspendedScrollY &&
              window.scrollTo(0, t.suspendedScrollY);
          });
      }
      (tg = !1), (tf = !1), tm.forEach((t) => t.complete(tv)), tm.clear();
    }
    function tx() {
      tm.forEach((t) => {
        t.readKeyframes(), t.needsMeasurement && (tg = !0);
      });
    }
    class tw {
      scheduleResolve() {
        (this.state = "scheduled"),
          this.isAsync
            ? (tm.add(this),
              tf || ((tf = !0), th.read(tx), th.resolveKeyframes(ty)))
            : (this.readKeyframes(), this.complete());
      }
      readKeyframes() {
        let {
          unresolvedKeyframes: t,
          name: e,
          element: i,
          motionValue: n,
        } = this;
        if (null === t[0]) {
          let s = null == n ? void 0 : n.get(),
            r = t[t.length - 1];
          if (void 0 !== s) t[0] = s;
          else if (i && e) {
            let n = i.readValue(e, r);
            null != n && (t[0] = n);
          }
          void 0 === t[0] && (t[0] = r), n && void 0 === s && n.set(t[0]);
        }
        for (let e = 1; e < t.length; e++) null != t[e] || (t[e] = t[e - 1]);
      }
      setFinalKeyframe() {}
      measureInitialState() {}
      renderEndStyles() {}
      measureEndState() {}
      complete() {
        let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (this.state = "complete"),
          this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
          tm.delete(this);
      }
      cancel() {
        "scheduled" === this.state &&
          (tm.delete(this), (this.state = "pending"));
      }
      resume() {
        "pending" === this.state && this.scheduleResolve();
      }
      constructor(t, e, i, n, s, r = !1) {
        (this.state = "pending"),
          (this.isAsync = !1),
          (this.needsMeasurement = !1),
          (this.unresolvedKeyframes = [...t]),
          (this.onComplete = e),
          (this.name = i),
          (this.motionValue = n),
          (this.element = s),
          (this.isAsync = r);
      }
    }
    let tb = (t) => /^0[^.\s]+$/u.test(t),
      tT = (t) => Math.round(1e5 * t) / 1e5,
      tP = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
      tS =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
      tj = (t, e) => (i) =>
        !!(
          ("string" == typeof i && tS.test(i) && i.startsWith(t)) ||
          (e && null != i && Object.prototype.hasOwnProperty.call(i, e))
        ),
      tA = (t, e, i) => (n) => {
        if ("string" != typeof n) return n;
        let [s, r, a, o] = n.match(tP);
        return {
          [t]: parseFloat(s),
          [e]: parseFloat(r),
          [i]: parseFloat(a),
          alpha: void 0 !== o ? parseFloat(o) : 1,
        };
      },
      tC = { ...L, transform: (t) => Math.round(B(0, 255, t)) },
      tV = {
        test: tj("rgb", "red"),
        parse: tA("red", "green", "blue"),
        transform: (t) => {
          let { red: e, green: i, blue: n, alpha: s = 1 } = t;
          return (
            "rgba(" +
            tC.transform(e) +
            ", " +
            tC.transform(i) +
            ", " +
            tC.transform(n) +
            ", " +
            tT(I.transform(s)) +
            ")"
          );
        },
      },
      tM = {
        test: tj("#"),
        parse: function (t) {
          let e = "",
            i = "",
            n = "",
            s = "";
          return (
            t.length > 5
              ? ((e = t.substring(1, 3)),
                (i = t.substring(3, 5)),
                (n = t.substring(5, 7)),
                (s = t.substring(7, 9)))
              : ((e = t.substring(1, 2)),
                (i = t.substring(2, 3)),
                (n = t.substring(3, 4)),
                (s = t.substring(4, 5)),
                (e += e),
                (i += i),
                (n += n),
                (s += s)),
            {
              red: parseInt(e, 16),
              green: parseInt(i, 16),
              blue: parseInt(n, 16),
              alpha: s ? parseInt(s, 16) / 255 : 1,
            }
          );
        },
        transform: tV.transform,
      },
      tk = {
        test: tj("hsl", "hue"),
        parse: tA("hue", "saturation", "lightness"),
        transform: (t) => {
          let { hue: e, saturation: i, lightness: n, alpha: s = 1 } = t;
          return (
            "hsla(" +
            Math.round(e) +
            ", " +
            z.transform(tT(i)) +
            ", " +
            z.transform(tT(n)) +
            ", " +
            tT(I.transform(s)) +
            ")"
          );
        },
      },
      tE = {
        test: (t) => tV.test(t) || tM.test(t) || tk.test(t),
        parse: (t) =>
          tV.test(t) ? tV.parse(t) : tk.test(t) ? tk.parse(t) : tM.parse(t),
        transform: (t) =>
          "string" == typeof t
            ? t
            : t.hasOwnProperty("red")
            ? tV.transform(t)
            : tk.transform(t),
        getAnimatableNone: (t) => {
          let e = tE.parse(t);
          return (e.alpha = 0), tE.transform(e);
        },
      },
      tD =
        /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
      tR = "number",
      tF = "color",
      tO =
        /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
    function tN(t) {
      let e = t.toString(),
        i = [],
        n = { color: [], number: [], var: [] },
        s = [],
        r = 0,
        a = e
          .replace(
            tO,
            (t) => (
              tE.test(t)
                ? (n.color.push(r), s.push(tF), i.push(tE.parse(t)))
                : t.startsWith("var(")
                ? (n.var.push(r), s.push("var"), i.push(t))
                : (n.number.push(r), s.push(tR), i.push(parseFloat(t))),
              ++r,
              "${}"
            )
          )
          .split("${}");
      return { values: i, split: a, indexes: n, types: s };
    }
    function tB(t) {
      return tN(t).values;
    }
    function tL(t) {
      let { split: e, types: i } = tN(t),
        n = e.length;
      return (t) => {
        let s = "";
        for (let r = 0; r < n; r++)
          if (((s += e[r]), void 0 !== t[r])) {
            let e = i[r];
            e === tR
              ? (s += tT(t[r]))
              : e === tF
              ? (s += tE.transform(t[r]))
              : (s += t[r]);
          }
        return s;
      };
    }
    let tI = (t) =>
        "number" == typeof t ? 0 : tE.test(t) ? tE.getAnimatableNone(t) : t,
      tU = {
        test: function (t) {
          var e, i;
          return (
            isNaN(t) &&
            "string" == typeof t &&
            ((null == (e = t.match(tP)) ? void 0 : e.length) || 0) +
              ((null == (i = t.match(tD)) ? void 0 : i.length) || 0) >
              0
          );
        },
        parse: tB,
        createTransformer: tL,
        getAnimatableNone: function (t) {
          let e = tB(t);
          return tL(t)(e.map(tI));
        },
      },
      tW = new Set(["brightness", "contrast", "saturate", "opacity"]);
    function t_(t) {
      let [e, i] = t.slice(0, -1).split("(");
      if ("drop-shadow" === e) return t;
      let [n] = i.match(tP) || [];
      if (!n) return t;
      let s = i.replace(n, ""),
        r = +!!tW.has(e);
      return n !== i && (r *= 100), e + "(" + r + s + ")";
    }
    let tz = /\b([a-z-]*)\(.*?\)/gu,
      tH = {
        ...tU,
        getAnimatableNone: (t) => {
          let e = t.match(tz);
          return e ? e.map(t_).join(" ") : t;
        },
      },
      tY = { ...L, transform: Math.round },
      tX = {
        borderWidth: H,
        borderTopWidth: H,
        borderRightWidth: H,
        borderBottomWidth: H,
        borderLeftWidth: H,
        borderRadius: H,
        radius: H,
        borderTopLeftRadius: H,
        borderTopRightRadius: H,
        borderBottomRightRadius: H,
        borderBottomLeftRadius: H,
        width: H,
        maxWidth: H,
        height: H,
        maxHeight: H,
        top: H,
        right: H,
        bottom: H,
        left: H,
        padding: H,
        paddingTop: H,
        paddingRight: H,
        paddingBottom: H,
        paddingLeft: H,
        margin: H,
        marginTop: H,
        marginRight: H,
        marginBottom: H,
        marginLeft: H,
        backgroundPositionX: H,
        backgroundPositionY: H,
        rotate: _,
        rotateX: _,
        rotateY: _,
        rotateZ: _,
        scale: U,
        scaleX: U,
        scaleY: U,
        scaleZ: U,
        skew: _,
        skewX: _,
        skewY: _,
        distance: H,
        translateX: H,
        translateY: H,
        translateZ: H,
        x: H,
        y: H,
        z: H,
        perspective: H,
        transformPerspective: H,
        opacity: I,
        originX: K,
        originY: K,
        originZ: H,
        zIndex: tY,
        fillOpacity: I,
        strokeOpacity: I,
        numOctaves: tY,
      },
      tK = {
        ...tX,
        color: tE,
        backgroundColor: tE,
        outlineColor: tE,
        fill: tE,
        stroke: tE,
        borderColor: tE,
        borderTopColor: tE,
        borderRightColor: tE,
        borderBottomColor: tE,
        borderLeftColor: tE,
        filter: tH,
        WebkitFilter: tH,
      },
      tq = (t) => tK[t];
    function tG(t, e) {
      let i = tq(t);
      return (
        i !== tH && (i = tU),
        i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
      );
    }
    let tZ = new Set(["auto", "none", "0"]);
    class t$ extends tw {
      readKeyframes() {
        let { unresolvedKeyframes: t, element: e, name: i } = this;
        if (!e || !e.current) return;
        super.readKeyframes();
        for (let i = 0; i < t.length; i++) {
          let n = t[i];
          if ("string" == typeof n && b((n = n.trim()))) {
            let s = (function t(e, i) {
              let n =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : 1;
              J(
                n <= 4,
                'Max CSS variable fallback depth detected in property "'.concat(
                  e,
                  '". This may indicate a circular fallback dependency.'
                ),
                "max-css-var-depth"
              );
              let [s, r] = (function (t) {
                let e = tt.exec(t);
                if (!e) return [,];
                let [, i, n, s] = e;
                return ["--".concat(null != i ? i : n), s];
              })(e);
              if (!s) return;
              let a = window.getComputedStyle(i).getPropertyValue(s);
              if (a) {
                let t = a.trim();
                return Q(t) ? parseFloat(t) : t;
              }
              return b(r) ? t(r, i, n + 1) : r;
            })(n, e.current);
            void 0 !== s && (t[i] = s),
              i === t.length - 1 && (this.finalKeyframe = n);
          }
        }
        if ((this.resolveNoneKeyframes(), !N.has(i) || 2 !== t.length)) return;
        let [n, s] = t,
          r = Z(n),
          a = Z(s);
        if (r !== a)
          if (te(r) && te(a))
            for (let e = 0; e < t.length; e++) {
              let i = t[e];
              "string" == typeof i && (t[e] = parseFloat(i));
            }
          else ts[i] && (this.needsMeasurement = !0);
      }
      resolveNoneKeyframes() {
        let { unresolvedKeyframes: t, name: e } = this,
          i = [];
        for (let e = 0; e < t.length; e++) {
          var n;
          (null === t[e] ||
            ("number" == typeof (n = t[e])
              ? 0 === n
              : null === n || "none" === n || "0" === n || tb(n))) &&
            i.push(e);
        }
        i.length &&
          (function (t, e, i) {
            let n,
              s = 0;
            for (; s < t.length && !n; ) {
              let e = t[s];
              "string" == typeof e &&
                !tZ.has(e) &&
                tN(e).values.length &&
                (n = t[s]),
                s++;
            }
            if (n && i) for (let s of e) t[s] = tG(i, n);
          })(t, i, e);
      }
      measureInitialState() {
        let { element: t, unresolvedKeyframes: e, name: i } = this;
        if (!t || !t.current) return;
        "height" === i && (this.suspendedScrollY = window.pageYOffset),
          (this.measuredOrigin = ts[i](
            t.measureViewportBox(),
            window.getComputedStyle(t.current)
          )),
          (e[0] = this.measuredOrigin);
        let n = e[e.length - 1];
        void 0 !== n && t.getValue(i, n).jump(n, !1);
      }
      measureEndState() {
        var t;
        let { element: e, name: i, unresolvedKeyframes: n } = this;
        if (!e || !e.current) return;
        let s = e.getValue(i);
        s && s.jump(this.measuredOrigin, !1);
        let r = n.length - 1,
          a = n[r];
        (n[r] = ts[i](
          e.measureViewportBox(),
          window.getComputedStyle(e.current)
        )),
          null !== a &&
            void 0 === this.finalKeyframe &&
            (this.finalKeyframe = a),
          (null == (t = this.removedTransforms) ? void 0 : t.length) &&
            this.removedTransforms.forEach((t) => {
              let [i, n] = t;
              e.getValue(i).set(n);
            }),
          this.resolveNoneKeyframes();
      }
      constructor(t, e, i, n, s) {
        super(t, e, i, n, s, !0);
      }
    }
    let tJ = (t) => !!(t && t.getVelocity);
    function tQ() {
      e = void 0;
    }
    let t0 = {
      now: () => (
        void 0 === e &&
          t0.set(
            td.isProcessing || ta.useManualTiming
              ? td.timestamp
              : performance.now()
          ),
        e
      ),
      set: (t) => {
        (e = t), queueMicrotask(tQ);
      },
    };
    function t1(t, e) {
      -1 === t.indexOf(e) && t.push(e);
    }
    function t2(t, e) {
      let i = t.indexOf(e);
      i > -1 && t.splice(i, 1);
    }
    class t3 {
      add(t) {
        return t1(this.subscriptions, t), () => t2(this.subscriptions, t);
      }
      notify(t, e, i) {
        let n = this.subscriptions.length;
        if (n)
          if (1 === n) this.subscriptions[0](t, e, i);
          else
            for (let s = 0; s < n; s++) {
              let n = this.subscriptions[s];
              n && n(t, e, i);
            }
      }
      getSize() {
        return this.subscriptions.length;
      }
      clear() {
        this.subscriptions.length = 0;
      }
      constructor() {
        this.subscriptions = [];
      }
    }
    let t5 = { current: void 0 };
    class t8 {
      setCurrent(t) {
        (this.current = t),
          (this.updatedAt = t0.now()),
          null === this.canTrackVelocity &&
            void 0 !== t &&
            (this.canTrackVelocity = !isNaN(parseFloat(this.current)));
      }
      setPrevFrameValue() {
        let t =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : this.current;
        (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
      }
      onChange(t) {
        return this.on("change", t);
      }
      on(t, e) {
        this.events[t] || (this.events[t] = new t3());
        let i = this.events[t].add(e);
        return "change" === t
          ? () => {
              i(),
                th.read(() => {
                  this.events.change.getSize() || this.stop();
                });
            }
          : i;
      }
      clearListeners() {
        for (let t in this.events) this.events[t].clear();
      }
      attach(t, e) {
        (this.passiveEffect = t), (this.stopPassiveEffect = e);
      }
      set(t) {
        this.passiveEffect
          ? this.passiveEffect(t, this.updateAndNotify)
          : this.updateAndNotify(t);
      }
      setWithVelocity(t, e, i) {
        this.set(e),
          (this.prev = void 0),
          (this.prevFrameValue = t),
          (this.prevUpdatedAt = this.updatedAt - i);
      }
      jump(t) {
        let e =
          !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        this.updateAndNotify(t),
          (this.prev = t),
          (this.prevUpdatedAt = this.prevFrameValue = void 0),
          e && this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
      dirty() {
        var t;
        null == (t = this.events.change) || t.notify(this.current);
      }
      addDependent(t) {
        this.dependents || (this.dependents = new Set()),
          this.dependents.add(t);
      }
      removeDependent(t) {
        this.dependents && this.dependents.delete(t);
      }
      get() {
        return t5.current && t5.current.push(this), this.current;
      }
      getPrevious() {
        return this.prev;
      }
      getVelocity() {
        var t;
        let e = t0.now();
        if (
          !this.canTrackVelocity ||
          void 0 === this.prevFrameValue ||
          e - this.updatedAt > 30
        )
          return 0;
        let i = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
        return (
          (t = parseFloat(this.current) - parseFloat(this.prevFrameValue)),
          i ? (1e3 / i) * t : 0
        );
      }
      start(t) {
        return (
          this.stop(),
          new Promise((e) => {
            (this.hasAnimated = !0),
              (this.animation = t(e)),
              this.events.animationStart && this.events.animationStart.notify();
          }).then(() => {
            this.events.animationComplete &&
              this.events.animationComplete.notify(),
              this.clearAnimation();
          })
        );
      }
      stop() {
        this.animation &&
          (this.animation.stop(),
          this.events.animationCancel && this.events.animationCancel.notify()),
          this.clearAnimation();
      }
      isAnimating() {
        return !!this.animation;
      }
      clearAnimation() {
        delete this.animation;
      }
      destroy() {
        var t, e;
        null == (t = this.dependents) || t.clear(),
          null == (e = this.events.destroy) || e.notify(),
          this.clearListeners(),
          this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect();
      }
      constructor(t, e = {}) {
        (this.canTrackVelocity = null),
          (this.events = {}),
          (this.updateAndNotify = (t) => {
            let e = t0.now();
            if (
              (this.updatedAt !== e && this.setPrevFrameValue(),
              (this.prev = this.current),
              this.setCurrent(t),
              this.current !== this.prev)
            ) {
              var i;
              if (
                (null == (i = this.events.change) || i.notify(this.current),
                this.dependents)
              )
                for (let t of this.dependents) t.dirty();
            }
          }),
          (this.hasAnimated = !1),
          this.setCurrent(t),
          (this.owner = e.owner);
      }
    }
    function t4(t, e) {
      return new t8(t, e);
    }
    let t6 = [...G, tE, tU],
      { schedule: t9 } = tu(queueMicrotask, !1),
      t7 = {
        animation: [
          "animate",
          "variants",
          "whileHover",
          "whileTap",
          "exit",
          "whileInView",
          "whileFocus",
          "whileDrag",
        ],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"],
      },
      et = {};
    for (let t in t7) et[t] = { isEnabled: (e) => t7[t].some((t) => !!e[t]) };
    let ee = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
      ei = () => ({ x: ee(), y: ee() }),
      en = () => ({ min: 0, max: 0 }),
      es = () => ({ x: en(), y: en() }),
      er = "undefined" != typeof window,
      ea = { current: null },
      eo = { current: !1 },
      el = new WeakMap();
    function eu(t) {
      return null !== t && "object" == typeof t && "function" == typeof t.start;
    }
    function eh(t) {
      return "string" == typeof t || Array.isArray(t);
    }
    let ec = [
        "animate",
        "whileInView",
        "whileFocus",
        "whileHover",
        "whileTap",
        "whileDrag",
        "exit",
      ],
      ed = ["initial", ...ec];
    function ep(t) {
      return eu(t.animate) || ed.some((e) => eh(t[e]));
    }
    function em(t) {
      return !!(ep(t) || t.variants);
    }
    function ef(t) {
      let e = [{}, {}];
      return (
        null == t ||
          t.values.forEach((t, i) => {
            (e[0][i] = t.get()), (e[1][i] = t.getVelocity());
          }),
        e
      );
    }
    function eg(t, e, i, n) {
      if ("function" == typeof e) {
        let [s, r] = ef(n);
        e = e(void 0 !== i ? i : t.custom, s, r);
      }
      if (
        ("string" == typeof e && (e = t.variants && t.variants[e]),
        "function" == typeof e)
      ) {
        let [s, r] = ef(n);
        e = e(void 0 !== i ? i : t.custom, s, r);
      }
      return e;
    }
    let ev = [
      "AnimationStart",
      "AnimationComplete",
      "Update",
      "BeforeLayoutMeasure",
      "LayoutMeasure",
      "LayoutAnimationStart",
      "LayoutAnimationComplete",
    ];
    class ey {
      scrapeMotionValuesFromProps(t, e, i) {
        return {};
      }
      mount(t) {
        var e;
        (this.current = t),
          el.set(t, this),
          this.projection &&
            !this.projection.instance &&
            this.projection.mount(t),
          this.parent &&
            this.isVariantNode &&
            !this.isControllingVariants &&
            (this.removeFromVariantTree = this.parent.addVariantChild(this)),
          this.values.forEach((t, e) => this.bindToMotionValue(e, t)),
          eo.current ||
            (function () {
              if (((eo.current = !0), er))
                if (window.matchMedia) {
                  let t = window.matchMedia("(prefers-reduced-motion)"),
                    e = () => (ea.current = t.matches);
                  t.addEventListener("change", e), e();
                } else ea.current = !1;
            })(),
          (this.shouldReduceMotion =
            "never" !== this.reducedMotionConfig &&
            ("always" === this.reducedMotionConfig || ea.current)),
          null == (e = this.parent) || e.addChild(this),
          this.update(this.props, this.presenceContext);
      }
      unmount() {
        var t;
        for (let e in (this.projection && this.projection.unmount(),
        tc(this.notifyUpdate),
        tc(this.render),
        this.valueSubscriptions.forEach((t) => t()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        null == (t = this.parent) || t.removeChild(this),
        this.events))
          this.events[e].clear();
        for (let t in this.features) {
          let e = this.features[t];
          e && (e.unmount(), (e.isMounted = !1));
        }
        this.current = null;
      }
      addChild(t) {
        this.children.add(t),
          null != this.enteringChildren || (this.enteringChildren = new Set()),
          this.enteringChildren.add(t);
      }
      removeChild(t) {
        this.children.delete(t),
          this.enteringChildren && this.enteringChildren.delete(t);
      }
      bindToMotionValue(t, e) {
        let i;
        this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
        let n = o.has(t);
        n && this.onBindTransform && this.onBindTransform();
        let s = e.on("change", (e) => {
          (this.latestValues[t] = e),
            this.props.onUpdate && th.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender();
        });
        window.MotionCheckAppearSync &&
          (i = window.MotionCheckAppearSync(this, t, e)),
          this.valueSubscriptions.set(t, () => {
            s(), i && i(), e.owner && e.stop();
          });
      }
      sortNodePosition(t) {
        return this.current &&
          this.sortInstanceNodePosition &&
          this.type === t.type
          ? this.sortInstanceNodePosition(this.current, t.current)
          : 0;
      }
      updateFeatures() {
        let t = "animation";
        for (t in et) {
          let e = et[t];
          if (!e) continue;
          let { isEnabled: i, Feature: n } = e;
          if (
            (!this.features[t] &&
              n &&
              i(this.props) &&
              (this.features[t] = new n(this)),
            this.features[t])
          ) {
            let e = this.features[t];
            e.isMounted ? e.update() : (e.mount(), (e.isMounted = !0));
          }
        }
      }
      triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props);
      }
      measureViewportBox() {
        return this.current
          ? this.measureInstanceViewportBox(this.current, this.props)
          : es();
      }
      getStaticValue(t) {
        return this.latestValues[t];
      }
      setStaticValue(t, e) {
        this.latestValues[t] = e;
      }
      update(t, e) {
        (t.transformTemplate || this.props.transformTemplate) &&
          this.scheduleRender(),
          (this.prevProps = this.props),
          (this.props = t),
          (this.prevPresenceContext = this.presenceContext),
          (this.presenceContext = e);
        for (let e = 0; e < ev.length; e++) {
          let i = ev[e];
          this.propEventSubscriptions[i] &&
            (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
          let n = t["on" + i];
          n && (this.propEventSubscriptions[i] = this.on(i, n));
        }
        (this.prevMotionValues = (function (t, e, i) {
          for (let n in e) {
            let s = e[n],
              r = i[n];
            if (tJ(s)) t.addValue(n, s);
            else if (tJ(r)) t.addValue(n, t4(s, { owner: t }));
            else if (r !== s)
              if (t.hasValue(n)) {
                let e = t.getValue(n);
                !0 === e.liveStyle ? e.jump(s) : e.hasAnimated || e.set(s);
              } else {
                let e = t.getStaticValue(n);
                t.addValue(n, t4(void 0 !== e ? e : s, { owner: t }));
              }
          }
          for (let n in i) void 0 === e[n] && t.removeValue(n);
          return e;
        })(
          this,
          this.scrapeMotionValuesFromProps(t, this.prevProps, this),
          this.prevMotionValues
        )),
          this.handleChildMotionValue && this.handleChildMotionValue();
      }
      getProps() {
        return this.props;
      }
      getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0;
      }
      getDefaultTransition() {
        return this.props.transition;
      }
      getTransformPagePoint() {
        return this.props.transformPagePoint;
      }
      getClosestVariantNode() {
        return this.isVariantNode
          ? this
          : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
      }
      addVariantChild(t) {
        let e = this.getClosestVariantNode();
        if (e)
          return (
            e.variantChildren && e.variantChildren.add(t),
            () => e.variantChildren.delete(t)
          );
      }
      addValue(t, e) {
        let i = this.values.get(t);
        e !== i &&
          (i && this.removeValue(t),
          this.bindToMotionValue(t, e),
          this.values.set(t, e),
          (this.latestValues[t] = e.get()));
      }
      removeValue(t) {
        this.values.delete(t);
        let e = this.valueSubscriptions.get(t);
        e && (e(), this.valueSubscriptions.delete(t)),
          delete this.latestValues[t],
          this.removeValueFromRenderState(t, this.renderState);
      }
      hasValue(t) {
        return this.values.has(t);
      }
      getValue(t, e) {
        if (this.props.values && this.props.values[t])
          return this.props.values[t];
        let i = this.values.get(t);
        return (
          void 0 === i &&
            void 0 !== e &&
            ((i = t4(null === e ? void 0 : e, { owner: this })),
            this.addValue(t, i)),
          i
        );
      }
      readValue(t, e) {
        var i;
        let n =
          void 0 === this.latestValues[t] && this.current
            ? null != (i = this.getBaseTargetFromProps(this.props, t))
              ? i
              : this.readValueFromInstance(this.current, t, this.options)
            : this.latestValues[t];
        if (null != n) {
          if ("string" == typeof n && (Q(n) || tb(n))) n = parseFloat(n);
          else {
            let i;
            (i = n), !t6.find(q(i)) && tU.test(e) && (n = tG(t, e));
          }
          this.setBaseTarget(t, tJ(n) ? n.get() : n);
        }
        return tJ(n) ? n.get() : n;
      }
      setBaseTarget(t, e) {
        this.baseTarget[t] = e;
      }
      getBaseTarget(t) {
        let e,
          { initial: i } = this.props;
        if ("string" == typeof i || "object" == typeof i) {
          var n;
          let s = eg(
            this.props,
            i,
            null == (n = this.presenceContext) ? void 0 : n.custom
          );
          s && (e = s[t]);
        }
        if (i && void 0 !== e) return e;
        let s = this.getBaseTargetFromProps(this.props, t);
        return void 0 === s || tJ(s)
          ? void 0 !== this.initialValues[t] && void 0 === e
            ? void 0
            : this.baseTarget[t]
          : s;
      }
      on(t, e) {
        return (
          this.events[t] || (this.events[t] = new t3()), this.events[t].add(e)
        );
      }
      notify(t) {
        for (
          var e = arguments.length, i = Array(e > 1 ? e - 1 : 0), n = 1;
          n < e;
          n++
        )
          i[n - 1] = arguments[n];
        this.events[t] && this.events[t].notify(...i);
      }
      scheduleRenderMicrotask() {
        t9.render(this.render);
      }
      constructor(
        {
          parent: t,
          props: e,
          presenceContext: i,
          reducedMotionConfig: n,
          blockInitialAnimation: s,
          visualState: r,
        },
        a = {}
      ) {
        (this.current = null),
          (this.children = new Set()),
          (this.isVariantNode = !1),
          (this.isControllingVariants = !1),
          (this.shouldReduceMotion = null),
          (this.values = new Map()),
          (this.KeyframeResolver = tw),
          (this.features = {}),
          (this.valueSubscriptions = new Map()),
          (this.prevMotionValues = {}),
          (this.events = {}),
          (this.propEventSubscriptions = {}),
          (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
          (this.render = () => {
            this.current &&
              (this.triggerBuild(),
              this.renderInstance(
                this.current,
                this.renderState,
                this.props.style,
                this.projection
              ));
          }),
          (this.renderScheduledAt = 0),
          (this.scheduleRender = () => {
            let t = t0.now();
            this.renderScheduledAt < t &&
              ((this.renderScheduledAt = t), th.render(this.render, !1, !0));
          });
        let { latestValues: o, renderState: l } = r;
        (this.latestValues = o),
          (this.baseTarget = { ...o }),
          (this.initialValues = e.initial ? { ...o } : {}),
          (this.renderState = l),
          (this.parent = t),
          (this.props = e),
          (this.presenceContext = i),
          (this.depth = t ? t.depth + 1 : 0),
          (this.reducedMotionConfig = n),
          (this.options = a),
          (this.blockInitialAnimation = !!s),
          (this.isControllingVariants = ep(e)),
          (this.isVariantNode = em(e)),
          this.isVariantNode && (this.variantChildren = new Set()),
          (this.manuallyAnimateOnMount = !!(t && t.current));
        let { willChange: u, ...h } = this.scrapeMotionValuesFromProps(
          e,
          {},
          this
        );
        for (let t in h) {
          let e = h[t];
          void 0 !== o[t] && tJ(e) && e.set(o[t]);
        }
      }
    }
    class ex extends ey {
      sortInstanceNodePosition(t, e) {
        return 2 & t.compareDocumentPosition(e) ? 1 : -1;
      }
      getBaseTargetFromProps(t, e) {
        return t.style ? t.style[e] : void 0;
      }
      removeValueFromRenderState(t, e) {
        let { vars: i, style: n } = e;
        delete i[t], delete n[t];
      }
      handleChildMotionValue() {
        this.childSubscription &&
          (this.childSubscription(), delete this.childSubscription);
        let { children: t } = this.props;
        tJ(t) &&
          (this.childSubscription = t.on("change", (t) => {
            this.current && (this.current.textContent = "".concat(t));
          }));
      }
      constructor() {
        super(...arguments), (this.KeyframeResolver = t$);
      }
    }
    let ew = (t, e) => (e && "number" == typeof t ? e.transform(t) : t),
      eb = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective",
      },
      eT = a.length;
    function eP(t, e, i) {
      let { style: n, vars: s, transformOrigin: r } = t,
        l = !1,
        u = !1;
      for (let t in e) {
        let i = e[t];
        if (o.has(t)) {
          l = !0;
          continue;
        }
        if (x(t)) {
          s[t] = i;
          continue;
        }
        {
          let e = ew(i, tX[t]);
          t.startsWith("origin") ? ((u = !0), (r[t] = e)) : (n[t] = e);
        }
      }
      if (
        (!e.transform &&
          (l || i
            ? (n.transform = (function (t, e, i) {
                let n = "",
                  s = !0;
                for (let r = 0; r < eT; r++) {
                  let o = a[r],
                    l = t[o];
                  if (void 0 === l) continue;
                  let u = !0;
                  if (
                    !(u =
                      "number" == typeof l
                        ? l === +!!o.startsWith("scale")
                        : 0 === parseFloat(l)) ||
                    i
                  ) {
                    let t = ew(l, tX[o]);
                    if (!u) {
                      s = !1;
                      let e = eb[o] || o;
                      n += "".concat(e, "(").concat(t, ") ");
                    }
                    i && (e[o] = t);
                  }
                }
                return (
                  (n = n.trim()),
                  i ? (n = i(e, s ? "" : n)) : s && (n = "none"),
                  n
                );
              })(e, t.transform, i))
            : n.transform && (n.transform = "none")),
        u)
      ) {
        let { originX: t = "50%", originY: e = "50%", originZ: i = 0 } = r;
        n.transformOrigin = "".concat(t, " ").concat(e, " ").concat(i);
      }
    }
    function eS(t, e, i, n) {
      let s,
        { style: r, vars: a } = e,
        o = t.style;
      for (s in r) o[s] = r[s];
      for (s in (null == n || n.applyProjectionStyles(o, i), a))
        o.setProperty(s, a[s]);
    }
    let ej = {};
    function eA(t, e) {
      let { layout: i, layoutId: n } = e;
      return (
        o.has(t) ||
        t.startsWith("origin") ||
        ((i || void 0 !== n) && (!!ej[t] || "opacity" === t))
      );
    }
    function eC(t, e, i) {
      let { style: n } = t,
        s = {};
      for (let a in n) {
        var r;
        (tJ(n[a]) ||
          (e.style && tJ(e.style[a])) ||
          eA(a, t) ||
          (null == i || null == (r = i.getValue(a)) ? void 0 : r.liveStyle) !==
            void 0) &&
          (s[a] = n[a]);
      }
      return s;
    }
    class eV extends ex {
      readValueFromInstance(t, e) {
        var i;
        if (o.has(e))
          return (null == (i = this.projection) ? void 0 : i.isProjecting)
            ? f(e)
            : ((t, e) => {
                let { transform: i = "none" } = getComputedStyle(t);
                return g(i, e);
              })(t, e);
        {
          let i = window.getComputedStyle(t),
            n = (x(e) ? i.getPropertyValue(e) : i[e]) || 0;
          return "string" == typeof n ? n.trim() : n;
        }
      }
      measureInstanceViewportBox(t, e) {
        let { transformPagePoint: i } = e;
        return O(t, i);
      }
      build(t, e, i) {
        eP(t, e, i.transformTemplate);
      }
      scrapeMotionValuesFromProps(t, e, i) {
        return eC(t, e, i);
      }
      constructor() {
        super(...arguments), (this.type = "html"), (this.renderInstance = eS);
      }
    }
    let eM = (t) => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
      ek = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
      eE = { offset: "strokeDashoffset", array: "strokeDasharray" };
    function eD(t, e, i, n, s) {
      var r, a;
      let {
        attrX: o,
        attrY: l,
        attrScale: u,
        pathLength: h,
        pathSpacing: c = 1,
        pathOffset: d = 0,
        ...p
      } = e;
      if ((eP(t, p, n), i)) {
        t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
        return;
      }
      (t.attrs = t.style), (t.style = {});
      let { attrs: m, style: f } = t;
      m.transform && ((f.transform = m.transform), delete m.transform),
        (f.transform || m.transformOrigin) &&
          ((f.transformOrigin =
            null != (r = m.transformOrigin) ? r : "50% 50%"),
          delete m.transformOrigin),
        f.transform &&
          ((f.transformBox =
            null != (a = null == s ? void 0 : s.transformBox) ? a : "fill-box"),
          delete m.transformBox),
        void 0 !== o && (m.x = o),
        void 0 !== l && (m.y = l),
        void 0 !== u && (m.scale = u),
        void 0 !== h &&
          (function (t, e) {
            let i =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : 1,
              n =
                arguments.length > 3 && void 0 !== arguments[3]
                  ? arguments[3]
                  : 0,
              s =
                !(arguments.length > 4) ||
                void 0 === arguments[4] ||
                arguments[4];
            t.pathLength = 1;
            let r = s ? ek : eE;
            t[r.offset] = H.transform(-n);
            let a = H.transform(e),
              o = H.transform(i);
            t[r.array] = "".concat(a, " ").concat(o);
          })(m, h, c, d, !1);
    }
    let eR = new Set([
        "baseFrequency",
        "diffuseConstant",
        "kernelMatrix",
        "kernelUnitLength",
        "keySplines",
        "keyTimes",
        "limitingConeAngle",
        "markerHeight",
        "markerWidth",
        "numOctaves",
        "targetX",
        "targetY",
        "surfaceScale",
        "specularConstant",
        "specularExponent",
        "stdDeviation",
        "tableValues",
        "viewBox",
        "gradientTransform",
        "pathLength",
        "startOffset",
        "textLength",
        "lengthAdjust",
      ]),
      eF = (t) => "string" == typeof t && "svg" === t.toLowerCase();
    function eO(t, e, i) {
      let n = eC(t, e, i);
      for (let i in t)
        (tJ(t[i]) || tJ(e[i])) &&
          (n[
            -1 !== a.indexOf(i)
              ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
              : i
          ] = t[i]);
      return n;
    }
    class eN extends ex {
      getBaseTargetFromProps(t, e) {
        return t[e];
      }
      readValueFromInstance(t, e) {
        if (o.has(e)) {
          let t = tq(e);
          return (t && t.default) || 0;
        }
        return (e = eR.has(e) ? e : eM(e)), t.getAttribute(e);
      }
      scrapeMotionValuesFromProps(t, e, i) {
        return eO(t, e, i);
      }
      build(t, e, i) {
        eD(t, e, this.isSVGTag, i.transformTemplate, i.style);
      }
      renderInstance(t, e, i, n) {
        for (let i in (eS(t, e, void 0, n), e.attrs))
          t.setAttribute(eR.has(i) ? i : eM(i), e.attrs[i]);
      }
      mount(t) {
        (this.isSVGTag = eF(t.tagName)), super.mount(t);
      }
      constructor() {
        super(...arguments),
          (this.type = "svg"),
          (this.isSVGTag = !1),
          (this.measureInstanceViewportBox = es);
      }
    }
    let eB = [
      "animate",
      "circle",
      "defs",
      "desc",
      "ellipse",
      "g",
      "image",
      "line",
      "filter",
      "marker",
      "mask",
      "metadata",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "rect",
      "stop",
      "switch",
      "symbol",
      "svg",
      "text",
      "tspan",
      "use",
      "view",
    ];
    function eL(t) {
      if ("string" != typeof t || t.includes("-"));
      else if (eB.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
      return !1;
    }
    let eI = (0, r.createContext)({}),
      eU = (0, r.createContext)({ strict: !1 }),
      eW = (0, r.createContext)({
        transformPagePoint: (t) => t,
        isStatic: !1,
        reducedMotion: "never",
      }),
      e_ = (0, r.createContext)({});
    function ez(t) {
      return Array.isArray(t) ? t.join(" ") : t;
    }
    let eH = () => ({
      style: {},
      transform: {},
      transformOrigin: {},
      vars: {},
    });
    function eY(t, e, i) {
      for (let n in e) tJ(e[n]) || eA(n, i) || (t[n] = e[n]);
    }
    let eX = () => ({ ...eH(), attrs: {} }),
      eK = new Set([
        "animate",
        "exit",
        "variants",
        "initial",
        "style",
        "values",
        "variants",
        "transition",
        "transformTemplate",
        "custom",
        "inherit",
        "onBeforeLayoutMeasure",
        "onAnimationStart",
        "onAnimationComplete",
        "onUpdate",
        "onDragStart",
        "onDrag",
        "onDragEnd",
        "onMeasureDragConstraints",
        "onDirectionLock",
        "onDragTransitionEnd",
        "_dragX",
        "_dragY",
        "onHoverStart",
        "onHoverEnd",
        "onViewportEnter",
        "onViewportLeave",
        "globalTapTarget",
        "ignoreStrict",
        "viewport",
      ]);
    function eq(t) {
      return (
        t.startsWith("while") ||
        (t.startsWith("drag") && "draggable" !== t) ||
        t.startsWith("layout") ||
        t.startsWith("onTap") ||
        t.startsWith("onPan") ||
        t.startsWith("onLayout") ||
        eK.has(t)
      );
    }
    let eG = (t) => !eq(t);
    try {
      !(function (t) {
        "function" == typeof t &&
          (eG = (e) => (e.startsWith("on") ? !eq(e) : t(e)));
      })(
        (() => {
          let t = Error("Cannot find module '@emotion/is-prop-valid'");
          throw ((t.code = "MODULE_NOT_FOUND"), t);
        })().default
      );
    } catch (t) {}
    let eZ = (0, r.createContext)(null);
    function e$(t) {
      return tJ(t) ? t.get() : t;
    }
    let eJ = (t) => (e, i) => {
        let n = (0, r.useContext)(e_),
          s = (0, r.useContext)(eZ),
          a = () =>
            (function (t, e, i, n) {
              let { scrapeMotionValuesFromProps: s, createRenderState: r } = t;
              return {
                latestValues: (function (t, e, i, n) {
                  let s = {},
                    r = n(t, {});
                  for (let t in r) s[t] = e$(r[t]);
                  let { initial: a, animate: o } = t,
                    l = ep(t),
                    u = em(t);
                  e &&
                    u &&
                    !l &&
                    !1 !== t.inherit &&
                    (void 0 === a && (a = e.initial),
                    void 0 === o && (o = e.animate));
                  let h = !!i && !1 === i.initial,
                    c = (h = h || !1 === a) ? o : a;
                  if (c && "boolean" != typeof c && !eu(c)) {
                    let e = Array.isArray(c) ? c : [c];
                    for (let i = 0; i < e.length; i++) {
                      let n = eg(t, e[i]);
                      if (n) {
                        let { transitionEnd: t, transition: e, ...i } = n;
                        for (let t in i) {
                          let e = i[t];
                          if (Array.isArray(e)) {
                            let t = h ? e.length - 1 : 0;
                            e = e[t];
                          }
                          null !== e && (s[t] = e);
                        }
                        for (let e in t) s[e] = t[e];
                      }
                    }
                  }
                  return s;
                })(e, i, n, s),
                renderState: r(),
              };
            })(t, e, n, s);
        return i
          ? a()
          : (function (t) {
              let e = (0, r.useRef)(null);
              return null === e.current && (e.current = t()), e.current;
            })(a);
      },
      eQ = eJ({ scrapeMotionValuesFromProps: eC, createRenderState: eH }),
      e0 = eJ({ scrapeMotionValuesFromProps: eO, createRenderState: eX }),
      e1 = Symbol.for("motionComponentSymbol");
    function e2(t) {
      return (
        t &&
        "object" == typeof t &&
        Object.prototype.hasOwnProperty.call(t, "current")
      );
    }
    let e3 = "data-" + eM("framerAppearId"),
      e5 = (0, r.createContext)({}),
      e8 = er ? r.useLayoutEffect : r.useEffect;
    function e4(t) {
      var e, n;
      let { forwardMotionProps: s = !1 } =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        a = arguments.length > 2 ? arguments[2] : void 0,
        o = arguments.length > 3 ? arguments[3] : void 0;
      a &&
        (function (t) {
          for (let e in t) et[e] = { ...et[e], ...t[e] };
        })(a);
      let l = eL(t) ? e0 : eQ;
      function u(e, n) {
        var a;
        let u,
          h = {
            ...(0, r.useContext)(eW),
            ...e,
            layoutId: (function (t) {
              let { layoutId: e } = t,
                i = (0, r.useContext)(eI).id;
              return i && void 0 !== e ? i + "-" + e : e;
            })(e),
          },
          { isStatic: c } = h,
          d = (function (t) {
            let { initial: e, animate: i } = (function (t, e) {
              if (ep(t)) {
                let { initial: e, animate: i } = t;
                return {
                  initial: !1 === e || eh(e) ? e : void 0,
                  animate: eh(i) ? i : void 0,
                };
              }
              return !1 !== t.inherit ? e : {};
            })(t, (0, r.useContext)(e_));
            return (0, r.useMemo)(
              () => ({ initial: e, animate: i }),
              [ez(e), ez(i)]
            );
          })(e),
          p = l(e, c);
        if (!c && er) {
          (0, r.useContext)(eU).strict;
          let e = (function (t) {
            let { drag: e, layout: i } = et;
            if (!e && !i) return {};
            let n = { ...e, ...i };
            return {
              MeasureLayout:
                (null == e ? void 0 : e.isEnabled(t)) ||
                (null == i ? void 0 : i.isEnabled(t))
                  ? n.MeasureLayout
                  : void 0,
              ProjectionNode: n.ProjectionNode,
            };
          })(h);
          (u = e.MeasureLayout),
            (d.visualElement = (function (t, e, i, n, s) {
              var a, o, l, u;
              let { visualElement: h } = (0, r.useContext)(e_),
                c = (0, r.useContext)(eU),
                d = (0, r.useContext)(eZ),
                p = (0, r.useContext)(eW).reducedMotion,
                m = (0, r.useRef)(null);
              (n = n || c.renderer),
                !m.current &&
                  n &&
                  (m.current = n(t, {
                    visualState: e,
                    parent: h,
                    props: i,
                    presenceContext: d,
                    blockInitialAnimation: !!d && !1 === d.initial,
                    reducedMotionConfig: p,
                  }));
              let f = m.current,
                g = (0, r.useContext)(e5);
              f &&
                !f.projection &&
                s &&
                ("html" === f.type || "svg" === f.type) &&
                (function (t, e, i, n) {
                  let {
                    layoutId: s,
                    layout: r,
                    drag: a,
                    dragConstraints: o,
                    layoutScroll: l,
                    layoutRoot: u,
                    layoutCrossfade: h,
                  } = e;
                  (t.projection = new i(
                    t.latestValues,
                    e["data-framer-portal-id"]
                      ? void 0
                      : (function t(e) {
                          if (e)
                            return !1 !== e.options.allowProjection
                              ? e.projection
                              : t(e.parent);
                        })(t.parent)
                  )),
                    t.projection.setOptions({
                      layoutId: s,
                      layout: r,
                      alwaysMeasureLayout: !!a || (o && e2(o)),
                      visualElement: t,
                      animationType: "string" == typeof r ? r : "both",
                      initialPromotionConfig: n,
                      crossfade: h,
                      layoutScroll: l,
                      layoutRoot: u,
                    });
                })(m.current, i, s, g);
              let v = (0, r.useRef)(!1);
              (0, r.useInsertionEffect)(() => {
                f && v.current && f.update(i, d);
              });
              let y = i[e3],
                x = (0, r.useRef)(
                  !!y &&
                    !(null == (a = (o = window).MotionHandoffIsComplete)
                      ? void 0
                      : a.call(o, y)) &&
                    (null == (l = (u = window).MotionHasOptimisedAnimation)
                      ? void 0
                      : l.call(u, y))
                );
              return (
                e8(() => {
                  f &&
                    ((v.current = !0),
                    (window.MotionIsMounted = !0),
                    f.updateFeatures(),
                    f.scheduleRenderMicrotask(),
                    x.current &&
                      f.animationState &&
                      f.animationState.animateChanges());
                }),
                (0, r.useEffect)(() => {
                  f &&
                    (!x.current &&
                      f.animationState &&
                      f.animationState.animateChanges(),
                    x.current &&
                      (queueMicrotask(() => {
                        var t, e;
                        null ==
                          (t = (e = window).MotionHandoffMarkAsComplete) ||
                          t.call(e, y);
                      }),
                      (x.current = !1)),
                    (f.enteringChildren = void 0));
                }),
                f
              );
            })(t, p, h, o, e.ProjectionNode));
        }
        return (0, i.jsxs)(e_.Provider, {
          value: d,
          children: [
            u && d.visualElement
              ? (0, i.jsx)(u, { visualElement: d.visualElement, ...h })
              : null,
            (function (t, e, i, n, s) {
              let { latestValues: a } = n,
                o =
                  arguments.length > 5 &&
                  void 0 !== arguments[5] &&
                  arguments[5],
                l = (
                  eL(t)
                    ? function (t, e, i, n) {
                        let s = (0, r.useMemo)(() => {
                          let i = eX();
                          return (
                            eD(i, e, eF(n), t.transformTemplate, t.style),
                            { ...i.attrs, style: { ...i.style } }
                          );
                        }, [e]);
                        if (t.style) {
                          let e = {};
                          eY(e, t.style, t), (s.style = { ...e, ...s.style });
                        }
                        return s;
                      }
                    : function (t, e) {
                        let i = {},
                          n = (function (t, e) {
                            let i = t.style || {},
                              n = {};
                            return (
                              eY(n, i, t),
                              Object.assign(
                                n,
                                (function (t, e) {
                                  let { transformTemplate: i } = t;
                                  return (0, r.useMemo)(() => {
                                    let t = eH();
                                    return (
                                      eP(t, e, i),
                                      Object.assign({}, t.vars, t.style)
                                    );
                                  }, [e]);
                                })(t, e)
                              ),
                              n
                            );
                          })(t, e);
                        return (
                          t.drag &&
                            !1 !== t.dragListener &&
                            ((i.draggable = !1),
                            (n.userSelect =
                              n.WebkitUserSelect =
                              n.WebkitTouchCallout =
                                "none"),
                            (n.touchAction =
                              !0 === t.drag
                                ? "none"
                                : "pan-".concat("x" === t.drag ? "y" : "x"))),
                          void 0 === t.tabIndex &&
                            (t.onTap || t.onTapStart || t.whileTap) &&
                            (i.tabIndex = 0),
                          (i.style = n),
                          i
                        );
                      }
                )(e, a, s, t),
                u = (function (t, e, i) {
                  let n = {};
                  for (let s in t)
                    ("values" !== s || "object" != typeof t.values) &&
                      (eG(s) ||
                        (!0 === i && eq(s)) ||
                        (!e && !eq(s)) ||
                        (t.draggable && s.startsWith("onDrag"))) &&
                      (n[s] = t[s]);
                  return n;
                })(e, "string" == typeof t, o),
                h = t !== r.Fragment ? { ...u, ...l, ref: i } : {},
                { children: c } = e,
                d = (0, r.useMemo)(() => (tJ(c) ? c.get() : c), [c]);
              return (0, r.createElement)(t, { ...h, children: d });
            })(
              t,
              e,
              ((a = d.visualElement),
              (0, r.useCallback)(
                (t) => {
                  t && p.onMount && p.onMount(t),
                    a && (t ? a.mount(t) : a.unmount()),
                    n &&
                      ("function" == typeof n
                        ? n(t)
                        : e2(n) && (n.current = t));
                },
                [a]
              )),
              p,
              c,
              s
            ),
          ],
        });
      }
      u.displayName = "motion.".concat(
        "string" == typeof t
          ? t
          : "create(".concat(
              null != (n = null != (e = t.displayName) ? e : t.name) ? n : "",
              ")"
            )
      );
      let h = (0, r.forwardRef)(u);
      return (h[e1] = t), h;
    }
    function e6(t, e, i) {
      let n = t.getProps();
      return eg(n, e, void 0 !== i ? i : n.custom, t);
    }
    function e9(t, e) {
      var i, n;
      return null !=
        (n =
          null != (i = null == t ? void 0 : t[e])
            ? i
            : null == t
            ? void 0
            : t.default)
        ? n
        : t;
    }
    let e7 = (t) => Array.isArray(t);
    function it(t, e) {
      let i = t.getValue("willChange");
      if (tJ(i) && i.add) return i.add(e);
      if (!i && ta.WillChange) {
        let i = new ta.WillChange("auto");
        t.addValue("willChange", i), i.add(e);
      }
    }
    function ie(t) {
      (t.duration = 0), t.type;
    }
    let ii = (t, e) => (i) => e(t(i)),
      is = function () {
        for (var t = arguments.length, e = Array(t), i = 0; i < t; i++)
          e[i] = arguments[i];
        return e.reduce(ii);
      },
      ir = (t) => 1e3 * t,
      ia = { layout: 0, mainThread: 0, waapi: 0 };
    function io(t, e, i) {
      return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6)
        ? t + (e - t) * 6 * i
        : i < 0.5
        ? e
        : i < 2 / 3
        ? t + (e - t) * (2 / 3 - i) * 6
        : t;
    }
    function il(t, e) {
      return (i) => (i > 0 ? e : t);
    }
    let iu = (t, e, i) => {
        let n = t * t,
          s = i * (e * e - n) + n;
        return s < 0 ? 0 : Math.sqrt(s);
      },
      ih = [tM, tV, tk];
    function ic(t) {
      let e = ih.find((e) => e.test(t));
      if (
        ($(
          !!e,
          "'".concat(
            t,
            "' is not an animatable color. Use the equivalent color code instead."
          ),
          "color-not-animatable"
        ),
        !e)
      )
        return !1;
      let i = e.parse(t);
      return (
        e === tk &&
          (i = (function (t) {
            let { hue: e, saturation: i, lightness: n, alpha: s } = t;
            (e /= 360), (n /= 100);
            let r = 0,
              a = 0,
              o = 0;
            if ((i /= 100)) {
              let t = n < 0.5 ? n * (1 + i) : n + i - n * i,
                s = 2 * n - t;
              (r = io(s, t, e + 1 / 3)),
                (a = io(s, t, e)),
                (o = io(s, t, e - 1 / 3));
            } else r = a = o = n;
            return {
              red: Math.round(255 * r),
              green: Math.round(255 * a),
              blue: Math.round(255 * o),
              alpha: s,
            };
          })(i)),
        i
      );
    }
    let id = (t, e) => {
        let i = ic(t),
          n = ic(e);
        if (!i || !n) return il(t, e);
        let s = { ...i };
        return (t) => (
          (s.red = iu(i.red, n.red, t)),
          (s.green = iu(i.green, n.green, t)),
          (s.blue = iu(i.blue, n.blue, t)),
          (s.alpha = S(i.alpha, n.alpha, t)),
          tV.transform(s)
        );
      },
      ip = new Set(["none", "hidden"]);
    function im(t, e) {
      return (i) => S(t, e, i);
    }
    function ig(t) {
      return "number" == typeof t
        ? im
        : "string" == typeof t
        ? b(t)
          ? il
          : tE.test(t)
          ? id
          : ix
        : Array.isArray(t)
        ? iv
        : "object" == typeof t
        ? tE.test(t)
          ? id
          : iy
        : il;
    }
    function iv(t, e) {
      let i = [...t],
        n = i.length,
        s = t.map((t, i) => ig(t)(t, e[i]));
      return (t) => {
        for (let e = 0; e < n; e++) i[e] = s[e](t);
        return i;
      };
    }
    function iy(t, e) {
      let i = { ...t, ...e },
        n = {};
      for (let s in i)
        void 0 !== t[s] && void 0 !== e[s] && (n[s] = ig(t[s])(t[s], e[s]));
      return (t) => {
        for (let e in n) i[e] = n[e](t);
        return i;
      };
    }
    let ix = (t, e) => {
      let i = tU.createTransformer(e),
        n = tN(t),
        s = tN(e);
      return n.indexes.var.length === s.indexes.var.length &&
        n.indexes.color.length === s.indexes.color.length &&
        n.indexes.number.length >= s.indexes.number.length
        ? (ip.has(t) && !s.values.length) || (ip.has(e) && !n.values.length)
          ? (function (t, e) {
              return ip.has(t)
                ? (i) => (i <= 0 ? t : e)
                : (i) => (i >= 1 ? e : t);
            })(t, e)
          : is(
              iv(
                (function (t, e) {
                  let i = [],
                    n = { color: 0, var: 0, number: 0 };
                  for (let r = 0; r < e.values.length; r++) {
                    var s;
                    let a = e.types[r],
                      o = t.indexes[a][n[a]],
                      l = null != (s = t.values[o]) ? s : 0;
                    (i[r] = l), n[a]++;
                  }
                  return i;
                })(n, s),
                s.values
              ),
              i
            )
        : ($(
            !0,
            "Complex values '"
              .concat(t, "' and '")
              .concat(
                e,
                "' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition."
              ),
            "complex-values-different"
          ),
          il(t, e));
    };
    function iw(t, e, i) {
      return "number" == typeof t &&
        "number" == typeof e &&
        "number" == typeof i
        ? S(t, e, i)
        : ig(t)(t, e);
    }
    let ib = (t) => {
        let e = (e) => {
          let { timestamp: i } = e;
          return t(i);
        };
        return {
          start: function () {
            let t =
              !(arguments.length > 0) ||
              void 0 === arguments[0] ||
              arguments[0];
            return th.update(e, t);
          },
          stop: () => tc(e),
          now: () => (td.isProcessing ? td.timestamp : t0.now()),
        };
      },
      iT = function (t, e) {
        let i =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10,
          n = "",
          s = Math.max(Math.round(e / i), 2);
        for (let e = 0; e < s; e++)
          n += Math.round(1e4 * t(e / (s - 1))) / 1e4 + ", ";
        return "linear(".concat(n.substring(0, n.length - 2), ")");
      };
    function iP(t) {
      let e = 0,
        i = t.next(e);
      for (; !i.done && e < 2e4; ) (e += 50), (i = t.next(e));
      return e >= 2e4 ? 1 / 0 : e;
    }
    function iS(t, e, i) {
      var n, s;
      let r = Math.max(e - 5, 0);
      return (n = i - t(r)), (s = e - r) ? (1e3 / s) * n : 0;
    }
    let ij = {
      stiffness: 100,
      damping: 10,
      mass: 1,
      velocity: 0,
      duration: 800,
      bounce: 0.3,
      visualDuration: 0.3,
      restSpeed: { granular: 0.01, default: 2 },
      restDelta: { granular: 0.005, default: 0.5 },
      minDuration: 0.01,
      maxDuration: 10,
      minDamping: 0.05,
      maxDamping: 1,
    };
    function iA(t, e) {
      return t * Math.sqrt(1 - e * e);
    }
    let iC = ["duration", "bounce"],
      iV = ["stiffness", "damping", "mass"];
    function iM(t, e) {
      return e.some((e) => void 0 !== t[e]);
    }
    function ik() {
      let t,
        e =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : ij.visualDuration,
        i =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : ij.bounce,
        n =
          "object" != typeof e
            ? { visualDuration: e, keyframes: [0, 1], bounce: i }
            : e,
        { restSpeed: s, restDelta: r } = n,
        a = n.keyframes[0],
        o = n.keyframes[n.keyframes.length - 1],
        l = { done: !1, value: a },
        {
          stiffness: u,
          damping: h,
          mass: c,
          duration: d,
          velocity: p,
          isResolvedFromDuration: m,
        } = (function (t) {
          let e = {
            velocity: ij.velocity,
            stiffness: ij.stiffness,
            damping: ij.damping,
            mass: ij.mass,
            isResolvedFromDuration: !1,
            ...t,
          };
          if (!iM(t, iV) && iM(t, iC))
            if (t.visualDuration) {
              let i = (2 * Math.PI) / (1.2 * t.visualDuration),
                n = i * i,
                s = 2 * B(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(n);
              e = { ...e, mass: ij.mass, stiffness: n, damping: s };
            } else {
              let i = (function (t) {
                let e,
                  i,
                  {
                    duration: n = ij.duration,
                    bounce: s = ij.bounce,
                    velocity: r = ij.velocity,
                    mass: a = ij.mass,
                  } = t;
                $(
                  n <= ir(ij.maxDuration),
                  "Spring duration must be 10 seconds or less",
                  "spring-duration-limit"
                );
                let o = 1 - s;
                (o = B(ij.minDamping, ij.maxDamping, o)),
                  (n = B(ij.minDuration, ij.maxDuration, n / 1e3)),
                  o < 1
                    ? ((e = (t) => {
                        let e = t * o,
                          i = e * n;
                        return 0.001 - ((e - r) / iA(t, o)) * Math.exp(-i);
                      }),
                      (i = (t) => {
                        let i = t * o * n,
                          s = Math.pow(o, 2) * Math.pow(t, 2) * n,
                          a = Math.exp(-i),
                          l = iA(Math.pow(t, 2), o);
                        return (
                          ((i * r + r - s) * a * (-e(t) + 0.001 > 0 ? -1 : 1)) /
                          l
                        );
                      }))
                    : ((e = (t) =>
                        -0.001 + Math.exp(-t * n) * ((t - r) * n + 1)),
                      (i = (t) => n * n * (r - t) * Math.exp(-t * n)));
                let l = (function (t, e, i) {
                  let n = i;
                  for (let i = 1; i < 12; i++) n -= t(n) / e(n);
                  return n;
                })(e, i, 5 / n);
                if (((n = ir(n)), isNaN(l)))
                  return {
                    stiffness: ij.stiffness,
                    damping: ij.damping,
                    duration: n,
                  };
                {
                  let t = Math.pow(l, 2) * a;
                  return {
                    stiffness: t,
                    damping: 2 * o * Math.sqrt(a * t),
                    duration: n,
                  };
                }
              })(t);
              (e = { ...e, ...i, mass: ij.mass }).isResolvedFromDuration = !0;
            }
          return e;
        })({ ...n, velocity: -((n.velocity || 0) / 1e3) }),
        f = p || 0,
        g = h / (2 * Math.sqrt(u * c)),
        v = o - a,
        y = Math.sqrt(u / c) / 1e3,
        x = 5 > Math.abs(v);
      if (
        (s || (s = x ? ij.restSpeed.granular : ij.restSpeed.default),
        r || (r = x ? ij.restDelta.granular : ij.restDelta.default),
        g < 1)
      ) {
        let e = iA(y, g);
        t = (t) =>
          o -
          Math.exp(-g * y * t) *
            (((f + g * y * v) / e) * Math.sin(e * t) + v * Math.cos(e * t));
      } else if (1 === g)
        t = (t) => o - Math.exp(-y * t) * (v + (f + y * v) * t);
      else {
        let e = y * Math.sqrt(g * g - 1);
        t = (t) => {
          let i = Math.exp(-g * y * t),
            n = Math.min(e * t, 300);
          return (
            o -
            (i * ((f + g * y * v) * Math.sinh(n) + e * v * Math.cosh(n))) / e
          );
        };
      }
      let w = {
        calculatedDuration: (m && d) || null,
        next: (e) => {
          let i = t(e);
          if (m) l.done = e >= d;
          else {
            let n = 0 === e ? f : 0;
            g < 1 && (n = 0 === e ? ir(f) : iS(t, e, i));
            let a = Math.abs(o - i) <= r;
            l.done = Math.abs(n) <= s && a;
          }
          return (l.value = l.done ? o : i), l;
        },
        toString: () => {
          let t = Math.min(iP(w), 2e4),
            e = iT((e) => w.next(t * e).value, t, 30);
          return t + "ms " + e;
        },
        toTransition: () => {},
      };
      return w;
    }
    function iE(t) {
      let e,
        i,
        {
          keyframes: n,
          velocity: s = 0,
          power: r = 0.8,
          timeConstant: a = 325,
          bounceDamping: o = 10,
          bounceStiffness: l = 500,
          modifyTarget: u,
          min: h,
          max: c,
          restDelta: d = 0.5,
          restSpeed: p,
        } = t,
        m = n[0],
        f = { done: !1, value: m },
        g = r * s,
        v = m + g,
        y = void 0 === u ? v : u(v);
      y !== v && (g = y - m);
      let x = (t) => -g * Math.exp(-t / a),
        w = (t) => y + x(t),
        b = (t) => {
          let e = x(t),
            i = w(t);
          (f.done = Math.abs(e) <= d), (f.value = f.done ? y : i);
        },
        T = (t) => {
          let n;
          if (
            ((n = f.value), (void 0 !== h && n < h) || (void 0 !== c && n > c))
          ) {
            var s;
            (e = t),
              (i = ik({
                keyframes: [
                  f.value,
                  ((s = f.value),
                  void 0 === h
                    ? c
                    : void 0 === c || Math.abs(h - s) < Math.abs(c - s)
                    ? h
                    : c),
                ],
                velocity: iS(w, t, f.value),
                damping: o,
                stiffness: l,
                restDelta: d,
                restSpeed: p,
              }));
          }
        };
      return (
        T(0),
        {
          calculatedDuration: null,
          next: (t) => {
            let n = !1;
            return (i || void 0 !== e || ((n = !0), b(t), T(t)),
            void 0 !== e && t >= e)
              ? i.next(t - e)
              : (n || b(t), f);
          },
        }
      );
    }
    ik.applyToOptions = (t) => {
      let e = (function (t) {
        let e =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : 100,
          i = arguments.length > 2 ? arguments[2] : void 0,
          n = i({ ...t, keyframes: [0, e] }),
          s = Math.min(iP(n), 2e4);
        return {
          type: "keyframes",
          ease: (t) => n.next(s * t).value / e,
          duration: s / 1e3,
        };
      })(t, 100, ik);
      return (
        (t.ease = e.ease),
        (t.duration = ir(e.duration)),
        (t.type = "keyframes"),
        t
      );
    };
    let iD = (t, e, i) =>
      (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;
    function iR(t, e, i, n) {
      return t === e && i === n
        ? tr
        : (s) =>
            0 === s || 1 === s
              ? s
              : iD(
                  (function (t, e, i, n, s) {
                    let r,
                      a,
                      o = 0;
                    do
                      (r = iD((a = e + (i - e) / 2), n, s) - t) > 0
                        ? (i = a)
                        : (e = a);
                    while (Math.abs(r) > 1e-7 && ++o < 12);
                    return a;
                  })(s, 0, 1, t, i),
                  e,
                  n
                );
    }
    let iF = iR(0.42, 0, 1, 1),
      iO = iR(0, 0, 0.58, 1),
      iN = iR(0.42, 0, 0.58, 1),
      iB = (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
      iL = (t) => (e) => 1 - t(1 - e),
      iI = iR(0.33, 1.53, 0.69, 0.99),
      iU = iL(iI),
      iW = iB(iU),
      i_ = (t) =>
        (t *= 2) < 1 ? 0.5 * iU(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
      iz = (t) => 1 - Math.sin(Math.acos(t)),
      iH = iL(iz),
      iY = iB(iz),
      iX = (t) => Array.isArray(t) && "number" == typeof t[0],
      iK = {
        linear: tr,
        easeIn: iF,
        easeInOut: iN,
        easeOut: iO,
        circIn: iz,
        circInOut: iY,
        circOut: iH,
        backIn: iU,
        backInOut: iW,
        backOut: iI,
        anticipate: i_,
      },
      iq = (t) => {
        if (iX(t)) {
          J(
            4 === t.length,
            "Cubic bezier arrays must contain four numerical values.",
            "cubic-bezier-length"
          );
          let [e, i, n, s] = t;
          return iR(e, i, n, s);
        }
        return "string" == typeof t
          ? (J(
              void 0 !== iK[t],
              "Invalid easing type '".concat(t, "'"),
              "invalid-easing-type"
            ),
            iK[t])
          : t;
      },
      iG = (t, e, i) => {
        let n = e - t;
        return 0 === n ? 1 : (i - t) / n;
      };
    function iZ(t) {
      var e;
      let {
          duration: i = 300,
          keyframes: n,
          times: s,
          ease: r = "easeInOut",
        } = t,
        a = Array.isArray(r) && "number" != typeof r[0] ? r.map(iq) : iq(r),
        o = { done: !1, value: n[0] },
        l = (function (t, e) {
          let {
              clamp: i = !0,
              ease: n,
              mixer: s,
            } = arguments.length > 2 && void 0 !== arguments[2]
              ? arguments[2]
              : {},
            r = t.length;
          if (
            (J(
              r === e.length,
              "Both input and output ranges must be the same length",
              "range-length"
            ),
            1 === r)
          )
            return () => e[0];
          if (2 === r && e[0] === e[1]) return () => e[1];
          let a = t[0] === t[1];
          t[0] > t[r - 1] && ((t = [...t].reverse()), (e = [...e].reverse()));
          let o = (function (t, e, i) {
              let n = [],
                s = i || ta.mix || iw,
                r = t.length - 1;
              for (let i = 0; i < r; i++) {
                let r = s(t[i], t[i + 1]);
                e && (r = is(Array.isArray(e) ? e[i] || tr : e, r)), n.push(r);
              }
              return n;
            })(e, n, s),
            l = o.length,
            u = (i) => {
              if (a && i < t[0]) return e[0];
              let n = 0;
              if (l > 1) for (; n < t.length - 2 && !(i < t[n + 1]); n++);
              let s = iG(t[n], t[n + 1], i);
              return o[n](s);
            };
          return i ? (e) => u(B(t[0], t[r - 1], e)) : u;
        })(
          ((e =
            s && s.length === n.length
              ? s
              : (function (t) {
                  let e = [0];
                  return (
                    !(function (t, e) {
                      let i = t[t.length - 1];
                      for (let n = 1; n <= e; n++) {
                        let s = iG(0, e, n);
                        t.push(S(i, 1, s));
                      }
                    })(e, t.length - 1),
                    e
                  );
                })(n)),
          e.map((t) => t * i)),
          n,
          {
            ease: Array.isArray(a)
              ? a
              : n.map(() => a || iN).splice(0, n.length - 1),
          }
        );
      return {
        calculatedDuration: i,
        next: (t) => ((o.value = l(t)), (o.done = t >= i), o),
      };
    }
    let i$ = (t) => null !== t;
    function iJ(t, e, i) {
      let { repeat: n, repeatType: s = "loop" } = e,
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
        a = t.filter(i$),
        o = r < 0 || (n && "loop" !== s && n % 2 == 1) ? 0 : a.length - 1;
      return o && void 0 !== i ? i : a[o];
    }
    let iQ = { decay: iE, inertia: iE, tween: iZ, keyframes: iZ, spring: ik };
    function i0(t) {
      "string" == typeof t.type && (t.type = iQ[t.type]);
    }
    class i1 {
      get finished() {
        return this._finished;
      }
      updateFinished() {
        this._finished = new Promise((t) => {
          this.resolve = t;
        });
      }
      notifyFinished() {
        this.resolve();
      }
      then(t, e) {
        return this.finished.then(t, e);
      }
      constructor() {
        this.updateFinished();
      }
    }
    let i2 = (t) => t / 100;
    class i3 extends i1 {
      initAnimation() {
        let { options: t } = this;
        i0(t);
        let {
            type: e = iZ,
            repeat: i = 0,
            repeatDelay: n = 0,
            repeatType: s,
            velocity: r = 0,
          } = t,
          { keyframes: a } = t,
          o = e || iZ;
        o !== iZ &&
          "number" != typeof a[0] &&
          ((this.mixKeyframes = is(i2, iw(a[0], a[1]))), (a = [0, 100]));
        let l = o({ ...t, keyframes: a });
        "mirror" === s &&
          (this.mirroredGenerator = o({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -r,
          })),
          null === l.calculatedDuration && (l.calculatedDuration = iP(l));
        let { calculatedDuration: u } = l;
        (this.calculatedDuration = u),
          (this.resolvedDuration = u + n),
          (this.totalDuration = this.resolvedDuration * (i + 1) - n),
          (this.generator = l);
      }
      updateTime(t) {
        let e = Math.round(t - this.startTime) * this.playbackSpeed;
        null !== this.holdTime
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = e);
      }
      tick(t) {
        let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          {
            generator: i,
            totalDuration: n,
            mixKeyframes: s,
            mirroredGenerator: r,
            resolvedDuration: a,
            calculatedDuration: o,
          } = this;
        if (null === this.startTime) return i.next(0);
        let {
          delay: l = 0,
          keyframes: u,
          repeat: h,
          repeatType: c,
          repeatDelay: d,
          type: p,
          onUpdate: m,
          finalKeyframe: f,
        } = this.options;
        this.speed > 0
          ? (this.startTime = Math.min(this.startTime, t))
          : this.speed < 0 &&
            (this.startTime = Math.min(t - n / this.speed, this.startTime)),
          e ? (this.currentTime = t) : this.updateTime(t);
        let g = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1),
          v = this.playbackSpeed >= 0 ? g < 0 : g > n;
        (this.currentTime = Math.max(g, 0)),
          "finished" === this.state &&
            null === this.holdTime &&
            (this.currentTime = n);
        let y = this.currentTime,
          x = i;
        if (h) {
          let t = Math.min(this.currentTime, n) / a,
            e = Math.floor(t),
            i = t % 1;
          !i && t >= 1 && (i = 1),
            1 === i && e--,
            (e = Math.min(e, h + 1)) % 2 &&
              ("reverse" === c
                ? ((i = 1 - i), d && (i -= d / a))
                : "mirror" === c && (x = r)),
            (y = B(0, 1, i) * a);
        }
        let w = v ? { done: !1, value: u[0] } : x.next(y);
        s && (w.value = s(w.value));
        let { done: b } = w;
        v ||
          null === o ||
          (b =
            this.playbackSpeed >= 0
              ? this.currentTime >= n
              : this.currentTime <= 0);
        let T =
          null === this.holdTime &&
          ("finished" === this.state || ("running" === this.state && b));
        return (
          T && p !== iE && (w.value = iJ(u, this.options, f, this.speed)),
          m && m(w.value),
          T && this.finish(),
          w
        );
      }
      then(t, e) {
        return this.finished.then(t, e);
      }
      get duration() {
        return this.calculatedDuration / 1e3;
      }
      get time() {
        return this.currentTime / 1e3;
      }
      set time(t) {
        var e;
        (t = ir(t)),
          (this.currentTime = t),
          null === this.startTime ||
          null !== this.holdTime ||
          0 === this.playbackSpeed
            ? (this.holdTime = t)
            : this.driver &&
              (this.startTime = this.driver.now() - t / this.playbackSpeed),
          null == (e = this.driver) || e.start(!1);
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(t) {
        this.updateTime(t0.now());
        let e = this.playbackSpeed !== t;
        (this.playbackSpeed = t), e && (this.time = this.currentTime / 1e3);
      }
      play() {
        var t, e;
        if (this.isStopped) return;
        let { driver: i = ib, startTime: n } = this.options;
        this.driver || (this.driver = i((t) => this.tick(t))),
          null == (t = (e = this.options).onPlay) || t.call(e);
        let s = this.driver.now();
        "finished" === this.state
          ? (this.updateFinished(), (this.startTime = s))
          : null !== this.holdTime
          ? (this.startTime = s - this.holdTime)
          : this.startTime || (this.startTime = null != n ? n : s),
          "finished" === this.state &&
            this.speed < 0 &&
            (this.startTime += this.calculatedDuration),
          (this.holdTime = null),
          (this.state = "running"),
          this.driver.start();
      }
      pause() {
        (this.state = "paused"),
          this.updateTime(t0.now()),
          (this.holdTime = this.currentTime);
      }
      complete() {
        "running" !== this.state && this.play(),
          (this.state = "finished"),
          (this.holdTime = null);
      }
      finish() {
        var t, e;
        this.notifyFinished(),
          this.teardown(),
          (this.state = "finished"),
          null == (t = (e = this.options).onComplete) || t.call(e);
      }
      cancel() {
        var t, e;
        (this.holdTime = null),
          (this.startTime = 0),
          this.tick(0),
          this.teardown(),
          null == (t = (e = this.options).onCancel) || t.call(e);
      }
      teardown() {
        (this.state = "idle"),
          this.stopDriver(),
          (this.startTime = this.holdTime = null),
          ia.mainThread--;
      }
      stopDriver() {
        this.driver && (this.driver.stop(), (this.driver = void 0));
      }
      sample(t) {
        return (this.startTime = 0), this.tick(t, !0);
      }
      attachTimeline(t) {
        var e;
        return (
          this.options.allowFlatten &&
            ((this.options.type = "keyframes"),
            (this.options.ease = "linear"),
            this.initAnimation()),
          null == (e = this.driver) || e.stop(),
          t.observe(this)
        );
      }
      constructor(t) {
        super(),
          (this.state = "idle"),
          (this.startTime = null),
          (this.isStopped = !1),
          (this.currentTime = 0),
          (this.holdTime = null),
          (this.playbackSpeed = 1),
          (this.stop = () => {
            var t, e;
            let { motionValue: i } = this.options;
            i && i.updatedAt !== t0.now() && this.tick(t0.now()),
              (this.isStopped = !0),
              "idle" !== this.state &&
                (this.teardown(),
                null == (t = (e = this.options).onStop) || t.call(e));
          }),
          ia.mainThread++,
          (this.options = t),
          this.initAnimation(),
          this.play(),
          !1 === t.autoplay && this.pause();
      }
    }
    function i5(t) {
      let e;
      return () => (void 0 === e && (e = t()), e);
    }
    let i8 = i5(() => void 0 !== window.ScrollTimeline),
      i4 = {},
      i6 = (function (t, e) {
        let i = i5(t);
        return () => {
          var t;
          return null != (t = i4[e]) ? t : i();
        };
      })(() => {
        try {
          document
            .createElement("div")
            .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
        } catch (t) {
          return !1;
        }
        return !0;
      }, "linearEasing"),
      i9 = (t) => {
        let [e, i, n, s] = t;
        return "cubic-bezier("
          .concat(e, ", ")
          .concat(i, ", ")
          .concat(n, ", ")
          .concat(s, ")");
      },
      i7 = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: i9([0, 0.65, 0.55, 1]),
        circOut: i9([0.55, 0, 1, 0.45]),
        backIn: i9([0.31, 0.01, 0.66, -0.59]),
        backOut: i9([0.33, 1.53, 0.69, 0.99]),
      };
    function nt(t) {
      return "function" == typeof t && "applyToOptions" in t;
    }
    class ne extends i1 {
      play() {
        this.isStopped ||
          (this.animation.play(),
          "finished" === this.state && this.updateFinished());
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        var t, e;
        null == (t = (e = this.animation).finish) || t.call(e);
      }
      cancel() {
        try {
          this.animation.cancel();
        } catch (t) {}
      }
      stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        let { state: t } = this;
        "idle" !== t &&
          "finished" !== t &&
          (this.updateMotionValue
            ? this.updateMotionValue()
            : this.commitStyles(),
          this.isPseudoElement || this.cancel());
      }
      commitStyles() {
        if (!this.isPseudoElement) {
          var t, e;
          null == (t = (e = this.animation).commitStyles) || t.call(e);
        }
      }
      get duration() {
        var t, e;
        return (
          Number(
            (null == (e = this.animation.effect) ||
            null == (t = e.getComputedTiming)
              ? void 0
              : t.call(e).duration) || 0
          ) / 1e3
        );
      }
      get time() {
        return (Number(this.animation.currentTime) || 0) / 1e3;
      }
      set time(t) {
        (this.finishedTime = null), (this.animation.currentTime = ir(t));
      }
      get speed() {
        return this.animation.playbackRate;
      }
      set speed(t) {
        t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t);
      }
      get state() {
        return null !== this.finishedTime
          ? "finished"
          : this.animation.playState;
      }
      get startTime() {
        return Number(this.animation.startTime);
      }
      set startTime(t) {
        this.animation.startTime = t;
      }
      attachTimeline(t) {
        let { timeline: e, observe: i } = t;
        if (this.allowFlatten) {
          var n;
          null == (n = this.animation.effect) ||
            n.updateTiming({ easing: "linear" });
        }
        return ((this.animation.onfinish = null), e && i8())
          ? ((this.animation.timeline = e), tr)
          : i(this);
      }
      constructor(t) {
        if ((super(), (this.finishedTime = null), (this.isStopped = !1), !t))
          return;
        let {
          element: e,
          name: i,
          keyframes: n,
          pseudoElement: s,
          allowFlatten: r = !1,
          finalKeyframe: a,
          onComplete: o,
        } = t;
        (this.isPseudoElement = !!s),
          (this.allowFlatten = r),
          (this.options = t),
          J(
            "string" != typeof t.type,
            'Mini animate() doesn\'t support "type" as a string.',
            "mini-spring"
          );
        let l = (function (t) {
          let { type: e, ...i } = t;
          return nt(e) && i6()
            ? e.applyToOptions(i)
            : (null != i.duration || (i.duration = 300),
              null != i.ease || (i.ease = "easeOut"),
              i);
        })(t);
        (this.animation = (function (t, e, i) {
          let {
              delay: n = 0,
              duration: s = 300,
              repeat: r = 0,
              repeatType: a = "loop",
              ease: o = "easeOut",
              times: l,
            } = arguments.length > 3 && void 0 !== arguments[3]
              ? arguments[3]
              : {},
            u =
              arguments.length > 4 && void 0 !== arguments[4]
                ? arguments[4]
                : void 0,
            h = { [e]: i };
          l && (h.offset = l);
          let c = (function t(e, i) {
            if (e)
              return "function" == typeof e
                ? i6()
                  ? iT(e, i)
                  : "ease-out"
                : iX(e)
                ? i9(e)
                : Array.isArray(e)
                ? e.map((e) => t(e, i) || i7.easeOut)
                : i7[e];
          })(o, s);
          Array.isArray(c) && (h.easing = c), tl.value && ia.waapi++;
          let d = {
            delay: n,
            duration: s,
            easing: Array.isArray(c) ? "linear" : c,
            fill: "both",
            iterations: r + 1,
            direction: "reverse" === a ? "alternate" : "normal",
          };
          u && (d.pseudoElement = u);
          let p = t.animate(h, d);
          return (
            tl.value &&
              p.finished.finally(() => {
                ia.waapi--;
              }),
            p
          );
        })(e, i, n, l, s)),
          !1 === l.autoplay && this.animation.pause(),
          (this.animation.onfinish = () => {
            if (((this.finishedTime = this.time), !s)) {
              let t = iJ(n, this.options, a, this.speed);
              this.updateMotionValue
                ? this.updateMotionValue(t)
                : (function (t, e, i) {
                    e.startsWith("--")
                      ? t.style.setProperty(e, i)
                      : (t.style[e] = i);
                  })(e, i, t),
                this.animation.cancel();
            }
            null == o || o(), this.notifyFinished();
          });
      }
    }
    let ni = { anticipate: i_, backInOut: iW, circInOut: iY };
    class nn extends ne {
      updateMotionValue(t) {
        var e;
        let {
          motionValue: i,
          onUpdate: n,
          onComplete: s,
          element: r,
          ...a
        } = this.options;
        if (!i) return;
        if (void 0 !== t) return void i.set(t);
        let o = new i3({ ...a, autoplay: !1 }),
          l = ir(null != (e = this.finishedTime) ? e : this.time);
        i.setWithVelocity(o.sample(l - 10).value, o.sample(l).value, 10),
          o.stop();
      }
      constructor(t) {
        !(function (t) {
          "string" == typeof t.ease && t.ease in ni && (t.ease = ni[t.ease]);
        })(t),
          i0(t),
          super(t),
          t.startTime && (this.startTime = t.startTime),
          (this.options = t);
      }
    }
    let ns = (t, e) =>
        "zIndex" !== e &&
        !!(
          "number" == typeof t ||
          Array.isArray(t) ||
          ("string" == typeof t &&
            (tU.test(t) || "0" === t) &&
            !t.startsWith("url("))
        ),
      nr = new Set(["opacity", "clipPath", "filter", "transform"]),
      na = i5(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    class no extends i1 {
      onKeyframesResolved(t, e, i, n) {
        this.keyframeResolver = void 0;
        let {
          name: s,
          type: r,
          velocity: a,
          delay: o,
          isHandoff: l,
          onUpdate: u,
        } = i;
        (this.resolvedAt = t0.now()),
          !(function (t, e, i, n) {
            let s = t[0];
            if (null === s) return !1;
            if ("display" === e || "visibility" === e) return !0;
            let r = t[t.length - 1],
              a = ns(s, e),
              o = ns(r, e);
            return (
              $(
                a === o,
                "You are trying to animate "
                  .concat(e, ' from "')
                  .concat(s, '" to "')
                  .concat(r, '". "')
                  .concat(a ? r : s, '" is not an animatable value.'),
                "value-not-animatable"
              ),
              !!a &&
                !!o &&
                ((function (t) {
                  let e = t[0];
                  if (1 === t.length) return !0;
                  for (let i = 0; i < t.length; i++) if (t[i] !== e) return !0;
                })(t) ||
                  (("spring" === i || nt(i)) && n))
            );
          })(t, s, r, a) &&
            ((ta.instantAnimations || !o) && (null == u || u(iJ(t, i, e))),
            (t[0] = t[t.length - 1]),
            ie(i),
            (i.repeat = 0));
        let h = {
            startTime: n
              ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
                ? this.resolvedAt
                : this.createdAt
              : void 0,
            finalKeyframe: e,
            ...i,
            keyframes: t,
          },
          c =
            !l &&
            (function (t) {
              var e;
              let {
                motionValue: i,
                name: n,
                repeatDelay: s,
                repeatType: r,
                damping: a,
                type: o,
              } = t;
              if (
                !(
                  (null == i || null == (e = i.owner)
                    ? void 0
                    : e.current) instanceof HTMLElement
                )
              )
                return !1;
              let { onUpdate: l, transformTemplate: u } = i.owner.getProps();
              return (
                na() &&
                n &&
                nr.has(n) &&
                ("transform" !== n || !u) &&
                !l &&
                !s &&
                "mirror" !== r &&
                0 !== a &&
                "inertia" !== o
              );
            })(h)
              ? new nn({ ...h, element: h.motionValue.owner.current })
              : new i3(h);
        c.finished.then(() => this.notifyFinished()).catch(tr),
          this.pendingTimeline &&
            ((this.stopTimeline = c.attachTimeline(this.pendingTimeline)),
            (this.pendingTimeline = void 0)),
          (this._animation = c);
      }
      get finished() {
        return this._animation ? this.animation.finished : this._finished;
      }
      then(t, e) {
        return this.finished.finally(t).then(() => {});
      }
      get animation() {
        if (!this._animation) {
          var t;
          null == (t = this.keyframeResolver) || t.resume(),
            (tv = !0),
            tx(),
            ty(),
            (tv = !1);
        }
        return this._animation;
      }
      get duration() {
        return this.animation.duration;
      }
      get time() {
        return this.animation.time;
      }
      set time(t) {
        this.animation.time = t;
      }
      get speed() {
        return this.animation.speed;
      }
      get state() {
        return this.animation.state;
      }
      set speed(t) {
        this.animation.speed = t;
      }
      get startTime() {
        return this.animation.startTime;
      }
      attachTimeline(t) {
        return (
          this._animation
            ? (this.stopTimeline = this.animation.attachTimeline(t))
            : (this.pendingTimeline = t),
          () => this.stop()
        );
      }
      play() {
        this.animation.play();
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.complete();
      }
      cancel() {
        var t;
        this._animation && this.animation.cancel(),
          null == (t = this.keyframeResolver) || t.cancel();
      }
      constructor({
        autoplay: t = !0,
        delay: e = 0,
        type: i = "keyframes",
        repeat: n = 0,
        repeatDelay: s = 0,
        repeatType: r = "loop",
        keyframes: a,
        name: o,
        motionValue: l,
        element: u,
        ...h
      }) {
        var c;
        super(),
          (this.stop = () => {
            var t, e;
            this._animation &&
              (this._animation.stop(),
              null == (e = this.stopTimeline) || e.call(this)),
              null == (t = this.keyframeResolver) || t.cancel();
          }),
          (this.createdAt = t0.now());
        let d = {
            autoplay: t,
            delay: e,
            type: i,
            repeat: n,
            repeatDelay: s,
            repeatType: r,
            name: o,
            motionValue: l,
            element: u,
            ...h,
          },
          p = (null == u ? void 0 : u.KeyframeResolver) || tw;
        (this.keyframeResolver = new p(
          a,
          (t, e, i) => this.onKeyframesResolved(t, e, d, !i),
          o,
          l,
          u
        )),
          null == (c = this.keyframeResolver) || c.scheduleResolve();
      }
    }
    let nl = (t) => null !== t,
      nu = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
      nh = { type: "keyframes", duration: 0.8 },
      nc = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
      nd = function (t, e, i) {
        let n =
            arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          s = arguments.length > 4 ? arguments[4] : void 0,
          r = arguments.length > 5 ? arguments[5] : void 0;
        return (a) => {
          let l = e9(n, t) || {},
            u = l.delay || n.delay || 0,
            { elapsed: h = 0 } = n;
          h -= ir(u);
          let c = {
            keyframes: Array.isArray(i) ? i : [null, i],
            ease: "easeOut",
            velocity: e.getVelocity(),
            ...l,
            delay: -h,
            onUpdate: (t) => {
              e.set(t), l.onUpdate && l.onUpdate(t);
            },
            onComplete: () => {
              a(), l.onComplete && l.onComplete();
            },
            name: t,
            motionValue: e,
            element: r ? void 0 : s,
          };
          !(function (t) {
            let {
              when: e,
              delay: i,
              delayChildren: n,
              staggerChildren: s,
              staggerDirection: r,
              repeat: a,
              repeatType: o,
              repeatDelay: l,
              from: u,
              elapsed: h,
              ...c
            } = t;
            return !!Object.keys(c).length;
          })(l) &&
            Object.assign(
              c,
              ((t, e) => {
                let { keyframes: i } = e;
                return i.length > 2
                  ? nh
                  : o.has(t)
                  ? t.startsWith("scale")
                    ? {
                        type: "spring",
                        stiffness: 550,
                        damping: 0 === i[1] ? 2 * Math.sqrt(550) : 30,
                        restSpeed: 10,
                      }
                    : nu
                  : nc;
              })(t, c)
            ),
            c.duration && (c.duration = ir(c.duration)),
            c.repeatDelay && (c.repeatDelay = ir(c.repeatDelay)),
            void 0 !== c.from && (c.keyframes[0] = c.from);
          let d = !1;
          if (
            ((!1 !== c.type && (0 !== c.duration || c.repeatDelay)) ||
              (ie(c), 0 === c.delay && (d = !0)),
            (ta.instantAnimations || ta.skipAnimations) &&
              ((d = !0), ie(c), (c.delay = 0)),
            (c.allowFlatten = !l.type && !l.ease),
            d && !r && void 0 !== e.get())
          ) {
            let t = (function (t, e, i) {
              let { repeat: n, repeatType: s = "loop" } = e,
                r = t.filter(nl),
                a = n && "loop" !== s && n % 2 == 1 ? 0 : r.length - 1;
              return r[a];
            })(c.keyframes, l);
            if (void 0 !== t)
              return void th.update(() => {
                c.onUpdate(t), c.onComplete();
              });
          }
          return l.isSync ? new i3(c) : new no(c);
        };
      };
    function np(t, e) {
      let {
          delay: i = 0,
          transitionOverride: n,
          type: s,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        {
          transition: r = t.getDefaultTransition(),
          transitionEnd: a,
          ...o
        } = e;
      n && (r = n);
      let l = [],
        u = s && t.animationState && t.animationState.getState()[s];
      for (let e in o) {
        var h;
        let n = t.getValue(e, null != (h = t.latestValues[e]) ? h : null),
          s = o[e];
        if (
          void 0 === s ||
          (u &&
            (function (t, e) {
              let { protectedKeys: i, needsAnimating: n } = t,
                s = i.hasOwnProperty(e) && !0 !== n[e];
              return (n[e] = !1), s;
            })(u, e))
        )
          continue;
        let a = { delay: i, ...e9(r || {}, e) },
          c = n.get();
        if (
          void 0 !== c &&
          !n.isAnimating &&
          !Array.isArray(s) &&
          s === c &&
          !a.velocity
        )
          continue;
        let d = !1;
        if (window.MotionHandoffAnimation) {
          let i = t.props[e3];
          if (i) {
            let t = window.MotionHandoffAnimation(i, e, th);
            null !== t && ((a.startTime = t), (d = !0));
          }
        }
        it(t, e),
          n.start(
            nd(
              e,
              n,
              s,
              t.shouldReduceMotion && N.has(e) ? { type: !1 } : a,
              t,
              d
            )
          );
        let p = n.animation;
        p && l.push(p);
      }
      return (
        a &&
          Promise.all(l).then(() => {
            th.update(() => {
              a &&
                (function (t, e) {
                  let {
                    transitionEnd: i = {},
                    transition: n = {},
                    ...s
                  } = e6(t, e) || {};
                  for (let e in (s = { ...s, ...i })) {
                    var r;
                    let i = e7((r = s[e])) ? r[r.length - 1] || 0 : r;
                    t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, t4(i));
                  }
                })(t, a);
            });
          }),
        l
      );
    }
    function nm(t, e, i) {
      let n =
          arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        s = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        r = Array.from(t)
          .sort((t, e) => t.sortNodePosition(e))
          .indexOf(e),
        a = t.size,
        o = (a - 1) * n;
      return "function" == typeof i ? i(r, a) : 1 === s ? r * n : o - r * n;
    }
    function nf(t, e) {
      var i;
      let n =
          arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        s = e6(
          t,
          e,
          "exit" === n.type
            ? null == (i = t.presenceContext)
              ? void 0
              : i.custom
            : void 0
        ),
        { transition: r = t.getDefaultTransition() || {} } = s || {};
      n.transitionOverride && (r = n.transitionOverride);
      let a = s ? () => Promise.all(np(t, s, n)) : () => Promise.resolve(),
        o =
          t.variantChildren && t.variantChildren.size
            ? function () {
                let i =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : 0,
                  {
                    delayChildren: s = 0,
                    staggerChildren: a,
                    staggerDirection: o,
                  } = r;
                return (function (t, e) {
                  let i =
                      arguments.length > 2 && void 0 !== arguments[2]
                        ? arguments[2]
                        : 0,
                    n =
                      arguments.length > 3 && void 0 !== arguments[3]
                        ? arguments[3]
                        : 0,
                    s =
                      arguments.length > 4 && void 0 !== arguments[4]
                        ? arguments[4]
                        : 0,
                    r =
                      arguments.length > 5 && void 0 !== arguments[5]
                        ? arguments[5]
                        : 1,
                    a = arguments.length > 6 ? arguments[6] : void 0,
                    o = [];
                  for (let l of t.variantChildren)
                    l.notify("AnimationStart", e),
                      o.push(
                        nf(l, e, {
                          ...a,
                          delay:
                            i +
                            ("function" == typeof n ? 0 : n) +
                            nm(t.variantChildren, l, n, s, r),
                        }).then(() => l.notify("AnimationComplete", e))
                      );
                  return Promise.all(o);
                })(t, e, i, s, a, o, n);
              }
            : () => Promise.resolve(),
        { when: l } = r;
      if (!l) return Promise.all([a(), o(n.delay)]);
      {
        let [t, e] = "beforeChildren" === l ? [a, o] : [o, a];
        return t().then(() => e());
      }
    }
    function ng(t, e) {
      if (!Array.isArray(e)) return !1;
      let i = e.length;
      if (i !== t.length) return !1;
      for (let n = 0; n < i; n++) if (e[n] !== t[n]) return !1;
      return !0;
    }
    let nv = ed.length,
      ny = [...ec].reverse(),
      nx = ec.length;
    function nw() {
      let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return {
        isActive: t,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {},
      };
    }
    function nb() {
      return {
        animate: nw(!0),
        whileInView: nw(),
        whileHover: nw(),
        whileTap: nw(),
        whileDrag: nw(),
        whileFocus: nw(),
        exit: nw(),
      };
    }
    class nT {
      update() {}
      constructor(t) {
        (this.isMounted = !1), (this.node = t);
      }
    }
    let nP = 0,
      nS = { x: !1, y: !1 };
    function nj(t, e, i) {
      let n =
        arguments.length > 3 && void 0 !== arguments[3]
          ? arguments[3]
          : { passive: !0 };
      return t.addEventListener(e, i, n), () => t.removeEventListener(e, i);
    }
    let nA = (t) =>
      "mouse" === t.pointerType
        ? "number" != typeof t.button || t.button <= 0
        : !1 !== t.isPrimary;
    function nC(t) {
      return { point: { x: t.pageX, y: t.pageY } };
    }
    function nV(t, e, i, n) {
      return nj(t, e, (t) => nA(t) && i(t, nC(t)), n);
    }
    function nM(t) {
      return t.max - t.min;
    }
    function nk(t, e, i) {
      let n =
        arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0.5;
      (t.origin = n),
        (t.originPoint = S(e.min, e.max, t.origin)),
        (t.scale = nM(i) / nM(e)),
        (t.translate = S(i.min, i.max, t.origin) - t.originPoint),
        ((t.scale >= 0.9999 && t.scale <= 1.0001) || isNaN(t.scale)) &&
          (t.scale = 1),
        ((t.translate >= -0.01 && t.translate <= 0.01) || isNaN(t.translate)) &&
          (t.translate = 0);
    }
    function nE(t, e, i, n) {
      nk(t.x, e.x, i.x, n ? n.originX : void 0),
        nk(t.y, e.y, i.y, n ? n.originY : void 0);
    }
    function nD(t, e, i) {
      (t.min = i.min + e.min), (t.max = t.min + nM(e));
    }
    function nR(t, e, i) {
      (t.min = e.min - i.min), (t.max = t.min + nM(e));
    }
    function nF(t, e, i) {
      nR(t.x, e.x, i.x), nR(t.y, e.y, i.y);
    }
    function nO(t) {
      return [t("x"), t("y")];
    }
    let nN = (t) => {
        let { current: e } = t;
        return e ? e.ownerDocument.defaultView : null;
      },
      nB = (t, e) => Math.abs(t - e);
    class nL {
      updateHandlers(t) {
        this.handlers = t;
      }
      end() {
        this.removeListeners && this.removeListeners(), tc(this.updatePoint);
      }
      constructor(
        t,
        e,
        {
          transformPagePoint: i,
          contextWindow: n = window,
          dragSnapToOrigin: s = !1,
          distanceThreshold: r = 3,
        } = {}
      ) {
        if (
          ((this.startEvent = null),
          (this.lastMoveEvent = null),
          (this.lastMoveEventInfo = null),
          (this.handlers = {}),
          (this.contextWindow = window),
          (this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            let t = nW(this.lastMoveEventInfo, this.history),
              e = null !== this.startEvent,
              i =
                (function (t, e) {
                  return Math.sqrt(nB(t.x, e.x) ** 2 + nB(t.y, e.y) ** 2);
                })(t.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
            if (!e && !i) return;
            let { point: n } = t,
              { timestamp: s } = td;
            this.history.push({ ...n, timestamp: s });
            let { onStart: r, onMove: a } = this.handlers;
            e ||
              (r && r(this.lastMoveEvent, t),
              (this.startEvent = this.lastMoveEvent)),
              a && a(this.lastMoveEvent, t);
          }),
          (this.handlePointerMove = (t, e) => {
            (this.lastMoveEvent = t),
              (this.lastMoveEventInfo = nI(e, this.transformPagePoint)),
              th.update(this.updatePoint, !0);
          }),
          (this.handlePointerUp = (t, e) => {
            this.end();
            let {
              onEnd: i,
              onSessionEnd: n,
              resumeAnimation: s,
            } = this.handlers;
            if (
              (this.dragSnapToOrigin && s && s(),
              !(this.lastMoveEvent && this.lastMoveEventInfo))
            )
              return;
            let r = nW(
              "pointercancel" === t.type
                ? this.lastMoveEventInfo
                : nI(e, this.transformPagePoint),
              this.history
            );
            this.startEvent && i && i(t, r), n && n(t, r);
          }),
          !nA(t))
        )
          return;
        (this.dragSnapToOrigin = s),
          (this.handlers = e),
          (this.transformPagePoint = i),
          (this.distanceThreshold = r),
          (this.contextWindow = n || window);
        let a = nI(nC(t), this.transformPagePoint),
          { point: o } = a,
          { timestamp: l } = td;
        this.history = [{ ...o, timestamp: l }];
        let { onSessionStart: u } = e;
        u && u(t, nW(a, this.history)),
          (this.removeListeners = is(
            nV(this.contextWindow, "pointermove", this.handlePointerMove),
            nV(this.contextWindow, "pointerup", this.handlePointerUp),
            nV(this.contextWindow, "pointercancel", this.handlePointerUp)
          ));
      }
    }
    function nI(t, e) {
      return e ? { point: e(t.point) } : t;
    }
    function nU(t, e) {
      return { x: t.x - e.x, y: t.y - e.y };
    }
    function nW(t, e) {
      let { point: i } = t;
      return {
        point: i,
        delta: nU(i, n_(e)),
        offset: nU(i, e[0]),
        velocity: (function (t, e) {
          if (t.length < 2) return { x: 0, y: 0 };
          let i = t.length - 1,
            n = null,
            s = n_(t);
          for (
            ;
            i >= 0 && ((n = t[i]), !(s.timestamp - n.timestamp > ir(0.1)));

          )
            i--;
          if (!n) return { x: 0, y: 0 };
          let r = (s.timestamp - n.timestamp) / 1e3;
          if (0 === r) return { x: 0, y: 0 };
          let a = { x: (s.x - n.x) / r, y: (s.y - n.y) / r };
          return a.x === 1 / 0 && (a.x = 0), a.y === 1 / 0 && (a.y = 0), a;
        })(e, 0.1),
      };
    }
    function n_(t) {
      return t[t.length - 1];
    }
    function nz(t, e, i) {
      return {
        min: void 0 !== e ? t.min + e : void 0,
        max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0,
      };
    }
    function nH(t, e) {
      let i = e.min - t.min,
        n = e.max - t.max;
      return (
        e.max - e.min < t.max - t.min && ([i, n] = [n, i]), { min: i, max: n }
      );
    }
    function nY(t, e, i) {
      return { min: nX(t, e), max: nX(t, i) };
    }
    function nX(t, e) {
      return "number" == typeof t ? t : t[e] || 0;
    }
    let nK = new WeakMap();
    class nq {
      start(t) {
        let { snapToCursor: e = !1, distanceThreshold: i } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          { presenceContext: n } = this.visualElement;
        if (n && !1 === n.isPresent) return;
        let s = (t) => {
            let { dragSnapToOrigin: i } = this.getProps();
            i ? this.pauseAnimation() : this.stopAnimation(),
              e && this.snapToCursor(nC(t).point);
          },
          r = (t, e) => {
            let {
              drag: i,
              dragPropagation: n,
              onDragStart: s,
            } = this.getProps();
            if (
              i &&
              !n &&
              (this.openDragLock && this.openDragLock(),
              (this.openDragLock = (function (t) {
                if ("x" === t || "y" === t)
                  if (nS[t]) return null;
                  else
                    return (
                      (nS[t] = !0),
                      () => {
                        nS[t] = !1;
                      }
                    );
                return nS.x || nS.y
                  ? null
                  : ((nS.x = nS.y = !0),
                    () => {
                      nS.x = nS.y = !1;
                    });
              })(i)),
              !this.openDragLock)
            )
              return;
            (this.latestPointerEvent = t),
              (this.latestPanInfo = e),
              (this.isDragging = !0),
              (this.currentDirection = null),
              this.resolveConstraints(),
              this.visualElement.projection &&
                ((this.visualElement.projection.isAnimationBlocked = !0),
                (this.visualElement.projection.target = void 0)),
              nO((t) => {
                let e = this.getAxisMotionValue(t).get() || 0;
                if (z.test(e)) {
                  let { projection: i } = this.visualElement;
                  if (i && i.layout) {
                    let n = i.layout.layoutBox[t];
                    n && (e = nM(n) * (parseFloat(e) / 100));
                  }
                }
                this.originPoint[t] = e;
              }),
              s && th.postRender(() => s(t, e)),
              it(this.visualElement, "transform");
            let { animationState: r } = this.visualElement;
            r && r.setActive("whileDrag", !0);
          },
          a = (t, e) => {
            (this.latestPointerEvent = t), (this.latestPanInfo = e);
            let {
              dragPropagation: i,
              dragDirectionLock: n,
              onDirectionLock: s,
              onDrag: r,
            } = this.getProps();
            if (!i && !this.openDragLock) return;
            let { offset: a } = e;
            if (n && null === this.currentDirection) {
              (this.currentDirection = (function (t) {
                let e =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : 10,
                  i = null;
                return (
                  Math.abs(t.y) > e
                    ? (i = "y")
                    : Math.abs(t.x) > e && (i = "x"),
                  i
                );
              })(a)),
                null !== this.currentDirection && s && s(this.currentDirection);
              return;
            }
            this.updateAxis("x", e.point, a),
              this.updateAxis("y", e.point, a),
              this.visualElement.render(),
              r && r(t, e);
          },
          o = (t, e) => {
            (this.latestPointerEvent = t),
              (this.latestPanInfo = e),
              this.stop(t, e),
              (this.latestPointerEvent = null),
              (this.latestPanInfo = null);
          },
          l = () =>
            nO((t) => {
              var e;
              return (
                "paused" === this.getAnimationState(t) &&
                (null == (e = this.getAxisMotionValue(t).animation)
                  ? void 0
                  : e.play())
              );
            }),
          { dragSnapToOrigin: u } = this.getProps();
        this.panSession = new nL(
          t,
          {
            onSessionStart: s,
            onStart: r,
            onMove: a,
            onSessionEnd: o,
            resumeAnimation: l,
          },
          {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: u,
            distanceThreshold: i,
            contextWindow: nN(this.visualElement),
          }
        );
      }
      stop(t, e) {
        let i = t || this.latestPointerEvent,
          n = e || this.latestPanInfo,
          s = this.isDragging;
        if ((this.cancel(), !s || !n || !i)) return;
        let { velocity: r } = n;
        this.startAnimation(r);
        let { onDragEnd: a } = this.getProps();
        a && th.postRender(() => a(i, n));
      }
      cancel() {
        this.isDragging = !1;
        let { projection: t, animationState: e } = this.visualElement;
        t && (t.isAnimationBlocked = !1),
          this.panSession && this.panSession.end(),
          (this.panSession = void 0);
        let { dragPropagation: i } = this.getProps();
        !i &&
          this.openDragLock &&
          (this.openDragLock(), (this.openDragLock = null)),
          e && e.setActive("whileDrag", !1);
      }
      updateAxis(t, e, i) {
        let { drag: n } = this.getProps();
        if (!i || !nG(t, n, this.currentDirection)) return;
        let s = this.getAxisMotionValue(t),
          r = this.originPoint[t] + i[t];
        this.constraints &&
          this.constraints[t] &&
          (r = (function (t, e, i) {
            let { min: n, max: s } = e;
            return (
              void 0 !== n && t < n
                ? (t = i ? S(n, t, i.min) : Math.max(t, n))
                : void 0 !== s &&
                  t > s &&
                  (t = i ? S(s, t, i.max) : Math.min(t, s)),
              t
            );
          })(r, this.constraints[t], this.elastic[t])),
          s.set(r);
      }
      resolveConstraints() {
        var t;
        let { dragConstraints: e, dragElastic: i } = this.getProps(),
          n =
            this.visualElement.projection &&
            !this.visualElement.projection.layout
              ? this.visualElement.projection.measure(!1)
              : null == (t = this.visualElement.projection)
              ? void 0
              : t.layout,
          s = this.constraints;
        e && e2(e)
          ? this.constraints ||
            (this.constraints = this.resolveRefConstraints())
          : e && n
          ? (this.constraints = (function (t, e) {
              let { top: i, left: n, bottom: s, right: r } = e;
              return { x: nz(t.x, n, r), y: nz(t.y, i, s) };
            })(n.layoutBox, e))
          : (this.constraints = !1),
          (this.elastic = (function () {
            let t =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : 0.35;
            return (
              !1 === t ? (t = 0) : !0 === t && (t = 0.35),
              { x: nY(t, "left", "right"), y: nY(t, "top", "bottom") }
            );
          })(i)),
          s !== this.constraints &&
            n &&
            this.constraints &&
            !this.hasMutatedConstraints &&
            nO((t) => {
              !1 !== this.constraints &&
                this.getAxisMotionValue(t) &&
                (this.constraints[t] = (function (t, e) {
                  let i = {};
                  return (
                    void 0 !== e.min && (i.min = e.min - t.min),
                    void 0 !== e.max && (i.max = e.max - t.min),
                    i
                  );
                })(n.layoutBox[t], this.constraints[t]));
            });
      }
      resolveRefConstraints() {
        var t;
        let { dragConstraints: e, onMeasureDragConstraints: i } =
          this.getProps();
        if (!e || !e2(e)) return !1;
        let n = e.current;
        J(
          null !== n,
          "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
          "drag-constraints-ref"
        );
        let { projection: s } = this.visualElement;
        if (!s || !s.layout) return !1;
        let r = (function (t, e, i) {
            let n = O(t, i),
              { scroll: s } = e;
            return s && (D(n.x, s.offset.x), D(n.y, s.offset.y)), n;
          })(n, s.root, this.visualElement.getTransformPagePoint()),
          a = ((t = s.layout.layoutBox), { x: nH(t.x, r.x), y: nH(t.y, r.y) });
        if (i) {
          let t = i(
            (function (t) {
              let { x: e, y: i } = t;
              return { top: i.min, right: e.max, bottom: i.max, left: e.min };
            })(a)
          );
          (this.hasMutatedConstraints = !!t), t && (a = P(t));
        }
        return a;
      }
      startAnimation(t) {
        let {
            drag: e,
            dragMomentum: i,
            dragElastic: n,
            dragTransition: s,
            dragSnapToOrigin: r,
            onDragTransitionEnd: a,
          } = this.getProps(),
          o = this.constraints || {};
        return Promise.all(
          nO((a) => {
            if (!nG(a, e, this.currentDirection)) return;
            let l = (o && o[a]) || {};
            r && (l = { min: 0, max: 0 });
            let u = {
              type: "inertia",
              velocity: i ? t[a] : 0,
              bounceStiffness: n ? 200 : 1e6,
              bounceDamping: n ? 40 : 1e7,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...s,
              ...l,
            };
            return this.startAxisValueAnimation(a, u);
          })
        ).then(a);
      }
      startAxisValueAnimation(t, e) {
        let i = this.getAxisMotionValue(t);
        return (
          it(this.visualElement, t),
          i.start(nd(t, i, 0, e, this.visualElement, !1))
        );
      }
      stopAnimation() {
        nO((t) => this.getAxisMotionValue(t).stop());
      }
      pauseAnimation() {
        nO((t) => {
          var e;
          return null == (e = this.getAxisMotionValue(t).animation)
            ? void 0
            : e.pause();
        });
      }
      getAnimationState(t) {
        var e;
        return null == (e = this.getAxisMotionValue(t).animation)
          ? void 0
          : e.state;
      }
      getAxisMotionValue(t) {
        let e = "_drag".concat(t.toUpperCase()),
          i = this.visualElement.getProps();
        return (
          i[e] ||
          this.visualElement.getValue(
            t,
            (i.initial ? i.initial[t] : void 0) || 0
          )
        );
      }
      snapToCursor(t) {
        nO((e) => {
          let { drag: i } = this.getProps();
          if (!nG(e, i, this.currentDirection)) return;
          let { projection: n } = this.visualElement,
            s = this.getAxisMotionValue(e);
          if (n && n.layout) {
            let { min: i, max: r } = n.layout.layoutBox[e];
            s.set(t[e] - S(i, r, 0.5));
          }
        });
      }
      scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        let { drag: t, dragConstraints: e } = this.getProps(),
          { projection: i } = this.visualElement;
        if (!e2(e) || !i || !this.constraints) return;
        this.stopAnimation();
        let n = { x: 0, y: 0 };
        nO((t) => {
          let e = this.getAxisMotionValue(t);
          if (e && !1 !== this.constraints) {
            let i = e.get();
            n[t] = (function (t, e) {
              let i = 0.5,
                n = nM(t),
                s = nM(e);
              return (
                s > n
                  ? (i = iG(e.min, e.max - n, t.min))
                  : n > s && (i = iG(t.min, t.max - s, e.min)),
                B(0, 1, i)
              );
            })({ min: i, max: i }, this.constraints[t]);
          }
        });
        let { transformTemplate: s } = this.visualElement.getProps();
        (this.visualElement.current.style.transform = s ? s({}, "") : "none"),
          i.root && i.root.updateScroll(),
          i.updateLayout(),
          this.resolveConstraints(),
          nO((e) => {
            if (!nG(e, t, null)) return;
            let i = this.getAxisMotionValue(e),
              { min: s, max: r } = this.constraints[e];
            i.set(S(s, r, n[e]));
          });
      }
      addListeners() {
        if (!this.visualElement.current) return;
        nK.set(this.visualElement, this);
        let t = nV(this.visualElement.current, "pointerdown", (t) => {
            let { drag: e, dragListener: i = !0 } = this.getProps();
            e && i && this.start(t);
          }),
          e = () => {
            let { dragConstraints: t } = this.getProps();
            e2(t) &&
              t.current &&
              (this.constraints = this.resolveRefConstraints());
          },
          { projection: i } = this.visualElement,
          n = i.addEventListener("measure", e);
        i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()),
          th.read(e);
        let s = nj(window, "resize", () =>
            this.scalePositionWithinConstraints()
          ),
          r = i.addEventListener("didUpdate", (t) => {
            let { delta: e, hasLayoutChanged: i } = t;
            this.isDragging &&
              i &&
              (nO((t) => {
                let i = this.getAxisMotionValue(t);
                i &&
                  ((this.originPoint[t] += e[t].translate),
                  i.set(i.get() + e[t].translate));
              }),
              this.visualElement.render());
          });
        return () => {
          s(), t(), n(), r && r();
        };
      }
      getProps() {
        let t = this.visualElement.getProps(),
          {
            drag: e = !1,
            dragDirectionLock: i = !1,
            dragPropagation: n = !1,
            dragConstraints: s = !1,
            dragElastic: r = 0.35,
            dragMomentum: a = !0,
          } = t;
        return {
          ...t,
          drag: e,
          dragDirectionLock: i,
          dragPropagation: n,
          dragConstraints: s,
          dragElastic: r,
          dragMomentum: a,
        };
      }
      constructor(t) {
        (this.openDragLock = null),
          (this.isDragging = !1),
          (this.currentDirection = null),
          (this.originPoint = { x: 0, y: 0 }),
          (this.constraints = !1),
          (this.hasMutatedConstraints = !1),
          (this.elastic = es()),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null),
          (this.visualElement = t);
      }
    }
    function nG(t, e, i) {
      return (!0 === e || e === t) && (null === i || i === t);
    }
    let nZ = (t) => (e, i) => {
      t && th.postRender(() => t(e, i));
    };
    var n$ = r;
    let nJ = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
    function nQ(t, e) {
      return e.max === e.min ? 0 : (t / (e.max - e.min)) * 100;
    }
    let n0 = {
        correct: (t, e) => {
          if (!e.target) return t;
          if ("string" == typeof t)
            if (!H.test(t)) return t;
            else t = parseFloat(t);
          let i = nQ(t, e.target.x),
            n = nQ(t, e.target.y);
          return "".concat(i, "% ").concat(n, "%");
        },
      },
      n1 = !1;
    class n2 extends n$.Component {
      componentDidMount() {
        let {
            visualElement: t,
            layoutGroup: e,
            switchLayoutGroup: i,
            layoutId: n,
          } = this.props,
          { projection: s } = t;
        for (let t in n5) (ej[t] = n5[t]), x(t) && (ej[t].isCSSVariable = !0);
        s &&
          (e.group && e.group.add(s),
          i && i.register && n && i.register(s),
          n1 && s.root.didUpdate(),
          s.addEventListener("animationComplete", () => {
            this.safeToRemove();
          }),
          s.setOptions({
            ...s.options,
            onExitComplete: () => this.safeToRemove(),
          })),
          (nJ.hasEverUpdated = !0);
      }
      getSnapshotBeforeUpdate(t) {
        let {
            layoutDependency: e,
            visualElement: i,
            drag: n,
            isPresent: s,
          } = this.props,
          { projection: r } = i;
        return (
          r &&
            ((r.isPresent = s),
            (n1 = !0),
            n || t.layoutDependency !== e || void 0 === e || t.isPresent !== s
              ? r.willUpdate()
              : this.safeToRemove(),
            t.isPresent !== s &&
              (s
                ? r.promote()
                : r.relegate() ||
                  th.postRender(() => {
                    let t = r.getStack();
                    (t && t.members.length) || this.safeToRemove();
                  }))),
          null
        );
      }
      componentDidUpdate() {
        let { projection: t } = this.props.visualElement;
        t &&
          (t.root.didUpdate(),
          t9.postRender(() => {
            !t.currentAnimation && t.isLead() && this.safeToRemove();
          }));
      }
      componentWillUnmount() {
        let {
            visualElement: t,
            layoutGroup: e,
            switchLayoutGroup: i,
          } = this.props,
          { projection: n } = t;
        (n1 = !0),
          n &&
            (n.scheduleCheckAfterUnmount(),
            e && e.group && e.group.remove(n),
            i && i.deregister && i.deregister(n));
      }
      safeToRemove() {
        let { safeToRemove: t } = this.props;
        t && t();
      }
      render() {
        return null;
      }
    }
    function n3(t) {
      let [e, n] = (function () {
          let t =
              !(arguments.length > 0) ||
              void 0 === arguments[0] ||
              arguments[0],
            e = (0, r.useContext)(eZ);
          if (null === e) return [!0, null];
          let { isPresent: i, onExitComplete: n, register: s } = e,
            a = (0, r.useId)();
          (0, r.useEffect)(() => {
            if (t) return s(a);
          }, [t]);
          let o = (0, r.useCallback)(() => t && n && n(a), [a, n, t]);
          return !i && n ? [!1, o] : [!0];
        })(),
        s = (0, n$.useContext)(eI);
      return (0, i.jsx)(n2, {
        ...t,
        layoutGroup: s,
        switchLayoutGroup: (0, n$.useContext)(e5),
        isPresent: e,
        safeToRemove: n,
      });
    }
    let n5 = {
      borderRadius: {
        ...n0,
        applyTo: [
          "borderTopLeftRadius",
          "borderTopRightRadius",
          "borderBottomLeftRadius",
          "borderBottomRightRadius",
        ],
      },
      borderTopLeftRadius: n0,
      borderTopRightRadius: n0,
      borderBottomLeftRadius: n0,
      borderBottomRightRadius: n0,
      boxShadow: {
        correct: (t, e) => {
          let { treeScale: i, projectionDelta: n } = e,
            s = tU.parse(t);
          if (s.length > 5) return t;
          let r = tU.createTransformer(t),
            a = +("number" != typeof s[0]),
            o = n.x.scale * i.x,
            l = n.y.scale * i.y;
          (s[0 + a] /= o), (s[1 + a] /= l);
          let u = S(o, l, 0.5);
          return (
            "number" == typeof s[2 + a] && (s[2 + a] /= u),
            "number" == typeof s[3 + a] && (s[3 + a] /= u),
            r(s)
          );
        },
      },
    };
    function n8(t) {
      return "object" == typeof t && null !== t;
    }
    function n4(t) {
      return n8(t) && "ownerSVGElement" in t;
    }
    let n6 = (t, e) => t.depth - e.depth;
    class n9 {
      add(t) {
        t1(this.children, t), (this.isDirty = !0);
      }
      remove(t) {
        t2(this.children, t), (this.isDirty = !0);
      }
      forEach(t) {
        this.isDirty && this.children.sort(n6),
          (this.isDirty = !1),
          this.children.forEach(t);
      }
      constructor() {
        (this.children = []), (this.isDirty = !1);
      }
    }
    let n7 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
      st = n7.length,
      se = (t) => ("string" == typeof t ? parseFloat(t) : t),
      si = (t) => "number" == typeof t || H.test(t);
    function sn(t, e) {
      return void 0 !== t[e] ? t[e] : t.borderRadius;
    }
    let ss = sa(0, 0.5, iH),
      sr = sa(0.5, 0.95, tr);
    function sa(t, e, i) {
      return (n) => (n < t ? 0 : n > e ? 1 : i(iG(t, e, n)));
    }
    function so(t, e) {
      (t.min = e.min), (t.max = e.max);
    }
    function sl(t, e) {
      so(t.x, e.x), so(t.y, e.y);
    }
    function su(t, e) {
      (t.translate = e.translate),
        (t.scale = e.scale),
        (t.originPoint = e.originPoint),
        (t.origin = e.origin);
    }
    function sh(t, e, i, n, s) {
      return (
        (t -= e),
        (t = n + (1 / i) * (t - n)),
        void 0 !== s && (t = n + (1 / s) * (t - n)),
        t
      );
    }
    function sc(t, e, i, n, s) {
      let [r, a, o] = i;
      !(function (t) {
        let e =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          i =
            arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          n =
            arguments.length > 3 && void 0 !== arguments[3]
              ? arguments[3]
              : 0.5,
          s = arguments.length > 4 ? arguments[4] : void 0,
          r =
            arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : t,
          a =
            arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : t;
        if (
          (z.test(e) &&
            ((e = parseFloat(e)), (e = S(a.min, a.max, e / 100) - a.min)),
          "number" != typeof e)
        )
          return;
        let o = S(r.min, r.max, n);
        t === r && (o -= e),
          (t.min = sh(t.min, e, i, o, s)),
          (t.max = sh(t.max, e, i, o, s));
      })(t, e[r], e[a], e[o], e.scale, n, s);
    }
    let sd = ["x", "scaleX", "originX"],
      sp = ["y", "scaleY", "originY"];
    function sm(t, e, i, n) {
      sc(t.x, e, sd, i ? i.x : void 0, n ? n.x : void 0),
        sc(t.y, e, sp, i ? i.y : void 0, n ? n.y : void 0);
    }
    function sf(t) {
      return 0 === t.translate && 1 === t.scale;
    }
    function sg(t) {
      return sf(t.x) && sf(t.y);
    }
    function sv(t, e) {
      return t.min === e.min && t.max === e.max;
    }
    function sy(t, e) {
      return (
        Math.round(t.min) === Math.round(e.min) &&
        Math.round(t.max) === Math.round(e.max)
      );
    }
    function sx(t, e) {
      return sy(t.x, e.x) && sy(t.y, e.y);
    }
    function sw(t) {
      return nM(t.x) / nM(t.y);
    }
    function sb(t, e) {
      return (
        t.translate === e.translate &&
        t.scale === e.scale &&
        t.originPoint === e.originPoint
      );
    }
    class sT {
      add(t) {
        t1(this.members, t), t.scheduleRender();
      }
      remove(t) {
        if (
          (t2(this.members, t),
          t === this.prevLead && (this.prevLead = void 0),
          t === this.lead)
        ) {
          let t = this.members[this.members.length - 1];
          t && this.promote(t);
        }
      }
      relegate(t) {
        let e,
          i = this.members.findIndex((e) => t === e);
        if (0 === i) return !1;
        for (let t = i; t >= 0; t--) {
          let i = this.members[t];
          if (!1 !== i.isPresent) {
            e = i;
            break;
          }
        }
        return !!e && (this.promote(e), !0);
      }
      promote(t, e) {
        let i = this.lead;
        if (t !== i && ((this.prevLead = i), (this.lead = t), t.show(), i)) {
          i.instance && i.scheduleRender(),
            t.scheduleRender(),
            (t.resumeFrom = i),
            e && (t.resumeFrom.preserveOpacity = !0),
            i.snapshot &&
              ((t.snapshot = i.snapshot),
              (t.snapshot.latestValues = i.animationValues || i.latestValues)),
            t.root && t.root.isUpdating && (t.isLayoutDirty = !0);
          let { crossfade: n } = t.options;
          !1 === n && i.hide();
        }
      }
      exitAnimationComplete() {
        this.members.forEach((t) => {
          let { options: e, resumingFrom: i } = t;
          e.onExitComplete && e.onExitComplete(),
            i && i.options.onExitComplete && i.options.onExitComplete();
        });
      }
      scheduleRender() {
        this.members.forEach((t) => {
          t.instance && t.scheduleRender(!1);
        });
      }
      removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
      }
      constructor() {
        this.members = [];
      }
    }
    let sP = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
      sS = ["", "X", "Y", "Z"],
      sj = 0;
    function sA(t, e, i, n) {
      let { latestValues: s } = e;
      s[t] && ((i[t] = s[t]), e.setStaticValue(t, 0), n && (n[t] = 0));
    }
    function sC(t) {
      let {
        attachResizeListener: e,
        defaultParent: i,
        measureScroll: n,
        checkIsScrollRoot: s,
        resetTransform: r,
      } = t;
      return class {
        addEventListener(t, e) {
          return (
            this.eventHandlers.has(t) || this.eventHandlers.set(t, new t3()),
            this.eventHandlers.get(t).add(e)
          );
        }
        notifyListeners(t) {
          for (
            var e = arguments.length, i = Array(e > 1 ? e - 1 : 0), n = 1;
            n < e;
            n++
          )
            i[n - 1] = arguments[n];
          let s = this.eventHandlers.get(t);
          s && s.notify(...i);
        }
        hasListeners(t) {
          return this.eventHandlers.has(t);
        }
        mount(t) {
          if (this.instance) return;
          (this.isSVG = n4(t) && !(n4(t) && "svg" === t.tagName)),
            (this.instance = t);
          let { layoutId: i, layout: n, visualElement: s } = this.options;
          if (
            (s && !s.current && s.mount(t),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (n || i) && (this.isLayoutDirty = !0),
            e)
          ) {
            let i,
              n = 0,
              s = () => (this.root.updateBlockedByResize = !1);
            th.read(() => {
              n = window.innerWidth;
            }),
              e(t, () => {
                let t = window.innerWidth;
                t !== n &&
                  ((n = t),
                  (this.root.updateBlockedByResize = !0),
                  i && i(),
                  (i = (function (t, e) {
                    let i = t0.now(),
                      n = (e) => {
                        let { timestamp: s } = e,
                          r = s - i;
                        r >= 250 && (tc(n), t(r - 250));
                      };
                    return th.setup(n, !0), () => tc(n);
                  })(s, 250)),
                  nJ.hasAnimatedSinceResize &&
                    ((nJ.hasAnimatedSinceResize = !1), this.nodes.forEach(sN)));
              });
          }
          i && this.root.registerSharedNode(i, this),
            !1 !== this.options.animate &&
              s &&
              (i || n) &&
              this.addEventListener("didUpdate", (t) => {
                let {
                  delta: e,
                  hasLayoutChanged: i,
                  hasRelativeLayoutChanged: n,
                  layout: r,
                } = t;
                if (this.isTreeAnimationBlocked()) {
                  (this.target = void 0), (this.relativeTarget = void 0);
                  return;
                }
                let a =
                    this.options.transition || s.getDefaultTransition() || sH,
                  { onLayoutAnimationStart: o, onLayoutAnimationComplete: l } =
                    s.getProps(),
                  u = !this.targetLayout || !sx(this.targetLayout, r),
                  h = !i && n;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  h ||
                  (i && (u || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  let t = { ...e9(a, "layout"), onPlay: o, onComplete: l };
                  (s.shouldReduceMotion || this.options.layoutRoot) &&
                    ((t.delay = 0), (t.type = !1)),
                    this.startAnimation(t),
                    this.setAnimationOrigin(e, h);
                } else
                  i || sN(this),
                    this.isLead() &&
                      this.options.onExitComplete &&
                      this.options.onExitComplete();
                this.targetLayout = r;
              });
        }
        unmount() {
          this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
          let t = this.getStack();
          t && t.remove(this),
            this.parent && this.parent.children.delete(this),
            (this.instance = void 0),
            this.eventHandlers.clear(),
            tc(this.updateProjection);
        }
        blockUpdate() {
          this.updateManuallyBlocked = !0;
        }
        unblockUpdate() {
          this.updateManuallyBlocked = !1;
        }
        isUpdateBlocked() {
          return this.updateManuallyBlocked || this.updateBlockedByResize;
        }
        isTreeAnimationBlocked() {
          return (
            this.isAnimationBlocked ||
            (this.parent && this.parent.isTreeAnimationBlocked()) ||
            !1
          );
        }
        startUpdate() {
          !this.isUpdateBlocked() &&
            ((this.isUpdating = !0),
            this.nodes && this.nodes.forEach(sI),
            this.animationId++);
        }
        getTransformTemplate() {
          let { visualElement: t } = this.options;
          return t && t.getProps().transformTemplate;
        }
        willUpdate() {
          let t =
            !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
          if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
            this.options.onExitComplete && this.options.onExitComplete();
            return;
          }
          if (
            (window.MotionCancelOptimisedAnimation &&
              !this.hasCheckedOptimisedAppear &&
              (function t(e) {
                if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
                let { visualElement: i } = e.options;
                if (!i) return;
                let n = i.props[e3];
                if (window.MotionHasOptimisedAnimation(n, "transform")) {
                  let { layout: t, layoutId: i } = e.options;
                  window.MotionCancelOptimisedAnimation(
                    n,
                    "transform",
                    th,
                    !(t || i)
                  );
                }
                let { parent: s } = e;
                s && !s.hasCheckedOptimisedAppear && t(s);
              })(this),
            this.root.isUpdating || this.root.startUpdate(),
            this.isLayoutDirty)
          )
            return;
          this.isLayoutDirty = !0;
          for (let t = 0; t < this.path.length; t++) {
            let e = this.path[t];
            (e.shouldResetTransform = !0),
              e.updateScroll("snapshot"),
              e.options.layoutRoot && e.willUpdate(!1);
          }
          let { layoutId: e, layout: i } = this.options;
          if (void 0 === e && !i) return;
          let n = this.getTransformTemplate();
          (this.prevTransformTemplateValue = n
            ? n(this.latestValues, "")
            : void 0),
            this.updateSnapshot(),
            t && this.notifyListeners("willUpdate");
        }
        update() {
          if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
            this.unblockUpdate(),
              this.clearAllSnapshots(),
              this.nodes.forEach(sR);
            return;
          }
          if (this.animationId <= this.animationCommitId)
            return void this.nodes.forEach(sF);
          (this.animationCommitId = this.animationId),
            this.isUpdating
              ? ((this.isUpdating = !1),
                this.nodes.forEach(sO),
                this.nodes.forEach(sV),
                this.nodes.forEach(sM))
              : this.nodes.forEach(sF),
            this.clearAllSnapshots();
          let t = t0.now();
          (td.delta = B(0, 1e3 / 60, t - td.timestamp)),
            (td.timestamp = t),
            (td.isProcessing = !0),
            tp.update.process(td),
            tp.preRender.process(td),
            tp.render.process(td),
            (td.isProcessing = !1);
        }
        didUpdate() {
          this.updateScheduled ||
            ((this.updateScheduled = !0), t9.read(this.scheduleUpdate));
        }
        clearAllSnapshots() {
          this.nodes.forEach(sD), this.sharedNodes.forEach(sU);
        }
        scheduleUpdateProjection() {
          this.projectionUpdateScheduled ||
            ((this.projectionUpdateScheduled = !0),
            th.preRender(this.updateProjection, !1, !0));
        }
        scheduleCheckAfterUnmount() {
          th.postRender(() => {
            this.isLayoutDirty
              ? this.root.didUpdate()
              : this.root.checkUpdateFailed();
          });
        }
        updateSnapshot() {
          !this.snapshot &&
            this.instance &&
            ((this.snapshot = this.measure()),
            !this.snapshot ||
              nM(this.snapshot.measuredBox.x) ||
              nM(this.snapshot.measuredBox.y) ||
              (this.snapshot = void 0));
        }
        updateLayout() {
          if (
            !this.instance ||
            (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) &&
              !this.isLayoutDirty)
          )
            return;
          if (this.resumeFrom && !this.resumeFrom.instance)
            for (let t = 0; t < this.path.length; t++)
              this.path[t].updateScroll();
          let t = this.layout;
          (this.layout = this.measure(!1)),
            (this.layoutCorrected = es()),
            (this.isLayoutDirty = !1),
            (this.projectionDelta = void 0),
            this.notifyListeners("measure", this.layout.layoutBox);
          let { visualElement: e } = this.options;
          e &&
            e.notify(
              "LayoutMeasure",
              this.layout.layoutBox,
              t ? t.layoutBox : void 0
            );
        }
        updateScroll() {
          let t =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "measure",
            e = !!(this.options.layoutScroll && this.instance);
          if (
            (this.scroll &&
              this.scroll.animationId === this.root.animationId &&
              this.scroll.phase === t &&
              (e = !1),
            e && this.instance)
          ) {
            let e = s(this.instance);
            this.scroll = {
              animationId: this.root.animationId,
              phase: t,
              isRoot: e,
              offset: n(this.instance),
              wasRoot: this.scroll ? this.scroll.isRoot : e,
            };
          }
        }
        resetTransform() {
          if (!r) return;
          let t =
              this.isLayoutDirty ||
              this.shouldResetTransform ||
              this.options.alwaysMeasureLayout,
            e = this.projectionDelta && !sg(this.projectionDelta),
            i = this.getTransformTemplate(),
            n = i ? i(this.latestValues, "") : void 0,
            s = n !== this.prevTransformTemplateValue;
          t &&
            this.instance &&
            (e || C(this.latestValues) || s) &&
            (r(this.instance, n),
            (this.shouldResetTransform = !1),
            this.scheduleRender());
        }
        measure() {
          var t;
          let e =
              !(arguments.length > 0) ||
              void 0 === arguments[0] ||
              arguments[0],
            i = this.measurePageBox(),
            n = this.removeElementScroll(i);
          return (
            e && (n = this.removeTransform(n)),
            sK((t = n).x),
            sK(t.y),
            {
              animationId: this.root.animationId,
              measuredBox: i,
              layoutBox: n,
              latestValues: {},
              source: this.id,
            }
          );
        }
        measurePageBox() {
          var t;
          let { visualElement: e } = this.options;
          if (!e) return es();
          let i = e.measureViewportBox();
          if (
            !(
              (null == (t = this.scroll) ? void 0 : t.wasRoot) ||
              this.path.some(sG)
            )
          ) {
            let { scroll: t } = this.root;
            t && (D(i.x, t.offset.x), D(i.y, t.offset.y));
          }
          return i;
        }
        removeElementScroll(t) {
          var e;
          let i = es();
          if ((sl(i, t), null == (e = this.scroll) ? void 0 : e.wasRoot))
            return i;
          for (let e = 0; e < this.path.length; e++) {
            let n = this.path[e],
              { scroll: s, options: r } = n;
            n !== this.root &&
              s &&
              r.layoutScroll &&
              (s.wasRoot && sl(i, t), D(i.x, s.offset.x), D(i.y, s.offset.y));
          }
          return i;
        }
        applyTransform(t) {
          let e =
              arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            i = es();
          sl(i, t);
          for (let t = 0; t < this.path.length; t++) {
            let n = this.path[t];
            !e &&
              n.options.layoutScroll &&
              n.scroll &&
              n !== n.root &&
              F(i, { x: -n.scroll.offset.x, y: -n.scroll.offset.y }),
              C(n.latestValues) && F(i, n.latestValues);
          }
          return C(this.latestValues) && F(i, this.latestValues), i;
        }
        removeTransform(t) {
          let e = es();
          sl(e, t);
          for (let t = 0; t < this.path.length; t++) {
            let i = this.path[t];
            if (!i.instance || !C(i.latestValues)) continue;
            A(i.latestValues) && i.updateSnapshot();
            let n = es();
            sl(n, i.measurePageBox()),
              sm(
                e,
                i.latestValues,
                i.snapshot ? i.snapshot.layoutBox : void 0,
                n
              );
          }
          return C(this.latestValues) && sm(e, this.latestValues), e;
        }
        setTargetDelta(t) {
          (this.targetDelta = t),
            this.root.scheduleUpdateProjection(),
            (this.isProjectionDirty = !0);
        }
        setOptions(t) {
          this.options = {
            ...this.options,
            ...t,
            crossfade: void 0 === t.crossfade || t.crossfade,
          };
        }
        clearMeasurements() {
          (this.scroll = void 0),
            (this.layout = void 0),
            (this.snapshot = void 0),
            (this.prevTransformTemplateValue = void 0),
            (this.targetDelta = void 0),
            (this.target = void 0),
            (this.isLayoutDirty = !1);
        }
        forceRelativeParentToResolveTarget() {
          this.relativeParent &&
            this.relativeParent.resolvedRelativeTargetAt !== td.timestamp &&
            this.relativeParent.resolveTargetDelta(!0);
        }
        resolveTargetDelta() {
          var t, e, i, n;
          let s =
              arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            r = this.getLead();
          this.isProjectionDirty ||
            (this.isProjectionDirty = r.isProjectionDirty),
            this.isTransformDirty ||
              (this.isTransformDirty = r.isTransformDirty),
            this.isSharedProjectionDirty ||
              (this.isSharedProjectionDirty = r.isSharedProjectionDirty);
          let a = !!this.resumingFrom || this !== r;
          if (
            !(
              s ||
              (a && this.isSharedProjectionDirty) ||
              this.isProjectionDirty ||
              (null == (t = this.parent) ? void 0 : t.isProjectionDirty) ||
              this.attemptToResolveRelativeTarget ||
              this.root.updateBlockedByResize
            )
          )
            return;
          let { layout: o, layoutId: l } = this.options;
          if (this.layout && (o || l)) {
            if (
              ((this.resolvedRelativeTargetAt = td.timestamp),
              !this.targetDelta && !this.relativeTarget)
            ) {
              let t = this.getClosestProjectingParent();
              t && t.layout && 1 !== this.animationProgress
                ? ((this.relativeParent = t),
                  this.forceRelativeParentToResolveTarget(),
                  (this.relativeTarget = es()),
                  (this.relativeTargetOrigin = es()),
                  nF(
                    this.relativeTargetOrigin,
                    this.layout.layoutBox,
                    t.layout.layoutBox
                  ),
                  sl(this.relativeTarget, this.relativeTargetOrigin))
                : (this.relativeParent = this.relativeTarget = void 0);
            }
            if (this.relativeTarget || this.targetDelta) {
              if (
                ((this.target ||
                  ((this.target = es()), (this.targetWithTransforms = es())),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  this.relativeParent &&
                  this.relativeParent.target)
                  ? (this.forceRelativeParentToResolveTarget(),
                    (e = this.target),
                    (i = this.relativeTarget),
                    (n = this.relativeParent.target),
                    nD(e.x, i.x, n.x),
                    nD(e.y, i.y, n.y))
                  : this.targetDelta
                  ? (this.resumingFrom
                      ? (this.target = this.applyTransform(
                          this.layout.layoutBox
                        ))
                      : sl(this.target, this.layout.layoutBox),
                    E(this.target, this.targetDelta))
                  : sl(this.target, this.layout.layoutBox),
                this.attemptToResolveRelativeTarget)
              ) {
                this.attemptToResolveRelativeTarget = !1;
                let t = this.getClosestProjectingParent();
                t &&
                !!t.resumingFrom == !!this.resumingFrom &&
                !t.options.layoutScroll &&
                t.target &&
                1 !== this.animationProgress
                  ? ((this.relativeParent = t),
                    this.forceRelativeParentToResolveTarget(),
                    (this.relativeTarget = es()),
                    (this.relativeTargetOrigin = es()),
                    nF(this.relativeTargetOrigin, this.target, t.target),
                    sl(this.relativeTarget, this.relativeTargetOrigin))
                  : (this.relativeParent = this.relativeTarget = void 0);
              }
              tl.value && sP.calculatedTargetDeltas++;
            }
          }
        }
        getClosestProjectingParent() {
          if (
            !(
              !this.parent ||
              A(this.parent.latestValues) ||
              V(this.parent.latestValues)
            )
          )
            if (this.parent.isProjecting()) return this.parent;
            else return this.parent.getClosestProjectingParent();
        }
        isProjecting() {
          return !!(
            (this.relativeTarget ||
              this.targetDelta ||
              this.options.layoutRoot) &&
            this.layout
          );
        }
        calcProjection() {
          var t;
          let e = this.getLead(),
            i = !!this.resumingFrom || this !== e,
            n = !0;
          if (
            ((this.isProjectionDirty ||
              (null == (t = this.parent) ? void 0 : t.isProjectionDirty)) &&
              (n = !1),
            i &&
              (this.isSharedProjectionDirty || this.isTransformDirty) &&
              (n = !1),
            this.resolvedRelativeTargetAt === td.timestamp && (n = !1),
            n)
          )
            return;
          let { layout: s, layoutId: r } = this.options;
          if (
            ((this.isTreeAnimating = !!(
              (this.parent && this.parent.isTreeAnimating) ||
              this.currentAnimation ||
              this.pendingAnimation
            )),
            this.isTreeAnimating ||
              (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(s || r))
          )
            return;
          sl(this.layoutCorrected, this.layout.layoutBox);
          let a = this.treeScale.x,
            o = this.treeScale.y;
          !(function (t, e, i) {
            let n,
              s,
              r =
                arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              a = i.length;
            if (a) {
              e.x = e.y = 1;
              for (let o = 0; o < a; o++) {
                s = (n = i[o]).projectionDelta;
                let { visualElement: a } = n.options;
                (!a ||
                  !a.props.style ||
                  "contents" !== a.props.style.display) &&
                  (r &&
                    n.options.layoutScroll &&
                    n.scroll &&
                    n !== n.root &&
                    F(t, { x: -n.scroll.offset.x, y: -n.scroll.offset.y }),
                  s && ((e.x *= s.x.scale), (e.y *= s.y.scale), E(t, s)),
                  r && C(n.latestValues) && F(t, n.latestValues));
              }
              e.x < 1.0000000000001 && e.x > 0.999999999999 && (e.x = 1),
                e.y < 1.0000000000001 && e.y > 0.999999999999 && (e.y = 1);
            }
          })(this.layoutCorrected, this.treeScale, this.path, i),
            e.layout &&
              !e.target &&
              (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
              ((e.target = e.layout.layoutBox),
              (e.targetWithTransforms = es()));
          let { target: l } = e;
          if (!l) {
            this.prevProjectionDelta &&
              (this.createProjectionDeltas(), this.scheduleRender());
            return;
          }
          this.projectionDelta && this.prevProjectionDelta
            ? (su(this.prevProjectionDelta.x, this.projectionDelta.x),
              su(this.prevProjectionDelta.y, this.projectionDelta.y))
            : this.createProjectionDeltas(),
            nE(
              this.projectionDelta,
              this.layoutCorrected,
              l,
              this.latestValues
            ),
            (this.treeScale.x === a &&
              this.treeScale.y === o &&
              sb(this.projectionDelta.x, this.prevProjectionDelta.x) &&
              sb(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
              ((this.hasProjected = !0),
              this.scheduleRender(),
              this.notifyListeners("projectionUpdate", l)),
            tl.value && sP.calculatedProjections++;
        }
        hide() {
          this.isVisible = !1;
        }
        show() {
          this.isVisible = !0;
        }
        scheduleRender() {
          var t;
          let e =
            !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
          if (
            (null == (t = this.options.visualElement) || t.scheduleRender(), e)
          ) {
            let t = this.getStack();
            t && t.scheduleRender();
          }
          this.resumingFrom &&
            !this.resumingFrom.instance &&
            (this.resumingFrom = void 0);
        }
        createProjectionDeltas() {
          (this.prevProjectionDelta = ei()),
            (this.projectionDelta = ei()),
            (this.projectionDeltaWithTransform = ei());
        }
        setAnimationOrigin(t) {
          let e,
            i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = this.snapshot,
            s = n ? n.latestValues : {},
            r = { ...this.latestValues },
            a = ei();
          (this.relativeParent && this.relativeParent.options.layoutRoot) ||
            (this.relativeTarget = this.relativeTargetOrigin = void 0),
            (this.attemptToResolveRelativeTarget = !i);
          let o = es(),
            l =
              (n ? n.source : void 0) !==
              (this.layout ? this.layout.source : void 0),
            u = this.getStack(),
            h = !u || u.members.length <= 1,
            c = !!(
              l &&
              !h &&
              !0 === this.options.crossfade &&
              !this.path.some(sz)
            );
          (this.animationProgress = 0),
            (this.mixTargetDelta = (i) => {
              let n = i / 1e3;
              if (
                (sW(a.x, t.x, n),
                sW(a.y, t.y, n),
                this.setTargetDelta(a),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  this.layout &&
                  this.relativeParent &&
                  this.relativeParent.layout)
              ) {
                var u, d, p, m, f, g;
                nF(
                  o,
                  this.layout.layoutBox,
                  this.relativeParent.layout.layoutBox
                ),
                  (p = this.relativeTarget),
                  (m = this.relativeTargetOrigin),
                  (f = o),
                  (g = n),
                  s_(p.x, m.x, f.x, g),
                  s_(p.y, m.y, f.y, g),
                  e &&
                    ((u = this.relativeTarget),
                    (d = e),
                    sv(u.x, d.x) && sv(u.y, d.y)) &&
                    (this.isProjectionDirty = !1),
                  e || (e = es()),
                  sl(e, this.relativeTarget);
              }
              l &&
                ((this.animationValues = r),
                (function (t, e, i, n, s, r) {
                  var a, o, l, u;
                  s
                    ? ((t.opacity = S(
                        0,
                        null != (a = i.opacity) ? a : 1,
                        ss(n)
                      )),
                      (t.opacityExit = S(
                        null != (o = e.opacity) ? o : 1,
                        0,
                        sr(n)
                      )))
                    : r &&
                      (t.opacity = S(
                        null != (l = e.opacity) ? l : 1,
                        null != (u = i.opacity) ? u : 1,
                        n
                      ));
                  for (let s = 0; s < st; s++) {
                    let r = "border".concat(n7[s], "Radius"),
                      a = sn(e, r),
                      o = sn(i, r);
                    (void 0 !== a || void 0 !== o) &&
                      (a || (a = 0),
                      o || (o = 0),
                      0 === a || 0 === o || si(a) === si(o)
                        ? ((t[r] = Math.max(S(se(a), se(o), n), 0)),
                          (z.test(o) || z.test(a)) && (t[r] += "%"))
                        : (t[r] = o));
                  }
                  (e.rotate || i.rotate) &&
                    (t.rotate = S(e.rotate || 0, i.rotate || 0, n));
                })(r, s, this.latestValues, n, c, h)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                (this.animationProgress = n);
            }),
            this.mixTargetDelta(1e3 * !!this.options.layoutRoot);
        }
        startAnimation(t) {
          var e, i, n;
          this.notifyListeners("animationStart"),
            null == (e = this.currentAnimation) || e.stop(),
            null == (n = this.resumingFrom) ||
              null == (i = n.currentAnimation) ||
              i.stop(),
            this.pendingAnimation &&
              (tc(this.pendingAnimation), (this.pendingAnimation = void 0)),
            (this.pendingAnimation = th.update(() => {
              (nJ.hasAnimatedSinceResize = !0),
                ia.layout++,
                this.motionValue || (this.motionValue = t4(0)),
                (this.currentAnimation = (function (t, e, i) {
                  let n = tJ(t) ? t : t4(t);
                  return n.start(nd("", n, e, i)), n.animation;
                })(this.motionValue, [0, 1e3], {
                  ...t,
                  velocity: 0,
                  isSync: !0,
                  onUpdate: (e) => {
                    this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e);
                  },
                  onStop: () => {
                    ia.layout--;
                  },
                  onComplete: () => {
                    ia.layout--,
                      t.onComplete && t.onComplete(),
                      this.completeAnimation();
                  },
                })),
                this.resumingFrom &&
                  (this.resumingFrom.currentAnimation = this.currentAnimation),
                (this.pendingAnimation = void 0);
            }));
        }
        completeAnimation() {
          this.resumingFrom &&
            ((this.resumingFrom.currentAnimation = void 0),
            (this.resumingFrom.preserveOpacity = void 0));
          let t = this.getStack();
          t && t.exitAnimationComplete(),
            (this.resumingFrom =
              this.currentAnimation =
              this.animationValues =
                void 0),
            this.notifyListeners("animationComplete");
        }
        finishAnimation() {
          this.currentAnimation &&
            (this.mixTargetDelta && this.mixTargetDelta(1e3),
            this.currentAnimation.stop()),
            this.completeAnimation();
        }
        applyTransformsToTarget() {
          let t = this.getLead(),
            {
              targetWithTransforms: e,
              target: i,
              layout: n,
              latestValues: s,
            } = t;
          if (e && i && n) {
            if (
              this !== t &&
              this.layout &&
              n &&
              sq(this.options.animationType, this.layout.layoutBox, n.layoutBox)
            ) {
              i = this.target || es();
              let e = nM(this.layout.layoutBox.x);
              (i.x.min = t.target.x.min), (i.x.max = i.x.min + e);
              let n = nM(this.layout.layoutBox.y);
              (i.y.min = t.target.y.min), (i.y.max = i.y.min + n);
            }
            sl(e, i),
              F(e, s),
              nE(this.projectionDeltaWithTransform, this.layoutCorrected, e, s);
          }
        }
        registerSharedNode(t, e) {
          this.sharedNodes.has(t) || this.sharedNodes.set(t, new sT()),
            this.sharedNodes.get(t).add(e);
          let i = e.options.initialPromotionConfig;
          e.promote({
            transition: i ? i.transition : void 0,
            preserveFollowOpacity:
              i && i.shouldPreserveFollowOpacity
                ? i.shouldPreserveFollowOpacity(e)
                : void 0,
          });
        }
        isLead() {
          let t = this.getStack();
          return !t || t.lead === this;
        }
        getLead() {
          var t;
          let { layoutId: e } = this.options;
          return (
            (e && (null == (t = this.getStack()) ? void 0 : t.lead)) || this
          );
        }
        getPrevLead() {
          var t;
          let { layoutId: e } = this.options;
          return e
            ? null == (t = this.getStack())
              ? void 0
              : t.prevLead
            : void 0;
        }
        getStack() {
          let { layoutId: t } = this.options;
          if (t) return this.root.sharedNodes.get(t);
        }
        promote() {
          let {
              needsReset: t,
              transition: e,
              preserveFollowOpacity: i,
            } = arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : {},
            n = this.getStack();
          n && n.promote(this, i),
            t && ((this.projectionDelta = void 0), (this.needsReset = !0)),
            e && this.setOptions({ transition: e });
        }
        relegate() {
          let t = this.getStack();
          return !!t && t.relegate(this);
        }
        resetSkewAndRotation() {
          let { visualElement: t } = this.options;
          if (!t) return;
          let e = !1,
            { latestValues: i } = t;
          if (
            ((i.z ||
              i.rotate ||
              i.rotateX ||
              i.rotateY ||
              i.rotateZ ||
              i.skewX ||
              i.skewY) &&
              (e = !0),
            !e)
          )
            return;
          let n = {};
          i.z && sA("z", t, n, this.animationValues);
          for (let e = 0; e < sS.length; e++)
            sA("rotate".concat(sS[e]), t, n, this.animationValues),
              sA("skew".concat(sS[e]), t, n, this.animationValues);
          for (let e in (t.render(), n))
            t.setStaticValue(e, n[e]),
              this.animationValues && (this.animationValues[e] = n[e]);
          t.scheduleRender();
        }
        applyProjectionStyles(t, e) {
          if (!this.instance || this.isSVG) return;
          if (!this.isVisible) {
            t.visibility = "hidden";
            return;
          }
          let i = this.getTransformTemplate();
          if (this.needsReset) {
            (this.needsReset = !1),
              (t.visibility = ""),
              (t.opacity = ""),
              (t.pointerEvents =
                e$(null == e ? void 0 : e.pointerEvents) || ""),
              (t.transform = i ? i(this.latestValues, "") : "none");
            return;
          }
          let n = this.getLead();
          if (!this.projectionDelta || !this.layout || !n.target) {
            this.options.layoutId &&
              ((t.opacity =
                void 0 !== this.latestValues.opacity
                  ? this.latestValues.opacity
                  : 1),
              (t.pointerEvents =
                e$(null == e ? void 0 : e.pointerEvents) || "")),
              this.hasProjected &&
                !C(this.latestValues) &&
                ((t.transform = i ? i({}, "") : "none"),
                (this.hasProjected = !1));
            return;
          }
          t.visibility = "";
          let s = n.animationValues || n.latestValues;
          this.applyTransformsToTarget();
          let r = (function (t, e, i) {
            let n = "",
              s = t.x.translate / e.x,
              r = t.y.translate / e.y,
              a = (null == i ? void 0 : i.z) || 0;
            if (
              ((s || r || a) &&
                (n = "translate3d("
                  .concat(s, "px, ")
                  .concat(r, "px, ")
                  .concat(a, "px) ")),
              (1 !== e.x || 1 !== e.y) &&
                (n += "scale(".concat(1 / e.x, ", ").concat(1 / e.y, ") ")),
              i)
            ) {
              let {
                transformPerspective: t,
                rotate: e,
                rotateX: s,
                rotateY: r,
                skewX: a,
                skewY: o,
              } = i;
              t && (n = "perspective(".concat(t, "px) ").concat(n)),
                e && (n += "rotate(".concat(e, "deg) ")),
                s && (n += "rotateX(".concat(s, "deg) ")),
                r && (n += "rotateY(".concat(r, "deg) ")),
                a && (n += "skewX(".concat(a, "deg) ")),
                o && (n += "skewY(".concat(o, "deg) "));
            }
            let o = t.x.scale * e.x,
              l = t.y.scale * e.y;
            return (
              (1 !== o || 1 !== l) &&
                (n += "scale(".concat(o, ", ").concat(l, ")")),
              n || "none"
            );
          })(this.projectionDeltaWithTransform, this.treeScale, s);
          i && (r = i(s, r)), (t.transform = r);
          let { x: a, y: o } = this.projectionDelta;
          if (
            ((t.transformOrigin = ""
              .concat(100 * a.origin, "% ")
              .concat(100 * o.origin, "% 0")),
            n.animationValues)
          ) {
            var l, u;
            t.opacity =
              n === this
                ? null !=
                  (u = null != (l = s.opacity) ? l : this.latestValues.opacity)
                  ? u
                  : 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : s.opacityExit;
          } else
            t.opacity =
              n === this
                ? void 0 !== s.opacity
                  ? s.opacity
                  : ""
                : void 0 !== s.opacityExit
                ? s.opacityExit
                : 0;
          for (let e in ej) {
            if (void 0 === s[e]) continue;
            let { correct: i, applyTo: a, isCSSVariable: o } = ej[e],
              l = "none" === r ? s[e] : i(s[e], n);
            if (a) {
              let e = a.length;
              for (let i = 0; i < e; i++) t[a[i]] = l;
            } else
              o
                ? (this.options.visualElement.renderState.vars[e] = l)
                : (t[e] = l);
          }
          this.options.layoutId &&
            (t.pointerEvents =
              n === this
                ? e$(null == e ? void 0 : e.pointerEvents) || ""
                : "none");
        }
        clearSnapshot() {
          this.resumeFrom = this.snapshot = void 0;
        }
        resetTree() {
          this.root.nodes.forEach((t) => {
            var e;
            return null == (e = t.currentAnimation) ? void 0 : e.stop();
          }),
            this.root.nodes.forEach(sR),
            this.root.sharedNodes.clear();
        }
        constructor(t = {}, e = null == i ? void 0 : i()) {
          (this.id = sj++),
            (this.animationId = 0),
            (this.animationCommitId = 0),
            (this.children = new Set()),
            (this.options = {}),
            (this.isTreeAnimating = !1),
            (this.isAnimationBlocked = !1),
            (this.isLayoutDirty = !1),
            (this.isProjectionDirty = !1),
            (this.isSharedProjectionDirty = !1),
            (this.isTransformDirty = !1),
            (this.updateManuallyBlocked = !1),
            (this.updateBlockedByResize = !1),
            (this.isUpdating = !1),
            (this.isSVG = !1),
            (this.needsReset = !1),
            (this.shouldResetTransform = !1),
            (this.hasCheckedOptimisedAppear = !1),
            (this.treeScale = { x: 1, y: 1 }),
            (this.eventHandlers = new Map()),
            (this.hasTreeAnimated = !1),
            (this.updateScheduled = !1),
            (this.scheduleUpdate = () => this.update()),
            (this.projectionUpdateScheduled = !1),
            (this.checkUpdateFailed = () => {
              this.isUpdating &&
                ((this.isUpdating = !1), this.clearAllSnapshots());
            }),
            (this.updateProjection = () => {
              (this.projectionUpdateScheduled = !1),
                tl.value &&
                  (sP.nodes =
                    sP.calculatedTargetDeltas =
                    sP.calculatedProjections =
                      0),
                this.nodes.forEach(sk),
                this.nodes.forEach(sB),
                this.nodes.forEach(sL),
                this.nodes.forEach(sE),
                tl.addProjectionMetrics && tl.addProjectionMetrics(sP);
            }),
            (this.resolvedRelativeTargetAt = 0),
            (this.hasProjected = !1),
            (this.isVisible = !0),
            (this.animationProgress = 0),
            (this.sharedNodes = new Map()),
            (this.latestValues = t),
            (this.root = e ? e.root || e : this),
            (this.path = e ? [...e.path, e] : []),
            (this.parent = e),
            (this.depth = e ? e.depth + 1 : 0);
          for (let t = 0; t < this.path.length; t++)
            this.path[t].shouldResetTransform = !0;
          this.root === this && (this.nodes = new n9());
        }
      };
    }
    function sV(t) {
      t.updateLayout();
    }
    function sM(t) {
      var e;
      let i = (null == (e = t.resumeFrom) ? void 0 : e.snapshot) || t.snapshot;
      if (t.isLead() && t.layout && i && t.hasListeners("didUpdate")) {
        let { layoutBox: e, measuredBox: n } = t.layout,
          { animationType: s } = t.options,
          r = i.source !== t.layout.source;
        "size" === s
          ? nO((t) => {
              let n = r ? i.measuredBox[t] : i.layoutBox[t],
                s = nM(n);
              (n.min = e[t].min), (n.max = n.min + s);
            })
          : sq(s, i.layoutBox, e) &&
            nO((n) => {
              let s = r ? i.measuredBox[n] : i.layoutBox[n],
                a = nM(e[n]);
              (s.max = s.min + a),
                t.relativeTarget &&
                  !t.currentAnimation &&
                  ((t.isProjectionDirty = !0),
                  (t.relativeTarget[n].max = t.relativeTarget[n].min + a));
            });
        let a = ei();
        nE(a, e, i.layoutBox);
        let o = ei();
        r
          ? nE(o, t.applyTransform(n, !0), i.measuredBox)
          : nE(o, e, i.layoutBox);
        let l = !sg(a),
          u = !1;
        if (!t.resumeFrom) {
          let n = t.getClosestProjectingParent();
          if (n && !n.resumeFrom) {
            let { snapshot: s, layout: r } = n;
            if (s && r) {
              let a = es();
              nF(a, i.layoutBox, s.layoutBox);
              let o = es();
              nF(o, e, r.layoutBox),
                sx(a, o) || (u = !0),
                n.options.layoutRoot &&
                  ((t.relativeTarget = o),
                  (t.relativeTargetOrigin = a),
                  (t.relativeParent = n));
            }
          }
        }
        t.notifyListeners("didUpdate", {
          layout: e,
          snapshot: i,
          delta: o,
          layoutDelta: a,
          hasLayoutChanged: l,
          hasRelativeLayoutChanged: u,
        });
      } else if (t.isLead()) {
        let { onExitComplete: e } = t.options;
        e && e();
      }
      t.options.transition = void 0;
    }
    function sk(t) {
      tl.value && sP.nodes++,
        t.parent &&
          (t.isProjecting() ||
            (t.isProjectionDirty = t.parent.isProjectionDirty),
          t.isSharedProjectionDirty ||
            (t.isSharedProjectionDirty = !!(
              t.isProjectionDirty ||
              t.parent.isProjectionDirty ||
              t.parent.isSharedProjectionDirty
            )),
          t.isTransformDirty ||
            (t.isTransformDirty = t.parent.isTransformDirty));
    }
    function sE(t) {
      t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
    }
    function sD(t) {
      t.clearSnapshot();
    }
    function sR(t) {
      t.clearMeasurements();
    }
    function sF(t) {
      t.isLayoutDirty = !1;
    }
    function sO(t) {
      let { visualElement: e } = t.options;
      e &&
        e.getProps().onBeforeLayoutMeasure &&
        e.notify("BeforeLayoutMeasure"),
        t.resetTransform();
    }
    function sN(t) {
      t.finishAnimation(),
        (t.targetDelta = t.relativeTarget = t.target = void 0),
        (t.isProjectionDirty = !0);
    }
    function sB(t) {
      t.resolveTargetDelta();
    }
    function sL(t) {
      t.calcProjection();
    }
    function sI(t) {
      t.resetSkewAndRotation();
    }
    function sU(t) {
      t.removeLeadSnapshot();
    }
    function sW(t, e, i) {
      (t.translate = S(e.translate, 0, i)),
        (t.scale = S(e.scale, 1, i)),
        (t.origin = e.origin),
        (t.originPoint = e.originPoint);
    }
    function s_(t, e, i, n) {
      (t.min = S(e.min, i.min, n)), (t.max = S(e.max, i.max, n));
    }
    function sz(t) {
      return t.animationValues && void 0 !== t.animationValues.opacityExit;
    }
    let sH = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
      sY = (t) =>
        "undefined" != typeof navigator &&
        navigator.userAgent &&
        navigator.userAgent.toLowerCase().includes(t),
      sX = sY("applewebkit/") && !sY("chrome/") ? Math.round : tr;
    function sK(t) {
      (t.min = sX(t.min)), (t.max = sX(t.max));
    }
    function sq(t, e, i) {
      return (
        "position" === t ||
        ("preserve-aspect" === t && !(0.2 >= Math.abs(sw(e) - sw(i))))
      );
    }
    function sG(t) {
      var e;
      return t !== t.root && (null == (e = t.scroll) ? void 0 : e.wasRoot);
    }
    let sZ = sC({
        attachResizeListener: (t, e) => nj(t, "resize", e),
        measureScroll: () => ({
          x: document.documentElement.scrollLeft || document.body.scrollLeft,
          y: document.documentElement.scrollTop || document.body.scrollTop,
        }),
        checkIsScrollRoot: () => !0,
      }),
      s$ = { current: void 0 },
      sJ = sC({
        measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
        defaultParent: () => {
          if (!s$.current) {
            let t = new sZ({});
            t.mount(window),
              t.setOptions({ layoutScroll: !0 }),
              (s$.current = t);
          }
          return s$.current;
        },
        resetTransform: (t, e) => {
          t.style.transform = void 0 !== e ? e : "none";
        },
        checkIsScrollRoot: (t) =>
          "fixed" === window.getComputedStyle(t).position,
      });
    function sQ(t, e) {
      let i = (function (t, e, i) {
          if (t instanceof EventTarget) return [t];
          if ("string" == typeof t) {
            let e = document.querySelectorAll(t);
            return e ? Array.from(e) : [];
          }
          return Array.from(t);
        })(t),
        n = new AbortController();
      return [i, { passive: !0, ...e, signal: n.signal }, () => n.abort()];
    }
    function s0(t) {
      return !("touch" === t.pointerType || nS.x || nS.y);
    }
    function s1(t, e, i) {
      let { props: n } = t;
      t.animationState &&
        n.whileHover &&
        t.animationState.setActive("whileHover", "Start" === i);
      let s = n["onHover" + i];
      s && th.postRender(() => s(e, nC(e)));
    }
    let s2 = (t, e) => !!e && (t === e || s2(t, e.parentElement)),
      s3 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
      s5 = new WeakSet();
    function s8(t) {
      return (e) => {
        "Enter" === e.key && t(e);
      };
    }
    function s4(t, e) {
      t.dispatchEvent(
        new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 })
      );
    }
    function s6(t) {
      return nA(t) && !(nS.x || nS.y);
    }
    function s9(t, e, i) {
      let { props: n } = t;
      if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
      t.animationState &&
        n.whileTap &&
        t.animationState.setActive("whileTap", "Start" === i);
      let s = n["onTap" + ("End" === i ? "" : i)];
      s && th.postRender(() => s(e, nC(e)));
    }
    let s7 = new WeakMap(),
      rt = new WeakMap(),
      re = (t) => {
        let e = s7.get(t.target);
        e && e(t);
      },
      ri = (t) => {
        t.forEach(re);
      },
      rn = { some: 0, all: 1 },
      rs = (function (t, e) {
        if ("undefined" == typeof Proxy) return e4;
        let i = new Map(),
          n = (i, n) => e4(i, n, t, e);
        return new Proxy((t, e) => n(t, e), {
          get: (s, r) =>
            "create" === r
              ? n
              : (i.has(r) || i.set(r, e4(r, void 0, t, e)), i.get(r)),
        });
      })(
        {
          animation: {
            Feature: class extends nT {
              updateAnimationControlsSubscription() {
                let { animate: t } = this.node.getProps();
                eu(t) && (this.unmountControls = t.subscribe(this.node));
              }
              mount() {
                this.updateAnimationControlsSubscription();
              }
              update() {
                let { animate: t } = this.node.getProps(),
                  { animate: e } = this.node.prevProps || {};
                t !== e && this.updateAnimationControlsSubscription();
              }
              unmount() {
                var t;
                this.node.animationState.reset(),
                  null == (t = this.unmountControls) || t.call(this);
              }
              constructor(t) {
                super(t),
                  t.animationState ||
                    (t.animationState = (function (t) {
                      let e = (e) =>
                          Promise.all(
                            e.map((e) => {
                              let { animation: i, options: n } = e;
                              return (function (t, e) {
                                let i,
                                  n =
                                    arguments.length > 2 &&
                                    void 0 !== arguments[2]
                                      ? arguments[2]
                                      : {};
                                if (
                                  (t.notify("AnimationStart", e),
                                  Array.isArray(e))
                                )
                                  i = Promise.all(e.map((e) => nf(t, e, n)));
                                else if ("string" == typeof e) i = nf(t, e, n);
                                else {
                                  let s =
                                    "function" == typeof e
                                      ? e6(t, e, n.custom)
                                      : e;
                                  i = Promise.all(np(t, s, n));
                                }
                                return i.then(() => {
                                  t.notify("AnimationComplete", e);
                                });
                              })(t, i, n);
                            })
                          ),
                        i = nb(),
                        n = !0,
                        s = (e) => (i, n) => {
                          var s;
                          let r = e6(
                            t,
                            n,
                            "exit" === e
                              ? null == (s = t.presenceContext)
                                ? void 0
                                : s.custom
                              : void 0
                          );
                          if (r) {
                            let { transition: t, transitionEnd: e, ...n } = r;
                            i = { ...i, ...n, ...e };
                          }
                          return i;
                        };
                      function r(r) {
                        let { props: a } = t,
                          o =
                            (function t(e) {
                              if (!e) return;
                              if (!e.isControllingVariants) {
                                let i = (e.parent && t(e.parent)) || {};
                                return (
                                  void 0 !== e.props.initial &&
                                    (i.initial = e.props.initial),
                                  i
                                );
                              }
                              let i = {};
                              for (let t = 0; t < nv; t++) {
                                let n = ed[t],
                                  s = e.props[n];
                                (eh(s) || !1 === s) && (i[n] = s);
                              }
                              return i;
                            })(t.parent) || {},
                          l = [],
                          u = new Set(),
                          h = {},
                          c = 1 / 0;
                        for (let e = 0; e < nx; e++) {
                          var d, p;
                          let m = ny[e],
                            f = i[m],
                            g = void 0 !== a[m] ? a[m] : o[m],
                            v = eh(g),
                            y = m === r ? f.isActive : null;
                          !1 === y && (c = e);
                          let x = g === o[m] && g !== a[m] && v;
                          if (
                            (x && n && t.manuallyAnimateOnMount && (x = !1),
                            (f.protectedKeys = { ...h }),
                            (!f.isActive && null === y) ||
                              (!g && !f.prevProp) ||
                              eu(g) ||
                              "boolean" == typeof g)
                          )
                            continue;
                          let w =
                              ((d = f.prevProp),
                              "string" == typeof (p = g)
                                ? p !== d
                                : !!Array.isArray(p) && !ng(p, d)),
                            b =
                              w ||
                              (m === r && f.isActive && !x && v) ||
                              (e > c && v),
                            T = !1,
                            P = Array.isArray(g) ? g : [g],
                            S = P.reduce(s(m), {});
                          !1 === y && (S = {});
                          let { prevResolvedValues: j = {} } = f,
                            A = { ...j, ...S },
                            C = (e) => {
                              (b = !0),
                                u.has(e) && ((T = !0), u.delete(e)),
                                (f.needsAnimating[e] = !0);
                              let i = t.getValue(e);
                              i && (i.liveStyle = !1);
                            };
                          for (let t in A) {
                            let e = S[t],
                              i = j[t];
                            if (!h.hasOwnProperty(t))
                              (e7(e) && e7(i) ? ng(e, i) : e === i)
                                ? void 0 !== e && u.has(t)
                                  ? C(t)
                                  : (f.protectedKeys[t] = !0)
                                : null != e
                                ? C(t)
                                : u.add(t);
                          }
                          (f.prevProp = g),
                            (f.prevResolvedValues = S),
                            f.isActive && (h = { ...h, ...S }),
                            n && t.blockInitialAnimation && (b = !1);
                          let V = x && w,
                            M = !V || T;
                          b &&
                            M &&
                            l.push(
                              ...P.map((e) => {
                                let i = { type: m };
                                if (
                                  "string" == typeof e &&
                                  n &&
                                  !V &&
                                  t.manuallyAnimateOnMount &&
                                  t.parent
                                ) {
                                  let { parent: n } = t,
                                    s = e6(n, e);
                                  if (n.enteringChildren && s) {
                                    let { delayChildren: e } =
                                      s.transition || {};
                                    i.delay = nm(n.enteringChildren, t, e);
                                  }
                                }
                                return { animation: e, options: i };
                              })
                            );
                        }
                        if (u.size) {
                          let e = {};
                          if ("boolean" != typeof a.initial) {
                            let i = e6(
                              t,
                              Array.isArray(a.initial)
                                ? a.initial[0]
                                : a.initial
                            );
                            i && i.transition && (e.transition = i.transition);
                          }
                          u.forEach((i) => {
                            let n = t.getBaseTarget(i),
                              s = t.getValue(i);
                            s && (s.liveStyle = !0),
                              (e[i] = null != n ? n : null);
                          }),
                            l.push({ animation: e });
                        }
                        let m = !!l.length;
                        return (
                          n &&
                            (!1 === a.initial || a.initial === a.animate) &&
                            !t.manuallyAnimateOnMount &&
                            (m = !1),
                          (n = !1),
                          m ? e(l) : Promise.resolve()
                        );
                      }
                      return {
                        animateChanges: r,
                        setActive: function (e, n) {
                          var s;
                          if (i[e].isActive === n) return Promise.resolve();
                          null == (s = t.variantChildren) ||
                            s.forEach((t) => {
                              var i;
                              return null == (i = t.animationState)
                                ? void 0
                                : i.setActive(e, n);
                            }),
                            (i[e].isActive = n);
                          let a = r(e);
                          for (let t in i) i[t].protectedKeys = {};
                          return a;
                        },
                        setAnimateFunction: function (i) {
                          e = i(t);
                        },
                        getState: () => i,
                        reset: () => {
                          (i = nb()), (n = !0);
                        },
                      };
                    })(t));
              }
            },
          },
          exit: {
            Feature: class extends nT {
              update() {
                if (!this.node.presenceContext) return;
                let { isPresent: t, onExitComplete: e } =
                    this.node.presenceContext,
                  { isPresent: i } = this.node.prevPresenceContext || {};
                if (!this.node.animationState || t === i) return;
                let n = this.node.animationState.setActive("exit", !t);
                e &&
                  !t &&
                  n.then(() => {
                    e(this.id);
                  });
              }
              mount() {
                let { register: t, onExitComplete: e } =
                  this.node.presenceContext || {};
                e && e(this.id), t && (this.unmount = t(this.id));
              }
              unmount() {}
              constructor() {
                super(...arguments), (this.id = nP++);
              }
            },
          },
          inView: {
            Feature: class extends nT {
              startObserver() {
                this.unmount();
                let { viewport: t = {} } = this.node.getProps(),
                  { root: e, margin: i, amount: n = "some", once: s } = t,
                  r = {
                    root: e ? e.current : void 0,
                    rootMargin: i,
                    threshold: "number" == typeof n ? n : rn[n],
                  },
                  a = (t) => {
                    let { isIntersecting: e } = t;
                    if (
                      this.isInView === e ||
                      ((this.isInView = e), s && !e && this.hasEnteredView)
                    )
                      return;
                    e && (this.hasEnteredView = !0),
                      this.node.animationState &&
                        this.node.animationState.setActive("whileInView", e);
                    let { onViewportEnter: i, onViewportLeave: n } =
                        this.node.getProps(),
                      r = e ? i : n;
                    r && r(t);
                  };
                var o = this.node.current;
                let l = (function (t) {
                  let { root: e, ...i } = t,
                    n = e || document;
                  rt.has(n) || rt.set(n, {});
                  let s = rt.get(n),
                    r = JSON.stringify(i);
                  return (
                    s[r] ||
                      (s[r] = new IntersectionObserver(ri, { root: e, ...i })),
                    s[r]
                  );
                })(r);
                return (
                  s7.set(o, a),
                  l.observe(o),
                  () => {
                    s7.delete(o), l.unobserve(o);
                  }
                );
              }
              mount() {
                this.startObserver();
              }
              update() {
                if ("undefined" == typeof IntersectionObserver) return;
                let { props: t, prevProps: e } = this.node;
                ["amount", "margin", "root"].some(
                  (function (t) {
                    let { viewport: e = {} } = t,
                      { viewport: i = {} } =
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : {};
                    return (t) => e[t] !== i[t];
                  })(t, e)
                ) && this.startObserver();
              }
              unmount() {}
              constructor() {
                super(...arguments),
                  (this.hasEnteredView = !1),
                  (this.isInView = !1);
              }
            },
          },
          tap: {
            Feature: class extends nT {
              mount() {
                let { current: t } = this.node;
                t &&
                  (this.unmount = (function (t, e) {
                    let i =
                        arguments.length > 2 && void 0 !== arguments[2]
                          ? arguments[2]
                          : {},
                      [n, s, r] = sQ(t, i),
                      a = (t) => {
                        let n = t.currentTarget;
                        if (!s6(t)) return;
                        s5.add(n);
                        let r = e(n, t),
                          a = (t, e) => {
                            window.removeEventListener("pointerup", o),
                              window.removeEventListener("pointercancel", l),
                              s5.has(n) && s5.delete(n),
                              s6(t) &&
                                "function" == typeof r &&
                                r(t, { success: e });
                          },
                          o = (t) => {
                            a(
                              t,
                              n === window ||
                                n === document ||
                                i.useGlobalTarget ||
                                s2(n, t.target)
                            );
                          },
                          l = (t) => {
                            a(t, !1);
                          };
                        window.addEventListener("pointerup", o, s),
                          window.addEventListener("pointercancel", l, s);
                      };
                    return (
                      n.forEach((t) => {
                        (i.useGlobalTarget ? window : t).addEventListener(
                          "pointerdown",
                          a,
                          s
                        ),
                          n8(t) &&
                            "offsetHeight" in t &&
                            (t.addEventListener("focus", (t) =>
                              ((t, e) => {
                                let i = t.currentTarget;
                                if (!i) return;
                                let n = s8(() => {
                                  if (s5.has(i)) return;
                                  s4(i, "down");
                                  let t = s8(() => {
                                    s4(i, "up");
                                  });
                                  i.addEventListener("keyup", t, e),
                                    i.addEventListener(
                                      "blur",
                                      () => s4(i, "cancel"),
                                      e
                                    );
                                });
                                i.addEventListener("keydown", n, e),
                                  i.addEventListener(
                                    "blur",
                                    () => i.removeEventListener("keydown", n),
                                    e
                                  );
                              })(t, s)
                            ),
                            s3.has(t.tagName) ||
                              -1 !== t.tabIndex ||
                              t.hasAttribute("tabindex") ||
                              (t.tabIndex = 0));
                      }),
                      r
                    );
                  })(
                    t,
                    (t, e) => (
                      s9(this.node, e, "Start"),
                      (t, e) => {
                        let { success: i } = e;
                        return s9(this.node, t, i ? "End" : "Cancel");
                      }
                    ),
                    { useGlobalTarget: this.node.props.globalTapTarget }
                  ));
              }
              unmount() {}
            },
          },
          focus: {
            Feature: class extends nT {
              onFocus() {
                let t = !1;
                try {
                  t = this.node.current.matches(":focus-visible");
                } catch (e) {
                  t = !0;
                }
                t &&
                  this.node.animationState &&
                  (this.node.animationState.setActive("whileFocus", !0),
                  (this.isActive = !0));
              }
              onBlur() {
                this.isActive &&
                  this.node.animationState &&
                  (this.node.animationState.setActive("whileFocus", !1),
                  (this.isActive = !1));
              }
              mount() {
                this.unmount = is(
                  nj(this.node.current, "focus", () => this.onFocus()),
                  nj(this.node.current, "blur", () => this.onBlur())
                );
              }
              unmount() {}
              constructor() {
                super(...arguments), (this.isActive = !1);
              }
            },
          },
          hover: {
            Feature: class extends nT {
              mount() {
                let { current: t } = this.node;
                t &&
                  (this.unmount = (function (t, e) {
                    let i =
                        arguments.length > 2 && void 0 !== arguments[2]
                          ? arguments[2]
                          : {},
                      [n, s, r] = sQ(t, i),
                      a = (t) => {
                        if (!s0(t)) return;
                        let { target: i } = t,
                          n = e(i, t);
                        if ("function" != typeof n || !i) return;
                        let r = (t) => {
                          s0(t) &&
                            (n(t), i.removeEventListener("pointerleave", r));
                        };
                        i.addEventListener("pointerleave", r, s);
                      };
                    return (
                      n.forEach((t) => {
                        t.addEventListener("pointerenter", a, s);
                      }),
                      r
                    );
                  })(
                    t,
                    (t, e) => (
                      s1(this.node, e, "Start"), (t) => s1(this.node, t, "End")
                    )
                  ));
              }
              unmount() {}
            },
          },
          pan: {
            Feature: class extends nT {
              onPointerDown(t) {
                this.session = new nL(t, this.createPanHandlers(), {
                  transformPagePoint: this.node.getTransformPagePoint(),
                  contextWindow: nN(this.node),
                });
              }
              createPanHandlers() {
                let {
                  onPanSessionStart: t,
                  onPanStart: e,
                  onPan: i,
                  onPanEnd: n,
                } = this.node.getProps();
                return {
                  onSessionStart: nZ(t),
                  onStart: nZ(e),
                  onMove: i,
                  onEnd: (t, e) => {
                    delete this.session, n && th.postRender(() => n(t, e));
                  },
                };
              }
              mount() {
                this.removePointerDownListener = nV(
                  this.node.current,
                  "pointerdown",
                  (t) => this.onPointerDown(t)
                );
              }
              update() {
                this.session &&
                  this.session.updateHandlers(this.createPanHandlers());
              }
              unmount() {
                this.removePointerDownListener(),
                  this.session && this.session.end();
              }
              constructor() {
                super(...arguments), (this.removePointerDownListener = tr);
              }
            },
          },
          drag: {
            Feature: class extends nT {
              mount() {
                let { dragControls: t } = this.node.getProps();
                t && (this.removeGroupControls = t.subscribe(this.controls)),
                  (this.removeListeners = this.controls.addListeners() || tr);
              }
              unmount() {
                this.removeGroupControls(), this.removeListeners();
              }
              constructor(t) {
                super(t),
                  (this.removeGroupControls = tr),
                  (this.removeListeners = tr),
                  (this.controls = new nq(t));
              }
            },
            ProjectionNode: sJ,
            MeasureLayout: n3,
          },
          layout: { ProjectionNode: sJ, MeasureLayout: n3 },
        },
        (t, e) =>
          eL(t) ? new eN(e) : new eV(e, { allowProjection: t !== r.Fragment })
      ),
      rr = () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsxs)("section", {
            className: "relative",
            children: [
              (0, i.jsx)("div", {
                className: "absolute bottom-0 left-1/2 -translate-x-1/2 z-20",
                children: (0, i.jsx)(rs.img, {
                  className:
                    "w-full object-cover min-w-[280px] md:max-w-[380px] lg:max-w-[500px] xl:max-w-[620px]",
                  src: "hero.png",
                }),
              }),
              (0, i.jsx)("div", {
                className: "w-full container px-6 py-16 mx-auto relative -z-10",
                children: (0, i.jsxs)(rs.div, {
                  className:
                    "w-full text-center -space-y-[38px] md:-space-y-[80px] lg:-space-y-[90px] xl:-space-y-[139px]",
                  initial: "hidden",
                  whileInView: "visible",
                  viewport: { once: !0, amount: 0.2 },
                  variants: {
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.2 } },
                  },
                  children: [
                    (0, i.jsx)(ra, { index: 0 }),
                    (0, i.jsx)(ra, { index: 1 }),
                    (0, i.jsx)(ra, { index: 2 }),
                    (0, i.jsx)(ra, { index: 3 }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ra = (t) => {
        let { index: e } = t;
        return (0, i.jsx)(rs.h1, {
          className:
            "text-8xl tracking-[11px] md:text-[150px] md:tracking-[25px] lg:text-[200px] lg:tracking-[45px] xl:text-[270px] xl:tracking-[50px] text-[#FFB400] stSmall lg:stLarge uppercase relative -z-20",
          animate: {
            opacity: [1, 0.1, 1],
            filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"],
          },
          transition: {
            duration: 2,
            ease: "easeInOut",
            repeat: 1 / 0,
            delay: 0.4 * e,
          },
          children: "PIXELCZ",
        });
      },
      ro = () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsx)("section", {
            className: "w-full bg-gradient-to-br from-[#674802] to-[#412605]",
            children: (0, i.jsx)("div", {
              className: "w-full container mx-auto px-6 pt-16",
              children: (0, i.jsxs)("div", {
                className:
                  "w-full grid lg:grid-cols-2 place-items-center gap-8 xl:gap-28 mx-auto",
                children: [
                  (0, i.jsxs)(rs.div, {
                    className:
                      "w-full space-y-8 xl:space-y-14 max-lg:text-center text-[#FFB400] lg:pb-10",
                    initial: "hidden",
                    whileInView: "visible",
                    viewport: { once: !0, amount: 0.3 },
                    variants: {
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.3 } },
                    },
                    children: [
                      (0, i.jsx)(rs.h1, {
                        className: "text-6xl md:text-7xl xl:text-8xl",
                        variants: {
                          hidden: { x: -100, opacity: 0 },
                          visible: {
                            x: 0,
                            opacity: 1,
                            transition: { duration: 0.8, ease: "easeOut" },
                          },
                        },
                        children: "About",
                      }),
                      (0, i.jsxs)(rs.div, {
                        className: "space-y-3 md:space-y-5 font-light",
                        variants: {
                          hidden: {},
                          visible: { transition: { staggerChildren: 0.2 } },
                        },
                        children: [
                          (0, i.jsx)(rs.p, {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl",
                            variants: {
                              hidden: { y: 50, opacity: 0 },
                              visible: {
                                y: 0,
                                opacity: 1,
                                transition: { duration: 0.6, ease: "easeOut" },
                              },
                            },
                            children:
                              "A community-driven experiment on BSC, this project transforms a pixelized interpretation of Changpeng Zhao into a symbolic digital asset.",
                          }),
                          (0, i.jsx)(rs.p, {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl",
                            variants: {
                              hidden: { y: 50, opacity: 0 },
                              visible: {
                                y: 0,
                                opacity: 1,
                                transition: { duration: 0.6, ease: "easeOut" },
                              },
                            },
                            children:
                              "Built for transparency and accessibility, it invites users to participate in a playful yet meaningful expression of crypto culture.",
                          }),
                          (0, i.jsx)(rs.p, {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl",
                            variants: {
                              hidden: { y: 50, opacity: 0 },
                              visible: {
                                y: 0,
                                opacity: 1,
                                transition: { duration: 0.6, ease: "easeOut" },
                              },
                            },
                            children:
                              "At its core, it’s a fusion of art, technology, and community ownership.",
                          }),
                        ],
                      }),
                      (0, i.jsx)(rs.a, {
                        className:
                          "bg-[#E3AF28] w-full max-w-[280px] py-3 text-black rounded-2xl max-lg:mx-auto inline-block text-center font-light text-lg md:text-xl lg:text-2xl xl:text-3xl",
                        href: "https://pancakeswap.finance/swap?outputCurrency=0xd1ea6cd05df518101bd6726c4e285568f5df4444",
                        variants: {
                          hidden: { scale: 0.8, opacity: 0 },
                          visible: {
                            scale: 1,
                            opacity: 1,
                            transition: { duration: 0.5, ease: "easeOut" },
                          },
                        },
                        whileHover: { scale: 1.05 },
                        whileTap: { scale: 0.95 },
                        children: "BUY $PIXELCZ",
                      }),
                    ],
                  }),
                  (0, i.jsx)(rs.img, {
                    className:
                      "w-full max-w-[500px] lg:max-w-[800px] object-cover lg:mb-[-6%]",
                    src: "about.png",
                    initial: { x: 100, opacity: 0 },
                    whileInView: { x: 0, opacity: 1 },
                    animate: { y: [0, -20, 0] },
                    transition: {
                      duration: 0.8,
                      ease: "easeOut",
                      y: { duration: 3, ease: "easeInOut", repeat: 1 / 0 },
                    },
                    viewport: { once: !0, amount: 0.3 },
                  }),
                ],
              }),
            }),
          }),
        }),
      rl = () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsxs)("section", {
            className: "relative",
            children: [
              (0, i.jsx)(rs.img, {
                className:
                  "w-full object-cover absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[1050px]",
                src: "buyBg.png",
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                transition: { duration: 1 },
                viewport: { once: !0 },
              }),
              (0, i.jsxs)("div", {
                className: "w-full container mx-auto px-6 py-16",
                children: [
                  (0, i.jsx)(rs.h1, {
                    className:
                      "text-6xl md:text-7xl xl:text-9xl text-center text-[#FFB400] mb-10 lg:mb-28",
                    initial: { opacity: 0 },
                    whileInView: { opacity: 1 },
                    transition: { duration: 1 },
                    viewport: { once: !0 },
                    children: "How to Buy",
                  }),
                  (0, i.jsxs)("div", {
                    className:
                      "w-full flex flex-col max-lg:items-center max-lg:gap-6 lg:-space-y-4 lg:rotate-[6deg]",
                    children: [
                      (0, i.jsxs)(rs.div, {
                        className:
                          "p-5 lg:p-8 w-full lg:max-w-[680px] bg-[#FFB400] rounded-3xl flex items-center gap-5 lg:gap-8 lg:self-start",
                        initial: { opacity: 0 },
                        whileInView: { opacity: 1 },
                        transition: { duration: 0.8, delay: 0.1 },
                        viewport: { once: !0 },
                        children: [
                          (0, i.jsx)("h1", {
                            className:
                              "text-[#F68B0A] text-5xl md:text-6xl lg:text-8xl xl:text-9xl smallSt lg:largeSt",
                            children: "1",
                          }),
                          (0, i.jsx)("p", {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl font-light",
                            children:
                              "Download metamask or your wallet of choice from the app store or google play store for free. Desktop users, download the google chrome extension by going to metamask.io.",
                          }),
                        ],
                      }),
                      (0, i.jsxs)(rs.div, {
                        className:
                          "p-5 lg:p-8 w-full lg:max-w-[680px] bg-[#FFB400] rounded-3xl flex items-center gap-5 lg:gap-8 lg:self-end",
                        initial: { opacity: 0 },
                        whileInView: { opacity: 1 },
                        transition: { duration: 0.8, delay: 0.2 },
                        viewport: { once: !0 },
                        children: [
                          (0, i.jsx)("h1", {
                            className:
                              "text-[#F68B0A] text-5xl md:text-6xl lg:text-8xl xl:text-9xl smallSt lg:largeSt",
                            children: "2",
                          }),
                          (0, i.jsx)("p", {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl font-light",
                            children:
                              "Have BNB in your wallet to switch to PIXELCZ. If you don't have any BNB, you can buy directly on metamask, transfer from another wallet, or buy on another exchange and send it to your wallet.",
                          }),
                        ],
                      }),
                      (0, i.jsxs)(rs.div, {
                        className:
                          "p-5 lg:p-8 w-full lg:max-w-[680px] bg-[#FFB400] rounded-3xl flex items-center gap-5 lg:gap-8 lg:self-start",
                        initial: { opacity: 0 },
                        whileInView: { opacity: 1 },
                        transition: { duration: 0.8, delay: 0.3 },
                        viewport: { once: !0 },
                        children: [
                          (0, i.jsx)("h1", {
                            className:
                              "text-[#F68B0A] text-5xl md:text-6xl lg:text-8xl xl:text-9xl smallSt lg:largeSt",
                            children: "3",
                          }),
                          (0, i.jsx)("p", {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl font-light",
                            children:
                              "Go to pancakeswap.finance in google chrome or on the browser inside your Metamask app. Connect your wallet. Paste the PIXELCZ token address into Pancakeswap, select PIXELCZ COIN, and confirm. When Metamask prompts you for a wallet signature, sign.",
                          }),
                        ],
                      }),
                      (0, i.jsxs)(rs.div, {
                        className:
                          "p-5 lg:p-8 w-full lg:max-w-[680px] bg-[#FFB400] rounded-3xl flex items-center gap-5 lg:gap-8 lg:self-end",
                        initial: { opacity: 0 },
                        whileInView: { opacity: 1 },
                        transition: { duration: 0.8, delay: 0.4 },
                        viewport: { once: !0 },
                        children: [
                          (0, i.jsx)("h1", {
                            className:
                              "text-[#F68B0A] text-5xl md:text-6xl lg:text-8xl xl:text-9xl smallSt lg:largeSt",
                            children: "4",
                          }),
                          (0, i.jsx)("p", {
                            className:
                              "text-lg md:text-xl lg:text-2xl xl:text-3xl font-light",
                            children:
                              "Switch BNB for PIXELCZ. We have 4/4 Taxes so you don't need to worry about buying with a specific slippage, although you may need to use slippage during times of market volatility.",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      ru = () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsxs)("section", {
            className: "mt-20 lg:mt-32 relative w-full max-md:h-full",
            children: [
              (0, i.jsx)(rs.div, {
                className:
                  "w-full skew-y-[7deg] bg-[#664703] h-[120px] md:h-[150px] xl:h-[170px]",
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                transition: { duration: 0.8, delay: 0.1 },
                viewport: { once: !0 },
              }),
              (0, i.jsx)(rs.div, {
                className:
                  "w-full skew-y-[7deg] bg-[#412605] h-[120px] md:h-[150px] xl:h-[170px]",
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                transition: { duration: 0.8, delay: 0.2 },
                viewport: { once: !0 },
              }),
              (0, i.jsx)(rs.div, {
                className:
                  "w-full skew-y-[7deg] bg-[#382002] h-[120px] md:h-[150px] xl:h-[170px]",
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                transition: { duration: 0.8, delay: 0.3 },
                viewport: { once: !0 },
              }),
              (0, i.jsx)("div", {
                className:
                  "w-full container mx-auto px-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-md:h-full",
                children: (0, i.jsxs)("div", {
                  className:
                    "w-full grid md:grid-cols-2 place-items-center gap-3 lg:gap-8 mx-auto max-md:h-full",
                  children: [
                    (0, i.jsxs)(rs.h1, {
                      className:
                        "tracking-wide text-[#FFB400] text-5xl md:text-7xl md:leading-[90px] lg:text-8xl lg:leading-[130px] xl:text-9xl xl:leading-[140px] max-md:text-center md:-translate-y-[12%]",
                      initial: { opacity: 0 },
                      whileInView: { opacity: 1 },
                      transition: { duration: 1, delay: 0.5 },
                      viewport: { once: !0 },
                      children: [
                        "Join our ",
                        (0, i.jsx)("br", {}),
                        " Community",
                      ],
                    }),
                    (0, i.jsx)(rs.img, {
                      className:
                        "w-full max-w-[200px] md:max-w-[300px] lg:min-w-[550px] xl:min-w-[630px] object-cover",
                      src: "join.png",
                      initial: { opacity: 0 },
                      whileInView: { opacity: 1 },
                      animate: { y: [0, -20, 0] },
                      transition: {
                        duration: 1,
                        delay: 0.6,
                        y: { duration: 3, ease: "easeInOut", repeat: 1 / 0 },
                      },
                      viewport: { once: !0 },
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
    var rh = t.i(58925);
    let rc = () => {
        let [t, e] = (0, r.useState)(!1);
        return (0, i.jsx)(i.Fragment, {
          children: (0, i.jsx)("section", {
            children: (0, i.jsx)("div", {
              className:
                "w-full container mx-auto px-6 md:pt-16 max-md:mt-10 pb-10",
              children: (0, i.jsxs)("div", {
                className:
                  "w-full flex max-md:flex-col max-md:items-center max-md:gap-8 max-md:text-center items-end justify-between",
                children: [
                  (0, i.jsxs)(rs.div, {
                    className: "space-y-6",
                    initial: { opacity: 0 },
                    whileInView: { opacity: 1 },
                    transition: { duration: 0.8 },
                    viewport: { once: !0 },
                    children: [
                      (0, i.jsxs)("div", {
                        className: "space-y-2",
                        children: [
                          (0, i.jsx)(rs.h1, {
                            className:
                              "text-2xl md:text-3xl lg:text-4xl tracking-wider",
                            initial: { opacity: 0 },
                            whileInView: { opacity: 1 },
                            transition: { duration: 0.6, delay: 0.2 },
                            viewport: { once: !0 },
                            children: "Token address:",
                          }),
                          (0, i.jsxs)(rs.div, {
                            className: "flex items-center gap-3",
                            initial: { opacity: 0 },
                            whileInView: { opacity: 1 },
                            transition: { duration: 0.6, delay: 0.3 },
                            viewport: { once: !0 },
                            children: [
                              (0, i.jsx)("h2", {
                                className:
                                  "text-sm md:text-xl lg:text-2xl lg:tracking-wider font-light",
                                children:
                                  "0xd1ea6cd05df518101bd6726c4e285568f5df4444",
                              }),
                              (0, i.jsx)(rh.CopyToClipboard, {
                                text: "0xd1ea6cd05df518101bd6726c4e285568f5df4444",
                                onCopy: () => {
                                  e(!0), setTimeout(() => e(!1), 1500);
                                },
                                children: (0, i.jsx)("button", {
                                  children: t
                                    ? "Copied"
                                    : (0, i.jsx)(rs.img, {
                                        whileHover: { scale: 1.05 },
                                        whileTap: { scale: 0.95 },
                                        transition: { duration: 0.3 },
                                        className:
                                          "w-full object-cover max-w-[20px]",
                                        src: "copy.png",
                                      }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, i.jsxs)(rs.div, {
                        className:
                          "flex items-center max-md:justify-center gap-3",
                        initial: { opacity: 0 },
                        whileInView: { opacity: 1 },
                        transition: { duration: 0.6, delay: 0.4 },
                        viewport: { once: !0 },
                        children: [
                          (0, i.jsx)(rs.a, {
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            transition: { duration: 0.3 },
                            href: "https://x.com/i/communities/2037538176374595679",
                            children: (0, i.jsx)("img", {
                              className: "w-full max-w-[50px] object-cover",
                              src: "x.png",
                            }),
                          }),
                          (0, i.jsx)(rs.a, {
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            transition: { duration: 0.3 },
                            href: "/",
                            children: (0, i.jsx)("img", {
                              className: "w-full max-w-[50px] object-cover",
                              src: "tele.png",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, i.jsx)(rs.h2, {
                    className:
                      "text-xl md:text-3xl lg:text-4xl xl:text-6xl tracking-wide",
                    initial: { opacity: 0 },
                    whileInView: { opacity: 1 },
                    transition: { duration: 0.8, delay: 0.5 },
                    viewport: { once: !0 },
                    children: "Copyright 2026",
                  }),
                ],
              }),
            }),
          }),
        });
      },
      rd = () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsxs)("section", {
            className:
              "mt-20 lg:mt-32 md:-space-y-28 lg:-space-y-40 xl:-space-y-48",
            children: [
              (0, i.jsx)(rs.h1, {
                className:
                  "text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-center text-[#FFB400] px-6 mb-16 md:mb-32 lg:mb-28",
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                transition: { duration: 1 },
                viewport: { once: !0 },
                children: "Tokenomics",
              }),
              (0, i.jsx)("div", {
                className: "w-full container px-6 mx-auto relative z-20",
                children: (0, i.jsxs)("div", {
                  className:
                    "w-full flex max-lg:flex-col justify-center items-center gap-8",
                  children: [
                    (0, i.jsxs)("div", {
                      className:
                        "w-full flex flex-col justify-center gap-8 items-center",
                      children: [
                        (0, i.jsxs)("div", {
                          className:
                            "flex max-lg:flex-col w-full items-center gap-5",
                          children: [
                            (0, i.jsx)(rp, {
                              h1: "Token Address:",
                              src: "orangeCopy.png",
                              h2: "0xd1ea6cd05df518101bd6726c4e285568f5df4444",
                            }),
                            (0, i.jsx)("div", {
                              className:
                                "lg:translate-y-[35%] w-full max-lg:flex max-lg:justify-center",
                              children: (0, i.jsx)(rp, {
                                h1: "Name:",
                                h2: "CZ Pixelify",
                              }),
                            }),
                          ],
                        }),
                        (0, i.jsxs)("div", {
                          className:
                            "flex max-lg:flex-col w-full items-center gap-5",
                          children: [
                            (0, i.jsx)(rp, { h1: "Symbol:", h2: "PIXELCZ" }),
                            (0, i.jsx)("div", {
                              className:
                                "lg:translate-y-[35%] w-full max-lg:flex max-lg:justify-center",
                              children: (0, i.jsx)(rp, {
                                h1: "LP:",
                                h2: "Burnt",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, i.jsx)(rs.img, {
                      className: "w-full object-cover max-w-[550px]",
                      src: "token.png",
                      initial: { opacity: 0 },
                      whileInView: { opacity: 1 },
                      animate: { y: [0, -20, 0] },
                      transition: {
                        duration: 1,
                        y: { duration: 3, ease: "easeInOut", repeat: 1 / 0 },
                      },
                      viewport: { once: !0 },
                    }),
                  ],
                }),
              }),
              (0, i.jsxs)("div", {
                className:
                  " w-full h-[200px] md:h-[300px] lg:h-[480px] bg-[#FFB400] relative z-10 skew-y-[7deg] flex flex-col justify-center items-center  lg:pt-16 text-center md:-space-y-5 lg:-space-y-8",
                children: [
                  (0, i.jsx)(rs.h1, {
                    className:
                      "text-[#D79800] text-5xl md:text-8xl xl:text-[140px] tracking-wide -skew-y-[7deg]",
                    initial: { opacity: 0 },
                    whileInView: { opacity: 1 },
                    transition: { duration: 0.8 },
                    viewport: { once: !0 },
                    children: "Supply",
                  }),
                  (0, i.jsx)(rs.h2, {
                    className:
                      "text-[#F68B0A] stSmall lg:stLarge tracking-wide text-4xl md:text-7xl lg:text-8xl xl:text-[140px] -skew-y-[7deg]",
                    initial: { opacity: 0 },
                    whileInView: { opacity: 1 },
                    transition: { duration: 1, delay: 0.3 },
                    viewport: { once: !0 },
                    children: "1,000,000,000",
                  }),
                ],
              }),
            ],
          }),
        }),
      rp = (t) => {
        let { h1: e, src: n, h2: s } = t,
          [a, o] = (0, r.useState)(!1);
        return (0, i.jsxs)(rs.div, {
          className:
            "p-5 w-full bg-white max-w-[350px] border-[8px] border-[#FFB22B] space-y-3 skew-y-[3deg] skew-x-[-3deg] text-[#F58B0A] text-wrap",
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          transition: { duration: 0.8 },
          viewport: { once: !0 },
          children: [
            (0, i.jsxs)("div", {
              className:
                "flex justify-between items-center skew-y-[-3deg] skew-x-[3deg]",
              children: [
                (0, i.jsx)("h1", {
                  className: "font-light text-2xl lg:text-2xl",
                  children: e,
                }),
                (0, i.jsx)(rh.CopyToClipboard, {
                  text: "0xd1ea6cd05df518101bd6726c4e285568f5df4444",
                  onCopy: () => {
                    o(!0), setTimeout(() => o(!1), 1500);
                  },
                  children: (0, i.jsx)("button", {
                    children: a
                      ? "Copied"
                      : (0, i.jsx)(rs.img, {
                          whileHover: { scale: 1.05 },
                          whileTap: { scale: 0.95 },
                          transition: { duration: 0.3 },
                          className: "w-full max-w-[25px] object-cover",
                          src: n,
                        }),
                  }),
                }),
              ],
            }),
            (0, i.jsx)("h2", {
              className:
                "skew-y-[-3deg] skew-x-[3deg] break-all text-wrap overflow-wrap-anywhere tracking-wide text-3xl lg:text-3xl xl:text-4xl",
              children: s,
            }),
          ],
        });
      };
    function rm() {
      return (0, i.jsxs)("main", {
        className: "".concat(
          s.variable,
          " font-londrinaSolid overflow-hidden w-full"
        ),
        children: [
          (0, i.jsx)(rr, {}),
          (0, i.jsx)(ro, {}),
          (0, i.jsx)(rd, {}),
          (0, i.jsx)(rl, {}),
          (0, i.jsx)(ru, {}),
          (0, i.jsx)(rc, {}),
        ],
      });
    }
  },
  21899,
  (t, e, i) => {
    (window.__NEXT_P = window.__NEXT_P || []).push(["/", () => t.r(10477)]),
      e.hot &&
        e.hot.dispose(function () {
          window.__NEXT_P.push(["/"]);
        });
  },
]);
