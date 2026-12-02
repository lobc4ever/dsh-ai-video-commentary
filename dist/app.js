(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = Symbol.for("react.element");
      var n = Symbol.for("react.portal");
      var p = Symbol.for("react.fragment");
      var q = Symbol.for("react.strict_mode");
      var r = Symbol.for("react.profiler");
      var t = Symbol.for("react.provider");
      var u = Symbol.for("react.context");
      var v = Symbol.for("react.forward_ref");
      var w = Symbol.for("react.suspense");
      var x = Symbol.for("react.memo");
      var y = Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h(r)) A = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = Symbol.for("react.element");
      var wa = Symbol.for("react.portal");
      var ya = Symbol.for("react.fragment");
      var za = Symbol.for("react.strict_mode");
      var Aa = Symbol.for("react.profiler");
      var Ba = Symbol.for("react.provider");
      var Ca = Symbol.for("react.context");
      var Da = Symbol.for("react.forward_ref");
      var Ea = Symbol.for("react.suspense");
      var Fa = Symbol.for("react.suspense_list");
      var Ga = Symbol.for("react.memo");
      var Ha = Symbol.for("react.lazy");
      Symbol.for("react.scope");
      Symbol.for("react.debug_trace_mode");
      var Ia = Symbol.for("react.offscreen");
      Symbol.for("react.legacy_hidden");
      Symbol.for("react.cache");
      Symbol.for("react.tracing_marker");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok2 = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok2.transition, d = C;
        try {
          if (ok2.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok2.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok2.transition;
        try {
          ok2.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok2.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok2.transition;
          ok2.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok2.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok2.transition, c = C;
          try {
            ok2.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok2.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // web/src/main.jsx
  var import_react = __toESM(require_react(), 1);
  var import_client = __toESM(require_client(), 1);
  var API = "/api/ai-video";
  var VOICES = [
    { id: "zh-CN-XiaoxiaoNeural", name: "\u6653\u6653 \xB7 \u5973\u58F0\u81EA\u7136" },
    { id: "zh-CN-YunxiNeural", name: "\u4E91\u5E0C \xB7 \u7537\u58F0\u5E74\u8F7B" },
    { id: "zh-CN-YunjianNeural", name: "\u4E91\u5065 \xB7 \u7537\u58F0\u6D51\u539A" },
    { id: "zh-CN-XiaoyiNeural", name: "\u6653\u4F0A \xB7 \u5973\u58F0\u6D3B\u6CFC" },
    { id: "zh-CN-YunyangNeural", name: "\u4E91\u626C \xB7 \u7537\u58F0\u65B0\u95FB" },
    { id: "zh-CN-YunxiaNeural", name: "\u4E91\u590F \xB7 \u7537\u58F0\u5C11\u5E74" },
    { id: "zh-CN-XiaoxuanNeural", name: "\u6653\u8431 \xB7 \u5973\u58F0\u6E29\u67D4" },
    { id: "zh-CN-YunfengNeural", name: "\u4E91\u67AB \xB7 \u7537\u58F0\u78C1\u6027" },
    { id: "zh-HK-HiuGaaiNeural", name: "\u66C9\u4F73 \xB7 \u7CA4\u8BED\u5973\u58F0" },
    { id: "zh-TW-HsiaoChenNeural", name: "\u66C9\u81FB \xB7 \u53F0\u6E7E\u5973\u58F0" },
    { id: "zh-CN-XiaochenNeural", name: "\u6653\u8FB0 \xB7 \u5973\u58F0\u77E5\u6027" },
    { id: "zh-CN-YunzeNeural", name: "\u4E91\u6CFD \xB7 \u7537\u58F0\u6C89\u7A33" }
  ];
  var SOURCE_LANGS = [
    ["zh", "\u4E2D\u6587"],
    ["yue", "\u7CA4\u8BED"],
    ["en", "\u82F1\u8BED"],
    ["jp", "\u65E5\u8BED"],
    ["kor", "\u97E9\u8BED"],
    ["fra", "\u6CD5\u8BED"],
    ["de", "\u5FB7\u8BED"],
    ["spa", "\u897F\u73ED\u7259\u8BED"],
    ["ru", "\u4FC4\u8BED"],
    ["it", "\u610F\u5927\u5229\u8BED"],
    ["th", "\u6CF0\u8BED"],
    ["vie", "\u8D8A\u5357\u8BED"],
    ["fil", "\u83F2\u5F8B\u5BBE\u8BED"],
    ["hi", "\u5370\u5730\u8BED"],
    ["nl", "\u8377\u5170\u8BED"],
    ["uk", "\u4E4C\u514B\u5170\u8BED"],
    ["tr", "\u571F\u8033\u5176\u8BED"],
    ["id", "\u5370\u5C3C\u8BED"],
    ["ar", "\u963F\u62C9\u4F2F\u8BED"],
    ["sr", "\u585E\u5C14\u7EF4\u4E9A\u8BED"],
    ["ms", "\u9A6C\u6765\u8BED"],
    ["pt", "\u8461\u8404\u7259\u8BED"]
  ];
  var OUTPUT_LANGS = SOURCE_LANGS.slice(0, 12);
  var GENRES = [
    ["drama", "\u90FD\u5E02/\u60C5\u611F", "\u5A5A\u59FB\u3001\u8D22\u4EA7\u3001\u4EB2\u621A\u7B97\u8BA1\uFF1B\u7528\u300C\u623F\u5B50/\u5B58\u6B3E/\u534F\u8BAE/\u79BB\u5A5A\u300D\u8FD9\u7C7B\u90FD\u5E02\u9053\u5177\uFF0C\u60C5\u7EEA\u843D\u5728\u8138\u9762\u4E0E\u5229\u76CA\u4E0A\u3002"],
    ["period", "\u5E74\u4EE3/\u5BB6\u5EAD", "\u4E03\u516B\u5341\u5E74\u4EE3\u7684\u5382\u533A\u3001\u4F9B\u9500\u793E\u3001\u5DE5\u5206\u3001\u7CAE\u7968\uFF1B\u4E0D\u8981\u51FA\u73B0\u624B\u673A\u3001\u5FAE\u4FE1\u3001\u5916\u5356\u8FD9\u7C7B\u73B0\u4EE3\u8BCD\u3002"],
    ["ancient", "\u53E4\u88C5/\u5B85\u6597", "\u4FAF\u5E9C\u3001\u5AE1\u5EB6\u3001\u9000\u5A5A\u3001\u8BF0\u547D\u3001\u5B97\u65CF\uFF1B\u63AA\u8F9E\u534A\u6587\u534A\u767D\uFF0C\u4E0D\u7528\u73B0\u4EE3\u53E3\u8BED\u6897\u3002"],
    ["suspense", "\u60AC\u7591/\u72AF\u7F6A", "\u7EBF\u7D22\u3001\u8BC1\u636E\u3001\u52A8\u673A\u3001\u8BEF\u5BFC\uFF1B\u6BCF\u6BB5\u7559\u4E00\u4E2A\u7591\u70B9\uFF0C\u522B\u63D0\u524D\u70B9\u7834\u771F\u51F6\u3002"],
    ["action", "\u52A8\u4F5C/\u5192\u9669", "\u76EE\u6807\u3001\u5371\u9669\u5347\u7EA7\u3001\u6B63\u9762\u5BF9\u6297\u3001\u5173\u952E\u6289\u62E9\uFF1B\u52A8\u8BCD\u5BC6\u5EA6\u9AD8\uFF0C\u5C11\u94FA\u57AB\u5FC3\u7406\u3002"],
    ["comedy", "\u559C\u5267/\u8F7B\u677E", "\u8BEF\u4F1A\u3001\u8EAB\u4EFD\u53CD\u5DEE\u3001\u8FDE\u7EED\u7FFB\u8F66\uFF1B\u7B11\u70B9\u540E\u9762\u5FC5\u987B\u63A5\u5267\u60C5\u63A8\u8FDB\u3002"],
    ["scifi", "\u79D1\u5E7B/\u7384\u5E7B", "\u5148\u628A\u8BBE\u5B9A\u89C4\u5219\u8BF4\u6E05\uFF08\u80FD\u529B/\u4EE3\u4EF7/\u9650\u5236\uFF09\uFF0C\u518D\u5199\u89C4\u5219\u88AB\u6253\u7834\u7684\u540E\u679C\u3002"],
    ["rural", "\u519C\u6751/\u9006\u88AD", "\u5730\u3001\u623F\u3001\u5F69\u793C\u3001\u5144\u5F1F\u5206\u5BB6\u3001\u6751\u91CC\u53E3\u820C\uFF1B\u8BED\u6C14\u76F4\u767D\uFF0C\u5C11\u4E66\u9762\u8BCD\u3002"]
  ];
  var WRITING_STYLES = [
    ["drama_viral", "\u77ED\u5267\u7206\u6B3E\u89E3\u8BF4(\u589E\u5F3A)", "\u63D2\u4EF6\u589E\u5F3A\u6863\uFF1A\u5012\u53D9\u94A9\u5B50 \u2192 \u89C4\u5219\u4EA4\u4EE3 \u2192 \u88AB\u538B\u8FEB\u53F2 \u2192 \u771F\u76F8\u63ED\u9732 \u2192 \u53CD\u6740\u5E03\u5C40 \u2192 \u723D\u70B9\u5151\u73B0\uFF0C\u6309\u6296\u97F3 2\u20133 \u5206\u949F\u9AD8\u5B8C\u64AD\u6807\u5B9A\u3002"],
    ["short", "\u77ED\u5267\u89E3\u8BF4\u5F0F", "\u63D0\u70BC\u5168\u7247\u9AD8\u5149\u505A\u5F00\u7BC7\u94A9\u5B50\uFF0C\u518D\u4EE5\u5FEB\u8282\u594F\u7EBF\u6027\u53D9\u4E8B\u94FA\u9648\u5267\u60C5\u5E76\u5F15\u7206\u6838\u5FC3\u53CD\u8F6C\uFF0C\u7ED3\u6784\u7D27\u51D1\u3001\u60AC\u5FF5\u4E1B\u751F\u3002"],
    ["movie", "\u5F71\u89C6\u89E3\u8BF4\u5F0F", "\u4EE5\u7535\u5F71\u5316\u65C1\u767D\u8BB2\u6E05\u4EBA\u7269\u3001\u52A8\u673A\u4E0E\u4E3B\u7EBF\uFF0C\u4FE1\u606F\u5BC6\u5EA6\u9AD8\uFF0C\u5F3A\u8C03\u540D\u573A\u9762\u4E0E\u4E3B\u9898\u3002"],
    ["narrative", "\u53D9\u4E8B\u89E3\u8BF4\u5F0F", "\u6309\u65F6\u95F4\u987A\u5E8F\u5B8C\u6574\u8BB2\u6545\u4E8B\uFF0C\u8D77\u627F\u8F6C\u5408\u6E05\u695A\uFF0C\u9002\u5408\u957F\u5267\u4E0E\u8FDE\u7EED\u8FFD\u66F4\u3002"],
    ["creative", "\u521B\u610F\u89E3\u8BF4\u5F0F", "\u7528\u6BD4\u55BB\u3001\u8BBE\u95EE\u3001\u53CD\u5DEE\u7B49\u521B\u610F\u624B\u6CD5\u91CD\u6784\u5267\u60C5\uFF0C\u8BED\u8A00\u6709\u8BB0\u5FC6\u70B9\u3002"],
    ["meme_narrative", "\u6897\u53D9\u4E8B\u89E3\u8BF4\u5F0F", "\u7F51\u611F\u6897\u53D9\u4E8B\uFF0C\u5F39\u5E55\u65E2\u89C6\u611F\uFF0C\u9002\u5408\u72D7\u8840\u3001\u6C99\u96D5\u3001\u5F3A\u53CD\u8F6C\u77ED\u5267\u3002"],
    ["topic_introduction", "\u8BDD\u9898\u5F15\u5165\u5F0F", "\u5148\u629B\u51FA\u4E00\u4E2A\u8BDD\u9898\u6216\u95EE\u9898\uFF0C\u518D\u7528\u5267\u60C5\u4F5C\u4E3A\u8BBA\u636E\u5C55\u5F00\uFF0C\u7ED3\u5C3E\u56DE\u6263\u8BDD\u9898\u3002"],
    ["role_perspective", "\u89D2\u8272\u89C6\u89D2\u5F0F", "\u4EE5\u5267\u4E2D\u67D0\u4E2A\u89D2\u8272\u7684\u7B2C\u4E00\u89C6\u89D2\u8BB2\u8FF0\uFF0C\u4EE3\u5165\u611F\u5F3A\u3002"],
    ["time_line_disorder", "\u65F6\u95F4\u7EBF\u6253\u4E71\u5F0F", "\u5012\u53D9/\u63D2\u53D9\u6253\u4E71\u65F6\u95F4\u7EBF\uFF0C\u5148\u7ED9\u7ED3\u679C\u518D\u56DE\u6EAF\u539F\u56E0\uFF0C\u5236\u9020\u60AC\u5FF5\u3002"]
  ];
  var STYLE_TAG = {
    drama_viral: "\u77ED\u5267",
    shortdrama_v2: "\u77ED\u5267",
    shortdrama_v1: "\u77ED\u5267",
    movie_fast: "\u5F71\u89C6",
    movie_deep: "\u5F71\u89C6",
    doc_nature: "\u7EAA\u5F55\u7247",
    knowledge: "\u79D1\u666E",
    suspense: "\u60AC\u7591",
    emotion: "\u60C5\u611F",
    humor: "\u5E7D\u9ED8",
    commentary: "\u8BC4\u8BBA",
    story: "\u6545\u4E8B",
    ad_short: "\u5E26\u8D27"
  };
  var COPY_STYLES = [
    "\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5",
    "\u8F7B\u677E\u53E3\u8BED\u5316",
    "\u7B80\u6D01\u76F4\u63A5",
    "\u5E7D\u9ED8\u8BD9\u8C10",
    "\u5938\u5F20\u620F\u5267",
    "\u4E25\u8083\u53D9\u4E8B",
    "\u6545\u4E8B\u5316\u53D9\u8FF0",
    "\u611F\u6027\u6292\u60C5",
    "\u51B7\u9759\u7406\u667A",
    "\u8BBD\u523A\u6279\u5224",
    "\u60AC\u7591\u795E\u79D8",
    "\u4E13\u4E1A\u5206\u6790",
    "\u5BCC\u6709\u753B\u9762\u611F"
  ];
  var VIDEO_DURATIONS = [
    ["auto", "\u81EA\u52A8\u65F6\u957F"],
    ["75_90", "15~20\u79D2\uFF0862~83\u5B57\uFF09"],
    ["150_200", "30~40\u79D2\uFF08124~166\u5B57\uFF09"],
    ["300_400", "60~90\u79D2\uFF08248~373\u5B57\uFF09"],
    ["600_800", "120~150\u79D2\uFF08497~621\u5B57\uFF09"],
    ["950_1500", "200~300\u79D2\uFF08828~1242\u5B57\uFF09"],
    ["220_300", "220~300\u79D2\uFF08911~1242\u5B57\uFF09"],
    ["1800_2200", "300~400\u79D2\uFF081242~1656\u5B57\uFF09"],
    ["4000_5000", "10\u5206\u949F\u4EE5\u4E0A\uFF082484\u5B57\u8D77\uFF09"]
  ];
  var TITLE_FORMULAS = ["\u81EA\u52A8", "\u4E09\u6BB5\u5F0F\u51B2\u7A81\u6807\u9898", "\u5408\u96C6\u89E3\u8BF4\u5F0F\u6807\u9898", "\u9AD8\u6982\u5FF5\u94A9\u5B50\u6807\u9898", "\u7075\u9B42\u62F7\u95EE\u5F0F\u6807\u9898", "\u8EAB\u4EFD/\u52A8\u673A\u53CD\u8F6C\u6807\u9898", "\u60C5\u611F/\u547D\u8FD0\u5BF9\u6BD4\u6807\u9898"];
  var TITLE_WORD_COUNTS = ["5-10", "10-15", "15-20", "20-25", "25-30", "30-35"];
  var TEXT_MODEL_TIERS = [
    ["fast-model-flash", "\u6027\u80FD\u6781\u901F\uFF08600\u5B57/\u70B9\uFF09"],
    ["high-model-plus", "\u5168\u80FD\u65D7\u8230\uFF08300\u5B57/\u70B9\uFF09"],
    ["high-model-pro", "\u6DF1\u5EA6\u63A8\u7406\uFF08150\u5B57/\u70B9\uFF09"],
    ["high-model-vip", "\u65D7\u8230\u63A8\u7406\uFF08100\u5B57/\u70B9\uFF09"]
  ];
  var TEXT_MODEL_UNIT = {
    "fast-model-flash": 600,
    "high-model-plus": 300,
    "high-model-pro": 150,
    "high-model-vip": 100
  };
  var QUALITY = {
    normal: {
      label: "\u5E38\u89C4",
      ppm: 3,
      whisper: "small",
      desc: "\u9002\u5408\u666E\u901A\u7D20\u6750\u7D22\u5F15\uFF0C\u6548\u679C\u548C\u6210\u672C\u66F4\u5747\u8861\uFF08\u6BCF\u5206\u949F \u6D88\u8017 3 \u70B9\uFF09"
    },
    high: {
      label: "\u7CBE\u7EC6",
      ppm: 8,
      whisper: "medium",
      desc: "\u8F6C\u5199\u66F4\u51C6\uFF0C\u957F\u53E5\u4E0E\u53E3\u8BED\u8BC6\u522B\u66F4\u7A33\uFF08\u6BCF\u5206\u949F \u6D88\u8017 8 \u70B9\uFF09"
    },
    ultra: {
      label: "\u6781\u81F4",
      ppm: 20,
      whisper: "large-v3",
      desc: "\u590D\u6742\u5BF9\u767D/\u591A\u8BED\u79CD/\u5F3A\u566A\u58F0\u573A\u666F\uFF08\u6BCF\u5206\u949F \u6D88\u8017 20 \u70B9\uFF0CCPU \u5F88\u6162\uFF09"
    }
  };
  var SUBTITLE_MODES = [["auto", "\u81EA\u52A8\u8BC6\u522B\u5B57\u5E55"], ["none", "\u65E0\u5B57\u5E55"], ["existing", "\u539F\u7247\u5B57\u5E55"]];
  var SUBTITLE_MODE_LABEL = { auto: "\u81EA\u52A8\u8BC6\u522B\u5B57\u5E55", none: "\u65E0\u5B57\u5E55", existing: "\u539F\u7247\u5B57\u5E55" };
  var FONTS = [["Microsoft YaHei", "\u5FAE\u8F6F\u96C5\u9ED1"], ["Source Han Sans SC", "\u601D\u6E90\u9ED1\u4F53"], ["SimHei", "\u9ED1\u4F53"], ["SimSun", "\u5B8B\u4F53"]];
  var SUB_SIZES = [["small", "\u5C0F", 0.056], ["medium", "\u4E2D", 0.072], ["large", "\u5927", 0.088]];
  var SUB_COLORS = [["#FFFFFF", "\u767D"], ["#FFD75E", "\u9EC4"], ["#5BE1E6", "\u9752"], ["#FF8FB1", "\u7C89"]];
  var OUTLINE_COLORS = [["#000000", "\u9ED1"], ["#FFFFFF", "\u767D"], ["#6B7280", "\u7070"]];
  var SUB_POSITIONS = [["bottom", "\u5E95\u90E8"], ["middle", "\u4E2D\u90E8"], ["top", "\u9876\u90E8"], ["mask", "\u8DDF\u968F\u539F\u5B57\u5E55\u533A\uFF08\u6253\u7801\uFF09"]];
  var MASK_MODES = [["blur", "\u6A21\u7CCA"], ["mosaic", "\u9A6C\u8D5B\u514B"]];
  var MASK_REGIONS = [["auto", "\u539F\u5B57\u5E55\u533A\uFF08\u63A8\u8350\uFF0C\u81EA\u52A8\uFF09"], ["lower", "\u4E0B\u65B9\u533A\u57DF"], ["custom", "\u81EA\u5B9A\u4E49"]];
  var MASK_REGION_PRESETS = {
    auto: { top: 0.655, height: 0.09 },
    lower: { top: 0.72, height: 0.1 }
  };
  var MASK_TOP_RANGE = [0.3, 0.9];
  var MASK_HEIGHT_RANGE = [0.06, 0.35];
  var MASK_HINT_STYLE = { fontSize: 11.5, lineHeight: 1.6, color: "var(--muted)" };
  var BGM_MODES = [["none", "\u65E0"], ["builtin", "\u5185\u7F6E\u94FA\u5E95"], ["file", "\u672C\u5730\u6587\u4EF6"]];
  var BGM_PRESETS = [["tension", "\u7D27\u5F20"], ["warm", "\u6E29\u6696"], ["pulse", "\u5F8B\u52A8"]];
  var UI_BUILD = false ? "dev" : "2026-12-02T17:33:22.665Z";
  var copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok2 = document.execCommand("copy");
      document.body.removeChild(area);
      return ok2;
    } catch {
      return false;
    }
  };
  var hardReload = async () => {
    const stamp = Date.now();
    try {
      await Promise.all([
        fetch(`/api/ai-video/app/app.js?ts=${stamp}`, { cache: "reload" }),
        fetch(`/api/ai-video/app/styles.css?ts=${stamp}`, { cache: "reload" })
      ]);
    } catch {
    }
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(stamp));
    window.location.replace(url.toString());
  };
  var BGM_LABEL = { tension: "\u7D27\u5F20", warm: "\u6E29\u6696", pulse: "\u5F8B\u52A8" };
  var TASK_CONFIG = {
    genre: "drama",
    voice: "zh-CN-YunxiNeural",
    rate: "+10%",
    volume: "+25%",
    writingStyle: "drama_viral",
    videoDuration: "220_300",
    aspect: "9:16",
    resolution: "1080P",
    fps: 25,
    narrationMode: "insert",
    sourceMode: "auto",
    matchSourceLoudness: true,
    bgmMode: "none",
    bgmPreset: "tension"
  };
  var ASPECTS = [["16:9", "\u6A2A\u5C4F 16:9"], ["9:16", "\u7AD6\u5C4F 9:16"], ["1:1", "\u65B9\u5F62 1:1"], ["4:3", "\u6A2A\u5C4F 4:3"]];
  var RESOLUTIONS = [["1080P", "1080P"], ["720P", "720P"]];
  var FPS = [["25", "25fps"], ["30", "30fps"]];
  var RATES = [["-20%", "-20%"], ["-10%", "-10%"], ["+0%", "+0%"], ["+10%", "+10%"], ["+20%", "+20%"], ["+30%", "+30%"]];
  var VOLUMES = [["-50%", "-50%"], ["-25%", "-25%"], ["+0%", "+0%"], ["+25%", "+25%"], ["+50%", "+50%"]];
  var PITCHES = [["-20Hz", "-20Hz"], ["-10Hz", "-10Hz"], ["+0Hz", "+0Hz"], ["+10Hz", "+10Hz"], ["+20Hz", "+20Hz"]];
  var TEMPLATES = [
    {
      id: "none",
      name: "\u8BF7\u9009\u62E9\u6A21\u677F",
      desc: "\u4E0D\u5957\u7528\u6A21\u677F",
      subtitle: null,
      bgm: null
    },
    {
      id: "shortdrama",
      name: "\u77ED\u5267\u7206\u6B3E",
      desc: "\u91D1\u8272\u5927\u5B57\u5E55 \xB7 \u7D27\u5F20\u94FA\u5E95",
      subtitle: { color: "#FFD75E", size: "large", outline: 4, position: "bottom", maxChars: 14, ratio: 0.072 },
      bgm: { bgmMode: "builtin", bgmPreset: "tension", bgmVolume: 1, bgmDuck: true }
    },
    {
      id: "movie",
      name: "\u5F71\u89C6\u5927\u7247",
      desc: "\u767D\u8272\u5927\u5B57\u5E55 \xB7 \u6E29\u6696\u94FA\u5E95",
      subtitle: { color: "#FFFFFF", size: "large", outline: 3, position: "bottom", maxChars: 16, ratio: 0.072 },
      bgm: { bgmMode: "builtin", bgmPreset: "warm", bgmVolume: 1, bgmDuck: true }
    },
    {
      id: "doc",
      name: "\u7EAA\u5F55\u7247",
      desc: "\u9752\u8272\u5B57\u5E55 \xB7 \u5B89\u9759\u94FA\u5E95",
      subtitle: { color: "#5BE1E6", size: "medium", outline: 2, position: "bottom", maxChars: 20 },
      bgm: { bgmMode: "builtin", bgmPreset: "warm", bgmVolume: 1, bgmDuck: true }
    },
    {
      id: "knowledge",
      name: "\u79D1\u666E\u89E3\u8BF4",
      desc: "\u767D\u5B57\u9ED1\u8FB9 \xB7 \u5F8B\u52A8\u94FA\u5E95",
      subtitle: { color: "#FFFFFF", size: "medium", outline: 4, position: "bottom", maxChars: 18 },
      bgm: { bgmMode: "builtin", bgmPreset: "pulse", bgmVolume: 1, bgmDuck: true }
    }
  ];
  var DEFAULT_CONFIG = {
    title: "",
    tags: ["\u77ED\u5267", "\u8F7B\u677E\u53E3\u8BED\u5316"],
    sourceMode: "auto",
    customScript: "",
    narrationMode: "insert",
    genre: "drama",
    writingStyle: "drama_viral",
    copyStyle: "\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5",
    hotOpening: true,
    autoRoleNames: false,
    titleMode: "auto",
    titleChars: "20-25",
    titleText: "",
    contentGuide: "",
    factOverrides: "",
    timelineMode: "normal",
    videoDuration: "auto",
    videoBackground: "",
    videoSerialInfo: "",
    referenceText: "",
    titleCreationFormula: "\u81EA\u52A8",
    titleWordCount: "",
    textModelId: "fast-model-flash",
    addOriginalDensity: "auto",
    narrateFragmentMaterialCount: 1,
    highMatchMode: false,
    enableMaterialTrimLimit: false,
    materialTrimHeadSec: 0,
    materialTrimTailSec: 0,
    sourceLang: "zh",
    outputLang: "zh",
    subtitleMode: "auto",
    trimIntroOutro: false,
    indexQuality: "high",
    model: "deepseek-account/deepseek-flash",
    highQuality: false,
    safetyReview: false,
    projectCount: 1,
    aspect: "9:16",
    resolution: "1080P",
    fps: 25,
    template: "none",
    exportDir: "",
    outroPath: "",
    outroEnabled: true,
    targetChars: 0,
    whisperModel: "auto",
    voice: "zh-CN-YunxiNeural",
    rate: "+10%",
    pitch: "+0Hz",
    volume: "+25%",
    narrationVolume: 1,
    matchSourceLoudness: true,
    subtitle: {
      burn: true,
      font: "Microsoft YaHei",
      size: "medium",
      color: "#FFD75E",
      outline: 3,
      outlineColor: "#000000",
      position: "mask",
      maxChars: 9,
      bilingual: false,
      maskOriginal: true,
      maskMode: "blur",
      maskRegion: "auto",
      maskTop: 0.655,
      maskHeight: 0.09,
      maskInsetX: 0.06
    },
    bgmMode: "builtin",
    bgmPreset: "tension",
    bgm: "",
    bgmVolume: 1,
    bgmFadeIn: 0.8,
    bgmFadeOut: 1.2,
    bgmDuck: true,
    bgmSkipHook: true,
    openByRelationLines: 0
  };
  var REVIEW_STATUS = { pending: "\u7B49\u5F85", running: "\u6267\u884C\u4E2D", done: "\u5DF2\u5B8C\u6210", failed: "\u5931\u8D25" };
  var PIPE_PHASES = {
    starting: { label: "\u542F\u52A8\u7BA1\u7EBF", step: 1 },
    probe: { label: "\u63A2\u6D4B\u7D20\u6750", step: 1 },
    asr: { label: "\u8BED\u97F3\u8BC6\u522B", step: 1 },
    script: { label: "\u5199\u89E3\u8BF4\u811A\u672C", step: 6 },
    tts: { label: "\u914D\u97F3\u5408\u6210", step: 6 },
    match: { label: "\u5339\u914D\u753B\u9762", step: 4 },
    render: { label: "\u6E32\u67D3\u6210\u7247", step: 4 },
    export: { label: "\u5BFC\u51FA", step: 4 },
    done: { label: "\u5B8C\u6210", step: 6 },
    plan: { label: "\u811A\u672C\u5DF2\u51FA\uFF08\u5F85\u6E32\uFF09", step: 6 }
  };
  var TABS = [
    ["review", "\u5DE5\u4F5C\u6D41"],
    ["recut", "\u539F\u7247\u6DF7\u526A"],
    ["basic", "\u57FA\u672C"],
    ["voice", "\u914D\u97F3"],
    ["subtitle", "\u5B57\u5E55"],
    ["bgm", "\u80CC\u666F\u97F3\u4E50"],
    ["script", "\u811A\u672C"],
    ["materials", "\u7D20\u6750"],
    ["tasks", "\u4EFB\u52A1"]
  ];
  var RUN_PHASES = /* @__PURE__ */ new Set(["starting", "running", "probe", "asr", "script", "tts", "match", "render", "export"]);
  var CUSTOM_TEMPLATES_KEY = "aiv.customTemplates.v1";
  async function api(path, options = {}) {
    let response;
    const { timeoutMs = 3e4, ...rest } = options;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), Math.max(1e3, timeoutMs));
    try {
      response = await fetch(API + path, {
        headers: { "content-type": "application/json" },
        signal: ctrl.signal,
        ...rest
      });
    } catch (error) {
      if (error?.name === "AbortError") {
        throw new Error(`\u8BF7\u6C42\u8D85\u65F6\uFF08${Math.round(timeoutMs / 1e3)}s\uFF09\uFF1B\u540E\u53F0\u53EF\u80FD\u8FD8\u5728\u8DD1\uFF0C\u5237\u65B0\u4E00\u4E0B\u770B\u6700\u65B0\u72B6\u6001`);
      }
      throw new Error("\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6 Host\uFF08" + (error?.message || "network") + "\uFF09");
    } finally {
      clearTimeout(timer);
    }
    const text = await response.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }
    if (!response.ok) {
      const detail = data && data.error ? data.error : typeof data.raw === "string" && data.raw.length < 160 ? data.raw : "";
      throw new Error(`HTTP ${response.status}${detail ? " \xB7 " + detail : ""}`);
    }
    return data;
  }
  async function apiSoft(path, options, fallback) {
    try {
      return await api(path, options);
    } catch {
      return fallback;
    }
  }
  async function fetchJson(path) {
    const response = await fetch(API + path);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    return JSON.parse(text);
  }
  var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  var countChars = (text) => Array.from(String(text == null ? "" : text)).length;
  var fmtDuration = (seconds, padded = false) => {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const hours = Math.floor(total / 3600);
    const mins = Math.floor(total % 3600 / 60);
    const secs = total % 60;
    if (padded || hours > 0) {
      return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };
  var fmtSpoken = (seconds) => {
    const total = Math.max(0, Math.round(Number(seconds) || 0));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    if (!mins) return `${secs} \u79D2`;
    return `${mins} \u5206 ${String(secs).padStart(2, "0")} \u79D2`;
  };
  var fmtSize = (bytes) => {
    const value = Number(bytes) || 0;
    if (!value) return "\u2014";
    if (value > 1024 * 1024 * 1024) return `${(value / 1024 / 1024 / 1024).toFixed(2)} GB`;
    return `${(value / 1024 / 1024).toFixed(1)} MB`;
  };
  var maskBand = (subtitle) => {
    const sub = subtitle || {};
    const requested = sub.maskRegion === "custom" || MASK_REGION_PRESETS[sub.maskRegion] ? sub.maskRegion : "auto";
    const insetX = clamp(Number(sub.maskInsetX) || 0.06, 0, 0.2);
    if (requested === "custom") {
      return {
        region: "custom",
        top: clamp(Number(sub.maskTop) || 0.6, MASK_TOP_RANGE[0], MASK_TOP_RANGE[1]),
        height: clamp(Number(sub.maskHeight) || 0.22, MASK_HEIGHT_RANGE[0], MASK_HEIGHT_RANGE[1]),
        insetX
      };
    }
    return { region: requested, ...MASK_REGION_PRESETS[requested], insetX };
  };
  var maskRangeText = (subtitle) => {
    const band = maskBand(subtitle);
    return `\u753B\u9762\u9AD8\u5EA6 ${Math.round(band.top * 100)}%\u2013${Math.round((band.top + band.height) * 100)}%`;
  };
  var maskRegionHint = (subtitle) => {
    const sub = subtitle || {};
    if (sub.maskRegion === "lower") return "\u5B57\u5E55\u884C\u504F\u4E0B\u65F6\u4F7F\u7528\uFF1A\u7EA6\u753B\u9762\u9AD8\u5EA6 72%\u201382%\uFF0C\u5DE6\u53F3\u81F3\u5C11\u7559\u767D 3%";
    if (sub.maskRegion === "custom") return `\u624B\u52A8\u6307\u5B9A ${maskRangeText(sub)}\uFF1B\u4ECD\u4F1A\u81EA\u52A8\u6536\u7D27\u5230\u5B57\u5E55\u884C\u3001\u5DE6\u53F3\u81F3\u5C11\u7559\u767D 3%`;
    return "\u81EA\u52A8\u68C0\u6D4B\u539F\u5B57\u5E55\u7684\u7D27\u8303\u56F4\uFF0C\u53EA\u6A21\u7CCA\u5B57\u5E55\u884C\u672C\u8EAB\uFF08\u4E0D\u7CCA\u5927\u8272\u5757\uFF09\uFF0C\u5DE6\u53F3\u81F3\u5C11\u7559\u767D 3%\uFF1B\u672A\u68C0\u6D4B\u5230\u5B57\u5E55\u7684\u7247\u6BB5\u4E0D\u6253\u7801";
  };
  var thumbUrl = (path, t = 0.5) => `${API}/thumb?path=${encodeURIComponent(path || "")}&t=${t}`;
  var mediaUrl = (url) => !url ? "" : url.startsWith("http") || url.startsWith("/") ? url : `${API}/media?path=${encodeURIComponent(url)}`;
  var artifactUrl = (id, path) => `${API}/projects/${encodeURIComponent(id)}/artifact/${String(path).split("/").map(encodeURIComponent).join("/")}`;
  function BgmLibrary({ value, onPick }) {
    const [items, setItems] = (0, import_react.useState)([]);
    const [dirs, setDirs] = (0, import_react.useState)([]);
    const [loading, setLoading] = (0, import_react.useState)(true);
    const [error, setError] = (0, import_react.useState)("");
    const [keyword, setKeyword] = (0, import_react.useState)("");
    const [playing, setPlaying] = (0, import_react.useState)("");
    (0, import_react.useEffect)(() => {
      let alive = true;
      const apply = (data) => {
        if (!alive) return;
        setItems(Array.isArray(data?.items) ? data.items : []);
        setDirs(Array.isArray(data?.dirs) ? data.dirs : []);
        setError("");
      };
      api("/bgm/library").then(apply).catch(
        () => fetch(`${API}/app/bgm-library.json`).then((response) => response.ok ? response.json() : Promise.reject(new Error("\u66F2\u5E93\u7D22\u5F15\u4E0D\u53EF\u7528"))).then(apply)
      ).catch((err) => {
        if (alive) setError(err?.message || String(err));
      }).finally(() => {
        if (alive) setLoading(false);
      });
      return () => {
        alive = false;
      };
    }, []);
    const list = (0, import_react.useMemo)(() => {
      const text = keyword.trim().toLowerCase();
      if (!text) return items;
      return items.filter((item) => String(item.name || "").toLowerCase().includes(text));
    }, [items, keyword]);
    const toggle = (item) => {
      const url = mediaUrl(item.path);
      setPlaying((current) => current === url ? "" : url);
    };
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "bgmlib" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinerow", style: { marginTop: 12 } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti grow",
        placeholder: "\u641C\u7D22\u66F2\u540D\u2026",
        value: keyword,
        onChange: (event) => setKeyword(event.target.value)
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "statechip" }, loading ? "\u52A0\u8F7D\u4E2D" : `${list.length} / ${items.length}`)), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinewarn" }, "\u66F2\u5E93\u8BFB\u53D6\u5931\u8D25\uFF1A", error) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "bgmlist" }, list.map((item) => {
      const active = value === item.path;
      const isPlaying = playing === mediaUrl(item.path);
      return /* @__PURE__ */ import_react.default.createElement("div", { key: item.path, className: "bgmrow" + (active ? " on" : "") }, /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "mini bgmplay",
          title: isPlaying ? "\u505C\u6B62\u8BD5\u542C" : "\u8BD5\u542C",
          onClick: () => toggle(item)
        },
        isPlaying ? "\u25A0" : "\u25B6"
      ), /* @__PURE__ */ import_react.default.createElement(
        "button",
        {
          type: "button",
          className: "bgmname",
          title: item.path,
          onClick: () => onPick(item.path)
        },
        item.name
      ), /* @__PURE__ */ import_react.default.createElement("span", { className: "bgmsize" }, ((item.size || 0) / 1048576).toFixed(1), " MB"), active ? /* @__PURE__ */ import_react.default.createElement("span", { className: "statechip on" }, "\u5DF2\u9009") : null);
    }), !loading && !list.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "bgmempty" }, items.length ? "\u6CA1\u6709\u5339\u914D\u7684\u66F2\u76EE" : "\u66F2\u5E93\u4E3A\u7A7A") : null), playing ? /* @__PURE__ */ import_react.default.createElement(
      "audio",
      {
        key: playing,
        className: "audiobar",
        controls: true,
        autoPlay: true,
        src: playing,
        onEnded: () => setPlaying("")
      }
    ) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u5185\u7F6E\u66F2\u5E93\uFF1A", /* @__PURE__ */ import_react.default.createElement("code", null, dirs[0] || "")), /* @__PURE__ */ import_react.default.createElement("p", null, "\u81EA\u5B9A\u4E49\u76EE\u5F55\uFF1A", /* @__PURE__ */ import_react.default.createElement("code", null, dirs[1] || ""), "\uFF08\u653E\u5165 mp3 \u540E\u91CD\u65B0\u6253\u5F00\u672C\u9875\u5373\u5237\u65B0\uFF09")));
  }
  var withDefaults = (incoming) => {
    const source = { ...incoming && typeof incoming === "object" ? incoming : {} };
    const legacyDuck = source.ducking;
    delete source.ducking;
    const subtitle = { ...DEFAULT_CONFIG.subtitle, ...source.subtitle || {} };
    subtitle.maskOriginal = !!subtitle.maskOriginal;
    subtitle.maskMode = subtitle.maskMode === "mosaic" ? "mosaic" : "blur";
    subtitle.maskRegion = subtitle.maskRegion === "custom" || MASK_REGION_PRESETS[subtitle.maskRegion] ? subtitle.maskRegion : "auto";
    subtitle.maskTop = clamp(Number(subtitle.maskTop) || DEFAULT_CONFIG.subtitle.maskTop, MASK_TOP_RANGE[0], MASK_TOP_RANGE[1]);
    subtitle.maskHeight = clamp(Number(subtitle.maskHeight) || DEFAULT_CONFIG.subtitle.maskHeight, MASK_HEIGHT_RANGE[0], MASK_HEIGHT_RANGE[1]);
    subtitle.maskInsetX = clamp(Number(subtitle.maskInsetX) || DEFAULT_CONFIG.subtitle.maskInsetX, 0, 0.2);
    const merged = {
      ...DEFAULT_CONFIG,
      ...source,
      subtitle
    };
    if (typeof merged.bgmDuck !== "boolean") merged.bgmDuck = legacyDuck !== false;
    if (typeof merged.bgmSkipHook !== "boolean") merged.bgmSkipHook = true;
    if (!Number.isFinite(Number(merged.openByRelationLines))) merged.openByRelationLines = 0;
    return merged;
  };
  var normalizeTemplateBgm = (bgm) => {
    if (!bgm || typeof bgm !== "object") return null;
    const patch = {};
    const mode = bgm.mode ?? bgm.bgmMode;
    const preset = bgm.preset ?? bgm.bgmPreset;
    const volume = bgm.volume ?? bgm.bgmVolume;
    if (mode) patch.bgmMode = mode;
    if (preset) patch.bgmPreset = preset;
    if (typeof volume === "number" && Number.isFinite(volume)) patch.bgmVolume = volume;
    return Object.keys(patch).length ? patch : null;
  };
  var readTab = () => {
    const raw = String(window.location.hash || "").replace(/^#/, "");
    const query = new URLSearchParams(String(window.location.search || ""));
    const candidate = raw || query.get("tab") || "";
    return TABS.some(([id]) => id === candidate) ? candidate : "basic";
  };
  var loadCustomTemplates = () => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(CUSTOM_TEMPLATES_KEY) || "[]");
      return Array.isArray(parsed) ? parsed.filter((item) => item && item.id && item.name) : [];
    } catch {
      return [];
    }
  };
  var normalizeMaterials = (list) => (Array.isArray(list) ? list : []).filter((item) => item && item.path).map((item) => ({
    path: String(item.path),
    name: item.name || String(item.path).split(/[\\/]/).pop() || "\u7D20\u6750",
    size: Number(item.size) || 0,
    duration: Number(item.duration) || 0,
    width: Number(item.width) || 0,
    height: Number(item.height) || 0,
    codec: item.codec || "",
    hasAudio: item.hasAudio !== false,
    thumb: item.thumb || ""
  }));
  var scriptLines = (data) => {
    if (!data) return [];
    const arr = Array.isArray(data) ? data : data.lines || data.sentences || data.cues || [];
    if (Array.isArray(arr) && arr.length) {
      return arr.map((item) => typeof item === "string" ? item : item?.text || item?.content || "").map((text2) => String(text2).trim()).filter(Boolean);
    }
    const text = typeof data === "string" ? data : data.text || data.full_text || data.fullText || data.script || data.content || "";
    return String(text).split(/\n+/).map((line) => line.trim()).filter(Boolean);
  };
  var transcriptRows = (data) => {
    if (!data) return [];
    const list = Array.isArray(data) ? data : Array.isArray(data.materials) ? data.materials : Array.isArray(data.files) ? data.files : data.segments ? [data] : Array.isArray(data.results) ? data.results : [];
    return list.map((item, index) => {
      const segments = Array.isArray(item?.segments) ? item.segments : [];
      return {
        key: `${index}-${item?.name || item?.path || index}`,
        name: item?.name || String(item?.path || "").split(/[\\/]/).pop() || `\u7D20\u6750 ${index + 1}`,
        segments: segments.length || Number(item?.segments) || 0,
        language: item?.language || data?.language || "",
        chars: segments.reduce((sum, seg) => sum + countChars(seg?.text || ""), 0)
      };
    });
  };
  var Chevron = () => /* @__PURE__ */ import_react.default.createElement("span", { className: "chev", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("svg", { width: "9", height: "6", viewBox: "0 0 9 6", fill: "none" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M1 1l3.5 3.5L8 1", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round", strokeLinejoin: "round" })));
  var toOptions = (options) => (options || []).map((item) => {
    if (Array.isArray(item)) return { value: item[0], label: item[1] ?? item[0] };
    if (item && typeof item === "object") return { value: item.value, label: item.label ?? item.value };
    return { value: item, label: item };
  });
  function Select({ value, options, onChange, ariaLabel, className = "" }) {
    return /* @__PURE__ */ import_react.default.createElement("span", { className: `sel ${className}` }, /* @__PURE__ */ import_react.default.createElement("select", { value, "aria-label": ariaLabel, onChange: (event) => onChange(event.target.value) }, toOptions(options).map((option) => /* @__PURE__ */ import_react.default.createElement("option", { key: String(option.value), value: option.value }, option.label))), /* @__PURE__ */ import_react.default.createElement(Chevron, null));
  }
  function Switch({ on, onChange, label }) {
    return /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: `switch ${on ? "on" : ""}`,
        "aria-pressed": on ? "true" : "false",
        "aria-label": label,
        onClick: () => onChange(!on)
      },
      /* @__PURE__ */ import_react.default.createElement("i", null)
    );
  }
  function Seg({ value, options, onChange, className = "" }) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: `seg ${className}` }, toOptions(options).map((option) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        key: String(option.value),
        className: String(value) === String(option.value) ? "on" : "",
        onClick: () => onChange(option.value)
      },
      option.label
    )));
  }
  function SectionTitle({ children, className = "" }) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: `sectitle ${className}` }, children);
  }
  function Range({ value, min, max, step, onChange, suffix = "" }) {
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "range" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "range",
        min,
        max,
        step,
        value,
        onChange: (event) => onChange(Number(event.target.value))
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "rangeval" }, typeof value === "number" ? Number(value.toFixed(2)) : value, suffix));
  }
  function InfoIcon() {
    return /* @__PURE__ */ import_react.default.createElement("span", { className: "infoicon", "aria-hidden": "true" }, "i");
  }
  function MaterialCard({ item, label, active, onRemove, onSelect }) {
    const [broken, setBroken] = (0, import_react.useState)(false);
    (0, import_react.useEffect)(() => {
      setBroken(false);
    }, [item.path]);
    return /* @__PURE__ */ import_react.default.createElement("div", { className: `mcard ${active ? "sel" : ""}`, onClick: () => onSelect(item.path), title: item.path }, /* @__PURE__ */ import_react.default.createElement("div", { className: "mthumb" }, broken || !item.path ? /* @__PURE__ */ import_react.default.createElement("div", { className: "mph" }) : /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: thumbUrl(item.path),
        alt: item.name,
        loading: "lazy",
        onError: () => setBroken(true)
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "mdel",
        "aria-label": "\u79FB\u9664\u7D20\u6750",
        onClick: (event) => {
          event.stopPropagation();
          onRemove(item.path);
        }
      },
      "\u2715"
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "mdur" }, fmtDuration(item.duration, true))), /* @__PURE__ */ import_react.default.createElement("div", { className: "mlabel" }, label));
  }
  function SubtitlePreview({ subtitle, aspect }) {
    const ref = (0, import_react.useRef)(null);
    (0, import_react.useEffect)(() => {
      const canvas = ref.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#191c22");
      grad.addColorStop(1, "#0d0f13");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(255,255,255,.04)";
      ctx.lineWidth = 2;
      ctx.strokeRect(1, 1, width - 2, height - 2);
      const ratio = Number(subtitle.ratio ?? (SUB_SIZES.find(([id]) => id === subtitle.size) || SUB_SIZES[1])[2]);
      const size = Math.max(10, Math.round(height * ratio));
      const band = maskBand(subtitle);
      const masking = !!subtitle.maskOriginal;
      const bandTop = Math.round(band.top * height);
      const bandHeight = Math.max(2, Math.round(band.height * height));
      const bandX = Math.round(clamp(band.insetX || 0, 0, 0.2) * width);
      const bandW = Math.max(2, width - bandX * 2);
      if (masking) {
        ctx.save();
        ctx.fillStyle = "rgba(6,7,9,.82)";
        ctx.fillRect(bandX, bandTop, bandW, bandHeight);
        ctx.beginPath();
        ctx.rect(bandX, bandTop, bandW, bandHeight);
        ctx.clip();
        if (subtitle.maskMode === "blur") {
          for (let y = bandTop; y < bandTop + bandHeight; y += 6) {
            ctx.fillStyle = `rgba(255,255,255,${0.012 + y / 6 % 3 * 0.012})`;
            ctx.fillRect(bandX, y, bandW, 3);
          }
        } else {
          const cell = 20;
          for (let y = bandTop; y < bandTop + bandHeight; y += cell) {
            for (let x = bandX; x < bandX + bandW; x += cell) {
              ctx.fillStyle = (x / cell + y / cell) % 2 === 0 ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.03)";
              ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
            }
          }
        }
        ctx.strokeStyle = "rgba(255,255,255,.12)";
        ctx.lineWidth = 6;
        for (let x = bandX - bandHeight; x < bandX + bandW + bandHeight; x += 28) {
          ctx.beginPath();
          ctx.moveTo(x, bandTop + bandHeight);
          ctx.lineTo(x + bandHeight, bandTop);
          ctx.stroke();
        }
        ctx.restore();
        ctx.save();
        ctx.setLineDash([8, 6]);
        ctx.strokeStyle = "rgba(255,255,255,.3)";
        ctx.lineWidth = 2;
        ctx.strokeRect(bandX + 1, bandTop + 1, bandW - 2, bandHeight - 2);
        ctx.restore();
        ctx.save();
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.font = `600 ${Math.max(11, Math.round(height * 0.021))}px "Microsoft YaHei",sans-serif`;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText(
          `\u539F\u7247\u5B57\u5E55\u6253\u7801 \xB7 ${subtitle.maskMode === "blur" ? "\u6A21\u7CCA" : "\u9A6C\u8D5B\u514B"} \xB7 ${maskRangeText(subtitle)} \xB7 \u5DE6\u53F3\u7559\u767D ${Math.round((band.insetX || 0) * 100)}%`,
          bandX + 14,
          bandTop + 8
        );
        ctx.restore();
      }
      const anchorY = subtitle.position === "top" ? height * 0.2 : subtitle.position === "middle" ? height * 0.5 : subtitle.position === "mask" && masking ? (band.top + band.height / 2 - 0.02) * height : height * 0.82;
      const lines = subtitle.bilingual ? ["\u9884\u89C8\u5B57\u5E55\uFF1A\u4ED6\u63A8\u5F00\u95E8\u7684\u65F6\u5019", "Preview: he pushed the door open"] : ["\u9884\u89C8\u5B57\u5E55\uFF1A\u4ED6\u63A8\u5F00\u95E8\u7684\u65F6\u5019"];
      ctx.font = `700 ${size}px "Microsoft YaHei","PingFang SC",sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.miterLimit = 2;
      ctx.lineWidth = Math.max(0, Number(subtitle.outline) || 0) * Math.max(0.8, size / 18);
      ctx.strokeStyle = subtitle.outlineColor || "#000000";
      ctx.fillStyle = subtitle.color || "#FFFFFF";
      lines.forEach((line, index) => {
        const y = anchorY + (index - (lines.length - 1) / 2) * size * 1.4;
        if (ctx.lineWidth > 0) ctx.strokeText(line, width / 2, y);
        ctx.fillText(line, width / 2, y);
      });
      ctx.fillStyle = "rgba(134,141,155,.75)";
      ctx.font = `400 ${Math.round(size * 0.42)}px "Microsoft YaHei",sans-serif`;
      ctx.textAlign = "left";
      ctx.fillText(`${aspect || "16:9"} \xB7 \u5B57\u53F7 ${Math.round(ratio * 1e3) / 10}% \xB7 \u6BCF\u884C ${subtitle.maxChars || 18} \u5B57`, 14, height - 16);
    }, [subtitle, aspect]);
    return /* @__PURE__ */ import_react.default.createElement("canvas", { ref, className: "subprev", width: 1280, height: 720, "aria-label": "\u5B57\u5E55\u5B9E\u65F6\u9884\u89C8" });
  }
  var SKILL_RATE = 4.5;
  var SKILL_RATIO = 0.08;
  var EPISODE_TIERS = [
    [3, 120],
    [6, 180],
    [10, 300],
    [15, 360],
    [20, 420],
    [25, 420],
    [30, 480],
    [40, 600],
    [55, 660],
    [70, 780],
    [90, 900],
    [110, 960],
    [1e6, 1200]
  ];
  function planForEpisodes(count) {
    const n = Number(count) || 0;
    if (!n) return null;
    const film = (EPISODE_TIERS.find(([limit]) => n <= limit) || EPISODE_TIERS[EPISODE_TIERS.length - 1])[1];
    const narration = film * (1 - SKILL_RATIO);
    const chars = Math.round(narration * SKILL_RATE);
    let template = "\u7ED3\u679C\u524D\u7F6E \u2192 \u7ACB\u51B2\u7A81 \u2192 \u94FA\u57AB(\u7269\u8BC1) \u2192 \u53CD\u8F6C \u2192 \u65AD\u4F9B \u2192 \u53CC\u7EBF\u5BF9\u7167 \u2192 \u4EE3\u4EF7 \u2192 \u56DE\u6536\u7269\u8BC1 \u2192 \u7559\u767D";
    if (film <= 60) template = "\u7ED3\u679C\u524D\u7F6E \u2192 \u51B2\u7A81 \u2192 \u53CD\u8F6C\uFF08\u5355\u70B9\u7206\uFF09";
    else if (film <= 180) template = "\u7ED3\u679C\u524D\u7F6E \u2192 \u8D77\u56E0 \u2192 \u51B2\u7A81\u5347\u7EA7 \u2192 \u53CD\u8F6C \u2192 \u7559\u767D";
    else if (film <= 420) template = "\u7ED3\u679C\u524D\u7F6E \u2192 \u7ACB\u51B2\u7A81 \u2192 \u94FA\u57AB(\u7269\u8BC1) \u2192 \u53CD\u8F6C \u2192 \u65AD\u4F9B/\u51B3\u88C2 \u2192 \u4EE3\u4EF7 \u2192 \u7559\u767D";
    return {
      episodes: n,
      seconds: film,
      // 成片秒数
      narration: Math.round(narration),
      chars,
      ratio: SKILL_RATIO,
      clipSeconds: Math.round(film * SKILL_RATIO),
      template,
      parts: Math.max(1, Math.ceil(chars / 4200)),
      label: `${Math.floor(film / 60)} \u5206 ${String(film % 60).padStart(2, "0")} \u79D2`
    };
  }
  function RecutPage({ notify, fail }) {
    const store = (key, fallback) => {
      try {
        const raw = localStorage.getItem("aiv.recut." + key);
        return raw === null ? fallback : raw;
      } catch (error2) {
        return fallback;
      }
    };
    const remember = (key, value) => {
      try {
        localStorage.setItem("aiv.recut." + key, String(value));
      } catch (error2) {
      }
    };
    const [dir, setDir] = (0, import_react.useState)(() => store("dir", ""));
    const [target, setTarget] = (0, import_react.useState)(() => Number(store("target", 210)));
    const [speed, setSpeed] = (0, import_react.useState)(() => Number(store("speed", 1.12)));
    const [segMin, setSegMin] = (0, import_react.useState)(() => Number(store("segMin", 5)));
    const [segMax, setSegMax] = (0, import_react.useState)(() => Number(store("segMax", 14)));
    const [busy, setBusy] = (0, import_react.useState)(false);
    const [elapsed, setElapsed] = (0, import_react.useState)(0);
    const [result, setResult] = (0, import_react.useState)(null);
    const [error, setError] = (0, import_react.useState)("");
    (0, import_react.useEffect)(() => {
      if (!busy) return void 0;
      const started = Date.now();
      const timer = setInterval(() => setElapsed(Math.round((Date.now() - started) / 1e3)), 500);
      return () => clearInterval(timer);
    }, [busy]);
    const pickDir = async () => {
      try {
        const data = await api("/choose-folder", { method: "POST", body: JSON.stringify({ initial: dir || "" }) });
        const picked = data?.path || data?.dir || (Array.isArray(data?.paths) ? data.paths[0] : "");
        if (picked) {
          setDir(picked);
          remember("dir", picked);
        }
      } catch (err) {
        fail("\u9009\u6587\u4EF6\u5939\u5931\u8D25\uFF1A" + err.message);
      }
    };
    const run = async () => {
      if (!dir) {
        notify("\u5148\u9009\u4E00\u90E8\u5267\u7684\u539F\u7247\u6587\u4EF6\u5939\uFF08\u91CC\u9762\u653E 1.mp4\u30012.mp4 \u8FD9\u79CD\u5206\u96C6\uFF09");
        return;
      }
      setBusy(true);
      setError("");
      setResult(null);
      setElapsed(0);
      remember("target", target);
      remember("speed", speed);
      remember("segMin", segMin);
      remember("segMax", segMax);
      try {
        const data = await api("/recut", {
          method: "POST",
          body: JSON.stringify({ dir, target, speed, segMin, segMax, mode: "even" })
        });
        setResult(data);
        notify(`\u539F\u7247\u6DF7\u526A\u5B8C\u6210\uFF1A${data.clips} \u6BB5 / ${Math.round(data.duration)} \u79D2 / ${data.speed}\xD7`);
      } catch (err) {
        setError(err.message);
        fail("\u539F\u7247\u6DF7\u526A\u5931\u8D25\uFF1A" + err.message);
      } finally {
        setBusy(false);
      }
    };
    const srcSeconds = Math.round(target * speed);
    return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u539F\u7247\u6DF7\u526A \xB7 \u53EA\u7528\u539F\u58F0\uFF0C\u4E0D\u52A0\u89E3\u8BF4"), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u9009\u4E00\u90E8\u5267\u7684\u539F\u7247\u6587\u4EF6\u5939\uFF0C\u6309\u96C6\u5747\u5300\u53D6\u300C\u8FDE\u7EED\u6BB5\u300D\uFF0C\u6BB5\u5185\u4E0D\u5207\u53E5\u5B50\uFF0C\u6574\u7247\u63D0\u901F\u540E\u62FC\u6210\u4E00\u6761\u6210\u7247\u3002\u5267\u60C5\u4E0D\u6F0F\u3001\u4E0D\u8DF3\uFF0C\u9760\u63D0\u901F\u538B\u7F29\u65F6\u957F\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "setgrid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u539F\u7247\u6587\u4EF6\u5939"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, flex: 1, minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti",
        style: { flex: 1, minWidth: 0 },
        value: dir,
        readOnly: true,
        placeholder: "\u70B9\u53F3\u8FB9\u6309\u94AE\uFF0C\u9009\u4E00\u90E8\u5267\u7684\u5206\u96C6\u6587\u4EF6\u5939"
      }
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: pickDir, disabled: busy }, "\u9009\u62E9\u6587\u4EF6\u5939"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u76EE\u6807\u65F6\u957F ", Math.round(target), " \u79D2"), /* @__PURE__ */ import_react.default.createElement("div", { className: "range" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "range",
        min: 60,
        max: 420,
        step: 10,
        value: target,
        onChange: (event) => setTarget(Number(event.target.value)),
        disabled: busy
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u63D0\u901F ", Number(speed).toFixed(2), "\xD7"), /* @__PURE__ */ import_react.default.createElement("div", { className: "range" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "range",
        min: 1,
        max: 1.4,
        step: 0.02,
        value: speed,
        onChange: (event) => setSpeed(Number(event.target.value)),
        disabled: busy
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5355\u6BB5 ", segMin, "\u2013", segMax, " \u79D2"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "number",
        className: "numinput",
        min: 2,
        max: segMax,
        value: segMin,
        onChange: (event) => setSegMin(Number(event.target.value) || 5),
        disabled: busy
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "number",
        className: "numinput",
        min: segMin,
        max: 40,
        value: segMax,
        onChange: (event) => setSegMax(Number(event.target.value) || 14),
        disabled: busy
      }
    )))), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 10, marginTop: 12, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: run, disabled: busy }, busy ? `\u6B63\u5728\u526A\u2026 ${elapsed}s` : "\u5F00\u59CB\u6DF7\u526A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u6E90\u7247\u7EA6 ", srcSeconds, " \u79D2 \u2192 \u6210\u7247\u7EA6 ", Math.round(target), " \u79D2")), error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "hint", style: { color: "#ff8a8a" } }, error) : null), result ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title", style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u6210\u7247\uFF1A", result.clips, " \u6BB5 / ", Math.round(result.duration), " \u79D2 / ", result.speed, "\xD7"), /* @__PURE__ */ import_react.default.createElement("a", { className: "fbtn ghost", href: result.url, target: "_blank", rel: "noreferrer" }, "\u65B0\u7A97\u53E3\u6253\u5F00")), /* @__PURE__ */ import_react.default.createElement("video", { className: "finalvideo", controls: true, src: result.url }), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u6587\u4EF6\uFF1A", result.file)) : null);
  }
  function App() {
    const [boot, setBoot] = (0, import_react.useState)(null);
    const [models, setModels] = (0, import_react.useState)([]);
    const [charsPerPoint, setCharsPerPoint] = (0, import_react.useState)(300);
    const [templates, setTemplates] = (0, import_react.useState)(TEMPLATES);
    const [projects, setProjects] = (0, import_react.useState)([]);
    const [project, setProject] = (0, import_react.useState)(null);
    const [materials, setMaterials] = (0, import_react.useState)([]);
    const [config, setConfig] = (0, import_react.useState)(DEFAULT_CONFIG);
    const [tab, setTab] = (0, import_react.useState)(readTab);
    const [status, setStatus] = (0, import_react.useState)(null);
    const [script, setScript] = (0, import_react.useState)(null);
    const [publish, setPublish] = (0, import_react.useState)(null);
    const [fallbackText, setFallbackText] = (0, import_react.useState)("");
    const [transcript, setTranscript] = (0, import_react.useState)(null);
    const [banner, setBanner] = (0, import_react.useState)("");
    const [toast, setToast] = (0, import_react.useState)("");
    const [busy, setBusy] = (0, import_react.useState)("");
    const [collapsed, setCollapsed] = (0, import_react.useState)(false);
    const [dir, setDir] = (0, import_react.useState)("");
    const [selPath, setSelPath] = (0, import_react.useState)("");
    const [ttsUrl, setTtsUrl] = (0, import_react.useState)("");
    const [ttsMsg, setTtsMsg] = (0, import_react.useState)("");
    const [bgmUrl, setBgmUrl] = (0, import_react.useState)("");
    const [bgmMsg, setBgmMsg] = (0, import_react.useState)("");
    const [customTemplates, setCustomTemplates] = (0, import_react.useState)(loadCustomTemplates);
    const [templateHint, setTemplateHint] = (0, import_react.useState)(false);
    const touched = (0, import_react.useRef)(false);
    const set = (0, import_react.useCallback)((patch) => setConfig((prev) => ({ ...prev, ...patch })), []);
    const setSub = (0, import_react.useCallback)(
      (patch) => setConfig((prev) => ({ ...prev, subtitle: { ...prev.subtitle, ...patch } })),
      []
    );
    const toggleMaskOriginal = (0, import_react.useCallback)((value) => {
      setConfig((prev) => {
        const subtitle = { ...prev.subtitle, maskOriginal: !!value };
        if (value && subtitle.position === "bottom") subtitle.position = "mask";
        if (!value && subtitle.position === "mask") subtitle.position = "bottom";
        return { ...prev, subtitle };
      });
    }, []);
    const fail = (0, import_react.useCallback)((message) => {
      setBanner(String(message || "\u8BF7\u6C42\u5931\u8D25"));
    }, []);
    const notify = (0, import_react.useCallback)((message) => {
      setToast(String(message || ""));
    }, []);
    (0, import_react.useEffect)(() => {
      if (!banner) return void 0;
      const timer = setTimeout(() => setBanner(""), 12e3);
      return () => clearTimeout(timer);
    }, [banner]);
    (0, import_react.useEffect)(() => {
      if (!toast) return void 0;
      const timer = setTimeout(() => setToast(""), 2600);
      return () => clearTimeout(timer);
    }, [toast]);
    (0, import_react.useEffect)(() => {
      const onHash = () => setTab(readTab());
      window.addEventListener("hashchange", onHash);
      return () => window.removeEventListener("hashchange", onHash);
    }, []);
    (0, import_react.useEffect)(() => {
      let alive = true;
      (async () => {
        const state = await api("/state").catch((error) => {
          if (alive) fail("Host \u672A\u5C31\u7EEA\uFF1A" + error.message);
          return null;
        });
        if (!alive) return;
        if (state) setBoot(state);
        const modelData = await apiSoft("/models", void 0, null);
        if (alive && modelData) {
          const list = Array.isArray(modelData.models) ? modelData.models : Array.isArray(modelData.data) ? modelData.data : [];
          setModels(list.filter((item) => item && (item.id || item.name)));
          const tiers = Array.isArray(modelData.tiers) ? modelData.tiers : [];
          const tier = tiers.find((item) => item && Number(item.charsPerPoint) > 0);
          if (tier) setCharsPerPoint(Number(tier.charsPerPoint));
        }
        const templateData = await apiSoft("/templates", void 0, null);
        if (alive && templateData && Array.isArray(templateData.templates) && templateData.templates.length) {
          setTemplates(
            TEMPLATES.map((base) => {
              const remote = templateData.templates.find((item) => item && item.id === base.id);
              return remote ? { ...base, ...remote, subtitle: remote.subtitle || base.subtitle, bgm: remote.bgm || base.bgm } : base;
            })
          );
        }
        const projectData = await apiSoft("/projects", void 0, null);
        if (alive && projectData && Array.isArray(projectData.projects)) setProjects(projectData.projects);
      })();
      return () => {
        alive = false;
      };
    }, [fail]);
    const totalDuration = (0, import_react.useMemo)(
      () => materials.reduce((sum, item) => sum + (Number(item.duration) || 0), 0),
      [materials]
    );
    const running = !!status && RUN_PHASES.has(status.phase);
    const selectedMaterial = (0, import_react.useMemo)(() => materials.find((item) => item.path === selPath) || null, [materials, selPath]);
    const tagText = (0, import_react.useMemo)(
      () => `#${STYLE_TAG[config.writingStyle] || "\u77ED\u5267"}#${config.copyStyle}`,
      [config.writingStyle, config.copyStyle]
    );
    const quality = QUALITY[config.indexQuality] || QUALITY.normal;
    const autoChars = clamp(Math.round(totalDuration * 0.75), 600, 15e3);
    const estimate = (0, import_react.useMemo)(() => {
      const minutes = totalDuration / 60;
      const indexPoints = minutes > 0 ? Math.ceil(minutes * quality.ppm) : 0;
      const custom = config.sourceMode === "custom";
      const chars = custom ? countChars(config.customScript) : Number(config.targetChars) > 0 ? Number(config.targetChars) : autoChars;
      const unitChars = TEXT_MODEL_UNIT[config.textModelId] || charsPerPoint || 300;
      const scriptPoints = custom ? 0 : Math.ceil(chars / unitChars) * (config.highQuality ? 2 : 1);
      const matchPoints = chars > 0 ? Math.ceil(chars / 200) * 3 : 0;
      return {
        minutes,
        chars,
        indexPoints,
        scriptPoints,
        matchPoints,
        total: indexPoints + scriptPoints + matchPoints
      };
    }, [totalDuration, quality.ppm, config.sourceMode, config.customScript, config.targetChars, config.highQuality, autoChars]);
    const scriptStats = (0, import_react.useMemo)(() => {
      const lines = scriptLines(script);
      const chars = lines.reduce((sum, line) => sum + countChars(line), 0);
      const target = Math.round(Number(script?.targetChars) || Number(config.targetChars) || 0) || autoChars;
      return { lines, chars, target };
    }, [script, config.targetChars, autoChars]);
    const openArtifacts = (0, import_react.useMemo)(() => {
      const list = Array.isArray(status?.artifacts) ? status.artifacts : Array.isArray(project?.artifacts) ? project.artifacts : [];
      return list.map((item) => typeof item === "string" ? { path: item, name: item.split("/").pop() } : item).filter((item) => item && item.path);
    }, [status, project]);
    const videoArtifact = (0, import_react.useMemo)(
      () => openArtifacts.find((item) => /\.mp4$/i.test(item.path) || item.kind === "video") || null,
      [openArtifacts]
    );
    const loadArtifacts = (0, import_react.useCallback)(async (id) => {
      if (!id) return;
      const detail = await apiSoft(`/projects/${id}`, void 0, null);
      if (detail?.project) setProject((prev) => prev && prev.id === id ? { ...prev, ...detail.project } : detail.project);
      const loadedScript = await fetchJson(`/projects/${id}/artifact/output/script.json`).catch(() => null);
      if (loadedScript) setScript(loadedScript);
      const loadedTranscript = await fetchJson(`/projects/${id}/artifact/output/transcript.json`).catch(() => null);
      if (loadedTranscript) setTranscript(loadedTranscript);
      const loadedPublish = await fetchJson(`/projects/${id}/artifact/output/publish.json`).catch(() => null) || await fetchJson(`/projects/${id}/publish`).catch(() => null);
      if (loadedPublish && loadedPublish.title) setPublish(loadedPublish);
    }, []);
    (0, import_react.useEffect)(() => {
      const id = project?.id;
      if (!id || !running) return void 0;
      let stopped = false;
      const tick = async () => {
        const data = await apiSoft(`/projects/${id}/status`, void 0, null);
        if (stopped || !data?.state) return;
        setStatus(data.state);
        const phase = data.state.phase;
        if (phase === "done" || phase === "plan" || phase === "failed") {
          if (phase !== "failed") void loadArtifacts(id);
          const list = await apiSoft("/projects", void 0, null);
          if (!stopped && list && Array.isArray(list.projects)) setProjects(list.projects);
        }
      };
      const timer = setInterval(tick, 1500);
      tick();
      return () => {
        stopped = true;
        clearInterval(timer);
      };
    }, [project?.id, running, loadArtifacts]);
    (0, import_react.useEffect)(() => {
      if (!project?.id) return void 0;
      if (!touched.current) {
        touched.current = true;
        return void 0;
      }
      const id = project.id;
      const timer = setTimeout(() => {
        api(`/projects/${id}/update`, {
          method: "POST",
          body: JSON.stringify({ config, materials })
        }).catch(() => {
        });
      }, 700);
      return () => clearTimeout(timer);
    }, [config, materials, project?.id]);
    const goTab = (id) => {
      setTab(id);
      try {
        window.history.replaceState(null, "", `#${id}`);
      } catch {
      }
    };
    const projectName = () => {
      const title = String(config.title || "").trim();
      if (title) return title;
      const stamp = (/* @__PURE__ */ new Date()).toLocaleString("zh-CN", { hour12: false }).replace(/[^\d]/g, "").slice(4, 12);
      return `AI\u89E3\u8BF4-${stamp}`;
    };
    const materialRoot = () => boot?.sourceDir || taskSource || "";
    const chooseFolderDialog = async (options) => {
      const opts = options || {};
      try {
        const data = await api("/choose-folder", {
          method: "POST",
          body: JSON.stringify({
            initial: opts.initial || "",
            defaultDir: opts.defaultDir || "",
            description: opts.description || "\u9009\u62E9\u6587\u4EF6\u5939"
          })
        });
        return data && data.path ? String(data.path) : "";
      } catch (error) {
        fail("\u76EE\u5F55\u9009\u62E9\u4E0D\u53EF\u7528\uFF1A" + error.message + "\uFF08Host \u672A\u63D0\u4F9B /choose-folder\uFF09");
        return "";
      }
    };
    const pickMaterialFolder = async () => {
      const picked = await chooseFolderDialog({
        initial: dir || materialRoot(),
        defaultDir: materialRoot(),
        description: "\u9009\u62E9\u7D20\u6750\u6587\u4EF6\u5939\uFF08\u539F\u7247\u4E0B\u7684\u67D0\u4E00\u90E8\u77ED\u5267\uFF09"
      });
      if (!picked) return;
      setDir(picked);
      await scan(picked);
    };
    const scan = async (target) => {
      const folder = String(target == null ? dir : target).trim();
      if (!folder) {
        fail("\u5148\u586B\u5199\u7D20\u6750\u76EE\u5F55\uFF0C\u4F8B\u5982 D:\\\u77ED\u5267\u7D20\u6750");
        goTab("materials");
        return;
      }
      setBusy("scan");
      try {
        const data = await api("/scan", {
          method: "POST",
          body: JSON.stringify({ dir: folder, recursive: true })
        });
        const list = normalizeMaterials(data.materials);
        if (!list.length) fail("\u8BE5\u76EE\u5F55\u4E0B\u6CA1\u6709\u627E\u5230\u89C6\u9891\u6587\u4EF6\uFF08mp4/mov/mkv/avi/wmv/flv/webm/m4v/ts\uFF09");
        else {
          setMaterials(list);
          const total = Number(data.total || list.length);
          const cap = Number(data.limit || list.length);
          if (data.truncated && total > list.length) {
            notify(`\u626B\u63CF\u5230 ${list.length} \u4E2A\u7D20\u6750\uFF08\u8FD9\u4E00\u5C42\u5171 ${total} \u96C6\uFF0C\u5355\u6279\u4E0A\u9650 ${cap}\uFF09\xB7 \u8BF7\u9009\u5230\u5177\u4F53\u90A3\u4E00\u90E8\u518D\u626B`);
          } else {
            notify(`\u626B\u63CF\u5230 ${list.length} \u4E2A\u7D20\u6750 \xB7 ${fmtSpoken(list.reduce((sum, item) => sum + item.duration, 0))}`);
          }
        }
      } catch (error) {
        fail("\u626B\u63CF\u5931\u8D25\uFF1A" + error.message);
      } finally {
        setBusy("");
      }
    };
    const pickFiles = async (initial) => {
      try {
        const data = await api("/choose-files", {
          method: "POST",
          body: JSON.stringify({ initial: initial || dir || "", defaultDir: materialRoot() })
        });
        return Array.isArray(data.paths) ? data.paths : [];
      } catch (error) {
        fail("\u6587\u4EF6\u9009\u62E9\u4E0D\u53EF\u7528\uFF1A" + error.message + "\uFF08Host \u672A\u63D0\u4F9B /choose-files\uFF09");
        return [];
      }
    };
    const pickOneFile = async (initial, kind) => {
      try {
        const payload = {
          initial: initial || "",
          defaultDir: kind === "audio" ? "" : dir || materialRoot(),
          kind: kind || "video"
        };
        if (kind === "audio") payload.fallback = null;
        const data = await api("/choose-file", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        const picked = data?.path || (Array.isArray(data?.paths) ? data.paths[0] : "");
        return picked || "";
      } catch (error) {
        fail("\u6587\u4EF6\u9009\u62E9\u4E0D\u53EF\u7528\uFF1A" + error.message + "\uFF08Host \u672A\u63D0\u4F9B /choose-file\uFF09");
        return "";
      }
    };
    const addFiles = async () => {
      setBusy("add");
      try {
        const paths = await pickFiles(dir);
        if (!paths.length) return;
        const added = [];
        for (const path of paths) {
          const data = await apiSoft("/scan", { method: "POST", body: JSON.stringify({ dir: path }) }, null);
          if (data && Array.isArray(data.materials)) added.push(...normalizeMaterials(data.materials));
        }
        if (!added.length) {
          fail("\u6DFB\u52A0\u5931\u8D25\uFF1A\u65E0\u6CD5\u8BFB\u53D6\u6240\u9009\u6587\u4EF6\uFF08\u53EF\u80FD\u662F Host /scan \u4E0D\u652F\u6301\u5355\u6587\u4EF6\u8DEF\u5F84\uFF09");
          return;
        }
        setMaterials((prev) => {
          const map = new Map(prev.map((item) => [item.path, item]));
          added.forEach((item) => map.set(item.path, item));
          return Array.from(map.values());
        });
        notify(`\u5DF2\u6DFB\u52A0 ${added.length} \u4E2A\u7D20\u6750`);
      } finally {
        setBusy("");
      }
    };
    const removeMaterial = (path) => {
      setMaterials((prev) => prev.filter((item) => item.path !== path));
      setSelPath((prev) => prev === path ? "" : prev);
    };
    const chooseExportDir = async () => {
      const picked = await chooseFolderDialog({
        initial: config.exportDir || "",
        defaultDir: boot?.outputDir || "",
        description: "\u9009\u62E9\u6210\u7247\u5BFC\u51FA\u6587\u4EF6\u5939"
      });
      if (picked) {
        set({ exportDir: picked });
        notify("\u5BFC\u51FA\u8DEF\u5F84\u5DF2\u66F4\u65B0");
      } else {
        notify("\u672A\u9009\u62E9\u5BFC\u51FA\u8DEF\u5F84");
      }
    };
    const ensureProject = async (nameOverride) => {
      const name = nameOverride || projectName();
      if (project?.id) {
        const data2 = await api(`/projects/${project.id}/update`, {
          method: "POST",
          body: JSON.stringify({ name, config, materials })
        });
        if (data2?.project) setProject((prev) => ({ ...prev, ...data2.project }));
        return { ...project, name };
      }
      const data = await api("/projects", {
        method: "POST",
        body: JSON.stringify({ name, config: { ...config, title: config.title || name }, materials })
      });
      const created = data.project;
      setProject(created);
      setProjects((prev) => [
        { id: created.id, name: created.name, materials: materials.length, status: "created", updatedAt: created.updatedAt },
        ...prev.filter((item) => item.id !== created.id)
      ]);
      return created;
    };
    const openProject = async (id) => {
      if (!id) return;
      setBusy("open");
      try {
        const data = await api(`/projects/${id}`);
        const next = data.project || null;
        setProject(next);
        setMaterials(normalizeMaterials(next?.materials));
        setConfig(withDefaults(next?.config));
        setScript(null);
        setTranscript(null);
        setSelPath("");
        touched.current = false;
        const live = data.job && data.job.phase && data.job.phase !== "idle" ? data.job : null;
        const saved = live ? null : await apiSoft(`/projects/${id}/status`, void 0, null);
        const restored = live || (saved && saved.state ? saved.state : data.job || null);
        setStatus(restored);
        await loadArtifacts(id);
        notify(`\u5DF2\u6253\u5F00\u9879\u76EE\uFF1A${next?.name || id}`);
      } catch (error) {
        fail("\u6253\u5F00\u9879\u76EE\u5931\u8D25\uFF1A" + error.message);
      } finally {
        setBusy("");
      }
    };
    const newProject = () => {
      setProject(null);
      setStatus(null);
      setScript(null);
      setTranscript(null);
      setSelPath("");
      setConfig((prev) => withDefaults({ ...DEFAULT_CONFIG, title: "", model: prev.model }));
      notify("\u5DF2\u5207\u6362\u4E3A\u65B0\u5EFA\u9879\u76EE");
    };
    const removeProject = async () => {
      if (!project?.id) return;
      if (!window.confirm(`\u5220\u9664\u9879\u76EE\u300C${project.name}\u300D\u53CA\u5176\u5168\u90E8\u4EA7\u7269\uFF1F`)) return;
      try {
        await api(`/projects/${project.id}`, { method: "DELETE" });
        setProjects((prev) => prev.filter((item) => item.id !== project.id));
        setProject(null);
        setStatus(null);
        setScript(null);
        setTranscript(null);
        notify("\u9879\u76EE\u5DF2\u5220\u9664");
      } catch (error) {
        fail("\u5220\u9664\u5931\u8D25\uFF1A" + error.message);
      }
    };
    const cancelRun = async () => {
      if (!project?.id) return;
      try {
        await api(`/projects/${project.id}/cancel`, { method: "POST" });
        notify("\u5DF2\u8BF7\u6C42\u53D6\u6D88\u4EFB\u52A1");
      } catch (error) {
        fail("\u53D6\u6D88\u5931\u8D25\uFF1A" + error.message);
      }
    };
    const [tasks, setTasks] = (0, import_react.useState)([]);
    const [taskText, setTaskText] = (0, import_react.useState)("");
    const [taskMsg, setTaskMsg] = (0, import_react.useState)("");
    const [taskSource, setTaskSource] = (0, import_react.useState)("");
    const loadTasks = async () => {
      try {
        const data = await api("/tasks");
        setTasks(Array.isArray(data.tasks) ? data.tasks : []);
        if (data.sourceDir) {
          setTaskSource(data.sourceDir);
          setDir((prev) => prev || data.sourceDir);
        }
      } catch (error) {
        setTaskMsg("\u4EFB\u52A1\u5217\u8868\u8BFB\u53D6\u5931\u8D25\uFF1A" + error.message);
      }
    };
    (0, import_react.useEffect)(() => {
      if (boot?.sourceDir) setDir((prev) => prev || boot.sourceDir);
    }, [boot]);
    (0, import_react.useEffect)(() => {
      void loadTasks();
    }, []);
    const addTask = async () => {
      if (!taskText.trim()) {
        setTaskMsg("\u5148\u7C98\u8D34\u661F\u56FE\u4EFB\u52A1\u9875\u7684\u5185\u5BB9\uFF08\u6807\u9898 + \u7F51\u76D8\u94FE\u63A5\uFF09");
        return;
      }
      try {
        const data = await api("/tasks", { method: "POST", body: JSON.stringify({ text: taskText }) });
        setTaskText("");
        setTaskMsg(`\u5DF2\u52A0\u5165\u4EFB\u52A1\uFF1A${data.task.title}${data.task.shareUrl ? "" : "\uFF08\u6CA1\u8BC6\u522B\u5230\u7F51\u76D8\u94FE\u63A5\uFF09"}`);
        await loadTasks();
      } catch (error) {
        setTaskMsg("\u6DFB\u52A0\u5931\u8D25\uFF1A" + error.message);
      }
    };
    const taskAction = async (task, action, label) => {
      try {
        const data = await api(`/tasks/${task.id}/${action}`, { method: "POST" });
        setTaskMsg(`${label}\uFF1A${data.task?.note || "\u5DF2\u5B8C\u6210"}`);
        await loadTasks();
      } catch (error) {
        setTaskMsg(`${label}\u5931\u8D25\uFF1A` + error.message);
        fail(`${label}\u5931\u8D25\uFF1A` + error.message);
      }
    };
    const removeTask = async (task) => {
      await api(`/tasks/${task.id}`, { method: "DELETE" }).catch(() => null);
      await loadTasks();
    };
    const [flows, setFlows] = (0, import_react.useState)(() => {
      try {
        return JSON.parse(localStorage.getItem("dsh-task-flows") || "{}");
      } catch {
        return {};
      }
    });
    const setFlow = (id, patch) => setFlows((prev) => {
      const next = { ...prev, [id]: { ...prev[id] || {}, ...patch } };
      try {
        localStorage.setItem("dsh-task-flows", JSON.stringify(next));
      } catch {
      }
      return next;
    });
    const flowsRef = (0, import_react.useRef)(flows);
    (0, import_react.useEffect)(() => {
      flowsRef.current = flows;
    }, [flows]);
    const [autoRun, setAutoRun] = (0, import_react.useState)(() => localStorage.getItem("dsh-task-autorun") !== "0");
    const autoRunRef = (0, import_react.useRef)(autoRun);
    (0, import_react.useEffect)(() => {
      autoRunRef.current = autoRun;
      try {
        localStorage.setItem("dsh-task-autorun", autoRun ? "1" : "0");
      } catch {
      }
    }, [autoRun]);
    const renderProject = async (projectId, preset, cover) => {
      await api(`/projects/${projectId}/update`, {
        method: "POST",
        body: JSON.stringify({
          config: { ...TASK_CONFIG, coverPoster: cover || "", bgmMode: "builtin", bgmPreset: preset }
        })
      });
      await api(`/projects/${projectId}/resume`, { method: "POST" });
    };
    (0, import_react.useEffect)(() => {
      if (tab !== "tasks") return void 0;
      let stopped = false;
      const tick = async () => {
        const entries = Object.entries(flowsRef.current).filter(([, flow]) => flow?.projectId);
        for (const [taskId, flow] of entries) {
          if (stopped) return;
          try {
            const data = await api(`/projects/${flow.projectId}/status`);
            const state = data?.state || {};
            const phase = state.phase;
            if (phase === "review") {
              const scriptData = await api(`/projects/${flow.projectId}/script`).catch(() => null);
              const lines = scriptData?.lines || [];
              const bgm = flow.bgm || autoBgm(lines.join(""));
              if (flow.step !== "review") {
                const task = tasks.find((item) => item.id === taskId) || {};
                setFlow(taskId, {
                  step: "review",
                  bgm,
                  message: `\u811A\u672C\u597D\u4E86\uFF08${lines.length} \u53E5\uFF09\u2192 \u770B\u811A\u672C\uFF0C\u786E\u8BA4\u540E\u51FA\u89C6\u9891`
                });
                if (autoRunRef.current && !flow.autoStarted) {
                  setFlow(taskId, { autoStarted: true, step: "rendering", message: `\u81EA\u52A8\u51FA\u7247\uFF1ABGM\u300C${BGM_LABEL[bgm]}\u300D` });
                  void renderProject(flow.projectId, bgm, task.cover || "").catch((error) => {
                    setFlow(taskId, { step: "review", message: "\u81EA\u52A8\u51FA\u7247\u5931\u8D25\uFF1A" + error.message });
                  });
                }
              }
            } else if (phase === "failed") {
              const reason = String(state.error || state.message || "").trim().split("\n").pop();
              if (flow.step !== "") setFlow(taskId, { step: "", message: "\u5931\u8D25\uFF1A" + reason });
            } else if (phase === "done") {
              if (flow.step !== "done") setFlow(taskId, { step: "done", message: "\u6210\u7247\u597D\u4E86\uFF0C\u53BB\u300C\u7D20\u6750\u300D\u9875\u770B" });
            } else if (phase === "idle") {
              const detail = await api(`/projects/${flow.projectId}`).catch(() => null);
              const artifacts = detail?.project?.artifacts || [];
              const hasVideo = artifacts.some((item) => /\.mp4$/i.test(item?.path || item?.name || ""));
              if (hasVideo && flow.step !== "done") {
                setFlow(taskId, { step: "done", message: "\u6210\u7247\u5DF2\u5728\uFF0C\u70B9\u300C\u770B\u6210\u7247\u300D" });
                continue;
              }
              const scriptData = await api(`/projects/${flow.projectId}/script`).catch(() => null);
              const lines = scriptData?.lines || [];
              if (lines.length) {
                if (flow.step !== "review" && flow.step !== "rendering") {
                  setFlow(taskId, {
                    step: "review",
                    bgm: flow.bgm || autoBgm(lines.join("")),
                    message: `\u811A\u672C\u5DF2\u5728\uFF08${lines.length} \u53E5\uFF09\u2192 \u770B\u811A\u672C\uFF0C\u786E\u8BA4\u540E\u51FA\u89C6\u9891`
                  });
                }
              } else if (flow.step === "scripting") {
                setFlow(taskId, { step: "", message: "\u9879\u76EE\u6CA1\u5728\u8DD1\uFF0C\u70B9\u300C\u5BFC\u5165\u5E76\u89E3\u8BF4\u300D\u91CD\u6765" });
              }
            }
          } catch {
          }
        }
      };
      void tick();
      const timer = setInterval(tick, 5e3);
      return () => {
        stopped = true;
        clearInterval(timer);
      };
    }, [tab]);
    const flowStateOf = (task, flow, index) => {
      const order = { importing: 0, scripting: 1, review: 2, rendering: 3, done: 4 };
      if (!flow?.projectId) return "";
      const at = order[flow.step] ?? 0;
      if (index < at) return "done";
      if (index === at) return "active";
      return "";
    };
    const autoBgm = (text) => {
      const body = String(text || "");
      if (/复仇|打脸|离婚|背叛|渣|撕|耳光|跪下/.test(body)) return "tension";
      if (/甜|宠|心动|吻|告白|结婚|抱/.test(body)) return "warm";
      if (/悬疑|秘密|线索|真相|凶手|阴谋/.test(body)) return "pulse";
      return "tension";
    };
    const episodeOf = (name) => {
      const stem = String(name || "").replace(/\.[^.]+$/, "");
      const match = stem.match(/第\s*(\d{1,4})\s*集/) || stem.match(/\bEP?\s*(\d{1,4})\b/i) || stem.match(/^(\d{1,4})[_\-\s.]/);
      return match ? Number(match[1]) : null;
    };
    const parseEpisodeSpec = (spec) => {
      const wanted = /* @__PURE__ */ new Set();
      for (const part of String(spec || "").split(/[,，、;；\s]+/).filter(Boolean)) {
        const range = part.match(/^(\d{1,4})\s*[-~至]\s*(\d{1,4})$/);
        if (range) {
          const low = Number(range[1]);
          const high = Number(range[2]);
          for (let value = Math.min(low, high); value <= Math.max(low, high); value += 1) wanted.add(value);
        } else if (/^\d{1,4}$/.test(part)) {
          wanted.add(Number(part));
        }
      }
      return wanted;
    };
    const filterBySelection = (items, spec) => {
      const wanted = parseEpisodeSpec(spec);
      if (!wanted.size) return items;
      const picked = items.filter((item) => wanted.has(episodeOf(item.name || item.path)));
      return picked.length ? picked : items;
    };
    const startFlow = async (task) => {
      let dir2 = task.folder || "";
      const selection = String(flows[task.id]?.select || "").trim();
      try {
        if (!dir2) {
          const picked = await chooseFolderDialog({
            title: "\u9009\u62E9\u8FD9\u90E8\u5267\u7684\u539F\u7247\u6587\u4EF6\u5939",
            description: "\u91CC\u9762\u653E \u7B2C1\u96C6.mp4 / \u7B2C2\u96C6.mp4 \u8FD9\u6837\u7684\u6587\u4EF6"
          });
          if (!picked) {
            setFlow(task.id, { step: "", message: "\u5DF2\u53D6\u6D88\uFF1A\u6CA1\u6709\u9009\u62E9\u539F\u7247\u76EE\u5F55" });
            return;
          }
          dir2 = picked;
          setTasks((prev) => prev.map((item) => item.id === task.id ? { ...item, folder: picked } : item));
        }
        setFlow(task.id, { step: "importing", message: "\u626B\u63CF\u539F\u7247\u76EE\u5F55\u2026" });
        const scan2 = await api("/scan", { method: "POST", body: JSON.stringify({ dir: dir2, recursive: true, limit: 80 }) });
        const all = (scan2.materials || []).filter((item) => (item.duration || 0) > 1);
        const materials2 = filterBySelection(all, selection);
        if (!materials2.length) throw new Error(`\u6CA1\u626B\u5230\u89C6\u9891\uFF1A${dir2}`);
        const created = await api("/projects", {
          method: "POST",
          body: JSON.stringify({
            name: selection ? `${task.title}\uFF08${selection}\uFF09` : task.title,
            config: { ...TASK_CONFIG, coverPoster: task.cover || "", episodeSelection: selection },
            materials: materials2
          })
        });
        const project2 = created.project;
        setProject(project2);
        setMaterials(normalizeMaterials(project2.materials || materials2));
        const scope = selection ? `\u9009\u96C6 ${selection}\uFF1A${materials2.length}/${all.length} \u96C6` : `${materials2.length} \u4E2A\u7D20\u6750`;
        setStatus({ phase: "starting", progress: 1, message: `\u5DF2\u5BFC\u5165 ${scope}`, log: [], artifacts: [] });
        setTab("materials");
        setFlow(task.id, {
          step: "scripting",
          projectId: project2.id,
          materials: materials2.length,
          message: `\u5DF2\u5BFC\u5165 ${scope} \u5230\u7D20\u6750\u680F\uFF0C\u6B63\u5728\u51FA\u811A\u672C`
        });
        await api(`/projects/${project2.id}/run`, { method: "POST", body: JSON.stringify({ mode: "review" }) });
        await loadArtifacts(project2.id);
      } catch (error) {
        setFlow(task.id, { step: "", message: "\u5931\u8D25\uFF1A" + error.message });
        fail("\u5BFC\u5165\u5931\u8D25\uFF1A" + error.message);
      }
    };
    const cycleBgm = (task) => {
      const flow = flows[task.id] || {};
      const order = ["tension", "warm", "pulse"];
      const next = order[(order.indexOf(flow.bgm || "tension") + 1) % order.length];
      setFlow(task.id, { bgm: next, message: `BGM\uFF1A${BGM_LABEL[next]}\uFF08\u81EA\u52A8\u63A8\u8350\uFF0C\u53EF\u6362\uFF09` });
    };
    const renderFlow = async (task) => {
      const flow = flows[task.id] || {};
      if (!flow.projectId) return;
      const preset = flow.bgm || "tension";
      try {
        const detail = await api(`/projects/${flow.projectId}`).catch(() => null);
        const current = detail?.project?.config || { ...TASK_CONFIG };
        const next = { ...current, coverPoster: task.cover || current.coverPoster || "" };
        if (flow.bgm) {
          next.bgmMode = "builtin";
          next.bgmPreset = flow.bgm;
        }
        await api(`/projects/${flow.projectId}/update`, { method: "POST", body: JSON.stringify({ config: next }) });
        setFlow(task.id, { step: "rendering", message: flow.bgm ? `\u6309\u300C${BGM_LABEL[preset]}\u300DBGM \u51FA\u7247` : "\u51FA\u89C6\u9891\u4E2D\u2026" });
        setProject({ id: flow.projectId, name: task.title });
        setStatus({ phase: "starting", progress: 1, message: "\u51FA\u89C6\u9891\u4E2D\u2026", log: [], artifacts: [] });
        setTab("materials");
        await api(`/projects/${flow.projectId}/resume`, { method: "POST" });
      } catch (error) {
        setFlow(task.id, { step: "review", message: "\u51FA\u89C6\u9891\u5931\u8D25\uFF1A" + error.message });
        fail("\u51FA\u89C6\u9891\u5931\u8D25\uFF1A" + error.message);
      }
    };
    (0, import_react.useEffect)(() => {
      const phase = status?.phase;
      const projectId = project?.id;
      if (!projectId || !phase) return;
      setFlows((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const [taskId, flow] of Object.entries(prev)) {
          if (flow.projectId !== projectId) continue;
          const ready = phase === "review" || !running && (script?.lines?.length || 0) > 0;
          if (ready && flow.step !== "review" && flow.step !== "done") {
            const bgm = flow.bgm || autoBgm((script?.lines || []).map((line) => line.text || line).join(""));
            next[taskId] = { ...flow, step: "review", bgm, message: `\u811A\u672C\u597D\u4E86\uFF08${script?.lines?.length || 0} \u53E5\uFF09\u2192 \u770B\u811A\u672C\uFF0C\u786E\u8BA4\u540E\u51FA\u89C6\u9891` };
            changed = true;
          }
          if (phase === "done" && flow.step !== "done") {
            next[taskId] = { ...flow, step: "done", message: "\u6210\u7247\u597D\u4E86\uFF0C\u53BB\u300C\u7D20\u6750\u300D\u9875\u770B" };
            changed = true;
          }
          if (phase === "failed" && flow.step !== "") {
            next[taskId] = { ...flow, step: "", message: "\u5931\u8D25\uFF1A" + (status?.message || "") };
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    }, [status?.phase, project?.id, script?.lines, running]);
    (0, import_react.useEffect)(() => {
      if (tab === "tasks") void loadTasks();
    }, [tab]);
    const [scriptTitle, setScriptTitle] = (0, import_react.useState)("");
    const [scriptText, setScriptText] = (0, import_react.useState)("");
    const [scriptInfo, setScriptInfo] = (0, import_react.useState)("");
    const [learned, setLearned] = (0, import_react.useState)([]);
    (0, import_react.useEffect)(() => {
      setScriptText("");
      setScriptTitle("");
      setScriptInfo("");
      setPublish(null);
      setTranscript(null);
    }, [project?.id]);
    const loadScript = async () => {
      if (!project?.id) {
        fail("\u5148\u521B\u5EFA\u6216\u6253\u5F00\u4E00\u4E2A\u9879\u76EE");
        return;
      }
      try {
        const data = await api(`/projects/${project.id}/script`);
        const lines = Array.isArray(data.lines) ? data.lines : [];
        setScriptTitle(data.title || "");
        setScriptText(lines.join("\n"));
        setScriptInfo(`\u5DF2\u8F7D\u5165 ${lines.length} \u53E5 / ${data.chars || 0} \u5B57${data.editedAt ? "\uFF08\u4EBA\u5DE5\u6539\u8FC7\uFF09" : ""}`);
        notify("\u811A\u672C\u5DF2\u8F7D\u5165");
      } catch (error) {
        fail("\u8BFB\u53D6\u811A\u672C\u5931\u8D25\uFF1A" + error.message);
      }
    };
    (0, import_react.useEffect)(() => {
      if (tab !== "script" || !project?.id) return;
      if (running) return;
      if (scriptText.trim()) return;
      void loadScript();
    }, [tab, project?.id, running, status?.phase]);
    const saveScript = async (silent = false) => {
      if (!project?.id) {
        fail("\u5148\u521B\u5EFA\u6216\u6253\u5F00\u4E00\u4E2A\u9879\u76EE");
        return null;
      }
      const lines = scriptText.split("\n").map((text) => text.trim()).filter(Boolean);
      if (!lines.length) {
        fail("\u811A\u672C\u4E3A\u7A7A");
        return null;
      }
      try {
        const res = await api(`/projects/${project.id}/script`, {
          method: "POST",
          body: JSON.stringify({ title: scriptTitle, lines })
        });
        setLearned(Array.isArray(res.learned) ? res.learned : []);
        setScriptInfo(`\u5DF2\u4FDD\u5B58 ${lines.length} \u53E5 / ${lines.join("").length} \u5B57 \xB7 \u672C\u6B21\u6539\u52A8 ${res.changed || 0} \u5904`);
        if (!silent) notify(`\u5DF2\u4FDD\u5B58\uFF1A\u6539\u52A8 ${res.changed || 0} \u5904\uFF0C\u6C89\u6DC0 ${res.learned?.length || 0} \u6761\u6613\u9519\u70B9`);
        return res;
      } catch (error) {
        fail("\u4FDD\u5B58\u811A\u672C\u5931\u8D25\uFF1A" + error.message);
        return null;
      }
    };
    const confirmRender = async () => {
      const saved = await saveScript(true);
      if (!saved) return;
      try {
        await api(`/projects/${project.id}/resume`, { method: "POST" });
        setStatus((prev) => ({ ...prev || {}, phase: "starting", progress: 1, message: "\u6309\u4EBA\u5DE5\u7A3F\u5F00\u6E32" }));
        notify("\u5DF2\u63D0\u4EA4\u6E32\u67D3");
      } catch (error) {
        fail("\u5F00\u6E32\u5931\u8D25\uFF1A" + error.message);
      }
    };
    const startRun = async (mode) => {
      if (!materials.length) {
        fail("\u8BF7\u5148\u6DFB\u52A0\u7D20\u6750\uFF1A\u5207\u5230\u300C\u7D20\u6750\u300D\u6807\u7B7E\u586B\u5199\u76EE\u5F55\u540E\u626B\u63CF\uFF0C\u6216\u70B9\u300C\u6DFB\u52A0\u6587\u4EF6\u300D");
        goTab("materials");
        return;
      }
      const effective = config.sourceMode === "script_only" ? "plan" : mode;
      const count = clamp(Math.round(Number(config.projectCount) || 1), 1, 10);
      setBusy(effective);
      setStatus({ phase: "starting", progress: 0, message: "\u6B63\u5728\u521B\u5EFA\u9879\u76EE\u2026", log: [], artifacts: [] });
      let currentId = project?.id || "";
      try {
        if (count > 1 && effective === "full") {
          await startBatch(count, effective);
        } else {
          const current = await ensureProject();
          currentId = current.id;
          await api(`/projects/${current.id}/run`, {
            method: "POST",
            body: JSON.stringify({ mode: effective, config, materials })
          });
          setStatus((prev) => ({ ...prev || {}, phase: "starting", progress: 1, message: "\u542F\u52A8\u7BA1\u7EBF" }));
        }
        const list = await apiSoft("/projects", void 0, null);
        if (list && Array.isArray(list.projects)) setProjects(list.projects);
      } catch (error) {
        const raw = String(error?.message || error);
        let live = null;
        if (currentId) {
          const res = await api(`/projects/${currentId}/status`).catch(() => null);
          live = res && res.state ? res.state : null;
        }
        if (live && RUN_PHASES.has(live.phase)) {
          setStatus(live);
          fail(
            `\u8BE5\u9879\u76EE\u6B63\u5728\u751F\u6210\u4E2D\uFF08${live.phase} ${Math.round(Number(live.progress) || 0)}%\uFF09\uFF1A${live.message || "\u5904\u7406\u4E2D"}\u3002\u8BF7\u7B49\u5F85\u8FDB\u5EA6\u66F4\u65B0\uFF1B\u5982\u9700\u91CD\u65B0\u751F\u6210\uFF0C\u5148\u5728\u8FD0\u884C\u65E5\u5FD7\u91CC\u70B9\u300C\u53D6\u6D88\u4EFB\u52A1\u300D\u3002`
          );
        } else {
          setStatus(null);
          if (/409|任务正在运行/.test(raw)) {
            fail(
              "\u542F\u52A8\u5931\u8D25\uFF1AHost \u4ECD\u8BB0\u5F55\u8BE5\u9879\u76EE\u6709\u4EFB\u52A1\u5728\u8DD1\uFF0C\u4F46\u5B9E\u9645\u5DF2\u65E0\u8FDB\u7A0B\uFF08\u9648\u65E7\u8BB0\u5F55\uFF09\u3002\u8BF7\u5B8C\u5168\u9000\u51FA\u5E76\u91CD\u542F DSH Desktop \u540E\u518D\u8BD5\uFF0C\u6216\u76F4\u63A5\u65B0\u5EFA\u4E00\u4E2A\u9879\u76EE\u751F\u6210\u3002"
            );
          } else {
            fail("\u542F\u52A8\u5931\u8D25\uFF1A" + raw);
          }
        }
      } finally {
        setBusy("");
      }
    };
    const startBatch = async (count, mode) => {
      const name = projectName();
      try {
        const data = await api("/batch", {
          method: "POST",
          body: JSON.stringify({ name, config, materials, count })
        });
        const list = Array.isArray(data.projects) ? data.projects : [];
        setProjects((prev) => [...list.map((item) => ({ ...item, materials: materials.length, status: "running" })), ...prev]);
        if (list[0]) {
          setProject({ ...list[0], config, materials });
          setStatus({ phase: "starting", progress: 0, message: `\u6279\u91CF\u6392\u961F ${list.length} \u4E2A\u9879\u76EE`, log: [], artifacts: [] });
        }
        notify(`\u5DF2\u63D0\u4EA4 ${list.length || count} \u4E2A\u9879\u76EE\u7684\u6279\u91CF\u4EFB\u52A1`);
      } catch (error) {
        notify("\u6279\u91CF\u63A5\u53E3\u4E0D\u53EF\u7528\uFF0C\u6539\u7528\u9010\u4E2A\u521B\u5EFA\u2026");
        let first = null;
        for (let index = 0; index < count; index += 1) {
          const created = await api("/projects", {
            method: "POST",
            body: JSON.stringify({ name: `${name}\uFF08${index + 1}\uFF09`, config, materials })
          });
          await api(`/projects/${created.project.id}/run`, {
            method: "POST",
            body: JSON.stringify({ mode, config, materials })
          });
          if (!first) first = created.project;
        }
        if (first) {
          setProject(first);
          setStatus({ phase: "starting", progress: 0, message: `\u5DF2\u521B\u5EFA ${count} \u4E2A\u9879\u76EE\uFF08\u9010\u6761\u6392\u961F\uFF09`, log: [], artifacts: [] });
        }
      }
    };
    const previewTts = async () => {
      setTtsMsg("\u6B63\u5728\u5408\u6210\u8BD5\u542C\u2026");
      try {
        const data = await api("/tts/preview", {
          method: "POST",
          body: JSON.stringify({
            text: "\u8FD9\u53E5\u8BDD\u7528\u6765\u8BD5\u542C\u5F53\u524D\u914D\u97F3\u6548\u679C\uFF0C\u97F3\u8272\u3001\u8BED\u901F\u3001\u97F3\u91CF\u4E0E\u97F3\u8C03\u90FD\u4F1A\u751F\u6548\u3002",
            voice: config.voice,
            rate: config.rate,
            pitch: config.pitch,
            volume: config.volume
          })
        });
        const url = data?.url || "";
        if (!url) throw new Error("\u8FD4\u56DE\u4E2D\u6CA1\u6709 url");
        setTtsUrl(mediaUrl(url));
        setTtsMsg("");
      } catch (error) {
        setTtsUrl("");
        setTtsMsg(`\u8BD5\u542C\u4E0D\u53EF\u7528\uFF1A${error.message}\uFF08Host \u672A\u63D0\u4F9B /tts/preview \u65F6\u5C5E\u9884\u671F\uFF09`);
      }
    };
    const previewBgm = async () => {
      setBgmMsg("\u6B63\u5728\u5408\u6210\u8BD5\u542C\u2026");
      try {
        const data = await api("/bgm/preview", {
          method: "POST",
          body: JSON.stringify({ preset: config.bgmPreset, volume: config.bgmVolume, seconds: 8 })
        });
        const url = data?.url || "";
        if (!url) throw new Error("\u8FD4\u56DE\u4E2D\u6CA1\u6709 url");
        setBgmUrl(mediaUrl(url));
        setBgmMsg("");
      } catch (error) {
        setBgmUrl("");
        setBgmMsg(`\u8BD5\u542C\u4E0D\u53EF\u7528\uFF1A${error.message}\uFF08Host \u672A\u63D0\u4F9B /bgm/preview \u65F6\u5C5E\u9884\u671F\uFF09`);
      }
    };
    const templateOptions = (0, import_react.useMemo)(
      () => [
        ...templates.map((item) => [item.id, item.name]),
        ...customTemplates.map((item) => [`custom:${item.id}`, item.name])
      ],
      [templates, customTemplates]
    );
    const applyTemplate = (value) => {
      const applySubPatch = (subtitlePatch) => {
        const patch2 = { ...subtitlePatch || {} };
        if (patch2.position && config.subtitle.maskOriginal) patch2.position = "mask";
        setSub(patch2);
      };
      if (String(value).startsWith("custom:")) {
        const found2 = customTemplates.find((item) => `custom:${item.id}` === value);
        if (found2) {
          set({ template: value });
          if (found2.subtitle) applySubPatch(found2.subtitle);
          const patch2 = normalizeTemplateBgm(found2.bgm);
          if (patch2) set(patch2);
          notify(`\u5DF2\u5957\u7528\u81EA\u5B9A\u4E49\u6A21\u677F\u300C${found2.name}\u300D`);
        }
        return;
      }
      const found = templates.find((item) => item.id === value);
      set({ template: value });
      if (found?.subtitle && Object.keys(found.subtitle).length) applySubPatch(found.subtitle);
      const patch = normalizeTemplateBgm(found?.bgm);
      if (patch) set(patch);
      if (value !== "none") notify(`\u5DF2\u5957\u7528\u6A21\u677F\u300C${found?.name || value}\u300D\uFF1A\u5B57\u5E55\u6837\u5F0F\u4E0E BGM \u9884\u8BBE\u5DF2\u8986\u76D6`);
    };
    const saveCustomTemplate = () => {
      const next = [
        {
          id: `t${Date.now().toString(36)}`,
          name: `\u81EA\u5B9A\u4E49\u6A21\u677F ${customTemplates.length + 1}`,
          subtitle: { ...config.subtitle },
          bgm: {
            bgmMode: config.bgmMode,
            bgmPreset: config.bgmPreset,
            bgmVolume: config.bgmVolume,
            bgmFadeIn: config.bgmFadeIn,
            bgmFadeOut: config.bgmFadeOut,
            bgmDuck: config.bgmDuck
          }
        },
        ...customTemplates
      ].slice(0, 8);
      setCustomTemplates(next);
      try {
        window.localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(next));
      } catch {
      }
      notify(`\u5DF2\u4FDD\u5B58\u300C${next[0].name}\u300D\u5230\u672C\u5730\u6A21\u677F`);
    };
    const modelOptions = (0, import_react.useMemo)(() => {
      if (!models.length) return [[config.model, config.model || "deepseek-account/deepseek-flash"]];
      return models.map((item) => [item.id || item.name, item.name || item.id]);
    }, [models, config.model]);
    const subtitleOptions = SUBTITLE_MODES;
    const materialLabel = SUBTITLE_MODE_LABEL[config.subtitleMode] || "\u81EA\u52A8\u8BC6\u522B\u5B57\u5E55";
    return /* @__PURE__ */ import_react.default.createElement("div", { className: `app ${collapsed ? "collapsed" : ""}` }, /* @__PURE__ */ import_react.default.createElement("aside", { className: "sidebar" }, collapsed ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "expandbtn", "aria-label": "\u5C55\u5F00\u8BBE\u7F6E\u680F", onClick: () => setCollapsed(false) }, "\u2630") : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "sb-head" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "sb-back", "aria-label": "\u6536\u8D77\u8BBE\u7F6E\u680F", onClick: () => setCollapsed(true) }, "\u2039"), /* @__PURE__ */ import_react.default.createElement("h1", { className: "sb-title" }, "AI \u667A\u80FD\u89C6\u9891\u89E3\u8BF4"), /* @__PURE__ */ import_react.default.createElement("div", { className: "sb-sub" }, "\u9002\u5408\u77ED\u5267\u3001\u5F71\u89C6\u3001\u7EAA\u5F55\u7247\u3001\u79D1\u666E\u89C6\u9891\uFF0C\u4E00\u952E\u751F\u6210\u89E3\u8BF4\u6210\u7247"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "sb-tut",
        onClick: () => {
          window.open("https://www.bilibili.com", "_blank", "noreferrer");
          notify("\u6559\u7A0B\u5F85\u63A5\u5165");
        }
      },
      /* @__PURE__ */ import_react.default.createElement("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("rect", { x: "1", y: "3", width: "14", height: "10", rx: "2.4", stroke: "currentColor", strokeWidth: "1.4" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "M6.6 6.2l3.2 1.8-3.2 1.8V6.2z", fill: "currentColor" })),
      "\u89C6\u9891\u6559\u7A0B"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "titlebar" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        value: config.title || "",
        placeholder: "\u8BF7\u8F93\u5165\u9879\u76EE\u6807\u9898",
        "aria-label": "\u9879\u76EE\u6807\u9898",
        onChange: (event) => set({ title: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "tags" }, tagText)), /* @__PURE__ */ import_react.default.createElement("section", { className: "card" }, /* @__PURE__ */ import_react.default.createElement("h2", { className: "card-title" }, "\u6587\u6848\u6765\u6E90"), /* @__PURE__ */ import_react.default.createElement("div", { className: "srcs" }, [
      ["custom", "\u81EA\u5B9A\u4E49", "\u4F7F\u7528\u60A8\u8F93\u5165\u7684\u89C6\u9891\u89E3\u8BF4\u6587\u6848\uFF0CAI\u5206\u6790\u7D20\u6750\u5185\u5BB9\uFF0C\u4E00\u952E\u5339\u914D\u753B\u9762"],
      ["auto", "AI\u81EA\u52A8\u89E3\u8BF4", "AI\u81EA\u52A8\u5206\u6790\u7D20\u6750\u5185\u5BB9\uFF0C\u64B0\u5199\u5408\u9002\u7684\u89E3\u8BF4\u6587\u6848\uFF0C\u5E76\u5339\u914D\u753B\u9762"],
      ["script_only", "\u4EC5\u751F\u6210\u6587\u6848", "AI\u81EA\u52A8\u5206\u6790\u7D20\u6750\u5185\u5BB9\uFF0C\u5C06\u4EC5\u521B\u5EFA\u9879\u76EE\uFF0C\u5E76\u751F\u6210\u89E3\u8BF4\u6587\u6848"]
    ].map(([id, title, desc]) => /* @__PURE__ */ import_react.default.createElement(
      "div",
      {
        key: id,
        className: `srccard ${config.sourceMode === id ? "on" : ""}`,
        role: "button",
        tabIndex: 0,
        onClick: () => set({ sourceMode: id }),
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") set({ sourceMode: id });
        }
      },
      /* @__PURE__ */ import_react.default.createElement("b", null, title),
      /* @__PURE__ */ import_react.default.createElement("span", { className: "srcdesc" }, desc),
      config.sourceMode === id ? /* @__PURE__ */ import_react.default.createElement("i", { className: "tick" }, "\u2713") : null
    ))), config.sourceMode === "custom" ? /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { marginTop: 10 },
        placeholder: "\u7C98\u8D34/\u8F93\u5165\u89E3\u8BF4\u6587\u6848\uFF0C\u6309\u53E5\u53F7\u3001\u95EE\u53F7\u6216\u6362\u884C\u5206\u53E5",
        value: config.customScript,
        onChange: (event) => set({ customScript: event.target.value })
      }
    ) : null), /* @__PURE__ */ import_react.default.createElement("section", { className: "card" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u89E3\u8BF4\u6A21\u5F0F"), /* @__PURE__ */ import_react.default.createElement(
      Seg,
      {
        value: config.narrationMode,
        onChange: (value) => set({ narrationMode: value }),
        options: [["full", "\u5168\u89E3\u8BF4"], ["insert", "\u539F\u7247\u7A7F\u63D2"]]
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u65F6\u95F4\u7EBF\u6A21\u5F0F"), /* @__PURE__ */ import_react.default.createElement(
      Seg,
      {
        value: config.timelineMode || "normal",
        onChange: (value) => set({ timelineMode: value }),
        options: [["normal", "\u666E\u901A"], ["source_locked", "\u56FA\u5B9A\u65F6\u957F\uFF08\u5355\u7D20\u6750\uFF09"]]
      }
    ), config.narrationMode === "insert" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u539F\u7247\u7A7F\u63D2\u5BC6\u5EA6"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.addOriginalDensity || "auto",
        onChange: (value) => set({ addOriginalDensity: value }),
        options: [["auto", "\u81EA\u52A8"], ["low", "\u4F4E"], ["middle", "\u4E2D"], ["high", "\u9AD8"]],
        ariaLabel: "\u539F\u7247\u7A7F\u63D2\u5BC6\u5EA6"
      }
    )) : null, /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u5236\u4F5C\u98CE\u683C"), /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u9898\u6750"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.genre || "drama",
        onChange: (value) => set({ genre: value }),
        options: GENRES.map(([id, name]) => [id, name]),
        ariaLabel: "\u9898\u6750"
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "descbox" }, (GENRES.find(([id]) => id === (config.genre || "drama")) || GENRES[0])[2]), /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u5199\u4F5C\u624B\u6CD5"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.writingStyle,
        onChange: (value) => set({ writingStyle: value }),
        options: WRITING_STYLES.map(([id, name]) => [id, name]),
        ariaLabel: "\u5199\u4F5C\u624B\u6CD5"
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "descbox" }, (WRITING_STYLES.find(([id]) => id === config.writingStyle) || WRITING_STYLES[0])[2]), /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u6587\u6848\u98CE\u683C"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.copyStyle,
        onChange: (value) => set({ copyStyle: value }),
        options: COPY_STYLES,
        ariaLabel: "\u6587\u6848\u98CE\u683C"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u89C6\u9891\u65F6\u957F"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.videoDuration || "auto",
        onChange: (value) => set({ videoDuration: value }),
        options: VIDEO_DURATIONS,
        ariaLabel: "\u89C6\u9891\u65F6\u957F"
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: -4, marginBottom: 6 } }, "\u9009\u300C\u81EA\u52A8\u300D\u65F6\u6309\u7D20\u6750\u96C6\u6570\u5B9A\u65F6\u957F\uFF0C\u4E0D\u7528\u586B\u5B57\u6570\uFF1A", (() => {
      const plan = planForEpisodes((materials || []).length);
      if (!plan) return " \u5148\u52A0\u7D20\u6750\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u9884\u8BA1\u65F6\u957F";
      return ` \u73B0\u5728 ${plan.episodes} \u96C6 \u2192 \u65C1\u767D\u7EA6 ${plan.label}\uFF08${plan.chars} \u5B57\uFF09\uFF0C\u7ED3\u6784\u300C${plan.template}\u300D\uFF0C${plan.parts > 1 ? `\u62C6 ${plan.parts} \u6761` : "\u5355\u6761"}`;
    })()), /* @__PURE__ */ import_react.default.createElement("div", { className: "trow" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "trowhead" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u81EA\u52A8\u7206\u6B3E\u5F00\u5934"), /* @__PURE__ */ import_react.default.createElement(Switch, { on: !!config.hotOpening, onChange: (value) => set({ hotOpening: value }), label: "\u81EA\u52A8\u7206\u6B3E\u5F00\u5934" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u542F\u7528\u540E\uFF0C\u81EA\u52A8\u4E3A\u89C6\u9891\u6DFB\u52A0\u539F\u753B\u9762\u7206\u6B3E\u5F00\u5934")), /* @__PURE__ */ import_react.default.createElement("div", { className: "trow" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "trowhead" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u81EA\u52A8\u89D2\u8272\u540D\u79F0"), /* @__PURE__ */ import_react.default.createElement(Switch, { on: !!config.autoRoleNames, onChange: (value) => set({ autoRoleNames: value }), label: "\u81EA\u52A8\u89D2\u8272\u540D\u79F0" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u542F\u7528\u540E\uFF0C\u5728\u89E3\u8BF4\u6587\u6848\u4E2D\uFF0C\u5C06\u81EA\u52A8\u4E3A\u5267\u60C5\u89D2\u8272\u8FDB\u884C\u65B0\u79F0\u547C\u7684\u8BBE\u8BA1")), /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u89C6\u9891\u6807\u9898\u8BBE\u7F6E"), /* @__PURE__ */ import_react.default.createElement("div", { className: "two" }, /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.titleMode,
        onChange: (value) => set({ titleMode: value }),
        options: [["auto", "\u81EA\u52A8"], ["manual", "\u624B\u52A8"]],
        ariaLabel: "\u6807\u9898\u6765\u6E90"
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.titleWordCount || config.titleChars || "20-25",
        onChange: (value) => set({ titleWordCount: value, titleChars: value }),
        options: TITLE_WORD_COUNTS,
        ariaLabel: "\u6807\u9898\u5B57\u6570"
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.titleCreationFormula || "\u81EA\u52A8",
        onChange: (value) => set({ titleCreationFormula: value }),
        options: TITLE_FORMULAS,
        ariaLabel: "\u6807\u9898\u516C\u5F0F"
      }
    )), config.titleMode === "manual" ? /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti",
        style: { marginTop: 10 },
        placeholder: "\u8F93\u5165\u89C6\u9891\u6807\u9898",
        value: config.titleText || "",
        onChange: (event) => set({ titleText: event.target.value })
      }
    ) : null, /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u5185\u5BB9\u5F15\u5BFC"), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        placeholder: "\u89C6\u9891\u80CC\u666F\u7B80\u4ECB",
        value: config.contentGuide || "",
        onChange: (event) => set({ contentGuide: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u586B\u5199\u5267\u60C5\u80CC\u666F/\u4EBA\u7269\u5173\u7CFB/\u5E73\u53F0\u504F\u597D\uFF0CAI \u4F1A\u636E\u6B64\u8C03\u6574\u89E3\u8BF4\u89D2\u5EA6\uFF08\u53EF\u7559\u7A7A\uFF09"), /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u89C6\u9891\u80CC\u666F / \u5267\u96C6\u4FE1\u606F / \u53C2\u8003\u6587\u6848"), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        placeholder: "\u5199\u6E05\u4EBA\u7269\u5173\u7CFB\u4E0E\u5173\u952E\u4E8B\u5B9E\uFF0C\u4F8B\u5982\uFF1A\u4E08\u592B\uFF08\u7537\u4EBA\uFF09\u3001\u59BB\u5B50\uFF1B\u524D\u7537\u53CB\u662F\u59BB\u5B50\u7684\u524D\u7537\u53CB\uFF1B\u5728\u9910\u5385\u7B49\u4E24\u4E2A\u5C0F\u65F6\u7684\u662F\u4E08\u592B\uFF1B\u4E08\u592B\u63D0\u51FA\u5047\u79BB\u5A5A\u3001\u540E\u6765\u5356\u623F\u642C\u8D70",
        value: config.videoBackground || "",
        onChange: (event) => set({ videoBackground: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u5EFA\u8BAE\u5199\u6E05\uFF1A\u8C01\u662F\u59BB\u5B50\u7684\u524D\u7537\u53CB\u3001\u8C01\u7B49\u4E86\u4E24\u4E2A\u5C0F\u65F6\u3001\u8C01\u63D0\u51FA\u5047\u79BB\u5A5A/\u5356\u623F\u3002AI \u4F1A\u628A\u5B83\u4F5C\u4E3A\u5FC5\u987B\u9075\u5B88\u7684\u521B\u4F5C\u4F9D\u636E\uFF0C\u907F\u514D\u628A\u52A8\u4F5C\u5B89\u5230\u9519\u8BEF\u7684\u4EBA\u8EAB\u4E0A\u3002"), /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u5267\u60C5\u786C\u4E8B\u5B9E\uFF08\u6BCF\u884C\u4E00\u6761\uFF0C\u4F18\u5148\u7EA7\u6700\u9AD8\uFF09"), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        placeholder: "\u9910\u5385\u7B49\u4E24\u5C0F\u65F6=\u4E08\u592B\u65B9\u627F\u8FDC\n\u623F\u8F66\u5B58\u6B3E\u5F52=\u65B9\u627F\u8FDC\n\u8C01\u7ED9\u8C01\u9053\u6B49=\u65B9\u627F\u8FDC\u7ED9\u675C\u9E23\u5B89\u9053\u6B49",
        value: config.factOverrides || "",
        onChange: (event) => set({ factOverrides: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u7528\u300C\u95EE\u9898=\u7B54\u6848\u300D\u4E00\u884C\u4E00\u6761\u3002\u8BC6\u522B\u9519\u4E86\u4E5F\u6309\u8FD9\u91CC\u6539\uFF1A\u7528\u4E8E\u300C\u8C01\u7B49\u4E86\u4E24\u5C0F\u65F6\u300D\u300C\u623F\u4EA7\u5F52\u8C01\u300D\u300C\u8C01\u7ED9\u8C01\u9053\u6B49\u300D\u8FD9\u7C7B\u53CD\u590D\u5199\u53CD\u7684\u4E8B\u5B9E\u3002"), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { marginTop: 8 },
        placeholder: "\u5267\u96C6\u4FE1\u606F\uFF1A\u7B2C\u51E0\u96C6\u3001\u524D\u540E\u5267\u60C5\uFF08\u77ED\u5267\u5EFA\u8BAE\u586B\u5199\uFF0C\u53EF\u7559\u7A7A\uFF09",
        value: config.videoSerialInfo || "",
        onChange: (event) => set({ videoSerialInfo: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { marginTop: 8 },
        placeholder: "\u53C2\u8003\u6587\u6848\uFF1A\u7C98\u8D34\u5E0C\u671B AI \u6A21\u4EFF\u98CE\u683C\u7684\u89E3\u8BF4\u6587\u6848\uFF08\u53EA\u5B66\u98CE\u683C\uFF0C\u4E0D\u7167\u6284\uFF09",
        value: config.referenceText || "",
        onChange: (event) => set({ referenceText: event.target.value })
      }
    )), /* @__PURE__ */ import_react.default.createElement("details", { className: "card fold" }, /* @__PURE__ */ import_react.default.createElement("summary", null, "\u9879\u76EE\u4E0E\u8FD0\u884C"), /* @__PURE__ */ import_react.default.createElement("div", { className: "foldbody" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "foldrow" }, /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: project?.id || "",
        onChange: (value) => value ? openProject(value) : newProject(),
        options: [["", "\u2014 \u65B0\u5EFA\u9879\u76EE \u2014"], ...projects.map((item) => [item.id, item.name])],
        ariaLabel: "\u5386\u53F2\u9879\u76EE"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "foldbtns" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: removeProject, disabled: !project }, "\u5220\u9664\u5F53\u524D\u9879\u76EE"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: newProject }, "\u65B0\u5EFA\u9879\u76EE"), running ? /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini danger", onClick: cancelRun }, "\u53D6\u6D88\u4EFB\u52A1") : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "health" }, /* @__PURE__ */ import_react.default.createElement("span", { className: `dot ${boot?.ffmpegReady ? "ok" : "bad"}` }), " ffmpeg", /* @__PURE__ */ import_react.default.createElement("span", { className: `dot ${boot?.pythonReady ? "ok" : "bad"}`, style: { marginLeft: 10 } }), " python", /* @__PURE__ */ import_react.default.createElement("span", { className: "healthpath", title: boot?.dataRoot || "" }, boot?.dataRoot || "\u6570\u636E\u76EE\u5F55\u672A\u77E5")), /* @__PURE__ */ import_react.default.createElement("div", { className: "loghead" }, "\u8FD0\u884C\u65E5\u5FD7", /* @__PURE__ */ import_react.default.createElement("span", { className: "logphase" }, status ? `${status.phase} \xB7 ${status.progress || 0}%` : "\u672A\u8FD0\u884C")), /* @__PURE__ */ import_react.default.createElement("pre", { className: "log" }, (status?.log || []).slice(-20).join("\n") || "\uFF08\u7B49\u5F85\u4EFB\u52A1\uFF09"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "workspace" }, banner ? /* @__PURE__ */ import_react.default.createElement("div", { className: "banner", role: "alert" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "bannertext" }, banner), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "bannerx", "aria-label": "\u5173\u95ED\u63D0\u793A", onClick: () => setBanner("") }, "\u2715")) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "tabs", role: "tablist" }, TABS.map(([id, label]) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        key: id,
        type: "button",
        role: "tab",
        "aria-selected": tab === id,
        className: `tab ${tab === id ? "on" : ""}`,
        onClick: () => goTab(id)
      },
      label
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "tabpane" }, status && (running || status.phase === "failed") ? /* @__PURE__ */ import_react.default.createElement("div", { className: "runpanel" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "runhead" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "runphase" }, status.phase), /* @__PURE__ */ import_react.default.createElement("span", { className: "runmsg" }, status.message || ""), /* @__PURE__ */ import_react.default.createElement("span", { className: "runpct" }, status.progress || 0, "%")), /* @__PURE__ */ import_react.default.createElement("div", { className: "pbar" }, /* @__PURE__ */ import_react.default.createElement("i", { style: { width: `${clamp(Number(status.progress) || 0, 0, 100)}%` } })), status.error ? /* @__PURE__ */ import_react.default.createElement("div", { className: "runerr" }, status.error) : null, /* @__PURE__ */ import_react.default.createElement("pre", { className: "log runlog" }, (status.log || []).slice(-12).join("\n") || "\uFF08\u7B49\u5F85\u65E5\u5FD7\uFF09")) : null, !running && tab !== "materials" && openArtifacts.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "runpanel" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "runhead" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "runphase" }, status?.phase === "plan" ? "\u6587\u6848\u5DF2\u751F\u6210" : "\u4EFB\u52A1\u4EA7\u7269"), /* @__PURE__ */ import_react.default.createElement("span", { className: "runmsg" }, openArtifacts.length, " \u4E2A\u6587\u4EF6 \xB7 ", project?.name || "")), /* @__PURE__ */ import_react.default.createElement(Artifacts, { projectId: project?.id, items: openArtifacts })) : null, tab === "basic" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "strip-head" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "striplabel" }, "\u5DF2\u9009\u62E9 ", /* @__PURE__ */ import_react.default.createElement("b", null, materials.length), "/30 \u4E2A\u7D20\u6750"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: () => {
      setMaterials([]);
      setSelPath("");
    } }, "\u6E05\u7A7A\u7D20\u6750")), materials.length === 0 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "strip-empty", onClick: () => goTab("materials") }, "\u70B9\u51FB\u300C\u7D20\u6750\u300D\u6807\u7B7E\u6DFB\u52A0\u89C6\u9891") : /* @__PURE__ */ import_react.default.createElement("div", { className: "strip" }, materials.map((item) => /* @__PURE__ */ import_react.default.createElement(
      MaterialCard,
      {
        key: item.path,
        item,
        label: materialLabel,
        active: selPath === item.path,
        onRemove: removeMaterial,
        onSelect: (path) => setSelPath((prev) => prev === path ? "" : path)
      }
    ))), selectedMaterial ? /* @__PURE__ */ import_react.default.createElement("div", { className: "mpath" }, selectedMaterial.path) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "params-head" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "est" }, /* @__PURE__ */ import_react.default.createElement(InfoIcon, null), "\u4EFB\u52A1\u9884\u4F30\u6D88\u8017 ", /* @__PURE__ */ import_react.default.createElement("b", null, estimate.total), " \u70B9\u6570")), /* @__PURE__ */ import_react.default.createElement("div", { className: "params" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7D20\u6750\u8BED\u79CD"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.sourceLang,
        onChange: (value) => set({ sourceLang: value }),
        options: SOURCE_LANGS,
        ariaLabel: "\u7D20\u6750\u8BED\u79CD"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7D20\u6750\u89C6\u9891\u5B57\u5E55"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.subtitleMode,
        onChange: (value) => set({ subtitleMode: value }),
        options: subtitleOptions,
        ariaLabel: "\u7D20\u6750\u89C6\u9891\u5B57\u5E55"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell", title: "\u81EA\u52A8\u88C1\u6389\u7247\u5934\u7247\u5C3E\u5404 3 \u79D2" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7D20\u6750\u7247\u5934\u7247\u5C3E\u9650\u5236"), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.trimIntroOutro,
        onChange: (value) => set({ trimIntroOutro: value, enableMaterialTrimLimit: value }),
        label: "\u7D20\u6750\u7247\u5934\u7247\u5C3E\u9650\u5236"
      }
    )), config.trimIntroOutro ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7247\u5934\u79D2\u6570"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti",
        type: "number",
        min: 0,
        step: 0.1,
        value: config.materialTrimHeadSec || 0,
        onChange: (event) => set({ materialTrimHeadSec: Number(event.target.value) || 0, enableMaterialTrimLimit: true })
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7247\u5C3E\u79D2\u6570"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti",
        type: "number",
        min: 0,
        step: 0.1,
        value: config.materialTrimTailSec || 0,
        onChange: (event) => set({ materialTrimTailSec: Number(event.target.value) || 0, enableMaterialTrimLimit: true })
      }
    ))) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8F93\u51FA\u8BED\u79CD"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.outputLang,
        onChange: (value) => set({ outputLang: value }),
        options: OUTPUT_LANGS,
        ariaLabel: "\u8F93\u51FA\u8BED\u79CD"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6587\u6848\u751F\u6210\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.model,
        onChange: (value) => set({ model: value }),
        options: modelOptions,
        ariaLabel: "\u6587\u6848\u751F\u6210\u6A21\u578B"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6A21\u578B\u6863\u4F4D\uFF08\u8BA1\u8D39\u53E3\u5F84\uFF09"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.textModelId || "fast-model-flash",
        onChange: (value) => set({ textModelId: value }),
        options: TEXT_MODEL_TIERS,
        ariaLabel: "\u6A21\u578B\u6863\u4F4D"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "pnote plain" }, "\u6587\u6848\u751F\u6210 ", /* @__PURE__ */ import_react.default.createElement("b", { className: "gold" }, TEXT_MODEL_UNIT[config.textModelId] || charsPerPoint), " \u5B57 \u6D88\u8017 ", /* @__PURE__ */ import_react.default.createElement("b", { className: "gold" }, "1"), " \u70B9\u6570")), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u7D20\u6750\u7D22\u5F15\u8D28\u91CF"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.indexQuality,
        onChange: (value) => {
          const wasAuto = (config.whisperModel || "auto") === "auto";
          set({ indexQuality: value, whisperModel: "auto" });
          if (!wasAuto) notify(`\u7D22\u5F15\u8D28\u91CF\u5DF2\u5207\u6362\uFF0C\u8BED\u97F3\u8BC6\u522B\u6A21\u578B\u91CD\u7F6E\u4E3A auto\uFF08${QUALITY[value]?.whisper || "small"}\uFF09`);
        },
        options: Object.entries(QUALITY).map(([id, item]) => [id, item.label]),
        ariaLabel: "\u7D20\u6750\u7D22\u5F15\u8D28\u91CF"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "pcell span2" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "pnote plain" }, quality.desc))), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u9AD8\u8D28\u91CF\u5185\u5BB9\u6A21\u5F0F"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rctl" }, /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.highQuality,
        onChange: (value) => set({ highQuality: value }),
        label: "\u9AD8\u8D28\u91CF\u5185\u5BB9\u6A21\u5F0F"
      }
    )), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u542F\u7528\u540E\uFF0C\u6587\u6848\u8F93\u51FA\u4F1A\u66F4\u52A0\u7A33\u5B9A\uFF0C\u6587\u6848\u751F\u6210\u7684\u70B9\u6570\u8D39\u7528\u5C06\u4F1A \xD72\uFF1B\u6CE8\u610F\uFF1A\u8BE5\u529F\u80FD\u76EE\u524D\u4E3A\u6D4B\u8BD5\u9636\u6BB5\uFF0C\u8BF7\u8C28\u614E\u5F00\u542F")), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u5B89\u5168\u5BA1\u67E5\u6A21\u5F0F"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rctl" }, /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.safetyReview,
        onChange: (value) => set({ safetyReview: value }),
        label: "\u5B89\u5168\u5BA1\u67E5\u6A21\u5F0F"
      }
    )), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u542F\u7528\u540E\uFF0CAI\u5C06\u81EA\u52A8\u63A7\u5236\u5185\u5BB9\u751F\u6210\u7684\u5408\u89C4\u6027\uFF0C\u4F1A\u5C3D\u91CF\u907F\u514D\u4E0D\u7B26\u5408\u53D1\u5E03\u89C4\u8303\u7684\u5185\u5BB9")), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u9AD8\u5339\u914D\u6A21\u5F0F"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rctl" }, /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.highMatchMode,
        onChange: (value) => set({ highMatchMode: value }),
        label: "\u9AD8\u5339\u914D\u6A21\u5F0F"
      }
    )), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5F00\u542F\u540E\u6309\u53F0\u8BCD\u8BED\u4E49\u4E3A\u6BCF\u53E5\u6587\u6848\u5339\u914D\u6700\u8D34\u5408\u7684\u955C\u5934\uFF1B\u5173\u95ED\u5219\u6309\u8FDB\u5EA6\u987A\u5E8F\u5747\u644A\u7D20\u6750")), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u521B\u5EFA\u9879\u76EE\u6570\u91CF"), /* @__PURE__ */ import_react.default.createElement("span", { className: "rctl" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "numinput",
        type: "number",
        min: 1,
        max: 10,
        value: config.projectCount,
        onChange: (event) => set({ projectCount: clamp(Number(event.target.value) || 1, 1, 10) }),
        "aria-label": "\u521B\u5EFA\u9879\u76EE\u6570\u91CF"
      }
    )), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u4F7F\u7528\u5F53\u524D\u7D20\u6750\u548C\u8BBE\u7F6E\u521B\u5EFA\u591A\u4E2A\u72EC\u7ACB\u9879\u76EE\uFF0C\u9879\u76EE\u540D\u79F0\u4F1A\u81EA\u52A8\u6DFB\u52A0\u5E8F\u53F7\uFF0C\u6700\u591A 10 \u4E2A")), /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("p", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "nlabel" }, "\u529F\u80FD\u8BF4\u660E\uFF1A"), /* @__PURE__ */ import_react.default.createElement("br", null), "1. \u53EA\u9700\u4E0A\u4F20\u89C6\u9891\u548C\u6587\u5B57\u811A\u672C\uFF0CAI \u5C31\u80FD\u81EA\u52A8\u4E00\u952E\u4E3A\u4F60\u751F\u6210\u89E3\u8BF4\u89C6\u9891\u3002\u65E0\u8BBA\u662F\u5F71\u89C6\u5267\u3001\u7EAA\u5F55\u7247\u8FD8\u662F\u79D1\u666E\u89C6\u9891\uFF0C\u90FD\u80FD\u8F7B\u677E\u641E\u5B9A\uFF01", /* @__PURE__ */ import_react.default.createElement("br", null), "2. \u5927\u591A\u6570\u5E38\u89C1\u7684\u89C6\u9891\u683C\u5F0F\u90FD\u9002\u7528\uFF0C\u4E0D\u7528\u62C5\u5FC3\u683C\u5F0F\u95EE\u9898\u3002\u6CE8\u610F\u89C6\u9891\u957F\u5EA6\u8981\u63A7\u5236\u5728 180 \u5206\u949F\u4EE5\u5185\u54E6\u3002"), /* @__PURE__ */ import_react.default.createElement("p", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "nlabel" }, "\u5173\u4E8E\u8D39\u7528\uFF1A"), /* @__PURE__ */ import_react.default.createElement("br", null), "1. \u8BE5\u529F\u80FD\u4F7F\u7528\u201C\u70B9\u6570\u201D\u8FDB\u884C\u8BA1\u8D39\uFF0C\u6BCF\u6B21\u63D0\u4EA4\u4EFB\u52A1\u8D39\u7528\u7531 3 \u90E8\u5206\u7EC4\u6210\uFF1A", /* @__PURE__ */ import_react.default.createElement("br", null), /* @__PURE__ */ import_react.default.createElement("span", { className: "ind" }, "1) \u7D20\u6750\u7D22\u5F15\u8D39\u7528\uFF08\u6309\u7167\u7D20\u6750\u65F6\u957F\u8BA1\u7B97\uFF0C\u6BCF\u5206\u949F 3~20 \u70B9\u6570\uFF0C\u4E0D\u540C\u7D22\u5F15\u8D28\u91CF\u6709\u5DEE\u522B\uFF0C\u76F8\u540C\u7D20\u6750\u591A\u6B21\u63D0\u4EA4\u53EA\u4F1A\u6263\u9664\u4E00\u6B21\u8D39\u7528\uFF09"), /* @__PURE__ */ import_react.default.createElement("br", null), /* @__PURE__ */ import_react.default.createElement("span", { className: "ind" }, "2) \u6587\u6848\u751F\u6210\u8D39\u7528\uFF08\u6309\u7167\u751F\u6210\u7684\u6587\u6848\u5B57\u6570\u8BA1\u8D39\uFF0C\u6BCF 300 \u5B57/1 \u70B9\u6570\uFF0C\u5982\u679C\u662F\u81EA\u5B9A\u4E49\u6587\u6848\uFF0C\u5219\u6CA1\u6709\u8BE5\u8D39\u7528\uFF09"), /* @__PURE__ */ import_react.default.createElement("br", null), /* @__PURE__ */ import_react.default.createElement("span", { className: "ind" }, "3) \u89C6\u9891\u5339\u914D\u8D39\u7528\uFF08\u6309\u7167\u6587\u6848\u5B57\u6570\u8BA1\u8D39\uFF0C\u6BCF 200 \u5B57/3 \u70B9\u6570\uFF09\u3002"), /* @__PURE__ */ import_react.default.createElement("br", null), "2. \u63D0\u4EA4\u4EFB\u52A1\u540E\uFF0C\u70B9\u6570\u5C06\u4F1A\u6309\u7167\u6267\u884C\u6B65\u9AA4\uFF0C\u6BCF\u4E2A\u6B65\u9AA4\u72EC\u7ACB\u6263\u8D39\uFF1B\u76F8\u540C\u7D20\u6750\u65E0\u8BBA\u63D0\u4EA4\u591A\u5C11\u6B21\uFF0C\u53EA\u4F1A\u6263\u9664\u4E00\u6B21\u7D20\u6750\u7D22\u5F15\u8D39\u7528\u3002"), /* @__PURE__ */ import_react.default.createElement("p", null, /* @__PURE__ */ import_react.default.createElement("span", { className: "nlabel" }, "\u6CE8\u610F\u4E8B\u9879\uFF1A"), "\u672C\u63D2\u4EF6\u5728\u672C\u673A\u6267\u884C\uFF0C\u4E0D\u6263\u4EFB\u4F55\u70B9\u6570\uFF0C\u4E0A\u8FF0\u8BA1\u8D39\u4EC5\u4E3A\u4E0E\u5E7B\u526A\u5BF9\u9F50\u7684\u53C2\u8003\u53E3\u5F84\uFF1B\u7D20\u6750\u7248\u6743\u4E0E\u89E3\u8BF4\u6587\u6848\u6388\u6743\u7531\u4F7F\u7528\u8005\u8D1F\u8D23\u3002"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u89C6\u9891\u8BBE\u7F6E"), /* @__PURE__ */ import_react.default.createElement("div", { className: "vrow" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl" }, "\u89C6\u9891\u6A21\u677F"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "vselect",
        value: config.template || "none",
        onChange: applyTemplate,
        options: templateOptions,
        ariaLabel: "\u89C6\u9891\u6A21\u677F"
      }
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "iconbtn", title: "\u4FDD\u5B58\u5F53\u524D\u5B57\u5E55/BGM \u4E3A\u81EA\u5B9A\u4E49\u6A21\u677F", onClick: saveCustomTemplate }, "\u270E"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "iconbtn",
        title: "\u6A21\u677F\u4F1A\u8986\u76D6\u5B57\u5E55\u6837\u5F0F\u4E0E BGM \u9884\u8BBE",
        onClick: () => setTemplateHint((prev) => !prev)
      },
      "i"
    )), templateHint ? /* @__PURE__ */ import_react.default.createElement("div", { className: "vhint" }, "\u5957\u7528\u6A21\u677F\u4F1A\u8986\u76D6\u5F53\u524D\u7684\u5B57\u5E55\u6837\u5F0F\u4E0E\u80CC\u666F\u97F3\u4E50\u9884\u8BBE\uFF08\u53EF\u518D\u624B\u52A8\u8C03\u6574\uFF09\u3002") : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "vrow" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl" }, "\u7248\u5F0F"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "vselect",
        value: config.aspect,
        onChange: (value) => {
          const defaults = { "16:9": 18, "4:3": 18, "1:1": 14, "9:16": 9 };
          if (Number(config.subtitle.maxChars) === (defaults[config.aspect] || 18)) {
            setSub({ maxChars: defaults[value] || 18 });
          }
          set({ aspect: value });
        },
        options: ASPECTS,
        ariaLabel: "\u7248\u5F0F"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl inline" }, "\u5206\u8FA8\u7387"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "vselect",
        value: config.resolution,
        onChange: (value) => set({ resolution: value }),
        options: RESOLUTIONS,
        ariaLabel: "\u5206\u8FA8\u7387"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl inline" }, "\u5E27\u7387"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "vselect",
        value: String(config.fps),
        onChange: (value) => set({ fps: Number(value) }),
        options: FPS,
        ariaLabel: "\u5E27\u7387"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "vrow" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl" }, "\u5BFC\u51FA\u8DEF\u5F84"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "bluebtn", onClick: chooseExportDir }, "\u9009\u62E9\u5BFC\u51FA\u8DEF\u5F84"), /* @__PURE__ */ import_react.default.createElement("span", { className: "vpath", title: config.exportDir || "" }, config.exportDir || "\u9ED8\u8BA4\uFF1A~/Desktop/\u77ED\u5267\u89E3\u8BF4/\u6210\u7247")), /* @__PURE__ */ import_react.default.createElement("div", { className: "vrow" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl" }, "\u7247\u5C3E"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "bluebtn",
        onClick: async () => {
          const picked = await pickOneFile(config.outroPath || "", "video");
          if (picked) set({ outroPath: picked });
        }
      },
      "\u9009\u62E9\u7247\u5C3E"
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "vpath", title: config.outroPath || "" }, config.outroPath || "\u9ED8\u8BA4\uFF1A~/Desktop/\u77ED\u5267\u89E3\u8BF4/\u7247\u5C3E.mp4")), /* @__PURE__ */ import_react.default.createElement("div", { className: "vrow" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "vlbl" }, "\u63A5\u7247\u5C3E"), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: config.outroEnabled !== false,
        onChange: (value) => set({ outroEnabled: value }),
        label: "\u6210\u7247\u81EA\u52A8\u63A5\u7247\u5C3E"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5173\u95ED\u540E\u6210\u7247\u4E0D\u62FC\u7247\u5C3E\uFF1B\u7247\u5C3E\u5206\u8FA8\u7387/\u5E27\u7387\u4E0D\u540C\u4E5F\u4F1A\u81EA\u52A8\u5F52\u4E00\u5316")))) : null, tab === "recut" ? /* @__PURE__ */ import_react.default.createElement(RecutPage, { notify, fail }) : null, tab === "voice" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "setgrid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u97F3\u8272"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.voice,
        onChange: (value) => set({ voice: value }),
        options: VOICES.map((item) => [item.id, item.name]),
        ariaLabel: "\u97F3\u8272"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u8BED\u901F"), /* @__PURE__ */ import_react.default.createElement(Select, { className: "pselect", value: config.rate, onChange: (value) => set({ rate: value }), options: RATES, ariaLabel: "\u8BED\u901F" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u97F3\u91CF"), /* @__PURE__ */ import_react.default.createElement(Select, { className: "pselect", value: config.volume, onChange: (value) => set({ volume: value }), options: VOLUMES, ariaLabel: "\u97F3\u91CF" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u97F3\u8C03"), /* @__PURE__ */ import_react.default.createElement(Select, { className: "pselect", value: config.pitch, onChange: (value) => set({ pitch: value }), options: PITCHES, ariaLabel: "\u97F3\u8C03" }))), /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinerow" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: previewTts }, "\u8BD5\u542C"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u8C03\u7528 edge-tts \u5728\u7EBF\u5408\u6210\u4E00\u6BB5 8 \u79D2\u8BD5\u542C")), ttsMsg ? /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinewarn" }, ttsMsg) : null, ttsUrl ? /* @__PURE__ */ import_react.default.createElement("audio", { className: "audiobar", controls: true, src: ttsUrl }) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "divider" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow wide" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u65C1\u767D\u97F3\u91CF"), /* @__PURE__ */ import_react.default.createElement(
      Range,
      {
        value: config.narrationVolume,
        min: 0.2,
        max: 2,
        step: 0.05,
        onChange: (value) => set({ narrationVolume: value }),
        suffix: "x"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "tline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u5BF9\u9F50\u539F\u7247\u4EBA\u58F0"), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: config.matchSourceLoudness !== false,
        onChange: (value) => set({ matchSourceLoudness: value }),
        label: "\u89E3\u8BF4\u97F3\u91CF\u5BF9\u9F50\u539F\u7247\u4EBA\u58F0"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u91CF\u539F\u7247\u4EBA\u58F0\u7684\u54CD\u5EA6\uFF08LUFS\uFF09\uFF0C\u628A\u89E3\u8BF4\u81EA\u52A8\u62C9\u5230\u540C\u4E00\u6863\uFF08+1.5 dB \u538B\u5728\u539F\u58F0\u4E4B\u4E0A\uFF09\uFF1B\u5F00\u542F\u65F6\u4E0A\u9762\u7684\u300C\u65C1\u767D\u97F3\u91CF\u300D\u6ED1\u5757\u4E0D\u751F\u6548\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "tline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u80CC\u666F\u97F3\u4E50\u95EA\u907F"), /* @__PURE__ */ import_react.default.createElement("span", { className: `statechip ${config.bgmDuck ? "on" : ""}` }, config.bgmDuck ? "\u5DF2\u5F00\u542F" : "\u5DF2\u5173\u95ED"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u4E0E\u300C\u80CC\u666F\u97F3\u4E50\u300D\u9875\u7684\u81EA\u52A8\u95EA\u907F\u662F\u540C\u4E00\u4E2A\u5F00\u5173\uFF08bgmDuck\uFF09\uFF0C\u5728\u90A3\u4E00\u9875\u7EDF\u4E00\u914D\u7F6E"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "linkbtn", onClick: () => goTab("bgm") }, "\u53BB\u8BBE\u7F6E")), /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow", style: { alignItems: "flex-start", gap: 10 } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u97F3\u8272\u514B\u9686"), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, display: "grid", gap: 6 } }, /* @__PURE__ */ import_react.default.createElement("label", { className: "thint", style: { display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "checkbox",
        checked: Boolean(config.voiceClone?.enabled),
        onChange: (event) => set({ voiceClone: { ...config.voiceClone || {}, enabled: event.target.checked } })
      }
    ), "\u7528\u300C\u4E3B\u89D2\u672C\u4EBA\u58F0\u97F3\u300D\u914D\u97F3\uFF08\u9700\u672C\u673A\u8DD1\u514B\u9686\u670D\u52A1\uFF1AGPT-SoVITS / CosyVoice\uFF0C\u63A5\u53E3 /tts\uFF09"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        style: { flex: "1 1 220px" },
        placeholder: "\u514B\u9686\u670D\u52A1\u5730\u5740\uFF0C\u4F8B\u5982 http://127.0.0.1:9880",
        value: config.voiceClone?.url || "",
        onChange: (event) => set({ voiceClone: { ...config.voiceClone || {}, url: event.target.value } })
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        style: { flex: "1 1 220px" },
        placeholder: "\u53C2\u8003\u97F3 wav \u8DEF\u5F84",
        value: config.voiceClone?.refAudio || "",
        onChange: (event) => set({ voiceClone: { ...config.voiceClone || {}, refAudio: event.target.value } })
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        style: { flex: "1 1 240px" },
        placeholder: "\u53C2\u8003\u97F3\u8BF4\u7684\u90A3\u53E5\u53F0\u8BCD\uFF08prompt_text\uFF09",
        value: config.voiceClone?.promptText || "",
        onChange: (event) => set({ voiceClone: { ...config.voiceClone || {}, promptText: event.target.value } })
      }
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: async () => {
      try {
        const first = (materials || []).find((item) => item.path);
        if (!first) {
          fail("\u5148\u5728\u300C\u7D20\u6750\u300D\u9875\u9009\u4E00\u90E8\u5267");
          return;
        }
        const start = Number(window.prompt("\u4ECE\u7B2C\u51E0\u79D2\u5F00\u59CB\u622A\uFF1F\uFF08\u9ED8\u8BA4 10\uFF09", "10") || 10);
        const end = Number(window.prompt("\u5230\u7B2C\u51E0\u79D2\uFF1F\uFF08\u9ED8\u8BA4 16\uFF0C3\u20136 \u79D2\u6700\u597D\uFF09", "16") || 16);
        const result = await api("/voice/reference", {
          method: "POST",
          body: JSON.stringify({ video: first.path, start, end })
        });
        set({ voiceClone: { ...config.voiceClone || {}, refAudio: result.path } });
        ok(`\u5DF2\u622A\u53C2\u8003\u97F3 ${result.seconds}s \u2192 ${result.path}`);
      } catch (error) {
        fail(String(error.message || error));
      }
    } }, "\u4ECE\u539F\u7247\u622A\u4E00\u6BB5\u4E3B\u89D2\u53F0\u8BCD"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: async () => {
      try {
        const result = await api(`/voice/clone?projectId=${encodeURIComponent(project?.id || "")}`);
        if (result.ok) ok("\u514B\u9686\u670D\u52A1\u5728\u7EBF\uFF0C\u53EF\u4EE5\u5F00\u59CB\u914D\u97F3");
        else fail(`\u514B\u9686\u4E0D\u53EF\u7528\uFF1A${result.why}\uFF08\u4F1A\u81EA\u52A8\u56DE\u843D\u7CFB\u7EDF\u97F3\u8272\uFF09`);
      } catch (error) {
        fail(String(error.message || error));
      }
    } }, "\u6D4B\u8BD5\u514B\u9686\u670D\u52A1")), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5F00\u542F\u540E\u9010\u53E5\u8D70\u514B\u9686\u670D\u52A1\uFF1B\u670D\u52A1\u4E0D\u5728\u7EBF\u81EA\u52A8\u56DE\u843D edge-tts\uFF0C\u914D\u97F3\u4E0D\u4F1A\u5931\u8D25\u3002"))), /* @__PURE__ */ import_react.default.createElement("p", null, "\u9ED8\u8BA4 edge-tts \u5728\u7EBF\u5408\u6210\uFF1B\u52FE\u9009\u4E0A\u9762\u7684\u300C\u97F3\u8272\u514B\u9686\u300D\u5E76\u586B\u597D\u670D\u52A1\u5730\u5740 + \u53C2\u8003\u97F3\uFF0C\u624D\u4F1A\u7528\u4E3B\u89D2\u58F0\u97F3\u3002"))) : null, tab === "subtitle" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "setgrid" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u70E7\u5F55\u5B57\u5E55"), /* @__PURE__ */ import_react.default.createElement(Switch, { on: !!config.subtitle.burn, onChange: (value) => setSub({ burn: value }), label: "\u70E7\u5F55\u5B57\u5E55" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5173\u95ED\u540E\u4EC5\u8F93\u51FA subtitles.ass")), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow", style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u539F\u7247\u5B57\u5E55\u6253\u7801"), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.subtitle.maskOriginal,
        onChange: toggleMaskOriginal,
        label: "\u539F\u7247\u5B57\u5E55\u6253\u7801"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: MASK_HINT_STYLE }, "\u5148\u7CCA\u6389\u539F\u7247\u786C\u5B57\u5E55\uFF08\u5DE6\u53F3\u7559\u767D\u4E0D\u78B0\u8FB9\u6846\uFF09\uFF0C\u518D\u628A\u65B0\u5B57\u5E55\u6B63\u597D\u53E0\u5728\u6A21\u7CCA\u7801\u4E0A\u9762\uFF08\u53EA\u5904\u7406\u753B\u9762\uFF0C\u4E0D\u6539\u539F\u7247\uFF09")), config.subtitle.maskOriginal ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6253\u7801\u65B9\u5F0F"), /* @__PURE__ */ import_react.default.createElement(
      Seg,
      {
        value: config.subtitle.maskMode,
        onChange: (value) => setSub({ maskMode: value }),
        options: MASK_MODES
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6253\u7801\u533A\u57DF"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.subtitle.maskRegion,
        onChange: (value) => setSub({ maskRegion: value }),
        options: MASK_REGIONS,
        ariaLabel: "\u6253\u7801\u533A\u57DF"
      }
    )), config.subtitle.maskRegion === "custom" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "frow", style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6253\u7801\u8303\u56F4"), /* @__PURE__ */ import_react.default.createElement("span", { className: "inlinerow", style: { marginTop: 0 } }, "\u8D77\u59CB", /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "numinput",
        type: "number",
        min: 30,
        max: 90,
        step: 1,
        value: Math.round((Number(config.subtitle.maskTop) || 0.6) * 100),
        onChange: (event) => setSub({ maskTop: clamp(Number(event.target.value) || 60, 30, 90) / 100 }),
        "aria-label": "\u6253\u7801\u8D77\u59CB\u4F4D\u7F6E\uFF08\u753B\u9762\u9AD8\u5EA6\u767E\u5206\u6BD4\uFF09"
      }
    ), "% \u9AD8\u5EA6", /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "numinput",
        type: "number",
        min: 6,
        max: 35,
        step: 1,
        value: Math.round((Number(config.subtitle.maskHeight) || 0.22) * 100),
        onChange: (event) => setSub({ maskHeight: clamp(Number(event.target.value) || 22, 6, 35) / 100 }),
        "aria-label": "\u6253\u7801\u9AD8\u5EA6\uFF08\u753B\u9762\u9AD8\u5EA6\u767E\u5206\u6BD4\uFF09"
      }
    ), "%")) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow", style: { gridColumn: "1 / -1" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: MASK_HINT_STYLE }, maskRegionHint(config.subtitle)))) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u53CC\u8BED\u5B57\u5E55"), /* @__PURE__ */ import_react.default.createElement(
      Switch,
      {
        on: !!config.subtitle.bilingual,
        onChange: (value) => setSub({ bilingual: value }),
        label: "\u53CC\u8BED\u5B57\u5E55"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u7B2C\u4E8C\u884C\u4E3A\u6E90\u8BED\u79CD\u539F\u6587")), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5B57\u4F53"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.subtitle.font,
        onChange: (value) => setSub({ font: value }),
        options: FONTS,
        ariaLabel: "\u5B57\u5E55\u5B57\u4F53"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u4F4D\u7F6E"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        className: "pselect",
        value: config.subtitle.position,
        onChange: (value) => setSub({ position: value }),
        options: SUB_POSITIONS,
        ariaLabel: "\u5B57\u5E55\u4F4D\u7F6E"
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow", style: { alignItems: "flex-start" } }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5B57\u53F7"), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, display: "grid", gap: 6 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { fontSize: 11 } }, "\u5C0F"), /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        type: "range",
        min: "0.03",
        max: "0.14",
        step: "0.002",
        value: Number(config.subtitle?.ratio ?? 0.072),
        onChange: (event) => setSub({ ratio: Number(event.target.value) }),
        style: { flex: 1, accentColor: "var(--accent)" },
        "aria-label": "\u5B57\u5E55\u5B57\u53F7"
      }
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { fontSize: 11 } }, "\u5927"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { minWidth: 104, textAlign: "right" } }, Math.round(1920 * Number(config.subtitle?.ratio ?? 0.072)), "px \xB7 \u7AD6\u5C4F")), (() => {
      const previewRatio = Number(config.subtitle?.ratio ?? 0.072);
      const frameW = 162;
      const frameH = Math.round(frameW * 16 / 9);
      const fontSize = Math.max(7, frameH * previewRatio);
      const outline = Math.max(0.8, frameH * (Number(config.subtitle?.outline ?? 4) / 1920) * 1);
      const perLine = Math.max(6, Number(config.subtitle?.maxChars ?? 14));
      const sample = "\u5979\u62FF\u51FA\u4E09\u5343\u4E07\uFF0C\u59DC\u5C0F\u59D0\u7B11\u4E86\uFF0C\u6EE1\u5C4B\u5B50\u4EBA\u5374\u6CA1\u4E00\u4E2A\u6562\u63A5\u8BDD";
      const lines = [];
      for (let i = 0; i < sample.length && lines.length < 3; i += perLine) lines.push(sample.slice(i, i + perLine));
      const pos = String(config.subtitle?.position || "bottom");
      const anchor = pos === "top" ? { top: "8%" } : pos === "middle" ? { top: "46%" } : { bottom: "15%" };
      return /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 12, alignItems: "flex-start" } }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { style: {
        width: frameW,
        height: frameH,
        position: "relative",
        overflow: "hidden",
        borderRadius: 8,
        border: "1px solid var(--line)",
        background: "linear-gradient(160deg,#2a2f3a 0%,#151821 55%,#0b0d12 100%)"
      } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { position: "absolute", left: 6, top: 6, fontSize: 8, color: "rgba(255,255,255,.45)" } }, "9:16"), /* @__PURE__ */ import_react.default.createElement("div", { style: {
        position: "absolute",
        left: 0,
        right: 0,
        ...anchor,
        padding: "0 6%",
        textAlign: "center",
        fontWeight: 700,
        fontSize,
        lineHeight: 1.25,
        color: config.subtitle?.color || "#FFD75E",
        WebkitTextStroke: `${outline.toFixed(2)}px #000`,
        paintOrder: "stroke fill"
      } }, lines.map((line, index) => /* @__PURE__ */ import_react.default.createElement("div", { key: index }, line))), pos === "bottom" ? /* @__PURE__ */ import_react.default.createElement("div", { style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: "15%",
        borderTop: "1px dashed rgba(255,255,255,.18)"
      } }) : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 10.5, marginTop: 4, textAlign: "center" } }, "1080\xD71920 \u9884\u89C8\uFF08\u7B49\u6BD4 \xD7", (frameH / 1920).toFixed(2), "\uFF09")), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 11, lineHeight: 1.7 } }, /* @__PURE__ */ import_react.default.createElement("div", null, "\u6210\u7247\u5B57\u53F7\uFF1A", /* @__PURE__ */ import_react.default.createElement("b", null, Math.round(1920 * previewRatio), "px"), "\uFF081080\xD71920\uFF09"), /* @__PURE__ */ import_react.default.createElement("div", null, "\u63CF\u8FB9\uFF1A", Number(config.subtitle?.outline ?? 4), "px \xB7 \u52A0\u7C97"), /* @__PURE__ */ import_react.default.createElement("div", null, "\u6BCF\u884C\uFF1A", perLine, " \u5B57\uFF08\u8D85\u51FA\u81EA\u52A8\u6362\u884C\uFF09"), /* @__PURE__ */ import_react.default.createElement("div", null, "\u4F4D\u7F6E\uFF1A", pos === "top" ? "\u9876\u90E8" : pos === "middle" ? "\u4E2D\u90E8" : pos === "mask" ? "\u8DDF\u968F\u539F\u5B57\u5E55\u533A" : "\u5E95\u90E8\u5B89\u5168\u533A"), /* @__PURE__ */ import_react.default.createElement("div", { style: { marginTop: 4 } }, "\u8FD9\u662F\u771F\u5B9E\u5927\u5C0F\u7684\u7B49\u6BD4\u9884\u89C8\uFF0C\u526A\u51FA\u6765\u7684\u5B57\u5E55\u5C31\u662F\u8FD9\u4E2A\u89C2\u611F\u3002")));
    })(), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { fontSize: 11 } }, "\u5DE6\u62D6\u53D8\u5C0F / \u53F3\u62D6\u53D8\u5927\uFF1B\u53F3\u4FA7 9:16 \u9884\u89C8\u4E3A\u771F\u5B9E\u6BD4\u4F8B\uFF08\u5B57\u53F7 = \u753B\u9762\u9AD8 \xD7 \u6BD4\u4F8B\uFF09"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6BCF\u884C\u5B57\u6570"), /* @__PURE__ */ import_react.default.createElement(
      Range,
      {
        value: config.subtitle.maxChars,
        min: 8,
        max: 20,
        step: 1,
        onChange: (value) => setSub({ maxChars: value })
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u5B57\u5E55\u989C\u8272"), /* @__PURE__ */ import_react.default.createElement("div", { className: "swatches" }, SUB_COLORS.map(([value, name]) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        key: value,
        type: "button",
        className: `sw ${config.subtitle.color === value ? "on" : ""}`,
        style: { background: value },
        title: name,
        "aria-label": `\u5B57\u5E55\u989C\u8272 ${name}`,
        onClick: () => setSub({ color: value })
      }
    )))), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u63CF\u8FB9"), /* @__PURE__ */ import_react.default.createElement(
      Range,
      {
        value: config.subtitle.outline,
        min: 0,
        max: 6,
        step: 1,
        onChange: (value) => setSub({ outline: value })
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "swatches" }, OUTLINE_COLORS.map(([value, name]) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        key: value,
        type: "button",
        className: `sw ${config.subtitle.outlineColor === value ? "on" : ""}`,
        style: { background: value },
        title: `\u63CF\u8FB9${name}`,
        "aria-label": `\u63CF\u8FB9\u989C\u8272 ${name}`,
        onClick: () => setSub({ outlineColor: value })
      }
    ))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "prevwrap" }, /* @__PURE__ */ import_react.default.createElement(SubtitlePreview, { subtitle: config.subtitle, aspect: config.aspect })), /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u9884\u89C8\u4EC5\u793A\u610F\u5B57\u53F7/\u989C\u8272/\u63CF\u8FB9/\u4F4D\u7F6E\u4E0E\u6253\u7801\u5E26\u8303\u56F4\uFF08\u975E\u771F\u5B9E\u6A21\u7CCA\uFF09\uFF1B\u6BCF\u884C ", config.subtitle.maxChars, " \u5B57\u3001", config.aspect === "9:16" ? "\u7AD6\u5C4F\u9ED8\u8BA4 9 \u5B57" : "\u6A2A\u5C4F\u9ED8\u8BA4 18 \u5B57", " \u4F1A\u76F4\u63A5\u5199\u5165 ASS \u6837\u5F0F\u3002"), config.subtitle.maskOriginal ? /* @__PURE__ */ import_react.default.createElement("p", null, "\u539F\u7247\u5B57\u5E55\u6253\u7801\u5728\u6210\u7247\u9636\u6BB5\u6267\u884C\uFF1A", maskRegionHint(config.subtitle), "\uFF1B\u6253\u7801\u65B9\u5F0F ", config.subtitle.maskMode === "blur" ? "\u6A21\u7CCA" : "\u9A6C\u8D5B\u514B", "\uFF1B\u300C\u4F4D\u7F6E\u300D\u9009\u300C\u8DDF\u968F\u539F\u5B57\u5E55\u533A\u300D\u65F6\u65B0\u5B57\u5E55\u5782\u76F4\u5C45\u4E2D\u5BF9\u9F50\u68C0\u6D4B\u5230\u7684\u5B57\u5E55\u8303\u56F4\u3002") : null)) : null, tab === "bgm" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl" }, "\u97F3\u4E50\u6765\u6E90"), /* @__PURE__ */ import_react.default.createElement(Seg, { className: "bgmseg", value: config.bgmMode, onChange: (value) => set({ bgmMode: value }), options: BGM_MODES }), config.bgmMode === "builtin" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "block" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl", style: { marginTop: 14 } }, "\u5185\u7F6E\u94FA\u5E95\u97F3\u8272"), /* @__PURE__ */ import_react.default.createElement(
      Select,
      {
        value: config.bgmPreset,
        onChange: (value) => set({ bgmPreset: value }),
        options: BGM_PRESETS,
        ariaLabel: "\u5185\u7F6E\u94FA\u5E95\u97F3\u8272"
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinerow" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: previewBgm }, "\u8BD5\u542C"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u7531 ffmpeg \u73B0\u573A\u5408\u6210\uFF0C\u975E\u7248\u6743\u66F2\u5E93")), bgmMsg ? /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinewarn" }, bgmMsg) : null, bgmUrl ? /* @__PURE__ */ import_react.default.createElement("audio", { className: "audiobar", controls: true, src: bgmUrl }) : null) : null, config.bgmMode === "file" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "block" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "lbl", style: { marginTop: 14 } }, "\u672C\u5730\u97F3\u4E50\u6587\u4EF6"), /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinerow" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti",
        placeholder: "D:\\\\music\\\\bgm.mp3",
        value: config.bgm || "",
        onChange: (event) => set({ bgm: event.target.value })
      }
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "mini",
        onClick: async () => {
          const picked = await pickOneFile(config.bgm || "", "audio");
          if (picked) set({ bgm: picked });
        }
      },
      "\u6D4F\u89C8"
    )), /* @__PURE__ */ import_react.default.createElement(BgmLibrary, { value: config.bgm || "", onPick: (path) => set({ bgm: path }) })) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "divider" }), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow wide" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u97F3\u91CF"), /* @__PURE__ */ import_react.default.createElement(
      Range,
      {
        value: config.bgmVolume ?? 1,
        min: 0.2,
        max: 1.5,
        step: 0.05,
        onChange: (value) => set({ bgmVolume: value }),
        suffix: (config.bgmVolume ?? 1) >= 1 ? ` \xB7 \u76EE\u6807 +${(20 * Math.log10(config.bgmVolume ?? 1)).toFixed(1)} dB` : ` \xB7 \u76EE\u6807 ${(20 * Math.log10(config.bgmVolume ?? 1)).toFixed(1)} dB`
      }
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow wide" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6DE1\u5165"), /* @__PURE__ */ import_react.default.createElement(Range, { value: config.bgmFadeIn, min: 0, max: 5, step: 0.1, onChange: (value) => set({ bgmFadeIn: value }), suffix: "s" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "frow wide" }, /* @__PURE__ */ import_react.default.createElement("label", null, "\u6DE1\u51FA"), /* @__PURE__ */ import_react.default.createElement(Range, { value: config.bgmFadeOut, min: 0, max: 5, step: 0.1, onChange: (value) => set({ bgmFadeOut: value }), suffix: "s" })), /* @__PURE__ */ import_react.default.createElement("div", { className: "tline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u81EA\u52A8\u95EA\u907F"), /* @__PURE__ */ import_react.default.createElement(Switch, { on: !!config.bgmDuck, onChange: (value) => set({ bgmDuck: value }), label: "\u80CC\u666F\u97F3\u4E50\u81EA\u52A8\u95EA\u907F" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u65C1\u767D\u51FA\u73B0\u65F6\u7528 sidechain \u81EA\u52A8\u538B\u4F4E\u80CC\u666F\u97F3\u4E50")), /* @__PURE__ */ import_react.default.createElement("div", { className: "tline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "tname" }, "\u8DF3\u8FC7\u7206\u6B3E\u5F00\u5934"), /* @__PURE__ */ import_react.default.createElement(Switch, { on: !!config.bgmSkipHook, onChange: (value) => set({ bgmSkipHook: value }), label: "\u80CC\u666F\u97F3\u4E50\u8DF3\u8FC7\u7206\u6B3E\u5F00\u5934" }), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5F00\u5934\u51E0\u79D2\u662F\u539F\u7247\u51B2\u7A81\u94A9\u5B50\uFF0C\u53EA\u6709\u539F\u58F0\uFF1BBGM \u4ECE\u89E3\u8BF4\u6B63\u6587\u624D\u5F00\u59CB\u94FA\u5E95")), /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("p", null, "\u5F53\u524D\uFF1A", BGM_MODES.find(([id]) => id === config.bgmMode)?.[1] || "\u65E0", config.bgmMode === "builtin" ? ` \xB7 ${BGM_PRESETS.find(([id]) => id === config.bgmPreset)?.[1] || "\u7D27\u5F20"}` : "", config.bgmMode === "file" ? ` \xB7 ${config.bgm || "\u672A\u9009\u62E9\u6587\u4EF6"}` : "", " \xB7 \u97F3\u91CF ", config.bgmVolume))) : null, tab === "script" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, running ? /* @__PURE__ */ import_react.default.createElement("div", { className: "scriptprogress" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u6B63\u5728\u51FA\u811A\u672C\uFF1A", status?.stage || status?.phase), /* @__PURE__ */ import_react.default.createElement("span", null, Math.round(Number(status?.progress) || 0), "%")), /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-bar" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "sp-fill", style: { width: `${Math.max(2, Math.min(100, Number(status?.progress) || 0))}%` } })), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint", style: { marginTop: 6 } }, status?.message || "\u8F6C\u5199 \u2192 \u5267\u60C5\u8BC6\u522B \u2192 \u5206\u7AE0\u5199\u6587\u6848\u2026")) : null, /* @__PURE__ */ import_react.default.createElement(SectionTitle, null, "\u811A\u672C\u9884\u89C8 \xB7 \u51FA\u7247\u524D\u5148\u6539\u7A3F"), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u5148\u751F\u6210\u811A\u672C\uFF08\u53EA\u51FA\u6587\u6848\uFF0C\u4E0D\u5408\u6210\uFF09\uFF0C\u5728\u8FD9\u91CC\u9010\u884C\u6539\uFF1B\u70B9\u300C\u4FDD\u5B58\u300D\u65F6\u7CFB\u7EDF\u4F1A diff \u51FA\u4F60\u6539\u4E86\u4EC0\u4E48\uFF0C \u5F52\u5230\u300C\u4E3B\u8BED/\u4E8B\u5B9E/\u6570\u5B57/\u957F\u5EA6/\u53E3\u8BED\u300D\u51E0\u7C7B\u6C89\u6DC0\u6210\u6613\u9519\u70B9\uFF0C\u4E0B\u4E00\u8F6E\u81EA\u52A8\u907F\u514D\u3002\u786E\u8BA4\u65E0\u8BEF\u518D\u5F00\u6E32\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u6807\u9898"), /* @__PURE__ */ import_react.default.createElement("div", { className: "rctl" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ta",
        style: { minHeight: 0, height: 34 },
        placeholder: "\u811A\u672C\u6807\u9898\uFF08\u53EF\u7559\u7A7A\uFF09",
        value: scriptTitle,
        onChange: (event) => setScriptTitle(event.target.value)
      }
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u64CD\u4F5C"), /* @__PURE__ */ import_react.default.createElement("div", { className: "rctl", style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: loadScript }, "\u8BFB\u53D6\u811A\u672C"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", disabled: !!busy, onClick: () => startRun("review") }, "\u751F\u6210\u811A\u672C\uFF08\u4E0D\u6E32\u67D3\uFF09"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: () => saveScript() }, "\u4FDD\u5B58\u4FEE\u6539"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", disabled: !!busy || running, onClick: confirmRender }, "\u786E\u8BA4\u5F00\u6E32"))), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { minHeight: 360, fontFamily: "ui-monospace, Consolas, monospace", lineHeight: 1.7 },
        placeholder: "\u4E00\u884C\u4E00\u53E5\uFF0C\u6539\u5B8C\u4FDD\u5B58",
        value: scriptText,
        onChange: (event) => setScriptText(event.target.value),
        spellCheck: false
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, scriptInfo || "\u8FD8\u6CA1\u6709\u8F7D\u5165\u811A\u672C"), learned.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "notes" }, /* @__PURE__ */ import_react.default.createElement("b", null, "\u672C\u6B21\u5B66\u5230 ", learned.length, " \u6761\u6613\u9519\u70B9"), learned.slice(0, 8).map((item, index) => /* @__PURE__ */ import_react.default.createElement("p", { key: index }, /* @__PURE__ */ import_react.default.createElement("span", { className: "nlabel" }, item.bucket), item.before ? ` ${item.before}` : "\uFF08\u65B0\u589E\uFF09", item.after ? ` \u2192 ${item.after}` : "\uFF08\u5220\u9664\uFF09"))) : null) : null, tab === "review" ? /* @__PURE__ */ import_react.default.createElement(ReviewBoundary, null, /* @__PURE__ */ import_react.default.createElement(
      ReviewPage,
      {
        api,
        API,
        projectId: project?.id || "",
        projectName: project?.name || "",
        materials,
        config,
        onRender: async (ownerId) => {
          const result = await api(`/projects/${encodeURIComponent(ownerId)}/resume`, { method: "POST" });
          if (ownerId === project?.id) setStatus(result.state);
          notify("\u5DF2\u63D0\u4EA4\u6E32\u67D3");
        }
      }
    )) : null, tab === "tasks" ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title", style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u661F\u56FE\u4EFB\u52A1"), /* @__PURE__ */ import_react.default.createElement("span", { style: { display: "flex", gap: 10, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", title: UI_BUILD }, "\u754C\u9762\u7248 ", String(UI_BUILD).slice(5, 16).replace("T", " ")), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        onClick: hardReload,
        title: "\u5F3A\u5236\u91CD\u65B0\u4E0B\u8F7D\u754C\u9762\u6587\u4EF6\u5E76\u5237\u65B0\uFF08Ctrl+F5 \u4E0D\u751F\u6548\u65F6\u7528\u8FD9\u4E2A\uFF09"
      },
      "\u91CD\u8F7D\u754C\u9762"
    ), /* @__PURE__ */ import_react.default.createElement("label", { className: "thint", style: { display: "flex", gap: 4, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", checked: autoRun, onChange: (event) => setAutoRun(event.target.checked) }), "\u81EA\u52A8\u51FA\u7247"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        onClick: async () => {
          try {
            await api("/tasks/open-starmap", { method: "POST" });
            setTaskMsg("\u5DF2\u6253\u5F00\u5DE8\u91CF\u661F\u56FE\uFF08\u7528\u4F60\u767B\u5F55\u7684\u6D4F\u89C8\u5668\u63A5\u5355\uFF0C\u518D\u628A\u4EFB\u52A1\u9875\u5185\u5BB9\u7C98\u5230\u4E0B\u9762\uFF09");
          } catch (error) {
            setTaskMsg("\u6253\u5F00\u661F\u56FE\u5931\u8D25\uFF1A" + error.message);
          }
        }
      },
      "\u6253\u5F00\u5DE8\u91CF\u661F\u56FE"
    ))), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u6D41\u7A0B\uFF1A\u661F\u56FE\u63A5\u5355 \u2192 \u590D\u5236\u4EFB\u52A1\u9875\u5185\u5BB9\uFF08\u6807\u9898 + \u767E\u5EA6\u7F51\u76D8\u94FE\u63A5\uFF09\u2192 \u7C98\u8D34\u5230\u8FD9\u91CC \u2192\u300C\u4E0B\u8F7D\u5230\u539F\u7247\u300D\u2192 \u7B49\u4E0B\u8F7D\u5B8C \u2192 \u300C\u5BFC\u5165\u5E76\u89E3\u8BF4\u300D\uFF08\u9ED8\u8BA4 200\u2013300 \u79D2\uFF0C\u81EA\u52A8\u8D70\u811A\u672C\u9884\u89C8\uFF09\u3002\u539F\u7247\u76EE\u5F55\uFF1A", taskSource || "~/Desktop/\u77ED\u5267\u89E3\u8BF4/\u539F\u7247"), /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { minHeight: 96 },
        placeholder: "\u628A\u661F\u56FE\u4EFB\u52A1\u9875\u6574\u6BB5\u7C98\u8FDB\u6765\uFF0C\u4F8B\u5982\uFF1A\n\u300A\u79BB\u5A5A\u89C1\u771F\u5FC3\u300B\u7B2C 1-29 \u96C6\nhttps://pan.baidu.com/s/xxxx \u63D0\u53D6\u7801: abcd",
        value: taskText,
        onChange: (event) => setTaskText(event.target.value)
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "rowline" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "rlabel" }, "\u52A0\u5165"), /* @__PURE__ */ import_react.default.createElement("div", { className: "rctl", style: { display: "flex", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: addTask }, "\u6DFB\u52A0\u4EFB\u52A1"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: loadTasks }, "\u5237\u65B0\u4EFB\u52A1"))), taskMsg ? /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, taskMsg) : null, tasks.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "tasklist" }, tasks.map((task) => /* @__PURE__ */ import_react.default.createElement("div", { className: "taskrow", key: task.id }, /* @__PURE__ */ import_react.default.createElement("div", { className: "taskmain" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "tasktitle" }, task.title), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint taskhint" }, task.note || task.drama || ""), task.folder ? /* @__PURE__ */ import_react.default.createElement("div", { className: "hint taskhint" }, task.folder.split("\\").pop(), " \xB7 \u5C01\u9762 ", task.cover ? "\u5DF2\u5F52\u6863" : "\u672A\u5339\u914D") : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "taskmeta" }, /* @__PURE__ */ import_react.default.createElement("span", { className: `statechip ${task.status === "review" ? "on" : ""}` }, task.status), /* @__PURE__ */ import_react.default.createElement("span", { className: "hint" }, task.shareUrl ? "\u7F51\u76D8\u5DF2\u89E3\u6790" : "\u65E0\u94FE\u63A5")), /* @__PURE__ */ import_react.default.createElement("div", { className: "taskacts" }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "linkbtn", onClick: () => taskAction(task, "download", "\u8C03\u8D77\u767E\u5EA6\u7F51\u76D8") }, "\u4E0B\u8F7D\u5230\u539F\u7247"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "linkbtn", onClick: () => removeTask(task) }, "\u5220\u9664")), /* @__PURE__ */ import_react.default.createElement("div", { className: "taskflow" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "flowsteps" }, ["\u7D20\u6750", "\u811A\u672C", "BGM", "\u6210\u7247"].map((label, index) => {
      const state = flowStateOf(task, flows[task.id], index);
      return /* @__PURE__ */ import_react.default.createElement("span", { key: label, className: `flowstep ${state}` }, /* @__PURE__ */ import_react.default.createElement("b", null, index + 1), label);
    })), /* @__PURE__ */ import_react.default.createElement("div", { className: "flowacts" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ta taskselect",
        placeholder: "\u9009\u96C6\uFF1A1-5,8,12 \u7559\u7A7A=\u5168\u90E8",
        value: flows[task.id]?.select || "",
        onChange: (event) => setFlow(task.id, { select: event.target.value })
      }
    ), (() => {
      const flow = flows[task.id] || {};
      if (!flow.projectId) {
        return /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", disabled: running || flow.step === "importing", onClick: () => startFlow(task) }, flow.step === "importing" ? "\u5BFC\u5165\u4E2D\u2026" : "\u5BFC\u5165\u5E76\u89E3\u8BF4");
      }
      if (flow.step === "scripting") {
        return /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn", disabled: true }, "\u51FA\u811A\u672C\u4E2D\u2026");
      }
      if (flow.step === "review") {
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: async () => {
          await loadArtifacts(flow.projectId);
          setTab("script");
        } }, "\u770B\u811A\u672C"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: async () => {
          await loadArtifacts(flow.projectId);
          setTab("voice");
        } }, "\u914D\u97F3"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: () => cycleBgm(task) }, "BGM\uFF1A", BGM_LABEL[flow.bgm || "tension"]), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: () => renderFlow(task) }, "\u51FA\u89C6\u9891"));
      }
      if (flow.step === "rendering") {
        return /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn", disabled: true }, "\u51FA\u89C6\u9891\u4E2D\u2026");
      }
      if (flow.step === "done") {
        return /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("span", { className: "statechip on" }, "\u5DF2\u5B8C\u6210"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: async () => {
          await loadArtifacts(flow.projectId);
          setTab("materials");
        } }, "\u770B\u6210\u7247"));
      }
      return /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: () => startFlow(task) }, "\u7EE7\u7EED");
    })(), flows[task.id]?.projectId ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", disabled: running, onClick: () => startFlow(task) }, "\u6309\u9009\u96C6\u91CD\u5EFA"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "linkbtn",
        onClick: () => setFlow(task.id, { projectId: "", step: "", autoStarted: false, message: "\u5DF2\u6E05\u7A7A\uFF0C\u53EF\u91CD\u65B0\u586B\u9009\u96C6\u5BFC\u5165" })
      },
      "\u6E05\u7A7A\u6D41\u7A0B"
    )) : null), flows[task.id]?.message ? /* @__PURE__ */ import_react.default.createElement("div", { className: "hint taskhint" }, flows[task.id].message) : null)))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "strip-empty", style: { marginTop: 12 } }, "\u8FD8\u6CA1\u6709\u4EFB\u52A1\uFF1A\u63A5\u5355\u540E\u628A\u4EFB\u52A1\u9875\u5185\u5BB9\u7C98\u8FDB\u6765")) : null, tab === "materials" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, videoArtifact && project ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title", style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u6210\u7247\u9884\u89C8"), /* @__PURE__ */ import_react.default.createElement("span", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn primary",
        onClick: async () => {
          const text = publish?.text || "";
          try {
            const result = await api(`/projects/${project.id}/publish-douyin`, { method: "POST", body: JSON.stringify({ mode: "fill" }) });
            notify(`\u5DF2\u8C03\u8D77\u53D1\u5E03\u5668\uFF08${result.mode}\uFF09\uFF1A\u4E0A\u4F20 + \u586B\u6587\u6848 + \u52FE AI \u58F0\u660E\uFF0C\u505C\u5728\u53D1\u5E03\u524D`);
            return;
          } catch (error) {
          }
          const copied = text ? await copyText(text) : false;
          window.open("https://creator.douyin.com/creator-micro/content/upload", "_blank");
          if (!text) {
            notify("\u5DF2\u6253\u5F00\u6296\u97F3\u4E0A\u4F20\u9875\uFF08\u8FD8\u6CA1\u6709\u53D1\u5E03\u6587\u6848\uFF09");
          } else if (copied) {
            notify("\u5DF2\u590D\u5236\u6807\u9898+\u63CF\u8FF0+\u8BDD\u9898\uFF0C\u5E76\u6253\u5F00\u6296\u97F3\u4E0A\u4F20\u9875");
          } else {
            setFallbackText(text);
            notify("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u81EA\u52A8\u590D\u5236\uFF1A\u6587\u6848\u5DF2\u653E\u5230\u4E0B\u65B9\u6846\u91CC\uFF0C\u70B9\u4E00\u4E0B\u5168\u9009\u518D Ctrl+C");
          }
        }
      },
      "\u53D1\u5E03"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        disabled: !!busy || running,
        onClick: async () => {
          try {
            await api(`/projects/${project.id}/export-jianying`, { method: "POST" });
            notify("\u6B63\u5728\u5BFC\u51FA\u526A\u6620\u5305\uFF1A\u7247\u6BB5 + \u914D\u97F3 + SRT");
            setStatus((prev) => ({ ...prev || {}, phase: "starting", progress: 1, message: "\u5BFC\u51FA\u526A\u6620\u5305" }));
          } catch (error) {
            fail("\u5BFC\u51FA\u526A\u6620\u5305\u5931\u8D25\uFF1A" + error.message);
          }
        }
      },
      "\u5BFC\u51FA\u526A\u6620\u5305"
    ))), /* @__PURE__ */ import_react.default.createElement("video", { className: "finalvideo", controls: true, src: artifactUrl(project.id, videoArtifact.path) }), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u526A\u6620 11.x \u7684\u8349\u7A3F\u662F\u52A0\u5BC6\u7684\uFF0C\u8FD9\u91CC\u5BFC\u51FA\u300C\u6309\u987A\u5E8F\u7684\u7247\u6BB5 + \u914D\u97F3 + BGM + SRT\u300D\uFF0C\u5728\u526A\u6620\u91CC\u6279\u91CF\u5BFC\u5165\u5373\u53EF\u7EE7\u7EED\u7F16\u8F91\u3002")) : null, publish ? /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title", style: { display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u53D1\u5E03\u6587\u6848"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        onClick: async () => {
          const text = publish.text || `${publish.title}

${publish.description} ${(publish.hashtags || []).join(" ")}`;
          const ok2 = await copyText(text);
          if (ok2) {
            setFallbackText("");
            notify("\u5DF2\u590D\u5236\uFF1A\u6807\u9898 + \u63CF\u8FF0 + \u8BDD\u9898");
          } else {
            setFallbackText(text);
            notify("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u81EA\u52A8\u590D\u5236\uFF1A\u4E0B\u9762\u6846\u91CC\u5DF2\u653E\u597D\uFF0C\u70B9\u4E00\u4E0B\u5168\u9009\u518D Ctrl+C");
          }
        }
      },
      "\u590D\u5236\u5168\u90E8"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "publish" }, project ? /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        className: "pubcover",
        src: artifactUrl(project.id, "output/cover.jpg"),
        alt: "\u5C01\u9762",
        onError: (event) => {
          event.currentTarget.style.display = "none";
        }
      }
    ) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pubtitle" }, publish.title), /* @__PURE__ */ import_react.default.createElement("div", { className: "pubdesc" }, publish.description), /* @__PURE__ */ import_react.default.createElement("div", { className: "pubtags" }, (publish.hashtags || []).map((tag) => /* @__PURE__ */ import_react.default.createElement("span", { key: tag, className: "pubtag" }, tag))), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u6807\u9898 ", publish.titleChars || 0, " \u5B57 \xB7 \u63CF\u8FF0 ", publish.descChars || 0, " \u5B57 \xB7 \u8BDD\u9898 ", (publish.hashtags || []).length, " \u4E2A"), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint", style: { color: "#ffb454" } }, "\u53D1\u5E03\u65F6\u5FC5\u52FE\uFF1A\u81EA\u4E3B\u58F0\u660E \u2192 \u5185\u5BB9\u7531 AI \u751F\u6210\uFF08publish_video.py \u5DF2\u5F3A\u5236\uFF1B\u6CA1\u52FE\u4E0A\u4F1A\u4E2D\u6B62\u53D1\u5E03\uFF09"), fallbackText ? /* @__PURE__ */ import_react.default.createElement(
      "textarea",
      {
        className: "ta",
        style: { minHeight: 96 },
        readOnly: true,
        value: fallbackText,
        onFocus: (event) => event.currentTarget.select(),
        onClick: (event) => event.currentTarget.select()
      }
    ) : null)) : null, /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u7D20\u6750\u6765\u6E90"), /* @__PURE__ */ import_react.default.createElement("div", { className: "inlinerow" }, /* @__PURE__ */ import_react.default.createElement(
      "input",
      {
        className: "ti grow",
        placeholder: "\u7D20\u6750\u76EE\u5F55\uFF0C\u70B9\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u4ECE\u539F\u7247\u5F00\u59CB",
        value: dir,
        onChange: (event) => setDir(event.target.value)
      }
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "bluebtn", onClick: pickMaterialFolder, disabled: busy === "scan" }, "\u9009\u62E9\u6587\u4EF6\u5939"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: () => scan(), disabled: busy === "scan" }, busy === "scan" ? "\u626B\u63CF\u4E2D\u2026" : "\u626B\u63CF"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: addFiles, disabled: busy === "add" }, "\u6DFB\u52A0\u6587\u4EF6")), /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u300C\u9009\u62E9\u6587\u4EF6\u5939\u300D\u9ED8\u8BA4\u6253\u5F00\u539F\u7247\u76EE\u5F55\uFF08", materialRoot() || "~/Desktop/\u77ED\u5267\u89E3\u8BF4/\u539F\u7247", "\uFF09\uFF1B\u9009\u5230\u67D0\u4E00\u90E8\u5C31\u81EA\u52A8\u626B\u63CF\u3002 \u652F\u6301 mp4/mov/mkv/avi/wmv/flv/webm/m4v/ts\uFF1B\u5355\u6279\u6700\u591A 30 \u4E2A\u7D20\u6750\u3001\u603B\u65F6\u957F \u2264180 \u5206\u949F\u3002"), materials.length ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "sum" }, "\u5171 ", /* @__PURE__ */ import_react.default.createElement("b", null, materials.length), " \u4E2A\u7D20\u6750 \xB7 \u603B\u65F6\u957F ", /* @__PURE__ */ import_react.default.createElement("b", null, fmtSpoken(totalDuration)), materials.length > 30 || totalDuration > 180 * 60 ? /* @__PURE__ */ import_react.default.createElement("span", { className: "over" }, " \u8D85\u51FA\u4E0A\u9650\uFF1A\u6700\u591A 30 \u4E2A\u7D20\u6750 / 180 \u5206\u949F") : null), /* @__PURE__ */ import_react.default.createElement("table", { className: "mtab" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 78 } }, "\u7F29\u7565\u56FE"), /* @__PURE__ */ import_react.default.createElement("th", null, "\u6587\u4EF6\u540D"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 74 } }, "\u65F6\u957F"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 92 } }, "\u5206\u8FA8\u7387"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 72 } }, "\u7F16\u7801"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 82 } }, "\u5927\u5C0F"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 56 } }))), /* @__PURE__ */ import_react.default.createElement("tbody", null, materials.map((item) => /* @__PURE__ */ import_react.default.createElement("tr", { key: item.path }, /* @__PURE__ */ import_react.default.createElement("td", null, /* @__PURE__ */ import_react.default.createElement(Thumb, { path: item.path })), /* @__PURE__ */ import_react.default.createElement("td", { className: "cellname", title: item.path }, item.name), /* @__PURE__ */ import_react.default.createElement("td", null, fmtDuration(item.duration)), /* @__PURE__ */ import_react.default.createElement("td", null, item.width && item.height ? `${item.width}\xD7${item.height}` : "\u2014"), /* @__PURE__ */ import_react.default.createElement("td", null, item.codec || "\u2014"), /* @__PURE__ */ import_react.default.createElement("td", null, fmtSize(item.size)), /* @__PURE__ */ import_react.default.createElement("td", null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "linkbtn", onClick: () => removeMaterial(item.path) }, "\u79FB\u9664"))))))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "strip-empty", style: { marginTop: 12 } }, "\u6682\u65E0\u7D20\u6750\uFF1A\u586B\u5199\u76EE\u5F55\u540E\u70B9\u300C\u626B\u63CF\u300D\uFF0C\u6216\u7528\u300C\u6DFB\u52A0\u6587\u4EF6\u300D\u9009\u62E9\u89C6\u9891")), /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u8F6C\u5199\u6458\u8981", /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "linkbtn right",
        onClick: () => project?.id ? loadArtifacts(project.id) : notify("\u8FD8\u6CA1\u6709\u9879\u76EE")
      },
      "\u5237\u65B0"
    )), transcriptRows(transcript).length ? /* @__PURE__ */ import_react.default.createElement("table", { className: "mtab" }, /* @__PURE__ */ import_react.default.createElement("thead", null, /* @__PURE__ */ import_react.default.createElement("tr", null, /* @__PURE__ */ import_react.default.createElement("th", null, "\u7D20\u6750"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 90 } }, "\u6BB5\u6570"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 90 } }, "\u8BED\u8A00"), /* @__PURE__ */ import_react.default.createElement("th", { style: { width: 90 } }, "\u5B57\u6570"))), /* @__PURE__ */ import_react.default.createElement("tbody", null, transcriptRows(transcript).map((row) => /* @__PURE__ */ import_react.default.createElement("tr", { key: row.key }, /* @__PURE__ */ import_react.default.createElement("td", { className: "cellname" }, row.name), /* @__PURE__ */ import_react.default.createElement("td", null, row.segments), /* @__PURE__ */ import_react.default.createElement("td", null, row.language || "\u2014"), /* @__PURE__ */ import_react.default.createElement("td", null, row.chars || "\u2014"))))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u8DD1\u8FC7 ASR \u4E4B\u540E\uFF0C\u8FD9\u91CC\u663E\u793A transcript.json \u7684\u8F6C\u5199\u6458\u8981\u3002")), /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u6587\u6848\u9884\u89C8", /* @__PURE__ */ import_react.default.createElement("span", { className: "subtle" }, scriptStats.lines.length ? `${scriptStats.lines.length} \u53E5 / ${scriptStats.chars} \u5B57 \xB7 \u76EE\u6807 ${scriptStats.target} \u5B57` : "\u5C1A\u65E0\u6587\u6848"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "linkbtn right",
        onClick: () => project?.id ? loadArtifacts(project.id) : notify("\u8FD8\u6CA1\u6709\u9879\u76EE")
      },
      "\u5237\u65B0"
    )), scriptStats.lines.length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "scriptlist" }, scriptStats.lines.map((line, index) => /* @__PURE__ */ import_react.default.createElement("div", { className: "scriptline", key: `${index}-${line.slice(0, 6)}` }, /* @__PURE__ */ import_react.default.createElement("i", null, String(index + 1).padStart(2, "0")), /* @__PURE__ */ import_react.default.createElement("span", null, line)))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "hint" }, "\u751F\u6210\u6587\u6848\u540E\u51FA\u73B0\u5728\u8FD9\u91CC\uFF08\u540C\u65F6\u5199\u5165 output/script.json\uFF09\u3002"), openArtifacts.length ? /* @__PURE__ */ import_react.default.createElement(Artifacts, { projectId: project?.id, items: openArtifacts }) : null)) : null), /* @__PURE__ */ import_react.default.createElement("div", { className: "footerbar" }, running ? /* @__PURE__ */ import_react.default.createElement("div", { className: "footprog" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "pbar" }, /* @__PURE__ */ import_react.default.createElement("i", { style: { width: `${clamp(Number(status.progress) || 0, 0, 100)}%` } })), /* @__PURE__ */ import_react.default.createElement("span", { className: "footphase" }, status.stage && status.stage !== status.phase ? `${status.stage} \xB7 ` : "", status.phase, " \xB7 ", status.progress || 0, "%")) : null, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        disabled: !!busy,
        onClick: () => startRun("plan"),
        title: "\u53EA\u521B\u5EFA\u9879\u76EE\u5E76\u751F\u6210\u6587\u6848\uFF0C\u4E0D\u5408\u6210\u89C6\u9891"
      },
      "\u4EC5\u521B\u5EFA\u9879\u76EE"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn primary",
        disabled: !!busy || running,
        onClick: () => startRun("full")
      },
      /* @__PURE__ */ import_react.default.createElement("svg", { width: "13", height: "13", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M8 12.5V3.5M8 3.5L4 7.5M8 3.5l4 4", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" })),
      busy === "full" ? "\u63D0\u4EA4\u4E2D\u2026" : running ? "\u751F\u6210\u4E2D\u2026" : "\u751F\u6210\u89C6\u9891"
    ))), toast ? /* @__PURE__ */ import_react.default.createElement("div", { className: "toast" }, toast) : null);
  }
  var artifactIcon = (name) => {
    const lower = String(name || "").toLowerCase();
    if (lower.endsWith(".mp4")) return "\u{1F39E}";
    if (/\.(jpe?g|png|webp)$/.test(lower)) return "\u{1F5BC}";
    return "\u{1F4C4}";
  };
  function StepBar({ stages, activeKey, onPick, counts, tick }) {
    const total = counts?.total || stages.length || 6;
    const done = counts?.withArtifact || 0;
    const overall = Math.round(done / Math.max(1, total) * 100);
    return /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u603B\u8FDB\u5EA6"), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, height: 6, borderRadius: 3, background: "var(--line)", overflow: "hidden" } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { width: `${overall}%`, height: "100%", background: "var(--accent)", transition: "width .3s" } })), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, done, "/", total, " \u6B65\u5B8C\u6210 \xB7 ", overall, "%")), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gridTemplateColumns: `repeat(${Math.max(1, stages.length)}, minmax(0, 1fr))`, gap: 6 } }, stages.map((item) => {
      const active = item.key === activeKey;
      const running = item.status === "running";
      const failed = item.status === "failed";
      const finished = item.status === "done";
      const pct = running ? Math.max(4, Math.min(100, Number(item.progress) || 0)) : finished ? 100 : 0;
      const color = failed ? "var(--danger, #ef4444)" : running ? "#f59e0b" : finished ? item.verdict === "inaccurate" ? "var(--danger, #ef4444)" : "var(--accent)" : "#6b7280";
      const elapsed = running && item.startedAt ? Math.max(0, Math.round((Date.now() - new Date(item.startedAt).getTime()) / 1e3)) : 0;
      const badge = failed ? "\u5931\u8D25" : running ? `\u8FD0\u884C\u4E2D ${pct}%${elapsed ? ` \xB7 ${elapsed}s` : ""}` : finished ? item.verdict === "inaccurate" ? "\u4E0D\u51C6\u786E" : item.verdict === "accurate" ? "\u51C6\u786E" : "\u5DF2\u5B8C\u6210" : "\u7B49\u5F85";
      const line = running ? item.message || "\u6B63\u5728\u51C6\u5907\u2026" : failed ? item.error || "\u5931\u8D25" : finished ? `${item.seconds ? item.seconds + "s" : ""}${Object.keys(item.summary || {}).length ? " \xB7 " + Object.keys(item.summary).slice(0, 2).join("/") : ""}` : "\u8FD8\u6CA1\u5F00\u59CB";
      return /* @__PURE__ */ import_react.default.createElement(
        "div",
        {
          key: item.key,
          role: "button",
          tabIndex: 0,
          onClick: () => onPick(item.key),
          onKeyDown: (event) => {
            if (event.key === "Enter") onPick(item.key);
          },
          title: line,
          style: {
            cursor: "pointer",
            padding: "8px 8px 7px",
            border: `1px solid ${active ? "var(--accent)" : "var(--line)"}`,
            borderTop: `3px solid ${color}`,
            borderRadius: 8,
            background: active ? "rgba(79,140,255,.10)" : "transparent",
            boxShadow: running ? "0 0 0 2px rgba(245,158,11,.18)" : "none"
          }
        },
        /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 6 } }, /* @__PURE__ */ import_react.default.createElement("span", { style: { fontWeight: 700, fontSize: 12.5 } }, item.no, ". ", item.title), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { marginLeft: "auto", color } }, badge)),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 11, marginTop: 2 } }, item.subtitle),
        /* @__PURE__ */ import_react.default.createElement("div", { style: { height: 5, borderRadius: 3, background: "var(--line)", overflow: "hidden", margin: "6px 0 4px" } }, /* @__PURE__ */ import_react.default.createElement("div", { style: {
          width: `${pct}%`,
          height: "100%",
          background: color,
          transition: "width .4s",
          opacity: running ? 0.95 : 1
        } })),
        /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: {
          fontSize: 11,
          minHeight: 28,
          lineHeight: "14px",
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical"
        } }, line)
      );
    })));
  }
  var ReviewBoundary = class extends import_react.default.Component {
    constructor(props) {
      super(props);
      this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    componentDidCatch(error, info) {
      console.error("[review] \u6E32\u67D3\u5931\u8D25", error, info);
    }
    render() {
      if (this.state.error) {
        return /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title" }, "\u5DE5\u4F5C\u6D41\u6E32\u67D3\u51FA\u9519"), /* @__PURE__ */ import_react.default.createElement("pre", { style: { whiteSpace: "pre-wrap", fontSize: 12, maxHeight: 320, overflow: "auto" } }, String(this.state.error?.stack || this.state.error?.message || this.state.error)), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u628A\u4E0A\u9762\u8FD9\u6BB5\u53D1\u7ED9\u6211\u5373\u53EF\u5B9A\u4F4D\uFF1B\u5176\u5B83\u9875\u7B7E\u4E0D\u53D7\u5F71\u54CD\u3002"));
      }
      return this.props.children;
    }
  };
  function ReviewPage({ api: api2, API: API2, projectId, projectName, materials, config, onRender }) {
    const [runs, setRuns] = (0, import_react.useState)([]);
    const [data, setData] = (0, import_react.useState)(null);
    const [stageKey, setStageKey] = (0, import_react.useState)("asr");
    const [rtab, setRtab] = (0, import_react.useState)("artifact");
    const [note, setNote] = (0, import_react.useState)("");
    const [msg, setMsg] = (0, import_react.useState)("");
    const [busy, setBusy] = (0, import_react.useState)("");
    const [showNew, setShowNew] = (0, import_react.useState)(false);
    const [texts, setTexts] = (0, import_react.useState)({});
    const [form, setForm] = (0, import_react.useState)(() => {
      let styles = ["\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5"];
      try {
        const chosen = localStorage.getItem("aiv.style.chosen");
        const saved = JSON.parse(localStorage.getItem("aiv.review.styles") || "null");
        if (chosen) styles = [chosen];
        else if (Array.isArray(saved) && saved[0] && saved[0] !== "\u8F7B\u677E\u53E3\u8BED\u5316") styles = saved;
      } catch {
      }
      let copyModel = "ai-hive/gemini-4-argon";
      try {
        const savedModel = localStorage.getItem("aiv.copy.model");
        if (savedModel) copyModel = savedModel;
      } catch {
      }
      return { wordCount: 500, styles, copyModel, technique: "\u94A9\u5B50-\u53CD\u8F6C-\u7559\u6263", vlm: true, useFacts: true, sceneThreshold: 0.3 };
    });
    const [variants, setVariants] = (0, import_react.useState)([]);
    const [tick, setTick] = (0, import_react.useState)(0);
    const [pipe, setPipe] = (0, import_react.useState)(null);
    const [autoRender, setAutoRender] = (0, import_react.useState)(false);
    const [projects, setProjects] = (0, import_react.useState)([]);
    const [pickedId, setPickedId] = (0, import_react.useState)(projectId || "");
    const [projectMaterials, setProjectMaterials] = (0, import_react.useState)([]);
    const [projectConfig, setProjectConfig] = (0, import_react.useState)(null);
    const selectedProject = (0, import_react.useRef)(pickedId);
    selectedProject.current = pickedId;
    const runRequest = (0, import_react.useRef)(0);
    const [rendered, setRendered] = (0, import_react.useState)("");
    const [asrOk, setAsrOk] = (0, import_react.useState)(null);
    const [edlRows, setEdlRows] = (0, import_react.useState)([]);
    const [appliedRun, setAppliedRun] = (0, import_react.useState)("");
    const appliedOk = Boolean(data && appliedRun === data.runId && (!data.projectId || data.projectId === pickedId));
    const selectedRun = (0, import_react.useRef)("");
    selectedRun.current = data?.runId || "";
    const [edlPreview, setEdlPreview] = (0, import_react.useState)(null);
    const edlVideoRef = (0, import_react.useRef)(null);
    const [edlOpen, setEdlOpen] = (0, import_react.useState)(false);
    const [copyMap, setCopyMap] = (0, import_react.useState)(null);
    const [copyMapOpen, setCopyMapOpen] = (0, import_react.useState)(false);
    const [copyMapBusy, setCopyMapBusy] = (0, import_react.useState)(false);
    const [copyPreview, setCopyPreview] = (0, import_react.useState)(null);
    const copyVideoRef = (0, import_react.useRef)(null);
    const copyDone = Boolean((data?.stages || []).find((item) => item.key === "copy")?.status === "done");
    const refreshList = async () => {
      try {
        const payload = await api2("/review");
        const rows = payload.runs || [];
        setRuns(rows);
        return rows;
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    const openRun = async (runId) => {
      if (selectedProject.current !== pickedId) return;
      const request = ++runRequest.current;
      try {
        const payload = await api2(`/review/${encodeURIComponent(runId)}`);
        if (request !== runRequest.current || pickedId !== selectedProject.current) return;
        const owner = payload.state.projectId || pickedId;
        if (owner !== pickedId) return;
        if (runId !== selectedRun.current) {
          setCopyMapOpen(false);
          setCopyMap(null);
          setVariants([]);
        }
        setData(payload.state);
        try {
          if (owner) localStorage.setItem("aiv.review.run." + owner, runId);
        } catch {
        }
        const copyStage = (payload.state.stages || []).find((item) => item.key === "copy");
        const manifest = (copyStage?.artifacts || []).find((file) => /06-copy\.json$/i.test(String(file)));
        if (manifest) {
          fetch(`${API2}/review-file?runId=${encodeURIComponent(runId)}&path=${encodeURIComponent(manifest)}`).then((response) => response.json()).then((list) => {
            if (request === runRequest.current) setVariants(Array.isArray(list) ? list : []);
          }).catch(() => {
          });
        } else {
          setVariants([]);
        }
        setShowNew(false);
        setNote("");
        setTexts({});
        const stages = payload.state.stages || [];
        if (!stages.some((item) => item.key === stageKey)) setStageKey("asr");
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    (0, import_react.useEffect)(() => {
      setPickedId(projectId || "");
    }, [projectId]);
    (0, import_react.useEffect)(() => {
      void api2("/asr/status").then((payload) => setAsrOk(Boolean(payload.ok))).catch(() => setAsrOk(false));
    }, []);
    (0, import_react.useEffect)(() => {
      void api2("/projects").then((payload) => setProjects(payload.projects || [])).catch(() => setProjects([]));
    }, []);
    (0, import_react.useEffect)(() => {
      let alive = true;
      setProjectMaterials([]);
      setProjectConfig(null);
      if (!pickedId) return;
      void api2(`/projects/${encodeURIComponent(pickedId)}`).then((payload) => {
        if (!alive) return;
        const project = payload.project || {};
        setProjectMaterials(project.materials || []);
        setProjectConfig(project.config || null);
      }).catch(() => {
      });
      return () => {
        alive = false;
      };
    }, [pickedId]);
    (0, import_react.useEffect)(() => {
      let alive = true;
      ++runRequest.current;
      setData(null);
      setCopyMapOpen(false);
      setAppliedRun("");
      setAutoRender(false);
      setVariants([]);
      setPipe(null);
      const restore = async () => {
        const rows = await refreshList();
        if (!alive || !Array.isArray(rows)) return;
        const storeKey = pickedId ? "aiv.review.run." + pickedId : "";
        const remembered = storeKey ? localStorage.getItem(storeKey) : "";
        const matched = rows.filter((run) => run.projectId === pickedId);
        const target = matched.find((run) => run.runId === remembered)?.runId || matched[0]?.runId;
        if (!target) return;
        void openRun(target);
      };
      void restore();
      return () => {
        alive = false;
      };
    }, [pickedId]);
    (0, import_react.useEffect)(() => {
      if (!pickedId) return void 0;
      let alive = true;
      const pull = async () => {
        try {
          const { state: status } = await api2(`/projects/${encodeURIComponent(pickedId)}/status`);
          if (!alive) return;
          const phase = String(status?.phase || "");
          if (PIPE_PHASES[phase] && !["done", "plan", "idle", "failed", "created", "canceled"].includes(phase)) {
            setPipe({
              phase,
              label: PIPE_PHASES[phase].label,
              step: PIPE_PHASES[phase].step,
              progress: Number(status?.progress || 0),
              message: String(status?.message || "")
            });
          } else {
            setPipe(null);
          }
        } catch {
          if (alive) setPipe(null);
        }
      };
      void pull();
      const timer = setInterval(pull, 1500);
      return () => {
        alive = false;
        clearInterval(timer);
      };
    }, [pickedId]);
    (0, import_react.useEffect)(() => {
      const anyRunning = (data?.stages || []).some((item) => item.status === "running");
      if (!anyRunning) return void 0;
      const beat = setInterval(() => setTick((value) => value + 1), 1e3);
      return () => clearInterval(beat);
    }, [data]);
    (0, import_react.useEffect)(() => {
      if (!data) return void 0;
      const running = (data.stages || []).some((item) => item.status === "running");
      if (!running) return void 0;
      const runningKey = (data.stages || []).find((item) => item.status === "running")?.key;
      if (runningKey && runningKey !== stageKey) setStageKey(runningKey);
      const timer = setTimeout(() => {
        void openRun(data.runId);
      }, 1200);
      return () => clearTimeout(timer);
    }, [data]);
    const stage = (data?.stages || []).find((item) => item.key === stageKey) || (data?.stages || [])[0];
    const stalledMin = (() => {
      if (stage?.status !== "running") return 0;
      const stamp = stage.updatedAt || stage.startedAt;
      if (!stamp) return 0;
      const at = Date.parse(stamp.endsWith("Z") ? stamp : stamp + "Z");
      if (!Number.isFinite(at)) return 0;
      return Math.max(0, Math.floor((Date.now() - at) / 6e4));
    })();
    (0, import_react.useEffect)(() => {
      if (!data || !autoRender || !onRender || !pickedId || data.projectId && data.projectId !== pickedId) return;
      const stages = data.stages || [];
      const allDone = stages.length > 0 && stages.every((item) => item.status === "done");
      if (allDone && rendered !== data.runId) {
        setRendered(data.runId);
        setMsg("\u516D\u6B65\u5168\u90E8\u5B8C\u6210 \u2192 \u81EA\u52A8\u5F00\u59CB\u6E32\u67D3\u6210\u7247");
        api2(`/review/${encodeURIComponent(data.runId)}/apply`, {
          method: "POST",
          body: JSON.stringify({ projectId: pickedId, style: form.styles[0] || "" }),
          timeoutMs: 5 * 60 * 1e3
        }).then((applied) => onRender(applied.projectId)).catch((error) => setMsg(error.message));
      }
    }, [data, pickedId, autoRender, onRender, rendered, form.styles]);
    (0, import_react.useEffect)(() => {
      if (!stage) return;
      setNote(stage.note || "");
      const need = (stage.artifacts || []).find((file) => /\.(srt|md|json|txt)$/i.test(String(file)));
      if (!need || texts[stage.key]) return;
      fetch(`${API2}/review-file?runId=${encodeURIComponent(data.runId)}&path=${encodeURIComponent(need)}`).then((response) => response.text()).then((body) => setTexts((prev) => ({ ...prev, [stage.key]: body }))).catch(() => {
      });
    }, [stageKey, data]);
    const runAllStages = async () => {
      if (!data) return;
      setMsg("\u8FDE\u7EED\u8FD0\u884C\uFF1A1\u21926 \u4F9D\u6B21\u6267\u884C\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u843D\u811A\u672C");
      try {
        await api2(`/review/${encodeURIComponent(data.runId)}/run`, {
          method: "POST",
          body: JSON.stringify({
            force: false,
            autoApply: !autoRender,
            style: form.styles[0] || "\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5",
            copyModel: form.copyModel || "ai-hive/gemini-4-argon",
            wordCountAuto: true
          })
        });
        setRendered("");
        setTimeout(() => {
          void openRun(data.runId);
        }, 800);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    const previewShot = (row) => {
      if (!row || !row.path) return;
      const begin = Number(row.t != null ? row.t : row.start) || 0;
      const span = Number(row.duration) || 0;
      setCopyPreview({
        path: row.path,
        t: begin,
        no: row.no,
        text: row.text || "",
        episode: row.episode,
        epName: row.epName,
        from: row.frameFrom || (span ? "group" : ""),
        fallback: false,
        error: null,
        end: span ? begin + span : 0
      });
    };
    const nudgeGroup = async (group, episodeDelta, startDelta) => {
      if (!data) return;
      const next = {
        episode: Math.max(1, Number(group.episode || 1) + (episodeDelta || 0)),
        start: Math.max(0, Number(group.start || 0) + (startDelta || 0))
      };
      setCopyMapBusy(true);
      try {
        const payload = await api2(`/review/${encodeURIComponent(data.runId)}/copy-map`, {
          method: "POST",
          body: JSON.stringify({
            style: copyMap?.style || form.styles?.[0] || "",
            overrides: { [group.no]: next }
          }),
          timeoutMs: 12e4
        });
        setCopyMap(payload);
        const after = (payload.groups || []).find((item) => item.no === group.no);
        const applied = after && Number(after.episode) === next.episode;
        setMsg(applied ? `\u6BB5${String(group.no).padStart(2, "0")} \u5DF2\u6539\u5230 ep${next.episode} @ ${next.start.toFixed(1)}s` : "\u6BB5\u5FAE\u8C03\u6CA1\u751F\u6548\uFF1A\u5BBF\u4E3B\u534A\u6CA1\u91CD\u542F\uFF08\u8DEF\u7531\u672A\u8F6C\u53D1 overrides\uFF09\u3002\u91CD\u542F\u4E00\u6B21 DSH Desktop \u540E\u518D\u70B9\u5373\u53EF");
      } catch (error) {
        setMsg(`\u8C03\u6574\u5931\u8D25\uFF1A${String(error.message || error)}`);
      } finally {
        setCopyMapBusy(false);
      }
    };
    const openCopyMap = async (styleHint) => {
      if (!data) return;
      setCopyMapBusy(true);
      setMsg("\u6B63\u5728\u6574\u7406\u300C\u6587\u6848 \u2194 \u753B\u9762\u300D\u2026");
      try {
        const style = styleHint || form.styles?.[0] || "";
        const payload = await api2(`/review/${encodeURIComponent(data.runId)}/copy-map`, {
          method: "POST",
          body: JSON.stringify({ style })
        });
        if (pickedId !== selectedProject.current || data.runId !== selectedRun.current) return;
        setCopyMap(payload);
        setCopyMapOpen(true);
        setMsg(`\u6587\u6848 ${payload.lines} \u53E5 / ${payload.chars} \u5B57\uFF0C\u753B\u9762\u5DF2\u9010\u53E5\u5BF9\u597D\u2014\u2014\u786E\u8BA4\u540E\u70B9\u300C\u786E\u8BA4\u6587\u6848\uFF0C\u751F\u6210\u5B8C\u6574\u89C6\u9891\u300D`);
      } catch (error) {
        const text = String(error.message || error).replace(/HTTP \d+ · /, "").replace(/^RuntimeError:\s*/, "").replace(/^ValueError:\s*/, "");
        setMsg(`\u6587\u6848\u2194\u753B\u9762 \u62C9\u53D6\u5931\u8D25\uFF1A${text}`);
      } finally {
        setCopyMapBusy(false);
      }
    };
    const runStage = async () => {
      if (!data || !stage) return;
      setBusy(stage.key);
      setMsg(`\u6B63\u5728\u8DD1\u300C${stage.title}\u300D\u2026`);
      try {
        const payload = { stage: stage.key };
        if (stage.key === "copy") {
          payload.params = {
            styles: form.styles?.length ? form.styles : ["\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5"],
            copyModel: form.copyModel || "ai-hive/gemini-4-argon",
            wordCountAuto: true
          };
        }
        await api2(`/review/${encodeURIComponent(data.runId)}/stage`, {
          method: "POST",
          body: JSON.stringify(payload),
          timeoutMs: 20 * 60 * 1e3
        });
        setTimeout(() => {
          void openRun(data.runId);
          setBusy("");
        }, 1200);
        if (stage.key === "copy") {
          setTimeout(() => {
            void openCopyMap(form.styles?.[0] || "");
          }, 1800);
        }
      } catch (error) {
        setMsg(String(error.message || error));
        setBusy("");
      }
    };
    const sendVerdict = async (verdict) => {
      if (!data || !stage) return;
      try {
        const payload = await api2(`/review/${encodeURIComponent(data.runId)}/verdict`, {
          method: "POST",
          body: JSON.stringify({ stage: stage.key, verdict, note })
        });
        setData(payload.state);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    const resetStage = async () => {
      if (!data || !stage) return;
      try {
        const payload = await api2(`/review/${encodeURIComponent(data.runId)}/reset`, {
          method: "POST",
          body: JSON.stringify({ stage: stage.key })
        });
        setData(payload.state);
        setTexts((prev) => ({ ...prev, [stage.key]: "" }));
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    const effectiveMaterials = pickedId === projectId && !projectConfig ? materials || [] : projectMaterials;
    const autoPlan = planForEpisodes(effectiveMaterials.length);
    const autoWordCount = autoPlan ? autoPlan.chars : Number(form.wordCount) || 500;
    const createRun = async () => {
      if (!pickedId) {
        setMsg("\u5148\u9009\u4E00\u4E2A\u9879\u76EE");
        return;
      }
      if (!effectiveMaterials.length) {
        setMsg("\u8FD9\u4E2A\u9879\u76EE\u8FD8\u6CA1\u6709\u7D20\u6750\uFF1A\u53BB\u300C\u7D20\u6750\u300D\u9875\u626B\u63CF\u76EE\u5F55\u6216\u6DFB\u52A0\u6587\u4EF6\u540E\u518D\u56DE\u6765");
        return;
      }
      try {
        const payload = await api2("/review", {
          method: "POST",
          body: JSON.stringify({ ...form, wordCount: autoWordCount, wordCountAuto: true, projectId: pickedId })
        });
        setMsg(`\u5DF2\u521B\u5EFA ${payload.runId}`);
        await refreshList();
        await openRun(payload.runId);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    };
    const counts = data?.counts || { reviewed: 0, total: 6, withArtifact: 0, inaccurate: 0 };
    const files = stage?.artifacts || [];
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "pane-card" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "vs-title", style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      rowGap: 6,
      columnGap: 12
    } }, /* @__PURE__ */ import_react.default.createElement("span", { style: { flex: "0 0 auto" } }, "\u5DE5\u4F5C\u6D41 \xB7 \u516D\u6B65\u6D41\u6C34\u7EBF"), /* @__PURE__ */ import_react.default.createElement("span", { style: {
      display: "flex",
      flexWrap: "wrap",
      rowGap: 6,
      columnGap: 8,
      alignItems: "center",
      justifyContent: "flex-end",
      flex: "1 1 420px",
      minWidth: 0
    } }, /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        value: pickedId,
        onChange: (event) => setPickedId(event.target.value),
        style: { maxWidth: 260, minWidth: 150, flex: "0 1 auto", fontSize: 12.5, padding: "4px 8px" },
        title: projects.find((item) => item.id === pickedId)?.id || ""
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "" }, "\u9009\u62E9\u9879\u76EE\u2026\uFF08\u5171 ", projects.length, " \u4E2A\uFF09"),
      projects.map((item) => {
        const rawName = String(item.name || item.id);
        const short = rawName.length > 18 ? rawName.slice(0, 18) + "\u2026" : rawName;
        const suffix = String(item.id || "").split("-").pop().slice(-6);
        return /* @__PURE__ */ import_react.default.createElement(
          "option",
          {
            key: item.id,
            value: item.id,
            style: { background: "#1a1d24", color: "#e6e8ee" }
          },
          short,
          " \xB7 ",
          suffix,
          item.updatedAt ? " \xB7 " + String(item.updatedAt).slice(5, 16).replace("T", " ") : ""
        );
      })
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: {
      padding: "2px 8px",
      borderRadius: 999,
      fontSize: 11,
      border: `1px solid ${asrOk ? "#22c55e" : "#f59e0b"}`,
      color: asrOk ? "#22c55e" : "#f59e0b",
      cursor: asrOk ? "default" : "pointer"
    }, onClick: async () => {
      if (asrOk) return;
      try {
        const result = await api2("/asr/start", { method: "POST" });
        setAsrOk(Boolean(result.ok));
        setMsg(result.ok ? "ASR \u670D\u52A1\u5DF2\u542F\u52A8" : `ASR \u542F\u52A8\u5931\u8D25\uFF1A${result.why}`);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, "ASR ", asrOk === null ? "\u68C0\u6D4B\u4E2D" : asrOk ? "\u5728\u7EBF" : "\u79BB\u7EBF \xB7 \u70B9\u6B64\u542F\u52A8"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u7D20\u6750 ", effectiveMaterials.length, " \u4E2A"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5B8C\u6210 ", counts.withArtifact, "/", counts.total), /* @__PURE__ */ import_react.default.createElement("label", { className: "thint", style: { display: "flex", gap: 4, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("input", { type: "checkbox", checked: autoRender, onChange: (event) => setAutoRender(event.target.checked) }), "\u8DD1\u5B8C\u81EA\u52A8\u5F00\u6E32"), /* @__PURE__ */ import_react.default.createElement("span", { style: { flexBasis: "100%", height: 0 } }), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: runAllStages, disabled: !data }, "\u8FDE\u7EED\u8FD0\u884C"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn",
        disabled: !data || !copyDone,
        title: copyDone ? "\u9010\u53E5\u770B\u300C\u6587\u6848 \u2194 \u753B\u9762\u300D\uFF0C\u786E\u8BA4\u540E\u624D\u4F1A\u6309\u8FD9\u5F20\u8868\u526A\u8F91" : "\u5148\u751F\u6210\u7B2C 6 \u6B65\u300C\u751F\u6210\u89E3\u8BF4\u6587\u6848\u300D\uFF0C\u8FD9\u91CC\u624D\u80FD\u786E\u8BA4",
        onClick: () => {
          void openCopyMap(form.styles?.[0] || "");
        }
      },
      copyMapBusy ? "\u6574\u7406\u4E2D\u2026" : appliedOk ? "\u2460 \u5DF2\u786E\u8BA4 \xB7 \u518D\u68C0\u67E5" : "\u2460 \u786E\u8BA4\u6587\u6848"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn primary",
        disabled: !data || !appliedOk,
        title: appliedOk ? "\u6309\u786E\u8BA4\u8FC7\u7684\u6587\u6848 + \u5BF9\u5E94\u8868\u62FC\u6210\u7247" : "\u5148\u70B9\u5DE6\u8FB9\u300C\u2460 \u786E\u8BA4\u6587\u6848\u300D\uFF0C\u786E\u8BA4\u540E\u8FD9\u91CC\u624D\u4F1A\u4EAE",
        onClick: async () => {
          try {
            await onRender(data.projectId || pickedId);
          } catch (error) {
            setMsg(error.message);
          }
        }
      },
      appliedOk ? "\u2461 \u751F\u6210\u89C6\u9891" : "\u2461 \u751F\u6210\u89C6\u9891 \u23F3"
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", disabled: !data, onClick: async () => {
      if (!data) return;
      const seconds = Number(window.prompt("\u9AD8\u5149\u7247\u76EE\u6807\u65F6\u957F\uFF08\u79D2\uFF09", "60") || 60);
      setMsg(`\u7EAF\u539F\u7247\u9AD8\u5149\uFF1A\u6B63\u5728\u6311\u9009\u7CBE\u5F69\u7247\u6BB5\u5E76\u6E32\u67D3\uFF08\u7EA6 1\u20133 \u5206\u949F\uFF09\u2026`);
      try {
        const result = await api2(`/review/${encodeURIComponent(data.runId)}/highlight`, {
          method: "POST",
          body: JSON.stringify({ target: seconds, bgm: config?.bgm || "" })
        });
        setMsg(`\u9AD8\u5149\u7247\u5B8C\u6210\uFF1A${result.seconds}s / ${result.plan} \u6BB5 \u2192 ${result.path}`);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, "\u7EAF\u539F\u7247\u9AD8\u5149"), /* @__PURE__ */ import_react.default.createElement("span", { style: { marginLeft: "auto" } }), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", disabled: !pickedId, onClick: async () => {
      if (!pickedId) return;
      try {
        const info = await api2(`/projects/${encodeURIComponent(pickedId)}/voice`);
        setMsg(`\u914D\u97F3\u8F68\uFF1A${info.ttsLines} \u53E5 / ${(info.bytes / 1024 / 1024).toFixed(1)} MB`);
        if (info.url) window.open(info.url, "_blank");
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, "\u8BD5\u542C\u914D\u97F3"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: () => {
      setShowNew((value) => !value);
      setTexts({});
      setVariants([]);
      setCopyMap(null);
      setCopyMapOpen(false);
      setAppliedRun("");
      try {
        if (pickedId) localStorage.removeItem("aiv.review.run." + pickedId);
      } catch {
      }
    } }, "\u65B0\u5EFA\u6D41\u7A0B"))), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", margin: "10px 0 4px" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u811A\u672C\u751F\u6210\u6A21\u578B"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        value: form.copyModel || "ai-hive/gemini-4-argon",
        onChange: (event) => {
          const picked = event.target.value;
          setForm({ ...form, copyModel: picked });
          try {
            localStorage.setItem("aiv.copy.model", picked);
          } catch {
          }
        },
        style: { minWidth: 190, fontSize: 12.5, padding: "4px 8px" },
        "aria-label": "\u811A\u672C\u751F\u6210\u6A21\u578B"
      },
      /* @__PURE__ */ import_react.default.createElement("option", { value: "ai-hive/gemini-4-argon", style: { background: "#1a1d24", color: "#e6e8ee" } }, "Gemini 4\uFF08ai-hive/gemini-4-argon\uFF09"),
      /* @__PURE__ */ import_react.default.createElement("option", { value: "deepseek-account/deepseek-flash", style: { background: "#1a1d24", color: "#e6e8ee" } }, "DeepSeek Flash\uFF08deepseek-flash\uFF09")
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u89E3\u8BF4\u6587\u6848\u98CE\u683C"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        value: form.styles[0] || "\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5",
        onChange: (event) => {
          const picked = event.target.value;
          setForm({ ...form, styles: [picked] });
          try {
            localStorage.setItem("aiv.style.chosen", picked);
          } catch {
          }
        },
        style: { minWidth: 150, fontSize: 12.5, padding: "4px 8px" },
        "aria-label": "\u89E3\u8BF4\u6587\u6848\u98CE\u683C"
      },
      COPY_STYLES.map((style) => /* @__PURE__ */ import_react.default.createElement("option", { key: style, value: style, style: { background: "#1a1d24", color: "#e6e8ee" } }, style))
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u5199\u4F5C\u624B\u6CD5"), /* @__PURE__ */ import_react.default.createElement(
      "select",
      {
        value: form.technique || "\u94A9\u5B50-\u53CD\u8F6C-\u7559\u6263",
        onChange: (event) => setForm({ ...form, technique: event.target.value }),
        style: { minWidth: 140, fontSize: 12.5, padding: "4px 8px" },
        "aria-label": "\u5199\u4F5C\u624B\u6CD5"
      },
      ["\u94A9\u5B50-\u53CD\u8F6C-\u7559\u6263", "\u5012\u53D9\u590D\u76D8", "\u5BF9\u6BD4\u5E76\u7F6E", "\u9636\u68AF\u52A0\u7801", "\u767D\u63CF\u63A8\u8FDB"].map((item) => /* @__PURE__ */ import_react.default.createElement("option", { key: item, value: item, style: { background: "#1a1d24", color: "#e6e8ee" } }, item))
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\uFF08\u5B57\u6570/\u65F6\u957F\u81EA\u52A8\u5B9A \xB7 \u7B2C 6 \u6B65\u6309\u6240\u9009\u6A21\u578B\u4E0E\u5267\u60C5\u751F\u6210\uFF09")), showNew ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gap: 8, margin: "10px 0", padding: 10, border: "1px solid var(--line)", borderRadius: 8 } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u5F53\u524D\u9879\u76EE\uFF1A", /* @__PURE__ */ import_react.default.createElement("b", null, projects.find((item) => item.id === pickedId)?.name || projectName || "\uFF08\u672A\u9009\uFF09"), " \xB7 ", "\u7D20\u6750 ", effectiveMaterials.length, " \u4E2A", effectiveMaterials.length ? "\uFF08\u7B2C 1 \u6B65\u4F1A\u9010\u96C6\u8F6C\u5F55\uFF09" : projectConfig?.sourceDir ? " \xB7 \u8FD0\u884C\u65F6\u4F1A\u626B\u63CF\u7D20\u6750\u76EE\u5F55" : " \u2192 \u5148\u53BB\u300C\u7D20\u6750\u300D\u9875\u626B\u63CF/\u6DFB\u52A0\u6587\u4EF6"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u89E3\u8BF4\u5B57\u6570\uFF08\u81EA\u52A8\uFF09"), /* @__PURE__ */ import_react.default.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ import_react.default.createElement("b", { style: { fontSize: 15 } }, autoWordCount), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { fontSize: 12 } }, autoPlan ? `\u4F53\u91CF\u4E0A\u9650 \u2248 ${autoPlan.label}\uFF08${autoPlan.episodes} \u96C6 \xB7 \u89E3\u8BF4\u5230\u9876 ${autoPlan.narration}s / ${autoPlan.chars} \u5B57 \xB7 \u539F\u7247 ${Math.round(autoPlan.ratio * 100)}% \u2248 ${autoPlan.clipSeconds}s\uFF09\xB7 \u5B9E\u9645\u5B57\u6570\u5728\u7B2C6\u6B65\u6309\u5B57\u5E55\u91CF\uFF0B\u5267\u60C5\u62CD\u6570\u5B9A` : "\uFF08\u5148\u52A0\u7D20\u6750\uFF0C\u8FD9\u91CC\u4F1A\u7ED9\u51FA\u4F53\u91CF\u4E0A\u9650\uFF09"))), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u7B2C6\u6B65\uFF1A\u6309\u4E0A\u65B9\u9009\u5B9A\u7684\u300C", form.styles[0] || "\u7B2C\u4E09\u4EBA\u79F0\u5267\u60C5", "\u300D+\u300C", form.technique || "\u94A9\u5B50-\u53CD\u8F6C-\u7559\u6263", "\u300D\u751F\u6210")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn",
        onClick: createRun,
        disabled: !pickedId || !effectiveMaterials.length && !projectConfig?.sourceDir
      },
      "\u521B\u5EFA\u5DE5\u4F5C\u6D41"
    ))) : null, data ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr", gap: 12, marginTop: 10 } }, pipe ? /* @__PURE__ */ import_react.default.createElement("div", { style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 10,
      padding: "8px 10px",
      border: "1px solid #f59e0b",
      borderRadius: 8,
      background: "rgba(245,158,11,.10)"
    } }, /* @__PURE__ */ import_react.default.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: "#f59e0b" } }, "\u7BA1\u7EBF\u8FD0\u884C\u4E2D"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { minWidth: 88 } }, pipe.label), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, height: 6, borderRadius: 3, background: "var(--line)", overflow: "hidden" } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { width: `${Math.max(2, Math.min(100, pipe.progress))}%`, height: "100%", background: "#f59e0b", transition: "width .4s" } })), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { minWidth: 42 } }, pipe.progress, "%"), /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        className: "thint",
        style: { maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
        title: pipe.message
      },
      pipe.message
    )) : null, /* @__PURE__ */ import_react.default.createElement(
      StepBar,
      {
        stages: data.stages || [],
        activeKey: stageKey,
        counts: data.counts,
        tick,
        onPick: (key) => {
          setStageKey(key);
          setRtab("artifact");
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("div", { style: { fontWeight: 700 } }, stage ? `${stage.no}. ${stage.title}` : "\u2014"), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, stage ? `${stage.subtitle} \xB7 ${REVIEW_STATUS[stage.status] || stage.status}` : "", stage?.error ? ` \xB7 ${stage.error}` : "")), /* @__PURE__ */ import_react.default.createElement("span", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: resetStage }, "\u91CD\u7F6E"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: runStage, disabled: busy === stage?.key || stage?.status === "running" }, stage?.status === "done" ? "\u91CD\u65B0\u751F\u6210" : "\u751F\u6210\u8FD9\u4E00\u6B65"))), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, margin: "10px 0", alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, stage?.status === "running" ? stalledMin >= 3 ? `\u5DF2 ${stalledMin} \u5206\u949F\u6CA1\u6709\u8FDB\u5C55\uFF0C\u53EF\u80FD\u5361\u4F4F\u4E86\uFF08\u8FDB\u7A0B\u53EF\u80FD\u5DF2\u88AB\u7CFB\u7EDF/\u6740\u8F6F\u4E2D\u65AD\uFF09\u2014\u2014\u70B9\u300C\u91CD\u7F6E\u300D\u540E\u53EF\u91CD\u8DD1\uFF0C\u6216\u770B\u53F3\u4E0B\u65B9\u6267\u884C\u65E5\u5FD7` : "\u6B63\u5728\u8DD1\uFF0C\u8FDB\u5EA6\u89C1\u4E0A\u65B9\u8FDB\u5EA6\u6761" : stage?.status === "done" ? "\u8FD9\u4E00\u6B65\u5DF2\u5B8C\u6210\uFF0C\u4E0D\u6EE1\u610F\u70B9\u53F3\u4E0A\u300C\u91CD\u65B0\u751F\u6210\u300D" : "\u8FD8\u6CA1\u8DD1\uFF1A\u70B9\u53F3\u4E0A\u300C\u751F\u6210\u8FD9\u4E00\u6B65\u300D")), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 4, borderBottom: "1px solid var(--line)" } }, [["artifact", "\u751F\u6210\u4EA7\u7269"], ["input", "\u8F93\u5165\u53C2\u6570"], ["summary", "\u7ED3\u679C\u6458\u8981"], ["log", "\u6267\u884C\u65E5\u5FD7"]].map(([id, label]) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        key: id,
        type: "button",
        className: "fbtn ghost",
        style: { borderBottom: `2px solid ${rtab === id ? "var(--accent)" : "transparent"}`, borderRadius: 0 },
        onClick: () => setRtab(id)
      },
      label
    ))), /* @__PURE__ */ import_react.default.createElement("div", { style: { marginTop: 10, minHeight: 240 } }, rtab === "summary" ? Object.keys(stage?.summary || {}).length ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "130px 1fr", gap: "4px 10px", fontSize: 12 } }, Object.entries(stage.summary).map(([key, value]) => /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, { key }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, key), /* @__PURE__ */ import_react.default.createElement("span", { style: { wordBreak: "break-all" } }, String(value))))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u8FD8\u6CA1\u6709\u7ED3\u679C\u6458\u8981") : null, rtab === "log" ? /* @__PURE__ */ import_react.default.createElement("pre", { style: { maxHeight: 320, overflow: "auto", fontSize: 11.5, whiteSpace: "pre-wrap" } }, (stage?.log || []).join("\n") || "\uFF08\u65E0\u65E5\u5FD7\uFF09") : null, rtab === "input" ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gridTemplateColumns: "130px 1fr", gap: "4px 10px", fontSize: 12 } }, [
      ["\u6E90\u89C6\u9891", data.video],
      ["\u5B57\u5E55", data.srt || "\uFF08\u8D70 ASR\uFF09"],
      ["\u4F5C\u54C1\u540D", data.name],
      ["\u9898\u6750", data.genre],
      ["\u5B57\u6570", data.wordCount],
      ["\u53E3\u543B", data.style || "\u9ED8\u8BA4"],
      ["\u7ED3\u6784\u624B\u6CD5", data.technique || "\u9ED8\u8BA4"],
      ["\u89C6\u89C9\u63CF\u8FF0", data.vlm ? "\u5F00" : "\u5173"],
      ["\u4EBA\u7269\u4E8B\u5B9E\u5361", data.useFacts ? "\u5F00" : "\u5173"],
      ["runId", data.runId]
    ].map(([key, value]) => /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, { key }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, key), /* @__PURE__ */ import_react.default.createElement("span", { style: { wordBreak: "break-all" } }, String(value ?? ""))))) : null, rtab === "artifact" && stage?.key === "copy" ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gap: 8, marginBottom: 10 } }, variants.map((item) => /* @__PURE__ */ import_react.default.createElement("div", { key: item.key, style: { border: "1px solid var(--line)", borderRadius: 8, padding: 10 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("b", { style: { fontSize: 12.5 } }, item.style, " \xB7 ", item.chars, " \u5B57 \xB7 ", item.sentences, " \u53E5"), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn primary",
        disabled: !pickedId,
        onClick: async () => {
          try {
            const result = await api2(`/review/${encodeURIComponent(data.runId)}/apply`, {
              method: "POST",
              body: JSON.stringify({ style: item.style, projectId: pickedId })
            });
            setMsg(`\u5DF2\u5199\u5165 script_review.json\uFF08${result.style}\uFF0C${result.lines} \u53E5\uFF09\u2014\u2014\u786E\u8BA4\u6587\u6848\u540E\u70B9\u53F3\u4E0A\u300C\u751F\u6210\u89C6\u9891\u300D`);
            setAppliedRun(data.runId);
          } catch (error) {
            setMsg(String(error.message || error));
          }
        }
      },
      "\u7528\u8FD9\u4EFD\u5F00\u6E32"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: 6 } }, item.opening), /* @__PURE__ */ import_react.default.createElement("pre", { style: { maxHeight: 160, overflow: "auto", fontSize: 11.5, whiteSpace: "pre-wrap" } }, item.text)))) : null, rtab === "artifact" ? files.length ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gap: 8 } }, files.map((file) => {
      const name = String(file).split(/[\\/]/).pop();
      const url = `${API2}/review-file?runId=${encodeURIComponent(data.runId)}&path=${encodeURIComponent(file)}`;
      if (/\.(png|jpe?g|webp)$/i.test(name)) {
        return /* @__PURE__ */ import_react.default.createElement("img", { key: file, src: url, alt: name, style: { maxWidth: "100%", borderRadius: 8 } });
      }
      if (/\.mp4$/i.test(name)) {
        return /* @__PURE__ */ import_react.default.createElement("video", { key: file, src: url, controls: true, style: { width: "100%", borderRadius: 8 } });
      }
      if (!/\.[a-z0-9]+$/i.test(name)) {
        return /* @__PURE__ */ import_react.default.createElement("div", { key: file, className: "thint" }, "\u76EE\u5F55\uFF1A", name, "\uFF08\u62BD\u5E27 ", stage?.summary?.["\u62BD\u5E27"] || "\u2014", " \u5F20\uFF09");
      }
      return /* @__PURE__ */ import_react.default.createElement("div", { key: file }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ import_react.default.createElement("b", { style: { fontSize: 12 } }, name), /* @__PURE__ */ import_react.default.createElement("a", { className: "thint", href: url, target: "_blank", rel: "noreferrer" }, "\u6253\u5F00")), /* @__PURE__ */ import_react.default.createElement("pre", { style: { maxHeight: 240, overflow: "auto", fontSize: 11.5, whiteSpace: "pre-wrap" } }, String(texts[stage?.key] || "").slice(0, 8e3) || "\u8BFB\u53D6\u4E2D\u2026"));
    })) : /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u5F53\u524D\u6B65\u9AA4\u6CA1\u6709\u53EF\u7528\u4EA7\u7269") : null))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: 12 } }, "\u8FD8\u6CA1\u6709\u6D41\u7A0B\uFF1A\u8FD8\u6CA1\u6709\u8FD9\u4E2A\u9879\u76EE\u7684\u5DE5\u4F5C\u6D41\uFF1A\u70B9\u53F3\u4E0A\u300C\u65B0\u5EFA\u6D41\u7A0B\u300D\uFF0C\u4F1A\u8BFB\u53D6\u5F53\u524D\u9879\u76EE\u7684\u7D20\u6750\u3002"), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gap: 6, marginTop: 8 } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", style: { justifySelf: "start" }, onClick: async () => {
      if (!pickedId) return setMsg("\u5148\u9009\u9879\u76EE");
      if (edlOpen) {
        setEdlOpen(false);
        return;
      }
      try {
        const data2 = await api2(`/projects/${encodeURIComponent(pickedId)}/edl`);
        setEdlRows(data2.rows || []);
        setEdlOpen(true);
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, edlOpen ? "\u6536\u8D77 \u6587\u6848\u2194\u753B\u9762" : "\u67E5\u770B \u6587\u6848\u2194\u753B\u9762"), edlOpen ? /* @__PURE__ */ import_react.default.createElement("div", { style: { maxHeight: 260, overflow: "auto", border: "1px solid var(--line)", borderRadius: 8 } }, edlRows.map((row) => /* @__PURE__ */ import_react.default.createElement("div", { key: row.index, style: { display: "flex", gap: 8, alignItems: "center", padding: "4px 8px", borderBottom: "1px solid var(--line)", fontSize: 12 } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { width: 38, flex: "0 0 auto" } }, row.kind === "hook" ? "\u94A9\u5B50" : row.kind === "original" ? "\u539F\u58F0" : "\u89E3\u8BF4"), row.path ? /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: `${API2}/thumb?path=${encodeURIComponent(row.path)}&t=${row.start}`,
        alt: "",
        loading: "lazy",
        style: { width: 44, height: 78, objectFit: "cover", borderRadius: 4, flex: "0 0 auto", background: "#111" }
      }
    ) : /* @__PURE__ */ import_react.default.createElement("span", { style: { width: 44, flex: "0 0 auto" } }), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { width: 132, flex: "0 0 auto" } }, row.material, " @ ", row.start.toFixed(1), "s \xB7 ", row.duration.toFixed(1), "s", row.score === null || row.score === void 0 ? "" : ` \xB7 \u5BF9\u9F50 ${row.score.toFixed(2)}`), /* @__PURE__ */ import_react.default.createElement(
      "span",
      {
        title: row.text || "",
        style: {
          flex: 1,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          color: row.score !== null && row.score !== void 0 && row.score < 0.15 ? "#ff9c9c" : void 0
        }
      },
      row.text || "\uFF08\u539F\u7247\u539F\u58F0\uFF09"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "mini",
        title: "\u9884\u89C8\u8FD9\u4E00\u6BB5",
        onClick: () => setEdlPreview({ path: row.path, start: row.start })
      },
      "\u9884\u89C8"
    ), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: async () => {
      try {
        const r = await api2(`/projects/${encodeURIComponent(pickedId)}/edl`, { method: "POST", body: JSON.stringify({ index: row.index, delta: -1 }) });
        setEdlRows((prev) => prev.map((item) => item.index === row.index ? { ...item, start: r.start } : item));
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, "\u25C0"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "mini", onClick: async () => {
      try {
        const r = await api2(`/projects/${encodeURIComponent(pickedId)}/edl`, { method: "POST", body: JSON.stringify({ index: row.index, delta: 1 }) });
        setEdlRows((prev) => prev.map((item) => item.index === row.index ? { ...item, start: r.start } : item));
      } catch (error) {
        setMsg(String(error.message || error));
      }
    } }, "\u25B6")))) : null, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { justifySelf: "start" },
        disabled: copyMapBusy,
        onClick: () => {
          void openCopyMap(form.styles?.[0] || "");
        }
      },
      copyMapBusy ? "\u6574\u7406\u4E2D\u2026" : "\u6587\u6848 \u2194 \u753B\u9762\uFF08\u7B2C6\u6B65\u4EA7\u7269\uFF09"
    ), copyMapOpen && copyMap ? /* @__PURE__ */ import_react.default.createElement("div", { style: {
      position: "fixed",
      inset: 0,
      zIndex: 2147483e3,
      background: "rgba(6,8,12,.9)",
      display: "flex",
      flexDirection: "column",
      padding: 16
    } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement("b", { style: { fontSize: 15 } }, "\u6587\u6848 \u2194 \u753B\u9762"), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint" }, "\u7B2C 6 \u6B65\u4EA7\u7269 \xB7 ", copyMap.lines, " \u53E5 / ", copyMap.chars, " \u5B57 / \u7EA6 ", Math.round(copyMap.seconds), " \u79D2", copyMap.style ? ` \xB7 \u98CE\u683C ${copyMap.style}` : "", " \xB7 \u7D20\u6750 ", copyMap.episodes, " \u96C6", copyMap.missingFrame ? ` \xB7 ${copyMap.missingFrame} \u53E5\u6CA1\u6709\u753B\u9762\u951A\u70B9` : ""), /* @__PURE__ */ import_react.default.createElement("span", { style: { marginLeft: "auto", display: "flex", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn ghost", onClick: () => setCopyMapOpen(false) }, "\u8FD4\u56DE\u6539\u6587\u6848"), /* @__PURE__ */ import_react.default.createElement("button", { type: "button", className: "fbtn primary", onClick: async () => {
      try {
        setMsg("\u6B63\u5728\u5199\u5165\u6587\u6848\u4E0E\u753B\u9762\u5BF9\u5E94\u8868\u2026");
        const applied = await api2(`/review/${encodeURIComponent(data.runId)}/apply`, {
          method: "POST",
          body: JSON.stringify({
            style: copyMap?.style || form.styles?.[0] || "",
            projectId: pickedId || data.projectId || ""
          }),
          timeoutMs: 5 * 60 * 1e3
        });
        setCopyMapOpen(false);
        setMsg(`\u5DF2\u9501\u5B9A ${applied.lines || "?"} \u53E5\u6587\u6848${applied.pinned ? " + \u753B\u9762\u5BF9\u5E94\u8868" : ""}\uFF0C\u5F00\u59CB\u751F\u6210\u2026`);
        await onRender(applied.projectId);
      } catch (error) {
        setMsg(`\u786E\u8BA4\u5931\u8D25\uFF1A${String(error.message || error)}`);
      }
    } }, "\u786E\u8BA4\u6587\u6848\uFF0C\u751F\u6210\u5B8C\u6574\u89C6\u9891"))), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 12 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, minWidth: 0, overflow: "auto", border: "1px solid var(--line)", borderRadius: 10, background: "#0f1218" } }, Array.isArray(copyMap.groups) && copyMap.groups.length ? copyMap.groups.map((group) => /* @__PURE__ */ import_react.default.createElement("div", { key: "g" + group.no, style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      padding: 10,
      borderBottom: "1px solid var(--line)",
      background: copyPreview && copyPreview.no === group.no ? "rgba(91,140,255,.12)" : "transparent"
    } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { width: 40, flex: "0 0 auto", paddingTop: 2 } }, "\u6BB5", String(group.no).padStart(2, "0")), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        title: "\u64AD\u8FD9\u4E00\u6574\u6BB5\u539F\u7247",
        style: { padding: "2px 6px", fontSize: 11, flex: "0 0 auto", marginTop: 2 },
        onClick: () => previewShot(group)
      },
      "\u25B6"
    ), group.path ? /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: `${API2}/thumb?path=${encodeURIComponent(group.path)}&t=${group.start}`,
        alt: "",
        loading: "lazy",
        onClick: () => previewShot(group),
        title: "\u70B9\u4E00\u4E0B\u64AD\u6574\u6BB5",
        style: { width: 64, height: 114, objectFit: "cover", borderRadius: 5, flex: "0 0 auto", cursor: "pointer", background: "#111" }
      }
    ) : null, /* @__PURE__ */ import_react.default.createElement("div", { style: { minWidth: 0, flex: 1 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { fontSize: 13, lineHeight: 1.55 } }, (group.text || "").slice(0, 90), (group.text || "").length > 90 ? "\u2026" : ""), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 11.5, marginTop: 3 } }, group.path ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, group.matchSource === "visual" ? "\u753B\u9762\u8BC1\u636E" : group.matchSource === "dialogue" ? "\u5BF9\u767D\u8BC1\u636E" : "\u624B\u9009\u753B\u9762", " \xB7 ", group.epName, " @ ", Number(group.start).toFixed(1), "\u2013", Number(group.end).toFixed(1), "s", group.cueText && /* @__PURE__ */ import_react.default.createElement("div", null, group.cueText)) : "\u5F85\u786E\u8BA4 \xB7 \u672A\u627E\u5230\u652F\u6301\u8FD9\u53E5\u8BDD\u7684\u955C\u5934", group.fixed ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#4dd4a4" } }, " \xB7 \u5DF2\u624B\u8C03") : null), /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "1px 6px", fontSize: 11 },
        disabled: copyMapBusy,
        onClick: () => nudgeGroup(group, -1, 0)
      },
      "\u96C6\u2212"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "1px 6px", fontSize: 11 },
        disabled: copyMapBusy,
        onClick: () => nudgeGroup(group, 1, 0)
      },
      "\u96C6+"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "1px 6px", fontSize: 11 },
        disabled: copyMapBusy,
        onClick: () => nudgeGroup(group, 0, -2)
      },
      "\u22122s"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "1px 6px", fontSize: 11 },
        disabled: copyMapBusy,
        onClick: () => nudgeGroup(group, 0, 2)
      },
      "+2s"
    ), /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { fontSize: 10.5, alignSelf: "center" } }, "\u96C6\u2212/\u96C6+ \u6362\u96C6\uFF0C\u22122s/+2s \u632A\u4F4D\u7F6E\uFF1B\u6539\u5B8C\u70B9 \u25B6 \u590D\u6838"))))) : (copyMap.rows || []).map((row) => /* @__PURE__ */ import_react.default.createElement("div", { key: row.no, style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      padding: "8px 10px",
      borderBottom: "1px solid var(--line)",
      background: copyPreview && copyPreview.no === row.no ? "rgba(91,140,255,.12)" : "transparent"
    } }, /* @__PURE__ */ import_react.default.createElement("span", { className: "thint", style: { width: 30, flex: "0 0 auto", paddingTop: 2 } }, String(row.no).padStart(2, "0")), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        title: "\u64AD\u8FD9\u4E00\u6BB5\u539F\u7247\uFF0C\u6838\u5BF9\u753B\u9762\u662F\u5426\u5BF9\u5F97\u4E0A",
        style: { padding: "2px 6px", fontSize: 11, flex: "0 0 auto", marginTop: 2 },
        onClick: () => previewShot(row)
      },
      "\u25B6"
    ), row.path ? /* @__PURE__ */ import_react.default.createElement(
      "img",
      {
        src: `${API2}/thumb?path=${encodeURIComponent(row.path)}&t=${row.t}`,
        alt: "",
        loading: "lazy",
        title: "\u70B9\u4E00\u4E0B\u64AD\u653E\u8FD9\u4E00\u6BB5",
        onClick: () => previewShot(row),
        style: { width: 64, height: 114, objectFit: "cover", borderRadius: 5, flex: "0 0 auto", background: "#111", cursor: "pointer" }
      }
    ) : /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { width: 64, height: 114, flex: "0 0 auto", border: "1px dashed var(--line)", borderRadius: 5, fontSize: 10, textAlign: "center", paddingTop: 44 } }, "\u65E0\u753B\u9762"), /* @__PURE__ */ import_react.default.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { fontSize: 13, lineHeight: 1.55 } }, row.text), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: 4, display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement("span", null, "\u753B\u9762\uFF1Aep", row.episode || "?", row.epName ? `\uFF08${row.epName}\uFF09` : "", " @ ", Number(row.t || 0).toFixed(1), "s"), row.cueText ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#8fb8ff" } }, "\u300C", String(row.cueText).slice(0, 18), "\u300D") : null, copyPreview?.from === "group" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#8fb8ff" } }, "\xB7 \u6574\u6BB5\u8FDE\u64AD") : null, row.frameFrom === "group" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#8fb8ff" } }, "\xB7 \u6BB5\u5185\u53D6\u753B\u9762") : row.frameFrom === "cue" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#4dd4a4" } }, "\xB7 \u53F0\u8BCD\u547D\u4E2D") : row.frameFrom === "near" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ffb454" } }, "\xB7 \u6309\u5267\u60C5\u4F4D\u7F6E\u8865\uFF08\u65E0\u5BF9\u5E94\u53F0\u8BCD\uFF09") : row.frameFrom === "line" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#4dd4a4" } }, "\xB7 \u6309\u53F0\u8BCD\u5B9A\u4F4D") : row.frameFrom === "beat" ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ffb454" } }, "\xB7 \u6309\u62CD\u65F6\u95F4\u7801") : /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ff9c9c" } }, "\xB7 \u65E0\u951A\u70B9"), row.episodeWanted && row.episodeWanted !== row.episode ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#ffb454" } }, "\xB7 \u539F ep", row.episodeWanted, " \u65E0\u5267\u96C6\u6587\u4EF6\uFF0C\u5DF2\u5C31\u8FD1\u53D6 ep", row.episode) : null, row.beat ? /* @__PURE__ */ import_react.default.createElement("span", null, "\xB7 ", row.beat) : null, row.beatTitle ? /* @__PURE__ */ import_react.default.createElement("span", null, "\xB7 ", row.beatTitle) : null, /* @__PURE__ */ import_react.default.createElement("span", null, "\xB7 ", row.chars, " \u5B57 / ", row.seconds, "s"), row.isHook ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#f59e0b" } }, "\xB7 \u5F00\u573A\u94A9\u5B50") : null, row.isCliff ? /* @__PURE__ */ import_react.default.createElement("span", { style: { color: "#f59e0b" } }, "\xB7 \u7ED3\u5C3E\u505C\u70B9") : null)))), !(copyMap.rows || []).length ? /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { padding: 16 } }, "\u6CA1\u6709\u53E5\u5B50") : null), /* @__PURE__ */ import_react.default.createElement("div", { style: {
      width: 300,
      flex: "0 0 auto",
      border: "1px solid var(--line)",
      borderRadius: 10,
      background: "#12161d",
      padding: 10,
      overflow: "auto"
    } }, copyPreview ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "grid", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 12 } }, "#", String(copyPreview.no).padStart(2, "0"), " \xB7 ep", copyPreview.episode, copyPreview.epName ? `\uFF08${copyPreview.epName}\uFF09` : "", " @ ", copyPreview.t.toFixed(1), "s"), /* @__PURE__ */ import_react.default.createElement(
      "video",
      {
        key: copyPreview.path + "@" + copyPreview.t + (copyPreview.fallback ? "@fb" : "") + "@" + (copyPreview.key || ""),
        ref: copyVideoRef,
        src: copyPreview.fallback ? `/api/drama-workbench/media/${encodeURIComponent(String(copyPreview.epName || ""))}` : `${API2}/media?path=${encodeURIComponent(copyPreview.path)}`,
        controls: true,
        preload: "metadata",
        style: { width: "100%", maxHeight: 380, background: "#000", borderRadius: 8 },
        onLoadedMetadata: () => {
          const v = copyVideoRef.current;
          if (!v) return;
          try {
            v.currentTime = Math.max(0, copyPreview.t - 1.5);
          } catch {
          }
          const p = v.play();
          if (p && p.catch) p.catch(() => {
          });
        },
        onTimeUpdate: () => {
          const v = copyVideoRef.current;
          if (!v) return;
          const stopAt = copyPreview.end ? copyPreview.end : copyPreview.t + 4.5;
          if (v.currentTime >= stopAt) v.pause();
        },
        onError: (event) => {
          const code = event?.target?.error?.code;
          const name = String(copyPreview.epName || "");
          const canFallback = !copyPreview.fallback && /^\d+\.(mp4|mov|mkv)$/i.test(name);
          if (canFallback) {
            setCopyPreview((prev) => prev ? { ...prev, fallback: true, key: Date.now() } : prev);
            return;
          }
          setCopyPreview((prev) => prev && { ...prev, error: code });
        }
      }
    ), copyPreview.error ? /* @__PURE__ */ import_react.default.createElement("div", { style: { color: "#ffb454", fontSize: 11.5, lineHeight: 1.6 } }, "\u8FD9\u6BB5\u89C6\u9891\u64AD\u4E0D\u4E86\uFF08\u9519\u8BEF\u7801 ", copyPreview.error, "\uFF09\u3002", copyPreview.error === 4 ? " \u5BBF\u4E3B\u5F53\u524D\u7684\u5A92\u4F53\u767D\u540D\u5355\u53EA\u5141\u8BB8\u97F3\u9891/\u56FE\u7247\uFF0C\u91CD\u542F\u4E00\u6B21 DSH Desktop \u540E\u518D\u70B9\u8FD9\u4E00\u884C\u5373\u53EF\u64AD\u653E\u3002" : " \u6362\u4E00\u884C\u8BD5\u8BD5\uFF0C\u6216\u786E\u8BA4\u7D20\u6750\u6587\u4EF6\u8FD8\u5728\u539F\u6765\u7684\u4F4D\u7F6E\u3002") : null, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "2px 8px", fontSize: 11 },
        onClick: () => {
          const v = copyVideoRef.current;
          if (!v) return;
          v.currentTime = Math.max(0, copyPreview.t - 1.5);
          void v.play().catch(() => {
          });
        }
      },
      "\u21BA \u91CD\u64AD\u8FD9\u4E00\u6BB5"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "2px 8px", fontSize: 11 },
        onClick: () => setCopyPreview((prev) => prev ? { ...prev, t: Math.max(0, prev.t - 1) } : prev)
      },
      "\u25C0 \u524D 1s"
    ), /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        type: "button",
        className: "fbtn ghost",
        style: { padding: "2px 8px", fontSize: 11 },
        onClick: () => setCopyPreview((prev) => prev ? { ...prev, t: prev.t + 1 } : prev)
      },
      "\u540E 1s \u25B6"
    )), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 12, lineHeight: 1.6 } }, "\u6B63\u5728\u6838\u5BF9\u7684\u6587\u6848\uFF1A", /* @__PURE__ */ import_react.default.createElement("br", null), copyPreview.text), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 11 } }, "\u753B\u9762\u6765\u6E90\uFF1A", { visual: "\u53EF\u89C1\u52A8\u4F5C\u6216\u72B6\u6001", dialogue: "\u7247\u4E2D\u5BF9\u767D", manual: "\u624B\u52A8\u6307\u5B9A" }[copyPreview.from] || "\u5DF2\u9009\u955C\u5934", copyPreview.end > 0 && " \xB7 \u64AD\u81F3\u6240\u9009\u7247\u6BB5\u7ED3\u5C3E")) : /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { fontSize: 12 } }, "\u70B9\u5DE6\u4FA7\u4EFB\u610F\u4E00\u53E5\u7684\u7F29\u7565\u56FE\uFF08\u6216\u884C\u672B\u7684 \u25B6\uFF09\uFF0C\u8FD9\u91CC\u5C31\u4F1A\u64AD\u90A3\u4E00\u6BB5\u539F\u7247\uFF0C\u7528\u6765\u786E\u8BA4\u753B\u9762\u662F\u5426\u771F\u7684\u5BF9\u5F97\u4E0A\u3002")))) : null, edlPreview ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", gap: 10, alignItems: "flex-start", marginTop: 8 } }, /* @__PURE__ */ import_react.default.createElement(
      "video",
      {
        ref: edlVideoRef,
        src: `${API2}/media?path=${encodeURIComponent(edlPreview.path)}`,
        controls: true,
        style: { width: 180, borderRadius: 8, background: "#000" },
        onLoadedMetadata: () => {
          if (edlVideoRef.current) edlVideoRef.current.currentTime = edlPreview.start;
        }
      }
    ), /* @__PURE__ */ import_react.default.createElement("div", { className: "thint" }, "\u6B63\u5728\u770B\uFF1A", String(edlPreview.path).split(/[\\/]/).pop(), " @ ", Number(edlPreview.start).toFixed(1), "s", /* @__PURE__ */ import_react.default.createElement("br", null), "\u89C9\u5F97\u4E0D\u5BF9\u5C31\u70B9\u8FD9\u4E00\u884C\u7684 \u25C0 \u25B6 \u5FAE\u8C03\uFF0C\u6216\u56DE\u53BB\u91CD\u8DD1\u300C\u5339\u914D\u753B\u9762\u300D\u3002")) : null), msg ? /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: 8 } }, msg) : null, runs.length > 1 ? /* @__PURE__ */ import_react.default.createElement("div", { className: "thint", style: { marginTop: 8 } }, "\u5386\u53F2\uFF1A", runs.slice(0, 10).map((run) => /* @__PURE__ */ import_react.default.createElement(
      "button",
      {
        key: run.runId,
        type: "button",
        className: "fbtn ghost",
        style: { marginRight: 6, padding: "2px 8px", fontSize: 11 },
        onClick: () => {
          if (run.projectId && run.projectId !== pickedId) {
            localStorage.setItem("aiv.review.run." + run.projectId, run.runId);
            setPickedId(run.projectId);
          } else {
            void openRun(run.runId);
          }
        }
      },
      run.runId,
      "\uFF08",
      run.reviewed,
      "/",
      run.total,
      "\uFF09"
    ))) : null);
  }
  function Artifacts({ projectId, items }) {
    const cover = items.find((item) => /cover\.(jpe?g|png)$/i.test(String(item.path)));
    return /* @__PURE__ */ import_react.default.createElement("div", { className: "artifacts-wrap" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "artifacts" }, items.map((item) => {
      const name = item.name || String(item.path).split("/").pop();
      return /* @__PURE__ */ import_react.default.createElement("a", { key: item.path, href: artifactUrl(projectId, item.path), target: "_blank", rel: "noreferrer", title: item.path }, /* @__PURE__ */ import_react.default.createElement("span", { className: "aicon", "aria-hidden": "true" }, artifactIcon(name)), name);
    })), cover ? /* @__PURE__ */ import_react.default.createElement("img", { className: "cover", src: artifactUrl(projectId, cover.path), alt: "\u6210\u7247\u5C01\u9762" }) : null);
  }
  function Thumb({ path }) {
    const [broken, setBroken] = (0, import_react.useState)(false);
    (0, import_react.useEffect)(() => {
      setBroken(false);
    }, [path]);
    return /* @__PURE__ */ import_react.default.createElement("span", { className: "tthumb" }, broken ? /* @__PURE__ */ import_react.default.createElement("span", { className: "mph" }) : /* @__PURE__ */ import_react.default.createElement("img", { src: thumbUrl(path), alt: "", loading: "lazy", onError: () => setBroken(true) }));
  }
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ import_react.default.createElement(App, null));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
