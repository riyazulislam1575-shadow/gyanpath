(() => {
    var Qy = Object.create;
    var ws = Object.defineProperty;
    var Xy = Object.getOwnPropertyDescriptor;
    var Vy = Object.getOwnPropertyNames;
    var Zy = Object.getPrototypeOf,
        Ly = Object.prototype.hasOwnProperty;
    var _t = (l, t) => () => {
        try {
            return (t || l((t = { exports: {} }).exports, t), t.exports);
        } catch (a) {
            throw ((t = 0), a);
        }
    };
    var wy = (l, t, a, e) => {
        if ((t && typeof t == 'object') || typeof t == 'function')
            for (let n of Vy(t))
                !Ly.call(l, n) &&
                    n !== a &&
                    ws(l, n, {
                        get: () => t[n],
                        enumerable: !(e = Xy(t, n)) || e.enumerable,
                    });
        return l;
    };
    var At = (l, t, a) => (
        (a = l != null ? Qy(Zy(l)) : {}),
        wy(
            t || !l || !l.__esModule
                ? ws(a, 'default', { value: l, enumerable: !0 })
                : a,
            l,
        )
    );
    var nd = _t((H) => {
        'use strict';
        var Ac = Symbol.for('react.transitional.element'),
            Ky = Symbol.for('react.portal'),
            Jy = Symbol.for('react.fragment'),
            ky = Symbol.for('react.strict_mode'),
            Fy = Symbol.for('react.profiler'),
            $y = Symbol.for('react.consumer'),
            Wy = Symbol.for('react.context'),
            Iy = Symbol.for('react.forward_ref'),
            Py = Symbol.for('react.suspense'),
            l1 = Symbol.for('react.memo'),
            $s = Symbol.for('react.lazy'),
            t1 = Symbol.for('react.activity'),
            a1 = Symbol.for('react.view_transition'),
            Ks = Symbol.iterator;
        function e1(l) {
            return l === null || typeof l != 'object'
                ? null
                : ((l = (Ks && l[Ks]) || l['@@iterator']),
                  typeof l == 'function' ? l : null);
        }
        var Ws = {
                isMounted: function () {
                    return !1;
                },
                enqueueForceUpdate: function () {},
                enqueueReplaceState: function () {},
                enqueueSetState: function () {},
            },
            Is = Object.assign,
            Ps = {};
        function be(l, t, a) {
            ((this.props = l),
                (this.context = t),
                (this.refs = Ps),
                (this.updater = a || Ws));
        }
        be.prototype.isReactComponent = {};
        be.prototype.setState = function (l, t) {
            if (typeof l != 'object' && typeof l != 'function' && l != null)
                throw Error(
                    'takes an object of state variables to update or a function which returns an object of state variables.',
                );
            this.updater.enqueueSetState(this, l, t, 'setState');
        };
        be.prototype.forceUpdate = function (l) {
            this.updater.enqueueForceUpdate(this, l, 'forceUpdate');
        };
        function ld() {}
        ld.prototype = be.prototype;
        function Cc(l, t, a) {
            ((this.props = l),
                (this.context = t),
                (this.refs = Ps),
                (this.updater = a || Ws));
        }
        var Mc = (Cc.prototype = new ld());
        Mc.constructor = Cc;
        Is(Mc, be.prototype);
        Mc.isPureReactComponent = !0;
        var Js = Array.isArray;
        function _c() {}
        var P = { H: null, A: null, T: null, S: null },
            td = Object.prototype.hasOwnProperty;
        function Dc(l, t, a) {
            var e = a.ref;
            return {
                $$typeof: Ac,
                type: l,
                key: t,
                ref: e !== void 0 ? e : null,
                props: a,
            };
        }
        function n1(l, t) {
            return Dc(l.type, t, l.props);
        }
        function Uc(l) {
            return typeof l == 'object' && l !== null && l.$$typeof === Ac;
        }
        function u1(l) {
            var t = { '=': '=0', ':': '=2' };
            return (
                '$' +
                l.replace(/[=:]/g, function (a) {
                    return t[a];
                })
            );
        }
        var ks = /\/+/g;
        function Oc(l, t) {
            return typeof l == 'object' && l !== null && l.key != null
                ? u1('' + l.key)
                : t.toString(36);
        }
        function i1(l) {
            switch (l.status) {
                case 'fulfilled':
                    return l.value;
                case 'rejected':
                    throw l.reason;
                default:
                    switch (
                        (typeof l.status == 'string'
                            ? l.then(_c, _c)
                            : ((l.status = 'pending'),
                              l.then(
                                  function (t) {
                                      l.status === 'pending' &&
                                          ((l.status = 'fulfilled'),
                                          (l.value = t));
                                  },
                                  function (t) {
                                      l.status === 'pending' &&
                                          ((l.status = 'rejected'),
                                          (l.reason = t));
                                  },
                              )),
                        l.status)
                    ) {
                        case 'fulfilled':
                            return l.value;
                        case 'rejected':
                            throw l.reason;
                    }
            }
            throw l;
        }
        function ge(l, t, a, e, n) {
            var u = typeof l;
            (u === 'undefined' || u === 'boolean') && (l = null);
            var i = !1;
            if (l === null) i = !0;
            else
                switch (u) {
                    case 'bigint':
                    case 'string':
                    case 'number':
                        i = !0;
                        break;
                    case 'object':
                        switch (l.$$typeof) {
                            case Ac:
                            case Ky:
                                i = !0;
                                break;
                            case $s:
                                return (
                                    (i = l._init),
                                    ge(i(l._payload), t, a, e, n)
                                );
                        }
                }
            if (i)
                return (
                    (n = n(l)),
                    (i = e === '' ? '.' + Oc(l, 0) : e),
                    Js(n)
                        ? ((a = ''),
                          i != null && (a = i.replace(ks, '$&/') + '/'),
                          ge(n, t, a, '', function (m) {
                              return m;
                          }))
                        : n != null &&
                          (Uc(n) &&
                              (n = n1(
                                  n,
                                  a +
                                      (n.key == null || (l && l.key === n.key)
                                          ? ''
                                          : ('' + n.key).replace(ks, '$&/') +
                                            '/') +
                                      i,
                              )),
                          t.push(n)),
                    1
                );
            i = 0;
            var f = e === '' ? '.' : e + ':';
            if (Js(l))
                for (var o = 0; o < l.length; o++)
                    ((e = l[o]), (u = f + Oc(e, o)), (i += ge(e, t, a, u, n)));
            else if (((o = e1(l)), typeof o == 'function'))
                for (l = o.call(l), o = 0; !(e = l.next()).done; )
                    ((e = e.value),
                        (u = f + Oc(e, o++)),
                        (i += ge(e, t, a, u, n)));
            else if (u === 'object') {
                if (typeof l.then == 'function') return ge(i1(l), t, a, e, n);
                throw (
                    (t = String(l)),
                    Error(
                        'Objects are not valid as a React child (found: ' +
                            (t === '[object Object]'
                                ? 'object with keys {' +
                                  Object.keys(l).join(', ') +
                                  '}'
                                : t) +
                            '). If you meant to render a collection of children, use an array instead.',
                    )
                );
            }
            return i;
        }
        function Uu(l, t, a) {
            if (l == null) return l;
            var e = [],
                n = 0;
            return (
                ge(l, e, '', '', function (u) {
                    return t.call(a, u, n++);
                }),
                e
            );
        }
        function c1(l) {
            if (l._status === -1) {
                var t = l._result,
                    a = t();
                (a.then(
                    function (e) {
                        (l._status === 0 || l._status === -1) &&
                            ((l._status = 1),
                            (l._result = e),
                            a.status === void 0 &&
                                ((a.status = 'fulfilled'), (a.value = e)));
                    },
                    function (e) {
                        (l._status === 0 || l._status === -1) &&
                            ((l._status = 2),
                            (l._result = e),
                            a.status === void 0 &&
                                ((a.status = 'rejected'), (a.reason = e)));
                    },
                ),
                    l._status === -1 && ((l._status = 0), (l._result = a)));
            }
            if (l._status === 1) return l._result.default;
            throw l._result;
        }
        var Fs =
            typeof reportError == 'function'
                ? reportError
                : function (l) {
                      if (
                          typeof window == 'object' &&
                          typeof window.ErrorEvent == 'function'
                      ) {
                          var t = new window.ErrorEvent('error', {
                              bubbles: !0,
                              cancelable: !0,
                              message:
                                  typeof l == 'object' &&
                                  l !== null &&
                                  typeof l.message == 'string'
                                      ? String(l.message)
                                      : String(l),
                              error: l,
                          });
                          if (!window.dispatchEvent(t)) return;
                      } else if (
                          typeof process == 'object' &&
                          typeof process.emit == 'function'
                      ) {
                          process.emit('uncaughtException', l);
                          return;
                      }
                      console.error(l);
                  };
        function ad(l) {
            var t = P.T,
                a = {};
            ((a.types = t !== null ? t.types : null), (P.T = a));
            try {
                var e = l(),
                    n = P.S;
                (n !== null && n(a, e),
                    typeof e == 'object' &&
                        e !== null &&
                        typeof e.then == 'function' &&
                        e.then(_c, Fs));
            } catch (u) {
                Fs(u);
            } finally {
                (t !== null && a.types !== null && (t.types = a.types),
                    (P.T = t));
            }
        }
        function ed(l) {
            var t = P.T;
            if (t !== null) {
                var a = t.types;
                a === null ? (t.types = [l]) : a.indexOf(l) === -1 && a.push(l);
            } else ad(ed.bind(null, l));
        }
        var f1 = {
            map: Uu,
            forEach: function (l, t, a) {
                Uu(
                    l,
                    function () {
                        t.apply(this, arguments);
                    },
                    a,
                );
            },
            count: function (l) {
                var t = 0;
                return (
                    Uu(l, function () {
                        t++;
                    }),
                    t
                );
            },
            toArray: function (l) {
                return (
                    Uu(l, function (t) {
                        return t;
                    }) || []
                );
            },
            only: function (l) {
                if (!Uc(l))
                    throw Error(
                        'React.Children.only expected to receive a single React element child.',
                    );
                return l;
            },
        };
        H.Activity = t1;
        H.Children = f1;
        H.Component = be;
        H.Fragment = Jy;
        H.Profiler = Fy;
        H.PureComponent = Cc;
        H.StrictMode = ky;
        H.Suspense = Py;
        H.ViewTransition = a1;
        H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P;
        H.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function (l) {
                return P.H.useMemoCache(l);
            },
        };
        H.addTransitionType = ed;
        H.cache = function (l) {
            return function () {
                return l.apply(null, arguments);
            };
        };
        H.cacheSignal = function () {
            return null;
        };
        H.cloneElement = function (l, t, a) {
            if (l == null)
                throw Error(
                    'The argument must be a React element, but you passed ' +
                        l +
                        '.',
                );
            var e = Is({}, l.props),
                n = l.key;
            if (t != null)
                for (u in (t.key !== void 0 && (n = '' + t.key), t))
                    !td.call(t, u) ||
                        u === 'key' ||
                        u === '__self' ||
                        u === '__source' ||
                        (u === 'ref' && t.ref === void 0) ||
                        (e[u] = t[u]);
            var u = arguments.length - 2;
            if (u === 1) e.children = a;
            else if (1 < u) {
                for (var i = Array(u), f = 0; f < u; f++)
                    i[f] = arguments[f + 2];
                e.children = i;
            }
            return Dc(l.type, n, e);
        };
        H.createContext = function (l) {
            return (
                (l = {
                    $$typeof: Wy,
                    _currentValue: l,
                    _currentValue2: l,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                }),
                (l.Provider = l),
                (l.Consumer = { $$typeof: $y, _context: l }),
                l
            );
        };
        H.createElement = function (l, t, a) {
            var e,
                n = {},
                u = null;
            if (t != null)
                for (e in (t.key !== void 0 && (u = '' + t.key), t))
                    td.call(t, e) &&
                        e !== 'key' &&
                        e !== '__self' &&
                        e !== '__source' &&
                        (n[e] = t[e]);
            var i = arguments.length - 2;
            if (i === 1) n.children = a;
            else if (1 < i) {
                for (var f = Array(i), o = 0; o < i; o++)
                    f[o] = arguments[o + 2];
                n.children = f;
            }
            if (l && l.defaultProps)
                for (e in ((i = l.defaultProps), i))
                    n[e] === void 0 && (n[e] = i[e]);
            return Dc(l, u, n);
        };
        H.createRef = function () {
            return { current: null };
        };
        H.forwardRef = function (l) {
            return { $$typeof: Iy, render: l };
        };
        H.isValidElement = Uc;
        H.lazy = function (l) {
            return {
                $$typeof: $s,
                _payload: { _status: -1, _result: l },
                _init: c1,
            };
        };
        H.memo = function (l, t) {
            return { $$typeof: l1, type: l, compare: t === void 0 ? null : t };
        };
        H.startTransition = ad;
        H.unstable_useCacheRefresh = function () {
            return P.H.useCacheRefresh();
        };
        H.use = function (l) {
            return P.H.use(l);
        };
        H.useActionState = function (l, t, a) {
            return P.H.useActionState(l, t, a);
        };
        H.useCallback = function (l, t) {
            return P.H.useCallback(l, t);
        };
        H.useContext = function (l) {
            return P.H.useContext(l);
        };
        H.useDebugValue = function () {};
        H.useDeferredValue = function (l, t) {
            return P.H.useDeferredValue(l, t);
        };
        H.useEffect = function (l, t) {
            return P.H.useEffect(l, t);
        };
        H.useEffectEvent = function (l) {
            return P.H.useEffectEvent(l);
        };
        H.useId = function () {
            return P.H.useId();
        };
        H.useImperativeHandle = function (l, t, a) {
            return P.H.useImperativeHandle(l, t, a);
        };
        H.useInsertionEffect = function (l, t) {
            return P.H.useInsertionEffect(l, t);
        };
        H.useLayoutEffect = function (l, t) {
            return P.H.useLayoutEffect(l, t);
        };
        H.useMemo = function (l, t) {
            return P.H.useMemo(l, t);
        };
        H.useOptimistic = function (l, t) {
            return P.H.useOptimistic(l, t);
        };
        H.useReducer = function (l, t, a) {
            return P.H.useReducer(l, t, a);
        };
        H.useRef = function (l) {
            return P.H.useRef(l);
        };
        H.useState = function (l) {
            return P.H.useState(l);
        };
        H.useSyncExternalStore = function (l, t, a) {
            return P.H.useSyncExternalStore(l, t, a);
        };
        H.useTransition = function () {
            return P.H.useTransition();
        };
        H.version = '19.3.1';
    });
    var Se = _t((Ub, ud) => {
        'use strict';
        ud.exports = nd();
    });
    var yd = _t((el) => {
        'use strict';
        function Yc(l, t) {
            var a = l.length;
            l.push(t);
            l: for (; 0 < a; ) {
                var e = (a - 1) >>> 1,
                    n = l[e];
                if (0 < Ru(n, t)) ((l[e] = t), (l[a] = n), (a = e));
                else break l;
            }
        }
        function Ct(l) {
            return l.length === 0 ? null : l[0];
        }
        function Bu(l) {
            if (l.length === 0) return null;
            var t = l[0],
                a = l.pop();
            if (a !== t) {
                l[0] = a;
                l: for (var e = 0, n = l.length, u = n >>> 1; e < u; ) {
                    var i = 2 * (e + 1) - 1,
                        f = l[i],
                        o = i + 1,
                        m = l[o];
                    if (0 > Ru(f, a))
                        o < n && 0 > Ru(m, f)
                            ? ((l[e] = m), (l[o] = a), (e = o))
                            : ((l[e] = f), (l[i] = a), (e = i));
                    else if (o < n && 0 > Ru(m, a))
                        ((l[e] = m), (l[o] = a), (e = o));
                    else break l;
                }
            }
            return t;
        }
        function Ru(l, t) {
            var a = l.sortIndex - t.sortIndex;
            return a !== 0 ? a : l.id - t.id;
        }
        el.unstable_now = void 0;
        typeof performance == 'object' && typeof performance.now == 'function'
            ? ((id = performance),
              (el.unstable_now = function () {
                  return id.now();
              }))
            : ((Rc = Date),
              (cd = Rc.now()),
              (el.unstable_now = function () {
                  return Rc.now() - cd;
              }));
        var id,
            Rc,
            cd,
            wt = [],
            ca = [],
            o1 = 1,
            it = null,
            Dl = 3,
            qc = !1,
            zn = !1,
            On = !1,
            xc = !1,
            sd = typeof setTimeout == 'function' ? setTimeout : null,
            dd = typeof clearTimeout == 'function' ? clearTimeout : null,
            fd = typeof setImmediate < 'u' ? setImmediate : null;
        function Hu(l) {
            for (var t = Ct(ca); t !== null; ) {
                if (t.callback === null) Bu(ca);
                else if (t.startTime <= l)
                    (Bu(ca), (t.sortIndex = t.expirationTime), Yc(wt, t));
                else break;
                t = Ct(ca);
            }
        }
        function Gc(l) {
            if (((On = !1), Hu(l), !zn))
                if (Ct(wt) !== null) ((zn = !0), Ne || ((Ne = !0), pe()));
                else {
                    var t = Ct(ca);
                    t !== null && jc(Gc, t.startTime - l);
                }
        }
        var Ne = !1,
            _n = -1,
            md = 5,
            rd = -1;
        function vd() {
            return xc ? !0 : !(el.unstable_now() - rd < md);
        }
        function Hc() {
            if (((xc = !1), Ne)) {
                var l = el.unstable_now();
                rd = l;
                var t = !0;
                try {
                    l: {
                        ((zn = !1),
                            On && ((On = !1), dd(_n), (_n = -1)),
                            (qc = !0));
                        var a = Dl;
                        try {
                            t: {
                                for (
                                    Hu(l), it = Ct(wt);
                                    it !== null &&
                                    !(it.expirationTime > l && vd());
                                ) {
                                    var e = it.callback;
                                    if (typeof e == 'function') {
                                        ((it.callback = null),
                                            (Dl = it.priorityLevel));
                                        var n = e(it.expirationTime <= l);
                                        if (
                                            ((l = el.unstable_now()),
                                            typeof n == 'function')
                                        ) {
                                            ((it.callback = n),
                                                Hu(l),
                                                (t = !0));
                                            break t;
                                        }
                                        (it === Ct(wt) && Bu(wt), Hu(l));
                                    } else Bu(wt);
                                    it = Ct(wt);
                                }
                                if (it !== null) t = !0;
                                else {
                                    var u = Ct(ca);
                                    (u !== null && jc(Gc, u.startTime - l),
                                        (t = !1));
                                }
                            }
                            break l;
                        } finally {
                            ((it = null), (Dl = a), (qc = !1));
                        }
                        t = void 0;
                    }
                } finally {
                    t ? pe() : (Ne = !1);
                }
            }
        }
        var pe;
        typeof fd == 'function'
            ? (pe = function () {
                  fd(Hc);
              })
            : typeof MessageChannel < 'u'
              ? ((Bc = new MessageChannel()),
                (od = Bc.port2),
                (Bc.port1.onmessage = Hc),
                (pe = function () {
                    od.postMessage(null);
                }))
              : (pe = function () {
                    sd(Hc, 0);
                });
        var Bc, od;
        function jc(l, t) {
            _n = sd(function () {
                l(el.unstable_now());
            }, t);
        }
        el.unstable_IdlePriority = 5;
        el.unstable_ImmediatePriority = 1;
        el.unstable_LowPriority = 4;
        el.unstable_NormalPriority = 3;
        el.unstable_Profiling = null;
        el.unstable_UserBlockingPriority = 2;
        el.unstable_cancelCallback = function (l) {
            l.callback = null;
        };
        el.unstable_forceFrameRate = function (l) {
            0 > l || 125 < l
                ? console.error(
                      'forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported',
                  )
                : (md = 0 < l ? Math.floor(1e3 / l) : 5);
        };
        el.unstable_getCurrentPriorityLevel = function () {
            return Dl;
        };
        el.unstable_next = function (l) {
            switch (Dl) {
                case 1:
                case 2:
                case 3:
                    var t = 3;
                    break;
                default:
                    t = Dl;
            }
            var a = Dl;
            Dl = t;
            try {
                return l();
            } finally {
                Dl = a;
            }
        };
        el.unstable_requestPaint = function () {
            xc = !0;
        };
        el.unstable_runWithPriority = function (l, t) {
            switch (l) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    l = 3;
            }
            var a = Dl;
            Dl = l;
            try {
                return t();
            } finally {
                Dl = a;
            }
        };
        el.unstable_scheduleCallback = function (l, t, a) {
            var e = el.unstable_now();
            switch (
                (typeof a == 'object' && a !== null
                    ? ((a = a.delay),
                      (a = typeof a == 'number' && 0 < a ? e + a : e))
                    : (a = e),
                l)
            ) {
                case 1:
                    var n = -1;
                    break;
                case 2:
                    n = 250;
                    break;
                case 5:
                    n = 1073741823;
                    break;
                case 4:
                    n = 1e4;
                    break;
                default:
                    n = 5e3;
            }
            return (
                (n = a + n),
                (l = {
                    id: o1++,
                    callback: t,
                    priorityLevel: l,
                    startTime: a,
                    expirationTime: n,
                    sortIndex: -1,
                }),
                a > e
                    ? ((l.sortIndex = a),
                      Yc(ca, l),
                      Ct(wt) === null &&
                          l === Ct(ca) &&
                          (On ? (dd(_n), (_n = -1)) : (On = !0), jc(Gc, a - e)))
                    : ((l.sortIndex = n),
                      Yc(wt, l),
                      zn || qc || ((zn = !0), Ne || ((Ne = !0), pe()))),
                l
            );
        };
        el.unstable_shouldYield = vd;
        el.unstable_wrapCallback = function (l) {
            var t = Dl;
            return function () {
                var a = Dl;
                Dl = t;
                try {
                    return l.apply(this, arguments);
                } finally {
                    Dl = a;
                }
            };
        };
    });
    var gd = _t((Hb, hd) => {
        'use strict';
        hd.exports = yd();
    });
    var pd = _t((Ul) => {
        'use strict';
        var s1 = Se();
        function Sd(l) {
            var t = atob('aHR0cHM6Ly9yZWFjdC5kZXYvZXJyb3JzLw==') + l;
            if (1 < arguments.length) {
                t += '?args[]=' + encodeURIComponent(arguments[1]);
                for (var a = 2; a < arguments.length; a++)
                    t += '&args[]=' + encodeURIComponent(arguments[a]);
            }
            return (
                'Minified React error #' +
                l +
                '; visit ' +
                t +
                ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
            );
        }
        function fa() {}
        var Hl = {
                d: {
                    f: fa,
                    r: function () {
                        throw Error(Sd(522));
                    },
                    D: fa,
                    C: fa,
                    L: fa,
                    m: fa,
                    X: fa,
                    S: fa,
                    M: fa,
                },
                p: 0,
                findDOMNode: null,
            },
            d1 = Symbol.for('react.portal'),
            m1 = Symbol.for('react.recoverable'),
            bd = Symbol.for('react.optimistic_key');
        function r1(l, t, a) {
            var e =
                3 < arguments.length && arguments[3] !== void 0
                    ? arguments[3]
                    : null;
            return {
                $$typeof: d1,
                key: e == null ? null : e === bd ? bd : '' + e,
                children: l,
                containerInfo: t,
                implementation: a,
            };
        }
        var An =
            s1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function Yu(l, t) {
            if (l === 'font') return '';
            if (typeof t == 'string') return t === 'use-credentials' ? t : '';
        }
        Ul.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Hl;
        Ul.browser = function (l) {
            return { $$typeof: m1, _reason: l };
        };
        Ul.createPortal = function (l, t) {
            var a =
                2 < arguments.length && arguments[2] !== void 0
                    ? arguments[2]
                    : null;
            if (
                !t ||
                (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
            )
                throw Error(Sd(299));
            return r1(l, t, null, a);
        };
        Ul.flushSync = function (l) {
            var t = An.T,
                a = Hl.p;
            try {
                if (((An.T = null), (Hl.p = 2), l)) return l();
            } finally {
                ((An.T = t), (Hl.p = a), Hl.d.f());
            }
        };
        Ul.preconnect = function (l, t) {
            typeof l == 'string' &&
                (t
                    ? ((t = t.crossOrigin),
                      (t =
                          typeof t == 'string'
                              ? t === 'use-credentials'
                                  ? t
                                  : ''
                              : void 0))
                    : (t = null),
                Hl.d.C(l, t));
        };
        Ul.prefetchDNS = function (l) {
            typeof l == 'string' && Hl.d.D(l);
        };
        Ul.preinit = function (l, t) {
            if (typeof l == 'string' && t && typeof t.as == 'string') {
                var a = t.as,
                    e = Yu(a, t.crossOrigin),
                    n = typeof t.integrity == 'string' ? t.integrity : void 0,
                    u =
                        typeof t.fetchPriority == 'string'
                            ? t.fetchPriority
                            : void 0;
                a === 'style'
                    ? Hl.d.S(
                          l,
                          typeof t.precedence == 'string'
                              ? t.precedence
                              : void 0,
                          { crossOrigin: e, integrity: n, fetchPriority: u },
                      )
                    : a === 'script' &&
                      Hl.d.X(l, {
                          crossOrigin: e,
                          integrity: n,
                          fetchPriority: u,
                          nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                      });
            }
        };
        Ul.preinitModule = function (l, t) {
            if (typeof l == 'string')
                if (typeof t == 'object' && t !== null) {
                    if (t.as == null || t.as === 'script') {
                        var a = Yu(t.as, t.crossOrigin);
                        Hl.d.M(l, {
                            crossOrigin: a,
                            integrity:
                                typeof t.integrity == 'string'
                                    ? t.integrity
                                    : void 0,
                            nonce:
                                typeof t.nonce == 'string' ? t.nonce : void 0,
                            fetchPriority:
                                typeof t.fetchPriority == 'string'
                                    ? t.fetchPriority
                                    : void 0,
                        });
                    }
                } else t == null && Hl.d.M(l);
        };
        Ul.preload = function (l, t) {
            if (
                typeof l == 'string' &&
                typeof t == 'object' &&
                t !== null &&
                typeof t.as == 'string'
            ) {
                var a = t.as,
                    e = Yu(a, t.crossOrigin);
                Hl.d.L(l, a, {
                    crossOrigin: e,
                    integrity:
                        typeof t.integrity == 'string' ? t.integrity : void 0,
                    nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                    type: typeof t.type == 'string' ? t.type : void 0,
                    fetchPriority:
                        typeof t.fetchPriority == 'string'
                            ? t.fetchPriority
                            : void 0,
                    referrerPolicy:
                        typeof t.referrerPolicy == 'string'
                            ? t.referrerPolicy
                            : void 0,
                    imageSrcSet:
                        typeof t.imageSrcSet == 'string'
                            ? t.imageSrcSet
                            : void 0,
                    imageSizes:
                        typeof t.imageSizes == 'string' ? t.imageSizes : void 0,
                    media: typeof t.media == 'string' ? t.media : void 0,
                });
            }
        };
        Ul.preloadModule = function (l, t) {
            if (typeof l == 'string')
                if (t) {
                    var a = Yu(t.as, t.crossOrigin);
                    Hl.d.m(l, {
                        as:
                            typeof t.as == 'string' && t.as !== 'script'
                                ? t.as
                                : void 0,
                        crossOrigin: a,
                        integrity:
                            typeof t.integrity == 'string'
                                ? t.integrity
                                : void 0,
                        nonce: typeof t.nonce == 'string' ? t.nonce : void 0,
                        fetchPriority:
                            typeof t.fetchPriority == 'string'
                                ? t.fetchPriority
                                : void 0,
                    });
                } else Hl.d.m(l);
        };
        Ul.requestFormReset = function (l) {
            Hl.d.r(l);
        };
        Ul.unstable_batchedUpdates = function (l, t) {
            return l(t);
        };
        Ul.useFormState = function (l, t, a) {
            return An.H.useFormState(l, t, a);
        };
        Ul.useFormStatus = function () {
            return An.H.useHostTransitionStatus();
        };
        Ul.version = '19.3.1';
    });
    var Ed = _t((Yb, Td) => {
        'use strict';
        function Nd() {
            if (
                !(
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
                )
            )
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nd);
                } catch (l) {
                    console.error(l);
                }
        }
        (Nd(), (Td.exports = pd()));
    });
    var oy = _t((hc) => {
        'use strict';
        var gl = gd(),
            fr = Se(),
            v1 = Ed();
        function p(l) {
            var t = atob('aHR0cHM6Ly9yZWFjdC5kZXYvZXJyb3JzLw==') + l;
            if (1 < arguments.length) {
                t += '?args[]=' + encodeURIComponent(arguments[1]);
                for (var a = 2; a < arguments.length; a++)
                    t += '&args[]=' + encodeURIComponent(arguments[a]);
            }
            return (
                'Minified React error #' +
                l +
                '; visit ' +
                t +
                ' for the full message or use the non-minified dev environment for full errors and additional helpful warnings.'
            );
        }
        function or(l) {
            return !(
                !l ||
                (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
            );
        }
        function vu(l) {
            for (var t = l, a = t; a && !a.alternate; )
                ((t = a),
                    (t.flags & 4098) !== 0 && (l = t.return),
                    (a = t.return));
            for (; t.return; ) t = t.return;
            return t.tag === 3 ? l : null;
        }
        function sr(l) {
            if (l.tag === 13) {
                var t = l.memoizedState;
                if (
                    (t === null &&
                        ((l = l.alternate),
                        l !== null && (t = l.memoizedState)),
                    t !== null)
                )
                    return t.dehydrated;
            }
            return null;
        }
        function dr(l) {
            if (l.tag === 31) {
                var t = l.memoizedState;
                if (
                    (t === null &&
                        ((l = l.alternate),
                        l !== null && (t = l.memoizedState)),
                    t !== null)
                )
                    return t.dehydrated;
            }
            return null;
        }
        function zd(l) {
            if (vu(l) !== l) throw Error(p(188));
        }
        function y1(l) {
            var t = l.alternate;
            if (!t) {
                if (((t = vu(l)), t === null)) throw Error(p(188));
                return t !== l ? null : l;
            }
            for (var a = l, e = t; ; ) {
                var n = a.return;
                if (n === null) break;
                var u = n.alternate;
                if (u === null) {
                    if (((e = n.return), e !== null)) {
                        a = e;
                        continue;
                    }
                    break;
                }
                if (n.child === u.child) {
                    for (u = n.child; u; ) {
                        if (u === a) return (zd(n), l);
                        if (u === e) return (zd(n), t);
                        u = u.sibling;
                    }
                    throw Error(p(188));
                }
                if (a.return !== e.return) ((a = n), (e = u));
                else {
                    for (var i = !1, f = n.child; f; ) {
                        if (f === a) {
                            ((i = !0), (a = n), (e = u));
                            break;
                        }
                        if (f === e) {
                            ((i = !0), (e = n), (a = u));
                            break;
                        }
                        f = f.sibling;
                    }
                    if (!i) {
                        for (f = u.child; f; ) {
                            if (f === a) {
                                ((i = !0), (a = u), (e = n));
                                break;
                            }
                            if (f === e) {
                                ((i = !0), (e = u), (a = n));
                                break;
                            }
                            f = f.sibling;
                        }
                        if (!i) throw Error(p(189));
                    }
                }
                if (a.alternate !== e) throw Error(p(190));
            }
            if (a.tag !== 3) throw Error(p(188));
            return a.stateNode.current === a ? l : t;
        }
        function mr(l) {
            var t = l.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return l;
            for (l = l.child; l !== null; ) {
                if (((t = mr(l)), t !== null)) return t;
                l = l.sibling;
            }
            return null;
        }
        function Zl(l, t, a, e, n, u) {
            for (; l !== null; ) {
                if (
                    ((l.tag === 5 || l.tag === 27 || l.tag === 6) &&
                        a(l, e, n, u)) ||
                    ((l.tag !== 22 || l.memoizedState === null) &&
                        (t || (l.tag !== 5 && l.tag !== 27)) &&
                        Zl(l.child, t, a, e, n, u))
                )
                    return !0;
                l = l.sibling;
            }
            return !1;
        }
        function fe(l) {
            for (l = l.return; l !== null; ) {
                if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
                l = l.return;
            }
            return null;
        }
        function Od(l) {
            var t = !1;
            for (
                l = l.return;
                l !== null &&
                (l.tag === 4 && (t = !0),
                !(l.tag === 3 || l.tag === 5 || l.tag === 27));
            )
                l = l.return;
            return t;
        }
        function rr(l) {
            var t = [null, null],
                a = fe(l);
            return (a === null || vr(t, l, a.child, { foundSelf: !1 }), t);
        }
        function vr(l, t, a, e) {
            for (; a !== null; ) {
                if (a === t) e.foundSelf = !0;
                else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
                    if (e.foundSelf) return ((l[1] = a), !0);
                    l[0] = a;
                } else if (
                    (a.tag !== 22 || a.memoizedState === null) &&
                    vr(l, t, a.child, e)
                )
                    return !0;
                a = a.sibling;
            }
            return !1;
        }
        function hl(l) {
            switch (l.tag) {
                case 5:
                case 27:
                case 6:
                    return l.stateNode;
                case 3:
                    return l.stateNode.containerInfo;
                default:
                    throw Error(p(559));
            }
        }
        var Ce = null,
            bf = null;
        function h1(l, t, a) {
            return l === a ? !0 : l === t ? ((Ce = l), !0) : !1;
        }
        function g1(l, t, a) {
            return l === a
                ? ((bf = l), !1)
                : l === t
                  ? (bf !== null && (Ce = l), !0)
                  : !1;
        }
        function _d(l) {
            if (l === null) return null;
            do l = l === null ? null : l.return;
            while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
            return l || null;
        }
        function Sf(l, t, a) {
            for (var e = 0, n = l; n; n = a(n)) e++;
            n = 0;
            for (var u = t; u; u = a(u)) n++;
            for (; 0 < e - n; ) ((l = a(l)), e--);
            for (; 0 < n - e; ) ((t = a(t)), n--);
            for (; e--; ) {
                if (l === t || (t !== null && l === t.alternate)) return l;
                ((l = a(l)), (t = a(t)));
            }
            return null;
        }
        var I = Object.assign,
            b1 = Symbol.for('react.element'),
            qu = Symbol.for('react.transitional.element'),
            Bn = Symbol.for('react.portal'),
            Me = Symbol.for('react.fragment'),
            yr = Symbol.for('react.strict_mode'),
            pf = Symbol.for('react.profiler'),
            hr = Symbol.for('react.consumer'),
            Bt = Symbol.for('react.context'),
            Do = Symbol.for('react.forward_ref'),
            Nf = Symbol.for('react.suspense'),
            Tf = Symbol.for('react.suspense_list'),
            Uo = Symbol.for('react.memo'),
            ma = Symbol.for('react.lazy'),
            Ef = Symbol.for('react.activity'),
            S1 = Symbol.for('react.legacy_hidden'),
            p1 = Symbol.for('react.memo_cache_sentinel'),
            zf = Symbol.for('react.view_transition'),
            N1 = Symbol.for('react.recoverable'),
            Ad = Symbol.iterator;
        function Cn(l) {
            return l === null || typeof l != 'object'
                ? null
                : ((l = (Ad && l[Ad]) || l['@@iterator']),
                  typeof l == 'function' ? l : null);
        }
        var T1 = Symbol.for('react.client.reference');
        function Of(l) {
            if (l == null) return null;
            if (typeof l == 'function')
                return l.$$typeof === T1
                    ? null
                    : l.displayName || l.name || null;
            if (typeof l == 'string') return l;
            switch (l) {
                case Me:
                    return 'Fragment';
                case pf:
                    return 'Profiler';
                case yr:
                    return 'StrictMode';
                case Nf:
                    return 'Suspense';
                case Tf:
                    return 'SuspenseList';
                case Ef:
                    return 'Activity';
                case zf:
                    return 'ViewTransition';
            }
            if (typeof l == 'object')
                switch (l.$$typeof) {
                    case Bn:
                        return 'Portal';
                    case Bt:
                        return l.displayName || 'Context';
                    case hr:
                        return (
                            (l._context.displayName || 'Context') + '.Consumer'
                        );
                    case Do:
                        var t = l.render;
                        return (
                            (l = l.displayName),
                            l ||
                                ((l = t.displayName || t.name || ''),
                                (l =
                                    l !== ''
                                        ? 'ForwardRef(' + l + ')'
                                        : 'ForwardRef')),
                            l
                        );
                    case Uo:
                        return (
                            (t = l.displayName || null),
                            t !== null ? t : Of(l.type) || 'Memo'
                        );
                    case ma:
                        ((t = l._payload), (l = l._init));
                        try {
                            return Of(l(t));
                        } catch {}
                }
            return null;
        }
        var Yn = Array.isArray,
            D =
                fr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            L = v1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            Fa = { pending: !1, data: null, method: null, action: null },
            _f = [],
            De = -1;
        function Xt(l) {
            return { current: l };
        }
        function _l(l) {
            0 > De || ((l.current = _f[De]), (_f[De] = null), De--);
        }
        function al(l, t) {
            (De++, (_f[De] = l.current), (l.current = t));
        }
        var Gt = Xt(null),
            In = Xt(null),
            Na = Xt(null),
            Ti = Xt(null);
        function Ei(l, t) {
            switch ((al(Na, t), al(In, l), al(Gt, null), t.nodeType)) {
                case 9:
                case 11:
                    l =
                        (l = t.documentElement) && (l = l.namespaceURI)
                            ? Xm(l)
                            : 0;
                    break;
                default:
                    if (((l = t.tagName), (t = t.namespaceURI)))
                        ((t = Xm(t)), (l = Gv(t, l)));
                    else
                        switch (l) {
                            case 'svg':
                                l = 1;
                                break;
                            case 'math':
                                l = 2;
                                break;
                            default:
                                l = 0;
                        }
            }
            (_l(Gt), al(Gt, l));
        }
        function $e() {
            (_l(Gt), _l(In), _l(Na));
        }
        function Af(l) {
            var t = l.memoizedState;
            (t !== null && ((cn._currentValue = t.memoizedState), al(Ti, l)),
                (t = Gt.current));
            var a = Gv(t, l.type);
            t !== a && (al(In, l), al(Gt, a));
        }
        function zi(l) {
            (In.current === l && (_l(Gt), _l(In)),
                Ti.current === l && (_l(Ti), (cn._currentValue = Fa)));
        }
        var Qc, Cd;
        function sa(l) {
            if (Qc === void 0)
                try {
                    throw Error();
                } catch (a) {
                    var t = a.stack.trim().match(/\n( *(at )?)/);
                    ((Qc = (t && t[1]) || ''),
                        (Cd =
                            -1 <
                            a.stack.indexOf(`
    at`)
                                ? ' (<anonymous>)'
                                : -1 < a.stack.indexOf('@')
                                  ? '@unknown:0:0'
                                  : ''));
                }
            return (
                `
` +
                Qc +
                l +
                Cd
            );
        }
        var Xc = !1;
        function Vc(l, t) {
            if (!l || Xc) return '';
            Xc = !0;
            var a = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
                var e = {
                    DetermineComponentFrameRoot: function () {
                        try {
                            if (t) {
                                var S = function () {
                                    throw Error();
                                };
                                if (
                                    (Object.defineProperty(
                                        S.prototype,
                                        'props',
                                        {
                                            set: function () {
                                                throw Error();
                                            },
                                        },
                                    ),
                                    typeof Reflect == 'object' &&
                                        Reflect.construct)
                                ) {
                                    try {
                                        Reflect.construct(S, []);
                                    } catch (T) {
                                        var d = T;
                                    }
                                    Reflect.construct(l, [], S);
                                } else {
                                    try {
                                        S.call();
                                    } catch (T) {
                                        d = T;
                                    }
                                    S = !1;
                                    try {
                                        var h = Object.getOwnPropertyDescriptor(
                                            l.prototype,
                                            'props',
                                        );
                                        (Object.defineProperty(
                                            l.prototype,
                                            'props',
                                            {
                                                configurable: !0,
                                                set: function () {
                                                    throw Error();
                                                },
                                            },
                                        ),
                                            (S = !0),
                                            new l());
                                    } finally {
                                        S &&
                                            (h !== void 0
                                                ? Object.defineProperty(
                                                      l.prototype,
                                                      'props',
                                                      h,
                                                  )
                                                : delete l.prototype.props);
                                    }
                                }
                            } else {
                                try {
                                    throw Error();
                                } catch (T) {
                                    d = T;
                                }
                                (S = l()) &&
                                    typeof S.catch == 'function' &&
                                    S.catch(function () {});
                            }
                        } catch (T) {
                            if (T && d && typeof T.stack == 'string')
                                return [T.stack, d.stack];
                        }
                        return [null, null];
                    },
                };
                e.DetermineComponentFrameRoot.displayName =
                    'DetermineComponentFrameRoot';
                var n = Object.getOwnPropertyDescriptor(
                    e.DetermineComponentFrameRoot,
                    'name',
                );
                n &&
                    n.configurable &&
                    Object.defineProperty(
                        e.DetermineComponentFrameRoot,
                        'name',
                        { value: 'DetermineComponentFrameRoot' },
                    );
                var u = e.DetermineComponentFrameRoot(),
                    i = u[0],
                    f = u[1];
                if (i && f) {
                    var o = i.split(`
`),
                        m = f.split(`
`);
                    for (
                        n = e = 0;
                        e < o.length &&
                        !o[e].includes('DetermineComponentFrameRoot');
                    )
                        e++;
                    for (
                        ;
                        n < m.length &&
                        !m[n].includes('DetermineComponentFrameRoot');
                    )
                        n++;
                    if (e === o.length || n === m.length)
                        for (
                            e = o.length - 1, n = m.length - 1;
                            1 <= e && 0 <= n && o[e] !== m[n];
                        )
                            n--;
                    for (; 1 <= e && 0 <= n; e--, n--)
                        if (o[e] !== m[n]) {
                            if (e !== 1 || n !== 1)
                                do
                                    if ((e--, n--, 0 > n || o[e] !== m[n])) {
                                        var g =
                                            `
` + o[e].replace(' at new ', ' at ');
                                        return (
                                            l.displayName &&
                                                g.includes('<anonymous>') &&
                                                (g = g.replace(
                                                    '<anonymous>',
                                                    l.displayName,
                                                )),
                                            g
                                        );
                                    }
                                while (1 <= e && 0 <= n);
                            break;
                        }
                }
            } finally {
                ((Xc = !1), (Error.prepareStackTrace = a));
            }
            return (a = l ? l.displayName || l.name : '') ? sa(a) : '';
        }
        function E1(l, t) {
            switch (l.tag) {
                case 26:
                case 27:
                case 5:
                    return sa(l.type);
                case 16:
                    return sa('Lazy');
                case 13:
                    return l.child !== t && t !== null
                        ? sa('Suspense Fallback')
                        : sa('Suspense');
                case 19:
                    return sa('SuspenseList');
                case 0:
                case 15:
                    return Vc(l.type, !1);
                case 11:
                    return Vc(l.type.render, !1);
                case 1:
                    return Vc(l.type, !0);
                case 31:
                    return sa('Activity');
                case 30:
                    return sa('ViewTransition');
                default:
                    return '';
            }
        }
        function Md(l) {
            try {
                var t = '',
                    a = null;
                do ((t += E1(l, a)), (a = l), (l = l.return));
                while (l);
                return t;
            } catch (e) {
                return (
                    `
Error generating stack: ` +
                    e.message +
                    `
` +
                    e.stack
                );
            }
        }
        var Cf = Object.prototype.hasOwnProperty,
            Ro = gl.unstable_scheduleCallback,
            Zc = gl.unstable_cancelCallback,
            z1 = gl.unstable_shouldYield,
            O1 = gl.unstable_requestPaint,
            $l = gl.unstable_now,
            _1 = gl.unstable_getCurrentPriorityLevel,
            gr = gl.unstable_ImmediatePriority,
            br = gl.unstable_UserBlockingPriority,
            Oi = gl.unstable_NormalPriority,
            A1 = gl.unstable_LowPriority,
            Sr = gl.unstable_IdlePriority,
            C1 = gl.log,
            M1 = gl.unstable_setDisableYieldValue,
            yu = null,
            Wl = null;
        function ya(l) {
            if (
                (typeof C1 == 'function' && M1(l),
                Wl && typeof Wl.setStrictMode == 'function')
            )
                try {
                    Wl.setStrictMode(yu, l);
                } catch {}
        }
        var Il = Math.clz32 ? Math.clz32 : R1,
            D1 = Math.log,
            U1 = Math.LN2;
        function R1(l) {
            return ((l >>>= 0), l === 0 ? 32 : (31 - ((D1(l) / U1) | 0)) | 0);
        }
        var xu = 256,
            Gu = 262144,
            ju = 4194304;
        function La(l) {
            var t = l & 42;
            if (t !== 0) return t;
            switch (l & -l) {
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
                    return 64;
                case 128:
                    return 128;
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
                    return l & -l;
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return l & 3932160;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return l & 62914560;
                case 67108864:
                    return 67108864;
                case 134217728:
                    return 134217728;
                case 268435456:
                    return 268435456;
                case 536870912:
                    return 536870912;
                case 1073741824:
                    return 0;
                default:
                    return l;
            }
        }
        function Wi(l, t, a) {
            var e = l.pendingLanes;
            if (e === 0) return 0;
            var n = 0,
                u = l.suspendedLanes,
                i = l.pingedLanes;
            l = l.warmLanes;
            var f = e & 134217727;
            return (
                f !== 0
                    ? ((e = f & ~u),
                      e !== 0
                          ? (n = La(e))
                          : ((i &= f),
                            i !== 0
                                ? (n = La(i))
                                : a || ((a = f & ~l), a !== 0 && (n = La(a)))))
                    : ((f = e & ~u),
                      f !== 0
                          ? (n = La(f))
                          : i !== 0
                            ? (n = La(i))
                            : a || ((a = e & ~l), a !== 0 && (n = La(a)))),
                n === 0
                    ? 0
                    : t !== 0 &&
                        t !== n &&
                        (t & u) === 0 &&
                        ((u = n & -n),
                        (a = t & -t),
                        u >= a || (u === 32 && (a & 4194048) !== 0))
                      ? t
                      : n
            );
        }
        function hu(l, t) {
            return (
                (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) ===
                0
            );
        }
        function pr(l, t) {
            (t & 8) !== 0 && (t |= t & 32);
            var a = l.entangledLanes;
            if (a !== 0)
                for (l = l.entanglements, a &= t; 0 < a; ) {
                    var e = 31 - Il(a),
                        n = 1 << e;
                    ((t |= l[e]), (a &= ~n));
                }
            return t;
        }
        function H1(l, t) {
            switch (l) {
                case 1:
                case 2:
                case 4:
                case 8:
                case 64:
                    return t + 250;
                case 16:
                case 32:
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
                    return t + 5e3;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return -1;
                case 67108864:
                case 134217728:
                case 268435456:
                case 536870912:
                case 1073741824:
                    return -1;
                default:
                    return -1;
            }
        }
        function Nr() {
            var l = ju;
            return ((ju <<= 1), (ju & 62914560) === 0 && (ju = 4194304), l);
        }
        function Lc(l) {
            for (var t = [], a = 0; 31 > a; a++) t.push(l);
            return t;
        }
        function gu(l, t) {
            ((l.pendingLanes |= t),
                t !== 268435456 &&
                    ((l.suspendedLanes = 0),
                    (l.pingedLanes = 0),
                    (l.warmLanes = 0)));
        }
        function B1(l, t, a, e, n, u) {
            var i = l.pendingLanes;
            ((l.pendingLanes = a),
                (l.suspendedLanes = 0),
                (l.pingedLanes = 0),
                (l.warmLanes = 0),
                (l.expiredLanes &= a),
                (l.entangledLanes &= a),
                (l.errorRecoveryDisabledLanes &= a),
                (l.shellSuspendCounter = 0));
            var f = l.entanglements,
                o = l.expirationTimes,
                m = l.hiddenUpdates;
            for (a = i & ~a; 0 < a; ) {
                var g = 31 - Il(a),
                    S = 1 << g;
                ((f[g] = 0), (o[g] = -1));
                var d = m[g];
                if (d !== null)
                    for (m[g] = null, g = 0; g < d.length; g++) {
                        var h = d[g];
                        h !== null && (h.lane &= -536870913);
                    }
                a &= ~S;
            }
            (e !== 0 && Tr(l, e, 0),
                u !== 0 &&
                    n === 0 &&
                    l.tag !== 0 &&
                    (l.suspendedLanes |= u & ~(i & ~t)));
        }
        function Tr(l, t, a) {
            ((l.pendingLanes |= t), (l.suspendedLanes &= ~t));
            var e = 31 - Il(t);
            ((l.entangledLanes |= t),
                (l.entanglements[e] =
                    l.entanglements[e] | 1073741824 | (a & 261930)));
        }
        function Er(l, t) {
            var a = (l.entangledLanes |= t);
            for (l = l.entanglements; a; ) {
                var e = 31 - Il(a),
                    n = 1 << e;
                ((n & t) | (l[e] & t) && (l[e] |= t), (a &= ~n));
            }
        }
        function zr(l, t) {
            var a = t & -t;
            return (
                (a = (a & 42) !== 0 ? 1 : Ho(a)),
                (a & (l.suspendedLanes | t)) !== 0 ? 0 : a
            );
        }
        function Ho(l) {
            switch (l) {
                case 2:
                    l = 1;
                    break;
                case 8:
                    l = 4;
                    break;
                case 32:
                    l = 16;
                    break;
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
                    l = 128;
                    break;
                case 268435456:
                    l = 134217728;
                    break;
                default:
                    l = 0;
            }
            return l;
        }
        function Bo(l) {
            return (
                (l &= -l),
                2 < l
                    ? 8 < l
                        ? (l & 134217727) !== 0
                            ? 32
                            : 268435456
                        : 8
                    : 2
            );
        }
        function Or() {
            var l = L.p;
            return l !== 0
                ? l
                : ((l = window.event), l === void 0 ? 32 : iy(l.type));
        }
        function Dd(l, t) {
            var a = L.p;
            try {
                return ((L.p = l), t());
            } finally {
                L.p = a;
            }
        }
        var na = Math.random().toString(36).slice(2),
            zl = '__reactFiber$' + na,
            Ll = '__reactProps$' + na,
            sn = '__reactContainer$' + na,
            Ud = '__reactEvents$' + na,
            Y1 = '__reactListeners$' + na,
            q1 = '__reactHandles$' + na,
            Rd = '__reactResources$' + na,
            bu = '__reactMarker$' + na,
            _i = '__reactLoad$' + na;
        function Ii(l) {
            (delete l[zl], delete l[Ll], delete l[Y1], delete l[q1]);
        }
        function Ja(l) {
            var t;
            if ((t = l[zl])) return t;
            for (var a = l.parentNode; a; ) {
                if ((t = a[sn] || a[zl])) {
                    if (
                        ((a = t.alternate),
                        t.child !== null || (a !== null && a.child !== null))
                    )
                        for (l = Fm(l); l !== null; ) {
                            if ((a = l[zl])) return a;
                            l = Fm(l);
                        }
                    return t;
                }
                ((l = a), (a = l.parentNode));
            }
            return null;
        }
        function dn(l) {
            if ((l = l[zl] || l[sn])) {
                var t = l.tag;
                if (
                    t === 5 ||
                    t === 6 ||
                    t === 13 ||
                    t === 31 ||
                    t === 26 ||
                    t === 27 ||
                    t === 3
                )
                    return l;
            }
            return null;
        }
        function qn(l) {
            var t = l.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
            throw Error(p(33));
        }
        function Qe(l) {
            var t = l[Rd];
            return (
                t ||
                    (t = l[Rd] =
                        {
                            hoistableStyles: new Map(),
                            hoistableScripts: new Map(),
                        }),
                t
            );
        }
        function pl(l) {
            l[bu] = !0;
        }
        function _r(l) {
            l[_i] = void 0;
        }
        var Ar = new Set(),
            Cr = {};
        function oe(l, t) {
            (We(l, t), We(l + 'Capture', t));
        }
        function We(l, t) {
            for (Cr[l] = t, l = 0; l < t.length; l++) Ar.add(t[l]);
        }
        var x1 = RegExp(
                '^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$',
            ),
            Hd = {},
            Bd = {};
        function G1(l) {
            return Cf.call(Bd, l)
                ? !0
                : Cf.call(Hd, l)
                  ? !1
                  : x1.test(l)
                    ? (Bd[l] = !0)
                    : ((Hd[l] = !0), !1);
        }
        var V = !1;
        function Yd() {
            var l = V;
            return ((V = !1), l);
        }
        function ei(l, t, a) {
            if (G1(t))
                if (a === null) l.removeAttribute(t);
                else {
                    switch (typeof a) {
                        case 'undefined':
                        case 'function':
                        case 'symbol':
                            l.removeAttribute(t);
                            return;
                        case 'boolean':
                            var e = t.toLowerCase().slice(0, 5);
                            if (e !== 'data-' && e !== 'aria-') {
                                l.removeAttribute(t);
                                return;
                            }
                    }
                    l.setAttribute(t, a);
                }
        }
        function Qu(l, t, a) {
            if (a === null) l.removeAttribute(t);
            else {
                switch (typeof a) {
                    case 'undefined':
                    case 'function':
                    case 'symbol':
                    case 'boolean':
                        l.removeAttribute(t);
                        return;
                }
                l.setAttribute(t, a);
            }
        }
        function Kt(l, t, a, e) {
            if (e === null) l.removeAttribute(a);
            else {
                switch (typeof e) {
                    case 'undefined':
                    case 'function':
                    case 'symbol':
                    case 'boolean':
                        l.removeAttribute(a);
                        return;
                }
                l.setAttributeNS(t, a, e);
            }
        }
        function Kl(l) {
            switch (typeof l) {
                case 'bigint':
                case 'boolean':
                case 'number':
                case 'string':
                case 'undefined':
                    return l;
                case 'object':
                    return l;
                default:
                    return '';
            }
        }
        function Mr(l) {
            var t = l.type;
            return (
                (l = l.nodeName) &&
                l.toLowerCase() === 'input' &&
                (t === 'checkbox' || t === 'radio')
            );
        }
        function j1(l, t, a) {
            var e = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
            if (
                !l.hasOwnProperty(t) &&
                typeof e < 'u' &&
                typeof e.get == 'function' &&
                typeof e.set == 'function'
            ) {
                var n = e.get,
                    u = e.set;
                return (
                    Object.defineProperty(l, t, {
                        configurable: !0,
                        get: function () {
                            return n.call(this);
                        },
                        set: function (i) {
                            ((a = '' + i), u.call(this, i));
                        },
                    }),
                    Object.defineProperty(l, t, { enumerable: e.enumerable }),
                    {
                        getValue: function () {
                            return a;
                        },
                        setValue: function (i) {
                            a = '' + i;
                        },
                        stopTracking: function () {
                            ((l._valueTracker = null), delete l[t]);
                        },
                    }
                );
            }
        }
        function Mf(l) {
            if (!l._valueTracker) {
                var t = Mr(l) ? 'checked' : 'value';
                l._valueTracker = j1(l, t, '' + l[t]);
            }
        }
        function Dr(l) {
            if (!l) return !1;
            var t = l._valueTracker;
            if (!t) return !0;
            var a = t.getValue(),
                e = '';
            return (
                l && (e = Mr(l) ? (l.checked ? 'true' : 'false') : l.value),
                (l = e),
                l !== a ? (t.setValue(l), !0) : !1
            );
        }
        var Q1 = /[\n"\\]/g;
        function dt(l) {
            return l.replace(Q1, function (t) {
                return '\\' + t.charCodeAt(0).toString(16) + ' ';
            });
        }
        function Df(l, t, a, e, n, u, i, f) {
            ((l.name = ''),
                i != null &&
                typeof i != 'function' &&
                typeof i != 'symbol' &&
                typeof i != 'boolean'
                    ? (l.type = i)
                    : l.removeAttribute('type'),
                t != null
                    ? i === 'number'
                        ? ((t === 0 && l.value === '') || l.value != t) &&
                          (l.value = '' + Kl(t))
                        : l.value !== '' + Kl(t) && (l.value = '' + Kl(t))
                    : (i !== 'submit' && i !== 'reset') ||
                      l.removeAttribute('value'),
                t != null
                    ? i === 'number' && l.value == t
                        ? wc(l, Kl(l.value))
                        : wc(l, Kl(t))
                    : a != null
                      ? wc(l, Kl(a))
                      : e != null && l.removeAttribute('value'),
                n == null && u != null && (l.defaultChecked = !!u),
                n != null &&
                    (l.checked =
                        n && typeof n != 'function' && typeof n != 'symbol'),
                f != null &&
                typeof f != 'function' &&
                typeof f != 'symbol' &&
                typeof f != 'boolean'
                    ? (l.name = '' + Kl(f))
                    : l.removeAttribute('name'));
        }
        function Ur(l, t, a, e, n, u, i, f) {
            if (
                (u != null &&
                    typeof u != 'function' &&
                    typeof u != 'symbol' &&
                    typeof u != 'boolean' &&
                    (l.type = u),
                t != null || a != null)
            ) {
                if (!((u !== 'submit' && u !== 'reset') || t != null)) {
                    Mf(l);
                    return;
                }
                ((a = a != null ? '' + Kl(a) : ''),
                    (t = t != null ? '' + Kl(t) : a),
                    f || t === l.value || (l.value = t),
                    (l.defaultValue = t));
            }
            ((e = e ?? n),
                (e = typeof e != 'function' && typeof e != 'symbol' && !!e),
                (l.checked = f ? l.checked : !!e),
                (l.defaultChecked = !!e),
                i != null &&
                    typeof i != 'function' &&
                    typeof i != 'symbol' &&
                    typeof i != 'boolean' &&
                    (l.name = i),
                Mf(l));
        }
        function wc(l, t) {
            l.defaultValue !== '' + t && (l.defaultValue = '' + t);
        }
        function Xe(l, t, a, e) {
            if (((l = l.options), t)) {
                t = {};
                for (var n = 0; n < a.length; n++) t['$' + a[n]] = !0;
                for (a = 0; a < l.length; a++)
                    ((n = t.hasOwnProperty('$' + l[a].value)),
                        l[a].selected !== n && (l[a].selected = n),
                        n && e && (l[a].defaultSelected = !0));
            } else {
                for (a = '' + Kl(a), t = null, n = 0; n < l.length; n++) {
                    if (l[n].value === a) {
                        ((l[n].selected = !0),
                            e && (l[n].defaultSelected = !0));
                        return;
                    }
                    t !== null || l[n].disabled || (t = l[n]);
                }
                t !== null && (t.selected = !0);
            }
        }
        function Rr(l, t, a) {
            if (
                t != null &&
                ((t = '' + Kl(t)), t !== l.value && (l.value = t), a == null)
            ) {
                l.defaultValue !== t && (l.defaultValue = t);
                return;
            }
            l.defaultValue = a != null ? '' + Kl(a) : '';
        }
        function Hr(l, t, a, e) {
            if (t == null) {
                if (e != null) {
                    if (a != null) throw Error(p(92));
                    if (Yn(e)) {
                        if (1 < e.length) throw Error(p(93));
                        e = e[0];
                    }
                    a = e;
                }
                (a == null && (a = ''), (t = a));
            }
            ((a = Kl(t)),
                (l.defaultValue = a),
                (e = l.textContent),
                e === a && e !== '' && e !== null && (l.value = e),
                Mf(l));
        }
        function Ie(l, t) {
            if (t) {
                var a = l.firstChild;
                if (a && a === l.lastChild && a.nodeType === 3) {
                    a.nodeValue = t;
                    return;
                }
            }
            l.textContent = t;
        }
        var X1 = new Set(
            'animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp'.split(
                ' ',
            ),
        );
        function qd(l, t, a) {
            var e = t.indexOf('--') === 0;
            a == null || typeof a == 'boolean' || a === ''
                ? e
                    ? l.setProperty(t, '')
                    : t === 'float'
                      ? (l.cssFloat = '')
                      : (l[t] = '')
                : e
                  ? l.setProperty(t, a)
                  : typeof a != 'number' || a === 0 || X1.has(t)
                    ? t === 'float'
                        ? (l.cssFloat = a)
                        : (l[t] = ('' + a).trim())
                    : (l[t] = a + 'px');
        }
        function Br(l, t, a) {
            if (t != null && typeof t != 'object') throw Error(p(62));
            if (((l = l.style), a != null)) {
                for (var e in a)
                    !a.hasOwnProperty(e) ||
                        (t != null && t.hasOwnProperty(e)) ||
                        (e.indexOf('--') === 0
                            ? l.setProperty(e, '')
                            : e === 'float'
                              ? (l.cssFloat = '')
                              : (l[e] = ''),
                        (V = !0));
                for (var n in t)
                    ((e = t[n]),
                        t.hasOwnProperty(n) &&
                            a[n] !== e &&
                            (qd(l, n, e), (V = !0)));
            } else for (var u in t) t.hasOwnProperty(u) && qd(l, u, t[u]);
        }
        function Yo(l) {
            if (l.indexOf('-') === -1) return !1;
            switch (l) {
                case 'annotation-xml':
                case 'color-profile':
                case 'font-face':
                case 'font-face-src':
                case 'font-face-uri':
                case 'font-face-format':
                case 'font-face-name':
                case 'missing-glyph':
                    return !1;
                default:
                    return !0;
            }
        }
        var V1 = new Map([
                ['acceptCharset', 'accept-charset'],
                ['htmlFor', 'for'],
                ['httpEquiv', 'http-equiv'],
                ['crossOrigin', 'crossorigin'],
                ['accentHeight', 'accent-height'],
                ['alignmentBaseline', 'alignment-baseline'],
                ['arabicForm', 'arabic-form'],
                ['baselineShift', 'baseline-shift'],
                ['capHeight', 'cap-height'],
                ['clipPath', 'clip-path'],
                ['clipRule', 'clip-rule'],
                ['colorInterpolation', 'color-interpolation'],
                ['colorInterpolationFilters', 'color-interpolation-filters'],
                ['colorProfile', 'color-profile'],
                ['colorRendering', 'color-rendering'],
                ['dominantBaseline', 'dominant-baseline'],
                ['enableBackground', 'enable-background'],
                ['fillOpacity', 'fill-opacity'],
                ['fillRule', 'fill-rule'],
                ['floodColor', 'flood-color'],
                ['floodOpacity', 'flood-opacity'],
                ['fontFamily', 'font-family'],
                ['fontSize', 'font-size'],
                ['fontSizeAdjust', 'font-size-adjust'],
                ['fontStretch', 'font-stretch'],
                ['fontStyle', 'font-style'],
                ['fontVariant', 'font-variant'],
                ['fontWeight', 'font-weight'],
                ['glyphName', 'glyph-name'],
                ['glyphOrientationHorizontal', 'glyph-orientation-horizontal'],
                ['glyphOrientationVertical', 'glyph-orientation-vertical'],
                ['horizAdvX', 'horiz-adv-x'],
                ['horizOriginX', 'horiz-origin-x'],
                ['imageRendering', 'image-rendering'],
                ['letterSpacing', 'letter-spacing'],
                ['lightingColor', 'lighting-color'],
                ['markerEnd', 'marker-end'],
                ['markerMid', 'marker-mid'],
                ['markerStart', 'marker-start'],
                ['maskType', 'mask-type'],
                ['overlinePosition', 'overline-position'],
                ['overlineThickness', 'overline-thickness'],
                ['paintOrder', 'paint-order'],
                ['panose-1', 'panose-1'],
                ['pointerEvents', 'pointer-events'],
                ['renderingIntent', 'rendering-intent'],
                ['shapeRendering', 'shape-rendering'],
                ['stopColor', 'stop-color'],
                ['stopOpacity', 'stop-opacity'],
                ['strikethroughPosition', 'strikethrough-position'],
                ['strikethroughThickness', 'strikethrough-thickness'],
                ['strokeDasharray', 'stroke-dasharray'],
                ['strokeDashoffset', 'stroke-dashoffset'],
                ['strokeLinecap', 'stroke-linecap'],
                ['strokeLinejoin', 'stroke-linejoin'],
                ['strokeMiterlimit', 'stroke-miterlimit'],
                ['strokeOpacity', 'stroke-opacity'],
                ['strokeWidth', 'stroke-width'],
                ['textAnchor', 'text-anchor'],
                ['textDecoration', 'text-decoration'],
                ['textRendering', 'text-rendering'],
                ['transformOrigin', 'transform-origin'],
                ['underlinePosition', 'underline-position'],
                ['underlineThickness', 'underline-thickness'],
                ['unicodeBidi', 'unicode-bidi'],
                ['unicodeRange', 'unicode-range'],
                ['unitsPerEm', 'units-per-em'],
                ['vAlphabetic', 'v-alphabetic'],
                ['vHanging', 'v-hanging'],
                ['vIdeographic', 'v-ideographic'],
                ['vMathematical', 'v-mathematical'],
                ['vectorEffect', 'vector-effect'],
                ['vertAdvY', 'vert-adv-y'],
                ['vertOriginX', 'vert-origin-x'],
                ['vertOriginY', 'vert-origin-y'],
                ['wordSpacing', 'word-spacing'],
                ['writingMode', 'writing-mode'],
                ['xmlnsXlink', 'xmlns:xlink'],
                ['xHeight', 'x-height'],
            ]),
            Z1 =
                /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function ni(l) {
            return Z1.test('' + l)
                ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
                : l;
        }
        function Yt() {}
        var Uf = null;
        function qo(l) {
            return (
                (l = l.target || l.srcElement || window),
                l.correspondingUseElement && (l = l.correspondingUseElement),
                l.nodeType === 3 ? l.parentNode : l
            );
        }
        var Ue = null,
            Ve = null;
        function xd(l) {
            var t = dn(l);
            if (t && (l = t.stateNode)) {
                var a = l[Ll] || null;
                l: switch (((l = t.stateNode), t.type)) {
                    case 'input':
                        if (
                            (Df(
                                l,
                                a.value,
                                a.defaultValue,
                                a.defaultValue,
                                a.checked,
                                a.defaultChecked,
                                a.type,
                                a.name,
                            ),
                            (t = a.name),
                            a.type === 'radio' && t != null)
                        ) {
                            for (a = l; a.parentNode; ) a = a.parentNode;
                            for (
                                a = a.querySelectorAll(
                                    'input[name="' +
                                        dt('' + t) +
                                        '"][type="radio"]',
                                ),
                                    t = 0;
                                t < a.length;
                                t++
                            ) {
                                var e = a[t];
                                if (e !== l && e.form === l.form) {
                                    var n = e[Ll] || null;
                                    if (!n) throw Error(p(90));
                                    Df(
                                        e,
                                        n.value,
                                        n.defaultValue,
                                        n.defaultValue,
                                        n.checked,
                                        n.defaultChecked,
                                        n.type,
                                        n.name,
                                    );
                                }
                            }
                            for (t = 0; t < a.length; t++)
                                ((e = a[t]), e.form === l.form && Dr(e));
                        }
                        break l;
                    case 'textarea':
                        Rr(l, a.value, a.defaultValue);
                        break l;
                    case 'select':
                        ((t = a.value),
                            t != null && Xe(l, !!a.multiple, t, !1));
                }
            }
        }
        var Kc = !1;
        function Yr(l, t, a) {
            if (Kc) return l(t, a);
            Kc = !0;
            try {
                var e = l(t);
                return e;
            } finally {
                if (
                    ((Kc = !1),
                    (Ue !== null || Ve !== null) &&
                        (mc(),
                        Ue && ((t = Ue), (l = Ve), (Ve = Ue = null), xd(t), l)))
                )
                    for (t = 0; t < l.length; t++) xd(l[t]);
            }
        }
        function Pn(l, t) {
            var a = l.stateNode;
            if (a === null) return null;
            var e = a[Ll] || null;
            if (e === null) return null;
            a = e[t];
            l: switch (t) {
                case 'onClick':
                case 'onClickCapture':
                case 'onDoubleClick':
                case 'onDoubleClickCapture':
                case 'onMouseDown':
                case 'onMouseDownCapture':
                case 'onMouseMove':
                case 'onMouseMoveCapture':
                case 'onMouseUp':
                case 'onMouseUpCapture':
                case 'onMouseEnter':
                    ((e = !e.disabled) ||
                        ((l = l.type),
                        (e = !(
                            l === 'button' ||
                            l === 'input' ||
                            l === 'select' ||
                            l === 'textarea'
                        ))),
                        (l = !e));
                    break l;
                default:
                    l = !1;
            }
            if (l) return null;
            if (a && typeof a != 'function') throw Error(p(231, t, typeof a));
            return a;
        }
        var It = !(
                typeof window > 'u' ||
                typeof window.document > 'u' ||
                typeof window.document.createElement > 'u'
            ),
            Rf = !1;
        if (It)
            try {
                ((Te = {}),
                    Object.defineProperty(Te, 'passive', {
                        get: function () {
                            Rf = !0;
                        },
                    }),
                    window.addEventListener('test', Te, Te),
                    window.removeEventListener('test', Te, Te));
            } catch {
                Rf = !1;
            }
        var Te,
            ha = null,
            xo = null,
            ui = null;
        function qr() {
            if (ui) return ui;
            var l,
                t = xo,
                a = t.length,
                e,
                n = 'value' in ha ? ha.value : ha.textContent,
                u = n.length;
            for (l = 0; l < a && t[l] === n[l]; l++);
            var i = a - l;
            for (e = 1; e <= i && t[a - e] === n[u - e]; e++);
            return (ui = n.slice(l, 1 < e ? 1 - e : void 0));
        }
        function ii(l) {
            var t = l.keyCode;
            return (
                'charCode' in l
                    ? ((l = l.charCode), l === 0 && t === 13 && (l = 13))
                    : (l = t),
                l === 10 && (l = 13),
                32 <= l || l === 13 ? l : 0
            );
        }
        function Xu() {
            return !0;
        }
        function Gd() {
            return !1;
        }
        function xl(l) {
            function t(a, e, n, u, i) {
                ((this._reactName = a),
                    (this._targetInst = n),
                    (this.type = e),
                    (this.nativeEvent = u),
                    (this.target = i),
                    (this.currentTarget = null));
                for (var f in l)
                    l.hasOwnProperty(f) &&
                        ((a = l[f]), (this[f] = a ? a(u) : u[f]));
                return (
                    (this.isDefaultPrevented = (
                        u.defaultPrevented != null
                            ? u.defaultPrevented
                            : u.returnValue === !1
                    )
                        ? Xu
                        : Gd),
                    (this.isPropagationStopped = Gd),
                    this
                );
            }
            return (
                I(t.prototype, {
                    preventDefault: function () {
                        this.defaultPrevented = !0;
                        var a = this.nativeEvent;
                        a &&
                            (a.preventDefault
                                ? a.preventDefault()
                                : typeof a.returnValue != 'unknown' &&
                                  (a.returnValue = !1),
                            (this.isDefaultPrevented = Xu));
                    },
                    stopPropagation: function () {
                        var a = this.nativeEvent;
                        a &&
                            (a.stopPropagation
                                ? a.stopPropagation()
                                : typeof a.cancelBubble != 'unknown' &&
                                  (a.cancelBubble = !0),
                            (this.isPropagationStopped = Xu));
                    },
                    persist: function () {},
                    isPersistent: Xu,
                }),
                t
            );
        }
        var qa = {
                eventPhase: 0,
                bubbles: 0,
                cancelable: 0,
                timeStamp: function (l) {
                    return l.timeStamp || Date.now();
                },
                defaultPrevented: 0,
                isTrusted: 0,
            },
            Pi = xl(qa),
            Su = I({}, qa, { view: 0, detail: 0 }),
            L1 = xl(Su),
            Jc,
            kc,
            Mn,
            lc = I({}, Su, {
                screenX: 0,
                screenY: 0,
                clientX: 0,
                clientY: 0,
                pageX: 0,
                pageY: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                getModifierState: Go,
                button: 0,
                buttons: 0,
                relatedTarget: function (l) {
                    return l.relatedTarget === void 0
                        ? l.fromElement === l.srcElement
                            ? l.toElement
                            : l.fromElement
                        : l.relatedTarget;
                },
                movementX: function (l) {
                    return 'movementX' in l
                        ? l.movementX
                        : (l !== Mn &&
                              (Mn && l.type === 'mousemove'
                                  ? ((Jc = l.screenX - Mn.screenX),
                                    (kc = l.screenY - Mn.screenY))
                                  : (kc = Jc = 0),
                              (Mn = l)),
                          Jc);
                },
                movementY: function (l) {
                    return 'movementY' in l ? l.movementY : kc;
                },
            }),
            jd = xl(lc),
            w1 = I({}, lc, { dataTransfer: 0 }),
            K1 = xl(w1),
            J1 = I({}, Su, { relatedTarget: 0 }),
            Fc = xl(J1),
            k1 = I({}, qa, {
                animationName: 0,
                elapsedTime: 0,
                pseudoElement: 0,
            }),
            F1 = xl(k1),
            $1 = I({}, qa, {
                clipboardData: function (l) {
                    return 'clipboardData' in l
                        ? l.clipboardData
                        : window.clipboardData;
                },
            }),
            W1 = xl($1),
            I1 = I({}, qa, { data: 0 }),
            Qd = xl(I1),
            P1 = {
                Esc: 'Escape',
                Spacebar: ' ',
                Left: 'ArrowLeft',
                Up: 'ArrowUp',
                Right: 'ArrowRight',
                Down: 'ArrowDown',
                Del: 'Delete',
                Win: 'OS',
                Menu: 'ContextMenu',
                Apps: 'ContextMenu',
                Scroll: 'ScrollLock',
                MozPrintableKey: 'Unidentified',
            },
            lh = {
                8: 'Backspace',
                9: 'Tab',
                12: 'Clear',
                13: 'Enter',
                16: 'Shift',
                17: 'Control',
                18: 'Alt',
                19: 'Pause',
                20: 'CapsLock',
                27: 'Escape',
                32: ' ',
                33: 'PageUp',
                34: 'PageDown',
                35: 'End',
                36: 'Home',
                37: 'ArrowLeft',
                38: 'ArrowUp',
                39: 'ArrowRight',
                40: 'ArrowDown',
                45: 'Insert',
                46: 'Delete',
                112: 'F1',
                113: 'F2',
                114: 'F3',
                115: 'F4',
                116: 'F5',
                117: 'F6',
                118: 'F7',
                119: 'F8',
                120: 'F9',
                121: 'F10',
                122: 'F11',
                123: 'F12',
                144: 'NumLock',
                145: 'ScrollLock',
                224: 'Meta',
            },
            th = {
                Alt: 'altKey',
                Control: 'ctrlKey',
                Meta: 'metaKey',
                Shift: 'shiftKey',
            };
        function ah(l) {
            var t = this.nativeEvent;
            return t.getModifierState
                ? t.getModifierState(l)
                : (l = th[l])
                  ? !!t[l]
                  : !1;
        }
        function Go() {
            return ah;
        }
        var eh = I({}, Su, {
                key: function (l) {
                    if (l.key) {
                        var t = P1[l.key] || l.key;
                        if (t !== 'Unidentified') return t;
                    }
                    return l.type === 'keypress'
                        ? ((l = ii(l)),
                          l === 13 ? 'Enter' : String.fromCharCode(l))
                        : l.type === 'keydown' || l.type === 'keyup'
                          ? lh[l.keyCode] || 'Unidentified'
                          : '';
                },
                code: 0,
                location: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                repeat: 0,
                locale: 0,
                getModifierState: Go,
                charCode: function (l) {
                    return l.type === 'keypress' ? ii(l) : 0;
                },
                keyCode: function (l) {
                    return l.type === 'keydown' || l.type === 'keyup'
                        ? l.keyCode
                        : 0;
                },
                which: function (l) {
                    return l.type === 'keypress'
                        ? ii(l)
                        : l.type === 'keydown' || l.type === 'keyup'
                          ? l.keyCode
                          : 0;
                },
            }),
            nh = xl(eh),
            uh = I({}, lc, {
                pointerId: 0,
                width: 0,
                height: 0,
                pressure: 0,
                tangentialPressure: 0,
                tiltX: 0,
                tiltY: 0,
                twist: 0,
                pointerType: 0,
                isPrimary: 0,
            }),
            Xd = xl(uh),
            ih = I({}, qa, { submitter: 0 }),
            ch = xl(ih),
            fh = I({}, Su, {
                touches: 0,
                targetTouches: 0,
                changedTouches: 0,
                altKey: 0,
                metaKey: 0,
                ctrlKey: 0,
                shiftKey: 0,
                getModifierState: Go,
            }),
            oh = xl(fh),
            sh = I({}, qa, {
                propertyName: 0,
                elapsedTime: 0,
                pseudoElement: 0,
            }),
            dh = xl(sh),
            mh = I({}, lc, {
                deltaX: function (l) {
                    return 'deltaX' in l
                        ? l.deltaX
                        : 'wheelDeltaX' in l
                          ? -l.wheelDeltaX
                          : 0;
                },
                deltaY: function (l) {
                    return 'deltaY' in l
                        ? l.deltaY
                        : 'wheelDeltaY' in l
                          ? -l.wheelDeltaY
                          : 'wheelDelta' in l
                            ? -l.wheelDelta
                            : 0;
                },
                deltaZ: 0,
                deltaMode: 0,
            }),
            rh = xl(mh),
            vh = I({}, qa, { newState: 0, oldState: 0, source: 0 }),
            yh = xl(vh),
            hh = [9, 13, 27, 32],
            jo = It && 'CompositionEvent' in window,
            jn = null;
        It && 'documentMode' in document && (jn = document.documentMode);
        var gh = It && 'TextEvent' in window && !jn,
            xr = It && (!jo || (jn && 8 < jn && 11 >= jn)),
            Vd = ' ',
            Zd = !1;
        function Gr(l, t) {
            switch (l) {
                case 'keyup':
                    return hh.indexOf(t.keyCode) !== -1;
                case 'keydown':
                    return t.keyCode !== 229;
                case 'keypress':
                case 'mousedown':
                case 'focusout':
                    return !0;
                default:
                    return !1;
            }
        }
        function jr(l) {
            return (
                (l = l.detail),
                typeof l == 'object' && 'data' in l ? l.data : null
            );
        }
        var Re = !1;
        function bh(l, t) {
            switch (l) {
                case 'compositionend':
                    return jr(t);
                case 'keypress':
                    return t.which !== 32 ? null : ((Zd = !0), Vd);
                case 'textInput':
                    return ((l = t.data), l === Vd && Zd ? null : l);
                default:
                    return null;
            }
        }
        function Sh(l, t) {
            if (Re)
                return l === 'compositionend' || (!jo && Gr(l, t))
                    ? ((l = qr()), (ui = xo = ha = null), (Re = !1), l)
                    : null;
            switch (l) {
                case 'paste':
                    return null;
                case 'keypress':
                    if (
                        !(t.ctrlKey || t.altKey || t.metaKey) ||
                        (t.ctrlKey && t.altKey)
                    ) {
                        if (t.char && 1 < t.char.length) return t.char;
                        if (t.which) return String.fromCharCode(t.which);
                    }
                    return null;
                case 'compositionend':
                    return xr && t.locale !== 'ko' ? null : t.data;
                default:
                    return null;
            }
        }
        var ph = {
            color: !0,
            date: !0,
            datetime: !0,
            'datetime-local': !0,
            email: !0,
            month: !0,
            number: !0,
            password: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0,
        };
        function Ld(l) {
            var t = l && l.nodeName && l.nodeName.toLowerCase();
            return t === 'input' ? !!ph[l.type] : t === 'textarea';
        }
        function Qr(l, t, a, e) {
            (Ue ? (Ve ? Ve.push(e) : (Ve = [e])) : (Ue = e),
                (t = ki(t, 'onChange')),
                0 < t.length &&
                    ((a = new Pi('onChange', 'change', null, a, e)),
                    l.push({ event: a, listeners: t })));
        }
        var Qn = null,
            lu = null;
        function Nh(l) {
            Yv(l, 0);
        }
        function tc(l) {
            var t = qn(l);
            if (Dr(t)) return l;
        }
        function wd(l, t) {
            if (l === 'change') return t;
        }
        var Xr = !1;
        It &&
            (It
                ? ((Zu = 'oninput' in document),
                  Zu ||
                      (($c = document.createElement('div')),
                      $c.setAttribute('oninput', 'return;'),
                      (Zu = typeof $c.oninput == 'function')),
                  (Vu = Zu))
                : (Vu = !1),
            (Xr = Vu && (!document.documentMode || 9 < document.documentMode)));
        var Vu, Zu, $c;
        function Kd() {
            Qn && (Qn.detachEvent('onpropertychange', Vr), (lu = Qn = null));
        }
        function Vr(l) {
            if (l.propertyName === 'value' && tc(lu)) {
                var t = [];
                (Qr(t, lu, l, qo(l)), Yr(Nh, t));
            }
        }
        function Th(l, t, a) {
            l === 'focusin'
                ? (Kd(),
                  (Qn = t),
                  (lu = a),
                  Qn.attachEvent('onpropertychange', Vr))
                : l === 'focusout' && Kd();
        }
        function Eh(l) {
            if (l === 'selectionchange' || l === 'keyup' || l === 'keydown')
                return tc(lu);
        }
        function zh(l, t) {
            if (l === 'click') return tc(t);
        }
        function Oh(l, t) {
            if (l === 'input' || l === 'change') return tc(t);
        }
        function _h(l, t) {
            return (
                (l === t && (l !== 0 || 1 / l === 1 / t)) ||
                (l !== l && t !== t)
            );
        }
        var lt = typeof Object.is == 'function' ? Object.is : _h;
        function tu(l, t) {
            if (lt(l, t)) return !0;
            if (
                typeof l != 'object' ||
                l === null ||
                typeof t != 'object' ||
                t === null
            )
                return !1;
            var a = Object.keys(l),
                e = Object.keys(t);
            if (a.length !== e.length) return !1;
            for (e = 0; e < a.length; e++) {
                var n = a[e];
                if (!Cf.call(t, n) || !lt(l[n], t[n])) return !1;
            }
            return !0;
        }
        function Hf(l) {
            if (
                ((l = l || (typeof document < 'u' ? document : void 0)),
                typeof l > 'u')
            )
                return null;
            try {
                return l.activeElement || l.body;
            } catch {
                return l.body;
            }
        }
        function Jd(l) {
            for (; l && l.firstChild; ) l = l.firstChild;
            return l;
        }
        function kd(l, t) {
            var a = Jd(l);
            l = 0;
            for (var e; a; ) {
                if (a.nodeType === 3) {
                    if (((e = l + a.textContent.length), l <= t && e >= t))
                        return { node: a, offset: t - l };
                    l = e;
                }
                l: {
                    for (; a; ) {
                        if (a.nextSibling) {
                            a = a.nextSibling;
                            break l;
                        }
                        a = a.parentNode;
                    }
                    a = void 0;
                }
                a = Jd(a);
            }
        }
        function Zr(l, t) {
            return l && t
                ? l === t
                    ? !0
                    : l && l.nodeType === 3
                      ? !1
                      : t && t.nodeType === 3
                        ? Zr(l, t.parentNode)
                        : 'contains' in l
                          ? l.contains(t)
                          : l.compareDocumentPosition
                            ? !!(l.compareDocumentPosition(t) & 16)
                            : !1
                : !1;
        }
        function Lr(l) {
            l =
                l != null &&
                l.ownerDocument != null &&
                l.ownerDocument.defaultView != null
                    ? l.ownerDocument.defaultView
                    : window;
            for (var t = Hf(l.document); t instanceof l.HTMLIFrameElement; ) {
                try {
                    var a = typeof t.contentWindow.location.href == 'string';
                } catch {
                    a = !1;
                }
                if (a) l = t.contentWindow;
                else break;
                t = Hf(l.document);
            }
            return t;
        }
        function Qo(l) {
            var t = l && l.nodeName && l.nodeName.toLowerCase();
            return (
                t &&
                ((t === 'input' &&
                    (l.type === 'text' ||
                        l.type === 'search' ||
                        l.type === 'tel' ||
                        l.type === 'url' ||
                        l.type === 'password')) ||
                    t === 'textarea' ||
                    l.contentEditable === 'true')
            );
        }
        var Ah =
                It && 'documentMode' in document && 11 >= document.documentMode,
            He = null,
            Bf = null,
            Xn = null,
            Yf = !1;
        function Fd(l, t, a) {
            var e =
                a.window === a
                    ? a.document
                    : a.nodeType === 9
                      ? a
                      : a.ownerDocument;
            Yf ||
                He == null ||
                He !== Hf(e) ||
                ((e = He),
                'selectionStart' in e && Qo(e)
                    ? (e = { start: e.selectionStart, end: e.selectionEnd })
                    : ((e = (
                          (e.ownerDocument && e.ownerDocument.defaultView) ||
                          window
                      ).getSelection()),
                      (e = {
                          anchorNode: e.anchorNode,
                          anchorOffset: e.anchorOffset,
                          focusNode: e.focusNode,
                          focusOffset: e.focusOffset,
                      })),
                (Xn && tu(Xn, e)) ||
                    ((Xn = e),
                    (e = ki(Bf, 'onSelect')),
                    0 < e.length &&
                        ((t = new Pi('onSelect', 'select', null, t, a)),
                        l.push({ event: t, listeners: e }),
                        (t.target = He))));
        }
        function Va(l, t) {
            var a = {};
            return (
                (a[l.toLowerCase()] = t.toLowerCase()),
                (a['Webkit' + l] = 'webkit' + t),
                (a['Moz' + l] = 'moz' + t),
                a
            );
        }
        var Be = {
                animationend: Va('Animation', 'AnimationEnd'),
                animationiteration: Va('Animation', 'AnimationIteration'),
                animationstart: Va('Animation', 'AnimationStart'),
                transitionrun: Va('Transition', 'TransitionRun'),
                transitionstart: Va('Transition', 'TransitionStart'),
                transitioncancel: Va('Transition', 'TransitionCancel'),
                transitionend: Va('Transition', 'TransitionEnd'),
            },
            Wc = {},
            wr = {};
        It &&
            ((wr = document.createElement('div').style),
            'AnimationEvent' in window ||
                (delete Be.animationend.animation,
                delete Be.animationiteration.animation,
                delete Be.animationstart.animation),
            'TransitionEvent' in window || delete Be.transitionend.transition);
        function se(l) {
            if (Wc[l]) return Wc[l];
            if (!Be[l]) return l;
            var t = Be[l],
                a;
            for (a in t)
                if (t.hasOwnProperty(a) && a in wr) return (Wc[l] = t[a]);
            return l;
        }
        var Kr = se('animationend'),
            Jr = se('animationiteration'),
            kr = se('animationstart'),
            Ch = se('transitionrun'),
            Mh = se('transitionstart'),
            Dh = se('transitioncancel'),
            Fr = se('transitionend'),
            $r = new Map(),
            qf =
                'abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel'.split(
                    ' ',
                );
        qf.push('scrollEnd');
        function Et(l, t) {
            ($r.set(l, t), oe(t, [l]));
        }
        var Uh = 0;
        function Pt(l, t) {
            if (l.name != null && l.name !== 'auto') return l.name;
            if (t.autoName !== null) return t.autoName;
            l = Tt.identifierPrefix;
            var a = Uh++;
            return (
                (l = '_' + l + 't_' + a.toString(32) + '_'),
                (t.autoName = l)
            );
        }
        function $d(l) {
            if (l == null || typeof l == 'string') return l;
            var t = null,
                a = Fe;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = l[a[e]];
                    if (n != null) {
                        if (n === 'none') return 'none';
                        t = t == null ? n : t + (' ' + n);
                    }
                }
            return t ?? l.default;
        }
        function ua(l, t) {
            return (
                (l = $d(l)),
                (t = $d(t)),
                t == null ? (l === 'auto' ? null : l) : t === 'auto' ? null : t
            );
        }
        var Ai =
                typeof reportError == 'function'
                    ? reportError
                    : function (l) {
                          if (
                              typeof window == 'object' &&
                              typeof window.ErrorEvent == 'function'
                          ) {
                              var t = new window.ErrorEvent('error', {
                                  bubbles: !0,
                                  cancelable: !0,
                                  message:
                                      typeof l == 'object' &&
                                      l !== null &&
                                      typeof l.message == 'string'
                                          ? String(l.message)
                                          : String(l),
                                  error: l,
                              });
                              if (!window.dispatchEvent(t)) return;
                          } else if (
                              typeof process == 'object' &&
                              typeof process.emit == 'function'
                          ) {
                              process.emit('uncaughtException', l);
                              return;
                          }
                          console.error(l);
                      },
            ft = [],
            Ye = 0,
            Xo = 0;
        function ac() {
            for (var l = Ye, t = (Xo = Ye = 0); t < l; ) {
                var a = ft[t];
                ft[t++] = null;
                var e = ft[t];
                ft[t++] = null;
                var n = ft[t];
                ft[t++] = null;
                var u = ft[t];
                if (((ft[t++] = null), e !== null && n !== null)) {
                    var i = e.pending;
                    (i === null
                        ? (n.next = n)
                        : ((n.next = i.next), (i.next = n)),
                        (e.pending = n));
                }
                u !== 0 && Wr(a, n, u);
            }
        }
        function ec(l, t, a, e) {
            ((ft[Ye++] = l),
                (ft[Ye++] = t),
                (ft[Ye++] = a),
                (ft[Ye++] = e),
                (Xo |= e),
                (l.lanes |= e),
                (l = l.alternate),
                l !== null && (l.lanes |= e));
        }
        function Vo(l, t, a, e) {
            return (ec(l, t, a, e), Ci(l));
        }
        function de(l, t) {
            return (ec(l, null, null, t), Ci(l));
        }
        function Wr(l, t, a) {
            l.lanes |= a;
            var e = l.alternate;
            e !== null && (e.lanes |= a);
            for (var n = !1, u = l.return; u !== null; )
                ((u.childLanes |= a),
                    (e = u.alternate),
                    e !== null && (e.childLanes |= a),
                    u.tag === 22 &&
                        ((l = u.stateNode),
                        l === null || l._visibility & 1 || (n = !0)),
                    (l = u),
                    (u = u.return));
            return l.tag === 3
                ? ((u = l.stateNode),
                  n &&
                      t !== null &&
                      ((n = 31 - Il(a)),
                      (l = u.hiddenUpdates),
                      (e = l[n]),
                      e === null ? (l[n] = [t]) : e.push(t),
                      (t.lane = a | 536870912)),
                  u)
                : null;
        }
        function Ci(l) {
            if (50 < Wn) throw ((Wn = 0), (hi = null), Error(p(185)));
            for (var t = l.return; t !== null; ) ((l = t), (t = l.return));
            return l.tag === 3 ? l.stateNode : null;
        }
        var qe = {};
        function Rh(l, t, a, e) {
            ((this.tag = l),
                (this.key = a),
                (this.sibling =
                    this.child =
                    this.return =
                    this.stateNode =
                    this.type =
                    this.elementType =
                        null),
                (this.index = 0),
                (this.refCleanup = this.ref = null),
                (this.pendingProps = t),
                (this.dependencies =
                    this.memoizedState =
                    this.updateQueue =
                    this.memoizedProps =
                        null),
                (this.mode = e),
                (this.subtreeFlags = this.flags = 0),
                (this.deletions = null),
                (this.childLanes = this.lanes = 0),
                (this.alternate = null));
        }
        function Xl(l, t, a, e) {
            return new Rh(l, t, a, e);
        }
        function Zo(l) {
            return ((l = l.prototype), !(!l || !l.isReactComponent));
        }
        function $t(l, t) {
            var a = l.alternate;
            return (
                a === null
                    ? ((a = Xl(l.tag, t, l.key, l.mode)),
                      (a.elementType = l.elementType),
                      (a.type = l.type),
                      (a.stateNode = l.stateNode),
                      (a.alternate = l),
                      (l.alternate = a))
                    : ((a.pendingProps = t),
                      (a.type = l.type),
                      (a.flags = 0),
                      (a.subtreeFlags = 0),
                      (a.deletions = null)),
                (a.flags = l.flags & 1206910976),
                (a.childLanes = l.childLanes),
                (a.lanes = l.lanes),
                (a.child = l.child),
                (a.memoizedProps = l.memoizedProps),
                (a.memoizedState = l.memoizedState),
                (a.updateQueue = l.updateQueue),
                (t = l.dependencies),
                (a.dependencies =
                    t === null
                        ? null
                        : { lanes: t.lanes, firstContext: t.firstContext }),
                (a.sibling = l.sibling),
                (a.index = l.index),
                (a.ref = l.ref),
                (a.refCleanup = l.refCleanup),
                a
            );
        }
        function Ir(l, t) {
            l.flags &= 1206910978;
            var a = l.alternate;
            return (
                a === null
                    ? ((l.childLanes = 0),
                      (l.lanes = t),
                      (l.child = null),
                      (l.subtreeFlags = 0),
                      (l.memoizedProps = null),
                      (l.memoizedState = null),
                      (l.updateQueue = null),
                      (l.dependencies = null),
                      (l.stateNode = null))
                    : ((l.childLanes = a.childLanes),
                      (l.lanes = a.lanes),
                      (l.child = a.child),
                      (l.subtreeFlags = 0),
                      (l.deletions = null),
                      (l.memoizedProps = a.memoizedProps),
                      (l.memoizedState = a.memoizedState),
                      (l.updateQueue = a.updateQueue),
                      (l.type = a.type),
                      (t = a.dependencies),
                      (l.dependencies =
                          t === null
                              ? null
                              : {
                                    lanes: t.lanes,
                                    firstContext: t.firstContext,
                                })),
                l
            );
        }
        function ci(l, t, a, e, n, u) {
            var i = 0;
            if (((e = l), typeof e == 'function')) Zo(e) && (i = 1);
            else if (typeof e == 'string')
                i = nb(l, a, Gt.current)
                    ? 26
                    : l === 'html' || l === 'head' || l === 'body'
                      ? 27
                      : 5;
            else
                l: switch (e) {
                    case Ef:
                        return (
                            (l = Xl(31, a, t, n)),
                            (l.elementType = Ef),
                            (l.lanes = u),
                            l
                        );
                    case Me:
                        return $a(a.children, n, u, t);
                    case yr:
                        ((i = 8), (n |= 24));
                        break;
                    case pf:
                        return (
                            (l = Xl(12, a, t, n | 2)),
                            (l.elementType = pf),
                            (l.lanes = u),
                            l
                        );
                    case Nf:
                        return (
                            (l = Xl(13, a, t, n)),
                            (l.elementType = Nf),
                            (l.lanes = u),
                            l
                        );
                    case Tf:
                        return (
                            (l = Xl(19, a, t, n)),
                            (l.elementType = Tf),
                            (l.lanes = u),
                            l
                        );
                    case S1:
                    case zf:
                        return (
                            (l = n | 32),
                            (l = Xl(30, a, t, l)),
                            (l.elementType = zf),
                            (l.lanes = u),
                            (l.stateNode = {
                                autoName: null,
                                paired: null,
                                clones: null,
                                ref: null,
                            }),
                            l
                        );
                    default:
                        if (typeof e == 'object' && e !== null)
                            switch (e.$$typeof) {
                                case Bt:
                                    i = 10;
                                    break l;
                                case hr:
                                    i = 9;
                                    break l;
                                case Do:
                                    i = 11;
                                    break l;
                                case Uo:
                                    i = 14;
                                    break l;
                                case ma:
                                    ((i = 16), (e = null));
                                    break l;
                            }
                        ((i = 29),
                            (a = Error(
                                p(130, l === null ? 'null' : typeof l, ''),
                            )),
                            (e = null));
                }
            return (
                (t = Xl(i, a, t, n)),
                (t.elementType = l),
                (t.type = e),
                (t.lanes = u),
                t
            );
        }
        function $a(l, t, a, e) {
            return ((l = Xl(7, l, e, t)), (l.lanes = a), l);
        }
        function Ic(l, t, a) {
            return ((l = Xl(6, l, null, t)), (l.lanes = a), l);
        }
        function Pr(l) {
            var t = Xl(18, null, null, 0);
            return ((t.stateNode = l), t);
        }
        function Pc(l, t, a) {
            return (
                (t = Xl(4, l.children !== null ? l.children : [], l.key, t)),
                (t.lanes = a),
                (t.stateNode = {
                    containerInfo: l.containerInfo,
                    pendingChildren: null,
                    implementation: l.implementation,
                }),
                t
            );
        }
        var Wd = new WeakMap();
        function mt(l, t) {
            if (typeof l == 'object' && l !== null) {
                var a = Wd.get(l);
                return a !== void 0
                    ? a
                    : ((t = { value: l, source: t, stack: Md(t) }),
                      Wd.set(l, t),
                      t);
            }
            return { value: l, source: t, stack: Md(t) };
        }
        var xe = [],
            Ge = 0,
            Mi = null,
            au = 0,
            ot = [],
            st = 0,
            Ua = null,
            qt = 1,
            xt = '';
        function kt(l, t) {
            ((xe[Ge++] = au), (xe[Ge++] = Mi), (Mi = l), (au = t));
        }
        function l0(l, t, a) {
            ((ot[st++] = qt), (ot[st++] = xt), (ot[st++] = Ua), (Ua = l));
            var e = qt;
            l = xt;
            var n = 32 - Il(e) - 1;
            ((e &= ~(1 << n)), (a += 1));
            var u = 32 - Il(t) + n;
            if (30 < u) {
                var i = n - (n % 5);
                ((u = (e & ((1 << i) - 1)).toString(32)),
                    (e >>= i),
                    (n -= i),
                    (qt = (1 << (32 - Il(t) + n)) | (a << n) | e),
                    (xt = u + l));
            } else ((qt = (1 << u) | (a << n) | e), (xt = l));
        }
        function nc(l) {
            l.return !== null && (kt(l, 1), l0(l, 1, 0));
        }
        function Lo(l) {
            for (; l === Mi; )
                ((Mi = xe[--Ge]),
                    (xe[Ge] = null),
                    (au = xe[--Ge]),
                    (xe[Ge] = null));
            for (; l === Ua; )
                ((Ua = ot[--st]),
                    (ot[st] = null),
                    (xt = ot[--st]),
                    (ot[st] = null),
                    (qt = ot[--st]),
                    (ot[st] = null));
        }
        function t0(l, t) {
            ((ot[st++] = qt),
                (ot[st++] = xt),
                (ot[st++] = Ua),
                (qt = t.id),
                (xt = t.overflow),
                (Ua = l));
        }
        var Nl = null,
            tl = null,
            q = !1,
            Ta = null,
            rt = !1,
            xf = Error(p(519));
        function Ra(l) {
            var t = Error(
                p(
                    418,
                    1 < arguments.length &&
                        arguments[1] !== void 0 &&
                        arguments[1]
                        ? 'text'
                        : 'HTML',
                    '',
                ),
            );
            throw (eu(mt(t, l)), xf);
        }
        function Id(l) {
            var t = l.stateNode,
                a = l.type,
                e = l.memoizedProps;
            switch (((t[zl] = l), (t[Ll] = e), a)) {
                case 'dialog':
                    (G('cancel', t), G('close', t));
                    break;
                case 'iframe':
                case 'object':
                case 'embed':
                    G('load', t);
                    break;
                case 'video':
                case 'audio':
                    for (a = 0; a < cu.length; a++) G(cu[a], t);
                    break;
                case 'source':
                    G('error', t);
                    break;
                case 'img':
                case 'image':
                case 'link':
                    (G('error', t), G('load', t));
                    break;
                case 'details':
                    G('toggle', t);
                    break;
                case 'input':
                    (G('invalid', t),
                        Ur(
                            t,
                            e.value,
                            e.defaultValue,
                            e.checked,
                            e.defaultChecked,
                            e.type,
                            e.name,
                            !0,
                        ));
                    break;
                case 'select':
                    G('invalid', t);
                    break;
                case 'textarea':
                    (G('invalid', t),
                        Hr(t, e.value, e.defaultValue, e.children));
            }
            ((a = e.children),
                (typeof a != 'string' &&
                    typeof a != 'number' &&
                    typeof a != 'bigint') ||
                t.textContent === '' + a ||
                e.suppressHydrationWarning === !0 ||
                xv(t.textContent, a)
                    ? (e.popover != null &&
                          (G('beforetoggle', t), G('toggle', t)),
                      e.onScroll != null && G('scroll', t),
                      e.onScrollEnd != null && G('scrollend', t),
                      e.onClick != null && (t.onclick = Yt),
                      (t = !0))
                    : (t = !1),
                t || Ra(l, !0));
        }
        function Di(l) {
            for (Nl = l.return; Nl; )
                switch (Nl.tag) {
                    case 5:
                    case 31:
                    case 13:
                        rt = !1;
                        return;
                    case 27:
                    case 3:
                        rt = !0;
                        return;
                    default:
                        Nl = Nl.return;
                }
        }
        function Ee(l) {
            if (l !== Nl) return !1;
            if (!q) return (Di(l), (q = !0), !1);
            var t = l.tag,
                a;
            if (
                ((a = t !== 3 && t !== 27) &&
                    ((a = t === 5) &&
                        ((a = l.type),
                        (a =
                            !(a !== 'form' && a !== 'button') ||
                            To(l.type, l.memoizedProps))),
                    (a = !a)),
                a && tl && Ra(l),
                Di(l),
                t === 13)
            ) {
                if (
                    ((l = l.memoizedState),
                    (l = l !== null ? l.dehydrated : null),
                    !l)
                )
                    throw Error(p(317));
                tl = km(l);
            } else if (t === 31) {
                if (
                    ((l = l.memoizedState),
                    (l = l !== null ? l.dehydrated : null),
                    !l)
                )
                    throw Error(p(317));
                tl = km(l);
            } else
                t === 27
                    ? ((t = tl),
                      xa(l.type) ? ((l = _o), (_o = null), (tl = l)) : (tl = t))
                    : (tl = Nl ? vt(l.stateNode.nextSibling) : null);
            return !0;
        }
        function le() {
            ((tl = Nl = null), (q = !1));
        }
        function lf() {
            var l = Ta;
            return (
                l !== null &&
                    (jl === null ? (jl = l) : jl.push.apply(jl, l),
                    (Ta = null)),
                l
            );
        }
        function eu(l) {
            Ta === null ? (Ta = [l]) : Ta.push(l);
        }
        var Gf = Xt(null),
            me = null,
            Ft = null;
        function ga(l, t, a) {
            (al(Gf, t._currentValue), (t._currentValue = a));
        }
        function Wt(l) {
            ((l._currentValue = Gf.current), _l(Gf));
        }
        function fi(l, t, a) {
            for (; l !== null; ) {
                var e = l.alternate;
                if (
                    ((l.childLanes & t) !== t
                        ? ((l.childLanes |= t),
                          e !== null && (e.childLanes |= t))
                        : e !== null &&
                          (e.childLanes & t) !== t &&
                          (e.childLanes |= t),
                    l === a)
                )
                    break;
                l = l.return;
            }
        }
        function jf(l, t, a, e) {
            var n = l.child;
            for (n !== null && (n.return = l); n !== null; ) {
                var u = n.dependencies;
                if (u !== null) {
                    var i = n.child;
                    u = u.firstContext;
                    l: for (; u !== null; ) {
                        var f = u;
                        u = n;
                        for (var o = 0; o < t.length; o++)
                            if (f.context === t[o]) {
                                ((u.lanes |= a),
                                    (f = u.alternate),
                                    f !== null && (f.lanes |= a),
                                    fi(u.return, a, l),
                                    e || (i = null));
                                break l;
                            }
                        u = f.next;
                    }
                } else if (n.tag === 18) {
                    if (((i = n.return), i === null)) throw Error(p(341));
                    ((i.lanes |= a),
                        (u = i.alternate),
                        u !== null && (u.lanes |= a),
                        fi(i, a, l),
                        (i = null));
                } else
                    n.tag === 13 &&
                    n.memoizedState !== null &&
                    n.memoizedState.dehydrated === null
                        ? ((n.lanes |= a),
                          (i = n.alternate),
                          i !== null && (i.lanes |= a),
                          fi(n.return, a, l),
                          (i = n.child),
                          (i = i !== null ? i.sibling : null))
                        : (i = n.child);
                if (i !== null) i.return = n;
                else
                    for (i = n; i !== null; ) {
                        if (i === l) {
                            i = null;
                            break;
                        }
                        if (((n = i.sibling), n !== null)) {
                            ((n.return = i.return), (i = n));
                            break;
                        }
                        i = i.return;
                    }
                n = i;
            }
        }
        function te(l, t, a, e) {
            l = null;
            for (var n = t, u = !1; n !== null; ) {
                if (!u) {
                    if ((n.flags & 524288) !== 0) u = !0;
                    else if ((n.flags & 262144) !== 0) break;
                }
                if (n.tag === 10) {
                    var i = n.alternate;
                    if (i === null) throw Error(p(387));
                    if (((i = i.memoizedProps), i !== null)) {
                        var f = n.type;
                        lt(n.pendingProps.value, i.value) ||
                            (l !== null ? l.push(f) : (l = [f]));
                    }
                } else if (n === Ti.current) {
                    if (((i = n.alternate), i === null)) throw Error(p(387));
                    i.memoizedState.memoizedState !==
                        n.memoizedState.memoizedState &&
                        (l !== null ? l.push(cn) : (l = [cn]));
                }
                n = n.return;
            }
            return (
                l !== null && jf(t, l, a, e),
                (t.flags |= 262144),
                l !== null
            );
        }
        function Ui(l) {
            for (l = l.firstContext; l !== null; ) {
                if (!lt(l.context._currentValue, l.memoizedValue)) return !0;
                l = l.next;
            }
            return !1;
        }
        function ae(l) {
            ((me = l),
                (Ft = null),
                (l = l.dependencies),
                l !== null && (l.firstContext = null));
        }
        function Ol(l) {
            return a0(me, l);
        }
        function Lu(l, t) {
            return (me === null && ae(l), a0(l, t));
        }
        function a0(l, t) {
            var a = t._currentValue;
            if (
                ((t = { context: t, memoizedValue: a, next: null }),
                Ft === null)
            ) {
                if (l === null) throw Error(p(308));
                ((Ft = t),
                    (l.dependencies = { lanes: 0, firstContext: t }),
                    (l.flags |= 524288));
            } else Ft = Ft.next = t;
            return a;
        }
        var Hh =
                typeof AbortController < 'u'
                    ? AbortController
                    : function () {
                          var l = [],
                              t = (this.signal = {
                                  aborted: !1,
                                  addEventListener: function (a, e) {
                                      l.push(e);
                                  },
                              });
                          this.abort = function () {
                              ((t.aborted = !0),
                                  l.forEach(function (a) {
                                      return a();
                                  }));
                          };
                      },
            Bh = gl.unstable_scheduleCallback,
            Yh = gl.unstable_NormalPriority,
            ml = {
                $$typeof: Bt,
                Consumer: null,
                Provider: null,
                _currentValue: null,
                _currentValue2: null,
                _threadCount: 0,
            };
        function wo() {
            return { controller: new Hh(), data: new Map(), refCount: 0 };
        }
        function pu(l) {
            (l.refCount--,
                l.refCount === 0 &&
                    Bh(Yh, function () {
                        l.controller.abort();
                    }));
        }
        function Pd(l, t) {
            if ((l.pendingLanes & 4194048) !== 0) {
                var a = l.transitionTypes;
                for (
                    a === null && (a = l.transitionTypes = []), l = 0;
                    l < t.length;
                    l++
                ) {
                    var e = t[l];
                    a.indexOf(e) === -1 && a.push(e);
                }
            }
        }
        var xn = null;
        function qh(l) {
            var t = l.transitionTypes;
            return ((l.transitionTypes = null), t);
        }
        var Vn = null,
            Qf = 0,
            ee = 0,
            Ze = null;
        function xh(l, t) {
            if (Vn === null) {
                var a = (Vn = []);
                ((Qf = 0),
                    (ee = Ss()),
                    (Ze = {
                        status: 'pending',
                        value: void 0,
                        then: function (e) {
                            a.push(e);
                        },
                    }));
            }
            return (Qf++, t.then(lm, lm), t);
        }
        function lm() {
            if (--Qf === 0 && ((xn = null), Vn !== null)) {
                Ze !== null && (Ze.status = 'fulfilled');
                var l = Vn;
                ((Vn = null), (ee = 0), (Ze = null));
                for (var t = 0; t < l.length; t++) (0, l[t])();
            }
        }
        function Gh(l, t) {
            var a = [],
                e = {
                    status: 'pending',
                    value: null,
                    reason: null,
                    then: function (n) {
                        a.push(n);
                    },
                };
            return (
                l.then(
                    function () {
                        ((e.status = 'fulfilled'), (e.value = t));
                        for (var n = 0; n < a.length; n++) (0, a[n])(t);
                    },
                    function (n) {
                        for (
                            e.status = 'rejected', e.reason = n, n = 0;
                            n < a.length;
                            n++
                        )
                            (0, a[n])(void 0);
                    },
                ),
                e
            );
        }
        var tm = D.S;
        D.S = function (l, t) {
            if (
                ((pv = $l()),
                typeof t == 'object' &&
                    t !== null &&
                    typeof t.then == 'function' &&
                    xh(l, t),
                xn !== null)
            )
                for (var a = en; a !== null; ) (Pd(a, xn), (a = a.next));
            if (((a = l.types), a !== null)) {
                for (var e = en; e !== null; ) (Pd(e, a), (e = e.next));
                if (ee !== 0) {
                    ((e = xn), e === null && (e = xn = []));
                    for (var n = 0; n < a.length; n++) {
                        var u = a[n];
                        e.indexOf(u) === -1 && e.push(u);
                    }
                }
            }
            tm !== null && tm(l, t);
        };
        var Wa = Xt(null);
        function Ko() {
            var l = Wa.current;
            return l !== null ? l : W.pooledCache;
        }
        function oi(l, t) {
            t === null ? al(Wa, Wa.current) : al(Wa, t.pool);
        }
        function e0() {
            var l = Ko();
            return l === null ? null : { parent: ml._currentValue, pool: l };
        }
        var mn = Error(p(460)),
            Jo = Error(p(474)),
            uc = Error(p(542)),
            Ri = { then: function () {} };
        function am(l) {
            return ((l = l.status), l === 'fulfilled' || l === 'rejected');
        }
        function n0(l, t, a) {
            switch (
                ((a = l[a]),
                a === void 0 ? l.push(t) : a !== t && (t.then(Yt, Yt), (t = a)),
                t.status)
            ) {
                case 'fulfilled':
                    return t.value;
                case 'rejected':
                    throw (
                        (l = t.reason),
                        nm(l),
                        l === void 0 && !('reason' in t) ? Error(p(600)) : l
                    );
                default:
                    if (typeof t.status == 'string') t.then(Yt, Yt);
                    else {
                        if (
                            ((l = W), l !== null && 100 < l.shellSuspendCounter)
                        )
                            throw Error(p(482));
                        ((l = t),
                            (l.status = 'pending'),
                            l.then(
                                function (e) {
                                    if (t.status === 'pending') {
                                        var n = t;
                                        ((n.status = 'fulfilled'),
                                            (n.value = e));
                                    }
                                },
                                function (e) {
                                    if (t.status === 'pending') {
                                        var n = t;
                                        ((n.status = 'rejected'),
                                            (n.reason = e));
                                    }
                                },
                            ));
                    }
                    switch (t.status) {
                        case 'fulfilled':
                            return t.value;
                        case 'rejected':
                            throw ((l = t.reason), nm(l), l);
                    }
                    throw ((Ia = t), mn);
            }
        }
        function wa(l) {
            try {
                var t = l._init;
                return t(l._payload);
            } catch (a) {
                throw a !== null &&
                    typeof a == 'object' &&
                    typeof a.then == 'function'
                    ? ((Ia = a), mn)
                    : a;
            }
        }
        var Ia = null;
        function em() {
            if (Ia === null) throw Error(p(459));
            var l = Ia;
            return ((Ia = null), l);
        }
        function nm(l) {
            if (l === mn || l === uc) throw Error(p(483));
        }
        var Le = null,
            nu = 0;
        function wu(l) {
            var t = nu;
            return ((nu += 1), Le === null && (Le = []), n0(Le, l, t));
        }
        function oa(l, t) {
            ((t = t.props.ref), (l.ref = t !== void 0 ? t : null));
        }
        function Ku(l, t) {
            throw t.$$typeof === b1
                ? Error(p(525))
                : ((l = Object.prototype.toString.call(t)),
                  Error(
                      p(
                          31,
                          l === '[object Object]'
                              ? 'object with keys {' +
                                    Object.keys(t).join(', ') +
                                    '}'
                              : l,
                      ),
                  ));
        }
        function u0(l) {
            function t(r, s) {
                if (l) {
                    var v = r.deletions;
                    v === null
                        ? ((r.deletions = [s]), (r.flags |= 16))
                        : v.push(s);
                }
            }
            function a(r, s) {
                if (!l) return null;
                for (; s !== null; ) (t(r, s), (s = s.sibling));
                return null;
            }
            function e(r) {
                for (var s = new Map(); r !== null; )
                    (r.key === null ? s.set(r.index, r) : s.set(r.key, r),
                        (r = r.sibling));
                return s;
            }
            function n(r, s) {
                return ((r = $t(r, s)), (r.index = 0), (r.sibling = null), r);
            }
            function u(r, s, v) {
                return (
                    (r.index = v),
                    l
                        ? ((v = r.alternate),
                          v !== null
                              ? ((v = v.index), v < s ? ((r.flags |= 2), s) : v)
                              : ((r.flags |= 134217730), s))
                        : ((r.flags |= 1048576), s)
                );
            }
            function i(r) {
                return (l && r.alternate === null && (r.flags |= 134217730), r);
            }
            function f(r, s, v, b) {
                return s === null || s.tag !== 6
                    ? ((s = Ic(v, r.mode, b)), (s.return = r), s)
                    : ((s = n(s, v)), (s.return = r), s);
            }
            function o(r, s, v, b) {
                var E = v.type;
                return E === Me
                    ? ((r = g(r, s, v.props.children, b, v.key)), oa(r, v), r)
                    : s !== null &&
                        (s.elementType === E ||
                            (typeof E == 'object' &&
                                E !== null &&
                                E.$$typeof === ma &&
                                wa(E) === s.type))
                      ? ((s = n(s, v.props)), oa(s, v), (s.return = r), s)
                      : ((s = ci(v.type, v.key, v.props, null, r.mode, b)),
                        oa(s, v),
                        (s.return = r),
                        s);
            }
            function m(r, s, v, b) {
                return s === null ||
                    s.tag !== 4 ||
                    s.stateNode.containerInfo !== v.containerInfo ||
                    s.stateNode.implementation !== v.implementation
                    ? ((s = Pc(v, r.mode, b)), (s.return = r), s)
                    : ((s = n(s, v.children || [])), (s.return = r), s);
            }
            function g(r, s, v, b, E) {
                return s === null || s.tag !== 7
                    ? ((s = $a(v, r.mode, b, E)), (s.return = r), s)
                    : ((s = n(s, v)), (s.return = r), s);
            }
            function S(r, s, v) {
                if (
                    (typeof s == 'string' && s !== '') ||
                    typeof s == 'number' ||
                    typeof s == 'bigint'
                )
                    return ((s = Ic('' + s, r.mode, v)), (s.return = r), s);
                if (typeof s == 'object' && s !== null) {
                    switch (s.$$typeof) {
                        case qu:
                            return (
                                (v = ci(
                                    s.type,
                                    s.key,
                                    s.props,
                                    null,
                                    r.mode,
                                    v,
                                )),
                                oa(v, s),
                                (v.return = r),
                                v
                            );
                        case Bn:
                            return ((s = Pc(s, r.mode, v)), (s.return = r), s);
                        case ma:
                            return ((s = wa(s)), S(r, s, v));
                    }
                    if (Yn(s) || Cn(s))
                        return (
                            (s = $a(s, r.mode, v, null)),
                            (s.return = r),
                            s
                        );
                    if (typeof s.then == 'function') return S(r, wu(s), v);
                    if (s.$$typeof === Bt) return S(r, Lu(r, s), v);
                    Ku(r, s);
                }
                return null;
            }
            function d(r, s, v, b) {
                var E = s !== null ? s.key : null;
                if (
                    (typeof v == 'string' && v !== '') ||
                    typeof v == 'number' ||
                    typeof v == 'bigint'
                )
                    return E !== null ? null : f(r, s, '' + v, b);
                if (typeof v == 'object' && v !== null) {
                    switch (v.$$typeof) {
                        case qu:
                            return v.key === E ? o(r, s, v, b) : null;
                        case Bn:
                            return v.key === E ? m(r, s, v, b) : null;
                        case ma:
                            return ((v = wa(v)), d(r, s, v, b));
                    }
                    if (Yn(v) || Cn(v))
                        return E !== null ? null : g(r, s, v, b, null);
                    if (typeof v.then == 'function') return d(r, s, wu(v), b);
                    if (v.$$typeof === Bt) return d(r, s, Lu(r, v), b);
                    Ku(r, v);
                }
                return null;
            }
            function h(r, s, v, b, E) {
                if (
                    (typeof b == 'string' && b !== '') ||
                    typeof b == 'number' ||
                    typeof b == 'bigint'
                )
                    return ((r = r.get(v) || null), f(s, r, '' + b, E));
                if (typeof b == 'object' && b !== null) {
                    switch (b.$$typeof) {
                        case qu:
                            return (
                                (r = r.get(b.key === null ? v : b.key) || null),
                                o(s, r, b, E)
                            );
                        case Bn:
                            return (
                                (r = r.get(b.key === null ? v : b.key) || null),
                                m(s, r, b, E)
                            );
                        case ma:
                            return ((b = wa(b)), h(r, s, v, b, E));
                    }
                    if (Yn(b) || Cn(b))
                        return ((r = r.get(v) || null), g(s, r, b, E, null));
                    if (typeof b.then == 'function')
                        return h(r, s, v, wu(b), E);
                    if (b.$$typeof === Bt) return h(r, s, v, Lu(s, b), E);
                    Ku(s, b);
                }
                return null;
            }
            function T(r, s, v, b) {
                for (
                    var E = null, B = null, A = s, M = (s = 0), ul = null;
                    A !== null && M < v.length;
                    M++
                ) {
                    A.index > M ? ((ul = A), (A = null)) : (ul = A.sibling);
                    var x = d(r, A, v[M], b);
                    if (x === null) {
                        A === null && (A = ul);
                        break;
                    }
                    (l && A && x.alternate === null && t(r, A),
                        (s = u(x, s, M)),
                        B === null ? (E = x) : (B.sibling = x),
                        (B = x),
                        (A = ul));
                }
                if (M === v.length) return (a(r, A), q && kt(r, M), E);
                if (A === null) {
                    for (; M < v.length; M++)
                        ((A = S(r, v[M], b)),
                            A !== null &&
                                ((s = u(A, s, M)),
                                B === null ? (E = A) : (B.sibling = A),
                                (B = A)));
                    return (q && kt(r, M), E);
                }
                for (A = e(A); M < v.length; M++)
                    ((ul = h(A, r, M, v[M], b)),
                        ul !== null &&
                            (l &&
                                ((x = ul.alternate),
                                x !== null &&
                                    A.delete(x.key === null ? M : x.key)),
                            (s = u(ul, s, M)),
                            B === null ? (E = ul) : (B.sibling = ul),
                            (B = ul)));
                return (
                    l &&
                        A.forEach(function (Tl) {
                            return t(r, Tl);
                        }),
                    q && kt(r, M),
                    E
                );
            }
            function O(r, s, v, b) {
                if (v == null) throw Error(p(151));
                for (
                    var E = null,
                        B = null,
                        A = s,
                        M = (s = 0),
                        ul = null,
                        x = v.next();
                    A !== null && !x.done;
                    M++, x = v.next()
                ) {
                    A.index > M ? ((ul = A), (A = null)) : (ul = A.sibling);
                    var Tl = d(r, A, x.value, b);
                    if (Tl === null) {
                        A === null && (A = ul);
                        break;
                    }
                    (l && A && Tl.alternate === null && t(r, A),
                        (s = u(Tl, s, M)),
                        B === null ? (E = Tl) : (B.sibling = Tl),
                        (B = Tl),
                        (A = ul));
                }
                if (x.done) return (a(r, A), q && kt(r, M), E);
                if (A === null) {
                    for (; !x.done; M++, x = v.next())
                        ((x = S(r, x.value, b)),
                            x !== null &&
                                ((s = u(x, s, M)),
                                B === null ? (E = x) : (B.sibling = x),
                                (B = x)));
                    return (q && kt(r, M), E);
                }
                for (A = e(A); !x.done; M++, x = v.next())
                    ((x = h(A, r, M, x.value, b)),
                        x !== null &&
                            (l &&
                                ((ul = x.alternate),
                                ul !== null &&
                                    A.delete(ul.key === null ? M : ul.key)),
                            (s = u(x, s, M)),
                            B === null ? (E = x) : (B.sibling = x),
                            (B = x)));
                return (
                    l &&
                        A.forEach(function (gt) {
                            return t(r, gt);
                        }),
                    q && kt(r, M),
                    E
                );
            }
            function U(r, s, v, b) {
                if (
                    (typeof v == 'object' &&
                        v !== null &&
                        v.type === Me &&
                        v.key === null &&
                        v.props.ref === void 0 &&
                        (v = v.props.children),
                    typeof v == 'object' && v !== null)
                ) {
                    switch (v.$$typeof) {
                        case qu:
                            l: {
                                for (var E = v.key; s !== null; ) {
                                    if (s.key === E) {
                                        if (((E = v.type), E === Me)) {
                                            if (s.tag === 7) {
                                                (a(r, s.sibling),
                                                    (b = n(
                                                        s,
                                                        v.props.children,
                                                    )),
                                                    oa(b, v),
                                                    (b.return = r),
                                                    (r = b));
                                                break l;
                                            }
                                        } else if (
                                            s.elementType === E ||
                                            (typeof E == 'object' &&
                                                E !== null &&
                                                E.$$typeof === ma &&
                                                wa(E) === s.type)
                                        ) {
                                            (a(r, s.sibling),
                                                (b = n(s, v.props)),
                                                oa(b, v),
                                                (b.return = r),
                                                (r = b));
                                            break l;
                                        }
                                        a(r, s);
                                        break;
                                    } else t(r, s);
                                    s = s.sibling;
                                }
                                v.type === Me
                                    ? ((b = $a(
                                          v.props.children,
                                          r.mode,
                                          b,
                                          v.key,
                                      )),
                                      oa(b, v),
                                      (b.return = r),
                                      (r = b))
                                    : ((b = ci(
                                          v.type,
                                          v.key,
                                          v.props,
                                          null,
                                          r.mode,
                                          b,
                                      )),
                                      oa(b, v),
                                      (b.return = r),
                                      (r = b));
                            }
                            return i(r);
                        case Bn:
                            l: {
                                for (E = v.key; s !== null; ) {
                                    if (s.key === E)
                                        if (
                                            s.tag === 4 &&
                                            s.stateNode.containerInfo ===
                                                v.containerInfo &&
                                            s.stateNode.implementation ===
                                                v.implementation
                                        ) {
                                            (a(r, s.sibling),
                                                (b = n(s, v.children || [])),
                                                (b.return = r),
                                                (r = b));
                                            break l;
                                        } else {
                                            a(r, s);
                                            break;
                                        }
                                    else t(r, s);
                                    s = s.sibling;
                                }
                                ((b = Pc(v, r.mode, b)),
                                    (b.return = r),
                                    (r = b));
                            }
                            return i(r);
                        case ma:
                            return ((v = wa(v)), U(r, s, v, b));
                    }
                    if (Yn(v)) return T(r, s, v, b);
                    if (Cn(v)) {
                        if (((E = Cn(v)), typeof E != 'function'))
                            throw Error(p(150));
                        return ((v = E.call(v)), O(r, s, v, b));
                    }
                    if (typeof v.then == 'function') return U(r, s, wu(v), b);
                    if (v.$$typeof === Bt) return U(r, s, Lu(r, v), b);
                    Ku(r, v);
                }
                return (typeof v == 'string' && v !== '') ||
                    typeof v == 'number' ||
                    typeof v == 'bigint'
                    ? ((v = '' + v),
                      s !== null && s.tag === 6
                          ? (a(r, s.sibling),
                            (b = n(s, v)),
                            (b.return = r),
                            (r = b))
                          : (a(r, s),
                            (b = Ic(v, r.mode, b)),
                            (b.return = r),
                            (r = b)),
                      i(r))
                    : a(r, s);
            }
            return function (r, s, v, b) {
                try {
                    nu = 0;
                    var E = U(r, s, v, b);
                    return ((Le = null), E);
                } catch (A) {
                    if (A === mn || A === uc) throw A;
                    var B = Xl(29, A, null, r.mode);
                    return ((B.lanes = b), (B.return = r), B);
                }
            };
        }
        var ne = u0(!0),
            i0 = u0(!1),
            ra = !1;
        function ko(l) {
            l.updateQueue = {
                baseState: l.memoizedState,
                firstBaseUpdate: null,
                lastBaseUpdate: null,
                shared: { pending: null, lanes: 0, hiddenCallbacks: null },
                callbacks: null,
            };
        }
        function Xf(l, t) {
            ((l = l.updateQueue),
                t.updateQueue === l &&
                    (t.updateQueue = {
                        baseState: l.baseState,
                        firstBaseUpdate: l.firstBaseUpdate,
                        lastBaseUpdate: l.lastBaseUpdate,
                        shared: l.shared,
                        callbacks: null,
                    }));
        }
        function Ea(l) {
            return {
                lane: l,
                tag: 0,
                payload: null,
                callback: null,
                next: null,
            };
        }
        function za(l, t, a) {
            var e = l.updateQueue;
            if (e === null) return null;
            if (((e = e.shared), (Z & 2) !== 0)) {
                var n = e.pending;
                return (
                    n === null
                        ? (t.next = t)
                        : ((t.next = n.next), (n.next = t)),
                    (e.pending = t),
                    (t = Ci(l)),
                    Wr(l, null, a),
                    t
                );
            }
            return (ec(l, e, t, a), Ci(l));
        }
        function Zn(l, t, a) {
            if (
                ((t = t.updateQueue),
                t !== null && ((t = t.shared), (a & 4194048) !== 0))
            ) {
                var e = t.lanes;
                ((e &= l.pendingLanes), (a |= e), (t.lanes = a), Er(l, a));
            }
        }
        function tf(l, t) {
            var a = l.updateQueue,
                e = l.alternate;
            if (e !== null && ((e = e.updateQueue), a === e)) {
                var n = null,
                    u = null;
                if (((a = a.firstBaseUpdate), a !== null)) {
                    do {
                        var i = {
                            lane: a.lane,
                            tag: a.tag,
                            payload: a.payload,
                            callback: null,
                            next: null,
                        };
                        (u === null ? (n = u = i) : (u = u.next = i),
                            (a = a.next));
                    } while (a !== null);
                    u === null ? (n = u = t) : (u = u.next = t);
                } else n = u = t;
                ((a = {
                    baseState: e.baseState,
                    firstBaseUpdate: n,
                    lastBaseUpdate: u,
                    shared: e.shared,
                    callbacks: e.callbacks,
                }),
                    (l.updateQueue = a));
                return;
            }
            ((l = a.lastBaseUpdate),
                l === null ? (a.firstBaseUpdate = t) : (l.next = t),
                (a.lastBaseUpdate = t));
        }
        var Vf = !1;
        function Ln() {
            if (Vf) {
                var l = Ze;
                if (l !== null) throw l;
            }
        }
        function wn(l, t, a, e) {
            Vf = !1;
            var n = l.updateQueue;
            ra = !1;
            var u = n.firstBaseUpdate,
                i = n.lastBaseUpdate,
                f = n.shared.pending;
            if (f !== null) {
                n.shared.pending = null;
                var o = f,
                    m = o.next;
                ((o.next = null), i === null ? (u = m) : (i.next = m), (i = o));
                var g = l.alternate;
                g !== null &&
                    ((g = g.updateQueue),
                    (f = g.lastBaseUpdate),
                    f !== i &&
                        (f === null ? (g.firstBaseUpdate = m) : (f.next = m),
                        (g.lastBaseUpdate = o)));
            }
            if (u !== null) {
                var S = n.baseState;
                ((i = 0), (g = m = o = null), (f = u));
                do {
                    var d = f.lane & -536870913,
                        h = d !== f.lane;
                    if (h ? (Q & d) === d : (e & d) === d) {
                        (d !== 0 && d === ee && (Vf = !0),
                            g !== null &&
                                (g = g.next =
                                    {
                                        lane: 0,
                                        tag: f.tag,
                                        payload: f.payload,
                                        callback: null,
                                        next: null,
                                    }));
                        l: {
                            var T = l,
                                O = f;
                            d = t;
                            var U = a;
                            switch (O.tag) {
                                case 1:
                                    if (
                                        ((T = O.payload),
                                        typeof T == 'function')
                                    ) {
                                        S = T.call(U, S, d);
                                        break l;
                                    }
                                    S = T;
                                    break l;
                                case 3:
                                    T.flags = (T.flags & -65537) | 128;
                                case 0:
                                    if (
                                        ((T = O.payload),
                                        (d =
                                            typeof T == 'function'
                                                ? T.call(U, S, d)
                                                : T),
                                        d == null)
                                    )
                                        break l;
                                    S = I({}, S, d);
                                    break l;
                                case 2:
                                    ra = !0;
                            }
                        }
                        ((d = f.callback),
                            d !== null &&
                                ((l.flags |= 64),
                                h && (l.flags |= 8192),
                                (h = n.callbacks),
                                h === null ? (n.callbacks = [d]) : h.push(d)));
                    } else
                        ((h = {
                            lane: d,
                            tag: f.tag,
                            payload: f.payload,
                            callback: f.callback,
                            next: null,
                        }),
                            g === null
                                ? ((m = g = h), (o = S))
                                : (g = g.next = h),
                            (i |= d));
                    if (((f = f.next), f === null)) {
                        if (((f = n.shared.pending), f === null)) break;
                        ((h = f),
                            (f = h.next),
                            (h.next = null),
                            (n.lastBaseUpdate = h),
                            (n.shared.pending = null));
                    }
                } while (!0);
                (g === null && (o = S),
                    (n.baseState = o),
                    (n.firstBaseUpdate = m),
                    (n.lastBaseUpdate = g),
                    u === null && (n.shared.lanes = 0),
                    (Ya |= i),
                    (l.lanes = i),
                    (l.memoizedState = S));
            }
        }
        function c0(l, t) {
            if (typeof l != 'function') throw Error(p(191, l));
            l.call(t);
        }
        function f0(l, t) {
            var a = l.callbacks;
            if (a !== null)
                for (l.callbacks = null, l = 0; l < a.length; l++) c0(a[l], t);
        }
        var Ha = Xt(null),
            Hi = Xt(0);
        function um(l, t) {
            ((l = ea), al(Hi, l), al(Ha, t), (ea = l | t.baseLanes));
        }
        function Zf() {
            (al(Hi, ea), al(Ha, Ha.current));
        }
        function Fo() {
            ((ea = Hi.current), _l(Ha), _l(Hi));
        }
        var Ml = Xt(null),
            Rl = null;
        function Oa(l) {
            var t = l.alternate;
            (al(Al, Al.current & 1),
                al(Ml, l),
                Rl === null &&
                    (t === null ||
                        Ha.current !== null ||
                        t.memoizedState !== null) &&
                    (Rl = l));
        }
        function Lf(l) {
            (al(Al, Al.current), al(Ml, l), Rl === null && (Rl = l));
        }
        function o0(l) {
            l.tag === 22
                ? (al(Al, Al.current), al(Ml, l), Rl === null && (Rl = l))
                : _a();
        }
        function _a() {
            (al(Al, Al.current), al(Ml, Ml.current));
        }
        function Jl(l) {
            (_l(Ml), Rl === l && (Rl = null), _l(Al));
        }
        var Al = Xt(0);
        function uu(l, t) {
            (al(Ml, Ml.current), al(Al, t));
        }
        function $o(l) {
            (_l(Al), _l(Ml), Rl === l && (Rl = null));
        }
        function Bi(l) {
            for (var t = l; t !== null; ) {
                if (t.tag === 13) {
                    var a = t.memoizedState;
                    if (
                        a !== null &&
                        ((a = a.dehydrated), a === null || Oo(a) || Es(a))
                    )
                        return t;
                } else if (
                    t.tag === 19 &&
                    t.memoizedProps.revealOrder !== 'independent'
                ) {
                    if ((t.flags & 128) !== 0) return t;
                } else if (t.child !== null) {
                    ((t.child.return = t), (t = t.child));
                    continue;
                }
                if (t === l) break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === l) return null;
                    t = t.return;
                }
                ((t.sibling.return = t.return), (t = t.sibling));
            }
            return null;
        }
        var la = 0,
            Y = null,
            $ = null,
            dl = null,
            Yi = !1,
            we = !1,
            ue = !1,
            qi = 0,
            iu = 0,
            Ke = null,
            jh = 0;
        function fl() {
            throw Error(p(321));
        }
        function Wo(l, t) {
            if (t === null) return !1;
            for (var a = 0; a < t.length && a < l.length; a++)
                if (!lt(l[a], t[a])) return !1;
            return !0;
        }
        function Io(l, t, a, e, n, u) {
            return (
                (la = u),
                (Y = t),
                (t.memoizedState = null),
                (t.updateQueue = null),
                (t.lanes = 0),
                (D.H = l === null || l.memoizedState === null ? Q0 : X0),
                (ue = !1),
                (u = a(e, n)),
                (ue = !1),
                we && (u = d0(t, a, e, n)),
                s0(l),
                u
            );
        }
        function s0(l) {
            D.H = xi;
            var t = $ !== null && $.next !== null;
            if (
                ((la = 0),
                (dl = $ = Y = null),
                (Yi = !1),
                (iu = 0),
                (Ke = null),
                t)
            )
                throw Error(p(300));
            l === null ||
                rl ||
                ((l = l.dependencies), l !== null && Ui(l) && (rl = !0));
        }
        function d0(l, t, a, e) {
            Y = l;
            var n = 0;
            do {
                if ((we && (Ke = null), (iu = 0), (we = !1), 25 <= n))
                    throw Error(p(301));
                if (((n += 1), (dl = $ = null), l.updateQueue != null)) {
                    var u = l.updateQueue;
                    ((u.lastEffect = null),
                        (u.events = null),
                        (u.stores = null),
                        u.memoCache != null && (u.memoCache.index = 0));
                }
                ((D.H = Jh), (u = t(a, e)));
            } while (we);
            return u;
        }
        function Qh() {
            var l = D.H,
                t = l.useState()[0];
            return (
                (t = typeof t.then == 'function' ? Nu(t) : t),
                (l = l.useState()[0]),
                ($ !== null ? $.memoizedState : null) !== l &&
                    (Y.flags |= 1024),
                t
            );
        }
        function Po() {
            var l = qi !== 0;
            return ((qi = 0), l);
        }
        function ls(l, t, a) {
            ((t.updateQueue = l.updateQueue),
                (t.flags &= -2053),
                (l.lanes &= ~a));
        }
        function ts(l) {
            if (Yi) {
                for (l = l.memoizedState; l !== null; ) {
                    var t = l.queue;
                    (t !== null && (t.pending = null), (l = l.next));
                }
                Yi = !1;
            }
            ((la = 0),
                (dl = $ = Y = null),
                (we = !1),
                (iu = qi = 0),
                (Ke = null));
        }
        function ql() {
            var l = {
                memoizedState: null,
                baseState: null,
                baseQueue: null,
                queue: null,
                next: null,
            };
            return (
                dl === null ? (Y.memoizedState = dl = l) : (dl = dl.next = l),
                dl
            );
        }
        function sl() {
            if ($ === null) {
                var l = Y.alternate;
                l = l !== null ? l.memoizedState : null;
            } else l = $.next;
            var t = dl === null ? Y.memoizedState : dl.next;
            if (t !== null) ((dl = t), ($ = l));
            else {
                if (l === null)
                    throw Y.alternate === null ? Error(p(467)) : Error(p(310));
                (($ = l),
                    (l = {
                        memoizedState: $.memoizedState,
                        baseState: $.baseState,
                        baseQueue: $.baseQueue,
                        queue: $.queue,
                        next: null,
                    }),
                    dl === null
                        ? (Y.memoizedState = dl = l)
                        : (dl = dl.next = l));
            }
            return dl;
        }
        function ic() {
            return {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
            };
        }
        function Nu(l) {
            var t = iu;
            return (
                (iu += 1),
                Ke === null && (Ke = []),
                (l = n0(Ke, l, t)),
                (t = Y),
                (dl === null ? t.memoizedState : dl.next) === null &&
                    ((t = t.alternate),
                    (D.H = t === null || t.memoizedState === null ? Q0 : X0)),
                l
            );
        }
        function cc(l) {
            if (l !== null && typeof l == 'object') {
                if (typeof l.then == 'function') return Nu(l);
                if (l.$$typeof === N1) return;
                if (l.$$typeof === Bt) return Ol(l);
            }
            throw Error(p(438, String(l)));
        }
        function as(l) {
            var t = null,
                a = Y.updateQueue;
            if ((a !== null && (t = a.memoCache), t == null)) {
                var e = Y.alternate;
                e !== null &&
                    ((e = e.updateQueue),
                    e !== null &&
                        ((e = e.memoCache),
                        e != null &&
                            (t = {
                                data: e.data.map(function (n) {
                                    return n.slice();
                                }),
                                index: 0,
                            })));
            }
            if (
                (t == null && (t = { data: [], index: 0 }),
                a === null && ((a = ic()), (Y.updateQueue = a)),
                (a.memoCache = t),
                (a = t.data[t.index]),
                a === void 0)
            )
                for (a = t.data[t.index] = Array(l), e = 0; e < l; e++)
                    a[e] = p1;
            return (t.index++, a);
        }
        function ta(l, t) {
            return typeof t == 'function' ? t(l) : t;
        }
        function si(l) {
            var t = sl();
            return es(t, $, l);
        }
        function es(l, t, a) {
            var e = l.queue;
            if (e === null) throw Error(p(311));
            e.lastRenderedReducer = a;
            var n = l.baseQueue,
                u = e.pending;
            if (u !== null) {
                if (n !== null) {
                    var i = n.next;
                    ((n.next = u.next), (u.next = i));
                }
                ((t.baseQueue = n = u), (e.pending = null));
            }
            if (((u = l.baseState), n === null)) l.memoizedState = u;
            else {
                t = n.next;
                var f = (i = null),
                    o = null,
                    m = t,
                    g = !1;
                do {
                    var S = m.lane & -536870913;
                    if (S !== m.lane ? (Q & S) === S : (la & S) === S) {
                        var d = m.revertLane;
                        if (d === 0)
                            (o !== null &&
                                (o = o.next =
                                    {
                                        lane: 0,
                                        revertLane: 0,
                                        gesture: null,
                                        action: m.action,
                                        hasEagerState: m.hasEagerState,
                                        eagerState: m.eagerState,
                                        next: null,
                                    }),
                                S === ee && (g = !0));
                        else if ((la & d) === d) {
                            ((m = m.next), d === ee && (g = !0));
                            continue;
                        } else
                            ((S = {
                                lane: 0,
                                revertLane: m.revertLane,
                                gesture: null,
                                action: m.action,
                                hasEagerState: m.hasEagerState,
                                eagerState: m.eagerState,
                                next: null,
                            }),
                                o === null
                                    ? ((f = o = S), (i = u))
                                    : (o = o.next = S),
                                (Y.lanes |= d),
                                (Ya |= d));
                        ((S = m.action),
                            ue && a(u, S),
                            (u = m.hasEagerState ? m.eagerState : a(u, S)));
                    } else
                        ((d = {
                            lane: S,
                            revertLane: m.revertLane,
                            gesture: m.gesture,
                            action: m.action,
                            hasEagerState: m.hasEagerState,
                            eagerState: m.eagerState,
                            next: null,
                        }),
                            o === null
                                ? ((f = o = d), (i = u))
                                : (o = o.next = d),
                            (Y.lanes |= S),
                            (Ya |= S));
                    m = m.next;
                } while (m !== null && m !== t);
                if (
                    (o === null ? (i = u) : (o.next = f),
                    !lt(u, l.memoizedState) &&
                        ((rl = !0), g && ((a = Ze), a !== null)))
                )
                    throw a;
                ((l.memoizedState = u),
                    (l.baseState = i),
                    (l.baseQueue = o),
                    (e.lastRenderedState = u));
            }
            return (n === null && (e.lanes = 0), [l.memoizedState, e.dispatch]);
        }
        function af(l) {
            var t = sl(),
                a = t.queue;
            if (a === null) throw Error(p(311));
            a.lastRenderedReducer = l;
            var e = a.dispatch,
                n = a.pending,
                u = t.memoizedState;
            if (n !== null) {
                a.pending = null;
                var i = (n = n.next);
                do ((u = l(u, i.action)), (i = i.next));
                while (i !== n);
                (lt(u, t.memoizedState) || (rl = !0),
                    (t.memoizedState = u),
                    t.baseQueue === null && (t.baseState = u),
                    (a.lastRenderedState = u));
            }
            return [u, e];
        }
        function m0(l, t, a) {
            var e = Y,
                n = sl(),
                u = q;
            if (u) {
                if (a === void 0) throw Error(p(407));
                a = a();
            } else a = t();
            var i = !lt(($ || n).memoizedState, a);
            if (
                (i && ((n.memoizedState = a), (rl = !0)),
                (n = n.queue),
                ns(y0.bind(null, e, n, l), [l]),
                (l =
                    n.getSnapshot !== t ||
                    i ||
                    (dl !== null && (dl.memoizedState.tag & 1) !== 0)),
                Pe(
                    l ? 9 : 8,
                    { destroy: void 0 },
                    v0.bind(null, e, n, a, t),
                    null,
                ),
                l)
            ) {
                if (((e.flags |= 2048), W === null)) throw Error(p(349));
                u || (la & 127) !== 0 || r0(e, t, a);
            }
            return a;
        }
        function r0(l, t, a) {
            ((l.flags |= 16384),
                (l = { getSnapshot: t, value: a }),
                (t = Y.updateQueue),
                t === null
                    ? ((t = ic()), (Y.updateQueue = t), (t.stores = [l]))
                    : ((a = t.stores),
                      a === null ? (t.stores = [l]) : a.push(l)));
        }
        function v0(l, t, a, e) {
            ((t.value = a), (t.getSnapshot = e), h0(t) && g0(l));
        }
        function y0(l, t, a) {
            return a(function () {
                h0(t) && g0(l);
            });
        }
        function h0(l) {
            var t = l.getSnapshot;
            l = l.value;
            try {
                var a = t();
                return !lt(l, a);
            } catch {
                return !0;
            }
        }
        function g0(l) {
            var t = de(l, 2);
            t !== null && Vl(t, l, 2);
        }
        function wf(l) {
            var t = ql();
            if (typeof l == 'function') {
                var a = l;
                if (((l = a()), ue)) {
                    ya(!0);
                    try {
                        a();
                    } finally {
                        ya(!1);
                    }
                }
            }
            return (
                (t.memoizedState = t.baseState = l),
                (t.queue = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: ta,
                    lastRenderedState: l,
                }),
                t
            );
        }
        function b0(l, t, a, e) {
            return (
                (l.baseState = a),
                es(l, $, typeof e == 'function' ? e : ta)
            );
        }
        function Xh(l, t, a, e, n) {
            if (oc(l)) throw Error(p(485));
            if (((l = t.action), l !== null)) {
                var u = {
                    payload: n,
                    action: l,
                    next: null,
                    isTransition: !0,
                    status: 'pending',
                    value: null,
                    reason: null,
                    listeners: [],
                    then: function (i) {
                        u.listeners.push(i);
                    },
                };
                (D.T !== null ? a(!0) : (u.isTransition = !1),
                    e(u),
                    (a = t.pending),
                    a === null
                        ? ((u.next = t.pending = u), S0(t, u))
                        : ((u.next = a.next), (t.pending = a.next = u)));
            }
        }
        function S0(l, t) {
            var a = t.action,
                e = t.payload,
                n = l.state;
            if (t.isTransition) {
                var u = D.T,
                    i = {};
                ((i.types = u !== null ? u.types : null), (D.T = i));
                try {
                    var f = a(n, e),
                        o = D.S;
                    (o !== null && o(i, f), im(l, t, f));
                } catch (m) {
                    Kf(l, t, m);
                } finally {
                    (u !== null && i.types !== null && (u.types = i.types),
                        (D.T = u));
                }
            } else
                try {
                    ((u = a(n, e)), im(l, t, u));
                } catch (m) {
                    Kf(l, t, m);
                }
        }
        function im(l, t, a) {
            a !== null && typeof a == 'object' && typeof a.then == 'function'
                ? a.then(
                      function (e) {
                          cm(l, t, e);
                      },
                      function (e) {
                          return Kf(l, t, e);
                      },
                  )
                : cm(l, t, a);
        }
        function cm(l, t, a) {
            ((t.status = 'fulfilled'),
                (t.value = a),
                p0(t),
                (l.state = a),
                (t = l.pending),
                t !== null &&
                    ((a = t.next),
                    a === t
                        ? (l.pending = null)
                        : ((a = a.next), (t.next = a), S0(l, a))));
        }
        function Kf(l, t, a) {
            var e = l.pending;
            if (((l.pending = null), e !== null)) {
                e = e.next;
                do
                    ((t.status = 'rejected'),
                        (t.reason = a),
                        p0(t),
                        (t = t.next));
                while (t !== e);
            }
            l.action = null;
        }
        function p0(l) {
            l = l.listeners;
            for (var t = 0; t < l.length; t++) (0, l[t])();
        }
        function N0(l, t) {
            return t;
        }
        function fm(l, t) {
            if (q) {
                var a = W.formState;
                if (a !== null) {
                    l: {
                        var e = Y;
                        if (q) {
                            if (tl) {
                                t: {
                                    for (
                                        var n = tl, u = rt;
                                        n.nodeType !== 8;
                                    ) {
                                        if (!u) {
                                            n = null;
                                            break t;
                                        }
                                        if (
                                            ((n = vt(n.nextSibling)),
                                            n === null)
                                        ) {
                                            n = null;
                                            break t;
                                        }
                                    }
                                    ((u = n.data),
                                        (n =
                                            u === 'F!' || u === 'F'
                                                ? n
                                                : null));
                                }
                                if (n) {
                                    ((tl = vt(n.nextSibling)),
                                        (e = n.data === 'F!'));
                                    break l;
                                }
                            }
                            Ra(e);
                        }
                        e = !1;
                    }
                    e && (t = a[0]);
                }
            }
            return (
                (a = ql()),
                (a.memoizedState = a.baseState = t),
                (e = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: N0,
                    lastRenderedState: t,
                }),
                (a.queue = e),
                (a = x0.bind(null, Y, e)),
                (e.dispatch = a),
                (e = wf(!1)),
                (u = fs.bind(null, Y, !1, e.queue)),
                (e = ql()),
                (n = { state: t, dispatch: null, action: l, pending: null }),
                (e.queue = n),
                (a = Xh.bind(null, Y, n, u, a)),
                (n.dispatch = a),
                (e.memoizedState = l),
                [t, a, !1]
            );
        }
        function om(l) {
            var t = sl();
            return T0(t, $, l);
        }
        function T0(l, t, a) {
            if (
                ((t = es(l, t, N0)[0]),
                (l = si(ta)[0]),
                typeof t == 'object' &&
                    t !== null &&
                    typeof t.then == 'function')
            )
                try {
                    var e = Nu(t);
                } catch (i) {
                    throw i === mn ? uc : i;
                }
            else e = t;
            t = sl();
            var n = t.queue,
                u = n.dispatch;
            return (
                a !== t.memoizedState &&
                    ((Y.flags |= 2048),
                    Pe(9, { destroy: void 0 }, Vh.bind(null, n, a), null)),
                [e, u, l]
            );
        }
        function Vh(l, t) {
            l.action = t;
        }
        function sm(l) {
            var t = sl(),
                a = $;
            if (a !== null) return T0(t, a, l);
            (sl(), (t = t.memoizedState), (a = sl()));
            var e = a.queue.dispatch;
            return ((a.memoizedState = l), [t, e, !1]);
        }
        function Pe(l, t, a, e) {
            return (
                (l = { tag: l, create: a, deps: e, inst: t, next: null }),
                (t = Y.updateQueue),
                t === null && ((t = ic()), (Y.updateQueue = t)),
                (a = t.lastEffect),
                a === null
                    ? (t.lastEffect = l.next = l)
                    : ((e = a.next),
                      (a.next = l),
                      (l.next = e),
                      (t.lastEffect = l)),
                l
            );
        }
        function E0() {
            return sl().memoizedState;
        }
        function di(l, t, a, e) {
            var n = ql();
            ((Y.flags |= l),
                (n.memoizedState = Pe(
                    1 | t,
                    { destroy: void 0 },
                    a,
                    e === void 0 ? null : e,
                )));
        }
        function fc(l, t, a, e) {
            var n = sl();
            e = e === void 0 ? null : e;
            var u = n.memoizedState.inst;
            $ !== null && e !== null && Wo(e, $.memoizedState.deps)
                ? (n.memoizedState = Pe(t, u, a, e))
                : ((Y.flags |= l), (n.memoizedState = Pe(1 | t, u, a, e)));
        }
        function dm(l, t) {
            di(8390656, 8, l, t);
        }
        function ns(l, t) {
            fc(2048, 8, l, t);
        }
        function Zh(l) {
            Y.flags |= 4;
            var t = Y.updateQueue;
            if (t === null) ((t = ic()), (Y.updateQueue = t), (t.events = [l]));
            else {
                var a = t.events;
                a === null ? (t.events = [l]) : a.push(l);
            }
        }
        function z0(l) {
            var t = sl().memoizedState;
            return (
                Zh({ ref: t, nextImpl: l }),
                function () {
                    if ((Z & 2) !== 0) throw Error(p(440));
                    return t.impl.apply(void 0, arguments);
                }
            );
        }
        function O0(l, t) {
            return fc(4, 2, l, t);
        }
        function _0(l, t) {
            return fc(4, 4, l, t);
        }
        function A0(l, t) {
            if (typeof t == 'function') {
                l = l();
                var a = t(l);
                return function () {
                    typeof a == 'function' ? a() : t(null);
                };
            }
            if (t != null)
                return (
                    (l = l()),
                    (t.current = l),
                    function () {
                        t.current = null;
                    }
                );
        }
        function C0(l, t, a) {
            ((a = a != null ? a.concat([l]) : null),
                fc(4, 4, A0.bind(null, t, l), a));
        }
        function us() {}
        function M0(l, t) {
            var a = sl();
            t = t === void 0 ? null : t;
            var e = a.memoizedState;
            return t !== null && Wo(t, e[1])
                ? e[0]
                : ((a.memoizedState = [l, t]), l);
        }
        function D0(l, t) {
            var a = sl();
            t = t === void 0 ? null : t;
            var e = a.memoizedState;
            if (t !== null && Wo(t, e[1])) return e[0];
            if (((e = l()), ue)) {
                ya(!0);
                try {
                    l();
                } finally {
                    ya(!1);
                }
            }
            return ((a.memoizedState = [e, t]), e);
        }
        function is(l, t, a) {
            return a === void 0 ||
                ((la & 1073741824) !== 0 && (Q & 261930) === 0)
                ? (l.memoizedState = t)
                : ((l.memoizedState = a),
                  (l = Tv()),
                  (Y.lanes |= l),
                  (Ya |= l),
                  a);
        }
        function U0(l, t, a, e) {
            return lt(a, t)
                ? a
                : Ha.current !== null
                  ? ((l = is(l, a, e)), lt(l, t) || (rl = !0), l)
                  : (la & 106) === 0 ||
                      ((la & 1073741824) !== 0 && (Q & 261930) === 0)
                    ? ((rl = !0), (l.memoizedState = a))
                    : ((l = Tv()), (Y.lanes |= l), (Ya |= l), t);
        }
        function R0(l, t, a, e, n) {
            var u = L.p;
            L.p = u !== 0 && 8 > u ? u : 8;
            var i = D.T,
                f = {};
            ((f.types = i !== null ? i.types : null),
                (D.T = f),
                fs(l, !1, t, a));
            try {
                var o = n(),
                    m = D.S;
                if (
                    (m !== null && m(f, o),
                    o !== null &&
                        typeof o == 'object' &&
                        typeof o.then == 'function')
                ) {
                    var g = Gh(o, e);
                    Kn(l, t, g, Pl(l));
                } else Kn(l, t, e, Pl(l));
            } catch (S) {
                Kn(
                    l,
                    t,
                    { then: function () {}, status: 'rejected', reason: S },
                    Pl(),
                );
            } finally {
                ((L.p = u),
                    i !== null && f.types !== null && (i.types = f.types),
                    (D.T = i));
            }
        }
        function Lh() {}
        function Jf(l, t, a, e) {
            if (l.tag !== 5) throw Error(p(476));
            var n = H0(l).queue;
            R0(
                l,
                n,
                t,
                Fa,
                a === null
                    ? Lh
                    : function () {
                          return (B0(l), a(e));
                      },
            );
        }
        function H0(l) {
            var t = l.memoizedState;
            if (t !== null) return t;
            t = {
                memoizedState: Fa,
                baseState: Fa,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: ta,
                    lastRenderedState: Fa,
                },
                next: null,
            };
            var a = {};
            return (
                (t.next = {
                    memoizedState: a,
                    baseState: a,
                    baseQueue: null,
                    queue: {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: ta,
                        lastRenderedState: a,
                    },
                    next: null,
                }),
                (l.memoizedState = t),
                (l = l.alternate),
                l !== null && (l.memoizedState = t),
                t
            );
        }
        function B0(l) {
            var t = H0(l);
            (t.next === null && (t = l.alternate.memoizedState),
                Kn(l, t.next.queue, {}, Pl()));
        }
        function cs() {
            return Ol(cn);
        }
        function Y0() {
            return sl().memoizedState;
        }
        function q0() {
            return sl().memoizedState;
        }
        function wh(l) {
            for (var t = l.return; t !== null; ) {
                switch (t.tag) {
                    case 24:
                    case 3:
                        var a = Pl();
                        l = Ea(a);
                        var e = za(t, l, a);
                        (e !== null && (Vl(e, t, a), Zn(e, t, a)),
                            (t = { cache: wo() }),
                            (l.payload = t));
                        return;
                }
                t = t.return;
            }
        }
        function Kh(l, t, a) {
            var e = Pl();
            ((a = {
                lane: e,
                revertLane: 0,
                gesture: null,
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null,
            }),
                oc(l)
                    ? G0(t, a)
                    : ((a = Vo(l, t, a, e)),
                      a !== null && (Vl(a, l, e), j0(a, t, e))));
        }
        function x0(l, t, a) {
            var e = Pl();
            Kn(l, t, a, e);
        }
        function Kn(l, t, a, e) {
            var n = {
                lane: e,
                revertLane: 0,
                gesture: null,
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null,
            };
            if (oc(l)) G0(t, n);
            else {
                var u = l.alternate;
                if (
                    l.lanes === 0 &&
                    (u === null || u.lanes === 0) &&
                    ((u = t.lastRenderedReducer), u !== null)
                )
                    try {
                        var i = t.lastRenderedState,
                            f = u(i, a);
                        if (
                            ((n.hasEagerState = !0),
                            (n.eagerState = f),
                            lt(f, i))
                        )
                            return (ec(l, t, n, 0), W === null && ac(), !1);
                    } catch {}
                if (((a = Vo(l, t, n, e)), a !== null))
                    return (Vl(a, l, e), j0(a, t, e), !0);
            }
            return !1;
        }
        function fs(l, t, a, e) {
            if (
                ((e = {
                    lane: 2,
                    revertLane: Ss(),
                    gesture: null,
                    action: e,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null,
                }),
                oc(l))
            ) {
                if (t) throw Error(p(479));
            } else ((t = Vo(l, a, e, 2)), t !== null && Vl(t, l, 2));
        }
        function oc(l) {
            var t = l.alternate;
            return l === Y || (t !== null && t === Y);
        }
        function G0(l, t) {
            we = Yi = !0;
            var a = l.pending;
            (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
                (l.pending = t));
        }
        function j0(l, t, a) {
            if ((a & 4194048) !== 0) {
                var e = t.lanes;
                ((e &= l.pendingLanes), (a |= e), (t.lanes = a), Er(l, a));
            }
        }
        var xi = {
                readContext: Ol,
                use: cc,
                useCallback: fl,
                useContext: fl,
                useEffect: fl,
                useImperativeHandle: fl,
                useLayoutEffect: fl,
                useInsertionEffect: fl,
                useMemo: fl,
                useReducer: fl,
                useRef: fl,
                useState: fl,
                useDebugValue: fl,
                useDeferredValue: fl,
                useTransition: fl,
                useSyncExternalStore: fl,
                useId: fl,
                useHostTransitionStatus: fl,
                useFormState: fl,
                useActionState: fl,
                useOptimistic: fl,
                useMemoCache: fl,
                useCacheRefresh: fl,
                useEffectEvent: fl,
            },
            Q0 = {
                readContext: Ol,
                use: cc,
                useCallback: function (l, t) {
                    return (
                        (ql().memoizedState = [l, t === void 0 ? null : t]),
                        l
                    );
                },
                useContext: Ol,
                useEffect: dm,
                useImperativeHandle: function (l, t, a) {
                    ((a = a != null ? a.concat([l]) : null),
                        di(4194308, 4, A0.bind(null, t, l), a));
                },
                useLayoutEffect: function (l, t) {
                    return di(4194308, 4, l, t);
                },
                useInsertionEffect: function (l, t) {
                    di(4, 2, l, t);
                },
                useMemo: function (l, t) {
                    var a = ql();
                    t = t === void 0 ? null : t;
                    var e = l();
                    if (ue) {
                        ya(!0);
                        try {
                            l();
                        } finally {
                            ya(!1);
                        }
                    }
                    return ((a.memoizedState = [e, t]), e);
                },
                useReducer: function (l, t, a) {
                    var e = ql();
                    if (a !== void 0) {
                        var n = a(t);
                        if (ue) {
                            ya(!0);
                            try {
                                a(t);
                            } finally {
                                ya(!1);
                            }
                        }
                    } else n = t;
                    return (
                        (e.memoizedState = e.baseState = n),
                        (l = {
                            pending: null,
                            lanes: 0,
                            dispatch: null,
                            lastRenderedReducer: l,
                            lastRenderedState: n,
                        }),
                        (e.queue = l),
                        (l = l.dispatch = Kh.bind(null, Y, l)),
                        [e.memoizedState, l]
                    );
                },
                useRef: function (l) {
                    var t = ql();
                    return ((l = { current: l }), (t.memoizedState = l));
                },
                useState: function (l) {
                    l = wf(l);
                    var t = l.queue,
                        a = x0.bind(null, Y, t);
                    return ((t.dispatch = a), [l.memoizedState, a]);
                },
                useDebugValue: us,
                useDeferredValue: function (l, t) {
                    var a = ql();
                    return is(a, l, t);
                },
                useTransition: function () {
                    var l = wf(!1);
                    return (
                        (l = R0.bind(null, Y, l.queue, !0, !1)),
                        (ql().memoizedState = l),
                        [!1, l]
                    );
                },
                useSyncExternalStore: function (l, t, a) {
                    var e = Y,
                        n = ql();
                    if (q) {
                        if (a === void 0) throw Error(p(407));
                        a = a();
                    } else {
                        if (((a = t()), W === null)) throw Error(p(349));
                        (Q & 127) !== 0 || r0(e, t, a);
                    }
                    n.memoizedState = a;
                    var u = { value: a, getSnapshot: t };
                    return (
                        (n.queue = u),
                        dm(y0.bind(null, e, u, l), [l]),
                        (e.flags |= 2048),
                        Pe(
                            9,
                            { destroy: void 0 },
                            v0.bind(null, e, u, a, t),
                            null,
                        ),
                        a
                    );
                },
                useId: function () {
                    var l = ql(),
                        t = W.identifierPrefix;
                    if (q) {
                        var a = xt,
                            e = qt;
                        ((a = (e & ~(1 << (32 - Il(e) - 1))).toString(32) + a),
                            (t = '_' + t + 'R_' + a),
                            (a = qi++),
                            0 < a && (t += 'H' + a.toString(32)),
                            (t += '_'));
                    } else
                        ((a = jh++),
                            (t = '_' + t + 'r_' + a.toString(32) + '_'));
                    return (l.memoizedState = t);
                },
                useHostTransitionStatus: cs,
                useFormState: fm,
                useActionState: fm,
                useOptimistic: function (l) {
                    var t = ql();
                    t.memoizedState = t.baseState = l;
                    var a = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: null,
                        lastRenderedState: null,
                    };
                    return (
                        (t.queue = a),
                        (t = fs.bind(null, Y, !0, a)),
                        (a.dispatch = t),
                        [l, t]
                    );
                },
                useMemoCache: as,
                useCacheRefresh: function () {
                    return (ql().memoizedState = wh.bind(null, Y));
                },
                useEffectEvent: function (l) {
                    var t = ql(),
                        a = { impl: l };
                    return (
                        (t.memoizedState = a),
                        function () {
                            if ((Z & 2) !== 0) throw Error(p(440));
                            return a.impl.apply(void 0, arguments);
                        }
                    );
                },
            },
            X0 = {
                readContext: Ol,
                use: cc,
                useCallback: M0,
                useContext: Ol,
                useEffect: ns,
                useImperativeHandle: C0,
                useInsertionEffect: O0,
                useLayoutEffect: _0,
                useMemo: D0,
                useReducer: si,
                useRef: E0,
                useState: function () {
                    return si(ta);
                },
                useDebugValue: us,
                useDeferredValue: function (l, t) {
                    var a = sl();
                    return U0(a, $.memoizedState, l, t);
                },
                useTransition: function () {
                    var l = si(ta)[0],
                        t = sl().memoizedState;
                    return [typeof l == 'boolean' ? l : Nu(l), t];
                },
                useSyncExternalStore: m0,
                useId: Y0,
                useHostTransitionStatus: cs,
                useFormState: om,
                useActionState: om,
                useOptimistic: function (l, t) {
                    var a = sl();
                    return b0(a, $, l, t);
                },
                useMemoCache: as,
                useCacheRefresh: q0,
                useEffectEvent: z0,
            },
            Jh = {
                readContext: Ol,
                use: cc,
                useCallback: M0,
                useContext: Ol,
                useEffect: ns,
                useImperativeHandle: C0,
                useInsertionEffect: O0,
                useLayoutEffect: _0,
                useMemo: D0,
                useReducer: af,
                useRef: E0,
                useState: function () {
                    return af(ta);
                },
                useDebugValue: us,
                useDeferredValue: function (l, t) {
                    var a = sl();
                    return $ === null
                        ? is(a, l, t)
                        : U0(a, $.memoizedState, l, t);
                },
                useTransition: function () {
                    var l = af(ta)[0],
                        t = sl().memoizedState;
                    return [typeof l == 'boolean' ? l : Nu(l), t];
                },
                useSyncExternalStore: m0,
                useId: Y0,
                useHostTransitionStatus: cs,
                useFormState: sm,
                useActionState: sm,
                useOptimistic: function (l, t) {
                    var a = sl();
                    return $ !== null
                        ? b0(a, $, l, t)
                        : ((a.baseState = l), [l, a.queue.dispatch]);
                },
                useMemoCache: as,
                useCacheRefresh: q0,
                useEffectEvent: z0,
            };
        function ef(l, t, a, e) {
            ((t = l.memoizedState),
                (a = a(e, t)),
                (a = a == null ? t : I({}, t, a)),
                (l.memoizedState = a),
                l.lanes === 0 && (l.updateQueue.baseState = a));
        }
        var kf = {
            enqueueSetState: function (l, t, a) {
                l = l._reactInternals;
                var e = Pl(),
                    n = Ea(e);
                ((n.payload = t),
                    a != null && (n.callback = a),
                    (t = za(l, n, e)),
                    t !== null && (Vl(t, l, e), Zn(t, l, e)));
            },
            enqueueReplaceState: function (l, t, a) {
                l = l._reactInternals;
                var e = Pl(),
                    n = Ea(e);
                ((n.tag = 1),
                    (n.payload = t),
                    a != null && (n.callback = a),
                    (t = za(l, n, e)),
                    t !== null && (Vl(t, l, e), Zn(t, l, e)));
            },
            enqueueForceUpdate: function (l, t) {
                l = l._reactInternals;
                var a = Pl(),
                    e = Ea(a);
                ((e.tag = 2),
                    t != null && (e.callback = t),
                    (t = za(l, e, a)),
                    t !== null && (Vl(t, l, a), Zn(t, l, a)));
            },
        };
        function mm(l, t, a, e, n, u, i) {
            return (
                (l = l.stateNode),
                typeof l.shouldComponentUpdate == 'function'
                    ? l.shouldComponentUpdate(e, u, i)
                    : t.prototype && t.prototype.isPureReactComponent
                      ? !tu(a, e) || !tu(n, u)
                      : !0
            );
        }
        function rm(l, t, a, e) {
            ((l = t.state),
                typeof t.componentWillReceiveProps == 'function' &&
                    t.componentWillReceiveProps(a, e),
                typeof t.UNSAFE_componentWillReceiveProps == 'function' &&
                    t.UNSAFE_componentWillReceiveProps(a, e),
                t.state !== l && kf.enqueueReplaceState(t, t.state, null));
        }
        function ie(l, t) {
            var a = t;
            if ('ref' in t) {
                a = {};
                for (var e in t) e !== 'ref' && (a[e] = t[e]);
            }
            if ((l = l.defaultProps)) {
                a === t && (a = I({}, a));
                for (var n in l) a[n] === void 0 && (a[n] = l[n]);
            }
            return a;
        }
        function V0(l) {
            Ai(l);
        }
        function Z0(l) {
            console.error(l);
        }
        function L0(l) {
            Ai(l);
        }
        function Gi(l, t) {
            try {
                var a = l.onUncaughtError;
                a(t.value, { componentStack: t.stack });
            } catch (e) {
                setTimeout(function () {
                    throw e;
                });
            }
        }
        function vm(l, t, a) {
            try {
                var e = l.onCaughtError;
                e(a.value, {
                    componentStack: a.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null,
                });
            } catch (n) {
                setTimeout(function () {
                    throw n;
                });
            }
        }
        function Ff(l, t, a) {
            return (
                (a = Ea(a)),
                (a.tag = 3),
                (a.payload = { element: null }),
                (a.callback = function () {
                    Gi(l, t);
                }),
                a
            );
        }
        function w0(l) {
            return ((l = Ea(l)), (l.tag = 3), l);
        }
        function K0(l, t, a, e) {
            var n = a.type.getDerivedStateFromError;
            if (typeof n == 'function') {
                var u = e.value;
                ((l.payload = function () {
                    return n(u);
                }),
                    (l.callback = function () {
                        vm(t, a, e);
                    }));
            }
            var i = a.stateNode;
            i !== null &&
                typeof i.componentDidCatch == 'function' &&
                (l.callback = function () {
                    (vm(t, a, e),
                        typeof n != 'function' &&
                            (Aa === null
                                ? (Aa = new Set([this]))
                                : Aa.add(this)));
                    var f = e.stack;
                    this.componentDidCatch(e.value, {
                        componentStack: f !== null ? f : '',
                    });
                });
        }
        function kh(l, t, a, e, n) {
            if (
                ((a.flags |= 32768),
                e !== null &&
                    typeof e == 'object' &&
                    typeof e.then == 'function')
            ) {
                if (
                    ((t = a.alternate),
                    t !== null && te(t, a, n, !0),
                    (a = Ml.current),
                    a !== null)
                ) {
                    switch (a.tag) {
                        case 31:
                        case 13:
                        case 19:
                            return (
                                Rl === null
                                    ? Ki()
                                    : a.alternate === null &&
                                      ol === 0 &&
                                      (ol = 3),
                                (a.flags &= -257),
                                (a.flags |= 65536),
                                (a.lanes = n),
                                e === Ri
                                    ? (a.flags |= 16384)
                                    : ((t = a.updateQueue),
                                      t === null
                                          ? (a.updateQueue = new Set([e]))
                                          : t.add(e),
                                      df(l, e, n)),
                                !1
                            );
                        case 22:
                            return (
                                (a.flags |= 65536),
                                e === Ri
                                    ? (a.flags |= 16384)
                                    : ((t = a.updateQueue),
                                      t === null
                                          ? ((t = {
                                                transitions: null,
                                                markerInstances: null,
                                                retryQueue: new Set([e]),
                                            }),
                                            (a.updateQueue = t))
                                          : ((a = t.retryQueue),
                                            a === null
                                                ? (t.retryQueue = new Set([e]))
                                                : a.add(e)),
                                      df(l, e, n)),
                                !1
                            );
                    }
                    throw Error(p(435, a.tag));
                }
                return (df(l, e, n), Ki(), !1);
            }
            if (q)
                return (
                    (t = Ml.current),
                    t !== null
                        ? ((t.flags & 65536) === 0 && (t.flags |= 256),
                          (t.flags |= 65536),
                          (t.lanes = n),
                          e !== xf &&
                              ((l = Error(p(422), { cause: e })), eu(mt(l, a))))
                        : (e !== xf &&
                              ((t = Error(p(423), { cause: e })), eu(mt(t, a))),
                          (l = l.current.alternate),
                          (l.flags |= 65536),
                          (n &= -n),
                          (l.lanes |= n),
                          (e = mt(e, a)),
                          (n = Ff(l.stateNode, e, n)),
                          tf(l, n),
                          ol !== 4 && (ol = 2)),
                    !1
                );
            var u = Error(p(520), { cause: e });
            if (
                ((u = mt(u, a)),
                $n === null ? ($n = [u]) : $n.push(u),
                ol !== 4 && (ol = 2),
                t === null)
            )
                return !0;
            ((e = mt(e, a)), (a = t));
            do {
                switch (a.tag) {
                    case 3:
                        return (
                            (a.flags |= 65536),
                            (l = n & -n),
                            (a.lanes |= l),
                            (l = Ff(a.stateNode, e, l)),
                            tf(a, l),
                            !1
                        );
                    case 1:
                        if (
                            ((t = a.type),
                            (u = a.stateNode),
                            (a.flags & 128) === 0 &&
                                (typeof t.getDerivedStateFromError ==
                                    'function' ||
                                    (u !== null &&
                                        typeof u.componentDidCatch ==
                                            'function' &&
                                        (Aa === null || !Aa.has(u)))))
                        )
                            return (
                                (a.flags |= 65536),
                                (n &= -n),
                                (a.lanes |= n),
                                (n = w0(n)),
                                K0(n, l, a, e),
                                tf(a, n),
                                !1
                            );
                        break;
                    case 22:
                        if (a.memoizedState !== null)
                            return ((a.flags |= 65536), !1);
                }
                a = a.return;
            } while (a !== null);
            return !1;
        }
        var os = Error(p(461)),
            rl = !1;
        function yl(l, t, a, e) {
            t.child = l === null ? i0(t, null, a, e) : ne(t, l.child, a, e);
        }
        function ym(l, t, a, e, n) {
            a = a.render;
            var u = t.ref;
            if ('ref' in e) {
                var i = {};
                for (var f in e) f !== 'ref' && (i[f] = e[f]);
            } else i = e;
            return (
                ae(t),
                (e = Io(l, t, a, i, u, n)),
                (f = Po()),
                l !== null && !rl
                    ? (ls(l, t, n), aa(l, t, n))
                    : (q && f && nc(t), (t.flags |= 1), yl(l, t, e, n), t.child)
            );
        }
        function hm(l, t, a, e, n) {
            if (l === null) {
                var u = a.type;
                return typeof u == 'function' &&
                    !Zo(u) &&
                    u.defaultProps === void 0 &&
                    a.compare === null
                    ? ((t.tag = 15), (t.type = u), J0(l, t, u, e, n))
                    : ((l = ci(a.type, null, e, t, t.mode, n)),
                      (l.ref = t.ref),
                      (l.return = t),
                      (t.child = l));
            }
            if (((u = l.child), !ds(l, n))) {
                var i = u.memoizedProps;
                if (
                    ((a = a.compare),
                    (a = a !== null ? a : tu),
                    a(i, e) && l.ref === t.ref)
                )
                    return aa(l, t, n);
            }
            return (
                (t.flags |= 1),
                (l = $t(u, e)),
                (l.ref = t.ref),
                (l.return = t),
                (t.child = l)
            );
        }
        function J0(l, t, a, e, n) {
            if (l !== null) {
                var u = l.memoizedProps;
                if (tu(u, e) && l.ref === t.ref)
                    if (((rl = !1), (t.pendingProps = e = u), ds(l, n)))
                        (l.flags & 131072) !== 0 && (rl = !0);
                    else return ((t.lanes = l.lanes), aa(l, t, n));
            }
            return $f(l, t, a, e, n);
        }
        function k0(l, t, a, e) {
            var n = e.children,
                u = l !== null ? l.memoizedState : null;
            if (
                (l === null &&
                    t.stateNode === null &&
                    (t.stateNode = {
                        _visibility: 1,
                        _pendingMarkers: null,
                        _retryCache: null,
                        _transitions: null,
                    }),
                e.mode === 'hidden')
            ) {
                if ((t.flags & 128) !== 0) {
                    if (((u = u !== null ? u.baseLanes | a : a), l !== null)) {
                        for (e = t.child = l.child, n = 0; e !== null; )
                            ((n = n | e.lanes | e.childLanes), (e = e.sibling));
                        e = n & ~u;
                    } else ((e = 0), (t.child = null));
                    return gm(l, t, u, a, e);
                }
                if ((a & 536870912) !== 0)
                    ((t.memoizedState = { baseLanes: 0, cachePool: null }),
                        l !== null && oi(t, u !== null ? u.cachePool : null),
                        u !== null ? um(t, u) : Zf(),
                        o0(t));
                else
                    return (
                        (e = t.lanes = 536870912),
                        gm(l, t, u !== null ? u.baseLanes | a : a, a, e)
                    );
            } else
                u !== null
                    ? (oi(t, u.cachePool),
                      um(t, u),
                      _a(),
                      (t.memoizedState = null))
                    : (l !== null && oi(t, null), Zf(), _a());
            return (yl(l, t, n, a), t.child);
        }
        function Jn(l, t) {
            return (
                (l !== null && l.tag === 22) ||
                    t.stateNode !== null ||
                    (t.stateNode = {
                        _visibility: 1,
                        _pendingMarkers: null,
                        _retryCache: null,
                        _transitions: null,
                    }),
                t.sibling
            );
        }
        function gm(l, t, a, e, n) {
            var u = Ko();
            return (
                (u = u === null ? null : { parent: ml._currentValue, pool: u }),
                (t.memoizedState = { baseLanes: a, cachePool: u }),
                l !== null && oi(t, null),
                Zf(),
                o0(t),
                l !== null && te(l, t, e, !0),
                (t.childLanes = n),
                null
            );
        }
        function mi(l, t) {
            return (
                (t = sc({ mode: t.mode, children: t.children }, l.mode)),
                (t.ref = l.ref),
                (l.child = t),
                (t.return = l),
                t
            );
        }
        function bm(l, t, a) {
            return (
                ne(t, l.child, null, a),
                (l = mi(t, t.pendingProps)),
                (l.flags |= 2),
                Jl(t),
                (t.memoizedState = null),
                l
            );
        }
        function Fh(l, t, a) {
            var e = t.pendingProps,
                n = (t.flags & 128) !== 0;
            if (((t.flags &= -129), l === null)) {
                if (q) {
                    if (e.mode === 'hidden')
                        return (
                            (l = mi(t, e)),
                            (t.lanes = 536870912),
                            (l.memoizedState = {
                                baseLanes: 0,
                                cachePool: null,
                            }),
                            Jn(null, l)
                        );
                    if (
                        (Lf(t),
                        (l = tl)
                            ? ((l = kv(l, rt)),
                              (l = l !== null && l.data === '&' ? l : null),
                              l !== null &&
                                  ((t.memoizedState = {
                                      dehydrated: l,
                                      treeContext:
                                          Ua !== null
                                              ? { id: qt, overflow: xt }
                                              : null,
                                      retryLane: 536870912,
                                      hydrationErrors: null,
                                  }),
                                  (a = Pr(l)),
                                  (a.return = t),
                                  (t.child = a),
                                  (Nl = t),
                                  (tl = null)))
                            : (l = null),
                        l === null)
                    )
                        throw Ra(t);
                    return ((t.lanes = 536870912), null);
                }
                return mi(t, e);
            }
            var u = l.memoizedState;
            if (u !== null) {
                var i = u.dehydrated;
                if ((Lf(t), n))
                    if (t.flags & 256) ((t.flags &= -257), (t = bm(l, t, a)));
                    else if (t.memoizedState !== null)
                        ((t.child = l.child), (t.flags |= 128), (t = null));
                    else throw Error(p(558));
                else if (
                    (rl || te(l, t, a, !1),
                    (n = (a & l.childLanes) !== 0),
                    rl || n)
                ) {
                    if (Ha.current === null) {
                        if (
                            ((e = W),
                            e !== null &&
                                ((i = zr(e, a)), i !== 0 && i !== u.retryLane))
                        )
                            throw (
                                (u.retryLane = i),
                                de(l, i),
                                Vl(e, l, i),
                                os
                            );
                        Ki();
                    }
                    t = bm(l, t, a);
                } else
                    ((l = u.treeContext),
                        (tl = vt(i.nextSibling)),
                        (Nl = t),
                        (q = !0),
                        (Ta = null),
                        (rt = !1),
                        l !== null && t0(t, l),
                        (t = mi(t, e)),
                        (t.flags |= 134221824));
                return t;
            }
            return (
                (l = $t(l.child, { mode: e.mode, children: e.children })),
                (l.ref = t.ref),
                (t.child = l),
                (l.return = t),
                l
            );
        }
        function Oe(l, t) {
            var a = t.ref;
            if (a === null)
                l !== null && l.ref !== null && (t.flags |= 4194816);
            else {
                if (typeof a != 'function' && typeof a != 'object')
                    throw Error(p(284));
                (l === null || l.ref !== a) && (t.flags |= 4194816);
            }
        }
        function $f(l, t, a, e, n) {
            return (
                ae(t),
                (a = Io(l, t, a, e, void 0, n)),
                (e = Po()),
                l !== null && !rl
                    ? (ls(l, t, n), aa(l, t, n))
                    : (q && e && nc(t), (t.flags |= 1), yl(l, t, a, n), t.child)
            );
        }
        function Sm(l, t, a, e, n, u) {
            return (
                ae(t),
                (t.updateQueue = null),
                (a = d0(t, e, a, n)),
                s0(l),
                (e = Po()),
                l !== null && !rl
                    ? (ls(l, t, u), aa(l, t, u))
                    : (q && e && nc(t), (t.flags |= 1), yl(l, t, a, u), t.child)
            );
        }
        function pm(l, t, a, e, n) {
            if ((ae(t), t.stateNode === null)) {
                var u = qe,
                    i = a.contextType;
                (typeof i == 'object' && i !== null && (u = Ol(i)),
                    (u = new a(e, u)),
                    (t.memoizedState =
                        u.state !== null && u.state !== void 0
                            ? u.state
                            : null),
                    (u.updater = kf),
                    (t.stateNode = u),
                    (u._reactInternals = t),
                    (u = t.stateNode),
                    (u.props = e),
                    (u.state = t.memoizedState),
                    (u.refs = {}),
                    ko(t),
                    (i = a.contextType),
                    (u.context =
                        typeof i == 'object' && i !== null ? Ol(i) : qe),
                    (u.state = t.memoizedState),
                    (i = a.getDerivedStateFromProps),
                    typeof i == 'function' &&
                        (ef(t, a, i, e), (u.state = t.memoizedState)),
                    typeof a.getDerivedStateFromProps == 'function' ||
                        typeof u.getSnapshotBeforeUpdate == 'function' ||
                        (typeof u.UNSAFE_componentWillMount != 'function' &&
                            typeof u.componentWillMount != 'function') ||
                        ((i = u.state),
                        typeof u.componentWillMount == 'function' &&
                            u.componentWillMount(),
                        typeof u.UNSAFE_componentWillMount == 'function' &&
                            u.UNSAFE_componentWillMount(),
                        i !== u.state &&
                            kf.enqueueReplaceState(u, u.state, null),
                        wn(t, e, u, n),
                        Ln(),
                        (u.state = t.memoizedState)),
                    typeof u.componentDidMount == 'function' &&
                        (t.flags |= 4194308),
                    (e = !0));
            } else if (l === null) {
                u = t.stateNode;
                var f = t.memoizedProps,
                    o = ie(a, f);
                u.props = o;
                var m = u.context,
                    g = a.contextType;
                ((i = qe), typeof g == 'object' && g !== null && (i = Ol(g)));
                var S = a.getDerivedStateFromProps;
                ((g =
                    typeof S == 'function' ||
                    typeof u.getSnapshotBeforeUpdate == 'function'),
                    (f = t.pendingProps !== f),
                    g ||
                        (typeof u.UNSAFE_componentWillReceiveProps !=
                            'function' &&
                            typeof u.componentWillReceiveProps != 'function') ||
                        ((f || m !== i) && rm(t, u, e, i)),
                    (ra = !1));
                var d = t.memoizedState;
                ((u.state = d),
                    wn(t, e, u, n),
                    Ln(),
                    (m = t.memoizedState),
                    f || d !== m || ra
                        ? (typeof S == 'function' &&
                              (ef(t, a, S, e), (m = t.memoizedState)),
                          (o = ra || mm(t, a, o, e, d, m, i))
                              ? (g ||
                                    (typeof u.UNSAFE_componentWillMount !=
                                        'function' &&
                                        typeof u.componentWillMount !=
                                            'function') ||
                                    (typeof u.componentWillMount ==
                                        'function' && u.componentWillMount(),
                                    typeof u.UNSAFE_componentWillMount ==
                                        'function' &&
                                        u.UNSAFE_componentWillMount()),
                                typeof u.componentDidMount == 'function' &&
                                    (t.flags |= 4194308))
                              : (typeof u.componentDidMount == 'function' &&
                                    (t.flags |= 4194308),
                                (t.memoizedProps = e),
                                (t.memoizedState = m)),
                          (u.props = e),
                          (u.state = m),
                          (u.context = i),
                          (e = o))
                        : (typeof u.componentDidMount == 'function' &&
                              (t.flags |= 4194308),
                          (e = !1)));
            } else {
                ((u = t.stateNode),
                    Xf(l, t),
                    (i = t.memoizedProps),
                    (g = ie(a, i)),
                    (u.props = g),
                    (S = t.pendingProps),
                    (d = u.context),
                    (m = a.contextType),
                    (o = qe),
                    typeof m == 'object' && m !== null && (o = Ol(m)),
                    (f = a.getDerivedStateFromProps),
                    (m =
                        typeof f == 'function' ||
                        typeof u.getSnapshotBeforeUpdate == 'function') ||
                        (typeof u.UNSAFE_componentWillReceiveProps !=
                            'function' &&
                            typeof u.componentWillReceiveProps != 'function') ||
                        ((i !== S || d !== o) && rm(t, u, e, o)),
                    (ra = !1),
                    (d = t.memoizedState),
                    (u.state = d),
                    wn(t, e, u, n),
                    Ln());
                var h = t.memoizedState;
                i !== S ||
                d !== h ||
                ra ||
                (l !== null && l.dependencies !== null && Ui(l.dependencies))
                    ? (typeof f == 'function' &&
                          (ef(t, a, f, e), (h = t.memoizedState)),
                      (g =
                          ra ||
                          mm(t, a, g, e, d, h, o) ||
                          (l !== null &&
                              l.dependencies !== null &&
                              Ui(l.dependencies)))
                          ? (m ||
                                (typeof u.UNSAFE_componentWillUpdate !=
                                    'function' &&
                                    typeof u.componentWillUpdate !=
                                        'function') ||
                                (typeof u.componentWillUpdate == 'function' &&
                                    u.componentWillUpdate(e, h, o),
                                typeof u.UNSAFE_componentWillUpdate ==
                                    'function' &&
                                    u.UNSAFE_componentWillUpdate(e, h, o)),
                            typeof u.componentDidUpdate == 'function' &&
                                (t.flags |= 4),
                            typeof u.getSnapshotBeforeUpdate == 'function' &&
                                (t.flags |= 1024))
                          : (typeof u.componentDidUpdate != 'function' ||
                                (i === l.memoizedProps &&
                                    d === l.memoizedState) ||
                                (t.flags |= 4),
                            typeof u.getSnapshotBeforeUpdate != 'function' ||
                                (i === l.memoizedProps &&
                                    d === l.memoizedState) ||
                                (t.flags |= 1024),
                            (t.memoizedProps = e),
                            (t.memoizedState = h)),
                      (u.props = e),
                      (u.state = h),
                      (u.context = o),
                      (e = g))
                    : (typeof u.componentDidUpdate != 'function' ||
                          (i === l.memoizedProps && d === l.memoizedState) ||
                          (t.flags |= 4),
                      typeof u.getSnapshotBeforeUpdate != 'function' ||
                          (i === l.memoizedProps && d === l.memoizedState) ||
                          (t.flags |= 1024),
                      (e = !1));
            }
            return (
                (u = e),
                Oe(l, t),
                (e = (t.flags & 128) !== 0),
                u || e
                    ? ((u = t.stateNode),
                      (a =
                          e && typeof a.getDerivedStateFromError != 'function'
                              ? null
                              : u.render()),
                      (t.flags |= 1),
                      l !== null && e
                          ? ((t.child = ne(t, l.child, null, n)),
                            (t.child = ne(t, null, a, n)))
                          : yl(l, t, a, n),
                      (t.memoizedState = u.state),
                      (l = t.child))
                    : (l = aa(l, t, n)),
                l
            );
        }
        function Nm(l, t, a, e) {
            return (le(), (t.flags |= 256), yl(l, t, a, e), t.child);
        }
        var Wf = {
            dehydrated: null,
            treeContext: null,
            retryLane: 0,
            hydrationErrors: null,
        };
        function If(l) {
            return { baseLanes: l, cachePool: e0() };
        }
        function Pf(l, t, a) {
            return (
                (l = l !== null ? l.childLanes & ~a : 0),
                t && (l |= Fl),
                l
            );
        }
        function F0(l, t, a) {
            var e = t.pendingProps,
                n = !1,
                u = (t.flags & 128) !== 0,
                i;
            if (
                ((i = u) ||
                    (i =
                        l !== null && l.memoizedState === null
                            ? !1
                            : (Al.current & 2) !== 0),
                i && ((n = !0), (t.flags &= -129)),
                (i = (t.flags & 32) !== 0),
                (t.flags &= -33),
                l === null)
            ) {
                if (q) {
                    if (
                        (n ? Oa(t) : _a(),
                        (l = tl)
                            ? ((l = kv(l, rt)),
                              (l = l !== null && l.data !== '&' ? l : null),
                              l !== null &&
                                  ((t.memoizedState = {
                                      dehydrated: l,
                                      treeContext:
                                          Ua !== null
                                              ? { id: qt, overflow: xt }
                                              : null,
                                      retryLane: 536870912,
                                      hydrationErrors: null,
                                  }),
                                  (a = Pr(l)),
                                  (a.return = t),
                                  (t.child = a),
                                  (Nl = t),
                                  (tl = null)))
                            : (l = null),
                        l === null)
                    )
                        throw Ra(t);
                    return (
                        Es(l) ? (t.lanes = 32) : (t.lanes = 536870912),
                        null
                    );
                }
                return (
                    (u = e.children),
                    (e = e.fallback),
                    n
                        ? (_a(),
                          (n = t.mode),
                          (u = sc({ mode: 'hidden', children: u }, n)),
                          (e = $a(e, n, a, null)),
                          (u.return = t),
                          (e.return = t),
                          (u.sibling = e),
                          (t.child = u),
                          (e = t.child),
                          (e.memoizedState = If(a)),
                          (e.childLanes = Pf(l, i, a)),
                          (t.memoizedState = Wf),
                          Jn(null, e))
                        : (Oa(t), ss(t, u))
                );
            }
            var f = l.memoizedState;
            if (f !== null) {
                var o = f.dehydrated;
                if (o !== null) return $h(l, t, u, i, e, o, f, a);
            }
            return n
                ? (_a(),
                  (n = e.fallback),
                  (u = t.mode),
                  (f = l.child),
                  (o = f.sibling),
                  (e = $t(f, { mode: 'hidden', children: e.children })),
                  (e.subtreeFlags = f.subtreeFlags & 1206910976),
                  o !== null
                      ? (n = $t(o, n))
                      : ((n = $a(n, u, a, null)), (n.flags |= 2)),
                  (n.return = t),
                  (e.return = t),
                  (e.sibling = n),
                  (t.child = e),
                  Jn(null, e),
                  (e = t.child),
                  (n = l.child.memoizedState),
                  n === null
                      ? (n = If(a))
                      : ((u = n.cachePool),
                        u !== null
                            ? ((f = ml._currentValue),
                              (u = u.parent !== f ? { parent: f, pool: f } : u))
                            : (u = e0()),
                        (n = { baseLanes: n.baseLanes | a, cachePool: u })),
                  (e.memoizedState = n),
                  (e.childLanes = Pf(l, i, a)),
                  (t.memoizedState = Wf),
                  Jn(l.child, e))
                : (Oa(t),
                  (a = l.child),
                  (l = a.sibling),
                  (a = $t(a, { mode: 'visible', children: e.children })),
                  (a.return = t),
                  (a.sibling = null),
                  l !== null &&
                      ((i = t.deletions),
                      i === null
                          ? ((t.deletions = [l]), (t.flags |= 16))
                          : i.push(l)),
                  (t.child = a),
                  (t.memoizedState = null),
                  a);
        }
        function ss(l, t) {
            return (
                (t = sc({ mode: 'visible', children: t }, l.mode)),
                (t.return = l),
                (l.child = t)
            );
        }
        function sc(l, t) {
            return ((l = Xl(22, l, null, t)), (l.lanes = 0), l);
        }
        function Ju(l, t, a) {
            return (
                ne(t, l.child, null, a),
                (l = ss(t, t.pendingProps.children)),
                (l.flags |= 2),
                (t.memoizedState = null),
                l
            );
        }
        function $h(l, t, a, e, n, u, i, f) {
            if (a)
                return t.flags & 256
                    ? (Oa(t), (t.flags &= -257), Ju(l, t, f))
                    : t.memoizedState !== null
                      ? (_a(), (t.child = l.child), (t.flags |= 128), null)
                      : (_a(),
                        (u = n.fallback),
                        (i = t.mode),
                        (n = sc({ mode: 'visible', children: n.children }, i)),
                        (u = $a(u, i, f, null)),
                        (u.flags |= 2),
                        (n.return = t),
                        (u.return = t),
                        (n.sibling = u),
                        (t.child = n),
                        ne(t, l.child, null, f),
                        (n = t.child),
                        (n.memoizedState = If(f)),
                        (n.childLanes = Pf(l, e, f)),
                        (t.memoizedState = Wf),
                        Jn(null, n));
            if ((Oa(t), Es(u))) {
                if (((e = u.nextSibling && u.nextSibling.dataset), e))
                    var o = e.dgst;
                return (
                    (e = o),
                    e !== '' &&
                        ((n = Error(p(419))),
                        (n.stack = ''),
                        (n.digest = e),
                        eu({ value: n, source: null, stack: null })),
                    Ju(l, t, f)
                );
            }
            if (
                (rl || te(l, t, f, !1), (e = (f & l.childLanes) !== 0), rl || e)
            ) {
                if (Ha.current !== null) return Ju(l, t, f);
                if (
                    ((e = W),
                    e !== null &&
                        ((n = zr(e, f)), n !== 0 && n !== i.retryLane))
                )
                    throw ((i.retryLane = n), de(l, n), Vl(e, l, n), os);
                return (Oo(u) || Ki(), Ju(l, t, f));
            }
            return Oo(u)
                ? ((t.flags |= 192), (t.child = l.child), null)
                : ((l = i.treeContext),
                  (tl = vt(u.nextSibling)),
                  (Nl = t),
                  (q = !0),
                  (Ta = null),
                  (rt = !1),
                  l !== null && t0(t, l),
                  (t = ss(t, n.children)),
                  (t.flags |= 134221824),
                  t);
        }
        function Tm(l, t, a) {
            l.lanes |= t;
            var e = l.alternate;
            (e !== null && (e.lanes |= t), fi(l.return, t, a));
        }
        function Em(l) {
            for (var t = null; l !== null; ) {
                var a = l.alternate;
                (a !== null && Bi(a) === null && (t = l), (l = l.sibling));
            }
            return t;
        }
        function ku(l, t, a, e, n, u) {
            var i = l.memoizedState;
            i === null
                ? (l.memoizedState = {
                      isBackwards: t,
                      rendering: null,
                      renderingStartTime: 0,
                      last: e,
                      tail: a,
                      tailMode: n,
                      treeForkCount: u,
                  })
                : ((i.isBackwards = t),
                  (i.rendering = null),
                  (i.renderingStartTime = 0),
                  (i.last = e),
                  (i.tail = a),
                  (i.tailMode = n),
                  (i.treeForkCount = u));
        }
        function nf(l) {
            var t = l.child;
            for (l.child = null; t !== null; ) {
                var a = t.sibling;
                ((t.sibling = l.child), (l.child = t), (t = a));
            }
        }
        function lo(l, t, a) {
            var e = t.pendingProps,
                n = e.revealOrder,
                u = e.tail;
            e = e.children;
            var i = Al.current;
            if (t.flags & 128) return (uu(t, i), null);
            var f = (i & 2) !== 0;
            if (
                (f ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
                uu(t, i),
                n === 'backwards' && l !== null
                    ? (nf(l), yl(l, t, e, a), nf(l))
                    : yl(l, t, e, a),
                (e = q ? au : 0),
                !f && l !== null && (l.flags & 128) !== 0)
            )
                l: for (l = t.child; l !== null; ) {
                    if (l.tag === 13) l.memoizedState !== null && Tm(l, a, t);
                    else if (l.tag === 19) Tm(l, a, t);
                    else if (l.child !== null) {
                        ((l.child.return = l), (l = l.child));
                        continue;
                    }
                    if (l === t) break l;
                    for (; l.sibling === null; ) {
                        if (l.return === null || l.return === t) break l;
                        l = l.return;
                    }
                    ((l.sibling.return = l.return), (l = l.sibling));
                }
            switch (n) {
                case 'backwards':
                    ((a = Em(t.child)),
                        a === null
                            ? ((n = t.child), (t.child = null))
                            : ((n = a.sibling), (a.sibling = null), nf(t)),
                        ku(t, !0, n, null, u, e));
                    break;
                case 'unstable_legacy-backwards':
                    for (a = null, n = t.child, t.child = null; n !== null; ) {
                        if (((l = n.alternate), l !== null && Bi(l) === null)) {
                            t.child = n;
                            break;
                        }
                        ((l = n.sibling), (n.sibling = a), (a = n), (n = l));
                    }
                    ku(t, !0, a, null, u, e);
                    break;
                case 'together':
                    ku(t, !1, null, null, void 0, e);
                    break;
                case 'independent':
                    t.memoizedState = null;
                    break;
                default:
                    ((a = Em(t.child)),
                        a === null
                            ? ((n = t.child), (t.child = null))
                            : ((n = a.sibling), (a.sibling = null)),
                        ku(t, !1, n, a, u, e));
            }
            return t.child;
        }
        function zm(l, t, a) {
            var e = t.pendingProps;
            return (ga(t, t.type, e.value), yl(l, t, e.children, a), t.child);
        }
        function aa(l, t, a) {
            if (
                (l !== null && (t.dependencies = l.dependencies),
                (Ya |= t.lanes),
                (a & t.childLanes) === 0)
            )
                if (l !== null) {
                    if ((te(l, t, a, !1), (a & t.childLanes) === 0))
                        return null;
                } else return null;
            if (l !== null && t.child !== l.child) throw Error(p(153));
            if (t.child !== null) {
                for (
                    l = t.child,
                        a = $t(l, l.pendingProps),
                        t.child = a,
                        a.return = t;
                    l.sibling !== null;
                )
                    ((l = l.sibling),
                        (a = a.sibling = $t(l, l.pendingProps)),
                        (a.return = t));
                a.sibling = null;
            }
            return t.child;
        }
        function ds(l, t) {
            return (l.lanes & t) !== 0
                ? !0
                : ((l = l.dependencies), !!(l !== null && Ui(l)));
        }
        function Wh(l, t, a) {
            switch (t.tag) {
                case 3:
                    (Ei(t, t.stateNode.containerInfo),
                        ga(t, ml, l.memoizedState.cache),
                        le());
                    break;
                case 27:
                case 5:
                    Af(t);
                    break;
                case 4:
                    Ei(t, t.stateNode.containerInfo);
                    break;
                case 10:
                    ga(t, t.type, t.memoizedProps.value);
                    break;
                case 31:
                    if (t.memoizedState !== null)
                        return ((t.flags |= 128), Lf(t), null);
                    break;
                case 13:
                    var e = t.memoizedState;
                    if (e !== null) {
                        if (e.dehydrated !== null)
                            return (Oa(t), (t.flags |= 128), null);
                        e = te(l, t, a, !1);
                        var n = t.child.childLanes;
                        return e || (a & n) !== 0
                            ? F0(l, t, a)
                            : (Oa(t),
                              (l = aa(l, t, a)),
                              l !== null ? l.sibling : null);
                    }
                    Oa(t);
                    break;
                case 19:
                    if (t.flags & 128) return lo(l, t, a);
                    if (
                        ((n = (l.flags & 128) !== 0),
                        (e = (a & t.childLanes) !== 0),
                        e || (te(l, t, a, !1), (e = (a & t.childLanes) !== 0)),
                        n)
                    ) {
                        if (e) return lo(l, t, a);
                        t.flags |= 128;
                    }
                    if (
                        ((n = t.memoizedState),
                        n !== null &&
                            ((n.rendering = null),
                            (n.tail = null),
                            (n.lastEffect = null)),
                        uu(t, Al.current),
                        e)
                    )
                        break;
                    return null;
                case 22:
                    return ((t.lanes = 0), k0(l, t, a, t.pendingProps));
                case 24:
                    ga(t, ml, l.memoizedState.cache);
            }
            return aa(l, t, a);
        }
        function $0(l, t, a) {
            if (l !== null)
                if (l.memoizedProps !== t.pendingProps) rl = !0;
                else {
                    if (!ds(l, a) && (t.flags & 128) === 0)
                        return ((rl = !1), Wh(l, t, a));
                    rl = (l.flags & 131072) !== 0;
                }
            else
                ((rl = !1),
                    q && (t.flags & 1048576) !== 0 && l0(t, au, t.index));
            switch (((t.lanes = 0), t.tag)) {
                case 16:
                    l: {
                        var e = t.pendingProps;
                        if (
                            ((l = wa(t.elementType)),
                            (t.type = l),
                            typeof l == 'function')
                        )
                            Zo(l)
                                ? ((e = ie(l, e)),
                                  (t.tag = 1),
                                  (t = pm(null, t, l, e, a)))
                                : ((t.tag = 0), (t = $f(null, t, l, e, a)));
                        else {
                            if (l != null) {
                                var n = l.$$typeof;
                                if (n === Do) {
                                    ((t.tag = 11), (t = ym(null, t, l, e, a)));
                                    break l;
                                } else if (n === Uo) {
                                    ((t.tag = 14), (t = hm(null, t, l, e, a)));
                                    break l;
                                } else if (n === Bt) {
                                    ((t.tag = 10),
                                        (t.type = l),
                                        (t = zm(null, t, a)));
                                    break l;
                                }
                            }
                            throw ((t = Of(l) || l), Error(p(306, t, '')));
                        }
                    }
                    return t;
                case 0:
                    return $f(l, t, t.type, t.pendingProps, a);
                case 1:
                    return (
                        (e = t.type),
                        (n = ie(e, t.pendingProps)),
                        pm(l, t, e, n, a)
                    );
                case 3:
                    l: {
                        if ((Ei(t, t.stateNode.containerInfo), l === null))
                            throw Error(p(387));
                        e = t.pendingProps;
                        var u = t.memoizedState;
                        ((n = u.element), Xf(l, t), wn(t, e, null, a));
                        var i = t.memoizedState;
                        if (
                            ((e = i.cache),
                            ga(t, ml, e),
                            e !== u.cache && jf(t, [ml], a, !0),
                            Ln(),
                            (e = i.element),
                            u.isDehydrated)
                        )
                            if (
                                ((u = {
                                    element: e,
                                    isDehydrated: !1,
                                    cache: i.cache,
                                }),
                                (t.updateQueue.baseState = u),
                                (t.memoizedState = u),
                                t.flags & 256)
                            ) {
                                t = Nm(l, t, e, a);
                                break l;
                            } else if (e !== n) {
                                ((n = mt(Error(p(424)), t)),
                                    eu(n),
                                    (t = Nm(l, t, e, a)));
                                break l;
                            } else
                                for (
                                    l = t.stateNode.containerInfo,
                                        l.nodeType === 9
                                            ? (l = l.body)
                                            : (l =
                                                  l.nodeName === 'HTML'
                                                      ? l.ownerDocument.body
                                                      : l),
                                        tl = vt(l.firstChild),
                                        Nl = t,
                                        q = !0,
                                        Ta = null,
                                        rt = !0,
                                        a = i0(t, null, e, a),
                                        t.child = a;
                                    a;
                                )
                                    ((a.flags = (a.flags & -3) | 134221824),
                                        (a = a.sibling));
                        else {
                            if ((le(), e === n)) {
                                t = aa(l, t, a);
                                break l;
                            }
                            yl(l, t, e, a);
                        }
                        t = t.child;
                    }
                    return t;
                case 26:
                    return (
                        Oe(l, t),
                        l === null
                            ? (a = Wm(t.type, null, t.pendingProps, null))
                                ? (t.memoizedState = a)
                                : q ||
                                  (t.stateNode = jv(
                                      t.type,
                                      t.pendingProps,
                                      Na.current,
                                      t,
                                  ))
                            : (t.memoizedState = Wm(
                                  t.type,
                                  l.memoizedProps,
                                  t.pendingProps,
                                  l.memoizedState,
                              )),
                        null
                    );
                case 27:
                    return (
                        Af(t),
                        l === null &&
                            q &&
                            ((e = t.stateNode =
                                Fv(t.type, t.pendingProps, Na.current)),
                            (Nl = t),
                            (rt = !0),
                            (n = tl),
                            xa(t.type)
                                ? ((_o = n), (tl = vt(e.firstChild)))
                                : (tl = n)),
                        yl(l, t, t.pendingProps.children, a),
                        Oe(l, t),
                        l === null && (t.flags |= 4194304),
                        t.child
                    );
                case 5:
                    return (
                        l === null &&
                            q &&
                            ((n = e = tl) &&
                                ((e = Zg(e, t.type, t.pendingProps, rt)),
                                e !== null
                                    ? ((t.stateNode = e),
                                      (Nl = t),
                                      (tl = vt(e.firstChild)),
                                      (rt = !1),
                                      (n = !0))
                                    : (n = !1)),
                            n || Ra(t)),
                        Af(t),
                        (n = t.type),
                        (u = t.pendingProps),
                        (i = l !== null ? l.memoizedProps : null),
                        (e = u.children),
                        To(n, u)
                            ? (e = null)
                            : i !== null && To(n, i) && (t.flags |= 32),
                        t.memoizedState !== null &&
                            ((n = Io(l, t, Qh, null, null, a)),
                            (cn._currentValue = n)),
                        Oe(l, t),
                        yl(l, t, e, a),
                        t.child
                    );
                case 6:
                    return (
                        l === null &&
                            q &&
                            ((l = a = tl) &&
                                ((a = Lg(a, t.pendingProps, rt)),
                                a !== null
                                    ? ((t.stateNode = a),
                                      (Nl = t),
                                      (tl = null),
                                      (l = !0))
                                    : (l = !1)),
                            l || Ra(t)),
                        null
                    );
                case 13:
                    return F0(l, t, a);
                case 4:
                    return (
                        Ei(t, t.stateNode.containerInfo),
                        (e = t.pendingProps),
                        l === null
                            ? (t.child = ne(t, null, e, a))
                            : yl(l, t, e, a),
                        t.child
                    );
                case 11:
                    return ym(l, t, t.type, t.pendingProps, a);
                case 7:
                    return (
                        (e = t.pendingProps),
                        Oe(l, t),
                        yl(l, t, e, a),
                        t.child
                    );
                case 8:
                    return (yl(l, t, t.pendingProps.children, a), t.child);
                case 12:
                    return (yl(l, t, t.pendingProps.children, a), t.child);
                case 10:
                    return zm(l, t, a);
                case 9:
                    return (
                        (n = t.type._context),
                        (e = t.pendingProps.children),
                        ae(t),
                        (n = Ol(n)),
                        (e = e(n)),
                        (t.flags |= 1),
                        yl(l, t, e, a),
                        t.child
                    );
                case 14:
                    return hm(l, t, t.type, t.pendingProps, a);
                case 15:
                    return J0(l, t, t.type, t.pendingProps, a);
                case 19:
                    return lo(l, t, a);
                case 31:
                    return Fh(l, t, a);
                case 22:
                    return k0(l, t, a, t.pendingProps);
                case 24:
                    return (
                        ae(t),
                        (e = Ol(ml)),
                        l === null
                            ? ((n = Ko()),
                              n === null &&
                                  ((n = W),
                                  (u = wo()),
                                  (n.pooledCache = u),
                                  u.refCount++,
                                  u !== null && (n.pooledCacheLanes |= a),
                                  (n = u)),
                              (t.memoizedState = { parent: e, cache: n }),
                              ko(t),
                              ga(t, ml, n))
                            : ((l.lanes & a) !== 0 &&
                                  (Xf(l, t), wn(t, null, null, a), Ln()),
                              (n = l.memoizedState),
                              (u = t.memoizedState),
                              n.parent !== e
                                  ? ((n = { parent: e, cache: e }),
                                    (t.memoizedState = n),
                                    t.lanes === 0 &&
                                        (t.memoizedState =
                                            t.updateQueue.baseState =
                                                n),
                                    ga(t, ml, e))
                                  : ((e = u.cache),
                                    ga(t, ml, e),
                                    e !== n.cache && jf(t, [ml], a, !0))),
                        yl(l, t, t.pendingProps.children, a),
                        t.child
                    );
                case 30:
                    return (
                        t.stateNode === null &&
                            (t.stateNode = {
                                autoName: null,
                                paired: null,
                                clones: null,
                                ref: null,
                            }),
                        (e = t.pendingProps),
                        e.name != null && e.name !== 'auto'
                            ? (t.flags |= l === null ? 18882560 : 18874368)
                            : q && nc(t),
                        l !== null && l.memoizedProps.name !== e.name
                            ? (t.flags |= 4194816)
                            : Oe(l, t),
                        yl(l, t, e.children, a),
                        t.child
                    );
                case 29:
                    throw t.pendingProps;
            }
            throw Error(p(156, t.tag));
        }
        function Jt(l) {
            l.flags |= 4;
        }
        function uf(l, t, a, e, n) {
            var u;
            if (
                ((u = (l.mode & 32) !== 0) &&
                    (u =
                        a === null
                            ? lr(t, e)
                            : lr(t, e) &&
                              (e.src !== a.src || e.srcSet !== a.srcSet)),
                u)
            ) {
                if (((l.flags |= 16777216), (n & 335544128) === n))
                    if (l.stateNode.complete) l.flags |= 8192;
                    else if (Ov()) l.flags |= 8192;
                    else throw ((Ia = Ri), Jo);
            } else l.flags &= -16777217;
        }
        function Om(l, t) {
            if (t.type !== 'stylesheet' || (t.state.loading & 4) !== 0)
                l.flags &= -16777217;
            else if (((l.flags |= 16777216), !Pv(t)))
                if (Ov()) l.flags |= 8192;
                else throw ((Ia = Ri), Jo);
        }
        function Fu(l, t) {
            (t !== null && (l.flags |= 4),
                l.flags & 16384 &&
                    ((t = l.tag !== 22 ? Nr() : 536870912),
                    (l.lanes |= t),
                    (ln |= t)));
        }
        function Dn(l, t) {
            if (!q)
                switch (l.tailMode) {
                    case 'visible':
                        break;
                    case 'collapsed':
                        for (var a = l.tail, e = null; a !== null; )
                            (a.alternate !== null && (e = a), (a = a.sibling));
                        e === null
                            ? t || l.tail === null
                                ? (l.tail = null)
                                : (l.tail.sibling = null)
                            : (e.sibling = null);
                        break;
                    default:
                        for (t = l.tail, a = null; t !== null; )
                            (t.alternate !== null && (a = t), (t = t.sibling));
                        a === null ? (l.tail = null) : (a.sibling = null);
                }
        }
        function ll(l) {
            var t = l.alternate !== null && l.alternate.child === l.child,
                a = 0,
                e = 0;
            if (t)
                for (var n = l.child; n !== null; )
                    ((a |= n.lanes | n.childLanes),
                        (e |= n.subtreeFlags & 1206910976),
                        (e |= n.flags & 1206910976),
                        (n.return = l),
                        (n = n.sibling));
            else
                for (n = l.child; n !== null; )
                    ((a |= n.lanes | n.childLanes),
                        (e |= n.subtreeFlags),
                        (e |= n.flags),
                        (n.return = l),
                        (n = n.sibling));
            return ((l.subtreeFlags |= e), (l.childLanes = a), t);
        }
        function Ih(l, t, a) {
            var e = t.pendingProps;
            switch ((Lo(t), t.tag)) {
                case 16:
                case 15:
                case 0:
                case 11:
                case 7:
                case 8:
                case 12:
                case 9:
                case 14:
                    return (ll(t), null);
                case 1:
                    return (ll(t), null);
                case 3:
                    return (
                        (a = t.stateNode),
                        (e = null),
                        l !== null && (e = l.memoizedState.cache),
                        t.memoizedState.cache !== e && (t.flags |= 2048),
                        Wt(ml),
                        $e(),
                        a.pendingContext &&
                            ((a.context = a.pendingContext),
                            (a.pendingContext = null)),
                        (l === null || l.child === null) &&
                            (Ee(t)
                                ? Jt(t)
                                : l === null ||
                                  (l.memoizedState.isDehydrated &&
                                      (t.flags & 256) === 0) ||
                                  ((t.flags |= 1024), lf())),
                        ll(t),
                        null
                    );
                case 26:
                    var n = t.type,
                        u = t.memoizedState;
                    return (
                        l === null
                            ? (Jt(t),
                              u !== null
                                  ? (ll(t), Om(t, u))
                                  : (ll(t), uf(t, n, null, e, a)))
                            : u
                              ? u !== l.memoizedState
                                  ? (Jt(t), ll(t), Om(t, u))
                                  : (ll(t), (t.flags &= -16777217))
                              : ((l = l.memoizedProps),
                                l !== e && Jt(t),
                                ll(t),
                                uf(t, n, l, e, a)),
                        null
                    );
                case 27:
                    if (
                        (zi(t),
                        (a = Na.current),
                        (n = t.type),
                        l !== null && t.stateNode != null)
                    )
                        l.memoizedProps !== e && Jt(t);
                    else {
                        if (!e) {
                            if (t.stateNode === null) throw Error(p(166));
                            return (ll(t), (t.subtreeFlags &= -33554433), null);
                        }
                        ((l = Gt.current),
                            Ee(t)
                                ? Id(t, l)
                                : ((l = Fv(n, e, a)),
                                  (t.stateNode = l),
                                  Jt(t)));
                    }
                    return (ll(t), (t.subtreeFlags &= -33554433), null);
                case 5:
                    if (
                        (zi(t), (n = t.type), l !== null && t.stateNode != null)
                    )
                        l.memoizedProps !== e && Jt(t);
                    else {
                        if (!e) {
                            if (t.stateNode === null) throw Error(p(166));
                            return (ll(t), (t.subtreeFlags &= -33554433), null);
                        }
                        if (((u = Gt.current), Ee(t))) Id(t, u);
                        else {
                            var i = ou(Na.current);
                            switch (u) {
                                case 1:
                                    u = i.createElementNS(
                                        atob(
                                            'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                        ),
                                        n,
                                    );
                                    break;
                                case 2:
                                    u = i.createElementNS(
                                        atob(
                                            'aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA==',
                                        ),
                                        n,
                                    );
                                    break;
                                default:
                                    switch (n) {
                                        case 'svg':
                                            u = i.createElementNS(
                                                atob(
                                                    'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                                ),
                                                n,
                                            );
                                            break;
                                        case 'math':
                                            u = i.createElementNS(
                                                atob(
                                                    'aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA==',
                                                ),
                                                n,
                                            );
                                            break;
                                        case 'script':
                                            ((u = i.createElement('div')),
                                                (u.innerHTML =
                                                    '<script><\/script>'),
                                                (u = u.removeChild(
                                                    u.firstChild,
                                                )));
                                            break;
                                        case 'select':
                                            ((u =
                                                typeof e.is == 'string'
                                                    ? i.createElement(
                                                          'select',
                                                          { is: e.is },
                                                      )
                                                    : i.createElement(
                                                          'select',
                                                      )),
                                                e.multiple
                                                    ? (u.multiple = !0)
                                                    : e.size &&
                                                      (u.size = e.size));
                                            break;
                                        default:
                                            u =
                                                typeof e.is == 'string'
                                                    ? i.createElement(n, {
                                                          is: e.is,
                                                      })
                                                    : i.createElement(n);
                                    }
                            }
                            ((u[zl] = t), (u[Ll] = e));
                            l: for (i = t.child; i !== null; ) {
                                if (i.tag === 5 || i.tag === 6)
                                    u.appendChild(i.stateNode);
                                else if (
                                    i.tag !== 4 &&
                                    i.tag !== 27 &&
                                    i.child !== null
                                ) {
                                    ((i.child.return = i), (i = i.child));
                                    continue;
                                }
                                if (i === t) break l;
                                for (; i.sibling === null; ) {
                                    if (i.return === null || i.return === t)
                                        break l;
                                    i = i.return;
                                }
                                ((i.sibling.return = i.return),
                                    (i = i.sibling));
                            }
                            t.stateNode = u;
                            l: switch ((Cl(u, n, e), n)) {
                                case 'button':
                                case 'input':
                                case 'select':
                                case 'textarea':
                                    e = !!e.autoFocus;
                                    break l;
                                case 'img':
                                    e = !0;
                                    break l;
                                default:
                                    e = !1;
                            }
                            e && Jt(t);
                        }
                    }
                    return (
                        ll(t),
                        (t.subtreeFlags &= -33554433),
                        uf(
                            t,
                            t.type,
                            l === null ? null : l.memoizedProps,
                            t.pendingProps,
                            a,
                        ),
                        null
                    );
                case 6:
                    if (l && t.stateNode != null)
                        l.memoizedProps !== e && Jt(t);
                    else {
                        if (typeof e != 'string' && t.stateNode === null)
                            throw Error(p(166));
                        if (((l = Na.current), Ee(t))) {
                            if (
                                ((l = t.stateNode),
                                (a = t.memoizedProps),
                                (e = null),
                                (n = Nl),
                                n !== null)
                            )
                                switch (n.tag) {
                                    case 27:
                                    case 5:
                                        e = n.memoizedProps;
                                }
                            ((l[zl] = t),
                                (l = !!(
                                    l.nodeValue === a ||
                                    (e !== null &&
                                        e.suppressHydrationWarning === !0) ||
                                    xv(l.nodeValue, a)
                                )),
                                l || Ra(t, !0));
                        } else
                            ((l = ou(l).createTextNode(e)),
                                (l[zl] = t),
                                (t.stateNode = l));
                    }
                    return (ll(t), null);
                case 31:
                    if (
                        ((a = t.memoizedState),
                        l === null || l.memoizedState !== null)
                    ) {
                        if (((e = Ee(t)), a !== null)) {
                            if (l === null) {
                                if (!e) throw Error(p(318));
                                if (
                                    ((l = t.memoizedState),
                                    (l = l !== null ? l.dehydrated : null),
                                    !l)
                                )
                                    throw Error(p(557));
                                l[zl] = t;
                            } else
                                (le(),
                                    (t.flags & 128) === 0 &&
                                        (t.memoizedState = null),
                                    (t.flags |= 4));
                            (ll(t), (l = !1));
                        } else
                            ((a = lf()),
                                l !== null &&
                                    l.memoizedState !== null &&
                                    (l.memoizedState.hydrationErrors = a),
                                (l = !0));
                        if (!l)
                            return t.flags & 256 ? (Jl(t), t) : (Jl(t), null);
                        if ((t.flags & 128) !== 0) throw Error(p(558));
                    }
                    return (ll(t), null);
                case 13:
                    if (
                        ((e = t.memoizedState),
                        l === null ||
                            (l.memoizedState !== null &&
                                l.memoizedState.dehydrated !== null))
                    ) {
                        if (
                            ((n = Ee(t)), e !== null && e.dehydrated !== null)
                        ) {
                            if (l === null) {
                                if (!n) throw Error(p(318));
                                if (
                                    ((n = t.memoizedState),
                                    (n = n !== null ? n.dehydrated : null),
                                    !n)
                                )
                                    throw Error(p(317));
                                n[zl] = t;
                            } else
                                (le(),
                                    (t.flags & 128) === 0 &&
                                        (t.memoizedState = null),
                                    (t.flags |= 4));
                            (ll(t), (n = !1));
                        } else
                            ((n = lf()),
                                l !== null &&
                                    l.memoizedState !== null &&
                                    (l.memoizedState.hydrationErrors = n),
                                (n = !0));
                        if (!n)
                            return t.flags & 256 ? (Jl(t), t) : (Jl(t), null);
                    }
                    return (
                        Jl(t),
                        (t.flags & 128) !== 0
                            ? ((t.lanes = a), t)
                            : ((a = e !== null),
                              (l = l !== null && l.memoizedState !== null),
                              a &&
                                  ((e = t.child),
                                  (n = null),
                                  e.alternate !== null &&
                                      e.alternate.memoizedState !== null &&
                                      e.alternate.memoizedState.cachePool !==
                                          null &&
                                      (n =
                                          e.alternate.memoizedState.cachePool
                                              .pool),
                                  (u = null),
                                  e.memoizedState !== null &&
                                      e.memoizedState.cachePool !== null &&
                                      (u = e.memoizedState.cachePool.pool),
                                  u !== n && (e.flags |= 2048)),
                              a !== l && a && (t.child.flags |= 8192),
                              Fu(t, t.updateQueue),
                              ll(t),
                              null)
                    );
                case 4:
                    return (
                        $e(),
                        l === null && ps(t.stateNode.containerInfo),
                        (t.flags |= 67108864),
                        ll(t),
                        null
                    );
                case 10:
                    return (Wt(t.type), ll(t), null);
                case 19:
                    if (($o(t), (e = t.memoizedState), e === null))
                        return (ll(t), null);
                    if (
                        ((n = (t.flags & 128) !== 0),
                        (u = e.rendering),
                        u === null)
                    )
                        if (n) Dn(e, !1);
                        else {
                            if (
                                ol !== 0 ||
                                (l !== null && (l.flags & 128) !== 0)
                            )
                                for (l = t.child; l !== null; ) {
                                    if (((u = Bi(l)), u !== null)) {
                                        for (
                                            t.flags |= 128,
                                                Dn(e, !1),
                                                l = u.updateQueue,
                                                t.updateQueue = l,
                                                Fu(t, l),
                                                t.subtreeFlags = 0,
                                                l = a,
                                                a = t.child;
                                            a !== null;
                                        )
                                            (Ir(a, l), (a = a.sibling));
                                        return (
                                            uu(t, (Al.current & 1) | 2),
                                            q && kt(t, e.treeForkCount),
                                            t.child
                                        );
                                    }
                                    l = l.sibling;
                                }
                            e.tail !== null &&
                                $l() > Li &&
                                ((t.flags |= 128),
                                (n = !0),
                                Dn(e, !1),
                                (t.lanes = 4194304));
                        }
                    else {
                        if (!n)
                            if (((l = Bi(u)), l !== null)) {
                                if (
                                    ((t.flags |= 128),
                                    (n = !0),
                                    (l = l.updateQueue),
                                    (t.updateQueue = l),
                                    Fu(t, l),
                                    Dn(e, !0),
                                    e.tail === null &&
                                        e.tailMode !== 'collapsed' &&
                                        e.tailMode !== 'visible' &&
                                        !u.alternate &&
                                        !q)
                                )
                                    return (ll(t), null);
                            } else
                                2 * $l() - e.renderingStartTime > Li &&
                                    a !== 536870912 &&
                                    ((t.flags |= 128),
                                    (n = !0),
                                    Dn(e, !1),
                                    (t.lanes = 4194304));
                        e.isBackwards
                            ? ((u.sibling = t.child), (t.child = u))
                            : ((l = e.last),
                              l !== null ? (l.sibling = u) : (t.child = u),
                              (e.last = u));
                    }
                    if (e.tail !== null) {
                        l = e.tail;
                        l: {
                            for (a = l; a !== null; ) {
                                if (a.alternate !== null) {
                                    a = !1;
                                    break l;
                                }
                                a = a.sibling;
                            }
                            a = !0;
                        }
                        return (
                            (e.rendering = l),
                            (e.tail = l.sibling),
                            (e.renderingStartTime = $l()),
                            (l.sibling = null),
                            (u = Al.current),
                            (u = n ? (u & 1) | 2 : u & 1),
                            e.tailMode === 'visible' ||
                            e.tailMode === 'collapsed' ||
                            !a ||
                            q
                                ? uu(t, u)
                                : ((a = u),
                                  al(Ml, t),
                                  al(Al, a),
                                  Rl === null && (Rl = t)),
                            q && kt(t, e.treeForkCount),
                            l
                        );
                    }
                    return (ll(t), null);
                case 22:
                case 23:
                    return (
                        Jl(t),
                        Fo(),
                        (e = t.memoizedState !== null),
                        l !== null
                            ? (l.memoizedState !== null) !== e &&
                              (t.flags |= 8192)
                            : e && (t.flags |= 8192),
                        e
                            ? (a & 536870912) !== 0 &&
                              (t.flags & 128) === 0 &&
                              (ll(t), t.subtreeFlags & 6 && (t.flags |= 8192))
                            : ll(t),
                        (a = t.updateQueue),
                        a !== null && Fu(t, a.retryQueue),
                        (a = null),
                        l !== null &&
                            l.memoizedState !== null &&
                            l.memoizedState.cachePool !== null &&
                            (a = l.memoizedState.cachePool.pool),
                        (e = null),
                        t.memoizedState !== null &&
                            t.memoizedState.cachePool !== null &&
                            (e = t.memoizedState.cachePool.pool),
                        e !== a && (t.flags |= 2048),
                        l !== null && _l(Wa),
                        null
                    );
                case 24:
                    return (
                        (a = null),
                        l !== null && (a = l.memoizedState.cache),
                        t.memoizedState.cache !== a && (t.flags |= 2048),
                        Wt(ml),
                        ll(t),
                        null
                    );
                case 25:
                    return null;
                case 30:
                    return ((t.flags |= 33554432), ll(t), null);
            }
            throw Error(p(156, t.tag));
        }
        function Ph(l, t) {
            switch ((Lo(t), t.tag)) {
                case 1:
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 3:
                    return (
                        Wt(ml),
                        $e(),
                        (l = t.flags),
                        (l & 65536) !== 0 && (l & 128) === 0
                            ? ((t.flags = (l & -65537) | 128), t)
                            : null
                    );
                case 26:
                case 27:
                case 5:
                    return (zi(t), null);
                case 31:
                    if (t.memoizedState !== null) {
                        if ((Jl(t), t.alternate === null)) throw Error(p(340));
                        le();
                    }
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 13:
                    if (
                        (Jl(t),
                        (l = t.memoizedState),
                        l !== null && l.dehydrated !== null)
                    ) {
                        if (t.alternate === null) throw Error(p(340));
                        le();
                    }
                    return (
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 19:
                    return (
                        $o(t),
                        (l = t.flags),
                        l & 65536
                            ? ((t.flags = (l & -65537) | 128),
                              (l = t.memoizedState),
                              l !== null &&
                                  ((l.rendering = null), (l.tail = null)),
                              (t.flags |= 4),
                              t)
                            : null
                    );
                case 4:
                    return ($e(), null);
                case 10:
                    return (Wt(t.type), null);
                case 22:
                case 23:
                    return (
                        Jl(t),
                        Fo(),
                        l !== null && _l(Wa),
                        (l = t.flags),
                        l & 65536 ? ((t.flags = (l & -65537) | 128), t) : null
                    );
                case 24:
                    return (Wt(ml), null);
                case 25:
                    return null;
                default:
                    return null;
            }
        }
        function W0(l, t) {
            switch ((Lo(t), t.tag)) {
                case 3:
                    (Wt(ml), $e());
                    break;
                case 26:
                case 27:
                case 5:
                    zi(t);
                    break;
                case 4:
                    $e();
                    break;
                case 31:
                    t.memoizedState !== null && Jl(t);
                    break;
                case 13:
                    Jl(t);
                    break;
                case 19:
                    $o(t);
                    break;
                case 10:
                    Wt(t.type);
                    break;
                case 22:
                case 23:
                    (Jl(t), Fo(), l !== null && _l(Wa));
                    break;
                case 24:
                    Wt(ml);
            }
        }
        function Tu(l, t) {
            try {
                var a = t.updateQueue,
                    e = a !== null ? a.lastEffect : null;
                if (e !== null) {
                    var n = e.next;
                    a = n;
                    do {
                        if ((a.tag & l) === l) {
                            e = void 0;
                            var u = a.create,
                                i = a.inst;
                            ((e = u()), (i.destroy = e));
                        }
                        a = a.next;
                    } while (a !== n);
                }
            } catch (f) {
                k(t, t.return, f);
            }
        }
        function Ba(l, t, a) {
            try {
                var e = t.updateQueue,
                    n = e !== null ? e.lastEffect : null;
                if (n !== null) {
                    var u = n.next;
                    e = u;
                    do {
                        if ((e.tag & l) === l) {
                            var i = e.inst,
                                f = i.destroy;
                            if (f !== void 0) {
                                ((i.destroy = void 0), (n = t));
                                var o = a,
                                    m = f;
                                try {
                                    m();
                                } catch (g) {
                                    k(n, o, g);
                                }
                            }
                        }
                        e = e.next;
                    } while (e !== u);
                }
            } catch (g) {
                k(t, t.return, g);
            }
        }
        function I0(l) {
            var t = l.updateQueue;
            if (t !== null) {
                var a = l.stateNode;
                try {
                    f0(t, a);
                } catch (e) {
                    k(l, l.return, e);
                }
            }
        }
        function P0(l, t, a) {
            ((a.props = ie(l.type, l.memoizedProps)),
                (a.state = l.memoizedState));
            try {
                a.componentWillUnmount();
            } catch (e) {
                k(l, t, e);
            }
        }
        function Rt(l, t) {
            try {
                var a = l.ref;
                if (a !== null) {
                    switch (l.tag) {
                        case 26:
                        case 27:
                        case 5:
                            var e = l.stateNode;
                            break;
                        case 30:
                            var n = l.stateNode,
                                u = Pt(l.memoizedProps, n);
                            ((n.ref === null || n.ref.name !== u) &&
                                (n.ref = Zv(u)),
                                (e = n.ref));
                            break;
                        case 7:
                            if (l.stateNode === null) {
                                var i = new tt(l);
                                (Zl(l.child, !1, Xg, i, void 0, void 0),
                                    (l.stateNode = i));
                            }
                            e = l.stateNode;
                            break;
                        default:
                            e = l.stateNode;
                    }
                    typeof a == 'function'
                        ? (l.refCleanup = a(e))
                        : (a.current = e);
                }
            } catch (f) {
                k(l, t, f);
            }
        }
        function El(l, t) {
            var a = l.ref,
                e = l.refCleanup;
            if (a !== null)
                if (typeof e == 'function')
                    try {
                        e();
                    } catch (n) {
                        k(l, t, n);
                    } finally {
                        ((l.refCleanup = null),
                            (l = l.alternate),
                            l != null && (l.refCleanup = null));
                    }
                else if (typeof a == 'function')
                    try {
                        a(null);
                    } catch (n) {
                        k(l, t, n);
                    }
                else a.current = null;
        }
        function ji(l, t) {
            if (
                (l.tag === 5 || l.tag === 27 || l.tag === 6) &&
                l.alternate === null &&
                t !== null
            )
                for (var a = 0; a < t.length; a++) Jv(l.stateNode, t[a]);
        }
        function _m(l) {
            for (
                var t = l.return;
                t !== null && (rs(t) && Jv(l.stateNode, t.stateNode), !ms(t));
            )
                t = t.return;
        }
        function kn(l) {
            for (
                var t = l.return;
                t !== null && (rs(t) && Vg(l.stateNode, t.stateNode), !ms(t));
            )
                t = t.return;
        }
        function ms(l) {
            return l.tag === 5 || l.tag === 3 || l.tag === 27;
        }
        function rs(l) {
            return l && l.tag === 7 && l.stateNode !== null;
        }
        function to(l) {
            var t = l.type,
                a = l.memoizedProps,
                e = l.stateNode;
            try {
                l: switch (t) {
                    case 'button':
                    case 'input':
                    case 'select':
                    case 'textarea':
                        a.autoFocus && e.focus();
                        break l;
                    case 'img':
                        a.src
                            ? (e.src = a.src)
                            : a.srcSet && (e.srcset = a.srcSet);
                }
            } catch (n) {
                k(l, l.return, n);
            }
        }
        function cf(l, t, a) {
            try {
                var e = l.stateNode;
                (Eg(e, l.type, a, t), (e[Ll] = t));
            } catch (n) {
                k(l, l.return, n);
            }
        }
        function lv(l) {
            return (
                l.tag === 5 ||
                l.tag === 3 ||
                l.tag === 26 ||
                (l.tag === 27 && xa(l.type)) ||
                l.tag === 4
            );
        }
        function ff(l) {
            l: for (;;) {
                for (; l.sibling === null; ) {
                    if (l.return === null || lv(l.return)) return null;
                    l = l.return;
                }
                for (
                    l.sibling.return = l.return, l = l.sibling;
                    l.tag !== 5 && l.tag !== 6 && l.tag !== 18;
                ) {
                    if (
                        (l.tag === 27 && xa(l.type)) ||
                        l.flags & 2 ||
                        l.child === null ||
                        l.tag === 4
                    )
                        continue l;
                    ((l.child.return = l), (l = l.child));
                }
                if (!(l.flags & 2)) return l.stateNode;
            }
        }
        function ao(l, t, a, e) {
            var n = l.tag;
            if (n === 5 || n === 6)
                ((n = l.stateNode),
                    t
                        ? (a.nodeType === 9
                              ? a.body
                              : a.nodeName === 'HTML'
                                ? a.ownerDocument.body
                                : a
                          ).insertBefore(n, t)
                        : ((t =
                              a.nodeType === 9
                                  ? a.body
                                  : a.nodeName === 'HTML'
                                    ? a.ownerDocument.body
                                    : a),
                          t.appendChild(n),
                          (a = a._reactRootContainer),
                          a != null || t.onclick !== null || (t.onclick = Yt)),
                    ji(l, e),
                    (V = !0));
            else if (
                n !== 4 &&
                (n === 27 &&
                    (ji(l, e),
                    (e = null),
                    xa(l.type) && ((a = l.stateNode), (t = null))),
                (l = l.child),
                l !== null)
            )
                for (ao(l, t, a, e), l = l.sibling; l !== null; )
                    (ao(l, t, a, e), (l = l.sibling));
        }
        function Qi(l, t, a, e) {
            var n = l.tag;
            if (n === 5 || n === 6)
                ((n = l.stateNode),
                    t ? a.insertBefore(n, t) : a.appendChild(n),
                    ji(l, e),
                    (V = !0));
            else if (
                n !== 4 &&
                (n === 27 &&
                    (ji(l, e), (e = null), xa(l.type) && (a = l.stateNode)),
                (l = l.child),
                l !== null)
            )
                for (Qi(l, t, a, e), l = l.sibling; l !== null; )
                    (Qi(l, t, a, e), (l = l.sibling));
        }
        function tv(l) {
            var t = l.stateNode,
                a = l.memoizedProps;
            try {
                for (var e = l.type, n = t.attributes; n.length; )
                    t.removeAttributeNode(n[0]);
                (Cl(t, e, a), (t[zl] = l), (t[Ll] = a));
            } catch (u) {
                k(l, l.return, u);
            }
        }
        var Xi = !1,
            kl = null;
        function Am(l) {
            (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (Xi = !0);
        }
        var Ht = null;
        function Cm() {
            var l = Ht;
            return ((Ht = null), l);
        }
        var Ql = 0;
        function rn(l, t, a, e, n) {
            return ((Ql = 0), av(l.child, t, a, e, n));
        }
        function av(l, t, a, e, n) {
            for (var u = !1; l !== null; ) {
                if (l.tag === 5) {
                    var i = l.stateNode;
                    if (e !== null) {
                        var f = Eo(i);
                        (e.push(f), f.view && (u = !0));
                    } else u || (Eo(i).view && (u = !0));
                    ((Xi = !0), Qv(i, Ql === 0 ? t : t + '_' + Ql, a), Ql++);
                } else
                    (l.tag !== 22 || l.memoizedState === null) &&
                        ((l.tag === 30 && n) ||
                            (av(l.child, t, a, e, n) && (u = !0)));
                l = l.sibling;
            }
            return u;
        }
        function Qt(l, t) {
            for (; l !== null; )
                (l.tag === 5
                    ? Xv(l.stateNode, l.memoizedProps)
                    : (l.tag !== 22 || l.memoizedState === null) &&
                      ((l.tag === 30 && t) || Qt(l.child, t)),
                    (l = l.sibling));
        }
        function ri(l) {
            if ((l.subtreeFlags & 18874368) !== 0)
                for (l = l.child; l !== null; ) {
                    if (
                        (l.tag !== 22 || l.memoizedState === null) &&
                        (ri(l),
                        l.tag === 30 &&
                            (l.flags & 18874368) !== 0 &&
                            l.stateNode.paired)
                    ) {
                        var t = l.memoizedProps;
                        if (t.name == null || t.name === 'auto')
                            throw Error(p(544));
                        var a = t.name;
                        ((t = ua(t.default, t.share)),
                            t !== 'none' &&
                                (rn(l, a, t, null, !1) || Qt(l.child, !1)));
                    }
                    l = l.sibling;
                }
        }
        function eo(l, t) {
            if (l.tag === 30) {
                var a = l.stateNode,
                    e = l.memoizedProps,
                    n = Pt(e, a),
                    u = ua(e.default, a.paired ? e.share : e.enter);
                u !== 'none'
                    ? rn(l, n, u, null, !1)
                        ? (ri(l), a.paired || t || tn(l, e.onEnter))
                        : Qt(l.child, !1)
                    : ri(l);
            } else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (eo(l, t), (l = l.sibling));
            else ri(l);
        }
        function no(l) {
            if (kl !== null && kl.size !== 0) {
                var t = kl;
                if ((l.subtreeFlags & 18874368) !== 0)
                    for (l = l.child; l !== null; ) {
                        if (l.tag !== 22 || l.memoizedState === null) {
                            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                                var a = l.memoizedProps,
                                    e = a.name;
                                if (e != null && e !== 'auto') {
                                    var n = t.get(e);
                                    if (n !== void 0) {
                                        var u = ua(a.default, a.share);
                                        if (
                                            (u !== 'none' &&
                                                (rn(l, e, u, null, !1)
                                                    ? ((u = l.stateNode),
                                                      (n.paired = u),
                                                      (u.paired = n),
                                                      tn(l, a.onShare))
                                                    : Qt(l.child, !1)),
                                            t.delete(e),
                                            t.size === 0)
                                        )
                                            break;
                                    }
                                }
                            }
                            no(l);
                        }
                        l = l.sibling;
                    }
            }
        }
        function uo(l) {
            if (l.tag === 30) {
                var t = l.memoizedProps,
                    a = Pt(t, l.stateNode),
                    e = kl !== null ? kl.get(a) : void 0,
                    n = ua(t.default, e !== void 0 ? t.share : t.exit);
                (n !== 'none' &&
                    (rn(l, a, n, null, !1)
                        ? e !== void 0
                            ? ((n = l.stateNode),
                              (e.paired = n),
                              (n.paired = e),
                              kl.delete(a),
                              tn(l, t.onShare))
                            : tn(l, t.onExit)
                        : Qt(l.child, !1)),
                    kl !== null && no(l));
            } else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (uo(l), (l = l.sibling));
            else kl !== null && no(l);
        }
        function ev(l) {
            for (l = l.child; l !== null; ) {
                if (l.tag === 30) {
                    var t = l.memoizedProps,
                        a = Pt(t, l.stateNode);
                    ((t = ua(t.default, t.update)),
                        (l.flags &= -5),
                        t !== 'none' &&
                            rn(l, a, t, (l.memoizedState = []), !1));
                } else (l.subtreeFlags & 33554432) !== 0 && ev(l);
                l = l.sibling;
            }
        }
        function io(l) {
            if ((l.subtreeFlags & 18874368) !== 0)
                for (l = l.child; l !== null; ) {
                    if (l.tag !== 22 || l.memoizedState === null) {
                        if (l.tag === 30 && (l.flags & 18874368) !== 0) {
                            var t = l.stateNode;
                            t.paired !== null &&
                                ((t.paired = null), Qt(l.child, !1));
                        }
                        io(l);
                    }
                    l = l.sibling;
                }
        }
        function vi(l) {
            if (l.tag === 30)
                ((l.stateNode.paired = null), Qt(l.child, !1), io(l));
            else if ((l.subtreeFlags & 33554432) !== 0)
                for (l = l.child; l !== null; ) (vi(l), (l = l.sibling));
            else io(l);
        }
        function nv(l) {
            for (l = l.child; l !== null; )
                (l.tag === 30
                    ? Qt(l.child, !1)
                    : (l.subtreeFlags & 33554432) !== 0 && nv(l),
                    (l = l.sibling));
        }
        function vs(l, t, a, e, n, u, i) {
            for (var f = !1; t !== null; ) {
                if (t.tag === 5) {
                    var o = t.stateNode;
                    if (u !== null && Ql < u.length) {
                        var m = u[Ql],
                            g = Eo(o);
                        (m.view || g.view) && (f = !0);
                        var S;
                        if ((S = (l.flags & 4) === 0))
                            if (g.clip) S = !0;
                            else {
                                S = m.rect;
                                var d = g.rect;
                                S =
                                    S.y !== d.y ||
                                    S.x !== d.x ||
                                    S.height !== d.height ||
                                    S.width !== d.width;
                            }
                        (S && (l.flags |= 4),
                            g.abs
                                ? (g = !m.abs)
                                : ((m = m.rect),
                                  (g = g.rect),
                                  (g =
                                      m.height !== g.height ||
                                      m.width !== g.width)),
                            g && (l.flags |= 32));
                    } else l.flags |= 32;
                    ((l.flags & 4) !== 0 &&
                        Qv(o, Ql === 0 ? a : a + '_' + Ql, n),
                        (f && (l.flags & 4) !== 0) ||
                            (Ht === null && (Ht = []),
                            Ht.push(
                                o,
                                Ql === 0 ? e : e + '_' + Ql,
                                t.memoizedProps,
                            )),
                        Ql++);
                } else
                    (t.tag !== 22 || t.memoizedState === null) &&
                        (t.tag === 30 && i
                            ? (l.flags |= t.flags & 32)
                            : vs(l, t.child, a, e, n, u, i) && (f = !0));
                t = t.sibling;
            }
            return f;
        }
        function uv(l, t) {
            for (l = l.child; l !== null; ) {
                if (l.tag === 30) {
                    var a = l.memoizedProps,
                        e = l.stateNode,
                        n = Pt(a, e),
                        u = ua(a.default, a.update);
                    if (t) {
                        e = e.clones;
                        var i = e === null ? null : e.map(Mg);
                    } else ((i = l.memoizedState), (l.memoizedState = null));
                    e = l;
                    var f = l.child;
                    ((Ql = 0),
                        (n = vs(e, f, n, n, u, i, !1)),
                        (l.flags & 4) !== 0 && n && (t || tn(l, a.onUpdate)));
                } else (l.subtreeFlags & 33554432) !== 0 && uv(l, t);
                l = l.sibling;
            }
        }
        var bl = !1,
            w = !1,
            Mt = !1,
            of = !1,
            Mm = typeof WeakSet == 'function' ? WeakSet : Set,
            Sl = null,
            Dt = !1,
            Gn = !1,
            Vi = !1,
            co = !1;
        function lg(l, t, a) {
            if (((l = l.containerInfo), (po = fn), (l = Lr(l)), Qo(l))) {
                if ('selectionStart' in l)
                    var e = { start: l.selectionStart, end: l.selectionEnd };
                else
                    l: {
                        e = ((e = l.ownerDocument) && e.defaultView) || window;
                        var n = e.getSelection && e.getSelection();
                        if (n && n.rangeCount !== 0) {
                            e = n.anchorNode;
                            var u = n.anchorOffset,
                                i = n.focusNode;
                            n = n.focusOffset;
                            try {
                                (e.nodeType, i.nodeType);
                            } catch {
                                e = null;
                                break l;
                            }
                            var f = 0,
                                o = -1,
                                m = -1,
                                g = 0,
                                S = 0,
                                d = l,
                                h = null;
                            t: for (;;) {
                                for (
                                    var T;
                                    d !== e ||
                                        (u !== 0 && d.nodeType !== 3) ||
                                        (o = f + u),
                                        d !== i ||
                                            (n !== 0 && d.nodeType !== 3) ||
                                            (m = f + n),
                                        d.nodeType === 3 &&
                                            (f += d.nodeValue.length),
                                        (T = d.firstChild) !== null;
                                )
                                    ((h = d), (d = T));
                                for (;;) {
                                    if (d === l) break t;
                                    if (
                                        (h === e && ++g === u && (o = f),
                                        h === i && ++S === n && (m = f),
                                        (T = d.nextSibling) !== null)
                                    )
                                        break;
                                    ((d = h), (h = d.parentNode));
                                }
                                d = T;
                            }
                            e =
                                o === -1 || m === -1
                                    ? null
                                    : { start: o, end: m };
                        } else e = null;
                    }
                e = e || { start: 0, end: 0 };
            } else e = null;
            for (
                No = { focusedElem: l, selectionRange: e },
                    fn = !1,
                    a = (a & 335544064) === a,
                    Sl = t,
                    t = a ? 9270 : 1024;
                Sl !== null;
            ) {
                if (((l = Sl), a && ((e = l.deletions), e !== null)))
                    for (u = 0; u < e.length; u++) a && uo(e[u]);
                if (l.alternate === null && (l.flags & 2) !== 0)
                    (a && Am(l), $u(a));
                else {
                    if (l.tag === 22) {
                        if (((e = l.alternate), l.memoizedState !== null)) {
                            (e !== null &&
                                e.memoizedState === null &&
                                a &&
                                uo(e),
                                $u(a));
                            continue;
                        } else if (e !== null && e.memoizedState !== null) {
                            (a && Am(l), $u(a));
                            continue;
                        }
                    }
                    ((e = l.child),
                        (l.subtreeFlags & t) !== 0 && e !== null
                            ? ((e.return = l), (Sl = e))
                            : (a && ev(l), $u(a)));
                }
            }
            kl = null;
        }
        function $u(l) {
            for (; Sl !== null; ) {
                var t = Sl,
                    a = l,
                    e = t.alternate,
                    n = t.flags;
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((n & 1024) !== 0 && e !== null) {
                            ((a = void 0),
                                (n = e.memoizedProps),
                                (e = e.memoizedState));
                            var u = t.stateNode;
                            try {
                                var i = ie(t.type, n);
                                ((a = u.getSnapshotBeforeUpdate(i, e)),
                                    (u.__reactInternalSnapshotBeforeUpdate =
                                        a));
                            } catch (f) {
                                k(t, t.return, f);
                            }
                        }
                        break;
                    case 3:
                        if ((n & 1024) !== 0) {
                            if (
                                ((e = t.stateNode.containerInfo),
                                (a = e.nodeType),
                                a === 9)
                            )
                                zo(e);
                            else if (a === 1)
                                switch (e.nodeName) {
                                    case 'HEAD':
                                    case 'HTML':
                                    case 'BODY':
                                        zo(e);
                                        break;
                                    default:
                                        e.textContent = '';
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    case 30:
                        a &&
                            e !== null &&
                            ((a = Pt(e.memoizedProps, e.stateNode)),
                            (n = t.memoizedProps),
                            (n = ua(n.default, n.update)),
                            n !== 'none' &&
                                rn(e, a, n, (e.memoizedState = []), !0));
                        break;
                    default:
                        if ((n & 1024) !== 0) throw Error(p(163));
                }
                if (((e = t.sibling), e !== null)) {
                    ((e.return = t.return), (Sl = e));
                    break;
                }
                Sl = t.return;
            }
        }
        function iv(l, t, a) {
            var e = a.flags;
            switch (a.tag) {
                case 0:
                case 11:
                case 15:
                    (Ut(l, a), e & 4 && Tu(5, a));
                    break;
                case 1:
                    if ((Ut(l, a), e & 4))
                        if (((l = a.stateNode), t === null))
                            try {
                                l.componentDidMount();
                            } catch (i) {
                                k(a, a.return, i);
                            }
                        else {
                            var n = ie(a.type, t.memoizedProps);
                            t = t.memoizedState;
                            try {
                                l.componentDidUpdate(
                                    n,
                                    t,
                                    l.__reactInternalSnapshotBeforeUpdate,
                                );
                            } catch (i) {
                                k(a, a.return, i);
                            }
                        }
                    (e & 64 && I0(a), e & 512 && Rt(a, a.return));
                    break;
                case 3:
                    if (
                        (Ut(l, a), e & 64 && ((l = a.updateQueue), l !== null))
                    ) {
                        if (((t = null), a.child !== null))
                            switch (a.child.tag) {
                                case 27:
                                case 5:
                                    t = a.child.stateNode;
                                    break;
                                case 1:
                                    t = a.child.stateNode;
                            }
                        try {
                            f0(l, t);
                        } catch (i) {
                            k(a, a.return, i);
                        }
                    }
                    break;
                case 27:
                    t === null && e & 4 && tv(a);
                case 26:
                case 5:
                    (Ut(l, a),
                        t === null && e & 4 && to(a),
                        e & 512 && Rt(a, a.return));
                    break;
                case 12:
                    Ut(l, a);
                    break;
                case 31:
                    (Ut(l, a), e & 4 && sv(l, a));
                    break;
                case 13:
                    (Ut(l, a),
                        e & 4 && dv(l, a),
                        e & 64 &&
                            ((l = a.memoizedState),
                            l !== null &&
                                ((l = l.dehydrated),
                                l !== null &&
                                    ((a = mg.bind(null, a)), wg(l, a)))));
                    break;
                case 22:
                    if (((e = a.memoizedState !== null || bl), !e)) {
                        var u = (t !== null && t.memoizedState !== null) || w;
                        ((t = bl),
                            (n = w),
                            (bl = e),
                            (w = u) && !n
                                ? ((e = 2),
                                  (a.subtreeFlags & 8772) !== 0 && (e |= 1),
                                  St(l, a, e))
                                : Ut(l, a),
                            (bl = t),
                            (w = n));
                    }
                    break;
                case 30:
                    (Ut(l, a), e & 512 && Rt(a, a.return));
                    break;
                case 7:
                    e & 512 && Rt(a, a.return);
                default:
                    Ut(l, a);
            }
        }
        function fo(l, t) {
            for (l = l.child; l !== null; ) (cv(l, t), (l = l.sibling));
        }
        function cv(l, t) {
            switch (l.tag) {
                case 5:
                case 26:
                    try {
                        var a = l.stateNode;
                        if (t) {
                            var e = a.style;
                            typeof e.setProperty == 'function'
                                ? e.setProperty('display', 'none', 'important')
                                : (e.display = 'none');
                        } else {
                            var n = l.stateNode,
                                u = l.memoizedProps.style,
                                i =
                                    u != null && u.hasOwnProperty('display')
                                        ? u.display
                                        : null;
                            n.style.display =
                                i == null || typeof i == 'boolean'
                                    ? ''
                                    : ('' + i).trim();
                        }
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    oo(l, t);
                    break;
                case 6:
                    try {
                        ((l.stateNode.nodeValue = t ? '' : l.memoizedProps),
                            (V = !0));
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    break;
                case 18:
                    try {
                        var f = l.stateNode;
                        t ? wm(f, !0) : wm(l.stateNode, !1);
                    } catch (o) {
                        k(l, l.return, o);
                    }
                    break;
                case 22:
                case 23:
                    l.memoizedState === null && fo(l, t);
                    break;
                default:
                    fo(l, t);
            }
        }
        function oo(l, t) {
            if (l.subtreeFlags & 67108864)
                for (l = l.child; l !== null; ) {
                    l: {
                        var a = l,
                            e = t;
                        switch (a.tag) {
                            case 4:
                                cv(a, e);
                                break l;
                            case 22:
                                a.memoizedState === null && oo(a, e);
                                break l;
                            default:
                                oo(a, e);
                        }
                    }
                    l = l.sibling;
                }
        }
        function fv(l) {
            var t = l.alternate;
            (t !== null && ((l.alternate = null), fv(t)),
                (l.child = null),
                (l.deletions = null),
                (l.sibling = null),
                l.tag === 5 && ((t = l.stateNode), t !== null && Ii(t)),
                (l.stateNode = null),
                (l.return = null),
                (l.dependencies = null),
                (l.memoizedProps = null),
                (l.memoizedState = null),
                (l.pendingProps = null),
                (l.stateNode = null),
                (l.updateQueue = null));
        }
        var nl = null,
            Gl = !1;
        function bt(l, t, a) {
            for (a = a.child; a !== null; ) (ov(l, t, a), (a = a.sibling));
        }
        function ov(l, t, a) {
            if (Wl && typeof Wl.onCommitFiberUnmount == 'function')
                try {
                    Wl.onCommitFiberUnmount(yu, a);
                } catch {}
            switch (a.tag) {
                case 26:
                    (w || El(a, t),
                        bt(l, t, a),
                        a.memoizedState
                            ? a.memoizedState.count--
                            : a.stateNode &&
                              !w &&
                              ((a = a.stateNode), a.parentNode.removeChild(a)));
                    break;
                case 27:
                    (w || El(a, t), kn(a));
                    var e = nl,
                        n = Gl;
                    (xa(a.type) && ((nl = a.stateNode), (Gl = !1)),
                        bt(l, t, a),
                        $v(a.stateNode, a.type, a.memoizedProps),
                        (nl = e),
                        (Gl = n));
                    break;
                case 5:
                    (w || El(a, t), kn(a));
                case 6:
                    if (
                        (a.tag === 6 && kn(a),
                        (e = nl),
                        (n = Gl),
                        (nl = null),
                        bt(l, t, a),
                        (nl = e),
                        (Gl = n),
                        nl !== null)
                    )
                        if (Gl)
                            try {
                                ((nl.nodeType === 9
                                    ? nl.body
                                    : nl.nodeName === 'HTML'
                                      ? nl.ownerDocument.body
                                      : nl
                                ).removeChild(a.stateNode),
                                    (V = !0));
                            } catch (u) {
                                k(a, t, u);
                            }
                        else
                            try {
                                (nl.removeChild(a.stateNode), (V = !0));
                            } catch (u) {
                                k(a, t, u);
                            }
                    break;
                case 18:
                    nl !== null &&
                        (Gl
                            ? ((l = nl),
                              Lm(
                                  l.nodeType === 9
                                      ? l.body
                                      : l.nodeName === 'HTML'
                                        ? l.ownerDocument.body
                                        : l,
                                  a.stateNode,
                              ),
                              on(l))
                            : Lm(nl, a.stateNode));
                    break;
                case 4:
                    ((e = nl),
                        (n = Gl),
                        (nl = a.stateNode.containerInfo),
                        (Gl = !0),
                        bt(l, t, a),
                        (nl = e),
                        (Gl = n));
                    break;
                case 0:
                case 11:
                case 14:
                case 15:
                    (Ba(2, a, t), w || Ba(4, a, t), bt(l, t, a));
                    break;
                case 1:
                    (w ||
                        (El(a, t),
                        (e = a.stateNode),
                        typeof e.componentWillUnmount == 'function' &&
                            P0(a, t, e)),
                        bt(l, t, a));
                    break;
                case 21:
                    bt(l, t, a);
                    break;
                case 22:
                    ((w = (e = w) || a.memoizedState !== null),
                        bt(l, t, a),
                        (w = e));
                    break;
                case 30:
                    (El(a, t), bt(l, t, a));
                    break;
                case 7:
                    (w || El(a, t), bt(l, t, a));
                    break;
                default:
                    bt(l, t, a);
            }
        }
        function sv(l, t) {
            if (
                t.memoizedState === null &&
                ((l = t.alternate),
                l !== null && ((l = l.memoizedState), l !== null))
            ) {
                l = l.dehydrated;
                try {
                    on(l);
                } catch (a) {
                    k(t, t.return, a);
                }
            }
        }
        function dv(l, t) {
            if (
                t.memoizedState === null &&
                ((l = t.alternate),
                l !== null &&
                    ((l = l.memoizedState),
                    l !== null && ((l = l.dehydrated), l !== null)))
            )
                try {
                    on(l);
                } catch (a) {
                    k(t, t.return, a);
                }
        }
        function tg(l) {
            switch (l.tag) {
                case 31:
                case 13:
                case 19:
                    var t = l.stateNode;
                    return (t === null && (t = l.stateNode = new Mm()), t);
                case 22:
                    return (
                        (l = l.stateNode),
                        (t = l._retryCache),
                        t === null && (t = l._retryCache = new Mm()),
                        t
                    );
                default:
                    throw Error(p(435, l.tag));
            }
        }
        function Wu(l, t) {
            var a = tg(l);
            t.forEach(function (e) {
                if (!a.has(e)) {
                    a.add(e);
                    var n = rg.bind(null, l, e);
                    e.then(n, n);
                }
            });
        }
        function Bl(l, t, a) {
            var e = t.deletions;
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var u = e[n],
                        i = l,
                        f = t,
                        o = f;
                    l: for (; o !== null; ) {
                        switch (o.tag) {
                            case 27:
                                if (xa(o.type)) {
                                    ((nl = o.stateNode), (Gl = !1));
                                    break l;
                                }
                                break;
                            case 5:
                                ((nl = o.stateNode), (Gl = !1));
                                break l;
                            case 3:
                            case 4:
                                ((nl = o.stateNode.containerInfo), (Gl = !0));
                                break l;
                        }
                        o = o.return;
                    }
                    if (nl === null) throw Error(p(160));
                    (ov(i, f, u),
                        (nl = null),
                        (Gl = !1),
                        (i = u.alternate),
                        i !== null && (i.return = null),
                        (u.return = null));
                }
            if (t.subtreeFlags & 13886)
                for (t = t.child; t !== null; ) (mv(t, l, a), (t = t.sibling));
        }
        var pt = null;
        function mv(l, t, a) {
            var e = l.alternate,
                n = l.flags;
            switch (l.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    if (
                        n & 4 &&
                        ((e = l.updateQueue),
                        (e = e !== null ? e.events : null),
                        e !== null)
                    )
                        for (var u = 0; u < e.length; u++) {
                            var i = e[u];
                            i.ref.impl = i.nextImpl;
                        }
                    (Bl(t, l, a),
                        Yl(l),
                        n & 4 &&
                            (Ba(3, l, l.return), Tu(3, l), Ba(5, l, l.return)));
                    break;
                case 1:
                    (Bl(t, l, a),
                        Yl(l),
                        n & 512 && (w || e === null || El(e, e.return)),
                        n & 64 &&
                            bl &&
                            ((l = l.updateQueue),
                            l !== null &&
                                ((t = l.callbacks),
                                t !== null &&
                                    ((a = l.shared.hiddenCallbacks),
                                    (l.shared.hiddenCallbacks =
                                        a === null ? t : a.concat(t))))));
                    break;
                case 26:
                    if (
                        ((u = pt),
                        Bl(t, l, a),
                        Yl(l),
                        n & 512 && (w || e === null || El(e, e.return)),
                        n & 4)
                    )
                        if (
                            ((n = e !== null ? e.memoizedState : null),
                            (a = l.memoizedState),
                            e === null)
                        )
                            if (a === null)
                                if (l.stateNode === null)
                                    if (bl)
                                        l.stateNode = jv(
                                            l.type,
                                            l.memoizedProps,
                                            t.containerInfo,
                                            l,
                                        );
                                    else {
                                        l: {
                                            ((t = l.type),
                                                (a = l.memoizedProps),
                                                (n = u.ownerDocument || u));
                                            t: switch (t) {
                                                case 'title':
                                                    ((e =
                                                        n.getElementsByTagName(
                                                            'title',
                                                        )[0]),
                                                        (!e ||
                                                            e[bu] ||
                                                            e[zl] ||
                                                            e.namespaceURI ===
                                                                atob(
                                                                    'aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=',
                                                                ) ||
                                                            e.hasAttribute(
                                                                'itemprop',
                                                            )) &&
                                                            ((e =
                                                                n.createElement(
                                                                    t,
                                                                )),
                                                            n.head.insertBefore(
                                                                e,
                                                                n.querySelector(
                                                                    'head > title',
                                                                ),
                                                            )),
                                                        Cl(e, t, a),
                                                        (e[zl] = l),
                                                        pl(e),
                                                        (t = e));
                                                    break l;
                                                case 'link':
                                                    if (
                                                        (u = Pm(
                                                            'link',
                                                            'href',
                                                            n,
                                                        ).get(
                                                            t + (a.href || ''),
                                                        ))
                                                    ) {
                                                        for (
                                                            i = 0;
                                                            i < u.length;
                                                            i++
                                                        )
                                                            if (
                                                                ((e = u[i]),
                                                                e.getAttribute(
                                                                    'href',
                                                                ) ===
                                                                    (a.href ==
                                                                        null ||
                                                                    a.href ===
                                                                        ''
                                                                        ? null
                                                                        : a.href) &&
                                                                    e.getAttribute(
                                                                        'rel',
                                                                    ) ===
                                                                        (a.rel ==
                                                                        null
                                                                            ? null
                                                                            : a.rel) &&
                                                                    e.getAttribute(
                                                                        'title',
                                                                    ) ===
                                                                        (a.title ==
                                                                        null
                                                                            ? null
                                                                            : a.title) &&
                                                                    e.getAttribute(
                                                                        'crossorigin',
                                                                    ) ===
                                                                        (a.crossOrigin ==
                                                                        null
                                                                            ? null
                                                                            : a.crossOrigin))
                                                            ) {
                                                                u.splice(i, 1);
                                                                break t;
                                                            }
                                                    }
                                                    ((e = n.createElement(t)),
                                                        Cl(e, t, a),
                                                        n.head.appendChild(e));
                                                    break;
                                                case 'meta':
                                                    if (
                                                        (u = Pm(
                                                            'meta',
                                                            'content',
                                                            n,
                                                        ).get(
                                                            t +
                                                                (a.content ||
                                                                    ''),
                                                        ))
                                                    ) {
                                                        for (
                                                            i = 0;
                                                            i < u.length;
                                                            i++
                                                        )
                                                            if (
                                                                ((e = u[i]),
                                                                e.getAttribute(
                                                                    'content',
                                                                ) ===
                                                                    (a.content ==
                                                                    null
                                                                        ? null
                                                                        : '' +
                                                                          a.content) &&
                                                                    e.getAttribute(
                                                                        'name',
                                                                    ) ===
                                                                        (a.name ==
                                                                        null
                                                                            ? null
                                                                            : a.name) &&
                                                                    e.getAttribute(
                                                                        'property',
                                                                    ) ===
                                                                        (a.property ==
                                                                        null
                                                                            ? null
                                                                            : a.property) &&
                                                                    e.getAttribute(
                                                                        'http-equiv',
                                                                    ) ===
                                                                        (a.httpEquiv ==
                                                                        null
                                                                            ? null
                                                                            : a.httpEquiv) &&
                                                                    e.getAttribute(
                                                                        'charset',
                                                                    ) ===
                                                                        (a.charSet ==
                                                                        null
                                                                            ? null
                                                                            : a.charSet))
                                                            ) {
                                                                u.splice(i, 1);
                                                                break t;
                                                            }
                                                    }
                                                    ((e = n.createElement(t)),
                                                        Cl(e, t, a),
                                                        n.head.appendChild(e));
                                                    break;
                                                default:
                                                    throw Error(p(468, t));
                                            }
                                            ((e[zl] = l), pl(e), (t = e));
                                        }
                                        l.stateNode = t;
                                    }
                                else bl || Ao(u, l.type, l.stateNode);
                            else l.stateNode = Im(u, a, l.memoizedProps);
                        else
                            n !== a
                                ? (n === null
                                      ? ((t = e.stateNode),
                                        t === null ||
                                            w ||
                                            t.parentNode.removeChild(t))
                                      : n.count--,
                                  a === null
                                      ? bl || Ao(u, l.type, l.stateNode)
                                      : Im(u, a, l.memoizedProps))
                                : a === null &&
                                  l.stateNode !== null &&
                                  cf(l, l.memoizedProps, e.memoizedProps);
                    break;
                case 27:
                    (Bl(t, l, a),
                        Yl(l),
                        n & 512 && (w || e === null || El(e, e.return)),
                        e !== null &&
                            n & 4 &&
                            cf(l, l.memoizedProps, e.memoizedProps));
                    break;
                case 5:
                    if (
                        ((u = Mt),
                        (Mt = !1),
                        Bl(t, l, a),
                        (Mt = u),
                        Yl(l),
                        n & 512 && (w || e === null || El(e, e.return)),
                        l.flags & 32)
                    ) {
                        t = l.stateNode;
                        try {
                            (Ie(t, ''), (V = !0));
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    }
                    (n & 4 &&
                        l.stateNode != null &&
                        ((t = l.memoizedProps),
                        cf(l, t, e !== null ? e.memoizedProps : t)),
                        n & 1024 && (of = !0));
                    break;
                case 6:
                    if ((Bl(t, l, a), Yl(l), n & 4)) {
                        if (l.stateNode === null) throw Error(p(162));
                        ((t = l.memoizedProps), (a = l.stateNode));
                        try {
                            ((a.nodeValue = t), (V = !0));
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    }
                    break;
                case 3:
                    if (
                        ((V = !1),
                        (bi = null),
                        (u = pt),
                        (pt = su(t.containerInfo)),
                        Bl(t, l, a),
                        (pt = u),
                        Yl(l),
                        n & 4 && e !== null && e.memoizedState.isDehydrated)
                    )
                        try {
                            on(t.containerInfo);
                        } catch (g) {
                            k(l, l.return, g);
                        }
                    (of && ((of = !1), rv(l)), (V = !1));
                    break;
                case 4:
                    ((n = Mt),
                        (Mt = bl),
                        (e = Yd()),
                        (u = pt),
                        (pt = su(l.stateNode.containerInfo)),
                        Bl(t, l, a),
                        Yl(l),
                        (pt = u),
                        V && Gn && (Vi = !0),
                        (V = e),
                        (Mt = n));
                    break;
                case 12:
                    (Bl(t, l, a), Yl(l));
                    break;
                case 31:
                    (Bl(t, l, a),
                        Yl(l),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Wu(l, t))));
                    break;
                case 13:
                    (Bl(t, l, a),
                        Yl(l),
                        l.child.flags & 8192 &&
                            (l.memoizedState !== null) !=
                                (e !== null && e.memoizedState !== null) &&
                            (dc = $l()),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Wu(l, t))));
                    break;
                case 22:
                    ((u = l.memoizedState !== null),
                        (i = e !== null && e.memoizedState !== null));
                    var f = bl,
                        o = w,
                        m = Mt;
                    ((bl = f || u),
                        (Mt = m || u),
                        (w = o || i),
                        Bl(t, l, a),
                        (w = o),
                        (Mt = m),
                        (bl = f),
                        Yl(l),
                        n & 8192 &&
                            ((t = l.stateNode),
                            (t._visibility = u
                                ? t._visibility & -2
                                : t._visibility | 1),
                            !u ||
                                e === null ||
                                i ||
                                bl ||
                                w ||
                                ((t = i || w),
                                (a = bl),
                                (e = w),
                                (bl = u || bl),
                                (w = t),
                                da(l, 2),
                                (bl = a),
                                (w = e)),
                            (!u && Mt) || fo(l, u)),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null &&
                                ((a = t.retryQueue),
                                a !== null &&
                                    ((t.retryQueue = null), Wu(l, a)))));
                    break;
                case 19:
                    (Bl(t, l, a),
                        Yl(l),
                        n & 4 &&
                            ((t = l.updateQueue),
                            t !== null && ((l.updateQueue = null), Wu(l, t))));
                    break;
                case 30:
                    (n & 512 && (w || e === null || El(e, e.return)),
                        (n = Yd()),
                        (u = Gn),
                        (i = (a & 335544064) === a),
                        (f = l.memoizedProps),
                        (Gn = i && ua(f.default, f.update) !== 'none'),
                        Bl(t, l, a),
                        Yl(l),
                        i && e !== null && V && (l.flags |= 4),
                        (Gn = u),
                        (V = n));
                    break;
                case 21:
                    break;
                case 7:
                    (n & 512 && (w || e === null || El(e, e.return)),
                        e &&
                            e.stateNode !== null &&
                            (e.stateNode._fragmentFiber = l));
                default:
                    (Bl(t, l, a), Yl(l));
            }
        }
        function Yl(l) {
            var t = l.flags;
            if (t & 2) {
                try {
                    for (var a, e = l.return; e !== null; ) {
                        if (lv(e)) {
                            a = e;
                            break;
                        }
                        e = e.return;
                    }
                    e = null;
                    for (var n = l.return; n !== null; ) {
                        if (rs(n)) {
                            var u = n.stateNode;
                            e === null ? (e = [u]) : e.push(u);
                        }
                        if (ms(n)) break;
                        n = n.return;
                    }
                    var i = e;
                    if (a == null) throw Error(p(160));
                    switch (a.tag) {
                        case 27:
                            var f = a.stateNode,
                                o = ff(l);
                            Qi(l, o, f, i);
                            break;
                        case 5:
                            var m = a.stateNode;
                            a.flags & 32 && (Ie(m, ''), (a.flags &= -33));
                            var g = ff(l);
                            Qi(l, g, m, i);
                            break;
                        case 3:
                        case 4:
                            var S = a.stateNode.containerInfo,
                                d = ff(l);
                            ao(l, d, S, i);
                            break;
                        default:
                            throw Error(p(161));
                    }
                } catch (h) {
                    k(l, l.return, h);
                }
                l.flags &= -3;
            }
            t & 4096 && (l.flags &= -4097);
        }
        function rv(l) {
            if (l.subtreeFlags & 1024)
                for (l = l.child; l !== null; ) {
                    var t = l;
                    (rv(t),
                        t.tag === 5 &&
                            t.flags & 1024 &&
                            ((t = t.stateNode),
                            (fn = !0),
                            t.reset(),
                            (fn = !1)),
                        (l = l.sibling));
                }
        }
        function ze(l, t) {
            if (t.subtreeFlags & 9270)
                for (t = t.child; t !== null; ) (vv(t, l), (t = t.sibling));
            else uv(t, !1);
        }
        function vv(l, t) {
            var a = l.alternate;
            if (a === null) eo(l, !1);
            else
                switch (l.tag) {
                    case 3:
                        if (((co = Dt = !1), Cm(), ze(t, l), !Dt && !Vi)) {
                            if (((l = Ht), l !== null))
                                for (var e = 0; e < l.length; e += 3) {
                                    a = l[e];
                                    var n = l[e + 1];
                                    (Xv(a, l[e + 2]),
                                        (a = a.ownerDocument.documentElement),
                                        a !== null &&
                                            a.animate(
                                                {
                                                    opacity: [0, 0],
                                                    pointerEvents: [
                                                        'none',
                                                        'none',
                                                    ],
                                                },
                                                {
                                                    duration: 0,
                                                    fill: 'forwards',
                                                    pseudoElement:
                                                        '::view-transition-group(' +
                                                        n +
                                                        ')',
                                                },
                                            ));
                                }
                            ((l = t.containerInfo),
                                (l =
                                    l.nodeType === 9
                                        ? l.documentElement
                                        : l.ownerDocument.documentElement),
                                l !== null &&
                                    l.style.viewTransitionName === '' &&
                                    ((l.style.viewTransitionName = 'none'),
                                    l.animate(
                                        {
                                            opacity: [0, 0],
                                            pointerEvents: ['none', 'none'],
                                        },
                                        {
                                            duration: 0,
                                            fill: 'forwards',
                                            pseudoElement:
                                                '::view-transition-group(root)',
                                        },
                                    ),
                                    l.animate(
                                        { width: [0, 0], height: [0, 0] },
                                        {
                                            duration: 0,
                                            fill: 'forwards',
                                            pseudoElement: '::view-transition',
                                        },
                                    )),
                                (co = !0));
                        }
                        Ht = null;
                        break;
                    case 5:
                        ze(t, l);
                        break;
                    case 4:
                        ((e = Dt),
                            (Dt = !1),
                            ze(t, l),
                            Dt && (Vi = !0),
                            (Dt = e));
                        break;
                    case 22:
                        l.memoizedState === null &&
                            (a.memoizedState !== null ? eo(l, !1) : ze(t, l));
                        break;
                    case 30:
                        ((e = Dt),
                            (n = Cm()),
                            (Dt = !1),
                            ze(t, l),
                            Dt && (l.flags |= 4));
                        var u = l.memoizedProps,
                            i = l.stateNode;
                        ((t = Pt(u, i)), (i = Pt(a.memoizedProps, i)));
                        var f = ua(u.default, u.update);
                        (f === 'none'
                            ? (t = !1)
                            : ((u = a.memoizedState),
                              (a.memoizedState = null),
                              (a = l.child),
                              (Ql = 0),
                              (t = vs(l, a, t, i, f, u, !0)),
                              Ql !== (u === null ? 0 : u.length) &&
                                  (l.flags |= 32)),
                            (l.flags & 4) !== 0 && t
                                ? (tn(l, l.memoizedProps.onUpdate), (Ht = n))
                                : n !== null && (n.push.apply(n, Ht), (Ht = n)),
                            (Dt = (l.flags & 32) !== 0 ? !0 : e));
                        break;
                    default:
                        ze(t, l);
                }
        }
        function Ut(l, t) {
            if (t.subtreeFlags & 8772)
                for (t = t.child; t !== null; )
                    (iv(l, t.alternate, t), (t = t.sibling));
        }
        function da(l, t) {
            for (l = l.child; l !== null; ) {
                var a = l,
                    e = t;
                switch (a.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                        (Ba(4, a, a.return), da(a, e));
                        break;
                    case 1:
                        El(a, a.return);
                        var n = a.stateNode;
                        (typeof n.componentWillUnmount == 'function' &&
                            P0(a, a.return, n),
                            da(a, e));
                        break;
                    case 27:
                        (e & 2) !== 0 &&
                            $v(a.stateNode, a.type, a.memoizedProps);
                    case 5:
                        (El(a, a.return),
                            (a.tag !== 5 && a.tag !== 27) || kn(a),
                            da(a, e));
                        break;
                    case 6:
                        kn(a);
                        break;
                    case 26:
                        (El(a, a.return),
                            (n = a.stateNode),
                            a.memoizedState !== null ||
                                n === null ||
                                w ||
                                n.parentNode.removeChild(n),
                            da(a, e));
                        break;
                    case 22:
                        a.memoizedState === null && da(a, e);
                        break;
                    case 30:
                        (El(a, a.return), da(a, e));
                        break;
                    case 7:
                        El(a, a.return);
                    default:
                        da(a, e);
                }
                l = l.sibling;
            }
        }
        function St(l, t, a) {
            for (
                a = (t.subtreeFlags & 8772) !== 0 ? a : a & -2, t = t.child;
                t !== null;
            ) {
                var e = t.alternate,
                    n = l,
                    u = t,
                    i = u.flags,
                    f = (a & 1) !== 0;
                switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                        (St(n, u, a), Tu(4, u));
                        break;
                    case 1:
                        if (
                            (St(n, u, a),
                            (e = u),
                            (n = e.stateNode),
                            typeof n.componentDidMount == 'function')
                        )
                            try {
                                n.componentDidMount();
                            } catch (g) {
                                k(e, e.return, g);
                            }
                        if (((e = u), (n = e.updateQueue), n !== null)) {
                            var o = e.stateNode;
                            try {
                                var m = n.shared.hiddenCallbacks;
                                if (m !== null)
                                    for (
                                        n.shared.hiddenCallbacks = null, n = 0;
                                        n < m.length;
                                        n++
                                    )
                                        c0(m[n], o);
                            } catch (g) {
                                k(e, e.return, g);
                            }
                        }
                        (f && i & 64 && I0(u), Rt(u, u.return));
                        break;
                    case 27:
                        (a & 2) !== 0 && tv(u);
                    case 5:
                        ((u.tag !== 5 && u.tag !== 27) || _m(u),
                            St(n, u, a),
                            f && e === null && i & 4 && to(u),
                            Rt(u, u.return));
                        break;
                    case 6:
                        _m(u);
                        break;
                    case 26:
                        ((o = u.stateNode),
                            u.memoizedState !== null ||
                                o === null ||
                                bl ||
                                Ao(su(o.ownerDocument), u.type, o),
                            St(n, u, a),
                            f && e === null && i & 4 && to(u),
                            Rt(u, u.return));
                        break;
                    case 12:
                        St(n, u, a);
                        break;
                    case 31:
                        (St(n, u, a), f && i & 4 && sv(n, u));
                        break;
                    case 13:
                        (St(n, u, a), f && i & 4 && dv(n, u));
                        break;
                    case 22:
                        (u.memoizedState === null && St(n, u, a),
                            Rt(u, u.return));
                        break;
                    case 30:
                        (St(n, u, a), Rt(u, u.return));
                        break;
                    case 7:
                        Rt(u, u.return);
                    default:
                        St(n, u, a);
                }
                t = t.sibling;
            }
        }
        function ys(l, t) {
            var a = null;
            (l !== null &&
                l.memoizedState !== null &&
                l.memoizedState.cachePool !== null &&
                (a = l.memoizedState.cachePool.pool),
                (l = null),
                t.memoizedState !== null &&
                    t.memoizedState.cachePool !== null &&
                    (l = t.memoizedState.cachePool.pool),
                l !== a && (l != null && l.refCount++, a != null && pu(a)));
        }
        function hs(l, t) {
            ((l = null),
                t.alternate !== null && (l = t.alternate.memoizedState.cache),
                (t = t.memoizedState.cache),
                t !== l && (t.refCount++, l != null && pu(l)));
        }
        function ct(l, t, a, e) {
            var n = (a & 335544064) === a;
            if (t.subtreeFlags & (n ? 10262 : 10256))
                for (t = t.child; t !== null; )
                    (yv(l, t, a, e), (t = t.sibling));
            else n && nv(t);
        }
        function yv(l, t, a, e) {
            var n = (a & 335544064) === a;
            n &&
                t.alternate === null &&
                t.return !== null &&
                t.return.alternate !== null &&
                vi(t);
            var u = t.flags;
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    (ct(l, t, a, e), u & 2048 && Tu(9, t));
                    break;
                case 1:
                    ct(l, t, a, e);
                    break;
                case 3:
                    (ct(l, t, a, e),
                        n &&
                            co &&
                            ((l = l.containerInfo),
                            (l =
                                l.nodeType === 9
                                    ? l.body
                                    : l.nodeName === 'HTML'
                                      ? l.ownerDocument.body
                                      : l),
                            l.style.viewTransitionName === 'root' &&
                                (l.style.viewTransitionName = ''),
                            (l = l.ownerDocument.documentElement),
                            l !== null &&
                                l.style.viewTransitionName === 'none' &&
                                (l.style.viewTransitionName = '')),
                        u & 2048 &&
                            ((u = null),
                            t.alternate !== null &&
                                (u = t.alternate.memoizedState.cache),
                            (t = t.memoizedState.cache),
                            t !== u && (t.refCount++, u != null && pu(u))));
                    break;
                case 12:
                    if (u & 2048) {
                        (ct(l, t, a, e), (u = t.stateNode));
                        try {
                            var i = t.memoizedProps,
                                f = i.id,
                                o = i.onPostCommit;
                            typeof o == 'function' &&
                                o(
                                    f,
                                    t.alternate === null ? 'mount' : 'update',
                                    u.passiveEffectDuration,
                                    -0,
                                );
                        } catch (m) {
                            k(t, t.return, m);
                        }
                    } else ct(l, t, a, e);
                    break;
                case 31:
                    ct(l, t, a, e);
                    break;
                case 13:
                    ct(l, t, a, e);
                    break;
                case 23:
                    break;
                case 22:
                    ((i = t.stateNode),
                        (f = t.alternate),
                        t.memoizedState !== null
                            ? (n &&
                                  f !== null &&
                                  f.memoizedState === null &&
                                  vi(f),
                              i._visibility & 2 ? ct(l, t, a, e) : Fn(l, t))
                            : (n &&
                                  f !== null &&
                                  f.memoizedState !== null &&
                                  vi(t),
                              i._visibility & 2
                                  ? ct(l, t, a, e)
                                  : ((i._visibility |= 2),
                                    _e(
                                        l,
                                        t,
                                        a,
                                        e,
                                        (t.subtreeFlags & 10256) !== 0 || !1,
                                    ))),
                        u & 2048 && ys(f, t));
                    break;
                case 24:
                    (ct(l, t, a, e), u & 2048 && hs(t.alternate, t));
                    break;
                case 30:
                    (n &&
                        ((u = t.alternate),
                        u !== null && (Qt(u.child, !0), Qt(t.child, !0))),
                        ct(l, t, a, e));
                    break;
                default:
                    ct(l, t, a, e);
            }
        }
        function _e(l, t, a, e, n) {
            for (
                n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
                t !== null;
            ) {
                var u = l,
                    i = t,
                    f = a,
                    o = e,
                    m = i.flags;
                switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                        (_e(u, i, f, o, n), Tu(8, i));
                        break;
                    case 23:
                        break;
                    case 22:
                        var g = i.stateNode;
                        (i.memoizedState !== null
                            ? g._visibility & 2
                                ? _e(u, i, f, o, n)
                                : Fn(u, i)
                            : ((g._visibility |= 2), _e(u, i, f, o, n)),
                            n && m & 2048 && ys(i.alternate, i));
                        break;
                    case 24:
                        (_e(u, i, f, o, n),
                            n && m & 2048 && hs(i.alternate, i));
                        break;
                    default:
                        _e(u, i, f, o, n);
                }
                t = t.sibling;
            }
        }
        function Fn(l, t) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null; ) {
                    var a = l,
                        e = t,
                        n = e.flags;
                    switch (e.tag) {
                        case 22:
                            (Fn(a, e), n & 2048 && ys(e.alternate, e));
                            break;
                        case 24:
                            (Fn(a, e), n & 2048 && hs(e.alternate, e));
                            break;
                        default:
                            Fn(a, e);
                    }
                    t = t.sibling;
                }
        }
        var Ka = 8192;
        function Za(l, t, a) {
            if (l.subtreeFlags & Ka)
                for (l = l.child; l !== null; ) (hv(l, t, a), (l = l.sibling));
        }
        function hv(l, t, a) {
            switch (l.tag) {
                case 26:
                    (Za(l, t, a),
                        l.flags & Ka &&
                            (l.memoizedState !== null
                                ? ub(a, pt, l.memoizedState, l.memoizedProps)
                                : ((l = l.stateNode),
                                  (t & 335544128) === t && tr(a, l))));
                    break;
                case 5:
                    (Za(l, t, a),
                        l.flags & Ka &&
                            ((l = l.stateNode),
                            (t & 335544128) === t && tr(a, l)));
                    break;
                case 3:
                case 4:
                    var e = pt;
                    ((pt = su(l.stateNode.containerInfo)),
                        Za(l, t, a),
                        (pt = e));
                    break;
                case 22:
                    l.memoizedState === null &&
                        ((e = l.alternate),
                        e !== null && e.memoizedState !== null
                            ? ((e = Ka), (Ka = 16777216), Za(l, t, a), (Ka = e))
                            : Za(l, t, a));
                    break;
                case 30:
                    if (
                        (l.flags & Ka) !== 0 &&
                        ((e = l.memoizedProps.name), e != null && e !== 'auto')
                    ) {
                        var n = l.stateNode;
                        ((n.paired = null),
                            kl === null && (kl = new Map()),
                            kl.set(e, n));
                    }
                    Za(l, t, a);
                    break;
                default:
                    Za(l, t, a);
            }
        }
        function gv(l) {
            var t = l.alternate;
            if (t !== null && ((l = t.child), l !== null)) {
                t.child = null;
                do ((t = l.sibling), (l.sibling = null), (l = t));
                while (l !== null);
            }
        }
        function Un(l) {
            var t = l.deletions;
            if ((l.flags & 16) !== 0) {
                if (t !== null)
                    for (var a = 0; a < t.length; a++) {
                        var e = t[a];
                        ((Sl = e), Sv(e, l));
                    }
                gv(l);
            }
            if (l.subtreeFlags & 10256)
                for (l = l.child; l !== null; ) (bv(l), (l = l.sibling));
        }
        function bv(l) {
            switch (l.tag) {
                case 0:
                case 11:
                case 15:
                    (Un(l), l.flags & 2048 && Ba(9, l, l.return));
                    break;
                case 3:
                    Un(l);
                    break;
                case 12:
                    Un(l);
                    break;
                case 22:
                    var t = l.stateNode;
                    l.memoizedState !== null &&
                    t._visibility & 2 &&
                    (l.return === null || l.return.tag !== 13)
                        ? ((t._visibility &= -3), yi(l))
                        : Un(l);
                    break;
                default:
                    Un(l);
            }
        }
        function yi(l) {
            var t = l.deletions;
            if ((l.flags & 16) !== 0) {
                if (t !== null)
                    for (var a = 0; a < t.length; a++) {
                        var e = t[a];
                        ((Sl = e), Sv(e, l));
                    }
                gv(l);
            }
            for (l = l.child; l !== null; ) {
                switch (((t = l), t.tag)) {
                    case 0:
                    case 11:
                    case 15:
                        (Ba(8, t, t.return), yi(t));
                        break;
                    case 22:
                        ((a = t.stateNode),
                            a._visibility & 2 &&
                                ((a._visibility &= -3), yi(t)));
                        break;
                    default:
                        yi(t);
                }
                l = l.sibling;
            }
        }
        function Sv(l, t) {
            for (; Sl !== null; ) {
                var a = Sl;
                switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ba(8, a, t);
                        break;
                    case 23:
                    case 22:
                        if (
                            a.memoizedState !== null &&
                            a.memoizedState.cachePool !== null
                        ) {
                            var e = a.memoizedState.cachePool.pool;
                            e != null && e.refCount++;
                        }
                        break;
                    case 24:
                        pu(a.memoizedState.cache);
                }
                if (((e = a.child), e !== null)) ((e.return = a), (Sl = e));
                else
                    l: for (a = l; Sl !== null; ) {
                        e = Sl;
                        var n = e.sibling,
                            u = e.return;
                        if ((fv(e), e === a)) {
                            Sl = null;
                            break l;
                        }
                        if (n !== null) {
                            ((n.return = u), (Sl = n));
                            break l;
                        }
                        Sl = u;
                    }
            }
        }
        var ag = {
                getCacheForType: function (l) {
                    var t = Ol(ml),
                        a = t.data.get(l);
                    return (a === void 0 && ((a = l()), t.data.set(l, a)), a);
                },
                cacheSignal: function () {
                    return Ol(ml).controller.signal;
                },
            },
            eg = typeof WeakMap == 'function' ? WeakMap : Map,
            Z = 0,
            W = null,
            j = null,
            Q = 0,
            K = 0,
            wl = null,
            ba = !1,
            vn = !1,
            gs = !1,
            ea = 0,
            ol = 0,
            Ya = 0,
            Pa = 0,
            Zi = 0,
            Fl = 0,
            ln = 0,
            $n = null,
            jl = null,
            so = !1,
            dc = 0,
            pv = 0,
            Li = 1 / 0,
            wi = null,
            Aa = null,
            cl = 0,
            Tt = null,
            ce = null,
            jt = 0,
            mo = 0,
            ro = null,
            Nv = null,
            Je = null,
            ke = null,
            Fe = null,
            Wn = 0,
            hi = null;
        function Pl() {
            return (Z & 2) !== 0 && Q !== 0
                ? Q & -Q
                : D.T !== null
                  ? Ss()
                  : Or();
        }
        function Tv() {
            if (Fl === 0)
                if ((Q & 536870912) === 0 || q) {
                    var l = Gu;
                    ((Gu <<= 1),
                        (Gu & 3932160) === 0 && (Gu = 262144),
                        (Fl = l));
                } else Fl = 536870912;
            return ((l = Ml.current), l !== null && (l.flags |= 32), Fl);
        }
        function tn(l, t) {
            if (t != null) {
                var a = l.stateNode,
                    e = a.ref;
                (e === null && (e = a.ref = Zv(Pt(l.memoizedProps, a))),
                    ke === null && (ke = []),
                    ke.push(t.bind(null, e)));
            }
        }
        function Vl(l, t, a) {
            (((l === W && (K === 2 || K === 9)) ||
                l.cancelPendingCommit !== null) &&
                (an(l, 0), Sa(l, Q, Fl, !1)),
                gu(l, a),
                ((Z & 2) === 0 || l !== W) &&
                    (l === W &&
                        ((Z & 2) === 0 && (Pa |= a),
                        ol === 4 && Sa(l, Q, Fl, !1)),
                    Vt(l)));
        }
        function Ev(l, t, a) {
            if ((Z & 6) !== 0) throw Error(p(327));
            var e =
                    (!a && (t & 127) === 0 && (t & l.expiredLanes) === 0) ||
                    hu(l, t),
                n = e ? ig(l, t) : sf(l, t, !0),
                u = e;
            do {
                if (n === 0) {
                    vn && !e && Sa(l, t, 0, !1);
                    break;
                } else {
                    if (((a = l.current.alternate), u && !ng(a))) {
                        ((n = sf(l, t, !1)), (u = !1));
                        continue;
                    }
                    if (n === 2) {
                        if (((u = t), l.errorRecoveryDisabledLanes & u))
                            var i = 0;
                        else
                            ((i = l.pendingLanes & -536870913),
                                (i =
                                    i !== 0
                                        ? i
                                        : i & 536870912
                                          ? 536870912
                                          : 0));
                        if (i !== 0) {
                            t = i;
                            l: {
                                var f = l;
                                n = $n;
                                var o = f.current.memoizedState.isDehydrated;
                                if (
                                    (o && (an(f, i).flags |= 256),
                                    (i = sf(f, i, !1)),
                                    i !== 2 && i !== 6)
                                ) {
                                    if (gs && !o) {
                                        ((f.errorRecoveryDisabledLanes |= u),
                                            (Pa |= u),
                                            (n = 4));
                                        break l;
                                    }
                                    ((u = jl),
                                        (jl = n),
                                        u !== null &&
                                            (jl === null
                                                ? (jl = u)
                                                : jl.push.apply(jl, u)));
                                }
                                n = i;
                            }
                            if (((u = !1), n !== 2)) continue;
                        }
                    }
                    if (n === 1) {
                        (an(l, 0), Sa(l, t, 0, !0));
                        break;
                    }
                    l: {
                        switch (((e = l), (u = n), u)) {
                            case 0:
                            case 1:
                                throw Error(p(345));
                            case 4:
                                if ((t & 4194048) !== t && (t & 62914560) !== t)
                                    break;
                            case 6:
                                Sa(e, t, Fl, !ba);
                                break l;
                            case 2:
                                jl = null;
                                break;
                            case 3:
                            case 5:
                                break;
                            default:
                                throw Error(p(329));
                        }
                        if (
                            (t & 62914560) === t &&
                            ((n = dc + 300 - $l()), 10 < n)
                        ) {
                            if ((Sa(e, t, Fl, !ba), Wi(e, 0, !0) !== 0))
                                break l;
                            ((jt = t),
                                (e.timeoutHandle = Ns(
                                    Dm.bind(
                                        null,
                                        e,
                                        a,
                                        jl,
                                        wi,
                                        so,
                                        t,
                                        Fl,
                                        Pa,
                                        ln,
                                        ba,
                                        u,
                                        'Throttled',
                                        -0,
                                        0,
                                    ),
                                    n,
                                )));
                            break l;
                        }
                        Dm(e, a, jl, wi, so, t, Fl, Pa, ln, ba, u, null, -0, 0);
                    }
                }
                break;
            } while (!0);
            Vt(l);
        }
        function Dm(l, t, a, e, n, u, i, f, o, m, g, S, d, h) {
            l.timeoutHandle = -1;
            var T = t.subtreeFlags,
                O = (u & 335544064) === u;
            if (
                ((S = null),
                (O || T & 8192 || (T & 16785408) === 16785408) &&
                    ((S = {
                        stylesheets: null,
                        count: 0,
                        imgCount: 0,
                        imgBytes: 0,
                        suspenseyImages: [],
                        waitingForImages: !0,
                        waitingForViewTransition: !1,
                        unsuspend: Yt,
                    }),
                    (kl = null),
                    hv(t, u, S),
                    O &&
                        ((T = S),
                        (O = l.containerInfo),
                        (O = (O.nodeType === 9 ? O : O.ownerDocument)
                            .__reactViewTransition),
                        O != null &&
                            (T.count++,
                            (T.waitingForViewTransition = !0),
                            (T = du.bind(T)),
                            O.finished.then(T, T))),
                    (T =
                        (u & 62914560) === u
                            ? dc - $l()
                            : (u & 4194048) === u
                              ? pv - $l()
                              : 0),
                    (T = ib(S, T)),
                    T !== null))
            ) {
                ((jt = u),
                    (l.cancelPendingCommit = T(
                        Rm.bind(
                            null,
                            l,
                            t,
                            u,
                            a,
                            e,
                            n,
                            i,
                            f,
                            o,
                            m,
                            g,
                            S,
                            null,
                            d,
                            h,
                        ),
                    )),
                    Sa(l, u, i, !m));
                return;
            }
            Rm(l, t, u, a, e, n, i, f, o, m, g, S);
        }
        function ng(l) {
            for (var t = l; ; ) {
                var a = t.tag;
                if (
                    (a === 0 || a === 11 || a === 15) &&
                    t.flags & 16384 &&
                    ((a = t.updateQueue),
                    a !== null && ((a = a.stores), a !== null))
                )
                    for (var e = 0; e < a.length; e++) {
                        var n = a[e],
                            u = n.getSnapshot;
                        n = n.value;
                        try {
                            if (!lt(u(), n)) return !1;
                        } catch {
                            return !1;
                        }
                    }
                if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
                    ((a.return = t), (t = a));
                else {
                    if (t === l) break;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === l) return !0;
                        t = t.return;
                    }
                    ((t.sibling.return = t.return), (t = t.sibling));
                }
            }
            return !0;
        }
        function Sa(l, t, a, e) {
            ((t = pr(l, t)),
                (t &= ~Zi),
                (t &= ~Pa),
                (l.suspendedLanes |= t),
                (l.pingedLanes &= ~t),
                e && (l.warmLanes |= t),
                (e = l.expirationTimes));
            for (var n = t; 0 < n; ) {
                var u = 31 - Il(n),
                    i = 1 << u;
                ((e[u] = -1), (n &= ~i));
            }
            a !== 0 && Tr(l, a, t);
        }
        function mc() {
            return (Z & 6) === 0 ? (Eu(0, !1), !1) : !0;
        }
        function bs() {
            if (j !== null) {
                if (K === 0) var l = j.return;
                else
                    ((l = j),
                        (Ft = me = null),
                        ts(l),
                        (Le = null),
                        (nu = 0),
                        (l = j));
                for (; l !== null; ) (W0(l.alternate, l), (l = l.return));
                j = null;
            }
        }
        function an(l, t) {
            var a = l.timeoutHandle;
            return (
                a !== -1 && ((l.timeoutHandle = -1), _g(a)),
                (a = l.cancelPendingCommit),
                a !== null && ((l.cancelPendingCommit = null), a()),
                (jt = 0),
                bs(),
                (W = l),
                (j = a = $t(l.current, null)),
                (Q = t),
                (K = 0),
                (wl = null),
                (ba = !1),
                (vn = hu(l, t)),
                (gs = !1),
                (ln = Fl = Zi = Pa = Ya = ol = 0),
                (jl = $n = null),
                (so = !1),
                (ea = pr(l, t)),
                ac(),
                a
            );
        }
        function zv(l, t) {
            ((Y = null),
                (D.H = xi),
                t === mn || t === uc
                    ? ((t = em()), (K = 3))
                    : t === Jo
                      ? ((t = em()), (K = 4))
                      : (K =
                            t === os
                                ? 8
                                : t !== null &&
                                    typeof t == 'object' &&
                                    typeof t.then == 'function'
                                  ? 6
                                  : 1),
                (wl = t),
                j === null && ((ol = 1), Gi(l, mt(t, l.current))));
        }
        function Ov() {
            var l = Ml.current;
            return l === null
                ? !0
                : (Q & 4194048) === Q
                  ? Rl === null
                  : (Q & 62914560) === Q || (Q & 536870912) !== 0
                    ? l === Rl
                    : !1;
        }
        function _v() {
            var l = D.H;
            return ((D.H = xi), l === null ? xi : l);
        }
        function Av() {
            var l = D.A;
            return ((D.A = ag), l);
        }
        function Ki() {
            ((ol = 4),
                ba || ((Q & 4194048) !== Q && Ml.current !== null) || (vn = !0),
                ((Ya & 134217727) === 0 && (Pa & 134217727) === 0) ||
                    W === null ||
                    Sa(W, Q, Fl, !1));
        }
        function sf(l, t, a) {
            var e = Z;
            Z |= 2;
            var n = _v(),
                u = Av();
            ((W !== l || Q !== t) && ((wi = null), an(l, t)), (t = !1));
            var i = ol;
            l: do
                try {
                    if (K !== 0 && j !== null) {
                        var f = j,
                            o = wl;
                        switch (K) {
                            case 8:
                                (bs(), (i = 6));
                                break l;
                            case 3:
                            case 2:
                            case 9:
                            case 6:
                                Ml.current === null && (t = !0);
                                var m = K;
                                if (
                                    ((K = 0),
                                    (wl = null),
                                    je(l, f, o, m),
                                    a && vn)
                                ) {
                                    i = 0;
                                    break l;
                                }
                                break;
                            default:
                                ((m = K), (K = 0), (wl = null), je(l, f, o, m));
                        }
                    }
                    (ug(), (i = ol));
                    break;
                } catch (g) {
                    zv(l, g);
                }
            while (!0);
            return (
                t && l.shellSuspendCounter++,
                (Ft = me = null),
                (Z = e),
                (D.H = n),
                (D.A = u),
                j === null && ((W = null), (Q = 0), ac()),
                i
            );
        }
        function ug() {
            for (; j !== null; ) Cv(j);
        }
        function ig(l, t) {
            var a = Z;
            Z |= 2;
            var e = _v(),
                n = Av();
            W !== l || Q !== t
                ? ((wi = null), (Li = $l() + 500), an(l, t))
                : (vn = hu(l, t));
            l: do
                try {
                    if (K !== 0 && j !== null) {
                        t = j;
                        var u = wl;
                        t: switch (K) {
                            case 1:
                                ((K = 0), (wl = null), je(l, t, u, 1));
                                break;
                            case 2:
                            case 9:
                                if (am(u)) {
                                    ((K = 0), (wl = null), Um(t));
                                    break;
                                }
                                ((t = function () {
                                    ((K !== 2 && K !== 9) || W !== l || (K = 7),
                                        Vt(l));
                                }),
                                    u.then(t, t));
                                break l;
                            case 3:
                                K = 7;
                                break l;
                            case 4:
                                K = 5;
                                break l;
                            case 7:
                                am(u)
                                    ? ((K = 0), (wl = null), Um(t))
                                    : ((K = 0), (wl = null), je(l, t, u, 7));
                                break;
                            case 5:
                                var i = null;
                                switch (j.tag) {
                                    case 26:
                                        i = j.memoizedState;
                                    case 5:
                                    case 27:
                                        var f = j;
                                        if (i ? Pv(i) : f.stateNode.complete) {
                                            ((K = 0), (wl = null));
                                            var o = f.sibling;
                                            if (o !== null) j = o;
                                            else {
                                                var m = f.return;
                                                m !== null
                                                    ? ((j = m), rc(m))
                                                    : (j = null);
                                            }
                                            break t;
                                        }
                                }
                                ((K = 0), (wl = null), je(l, t, u, 5));
                                break;
                            case 6:
                                ((K = 0), (wl = null), je(l, t, u, 6));
                                break;
                            case 8:
                                (bs(), (ol = 6));
                                break l;
                            default:
                                throw Error(p(462));
                        }
                    }
                    cg();
                    break;
                } catch (g) {
                    zv(l, g);
                }
            while (!0);
            return (
                (Ft = me = null),
                (D.H = e),
                (D.A = n),
                (Z = a),
                j !== null ? 0 : ((W = null), (Q = 0), ac(), ol)
            );
        }
        function cg() {
            for (; j !== null && !z1(); ) Cv(j);
        }
        function Cv(l) {
            var t = $0(l.alternate, l, ea);
            ((l.memoizedProps = l.pendingProps), t === null ? rc(l) : (j = t));
        }
        function Um(l) {
            var t = l,
                a = t.alternate;
            switch (t.tag) {
                case 15:
                case 0:
                    t = Sm(a, t, t.pendingProps, t.type, void 0, Q);
                    break;
                case 11:
                    t = Sm(a, t, t.pendingProps, t.type.render, t.ref, Q);
                    break;
                case 5:
                    ts(t);
                    var e = t;
                    e === Nl &&
                        (q
                            ? (Di(e),
                              e.tag === 5 &&
                                  e.stateNode != null &&
                                  (tl = e.stateNode))
                            : (Di(e), (q = !0)));
                default:
                    (W0(a, t), (t = j = Ir(t, ea)), (t = $0(a, t, ea)));
            }
            ((l.memoizedProps = l.pendingProps), t === null ? rc(l) : (j = t));
        }
        function je(l, t, a, e) {
            ((Ft = me = null), ts(t), (Le = null), (nu = 0));
            var n = t.return;
            try {
                if (kh(l, n, t, a, Q)) {
                    ((ol = 1), Gi(l, mt(a, l.current)), (j = null));
                    return;
                }
            } catch (u) {
                if (n !== null) throw ((j = n), u);
                ((ol = 1), Gi(l, mt(a, l.current)), (j = null));
                return;
            }
            t.flags & 32768
                ? (q || e === 1
                      ? (l = !0)
                      : vn || (Q & 536870912) !== 0
                        ? (l = !1)
                        : ((ba = l = !0),
                          (e === 2 || e === 9 || e === 3 || e === 6) &&
                              ((e = Ml.current),
                              e !== null &&
                                  e.tag === 13 &&
                                  (e.flags |= 16384))),
                  Mv(t, l))
                : rc(t);
        }
        function rc(l) {
            var t = l;
            do {
                if ((t.flags & 32768) !== 0) {
                    Mv(t, ba);
                    return;
                }
                l = t.return;
                var a = Ih(t.alternate, t, ea);
                if (a !== null) {
                    j = a;
                    return;
                }
                if (((t = t.sibling), t !== null)) {
                    j = t;
                    return;
                }
                j = t = l;
            } while (t !== null);
            ol === 0 && (ol = 5);
        }
        function Mv(l, t) {
            do {
                var a = Ph(l.alternate, l);
                if (a !== null) {
                    ((a.flags &= 32767), (j = a));
                    return;
                }
                if (
                    ((a = l.return),
                    a !== null &&
                        ((a.flags |= 32768),
                        (a.subtreeFlags = 0),
                        (a.deletions = null)),
                    !t && ((l = l.sibling), l !== null))
                ) {
                    j = l;
                    return;
                }
                j = l = a;
            } while (l !== null);
            ((ol = 6), (j = null));
        }
        function Rm(l, t, a, e, n, u, i, f, o, m, g, S) {
            l.cancelPendingCommit = null;
            do vc();
            while (cl !== 0);
            if ((Z & 6) !== 0) throw Error(p(327));
            if (t !== null) {
                if (t === l.current) throw Error(p(177));
                (l === W && ((j = W = null), (Q = 0)),
                    (ce = t),
                    (Tt = l),
                    (jt = a),
                    (ro = n),
                    (Nv = e),
                    fg(l, t, a, i, f, o, S));
            }
        }
        function fg(l, t, a, e, n, u, i) {
            var f = t.lanes | t.childLanes;
            if (
                ((mo = f),
                (f |= Xo),
                B1(l, a, f, e, n, u),
                (ke = null),
                (a & 335544064) === a
                    ? ((Fe = qh(l)), (e = 10262))
                    : ((Fe = null), (e = 10256)),
                (t.subtreeFlags & e) !== 0 || (t.flags & e) !== 0
                    ? ((l.callbackNode = null),
                      (l.callbackPriority = 0),
                      vg(Oi, function () {
                          return (go(), null);
                      }))
                    : ((l.callbackNode = null), (l.callbackPriority = 0)),
                (Xi = !1),
                (e = (t.flags & 13878) !== 0),
                (t.subtreeFlags & 13878) !== 0 || e)
            ) {
                ((e = D.T),
                    (D.T = null),
                    (n = L.p),
                    (L.p = 2),
                    (u = Z),
                    (Z |= 4));
                try {
                    lg(l, t, a);
                } finally {
                    ((Z = u), (L.p = n), (D.T = e));
                }
            }
            ((cl = 1),
                Xi
                    ? (Je = Rg(
                          i,
                          l.containerInfo,
                          Fe,
                          vo,
                          yo,
                          sg,
                          ho,
                          go,
                          og,
                          null,
                          null,
                      ))
                    : (vo(), yo(), ho()));
        }
        function og(l) {
            if (cl !== 0) {
                var t = Tt.onRecoverableError;
                t(l, { componentStack: null });
            }
        }
        function sg() {
            cl === 3 && ((cl = 0), vv(ce, Tt), (cl = 4));
        }
        function vo() {
            if (cl === 1) {
                cl = 0;
                var l = Tt,
                    t = ce,
                    a = jt,
                    e = (t.flags & 13878) !== 0;
                if ((t.subtreeFlags & 13878) !== 0 || e) {
                    ((e = D.T), (D.T = null));
                    var n = L.p;
                    L.p = 2;
                    var u = Z;
                    Z |= 4;
                    try {
                        ((Gn = Vi = !1), mv(t, l, a), (a = No));
                        var i = Lr(l.containerInfo),
                            f = a.focusedElem,
                            o = a.selectionRange;
                        if (
                            i !== f &&
                            f &&
                            f.ownerDocument &&
                            Zr(f.ownerDocument.documentElement, f)
                        ) {
                            if (o !== null && Qo(f)) {
                                var m = o.start,
                                    g = o.end;
                                if (
                                    (g === void 0 && (g = m),
                                    'selectionStart' in f)
                                )
                                    ((f.selectionStart = m),
                                        (f.selectionEnd = Math.min(
                                            g,
                                            f.value.length,
                                        )));
                                else {
                                    var S = f.ownerDocument || document,
                                        d = (S && S.defaultView) || window;
                                    if (d.getSelection) {
                                        var h = d.getSelection(),
                                            T = f.textContent.length,
                                            O = Math.min(o.start, T),
                                            U =
                                                o.end === void 0
                                                    ? O
                                                    : Math.min(o.end, T);
                                        !h.extend &&
                                            O > U &&
                                            ((i = U), (U = O), (O = i));
                                        var r = kd(f, O),
                                            s = kd(f, U);
                                        if (
                                            r &&
                                            s &&
                                            (h.rangeCount !== 1 ||
                                                h.anchorNode !== r.node ||
                                                h.anchorOffset !== r.offset ||
                                                h.focusNode !== s.node ||
                                                h.focusOffset !== s.offset)
                                        ) {
                                            var v = S.createRange();
                                            (v.setStart(r.node, r.offset),
                                                h.removeAllRanges(),
                                                O > U
                                                    ? (h.addRange(v),
                                                      h.extend(
                                                          s.node,
                                                          s.offset,
                                                      ))
                                                    : (v.setEnd(
                                                          s.node,
                                                          s.offset,
                                                      ),
                                                      h.addRange(v)));
                                        }
                                    }
                                }
                            }
                            for (S = [], h = f; (h = h.parentNode); )
                                h.nodeType === 1 &&
                                    S.push({
                                        element: h,
                                        left: h.scrollLeft,
                                        top: h.scrollTop,
                                    });
                            for (
                                typeof f.focus == 'function' && f.focus(),
                                    f = 0;
                                f < S.length;
                                f++
                            ) {
                                var b = S[f];
                                ((b.element.scrollLeft = b.left),
                                    (b.element.scrollTop = b.top));
                            }
                        }
                        ((fn = !!po), (No = po = null));
                    } finally {
                        ((Z = u), (L.p = n), (D.T = e));
                    }
                }
                ((l.current = t), (cl = 2));
            }
        }
        function yo() {
            if (cl === 2) {
                cl = 0;
                var l = Tt,
                    t = ce,
                    a = (t.flags & 8772) !== 0;
                if ((t.subtreeFlags & 8772) !== 0 || a) {
                    ((a = D.T), (D.T = null));
                    var e = L.p;
                    L.p = 2;
                    var n = Z;
                    Z |= 4;
                    try {
                        iv(l, t.alternate, t);
                    } finally {
                        ((Z = n), (L.p = e), (D.T = a));
                    }
                }
                cl = 3;
            }
        }
        function ho() {
            if (cl === 4 || cl === 3) {
                cl = 0;
                var l = Je;
                ((Je = null), O1());
                var t = Tt,
                    a = ce,
                    e = jt,
                    n = Nv,
                    u = (e & 335544064) === e ? 10262 : 10256;
                if (
                    ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0
                        ? (cl = 5)
                        : ((cl = 0), (ce = Tt = null), Dv(t, t.pendingLanes)),
                    (u = t.pendingLanes),
                    u === 0 && (Aa = null),
                    Bo(e),
                    (a = a.stateNode),
                    Wl && typeof Wl.onCommitFiberRoot == 'function')
                )
                    try {
                        Wl.onCommitFiberRoot(
                            yu,
                            a,
                            void 0,
                            (a.current.flags & 128) === 128,
                        );
                    } catch {}
                if (n !== null) {
                    ((a = D.T), (u = L.p), (L.p = 2), (D.T = null));
                    try {
                        for (
                            var i = t.onRecoverableError, f = 0;
                            f < n.length;
                            f++
                        ) {
                            var o = n[f];
                            i(o.value, { componentStack: o.stack });
                        }
                    } finally {
                        ((D.T = a), (L.p = u));
                    }
                }
                if (
                    ((n = ke),
                    (i = Fe),
                    (Fe = null),
                    n !== null &&
                        ((ke = null), i === null && (i = []), l !== null))
                )
                    for (o = 0; o < n.length; o++)
                        ((a = (0, n[o])(i)),
                            a !== void 0 && l.finished.finally(a));
                ((jt & 3) !== 0 && vc(),
                    Vt(t),
                    (u = t.pendingLanes),
                    (e & 261930) !== 0 && (u & 42) !== 0
                        ? t === hi
                            ? Wn++
                            : ((Wn = 0), (hi = t))
                        : ((Wn = 0), (hi = null)),
                    Eu(0, !1));
            }
        }
        function Dv(l, t) {
            (l.pooledCacheLanes &= t) === 0 &&
                ((t = l.pooledCache),
                t != null && ((l.pooledCache = null), pu(t)));
        }
        function vc() {
            return (
                Je !== null && (Je.skipTransition(), (Je = null)),
                vo(),
                yo(),
                ho(),
                go()
            );
        }
        function go() {
            if (cl !== 5) return !1;
            var l = Tt,
                t = mo;
            mo = 0;
            var a = Bo(jt),
                e = D.T,
                n = L.p;
            try {
                ((L.p = 32 > a ? 32 : a), (D.T = null), (a = ro), (ro = null));
                var u = Tt,
                    i = jt;
                if (((cl = 0), (ce = Tt = null), (jt = 0), (Z & 6) !== 0))
                    throw Error(p(331));
                var f = Z;
                if (
                    ((Z |= 4),
                    bv(u.current),
                    yv(u, u.current, i, a),
                    (Z = f),
                    Eu(0, !1),
                    Wl && typeof Wl.onPostCommitFiberRoot == 'function')
                )
                    try {
                        Wl.onPostCommitFiberRoot(yu, u);
                    } catch {}
                return !0;
            } finally {
                ((L.p = n), (D.T = e), Dv(l, t));
            }
        }
        function Hm(l, t, a) {
            ((t = mt(a, t)),
                (t = Ff(l.stateNode, t, 2)),
                (l = za(l, t, 2)),
                l !== null && (gu(l, 2), Vt(l)));
        }
        function k(l, t, a) {
            if (l.tag === 3) Hm(l, l, a);
            else
                for (; t !== null; ) {
                    if (t.tag === 3) {
                        Hm(t, l, a);
                        break;
                    } else if (t.tag === 1) {
                        var e = t.stateNode;
                        if (
                            typeof t.type.getDerivedStateFromError ==
                                'function' ||
                            (typeof e.componentDidCatch == 'function' &&
                                (Aa === null || !Aa.has(e)))
                        ) {
                            ((l = mt(a, l)),
                                (a = w0(2)),
                                (e = za(t, a, 2)),
                                e !== null &&
                                    (K0(a, e, t, l), gu(e, 2), Vt(e)));
                            break;
                        }
                    }
                    t = t.return;
                }
        }
        function df(l, t, a) {
            var e = l.pingCache;
            if (e === null) {
                e = l.pingCache = new eg();
                var n = new Set();
                e.set(t, n);
            } else
                ((n = e.get(t)),
                    n === void 0 && ((n = new Set()), e.set(t, n)));
            n.has(a) ||
                ((gs = !0),
                n.add(a),
                (l = dg.bind(null, l, t, a)),
                t.then(l, l));
        }
        function dg(l, t, a) {
            var e = l.pingCache;
            (e !== null && e.delete(t),
                (l.pingedLanes |= l.suspendedLanes & a),
                (l.warmLanes &= ~a),
                W === l &&
                    (Q & a) === a &&
                    ((ol === 4 ||
                        (ol === 3 &&
                            (Q & 62914560) === Q &&
                            300 > $l() - dc)) &&
                    (Z & 2) === 0
                        ? an(l, 0)
                        : (Zi |= a),
                    ln === Q && (ln = 0)),
                Vt(l));
        }
        function Uv(l, t) {
            (t === 0 && (t = Nr()),
                (l = de(l, t)),
                l !== null && (gu(l, t), Vt(l)));
        }
        function mg(l) {
            var t = l.memoizedState,
                a = 0;
            (t !== null && (a = t.retryLane), Uv(l, a));
        }
        function rg(l, t) {
            var a = 0;
            switch (l.tag) {
                case 31:
                case 13:
                    var e = l.stateNode,
                        n = l.memoizedState;
                    n !== null && (a = n.retryLane);
                    break;
                case 19:
                    e = l.stateNode;
                    break;
                case 22:
                    e = l.stateNode._retryCache;
                    break;
                default:
                    throw Error(p(314));
            }
            (e !== null && e.delete(t), Uv(l, a));
        }
        function vg(l, t) {
            return Ro(l, t);
        }
        var en = null,
            Ae = null,
            bo = !1,
            Ji = !1,
            mf = !1,
            pa = 0;
        function Vt(l) {
            (l !== Ae &&
                l.next === null &&
                (Ae === null ? (en = Ae = l) : (Ae = Ae.next = l)),
                (Ji = !0),
                bo || ((bo = !0), hg()));
        }
        function Eu(l, t) {
            if (!mf && Ji) {
                mf = !0;
                do
                    for (var a = !1, e = en; e !== null; ) {
                        if (!t)
                            if (l !== 0) {
                                var n = e.pendingLanes;
                                if (n === 0) var u = 0;
                                else {
                                    var i = e.suspendedLanes,
                                        f = e.pingedLanes;
                                    ((u = (1 << (31 - Il(42 | l) + 1)) - 1),
                                        (u &= n & ~(i & ~f)),
                                        (u =
                                            u & 201326741
                                                ? (u & 201326741) | 1
                                                : u
                                                  ? u | 2
                                                  : 0));
                                }
                                u !== 0 && ((a = !0), Bm(e, u));
                            } else
                                ((u = Q),
                                    (u = Wi(
                                        e,
                                        e === W ? u : 0,
                                        e.cancelPendingCommit !== null ||
                                            e.timeoutHandle !== -1,
                                    )),
                                    (u & 3) === 0 ||
                                        hu(e, u) ||
                                        ((a = !0), Bm(e, u)));
                        e = e.next;
                    }
                while (a);
                mf = !1;
            }
        }
        function yg() {
            Rv();
        }
        function Rv() {
            Ji = bo = !1;
            var l = 0;
            pa !== 0 && Og() && (l = pa);
            for (var t = $l(), a = null, e = en; e !== null; ) {
                var n = e.next,
                    u = Hv(e, t);
                (u === 0
                    ? ((e.next = null),
                      a === null ? (en = n) : (a.next = n),
                      n === null && (Ae = a))
                    : ((a = e), (l !== 0 || (u & 3) !== 0) && (Ji = !0)),
                    (e = n));
            }
            ((cl !== 0 && cl !== 5) || Eu(l, !1), pa !== 0 && (pa = 0));
        }
        function Hv(l, t) {
            for (
                var a = l.suspendedLanes,
                    e = l.pingedLanes,
                    n = l.expirationTimes,
                    u = l.pendingLanes & -62914561;
                0 < u;
            ) {
                var i = 31 - Il(u),
                    f = 1 << i,
                    o = n[i];
                (o === -1
                    ? ((f & a) === 0 || (f & e) !== 0) && (n[i] = H1(f, t))
                    : o <= t && (l.expiredLanes |= f),
                    (u &= ~f));
            }
            if (
                ((t = W),
                (a = Q),
                (a = Wi(
                    l,
                    l === t ? a : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                )),
                (e = l.callbackNode),
                a === 0 ||
                    (l === t && (K === 2 || K === 9)) ||
                    l.cancelPendingCommit !== null)
            )
                return (
                    e !== null && e !== null && Zc(e),
                    (l.callbackNode = null),
                    (l.callbackPriority = 0)
                );
            if ((a & 3) === 0 || hu(l, a)) {
                if (((t = a & -a), t === l.callbackPriority)) return t;
                switch ((e !== null && Zc(e), Bo(a))) {
                    case 2:
                    case 8:
                        a = br;
                        break;
                    case 32:
                        a = Oi;
                        break;
                    case 268435456:
                        a = Sr;
                        break;
                    default:
                        a = Oi;
                }
                return (
                    (e = Bv.bind(null, l)),
                    (a = Ro(a, e)),
                    (l.callbackPriority = t),
                    (l.callbackNode = a),
                    t
                );
            }
            return (
                e !== null && e !== null && Zc(e),
                (l.callbackPriority = 2),
                (l.callbackNode = null),
                2
            );
        }
        function Bv(l, t) {
            if (cl !== 0 && cl !== 5)
                return (
                    (l.callbackNode = null),
                    (l.callbackPriority = 0),
                    null
                );
            var a = l.callbackNode;
            if (vc() && l.callbackNode !== a) return null;
            var e = Q;
            return (
                (e = Wi(
                    l,
                    l === W ? e : 0,
                    l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
                )),
                e === 0
                    ? null
                    : (Ev(l, e, t),
                      Hv(l, $l()),
                      l.callbackNode != null && l.callbackNode === a
                          ? Bv.bind(null, l)
                          : null)
            );
        }
        function Bm(l, t) {
            if (vc()) return null;
            Ev(l, t, !0);
        }
        function hg() {
            Ag(function () {
                (Z & 6) !== 0 ? Ro(gr, yg) : Rv();
            });
        }
        function Ss() {
            if (pa === 0) {
                var l = ee;
                (l === 0 &&
                    ((l = xu), (xu <<= 1), (xu & 261888) === 0 && (xu = 256)),
                    (pa = l));
            }
            return pa;
        }
        function Ym(l) {
            return l == null || typeof l == 'symbol' || typeof l == 'boolean'
                ? null
                : typeof l == 'function'
                  ? l
                  : ni(l);
        }
        function gg(l, t, a, e, n) {
            if (t === 'submit' && a && a.stateNode === n) {
                var u = Ym((n[Ll] || null).action),
                    i = e.submitter;
                i &&
                    ((t = (t = i[Ll] || null)
                        ? Ym(t.formAction)
                        : i.getAttribute('formAction')),
                    t !== null && ((u = t), (i = null)));
                var f = new Pi('action', 'action', null, e, n);
                l.push({
                    event: f,
                    listeners: [
                        {
                            instance: null,
                            listener: function () {
                                if (e.defaultPrevented) {
                                    if (pa !== 0) {
                                        var o = new FormData(n, i);
                                        Jf(
                                            a,
                                            {
                                                pending: !0,
                                                data: o,
                                                method: n.method,
                                                action: u,
                                            },
                                            null,
                                            o,
                                        );
                                    }
                                } else
                                    typeof u == 'function' &&
                                        (f.preventDefault(),
                                        (o = new FormData(n, i)),
                                        Jf(
                                            a,
                                            {
                                                pending: !0,
                                                data: o,
                                                method: n.method,
                                                action: u,
                                            },
                                            u,
                                            o,
                                        ));
                            },
                            currentTarget: n,
                        },
                    ],
                });
            }
        }
        for (Iu = 0; Iu < qf.length; Iu++)
            ((Pu = qf[Iu]),
                (qm = Pu.toLowerCase()),
                (xm = Pu[0].toUpperCase() + Pu.slice(1)),
                Et(qm, 'on' + xm));
        var Pu, qm, xm, Iu;
        Et(Kr, 'onAnimationEnd');
        Et(Jr, 'onAnimationIteration');
        Et(kr, 'onAnimationStart');
        Et('dblclick', 'onDoubleClick');
        Et('focusin', 'onFocus');
        Et('focusout', 'onBlur');
        Et(Ch, 'onTransitionRun');
        Et(Mh, 'onTransitionStart');
        Et(Dh, 'onTransitionCancel');
        Et(Fr, 'onTransitionEnd');
        We('onMouseEnter', ['mouseout', 'mouseover']);
        We('onMouseLeave', ['mouseout', 'mouseover']);
        We('onPointerEnter', ['pointerout', 'pointerover']);
        We('onPointerLeave', ['pointerout', 'pointerover']);
        oe(
            'onChange',
            'change click focusin focusout input keydown keyup selectionchange'.split(
                ' ',
            ),
        );
        oe(
            'onSelect',
            'focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange'.split(
                ' ',
            ),
        );
        oe('onBeforeInput', [
            'compositionend',
            'keypress',
            'textInput',
            'paste',
        ]);
        oe(
            'onCompositionEnd',
            'compositionend focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        oe(
            'onCompositionStart',
            'compositionstart focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        oe(
            'onCompositionUpdate',
            'compositionupdate focusout keydown keypress keyup mousedown'.split(
                ' ',
            ),
        );
        var cu =
                'abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting'.split(
                    ' ',
                ),
            bg = new Set(
                'beforetoggle cancel close invalid load scroll scrollend toggle'
                    .split(' ')
                    .concat(cu),
            );
        function Yv(l, t) {
            t = (t & 4) !== 0;
            for (var a = 0; a < l.length; a++) {
                var e = l[a],
                    n = e.event;
                e = e.listeners;
                l: {
                    var u = void 0;
                    if (t)
                        for (var i = e.length - 1; 0 <= i; i--) {
                            var f = e[i],
                                o = f.instance,
                                m = f.currentTarget;
                            if (
                                ((f = f.listener),
                                o !== u && n.isPropagationStopped())
                            )
                                break l;
                            ((u = f), (n.currentTarget = m));
                            try {
                                u(n);
                            } catch (g) {
                                Ai(g);
                            }
                            ((n.currentTarget = null), (u = o));
                        }
                    else
                        for (i = 0; i < e.length; i++) {
                            if (
                                ((f = e[i]),
                                (o = f.instance),
                                (m = f.currentTarget),
                                (f = f.listener),
                                o !== u && n.isPropagationStopped())
                            )
                                break l;
                            ((u = f), (n.currentTarget = m));
                            try {
                                u(n);
                            } catch (g) {
                                Ai(g);
                            }
                            ((n.currentTarget = null), (u = o));
                        }
                }
            }
        }
        function G(l, t) {
            var a = t[Ud];
            a === void 0 && (a = t[Ud] = new Set());
            var e = l + '__bubble';
            a.has(e) || (qv(t, l, 2, !1), a.add(e));
        }
        function rf(l, t, a) {
            var e = 0;
            (t && (e |= 4), qv(a, l, e, t));
        }
        var li = '_reactListening' + Math.random().toString(36).slice(2);
        function ps(l) {
            if (!l[li]) {
                ((l[li] = !0),
                    Ar.forEach(function (a) {
                        a !== 'selectionchange' &&
                            (bg.has(a) || rf(a, !1, l), rf(a, !0, l));
                    }));
                var t = l.nodeType === 9 ? l : l.ownerDocument;
                t === null ||
                    t[li] ||
                    ((t[li] = !0), rf('selectionchange', !1, t));
            }
        }
        function qv(l, t, a, e) {
            switch (iy(t)) {
                case 2:
                    var n = sb;
                    break;
                case 8:
                    n = db;
                    break;
                default:
                    n = As;
            }
            ((a = n.bind(null, t, a, l)),
                (n = void 0),
                !Rf ||
                    (t !== 'touchstart' &&
                        t !== 'touchmove' &&
                        t !== 'wheel') ||
                    (n = !0),
                e
                    ? n !== void 0
                        ? l.addEventListener(t, a, { capture: !0, passive: n })
                        : l.addEventListener(t, a, !0)
                    : n !== void 0
                      ? l.addEventListener(t, a, { passive: n })
                      : l.addEventListener(t, a, !1));
        }
        function vf(l, t, a, e, n) {
            var u = e;
            if ((t & 1) === 0 && (t & 2) === 0 && e !== null)
                l: for (;;) {
                    if (e === null) return;
                    var i = e.tag;
                    if (i === 3 || i === 4) {
                        var f = e.stateNode.containerInfo;
                        if (f === n) break;
                        if (i === 4)
                            for (i = e.return; i !== null; ) {
                                var o = i.tag;
                                if (
                                    (o === 3 || o === 4) &&
                                    i.stateNode.containerInfo === n
                                )
                                    return;
                                i = i.return;
                            }
                        for (; f !== null; ) {
                            if (((i = Ja(f)), i === null)) return;
                            if (
                                ((o = i.tag),
                                o === 5 || o === 6 || o === 26 || o === 27)
                            ) {
                                e = u = i;
                                continue l;
                            }
                            f = f.parentNode;
                        }
                    }
                    e = e.return;
                }
            Yr(function () {
                var m = u,
                    g = qo(a),
                    S = [];
                l: {
                    var d = $r.get(l);
                    if (d !== void 0) {
                        var h = Pi,
                            T = l;
                        switch (l) {
                            case 'keypress':
                                if (ii(a) === 0) break l;
                            case 'keydown':
                            case 'keyup':
                                h = nh;
                                break;
                            case 'focusin':
                                ((T = 'focus'), (h = Fc));
                                break;
                            case 'focusout':
                                ((T = 'blur'), (h = Fc));
                                break;
                            case 'beforeblur':
                            case 'afterblur':
                                h = Fc;
                                break;
                            case 'click':
                                if (a.button === 2) break l;
                            case 'auxclick':
                            case 'dblclick':
                            case 'mousedown':
                            case 'mousemove':
                            case 'mouseup':
                            case 'mouseout':
                            case 'mouseover':
                            case 'contextmenu':
                                h = jd;
                                break;
                            case 'drag':
                            case 'dragend':
                            case 'dragenter':
                            case 'dragexit':
                            case 'dragleave':
                            case 'dragover':
                            case 'dragstart':
                            case 'drop':
                                h = K1;
                                break;
                            case 'touchcancel':
                            case 'touchend':
                            case 'touchmove':
                            case 'touchstart':
                                h = oh;
                                break;
                            case Kr:
                            case Jr:
                            case kr:
                                h = F1;
                                break;
                            case Fr:
                                h = dh;
                                break;
                            case 'scroll':
                            case 'scrollend':
                                h = L1;
                                break;
                            case 'wheel':
                                h = rh;
                                break;
                            case 'copy':
                            case 'cut':
                            case 'paste':
                                h = W1;
                                break;
                            case 'gotpointercapture':
                            case 'lostpointercapture':
                            case 'pointercancel':
                            case 'pointerdown':
                            case 'pointermove':
                            case 'pointerout':
                            case 'pointerover':
                            case 'pointerup':
                                h = Xd;
                                break;
                            case 'submit':
                                h = ch;
                                break;
                            case 'toggle':
                            case 'beforetoggle':
                                h = yh;
                        }
                        var O = (t & 4) !== 0,
                            U = !O && (l === 'scroll' || l === 'scrollend'),
                            r = O ? (d !== null ? d + 'Capture' : null) : d;
                        O = [];
                        for (var s = m, v; s !== null; ) {
                            var b = s;
                            if (
                                ((v = b.stateNode),
                                (b = b.tag),
                                (b !== 5 && b !== 26 && b !== 27) ||
                                    v === null ||
                                    r === null ||
                                    ((b = Pn(s, r)),
                                    b != null && O.push(fu(s, b, v))),
                                U)
                            )
                                break;
                            s = s.return;
                        }
                        0 < O.length &&
                            ((d = new h(d, T, null, a, g)),
                            S.push({ event: d, listeners: O }));
                    }
                }
                if ((t & 7) === 0) {
                    l: {
                        if (
                            ((h = l === 'mouseover' || l === 'pointerover'),
                            (d = l === 'mouseout' || l === 'pointerout'),
                            h &&
                                a !== Uf &&
                                (T = a.relatedTarget || a.fromElement) &&
                                (Ja(T) || T[sn]))
                        )
                            break l;
                        (d || h) &&
                            ((T =
                                g.window === g
                                    ? g
                                    : (h = g.ownerDocument)
                                      ? h.defaultView || h.parentWindow
                                      : window),
                            d
                                ? ((h = a.relatedTarget || a.toElement),
                                  (d = m),
                                  (h = h ? Ja(h) : null),
                                  h !== null &&
                                      ((U = vu(h)),
                                      (O = h.tag),
                                      h !== U ||
                                          (O !== 5 && O !== 27 && O !== 6)) &&
                                      (h = null))
                                : ((d = null), (h = m)),
                            d !== h &&
                                ((O = jd),
                                (b = 'onMouseLeave'),
                                (r = 'onMouseEnter'),
                                (s = 'mouse'),
                                (l === 'pointerout' || l === 'pointerover') &&
                                    ((O = Xd),
                                    (b = 'onPointerLeave'),
                                    (r = 'onPointerEnter'),
                                    (s = 'pointer')),
                                (U = d == null ? T : qn(d)),
                                (v = h == null ? T : qn(h)),
                                (T = new O(b, s + 'leave', d, a, g)),
                                (T.target = U),
                                (T.relatedTarget = v),
                                (b = null),
                                Ja(g) === m &&
                                    ((O = new O(r, s + 'enter', h, a, g)),
                                    (O.target = v),
                                    (O.relatedTarget = U),
                                    (b = O)),
                                (U = b),
                                (O = d && h ? Sf(d, h, Sg) : null),
                                d !== null && Gm(S, T, d, O, !1),
                                h !== null &&
                                    U !== null &&
                                    Gm(S, U, h, O, !0)));
                    }
                    l: {
                        if (
                            ((d = m ? qn(m) : window),
                            (h = d.nodeName && d.nodeName.toLowerCase()),
                            h === 'select' ||
                                (h === 'input' && d.type === 'file'))
                        )
                            var E = wd;
                        else if (Ld(d))
                            if (Xr) E = Oh;
                            else {
                                E = Eh;
                                var B = Th;
                            }
                        else
                            ((h = d.nodeName),
                                !h ||
                                h.toLowerCase() !== 'input' ||
                                (d.type !== 'checkbox' && d.type !== 'radio')
                                    ? m && Yo(m.elementType) && (E = wd)
                                    : (E = zh));
                        if (E && (E = E(l, m))) {
                            Qr(S, E, a, g);
                            break l;
                        }
                        B && B(l, d, m);
                    }
                    switch (((B = m ? qn(m) : window), l)) {
                        case 'focusin':
                            (Ld(B) || B.contentEditable === 'true') &&
                                ((He = B), (Bf = m), (Xn = null));
                            break;
                        case 'focusout':
                            Xn = Bf = He = null;
                            break;
                        case 'mousedown':
                            Yf = !0;
                            break;
                        case 'contextmenu':
                        case 'mouseup':
                        case 'dragend':
                            ((Yf = !1), Fd(S, a, g));
                            break;
                        case 'selectionchange':
                            if (Ah) break;
                        case 'keydown':
                        case 'keyup':
                            Fd(S, a, g);
                    }
                    var A;
                    if (jo)
                        l: {
                            switch (l) {
                                case 'compositionstart':
                                    var M = 'onCompositionStart';
                                    break l;
                                case 'compositionend':
                                    M = 'onCompositionEnd';
                                    break l;
                                case 'compositionupdate':
                                    M = 'onCompositionUpdate';
                                    break l;
                            }
                            M = void 0;
                        }
                    else
                        Re
                            ? Gr(l, a) && (M = 'onCompositionEnd')
                            : l === 'keydown' &&
                              a.keyCode === 229 &&
                              (M = 'onCompositionStart');
                    (M &&
                        (xr &&
                            a.locale !== 'ko' &&
                            (Re || M !== 'onCompositionStart'
                                ? M === 'onCompositionEnd' && Re && (A = qr())
                                : ((ha = g),
                                  (xo =
                                      'value' in ha
                                          ? ha.value
                                          : ha.textContent),
                                  (Re = !0))),
                        (B = ki(m, M)),
                        0 < B.length &&
                            ((M = new Qd(M, l, null, a, g)),
                            S.push({ event: M, listeners: B }),
                            A
                                ? (M.data = A)
                                : ((A = jr(a)), A !== null && (M.data = A)))),
                        (A = gh ? bh(l, a) : Sh(l, a)) &&
                            ((M = ki(m, 'onBeforeInput')),
                            0 < M.length &&
                                ((B = new Qd(
                                    'onBeforeInput',
                                    'beforeinput',
                                    null,
                                    a,
                                    g,
                                )),
                                S.push({ event: B, listeners: M }),
                                (B.data = A))),
                        gg(S, l, m, a, g));
                }
                Yv(S, t);
            });
        }
        function fu(l, t, a) {
            return { instance: l, listener: t, currentTarget: a };
        }
        function ki(l, t) {
            for (var a = t + 'Capture', e = []; l !== null; ) {
                var n = l,
                    u = n.stateNode;
                if (
                    ((n = n.tag),
                    (n !== 5 && n !== 26 && n !== 27) ||
                        u === null ||
                        ((n = Pn(l, a)),
                        n != null && e.unshift(fu(l, n, u)),
                        (n = Pn(l, t)),
                        n != null && e.push(fu(l, n, u))),
                    l.tag === 3)
                )
                    return e;
                l = l.return;
            }
            return [];
        }
        function Sg(l) {
            if (l === null) return null;
            do l = l.return;
            while (l && l.tag !== 5 && l.tag !== 27);
            return l || null;
        }
        function Gm(l, t, a, e, n) {
            for (var u = t._reactName, i = []; a !== null && a !== e; ) {
                var f = a,
                    o = f.alternate,
                    m = f.stateNode;
                if (((f = f.tag), o !== null && o === e)) break;
                ((f !== 5 && f !== 26 && f !== 27) ||
                    m === null ||
                    ((o = m),
                    n
                        ? ((m = Pn(a, u)), m != null && i.unshift(fu(a, m, o)))
                        : n ||
                          ((m = Pn(a, u)), m != null && i.push(fu(a, m, o)))),
                    (a = a.return));
            }
            i.length !== 0 && l.push({ event: t, listeners: i });
        }
        var pg = /\r\n?/g,
            Ng = /\u0000|\uFFFD/g;
        function jm(l) {
            return (typeof l == 'string' ? l : '' + l)
                .replace(
                    pg,
                    `
`,
                )
                .replace(Ng, '');
        }
        function xv(l, t) {
            return ((t = jm(t)), jm(l) === t);
        }
        function J(l, t, a, e, n, u) {
            switch (a) {
                case 'children':
                    if (typeof e == 'string')
                        t === 'body' ||
                            (t === 'textarea' && e === '') ||
                            Ie(l, e);
                    else if (typeof e == 'number' || typeof e == 'bigint')
                        t !== 'body' && Ie(l, '' + e);
                    else return;
                    break;
                case 'className':
                    Qu(l, 'class', e);
                    break;
                case 'tabIndex':
                    Qu(l, 'tabindex', e);
                    break;
                case 'dir':
                case 'role':
                case 'viewBox':
                case 'width':
                case 'height':
                    Qu(l, a, e);
                    break;
                case 'style':
                    Br(l, e, u);
                    return;
                case 'data':
                    if (t !== 'object') {
                        Qu(l, 'data', e);
                        break;
                    }
                case 'src':
                case 'href':
                    if (e === '' && (t !== 'a' || a !== 'href')) {
                        l.removeAttribute(a);
                        break;
                    }
                    if (
                        e == null ||
                        typeof e == 'function' ||
                        typeof e == 'symbol' ||
                        typeof e == 'boolean'
                    ) {
                        l.removeAttribute(a);
                        break;
                    }
                    ((e = ni(e)), l.setAttribute(a, e));
                    break;
                case 'action':
                case 'formAction':
                    if (typeof e == 'function') {
                        l.setAttribute(
                            a,
                            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
                        );
                        break;
                    } else
                        typeof u == 'function' &&
                            (a === 'formAction'
                                ? (t !== 'input' &&
                                      J(l, t, 'name', n.name, n, null),
                                  J(
                                      l,
                                      t,
                                      'formEncType',
                                      n.formEncType,
                                      n,
                                      null,
                                  ),
                                  J(l, t, 'formMethod', n.formMethod, n, null),
                                  J(l, t, 'formTarget', n.formTarget, n, null))
                                : (J(l, t, 'encType', n.encType, n, null),
                                  J(l, t, 'method', n.method, n, null),
                                  J(l, t, 'target', n.target, n, null)));
                    if (
                        e == null ||
                        typeof e == 'symbol' ||
                        typeof e == 'boolean'
                    ) {
                        l.removeAttribute(a);
                        break;
                    }
                    ((e = ni(e)), l.setAttribute(a, e));
                    break;
                case 'onClick':
                    e != null && (l.onclick = Yt);
                    return;
                case 'onScroll':
                    e != null && G('scroll', l);
                    return;
                case 'onScrollEnd':
                    e != null && G('scrollend', l);
                    return;
                case 'dangerouslySetInnerHTML':
                    if (e != null) {
                        if (typeof e != 'object' || !('__html' in e))
                            throw Error(p(61));
                        if (((a = e.__html), a != null)) {
                            if (n.children != null) throw Error(p(60));
                            u?.__html !== a && (l.innerHTML = a);
                        }
                    }
                    break;
                case 'multiple':
                    l.multiple =
                        e && typeof e != 'function' && typeof e != 'symbol';
                    break;
                case 'muted':
                    l.muted =
                        e && typeof e != 'function' && typeof e != 'symbol';
                    break;
                case 'suppressContentEditableWarning':
                case 'suppressHydrationWarning':
                case 'defaultValue':
                case 'defaultChecked':
                case 'innerHTML':
                case 'ref':
                    break;
                case 'autoFocus':
                    break;
                case 'xlinkHref':
                    if (
                        e == null ||
                        typeof e == 'function' ||
                        typeof e == 'boolean' ||
                        typeof e == 'symbol'
                    ) {
                        l.removeAttribute('xlink:href');
                        break;
                    }
                    ((a = ni(e)),
                        l.setAttributeNS(
                            atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                            'xlink:href',
                            a,
                        ));
                    break;
                case 'contentEditable':
                case 'spellCheck':
                case 'draggable':
                case 'value':
                case 'autoReverse':
                case 'externalResourcesRequired':
                case 'focusable':
                case 'preserveAlpha':
                    e != null && typeof e != 'function' && typeof e != 'symbol'
                        ? l.setAttribute(a, e)
                        : l.removeAttribute(a);
                    break;
                case 'inert':
                case 'allowFullScreen':
                case 'async':
                case 'autoPlay':
                case 'controls':
                case 'credentialless':
                case 'default':
                case 'defer':
                case 'disabled':
                case 'disablePictureInPicture':
                case 'disableRemotePlayback':
                case 'formNoValidate':
                case 'hidden':
                case 'loop':
                case 'noModule':
                case 'noValidate':
                case 'open':
                case 'playsInline':
                case 'readOnly':
                case 'required':
                case 'reversed':
                case 'scoped':
                case 'seamless':
                case 'itemScope':
                    e && typeof e != 'function' && typeof e != 'symbol'
                        ? l.setAttribute(a, '')
                        : l.removeAttribute(a);
                    break;
                case 'capture':
                case 'download':
                    e === !0
                        ? l.setAttribute(a, '')
                        : e !== !1 &&
                            e != null &&
                            typeof e != 'function' &&
                            typeof e != 'symbol'
                          ? l.setAttribute(a, e)
                          : l.removeAttribute(a);
                    break;
                case 'cols':
                case 'rows':
                case 'size':
                case 'span':
                    e != null &&
                    typeof e != 'function' &&
                    typeof e != 'symbol' &&
                    !isNaN(e) &&
                    1 <= e
                        ? l.setAttribute(a, e)
                        : l.removeAttribute(a);
                    break;
                case 'rowSpan':
                case 'start':
                    e == null ||
                    typeof e == 'function' ||
                    typeof e == 'symbol' ||
                    isNaN(e)
                        ? l.removeAttribute(a)
                        : l.setAttribute(a, e);
                    break;
                case 'popover':
                    (G('beforetoggle', l), G('toggle', l), ei(l, 'popover', e));
                    break;
                case 'xlinkActuate':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:actuate',
                        e,
                    );
                    break;
                case 'xlinkArcrole':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:arcrole',
                        e,
                    );
                    break;
                case 'xlinkRole':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:role',
                        e,
                    );
                    break;
                case 'xlinkShow':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:show',
                        e,
                    );
                    break;
                case 'xlinkTitle':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:title',
                        e,
                    );
                    break;
                case 'xlinkType':
                    Kt(
                        l,
                        atob('aHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaw=='),
                        'xlink:type',
                        e,
                    );
                    break;
                case 'xmlBase':
                    Kt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:base',
                        e,
                    );
                    break;
                case 'xmlLang':
                    Kt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:lang',
                        e,
                    );
                    break;
                case 'xmlSpace':
                    Kt(
                        l,
                        atob(
                            'aHR0cDovL3d3dy53My5vcmcvWE1MLzE5OTgvbmFtZXNwYWNl',
                        ),
                        'xml:space',
                        e,
                    );
                    break;
                case 'is':
                    ei(l, 'is', e);
                    break;
                case 'innerText':
                case 'textContent':
                    return;
                default:
                    if (
                        !(2 < a.length) ||
                        (a[0] !== 'o' && a[0] !== 'O') ||
                        (a[1] !== 'n' && a[1] !== 'N')
                    )
                        ((a = V1.get(a) || a), ei(l, a, e));
                    else return;
            }
            V = !0;
        }
        function So(l, t, a, e, n, u) {
            switch (a) {
                case 'style':
                    Br(l, e, u);
                    return;
                case 'dangerouslySetInnerHTML':
                    if (e != null) {
                        if (typeof e != 'object' || !('__html' in e))
                            throw Error(p(61));
                        if (((a = e.__html), a != null)) {
                            if (n.children != null) throw Error(p(60));
                            u?.__html !== a && (l.innerHTML = a);
                        }
                    }
                    break;
                case 'children':
                    if (typeof e == 'string') Ie(l, e);
                    else if (typeof e == 'number' || typeof e == 'bigint')
                        Ie(l, '' + e);
                    else return;
                    break;
                case 'onScroll':
                    e != null && G('scroll', l);
                    return;
                case 'onScrollEnd':
                    e != null && G('scrollend', l);
                    return;
                case 'onClick':
                    e != null && (l.onclick = Yt);
                    return;
                case 'suppressContentEditableWarning':
                case 'suppressHydrationWarning':
                case 'innerHTML':
                case 'ref':
                    return;
                case 'innerText':
                case 'textContent':
                    return;
                default:
                    if (!Cr.hasOwnProperty(a))
                        l: {
                            if (
                                a[0] === 'o' &&
                                a[1] === 'n' &&
                                ((n = a.endsWith('Capture')),
                                (u = a.slice(2, n ? a.length - 7 : void 0)),
                                (t = l[Ll] || null),
                                (t = t != null ? t[a] : null),
                                typeof t == 'function' &&
                                    l.removeEventListener(u, t, n),
                                typeof e == 'function')
                            ) {
                                (typeof t != 'function' &&
                                    t !== null &&
                                    (a in l
                                        ? (l[a] = null)
                                        : l.hasAttribute(a) &&
                                          l.removeAttribute(a)),
                                    l.addEventListener(u, e, n));
                                break l;
                            }
                            ((V = !0),
                                a in l
                                    ? (l[a] = e)
                                    : e === !0
                                      ? l.setAttribute(a, '')
                                      : ei(l, a, e));
                        }
                    return;
            }
            V = !0;
        }
        function Cl(l, t, a) {
            switch (t) {
                case 'div':
                case 'span':
                case 'svg':
                case 'path':
                case 'a':
                case 'g':
                case 'p':
                case 'li':
                    break;
                case 'img':
                    (G('error', l), G('load', l));
                    var e = !1,
                        n = !1,
                        u;
                    for (u in a)
                        if (a.hasOwnProperty(u)) {
                            var i = a[u];
                            if (i != null)
                                switch (u) {
                                    case 'src':
                                        e = !0;
                                        break;
                                    case 'srcSet':
                                        n = !0;
                                        break;
                                    case 'children':
                                    case 'dangerouslySetInnerHTML':
                                        throw Error(p(137, t));
                                    default:
                                        J(l, t, u, i, a, null);
                                }
                        }
                    (n && J(l, t, 'srcSet', a.srcSet, a, null),
                        e && J(l, t, 'src', a.src, a, null));
                    return;
                case 'input':
                    G('invalid', l);
                    var f = (u = i = n = null),
                        o = null,
                        m = null;
                    for (e in a)
                        if (a.hasOwnProperty(e)) {
                            var g = a[e];
                            if (g != null)
                                switch (e) {
                                    case 'name':
                                        n = g;
                                        break;
                                    case 'type':
                                        i = g;
                                        break;
                                    case 'checked':
                                        o = g;
                                        break;
                                    case 'defaultChecked':
                                        m = g;
                                        break;
                                    case 'value':
                                        u = g;
                                        break;
                                    case 'defaultValue':
                                        f = g;
                                        break;
                                    case 'children':
                                    case 'dangerouslySetInnerHTML':
                                        if (g != null) throw Error(p(137, t));
                                        break;
                                    default:
                                        J(l, t, e, g, a, null);
                                }
                        }
                    Ur(l, u, f, o, m, i, n, !1);
                    return;
                case 'select':
                    (G('invalid', l), (e = i = u = null));
                    for (n in a)
                        if (a.hasOwnProperty(n) && ((f = a[n]), f != null))
                            switch (n) {
                                case 'value':
                                    u = f;
                                    break;
                                case 'defaultValue':
                                    i = f;
                                    break;
                                case 'multiple':
                                    e = f;
                                default:
                                    J(l, t, n, f, a, null);
                            }
                    ((t = u),
                        (a = i),
                        (l.multiple = !!e),
                        t != null
                            ? Xe(l, !!e, t, !1)
                            : a != null && Xe(l, !!e, a, !0));
                    return;
                case 'textarea':
                    (G('invalid', l), (u = n = e = null));
                    for (i in a)
                        if (a.hasOwnProperty(i) && ((f = a[i]), f != null))
                            switch (i) {
                                case 'value':
                                    e = f;
                                    break;
                                case 'defaultValue':
                                    n = f;
                                    break;
                                case 'children':
                                    u = f;
                                    break;
                                case 'dangerouslySetInnerHTML':
                                    if (f != null) throw Error(p(91));
                                    break;
                                default:
                                    J(l, t, i, f, a, null);
                            }
                    Hr(l, e, n, u);
                    return;
                case 'option':
                    for (o in a)
                        a.hasOwnProperty(o) &&
                            ((e = a[o]), e != null) &&
                            (o === 'selected'
                                ? (l.selected =
                                      e &&
                                      typeof e != 'function' &&
                                      typeof e != 'symbol')
                                : J(l, t, o, e, a, null));
                    return;
                case 'dialog':
                    (G('beforetoggle', l),
                        G('toggle', l),
                        G('cancel', l),
                        G('close', l));
                    break;
                case 'iframe':
                case 'object':
                    G('load', l);
                    break;
                case 'video':
                case 'audio':
                    for (e = 0; e < cu.length; e++) G(cu[e], l);
                    break;
                case 'image':
                    (G('error', l), G('load', l));
                    break;
                case 'details':
                    G('toggle', l);
                    break;
                case 'embed':
                case 'source':
                case 'link':
                    (G('error', l), G('load', l));
                case 'area':
                case 'base':
                case 'br':
                case 'col':
                case 'hr':
                case 'keygen':
                case 'meta':
                case 'param':
                case 'track':
                case 'wbr':
                case 'menuitem':
                    for (m in a)
                        if (a.hasOwnProperty(m) && ((e = a[m]), e != null))
                            switch (m) {
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    throw Error(p(137, t));
                                default:
                                    J(l, t, m, e, a, null);
                            }
                    return;
                default:
                    if (Yo(t)) {
                        for (g in a)
                            a.hasOwnProperty(g) &&
                                ((e = a[g]),
                                e !== void 0 && So(l, t, g, e, a, void 0));
                        return;
                    }
            }
            for (f in a)
                a.hasOwnProperty(f) &&
                    ((e = a[f]), e != null && J(l, t, f, e, a, null));
        }
        var Tg = {};
        function Eg(l, t, a, e) {
            switch (t) {
                case 'div':
                case 'span':
                case 'svg':
                case 'path':
                case 'a':
                case 'g':
                case 'p':
                case 'li':
                    break;
                case 'input':
                    var n = null,
                        u = null,
                        i = null,
                        f = null,
                        o = null,
                        m = null,
                        g = null;
                    for (h in a) {
                        var S = a[h];
                        if (a.hasOwnProperty(h) && S != null)
                            switch (h) {
                                case 'checked':
                                    break;
                                case 'value':
                                    break;
                                case 'defaultValue':
                                    o = S;
                                default:
                                    e.hasOwnProperty(h) ||
                                        J(l, t, h, null, e, S);
                            }
                    }
                    for (var d in e) {
                        var h = e[d];
                        if (
                            ((S = a[d]),
                            e.hasOwnProperty(d) && (h != null || S != null))
                        )
                            switch (d) {
                                case 'type':
                                    (h !== S && (V = !0), (u = h));
                                    break;
                                case 'name':
                                    (h !== S && (V = !0), (n = h));
                                    break;
                                case 'checked':
                                    (h !== S && (V = !0), (m = h));
                                    break;
                                case 'defaultChecked':
                                    (h !== S && (V = !0), (g = h));
                                    break;
                                case 'value':
                                    (h !== S && (V = !0), (i = h));
                                    break;
                                case 'defaultValue':
                                    (h !== S && (V = !0), (f = h));
                                    break;
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    if (h != null) throw Error(p(137, t));
                                    break;
                                default:
                                    h !== S && J(l, t, d, h, e, S);
                            }
                    }
                    Df(l, i, f, o, m, g, u, n);
                    return;
                case 'select':
                    h = i = f = d = null;
                    for (u in a)
                        if (((o = a[u]), a.hasOwnProperty(u) && o != null))
                            switch (u) {
                                case 'value':
                                    break;
                                case 'multiple':
                                    h = o;
                                default:
                                    e.hasOwnProperty(u) ||
                                        J(l, t, u, null, e, o);
                            }
                    for (n in e)
                        if (
                            ((u = e[n]),
                            (o = a[n]),
                            e.hasOwnProperty(n) && (u != null || o != null))
                        )
                            switch (n) {
                                case 'value':
                                    (u !== o && (V = !0), (d = u));
                                    break;
                                case 'defaultValue':
                                    (u !== o && (V = !0), (f = u));
                                    break;
                                case 'multiple':
                                    (u !== o && (V = !0), (i = u));
                                default:
                                    u !== o && J(l, t, n, u, e, o);
                            }
                    ((t = f),
                        (a = i),
                        (e = h),
                        d != null
                            ? Xe(l, !!a, d, !1)
                            : !!e != !!a &&
                              (t != null
                                  ? Xe(l, !!a, t, !0)
                                  : Xe(l, !!a, a ? [] : '', !1)));
                    return;
                case 'textarea':
                    h = d = null;
                    for (f in a)
                        if (
                            ((n = a[f]),
                            a.hasOwnProperty(f) &&
                                n != null &&
                                !e.hasOwnProperty(f))
                        )
                            switch (f) {
                                case 'value':
                                    break;
                                case 'children':
                                    break;
                                default:
                                    J(l, t, f, null, e, n);
                            }
                    for (i in e)
                        if (
                            ((n = e[i]),
                            (u = a[i]),
                            e.hasOwnProperty(i) && (n != null || u != null))
                        )
                            switch (i) {
                                case 'value':
                                    (n !== u && (V = !0), (d = n));
                                    break;
                                case 'defaultValue':
                                    (n !== u && (V = !0), (h = n));
                                    break;
                                case 'children':
                                    break;
                                case 'dangerouslySetInnerHTML':
                                    if (n != null) throw Error(p(91));
                                    break;
                                default:
                                    n !== u && J(l, t, i, n, e, u);
                            }
                    Rr(l, d, h);
                    return;
                case 'option':
                    for (var T in a)
                        ((d = a[T]),
                            a.hasOwnProperty(T) &&
                                d != null &&
                                !e.hasOwnProperty(T) &&
                                (T === 'selected'
                                    ? (l.selected = !1)
                                    : J(l, t, T, null, e, d)));
                    for (o in e)
                        ((d = e[o]),
                            (h = a[o]),
                            e.hasOwnProperty(o) &&
                                d !== h &&
                                (d != null || h != null) &&
                                (o === 'selected'
                                    ? (d !== h && (V = !0),
                                      (l.selected =
                                          d &&
                                          typeof d != 'function' &&
                                          typeof d != 'symbol'))
                                    : J(l, t, o, d, e, h)));
                    return;
                case 'img':
                case 'link':
                case 'area':
                case 'base':
                case 'br':
                case 'col':
                case 'embed':
                case 'hr':
                case 'keygen':
                case 'meta':
                case 'param':
                case 'source':
                case 'track':
                case 'wbr':
                case 'menuitem':
                    for (var O in a)
                        ((d = a[O]),
                            a.hasOwnProperty(O) &&
                                d != null &&
                                !e.hasOwnProperty(O) &&
                                J(l, t, O, null, e, d));
                    for (m in e)
                        if (
                            ((d = e[m]),
                            (h = a[m]),
                            e.hasOwnProperty(m) &&
                                d !== h &&
                                (d != null || h != null))
                        )
                            switch (m) {
                                case 'children':
                                case 'dangerouslySetInnerHTML':
                                    if (d != null) throw Error(p(137, t));
                                    break;
                                default:
                                    J(l, t, m, d, e, h);
                            }
                    return;
                default:
                    if (Yo(t)) {
                        for (var U in a)
                            ((d = a[U]),
                                a.hasOwnProperty(U) &&
                                    d !== void 0 &&
                                    !e.hasOwnProperty(U) &&
                                    So(l, t, U, void 0, e, d));
                        for (g in e)
                            ((d = e[g]),
                                (h = a[g]),
                                !e.hasOwnProperty(g) ||
                                    d === h ||
                                    (d === void 0 && h === void 0) ||
                                    So(l, t, g, d, e, h));
                        return;
                    }
            }
            for (var r in a)
                ((d = a[r]),
                    a.hasOwnProperty(r) &&
                        d != null &&
                        !e.hasOwnProperty(r) &&
                        J(l, t, r, null, e, d));
            for (S in e)
                ((d = e[S]),
                    (h = a[S]),
                    !e.hasOwnProperty(S) ||
                        d === h ||
                        (d == null && h == null) ||
                        J(l, t, S, d, e, h));
        }
        function Qm(l) {
            switch (l) {
                case 'css':
                case 'script':
                case 'font':
                case 'img':
                case 'image':
                case 'input':
                case 'link':
                    return !0;
                default:
                    return !1;
            }
        }
        function zg() {
            if (typeof performance.getEntriesByType == 'function') {
                for (
                    var l = 0,
                        t = 0,
                        a = performance.getEntriesByType('resource'),
                        e = 0;
                    e < a.length;
                    e++
                ) {
                    var n = a[e],
                        u = n.transferSize,
                        i = n.initiatorType,
                        f = n.duration;
                    if (u && f && Qm(i)) {
                        for (
                            i = 0, f = n.responseEnd, e += 1;
                            e < a.length;
                            e++
                        ) {
                            var o = a[e],
                                m = o.startTime;
                            if (m > f) break;
                            var g = o.transferSize,
                                S = o.initiatorType;
                            g &&
                                Qm(S) &&
                                ((o = o.responseEnd),
                                (i += g * (o < f ? 1 : (f - m) / (o - m))));
                        }
                        if (
                            (--e,
                            (t += (8 * (u + i)) / (n.duration / 1e3)),
                            l++,
                            10 < l)
                        )
                            break;
                    }
                }
                if (0 < l) return t / l / 1e6;
            }
            return navigator.connection &&
                ((l = navigator.connection.downlink), typeof l == 'number')
                ? l
                : 5;
        }
        var po = null,
            No = null;
        function ou(l) {
            return l.nodeType === 9 ? l : l.ownerDocument;
        }
        function Xm(l) {
            switch (l) {
                case atob('aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc='):
                    return 1;
                case atob('aHR0cDovL3d3dy53My5vcmcvMTk5OC9NYXRoL01hdGhNTA=='):
                    return 2;
                default:
                    return 0;
            }
        }
        function Gv(l, t) {
            if (l === 0)
                switch (t) {
                    case 'svg':
                        return 1;
                    case 'math':
                        return 2;
                    default:
                        return 0;
                }
            return l === 1 && t === 'foreignObject' ? 0 : l;
        }
        function jv(l, t, a, e) {
            return (
                (a = ou(a).createElement(l)),
                (a[zl] = e),
                (a[Ll] = t),
                Cl(a, l, t),
                pl(a),
                a
            );
        }
        function To(l, t) {
            return (
                l === 'textarea' ||
                l === 'noscript' ||
                typeof t.children == 'string' ||
                typeof t.children == 'number' ||
                typeof t.children == 'bigint' ||
                (typeof t.dangerouslySetInnerHTML == 'object' &&
                    t.dangerouslySetInnerHTML !== null &&
                    t.dangerouslySetInnerHTML.__html != null)
            );
        }
        var yf = null;
        function Og() {
            var l = window.event;
            return l && l.type === 'popstate'
                ? l === yf
                    ? !1
                    : ((yf = l), !0)
                : ((yf = null), !1);
        }
        var Ns = typeof setTimeout == 'function' ? setTimeout : void 0,
            _g = typeof clearTimeout == 'function' ? clearTimeout : void 0,
            Vm = typeof Promise == 'function' ? Promise : void 0,
            Zm =
                typeof requestAnimationFrame == 'function'
                    ? requestAnimationFrame
                    : Ns,
            Ag =
                typeof queueMicrotask == 'function'
                    ? queueMicrotask
                    : typeof Vm < 'u'
                      ? function (l) {
                            return Vm.resolve(null).then(l).catch(Cg);
                        }
                      : Ns;
        function Cg(l) {
            setTimeout(function () {
                throw l;
            });
        }
        function xa(l) {
            return l === 'head';
        }
        function Lm(l, t) {
            var a = t,
                e = 0;
            do {
                var n = a.nextSibling;
                if ((l.removeChild(a), n && n.nodeType === 8))
                    if (((a = n.data), a === '/$' || a === '/&')) {
                        if (e === 0) {
                            (l.removeChild(n), on(t));
                            return;
                        }
                        e--;
                    } else if (
                        a === '$' ||
                        a === '$?' ||
                        a === '$~' ||
                        a === '$!' ||
                        a === '&'
                    )
                        e++;
                    else if (a === 'html') gf(l.ownerDocument.documentElement);
                    else if (a === 'head') {
                        ((a = l.ownerDocument.head), gf(a));
                        for (var u = a.firstChild; u; ) {
                            var i = u.nextSibling,
                                f = u.nodeName;
                            (u[bu] ||
                                f === 'SCRIPT' ||
                                f === 'STYLE' ||
                                (f === 'LINK' &&
                                    u.rel.toLowerCase() === 'stylesheet') ||
                                a.removeChild(u),
                                (u = i));
                        }
                    } else a === 'body' && gf(l.ownerDocument.body);
                a = n;
            } while (a);
            on(t);
        }
        function wm(l, t) {
            var a = l;
            l = 0;
            do {
                var e = a.nextSibling;
                if (
                    (a.nodeType === 1
                        ? t
                            ? ((a._stashedDisplay = a.style.display),
                              (a.style.display = 'none'))
                            : ((a.style.display = a._stashedDisplay || ''),
                              a.getAttribute('style') === '' &&
                                  a.removeAttribute('style'))
                        : a.nodeType === 3 &&
                          (t
                              ? ((a._stashedText = a.nodeValue),
                                (a.nodeValue = ''))
                              : (a.nodeValue = a._stashedText || '')),
                    e && e.nodeType === 8)
                )
                    if (((a = e.data), a === '/$')) {
                        if (l === 0) break;
                        l--;
                    } else
                        (a !== '$' && a !== '$?' && a !== '$~' && a !== '$!') ||
                            l++;
                a = e;
            } while (a);
        }
        function Qv(l, t, a) {
            if (
                ((t =
                    CSS.escape(t) !== t ? 'r-' + btoa(t).replace(/=/g, '') : t),
                (l.style.viewTransitionName = t),
                a != null && (l.style.viewTransitionClass = a),
                (a = getComputedStyle(l)),
                a.display === 'inline')
            ) {
                if (((t = l.getClientRects()), t.length === 1)) var e = 1;
                else
                    for (var n = (e = 0); n < t.length; n++) {
                        var u = t[n];
                        0 < u.width && 0 < u.height && e++;
                    }
                e === 1 &&
                    ((l = l.style),
                    (l.display = t.length === 1 ? 'inline-block' : 'block'),
                    (l.marginTop = '-' + a.paddingTop),
                    (l.marginBottom = '-' + a.paddingBottom));
            }
        }
        function Xv(l, t) {
            ((l = l.style), (t = t.style));
            var a =
                t != null
                    ? t.hasOwnProperty('viewTransitionName')
                        ? t.viewTransitionName
                        : t.hasOwnProperty('view-transition-name')
                          ? t['view-transition-name']
                          : null
                    : null;
            ((l.viewTransitionName =
                a == null || typeof a == 'boolean' ? '' : ('' + a).trim()),
                (a =
                    t != null
                        ? t.hasOwnProperty('viewTransitionClass')
                            ? t.viewTransitionClass
                            : t.hasOwnProperty('view-transition-class')
                              ? t['view-transition-class']
                              : null
                        : null),
                (l.viewTransitionClass =
                    a == null || typeof a == 'boolean' ? '' : ('' + a).trim()),
                l.display === 'inline-block' &&
                    (t == null
                        ? (l.display = l.margin = '')
                        : ((a = t.display),
                          (l.display =
                              a == null || typeof a == 'boolean' ? '' : a),
                          (a = t.margin),
                          a != null
                              ? (l.margin = a)
                              : ((a = t.hasOwnProperty('marginTop')
                                    ? t.marginTop
                                    : t['margin-top']),
                                (l.marginTop =
                                    a == null || typeof a == 'boolean'
                                        ? ''
                                        : a),
                                (t = t.hasOwnProperty('marginBottom')
                                    ? t.marginBottom
                                    : t['margin-bottom']),
                                (l.marginBottom =
                                    t == null || typeof t == 'boolean'
                                        ? ''
                                        : t)))));
        }
        function Vv(l, t, a) {
            return (
                (a = a.ownerDocument.defaultView),
                {
                    rect: l,
                    abs: t.position === 'absolute' || t.position === 'fixed',
                    clip:
                        t.clipPath !== 'none' ||
                        t.overflow !== 'visible' ||
                        t.filter !== 'none' ||
                        t.mask !== 'none' ||
                        t.mask !== 'none' ||
                        t.borderRadius !== '0px',
                    view:
                        0 <= l.bottom &&
                        0 <= l.right &&
                        l.top <= a.innerHeight &&
                        l.left <= a.innerWidth,
                }
            );
        }
        function Eo(l) {
            var t = l.getBoundingClientRect(),
                a = getComputedStyle(l);
            return Vv(t, a, l);
        }
        function Mg(l) {
            var t = l.getBoundingClientRect();
            t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
            var a = getComputedStyle(l);
            return Vv(t, a, l);
        }
        function Dg(l) {
            return l.documentElement.clientHeight;
        }
        function Ug(l) {
            (this.addEventListener('load', l),
                this.addEventListener('error', l));
        }
        function Rg(l, t, a, e, n, u, i, f, o) {
            var m = t.nodeType === 9 ? t : t.ownerDocument;
            try {
                var g = m.startViewTransition({
                    update: function () {
                        var d = m.defaultView,
                            h = d.navigation && d.navigation.transition,
                            T = m.fonts.status;
                        e();
                        var O = [];
                        if (
                            (T === 'loaded' &&
                                (Dg(m),
                                m.fonts.status === 'loading' &&
                                    O.push(m.fonts.ready)),
                            (T = O.length),
                            l !== null)
                        )
                            for (
                                var U = l.suspenseyImages, r = 0, s = 0;
                                s < U.length;
                                s++
                            ) {
                                var v = U[s];
                                if (!v.complete) {
                                    var b = v.getBoundingClientRect();
                                    if (
                                        0 < b.bottom &&
                                        0 < b.right &&
                                        b.top < d.innerHeight &&
                                        b.left < d.innerWidth
                                    ) {
                                        if (((r += ly(v)), r > Si)) {
                                            O.length = T;
                                            break;
                                        }
                                        ((v = new Promise(Ug.bind(v))),
                                            O.push(v));
                                    }
                                }
                            }
                        if (0 < O.length)
                            return (
                                (d = Promise.race([
                                    Promise.all(O),
                                    new Promise(function (E) {
                                        return setTimeout(E, 500);
                                    }),
                                ]).then(n, n)),
                                (h
                                    ? Promise.allSettled([h.finished, d])
                                    : d
                                ).then(u, u)
                            );
                        if ((n(), h)) return h.finished.then(u, u);
                        u();
                    },
                    types: a,
                });
                m.__reactViewTransition = g;
                var S = [];
                return (
                    g.ready.then(
                        function () {
                            for (
                                var d = m.documentElement.getAnimations({
                                        subtree: !0,
                                    }),
                                    h = 0;
                                h < d.length;
                                h++
                            ) {
                                var T = d[h],
                                    O = T.effect,
                                    U = O.pseudoElement;
                                if (
                                    U != null &&
                                    U.startsWith('::view-transition')
                                ) {
                                    (S.push(T), (T = O.getKeyframes()));
                                    for (
                                        var r = (U = void 0), s = !0, v = 0;
                                        v < T.length;
                                        v++
                                    ) {
                                        var b = T[v],
                                            E = b.width;
                                        if (U === void 0) U = E;
                                        else if (U !== E) {
                                            s = !1;
                                            break;
                                        }
                                        if (((E = b.height), r === void 0))
                                            r = E;
                                        else if (r !== E) {
                                            s = !1;
                                            break;
                                        }
                                        (delete b.width,
                                            delete b.height,
                                            b.transform === 'none' &&
                                                delete b.transform);
                                    }
                                    s &&
                                        U !== void 0 &&
                                        r !== void 0 &&
                                        (O.setKeyframes(T),
                                        (s = getComputedStyle(
                                            O.target,
                                            O.pseudoElement,
                                        )),
                                        s.width !== U || s.height !== r) &&
                                        ((s = T[0]),
                                        (s.width = U),
                                        (s.height = r),
                                        (s = T[T.length - 1]),
                                        (s.width = U),
                                        (s.height = r),
                                        O.setKeyframes(T));
                                }
                            }
                            i();
                        },
                        function (d) {
                            m.__reactViewTransition === g &&
                                (m.__reactViewTransition = null);
                            try {
                                (typeof d == 'object' &&
                                    d !== null &&
                                    d.name === 'InvalidStateError' &&
                                    (d.message ===
                                        'View transition was skipped because document visibility state is hidden.' ||
                                        d.message ===
                                            'Skipping view transition because document visibility state has become hidden.' ||
                                        d.message ===
                                            'Skipping view transition because viewport size changed.' ||
                                        d.message ===
                                            'Transition was aborted because of invalid state') &&
                                    (d = null),
                                    d !== null && o(d));
                            } finally {
                                (e(), n(), i());
                            }
                        },
                    ),
                    g.finished.finally(function () {
                        for (var d = 0; d < S.length; d++) S[d].cancel();
                        (m.__reactViewTransition === g &&
                            (m.__reactViewTransition = null),
                            f());
                    }),
                    g
                );
            } catch {
                return (e(), n(), i(), null);
            }
        }
        function ka(l, t) {
            ((this._scope = document.documentElement),
                (this._selector = '::view-transition-' + l + '(' + t + ')'));
        }
        ka.prototype.animate = function (l, t) {
            return (
                (t = typeof t == 'number' ? { duration: t } : I({}, t)),
                (t.pseudoElement = this._selector),
                this._scope.animate(l, t)
            );
        };
        ka.prototype.getAnimations = function () {
            for (
                var l = this._scope,
                    t = this._selector,
                    a = l.getAnimations({ subtree: !0 }),
                    e = [],
                    n = 0;
                n < a.length;
                n++
            ) {
                var u = a[n].effect;
                u !== null &&
                    u.target === l &&
                    u.pseudoElement === t &&
                    e.push(a[n]);
            }
            return e;
        };
        ka.prototype.getComputedStyle = function () {
            return getComputedStyle(this._scope, this._selector);
        };
        function Zv(l) {
            return {
                name: l,
                group: new ka('group', l),
                imagePair: new ka('image-pair', l),
                old: new ka('old', l),
                new: new ka('new', l),
            };
        }
        function tt(l) {
            ((this._fragmentFiber = l),
                (this._observers = this._eventListeners = null));
        }
        tt.prototype.addEventListener = function (l, t, a) {
            var e = null,
                n = null;
            if (
                !(
                    a != null &&
                    typeof a != 'boolean' &&
                    ((e = a.signal || null), e !== null && e.aborted)
                )
            ) {
                this._eventListeners === null && (this._eventListeners = []);
                var u = this._eventListeners;
                if (Lv(u, l, t, a) === -1) {
                    var i = this,
                        f = t;
                    (a != null &&
                        typeof a != 'boolean' &&
                        a.once === !0 &&
                        (f = function (o) {
                            (i.removeEventListener(l, t, a),
                                typeof t == 'function'
                                    ? t.call(this, o)
                                    : t.handleEvent(o));
                        }),
                        e !== null &&
                            ((n = i.removeEventListener.bind(i, l, t, a)),
                            e.addEventListener('abort', n, { once: !0 }),
                            (n = e.removeEventListener.bind(e, 'abort', n))),
                        (e = nn(a)),
                        u.push({
                            type: l,
                            listener: t,
                            optionsOrUseCapture: a,
                            attachedListener: f,
                            cleanup: n,
                        }),
                        Zl(this._fragmentFiber.child, !1, Hg, l, f, e));
                }
                this._eventListeners = u;
            }
        };
        function Hg(l, t, a, e) {
            return (hl(l).addEventListener(t, a, e), !1);
        }
        tt.prototype.removeEventListener = function (l, t, a) {
            var e = this._eventListeners;
            if (e !== null && ((t = Lv(e, l, t, a)), t !== -1)) {
                var n = e[t];
                a = n.attachedListener;
                var u = n.cleanup;
                ((n = nn(n.optionsOrUseCapture)),
                    Zl(this._fragmentFiber.child, !1, Bg, l, a, n),
                    e.splice(t, 1),
                    u !== null && u());
            }
        };
        function Bg(l, t, a, e) {
            return (hl(l).removeEventListener(t, a, e), !1);
        }
        function nn(l) {
            return l != null &&
                typeof l != 'boolean' &&
                (l.once === !0 || l.signal instanceof AbortSignal)
                ? { capture: l.capture, passive: l.passive }
                : l;
        }
        function Km(l) {
            return l == null
                ? 'c=0'
                : typeof l == 'boolean'
                  ? 'c=' + (l ? '1' : '0')
                  : 'c=' + (l.capture ? '1' : '0');
        }
        function Lv(l, t, a, e) {
            if (l.length === 0) return -1;
            e = Km(e);
            for (var n = 0; n < l.length; n++) {
                var u = l[n];
                if (
                    u.type === t &&
                    u.listener === a &&
                    Km(u.optionsOrUseCapture) === e
                )
                    return n;
            }
            return -1;
        }
        tt.prototype.dispatchEvent = function (l) {
            var t = fe(this._fragmentFiber);
            if (t === null) return !0;
            t = hl(t);
            var a = this._eventListeners;
            if ((a !== null && 0 < a.length) || !l.bubbles) {
                var e =
                    t.nodeType === 9
                        ? t.createComment('')
                        : document.createTextNode('');
                if (a)
                    for (var n = 0; n < a.length; n++) {
                        var u = a[n];
                        e.addEventListener(
                            u.type,
                            u.attachedListener,
                            nn(u.optionsOrUseCapture),
                        );
                    }
                if ((t.appendChild(e), (l = e.dispatchEvent(l)), a))
                    for (n = 0; n < a.length; n++)
                        ((u = a[n]),
                            e.removeEventListener(
                                u.type,
                                u.attachedListener,
                                nn(u.optionsOrUseCapture),
                            ));
                return (t.removeChild(e), l);
            }
            return t.dispatchEvent(l);
        };
        tt.prototype.focus = function (l) {
            Zl(this._fragmentFiber.child, !0, wv, l, void 0, void 0);
        };
        function wv(l, t) {
            return l.tag === 6 ? !1 : ((l = hl(l)), Kg(l, t));
        }
        tt.prototype.focusLast = function (l) {
            var t = [];
            Zl(this._fragmentFiber.child, !0, Ts, t, void 0, void 0);
            for (var a = t.length - 1; 0 <= a && !wv(t[a], l); a--);
        };
        function Ts(l, t) {
            return (t.push(l), !1);
        }
        tt.prototype.blur = function () {
            var l = fe(this._fragmentFiber);
            l !== null &&
                ((l = hl(l)),
                (l = ou(l).activeElement),
                l !== null &&
                    Zl(this._fragmentFiber.child, !1, Yg, l, void 0, void 0));
        };
        function Yg(l, t) {
            return l.tag === 6
                ? !1
                : ((l = hl(l)), l === t || l.contains(t) ? (t.blur(), !0) : !1);
        }
        tt.prototype.observeUsing = function (l) {
            (this._observers === null && (this._observers = new Set()),
                this._observers.add(l),
                Zl(this._fragmentFiber.child, !1, qg, l, void 0, void 0));
        };
        function qg(l, t) {
            return (l.tag === 6 || ((l = hl(l)), t.observe(l)), !1);
        }
        tt.prototype.unobserveUsing = function (l) {
            var t = this._observers;
            if (t !== null && t.has(l)) {
                (t.delete(l),
                    Zl(this._fragmentFiber.child, !1, xg, l, void 0, void 0));
                for (var a = (t = 0); a < Nt.length; a++) {
                    var e = Nt[a];
                    e.fragmentInstance === this && e.observer === l
                        ? l.unobserve(e.instance)
                        : (Nt[t++] = e);
                }
                Nt.length = t;
            }
        };
        function xg(l, t) {
            return (l.tag === 6 || ((l = hl(l)), t.unobserve(l)), !1);
        }
        var Nt = [],
            hf = !1;
        function Gg(l, t, a) {
            (Nt.push({ fragmentInstance: l, observer: t, instance: a }),
                hf ||
                    ((hf = !0),
                    Jg(function () {
                        hf = !1;
                        var e = Nt;
                        Nt = [];
                        for (var n = 0; n < e.length; n++) {
                            var u = e[n];
                            u.observer.unobserve(u.instance);
                        }
                    })));
        }
        tt.prototype.getClientRects = function () {
            var l = [];
            return (
                Zl(this._fragmentFiber.child, !1, jg, l, void 0, void 0),
                l
            );
        };
        function jg(l, t) {
            if (l.tag === 6) {
                l = l.stateNode;
                var a = l.ownerDocument.createRange();
                (a.selectNodeContents(l), t.push.apply(t, a.getClientRects()));
            } else ((l = hl(l)), t.push.apply(t, l.getClientRects()));
            return !1;
        }
        tt.prototype.getRootNode = function (l) {
            var t = fe(this._fragmentFiber);
            return t === null ? this : hl(t).getRootNode(l);
        };
        tt.prototype.compareDocumentPosition = function (l) {
            var t = fe(this._fragmentFiber);
            if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
            var a = [];
            Zl(this._fragmentFiber.child, !1, Ts, a, void 0, void 0);
            var e = hl(t);
            if (a.length === 0) {
                if (((a = e), Od(this._fragmentFiber))) {
                    l: {
                        for (t = this._fragmentFiber.return; t !== null; ) {
                            if (t.tag === 4) {
                                t = t.stateNode.containerInfo;
                                break l;
                            }
                            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
                                break;
                            t = t.return;
                        }
                        t = null;
                    }
                    t != null && (a = t);
                }
                t = this._fragmentFiber;
                var n = (e = a.compareDocumentPosition(l));
                return (
                    a === l
                        ? (n = Node.DOCUMENT_POSITION_CONTAINS)
                        : e & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                          ((a = rr(t)[1]),
                          a === null
                              ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                              : ((l = hl(a).compareDocumentPosition(l)),
                                (n =
                                    l === 0 ||
                                    l & Node.DOCUMENT_POSITION_FOLLOWING
                                        ? Node.DOCUMENT_POSITION_FOLLOWING
                                        : Node.DOCUMENT_POSITION_PRECEDING))),
                    (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
                );
            }
            ((t = hl(a[0])), (n = hl(a[a.length - 1])));
            var u = Od(this._fragmentFiber) ? t.parentElement : e;
            if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
            ((e =
                u.compareDocumentPosition(t) &
                Node.DOCUMENT_POSITION_CONTAINED_BY),
                (u =
                    u.compareDocumentPosition(n) &
                    Node.DOCUMENT_POSITION_CONTAINED_BY));
            var i = t.compareDocumentPosition(l),
                f = n.compareDocumentPosition(l),
                o =
                    i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
                    f & Node.DOCUMENT_POSITION_CONTAINED_BY;
            return (
                (f =
                    e &&
                    u &&
                    i & Node.DOCUMENT_POSITION_FOLLOWING &&
                    f & Node.DOCUMENT_POSITION_PRECEDING),
                (t =
                    (e && t === l) || (u && n === l) || o || f
                        ? Node.DOCUMENT_POSITION_CONTAINED_BY
                        : (!e && t === l) || (!u && n === l)
                          ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                          : i),
                t & Node.DOCUMENT_POSITION_DISCONNECTED ||
                t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
                Qg(t, this._fragmentFiber, a[0], a[a.length - 1], l)
                    ? t
                    : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
            );
        };
        function Qg(l, t, a, e, n) {
            var u = Ja(n);
            if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
                if ((a = !!u))
                    l: {
                        for (; u !== null; ) {
                            if (u.tag === 7 && (u === t || u.alternate === t)) {
                                a = !0;
                                break l;
                            }
                            u = u.return;
                        }
                        a = !1;
                    }
                return a;
            }
            if (l & Node.DOCUMENT_POSITION_CONTAINS) {
                if (u === null)
                    return (
                        (u = n.ownerDocument),
                        n === u || n === u.documentElement || n === u.body
                    );
                l: {
                    for (u = t, t = fe(t); u !== null; ) {
                        if (
                            !(
                                (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
                                (u !== t && u.alternate !== t)
                            )
                        ) {
                            u = !0;
                            break l;
                        }
                        u = u.return;
                    }
                    u = !1;
                }
                return u;
            }
            return l & Node.DOCUMENT_POSITION_PRECEDING
                ? ((t = !!u) &&
                      !(t = u === a) &&
                      ((t = Sf(a, u, _d)),
                      t === null
                          ? (t = !1)
                          : (Zl(t, !0, h1, u, a),
                            (u = Ce),
                            (Ce = null),
                            (t = u !== null))),
                  t)
                : l & Node.DOCUMENT_POSITION_FOLLOWING
                  ? ((t = !!u) &&
                        !(t = u === e) &&
                        ((t = Sf(e, u, _d)),
                        t === null
                            ? (t = !1)
                            : (Zl(t, !0, g1, u, e),
                              (u = Ce),
                              (bf = Ce = null),
                              (t = u !== null))),
                    t)
                  : !1;
        }
        function Jm(l, t) {
            var a = l.ownerDocument.createRange();
            (a.selectNodeContents(l),
                (l = a.getBoundingClientRect()),
                window.scrollTo(
                    window.scrollX + l.left,
                    t
                        ? window.scrollY + l.top
                        : window.scrollY + l.bottom - window.innerHeight,
                ));
        }
        tt.prototype.scrollIntoView = function (l) {
            if (typeof l == 'object') throw Error(p(566));
            var t = [];
            Zl(this._fragmentFiber.child, !1, Ts, t, void 0, void 0);
            var a = l !== !1;
            if (t.length === 0) {
                var e = rr(this._fragmentFiber);
                if (
                    ((e = a
                        ? e[1] || e[0] || fe(this._fragmentFiber)
                        : e[0] || e[1]),
                    e === null)
                )
                    return;
                if (e.tag === 6) {
                    ((l = hl(e)), Jm(l, a));
                    return;
                }
                if (((e = hl(e)), e.nodeType !== 9)) {
                    if (e.nodeType === 11) {
                        ((a = 'host' in e ? e.host : null),
                            a !== null && a.scrollIntoView(l));
                        return;
                    }
                    e.scrollIntoView(l);
                }
            }
            for (e = a ? t.length - 1 : 0; e !== (a ? -1 : t.length); ) {
                var n = t[e];
                (n.tag === 6
                    ? ((n = hl(n)), Jm(n, a))
                    : hl(n).scrollIntoView(l),
                    (e += a ? -1 : 1));
            }
        };
        function Xg(l, t) {
            return ((l = hl(l)), Kv(l, t), !1);
        }
        function Kv(l, t) {
            (l.reactFragments == null && (l.reactFragments = new Set()),
                l.reactFragments.add(t));
        }
        function Jv(l, t) {
            var a = t._eventListeners;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = a[e];
                    l.addEventListener(
                        n.type,
                        n.attachedListener,
                        nn(n.optionsOrUseCapture),
                    );
                }
            l.nodeType !== 3 &&
                ((a = t._observers),
                a !== null &&
                    a.forEach(function (u) {
                        for (var i = 0, f = 0; f < Nt.length; f++) {
                            var o = Nt[f];
                            (o.fragmentInstance !== t ||
                                o.observer !== u ||
                                o.instance !== l) &&
                                (Nt[i++] = o);
                        }
                        ((Nt.length = i), u.observe(l));
                    }),
                Kv(l, t));
        }
        function Vg(l, t) {
            var a = t._eventListeners;
            if (a !== null)
                for (var e = 0; e < a.length; e++) {
                    var n = a[e];
                    l.removeEventListener(
                        n.type,
                        n.attachedListener,
                        nn(n.optionsOrUseCapture),
                    );
                }
            l.nodeType !== 3 &&
                ((a = t._observers),
                a !== null &&
                    a.forEach(function (u) {
                        typeof u.rootMargin == 'string'
                            ? Gg(t, u, l)
                            : u.unobserve(l);
                    }),
                l.reactFragments != null && l.reactFragments.delete(t));
        }
        function zo(l) {
            var t = l.firstChild;
            for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
                var a = t;
                switch (((t = t.nextSibling), a.nodeName)) {
                    case 'HTML':
                    case 'HEAD':
                    case 'BODY':
                        (zo(a), Ii(a));
                        continue;
                    case 'SCRIPT':
                    case 'STYLE':
                        continue;
                    case 'LINK':
                        if (a.rel.toLowerCase() === 'stylesheet') continue;
                }
                l.removeChild(a);
            }
        }
        function Zg(l, t, a, e) {
            for (; l.nodeType === 1; ) {
                var n = a;
                if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
                    if (!e && (l.nodeName !== 'INPUT' || l.type !== 'hidden'))
                        break;
                } else if (e) {
                    if (!l[bu])
                        switch (t) {
                            case 'meta':
                                if (!l.hasAttribute('itemprop')) break;
                                return l;
                            case 'link':
                                if (
                                    ((u = l.getAttribute('rel')),
                                    u === 'stylesheet' &&
                                        l.hasAttribute('data-precedence'))
                                )
                                    break;
                                if (
                                    u !== n.rel ||
                                    l.getAttribute('href') !==
                                        (n.href == null || n.href === ''
                                            ? null
                                            : n.href) ||
                                    l.getAttribute('crossorigin') !==
                                        (n.crossOrigin == null
                                            ? null
                                            : n.crossOrigin) ||
                                    l.getAttribute('title') !==
                                        (n.title == null ? null : n.title)
                                )
                                    break;
                                return l;
                            case 'style':
                                if (l.hasAttribute('data-precedence')) break;
                                return l;
                            case 'script':
                                if (
                                    ((u = l.getAttribute('src')),
                                    (u !== (n.src == null ? null : n.src) ||
                                        l.getAttribute('type') !==
                                            (n.type == null ? null : n.type) ||
                                        l.getAttribute('crossorigin') !==
                                            (n.crossOrigin == null
                                                ? null
                                                : n.crossOrigin)) &&
                                        u &&
                                        l.hasAttribute('async') &&
                                        !l.hasAttribute('itemprop'))
                                )
                                    break;
                                return l;
                            default:
                                return l;
                        }
                } else if (t === 'input' && l.type === 'hidden') {
                    var u = n.name == null ? null : '' + n.name;
                    if (n.type === 'hidden' && l.getAttribute('name') === u)
                        return l;
                } else return l;
                if (((l = vt(l.nextSibling)), l === null)) break;
            }
            return null;
        }
        function Lg(l, t, a) {
            if (t === '') return null;
            for (; l.nodeType !== 3; )
                if (
                    ((l.nodeType !== 1 ||
                        l.nodeName !== 'INPUT' ||
                        l.type !== 'hidden') &&
                        !a) ||
                    ((l = vt(l.nextSibling)), l === null)
                )
                    return null;
            return l;
        }
        function kv(l, t) {
            for (; l.nodeType !== 8; )
                if (
                    ((l.nodeType !== 1 ||
                        l.nodeName !== 'INPUT' ||
                        l.type !== 'hidden') &&
                        !t) ||
                    ((l = vt(l.nextSibling)), l === null)
                )
                    return null;
            return l;
        }
        function Oo(l) {
            return l.data === '$?' || l.data === '$~';
        }
        function Es(l) {
            return (
                l.data === '$!' ||
                (l.data === '$?' && l.ownerDocument.readyState !== 'loading')
            );
        }
        function wg(l, t) {
            var a = l.ownerDocument;
            if (l.data === '$~') l._reactRetry = t;
            else if (l.data !== '$?' || a.readyState !== 'loading') t();
            else {
                var e = function () {
                    (t(), a.removeEventListener('DOMContentLoaded', e));
                };
                (a.addEventListener('DOMContentLoaded', e),
                    (l._reactRetry = e));
            }
        }
        function vt(l) {
            for (; l != null; l = l.nextSibling) {
                var t = l.nodeType;
                if (t === 1 || t === 3) break;
                if (t === 8) {
                    if (
                        ((t = l.data),
                        t === '$' ||
                            t === '$!' ||
                            t === '$?' ||
                            t === '$~' ||
                            t === '&' ||
                            t === 'F!' ||
                            t === 'F')
                    )
                        break;
                    if (t === '/$' || t === '/&') return null;
                }
            }
            return l;
        }
        var _o = null;
        function km(l) {
            l = l.nextSibling;
            for (var t = 0; l; ) {
                if (l.nodeType === 8) {
                    var a = l.data;
                    if (a === '/$' || a === '/&') {
                        if (t === 0) return vt(l.nextSibling);
                        t--;
                    } else
                        (a !== '$' &&
                            a !== '$!' &&
                            a !== '$?' &&
                            a !== '$~' &&
                            a !== '&') ||
                            t++;
                }
                l = l.nextSibling;
            }
            return null;
        }
        function Fm(l) {
            l = l.previousSibling;
            for (var t = 0; l; ) {
                if (l.nodeType === 8) {
                    var a = l.data;
                    if (
                        a === '$' ||
                        a === '$!' ||
                        a === '$?' ||
                        a === '$~' ||
                        a === '&'
                    ) {
                        if (t === 0) return l;
                        t--;
                    } else (a !== '/$' && a !== '/&') || t++;
                }
                l = l.previousSibling;
            }
            return null;
        }
        function Kg(l, t) {
            function a() {
                e = !0;
            }
            if (l.ownerDocument.activeElement === l) return !0;
            var e = !1;
            try {
                (l.ownerDocument.addEventListener('focus', a, !0),
                    (l.focus || HTMLElement.prototype.focus).call(l, t));
            } finally {
                l.ownerDocument.removeEventListener('focus', a, !0);
            }
            return e;
        }
        function Jg(l) {
            Zm(function () {
                Zm(function (t) {
                    return l(t);
                });
            });
        }
        function Fv(l, t, a) {
            switch (((t = ou(a)), l)) {
                case 'html':
                    if (((l = t.documentElement), !l)) throw Error(p(452));
                    return l;
                case 'head':
                    if (((l = t.head), !l)) throw Error(p(453));
                    return l;
                case 'body':
                    if (((l = t.body), !l)) throw Error(p(454));
                    return l;
                default:
                    throw Error(p(451));
            }
        }
        function $v(l, t, a) {
            for (var e in a) {
                var n = a[e];
                a.hasOwnProperty(e) && n != null && J(l, t, e, null, Tg, n);
            }
            (a.dangerouslySetInnerHTML != null && (l.textContent = ''),
                l.onclick === Yt && (l.onclick = null),
                Ii(l));
        }
        function gf(l) {
            for (var t = l.attributes; t.length; ) l.removeAttributeNode(t[0]);
            Ii(l);
        }
        var yt = new Map(),
            $m = new Set();
        function su(l) {
            if (typeof l.getRootNode == 'function') {
                var t = l.getRootNode();
                if (t.nodeType === 9 || t.nodeType === 11) return t;
            }
            return l.nodeType === 9 ? l : l.ownerDocument;
        }
        var ia = L.d;
        L.d = { f: kg, r: Fg, D: $g, C: Wg, L: Ig, m: Pg, X: tb, S: lb, M: ab };
        function kg() {
            var l = ia.f(),
                t = mc();
            return l || t;
        }
        function Fg(l) {
            var t = dn(l);
            t !== null && t.tag === 5 && t.type === 'form' ? B0(t) : ia.r(l);
        }
        var yn = typeof document > 'u' ? null : document;
        function Wv(l, t, a) {
            var e = yn;
            if (e && typeof t == 'string' && t) {
                var n = dt(t);
                ((n = 'link[rel="' + l + '"][href="' + n + '"]'),
                    typeof a == 'string' && (n += '[crossorigin="' + a + '"]'),
                    $m.has(n) ||
                        ($m.add(n),
                        (l = { rel: l, crossOrigin: a, href: t }),
                        e.querySelector(n) === null &&
                            ((t = e.createElement('link')),
                            Cl(t, 'link', l),
                            pl(t),
                            e.head.appendChild(t))));
            }
        }
        function $g(l) {
            (ia.D(l), Wv('dns-prefetch', l, null));
        }
        function Wg(l, t) {
            (ia.C(l, t), Wv('preconnect', l, t));
        }
        function Ig(l, t, a) {
            ia.L(l, t, a);
            var e = yn;
            if (e && l && t) {
                var n = 'link[rel="preload"][as="' + dt(t) + '"]';
                t === 'image' && a && a.imageSrcSet
                    ? ((n += '[imagesrcset="' + dt(a.imageSrcSet) + '"]'),
                      typeof a.imageSizes == 'string' &&
                          (n += '[imagesizes="' + dt(a.imageSizes) + '"]'))
                    : (n += '[href="' + dt(l) + '"]');
                var u = n;
                switch (t) {
                    case 'style':
                        u = un(l);
                        break;
                    case 'script':
                        u = hn(l);
                }
                if (
                    !(
                        yt.has(u) ||
                        ((l = I(
                            {
                                rel: 'preload',
                                href:
                                    t === 'image' && a && a.imageSrcSet
                                        ? void 0
                                        : l,
                                as: t,
                            },
                            a,
                        )),
                        yt.set(u, l),
                        e.querySelector(n) !== null ||
                            (t === 'style' && e.querySelector(zu(u))) ||
                            (t === 'script' && e.querySelector(Ou(u))))
                    )
                ) {
                    var i = e.createElement('link');
                    (Cl(i, 'link', l),
                        t === 'style' &&
                            ((i[_i] = !0),
                            (i.onload = i.onerror =
                                function () {
                                    _r(i);
                                })),
                        pl(i),
                        e.head.appendChild(i));
                }
            }
        }
        function Pg(l, t) {
            ia.m(l, t);
            var a = yn;
            if (a && l) {
                var e = t && typeof t.as == 'string' ? t.as : 'script',
                    n =
                        'link[rel="modulepreload"][as="' +
                        dt(e) +
                        '"][href="' +
                        dt(l) +
                        '"]',
                    u = n;
                switch (e) {
                    case 'audioworklet':
                    case 'paintworklet':
                    case 'serviceworker':
                    case 'sharedworker':
                    case 'worker':
                    case 'script':
                        u = hn(l);
                }
                if (
                    !yt.has(u) &&
                    ((l = I({ rel: 'modulepreload', href: l }, t)),
                    yt.set(u, l),
                    a.querySelector(n) === null)
                ) {
                    switch (e) {
                        case 'audioworklet':
                        case 'paintworklet':
                        case 'serviceworker':
                        case 'sharedworker':
                        case 'worker':
                        case 'script':
                            if (a.querySelector(Ou(u))) return;
                    }
                    ((e = a.createElement('link')),
                        Cl(e, 'link', l),
                        pl(e),
                        a.head.appendChild(e));
                }
            }
        }
        function lb(l, t, a) {
            ia.S(l, t, a);
            var e = yn;
            if (e && l) {
                var n = Qe(e).hoistableStyles,
                    u = un(l);
                t = t || 'default';
                var i = n.get(u);
                if (!i) {
                    var f = { loading: 0, preload: null };
                    if ((i = e.querySelector(zu(u)))) f.loading = 5;
                    else {
                        ((l = I(
                            {
                                rel: 'stylesheet',
                                href: l,
                                'data-precedence': t,
                            },
                            a,
                        )),
                            (a = yt.get(u)) && zs(l, a));
                        var o = (i = e.createElement('link'));
                        (pl(o),
                            Cl(o, 'link', l),
                            (o._p = new Promise(function (m, g) {
                                ((o.onload = m), (o.onerror = g));
                            })),
                            o.addEventListener('load', function () {
                                f.loading |= 1;
                            }),
                            o.addEventListener('error', function () {
                                f.loading |= 2;
                            }),
                            (f.loading |= 4),
                            gi(i, t, e));
                    }
                    ((i = {
                        type: 'stylesheet',
                        instance: i,
                        count: 1,
                        state: f,
                    }),
                        n.set(u, i));
                }
            }
        }
        function tb(l, t) {
            ia.X(l, t);
            var a = yn;
            if (a && l) {
                var e = Qe(a).hoistableScripts,
                    n = hn(l),
                    u = e.get(n);
                u ||
                    ((u = a.querySelector(Ou(n))),
                    u ||
                        ((l = I({ src: l, async: !0 }, t)),
                        (t = yt.get(n)) && Os(l, t),
                        (u = a.createElement('script')),
                        pl(u),
                        Cl(u, 'link', l),
                        a.head.appendChild(u)),
                    (u = {
                        type: 'script',
                        instance: u,
                        count: 1,
                        state: null,
                    }),
                    e.set(n, u));
            }
        }
        function ab(l, t) {
            ia.M(l, t);
            var a = yn;
            if (a && l) {
                var e = Qe(a).hoistableScripts,
                    n = hn(l),
                    u = e.get(n);
                u ||
                    ((u = a.querySelector(Ou(n))),
                    u ||
                        ((l = I({ src: l, async: !0, type: 'module' }, t)),
                        (t = yt.get(n)) && Os(l, t),
                        (u = a.createElement('script')),
                        pl(u),
                        Cl(u, 'link', l),
                        a.head.appendChild(u)),
                    (u = {
                        type: 'script',
                        instance: u,
                        count: 1,
                        state: null,
                    }),
                    e.set(n, u));
            }
        }
        function Wm(l, t, a, e) {
            var n = (n = Na.current) ? su(n) : null;
            if (!n) throw Error(p(446));
            switch (l) {
                case 'meta':
                case 'title':
                    return null;
                case 'style':
                    return typeof a.precedence == 'string' &&
                        typeof a.href == 'string'
                        ? ((a = un(a.href)),
                          (t = Qe(n).hoistableStyles),
                          (e = t.get(a)),
                          e ||
                              ((e = {
                                  type: 'style',
                                  instance: null,
                                  count: 0,
                                  state: null,
                              }),
                              t.set(a, e)),
                          e)
                        : {
                              type: 'void',
                              instance: null,
                              count: 0,
                              state: null,
                          };
                case 'link':
                    if (
                        a.rel === 'stylesheet' &&
                        typeof a.href == 'string' &&
                        typeof a.precedence == 'string'
                    ) {
                        l = un(a.href);
                        var u = Qe(n).hoistableStyles,
                            i = u.get(l);
                        if (
                            (i ||
                                ((n = n.ownerDocument || n),
                                (i = {
                                    type: 'stylesheet',
                                    instance: null,
                                    count: 0,
                                    state: { loading: 0, preload: null },
                                }),
                                u.set(l, i),
                                (u = n.querySelector(zu(l)))
                                    ? u._p ||
                                      ((i.instance = u), (i.state.loading = 5))
                                    : ((u = yt.get(l)),
                                      u ||
                                          ((u = {
                                              rel: 'preload',
                                              as: 'style',
                                              href: a.href,
                                              crossOrigin: a.crossOrigin,
                                              integrity: a.integrity,
                                              media: a.media,
                                              hrefLang: a.hrefLang,
                                              referrerPolicy: a.referrerPolicy,
                                          }),
                                          yt.set(l, u)),
                                      eb(n, l, u, i.state))),
                            t && e === null)
                        )
                            throw Error(p(528, ''));
                        return i;
                    }
                    if (t && e !== null) throw Error(p(529, ''));
                    return null;
                case 'script':
                    return (
                        (t = a.async),
                        (a = a.src),
                        typeof a == 'string' &&
                        t &&
                        typeof t != 'function' &&
                        typeof t != 'symbol'
                            ? ((a = hn(a)),
                              (t = Qe(n).hoistableScripts),
                              (e = t.get(a)),
                              e ||
                                  ((e = {
                                      type: 'script',
                                      instance: null,
                                      count: 0,
                                      state: null,
                                  }),
                                  t.set(a, e)),
                              e)
                            : {
                                  type: 'void',
                                  instance: null,
                                  count: 0,
                                  state: null,
                              }
                    );
                default:
                    throw Error(p(444, l));
            }
        }
        function un(l) {
            return 'href="' + dt(l) + '"';
        }
        function zu(l) {
            return 'link[rel="stylesheet"][' + l + ']';
        }
        function Iv(l) {
            return I({}, l, {
                'data-precedence': l.precedence,
                precedence: null,
            });
        }
        function eb(l, t, a, e) {
            if (
                (t = l.querySelector(
                    'link[rel="preload"][as="style"][' + t + ']',
                ))
            ) {
                if (t[_i] !== !0) {
                    e.loading = 1;
                    return;
                }
            } else
                ((t = l.createElement('link')),
                    (t[_i] = !0),
                    (t.onload = t.onerror = _r.bind(null, t)),
                    Cl(t, 'link', a),
                    pl(t),
                    l.head.appendChild(t));
            ((e.preload = t),
                t.addEventListener('load', function () {
                    return (e.loading |= 1);
                }),
                t.addEventListener('error', function () {
                    return (e.loading |= 2);
                }));
        }
        function hn(l) {
            return '[src="' + dt(l) + '"]';
        }
        function Ou(l) {
            return 'script[async]' + l;
        }
        function Im(l, t, a) {
            if ((t.count++, t.instance === null))
                switch (t.type) {
                    case 'style':
                        var e = l.querySelector(
                            'style[data-href~="' + dt(a.href) + '"]',
                        );
                        if (e) return ((t.instance = e), pl(e), e);
                        var n = I({}, a, {
                            'data-href': a.href,
                            'data-precedence': a.precedence,
                            href: null,
                            precedence: null,
                        });
                        return (
                            (e = (l.ownerDocument || l).createElement('style')),
                            pl(e),
                            Cl(e, 'style', n),
                            gi(e, a.precedence, l),
                            (t.instance = e)
                        );
                    case 'stylesheet':
                        n = un(a.href);
                        var u = l.querySelector(zu(n));
                        if (u)
                            return (
                                (t.state.loading |= 4),
                                (t.instance = u),
                                pl(u),
                                u
                            );
                        ((e = Iv(a)),
                            (n = yt.get(n)) && zs(e, n),
                            (u = (l.ownerDocument || l).createElement('link')),
                            pl(u));
                        var i = u;
                        return (
                            (i._p = new Promise(function (f, o) {
                                ((i.onload = f), (i.onerror = o));
                            })),
                            Cl(u, 'link', e),
                            (t.state.loading |= 4),
                            gi(u, a.precedence, l),
                            (t.instance = u)
                        );
                    case 'script':
                        return (
                            (u = hn(a.src)),
                            (n = l.querySelector(Ou(u)))
                                ? ((t.instance = n), pl(n), n)
                                : ((e = a),
                                  (n = yt.get(u)) && ((e = I({}, a)), Os(e, n)),
                                  (l = l.ownerDocument || l),
                                  (n = l.createElement('script')),
                                  pl(n),
                                  Cl(n, 'link', e),
                                  l.head.appendChild(n),
                                  (t.instance = n))
                        );
                    case 'void':
                        return null;
                    default:
                        throw Error(p(443, t.type));
                }
            else
                t.type === 'stylesheet' &&
                    (t.state.loading & 4) === 0 &&
                    ((e = t.instance),
                    (t.state.loading |= 4),
                    gi(e, a.precedence, l));
            return t.instance;
        }
        function gi(l, t, a) {
            for (
                var e = a.querySelectorAll(
                        'link[rel="stylesheet"][data-precedence],style[data-precedence]',
                    ),
                    n = e.length ? e[e.length - 1] : null,
                    u = n,
                    i = 0;
                i < e.length;
                i++
            ) {
                var f = e[i];
                if (f.dataset.precedence === t) u = f;
                else if (u !== n) break;
            }
            u
                ? u.parentNode.insertBefore(l, u.nextSibling)
                : ((t = a.nodeType === 9 ? a.head : a),
                  t.insertBefore(l, t.firstChild));
        }
        function zs(l, t) {
            (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
                l.referrerPolicy == null &&
                    (l.referrerPolicy = t.referrerPolicy),
                l.title == null && (l.title = t.title));
        }
        function Os(l, t) {
            (l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
                l.referrerPolicy == null &&
                    (l.referrerPolicy = t.referrerPolicy),
                l.integrity == null && (l.integrity = t.integrity));
        }
        var bi = null;
        function Pm(l, t, a) {
            if (bi === null) {
                var e = new Map(),
                    n = (bi = new Map());
                n.set(a, e);
            } else
                ((n = bi), (e = n.get(a)), e || ((e = new Map()), n.set(a, e)));
            if (e.has(l)) return e;
            for (
                e.set(l, null), a = a.getElementsByTagName(l), n = 0;
                n < a.length;
                n++
            ) {
                var u = a[n];
                if (
                    !(
                        u[bu] ||
                        u[zl] ||
                        (l === 'link' && u.getAttribute('rel') === 'stylesheet')
                    ) &&
                    u.namespaceURI !==
                        atob('aHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmc=')
                ) {
                    var i = u.getAttribute(t) || '';
                    i = l + i;
                    var f = e.get(i);
                    f ? f.push(u) : e.set(i, [u]);
                }
            }
            return e;
        }
        function Ao(l, t, a) {
            ((l = l.ownerDocument || l),
                l.head.insertBefore(
                    a,
                    t === 'title' ? l.querySelector('head > title') : null,
                ));
        }
        function nb(l, t, a) {
            if (a === 1 || t.itemProp != null) return !1;
            switch (l) {
                case 'meta':
                case 'title':
                    return !0;
                case 'style':
                    if (
                        typeof t.precedence != 'string' ||
                        typeof t.href != 'string' ||
                        t.href === ''
                    )
                        break;
                    return !0;
                case 'link':
                    if (
                        typeof t.rel != 'string' ||
                        typeof t.href != 'string' ||
                        t.href === '' ||
                        t.onLoad ||
                        t.onError
                    )
                        break;
                    return t.rel === 'stylesheet'
                        ? ((l = t.disabled),
                          typeof t.precedence == 'string' && l == null)
                        : !0;
                case 'script':
                    if (
                        t.async &&
                        typeof t.async != 'function' &&
                        typeof t.async != 'symbol' &&
                        !t.onLoad &&
                        !t.onError &&
                        t.src &&
                        typeof t.src == 'string'
                    )
                        return !0;
            }
            return !1;
        }
        function lr(l, t) {
            return (
                l === 'img' &&
                t.src != null &&
                t.src !== '' &&
                t.onLoad == null &&
                t.loading !== 'lazy'
            );
        }
        function Pv(l) {
            return !(l.type === 'stylesheet' && (l.state.loading & 3) === 0);
        }
        function ly(l) {
            return (
                (l.width || 100) *
                (l.height || 100) *
                (typeof devicePixelRatio == 'number' ? devicePixelRatio : 1) *
                0.25
            );
        }
        function tr(l, t) {
            typeof t.decode == 'function' &&
                (l.imgCount++,
                t.complete ||
                    ((l.imgBytes += ly(t)), l.suspenseyImages.push(t)),
                (l = cb.bind(l)),
                t.decode().then(l, l));
        }
        function ub(l, t, a, e) {
            if (
                a.type === 'stylesheet' &&
                (typeof e.media != 'string' ||
                    matchMedia(e.media).matches !== !1) &&
                (a.state.loading & 4) === 0
            ) {
                if (a.instance === null) {
                    var n = un(e.href),
                        u = t.querySelector(zu(n));
                    if (u) {
                        ((t = u._p),
                            t !== null &&
                                typeof t == 'object' &&
                                typeof t.then == 'function' &&
                                (l.count++, (l = du.bind(l)), t.then(l, l)),
                            (a.state.loading |= 4),
                            (a.instance = u),
                            pl(u));
                        return;
                    }
                    ((u = t.ownerDocument || t),
                        (e = Iv(e)),
                        (n = yt.get(n)) && zs(e, n),
                        (u = u.createElement('link')),
                        pl(u));
                    var i = u;
                    ((i._p = new Promise(function (f, o) {
                        ((i.onload = f), (i.onerror = o));
                    })),
                        Cl(u, 'link', e),
                        (a.instance = u));
                }
                (l.stylesheets === null && (l.stylesheets = new Map()),
                    l.stylesheets.set(a, t),
                    (t = a.state.preload) &&
                        (a.state.loading & 3) === 0 &&
                        (l.count++,
                        (a = du.bind(l)),
                        t.addEventListener('load', a),
                        t.addEventListener('error', a)));
            }
        }
        var Si = 0;
        function ib(l, t) {
            return (
                l.stylesheets && l.count === 0 && pi(l, l.stylesheets),
                0 < l.count || 0 < l.imgCount
                    ? function (a) {
                          var e = setTimeout(function () {
                              if (
                                  (l.stylesheets && pi(l, l.stylesheets),
                                  l.unsuspend)
                              ) {
                                  var u = l.unsuspend;
                                  ((l.unsuspend = null), u());
                              }
                          }, 6e4 + t);
                          0 < l.imgBytes && Si === 0 && (Si = 62500 * zg());
                          var n = setTimeout(
                              function () {
                                  if (
                                      ((l.waitingForImages = !1),
                                      l.count === 0 &&
                                          (l.stylesheets &&
                                              pi(l, l.stylesheets),
                                          l.unsuspend))
                                  ) {
                                      var u = l.unsuspend;
                                      ((l.unsuspend = null), u());
                                  }
                              },
                              (l.imgBytes > Si ? 50 : 800) + t,
                          );
                          return (
                              (l.unsuspend = a),
                              function () {
                                  ((l.unsuspend = null),
                                      clearTimeout(e),
                                      clearTimeout(n));
                              }
                          );
                      }
                    : null
            );
        }
        function ty(l) {
            if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
                if (l.stylesheets) pi(l, l.stylesheets);
                else if (l.unsuspend) {
                    var t = l.unsuspend;
                    ((l.unsuspend = null), t());
                }
            }
        }
        function du() {
            (this.count--, ty(this));
        }
        function cb() {
            (this.imgCount--, ty(this));
        }
        var Fi = null;
        function pi(l, t) {
            ((l.stylesheets = null),
                l.unsuspend !== null &&
                    (l.count++,
                    (Fi = new Map()),
                    t.forEach(fb, l),
                    (Fi = null),
                    du.call(l)));
        }
        function fb(l, t) {
            if (!(t.state.loading & 4)) {
                var a = Fi.get(l);
                if (a) var e = a.get(null);
                else {
                    ((a = new Map()), Fi.set(l, a));
                    for (
                        var n = l.querySelectorAll(
                                'link[data-precedence],style[data-precedence]',
                            ),
                            u = 0;
                        u < n.length;
                        u++
                    ) {
                        var i = n[u];
                        (i.nodeName === 'LINK' ||
                            i.getAttribute('media') !== 'not all') &&
                            (a.set(i.dataset.precedence, i), (e = i));
                    }
                    e && a.set(null, e);
                }
                ((n = t.instance),
                    (i = n.getAttribute('data-precedence')),
                    (u = a.get(i) || e),
                    u === e && a.set(null, n),
                    a.set(i, n),
                    this.count++,
                    (e = du.bind(this)),
                    n.addEventListener('load', e),
                    n.addEventListener('error', e),
                    u
                        ? u.parentNode.insertBefore(n, u.nextSibling)
                        : ((l = l.nodeType === 9 ? l.head : l),
                          l.insertBefore(n, l.firstChild)),
                    (t.state.loading |= 4));
            }
        }
        var cn = {
            $$typeof: Bt,
            Provider: null,
            Consumer: null,
            _currentValue: Fa,
            _currentValue2: Fa,
            _threadCount: 0,
        };
        function ob(l, t, a, e, n, u, i, f, o) {
            ((this.tag = 1),
                (this.containerInfo = l),
                (this.pingCache = this.current = this.pendingChildren = null),
                (this.timeoutHandle = -1),
                (this.callbackNode =
                    this.next =
                    this.pendingContext =
                    this.context =
                    this.cancelPendingCommit =
                        null),
                (this.callbackPriority = 0),
                (this.expirationTimes = Lc(-1)),
                (this.entangledLanes =
                    this.shellSuspendCounter =
                    this.errorRecoveryDisabledLanes =
                    this.expiredLanes =
                    this.warmLanes =
                    this.pingedLanes =
                    this.suspendedLanes =
                    this.pendingLanes =
                        0),
                (this.entanglements = Lc(0)),
                (this.hiddenUpdates = Lc(null)),
                (this.identifierPrefix = e),
                (this.onUncaughtError = n),
                (this.onCaughtError = u),
                (this.onRecoverableError = i),
                (this.pooledCache = null),
                (this.pooledCacheLanes = 0),
                (this.formState = o),
                (this.transitionTypes = null),
                (this.incompleteTransitions = new Map()));
        }
        function ay(l, t, a, e, n, u, i, f, o, m, g, S) {
            return (
                (l = new ob(l, t, a, i, o, m, g, S, f)),
                (t = 1),
                u === !0 && (t |= 24),
                (u = Xl(3, null, null, t)),
                (l.current = u),
                (u.stateNode = l),
                (t = wo()),
                t.refCount++,
                (l.pooledCache = t),
                t.refCount++,
                (u.memoizedState = { element: e, isDehydrated: a, cache: t }),
                ko(u),
                l
            );
        }
        function ey(l) {
            return l ? ((l = qe), l) : qe;
        }
        function ny(l, t, a, e, n, u) {
            ((n = ey(n)),
                e.context === null ? (e.context = n) : (e.pendingContext = n),
                (e = Ea(t)),
                (e.payload = { element: a }),
                (u = u === void 0 ? null : u),
                u !== null && (e.callback = u),
                (a = za(l, e, t)),
                a !== null && (Vl(a, l, t), Zn(a, l, t)));
        }
        function ar(l, t) {
            if (((l = l.memoizedState), l !== null && l.dehydrated !== null)) {
                var a = l.retryLane;
                l.retryLane = a !== 0 && a < t ? a : t;
            }
        }
        function _s(l, t) {
            (ar(l, t), (l = l.alternate) && ar(l, t));
        }
        function uy(l) {
            if (l.tag === 13 || l.tag === 31) {
                var t = de(l, 67108864);
                (t !== null && Vl(t, l, 67108864), _s(l, 67108864));
            }
        }
        function er(l) {
            if (l.tag === 13 || l.tag === 31) {
                var t = Pl();
                t = Ho(t);
                var a = de(l, t);
                (a !== null && Vl(a, l, t), _s(l, t));
            }
        }
        var fn = !0;
        function sb(l, t, a, e) {
            var n = D.T;
            D.T = null;
            var u = L.p;
            try {
                ((L.p = 2), As(l, t, a, e));
            } finally {
                ((L.p = u), (D.T = n));
            }
        }
        function db(l, t, a, e) {
            var n = D.T;
            D.T = null;
            var u = L.p;
            try {
                ((L.p = 8), As(l, t, a, e));
            } finally {
                ((L.p = u), (D.T = n));
            }
        }
        function As(l, t, a, e) {
            if (fn) {
                var n = Co(e);
                if (n === null) (vf(l, t, e, $i, a), nr(l, e));
                else if (rb(n, l, t, a, e)) e.stopPropagation();
                else if ((nr(l, e), t & 4 && -1 < mb.indexOf(l))) {
                    for (; n !== null; ) {
                        var u = dn(n);
                        if (u !== null)
                            switch (u.tag) {
                                case 3:
                                    if (
                                        ((u = u.stateNode),
                                        u.current.memoizedState.isDehydrated)
                                    ) {
                                        var i = La(u.pendingLanes);
                                        if (i !== 0) {
                                            var f = u;
                                            for (
                                                f.pendingLanes |= 2,
                                                    f.entangledLanes |= 2;
                                                i;
                                            ) {
                                                var o = 1 << (31 - Il(i));
                                                ((f.entanglements[1] |= o),
                                                    (i &= ~o));
                                            }
                                            (Vt(u),
                                                (Z & 6) === 0 &&
                                                    ((Li = $l() + 500),
                                                    Eu(0, !1)));
                                        }
                                    }
                                    break;
                                case 31:
                                case 13:
                                    ((f = de(u, 2)),
                                        f !== null && Vl(f, u, 2),
                                        mc(),
                                        _s(u, 2));
                            }
                        if (
                            ((u = Co(e)),
                            u === null && vf(l, t, e, $i, a),
                            u === n)
                        )
                            break;
                        n = u;
                    }
                    n !== null && e.stopPropagation();
                } else vf(l, t, e, null, a);
            }
        }
        function Co(l) {
            return ((l = qo(l)), Cs(l));
        }
        var $i = null;
        function Cs(l) {
            if ((($i = null), (l = Ja(l)), l !== null)) {
                var t = vu(l);
                if (t === null) l = null;
                else {
                    var a = t.tag;
                    if (a === 13) {
                        if (((l = sr(t)), l !== null)) return l;
                        l = null;
                    } else if (a === 31) {
                        if (((l = dr(t)), l !== null)) return l;
                        l = null;
                    } else if (a === 3) {
                        if (t.stateNode.current.memoizedState.isDehydrated)
                            return t.tag === 3
                                ? t.stateNode.containerInfo
                                : null;
                        l = null;
                    } else t !== l && (l = null);
                }
            }
            return (($i = l), null);
        }
        function iy(l) {
            switch (l) {
                case 'beforetoggle':
                case 'cancel':
                case 'click':
                case 'close':
                case 'contextmenu':
                case 'copy':
                case 'cut':
                case 'auxclick':
                case 'dblclick':
                case 'dragend':
                case 'dragstart':
                case 'drop':
                case 'focusin':
                case 'focusout':
                case 'input':
                case 'invalid':
                case 'keydown':
                case 'keypress':
                case 'keyup':
                case 'mousedown':
                case 'mouseup':
                case 'paste':
                case 'pause':
                case 'play':
                case 'pointercancel':
                case 'pointerdown':
                case 'pointerup':
                case 'ratechange':
                case 'reset':
                case 'seeked':
                case 'submit':
                case 'toggle':
                case 'touchcancel':
                case 'touchend':
                case 'touchstart':
                case 'volumechange':
                case 'change':
                case 'selectionchange':
                case 'textInput':
                case 'compositionstart':
                case 'compositionend':
                case 'compositionupdate':
                case 'beforeblur':
                case 'afterblur':
                case 'beforeinput':
                case 'blur':
                case 'fullscreenchange':
                case 'fullscreenerror':
                case 'focus':
                case 'hashchange':
                case 'popstate':
                case 'select':
                case 'selectstart':
                    return 2;
                case 'drag':
                case 'dragenter':
                case 'dragexit':
                case 'dragleave':
                case 'dragover':
                case 'mousemove':
                case 'mouseout':
                case 'mouseover':
                case 'pointermove':
                case 'pointerout':
                case 'pointerover':
                case 'resize':
                case 'scroll':
                case 'touchmove':
                case 'wheel':
                case 'mouseenter':
                case 'mouseleave':
                case 'pointerenter':
                case 'pointerleave':
                    return 8;
                case 'message':
                    switch (_1()) {
                        case gr:
                            return 2;
                        case br:
                            return 8;
                        case Oi:
                        case A1:
                            return 32;
                        case Sr:
                            return 268435456;
                        default:
                            return 32;
                    }
                default:
                    return 32;
            }
        }
        var Mo = !1,
            Ca = null,
            Ma = null,
            Da = null,
            mu = new Map(),
            ru = new Map(),
            va = [],
            mb =
                'mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset'.split(
                    ' ',
                );
        function nr(l, t) {
            switch (l) {
                case 'focusin':
                case 'focusout':
                    Ca = null;
                    break;
                case 'dragenter':
                case 'dragleave':
                    Ma = null;
                    break;
                case 'mouseover':
                case 'mouseout':
                    Da = null;
                    break;
                case 'pointerover':
                case 'pointerout':
                    mu.delete(t.pointerId);
                    break;
                case 'gotpointercapture':
                case 'lostpointercapture':
                    ru.delete(t.pointerId);
            }
        }
        function Rn(l, t, a, e, n, u) {
            return l === null || l.nativeEvent !== u
                ? ((l = {
                      blockedOn: t,
                      domEventName: a,
                      eventSystemFlags: e,
                      nativeEvent: u,
                      targetContainers: [n],
                  }),
                  t !== null && ((t = dn(t)), t !== null && uy(t)),
                  l)
                : ((l.eventSystemFlags |= e),
                  (t = l.targetContainers),
                  n !== null && t.indexOf(n) === -1 && t.push(n),
                  l);
        }
        function rb(l, t, a, e, n) {
            switch (t) {
                case 'focusin':
                    return ((Ca = Rn(Ca, l, t, a, e, n)), !0);
                case 'dragenter':
                    return ((Ma = Rn(Ma, l, t, a, e, n)), !0);
                case 'mouseover':
                    return ((Da = Rn(Da, l, t, a, e, n)), !0);
                case 'pointerover':
                    var u = n.pointerId;
                    return (
                        mu.set(u, Rn(mu.get(u) || null, l, t, a, e, n)),
                        !0
                    );
                case 'gotpointercapture':
                    return (
                        (u = n.pointerId),
                        ru.set(u, Rn(ru.get(u) || null, l, t, a, e, n)),
                        !0
                    );
            }
            return !1;
        }
        function cy(l) {
            var t = Ja(l.target);
            if (t !== null) {
                var a = vu(t);
                if (a !== null) {
                    if (((t = a.tag), t === 13)) {
                        if (((t = sr(a)), t !== null)) {
                            ((l.blockedOn = t),
                                Dd(l.priority, function () {
                                    er(a);
                                }));
                            return;
                        }
                    } else if (t === 31) {
                        if (((t = dr(a)), t !== null)) {
                            ((l.blockedOn = t),
                                Dd(l.priority, function () {
                                    er(a);
                                }));
                            return;
                        }
                    } else if (
                        t === 3 &&
                        a.stateNode.current.memoizedState.isDehydrated
                    ) {
                        l.blockedOn =
                            a.tag === 3 ? a.stateNode.containerInfo : null;
                        return;
                    }
                }
            }
            l.blockedOn = null;
        }
        function Ni(l) {
            if (l.blockedOn !== null) return !1;
            for (var t = l.targetContainers; 0 < t.length; ) {
                var a = Co(l.nativeEvent);
                if (a === null) {
                    a = l.nativeEvent;
                    var e = new a.constructor(a.type, a);
                    ((Uf = e), a.target.dispatchEvent(e), (Uf = null));
                } else
                    return (
                        (t = dn(a)),
                        t !== null && uy(t),
                        (l.blockedOn = a),
                        !1
                    );
                t.shift();
            }
            return !0;
        }
        function ur(l, t, a) {
            Ni(l) && a.delete(t);
        }
        function vb() {
            ((Mo = !1),
                Ca !== null && Ni(Ca) && (Ca = null),
                Ma !== null && Ni(Ma) && (Ma = null),
                Da !== null && Ni(Da) && (Da = null),
                mu.forEach(ur),
                ru.forEach(ur));
        }
        function ti(l, t) {
            l.blockedOn === t &&
                ((l.blockedOn = null),
                Mo ||
                    ((Mo = !0),
                    gl.unstable_scheduleCallback(
                        gl.unstable_NormalPriority,
                        vb,
                    )));
        }
        var ai = null;
        function ir(l) {
            ai !== l &&
                ((ai = l),
                gl.unstable_scheduleCallback(
                    gl.unstable_NormalPriority,
                    function () {
                        ai === l && (ai = null);
                        for (var t = 0; t < l.length; t += 3) {
                            var a = l[t],
                                e = l[t + 1],
                                n = l[t + 2];
                            if (typeof e != 'function') {
                                if (Cs(e || a) === null) continue;
                                break;
                            }
                            var u = dn(a);
                            u !== null &&
                                (l.splice(t, 3),
                                (t -= 3),
                                Jf(
                                    u,
                                    {
                                        pending: !0,
                                        data: n,
                                        method: a.method,
                                        action: e,
                                    },
                                    e,
                                    n,
                                ));
                        }
                    },
                ));
        }
        function on(l) {
            function t(o) {
                return ti(o, l);
            }
            (Ca !== null && ti(Ca, l),
                Ma !== null && ti(Ma, l),
                Da !== null && ti(Da, l),
                mu.forEach(t),
                ru.forEach(t));
            for (var a = 0; a < va.length; a++) {
                var e = va[a];
                e.blockedOn === l && (e.blockedOn = null);
            }
            for (; 0 < va.length && ((a = va[0]), a.blockedOn === null); )
                (cy(a), a.blockedOn === null && va.shift());
            if (((a = (l.ownerDocument || l).$$reactFormReplay), a != null))
                for (e = 0; e < a.length; e += 3) {
                    var n = a[e],
                        u = a[e + 1],
                        i = n[Ll] || null;
                    if (typeof u == 'function') i || ir(a);
                    else if (i) {
                        var f = null;
                        if (u && u.hasAttribute('formAction')) {
                            if (((n = u), (i = u[Ll] || null)))
                                f = i.formAction;
                            else if (Cs(n) !== null) continue;
                        } else f = i.action;
                        (typeof f == 'function'
                            ? (a[e + 1] = f)
                            : (a.splice(e, 3), (e -= 3)),
                            ir(a));
                    }
                }
        }
        function fy() {
            function l(u) {
                u.canIntercept &&
                    u.info === 'react-transition' &&
                    u.intercept({
                        handler: function () {
                            return new Promise(function (i) {
                                return (n = i);
                            });
                        },
                        focusReset: 'manual',
                        scroll: 'manual',
                    });
            }
            function t() {
                (n !== null && (n(), (n = null)), e || setTimeout(a, 20));
            }
            function a() {
                if (!e && !navigation.transition) {
                    var u = navigation.currentEntry;
                    u &&
                        u.url != null &&
                        navigation.navigate(u.url, {
                            state: u.getState(),
                            info: 'react-transition',
                            history: 'replace',
                        });
                }
            }
            if (typeof navigation == 'object') {
                var e = !1,
                    n = null;
                return (
                    navigation.addEventListener('navigate', l),
                    navigation.addEventListener('navigatesuccess', t),
                    navigation.addEventListener('navigateerror', t),
                    setTimeout(a, 100),
                    function () {
                        ((e = !0),
                            navigation.removeEventListener('navigate', l),
                            navigation.removeEventListener(
                                'navigatesuccess',
                                t,
                            ),
                            navigation.removeEventListener('navigateerror', t),
                            n !== null && (n(), (n = null)));
                    }
                );
            }
        }
        function Ms(l) {
            this._internalRoot = l;
        }
        yc.prototype.render = Ms.prototype.render = function (l) {
            var t = this._internalRoot;
            if (t === null) throw Error(p(409));
            var a = t.current,
                e = Pl();
            ny(a, e, l, t, null, null);
        };
        yc.prototype.unmount = Ms.prototype.unmount = function () {
            var l = this._internalRoot;
            if (l !== null) {
                this._internalRoot = null;
                var t = l.containerInfo;
                (ny(l.current, 2, null, l, null, null), mc(), (t[sn] = null));
            }
        };
        function yc(l) {
            this._internalRoot = l;
        }
        yc.prototype.unstable_scheduleHydration = function (l) {
            if (l) {
                var t = Or();
                l = { blockedOn: null, target: l, priority: t };
                for (
                    var a = 0;
                    a < va.length && t !== 0 && t < va[a].priority;
                    a++
                );
                (va.splice(a, 0, l), a === 0 && cy(l));
            }
        };
        var cr = fr.version;
        if (cr !== '19.3.1') throw Error(p(527, cr, '19.3.1'));
        L.findDOMNode = function (l) {
            var t = l._reactInternals;
            if (t === void 0)
                throw typeof l.render == 'function'
                    ? Error(p(188))
                    : ((l = Object.keys(l).join(',')), Error(p(268, l)));
            return (
                (l = y1(t)),
                (l = l !== null ? mr(l) : null),
                (l = l === null ? null : l.stateNode),
                l
            );
        };
        var yb = {
            bundleType: 0,
            version: '19.3.1',
            rendererPackageName: 'react-dom',
            currentDispatcherRef: D,
            reconcilerVersion: '19.3.1',
        };
        if (
            typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < 'u' &&
            ((Hn = __REACT_DEVTOOLS_GLOBAL_HOOK__),
            !Hn.isDisabled && Hn.supportsFiber)
        )
            try {
                ((yu = Hn.inject(yb)), (Wl = Hn));
            } catch {}
        var Hn;
        hc.createRoot = function (l, t) {
            if (!or(l)) throw Error(p(299));
            var a = !1,
                e = '',
                n = V0,
                u = Z0,
                i = L0;
            return (
                t != null &&
                    (t.unstable_strictMode === !0 && (a = !0),
                    t.identifierPrefix !== void 0 && (e = t.identifierPrefix),
                    t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
                    t.onCaughtError !== void 0 && (u = t.onCaughtError),
                    t.onRecoverableError !== void 0 &&
                        (i = t.onRecoverableError)),
                (t = ay(l, 1, !1, null, null, a, e, null, n, u, i, fy)),
                (l[sn] = t.current),
                ps(l),
                new Ms(t)
            );
        };
        hc.hydrateRoot = function (l, t, a) {
            if (!or(l)) throw Error(p(299));
            var e = !1,
                n = '',
                u = V0,
                i = Z0,
                f = L0,
                o = null;
            return (
                a != null &&
                    (a.unstable_strictMode === !0 && (e = !0),
                    a.identifierPrefix !== void 0 && (n = a.identifierPrefix),
                    a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
                    a.onCaughtError !== void 0 && (i = a.onCaughtError),
                    a.onRecoverableError !== void 0 &&
                        (f = a.onRecoverableError),
                    a.formState !== void 0 && (o = a.formState)),
                (t = ay(l, 1, !0, t, a ?? null, e, n, o, u, i, f, fy)),
                (t.context = ey(null)),
                (a = t.current),
                (e = Pl()),
                (e = Ho(e)),
                (n = Ea(e)),
                (n.callback = null),
                za(a, n, e),
                (a = e),
                (t.current.lanes = a),
                gu(t, a),
                Vt(t),
                (l[sn] = t.current),
                ps(l),
                new yc(t)
            );
        };
        hc.version = '19.3.1';
    });
    var my = _t((xb, dy) => {
        'use strict';
        function sy() {
            if (
                !(
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > 'u' ||
                    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != 'function'
                )
            )
                try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sy);
                } catch (l) {
                    console.error(l);
                }
        }
        (sy(), (dy.exports = oy()));
    });
    var vy = _t((gc) => {
        'use strict';
        var hb = Symbol.for('react.transitional.element'),
            gb = Symbol.for('react.fragment');
        function ry(l, t, a) {
            var e = null;
            if (
                (a !== void 0 && (e = '' + a),
                t.key !== void 0 && (e = '' + t.key),
                'key' in t)
            ) {
                a = {};
                for (var n in t) n !== 'key' && (a[n] = t[n]);
            } else a = t;
            return (
                (t = a.ref),
                {
                    $$typeof: hb,
                    type: l,
                    key: e,
                    ref: t !== void 0 ? t : null,
                    props: a,
                }
            );
        }
        gc.Fragment = gb;
        gc.jsx = ry;
        gc.jsxs = ry;
    });
    var re = _t((jb, yy) => {
        'use strict';
        yy.exports = vy();
    });
    var Zb = At(Se()),
        _y = At(my());
    var gy = At(Se()),
        F = At(re()),
        bb = 'gyanpath.admin.v1';
    function Sb() {
        let l = window.GP_DATA || {};
        try {
            let t = localStorage.getItem(bb);
            if (t) {
                let a = JSON.parse(t);
                (Array.isArray(a.books) && (l.books = a.books),
                    a.articles && (l.articles = a.articles),
                    a.bookContent &&
                        (l.bookContent = Object.assign(
                            {},
                            l.bookContent,
                            a.bookContent,
                        )));
            }
        } catch {}
        return l;
    }
    var at = {};
    async function by() {
        if (!window.GP_DATA)
            try {
                let t = await fetch('assets/data.json');
                window.GP_DATA = await t.json();
            } catch {
                window.GP_DATA = {
                    meta: {},
                    books: [],
                    articles: {},
                    bookContent: {},
                };
            }
        let l = Sb();
        return (
            Object.keys(at).forEach((t) => {
                delete at[t];
            }),
            Object.assign(at, l),
            at
        );
    }
    function gn(l) {
        let t = (at.bookContent && at.bookContent[l]) || null;
        return (
            t ||
            (typeof window < 'u' &&
                window.GP_CONTENT &&
                window.GP_CONTENT[l]) ||
            null
        );
    }
    function Ds(l) {
        if (gn(l)) return !0;
        let t = (at.books || []).find((a) => a.id === l);
        return !!(t && t.hasContent);
    }
    function Sy(l) {
        if (!l) return Promise.resolve(null);
        let t = gn(l);
        if (t) return Promise.resolve(t);
        let a = (at.books || []).find((n) => n.id === l);
        return !(
            typeof window < 'u' &&
            window.GP_CONTENT &&
            Object.prototype.hasOwnProperty.call(window.GP_CONTENT, l)
        ) &&
            (!a || !a.hasContent)
            ? Promise.resolve(null)
            : fetch('assets/content/' + l + '.json')
                  .then((n) => (n.ok ? n.json() : null))
                  .then((n) =>
                      n
                          ? (typeof window < 'u' &&
                                (window.GP_CONTENT || (window.GP_CONTENT = {}),
                                window.GP_CONTENT[l] ||
                                    (window.GP_CONTENT[l] = n)),
                            gn(l))
                          : null,
                  )
                  .catch(() => null);
    }
    var ht = (l) =>
            String(l).replace(
                /[0-9]/g,
                (t) =>
                    '\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF'[
                        Number(t)
                    ],
            ),
        Us = (l) =>
            `${l.title} ${l.english} ${l.author} ${l.categoryLabel} ${l.coverTop} ${l.excerpt} ${l.summary}`.toLocaleLowerCase(
                'bn',
            );
    function Zt({ text: l }) {
        let t = String(l || '').split(/\*\*(.+?)\*\*/g);
        return (0, F.jsx)(F.Fragment, {
            children: t.map((a, e) =>
                e % 2 === 1
                    ? (0, F.jsx)('strong', { children: a }, e)
                    : (0, F.jsx)(gy.default.Fragment, { children: a }, e),
            ),
        });
    }
    function hy({ block: l }) {
        if (l.type === 'ul' || l.type === 'check')
            return (0, F.jsx)('ul', {
                className: l.type === 'check' ? 'check' : void 0,
                children: (l.items || []).map((a, e) =>
                    (0, F.jsx)(
                        'li',
                        { children: (0, F.jsx)(Zt, { text: a }) },
                        e,
                    ),
                ),
            });
        if (l.type === 'ol')
            return (0, F.jsx)('ol', {
                className: 'bn-list',
                children: (l.items || []).map((a, e) =>
                    (0, F.jsxs)(
                        'li',
                        {
                            children: [
                                (0, F.jsxs)('span', {
                                    className: 'n',
                                    children: [ht(e + 1), '.'],
                                }),
                                ' ',
                                (0, F.jsx)(Zt, { text: a }),
                            ],
                        },
                        e,
                    ),
                ),
            });
        let t = l.type === 'para' ? void 0 : l.type;
        return (0, F.jsx)('p', {
            className: t,
            children: (0, F.jsx)(Zt, { text: l.text || '' }),
        });
    }
    function py({ entry: l }) {
        return l
            ? (0, F.jsx)(F.Fragment, {
                  children: (l.parts || []).map((t, a) =>
                      (0, F.jsxs)(
                          'section',
                          {
                              className: 'br-part',
                              id: `brp-${a + 1}`,
                              children: [
                                  (0, F.jsxs)('span', {
                                      className: 'part-kicker',
                                      children: [
                                          '\u0985\u0982\u09B6 ',
                                          ht(a + 1),
                                      ],
                                  }),
                                  (0, F.jsx)('h2', {
                                      id: `brh-${a + 1}`,
                                      children: (0, F.jsx)(Zt, {
                                          text: t.title,
                                      }),
                                  }),
                                  (t.intro || []).map((e, n) =>
                                      (0, F.jsx)(hy, { block: e }, n),
                                  ),
                                  (t.sections || []).map((e, n) =>
                                      (0, F.jsxs)(
                                          'section',
                                          {
                                              className: 'br-sec',
                                              children: [
                                                  (0, F.jsx)('h3', {
                                                      id: `brs-${a + 1}-${n + 1}`,
                                                      children: (0, F.jsx)(Zt, {
                                                          text: e.title,
                                                      }),
                                                  }),
                                                  (e.blocks || []).map((u, i) =>
                                                      (0, F.jsx)(
                                                          hy,
                                                          { block: u },
                                                          i,
                                                      ),
                                                  ),
                                              ],
                                          },
                                          n,
                                      ),
                                  ),
                              ],
                          },
                          a,
                      ),
                  ),
              })
            : null;
    }
    function Ny(l) {
        let t = [];
        return (
            ((l && l.parts) || []).forEach((a, e) => {
                (t.push({ id: `brh-${e + 1}`, text: a.title, cls: 'toc-h2' }),
                    (a.sections || []).forEach((n, u) => {
                        t.push({
                            id: `brs-${e + 1}-${u + 1}`,
                            text: n.title,
                            cls: 'toc-h3',
                        });
                    }));
            }),
            t
        );
    }
    function _({ name: l, style: t, className: a }) {
        return (0, F.jsx)('svg', {
            className: a ? `icon ${a}` : 'icon',
            style: t,
            'aria-hidden': 'true',
            children: (0, F.jsx)('use', { href: `#i-${l}` }),
        });
    }
    var z = At(Se());
    var c = At(re());
    function bc({ text: l }) {
        return String(l)
            .split('\uFDFA')
            .map((t, a, e) =>
                (0, c.jsxs)(
                    'span',
                    {
                        children: [
                            t,
                            a < e.length - 1
                                ? (0, c.jsx)('span', {
                                      className: 'saw',
                                      children: '\uFDFA',
                                  })
                                : null,
                        ],
                    },
                    a,
                ),
            );
    }
    function Ty() {
        return (0, c.jsxs)('svg', {
            viewBox: '0 0 24 24',
            width: '20',
            height: '20',
            'aria-hidden': 'true',
            focusable: 'false',
            style: { display: 'block' },
            children: [
                (0, c.jsx)('path', {
                    d: 'M10.4 7.4C8.5 5.7 6 4.8 3 4.8v12.6c3 0 5.5.9 7.4 2.6z',
                    fill: '#f3f1e4',
                }),
                (0, c.jsx)('path', {
                    d: 'M13.6 7.4c1.9-1.7 4.4-2.6 7.4-2.6v12.6c-3 0-5.5.9-7.4 2.6z',
                    fill: '#e6cd86',
                }),
            ],
        });
    }
    var Ey = 'gyanpath.theme',
        pb = [
            ['light', '\u09B2\u09BE\u0987\u099F', 'sun'],
            ['sepia', '\u09B8\u09C7\u09AA\u09BF\u09AF\u09BC\u09BE', 'drop'],
            [
                'darkgreen',
                '\u09A1\u09BE\u09B0\u09CD\u0995 \u0997\u09CD\u09B0\u09BF\u09A8',
                'leaf',
            ],
            ['dark', '\u09A1\u09BE\u09B0\u09CD\u0995', 'moon'],
            ['system', '\u09B8\u09BF\u09B8\u09CD\u099F\u09C7\u09AE', 'monitor'],
        ],
        Nb = {
            light: 'sun',
            sepia: 'drop',
            darkgreen: 'leaf',
            dark: 'moon',
            system: 'monitor',
        };
    function zy({ theme: l, setTheme: t, bar: a }) {
        let [e, n] = (0, z.useState)(!1),
            u = Nb[l] || 'sun';
        return (0, c.jsxs)('div', {
            className: `theme-picker${a ? ' theme-picker-bar' : ''}`,
            children: [
                (0, c.jsxs)('button', {
                    className: a ? 'book-read-btn' : 'theme-pill',
                    type: 'button',
                    'aria-label':
                        '\u09A5\u09BF\u09AE \u09AC\u09A6\u09B2\u09BE\u09A8',
                    title: '\u09A5\u09BF\u09AE \u09AC\u09A6\u09B2\u09BE\u09A8',
                    'aria-haspopup': 'true',
                    'aria-expanded': e,
                    onClick: () => n((i) => !i),
                    children: [
                        (0, c.jsx)(_, { name: u }),
                        ' ',
                        a
                            ? '\u09A5\u09BF\u09AE'
                            : (0, c.jsx)('span', {
                                  children: '\u09A5\u09BF\u09AE',
                              }),
                    ],
                }),
                e &&
                    (0, c.jsx)('div', {
                        className: 'theme-menu',
                        role: 'menu',
                        'aria-label':
                            '\u09A5\u09BF\u09AE \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8',
                        children: pb.map(([i, f, o]) =>
                            (0, c.jsxs)(
                                'button',
                                {
                                    type: 'button',
                                    role: 'menuitemradio',
                                    'aria-checked': l === i,
                                    className: l === i ? 'is-active' : '',
                                    onClick: () => {
                                        (t(i), n(!1));
                                    },
                                    children: [
                                        (0, c.jsx)(_, { name: o }),
                                        ' ',
                                        f,
                                        ' ',
                                        l === i
                                            ? (0, c.jsx)(_, { name: 'check' })
                                            : null,
                                    ],
                                },
                                i,
                            ),
                        ),
                    }),
                e &&
                    (0, c.jsx)('button', {
                        className: 'theme-menu-scrim',
                        type: 'button',
                        'aria-label':
                            '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                        onClick: () => n(!1),
                    }),
            ],
        });
    }
    var Tb = 'gyanpath.reader.ff',
        Eb = [
            [
                'hind',
                '\u09B9\u09BF\u09A8\u09CD\u09A6 \u09B6\u09BF\u09B2\u09BF\u0997\u09C1\u09A1\u09BC\u09BF',
            ],
            ['kalpurush', '\u0995\u09BE\u09B2\u09AA\u09C1\u09B0\u09C1\u09B7'],
            ['tiro', '\u09A4\u09BF\u09B0\u09CB \u09AC\u09BE\u0982\u09B2\u09BE'],
            ['anek', '\u0985\u09A8\u09C7\u0995 \u09AC\u09BE\u0982\u09B2\u09BE'],
            [
                'noto',
                '\u09A8\u09CB\u099F\u09CB \u09B8\u09CD\u09AF\u09BE\u09A8\u09CD\u09B8',
            ],
        ],
        zb = {
            hind: 'reader-ff-hind',
            kalpurush: 'reader-ff-kalpurush',
            tiro: 'reader-ff-tiro',
            anek: 'reader-ff-anek',
            noto: 'reader-ff-noto',
        };
    function Ob({ ff: l, setFf: t }) {
        let [a, e] = (0, z.useState)(!1);
        return (0, c.jsxs)('div', {
            className: 'theme-picker font-picker',
            children: [
                (0, c.jsxs)('button', {
                    className: 'book-read-btn',
                    type: 'button',
                    'aria-label':
                        '\u09AB\u09A8\u09CD\u099F \u09AC\u09A6\u09B2\u09BE\u09A8',
                    title: '\u09AB\u09A8\u09CD\u099F \u09AC\u09A6\u09B2\u09BE\u09A8',
                    'aria-haspopup': 'true',
                    'aria-expanded': a,
                    onClick: () => e((n) => !n),
                    children: [
                        (0, c.jsx)(_, { name: 'pen' }),
                        ' \u09AB\u09A8\u09CD\u099F',
                    ],
                }),
                a &&
                    (0, c.jsx)('div', {
                        className: 'theme-menu',
                        role: 'menu',
                        'aria-label':
                            '\u09AB\u09A8\u09CD\u099F \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09A8',
                        children: Eb.map(([n, u]) =>
                            (0, c.jsxs)(
                                'button',
                                {
                                    type: 'button',
                                    role: 'menuitemradio',
                                    'aria-checked': l === n,
                                    className: l === n ? 'is-active' : '',
                                    onClick: () => {
                                        (t(n), e(!1));
                                    },
                                    children: [
                                        u,
                                        ' ',
                                        l === n
                                            ? (0, c.jsx)(_, { name: 'check' })
                                            : null,
                                    ],
                                },
                                n,
                            ),
                        ),
                    }),
                a &&
                    (0, c.jsx)('button', {
                        className: 'theme-menu-scrim',
                        type: 'button',
                        'aria-label':
                            '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                        onClick: () => e(!1),
                    }),
            ],
        });
    }
    var _b = [
            {
                id: 'library',
                label: '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                hint: '\u09B8\u09AC \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                icon: 'i-book-open',
            },
            {
                id: 'explore',
                label: '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                hint: '\u0995\u09CD\u09AF\u09BE\u099F\u09BE\u0997\u09B0\u09BF \u09A5\u09C7\u0995\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8',
                icon: 'i-compass',
            },
            {
                id: 'islamic',
                label: '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u09B8\u0982\u0997\u09CD\u09B0\u09B9',
                hint: '\u09AC\u09BF\u09B6\u09C7\u09B7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9',
                icon: 'i-moon',
            },
            {
                id: 'open-library',
                label: '\u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                hint: '\u09B8\u09AC \u09AC\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                icon: 'i-award',
            },
            {
                id: 'journal',
                label: '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                hint: '\u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AA\u09CD\u09B0\u09AC\u09A8\u09CD\u09A7',
                icon: 'i-pen',
            },
            {
                id: 'newsletter',
                label: '\u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF',
                hint: '\u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09BE\u09A0',
                icon: 'i-mail',
            },
        ],
        Ab = [
            ['all', '\u09B8\u09AC \u09AC\u0987'],
            [
                'habits',
                '\u09B8\u09CD\u09AC\u0989\u09A8\u09CD\u09A8\u09AF\u09BC\u09A8',
            ],
            [
                'finance',
                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
            ],
            ['mindset', '\u09AE\u09A8 \u0993 \u09AE\u09A8\u09A8'],
            [
                'islam',
                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
            ],
            ['literature', '\u09B8\u09BE\u09B9\u09BF\u09A4\u09CD\u09AF'],
            [
                'work',
                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
            ],
            ['saved', null],
        ];
    function Oy({ book: l }) {
        return (0, c.jsxs)('div', {
            className: `book-cover ${l.cover}`,
            'aria-hidden': 'true',
            children: [
                (0, c.jsx)('span', {
                    className: 'cover-kicker',
                    children: l.coverTop,
                }),
                (0, c.jsx)('strong', {
                    className: 'cover-headline',
                    dangerouslySetInnerHTML: { __html: l.coverHeadline },
                }),
                (0, c.jsx)('span', {
                    className: 'cover-subtitle',
                    children: l.coverSubtitle,
                }),
                (0, c.jsx)('span', {
                    className: 'cover-byline',
                    children: l.coverByline,
                }),
            ],
        });
    }
    function Cb({
        book: l,
        saved: t,
        onOpenDetail: a,
        onReader: e,
        onSave: n,
    }) {
        return (0, c.jsxs)('article', {
            className: 'book-card',
            'data-book-card': l.id,
            children: [
                (0, c.jsxs)('div', {
                    className: 'book-visual',
                    style: { '--cover-tint': l.tint },
                    children: [
                        (0, c.jsx)('span', {
                            className: 'book-badge',
                            children: l.badge,
                        }),
                        (0, c.jsx)('button', {
                            className: `save-book${t ? ' is-saved' : ''}`,
                            type: 'button',
                            'data-save': l.id,
                            onClick: () => n(l.id),
                            'aria-label': `${t ? '\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09BF\u09A4' : '\u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09C1\u09A8'}: ${l.title}`,
                            'aria-pressed': t,
                            children: (0, c.jsx)(_, { name: 'heart' }),
                        }),
                        (0, c.jsx)(Oy, { book: l }),
                    ],
                }),
                (0, c.jsxs)('div', {
                    className: 'book-card-body',
                    children: [
                        (0, c.jsxs)('div', {
                            className: 'book-meta-top',
                            children: [
                                (0, c.jsxs)('span', {
                                    className: 'book-format',
                                    children: [
                                        (0, c.jsx)(_, { name: 'clock' }),
                                        l.format,
                                        ' \xB7 ',
                                        l.minutes,
                                    ],
                                }),
                                (0, c.jsxs)('span', {
                                    className: 'book-rating',
                                    children: [
                                        (0, c.jsx)(_, { name: 'star' }),
                                        l.rating,
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('h3', {
                            className: 'book-title',
                            children: (0, c.jsx)(bc, { text: l.title }),
                        }),
                        (0, c.jsx)('p', {
                            className: 'book-author',
                            children: l.author,
                        }),
                        (0, c.jsxs)('div', {
                            className: 'book-card-bottom',
                            children: [
                                (0, c.jsxs)('button', {
                                    className: 'read-button',
                                    type: 'button',
                                    'data-open-book': l.id,
                                    onClick: () => a(l.id),
                                    children: [
                                        '\u098F\u0995 \u09A8\u099C\u09B0\u09C7 ',
                                        (0, c.jsx)(_, { name: 'arrow-right' }),
                                    ],
                                }),
                                (0, c.jsxs)('button', {
                                    className: 'read-now',
                                    type: 'button',
                                    'data-reader-book': l.id,
                                    onClick: () => e(l.id),
                                    children: [
                                        Ds(l.id)
                                            ? '\u09AA\u09C1\u09B0\u09CB \u09AC\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8'
                                            : '\u09AA\u09A1\u09BC\u09C1\u09A8',
                                        ' ',
                                        (0, c.jsx)(_, { name: 'arrow-right' }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        });
    }
    function Rs() {
        let l = (at.books || []).filter((y) => !y.hidden),
            t = at.articles || {},
            [a, e] = (0, z.useState)(() => {
                try {
                    let y = JSON.parse(
                            localStorage.getItem(at.meta.storeKey) || '{}',
                        ),
                        N = (C) => l.some((R) => R.id === C);
                    return new Set(
                        (Array.isArray(y.saved) ? y.saved : []).filter(N),
                    );
                } catch {
                    return new Set();
                }
            }),
            [n, u] = (0, z.useState)(() => {
                try {
                    return localStorage.getItem(Ey) || 'light';
                } catch {
                    return 'light';
                }
            });
        (0, z.useEffect)(() => {
            let y = () => {
                if (
                    n === 'sepia' ||
                    n === 'darkgreen' ||
                    n === 'dark' ||
                    n === 'light'
                )
                    document.documentElement.dataset.theme = n;
                else {
                    let C = window.matchMedia(
                        '(prefers-color-scheme: dark)',
                    ).matches;
                    document.documentElement.dataset.theme = C
                        ? 'dark'
                        : 'light';
                }
            };
            y();
            try {
                localStorage.setItem(Ey, n);
            } catch {}
            let N = window.matchMedia('(prefers-color-scheme: dark)');
            return (
                N.addEventListener('change', y),
                () => N.removeEventListener('change', y)
            );
        }, [n]);
        let [i, f] = (0, z.useState)('all'),
            [o, m] = (0, z.useState)(''),
            [g, S] = (0, z.useState)(''),
            [d, h] = (0, z.useState)(null),
            [T, O] = (0, z.useState)(null),
            [U, r] = (0, z.useState)(!1),
            [s, v] = (0, z.useState)(!1),
            [b, E] = (0, z.useState)(''),
            [B, A] = (0, z.useState)(0),
            [M, ul] = (0, z.useState)(''),
            [x, Tl] = (0, z.useState)(!1),
            [gt, Hs] = (0, z.useState)(!1),
            [Cy, bn] = (0, z.useState)(!1),
            [Sn, Sc] = (0, z.useState)(() => {
                try {
                    return (
                        localStorage.getItem('gyanpath.reader.toc') === 'hidden'
                    );
                } catch {
                    return !1;
                }
            }),
            [et, My] = (0, z.useState)('money'),
            [il, Bs] = (0, z.useState)(null),
            [Ga, Ys] = (0, z.useState)(!1);
        (0, z.useEffect)(() => {
            if (!gt) return;
            let y = !0;
            return (
                Ys(!1),
                Bs(gn(et)),
                Sy(et).then((N) => {
                    y && (Bs(N || gn(et) || null), Ys(!0));
                }),
                () => {
                    y = !1;
                }
            );
        }, [gt, et]);
        let [ve, qs] = (0, z.useState)(() => {
                try {
                    let y = localStorage.getItem('gyanpath.reader.font');
                    return ['xs', 's', 'm', 'l', 'xl'].includes(y) ? y : 'm';
                } catch {
                    return 'm';
                }
            }),
            [_u, Dy] = (0, z.useState)(() => {
                try {
                    let y = localStorage.getItem('gyanpath.reader.ff');
                    return [
                        'hind',
                        'kalpurush',
                        'tiro',
                        'anek',
                        'noto',
                    ].includes(y)
                        ? y
                        : 'hind';
                } catch {
                    return 'hind';
                }
            }),
            [xs, Gs] = (0, z.useState)(null),
            [Uy, Ry] = (0, z.useState)(
                '\u09B8\u09CD\u09AA\u09CD\u09AF\u09BE\u09AE \u09A8\u09AF\u09BC, \u09B6\u09C1\u09A7\u09C1 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09AE\u09A4\u09CB \u0995\u09BF\u099B\u09C1\u0964 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09B8\u09AE\u09AF\u09BC \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09AC\u09C7\u09A8\u0964',
            ),
            js = (0, z.useRef)(null),
            pc = (0, z.useRef)(null),
            Lt = (0, z.useCallback)((y) => {
                (ul(y),
                    clearTimeout(js.current),
                    (js.current = setTimeout(() => ul(''), 2800)));
            }, []),
            Qs = (0, z.useCallback)((y) => {
                try {
                    localStorage.setItem(
                        at.meta.storeKey,
                        JSON.stringify({ saved: [...y] }),
                    );
                } catch {}
            }, []),
            Xs = (0, z.useCallback)(
                (y) => {
                    e((N) => {
                        let C = new Set(N),
                            R = !C.has(y);
                        return (
                            R ? C.add(y) : C.delete(y),
                            Qs(C),
                            Lt(
                                R
                                    ? '\u09AC\u0987\u099F\u09BF \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964'
                                    : '\u09AC\u0987\u099F\u09BF \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u09A5\u09C7\u0995\u09C7 \u09B8\u09B0\u09BE\u09A8\u09CB \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964',
                            ),
                            C
                        );
                    });
                },
                [Qs, Lt],
            ),
            zt = (0, z.useCallback)(() => {
                ('speechSynthesis' in window && window.speechSynthesis.cancel(),
                    Gs(null));
            }, []),
            Hy = (0, z.useCallback)(
                (y) => {
                    if (!('speechSynthesis' in window)) {
                        Lt(
                            '\u098F\u0987 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7 \u0985\u09A1\u09BF\u0993 \u09AA\u09BE\u09A0 \u09B8\u09AE\u09B0\u09CD\u09A5\u09BF\u09A4 \u09A8\u09AF\u09BC\u0964',
                        );
                        return;
                    }
                    if (window.speechSynthesis.speaking) {
                        zt();
                        return;
                    }
                    let N = l.find((vl) => vl.id === y);
                    if (!N) return;
                    let C = new SpeechSynthesisUtterance(
                        `${N.title}\u0964 ${N.excerpt} ${N.summary}`,
                    );
                    ((C.lang = 'bn-BD'), (C.rate = 0.88));
                    let R = window.speechSynthesis
                        .getVoices()
                        .find(
                            (vl) =>
                                vl.lang &&
                                vl.lang.toLowerCase().startsWith('bn'),
                        );
                    (R && (C.voice = R),
                        (C.onend = zt),
                        (C.onerror = zt),
                        Gs(y),
                        window.speechSynthesis.speak(C),
                        Lt(
                            R
                                ? '\u09AA\u09BE\u09A0\u099F\u09BF \u09B6\u09CB\u09A8\u09BE \u09B6\u09C1\u09B0\u09C1 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964'
                                : '\u09AC\u09BE\u0982\u09B2\u09BE \u09AD\u09AF\u09BC\u09C7\u09B8 \u09A8\u09BE \u09A5\u09BE\u0995\u09B2\u09C7 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7\u09B0 \u09A1\u09BF\u09AB\u09B2\u09CD\u099F \u0989\u099A\u09CD\u099A\u09BE\u09B0\u09A3\u09C7 \u09AA\u09A1\u09BC\u09BE \u09B9\u09AC\u09C7\u0964',
                        ));
                },
                [Lt, zt],
            ),
            nt = (0, z.useCallback)(() => {
                (zt(), h(null), O(null), r(!1));
            }, [zt]),
            ye = (0, z.useCallback)(
                (y, N = 'detail') => {
                    if (N === 'reader' && Ds(y)) {
                        (My(y), nt(), Hs(!0));
                        return;
                    }
                    (zt(), h({ id: y, mode: N }));
                },
                [nt, zt],
            ),
            pn = (0, z.useCallback)(() => v(!1), []),
            Vs = (0, z.useCallback)(() => {
                (E(''), A(0), v(!0));
            }, []),
            he = (0, z.useCallback)((y) => {
                let N = document.getElementById(y);
                N && N.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, []),
            Au = (0, z.useCallback)(
                (y) => {
                    (m(y), f('all'), he('library'));
                },
                [he],
            ),
            Nn = (0, z.useCallback)(
                (y) => {
                    (f(y || 'all'), he('library'), Tl(!1));
                },
                [he],
            ),
            ja = 'gyanpath.readpos',
            Zs = (0, z.useRef)(null),
            Nc = (0, z.useCallback)(() => {
                let y = document.getElementById('bookReadScroll');
                if (!y) return;
                let N = y.scrollHeight - y.clientHeight,
                    C = N > 0 ? (y.scrollTop / N) * 100 : 0;
                if (y.scrollTop < 200) {
                    try {
                        let R = JSON.parse(localStorage.getItem(ja) || '{}');
                        (delete R[et],
                            localStorage.setItem(ja, JSON.stringify(R)));
                    } catch {}
                    return;
                }
                if (C >= 98) {
                    try {
                        let R = JSON.parse(localStorage.getItem(ja) || '{}');
                        (delete R[et],
                            localStorage.setItem(ja, JSON.stringify(R)));
                    } catch {}
                    return;
                }
                try {
                    let R = JSON.parse(localStorage.getItem(ja) || '{}');
                    ((R[et] = {
                        scrollTop: y.scrollTop,
                        percent: C,
                        at: Date.now(),
                    }),
                        localStorage.setItem(ja, JSON.stringify(R)));
                } catch {}
            }, [et]),
            Cu = (0, z.useCallback)(() => {
                (Nc(), bn(!1), Hs(!1));
            }, [Nc]),
            Tc = !!(d || T || U),
            Mu = (0, z.useRef)(!1);
        (0, z.useEffect)(() => {
            document.body.classList.toggle('modal-open', Tc || s);
            let y = Tc || s || gt;
            if (y && !Mu.current) {
                Mu.current = !0;
                let N = window.scrollY;
                ((document.body.dataset.scrollY = String(N)),
                    (document.body.style.position = 'fixed'),
                    (document.body.style.top = `-${N}px`),
                    (document.body.style.left = '0'),
                    (document.body.style.right = '0'),
                    (document.body.style.overflow = 'hidden'));
            } else if (!y && Mu.current) {
                Mu.current = !1;
                let N = Number(document.body.dataset.scrollY || 0);
                (delete document.body.dataset.scrollY,
                    (document.body.style.position = ''),
                    (document.body.style.top = ''),
                    (document.body.style.left = ''),
                    (document.body.style.right = ''),
                    (document.body.style.overflow = ''),
                    N && window.scrollTo(0, N));
            }
        }, [Tc, s, gt]);
        let ut = (0, z.useMemo)(() => {
                let y = b.trim().toLocaleLowerCase('bn'),
                    N = l
                        .filter((R) => !y || Us(R).includes(y))
                        .slice(0, 6)
                        .map((R) => ({
                            type: 'book',
                            id: R.id,
                            label: R.title,
                            hint: `${R.author} \xB7 ${R.categoryLabel}`,
                        })),
                    C = _b
                        .filter(
                            (R) =>
                                !y ||
                                `${R.label} ${R.hint}`
                                    .toLocaleLowerCase('bn')
                                    .includes(y),
                        )
                        .map((R) => ({ type: 'section', ...R }));
                return {
                    matchedBooks: N,
                    matchedSections: C,
                    all: [...N, ...C],
                };
            }, [b]),
            Du = (0, z.useCallback)(
                (y) => {
                    let N = ut.all[y];
                    N && (pn(), N.type === 'book' ? ye(N.id) : he(N.id));
                },
                [ut, pn, ye, he],
            );
        (0, z.useEffect)(() => {
            let y = (N) => {
                if ((N.ctrlKey || N.metaKey) && N.key.toLowerCase() === 'k') {
                    (N.preventDefault(), v((C) => !C), E(''), A(0));
                    return;
                }
                if (s)
                    if (N.key === 'ArrowDown' || N.key === 'ArrowUp') {
                        N.preventDefault();
                        let C = ut.all.length;
                        if (C) {
                            let R = N.key === 'ArrowDown' ? 1 : -1,
                                vl = (B + R + C) % C;
                            (A(vl),
                                setTimeout(() => {
                                    let Ot = document.querySelector(
                                        '.command-item.is-active',
                                    );
                                    Ot &&
                                        Ot.scrollIntoView({ block: 'nearest' });
                                }, 0));
                        }
                    } else N.key === 'Enter' && (N.preventDefault(), Du(B));
                if (N.key === 'Escape') {
                    if (s) {
                        pn();
                        return;
                    }
                    if (gt) {
                        Cu();
                        return;
                    }
                    (zt(), nt(), Tl(!1));
                }
            };
            return (
                window.addEventListener('keydown', y),
                () => window.removeEventListener('keydown', y)
            );
        }, [s, B, ut, Du, pn, gt, Cu, zt, nt]);
        let Tn = (0, z.useMemo)(() => {
                let y = o.trim().toLocaleLowerCase('bn');
                return l.filter(
                    (N) =>
                        (i === 'saved'
                            ? a.has(N.id)
                            : i === 'all' || N.category === i) &&
                        (!y || Us(N).includes(y)),
                );
            }, [i, o, a]),
            Ls =
                i === 'saved' && a.size === 0
                    ? [
                          '\u098F\u0996\u09A8\u0993 \u0995\u09CB\u09A8\u09CB \u09AC\u0987 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09AF\u09BC\u09A8\u09BF',
                          '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0993\u09AA\u09B0\u09C7\u09B0 \u09B9\u09BE\u09B0\u09CD\u099F \u099A\u09BF\u09B9\u09CD\u09A8\u09C7 \u099F\u09BF\u09AA \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u099C\u09C7\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8\u0964',
                      ]
                    : [
                          '\u098F\u0987 \u0996\u09CB\u0981\u099C\u09C7 \u09AC\u0987 \u09AE\u09C7\u09B2\u09C7\u09A8\u09BF',
                          '\u0985\u09A8\u09CD\u09AF \u0995\u09CB\u09A8\u09CB \u09B6\u09AC\u09CD\u09A6 \u09AC\u09BE \u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09BF\u09AF\u09BC\u09C7 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964',
                      ],
            By =
                i === 'saved'
                    ? `\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC ${ht(Tn.length)}\u099F\u09BF \u09AC\u0987`
                    : o.trim() || i !== 'all'
                      ? `${ht(Tn.length)}\u099F\u09BF \u09AC\u0987 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0997\u09C7\u099B\u09C7`
                      : `\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE ${ht(Tn.length)}\u099F\u09BF \u09AA\u09BE\u09A0`,
            Yy = (0, z.useMemo)(() => Ny(il), [il]),
            Qa = (0, z.useRef)(null),
            Xa = (0, z.useRef)(null),
            Ec = (0, z.useRef)(null),
            zc = (0, z.useRef)({ heads: [], buttons: [], raf: 0 }),
            qy = (0, z.useMemo)(() => z.default.memo(py), []);
        ((0, z.useEffect)(() => {
            if (!gt || !Ga) return;
            let y = null;
            try {
                y =
                    (JSON.parse(localStorage.getItem(ja) || '{}') || {})[et] ||
                    null;
            } catch {}
            let N = setTimeout(() => {
                ((zc.current.heads = [
                    ...document.querySelectorAll(
                        '#bookReadContent h2, #bookReadContent h3',
                    ),
                ]),
                    (zc.current.buttons = [
                        ...document.querySelectorAll(
                            '#bookReadTocList [data-toc-target]',
                        ),
                    ]));
                let C = document.getElementById('bookReadScroll');
                if (C)
                    if (y && y.scrollTop > 200) {
                        let R = C.style.scrollBehavior;
                        ((C.style.scrollBehavior = 'auto'),
                            (C.scrollTop = y.scrollTop),
                            (C.style.scrollBehavior = R));
                        let vl = y.percent || 0;
                        (Qa.current && (Qa.current.style.width = vl + '%'),
                            Xa.current &&
                                (Xa.current.textContent =
                                    ht(Math.round(vl)) + '%'),
                            Lt(
                                '\u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09A5\u09C7\u09AE\u09C7\u099B\u09BF\u09B2\u09C7\u09A8 \u09B8\u09C7\u0996\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09AC\u09BE\u09B0 \u09B6\u09C1\u09B0\u09C1 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u0964',
                            ));
                    } else
                        ((C.scrollTop = 0),
                            Qa.current && (Qa.current.style.width = '0%'),
                            Xa.current && (Xa.current.textContent = '\u09E6%'));
            }, 80);
            return () => clearTimeout(N);
        }, [gt, et, Ga, Lt]),
            (0, z.useEffect)(() => {
                try {
                    localStorage.setItem('gyanpath.reader.font', ve);
                } catch {}
            }, [ve]),
            (0, z.useEffect)(() => {
                try {
                    localStorage.setItem(Tb, _u);
                } catch {}
            }, [_u]),
            (0, z.useEffect)(() => {
                try {
                    localStorage.setItem(
                        'gyanpath.reader.toc',
                        Sn ? 'hidden' : 'shown',
                    );
                } catch {}
            }, [Sn]));
        let xy = (0, z.useCallback)((y) => {
                bn(!1);
                let N = document.getElementById(y),
                    C = document.getElementById('bookReadScroll');
                if (N && C) {
                    let R =
                        N.getBoundingClientRect().top -
                        C.getBoundingClientRect().top +
                        C.scrollTop -
                        72;
                    C.scrollTo({ top: Math.max(R, 0), behavior: 'smooth' });
                }
            }, []),
            Gy = (y) => {
                let N = y.currentTarget,
                    C = zc.current;
                C.raf ||
                    (C.raf = requestAnimationFrame(() => {
                        C.raf = 0;
                        let R = N.scrollHeight - N.clientHeight,
                            vl = R > 0 ? (N.scrollTop / R) * 100 : 0;
                        (Qa.current &&
                            (Qa.current.style.width = vl.toFixed(2) + '%'),
                            Xa.current &&
                                (Xa.current.textContent =
                                    ht(Math.round(vl)) + '%'),
                            Ec.current &&
                                Ec.current.classList.toggle(
                                    'is-visible',
                                    N.scrollTop > 700,
                                ),
                            clearTimeout(Zs.current),
                            (Zs.current = setTimeout(Nc, 400)));
                        let Ot = null;
                        for (let En of C.heads)
                            if (
                                En.getBoundingClientRect().top -
                                    N.getBoundingClientRect().top <=
                                90
                            )
                                Ot = En.id;
                            else break;
                        for (let En of C.buttons)
                            En.classList.toggle(
                                'is-active',
                                En.dataset.tocTarget === Ot,
                            );
                    }));
            },
            jy = () => {
                pc.current && pc.current.focus({ preventScroll: !0 });
                let y = document.querySelector('.hero-search');
                y && y.scrollIntoView({ behavior: 'smooth', block: 'center' });
            },
            X = d ? l.find((y) => y.id === d.id) : null;
        return (0, c.jsxs)(c.Fragment, {
            children: [
                (0, c.jsx)('header', {
                    className: 'site-header',
                    children: (0, c.jsxs)('div', {
                        className: 'container nav-container',
                        children: [
                            (0, c.jsxs)('a', {
                                className: 'brand',
                                href: '#top',
                                'aria-label':
                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0 \u09B9\u09CB\u09AE',
                                children: [
                                    (0, c.jsx)('span', {
                                        className: 'brand-mark',
                                        children: (0, c.jsx)(Ty, {}),
                                    }),
                                    (0, c.jsxs)('span', {
                                        children: [
                                            (0, c.jsx)('span', {
                                                className: 'brand-name',
                                                children:
                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                            }),
                                            (0, c.jsx)('span', {
                                                className: 'brand-caption',
                                                children:
                                                    'READ \xB7 GROW \xB7 SHARE',
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('nav', {
                                className: `main-nav${x ? ' is-open' : ''}`,
                                id: 'mainNav',
                                'aria-label':
                                    '\u09AA\u09CD\u09B0\u09A7\u09BE\u09A8 \u09A8\u09C7\u09AD\u09BF\u0997\u09C7\u09B6\u09A8',
                                children: [
                                    (0, c.jsx)('a', {
                                        href: '#library',
                                        onClick: () => Tl(!1),
                                        children:
                                            '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#explore',
                                        onClick: () => Tl(!1),
                                        children:
                                            '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#islamic',
                                        onClick: () => Tl(!1),
                                        children:
                                            '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: '#journal',
                                        onClick: () => Tl(!1),
                                        children:
                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'mobile-nav-action',
                                        type: 'button',
                                        onClick: () => {
                                            (Tl(!1), Vs());
                                        },
                                        children: [
                                            (0, c.jsx)(_, { name: 'search' }),
                                            ' \u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                                        ],
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'mobile-nav-action',
                                        type: 'button',
                                        onClick: () => Nn('saved'),
                                        children: [
                                            (0, c.jsx)(_, { name: 'bookmark' }),
                                            ' \u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'header-actions',
                                children: [
                                    (0, c.jsx)(zy, { theme: n, setTheme: u }),
                                    (0, c.jsx)('button', {
                                        className: 'icon-btn',
                                        id: 'focusSearch',
                                        'aria-label':
                                            '\u09AC\u0987 \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                        onClick: jy,
                                        children: (0, c.jsx)(_, {
                                            name: 'search',
                                        }),
                                    }),
                                    (0, c.jsxs)('button', {
                                        className: 'icon-btn',
                                        id: 'savedOpen',
                                        'aria-label':
                                            '\u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        title: '\u0986\u09AE\u09BE\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE',
                                        onClick: () => Nn('saved'),
                                        children: [
                                            (0, c.jsx)(_, { name: 'bookmark' }),
                                            (0, c.jsx)('span', {
                                                className: 'count-badge',
                                                id: 'savedCountBadge',
                                                hidden: a.size === 0,
                                                children: ht(a.size),
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('button', {
                                        className: 'login-link',
                                        id: 'loginOpen',
                                        onClick: () => r(!0),
                                        children: '\u09B2\u0997\u0987\u09A8',
                                    }),
                                    (0, c.jsx)('a', {
                                        className:
                                            'button button-green header-join',
                                        href: '#library',
                                        children:
                                            '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('button', {
                                        className: 'menu-toggle',
                                        id: 'menuToggle',
                                        'aria-label': x
                                            ? '\u09AE\u09C7\u09A8\u09C1 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8'
                                            : '\u09AE\u09C7\u09A8\u09C1 \u0996\u09C1\u09B2\u09C1\u09A8',
                                        'aria-expanded': x,
                                        onClick: () => Tl((y) => !y),
                                        children: (0, c.jsx)(_, {
                                            name: 'menu',
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsxs)('main', {
                    id: 'top',
                    children: [
                        (0, c.jsxs)('section', {
                            className: 'hero-section',
                            children: [
                                (0, c.jsxs)('div', {
                                    className: 'container hero-layout',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'hero-copy',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'eyebrow-pill',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'tiny-dot',
                                                        }),
                                                        ' \u09AC\u09BE\u0982\u09B2\u09BE\u09AF\u09BC \u099C\u09CD\u099E\u09BE\u09A8\u099A\u09B0\u09CD\u099A\u09BE\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                    ],
                                                }),
                                                (0, c.jsxs)('h1', {
                                                    className: 'hero-title',
                                                    children: [
                                                        '\u099C\u09CD\u099E\u09BE\u09A8 \u09B9\u09CB\u0995',
                                                        (0, c.jsx)('br', {}),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0985\u09AD\u09CD\u09AF\u09BE\u09B8\u0964',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'hero-description',
                                                    children:
                                                        '\u09AC\u0987, \u09AD\u09BE\u09AC\u09A8\u09BE\u09B0 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6, \u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u0993 \u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AA\u09CD\u09B0\u09AC\u09A8\u09CD\u09A7, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7, \u09A8\u09BF\u099C\u09C7\u09B0 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u099B\u09CB\u099F\u09CD\u099F \u09AA\u09BE\u09A0\u09C7\u0987 \u0996\u09C1\u09B2\u09C7 \u09AF\u09BE\u0995 \u09A8\u09A4\u09C1\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE\u0964',
                                                }),
                                                (0, c.jsxs)('form', {
                                                    className: 'hero-search',
                                                    id: 'heroSearchForm',
                                                    role: 'search',
                                                    onSubmit: (y) => {
                                                        (y.preventDefault(),
                                                            Au(g));
                                                    },
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'search',
                                                        }),
                                                        (0, c.jsx)('input', {
                                                            id: 'heroSearchInput',
                                                            type: 'search',
                                                            placeholder:
                                                                '\u0995\u09C0 \u099C\u09BE\u09A8\u09A4\u09C7 \u09AC\u09BE \u09AA\u09A1\u09BC\u09A4\u09C7 \u099A\u09BE\u09A8?',
                                                            'aria-label':
                                                                '\u09AC\u0987 \u0993 \u09AC\u09BF\u09B7\u09AF\u09BC \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                            value: g,
                                                            ref: pc,
                                                            onChange: (y) =>
                                                                S(
                                                                    y.target
                                                                        .value,
                                                                ),
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'search-hint',
                                                            type: 'button',
                                                            id: 'commandOpen',
                                                            'aria-label':
                                                                '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C \u0996\u09C1\u09B2\u09C1\u09A8',
                                                            onClick: Vs,
                                                            children: 'Ctrl K',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'submit',
                                                            children:
                                                                '\u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className:
                                                        'popular-searches',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u099C\u09A8\u09AA\u09CD\u09B0\u09BF\u09AF\u09BC:',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                            onClick: () => {
                                                                (S(
                                                                    '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                                ),
                                                                    Au(
                                                                        '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: '\xB7',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                            onClick: () => {
                                                                (S(
                                                                    '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                                ),
                                                                    Au(
                                                                        '\u0987\u09B8\u09B2\u09BE\u09AE',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: '\xB7',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'button',
                                                            'data-search-term':
                                                                '\u099F\u09BE\u0995\u09BE',
                                                            onClick: () => {
                                                                (S(
                                                                    '\u099F\u09BE\u0995\u09BE',
                                                                ),
                                                                    Au(
                                                                        '\u099F\u09BE\u0995\u09BE',
                                                                    ));
                                                            },
                                                            children:
                                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'hero-readers',
                                                    children: [
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'avatar-stack',
                                                            'aria-hidden':
                                                                'true',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09B0',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09B8',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u09AE',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'avatar',
                                                                        children:
                                                                            '\u0986',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('span', {
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'strong',
                                                                    {
                                                                        children:
                                                                            '\u09E7\u09E8,\u09E6\u09E6\u09E6+ \u09AA\u09BE\u09A0\u0995',
                                                                    },
                                                                ),
                                                                ' \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8 \u09B6\u09C7\u0996\u09BE\u09B0 \u09AA\u09A5\u09C7',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'hero-art',
                                            'aria-label':
                                                '\u09B8\u09AA\u09CD\u09A4\u09BE\u09B9\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0985\u09B2\u0982\u0995\u09B0\u09A3',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'art-topline',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'sparkles',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u098F \u09B8\u09AA\u09CD\u09A4\u09BE\u09B9\u09C7\u09B0 \u09AC\u09BE\u099B\u09BE\u0987',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'art-edition',
                                                    children:
                                                        'WEEKLY READ \xB7 \u09E6\u09E7',
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'hero-books',
                                                    'aria-hidden': 'true',
                                                    children: [
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-left',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'A PRACTICAL GUIDE',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u09B8\u09BE\u09B9\u09B8\u09C0',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09B6\u09C1\u09B0\u09C1',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u098F\u0995\u099F\u09BF \u099B\u09CB\u099F \u09AA\u09A6\u0995\u09CD\u09B7\u09C7\u09AA\u0987',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09AC\u09A6\u09B2\u09C7 \u09A6\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7 \u09A6\u09BF\u0995',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'THE NEW BEGINNING',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-right',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'A BOOK ABOUT FOCUS',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u0997\u09AD\u09C0\u09B0',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u0995\u09BE\u099C',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997\u09C7\u09B0 \u09B6\u0995\u09CD\u09A4\u09BF',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09AB\u09BF\u09B0\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u0989\u09AA\u09BE\u09AF\u09BC',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'CAL NEWPORT',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'hero-book hero-book-main',
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-small',
                                                                        children:
                                                                            'JAMES CLEAR \xB7 \u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \u09B8\u09BF\u09B0\u09BF\u099C',
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'strong',
                                                                    {
                                                                        className:
                                                                            'hero-cover-title',
                                                                        children:
                                                                            [
                                                                                '\u0985\u09CD\u09AF\u09BE\u099F\u09AE\u09BF\u0995',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u09B9\u09CD\u09AF\u09BE\u09AC\u09BF\u099F\u09B8',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-sub',
                                                                        children:
                                                                            [
                                                                                '\u099B\u09CB\u099F \u09AA\u09B0\u09BF\u09AC\u09B0\u09CD\u09A4\u09A8,',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'br',
                                                                                    {},
                                                                                ),
                                                                                '\u0985\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u09AB\u09B2',
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'hero-cover-author',
                                                                        children:
                                                                            'ATOMIC HABITS',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'art-callout',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'callout-icon',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'clock',
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('span', {
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'strong',
                                                                    {
                                                                        children:
                                                                            '\u09EE \u09AE\u09BF\u09A8\u09BF\u099F\u09C7 \u098F\u0995 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE',
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'small',
                                                                    {
                                                                        children:
                                                                            '\u0986\u099C \u098F\u0995\u099F\u09C1 \u09AA\u09A1\u09BC\u09C1\u09A8, \u0985\u09A8\u09C7\u0995\u099F\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'art-rating',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'star',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AA\u09BE\u09A0\u0995\u09C7\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'container proof-strip',
                                    'aria-label':
                                        '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u09C7\u09B0 \u09AC\u09C8\u09B6\u09BF\u09B7\u09CD\u099F\u09CD\u09AF',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'book-open',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                        }),
                                                        '\u098F\u0995\u099F\u09BF \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'clock',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09B8\u09AE\u09AF\u09BC \u0986\u09AA\u09A8\u09BE\u09B0 \u09B9\u09BE\u09A4\u09C7',
                                                        }),
                                                        '\u09AA\u09A1\u09BC\u09C1\u09A8 \u09A8\u09BF\u099C\u09C7\u09B0 \u0997\u09A4\u09BF\u09A4\u09C7',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'globe',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AC\u09BE\u0982\u09B2\u09BE \u0993 \u0987\u0982\u09B0\u09C7\u099C\u09BF',
                                                        }),
                                                        '\u09A6\u09C1\u0987 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC \u099C\u09CD\u099E\u09BE\u09A8',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'proof-item',
                                            children: [
                                                (0, c.jsx)('span', {
                                                    className: 'proof-icon',
                                                    children: (0, c.jsx)(_, {
                                                        name: 'headphones',
                                                    }),
                                                }),
                                                (0, c.jsxs)('span', {
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            children:
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8, \u09B6\u09C1\u09A8\u09C1\u09A8, \u09B6\u09BF\u0996\u09C1\u09A8',
                                                        }),
                                                        '\u09AC\u09BF\u09AD\u09BF\u09A8\u09CD\u09A8\u09AD\u09BE\u09AC\u09C7 \u0989\u09AA\u09AD\u09CB\u0997',
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('section', {
                            className: 'section category-section',
                            id: 'explore',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u0986\u0997\u09CD\u09B0\u09B9\u09C7\u09B0 \u09AA\u09A5',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u0986\u099C \u0995\u09C0 \u0986\u09AC\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09AC\u09C7\u09A8?',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u098F\u0995\u099F\u09BF \u09AC\u09BF\u09B7\u09AF\u09BC \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8, \u09B6\u09C1\u09B0\u09C1 \u09B9\u09CB\u0995 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09A1\u09BC\u09BE\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#library',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09C7\u0996\u09C1\u09A8 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('div', {
                                        className: 'category-grid',
                                        children: [
                                            [
                                                'habits',
                                                '\u09B8\u09CD\u09AC\u0989\u09A8\u09CD\u09A8\u09AF\u09BC\u09A8',
                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \xB7 \u09B2\u0995\u09CD\u09B7\u09CD\u09AF \xB7 \u09AA\u09CD\u09B0\u09C7\u09B0\u09A3\u09BE',
                                                'sparkles',
                                                '#edf1db',
                                                '#82954b',
                                            ],
                                            [
                                                'finance',
                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                '\u099F\u09BE\u0995\u09BE \xB7 \u0995\u09BE\u099C \xB7 \u09AC\u09CD\u09AF\u09AC\u09B8\u09BE',
                                                'wallet',
                                                '#f3ead5',
                                                '#a37b34',
                                            ],
                                            [
                                                'mindset',
                                                '\u09AE\u09A8 \u0993 \u09AE\u09A8\u09A8',
                                                '\u09AE\u09A8\u09CB\u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \xB7 \u09AD\u09BE\u09AC\u09A8\u09BE',
                                                'brain',
                                                '#e7e5f1',
                                                '#736d9a',
                                            ],
                                            [
                                                'islam',
                                                '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                '\u09B8\u09BF\u09B0\u09BE\u09A4 \xB7 \u0995\u09C1\u09B0\u0986\u09A8 \xB7 \u09B9\u09BE\u09A6\u09BF\u09B8',
                                                'moon',
                                                '#e1eee5',
                                                '#4d8060',
                                            ],
                                            [
                                                'literature',
                                                '\u09B8\u09BE\u09B9\u09BF\u09A4\u09CD\u09AF',
                                                '\u0989\u09AA\u09A8\u09CD\u09AF\u09BE\u09B8 \xB7 \u0997\u09B2\u09CD\u09AA \xB7 \u0995\u09AC\u09BF\u09A4\u09BE',
                                                'book-open',
                                                '#f4e4da',
                                                '#b66c50',
                                            ],
                                            [
                                                'work',
                                                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997 \xB7 \u09A8\u09C7\u09A4\u09C3\u09A4\u09CD\u09AC \xB7 \u09B6\u09C7\u0996\u09BE',
                                                'briefcase',
                                                '#dfe9ed',
                                                '#567990',
                                            ],
                                        ].map(([y, N, C, R, vl, Ot]) =>
                                            (0, c.jsxs)(
                                                'button',
                                                {
                                                    className: 'category-card',
                                                    type: 'button',
                                                    'data-filter-jump': y,
                                                    onClick: () => Nn(y),
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'category-arrow',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'arrow-up-right',
                                                            }),
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'category-icon',
                                                            style: {
                                                                '--cat-bg': vl,
                                                                '--cat-color':
                                                                    Ot,
                                                            },
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: R,
                                                            }),
                                                        }),
                                                        (0, c.jsx)('strong', {
                                                            children: N,
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: C,
                                                        }),
                                                    ],
                                                },
                                                y,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'section library-section',
                            id: 'library',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u09AA\u09BE\u09A4\u09BE \u0989\u09B2\u09CD\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u09AA\u09BE\u09A0\u0995\u09A6\u09C7\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09AC\u0987',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u09AC\u09C7\u099B\u09C7 \u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09AC\u0987, \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u09AC\u09A8\u09BE, \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09B0\u09C7\u09B0 \u09AA\u09BE\u09A0 \u098F\u0996\u09BE\u09A8\u09C7\u0987\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#open-library',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09AC\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'library-tools',
                                        children: [
                                            (0, c.jsx)('div', {
                                                className: 'filter-tabs',
                                                role: 'group',
                                                'aria-label':
                                                    '\u09AC\u09BF\u09B7\u09AF\u09BC \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AC\u0987 \u099B\u09BE\u0981\u0995\u09C1\u09A8',
                                                children: Ab.map(([y, N]) =>
                                                    (0, c.jsx)(
                                                        'button',
                                                        {
                                                            className: `filter-tab${i === y ? ' is-active' : ''}`,
                                                            'data-filter': y,
                                                            type: 'button',
                                                            'aria-pressed':
                                                                i === y,
                                                            onClick: () => f(y),
                                                            children:
                                                                y === 'saved'
                                                                    ? (0,
                                                                      c.jsxs)(
                                                                          c.Fragment,
                                                                          {
                                                                              children:
                                                                                  [
                                                                                      (0,
                                                                                      c.jsx)(
                                                                                          _,
                                                                                          {
                                                                                              name: 'heart',
                                                                                              style: {
                                                                                                  width: '13px',
                                                                                                  height: '13px',
                                                                                                  display:
                                                                                                      'inline-block',
                                                                                                  verticalAlign:
                                                                                                      '-2px',
                                                                                              },
                                                                                          },
                                                                                      ),
                                                                                      ' \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE ',
                                                                                      (0,
                                                                                      c.jsx)(
                                                                                          'span',
                                                                                          {
                                                                                              className:
                                                                                                  'tab-count',
                                                                                              id: 'savedTabCount',
                                                                                              children:
                                                                                                  ht(
                                                                                                      a.size,
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      )
                                                                    : N,
                                                        },
                                                        y,
                                                    ),
                                                ),
                                            }),
                                            (0, c.jsxs)('label', {
                                                className: 'catalog-search',
                                                children: [
                                                    (0, c.jsx)(_, {
                                                        name: 'search',
                                                    }),
                                                    (0, c.jsx)('input', {
                                                        id: 'catalogSearch',
                                                        type: 'search',
                                                        placeholder:
                                                            '\u09AC\u0987 \u09AC\u09BE \u09B2\u09C7\u0996\u0995 \u0996\u09C1\u0981\u099C\u09C1\u09A8\u2026',
                                                        'aria-label':
                                                            '\u09AC\u0987 \u09AC\u09BE \u09B2\u09C7\u0996\u0995 \u0996\u09C1\u0981\u099C\u09C1\u09A8',
                                                        value: o,
                                                        onChange: (y) =>
                                                            m(y.target.value),
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('p', {
                                        className: 'catalog-count',
                                        id: 'catalogCount',
                                        'aria-live': 'polite',
                                        children: By,
                                    }),
                                    (0, c.jsx)('div', {
                                        className:
                                            'book-grid grid grid-cols-3 gap-[19px] max-[860px]:gap-[14px] max-[680px]:grid-cols-2 max-[680px]:gap-[11px]',
                                        id: 'bookGrid',
                                        children: Tn.map((y) =>
                                            (0, c.jsx)(
                                                Cb,
                                                {
                                                    book: y,
                                                    saved: a.has(y.id),
                                                    onOpenDetail: (N) =>
                                                        ye(N, 'detail'),
                                                    onReader: (N) =>
                                                        ye(N, 'reader'),
                                                    onSave: Xs,
                                                },
                                                y.id,
                                            ),
                                        ),
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'no-results',
                                        id: 'noResults',
                                        hidden: Tn.length > 0,
                                        children: [
                                            (0, c.jsx)(_, { name: 'search' }),
                                            (0, c.jsx)('strong', {
                                                children: Ls[0],
                                            }),
                                            (0, c.jsx)('p', {
                                                children: Ls[1],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'section islamic-section',
                            id: 'islamic',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'islamic-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'islamic-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u09AC\u09BF\u09B6\u09C7\u09B7 \u09B8\u0982\u0997\u09CD\u09B0\u09B9 \xB7 \u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u099C\u09C0\u09AC\u09A8\u0995\u09C7 \u099C\u09BE\u09A8\u09C1\u09A8, \u099C\u09CD\u099E\u09BE\u09A8\u0995\u09C7 \u0986\u09AA\u09A8 \u0995\u09B0\u09C7 \u09A8\u09BF\u09A8\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8 \u0993 \u0990\u09A4\u09BF\u09B9\u09CD\u09AF\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AC\u0987, \u09AC\u09BF\u09B6\u09CD\u09AC\u0995\u09CB\u09B7 \u098F\u09AC\u0982 \u09AC\u09BF\u09B7\u09AF\u09BC\u09AD\u09BF\u09A4\u09CD\u09A4\u09BF\u0995 \u09AA\u09BE\u09A0, \u09B8\u09B9\u099C\u09C7 \u0996\u09C1\u0981\u099C\u09C1\u09A8, \u09AE\u09A8 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AA\u09A1\u09BC\u09C1\u09A8, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7 \u09B6\u09BF\u0996\u09C1\u09A8\u0964',
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className:
                                                        'islamic-actions',
                                                    children: [
                                                        (0, c.jsxs)('button', {
                                                            className:
                                                                'button button-gold',
                                                            type: 'button',
                                                            'data-filter-jump':
                                                                'islam',
                                                            onClick: () =>
                                                                Nn('islam'),
                                                            children: [
                                                                '\u09B8\u0982\u0997\u09CD\u09B0\u09B9\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8 ',
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        }),
                                                        (0, c.jsx)('a', {
                                                            href: '#journal',
                                                            className:
                                                                'button button-outline',
                                                            children:
                                                                '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2 \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'islamic-note',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'check',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AC\u09BF\u09B7\u09AF\u09BC\u09AD\u09BF\u09A4\u09CD\u09A4\u09BF\u0995 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \xB7 \u09A8\u09A4\u09C1\u09A8 \u09AA\u09BE\u09A0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09BF\u09A4 \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AF\u09BC',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'islamic-visual',
                                            'aria-hidden': 'true',
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className: 'islamic-orbit',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'islamic-medallion',
                                                    children: '\u06DE',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'knowledge-stack',
                                                    children: [
                                                        [
                                                            'book-open',
                                                            '\u0995\u09C1\u09B0\u0986\u09A8 \u0993 \u09A4\u09BE\u09AB\u09B8\u09BF\u09B0',
                                                            '\u0986\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u0985\u09B0\u09CD\u09A5 \u0993 \u09AA\u09CD\u09B0\u09C7\u0995\u09CD\u09B7\u09BE\u09AA\u099F',
                                                        ],
                                                        [
                                                            'compass',
                                                            '\u09B8\u09BF\u09B0\u09BE\u09A4 \u0993 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8',
                                                            '\u099C\u09C0\u09AC\u09A8 \u09A5\u09C7\u0995\u09C7 \u0986\u09B2\u09CB \u09A8\u09C7\u0993\u09AF\u09BC\u09BE',
                                                        ],
                                                        [
                                                            'award',
                                                            '\u09B9\u09BE\u09A6\u09BF\u09B8 \u0993 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0',
                                                            '\u099C\u09CD\u099E\u09BE\u09A8, \u0986\u09A6\u09AC \u0993 \u0986\u09AE\u09B2',
                                                        ],
                                                    ].map(([y, N, C]) =>
                                                        (0, c.jsxs)(
                                                            'div',
                                                            {
                                                                className:
                                                                    'knowledge-tile',
                                                                children: [
                                                                    (0, c.jsx)(
                                                                        'span',
                                                                        {
                                                                            className:
                                                                                'knowledge-icon',
                                                                            children:
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: y,
                                                                                    },
                                                                                ),
                                                                        },
                                                                    ),
                                                                    (0, c.jsxs)(
                                                                        'span',
                                                                        {
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'strong',
                                                                                        {
                                                                                            children:
                                                                                                N,
                                                                                        },
                                                                                    ),
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'small',
                                                                                        {
                                                                                            children:
                                                                                                C,
                                                                                        },
                                                                                    ),
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        _,
                                                                        {
                                                                            name: 'chevron-right',
                                                                            className:
                                                                                'icon-arrow',
                                                                        },
                                                                    ),
                                                                ],
                                                            },
                                                            N,
                                                        ),
                                                    ),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'membership-section',
                            id: 'open-library',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'membership-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'membership-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u09B8\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u09A6\u09B0\u099C\u09BE \u09B8\u09AC\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0996\u09CB\u09B2\u09BE\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u098F\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB \u09AE\u09C2\u09B2\u09CD\u09AF, \u0995\u09BE\u09B0\u09CD\u099F \u09AC\u09BE \u09B8\u09A6\u09B8\u09CD\u09AF\u09A4\u09BE \u09A8\u09C7\u0987\u0964 \u09AC\u0987, \u09B8\u09BE\u09B0\u09BE\u0982\u09B6 \u0993 \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09AA\u09BE\u09A0 \u09B8\u09AC\u09BE\u0987 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09A1\u09BC\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8, \u09A8\u09BF\u099C\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7\u0964',
                                                }),
                                                (0, c.jsxs)('ul', {
                                                    className: 'benefit-list',
                                                    children: [
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AC\u09BE\u099B\u09BE\u0987 \u0995\u09B0\u09BE \u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09B8\u09BE\u0987\u09A8-\u0986\u09AA \u099B\u09BE\u09A1\u09BC\u09BE\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8, \u09B6\u09C1\u09A8\u09C1\u09A8, \u09B6\u09BF\u0996\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09A8\u09BF\u099C\u09C7\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C1\u09A8',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('span', {
                                                    className:
                                                        'membership-illustration',
                                                    'aria-hidden': 'true',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'membership-plan',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-header',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0986\u099C\u0995\u09C7\u09B0 \u099B\u09CB\u099F \u09AA\u09BE\u09A0',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'plan-saving',
                                                            children:
                                                                '\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-price-row',
                                                    children: [
                                                        (0, c.jsx)('strong', {
                                                            className:
                                                                'plan-price',
                                                            children:
                                                                '\u09E7\u09E6',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'plan-period',
                                                            children:
                                                                '\u09AE\u09BF\u09A8\u09BF\u099F \u09A8\u09BF\u099C\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className: 'plan-note',
                                                    children:
                                                        '\u098F\u0995\u099F\u09BF \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE, \u098F\u0995 \u0995\u09BE\u09AA \u099A\u09BE\u09AF\u09BC\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC\u09C7\u0964',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'plan-rule',
                                                }),
                                                (0, c.jsxs)('ul', {
                                                    className: 'plan-features',
                                                    children: [
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u09AC\u0987 \u098F\u0996\u09A8\u0987 \u0996\u09C1\u09B2\u09C1\u09A8',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u09A1\u09BC\u09C1\u09A8 \u09AC\u09BE \u09B6\u09C1\u09A8\u09C1\u09A8, \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE',
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('li', {
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'check',
                                                                }),
                                                                '\u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u09AC\u0987 \u09A8\u09BF\u099C\u09C7\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8',
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('button', {
                                                    className:
                                                        'button button-green plan-join',
                                                    id: 'openLibraryButton',
                                                    type: 'button',
                                                    onClick: () => Nn('all'),
                                                    children: [
                                                        '\u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF \u0996\u09C1\u09B2\u09C1\u09A8 ',
                                                        (0, c.jsx)(_, {
                                                            name: 'arrow-right',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'plan-footnote',
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'check',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u0995\u09CB\u09A8\u09CB \u0985\u09CD\u09AF\u09BE\u0995\u09BE\u0989\u09A8\u09CD\u099F \u09AC\u09BE \u09AA\u09C7\u09AE\u09C7\u09A8\u09CD\u099F\u09C7\u09B0 \u09AA\u09CD\u09B0\u09AF\u09BC\u09CB\u099C\u09A8 \u09A8\u09C7\u0987',
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'section journal-section',
                            id: 'journal',
                            children: (0, c.jsxs)('div', {
                                className: 'container',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'section-heading',
                                        children: [
                                            (0, c.jsxs)('div', {
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u09B6\u09C7\u0996\u09BE\u09B0 \u099B\u09CB\u099F \u099C\u09BE\u09A8\u09BE\u09B2\u09BE',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        className:
                                                            'section-title',
                                                        children:
                                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-subtitle',
                                                        children:
                                                            '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7\u0993 \u09A5\u09BE\u0995\u09C1\u0995 \u0995\u09CC\u09A4\u09C2\u09B9\u09B2\u09C7\u09B0 \u0995\u09BF\u099B\u09C1 \u09AE\u09C1\u09B9\u09C2\u09B0\u09CD\u09A4\u0964',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('a', {
                                                href: '#newsletter',
                                                className: 'text-link',
                                                children: [
                                                    '\u09B8\u09AC \u09B2\u09C7\u0996\u09BE \u09A6\u09C7\u0996\u09A4\u09C7 \u099A\u09BE\u09A8? ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('div', {
                                        className: 'journal-grid',
                                        children: [
                                            [
                                                'journal-art-1',
                                                '\u099B\u09CB\u099F \u0985\u09AD\u09CD\u09AF\u09BE\u09B8\u09C7 \u09AC\u09A1\u09BC \u09AC\u09A6\u09B2',
                                                '\u0985\u09AD\u09CD\u09AF\u09BE\u09B8 \u0993 \u09AE\u09A8\u09A8',
                                                '\u09EB \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'habits',
                                            ],
                                            [
                                                'journal-art-2',
                                                '\u0985\u09B0\u09CD\u09A5\u09C7\u09B0 \u099A\u09C7\u09AF\u09BC\u09C7 \u099C\u09B0\u09C1\u09B0\u09BF \u0986\u099A\u09B0\u09A3',
                                                '\u0985\u09B0\u09CD\u09A5 \u0993 \u099C\u09C0\u09AC\u09A8',
                                                '\u09EC \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'money',
                                            ],
                                            [
                                                'journal-art-3',
                                                '\u09AE\u09A8\u09CB\u09AF\u09CB\u0997\u0987 \u09A8\u09A4\u09C1\u09A8 \u09B8\u09AE\u09CD\u09AA\u09A6',
                                                '\u0995\u09BE\u099C \u0993 \u09A6\u0995\u09CD\u09B7\u09A4\u09BE',
                                                '\u09EA \u09AE\u09BF\u09A8\u09BF\u099F',
                                                'focus',
                                            ],
                                        ].map(([y, N, C, R, vl]) => {
                                            let Ot = t[vl] || {};
                                            return (0, c.jsxs)(
                                                'article',
                                                {
                                                    className: 'journal-card',
                                                    children: [
                                                        (0, c.jsx)('div', {
                                                            className: `journal-art ${y}`,
                                                            children: (0,
                                                            c.jsx)('span', {
                                                                className:
                                                                    'journal-art-copy',
                                                                children: N,
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'journal-body',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'div',
                                                                    {
                                                                        className:
                                                                            'journal-meta',
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        children:
                                                                                            C,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        children:
                                                                                            R,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'h3',
                                                                    {
                                                                        children:
                                                                            Ot.title,
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'p',
                                                                    {
                                                                        children:
                                                                            Ot.lead,
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className:
                                                                            'journal-read',
                                                                        type: 'button',
                                                                        'data-open-article':
                                                                            vl,
                                                                        onClick:
                                                                            () =>
                                                                                O(
                                                                                    vl,
                                                                                ),
                                                                        children:
                                                                            [
                                                                                '\u09B2\u09C7\u0996\u09BE\u099F\u09BF \u09AA\u09A1\u09BC\u09C1\u09A8 ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'arrow-right',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                },
                                                vl,
                                            );
                                        }),
                                    }),
                                ],
                            }),
                        }),
                        (0, c.jsx)('section', {
                            className: 'newsletter-section',
                            id: 'newsletter',
                            children: (0, c.jsx)('div', {
                                className: 'container',
                                children: (0, c.jsxs)('div', {
                                    className: 'newsletter-panel',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'newsletter-copy',
                                            children: [
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'section-eyebrow',
                                                    children:
                                                        '\u099A\u09BF\u09A0\u09BF \u0986\u09B8\u09C1\u0995 \u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0',
                                                }),
                                                (0, c.jsx)('h2', {
                                                    children:
                                                        '\u09AD\u09BE\u09B2\u09CB \u09AA\u09A1\u09BC\u09BE\u09B0 \u0996\u09AC\u09B0, \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF \u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7\u0964',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u09A8\u09A4\u09C1\u09A8 \u09AC\u0987, \u09A8\u09BF\u09B0\u09CD\u09AC\u09BE\u099A\u09BF\u09A4 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6 \u0986\u09B0 \u09AA\u09A1\u09BC\u09BE\u09B0 \u0985\u09A8\u09C1\u09AA\u09CD\u09B0\u09C7\u09B0\u09A3\u09BE, \u09AE\u09BE\u09B8\u09C7 \u09A6\u09C1-\u098F\u0995\u099F\u09BF \u099A\u09BF\u09A0\u09BF\u0964',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'newsletter-form-wrap',
                                            children: [
                                                (0, c.jsxs)('form', {
                                                    className:
                                                        'newsletter-form',
                                                    id: 'newsletterForm',
                                                    onSubmit: (y) => {
                                                        (y.preventDefault(),
                                                            y.target.reset(),
                                                            Ry(
                                                                '\u09A7\u09A8\u09CD\u09AF\u09AC\u09BE\u09A6! \u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09A8\u09AC\u0995\u09CD\u09B8\u09C7 \u09AA\u09B0\u09C7\u09B0 \u09AA\u09BE\u09A0\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF \u09AA\u09CC\u0981\u099B\u09BE\u09AC\u09C7\u0964',
                                                            ),
                                                            Lt(
                                                                '\u0986\u09AA\u09A8\u09BF \u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09AF\u09C1\u0995\u09CD\u09A4 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7\u09A8\u0964',
                                                            ));
                                                    },
                                                    children: [
                                                        (0, c.jsx)('input', {
                                                            type: 'email',
                                                            required: !0,
                                                            placeholder:
                                                                '\u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                            'aria-label':
                                                                '\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            type: 'submit',
                                                            children:
                                                                '\u09B8\u09BE\u09AC\u09B8\u09CD\u0995\u09CD\u09B0\u09BE\u0987\u09AC',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className:
                                                        'newsletter-note',
                                                    id: 'newsletterNote',
                                                    children: Uy,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                        }),
                    ],
                }),
                (0, c.jsx)('footer', {
                    className: 'site-footer',
                    children: (0, c.jsxs)('div', {
                        className: 'container',
                        children: [
                            (0, c.jsxs)('div', {
                                className: 'footer-top',
                                children: [
                                    (0, c.jsxs)('div', {
                                        className: 'footer-brand',
                                        children: [
                                            (0, c.jsxs)('a', {
                                                className: 'brand',
                                                href: '#top',
                                                children: [
                                                    (0, c.jsx)('span', {
                                                        className: 'brand-mark',
                                                        children: (0, c.jsx)(
                                                            Ty,
                                                            {},
                                                        ),
                                                    }),
                                                    (0, c.jsxs)('span', {
                                                        children: [
                                                            (0, c.jsx)('span', {
                                                                className:
                                                                    'brand-name',
                                                                children:
                                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                                            }),
                                                            (0, c.jsx)('span', {
                                                                className:
                                                                    'brand-caption',
                                                                children:
                                                                    'READ \xB7 GROW \xB7 SHARE',
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsx)('p', {
                                                className: 'footer-description',
                                                children:
                                                    '\u09AA\u09A1\u09BC\u09BE \u0993 \u099C\u09BE\u09A8\u09BE\u09B0 \u0986\u09A8\u09A8\u09CD\u09A6\u0995\u09C7 \u09B8\u09AC\u09BE\u09B0 \u0995\u09BE\u099B\u09C7 \u09AA\u09CC\u0981\u099B\u09C7 \u09A6\u09BF\u09A4\u09C7, \u09AC\u0987, \u09AD\u09BE\u09AC\u09A8\u09BE \u0986\u09B0 \u099C\u09CD\u099E\u09BE\u09A8\u09C7\u09B0 \u098F\u0995 \u0996\u09CB\u09B2\u09BE \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964',
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u09AA\u09A1\u09BC\u09C1\u09A8',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#library',
                                                        children:
                                                            '\u09B8\u09AC \u09AC\u0987',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#explore',
                                                        children:
                                                            '\u09AC\u09BF\u09B7\u09AF\u09BC\u09B8\u09AE\u09C2\u09B9',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#islamic',
                                                        children:
                                                            '\u0987\u09B8\u09B2\u09BE\u09AE\u09BF \u099C\u09CD\u099E\u09BE\u09A8',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#journal',
                                                        children:
                                                            '\u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#open-library',
                                                        children:
                                                            '\u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09B2\u09BE\u0987\u09AC\u09CD\u09B0\u09C7\u09B0\u09BF',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#newsletter',
                                                        children:
                                                            '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u099A\u09BF\u09A0\u09BF',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsxs)('div', {
                                        className: 'footer-col',
                                        children: [
                                            (0, c.jsx)('h3', {
                                                children:
                                                    '\u09B8\u09B9\u09BE\u09AF\u09BC\u09A4\u09BE',
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'footer-links',
                                                children: [
                                                    (0, c.jsx)('a', {
                                                        href: '#library',
                                                        children:
                                                            '\u09AA\u09A1\u09BC\u09BE \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AA\u09BE\u09A0\u09C7\u09B0 \u09A8\u09BF\u09B0\u09CD\u09A6\u09C7\u09B6\u09BF\u0995\u09BE',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u0997\u09CB\u09AA\u09A8\u09C0\u09AF\u09BC\u09A4\u09BE',
                                                    }),
                                                    (0, c.jsx)('a', {
                                                        href: '#top',
                                                        children:
                                                            '\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className:
                                    'footer-bottom flex items-center justify-between gap-[18px] pt-[17px] border-t border-[rgba(255,255,255,.12)] text-[rgba(242,241,228,.48)] text-[11px] max-[680px]:items-start max-[680px]:flex-col max-[680px]:gap-[9px]',
                                children: [
                                    (0, c.jsx)('span', {
                                        children:
                                            '\xA9 \u09E8\u09E6\u09E8\u09EC \u099C\u09CD\u099E\u09BE\u09A8\u09AA\u09BE\u09A0\u0964 \u09AA\u09A1\u09BC\u09BE \u09B9\u09CB\u0995 \u0986\u09A8\u09A8\u09CD\u09A6\u09C7\u09B0\u0964',
                                    }),
                                    (0, c.jsx)('a', {
                                        href: 'admin.html',
                                        style: {
                                            color: 'inherit',
                                            marginInlineStart: '14px',
                                        },
                                        children:
                                            '\u0985\u09CD\u09AF\u09BE\u09A1\u09AE\u09BF\u09A8',
                                    }),
                                    (0, c.jsxs)('span', {
                                        className:
                                            'footer-bottom-links flex gap-[18px]',
                                        children: [
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u0997\u09CB\u09AA\u09A8\u09C0\u09AF\u09BC\u09A4\u09BE',
                                            }),
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u09B6\u09B0\u09CD\u09A4\u09BE\u09AC\u09B2\u09BF',
                                            }),
                                            (0, c.jsx)('a', {
                                                href: '#top',
                                                children:
                                                    '\u09AC\u09BE\u0982\u09B2\u09BE \xB7 \u09AC\u09BE\u0982\u09B2\u09BE\u09A6\u09C7\u09B6',
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'bookModal',
                    hidden: !d,
                    onClick: (y) => {
                        y.target === y.currentTarget && nt();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'bookModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: nt,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsxs)('div', {
                                id: 'bookModalContent',
                                children: [
                                    X &&
                                        d.mode === 'reader' &&
                                        (0, c.jsxs)('div', {
                                            className: 'reader-view',
                                            children: [
                                                (0, c.jsxs)('div', {
                                                    className: 'reader-topline',
                                                    children: [
                                                        (0, c.jsxs)('span', {
                                                            className:
                                                                'reader-label',
                                                            children: [
                                                                '\u0986\u099C\u0995\u09C7\u09B0 \u09AA\u09BE\u09A0 \xB7 ',
                                                                X.format,
                                                            ],
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children: X.minutes,
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsx)('h2', {
                                                    id: 'bookModalTitle',
                                                    children: (0, c.jsx)(bc, {
                                                        text: X.title,
                                                    }),
                                                }),
                                                (0, c.jsxs)('p', {
                                                    className: 'reader-byline',
                                                    children: [
                                                        X.author,
                                                        ' \xB7 ',
                                                        X.english,
                                                    ],
                                                }),
                                                (0, c.jsx)('p', {
                                                    className: 'reader-lead',
                                                    children: X.excerpt,
                                                }),
                                                (0, c.jsx)('p', {
                                                    children: X.summary,
                                                }),
                                                (0, c.jsx)('div', {
                                                    className: 'reader-quote',
                                                    children:
                                                        '\u201C\u099C\u09CD\u099E\u09BE\u09A8 \u09A4\u0996\u09A8\u0987 \u0995\u09BE\u099C\u09C7 \u0986\u09B8\u09C7, \u09AF\u0996\u09A8 \u09AA\u09A1\u09BC\u09BE \u09AD\u09BE\u09AC\u09A8\u09BE\u09AF\u09BC, \u0986\u09B0 \u09AD\u09BE\u09AC\u09A8\u09BE \u099B\u09CB\u099F\u09CD\u099F \u0995\u09BE\u099C\u09C7 \u09B0\u09C2\u09AA \u09A8\u09C7\u09AF\u09BC\u0964\u201D',
                                                }),
                                                (0, c.jsx)('p', {
                                                    children:
                                                        '\u0986\u099C\u0995\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0995\u099F\u09BF \u099B\u09CB\u099F \u0985\u09A8\u09C1\u09B6\u09C0\u09B2\u09A8: \u098F\u0987 \u09AA\u09BE\u09A0 \u09A5\u09C7\u0995\u09C7 \u09AF\u09C7 \u098F\u0995\u099F\u09BF \u09AD\u09BE\u09AC\u09A8\u09BE \u0986\u09AA\u09A8\u09BE\u09B0 \u0995\u09BE\u099C\u09C7 \u09B2\u09BE\u0997\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09B8\u09C7\u099F\u09BF \u09A8\u09BF\u099C\u09C7\u09B0 \u09AD\u09BE\u09B7\u09BE\u09AF\u09BC \u09B2\u09BF\u0996\u09C7 \u09B0\u09BE\u0996\u09C1\u09A8\u0964 \u09A4\u09BE\u09B0\u09AA\u09B0 \u0986\u0997\u09BE\u09AE\u09C0\u0995\u09BE\u09B2 \u09B8\u09C7\u0987 \u09AD\u09BE\u09AC\u09A8\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7 \u0986\u09AC\u09BE\u09B0 \u09AB\u09BF\u09B0\u09C7 \u0986\u09B8\u09C1\u09A8\u0964',
                                                }),
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'reader-progress',
                                                    children: (0, c.jsx)(
                                                        'span',
                                                        {},
                                                    ),
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'reader-foot',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7 \u09AA\u09BE\u09A0',
                                                        }),
                                                        (0, c.jsx)('span', {
                                                            children:
                                                                '\u09E7\u09EB% \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8',
                                                        }),
                                                    ],
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'modal-actions',
                                                    children: [
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'button button-quiet',
                                                            type: 'button',
                                                            'data-back-book':
                                                                X.id,
                                                            onClick: () =>
                                                                ye(
                                                                    X.id,
                                                                    'detail',
                                                                ),
                                                            children:
                                                                '\u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AA\u09B0\u09BF\u099A\u09BF\u09A4\u09BF\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                                        }),
                                                        (0, c.jsxs)('button', {
                                                            className: `button button-quiet reader-audio${xs === X.id ? ' is-playing' : ''}`,
                                                            type: 'button',
                                                            'data-speak-book':
                                                                X.id,
                                                            onClick: () =>
                                                                Hy(X.id),
                                                            children: [
                                                                (0, c.jsx)(_, {
                                                                    name: 'headphones',
                                                                }),
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        'data-speak-text':
                                                                            !0,
                                                                        children:
                                                                            xs ===
                                                                            X.id
                                                                                ? '\u09B6\u09CB\u09A8\u09BE \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8'
                                                                                : '\u09AA\u09BE\u09A0 \u09B6\u09C1\u09A8\u09C1\u09A8',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    X &&
                                        d.mode === 'detail' &&
                                        (0, c.jsxs)('div', {
                                            className: 'modal-book-layout',
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'modal-cover-stage',
                                                    children: (0, c.jsx)(Oy, {
                                                        book: X,
                                                    }),
                                                }),
                                                (0, c.jsxs)('div', {
                                                    className: 'modal-copy',
                                                    children: [
                                                        (0, c.jsxs)('p', {
                                                            className:
                                                                'section-eyebrow',
                                                            children: [
                                                                X.categoryLabel,
                                                                ' \xB7 ',
                                                                X.format,
                                                            ],
                                                        }),
                                                        (0, c.jsx)('h2', {
                                                            id: 'bookModalTitle',
                                                            children: (0,
                                                            c.jsx)(bc, {
                                                                text: X.title,
                                                            }),
                                                        }),
                                                        (0, c.jsxs)('p', {
                                                            className:
                                                                'modal-author',
                                                            children: [
                                                                X.author,
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        'aria-hidden':
                                                                            'true',
                                                                        children:
                                                                            '\xB7',
                                                                    },
                                                                ),
                                                                ' ',
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        style: {
                                                                            fontFamily:
                                                                                'var(--latin)',
                                                                        },
                                                                        children:
                                                                            X.english,
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsx)('p', {
                                                            children: X.summary,
                                                        }),
                                                        X.intro &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'modal-intro',
                                                                children: [
                                                                    (0, c.jsx)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'modal-intro-label',
                                                                            children:
                                                                                '\u09AD\u09C2\u09AE\u09BF\u0995\u09BE',
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'modal-intro-text',
                                                                            children:
                                                                                X.intro,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'modal-facts',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'clock',
                                                                                        style: {
                                                                                            display:
                                                                                                'inline',
                                                                                            width: '12px',
                                                                                            height: '12px',
                                                                                            verticalAlign:
                                                                                                '-2px',
                                                                                        },
                                                                                    },
                                                                                ),
                                                                                ' ',
                                                                                X.minutes,
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                '\u09AA\u09BE\u09A0\u0995\u09C7\u09B0 \u09B0\u09C7\u099F\u09BF\u0982 ',
                                                                                X.rating,
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            '\u09AC\u09BF\u09A8\u09BE\u09AE\u09C2\u09B2\u09CD\u09AF\u09C7',
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, c.jsxs)('div', {
                                                            className:
                                                                'modal-actions',
                                                            children: [
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className:
                                                                            'button button-green',
                                                                        type: 'button',
                                                                        'data-reader-book':
                                                                            X.id,
                                                                        onClick:
                                                                            () =>
                                                                                ye(
                                                                                    X.id,
                                                                                    'reader',
                                                                                ),
                                                                        children:
                                                                            [
                                                                                '\u098F\u0996\u09A8\u0987 \u09AA\u09A1\u09BC\u09C1\u09A8 ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'arrow-right',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'button',
                                                                    {
                                                                        className: `button button-quiet${a.has(X.id) ? ' is-saved' : ''}`,
                                                                        type: 'button',
                                                                        'data-save':
                                                                            X.id,
                                                                        'aria-pressed':
                                                                            a.has(
                                                                                X.id,
                                                                            ),
                                                                        onClick:
                                                                            () =>
                                                                                Xs(
                                                                                    X.id,
                                                                                ),
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    _,
                                                                                    {
                                                                                        name: 'heart',
                                                                                    },
                                                                                ),
                                                                                ' ',
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'span',
                                                                                    {
                                                                                        'data-save-text':
                                                                                            !0,
                                                                                        children:
                                                                                            a.has(
                                                                                                X.id,
                                                                                            )
                                                                                                ? '\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7'
                                                                                                : '\u09AA\u09A1\u09BC\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8',
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                            ],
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
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'accountModal',
                    hidden: !U,
                    onClick: (y) => {
                        y.target === y.currentTarget && nt();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell modal-narrow',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'accountModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: nt,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsxs)('div', {
                                className: 'form-modal',
                                children: [
                                    (0, c.jsx)('span', {
                                        className: 'form-icon',
                                        children: (0, c.jsx)(_, {
                                            name: 'user',
                                        }),
                                    }),
                                    (0, c.jsx)('h2', {
                                        id: 'accountModalTitle',
                                        children:
                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09A0-\u099C\u0997\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('p', {
                                        children:
                                            '\u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C7 \u0986\u09AA\u09A8\u09BE\u09B0 \u09AC\u09C1\u0995\u09B6\u09C7\u09B2\u09AB \u0993 \u09AA\u09A1\u09BC\u09BE\u09B0 \u0985\u0997\u09CD\u09B0\u0997\u09A4\u09BF \u098F\u0995 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09AF\u09BC \u09B0\u09BE\u0996\u09C1\u09A8\u0964',
                                    }),
                                    (0, c.jsxs)('form', {
                                        className: 'modal-form',
                                        id: 'loginForm',
                                        onSubmit: (y) => {
                                            (y.preventDefault(),
                                                nt(),
                                                y.target.reset(),
                                                Lt(
                                                    '\u09A1\u09C7\u09AE\u09CB \u09B2\u0997\u0987\u09A8: \u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09A0-\u099C\u0997\u09A4\u09C7 \u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE!',
                                                ));
                                        },
                                        children: [
                                            (0, c.jsxs)('label', {
                                                children: [
                                                    '\u0987\u09AE\u09C7\u0987\u09B2 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE',
                                                    (0, c.jsx)('input', {
                                                        type: 'email',
                                                        required: !0,
                                                        placeholder:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u0987\u09AE\u09C7\u0987\u09B2 \u09B2\u09BF\u0996\u09C1\u09A8',
                                                        autoComplete: 'email',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('label', {
                                                children: [
                                                    '\u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1',
                                                    (0, c.jsx)('input', {
                                                        type: 'password',
                                                        required: !0,
                                                        minLength: '4',
                                                        placeholder:
                                                            '\u0986\u09AA\u09A8\u09BE\u09B0 \u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1',
                                                        autoComplete:
                                                            'current-password',
                                                    }),
                                                ],
                                            }),
                                            (0, c.jsxs)('button', {
                                                className:
                                                    'button button-green',
                                                type: 'submit',
                                                children: [
                                                    '\u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C1\u09A8 ',
                                                    (0, c.jsx)(_, {
                                                        name: 'arrow-right',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, c.jsx)('p', {
                                        className: 'form-fineprint',
                                        children:
                                            '\u098F\u099F\u09BF \u098F\u0995\u099F\u09BF \u0987\u09A8\u09CD\u099F\u09BE\u09B0\u200C\u09CD\u09AF\u09BE\u0995\u099F\u09BF\u09AD \u09A1\u09C7\u09AE\u09CB\u0964 \u0986\u09AA\u09A8\u09BE\u09B0 \u09A4\u09A5\u09CD\u09AF \u0995\u09CB\u09A5\u09BE\u0993 \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09AC\u09BE \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u0995\u09B0\u09BE \u09B9\u09AF\u09BC \u09A8\u09BE\u0964',
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'modal-overlay',
                    id: 'articleModal',
                    hidden: !T,
                    onClick: (y) => {
                        y.target === y.currentTarget && nt();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'modal-shell',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-labelledby': 'articleModalTitle',
                        children: [
                            (0, c.jsx)('button', {
                                className: 'modal-close',
                                type: 'button',
                                'data-close-modal': !0,
                                'aria-label':
                                    '\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8',
                                onClick: nt,
                                children: (0, c.jsx)(_, { name: 'x' }),
                            }),
                            (0, c.jsx)('div', {
                                id: 'articleModalContent',
                                children:
                                    T &&
                                    t[T] &&
                                    (0, c.jsxs)(c.Fragment, {
                                        children: [
                                            (0, c.jsx)('div', {
                                                className: 'article-modal-art',
                                                children: (0, c.jsxs)('span', {
                                                    children: [
                                                        t[T].category,
                                                        ' \xB7 \u09AA\u09BE\u09A0-\u099C\u09BE\u09B0\u09CD\u09A8\u09BE\u09B2',
                                                    ],
                                                }),
                                            }),
                                            (0, c.jsxs)('div', {
                                                className: 'article-modal-copy',
                                                children: [
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'section-eyebrow',
                                                        children:
                                                            '\u098F\u0995\u099F\u09C1 \u09A5\u09BE\u09AE\u09C1\u09A8, \u098F\u0995\u099F\u09C1 \u09AD\u09BE\u09AC\u09C1\u09A8',
                                                    }),
                                                    (0, c.jsx)('h2', {
                                                        id: 'articleModalTitle',
                                                        children: t[T].title,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        className:
                                                            'article-lead',
                                                        children: t[T].lead,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        children: t[T].p1,
                                                    }),
                                                    (0, c.jsx)('p', {
                                                        children: t[T].p2,
                                                    }),
                                                    (0, c.jsx)('button', {
                                                        className:
                                                            'button button-quiet',
                                                        type: 'button',
                                                        'data-close-modal': !0,
                                                        onClick: nt,
                                                        children:
                                                            '\u0986\u09B0\u0993 \u09AA\u09A1\u09BC\u09A4\u09C7 \u09AB\u09BF\u09B0\u09C1\u09A8',
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: 'command-overlay',
                    id: 'commandOverlay',
                    hidden: !s,
                    onClick: (y) => {
                        y.target === y.currentTarget && pn();
                    },
                    children: (0, c.jsxs)('div', {
                        className: 'command-panel',
                        role: 'dialog',
                        'aria-modal': 'true',
                        'aria-label':
                            '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                        children: [
                            (0, c.jsxs)('div', {
                                className: 'command-input-row',
                                children: [
                                    (0, c.jsx)(_, { name: 'search' }),
                                    (0, c.jsx)('input', {
                                        id: 'commandInput',
                                        type: 'search',
                                        placeholder:
                                            '\u09AC\u0987, \u09B2\u09C7\u0996\u0995, \u09AC\u09BF\u09B7\u09AF\u09BC \u09AC\u09BE \u09AA\u09BE\u09A4\u09BE \u0996\u09C1\u0981\u099C\u09C1\u09A8\u2026',
                                        'aria-label':
                                            '\u09A6\u09CD\u09B0\u09C1\u09A4 \u0996\u09CB\u0981\u099C',
                                        autoComplete: 'off',
                                        value: b,
                                        autoFocus: !0,
                                        onChange: (y) => {
                                            (E(y.target.value), A(0));
                                        },
                                    }),
                                    (0, c.jsx)('kbd', { children: 'Esc' }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'command-results',
                                id: 'commandResults',
                                children: [
                                    ut.all.length === 0 &&
                                        (0, c.jsxs)('div', {
                                            className: 'command-empty',
                                            children: [
                                                '\u201C',
                                                b,
                                                '\u201D: \u0995\u09BF\u099B\u09C1 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF\u0964 \u0985\u09A8\u09CD\u09AF \u09B6\u09AC\u09CD\u09A6 \u09A6\u09BF\u09AF\u09BC\u09C7 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8\u0964',
                                            ],
                                        }),
                                    ut.matchedBooks.length > 0 &&
                                        (0, c.jsxs)(c.Fragment, {
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'command-group-label',
                                                    children:
                                                        '\u09AC\u0987 \u0993 \u09B8\u09BE\u09B0\u09BE\u0982\u09B6',
                                                }),
                                                ut.matchedBooks.map((y, N) =>
                                                    (0, c.jsxs)(
                                                        'button',
                                                        {
                                                            className: `command-item${N === B ? ' is-active' : ''}`,
                                                            type: 'button',
                                                            'data-command-book':
                                                                y.id,
                                                            onClick: () =>
                                                                Du(N),
                                                            onMouseEnter: () =>
                                                                A(N),
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'command-item-icon',
                                                                        children:
                                                                            (0,
                                                                            c.jsx)(
                                                                                _,
                                                                                {
                                                                                    name: 'book-open',
                                                                                },
                                                                            ),
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'strong',
                                                                                    {
                                                                                        children:
                                                                                            y.label,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'small',
                                                                                    {
                                                                                        children:
                                                                                            y.hint,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        },
                                                        `b-${y.id}`,
                                                    ),
                                                ),
                                            ],
                                        }),
                                    ut.matchedSections.length > 0 &&
                                        (0, c.jsxs)(c.Fragment, {
                                            children: [
                                                (0, c.jsx)('div', {
                                                    className:
                                                        'command-group-label',
                                                    children:
                                                        '\u09AA\u09BE\u09A4\u09BE \u0993 \u09AC\u09BF\u09AD\u09BE\u0997',
                                                }),
                                                ut.matchedSections.map((y, N) =>
                                                    (0, c.jsxs)(
                                                        'button',
                                                        {
                                                            className: `command-item${ut.matchedBooks.length + N === B ? ' is-active' : ''}`,
                                                            type: 'button',
                                                            'data-command-section':
                                                                y.id,
                                                            onClick: () =>
                                                                Du(
                                                                    ut
                                                                        .matchedBooks
                                                                        .length +
                                                                        N,
                                                                ),
                                                            onMouseEnter: () =>
                                                                A(
                                                                    ut
                                                                        .matchedBooks
                                                                        .length +
                                                                        N,
                                                                ),
                                                            children: [
                                                                (0, c.jsx)(
                                                                    'span',
                                                                    {
                                                                        className:
                                                                            'command-item-icon',
                                                                        children:
                                                                            (0,
                                                                            c.jsx)(
                                                                                _,
                                                                                {
                                                                                    name: y.icon.replace(
                                                                                        'i-',
                                                                                        '',
                                                                                    ),
                                                                                },
                                                                            ),
                                                                    },
                                                                ),
                                                                (0, c.jsxs)(
                                                                    'span',
                                                                    {
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'strong',
                                                                                    {
                                                                                        children:
                                                                                            y.label,
                                                                                    },
                                                                                ),
                                                                                (0,
                                                                                c.jsx)(
                                                                                    'small',
                                                                                    {
                                                                                        children:
                                                                                            y.hint,
                                                                                    },
                                                                                ),
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, c.jsx)(_, {
                                                                    name: 'arrow-right',
                                                                }),
                                                            ],
                                                        },
                                                        `s-${y.id}`,
                                                    ),
                                                ),
                                            ],
                                        }),
                                ],
                            }),
                            (0, c.jsxs)('div', {
                                className: 'command-foot',
                                children: [
                                    (0, c.jsx)('span', {
                                        children:
                                            '\u2191 \u2193 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8 \xB7 Enter \u09A6\u09BF\u09AF\u09BC\u09C7 \u0996\u09C1\u09B2\u09C1\u09A8',
                                    }),
                                    (0, c.jsx)('span', {
                                        children: 'Ctrl / \u2318 + K',
                                    }),
                                ],
                            }),
                        ],
                    }),
                }),
                (0, c.jsx)('div', {
                    className: `toast${M ? ' visible' : ''}`,
                    id: 'toast',
                    role: 'status',
                    'aria-live': 'polite',
                    children: M,
                }),
                (0, c.jsxs)('div', {
                    className: 'book-read',
                    id: 'bookReadView',
                    hidden: !gt,
                    children: [
                        (0, c.jsxs)('div', {
                            className: 'book-read-top',
                            children: [
                                (0, c.jsxs)('button', {
                                    className: 'book-read-btn',
                                    type: 'button',
                                    id: 'bookReadClose',
                                    onClick: Cu,
                                    children: [
                                        (0, c.jsx)(_, { name: 'arrow-left' }),
                                        ' \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'book-read-top-title',
                                    children: [
                                        (0, c.jsx)('strong', {
                                            children: (0, c.jsx)(bc, {
                                                text: il
                                                    ? il.title
                                                    : (
                                                          l.find(
                                                              (y) =>
                                                                  y.id === et,
                                                          ) || {}
                                                      ).title || '',
                                            }),
                                        }),
                                        (0, c.jsx)('small', {
                                            children: il
                                                ? `${il.author} \xB7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3`
                                                : `${(l.find((y) => y.id === et) || {}).author || ''} \xB7 \u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3 \u09AC\u09BE\u0982\u09B2\u09BE \u09B8\u09BE\u09B0\u09BE\u0982\u09B6`,
                                        }),
                                    ],
                                }),
                                (0, c.jsxs)('div', {
                                    className: 'read-top-tools',
                                    children: [
                                        (0, c.jsx)('span', {
                                            className: 'read-percent',
                                            id: 'bookReadPercent',
                                            ref: Xa,
                                            children: '\u09E6%',
                                        }),
                                        (0, c.jsxs)('div', {
                                            className: 'font-size-group',
                                            role: 'group',
                                            'aria-label':
                                                '\u09B2\u09C7\u0996\u09BE\u09B0 \u0986\u0995\u09BE\u09B0',
                                            children: [
                                                (0, c.jsx)('button', {
                                                    type: 'button',
                                                    'data-font-step': '-1',
                                                    'aria-label':
                                                        '\u09B2\u09C7\u0996\u09BE \u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        let y = [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ],
                                                            N = y.indexOf(ve);
                                                        N > 0 && qs(y[N - 1]);
                                                    },
                                                    children: '\u2212',
                                                }),
                                                (0, c.jsxs)('span', {
                                                    className:
                                                        'font-size-label',
                                                    children: [
                                                        '\u0986\u0995\u09BE\u09B0 ',
                                                        ht(
                                                            [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ].indexOf(ve) + 1,
                                                        ),
                                                        '/\u09EB',
                                                    ],
                                                }),
                                                (0, c.jsx)('button', {
                                                    type: 'button',
                                                    'data-font-step': '1',
                                                    'aria-label':
                                                        '\u09B2\u09C7\u0996\u09BE \u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        let y = [
                                                                'xs',
                                                                's',
                                                                'm',
                                                                'l',
                                                                'xl',
                                                            ],
                                                            N = y.indexOf(ve);
                                                        N >= 0 &&
                                                            N < y.length - 1 &&
                                                            qs(y[N + 1]);
                                                    },
                                                    children: '+',
                                                }),
                                            ],
                                        }),
                                        (0, c.jsx)(Ob, { ff: _u, setFf: Dy }),
                                        (0, c.jsx)(zy, {
                                            theme: n,
                                            setTheme: u,
                                            bar: !0,
                                        }),
                                        (0, c.jsxs)('button', {
                                            className: 'book-read-btn',
                                            type: 'button',
                                            id: 'bookReadTocBtn',
                                            'aria-pressed': !Sn,
                                            onClick: () => {
                                                if (Sn) {
                                                    (Sc(!1), bn(!0));
                                                    return;
                                                }
                                                window.matchMedia(
                                                    '(max-width: 900px)',
                                                ).matches
                                                    ? bn((y) => !y)
                                                    : Sc(!0);
                                            },
                                            children: [
                                                (0, c.jsx)(_, { name: 'menu' }),
                                                ' \u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0',
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        (0, c.jsx)('div', {
                            className: 'book-read-progress',
                            children: (0, c.jsx)('span', {
                                id: 'bookReadProgress',
                                ref: Qa,
                            }),
                        }),
                        (0, c.jsxs)('div', {
                            className: 'book-read-body',
                            children: [
                                (0, c.jsxs)('aside', {
                                    className: `book-read-toc${Cy ? ' is-open' : ''}${Sn ? ' is-hidden' : ''}`,
                                    id: 'bookReadToc',
                                    children: [
                                        (0, c.jsxs)('div', {
                                            className: 'book-read-toc-head',
                                            children: [
                                                (0, c.jsx)('h3', {
                                                    className:
                                                        'book-read-toc-title',
                                                    children:
                                                        '\u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0',
                                                }),
                                                (0, c.jsxs)('button', {
                                                    className: 'toc-hide-btn',
                                                    type: 'button',
                                                    'aria-label':
                                                        '\u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0 \u09B2\u09C1\u0995\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8',
                                                    onClick: () => {
                                                        (Sc(!0), bn(!1));
                                                    },
                                                    children: [
                                                        (0, c.jsx)(_, {
                                                            name: 'eye-off',
                                                        }),
                                                        ' \u09B2\u09C1\u0995\u09BE\u09A8',
                                                    ],
                                                }),
                                            ],
                                        }),
                                        (0, c.jsx)('div', {
                                            id: 'bookReadTocList',
                                            children: Yy.map((y) =>
                                                (0, c.jsx)(
                                                    'button',
                                                    {
                                                        className: `toc-item ${y.cls}`,
                                                        type: 'button',
                                                        'data-toc-target': y.id,
                                                        onClick: () => xy(y.id),
                                                        children: y.text,
                                                    },
                                                    y.id,
                                                ),
                                            ),
                                        }),
                                    ],
                                }),
                                (0, c.jsx)('div', {
                                    className: 'book-read-scroll',
                                    id: 'bookReadScroll',
                                    onScroll: Gy,
                                    children: (0, c.jsxs)('article', {
                                        className: `book-read-article reader-font-${ve} ${zb[_u] || ''}`,
                                        id: 'bookReadContent',
                                        children: [
                                            Ga &&
                                                il &&
                                                il.overview &&
                                                (0, c.jsxs)('div', {
                                                    className: 'read-overview',
                                                    children: [
                                                        il.overview.about &&
                                                            il.overview.about
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E7',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u099F\u09BF \u09B8\u09AE\u09CD\u09AA\u09B0\u09CD\u0995\u09C7',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    il.overview.about.map(
                                                                        (
                                                                            y,
                                                                            N,
                                                                        ) =>
                                                                            (0,
                                                                            c.jsx)(
                                                                                'p',
                                                                                {
                                                                                    children:
                                                                                        (0,
                                                                                        c.jsx)(
                                                                                            Zt,
                                                                                            {
                                                                                                text: y.text,
                                                                                            },
                                                                                        ),
                                                                                },
                                                                                N,
                                                                            ),
                                                                    ),
                                                                ],
                                                            }),
                                                        il.overview.lessons &&
                                                            il.overview.lessons
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E8',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AE\u09C2\u09B2 \u09B6\u09BF\u0995\u09CD\u09B7\u09BE',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'ol',
                                                                        {
                                                                            className:
                                                                                'bn-list',
                                                                            children:
                                                                                il.overview.lessons.map(
                                                                                    (
                                                                                        y,
                                                                                        N,
                                                                                    ) =>
                                                                                        (0,
                                                                                        c.jsxs)(
                                                                                            'li',
                                                                                            {
                                                                                                children:
                                                                                                    [
                                                                                                        (0,
                                                                                                        c.jsxs)(
                                                                                                            'span',
                                                                                                            {
                                                                                                                className:
                                                                                                                    'n',
                                                                                                                children:
                                                                                                                    [
                                                                                                                        ht(
                                                                                                                            N +
                                                                                                                                1,
                                                                                                                        ),
                                                                                                                        '.',
                                                                                                                    ],
                                                                                                            },
                                                                                                        ),
                                                                                                        ' ',
                                                                                                        (0,
                                                                                                        c.jsx)(
                                                                                                            Zt,
                                                                                                            {
                                                                                                                text: y,
                                                                                                            },
                                                                                                        ),
                                                                                                    ],
                                                                                            },
                                                                                            N,
                                                                                        ),
                                                                                ),
                                                                        },
                                                                    ),
                                                                    il.overview
                                                                        .checks &&
                                                                        il
                                                                            .overview
                                                                            .checks
                                                                            .length >
                                                                            0 &&
                                                                        (0,
                                                                        c.jsx)(
                                                                            'ul',
                                                                            {
                                                                                className:
                                                                                    'check ov-grid',
                                                                                children:
                                                                                    il.overview.checks.map(
                                                                                        (
                                                                                            y,
                                                                                            N,
                                                                                        ) =>
                                                                                            (0,
                                                                                            c.jsx)(
                                                                                                'li',
                                                                                                {
                                                                                                    children:
                                                                                                        (0,
                                                                                                        c.jsx)(
                                                                                                            Zt,
                                                                                                            {
                                                                                                                text: y,
                                                                                                            },
                                                                                                        ),
                                                                                                },
                                                                                                N,
                                                                                            ),
                                                                                    ),
                                                                            },
                                                                        ),
                                                                ],
                                                            }),
                                                        il.overview.forWhom &&
                                                            il.overview.forWhom
                                                                .length > 0 &&
                                                            (0, c.jsxs)('div', {
                                                                className:
                                                                    'ov-card',
                                                                children: [
                                                                    (0, c.jsxs)(
                                                                        'p',
                                                                        {
                                                                            className:
                                                                                'ov-title',
                                                                            children:
                                                                                [
                                                                                    (0,
                                                                                    c.jsx)(
                                                                                        'span',
                                                                                        {
                                                                                            className:
                                                                                                'ov-num',
                                                                                            children:
                                                                                                '\u09E9',
                                                                                        },
                                                                                    ),
                                                                                    ' \u09AC\u0987\u099F\u09BF \u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF',
                                                                                ],
                                                                        },
                                                                    ),
                                                                    (0, c.jsx)(
                                                                        'ul',
                                                                        {
                                                                            children:
                                                                                il.overview.forWhom.map(
                                                                                    (
                                                                                        y,
                                                                                        N,
                                                                                    ) =>
                                                                                        (0,
                                                                                        c.jsx)(
                                                                                            'li',
                                                                                            {
                                                                                                children:
                                                                                                    (0,
                                                                                                    c.jsx)(
                                                                                                        Zt,
                                                                                                        {
                                                                                                            text: y,
                                                                                                        },
                                                                                                    ),
                                                                                            },
                                                                                            N,
                                                                                        ),
                                                                                ),
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                    ],
                                                }),
                                            !Ga &&
                                                (0, c.jsx)('p', {
                                                    className: 'reader-loading',
                                                    role: 'status',
                                                    children:
                                                        '\u09AC\u0987\u099F\u09BF \u09B2\u09CB\u09A1 \u09B9\u099A\u09CD\u099B\u09C7\u2026',
                                                }),
                                            Ga &&
                                                !il &&
                                                (0, c.jsx)('p', {
                                                    className: 'reader-loading',
                                                    role: 'status',
                                                    children:
                                                        '\u098F\u0987 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u0995\u09A8\u099F\u09C7\u09A8\u09CD\u099F \u098F\u0996\u09A8 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE\u0964',
                                                }),
                                            Ga &&
                                                il &&
                                                (0, c.jsx)(qy, { entry: il }),
                                            Ga &&
                                                (0, c.jsxs)('div', {
                                                    className: 'read-done-card',
                                                    children: [
                                                        (0, c.jsx)('span', {
                                                            className:
                                                                'read-done-icon',
                                                            children: (0,
                                                            c.jsx)(_, {
                                                                name: 'check',
                                                            }),
                                                        }),
                                                        (0, c.jsx)('h4', {
                                                            children:
                                                                '\u09AA\u09BE\u09A0 \u09B8\u09AE\u09CD\u09AA\u09A8\u09CD\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7',
                                                        }),
                                                        (0, c.jsx)('p', {
                                                            children:
                                                                '\u09AA\u09C1\u09B0\u09CB \u09AC\u0987\u099F\u09BF \u09AA\u09A1\u09BC\u09BE \u09B6\u09C7\u09B7 \u0995\u09B0\u09C7\u099B\u09C7\u09A8\u0964 \u099A\u09BE\u0987\u09B2\u09C7 \u09B8\u09C2\u099A\u09BF\u09AA\u09A4\u09CD\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AF\u09C7\u0995\u09CB\u09A8\u09CB \u0985\u0982\u09B6\u09C7 \u0986\u09AC\u09BE\u09B0 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8\u0964',
                                                        }),
                                                        (0, c.jsx)('button', {
                                                            className:
                                                                'button button-green',
                                                            type: 'button',
                                                            onClick: Cu,
                                                            children:
                                                                '\u0985\u09CD\u09AF\u09BE\u09AA\u09C7 \u09AB\u09BF\u09B0\u09C7 \u09AF\u09BE\u09A8',
                                                        }),
                                                    ],
                                                }),
                                        ],
                                    }),
                                }),
                            ],
                        }),
                        (0, c.jsx)('button', {
                            className: 'read-to-top',
                            type: 'button',
                            ref: Ec,
                            'aria-label':
                                '\u0989\u09AA\u09B0\u09C7 \u09AF\u09BE\u09A8',
                            onClick: () => {
                                let y =
                                    document.getElementById('bookReadScroll');
                                y && y.scrollTo({ top: 0, behavior: 'smooth' });
                            },
                            children: (0, c.jsx)(_, { name: 'arrow-up-right' }),
                        }),
                    ],
                }),
            ],
        });
    }
    var Ay = At(re());
    by().then(() => {
        (0, _y.createRoot)(document.getElementById('root')).render(
            (0, Ay.jsx)(Rs, {}),
        );
    });
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
