// Brush implementation reference: Lando Norris / OFF+BRAND. See THIRD-PARTY-NOTICES.txt.
// Brush classes and shaders are preserved; site imagery, coordinates and visibility are adapted.
(() => {
Object.create;

var {getPrototypeOf: $V, defineProperty: OZ, getOwnPropertyNames: DV} = Object;

Object.prototype.hasOwnProperty;

var QD = (A, Q) => {
    for (var B in Q) OZ(A, B, {
        get: Q[B],
        enumerable: !0,
        configurable: !0,
        set: E => Q[B] = () => E
    });
};

var VA = (A, Q) => () => (A && (Q = A(A = 0)), Q);

function pI(A) {
    if (A === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return A;
}

function $D(A, Q) {
    A.prototype = Object.create(Q.prototype), A.prototype.constructor = A, A.__proto__ = Q;
}

var FE, RK, dZ, j0, dB, MB, TZ, RV, DD, FV, NV, WD, u0, jZ, mZ, N8, LZ, cZ, RD, OV, mB, NI, _Z, lZ, PE, nU, XD, MV, sU, LV, sZ, wC, yZ, OD, WE, VZ, oU, _V, bZ, WK, bD, cJ, mI, dV, aJ, RE, aQ, pV, mV, rJ, T0, kC, gZ, mD, cD, eB, IE, F8, iU, Iz, oD, Kz, eU, d0, uE = 1e8, XV = 0, Z0 = function(Q) {
    return typeof Q === "string";
}, iB = function(Q) {
    return typeof Q === "function";
}, cI = function(Q) {
    return typeof Q === "number";
}, A6 = function(Q) {
    return typeof Q === "undefined";
}, MI = function(Q) {
    return typeof Q === "object";
}, XE = function(Q) {
    return Q !== !1;
}, pZ = function() {
    return typeof window !== "undefined";
}, lU = function(Q) {
    return iB(Q) || Z0(Q);
}, FD = function(Q) {
    return (nU = XK(Q, PE)) && d0;
}, Q6 = function(Q, B) {
    return console.warn("Invalid property", Q, "set to", B, "Missing plugin? gsap.registerPlugin()");
}, iJ = function(Q, B) {
    return !B && console.warn(Q);
}, ND = function(Q, B) {
    return Q && (PE[Q] = B) && nU && (nU[Q] = B) || PE;
}, nJ = function() {
    return 0;
}, JD = 30, oZ = "", iZ = function(Q) {
    var E, I, B = Q[0];
    if (MI(B) || iB(B) || (Q = [ Q ]), !(E = (B._gsap || {}).harness)) {
        I = oU.length;
        while (I-- && !oU[I].targetTest(B)) ;
        E = oU[I];
    }
    I = Q.length;
    while (I--) Q[I] && (Q[I]._gsap || (Q[I]._gsap = new tZ(Q[I], E))) || Q.splice(I, 1);
    return Q;
}, PC = function(Q) {
    return Q._gsap || iZ(dE(Q))[0]._gsap;
}, nZ = function(Q, B, E) {
    return (E = Q[B]) && iB(E) ? Q[B]() : A6(E) && Q.getAttribute && Q.getAttribute(B) || E;
}, EE = function(Q, B) {
    return (Q = Q.split(",")).forEach(B) || Q;
}, nB = function(Q) {
    return Math.round(Q * 1e5) / 1e5 || 0;
}, B0 = function(Q) {
    return Math.round(Q * 1e7) / 1e7 || 0;
}, O8 = function(Q, B) {
    var E = B.charAt(0), I = parseFloat(B.substr(2));
    return Q = parseFloat(Q), E === "+" ? Q + I : E === "-" ? Q - I : E === "*" ? Q * I : Q / I;
}, VV = function(Q, B) {
    var E = B.length, I = 0;
    for (;Q.indexOf(B[I]) < 0 && ++I < E; ) ;
    return I < E;
}, aU = function() {
    var E, I, Q = wC.length, B = wC.slice(0);
    yZ = {}, wC.length = 0;
    for (E = 0; E < Q; E++) I = B[E], I && I._lazy && (I.render(I._lazy[0], I._lazy[1], !0)._lazy = 0);
}, aZ = function(Q) {
    return !!(Q._initted || Q._startAt || Q.add);
}, MD = function(Q, B, E, I) {
    wC.length && !j0 && aU(), Q.render(B, E, I || !!(j0 && B < 0 && aZ(Q))), wC.length && !j0 && aU();
}, LD = function(Q) {
    var B = parseFloat(Q);
    return (B || B === 0) && (Q + "").match(RD).length < 2 ? B : Z0(Q) ? Q.trim() : Q;
}, VD = function(Q) {
    return Q;
}, NE = function(Q, B) {
    for (var E in B) E in Q || (Q[E] = B[E]);
    return Q;
}, zV = function(Q) {
    return function(B, E) {
        for (var I in E) I in B || I === "duration" && Q || I === "ease" || (B[I] = E[I]);
    };
}, XK = function(Q, B) {
    for (var E in B) Q[E] = B[E];
    return Q;
}, UD = function A(Q, B) {
    for (var E in B) E !== "__proto__" && E !== "constructor" && E !== "prototype" && (Q[E] = MI(B[E]) ? A(Q[E] || (Q[E] = {}), B[E]) : B[E]);
    return Q;
}, rU = function(Q, B) {
    var I, E = {};
    for (I in Q) I in B || (E[I] = Q[I]);
    return E;
}, lJ = function(Q) {
    var B = Q.parent || mB, E = Q.keyframes ? zV(u0(Q.keyframes)) : NE;
    if (XE(Q.inherit)) while (B) E(Q, B.vars.defaults), B = B.parent || B._dp;
    return Q;
}, kV = function(Q, B) {
    var E = Q.length, I = E === B.length;
    while (I && E-- && Q[E] === B[E]) ;
    return E < 0;
}, zD = function(Q, B, E, I, C) {
    if (E === void 0) E = "_first";
    if (I === void 0) I = "_last";
    var J, K = Q[I];
    if (C) {
        J = B[C];
        while (K && K[C] > J) K = K._prev;
    }
    if (K) B._next = K._next, K._next = B; else B._next = Q[E], Q[E] = B;
    if (B._next) B._next._prev = B; else Q[I] = B;
    return B._prev = K, B.parent = B._dp = Q, B;
}, tJ = function(Q, B, E, I) {
    if (E === void 0) E = "_first";
    if (I === void 0) I = "_last";
    var {_prev: C, _next: K} = B;
    if (C) C._next = K; else if (Q[E] === B) Q[E] = K;
    if (K) K._prev = C; else if (Q[I] === B) Q[I] = C;
    B._next = B._prev = B.parent = null;
}, SC = function(Q, B) {
    Q.parent && (!B || Q.parent.autoRemoveChildren) && Q.parent.remove && Q.parent.remove(Q), 
    Q._act = 0;
}, R8 = function(Q, B) {
    if (Q && (!B || B._end > Q._dur || B._start < 0)) {
        var E = Q;
        while (E) E._dirty = 1, E = E.parent;
    }
    return Q;
}, wV = function(Q) {
    var B = Q.parent;
    while (B && B.parent) B._dirty = 1, B.totalDuration(), B = B.parent;
    return Q;
}, xZ = function(Q, B, E, I) {
    return Q._startAt && (j0 ? Q._startAt.revert(sU) : Q.vars.immediateRender && !Q.vars.autoRevert || Q._startAt.render(B, !0, I));
}, PV = function A(Q) {
    return !Q || Q._ts && A(Q.parent);
}, GD = function(Q) {
    return Q._repeat ? FK(Q._tTime, Q = Q.duration() + Q._rDelay) * Q : 0;
}, FK = function(Q, B) {
    var E = Math.floor(Q = B0(Q / B));
    return Q && E === Q ? E - 1 : E;
}, tU = function(Q, B) {
    return (Q - B._start) * B._ts + (B._ts >= 0 ? 0 : B._dirty ? B.totalDuration() : B._tDur);
}, B6 = function(Q) {
    return Q._end = B0(Q._start + (Q._tDur / Math.abs(Q._ts || Q._rts || MB) || 0));
}, E6 = function(Q, B) {
    var E = Q._dp;
    if (E && E.smoothChildTiming && Q._ts) Q._start = B0(E._time - (Q._ts > 0 ? B / Q._ts : ((Q._dirty ? Q.totalDuration() : Q._tDur) - B) / -Q._ts)), 
    B6(Q), E._dirty || R8(E, Q);
    return Q;
}, kD = function(Q, B) {
    var E;
    if (B._time || !B._dur && B._initted || B._start < Q._time && (B._dur || !B.add)) if (E = tU(Q.rawTime(), B), 
    !B._dur || eJ(0, B.totalDuration(), E) - B._tTime > MB) B.render(E, !0);
    if (R8(Q, B)._dp && Q._initted && Q._time >= Q._dur && Q._ts) {
        if (Q._dur < Q.duration()) {
            E = Q;
            while (E._dp) E.rawTime() >= 0 && E.totalTime(E._tTime), E = E._dp;
        }
        Q._zTime = -MB;
    }
}, OI = function(Q, B, E, I) {
    return B.parent && SC(B), B._start = B0((cI(E) ? E : E || Q !== mB ? gE(Q, E, B) : Q._time) + B._delay), 
    B._end = B0(B._start + (B.totalDuration() / Math.abs(B.timeScale()) || 0)), zD(Q, B, "_first", "_last", Q._sort ? "_start" : 0), 
    fZ(B) || (Q._recent = B), I || kD(Q, B), Q._ts < 0 && E6(Q, Q._tTime), Q;
}, wD = function(Q, B) {
    return (PE.ScrollTrigger || Q6("scrollTrigger", B)) && PE.ScrollTrigger.create(B, Q);
}, PD = function(Q, B, E, I, C) {
    if (Q7(Q, B, C), !Q._initted) return 1;
    if (!E && Q._pt && !j0 && (Q._dur && Q.vars.lazy !== !1 || !Q._dur && Q.vars.lazy) && OD !== RE.frame) return wC.push(Q), 
    Q._lazy = [ C, I ], 1;
}, SV = function A(Q) {
    var B = Q.parent;
    return B && B._ts && B._initted && !B._lock && (B.rawTime() < 0 || A(B));
}, fZ = function(Q) {
    var B = Q.data;
    return B === "isFromStart" || B === "isStart";
}, TV = function(Q, B, E, I) {
    var G, H, Z, C = Q.ratio, K = B < 0 || !B && (!Q._start && SV(Q) && !(!Q._initted && fZ(Q)) || (Q._ts < 0 || Q._dp._ts < 0) && !fZ(Q)) ? 0 : 1, J = Q._rDelay, U = 0;
    if (J && Q._repeat) if (U = eJ(0, Q._tDur, B), H = FK(U, J), Q._yoyo && H & 1 && (K = 1 - K), 
    H !== FK(Q._tTime, J)) C = 1 - K, Q.vars.repeatRefresh && Q._initted && Q.invalidate();
    if (K !== C || j0 || I || Q._zTime === MB || !B && Q._zTime) {
        if (!Q._initted && PD(Q, B, I, E, U)) return;
        Z = Q._zTime, Q._zTime = B || (E ? MB : 0), E || (E = B && !Z), Q.ratio = K, Q._from && (K = 1 - K), 
        Q._time = 0, Q._tTime = U, G = Q._pt;
        while (G) G.r(K, G.d), G = G._next;
        if (B < 0 && xZ(Q, B, E, !0), Q._onUpdate && !E && wE(Q, "onUpdate"), U && Q._repeat && !E && Q.parent && wE(Q, "onRepeat"), 
        (B >= Q._tDur || B < 0) && Q.ratio === K) if (K && SC(Q, 1), !E && !j0) wE(Q, K ? "onComplete" : "onReverseComplete", !0), 
        Q._prom && Q._prom();
    } else if (!Q._zTime) Q._zTime = B;
}, jV = function(Q, B, E) {
    var I;
    if (E > B) {
        I = Q._first;
        while (I && I._start <= E) {
            if (I.data === "isPause" && I._start > B) return I;
            I = I._next;
        }
    } else {
        I = Q._last;
        while (I && I._start >= E) {
            if (I.data === "isPause" && I._start < B) return I;
            I = I._prev;
        }
    }
}, NK = function(Q, B, E, I) {
    var C = Q._repeat, K = B0(B) || 0, J = Q._tTime / Q._tDur;
    return J && !I && (Q._time *= K / Q._dur), Q._dur = K, Q._tDur = !C ? K : C < 0 ? 1e10 : B0(K * (C + 1) + Q._rDelay * C), 
    J > 0 && !I && E6(Q, Q._tTime = Q._tDur * J), Q.parent && B6(Q), E || R8(Q.parent, Q), 
    Q;
}, ZD = function(Q) {
    return Q instanceof T0 ? R8(Q) : NK(Q, Q._dur);
}, gE = function A(Q, B, E) {
    var J, U, G, I = Q.labels, C = Q._recent || _V, K = Q.duration() >= uE ? C.endTime(!1) : Q._dur;
    if (Z0(B) && (isNaN(B) || B in I)) {
        if (U = B.charAt(0), G = B.substr(-1) === "%", J = B.indexOf("="), U === "<" || U === ">") return J >= 0 && (B = B.replace(/=/, "")), 
        (U === "<" ? C._start : C.endTime(C._repeat >= 0)) + (parseFloat(B.substr(1)) || 0) * (G ? (J < 0 ? C : E).totalDuration() / 100 : 1);
        if (J < 0) return B in I || (I[B] = K), I[B];
        if (U = parseFloat(B.charAt(J - 1) + B.substr(J + 1)), G && E) U = U / 100 * (u0(E) ? E[0] : E).totalDuration();
        return J > 1 ? A(Q, B.substr(0, J - 1), E) + U : K + U;
    }
    return B == null ? K : +B;
}, sJ = function(Q, B, E) {
    var J, U, I = cI(B[1]), C = (I ? 2 : 1) + (Q < 2 ? 0 : 1), K = B[C];
    if (I && (K.duration = B[1]), K.parent = E, Q) {
        J = K, U = E;
        while (U && !("immediateRender" in J)) J = U.vars.defaults || {}, U = XE(U.vars.inherit) && U.parent;
        K.immediateRender = XE(J.immediateRender), Q < 2 ? K.runBackwards = 1 : K.startAt = B[C - 1];
    }
    return new eB(B[0], K, B[C + 1]);
}, TC = function(Q, B) {
    return Q || Q === 0 ? B(Q) : B;
}, eJ = function(Q, B, E) {
    return E < Q ? Q : E > B ? B : E;
}, _0 = function(Q, B) {
    return !Z0(Q) || !(B = OV.exec(Q)) ? "" : B[1];
}, yV = function(Q, B, E) {
    return TC(E, function(I) {
        return eJ(Q, B, I);
    });
}, SD = function(Q, B) {
    return Q && MI(Q) && "length" in Q && (!B && !Q.length || Q.length - 1 in Q && MI(Q[0])) && !Q.nodeType && Q !== NI;
}, xV = function(Q, B, E) {
    if (E === void 0) E = [];
    return Q.forEach(function(I) {
        var C;
        return Z0(I) && !B || SD(I, 1) ? (C = E).push.apply(C, dE(I)) : E.push(I);
    }) || E;
}, dE = function(Q, B, E) {
    return dB && !B && dB.selector ? dB.selector(Q) : Z0(Q) && !E && (_Z || !OK()) ? bZ.call((B || lZ).querySelectorAll(Q), 0) : u0(Q) ? xV(Q, E) : SD(Q) ? bZ.call(Q, 0) : Q ? [ Q ] : [];
}, hZ = function(Q) {
    return Q = dE(Q)[0] || iJ("Invalid scope") || {}, function(B) {
        var E = Q.current || Q.nativeElement || Q;
        return dE(B, E.querySelectorAll ? E : E === Q ? iJ("Invalid scope") || lZ.createElement("div") : Q);
    };
}, TD = function(Q) {
    return Q.sort(function() {
        return .5 - Math.random();
    });
}, jD = function(Q) {
    if (iB(Q)) return Q;
    var B = MI(Q) ? Q : {
        each: Q
    }, E = X8(B.ease), I = B.from || 0, C = parseFloat(B.base) || 0, K = {}, J = I > 0 && I < 1, U = isNaN(I) || J, G = B.axis, H = I, Z = I;
    if (Z0(I)) H = Z = {
        center: .5,
        edges: .5,
        end: 1
    }[I] || 0; else if (!J && U) H = I[0], Z = I[1];
    return function(q, Y, W) {
        var R, N, X, F, P, L, z, T, V, $ = (W || B).length, D = K[$];
        if (!D) {
            if (V = B.grid === "auto" ? 0 : (B.grid || [ 1, uE ])[1], !V) {
                z = -uE;
                while (z < (z = W[V++].getBoundingClientRect().left) && V < $) ;
                V < $ && V--;
            }
            D = K[$] = [], R = U ? Math.min(V, $) * H - .5 : I % V, N = V === uE ? 0 : U ? $ * Z / V - .5 : I / V | 0, 
            z = 0, T = uE;
            for (L = 0; L < $; L++) X = L % V - R, F = N - (L / V | 0), D[L] = P = !G ? DD(X * X + F * F) : Math.abs(G === "y" ? F : X), 
            P > z && (z = P), P < T && (T = P);
            I === "random" && TD(D), D.max = z - T, D.min = T, D.v = $ = (parseFloat(B.amount) || parseFloat(B.each) * (V > $ ? $ - 1 : !G ? Math.max(V, $ / V) : G === "y" ? $ / V : V) || 0) * (I === "edges" ? -1 : 1), 
            D.b = $ < 0 ? C - $ : C, D.u = _0(B.amount || B.each) || 0, E = E && $ < 0 ? uD(E) : E;
        }
        return $ = (D[q] - D.min) / D.max || 0, B0(D.b + (E ? E($) : $) * D.v) + D.u;
    };
}, vZ = function(Q) {
    var B = Math.pow(10, ((Q + "").split(".")[1] || "").length);
    return function(E) {
        var I = B0(Math.round(parseFloat(E) / Q) * Q * B);
        return (I - I % 1) / B + (cI(E) ? 0 : _0(E));
    };
}, _D = function(Q, B) {
    var I, C, E = u0(Q);
    if (!E && MI(Q)) if (I = E = Q.radius || uE, Q.values) {
        if (Q = dE(Q.values), C = !cI(Q[0])) I *= I;
    } else Q = vZ(Q.increment);
    return TC(B, !E ? vZ(Q) : iB(Q) ? function(K) {
        return C = Q(K), Math.abs(C - K) <= I ? C : K;
    } : function(K) {
        var q, Y, J = parseFloat(C ? K.x : K), U = parseFloat(C ? K.y : 0), G = uE, H = 0, Z = Q.length;
        while (Z--) {
            if (C) q = Q[Z].x - J, Y = Q[Z].y - U, q = q * q + Y * Y; else q = Math.abs(Q[Z] - J);
            if (q < G) G = q, H = Z;
        }
        return H = !I || G <= I ? Q[H] : K, C || H === K || cI(K) ? H : H + _0(K);
    });
}, yD = function(Q, B, E, I) {
    return TC(u0(Q) ? !B : E === !0 ? !!(E = 0) : !I, function() {
        return u0(Q) ? Q[~~(Math.random() * Q.length)] : (E = E || 1e-5) && (I = E < 1 ? Math.pow(10, (E + "").length - 2) : 1) && Math.floor(Math.round((Q - E / 2 + Math.random() * (B - Q + E * .99)) / E) * E * I) / I;
    });
}, fV = function() {
    for (var Q = arguments.length, B = new Array(Q), E = 0; E < Q; E++) B[E] = arguments[E];
    return function(I) {
        return B.reduce(function(C, K) {
            return K(C);
        }, I);
    };
}, bV = function(Q, B) {
    return function(E) {
        return Q(parseFloat(E)) + (B || _0(E));
    };
}, hV = function(Q, B, E) {
    return fD(Q, B, 0, 1, E);
}, xD = function(Q, B, E) {
    return TC(E, function(I) {
        return Q[~~B(I)];
    });
}, vV = function A(Q, B, E) {
    var I = B - Q;
    return u0(Q) ? xD(Q, A(0, Q.length), B) : TC(E, function(C) {
        return (I + (C - Q) % I) % I + Q;
    });
}, gV = function A(Q, B, E) {
    var I = B - Q, C = I * 2;
    return u0(Q) ? xD(Q, A(0, Q.length - 1), B) : TC(E, function(K) {
        return K = (C + (K - Q) % C) % C || 0, Q + (K > I ? C - K : K);
    });
}, MK = function(Q) {
    var I, C, K, J, B = 0, E = "";
    while (~(I = Q.indexOf("random(", B))) K = Q.indexOf(")", I), J = Q.charAt(I + 7) === "[", 
    C = Q.substr(I + 7, K - I - 7).match(J ? RD : jZ), E += Q.substr(B, I - B) + yD(J ? C : +C[0], J ? 0 : +C[1], +C[2] || 1e-5), 
    B = K + 1;
    return E + Q.substr(B, Q.length - B);
}, fD = function(Q, B, E, I, C) {
    var K = B - Q, J = I - E;
    return TC(C, function(U) {
        return E + ((U - Q) / K * J || 0);
    });
}, uV = function A(Q, B, E, I) {
    var C = isNaN(Q + B) ? 0 : function(Y) {
        return (1 - Y) * Q + Y * B;
    };
    if (!C) {
        var U, G, H, Z, q, K = Z0(Q), J = {};
        if (E === !0 && (I = 1) && (E = null), K) Q = {
            p: Q
        }, B = {
            p: B
        }; else if (u0(Q) && !u0(B)) {
            H = [], Z = Q.length, q = Z - 2;
            for (G = 1; G < Z; G++) H.push(A(Q[G - 1], Q[G]));
            Z--, C = function(W) {
                W *= Z;
                var $ = Math.min(q, ~~W);
                return H[$](W - $);
            }, E = B;
        } else if (!I) Q = XK(u0(Q) ? [] : {}, Q);
        if (!H) {
            for (U in B) eZ.call(J, Q, U, "get", B[U]);
            C = function(W) {
                return I7(W, J) || (K ? Q.p : Q);
            };
        }
    }
    return TC(E, C);
}, HD = function(Q, B, E) {
    var K, J, U, I = Q.labels, C = uE;
    for (K in I) if (J = I[K] - B, J < 0 === !!E && J && C > (J = Math.abs(J))) U = K, 
    C = J;
    return U;
}, wE = function(Q, B, E) {
    var U, G, H, I = Q.vars, C = I[B], K = dB, J = Q._ctx;
    if (!C) return;
    return U = I[B + "Params"], G = I.callbackScope || Q, E && wC.length && aU(), J && (dB = J), 
    H = U ? C.apply(G, U) : C.call(G), dB = K, H;
}, mJ = function(Q) {
    return SC(Q), Q.scrollTrigger && Q.scrollTrigger.kill(!!j0), Q.progress() < 1 && wE(Q, "onInterrupt"), 
    Q;
}, hD = function(Q) {
    if (!Q) return;
    if (Q = !Q.name && Q.default || Q, pZ() || Q.headless) {
        var B = Q.name, E = iB(Q), I = B && !E && Q.init ? function() {
            this._props = [];
        } : Q, C = {
            init: nJ,
            render: I7,
            add: eZ,
            kill: Bz,
            modifier: Qz,
            rawVars: 0
        }, K = {
            targetTest: 0,
            get: 0,
            getSetter: I6,
            aliases: {},
            register: 0
        };
        if (OK(), Q !== I) {
            if (WE[B]) return;
            if (NE(I, NE(rU(Q, C), K)), XK(I.prototype, XK(C, rU(Q, K))), WE[I.prop = B] = I, 
            Q.targetTest) oU.push(I), sZ[B] = 1;
            B = (B === "css" ? "CSS" : B.charAt(0).toUpperCase() + B.substr(1)) + "Plugin";
        }
        ND(B, I), Q.register && Q.register(d0, I, IE);
    } else bD.push(Q);
}, OB = 255, zZ = function(Q, B, E) {
    return Q += Q < 0 ? 1 : Q > 1 ? -1 : 0, (Q * 6 < 1 ? B + (E - B) * Q * 6 : Q < .5 ? E : Q * 3 < 2 ? B + (E - B) * (.6666666666666666 - Q) * 6 : B) * OB + .5 | 0;
}, vD = function(Q, B, E) {
    var C, K, J, U, G, H, Z, q, Y, W, I = !Q ? cJ.black : cI(Q) ? [ Q >> 16, Q >> 8 & OB, Q & OB ] : 0;
    if (!I) {
        if (Q.substr(-1) === ",") Q = Q.substr(0, Q.length - 1);
        if (cJ[Q]) I = cJ[Q]; else if (Q.charAt(0) === "#") {
            if (Q.length < 6) C = Q.charAt(1), K = Q.charAt(2), J = Q.charAt(3), Q = "#" + C + C + K + K + J + J + (Q.length === 5 ? Q.charAt(4) + Q.charAt(4) : "");
            if (Q.length === 9) return I = parseInt(Q.substr(1, 6), 16), [ I >> 16, I >> 8 & OB, I & OB, parseInt(Q.substr(7), 16) / 255 ];
            Q = parseInt(Q.substr(1), 16), I = [ Q >> 16, Q >> 8 & OB, Q & OB ];
        } else if (Q.substr(0, 3) === "hsl") {
            if (I = W = Q.match(jZ), !B) U = +I[0] % 360 / 360, G = +I[1] / 100, H = +I[2] / 100, 
            K = H <= .5 ? H * (G + 1) : H + G - H * G, C = H * 2 - K, I.length > 3 && (I[3] *= 1), 
            I[0] = zZ(U + .3333333333333333, C, K), I[1] = zZ(U, C, K), I[2] = zZ(U - .3333333333333333, C, K); else if (~Q.indexOf("=")) return I = Q.match(mZ), 
            E && I.length < 4 && (I[3] = 1), I;
        } else I = Q.match(jZ) || cJ.transparent;
        I = I.map(Number);
    }
    if (B && !W) {
        if (C = I[0] / OB, K = I[1] / OB, J = I[2] / OB, Z = Math.max(C, K, J), q = Math.min(C, K, J), 
        H = (Z + q) / 2, Z === q) U = G = 0; else Y = Z - q, G = H > .5 ? Y / (2 - Z - q) : Y / (Z + q), 
        U = Z === C ? (K - J) / Y + (K < J ? 6 : 0) : Z === K ? (J - C) / Y + 2 : (C - K) / Y + 4, 
        U *= 60;
        I[0] = ~~(U + .5), I[1] = ~~(G * 100 + .5), I[2] = ~~(H * 100 + .5);
    }
    return E && I.length < 4 && (I[3] = 1), I;
}, gD = function(Q) {
    var B = [], E = [], I = -1;
    return Q.split(mI).forEach(function(C) {
        var K = C.match(N8) || [];
        B.push.apply(B, K), E.push(I += K.length + 1);
    }), B.c = E, B;
}, qD = function(Q, B, E) {
    var U, G, H, Z, I = "", C = (Q + I).match(mI), K = B ? "hsla(" : "rgba(", J = 0;
    if (!C) return Q;
    if (C = C.map(function(q) {
        return (q = vD(q, B, 1)) && K + (B ? q[0] + "," + q[1] + "%," + q[2] + "%," + q[3] : q.join(",")) + ")";
    }), E) if (H = gD(Q), U = E.c, U.join(I) !== H.c.join(I)) {
        G = Q.replace(mI, "1").split(N8), Z = G.length - 1;
        for (;J < Z; J++) I += G[J] + (~U.indexOf(J) ? C.shift() || K + "0,0,0,0)" : (H.length ? H : C.length ? C : E).shift());
    }
    if (!G) {
        G = Q.split(mI), Z = G.length - 1;
        for (;J < Z; J++) I += G[J] + C[J];
    }
    return I + G[Z];
}, rZ = function(Q) {
    var E, B = Q.join(" ");
    if (mI.lastIndex = 0, mI.test(B)) return E = dV.test(B), Q[1] = qD(Q[1], E), Q[0] = qD(Q[0], E, gD(Q[1])), 
    !0;
}, OK = function() {
    return !aJ && RE.wake();
}, cV = function(Q) {
    var J, U, G, B = {}, E = Q.substr(1, Q.length - 3).split(":"), I = E[0], C = 1, K = E.length;
    for (;C < K; C++) U = E[C], J = C !== K - 1 ? U.lastIndexOf(",") : U.length, G = U.substr(0, J), 
    B[I] = isNaN(G) ? G.replace(mV, "").trim() : +G, I = U.substr(J + 1).trim();
    return B;
}, lV = function(Q) {
    var B = Q.indexOf("(") + 1, E = Q.indexOf(")"), I = Q.indexOf("(", B);
    return Q.substring(B, ~I && I < E ? Q.indexOf(")", E + 1) : E);
}, sV = function(Q) {
    var B = (Q + "").split("("), E = aQ[B[0]];
    return E && B.length > 1 && E.config ? E.config.apply(null, ~Q.indexOf("{") ? [ cV(B[1]) ] : lV(Q).split(",").map(LD)) : aQ._CE && pV.test(Q) ? aQ._CE("", Q) : E;
}, uD = function(Q) {
    return function(B) {
        return 1 - Q(1 - B);
    };
}, dD = function A(Q, B) {
    var I, E = Q._first;
    while (E) {
        if (E instanceof T0) A(E, B); else if (E.vars.yoyoEase && (!E._yoyo || !E._repeat) && E._yoyo !== B) if (E.timeline) A(E.timeline, B); else I = E._ease, 
        E._ease = E._yEase, E._yEase = I, E._yoyo = B;
        E = E._next;
    }
}, X8 = function(Q, B) {
    return !Q ? B : (iB(Q) ? Q : aQ[Q] || sV(Q)) || B;
}, M8 = function(Q, B, E, I) {
    if (E === void 0) E = function(U) {
        return 1 - B(1 - U);
    };
    if (I === void 0) I = function(U) {
        return U < .5 ? B(U * 2) / 2 : 1 - B((1 - U) * 2) / 2;
    };
    var K, C = {
        easeIn: B,
        easeOut: E,
        easeInOut: I
    };
    return EE(Q, function(J) {
        aQ[J] = PE[J] = C, aQ[K = J.toLowerCase()] = E;
        for (var U in C) aQ[K + (U === "easeIn" ? ".in" : U === "easeOut" ? ".out" : ".inOut")] = aQ[J + "." + U] = C[U];
    }), C;
}, pD = function(Q) {
    return function(B) {
        return B < .5 ? (1 - Q(1 - B * 2)) / 2 : .5 + Q((B - .5) * 2) / 2;
    };
}, kZ = function A(Q, B, E) {
    var I = B >= 1 ? B : 1, C = (E || (Q ? .3 : .45)) / (B < 1 ? B : 1), K = C / TZ * (Math.asin(1 / I) || 0), J = function(H) {
        return H === 1 ? 1 : I * Math.pow(2, -10 * H) * NV((H - K) * C) + 1;
    }, U = Q === "out" ? J : Q === "in" ? function(G) {
        return 1 - J(1 - G);
    } : pD(J);
    return C = TZ / C, U.config = function(G, H) {
        return A(Q, G, H);
    }, U;
}, wZ = function A(Q, B) {
    if (B === void 0) B = 1.70158;
    var E = function(K) {
        return K ? --K * K * ((B + 1) * K + B) + 1 : 0;
    }, I = Q === "out" ? E : Q === "in" ? function(C) {
        return 1 - E(1 - C);
    } : pD(E);
    return I.config = function(C) {
        return A(Q, C);
    }, I;
}, tZ = function(Q, B) {
    this.id = XV++, Q._gsap = this, this.target = Q, this.harness = B, this.get = B ? B.get : nZ, 
    this.set = B ? B.getSetter : I6;
}, oV = function(Q, B, E, I, C, K, J) {
    var Z, q, Y, W, $, D, R, N, U = new IE(this._pt, Q, B, 0, 1, E7, null, C), G = 0, H = 0;
    if (U.b = E, U.e = I, E += "", I += "", R = ~I.indexOf("random(")) I = MK(I);
    if (K) N = [ E, I ], K(N, Q, B), E = N[0], I = N[1];
    q = E.match(LZ) || [];
    while (Z = LZ.exec(I)) {
        if (W = Z[0], $ = I.substring(G, Z.index), Y) Y = (Y + 1) % 5; else if ($.substr(-5) === "rgba(") Y = 1;
        if (W !== q[H++]) D = parseFloat(q[H - 1]) || 0, U._pt = {
            _next: U._pt,
            p: $ || H === 1 ? $ : ",",
            s: D,
            c: W.charAt(1) === "=" ? O8(D, W) - D : parseFloat(W) - D,
            m: Y && Y < 4 ? Math.round : 0
        }, G = LZ.lastIndex;
    }
    if (U.c = G < I.length ? I.substring(G, I.length) : "", U.fp = J, cZ.test(I) || R) U.e = 0;
    return this._pt = U, U;
}, eZ = function(Q, B, E, I, C, K, J, U, G, H) {
    iB(I) && (I = I(C || 0, Q, K));
    var W, Z = Q[B], q = E !== "get" ? E : !iB(Z) ? Z : G ? Q[B.indexOf("set") || !iB(Q["get" + B.substr(3)]) ? B : "get" + B.substr(3)](G) : Q[B](), Y = !iB(Z) ? B7 : G ? tV : lD;
    if (Z0(I)) {
        if (~I.indexOf("random(")) I = MK(I);
        if (I.charAt(1) === "=") if (W = O8(q, I) + (_0(q) || 0), W || W === 0) I = W;
    }
    if (!H || q !== I || gZ) {
        if (!isNaN(q * I) && I !== "") return W = new IE(this._pt, Q, B, +q || 0, I - (q || 0), typeof Z === "boolean" ? Az : sD, 0, Y), 
        G && (W.fp = G), J && W.modifier(J, this, Q), this._pt = W;
        return !Z && !(B in Q) && Q6(B, I), oV.call(this, Q, B, q, I, Y, U || FE.stringFilter, G);
    }
}, iV = function(Q, B, E, I, C) {
    if (iB(Q) && (Q = oJ(Q, C, B, E, I)), !MI(Q) || Q.style && Q.nodeType || u0(Q) || WD(Q)) return Z0(Q) ? oJ(Q, C, B, E, I) : Q;
    var J, K = {};
    for (J in Q) K[J] = oJ(Q[J], C, B, E, I);
    return K;
}, A7 = function(Q, B, E, I, C, K) {
    var J, U, G, H;
    if (WE[Q] && (J = new WE[Q]).init(C, J.rawVars ? B[Q] : iV(B[Q], I, C, K, E), E, I, K) !== !1) if (E._pt = U = new IE(E._pt, C, Q, 0, 1, J.render, J, 0, J.priority), 
    E !== WK) {
        G = E._ptLookup[E._targets.indexOf(C)], H = J._props.length;
        while (H--) G[J._props[H]] = U;
    }
    return J;
}, Q7 = function A(Q, B, E) {
    var P, L, z, T, V, O, x, j, h, p, i, c, t, I = Q.vars, C = I.ease, K = I.startAt, J = I.immediateRender, U = I.lazy, G = I.onUpdate, H = I.runBackwards, Z = I.yoyoEase, q = I.keyframes, Y = I.autoRevert, W = Q._dur, $ = Q._startAt, D = Q._targets, R = Q.parent, N = R && R.data === "nested" ? R.vars.targets : D, X = Q._overwrite === "auto" && !dZ, F = Q.timeline;
    if (F && (!q || !C) && (C = "none"), Q._ease = X8(C, RK.ease), Q._yEase = Z ? uD(X8(Z === !0 ? C : Z, RK.ease)) : 0, 
    Z && Q._yoyo && !Q._repeat) Z = Q._yEase, Q._yEase = Q._ease, Q._ease = Z;
    if (Q._from = !F && !!I.runBackwards, !F || q && !I.stagger) {
        if (j = D[0] ? PC(D[0]).harness : 0, c = j && I[j.prop], P = rU(I, sZ), $) $._zTime < 0 && $.progress(1), 
        B < 0 && H && J && !Y ? $.render(-1, !0) : $.revert(H && W ? sU : MV), $._lazy = 0;
        if (K) {
            if (SC(Q._startAt = eB.set(D, NE({
                data: "isStart",
                overwrite: !1,
                parent: R,
                immediateRender: !0,
                lazy: !$ && XE(U),
                startAt: null,
                delay: 0,
                onUpdate: G && function() {
                    return wE(Q, "onUpdate");
                },
                stagger: 0
            }, K))), Q._startAt._dp = 0, Q._startAt._sat = Q, B < 0 && (j0 || !J && !Y) && Q._startAt.revert(sU), 
            J) if (W && B <= 0 && E <= 0) {
                B && (Q._zTime = B);
                return;
            }
        } else if (H && W) if (!$) if (B && (J = !1), z = NE({
            overwrite: !1,
            data: "isFromStart",
            lazy: J && !$ && XE(U),
            immediateRender: J,
            stagger: 0,
            parent: R
        }, P), c && (z[j.prop] = c), SC(Q._startAt = eB.set(D, z)), Q._startAt._dp = 0, 
        Q._startAt._sat = Q, B < 0 && (j0 ? Q._startAt.revert(sU) : Q._startAt.render(-1, !0)), 
        Q._zTime = B, !J) A(Q._startAt, MB, MB); else if (!B) return;
        Q._pt = Q._ptCache = 0, U = W && XE(U) || U && !W;
        for (L = 0; L < D.length; L++) {
            if (V = D[L], x = V._gsap || iZ(D)[L]._gsap, Q._ptLookup[L] = p = {}, yZ[x.id] && wC.length && aU(), 
            i = N === D ? L : N.indexOf(V), j && (h = new j).init(V, c || P, Q, i, N) !== !1) Q._pt = T = new IE(Q._pt, V, h.name, 0, 1, h.render, h, 0, h.priority), 
            h._props.forEach(function(a) {
                p[a] = T;
            }), h.priority && (O = 1);
            if (!j || c) for (z in P) if (WE[z] && (h = A7(z, P, Q, i, V, N))) h.priority && (O = 1); else p[z] = T = eZ.call(Q, V, z, "get", P[z], i, N, 0, I.stringFilter);
            if (Q._op && Q._op[L] && Q.kill(V, Q._op[L]), X && Q._pt) kC = Q, mB.killTweensOf(V, p, Q.globalTime(B)), 
            t = !Q.parent, kC = 0;
            Q._pt && U && (yZ[x.id] = 1);
        }
        O && C7(Q), Q._onInit && Q._onInit(Q);
    }
    Q._onUpdate = G, Q._initted = (!Q._op || Q._pt) && !t, q && B <= 0 && F.render(uE, !0, !0);
}, nV = function(Q, B, E, I, C, K, J, U) {
    var H, Z, q, Y, G = (Q._pt && Q._ptCache || (Q._ptCache = {}))[B];
    if (!G) {
        G = Q._ptCache[B] = [], q = Q._ptLookup, Y = Q._targets.length;
        while (Y--) {
            if (H = q[Y][B], H && H.d && H.d._pt) {
                H = H.d._pt;
                while (H && H.p !== B && H.fp !== B) H = H._next;
            }
            if (!H) return gZ = 1, Q.vars[B] = "+=0", Q7(Q, J), gZ = 0, U ? iJ(B + " not eligible for reset") : 1;
            G.push(H);
        }
    }
    Y = G.length;
    while (Y--) Z = G[Y], H = Z._pt || Z, H.s = (I || I === 0) && !C ? I : H.s + (I || 0) + K * H.c, 
    H.c = E - H.s, Z.e && (Z.e = nB(E) + _0(Z.e)), Z.b && (Z.b = H.s + _0(Z.b));
}, aV = function(Q, B) {
    var C, K, J, U, E = Q[0] ? PC(Q[0]).harness : 0, I = E && E.aliases;
    if (!I) return B;
    C = XK({}, B);
    for (K in I) if (K in C) {
        U = I[K].split(","), J = U.length;
        while (J--) C[U[J]] = C[K];
    }
    return C;
}, rV = function(Q, B, E, I) {
    var K, J, C = B.ease || I || "power1.inOut";
    if (u0(B)) J = E[Q] || (E[Q] = []), B.forEach(function(U, G) {
        return J.push({
            t: G / (B.length - 1) * 100,
            v: U,
            e: C
        });
    }); else for (K in B) J = E[K] || (E[K] = []), K === "ease" || J.push({
        t: parseFloat(Q),
        v: B[K],
        e: C
    });
}, oJ = function(Q, B, E, I, C) {
    return iB(Q) ? Q.call(B, E, I, C) : Z0(Q) && ~Q.indexOf("random(") ? MK(Q) : Q;
}, B7 = function(Q, B, E) {
    return Q[B] = E;
}, lD = function(Q, B, E) {
    return Q[B](E);
}, tV = function(Q, B, E, I) {
    return Q[B](I.fp, E);
}, eV = function(Q, B, E) {
    return Q.setAttribute(B, E);
}, I6 = function(Q, B) {
    return iB(Q[B]) ? lD : A6(Q[B]) && Q.setAttribute ? eV : B7;
}, sD = function(Q, B) {
    return B.set(B.t, B.p, Math.round((B.s + B.c * Q) * 1e6) / 1e6, B);
}, Az = function(Q, B) {
    return B.set(B.t, B.p, !!(B.s + B.c * Q), B);
}, E7 = function(Q, B) {
    var E = B._pt, I = "";
    if (!Q && B.b) I = B.b; else if (Q === 1 && B.e) I = B.e; else {
        while (E) I = E.p + (E.m ? E.m(E.s + E.c * Q) : Math.round((E.s + E.c * Q) * 1e4) / 1e4) + I, 
        E = E._next;
        I += B.c;
    }
    B.set(B.t, B.p, I, B);
}, I7 = function(Q, B) {
    var E = B._pt;
    while (E) E.r(Q, E.d), E = E._next;
}, Qz = function(Q, B, E, I) {
    var K, C = this._pt;
    while (C) K = C._next, C.p === I && C.modifier(Q, B, E), C = K;
}, Bz = function(Q) {
    var E, I, B = this._pt;
    while (B) {
        if (I = B._next, B.p === Q && !B.op || B.op === Q) tJ(this, B, "_pt"); else if (!B.dep) E = 1;
        B = I;
    }
    return !E;
}, Ez = function(Q, B, E, I) {
    I.mSet(Q, B, I.m.call(I.tween, E, I.mt), I);
}, C7 = function(Q) {
    var E, I, C, K, B = Q._pt;
    while (B) {
        E = B._next, I = C;
        while (I && I.pr > B.pr) I = I._next;
        if (B._prev = I ? I._prev : K) B._prev._next = B; else C = B;
        if (B._next = I) I._prev = B; else K = B;
        B = E;
    }
    Q._pt = C;
}, YD = 0, Cz = 0, PZ = function(Q) {
    return (iU[Q] || Iz).map(function(B) {
        return B();
    });
}, uZ = function() {
    var Q = Date.now(), B = [];
    if (Q - YD > 2) PZ("matchMediaInit"), F8.forEach(function(E) {
        var K, J, U, G, {queries: I, conditions: C} = E;
        for (J in I) if (K = NI.matchMedia(I[J]).matches, K && (U = 1), K !== C[J]) C[J] = K, 
        G = 1;
        if (G) E.revert(), U && B.push(E);
    }), PZ("matchMediaRevert"), B.forEach(function(E) {
        return E.onMatch(E, function(I) {
            return E.add(null, I);
        });
    }), YD = Q, PZ("matchMedia");
}, Jz = function(Q, B) {
    var E = Q._pt;
    while (E && E.p !== B && E.op !== B && E.fp !== B) E = E._next;
    return E;
}, Uz = function(Q, B) {
    var I, C, K, E = Q._targets;
    for (I in B) {
        C = E.length;
        while (C--) if (K = Q._ptLookup[C][I], K && (K = K.d)) {
            if (K._pt) K = Jz(K, I);
            K && K.modifier && K.modifier(B[I], Q, E[C], I);
        }
    }
}, SZ = function(Q, B) {
    return {
        name: Q,
        headless: 1,
        rawVars: 1,
        init: function(I, C, K) {
            K._onInit = function(J) {
                var U, G;
                if (Z0(C)) U = {}, EE(C, function(H) {
                    return U[H] = 1;
                }), C = U;
                if (B) {
                    U = {};
                    for (G in C) U[G] = B(C[G]);
                    C = U;
                }
                Uz(J, C);
            };
        }
    };
};

var K7 = VA(() => {
    /*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
    FE = {
        autoSleep: 120,
        force3D: "auto",
        nullTargetWarn: 1,
        units: {
            lineHeight: ""
        }
    }, RK = {
        duration: .5,
        overwrite: !1,
        delay: 0
    }, MB = 1 / uE, TZ = Math.PI * 2, RV = TZ / 4, DD = Math.sqrt, FV = Math.cos, NV = Math.sin, 
    WD = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {}, u0 = Array.isArray, 
    jZ = /(?:-?\.?\d|\.)+/gi, mZ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, N8 = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, 
    LZ = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, cZ = /[+-]=-?[.\d]+/, RD = /[^,'"\[\]\s]+/gi, 
    OV = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, PE = {}, nU = {}, MV = {
        suppressEvents: !0,
        isStart: !0,
        kill: !1
    }, sU = {
        suppressEvents: !0,
        kill: !1
    }, LV = {
        suppressEvents: !0
    }, sZ = {}, wC = [], yZ = {}, WE = {}, VZ = {}, oU = [], _V = {
        _start: 0,
        endTime: nJ,
        totalDuration: nJ
    }, bZ = [].slice, bD = [], cJ = {
        aqua: [ 0, OB, OB ],
        lime: [ 0, OB, 0 ],
        silver: [ 192, 192, 192 ],
        black: [ 0, 0, 0 ],
        maroon: [ 128, 0, 0 ],
        teal: [ 0, 128, 128 ],
        blue: [ 0, 0, OB ],
        navy: [ 0, 0, 128 ],
        white: [ OB, OB, OB ],
        olive: [ 128, 128, 0 ],
        yellow: [ OB, OB, 0 ],
        orange: [ OB, 165, 0 ],
        gray: [ 128, 128, 128 ],
        purple: [ 128, 0, 128 ],
        green: [ 0, 128, 0 ],
        red: [ OB, 0, 0 ],
        pink: [ OB, 192, 203 ],
        cyan: [ 0, OB, OB ],
        transparent: [ OB, OB, OB, 0 ]
    }, mI = function() {
        var Q, A = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
        for (Q in cJ) A += "|" + Q + "\\b";
        return new RegExp(A + ")", "gi");
    }(), dV = /hsl[a]?\(/, RE = function() {
        var U, G, H, Z, q, Y, A = Date.now, Q = 500, B = 33, E = A(), I = E, C = 4.166666666666667, K = C, J = [], W = function $(D) {
            var X, F, P, L, R = A() - I, N = D === !0;
            if ((R > Q || R < 0) && (E += R - B), I += R, P = I - E, X = P - K, X > 0 || N) L = ++Z.frame, 
            q = P - Z.time * 1e3, Z.time = P /= 1e3, K += X + (X >= C ? 4 : C - X), F = 1;
            if (N || (U = G($)), F) for (Y = 0; Y < J.length; Y++) J[Y](P, q, L, D);
        };
        return Z = {
            time: 0,
            frame: 0,
            tick: function() {
                W(!0);
            },
            deltaRatio: function(D) {
                return q / (1e3 / (D || 60));
            },
            wake: function() {
                if (XD) {
                    if (!_Z && pZ()) NI = _Z = window, lZ = NI.document || {}, PE.gsap = d0, (NI.gsapVersions || (NI.gsapVersions = [])).push(d0.version), 
                    FD(nU || NI.GreenSockGlobals || !NI.gsap && NI || {}), bD.forEach(hD);
                    H = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame, U && Z.sleep(), 
                    G = H || function(D) {
                        return setTimeout(D, K - Z.time * 1e3 + 1 | 0);
                    }, aJ = 1, W(2);
                }
            },
            sleep: function() {
                (H ? cancelAnimationFrame : clearTimeout)(U), aJ = 0, G = nJ;
            },
            lagSmoothing: function(D, R) {
                Q = D || 1 / 0, B = Math.min(R || 33, Q);
            },
            fps: function(D) {
                C = 1e3 / (D || 240), K = Z.time * 1e3 + C;
            },
            add: function(D, R, N) {
                var X = R ? function(F, P, L, z) {
                    D(F, P, L, z), Z.remove(X);
                } : D;
                return Z.remove(D), J[N ? "unshift" : "push"](X), OK(), X;
            },
            remove: function(D, R) {
                ~(R = J.indexOf(D)) && J.splice(R, 1) && Y >= R && Y--;
            },
            _listeners: J
        }, Z;
    }(), aQ = {}, pV = /^[\d.\-M][\d.\-,\s]/, mV = /["']/g;
    EE("Linear,Quad,Cubic,Quart,Quint,Strong", function(A, Q) {
        var B = Q < 5 ? Q + 1 : Q;
        M8(A + ",Power" + (B - 1), Q ? function(E) {
            return Math.pow(E, B);
        } : function(E) {
            return E;
        }, function(E) {
            return 1 - Math.pow(1 - E, B);
        }, function(E) {
            return E < .5 ? Math.pow(E * 2, B) / 2 : 1 - Math.pow((1 - E) * 2, B) / 2;
        });
    });
    aQ.Linear.easeNone = aQ.none = aQ.Linear.easeIn;
    M8("Elastic", kZ("in"), kZ("out"), kZ());
    (function(A, Q) {
        var B = 1 / Q, E = 2 * B, I = 2.5 * B, C = function(J) {
            return J < B ? A * J * J : J < E ? A * Math.pow(J - 1.5 / Q, 2) + .75 : J < I ? A * (J -= 2.25 / Q) * J + .9375 : A * Math.pow(J - 2.625 / Q, 2) + .984375;
        };
        M8("Bounce", function(K) {
            return 1 - C(1 - K);
        }, C);
    })(7.5625, 2.75);
    M8("Expo", function(A) {
        return Math.pow(2, 10 * (A - 1)) * A + A * A * A * A * A * A * (1 - A);
    });
    M8("Circ", function(A) {
        return -(DD(1 - A * A) - 1);
    });
    M8("Sine", function(A) {
        return A === 1 ? 1 : -FV(A * RV) + 1;
    });
    M8("Back", wZ("in"), wZ("out"), wZ());
    aQ.SteppedEase = aQ.steps = PE.SteppedEase = {
        config: function(Q, B) {
            if (Q === void 0) Q = 1;
            var E = 1 / Q, I = Q + (B ? 0 : 1), C = B ? 1 : 0, K = 1 - MB;
            return function(J) {
                return ((I * eJ(0, K, J) | 0) + C) * E;
            };
        }
    };
    RK.ease = aQ["quad.out"];
    EE("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(A) {
        return oZ += A + "," + A + "Params,";
    });
    rJ = function() {
        function A(B) {
            if (this.vars = B, this._delay = +B.delay || 0, this._repeat = B.repeat === 1 / 0 ? -2 : B.repeat || 0) this._rDelay = B.repeatDelay || 0, 
            this._yoyo = !!B.yoyo || !!B.yoyoEase;
            if (this._ts = 1, NK(this, +B.duration, 1, 1), this.data = B.data, dB) this._ctx = dB, 
            dB.data.push(this);
            aJ || RE.wake();
        }
        var Q = A.prototype;
        return Q.delay = function(E) {
            if (E || E === 0) return this.parent && this.parent.smoothChildTiming && this.startTime(this._start + E - this._delay), 
            this._delay = E, this;
            return this._delay;
        }, Q.duration = function(E) {
            return arguments.length ? this.totalDuration(this._repeat > 0 ? E + (E + this._rDelay) * this._repeat : E) : this.totalDuration() && this._dur;
        }, Q.totalDuration = function(E) {
            if (!arguments.length) return this._tDur;
            return this._dirty = 0, NK(this, this._repeat < 0 ? E : (E - this._repeat * this._rDelay) / (this._repeat + 1));
        }, Q.totalTime = function(E, I) {
            if (OK(), !arguments.length) return this._tTime;
            var C = this._dp;
            if (C && C.smoothChildTiming && this._ts) {
                E6(this, E), !C._dp || C.parent || kD(C, this);
                while (C && C.parent) {
                    if (C.parent._time !== C._start + (C._ts >= 0 ? C._tTime / C._ts : (C.totalDuration() - C._tTime) / -C._ts)) C.totalTime(C._tTime, !0);
                    C = C.parent;
                }
                if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && E < this._tDur || this._ts < 0 && E > 0 || !this._tDur && !E)) OI(this._dp, this, this._start - this._delay);
            }
            if (this._tTime !== E || !this._dur && !I || this._initted && Math.abs(this._zTime) === MB || !E && !this._initted && (this.add || this._ptLookup)) this._ts || (this._pTime = E), 
            MD(this, E, I);
            return this;
        }, Q.time = function(E, I) {
            return arguments.length ? this.totalTime(Math.min(this.totalDuration(), E + GD(this)) % (this._dur + this._rDelay) || (E ? this._dur : 0), I) : this._time;
        }, Q.totalProgress = function(E, I) {
            return arguments.length ? this.totalTime(this.totalDuration() * E, I) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
        }, Q.progress = function(E, I) {
            return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - E : E) + GD(this), I) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
        }, Q.iteration = function(E, I) {
            var C = this.duration() + this._rDelay;
            return arguments.length ? this.totalTime(this._time + (E - 1) * C, I) : this._repeat ? FK(this._tTime, C) + 1 : 1;
        }, Q.timeScale = function(E, I) {
            if (!arguments.length) return this._rts === -MB ? 0 : this._rts;
            if (this._rts === E) return this;
            var C = this.parent && this._ts ? tU(this.parent._time, this) : this._tTime;
            return this._rts = +E || 0, this._ts = this._ps || E === -MB ? 0 : this._rts, this.totalTime(eJ(-Math.abs(this._delay), this.totalDuration(), C), I !== !1), 
            B6(this), wV(this);
        }, Q.paused = function(E) {
            if (!arguments.length) return this._ps;
            if (this._ps !== E) if (this._ps = E, E) this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), 
            this._ts = this._act = 0; else OK(), this._ts = this._rts, this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== MB && (this._tTime -= MB));
            return this;
        }, Q.startTime = function(E) {
            if (arguments.length) {
                this._start = E;
                var I = this.parent || this._dp;
                return I && (I._sort || !this.parent) && OI(I, this, E - this._delay), this;
            }
            return this._start;
        }, Q.endTime = function(E) {
            return this._start + (XE(E) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
        }, Q.rawTime = function(E) {
            var I = this.parent || this._dp;
            return !I ? this._tTime : E && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : tU(I.rawTime(E), this);
        }, Q.revert = function(E) {
            if (E === void 0) E = LV;
            var I = j0;
            if (j0 = E, aZ(this)) this.timeline && this.timeline.revert(E), this.totalTime(-.01, E.suppressEvents);
            return this.data !== "nested" && E.kill !== !1 && this.kill(), j0 = I, this;
        }, Q.globalTime = function(E) {
            var I = this, C = arguments.length ? E : I.rawTime();
            while (I) C = I._start + C / (Math.abs(I._ts) || 1), I = I._dp;
            return !this.parent && this._sat ? this._sat.globalTime(E) : C;
        }, Q.repeat = function(E) {
            if (arguments.length) return this._repeat = E === 1 / 0 ? -2 : E, ZD(this);
            return this._repeat === -2 ? 1 / 0 : this._repeat;
        }, Q.repeatDelay = function(E) {
            if (arguments.length) {
                var I = this._time;
                return this._rDelay = E, ZD(this), I ? this.time(I) : this;
            }
            return this._rDelay;
        }, Q.yoyo = function(E) {
            if (arguments.length) return this._yoyo = E, this;
            return this._yoyo;
        }, Q.seek = function(E, I) {
            return this.totalTime(gE(this, E), XE(I));
        }, Q.restart = function(E, I) {
            return this.play().totalTime(E ? -this._delay : 0, XE(I)), this._dur || (this._zTime = -MB), 
            this;
        }, Q.play = function(E, I) {
            return E != null && this.seek(E, I), this.reversed(!1).paused(!1);
        }, Q.reverse = function(E, I) {
            return E != null && this.seek(E || this.totalDuration(), I), this.reversed(!0).paused(!1);
        }, Q.pause = function(E, I) {
            return E != null && this.seek(E, I), this.paused(!0);
        }, Q.resume = function() {
            return this.paused(!1);
        }, Q.reversed = function(E) {
            if (arguments.length) return !!E !== this.reversed() && this.timeScale(-this._rts || (E ? -MB : 0)), 
            this;
            return this._rts < 0;
        }, Q.invalidate = function() {
            return this._initted = this._act = 0, this._zTime = -MB, this;
        }, Q.isActive = function() {
            var C, E = this.parent || this._dp, I = this._start;
            return !!(!E || this._ts && this._initted && E.isActive() && (C = E.rawTime(!0)) >= I && C < this.endTime(!0) - MB);
        }, Q.eventCallback = function(E, I, C) {
            var K = this.vars;
            if (arguments.length > 1) {
                if (!I) delete K[E]; else K[E] = I, C && (K[E + "Params"] = C), E === "onUpdate" && (this._onUpdate = I);
                return this;
            }
            return K[E];
        }, Q.then = function(E) {
            var I = this;
            return new Promise(function(C) {
                var K = iB(E) ? E : VD, J = function() {
                    var G = I.then;
                    I.then = null, iB(K) && (K = K(I)) && (K.then || K === I) && (I.then = G), C(K), 
                    I.then = G;
                };
                if (I._initted && I.totalProgress() === 1 && I._ts >= 0 || !I._tTime && I._ts < 0) J(); else I._prom = J;
            });
        }, Q.kill = function() {
            mJ(this);
        }, A;
    }();
    NE(rJ.prototype, {
        _time: 0,
        _start: 0,
        _end: 0,
        _tTime: 0,
        _tDur: 0,
        _dirty: 0,
        _repeat: 0,
        _yoyo: !1,
        parent: null,
        _initted: !1,
        _rDelay: 0,
        _ts: 1,
        _dp: 0,
        ratio: 0,
        _zTime: -MB,
        _prom: 0,
        _ps: !1,
        _rts: 1
    });
    T0 = function(A) {
        $D(Q, A);
        function Q(E, I) {
            var C;
            if (E === void 0) E = {};
            return C = A.call(this, E) || this, C.labels = {}, C.smoothChildTiming = !!E.smoothChildTiming, 
            C.autoRemoveChildren = !!E.autoRemoveChildren, C._sort = XE(E.sortChildren), mB && OI(E.parent || mB, pI(C), I), 
            E.reversed && C.reverse(), E.paused && C.paused(!0), E.scrollTrigger && wD(pI(C), E.scrollTrigger), 
            C;
        }
        var B = Q.prototype;
        return B.to = function(I, C, K) {
            return sJ(0, arguments, this), this;
        }, B.from = function(I, C, K) {
            return sJ(1, arguments, this), this;
        }, B.fromTo = function(I, C, K, J) {
            return sJ(2, arguments, this), this;
        }, B.set = function(I, C, K) {
            return C.duration = 0, C.parent = this, lJ(C).repeatDelay || (C.repeat = 0), C.immediateRender = !!C.immediateRender, 
            new eB(I, C, gE(this, K), 1), this;
        }, B.call = function(I, C, K) {
            return OI(this, eB.delayedCall(0, I, C), K);
        }, B.staggerTo = function(I, C, K, J, U, G, H) {
            return K.duration = C, K.stagger = K.stagger || J, K.onComplete = G, K.onCompleteParams = H, 
            K.parent = this, new eB(I, K, gE(this, U)), this;
        }, B.staggerFrom = function(I, C, K, J, U, G, H) {
            return K.runBackwards = 1, lJ(K).immediateRender = XE(K.immediateRender), this.staggerTo(I, C, K, J, U, G, H);
        }, B.staggerFromTo = function(I, C, K, J, U, G, H, Z) {
            return J.startAt = K, lJ(J).immediateRender = XE(J.immediateRender), this.staggerTo(I, C, J, U, G, H, Z);
        }, B.render = function(I, C, K) {
            var q, Y, W, $, D, R, N, X, F, P, L, z, J = this._time, U = this._dirty ? this.totalDuration() : this._tDur, G = this._dur, H = I <= 0 ? 0 : B0(I), Z = this._zTime < 0 !== I < 0 && (this._initted || !G);
            if (this !== mB && H > U && I >= 0 && (H = U), H !== this._tTime || K || Z) {
                if (J !== this._time && G) H += this._time - J, I += this._time - J;
                if (q = H, F = this._start, X = this._ts, R = !X, Z) G || (J = this._zTime), (I || !C) && (this._zTime = I);
                if (this._repeat) {
                    if (L = this._yoyo, D = G + this._rDelay, this._repeat < -1 && I < 0) return this.totalTime(D * 100 + I, C, K);
                    if (q = B0(H % D), H === U) $ = this._repeat, q = G; else {
                        if (P = B0(H / D), $ = ~~P, $ && $ === P) q = G, $--;
                        q > G && (q = G);
                    }
                    if (P = FK(this._tTime, D), !J && this._tTime && P !== $ && this._tTime - P * D - this._dur <= 0 && (P = $), 
                    L && $ & 1) q = G - q, z = 1;
                    if ($ !== P && !this._lock) {
                        var T = L && P & 1, V = T === (L && $ & 1);
                        if ($ < P && (T = !T), J = T ? 0 : H % G ? G : H, this._lock = 1, this.render(J || (z ? 0 : B0($ * D)), C, !G)._lock = 0, 
                        this._tTime = H, !C && this.parent && wE(this, "onRepeat"), this.vars.repeatRefresh && !z && (this.invalidate()._lock = 1), 
                        J && J !== this._time || R !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
                        if (G = this._dur, U = this._tDur, V) this._lock = 2, J = T ? G : -1e-4, this.render(J, !0), 
                        this.vars.repeatRefresh && !z && this.invalidate();
                        if (this._lock = 0, !this._ts && !R) return this;
                        dD(this, z);
                    }
                }
                if (this._hasPause && !this._forcing && this._lock < 2) if (N = jV(this, B0(J), B0(q)), 
                N) H -= q - (q = N._start);
                if (this._tTime = H, this._time = q, this._act = !X, !this._initted) this._onUpdate = this.vars.onUpdate, 
                this._initted = 1, this._zTime = I, J = 0;
                if (!J && H && !C && !P) if (wE(this, "onStart"), this._tTime !== H) return this;
                if (q >= J && I >= 0) {
                    Y = this._first;
                    while (Y) {
                        if (W = Y._next, (Y._act || q >= Y._start) && Y._ts && N !== Y) {
                            if (Y.parent !== this) return this.render(I, C, K);
                            if (Y.render(Y._ts > 0 ? (q - Y._start) * Y._ts : (Y._dirty ? Y.totalDuration() : Y._tDur) + (q - Y._start) * Y._ts, C, K), 
                            q !== this._time || !this._ts && !R) {
                                N = 0, W && (H += this._zTime = -MB);
                                break;
                            }
                        }
                        Y = W;
                    }
                } else {
                    Y = this._last;
                    var O = I < 0 ? I : q;
                    while (Y) {
                        if (W = Y._prev, (Y._act || O <= Y._end) && Y._ts && N !== Y) {
                            if (Y.parent !== this) return this.render(I, C, K);
                            if (Y.render(Y._ts > 0 ? (O - Y._start) * Y._ts : (Y._dirty ? Y.totalDuration() : Y._tDur) + (O - Y._start) * Y._ts, C, K || j0 && aZ(Y)), 
                            q !== this._time || !this._ts && !R) {
                                N = 0, W && (H += this._zTime = O ? -MB : MB);
                                break;
                            }
                        }
                        Y = W;
                    }
                }
                if (N && !C) if (this.pause(), N.render(q >= J ? 0 : -MB)._zTime = q >= J ? 1 : -1, 
                this._ts) return this._start = F, B6(this), this.render(I, C, K);
                if (this._onUpdate && !C && wE(this, "onUpdate", !0), H === U && this._tTime >= this.totalDuration() || !H && J) if (F === this._start || Math.abs(X) !== Math.abs(this._ts)) if (!this._lock) if ((I || !G) && (H === U && this._ts > 0 || !H && this._ts < 0) && SC(this, 1), 
                !C && !(I < 0 && !J) && (H || J || !U)) wE(this, H === U && I >= 0 ? "onComplete" : "onReverseComplete", !0), 
                this._prom && !(H < U && this.timeScale() > 0) && this._prom();
            }
            return this;
        }, B.add = function(I, C) {
            var K = this;
            if (cI(C) || (C = gE(this, C, I)), !(I instanceof rJ)) {
                if (u0(I)) return I.forEach(function(J) {
                    return K.add(J, C);
                }), this;
                if (Z0(I)) return this.addLabel(I, C);
                if (iB(I)) I = eB.delayedCall(0, I); else return this;
            }
            return this !== I ? OI(this, I, C) : this;
        }, B.getChildren = function(I, C, K, J) {
            if (I === void 0) I = !0;
            if (C === void 0) C = !0;
            if (K === void 0) K = !0;
            if (J === void 0) J = -uE;
            var U = [], G = this._first;
            while (G) {
                if (G._start >= J) if (G instanceof eB) C && U.push(G); else K && U.push(G), I && U.push.apply(U, G.getChildren(!0, C, K));
                G = G._next;
            }
            return U;
        }, B.getById = function(I) {
            var C = this.getChildren(1, 1, 1), K = C.length;
            while (K--) if (C[K].vars.id === I) return C[K];
        }, B.remove = function(I) {
            if (Z0(I)) return this.removeLabel(I);
            if (iB(I)) return this.killTweensOf(I);
            if (I.parent === this && tJ(this, I), I === this._recent) this._recent = this._last;
            return R8(this);
        }, B.totalTime = function(I, C) {
            if (!arguments.length) return this._tTime;
            if (this._forcing = 1, !this._dp && this._ts) this._start = B0(RE.time - (this._ts > 0 ? I / this._ts : (this.totalDuration() - I) / -this._ts));
            return A.prototype.totalTime.call(this, I, C), this._forcing = 0, this;
        }, B.addLabel = function(I, C) {
            return this.labels[I] = gE(this, C), this;
        }, B.removeLabel = function(I) {
            return delete this.labels[I], this;
        }, B.addPause = function(I, C, K) {
            var J = eB.delayedCall(0, C || nJ, K);
            return J.data = "isPause", this._hasPause = 1, OI(this, J, gE(this, I));
        }, B.removePause = function(I) {
            var C = this._first;
            I = gE(this, I);
            while (C) {
                if (C._start === I && C.data === "isPause") SC(C);
                C = C._next;
            }
        }, B.killTweensOf = function(I, C, K) {
            var J = this.getTweensOf(I, K), U = J.length;
            while (U--) kC !== J[U] && J[U].kill(I, C);
            return this;
        }, B.getTweensOf = function(I, C) {
            var H, K = [], J = dE(I), U = this._first, G = cI(C);
            while (U) {
                if (U instanceof eB) {
                    if (VV(U._targets, J) && (G ? (!kC || U._initted && U._ts) && U.globalTime(0) <= C && U.globalTime(U.totalDuration()) > C : !C || U.isActive())) K.push(U);
                } else if ((H = U.getTweensOf(J, C)).length) K.push.apply(K, H);
                U = U._next;
            }
            return K;
        }, B.tweenTo = function(I, C) {
            C = C || {};
            var Y, K = this, J = gE(K, I), U = C, G = U.startAt, H = U.onStart, Z = U.onStartParams, q = U.immediateRender, W = eB.to(K, NE({
                ease: C.ease || "none",
                lazy: !1,
                immediateRender: !1,
                time: J,
                overwrite: "auto",
                duration: C.duration || Math.abs((J - (G && "time" in G ? G.time : K._time)) / K.timeScale()) || MB,
                onStart: function() {
                    if (K.pause(), !Y) {
                        var D = C.duration || Math.abs((J - (G && "time" in G ? G.time : K._time)) / K.timeScale());
                        W._dur !== D && NK(W, D, 0, 1).render(W._time, !0, !0), Y = 1;
                    }
                    H && H.apply(W, Z || []);
                }
            }, C));
            return q ? W.render(0) : W;
        }, B.tweenFromTo = function(I, C, K) {
            return this.tweenTo(C, NE({
                startAt: {
                    time: gE(this, I)
                }
            }, K));
        }, B.recent = function() {
            return this._recent;
        }, B.nextLabel = function(I) {
            if (I === void 0) I = this._time;
            return HD(this, gE(this, I));
        }, B.previousLabel = function(I) {
            if (I === void 0) I = this._time;
            return HD(this, gE(this, I), 1);
        }, B.currentLabel = function(I) {
            return arguments.length ? this.seek(I, !0) : this.previousLabel(this._time + MB);
        }, B.shiftChildren = function(I, C, K) {
            if (K === void 0) K = 0;
            var G, J = this._first, U = this.labels;
            while (J) {
                if (J._start >= K) J._start += I, J._end += I;
                J = J._next;
            }
            if (C) for (G in U) if (U[G] >= K) U[G] += I;
            return R8(this);
        }, B.invalidate = function(I) {
            var C = this._first;
            this._lock = 0;
            while (C) C.invalidate(I), C = C._next;
            return A.prototype.invalidate.call(this, I);
        }, B.clear = function(I) {
            if (I === void 0) I = !0;
            var K, C = this._first;
            while (C) K = C._next, this.remove(C), C = K;
            return this._dp && (this._time = this._tTime = this._pTime = 0), I && (this.labels = {}), 
            R8(this);
        }, B.totalDuration = function(I) {
            var G, H, Z, C = 0, K = this, J = K._last, U = uE;
            if (arguments.length) return K.timeScale((K._repeat < 0 ? K.duration() : K.totalDuration()) / (K.reversed() ? -I : I));
            if (K._dirty) {
                Z = K.parent;
                while (J) {
                    if (G = J._prev, J._dirty && J.totalDuration(), H = J._start, H > U && K._sort && J._ts && !K._lock) K._lock = 1, 
                    OI(K, J, H - J._delay, 1)._lock = 0; else U = H;
                    if (H < 0 && J._ts) {
                        if (C -= H, !Z && !K._dp || Z && Z.smoothChildTiming) K._start += H / K._ts, K._time -= H, 
                        K._tTime -= H;
                        K.shiftChildren(-H, !1, -1 / 0), U = 0;
                    }
                    J._end > C && J._ts && (C = J._end), J = G;
                }
                NK(K, K === mB && K._time > C ? K._time : C, 1, 1), K._dirty = 0;
            }
            return K._tDur;
        }, Q.updateRoot = function(I) {
            if (mB._ts) MD(mB, tU(I, mB)), OD = RE.frame;
            if (RE.frame >= JD) {
                JD += FE.autoSleep || 120;
                var C = mB._first;
                if (!C || !C._ts) if (FE.autoSleep && RE._listeners.length < 2) {
                    while (C && !C._ts) C = C._next;
                    C || RE.sleep();
                }
            }
        }, Q;
    }(rJ);
    NE(T0.prototype, {
        _lock: 0,
        _hasPause: 0,
        _forcing: 0
    });
    mD = oZ + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert", cD = {};
    EE(mD + ",id,stagger,delay,duration,paused,scrollTrigger", function(A) {
        return cD[A] = 1;
    });
    eB = function(A) {
        $D(Q, A);
        function Q(E, I, C, K) {
            var J;
            if (typeof I === "number") C.duration = I, I = C, C = null;
            J = A.call(this, K ? I : lJ(I)) || this;
            var F, P, L, z, T, V, O, x, U = J.vars, G = U.duration, H = U.delay, Z = U.immediateRender, q = U.stagger, Y = U.overwrite, W = U.keyframes, $ = U.defaults, D = U.scrollTrigger, R = U.yoyoEase, N = I.parent || mB, X = (u0(E) || WD(E) ? cI(E[0]) : "length" in I) ? [ E ] : dE(E);
            if (J._targets = X.length ? iZ(X) : iJ("GSAP target " + E + " not found. https://gsap.com", !FE.nullTargetWarn) || [], 
            J._ptLookup = [], J._overwrite = Y, W || q || lU(G) || lU(H)) {
                if (I = J.vars, F = J.timeline = new T0({
                    data: "nested",
                    defaults: $ || {},
                    targets: N && N.data === "nested" ? N.vars.targets : X
                }), F.kill(), F.parent = F._dp = pI(J), F._start = 0, q || lU(G) || lU(H)) {
                    if (z = X.length, O = q && jD(q), MI(q)) for (T in q) if (~mD.indexOf(T)) x || (x = {}), 
                    x[T] = q[T];
                    for (P = 0; P < z; P++) {
                        if (L = rU(I, cD), L.stagger = 0, R && (L.yoyoEase = R), x && XK(L, x), V = X[P], 
                        L.duration = +oJ(G, pI(J), P, V, X), L.delay = (+oJ(H, pI(J), P, V, X) || 0) - J._delay, 
                        !q && z === 1 && L.delay) J._delay = H = L.delay, J._start += H, L.delay = 0;
                        F.to(V, L, O ? O(P, V, X) : 0), F._ease = aQ.none;
                    }
                    F.duration() ? G = H = 0 : J.timeline = 0;
                } else if (W) {
                    lJ(NE(F.vars.defaults, {
                        ease: "none"
                    })), F._ease = X8(W.ease || I.ease || "none");
                    var h, p, i, j = 0;
                    if (u0(W)) W.forEach(function(c) {
                        return F.to(X, c, ">");
                    }), F.duration(); else {
                        L = {};
                        for (T in W) T === "ease" || T === "easeEach" || rV(T, W[T], L, W.easeEach);
                        for (T in L) {
                            h = L[T].sort(function(c, t) {
                                return c.t - t.t;
                            }), j = 0;
                            for (P = 0; P < h.length; P++) p = h[P], i = {
                                ease: p.e,
                                duration: (p.t - (P ? h[P - 1].t : 0)) / 100 * G
                            }, i[T] = p.v, F.to(X, i, j), j += i.duration;
                        }
                        F.duration() < G && F.to({}, {
                            duration: G - F.duration()
                        });
                    }
                }
                G || J.duration(G = F.duration());
            } else J.timeline = 0;
            if (Y === !0 && !dZ) kC = pI(J), mB.killTweensOf(X), kC = 0;
            if (OI(N, pI(J), C), I.reversed && J.reverse(), I.paused && J.paused(!0), Z || !G && !W && J._start === B0(N._time) && XE(Z) && PV(pI(J)) && N.data !== "nested") J._tTime = -MB, 
            J.render(Math.max(0, -H) || 0);
            return D && wD(pI(J), D), J;
        }
        var B = Q.prototype;
        return B.render = function(I, C, K) {
            var q, Y, W, $, D, R, N, X, F, J = this._time, U = this._tDur, G = this._dur, H = I < 0, Z = I > U - MB && !H ? U : I < MB ? 0 : I;
            if (!G) TV(this, I, C, K); else if (Z !== this._tTime || !I || K || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== H || this._lazy) {
                if (q = Z, X = this.timeline, this._repeat) {
                    if ($ = G + this._rDelay, this._repeat < -1 && H) return this.totalTime($ * 100 + I, C, K);
                    if (q = B0(Z % $), Z === U) W = this._repeat, q = G; else if (D = B0(Z / $), W = ~~D, 
                    W && W === D) q = G, W--; else if (q > G) q = G;
                    if (R = this._yoyo && W & 1, R) F = this._yEase, q = G - q;
                    if (D = FK(this._tTime, $), q === J && !K && this._initted && W === D) return this._tTime = Z, 
                    this;
                    if (W !== D) if (X && this._yEase && dD(X, R), this.vars.repeatRefresh && !R && !this._lock && q !== $ && this._initted) this._lock = K = 1, 
                    this.render(B0($ * W), !0).invalidate()._lock = 0;
                }
                if (!this._initted) {
                    if (PD(this, H ? I : q, K, C, Z)) return this._tTime = 0, this;
                    if (J !== this._time && !(K && this.vars.repeatRefresh && W !== D)) return this;
                    if (G !== this._dur) return this.render(I, C, K);
                }
                if (this._tTime = Z, this._time = q, !this._act && this._ts) this._act = 1, this._lazy = 0;
                if (this.ratio = N = (F || this._ease)(q / G), this._from) this.ratio = N = 1 - N;
                if (!J && Z && !C && !D) if (wE(this, "onStart"), this._tTime !== Z) return this;
                Y = this._pt;
                while (Y) Y.r(N, Y.d), Y = Y._next;
                if (X && X.render(I < 0 ? I : X._dur * X._ease(q / this._dur), C, K) || this._startAt && (this._zTime = I), 
                this._onUpdate && !C) H && xZ(this, I, C, K), wE(this, "onUpdate");
                if (this._repeat && W !== D && this.vars.onRepeat && !C && this.parent && wE(this, "onRepeat"), 
                (Z === this._tDur || !Z) && this._tTime === Z) if (H && !this._onUpdate && xZ(this, I, !0, !0), 
                (I || !G) && (Z === this._tDur && this._ts > 0 || !Z && this._ts < 0) && SC(this, 1), 
                !C && !(H && !J) && (Z || J || R)) wE(this, Z === U ? "onComplete" : "onReverseComplete", !0), 
                this._prom && !(Z < U && this.timeScale() > 0) && this._prom();
            }
            return this;
        }, B.targets = function() {
            return this._targets;
        }, B.invalidate = function(I) {
            return (!I || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, 
            this._ptLookup = [], this.timeline && this.timeline.invalidate(I), A.prototype.invalidate.call(this, I);
        }, B.resetTo = function(I, C, K, J, U) {
            aJ || RE.wake(), this._ts || this.play();
            var H, G = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
            if (this._initted || Q7(this, G), H = this._ease(G / this._dur), nV(this, I, C, K, J, H, G, U)) return this.resetTo(I, C, K, J, 1);
            return E6(this, 0), this.parent || zD(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), 
            this.render(0);
        }, B.kill = function(I, C) {
            if (C === void 0) C = "all";
            if (!I && (!C || C === "all")) return this._lazy = this._pt = 0, this.parent ? mJ(this) : this.scrollTrigger && this.scrollTrigger.kill(!!j0), 
            this;
            if (this.timeline) {
                var K = this.timeline.totalDuration();
                return this.timeline.killTweensOf(I, C, kC && kC.vars.overwrite !== !0)._first || mJ(this), 
                this.parent && K !== this.timeline.totalDuration() && NK(this, this._dur * this.timeline._tDur / K, 0, 1), 
                this;
            }
            var Z, q, Y, W, $, D, R, J = this._targets, U = I ? dE(I) : J, G = this._ptLookup, H = this._pt;
            if ((!C || C === "all") && kV(J, U)) return C === "all" && (this._pt = 0), mJ(this);
            if (Z = this._op = this._op || [], C !== "all") {
                if (Z0(C)) $ = {}, EE(C, function(N) {
                    return $[N] = 1;
                }), C = $;
                C = aV(J, C);
            }
            R = J.length;
            while (R--) if (~U.indexOf(J[R])) {
                if (q = G[R], C === "all") Z[R] = C, W = q, Y = {}; else Y = Z[R] = Z[R] || {}, 
                W = C;
                for ($ in W) {
                    if (D = q && q[$], D) {
                        if (!("kill" in D.d) || D.d.kill($) === !0) tJ(this, D, "_pt");
                        delete q[$];
                    }
                    if (Y !== "all") Y[$] = 1;
                }
            }
            return this._initted && !this._pt && H && mJ(this), this;
        }, Q.to = function(I, C) {
            return new Q(I, C, arguments[2]);
        }, Q.from = function(I, C) {
            return sJ(1, arguments);
        }, Q.delayedCall = function(I, C, K, J) {
            return new Q(C, 0, {
                immediateRender: !1,
                lazy: !1,
                overwrite: !1,
                delay: I,
                onComplete: C,
                onReverseComplete: C,
                onCompleteParams: K,
                onReverseCompleteParams: K,
                callbackScope: J
            });
        }, Q.fromTo = function(I, C, K) {
            return sJ(2, arguments);
        }, Q.set = function(I, C) {
            return C.duration = 0, C.repeatDelay || (C.repeat = 0), new Q(I, C);
        }, Q.killTweensOf = function(I, C, K) {
            return mB.killTweensOf(I, C, K);
        }, Q;
    }(rJ);
    NE(eB.prototype, {
        _targets: [],
        _lazy: 0,
        _startAt: 0,
        _op: 0,
        _onInit: 0
    });
    EE("staggerTo,staggerFrom,staggerFromTo", function(A) {
        eB[A] = function() {
            var Q = new T0, B = bZ.call(arguments, 0);
            return B.splice(A === "staggerFromTo" ? 5 : 4, 0, 0), Q[A].apply(Q, B);
        };
    });
    IE = function() {
        function A(B, E, I, C, K, J, U, G, H) {
            if (this.t = E, this.s = C, this.c = K, this.p = I, this.r = J || sD, this.d = U || this, 
            this.set = G || B7, this.pr = H || 0, this._next = B, B) B._prev = this;
        }
        var Q = A.prototype;
        return Q.modifier = function(E, I, C) {
            this.mSet = this.mSet || this.set, this.set = Ez, this.m = E, this.mt = C, this.tween = I;
        }, A;
    }();
    EE(oZ + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(A) {
        return sZ[A] = 1;
    });
    PE.TweenMax = PE.TweenLite = eB;
    PE.TimelineLite = PE.TimelineMax = T0;
    mB = new T0({
        sortChildren: !1,
        defaults: RK,
        autoRemoveChildren: !0,
        id: "root",
        smoothChildTiming: !0
    });
    FE.stringFilter = rZ;
    F8 = [], iU = {}, Iz = [], oD = function() {
        function A(B, E) {
            this.selector = E && hZ(E), this.data = [], this._r = [], this.isReverted = !1, 
            this.id = Cz++, B && this.add(B);
        }
        var Q = A.prototype;
        return Q.add = function(E, I, C) {
            if (iB(E)) C = I, I = E, E = iB;
            var K = this, J = function() {
                var Z, G = dB, H = K.selector;
                return G && G !== K && G.data.push(K), C && (K.selector = hZ(C)), dB = K, Z = I.apply(K, arguments), 
                iB(Z) && K._r.push(Z), dB = G, K.selector = H, K.isReverted = !1, Z;
            };
            return K.last = J, E === iB ? J(K, function(U) {
                return K.add(null, U);
            }) : E ? K[E] = J : J;
        }, Q.ignore = function(E) {
            var I = dB;
            dB = null, E(this), dB = I;
        }, Q.getTweens = function() {
            var E = [];
            return this.data.forEach(function(I) {
                return I instanceof A ? E.push.apply(E, I.getTweens()) : I instanceof eB && !(I.parent && I.parent.data === "nested") && E.push(I);
            }), E;
        }, Q.clear = function() {
            this._r.length = this.data.length = 0;
        }, Q.kill = function(E, I) {
            var C = this;
            if (E) (function() {
                var G, J = C.getTweens(), U = C.data.length;
                while (U--) if (G = C.data[U], G.data === "isFlip") G.revert(), G.getChildren(!0, !0, !1).forEach(function(H) {
                    return J.splice(J.indexOf(H), 1);
                });
                J.map(function(H) {
                    return {
                        g: H._dur || H._delay || H._sat && !H._sat.vars.immediateRender ? H.globalTime(0) : -1 / 0,
                        t: H
                    };
                }).sort(function(H, Z) {
                    return Z.g - H.g || -1 / 0;
                }).forEach(function(H) {
                    return H.t.revert(E);
                }), U = C.data.length;
                while (U--) if (G = C.data[U], G instanceof T0) {
                    if (G.data !== "nested") G.scrollTrigger && G.scrollTrigger.revert(), G.kill();
                } else !(G instanceof eB) && G.revert && G.revert(E);
                C._r.forEach(function(H) {
                    return H(E, C);
                }), C.isReverted = !0;
            })(); else this.data.forEach(function(J) {
                return J.kill && J.kill();
            });
            if (this.clear(), I) {
                var K = F8.length;
                while (K--) F8[K].id === this.id && F8.splice(K, 1);
            }
        }, Q.revert = function(E) {
            this.kill(E || {});
        }, A;
    }(), Kz = function() {
        function A(B) {
            this.contexts = [], this.scope = B, dB && dB.data.push(this);
        }
        var Q = A.prototype;
        return Q.add = function(E, I, C) {
            MI(E) || (E = {
                matches: E
            });
            var U, G, H, K = new oD(0, C || this.scope), J = K.conditions = {};
            dB && !K.selector && (K.selector = dB.selector), this.contexts.push(K), I = K.add("onMatch", I), 
            K.queries = E;
            for (G in E) if (G === "all") H = 1; else if (U = NI.matchMedia(E[G]), U) F8.indexOf(K) < 0 && F8.push(K), 
            (J[G] = U.matches) && (H = 1), U.addListener ? U.addListener(uZ) : U.addEventListener("change", uZ);
            return H && I(K, function(Z) {
                return K.add(null, Z);
            }), this;
        }, Q.revert = function(E) {
            this.kill(E || {});
        }, Q.kill = function(E) {
            this.contexts.forEach(function(I) {
                return I.kill(E, !0);
            });
        }, A;
    }(), eU = {
        registerPlugin: function() {
            for (var Q = arguments.length, B = new Array(Q), E = 0; E < Q; E++) B[E] = arguments[E];
            B.forEach(function(I) {
                return hD(I);
            });
        },
        timeline: function(Q) {
            return new T0(Q);
        },
        getTweensOf: function(Q, B) {
            return mB.getTweensOf(Q, B);
        },
        getProperty: function(Q, B, E, I) {
            Z0(Q) && (Q = dE(Q)[0]);
            var C = PC(Q || {}).get, K = E ? VD : LD;
            return E === "native" && (E = ""), !Q ? Q : !B ? function(J, U, G) {
                return K((WE[J] && WE[J].get || C)(Q, J, U, G));
            } : K((WE[B] && WE[B].get || C)(Q, B, E, I));
        },
        quickSetter: function(Q, B, E) {
            if (Q = dE(Q), Q.length > 1) {
                var I = Q.map(function(H) {
                    return d0.quickSetter(H, B, E);
                }), C = I.length;
                return function(H) {
                    var Z = C;
                    while (Z--) I[Z](H);
                };
            }
            Q = Q[0] || {};
            var K = WE[B], J = PC(Q), U = J.harness && (J.harness.aliases || {})[B] || B, G = K ? function(H) {
                var Z = new K;
                WK._pt = 0, Z.init(Q, E ? H + E : H, WK, 0, [ Q ]), Z.render(1, Z), WK._pt && I7(1, WK);
            } : J.set(Q, U);
            return K ? G : function(H) {
                return G(Q, U, E ? H + E : H, J, 1);
            };
        },
        quickTo: function(Q, B, E) {
            var I, C = d0.to(Q, NE((I = {}, I[B] = "+=0.1", I.paused = !0, I.stagger = 0, I), E || {})), K = function(U, G, H) {
                return C.resetTo(B, U, G, H);
            };
            return K.tween = C, K;
        },
        isTweening: function(Q) {
            return mB.getTweensOf(Q, !0).length > 0;
        },
        defaults: function(Q) {
            return Q && Q.ease && (Q.ease = X8(Q.ease, RK.ease)), UD(RK, Q || {});
        },
        config: function(Q) {
            return UD(FE, Q || {});
        },
        registerEffect: function(Q) {
            var {name: B, effect: E, plugins: I, defaults: C, extendTimeline: K} = Q;
            if ((I || "").split(",").forEach(function(J) {
                return J && !WE[J] && !PE[J] && iJ(B + " effect requires " + J + " plugin.");
            }), VZ[B] = function(J, U, G) {
                return E(dE(J), NE(U || {}, C), G);
            }, K) T0.prototype[B] = function(J, U, G) {
                return this.add(VZ[B](J, MI(U) ? U : (G = U) && {}, this), G);
            };
        },
        registerEase: function(Q, B) {
            aQ[Q] = X8(B);
        },
        parseEase: function(Q, B) {
            return arguments.length ? X8(Q, B) : aQ;
        },
        getById: function(Q) {
            return mB.getById(Q);
        },
        exportRoot: function(Q, B) {
            if (Q === void 0) Q = {};
            var I, C, E = new T0(Q);
            E.smoothChildTiming = XE(Q.smoothChildTiming), mB.remove(E), E._dp = 0, E._time = E._tTime = mB._time, 
            I = mB._first;
            while (I) {
                if (C = I._next, B || !(!I._dur && I instanceof eB && I.vars.onComplete === I._targets[0])) OI(E, I, I._start - I._delay);
                I = C;
            }
            return OI(mB, E, 0), E;
        },
        context: function(Q, B) {
            return Q ? new oD(Q, B) : dB;
        },
        matchMedia: function(Q) {
            return new Kz(Q);
        },
        matchMediaRefresh: function() {
            return F8.forEach(function(Q) {
                var E, I, B = Q.conditions;
                for (I in B) if (B[I]) B[I] = !1, E = 1;
                E && Q.revert();
            }) || uZ();
        },
        addEventListener: function(Q, B) {
            var E = iU[Q] || (iU[Q] = []);
            ~E.indexOf(B) || E.push(B);
        },
        removeEventListener: function(Q, B) {
            var E = iU[Q], I = E && E.indexOf(B);
            I >= 0 && E.splice(I, 1);
        },
        utils: {
            wrap: vV,
            wrapYoyo: gV,
            distribute: jD,
            random: yD,
            snap: _D,
            normalize: hV,
            getUnit: _0,
            clamp: yV,
            splitColor: vD,
            toArray: dE,
            selector: hZ,
            mapRange: fD,
            pipe: fV,
            unitize: bV,
            interpolate: uV,
            shuffle: TD
        },
        install: FD,
        effects: VZ,
        ticker: RE,
        updateRoot: T0.updateRoot,
        plugins: WE,
        globalTimeline: mB,
        core: {
            PropTween: IE,
            globals: ND,
            Tween: eB,
            Timeline: T0,
            Animation: rJ,
            getCache: PC,
            _removeLinkedListItem: tJ,
            reverting: function() {
                return j0;
            },
            context: function(Q) {
                if (Q && dB) dB.data.push(Q), Q._ctx = dB;
                return dB;
            },
            suppressOverwrites: function(Q) {
                return dZ = Q;
            }
        }
    };
    EE("to,from,fromTo,delayedCall,set,killTweensOf", function(A) {
        return eU[A] = eB[A];
    });
    RE.add(T0.updateRoot);
    WK = eU.to({}, {
        duration: 0
    });
    d0 = eU.registerPlugin({
        name: "attr",
        init: function(Q, B, E, I, C) {
            var K, J, U;
            this.tween = E;
            for (K in B) U = Q.getAttribute(K) || "", J = this.add(Q, "setAttribute", (U || 0) + "", B[K], I, C, 0, 0, K), 
            J.op = K, J.b = U, this._props.push(K);
        },
        render: function(Q, B) {
            var E = B._pt;
            while (E) j0 ? E.set(E.t, E.p, E.b, E) : E.r(Q, E.d), E = E._next;
        }
    }, {
        name: "endArray",
        headless: 1,
        init: function(Q, B) {
            var E = B.length;
            while (E--) this.add(Q, E, Q[E] || 0, B[E], 0, 0, 0, 0, 0, 1);
        }
    }, SZ("roundProps", vZ), SZ("modifiers"), SZ("snap", _D)) || eU;
    eB.version = T0.version = d0.version = "3.13.0";
    XD = 1;
    pZ() && OK();
    aQ.Power0, aQ.Power1, aQ.Power2, aQ.Power3, aQ.Power4, aQ.Linear, aQ.Quad, aQ.Cubic, 
    aQ.Quart, aQ.Quint, aQ.Strong, aQ.Elastic, aQ.Back, aQ.SteppedEase, aQ.Bounce, aQ.Sine, 
    aQ.Expo, aQ.Circ;
});

var iD, jC, VK, q7, k8, nD, Y7, sI, z8, zK, LK, $7, Sz, Tz, LI, OE, UW, rD, AW, pz, QW, C6, Q1, HW, W7, Pz = function() {
    return typeof window !== "undefined";
}, aD = 1e8, U7 = function(Q, B) {
    return B.set(B.t, B.p, Math.round((B.s + B.c * Q) * 1e4) / 1e4 + B.u, B);
}, jz = function(Q, B) {
    return B.set(B.t, B.p, Q === 1 ? B.e : Math.round((B.s + B.c * Q) * 1e4) / 1e4 + B.u, B);
}, _z = function(Q, B) {
    return B.set(B.t, B.p, Q ? Math.round((B.s + B.c * Q) * 1e4) / 1e4 + B.u : B.b, B);
}, yz = function(Q, B) {
    var E = B.s + B.c * Q;
    B.set(B.t, B.p, ~~(E + (E < 0 ? -.5 : .5)) + B.u, B);
}, IW = function(Q, B) {
    return B.set(B.t, B.p, Q ? B.e : B.b, B);
}, CW = function(Q, B) {
    return B.set(B.t, B.p, Q !== 1 ? B.b : B.e, B);
}, xz = function(Q, B, E) {
    return Q.style[B] = E;
}, fz = function(Q, B, E) {
    return Q.style.setProperty(B, E);
}, bz = function(Q, B, E) {
    return Q._gsap[B] = E;
}, hz = function(Q, B, E) {
    return Q._gsap.scaleX = Q._gsap.scaleY = E;
}, vz = function(Q, B, E, I, C) {
    var K = Q._gsap;
    K.scaleX = K.scaleY = E, K.renderTransform(C, K);
}, gz = function(Q, B, E, I, C) {
    var K = Q._gsap;
    K[B] = E, K.renderTransform(C, K);
}, cB = "transform", uz = function A(Q, B) {
    var E = this, I = this.target, C = I.style, K = I._gsap;
    if (Q in sI && C) {
        if (this.tfm = this.tfm || {}, Q !== "transform") Q = LI[Q] || Q, ~Q.indexOf(",") ? Q.split(",").forEach(function(J) {
            return E.tfm[J] = lI(I, J);
        }) : this.tfm[Q] = K.x ? K[Q] : lI(I, Q), Q === OE && (this.tfm.zOrigin = K.zOrigin); else return LI.transform.split(",").forEach(function(J) {
            return A.call(E, J, B);
        });
        if (this.props.indexOf(cB) >= 0) return;
        if (K.svg) this.svgo = I.getAttribute("data-svg-origin"), this.props.push(OE, B, "");
        Q = cB;
    }
    (C || B) && this.props.push(Q, B, C[Q]);
}, KW = function(Q) {
    if (Q.translate) Q.removeProperty("translate"), Q.removeProperty("scale"), Q.removeProperty("rotate");
}, dz = function() {
    var C, K, Q = this.props, B = this.target, E = B.style, I = B._gsap;
    for (C = 0; C < Q.length; C += 3) if (!Q[C + 1]) Q[C + 2] ? E[Q[C]] = Q[C + 2] : E.removeProperty(Q[C].substr(0, 2) === "--" ? Q[C] : Q[C].replace($7, "-$1").toLowerCase()); else if (Q[C + 1] === 2) B[Q[C]](Q[C + 2]); else B[Q[C]] = Q[C + 2];
    if (this.tfm) {
        for (K in this.tfm) I[K] = this.tfm[K];
        if (I.svg) I.renderTransform(), B.setAttribute("data-svg-origin", this.svgo || "");
        if (C = Y7(), (!C || !C.isStart) && !E[cB]) {
            if (KW(E), I.zOrigin && E[OE]) E[OE] += " " + I.zOrigin + "px", I.zOrigin = 0, I.renderTransform();
            I.uncache = 1;
        }
    }
}, JW = function(Q, B) {
    var E = {
        target: Q,
        props: [],
        revert: dz,
        save: uz
    };
    return Q._gsap || d0.core.getCache(Q), B && Q.style && Q.nodeType && B.split(",").forEach(function(I) {
        return E.save(I);
    }), E;
}, G7 = function(Q, B) {
    var E = jC.createElementNS ? jC.createElementNS((B || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), Q) : jC.createElement(Q);
    return E && E.style ? E : jC.createElement(Q);
}, pE = function A(Q, B, E) {
    var I = getComputedStyle(Q);
    return I[B] || I.getPropertyValue(B.replace($7, "-$1").toLowerCase()) || I.getPropertyValue(B) || !E && A(Q, kK(B) || B, 1) || "";
}, kK = function(Q, B, E) {
    var I = B || k8, C = I.style, K = 5;
    if (Q in C && !E) return Q;
    Q = Q.charAt(0).toUpperCase() + Q.substr(1);
    while (K-- && !(rD[K] + Q in C)) ;
    return K < 0 ? null : (K === 3 ? "ms" : K >= 0 ? rD[K] : "") + Q;
}, Z7 = function() {
    if (Pz() && window.document) iD = window, jC = iD.document, VK = jC.documentElement, 
    k8 = G7("div") || {
        style: {}
    }, G7("div"), cB = kK(cB), OE = cB + "Origin", k8.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", 
    UW = !!kK("perspective"), Y7 = d0.core.reverting, q7 = 1;
}, tD = function(Q) {
    var C, B = Q.ownerSVGElement, E = G7("svg", B && B.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), I = Q.cloneNode(!0);
    I.style.display = "block", E.appendChild(I), VK.appendChild(E);
    try {
        C = I.getBBox();
    } catch (K) {}
    return E.removeChild(I), VK.removeChild(E), C;
}, eD = function(Q, B) {
    var E = B.length;
    while (E--) if (Q.hasAttribute(B[E])) return Q.getAttribute(B[E]);
}, GW = function(Q) {
    var B, E;
    try {
        B = Q.getBBox();
    } catch (I) {
        B = tD(Q), E = 1;
    }
    return B && (B.width || B.height) || E || (B = tD(Q)), B && !B.width && !B.x && !B.y ? {
        x: +eD(Q, [ "x", "cx", "x1" ]) || 0,
        y: +eD(Q, [ "y", "cy", "y1" ]) || 0,
        width: 0,
        height: 0
    } : B;
}, ZW = function(Q) {
    return !!(Q.getCTM && (!Q.parentNode || Q.ownerSVGElement) && GW(Q));
}, w8 = function(Q, B) {
    if (B) {
        var I, E = Q.style;
        if (B in sI && B !== OE) B = cB;
        if (E.removeProperty) {
            if (I = B.substr(0, 2), I === "ms" || B.substr(0, 6) === "webkit") B = "-" + B;
            E.removeProperty(I === "--" ? B : B.replace($7, "-$1").toLowerCase());
        } else E.removeAttribute(B);
    }
}, _C = function(Q, B, E, I, C, K) {
    var J = new IE(Q._pt, B, E, 0, 1, K ? CW : IW);
    return Q._pt = J, J.b = I, J.e = C, Q._props.push(E), J;
}, yC = function A(Q, B, E, I) {
    var W, $, D, R, C = parseFloat(E) || 0, K = (E + "").trim().substr((C + "").length) || "px", J = k8.style, U = Sz.test(B), G = Q.tagName.toLowerCase() === "svg", H = (G ? "client" : "offset") + (U ? "Width" : "Height"), Z = 100, q = I === "px", Y = I === "%";
    if (I === K || !C || AW[I] || AW[K]) return C;
    if (K !== "px" && !q && (C = A(Q, B, E, "px")), R = Q.getCTM && ZW(Q), (Y || K === "%") && (sI[B] || ~B.indexOf("adius"))) return W = R ? Q.getBBox()[U ? "width" : "height"] : Q[H], 
    nB(Y ? C / W * Z : C / 100 * W);
    if (J[U ? "width" : "height"] = Z + (q ? K : I), $ = I !== "rem" && ~B.indexOf("adius") || I === "em" && Q.appendChild && !G ? Q : Q.parentNode, 
    R) $ = (Q.ownerSVGElement || {}).parentNode;
    if (!$ || $ === jC || !$.appendChild) $ = jC.body;
    if (D = $._gsap, D && Y && D.width && U && D.time === RE.time && !D.uncache) return nB(C / D.width * Z); else {
        if (Y && (B === "height" || B === "width")) {
            var N = Q.style[B];
            Q.style[B] = Z + I, W = Q[H], N ? Q.style[B] = N : w8(Q, B);
        } else (Y || K === "%") && !pz[pE($, "display")] && (J.position = pE(Q, "position")), 
        $ === Q && (J.position = "static"), $.appendChild(k8), W = k8[H], $.removeChild(k8), 
        J.position = "absolute";
        if (U && Y) D = PC($), D.time = RE.time, D.width = $[H];
    }
    return nB(q ? W * C / Z : W && C ? Z / W * C : 0);
}, lI = function(Q, B, E, I) {
    var C;
    if (q7 || Z7(), B in LI && B !== "transform") if (B = LI[B], ~B.indexOf(",")) B = B.split(",")[0];
    if (sI[B] && B !== "transform") C = B1(Q, I), C = B !== "transformOrigin" ? C[B] : C.svg ? C.origin : K6(pE(Q, OE)) + " " + C.zOrigin + "px"; else if (C = Q.style[B], 
    !C || C === "auto" || I || ~(C + "").indexOf("calc(")) C = C6[B] && C6[B](Q, B, E) || pE(Q, B) || nZ(Q, B) || (B === "opacity" ? 1 : 0);
    return E && !~(C + "").trim().indexOf(" ") ? yC(Q, B, C, E) + E : C;
}, mz = function(Q, B, E, I) {
    if (!E || E === "none") {
        var C = kK(B, Q, 1), K = C && pE(Q, C, 1);
        if (K && K !== E) B = C, E = K; else if (B === "borderColor") E = pE(Q, "borderTopColor");
    }
    var H, Z, q, Y, W, $, D, R, N, X, F, P, J = new IE(this._pt, Q.style, B, 0, 1, E7), U = 0, G = 0;
    if (J.b = E, J.e = I, E += "", I += "", I.substring(0, 6) === "var(--") I = pE(Q, I.substring(4, I.indexOf(")")));
    if (I === "auto") $ = Q.style[B], Q.style[B] = I, I = pE(Q, B) || I, $ ? Q.style[B] = $ : w8(Q, B);
    if (H = [ E, I ], rZ(H), E = H[0], I = H[1], q = E.match(N8) || [], P = I.match(N8) || [], 
    P.length) {
        while (Z = N8.exec(I)) {
            if (D = Z[0], N = I.substring(U, Z.index), W) W = (W + 1) % 5; else if (N.substr(-5) === "rgba(" || N.substr(-5) === "hsla(") W = 1;
            if (D !== ($ = q[G++] || "")) {
                if (Y = parseFloat($) || 0, F = $.substr((Y + "").length), D.charAt(1) === "=" && (D = O8(Y, D) + F), 
                R = parseFloat(D), X = D.substr((R + "").length), U = N8.lastIndex - X.length, !X) if (X = X || FE.units[B] || F, 
                U === I.length) I += X, J.e += X;
                if (F !== X) Y = yC(Q, B, $, X) || 0;
                J._pt = {
                    _next: J._pt,
                    p: N || G === 1 ? N : ",",
                    s: Y,
                    c: R - Y,
                    m: W && W < 4 || B === "zIndex" ? Math.round : 0
                };
            }
        }
        J.c = U < I.length ? I.substring(U, I.length) : "";
    } else J.r = B === "display" && I === "none" ? CW : IW;
    return cZ.test(I) && (J.e = 0), this._pt = J, J;
}, cz = function(Q) {
    var B = Q.split(" "), E = B[0], I = B[1] || "50%";
    if (E === "top" || E === "bottom" || I === "left" || I === "right") Q = E, E = I, 
    I = Q;
    return B[0] = QW[E] || E, B[1] = QW[I] || I, B.join(" ");
}, lz = function(Q, B) {
    if (B.tween && B.tween._time === B.tween._dur) {
        var J, U, G, E = B.t, I = E.style, C = B.u, K = E._gsap;
        if (C === "all" || C === !0) I.cssText = "", U = 1; else {
            C = C.split(","), G = C.length;
            while (--G > -1) {
                if (J = C[G], sI[J]) U = 1, J = J === "transformOrigin" ? OE : cB;
                w8(E, J);
            }
        }
        if (U) if (w8(E, cB), K) K.svg && E.removeAttribute("transform"), I.scale = I.rotate = I.translate = "none", 
        B1(E, 1), K.uncache = 1, KW(I);
    }
}, qW = function(Q) {
    return Q === "matrix(1, 0, 0, 1, 0, 0)" || Q === "none" || !Q;
}, BW = function(Q) {
    var B = pE(Q, cB);
    return qW(B) ? Q1 : B.substr(7).match(mZ).map(nB);
}, D7 = function(Q, B) {
    var K, J, U, G, E = Q._gsap || PC(Q), I = Q.style, C = BW(Q);
    if (E.svg && Q.getAttribute("transform")) return U = Q.transform.baseVal.consolidate().matrix, 
    C = [ U.a, U.b, U.c, U.d, U.e, U.f ], C.join(",") === "1,0,0,1,0,0" ? Q1 : C; else if (C === Q1 && !Q.offsetParent && Q !== VK && !E.svg) {
        if (U = I.display, I.display = "block", K = Q.parentNode, !K || !Q.offsetParent && !Q.getBoundingClientRect().width) G = 1, 
        J = Q.nextElementSibling, VK.appendChild(Q);
        if (C = BW(Q), U ? I.display = U : w8(Q, "display"), G) J ? K.insertBefore(Q, J) : K ? K.appendChild(Q) : VK.removeChild(Q);
    }
    return B && C.length > 6 ? [ C[0], C[1], C[4], C[5], C[12], C[13] ] : C;
}, H7 = function(Q, B, E, I, C, K) {
    var L, z, T, V, J = Q._gsap, U = C || D7(Q, !0), G = J.xOrigin || 0, H = J.yOrigin || 0, Z = J.xOffset || 0, q = J.yOffset || 0, Y = U[0], W = U[1], $ = U[2], D = U[3], R = U[4], N = U[5], X = B.split(" "), F = parseFloat(X[0]) || 0, P = parseFloat(X[1]) || 0;
    if (!E) L = GW(Q), F = L.x + (~X[0].indexOf("%") ? F / 100 * L.width : F), P = L.y + (~(X[1] || X[0]).indexOf("%") ? P / 100 * L.height : P); else if (U !== Q1 && (z = Y * D - W * $)) T = F * (D / z) + P * (-$ / z) + ($ * N - D * R) / z, 
    V = F * (-W / z) + P * (Y / z) - (Y * N - W * R) / z, F = T, P = V;
    if (I || I !== !1 && J.smooth) R = F - G, N = P - H, J.xOffset = Z + (R * Y + N * $) - R, 
    J.yOffset = q + (R * W + N * D) - N; else J.xOffset = J.yOffset = 0;
    if (J.xOrigin = F, J.yOrigin = P, J.smooth = !!I, J.origin = B, J.originIsAbsolute = !!E, 
    Q.style[OE] = "0px 0px", K) _C(K, J, "xOrigin", G, F), _C(K, J, "yOrigin", H, P), 
    _C(K, J, "xOffset", Z, J.xOffset), _C(K, J, "yOffset", q, J.yOffset);
    Q.setAttribute("data-svg-origin", F + " " + P);
}, B1 = function(Q, B) {
    var E = Q._gsap || new tZ(Q);
    if ("x" in E && !B && !E.uncache) return E;
    var H, Z, q, Y, W, $, D, R, N, X, F, P, L, z, T, V, O, x, j, h, p, i, c, t, a, KA, g, OA, PA, IA, XA, f, I = Q.style, C = E.scaleX < 0, K = "px", J = "deg", U = getComputedStyle(Q), G = pE(Q, OE) || "0";
    if (H = Z = q = $ = D = R = N = X = F = 0, Y = W = 1, E.svg = !!(Q.getCTM && ZW(Q)), 
    U.translate) {
        if (U.translate !== "none" || U.scale !== "none" || U.rotate !== "none") I[cB] = (U.translate !== "none" ? "translate3d(" + (U.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (U.rotate !== "none" ? "rotate(" + U.rotate + ") " : "") + (U.scale !== "none" ? "scale(" + U.scale.split(" ").join(",") + ") " : "") + (U[cB] !== "none" ? U[cB] : "");
        I.scale = I.rotate = I.translate = "none";
    }
    if (z = D7(Q, E.svg), E.svg) {
        if (E.uncache) a = Q.getBBox(), G = E.xOrigin - a.x + "px " + (E.yOrigin - a.y) + "px", 
        t = ""; else t = !B && Q.getAttribute("data-svg-origin");
        H7(Q, t || G, !!t || E.originIsAbsolute, E.smooth !== !1, z);
    }
    if (P = E.xOrigin || 0, L = E.yOrigin || 0, z !== Q1) {
        if (x = z[0], j = z[1], h = z[2], p = z[3], H = i = z[4], Z = c = z[5], z.length === 6) {
            if (Y = Math.sqrt(x * x + j * j), W = Math.sqrt(p * p + h * h), $ = x || j ? LK(j, x) * z8 : 0, 
            N = h || p ? LK(h, p) * z8 + $ : 0, N && (W *= Math.abs(Math.cos(N * zK))), E.svg) H -= P - (P * x + L * h), 
            Z -= L - (P * j + L * p);
        } else {
            if (f = z[6], IA = z[7], g = z[8], OA = z[9], PA = z[10], XA = z[11], H = z[12], 
            Z = z[13], q = z[14], T = LK(f, PA), D = T * z8, T) V = Math.cos(-T), O = Math.sin(-T), 
            t = i * V + g * O, a = c * V + OA * O, KA = f * V + PA * O, g = i * -O + g * V, 
            OA = c * -O + OA * V, PA = f * -O + PA * V, XA = IA * -O + XA * V, i = t, c = a, 
            f = KA;
            if (T = LK(-h, PA), R = T * z8, T) V = Math.cos(-T), O = Math.sin(-T), t = x * V - g * O, 
            a = j * V - OA * O, KA = h * V - PA * O, XA = p * O + XA * V, x = t, j = a, h = KA;
            if (T = LK(j, x), $ = T * z8, T) V = Math.cos(T), O = Math.sin(T), t = x * V + j * O, 
            a = i * V + c * O, j = j * V - x * O, c = c * V - i * O, x = t, i = a;
            if (D && Math.abs(D) + Math.abs($) > 359.9) D = $ = 0, R = 180 - R;
            Y = nB(Math.sqrt(x * x + j * j + h * h)), W = nB(Math.sqrt(c * c + f * f)), T = LK(i, c), 
            N = Math.abs(T) > 2e-4 ? T * z8 : 0, F = XA ? 1 / (XA < 0 ? -XA : XA) : 0;
        }
        if (E.svg) t = Q.getAttribute("transform"), E.forceCSS = Q.setAttribute("transform", "") || !qW(pE(Q, cB)), 
        t && Q.setAttribute("transform", t);
    }
    if (Math.abs(N) > 90 && Math.abs(N) < 270) if (C) Y *= -1, N += $ <= 0 ? 180 : -180, 
    $ += $ <= 0 ? 180 : -180; else W *= -1, N += N <= 0 ? 180 : -180;
    if (B = B || E.uncache, E.x = H - ((E.xPercent = H && (!B && E.xPercent || (Math.round(Q.offsetWidth / 2) === Math.round(-H) ? -50 : 0))) ? Q.offsetWidth * E.xPercent / 100 : 0) + K, 
    E.y = Z - ((E.yPercent = Z && (!B && E.yPercent || (Math.round(Q.offsetHeight / 2) === Math.round(-Z) ? -50 : 0))) ? Q.offsetHeight * E.yPercent / 100 : 0) + K, 
    E.z = q + K, E.scaleX = nB(Y), E.scaleY = nB(W), E.rotation = nB($) + J, E.rotationX = nB(D) + J, 
    E.rotationY = nB(R) + J, E.skewX = N + J, E.skewY = X + J, E.transformPerspective = F + K, 
    E.zOrigin = parseFloat(G.split(" ")[2]) || !B && E.zOrigin || 0) I[OE] = K6(G);
    return E.xOffset = E.yOffset = 0, E.force3D = FE.force3D, E.renderTransform = E.svg ? oz : UW ? YW : sz, 
    E.uncache = 0, E;
}, K6 = function(Q) {
    return (Q = Q.split(" "))[0] + " " + Q[1];
}, J7 = function(Q, B, E) {
    var I = _0(B);
    return nB(parseFloat(B) + parseFloat(yC(Q, "x", E + "px", I))) + I;
}, sz = function(Q, B) {
    B.z = "0px", B.rotationY = B.rotationX = "0deg", B.force3D = 0, YW(Q, B);
}, L8 = "0deg", A1 = "0px", V8 = ") ", YW = function(Q, B) {
    var E = B || this, I = E.xPercent, C = E.yPercent, K = E.x, J = E.y, U = E.z, G = E.rotation, H = E.rotationY, Z = E.rotationX, q = E.skewX, Y = E.skewY, W = E.scaleX, $ = E.scaleY, D = E.transformPerspective, R = E.force3D, N = E.target, X = E.zOrigin, F = "", P = R === "auto" && Q && Q !== 1 || R === !0;
    if (X && (Z !== L8 || H !== L8)) {
        var V, L = parseFloat(H) * zK, z = Math.sin(L), T = Math.cos(L);
        L = parseFloat(Z) * zK, V = Math.cos(L), K = J7(N, K, z * V * -X), J = J7(N, J, -Math.sin(L) * -X), 
        U = J7(N, U, T * V * -X + X);
    }
    if (D !== A1) F += "perspective(" + D + V8;
    if (I || C) F += "translate(" + I + "%, " + C + "%) ";
    if (P || K !== A1 || J !== A1 || U !== A1) F += U !== A1 || P ? "translate3d(" + K + ", " + J + ", " + U + ") " : "translate(" + K + ", " + J + V8;
    if (G !== L8) F += "rotate(" + G + V8;
    if (H !== L8) F += "rotateY(" + H + V8;
    if (Z !== L8) F += "rotateX(" + Z + V8;
    if (q !== L8 || Y !== L8) F += "skew(" + q + ", " + Y + V8;
    if (W !== 1 || $ !== 1) F += "scale(" + W + ", " + $ + V8;
    N.style[cB] = F || "translate(0, 0)";
}, oz = function(Q, B) {
    var P, L, z, T, V, E = B || this, I = E.xPercent, C = E.yPercent, K = E.x, J = E.y, U = E.rotation, G = E.skewX, H = E.skewY, Z = E.scaleX, q = E.scaleY, Y = E.target, W = E.xOrigin, $ = E.yOrigin, D = E.xOffset, R = E.yOffset, N = E.forceCSS, X = parseFloat(K), F = parseFloat(J);
    if (U = parseFloat(U), G = parseFloat(G), H = parseFloat(H), H) H = parseFloat(H), 
    G += H, U += H;
    if (U || G) {
        if (U *= zK, G *= zK, P = Math.cos(U) * Z, L = Math.sin(U) * Z, z = Math.sin(U - G) * -q, 
        T = Math.cos(U - G) * q, G) if (H *= zK, V = Math.tan(G - H), V = Math.sqrt(1 + V * V), 
        z *= V, T *= V, H) V = Math.tan(H), V = Math.sqrt(1 + V * V), P *= V, L *= V;
        P = nB(P), L = nB(L), z = nB(z), T = nB(T);
    } else P = Z, T = q, L = z = 0;
    if (X && !~(K + "").indexOf("px") || F && !~(J + "").indexOf("px")) X = yC(Y, "x", K, "px"), 
    F = yC(Y, "y", J, "px");
    if (W || $ || D || R) X = nB(X + W - (W * P + $ * z) + D), F = nB(F + $ - (W * L + $ * T) + R);
    if (I || C) V = Y.getBBox(), X = nB(X + I / 100 * V.width), F = nB(F + C / 100 * V.height);
    V = "matrix(" + P + "," + L + "," + z + "," + T + "," + X + "," + F + ")", Y.setAttribute("transform", V), 
    N && (Y.style[cB] = V);
}, iz = function(Q, B, E, I, C) {
    var Z, q, K = 360, J = Z0(C), U = parseFloat(C) * (J && ~C.indexOf("rad") ? z8 : 1), G = U - I, H = I + G + "deg";
    if (J) {
        if (Z = C.split("_")[1], Z === "short") if (G %= K, G !== G % (K / 2)) G += G < 0 ? K : -K;
        if (Z === "cw" && G < 0) G = (G + K * aD) % K - ~~(G / K) * K; else if (Z === "ccw" && G > 0) G = (G - K * aD) % K - ~~(G / K) * K;
    }
    return Q._pt = q = new IE(Q._pt, B, E, I, G, jz), q.e = H, q.u = "deg", Q._props.push(E), 
    q;
}, EW = function(Q, B) {
    for (var E in B) Q[E] = B[E];
    return Q;
}, nz = function(Q, B, E) {
    var J, U, G, H, Z, q, Y, W, I = EW({}, E._gsap), C = "perspective,force3D,transformOrigin,svgOrigin", K = E.style;
    if (I.svg) G = E.getAttribute("transform"), E.setAttribute("transform", ""), K[cB] = B, 
    J = B1(E, 1), w8(E, cB), E.setAttribute("transform", G); else G = getComputedStyle(E)[cB], 
    K[cB] = B, J = B1(E, 1), K[cB] = G;
    for (U in sI) if (G = I[U], H = J[U], G !== H && C.indexOf(U) < 0) Y = _0(G), W = _0(H), 
    Z = Y !== W ? yC(E, U, G, W) : parseFloat(G), q = parseFloat(H), Q._pt = new IE(Q._pt, J, U, Z, q - Z, U7), 
    Q._pt.u = W || 0, Q._props.push(U);
    EW(J, I);
};

var $W = VA(() => {
    K7();
    /*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/    sI = {}, z8 = 180 / Math.PI, zK = Math.PI / 180, LK = Math.atan2, $7 = /([A-Z])/g, 
    Sz = /(left|right|width|margin|padding|x)/i, Tz = /[\s,\(]\S/, LI = {
        autoAlpha: "opacity,visibility",
        scale: "scaleX,scaleY",
        alpha: "opacity"
    }, OE = cB + "Origin", rD = "O,Moz,ms,Ms,Webkit".split(","), AW = {
        deg: 1,
        rad: 1,
        turn: 1
    }, pz = {
        grid: 1,
        flex: 1
    }, QW = {
        top: "0%",
        bottom: "100%",
        left: "0%",
        right: "100%",
        center: "50%"
    }, C6 = {
        clearProps: function(Q, B, E, I, C) {
            if (C.data !== "isFromStart") {
                var K = Q._pt = new IE(Q._pt, B, E, 0, 0, lz);
                return K.u = I, K.pr = -10, K.tween = C, Q._props.push(E), 1;
            }
        }
    }, Q1 = [ 1, 0, 0, 1, 0, 0 ], HW = {};
    EE("padding,margin,Width,Radius", function(A, Q) {
        var B = "Top", E = "Right", I = "Bottom", C = "Left", K = (Q < 3 ? [ B, E, I, C ] : [ B + C, B + E, I + E, I + C ]).map(function(J) {
            return Q < 2 ? A + J : "border" + J + A;
        });
        C6[Q > 1 ? "border" + A : A] = function(J, U, G, H, Z) {
            var q, Y;
            if (arguments.length < 4) return q = K.map(function(W) {
                return lI(J, W, G);
            }), Y = q.join(" "), Y.split(q[0]).length === 5 ? q[0] : Y;
            q = (H + "").split(" "), Y = {}, K.forEach(function(W, $) {
                return Y[W] = q[$] = q[$] || q[($ - 1) / 2 | 0];
            }), J.init(U, Y, Z);
        };
    });
    W7 = {
        name: "css",
        register: Z7,
        targetTest: function(Q) {
            return Q.style && Q.nodeType;
        },
        init: function(Q, B, E, I, C) {
            var G, H, Z, q, Y, W, $, D, R, N, X, F, P, L, z, T, K = this._props, J = Q.style, U = E.vars.startAt;
            q7 || Z7(), this.styles = this.styles || JW(Q), T = this.styles.props, this.tween = E;
            for ($ in B) {
                if ($ === "autoRound") continue;
                if (H = B[$], WE[$] && A7($, B, E, I, Q, C)) continue;
                if (Y = typeof H, W = C6[$], Y === "function") H = H.call(E, I, Q, C), Y = typeof H;
                if (Y === "string" && ~H.indexOf("random(")) H = MK(H);
                if (W) W(this, Q, $, H, E) && (z = 1); else if ($.substr(0, 2) === "--") {
                    if (G = (getComputedStyle(Q).getPropertyValue($) + "").trim(), H += "", mI.lastIndex = 0, 
                    !mI.test(G)) D = _0(G), R = _0(H);
                    R ? D !== R && (G = yC(Q, $, G, R) + R) : D && (H += D), this.add(J, "setProperty", G, H, I, C, 0, 0, $), 
                    K.push($), T.push($, 0, J[$]);
                } else if (Y !== "undefined") {
                    if (U && $ in U) G = typeof U[$] === "function" ? U[$].call(E, I, Q, C) : U[$], 
                    Z0(G) && ~G.indexOf("random(") && (G = MK(G)), _0(G + "") || G === "auto" || (G += FE.units[$] || _0(lI(Q, $)) || ""), 
                    (G + "").charAt(1) === "=" && (G = lI(Q, $)); else G = lI(Q, $);
                    if (q = parseFloat(G), N = Y === "string" && H.charAt(1) === "=" && H.substr(0, 2), 
                    N && (H = H.substr(2)), Z = parseFloat(H), $ in LI) {
                        if ($ === "autoAlpha") {
                            if (q === 1 && lI(Q, "visibility") === "hidden" && Z) q = 0;
                            T.push("visibility", 0, J.visibility), _C(this, J, "visibility", q ? "inherit" : "hidden", Z ? "inherit" : "hidden", !Z);
                        }
                        if ($ !== "scale" && $ !== "transform") $ = LI[$], ~$.indexOf(",") && ($ = $.split(",")[0]);
                    }
                    if (X = $ in sI, X) {
                        if (this.styles.save($), Y === "string" && H.substring(0, 6) === "var(--") H = pE(Q, H.substring(4, H.indexOf(")"))), 
                        Z = parseFloat(H);
                        if (!F) P = Q._gsap, P.renderTransform && !B.parseTransform || B1(Q, B.parseTransform), 
                        L = B.smoothOrigin !== !1 && P.smooth, F = this._pt = new IE(this._pt, J, cB, 0, 1, P.renderTransform, P, 0, -1), 
                        F.dep = 1;
                        if ($ === "scale") this._pt = new IE(this._pt, P, "scaleY", P.scaleY, (N ? O8(P.scaleY, N + Z) : Z) - P.scaleY || 0, U7), 
                        this._pt.u = 0, K.push("scaleY", $), $ += "X"; else if ($ === "transformOrigin") {
                            if (T.push(OE, 0, J[OE]), H = cz(H), P.svg) H7(Q, H, 0, L, 0, this); else R = parseFloat(H.split(" ")[2]) || 0, 
                            R !== P.zOrigin && _C(this, P, "zOrigin", P.zOrigin, R), _C(this, J, $, K6(G), K6(H));
                            continue;
                        } else if ($ === "svgOrigin") {
                            H7(Q, H, 1, L, 0, this);
                            continue;
                        } else if ($ in HW) {
                            iz(this, P, $, q, N ? O8(q, N + H) : H);
                            continue;
                        } else if ($ === "smoothOrigin") {
                            _C(this, P, "smooth", P.smooth, H);
                            continue;
                        } else if ($ === "force3D") {
                            P[$] = H;
                            continue;
                        } else if ($ === "transform") {
                            nz(this, H, Q);
                            continue;
                        }
                    } else if (!($ in J)) $ = kK($) || $;
                    if (X || (Z || Z === 0) && (q || q === 0) && !Tz.test(H) && $ in J) {
                        if (D = (G + "").substr((q + "").length), Z || (Z = 0), R = _0(H) || ($ in FE.units ? FE.units[$] : D), 
                        D !== R && (q = yC(Q, $, G, R)), this._pt = new IE(this._pt, X ? P : J, $, q, (N ? O8(q, N + Z) : Z) - q, !X && (R === "px" || $ === "zIndex") && B.autoRound !== !1 ? yz : U7), 
                        this._pt.u = R || 0, D !== R && R !== "%") this._pt.b = G, this._pt.r = _z;
                    } else if (!($ in J)) {
                        if ($ in Q) this.add(Q, $, G || Q[$], N ? N + H : H, I, C); else if ($ !== "parseTransform") {
                            Q6($, H);
                            continue;
                        }
                    } else mz.call(this, Q, $, G, N ? N + H : H);
                    X || ($ in J ? T.push($, 0, J[$]) : typeof Q[$] === "function" ? T.push($, 2, Q[$]()) : T.push($, 1, G || Q[$])), 
                    K.push($);
                }
            }
            z && C7(this);
        },
        render: function(Q, B) {
            if (B.tween._time || !Y7()) {
                var E = B._pt;
                while (E) E.r(Q, E.d), E = E._next;
            } else B.styles.revert();
        },
        get: lI,
        aliases: LI,
        getSetter: function(Q, B, E) {
            var I = LI[B];
            return I && I.indexOf(",") < 0 && (B = I), B in sI && B !== OE && (Q._gsap.x || lI(Q, "x")) ? E && nD === E ? B === "scale" ? hz : bz : (nD = E || {}) && (B === "scale" ? vz : gz) : Q.style && !A6(Q.style[B]) ? xz : ~B.indexOf("-") ? fz : I6(Q, B);
        },
        core: {
            _removeProperty: w8,
            _getMatrix: D7
        }
    };
    d0.utils.checkPrefix = kK;
    d0.core.getStyleSaver = JW;
    (function(A, Q, B, E) {
        var I = EE(A + "," + Q + "," + B, function(C) {
            sI[C] = 1;
        });
        EE(Q, function(C) {
            FE.units[C] = "deg", HW[C] = 1;
        }), LI[I[13]] = A + "," + Q, EE(E, function(C) {
            var K = C.split(":");
            LI[K[1]] = I[K[0]];
        });
    })("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
    EE("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(A) {
        FE.units[A] = "px";
    });
    d0.registerPlugin(W7);
});

var E1;

var DW = VA(() => {
    K7();
    $W();
    E1 = d0.registerPlugin(W7) || d0, E1.core.Tween;
});

function WW(A, Q) {
    for (var B = 0; B < Q.length; B++) {
        var E = Q[B];
        if (E.enumerable = E.enumerable || !1, E.configurable = !0, "value" in E) E.writable = !0;
        Object.defineProperty(A, E.key, E);
    }
}

function az(A, Q, B) {
    if (Q) WW(A.prototype, Q);
    if (B) WW(A, B);
    return A;
}

var y0, G6, SE, xC, fC, PK, XW, P8, C1, FW, oI, BI, NW, wK, uQ, EI, K1, p0, E0, aB, OW = function() {
    return y0 || typeof window !== "undefined" && (y0 = window.gsap) && y0.registerPlugin && y0;
}, MW = 1, R7 = function(Q, B) {
    return B;
}, tz = function() {
    var Q = C1.core, B = Q.bridge || {}, E = Q._scrollers, I = Q._proxies;
    E.push.apply(E, uQ), I.push.apply(I, EI), uQ = E, EI = I, R7 = function(K, J) {
        return B[K](J);
    };
}, nI = function(Q, B) {
    return ~EI.indexOf(Q) && EI[EI.indexOf(Q) + 1][B];
}, J1 = function(Q) {
    return !!~FW.indexOf(Q);
}, KE = function(Q, B, E, I, C) {
    return Q.addEventListener(B, E, {
        passive: I !== !1,
        capture: !!C
    });
}, CE = function(Q, B, E, I) {
    return Q.removeEventListener(B, E, !!I);
}, J6 = "scrollLeft", U6 = "scrollTop", X7 = function() {
    return oI && oI.isPressed || uQ.cache++;
}, Z6 = function(Q, B) {
    var E = function I(C) {
        if (C || C === 0) {
            MW && (SE.history.scrollRestoration = "manual");
            var K = oI && oI.isPressed;
            C = I.v = Math.round(C) || (oI && oI.iOS ? 1 : 0), Q(C), I.cacheID = uQ.cache, K && R7("ss", C);
        } else if (B || uQ.cache !== I.cacheID || R7("ref")) I.cacheID = uQ.cache, I.v = Q();
        return I.v + I.offset;
    };
    return E.offset = 0, Q && E;
}, JE = function(Q, B) {
    return (B && B._ctx && B._ctx.selector || y0.utils.toArray)(Q)[0] || (typeof Q === "string" && y0.config().nullTargetWarn !== !1 ? console.warn("Element not found:", Q) : null);
}, ez = function(Q, B) {
    var E = B.length;
    while (E--) if (B[E] === Q || B[E].contains(Q)) return !0;
    return !1;
}, iI = function(Q, B) {
    var {s: E, sc: I} = B;
    J1(Q) && (Q = xC.scrollingElement || fC);
    var C = uQ.indexOf(Q), K = I === E0.sc ? 1 : 2;
    !~C && (C = uQ.push(Q) - 1), uQ[C + K] || KE(Q, "scroll", X7);
    var J = uQ[C + K], U = J || (uQ[C + K] = Z6(nI(Q, E), !0) || (J1(Q) ? I : Z6(function(G) {
        return arguments.length ? Q[E] = G : Q[E];
    })));
    return U.target = Q, J || (U.smooth = y0.getProperty(Q, "scrollBehavior") === "smooth"), 
    U;
}, H6 = function(Q, B, E) {
    var I = Q, C = Q, K = K1(), J = K, U = B || 50, G = Math.max(500, U * 3), H = function(W, $) {
        var D = K1();
        if ($ || D - K > U) C = I, I = W, J = K, K = D; else if (E) I += W; else I = C + (W - C) / (D - J) * (K - J);
    }, Z = function() {
        C = I = E ? 0 : I, J = K = 0;
    }, q = function(W) {
        var $ = J, D = C, R = K1();
        return (W || W === 0) && W !== I && H(W), K === J || R - J > G ? 0 : (I + (E ? D : -D)) / ((E ? R : K) - $) * 1e3;
    };
    return {
        update: H,
        reset: Z,
        getVelocity: q
    };
}, I1 = function(Q, B) {
    return B && !Q._gsapAllow && Q.preventDefault(), Q.changedTouches ? Q.changedTouches[0] : Q;
}, RW = function(Q) {
    var B = Math.max.apply(Math, Q), E = Math.min.apply(Math, Q);
    return Math.abs(B) >= Math.abs(E) ? B : E;
}, LW = function() {
    C1 = y0.core.globals().ScrollTrigger, C1 && C1.core && tz();
}, VW = function(Q) {
    if (y0 = Q || OW(), !G6 && y0 && typeof document !== "undefined" && document.body) SE = window, 
    xC = document, fC = xC.documentElement, PK = xC.body, FW = [ SE, xC, fC, PK ], y0.utils.clamp, 
    NW = y0.core.context || function() {}, P8 = "onpointerenter" in PK ? "pointer" : "mouse", 
    XW = aB.isTouch = SE.matchMedia && SE.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in SE || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, 
    BI = aB.eventTypes = ("ontouchstart" in fC ? "touchstart,touchmove,touchcancel,touchend" : !("onpointerdown" in fC) ? "mousedown,mousemove,mouseup,mouseup" : "pointerdown,pointermove,pointercancel,pointerup").split(","), 
    setTimeout(function() {
        return MW = 0;
    }, 500), LW(), G6 = 1;
    return G6;
};

var zW = VA(() => {
    /*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
    wK = [], uQ = [], EI = [], K1 = Date.now, p0 = {
        s: J6,
        p: "left",
        p2: "Left",
        os: "right",
        os2: "Right",
        d: "width",
        d2: "Width",
        a: "x",
        sc: Z6(function(A) {
            return arguments.length ? SE.scrollTo(A, E0.sc()) : SE.pageXOffset || xC[J6] || fC[J6] || PK[J6] || 0;
        })
    }, E0 = {
        s: U6,
        p: "top",
        p2: "Top",
        os: "bottom",
        os2: "Bottom",
        d: "height",
        d2: "Height",
        a: "y",
        op: p0,
        sc: Z6(function(A) {
            return arguments.length ? SE.scrollTo(p0.sc(), A) : SE.pageYOffset || xC[U6] || fC[U6] || PK[U6] || 0;
        })
    };
    p0.op = E0;
    uQ.cache = 0;
    aB = function() {
        function A(B) {
            this.init(B);
        }
        var Q = A.prototype;
        return Q.init = function(E) {
            G6 || VW(y0) || console.warn("Please gsap.registerPlugin(Observer)"), C1 || LW();
            var {tolerance: I, dragMinimum: C, type: K, target: J, lineHeight: U, debounce: G, preventDefault: H, onStop: Z, onStopDelay: q, ignore: Y, wheelSpeed: W, event: $, onDragStart: D, onDragEnd: R, onDrag: N, onPress: X, onRelease: F, onRight: P, onLeft: L, onUp: z, onDown: T, onChangeX: V, onChangeY: O, onChange: x, onToggleX: j, onToggleY: h, onHover: p, onHoverEnd: i, onMove: c, ignoreCheck: t, isNormalizer: a, onGestureStart: KA, onGestureEnd: g, onWheel: OA, onEnable: PA, onDisable: IA, onClick: XA, scrollSpeed: f, capture: M, allowClicks: S, lockAxis: s, onLockAxis: QA} = E;
            this.target = J = JE(J) || fC, this.vars = E, Y && (Y = y0.utils.toArray(Y)), I = I || 1e-9, 
            C = C || 0, W = W || 1, f = f || 1, K = K || "wheel,touch,pointer", G = G !== !1, 
            U || (U = parseFloat(SE.getComputedStyle(PK).lineHeight) || 22);
            var JA, DA, xA, u, vA, tA, UQ, n = this, YQ = 0, rA = 0, CQ = E.passive || !H && E.passive !== !1, d = iI(J, p0), y = iI(J, E0), CA = d(), zA = y(), WA = ~K.indexOf("touch") && !~K.indexOf("pointer") && BI[0] === "pointerdown", HA = J1(J), gA = J.ownerDocument || xC, fA = [ 0, 0, 0 ], MA = [ 0, 0, 0 ], KQ = 0, jA = function() {
                return KQ = K1();
            }, uA = function(GQ, wQ) {
                return (n.event = GQ) && Y && ez(GQ.target, Y) || wQ && WA && GQ.pointerType !== "touch" || t && t(GQ, wQ);
            }, kQ = function() {
                n._vx.reset(), n._vy.reset(), DA.pause(), Z && Z(n);
            }, HQ = function() {
                var GQ = n.deltaX = RW(fA), wQ = n.deltaY = RW(MA), sA = Math.abs(GQ) >= I, qQ = Math.abs(wQ) >= I;
                if (x && (sA || qQ) && x(n, GQ, wQ, fA, MA), sA) P && n.deltaX > 0 && P(n), L && n.deltaX < 0 && L(n), 
                V && V(n), j && n.deltaX < 0 !== YQ < 0 && j(n), YQ = n.deltaX, fA[0] = fA[1] = fA[2] = 0;
                if (qQ) T && n.deltaY > 0 && T(n), z && n.deltaY < 0 && z(n), O && O(n), h && n.deltaY < 0 !== rA < 0 && h(n), 
                rA = n.deltaY, MA[0] = MA[1] = MA[2] = 0;
                if (u || xA) {
                    if (c && c(n), xA) D && xA === 1 && D(n), N && N(n), xA = 0;
                    u = !1;
                }
                if (tA && !(tA = !1) && QA && QA(n), vA) OA(n), vA = !1;
                JA = 0;
            }, bA = function(GQ, wQ, sA) {
                fA[sA] += GQ, MA[sA] += wQ, n._vx.update(GQ), n._vy.update(wQ), G ? JA || (JA = requestAnimationFrame(HQ)) : HQ();
            }, $Q = function(GQ, wQ) {
                if (s && !UQ) n.axis = UQ = Math.abs(GQ) > Math.abs(wQ) ? "x" : "y", tA = !0;
                if (UQ !== "y") fA[2] += GQ, n._vx.update(GQ, !0);
                if (UQ !== "x") MA[2] += wQ, n._vy.update(wQ, !0);
                G ? JA || (JA = requestAnimationFrame(HQ)) : HQ();
            }, XQ = function(GQ) {
                if (uA(GQ, 1)) return;
                GQ = I1(GQ, H);
                var {clientX: wQ, clientY: sA} = GQ, qQ = wQ - n.x, JQ = sA - n.y, NQ = n.isDragging;
                if (n.x = wQ, n.y = sA, NQ || (qQ || JQ) && (Math.abs(n.startX - wQ) >= C || Math.abs(n.startY - sA) >= C)) xA = NQ ? 2 : 1, 
                NQ || (n.isDragging = !0), $Q(qQ, JQ);
            }, mQ = n.onPress = function(iA) {
                if (uA(iA, 1) || iA && iA.button) return;
                n.axis = UQ = null, DA.pause(), n.isPressed = !0, iA = I1(iA), YQ = rA = 0, n.startX = n.x = iA.clientX, 
                n.startY = n.y = iA.clientY, n._vx.reset(), n._vy.reset(), KE(a ? J : gA, BI[1], XQ, CQ, !0), 
                n.deltaX = n.deltaY = 0, X && X(n);
            }, l = n.onRelease = function(iA) {
                if (uA(iA, 1)) return;
                CE(a ? J : gA, BI[1], XQ, !0);
                var GQ = !isNaN(n.y - n.startY), wQ = n.isDragging, sA = wQ && (Math.abs(n.x - n.startX) > 3 || Math.abs(n.y - n.startY) > 3), qQ = I1(iA);
                if (!sA && GQ) if (n._vx.reset(), n._vy.reset(), H && S) y0.delayedCall(.08, function() {
                    if (K1() - KQ > 300 && !iA.defaultPrevented) if (iA.target.click) iA.target.click(); else if (gA.createEvent) {
                        var JQ = gA.createEvent("MouseEvents");
                        JQ.initMouseEvent("click", !0, !0, SE, 1, qQ.screenX, qQ.screenY, qQ.clientX, qQ.clientY, !1, !1, !1, !1, 0, null), 
                        iA.target.dispatchEvent(JQ);
                    }
                });
                n.isDragging = n.isGesturing = n.isPressed = !1, Z && wQ && !a && DA.restart(!0), 
                xA && HQ(), R && wQ && R(n), F && F(n, sA);
            }, _A = function(GQ) {
                return GQ.touches && GQ.touches.length > 1 && (n.isGesturing = !0) && KA(GQ, n.isDragging);
            }, qA = function() {
                return (n.isGesturing = !1) || g(n);
            }, FA = function(GQ) {
                if (uA(GQ)) return;
                var wQ = d(), sA = y();
                bA((wQ - CA) * f, (sA - zA) * f, 1), CA = wQ, zA = sA, Z && DA.restart(!0);
            }, dA = function(GQ) {
                if (uA(GQ)) return;
                GQ = I1(GQ, H), OA && (vA = !0);
                var wQ = (GQ.deltaMode === 1 ? U : GQ.deltaMode === 2 ? SE.innerHeight : 1) * W;
                bA(GQ.deltaX * wQ, GQ.deltaY * wQ, 0), Z && !a && DA.restart(!0);
            }, cA = function(GQ) {
                if (uA(GQ)) return;
                var {clientX: wQ, clientY: sA} = GQ, qQ = wQ - n.x, JQ = sA - n.y;
                n.x = wQ, n.y = sA, u = !0, Z && DA.restart(!0), (qQ || JQ) && $Q(qQ, JQ);
            }, FQ = function(GQ) {
                n.event = GQ, p(n);
            }, nQ = function(GQ) {
                n.event = GQ, i(n);
            }, wB = function(GQ) {
                return uA(GQ) || I1(GQ, H) && XA(n);
            };
            DA = n._dc = y0.delayedCall(q || .25, kQ).pause(), n.deltaX = n.deltaY = 0, n._vx = H6(0, 50, !0), 
            n._vy = H6(0, 50, !0), n.scrollX = d, n.scrollY = y, n.isDragging = n.isGesturing = n.isPressed = !1, 
            NW(this), n.enable = function(iA) {
                if (!n.isEnabled) {
                    if (KE(HA ? gA : J, "scroll", X7), K.indexOf("scroll") >= 0 && KE(HA ? gA : J, "scroll", FA, CQ, M), 
                    K.indexOf("wheel") >= 0 && KE(J, "wheel", dA, CQ, M), K.indexOf("touch") >= 0 && XW || K.indexOf("pointer") >= 0) KE(J, BI[0], mQ, CQ, M), 
                    KE(gA, BI[2], l), KE(gA, BI[3], l), S && KE(J, "click", jA, !0, !0), XA && KE(J, "click", wB), 
                    KA && KE(gA, "gesturestart", _A), g && KE(gA, "gestureend", qA), p && KE(J, P8 + "enter", FQ), 
                    i && KE(J, P8 + "leave", nQ), c && KE(J, P8 + "move", cA);
                    n.isEnabled = !0, n.isDragging = n.isGesturing = n.isPressed = u = xA = !1, n._vx.reset(), 
                    n._vy.reset(), CA = d(), zA = y(), iA && iA.type && mQ(iA), PA && PA(n);
                }
                return n;
            }, n.disable = function() {
                if (n.isEnabled) {
                    if (wK.filter(function(iA) {
                        return iA !== n && J1(iA.target);
                    }).length || CE(HA ? gA : J, "scroll", X7), n.isPressed) n._vx.reset(), n._vy.reset(), 
                    CE(a ? J : gA, BI[1], XQ, !0);
                    CE(HA ? gA : J, "scroll", FA, M), CE(J, "wheel", dA, M), CE(J, BI[0], mQ, M), CE(gA, BI[2], l), 
                    CE(gA, BI[3], l), CE(J, "click", jA, !0), CE(J, "click", wB), CE(gA, "gesturestart", _A), 
                    CE(gA, "gestureend", qA), CE(J, P8 + "enter", FQ), CE(J, P8 + "leave", nQ), CE(J, P8 + "move", cA), 
                    n.isEnabled = n.isPressed = n.isDragging = !1, IA && IA(n);
                }
            }, n.kill = n.revert = function() {
                n.disable();
                var iA = wK.indexOf(n);
                iA >= 0 && wK.splice(iA, 1), oI === n && (oI = 0);
            }, wK.push(n), a && J1(J) && (oI = n), n.enable($);
        }, az(A, [ {
            key: "velocityX",
            get: function() {
                return this._vx.getVelocity();
            }
        }, {
            key: "velocityY",
            get: function() {
                return this._vy.getVelocity();
            }
        } ]), A;
    }();
    aB.version = "3.13.0";
    aB.create = function(A) {
        return new aB(A);
    };
    aB.register = VW;
    aB.getAll = function() {
        return wK.slice();
    };
    aB.getById = function(A) {
        return wK.filter(function(Q) {
            return Q.vars.id === A;
        })[0];
    };
    OW() && y0.registerPlugin(aB);
});

var IQ, jK, pQ, SB, _E, HB, y7, w6, N1, $1, G1, q6, m0, j6, k7, GE, kW, wW, _K, mW, F7, cW, UE, w7, lW, sW, bC, P7, x7, yK, f7, P6, S7, N7, c0, O7, SK, yW, R6, T6, dQ, T7, O1, f8, K2, TE, ZE, fW, F1, _7, z6, G2, k6, H2, TA, O6, Y2, dW, Y6 = 1, lE = 0, Z1 = 0, PW = function(Q, B, E) {
    var I = jE(Q) && (Q.substr(0, 6) === "clamp(" || Q.indexOf("max") > -1);
    return E["_" + B + "Clamp"] = I, I ? Q.substr(6, Q.length - 7) : Q;
}, SW = function(Q, B) {
    return B && (!jE(Q) || Q.substr(0, 6) !== "clamp(") ? "clamp(" + Q + ")" : Q;
}, A2 = function A() {
    return Z1 && requestAnimationFrame(A);
}, TW = function() {
    return j6 = 1;
}, jW = function() {
    return j6 = 0;
}, VI = function(Q) {
    return Q;
}, H1 = function(Q) {
    return Math.round(Q * 1e5) / 1e5 || 0;
}, oW = function() {
    return typeof window !== "undefined";
}, iW = function() {
    return IQ || oW() && (IQ = window.gsap) && IQ.registerPlugin && IQ;
}, x8 = function(Q) {
    return !!~y7.indexOf(Q);
}, nW = function(Q) {
    return (Q === "Height" ? f7 : pQ["inner" + Q]) || _E["client" + Q] || HB["client" + Q];
}, aW = function(Q) {
    return nI(Q, "getBoundingClientRect") || (x8(Q) ? function() {
        return k6.width = pQ.innerWidth, k6.height = f7, k6;
    } : function() {
        return aI(Q);
    });
}, Q2 = function(Q, B, E) {
    var {d: I, d2: C, a: K} = E;
    return (K = nI(Q, "getBoundingClientRect")) ? function() {
        return K()[I];
    } : function() {
        return (B ? nW(C) : Q["client" + C]) || 0;
    };
}, B2 = function(Q, B) {
    return !B || ~EI.indexOf(Q) ? aW(Q) : function() {
        return k6;
    };
}, zI = function(Q, B) {
    var {s: E, d2: I, d: C, a: K} = B;
    return Math.max(0, (E = "scroll" + I) && (K = nI(Q, E)) ? K() - aW(Q)()[C] : x8(Q) ? (_E[E] || HB[E]) - nW(I) : Q[E] - Q["offset" + I]);
}, $6 = function(Q, B) {
    for (var E = 0; E < _K.length; E += 3) (!B || ~B.indexOf(_K[E + 1])) && Q(_K[E], _K[E + 1], _K[E + 2]);
}, jE = function(Q) {
    return typeof Q === "string";
}, l0 = function(Q) {
    return typeof Q === "function";
}, q1 = function(Q) {
    return typeof Q === "number";
}, S8 = function(Q) {
    return typeof Q === "object";
}, U1 = function(Q, B, E) {
    return Q && Q.progress(B ? 0 : 1) && E && Q.pause();
}, M7 = function(Q, B) {
    if (Q.enabled) {
        var E = Q._ctx ? Q._ctx.add(function() {
            return B(Q);
        }) : B(Q);
        E && E.totalTime && (Q.callbackAnimation = E);
    }
}, rW = "left", tW = "top", b7 = "right", h7 = "bottom", j8 = "width", _8 = "height", D1 = "Right", W1 = "Left", R1 = "Top", X1 = "Bottom", I0 = "padding", mE = "margin", fK = "Width", v7 = "Height", H0 = "px", cE = function(Q) {
    return pQ.getComputedStyle(Q);
}, E2 = function(Q) {
    var B = cE(Q).position;
    Q.style.position = B === "absolute" || B === "fixed" ? B : "relative";
}, _W = function(Q, B) {
    for (var E in B) E in Q || (Q[E] = B[E]);
    return Q;
}, aI = function(Q, B) {
    var E = B && cE(Q)[k7] !== "matrix(1, 0, 0, 1, 0, 0)" && IQ.to(Q, {
        x: 0,
        y: 0,
        xPercent: 0,
        yPercent: 0,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0
    }).progress(1), I = Q.getBoundingClientRect();
    return E && E.progress(0).kill(), I;
}, S6 = function(Q, B) {
    var E = B.d2;
    return Q["offset" + E] || Q["client" + E] || 0;
}, eW = function(Q) {
    var C, B = [], E = Q.labels, I = Q.duration();
    for (C in E) B.push(E[C] / I);
    return B;
}, I2 = function(Q) {
    return function(B) {
        return IQ.utils.snap(eW(Q), B);
    };
}, g7 = function(Q) {
    var B = IQ.utils.snap(Q), E = Array.isArray(Q) && Q.slice(0).sort(function(I, C) {
        return I - C;
    });
    return E ? function(I, C, K) {
        if (K === void 0) K = .001;
        var J;
        if (!C) return B(I);
        if (C > 0) {
            I -= K;
            for (J = 0; J < E.length; J++) if (E[J] >= I) return E[J];
            return E[J - 1];
        } else {
            J = E.length, I += K;
            while (J--) if (E[J] <= I) return E[J];
        }
        return E[0];
    } : function(I, C, K) {
        if (K === void 0) K = .001;
        var J = B(I);
        return !C || Math.abs(J - I) < K || J - I < 0 === C < 0 ? J : B(C < 0 ? I - Q : I + Q);
    };
}, C2 = function(Q) {
    return function(B, E) {
        return g7(eW(Q))(B, E.direction);
    };
}, D6 = function(Q, B, E, I) {
    return E.split(",").forEach(function(C) {
        return Q(B, C, I);
    });
}, F0 = function(Q, B, E, I, C) {
    return Q.addEventListener(B, E, {
        passive: !I,
        capture: !!C
    });
}, X0 = function(Q, B, E, I) {
    return Q.removeEventListener(B, E, !!I);
}, W6 = function(Q, B, E) {
    if (E = E && E.wheelHandler, E) Q(B, "wheel", E), Q(B, "touchmove", E);
}, M6 = function(Q, B) {
    if (jE(Q)) {
        var E = Q.indexOf("="), I = ~E ? +(Q.charAt(E - 1) + 1) * parseFloat(Q.substr(E + 1)) : 0;
        if (~E) Q.indexOf("%") > E && (I *= B / 100), Q = Q.substr(0, E - 1);
        Q = I + (Q in T6 ? T6[Q] * B : ~Q.indexOf("%") ? parseFloat(Q) * B / 100 : parseFloat(Q) || 0);
    }
    return Q;
}, X6 = function(Q, B, E, I, C, K, J, U) {
    var {startColor: G, endColor: H, fontSize: Z, indent: q, fontWeight: Y} = C, W = SB.createElement("div"), $ = x8(E) || nI(E, "pinType") === "fixed", D = Q.indexOf("scroller") !== -1, R = $ ? HB : E, N = Q.indexOf("start") !== -1, X = N ? G : H, F = "border-color:" + X + ";font-size:" + Z + ";color:" + X + ";font-weight:" + Y + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return F += "position:" + ((D || U) && $ ? "fixed;" : "absolute;"), (D || U || !$) && (F += (I === E0 ? b7 : h7) + ":" + (K + parseFloat(q)) + "px;"), 
    J && (F += "box-sizing:border-box;text-align:left;width:" + J.offsetWidth + "px;"), 
    W._isStart = N, W.setAttribute("class", "gsap-marker-" + Q + (B ? " marker-" + B : "")), 
    W.style.cssText = F, W.innerText = B || B === 0 ? Q + "-" + B : Q, R.children[0] ? R.insertBefore(W, R.children[0]) : R.appendChild(W), 
    W._offset = W["offset" + I.op.d2], L6(W, 0, I, N), W;
}, L6 = function(Q, B, E, I) {
    var C = {
        display: "block"
    }, K = E[I ? "os2" : "p2"], J = E[I ? "p2" : "os2"];
    Q._isFlipped = I, C[E.a + "Percent"] = I ? -100 : 0, C[E.a] = I ? "1px" : 0, C["border" + K + fK] = 1, 
    C["border" + J + fK] = 0, C[E.p] = B + "px", IQ.set(Q, C);
}, xW = function() {
    return c0() - lE > 34 && (O1 || (O1 = requestAnimationFrame(rI)));
}, TK = function() {
    if (!UE || !UE.isPressed || UE.startX > HB.clientWidth) {
        if (uQ.cache++, UE) O1 || (O1 = requestAnimationFrame(rI)); else rI();
        lE || b8("scrollStart"), lE = c0();
    }
}, L7 = function() {
    sW = pQ.innerWidth, lW = pQ.innerHeight;
}, Y1 = function(Q) {
    uQ.cache++, (Q === !0 || !m0 && !cW && !SB.fullscreenElement && !SB.webkitFullscreenElement && (!w7 || sW !== pQ.innerWidth || Math.abs(pQ.innerHeight - lW) > pQ.innerHeight * .25)) && w6.restart(!0);
}, AR = function A() {
    return X0(TA, "scrollEnd", A) || T8(!0);
}, b8 = function(Q) {
    return f8[Q] && f8[Q].map(function(B) {
        return B();
    }) || K2;
}, QR = function(Q) {
    for (var B = 0; B < TE.length; B += 5) if (!Q || TE[B + 4] && TE[B + 4].query === Q) TE[B].style.cssText = TE[B + 1], 
    TE[B].getBBox && TE[B].setAttribute("transform", TE[B + 2] || ""), TE[B + 3].uncache = 1;
}, u7 = function(Q, B) {
    var E;
    for (GE = 0; GE < dQ.length; GE++) if (E = dQ[GE], E && (!B || E._ctx === B)) if (Q) E.kill(1); else E.revert(!0, !0);
    P6 = !0, B && QR(B), B || b8("revert");
}, BR = function(Q, B) {
    uQ.cache++, (B || !ZE) && uQ.forEach(function(E) {
        return l0(E) && E.cacheID++ && (E.rec = 0);
    }), jE(Q) && (pQ.history.scrollRestoration = x7 = Q);
}, y8 = 0, J2 = function() {
    if (fW !== y8) {
        var Q = fW = y8;
        requestAnimationFrame(function() {
            return Q === y8 && T8(!0);
        });
    }
}, ER = function() {
    HB.appendChild(yK), f7 = !UE && yK.offsetHeight || pQ.innerHeight, HB.removeChild(yK);
}, bW = function(Q) {
    return N1(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(B) {
        return B.style.display = Q ? "none" : "block";
    });
}, T8 = function(Q, B) {
    if (_E = SB.documentElement, HB = SB.body, y7 = [ pQ, SB, _E, HB ], lE && !Q && !P6) {
        F0(TA, "scrollEnd", AR);
        return;
    }
    ER(), ZE = TA.isRefreshing = !0, uQ.forEach(function(I) {
        return l0(I) && ++I.cacheID && (I.rec = I());
    });
    var E = b8("refreshInit");
    mW && TA.sort(), B || u7(), uQ.forEach(function(I) {
        if (l0(I)) I.smooth && (I.target.style.scrollBehavior = "auto"), I(0);
    }), dQ.slice(0).forEach(function(I) {
        return I.refresh();
    }), P6 = !1, dQ.forEach(function(I) {
        if (I._subPinOffset && I.pin) {
            var C = I.vars.horizontal ? "offsetWidth" : "offsetHeight", K = I.pin[C];
            I.revert(!0, 1), I.adjustPinSpacing(I.pin[C] - K), I.refresh();
        }
    }), S7 = 1, bW(!0), dQ.forEach(function(I) {
        var C = zI(I.scroller, I._dir), K = I.vars.end === "max" || I._endClamp && I.end > C, J = I._startClamp && I.start >= C;
        (K || J) && I.setPositions(J ? C - 1 : I.start, K ? Math.max(J ? C : I.start + 1, C) : I.end, !0);
    }), bW(!1), S7 = 0, E.forEach(function(I) {
        return I && I.render && I.render(-1);
    }), uQ.forEach(function(I) {
        if (l0(I)) I.smooth && requestAnimationFrame(function() {
            return I.target.style.scrollBehavior = "smooth";
        }), I.rec && I(I.rec);
    }), BR(x7, 1), w6.pause(), y8++, ZE = 2, rI(2), dQ.forEach(function(I) {
        return l0(I.vars.onRefresh) && I.vars.onRefresh(I);
    }), ZE = TA.isRefreshing = !1, b8("refresh");
}, j7 = 0, V6 = 1, rI = function(Q) {
    if (Q === 2 || !ZE && !P6) {
        TA.isUpdating = !0, F1 && F1.update(0);
        var B = dQ.length, E = c0(), I = E - O7 >= 50, C = B && dQ[0].scroll();
        if (V6 = j7 > C ? -1 : 1, ZE || (j7 = C), I) {
            if (lE && !j6 && E - lE > 200) lE = 0, b8("scrollEnd");
            G1 = O7, O7 = E;
        }
        if (V6 < 0) {
            GE = B;
            while (GE-- > 0) dQ[GE] && dQ[GE].update(0, I);
            V6 = 1;
        } else for (GE = 0; GE < B; GE++) dQ[GE] && dQ[GE].update(0, I);
        TA.isUpdating = !1;
    }
    O1 = 0;
}, U2 = function(Q, B, E) {
    xK(E);
    var I = Q._gsap;
    if (I.spacerIsNative) xK(I.spacerState); else if (Q._gsap.swappedIn) {
        var C = B.parentNode;
        if (C) C.insertBefore(Q, B), C.removeChild(B);
    }
    Q._gsap.swappedIn = !1;
}, V7 = function(Q, B, E, I) {
    if (!Q._gsap.swappedIn) {
        var U, C = _7.length, K = B.style, J = Q.style;
        while (C--) U = _7[C], K[U] = E[U];
        if (K.position = E.position === "absolute" ? "absolute" : "relative", E.display === "inline" && (K.display = "inline-block"), 
        J[h7] = J[b7] = "auto", K.flexBasis = E.flexBasis || "auto", K.overflow = "visible", 
        K.boxSizing = "border-box", K[j8] = S6(Q, p0) + H0, K[_8] = S6(Q, E0) + H0, K[I0] = J[mE] = J[tW] = J[rW] = "0", 
        xK(I), J[j8] = J["max" + fK] = E[j8], J[_8] = J["max" + v7] = E[_8], J[I0] = E[I0], 
        Q.parentNode !== B) Q.parentNode.insertBefore(B, Q), B.appendChild(Q);
        Q._gsap.swappedIn = !0;
    }
}, xK = function(Q) {
    if (Q) {
        var C, K, B = Q.t.style, E = Q.length, I = 0;
        (Q.t._gsap || IQ.core.getCache(Q.t)).uncache = 1;
        for (;I < E; I += 2) if (K = Q[I + 1], C = Q[I], K) B[C] = K; else if (B[C]) B.removeProperty(C.replace(G2, "-$1").toLowerCase());
    }
}, F6 = function(Q) {
    var B = z6.length, E = Q.style, I = [], C = 0;
    for (;C < B; C++) I.push(z6[C], E[z6[C]]);
    return I.t = Q, I;
}, Z2 = function(Q, B, E) {
    var J, I = [], C = Q.length, K = E ? 8 : 0;
    for (;K < C; K += 2) J = Q[K], I.push(J, J in B ? B[J] : Q[K + 1]);
    return I.t = Q.t, I;
}, hW = function(Q, B, E, I, C, K, J, U, G, H, Z, q, Y, W) {
    if (l0(Q) && (Q = Q(U)), jE(Q) && Q.substr(0, 3) === "max") Q = q + (Q.charAt(4) === "=" ? M6("0" + Q.substr(3), E) : 0);
    var D, R, N, $ = Y ? Y.time() : 0;
    if (Y && Y.seek(0), isNaN(Q) || (Q = +Q), !q1(Q)) {
        l0(B) && (B = B(U));
        var F, P, L, z, X = (Q || "0").split(" ");
        if (N = JE(B, U) || HB, F = aI(N) || {}, (!F || !F.left && !F.top) && cE(N).display === "none") z = N.style.display, 
        N.style.display = "block", F = aI(N), z ? N.style.display = z : N.style.removeProperty("display");
        P = M6(X[0], F[I.d]), L = M6(X[1] || "0", E), Q = F[I.p] - G[I.p] - H + P + C - L, 
        J && L6(J, L, I, E - L < 20 || J._isStart && L > 20), E -= E - L;
    } else Y && (Q = IQ.utils.mapRange(Y.scrollTrigger.start, Y.scrollTrigger.end, 0, q, Q)), 
    J && L6(J, E, I, !0);
    if (W) U[W] = Q || -.001, Q < 0 && (Q = 0);
    if (K) {
        var T = Q + E, V = K._isStart;
        if (D = "scroll" + I.d2, L6(K, T, I, V && T > 20 || !V && (Z ? Math.max(HB[D], _E[D]) : K.parentNode[D]) <= T + 1), 
        Z) G = aI(J), Z && (K.style[I.op.p] = G[I.op.p] - I.op.m - K._offset + H0);
    }
    if (Y && N) D = aI(N), Y.seek(q), R = aI(N), Y._caScrollDist = D[I.p] - R[I.p], 
    Q = Q / Y._caScrollDist * q;
    return Y && Y.seek($), Y ? Q : Math.round(Q);
}, vW = function(Q, B, E, I) {
    if (Q.parentNode !== B) {
        var K, J, C = Q.style;
        if (B === HB) {
            Q._stOrig = C.cssText, J = cE(Q);
            for (K in J) if (!+K && !H2.test(K) && J[K] && typeof C[K] === "string" && K !== "0") C[K] = J[K];
            C.top = E, C.left = I;
        } else C.cssText = Q._stOrig;
        IQ.core.getCache(Q).uncache = 1, B.appendChild(Q);
    }
}, IR = function(Q, B, E) {
    var I = B, C = I;
    return function(K) {
        var J = Math.round(Q());
        if (J !== I && J !== C && Math.abs(J - I) > 3 && Math.abs(J - C) > 3) K = J, E && E();
        return C = I, I = Math.round(K), I;
    };
}, N6 = function(Q, B, E) {
    var I = {};
    I[B.p] = "+=" + E, IQ.set(Q, I);
}, gW = function(Q, B) {
    var E = iI(Q, B), I = "_scroll" + B.p2, C = function K(J, U, G, H, Z) {
        var q = K.tween, Y = U.onComplete, W = {};
        G = G || E();
        var $ = IR(E, G, function() {
            q.kill(), K.tween = 0;
        });
        return Z = H && Z || 0, H = H || J - G, q && q.kill(), U[I] = J, U.inherit = !1, 
        U.modifiers = W, W[I] = function() {
            return $(G + H * q.ratio + Z * q.ratio * q.ratio);
        }, U.onUpdate = function() {
            uQ.cache++, K.tween && rI();
        }, U.onComplete = function() {
            K.tween = 0, Y && Y.call(q);
        }, q = K.tween = IQ.to(Q, U), q;
    };
    return Q[I] = E, E.wheelHandler = function() {
        return C.tween && C.tween.kill() && (C.tween = 0);
    }, F0(Q, "wheel", E.wheelHandler), TA.isTouch && F0(Q, "touchmove", E.wheelHandler), 
    C;
}, uW = function(Q, B, E, I) {
    return B > I ? Q(I) : B < 0 && Q(0), E > I ? (I - B) / (E - B) : E < 0 ? B / (B - E) : 1;
}, z7 = function A(Q, B) {
    if (B === !0) Q.style.removeProperty("touch-action"); else Q.style.touchAction = B === !0 ? "auto" : B ? "pan-" + B + (aB.isTouch ? " pinch-zoom" : "") : "none";
    Q === _E && A(HB, B);
}, q2 = function(Q) {
    var U, {event: B, target: E, axis: I} = Q, C = (B.changedTouches ? B.changedTouches[0] : B).target, K = C._gsap || IQ.core.getCache(C), J = c0();
    if (!K._isScrollT || J - K._isScrollT > 2e3) {
        while (C && C !== HB && (C.scrollHeight <= C.clientHeight && C.scrollWidth <= C.clientWidth || !(O6[(U = cE(C)).overflowY] || O6[U.overflowX]))) C = C.parentNode;
        K._isScroll = C && C !== E && !x8(C) && (O6[(U = cE(C)).overflowY] || O6[U.overflowX]), 
        K._isScrollT = J;
    }
    if (K._isScroll || I === "x") B.stopPropagation(), B._gsapAllow = !0;
}, CR = function(Q, B, E, I) {
    return aB.create({
        target: Q,
        capture: !0,
        debounce: !1,
        lockAxis: !0,
        type: B,
        onWheel: I = I && q2,
        onPress: I,
        onDrag: I,
        onScroll: I,
        onEnable: function() {
            return E && F0(SB, aB.eventTypes[0], pW, !1, !0);
        },
        onDisable: function() {
            return X0(SB, aB.eventTypes[0], pW, !0);
        }
    });
}, pW = function(Q) {
    var B = Y2.test(Q.target.tagName);
    if (B || dW) Q._gsapAllow = !0, dW = B;
}, $2 = function(Q) {
    S8(Q) || (Q = {}), Q.preventDefault = Q.isNormalizer = Q.allowClicks = !0, Q.type || (Q.type = "wheel,touch"), 
    Q.debounce = !!Q.debounce, Q.id = Q.id || "normalizer";
    var J, U, X, F, j, h, p, i, B = Q, E = B.normalizeScrollX, I = B.momentum, C = B.allowNestedScroll, K = B.onRelease, G = JE(Q.target) || _E, H = IQ.core.globals().ScrollSmoother, Z = H && H.get(), q = bC && (Q.content && JE(Q.content) || Z && Q.content !== !1 && !Z.smooth() && Z.content()), Y = iI(G, E0), W = iI(G, p0), $ = 1, D = (aB.isTouch && pQ.visualViewport ? pQ.visualViewport.scale * pQ.visualViewport.width : pQ.outerWidth) / pQ.innerWidth, R = 0, N = l0(I) ? function() {
        return I(J);
    } : function() {
        return I || 2.8;
    }, P = CR(G, Q.type, !0, C), L = function() {
        return F = !1;
    }, z = VI, T = VI, V = function() {
        U = zI(G, E0), T = $1(bC ? 1 : 0, U), E && (z = $1(0, zI(G, p0))), X = y8;
    }, O = function() {
        q._gsap.y = H1(parseFloat(q._gsap.y) + Y.offset) + "px", q.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(q._gsap.y) + ", 0, 1)", 
        Y.offset = Y.cacheID = 0;
    }, x = function() {
        if (F) {
            requestAnimationFrame(L);
            var a = H1(J.deltaY / 2), KA = T(Y.v - a);
            if (q && KA !== Y.v + Y.offset) {
                Y.offset = KA - Y.v;
                var g = H1((parseFloat(q && q._gsap.y) || 0) - Y.offset);
                q.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + g + ", 0, 1)", 
                q._gsap.y = g + "px", Y.cacheID = uQ.cache, rI();
            }
            return !0;
        }
        Y.offset && O(), F = !0;
    }, c = function() {
        if (V(), j.isActive() && j.vars.scrollY > U) Y() > U ? j.progress(1) && Y(U) : j.resetTo("scrollY", U);
    };
    return q && IQ.set(q, {
        y: "+=0"
    }), Q.ignoreCheck = function(t) {
        return bC && t.type === "touchmove" && x(t) || $ > 1.05 && t.type !== "touchstart" || J.isGesturing || t.touches && t.touches.length > 1;
    }, Q.onPress = function() {
        F = !1;
        var t = $;
        $ = H1((pQ.visualViewport && pQ.visualViewport.scale || 1) / D), j.pause(), t !== $ && z7(G, $ > 1.01 ? !0 : E ? !1 : "x"), 
        h = W(), p = Y(), V(), X = y8;
    }, Q.onRelease = Q.onGestureStart = function(t, a) {
        if (Y.offset && O(), !a) i.restart(!0); else {
            uQ.cache++;
            var g, OA, KA = N();
            if (E) g = W(), OA = g + KA * .05 * -t.velocityX / .227, KA *= uW(W, g, OA, zI(G, p0)), 
            j.vars.scrollX = z(OA);
            if (g = Y(), OA = g + KA * .05 * -t.velocityY / .227, KA *= uW(Y, g, OA, zI(G, E0)), 
            j.vars.scrollY = T(OA), j.invalidate().duration(KA).play(.01), bC && j.vars.scrollY >= U || g >= U - 1) IQ.to({}, {
                onUpdate: c,
                duration: KA
            });
        }
        K && K(t);
    }, Q.onWheel = function() {
        if (j._ts && j.pause(), c0() - R > 1e3) X = 0, R = c0();
    }, Q.onChange = function(t, a, KA, g, OA) {
        if (y8 !== X && V(), a && E && W(z(g[2] === a ? h + (t.startX - t.x) : W() + a - g[1])), 
        KA) {
            Y.offset && O();
            var PA = OA[2] === KA, IA = PA ? p + t.startY - t.y : Y() + KA - OA[1], XA = T(IA);
            PA && IA !== XA && (p += XA - IA), Y(XA);
        }
        (KA || a) && rI();
    }, Q.onEnable = function() {
        if (z7(G, E ? !1 : "x"), TA.addEventListener("refresh", c), F0(pQ, "resize", c), 
        Y.smooth) Y.target.style.scrollBehavior = "auto", Y.smooth = W.smooth = !1;
        P.enable();
    }, Q.onDisable = function() {
        z7(G, !0), X0(pQ, "resize", c), TA.removeEventListener("refresh", c), P.kill();
    }, Q.lockAxis = Q.lockAxis !== !1, J = new aB(Q), J.iOS = bC, bC && !Y() && Y(1), 
    bC && IQ.ticker.add(VI), i = J._dc, j = IQ.to(J, {
        ease: "power4",
        paused: !0,
        inherit: !1,
        scrollX: E ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
            scrollY: IR(Y, Y(), function() {
                return j.pause();
            })
        },
        onUpdate: rI,
        onComplete: i.vars.onComplete
    }), J;
};

var KR = VA(() => {
    zW();
    /*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/    c0 = Date.now, O7 = c0(), SK = Math.abs, yW = {
        startColor: "green",
        endColor: "red",
        indent: 0,
        fontSize: "16px",
        fontWeight: "normal"
    }, R6 = {
        toggleActions: "play",
        anticipatePin: 0
    }, T6 = {
        top: 0,
        left: 0,
        center: .5,
        bottom: 1,
        right: 1
    }, dQ = [], T7 = {}, f8 = {}, K2 = [], TE = [], _7 = [ rW, tW, h7, b7, mE + X1, mE + D1, mE + R1, mE + W1, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order" ], 
    z6 = _7.concat([ j8, _8, "boxSizing", "max" + fK, "max" + v7, "position", mE, I0, I0 + R1, I0 + D1, I0 + X1, I0 + W1 ]), 
    G2 = /([A-Z])/g, k6 = {
        left: 0,
        top: 0
    }, H2 = /(webkit|moz|length|cssText|inset)/i, TA = function() {
        function A(B, E) {
            jK || A.register(IQ) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), 
            P7(this), this.init(B, E);
        }
        var Q = A.prototype;
        return Q.init = function(E, I) {
            if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Z1) {
                this.update = this.refresh = this.kill = VI;
                return;
            }
            E = _W(jE(E) || q1(E) || E.nodeType ? {
                trigger: E
            } : E, R6);
            var s, QA, JA, DA, xA, u, vA, tA, UQ, n, YQ, rA, CQ, d, y, CA, zA, WA, HA, gA, fA, MA, KQ, jA, uA, kQ, HQ, bA, $Q, XQ, mQ, l, _A, qA, FA, dA, cA, FQ, nQ, C = E, K = C.onUpdate, J = C.toggleClass, U = C.id, G = C.onToggle, H = C.onRefresh, Z = C.scrub, q = C.trigger, Y = C.pin, W = C.pinSpacing, $ = C.invalidateOnRefresh, D = C.anticipatePin, R = C.onScrubComplete, N = C.onSnapComplete, X = C.once, F = C.snap, P = C.pinReparent, L = C.pinSpacer, z = C.containerAnimation, T = C.fastScrollEnd, V = C.preventOverlaps, O = E.horizontal || E.containerAnimation && E.horizontal !== !1 ? p0 : E0, x = !Z && Z !== 0, j = JE(E.scroller || pQ), h = IQ.core.getCache(j), p = x8(j), i = ("pinType" in E ? E.pinType : nI(j, "pinType") || p && "fixed") === "fixed", c = [ E.onEnter, E.onLeave, E.onEnterBack, E.onLeaveBack ], t = x && E.toggleActions.split(" "), a = "markers" in E ? E.markers : R6.markers, KA = p ? 0 : parseFloat(cE(j)["border" + O.p2 + fK]) || 0, g = this, OA = E.onRefreshInit && function() {
                return E.onRefreshInit(g);
            }, PA = Q2(j, p, O), IA = B2(j, p), XA = 0, f = 0, M = 0, S = iI(j, O);
            if (g._startClamp = g._endClamp = !1, g._dir = O, D *= 45, g.scroller = j, g.scroll = z ? z.time.bind(z) : S, 
            DA = S(), g.vars = E, I = I || E.animation, "refreshPriority" in E) mW = 1, E.refreshPriority === -9999 && (F1 = g);
            if (h.tweenScroll = h.tweenScroll || {
                top: gW(j, E0),
                left: gW(j, p0)
            }, g.tweenTo = s = h.tweenScroll[O.p], g.scrubDuration = function(sA) {
                if (_A = q1(sA) && sA, !_A) l && l.progress(1).kill(), l = 0; else l ? l.duration(sA) : l = IQ.to(I, {
                    ease: "expo",
                    totalProgress: "+=0",
                    inherit: !1,
                    duration: _A,
                    paused: !0,
                    onComplete: function() {
                        return R && R(g);
                    }
                });
            }, I) I.vars.lazy = !1, I._initted && !g.isReverted || I.vars.immediateRender !== !1 && E.immediateRender !== !1 && I.duration() && I.render(0, !0, !0), 
            g.animation = I.pause(), I.scrollTrigger = g, g.scrubDuration(Z), XQ = 0, U || (U = I.vars.id);
            if (F) {
                if (!S8(F) || F.push) F = {
                    snapTo: F
                };
                "scrollBehavior" in HB.style && IQ.set(p ? [ HB, _E ] : j, {
                    scrollBehavior: "auto"
                }), uQ.forEach(function(sA) {
                    return l0(sA) && sA.target === (p ? SB.scrollingElement || _E : j) && (sA.smooth = !1);
                }), JA = l0(F.snapTo) ? F.snapTo : F.snapTo === "labels" ? I2(I) : F.snapTo === "labelsDirectional" ? C2(I) : F.directional !== !1 ? function(sA, qQ) {
                    return g7(F.snapTo)(sA, c0() - f < 500 ? 0 : qQ.direction);
                } : IQ.utils.snap(F.snapTo), qA = F.duration || {
                    min: .1,
                    max: 2
                }, qA = S8(qA) ? $1(qA.min, qA.max) : $1(qA, qA), FA = IQ.delayedCall(F.delay || _A / 2 || .1, function() {
                    var sA = S(), qQ = c0() - f < 500, JQ = s.tween;
                    if ((qQ || Math.abs(g.getVelocity()) < 10) && !JQ && !j6 && XA !== sA) {
                        var gQ, BB, NQ = (sA - u) / d, NB = I && !x ? I.totalProgress() : NQ, zQ = qQ ? 0 : (NB - mQ) / (c0() - G1) * 1e3 || 0, KB = IQ.utils.clamp(-NQ, 1 - NQ, SK(zQ / 2) * zQ / .185), PB = NQ + (F.inertia === !1 ? 0 : KB), JB = F, gB = JB.onStart, YB = JB.onInterrupt, uB = JB.onComplete;
                        if (gQ = JA(PB, g), q1(gQ) || (gQ = PB), BB = Math.max(0, Math.round(u + gQ * d)), 
                        sA <= vA && sA >= u && BB !== sA) {
                            if (JQ && !JQ._initted && JQ.data <= SK(BB - sA)) return;
                            if (F.inertia === !1) KB = gQ - NQ;
                            s(BB, {
                                duration: qA(SK(Math.max(SK(PB - NB), SK(gQ - NB)) * .185 / zQ / .05 || 0)),
                                ease: F.ease || "power3",
                                data: SK(BB - sA),
                                onInterrupt: function() {
                                    return FA.restart(!0) && YB && YB(g);
                                },
                                onComplete: function() {
                                    if (g.update(), XA = S(), I && !x) l ? l.resetTo("totalProgress", gQ, I._tTime / I._tDur) : I.progress(gQ);
                                    XQ = mQ = I && !x ? I.totalProgress() : g.progress, N && N(g), uB && uB(g);
                                }
                            }, sA, KB * d, BB - sA - KB * d), gB && gB(g, s.tween);
                        }
                    } else if (g.isActive && XA !== sA) FA.restart(!0);
                }).pause();
            }
            if (U && (T7[U] = g), q = g.trigger = JE(q || Y !== !0 && Y), nQ = q && q._gsap && q._gsap.stRevert, 
            nQ && (nQ = nQ(g)), Y = Y === !0 ? q : JE(Y), jE(J) && (J = {
                targets: q,
                className: J
            }), Y) {
                if (W === !1 || W === mE || (W = !W && Y.parentNode && Y.parentNode.style && cE(Y.parentNode).display === "flex" ? !1 : I0), 
                g.pin = Y, QA = IQ.core.getCache(Y), !QA.spacer) {
                    if (L) L = JE(L), L && !L.nodeType && (L = L.current || L.nativeElement), QA.spacerIsNative = !!L, 
                    L && (QA.spacerState = F6(L));
                    QA.spacer = WA = L || SB.createElement("div"), WA.classList.add("pin-spacer"), U && WA.classList.add("pin-spacer-" + U), 
                    QA.pinState = y = F6(Y);
                } else y = QA.pinState;
                E.force3D !== !1 && IQ.set(Y, {
                    force3D: !0
                }), g.spacer = WA = QA.spacer, $Q = cE(Y), jA = $Q[W + O.os2], gA = IQ.getProperty(Y), 
                fA = IQ.quickSetter(Y, O.a, H0), V7(Y, WA, $Q), zA = F6(Y);
            }
            if (a) {
                rA = S8(a) ? _W(a, yW) : yW, n = X6("scroller-start", U, j, O, rA, 0), YQ = X6("scroller-end", U, j, O, rA, 0, n), 
                HA = n["offset" + O.op.d2];
                var wB = JE(nI(j, "content") || j);
                if (tA = this.markerStart = X6("start", U, wB, O, rA, HA, 0, z), UQ = this.markerEnd = X6("end", U, wB, O, rA, HA, 0, z), 
                z && (FQ = IQ.quickSetter([ tA, UQ ], O.a, H0)), !i && !(EI.length && nI(j, "fixedMarkers") === !0)) E2(p ? HB : j), 
                IQ.set([ n, YQ ], {
                    force3D: !0
                }), kQ = IQ.quickSetter(n, O.a, H0), bA = IQ.quickSetter(YQ, O.a, H0);
            }
            if (z) {
                var iA = z.vars.onUpdate, GQ = z.vars.onUpdateParams;
                z.eventCallback("onUpdate", function() {
                    g.update(0, 0, 1), iA && iA.apply(z, GQ || []);
                });
            }
            if (g.previous = function() {
                return dQ[dQ.indexOf(g) - 1];
            }, g.next = function() {
                return dQ[dQ.indexOf(g) + 1];
            }, g.revert = function(sA, qQ) {
                if (!qQ) return g.kill(!0);
                var JQ = sA !== !1 || !g.enabled, NQ = m0;
                if (JQ !== g.isReverted) {
                    if (JQ) dA = Math.max(S(), g.scroll.rec || 0), M = g.progress, cA = I && I.progress();
                    if (tA && [ tA, UQ, n, YQ ].forEach(function(NB) {
                        return NB.style.display = JQ ? "none" : "block";
                    }), JQ) m0 = g, g.update(JQ);
                    if (Y && (!P || !g.isActive)) if (JQ) U2(Y, WA, y); else V7(Y, WA, cE(Y), uA);
                    JQ || g.update(JQ), m0 = NQ, g.isReverted = JQ;
                }
            }, g.refresh = function(sA, qQ, JQ, NQ) {
                if ((m0 || !g.enabled) && !qQ) return;
                if (Y && sA && lE) {
                    F0(A, "scrollEnd", AR);
                    return;
                }
                if (!ZE && OA && OA(g), m0 = g, s.tween && !JQ) s.tween.kill(), s.tween = 0;
                if (l && l.pause(), $ && I) I.revert({
                    kill: !1
                }).invalidate(), I.getChildren && I.getChildren(!0, !0, !1).forEach(function(PQ) {
                    return PQ.vars.immediateRender && PQ.render(0, !0, !0);
                });
                g.isReverted || g.revert(!0, !0), g._subPinOffset = !1;
                var b, e, UA, GA, AA, NA, mA, aA, AQ, DQ, eA, ZQ, MQ, NB = PA(), zQ = IA(), KB = z ? z.duration() : zI(j, O), PB = d <= .01 || !d, gQ = 0, BB = NQ || 0, JB = S8(JQ) ? JQ.end : E.end, gB = E.endTrigger || q, YB = S8(JQ) ? JQ.start : E.start || (E.start === 0 || !q ? 0 : Y ? "0 0" : "0 100%"), uB = g.pinnedContainer = E.pinnedContainer && JE(E.pinnedContainer, g), h0 = q && Math.max(0, dQ.indexOf(g)) || 0, pB = h0;
                if (a && S8(JQ)) ZQ = IQ.getProperty(n, O.p), MQ = IQ.getProperty(YQ, O.p);
                while (pB-- > 0) {
                    if (NA = dQ[pB], NA.end || NA.refresh(0, 1) || (m0 = g), mA = NA.pin, mA && (mA === q || mA === Y || mA === uB) && !NA.isReverted) DQ || (DQ = []), 
                    DQ.unshift(NA), NA.revert(!0, !0);
                    if (NA !== dQ[pB]) h0--, pB--;
                }
                if (l0(YB) && (YB = YB(g)), YB = PW(YB, "start", g), u = hW(YB, q, NB, O, S(), tA, n, g, zQ, KA, i, KB, z, g._startClamp && "_startClamp") || (Y ? -.001 : 0), 
                l0(JB) && (JB = JB(g)), jE(JB) && !JB.indexOf("+=")) if (~JB.indexOf(" ")) JB = (jE(YB) ? YB.split(" ")[0] : "") + JB; else gQ = M6(JB.substr(2), NB), 
                JB = jE(YB) ? YB : (z ? IQ.utils.mapRange(0, z.duration(), z.scrollTrigger.start, z.scrollTrigger.end, u) : u) + gQ, 
                gB = q;
                JB = PW(JB, "end", g), vA = Math.max(u, hW(JB || (gB ? "100% 0" : KB), gB, NB, O, S() + gQ, UQ, YQ, g, zQ, KA, i, KB, z, g._endClamp && "_endClamp")) || -.001, 
                gQ = 0, pB = h0;
                while (pB--) if (NA = dQ[pB], mA = NA.pin, mA && NA.start - NA._pinPush <= u && !z && NA.end > 0) {
                    if (b = NA.end - (g._startClamp ? Math.max(0, NA.start) : NA.start), (mA === q && NA.start - NA._pinPush < u || mA === uB) && isNaN(YB)) gQ += b * (1 - NA.progress);
                    mA === Y && (BB += b);
                }
                if (u += gQ, vA += gQ, g._startClamp && (g._startClamp += gQ), g._endClamp && !ZE) g._endClamp = vA || -.001, 
                vA = Math.min(vA, zI(j, O));
                if (d = vA - u || (u -= .01) && .001, PB) M = IQ.utils.clamp(0, 1, IQ.utils.normalize(u, vA, dA));
                if (g._pinPush = BB, tA && gQ) b = {}, b[O.a] = "+=" + gQ, uB && (b[O.p] = "-=" + S()), 
                IQ.set([ tA, UQ ], b);
                if (Y && !(S7 && g.end >= zI(j, O))) {
                    if (b = cE(Y), GA = O === E0, UA = S(), MA = parseFloat(gA(O.a)) + BB, !KB && vA > 1) if (eA = (p ? SB.scrollingElement || _E : j).style, 
                    eA = {
                        style: eA,
                        value: eA["overflow" + O.a.toUpperCase()]
                    }, p && cE(HB)["overflow" + O.a.toUpperCase()] !== "scroll") eA.style["overflow" + O.a.toUpperCase()] = "scroll";
                    if (V7(Y, WA, b), zA = F6(Y), e = aI(Y, !0), aA = i && iI(j, GA ? p0 : E0)(), W) {
                        if (uA = [ W + O.os2, d + BB + H0 ], uA.t = WA, pB = W === I0 ? S6(Y, O) + d + BB : 0, 
                        pB) uA.push(O.d, pB + H0), WA.style.flexBasis !== "auto" && (WA.style.flexBasis = pB + H0);
                        if (xK(uA), uB) dQ.forEach(function(PQ) {
                            if (PQ.pin === uB && PQ.vars.pinSpacing !== !1) PQ._subPinOffset = !0;
                        });
                        i && S(dA);
                    } else pB = S6(Y, O), pB && WA.style.flexBasis !== "auto" && (WA.style.flexBasis = pB + H0);
                    if (i) AA = {
                        top: e.top + (GA ? UA - u : aA) + H0,
                        left: e.left + (GA ? aA : UA - u) + H0,
                        boxSizing: "border-box",
                        position: "fixed"
                    }, AA[j8] = AA["max" + fK] = Math.ceil(e.width) + H0, AA[_8] = AA["max" + v7] = Math.ceil(e.height) + H0, 
                    AA[mE] = AA[mE + R1] = AA[mE + D1] = AA[mE + X1] = AA[mE + W1] = "0", AA[I0] = b[I0], 
                    AA[I0 + R1] = b[I0 + R1], AA[I0 + D1] = b[I0 + D1], AA[I0 + X1] = b[I0 + X1], AA[I0 + W1] = b[I0 + W1], 
                    CA = Z2(y, AA, P), ZE && S(0);
                    if (I) AQ = I._initted, F7(1), I.render(I.duration(), !0, !0), KQ = gA(O.a) - MA + d + BB, 
                    HQ = Math.abs(d - KQ) > 1, i && HQ && CA.splice(CA.length - 2, 2), I.render(0, !0, !0), 
                    AQ || I.invalidate(!0), I.parent || I.totalTime(I.totalTime()), F7(0); else KQ = d;
                    eA && (eA.value ? eA.style["overflow" + O.a.toUpperCase()] = eA.value : eA.style.removeProperty("overflow-" + O.a));
                } else if (q && S() && !z) {
                    e = q.parentNode;
                    while (e && e !== HB) {
                        if (e._pinOffset) u -= e._pinOffset, vA -= e._pinOffset;
                        e = e.parentNode;
                    }
                }
                if (DQ && DQ.forEach(function(PQ) {
                    return PQ.revert(!1, !0);
                }), g.start = u, g.end = vA, DA = xA = ZE ? dA : S(), !z && !ZE) DA < dA && S(dA), 
                g.scroll.rec = 0;
                if (g.revert(!1, !0), f = c0(), FA) XA = -1, FA.restart(!0);
                if (m0 = 0, I && x && (I._initted || cA) && I.progress() !== cA && I.progress(cA || 0, !0).render(I.time(), !0, !0), 
                PB || M !== g.progress || z || $ || I && !I._initted) I && !x && (I._initted || M || I.vars.immediateRender !== !1) && I.totalProgress(z && u < -.001 && !M ? IQ.utils.normalize(u, vA, 0) : M, !0), 
                g.progress = PB || (DA - u) / d === M ? 0 : M;
                if (Y && W && (WA._pinOffset = Math.round(g.progress * KQ)), l && l.invalidate(), 
                !isNaN(ZQ)) ZQ -= IQ.getProperty(n, O.p), MQ -= IQ.getProperty(YQ, O.p), N6(n, O, ZQ), 
                N6(tA, O, ZQ - (NQ || 0)), N6(YQ, O, MQ), N6(UQ, O, MQ - (NQ || 0));
                if (PB && !ZE && g.update(), H && !ZE && !CQ) CQ = !0, H(g), CQ = !1;
            }, g.getVelocity = function() {
                return (S() - xA) / (c0() - G1) * 1e3 || 0;
            }, g.endAnimation = function() {
                if (U1(g.callbackAnimation), I) l ? l.progress(1) : !I.paused() ? U1(I, I.reversed()) : x || U1(I, g.direction < 0, 1);
            }, g.labelToScroll = function(sA) {
                return I && I.labels && (u || g.refresh() || u) + I.labels[sA] / I.duration() * d || 0;
            }, g.getTrailing = function(sA) {
                var qQ = dQ.indexOf(g), JQ = g.direction > 0 ? dQ.slice(0, qQ).reverse() : dQ.slice(qQ + 1);
                return (jE(sA) ? JQ.filter(function(NQ) {
                    return NQ.vars.preventOverlaps === sA;
                }) : JQ).filter(function(NQ) {
                    return g.direction > 0 ? NQ.end <= u : NQ.start >= vA;
                });
            }, g.update = function(sA, qQ, JQ) {
                if (z && !JQ && !sA) return;
                var PB, gQ, BB, JB, gB, YB, uB, h0, NQ = ZE === !0 ? dA : g.scroll(), NB = sA ? 0 : (NQ - u) / d, zQ = NB < 0 ? 0 : NB > 1 ? 1 : NB || 0, KB = g.progress;
                if (qQ) if (xA = DA, DA = z ? S() : NQ, F) mQ = XQ, XQ = I && !x ? I.totalProgress() : zQ;
                if (D && Y && !m0 && !Y6 && lE) if (!zQ && u < NQ + (NQ - xA) / (c0() - G1) * D) zQ = 1e-4; else if (zQ === 1 && vA > NQ + (NQ - xA) / (c0() - G1) * D) zQ = .9999;
                if (zQ !== KB && g.enabled) {
                    if (PB = g.isActive = !!zQ && zQ < 1, gQ = !!KB && KB < 1, YB = PB !== gQ, gB = YB || !!zQ !== !!KB, 
                    g.direction = zQ > KB ? 1 : -1, g.progress = zQ, gB && !m0) if (BB = zQ && !KB ? 0 : zQ === 1 ? 1 : KB === 1 ? 2 : 3, 
                    x) JB = !YB && t[BB + 1] !== "none" && t[BB + 1] || t[BB], h0 = I && (JB === "complete" || JB === "reset" || JB in I);
                    if (V && (YB || h0) && (h0 || Z || !I) && (l0(V) ? V(g) : g.getTrailing(V).forEach(function(UA) {
                        return UA.endAnimation();
                    })), !x) if (l && !m0 && !Y6) if (l._dp._time - l._start !== l._time && l.render(l._dp._time - l._start), 
                    l.resetTo) l.resetTo("totalProgress", zQ, I._tTime / I._tDur); else l.vars.totalProgress = zQ, 
                    l.invalidate().restart(); else if (I) I.totalProgress(zQ, !!(m0 && (f || sA)));
                    if (Y) if (sA && W && (WA.style[W + O.os2] = jA), !i) fA(H1(MA + KQ * zQ)); else if (gB) {
                        if (uB = !sA && zQ > KB && vA + 1 > NQ && NQ + 1 >= zI(j, O), P) if (!sA && (PB || uB)) {
                            var pB = aI(Y, !0), b = NQ - u;
                            vW(Y, HB, pB.top + (O === E0 ? b : 0) + H0, pB.left + (O === E0 ? 0 : b) + H0);
                        } else vW(Y, WA);
                        xK(PB || uB ? CA : zA), HQ && zQ < 1 && PB || fA(MA + (zQ === 1 && !uB ? KQ : 0));
                    }
                    if (F && !s.tween && !m0 && !Y6 && FA.restart(!0), J && (YB || X && zQ && (zQ < 1 || !N7)) && N1(J.targets).forEach(function(UA) {
                        return UA.classList[PB || X ? "add" : "remove"](J.className);
                    }), K && !x && !sA && K(g), gB && !m0) {
                        if (x) {
                            if (h0) if (JB === "complete") I.pause().totalProgress(1); else if (JB === "reset") I.restart(!0).pause(); else if (JB === "restart") I.restart(!0); else I[JB]();
                            K && K(g);
                        }
                        if (YB || !N7) if (G && YB && M7(g, G), c[BB] && M7(g, c[BB]), X && (zQ === 1 ? g.kill(!1, 1) : c[BB] = 0), 
                        !YB) BB = zQ === 1 ? 1 : 3, c[BB] && M7(g, c[BB]);
                        if (T && !PB && Math.abs(g.getVelocity()) > (q1(T) ? T : 2500)) U1(g.callbackAnimation), 
                        l ? l.progress(1) : U1(I, JB === "reverse" ? 1 : !zQ, 1);
                    } else if (x && K && !m0) K(g);
                }
                if (bA) {
                    var e = z ? NQ / z.duration() * (z._caScrollDist || 0) : NQ;
                    kQ(e + (n._isFlipped ? 1 : 0)), bA(e);
                }
                FQ && FQ(-NQ / z.duration() * (z._caScrollDist || 0));
            }, g.enable = function(sA, qQ) {
                if (!g.enabled) {
                    if (g.enabled = !0, F0(j, "resize", Y1), p || F0(j, "scroll", TK), OA && F0(A, "refreshInit", OA), 
                    sA !== !1) g.progress = M = 0, DA = xA = XA = S();
                    qQ !== !1 && g.refresh();
                }
            }, g.getTween = function(sA) {
                return sA && s ? s.tween : l;
            }, g.setPositions = function(sA, qQ, JQ, NQ) {
                if (z) {
                    var NB = z.scrollTrigger, zQ = z.duration(), KB = NB.end - NB.start;
                    sA = NB.start + KB * sA / zQ, qQ = NB.start + KB * qQ / zQ;
                }
                g.refresh(!1, !1, {
                    start: SW(sA, JQ && !!g._startClamp),
                    end: SW(qQ, JQ && !!g._endClamp)
                }, NQ), g.update();
            }, g.adjustPinSpacing = function(sA) {
                if (uA && sA) {
                    var qQ = uA.indexOf(O.d) + 1;
                    uA[qQ] = parseFloat(uA[qQ]) + sA + H0, uA[1] = parseFloat(uA[1]) + sA + H0, xK(uA);
                }
            }, g.disable = function(sA, qQ) {
                if (g.enabled) {
                    if (sA !== !1 && g.revert(!0, !0), g.enabled = g.isActive = !1, qQ || l && l.pause(), 
                    dA = 0, QA && (QA.uncache = 1), OA && X0(A, "refreshInit", OA), FA) FA.pause(), 
                    s.tween && s.tween.kill() && (s.tween = 0);
                    if (!p) {
                        var JQ = dQ.length;
                        while (JQ--) if (dQ[JQ].scroller === j && dQ[JQ] !== g) return;
                        X0(j, "resize", Y1), p || X0(j, "scroll", TK);
                    }
                }
            }, g.kill = function(sA, qQ) {
                g.disable(sA, qQ), l && !qQ && l.kill(), U && delete T7[U];
                var JQ = dQ.indexOf(g);
                if (JQ >= 0 && dQ.splice(JQ, 1), JQ === GE && V6 > 0 && GE--, JQ = 0, dQ.forEach(function(NQ) {
                    return NQ.scroller === g.scroller && (JQ = 1);
                }), JQ || ZE || (g.scroll.rec = 0), I) I.scrollTrigger = null, sA && I.revert({
                    kill: !1
                }), qQ || I.kill();
                if (tA && [ tA, UQ, n, YQ ].forEach(function(NQ) {
                    return NQ.parentNode && NQ.parentNode.removeChild(NQ);
                }), F1 === g && (F1 = 0), Y) QA && (QA.uncache = 1), JQ = 0, dQ.forEach(function(NQ) {
                    return NQ.pin === Y && JQ++;
                }), JQ || (QA.spacer = 0);
                E.onKill && E.onKill(g);
            }, dQ.push(g), g.enable(!1, !1), nQ && nQ(g), I && I.add && !d) {
                var wQ = g.update;
                g.update = function() {
                    g.update = wQ, uQ.cache++, u || vA || g.refresh();
                }, IQ.delayedCall(.01, g.update), d = .01, u = vA = 0;
            } else g.refresh();
            Y && J2();
        }, A.register = function(E) {
            if (!jK) IQ = E || iW(), oW() && window.document && A.enable(), jK = Z1;
            return jK;
        }, A.defaults = function(E) {
            if (E) for (var I in E) R6[I] = E[I];
            return R6;
        }, A.disable = function(E, I) {
            Z1 = 0, dQ.forEach(function(K) {
                return K[I ? "kill" : "disable"](E);
            }), X0(pQ, "wheel", TK), X0(SB, "scroll", TK), clearInterval(q6), X0(SB, "touchcancel", VI), 
            X0(HB, "touchstart", VI), D6(X0, SB, "pointerdown,touchstart,mousedown", TW), D6(X0, SB, "pointerup,touchend,mouseup", jW), 
            w6.kill(), $6(X0);
            for (var C = 0; C < uQ.length; C += 3) W6(X0, uQ[C], uQ[C + 1]), W6(X0, uQ[C], uQ[C + 2]);
        }, A.enable = function() {
            if (pQ = window, SB = document, _E = SB.documentElement, HB = SB.body, IQ) if (N1 = IQ.utils.toArray, 
            $1 = IQ.utils.clamp, P7 = IQ.core.context || VI, F7 = IQ.core.suppressOverwrites || VI, 
            x7 = pQ.history.scrollRestoration || "auto", j7 = pQ.pageYOffset || 0, IQ.core.globals("ScrollTrigger", A), 
            HB) {
                if (Z1 = 1, yK = document.createElement("div"), yK.style.height = "100vh", yK.style.position = "absolute", 
                ER(), A2(), aB.register(IQ), A.isTouch = aB.isTouch, bC = aB.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), 
                w7 = aB.isTouch === 1, F0(pQ, "wheel", TK), y7 = [ pQ, SB, _E, HB ], IQ.matchMedia) A.matchMedia = function(G) {
                    var Z, H = IQ.matchMedia();
                    for (Z in G) H.add(Z, G[Z]);
                    return H;
                }, IQ.addEventListener("matchMediaInit", function() {
                    return u7();
                }), IQ.addEventListener("matchMediaRevert", function() {
                    return QR();
                }), IQ.addEventListener("matchMedia", function() {
                    T8(0, 1), b8("matchMedia");
                }), IQ.matchMedia().add("(orientation: portrait)", function() {
                    return L7(), L7;
                }); else console.warn("Requires GSAP 3.11.0 or later");
                L7(), F0(SB, "scroll", TK);
                var J, U, E = HB.hasAttribute("style"), I = HB.style, C = I.borderTopStyle, K = IQ.core.Animation.prototype;
                if (K.revert || Object.defineProperty(K, "revert", {
                    value: function() {
                        return this.time(-.01, !0);
                    }
                }), I.borderTopStyle = "solid", J = aI(HB), E0.m = Math.round(J.top + E0.sc()) || 0, 
                p0.m = Math.round(J.left + p0.sc()) || 0, C ? I.borderTopStyle = C : I.removeProperty("border-top-style"), 
                !E) HB.setAttribute("style", ""), HB.removeAttribute("style");
                q6 = setInterval(xW, 250), IQ.delayedCall(.5, function() {
                    return Y6 = 0;
                }), F0(SB, "touchcancel", VI), F0(HB, "touchstart", VI), D6(F0, SB, "pointerdown,touchstart,mousedown", TW), 
                D6(F0, SB, "pointerup,touchend,mouseup", jW), k7 = IQ.utils.checkPrefix("transform"), 
                z6.push(k7), jK = c0(), w6 = IQ.delayedCall(.2, T8).pause(), _K = [ SB, "visibilitychange", function() {
                    var {innerWidth: G, innerHeight: H} = pQ;
                    if (SB.hidden) kW = G, wW = H; else if (kW !== G || wW !== H) Y1();
                }, SB, "DOMContentLoaded", T8, pQ, "load", T8, pQ, "resize", Y1 ], $6(F0), dQ.forEach(function(G) {
                    return G.enable(0, 1);
                });
                for (U = 0; U < uQ.length; U += 3) W6(X0, uQ[U], uQ[U + 1]), W6(X0, uQ[U], uQ[U + 2]);
            }
        }, A.config = function(E) {
            "limitCallbacks" in E && (N7 = !!E.limitCallbacks);
            var I = E.syncInterval;
            if (I && clearInterval(q6) || (q6 = I) && setInterval(xW, I), "ignoreMobileResize" in E && (w7 = A.isTouch === 1 && E.ignoreMobileResize), 
            "autoRefreshEvents" in E) $6(X0) || $6(F0, E.autoRefreshEvents || "none"), cW = (E.autoRefreshEvents + "").indexOf("resize") === -1;
        }, A.scrollerProxy = function(E, I) {
            var C = JE(E), K = uQ.indexOf(C), J = x8(C);
            if (~K) uQ.splice(K, J ? 6 : 2);
            if (I) J ? EI.unshift(pQ, I, HB, I, _E, I) : EI.unshift(C, I);
        }, A.clearMatchMedia = function(E) {
            dQ.forEach(function(I) {
                return I._ctx && I._ctx.query === E && I._ctx.kill(!0, !0);
            });
        }, A.isInViewport = function(E, I, C) {
            var K = (jE(E) ? JE(E) : E).getBoundingClientRect(), J = K[C ? j8 : _8] * I || 0;
            return C ? K.right - J > 0 && K.left + J < pQ.innerWidth : K.bottom - J > 0 && K.top + J < pQ.innerHeight;
        }, A.positionInViewport = function(E, I, C) {
            jE(E) && (E = JE(E));
            var K = E.getBoundingClientRect(), J = K[C ? j8 : _8], U = I == null ? J / 2 : I in T6 ? T6[I] * J : ~I.indexOf("%") ? parseFloat(I) * J / 100 : parseFloat(I) || 0;
            return C ? (K.left + U) / pQ.innerWidth : (K.top + U) / pQ.innerHeight;
        }, A.killAll = function(E) {
            if (dQ.slice(0).forEach(function(C) {
                return C.vars.id !== "ScrollSmoother" && C.kill();
            }), E !== !0) {
                var I = f8.killAll || [];
                f8 = {}, I.forEach(function(C) {
                    return C();
                });
            }
        }, A;
    }();
    TA.version = "3.13.0";
    TA.saveStyles = function(A) {
        return A ? N1(A).forEach(function(Q) {
            if (Q && Q.style) {
                var B = TE.indexOf(Q);
                B >= 0 && TE.splice(B, 5), TE.push(Q, Q.style.cssText, Q.getBBox && Q.getAttribute("transform"), IQ.core.getCache(Q), P7());
            }
        }) : TE;
    };
    TA.revert = function(A, Q) {
        return u7(!A, Q);
    };
    TA.create = function(A, Q) {
        return new TA(A, Q);
    };
    TA.refresh = function(A) {
        return A ? Y1(!0) : (jK || TA.register()) && T8(!0);
    };
    TA.update = function(A) {
        return ++uQ.cache && rI(A === !0 ? 2 : 0);
    };
    TA.clearScrollMemory = BR;
    TA.maxScroll = function(A, Q) {
        return zI(A, Q ? p0 : E0);
    };
    TA.getScrollFunc = function(A, Q) {
        return iI(JE(A), Q ? p0 : E0);
    };
    TA.getById = function(A) {
        return T7[A];
    };
    TA.getAll = function() {
        return dQ.filter(function(A) {
            return A.vars.id !== "ScrollSmoother";
        });
    };
    TA.isScrolling = function() {
        return !!lE;
    };
    TA.snapDirectional = g7;
    TA.addEventListener = function(A, Q) {
        var B = f8[A] || (f8[A] = []);
        ~B.indexOf(Q) || B.push(Q);
    };
    TA.removeEventListener = function(A, Q) {
        var B = f8[A], E = B && B.indexOf(Q);
        E >= 0 && B.splice(E, 1);
    };
    TA.batch = function(A, Q) {
        var J, B = [], E = {}, I = Q.interval || .016, C = Q.batchMax || 1e9, K = function(G, H) {
            var Z = [], q = [], Y = IQ.delayedCall(I, function() {
                H(Z, q), Z = [], q = [];
            }).pause();
            return function(W) {
                Z.length || Y.restart(!0), Z.push(W.trigger), q.push(W), C <= Z.length && Y.progress(1);
            };
        };
        for (J in Q) E[J] = J.substr(0, 2) === "on" && l0(Q[J]) && J !== "onRefreshInit" ? K(J, Q[J]) : Q[J];
        if (l0(C)) C = C(), F0(TA, "refresh", function() {
            return C = Q.batchMax();
        });
        return N1(A).forEach(function(U) {
            var G = {};
            for (J in E) G[J] = E[J];
            G.trigger = U, B.push(TA.create(G));
        }), B;
    };
    O6 = {
        auto: 1,
        scroll: 1
    }, Y2 = /(input|label|select|textarea)/i;
    TA.sort = function(A) {
        if (l0(A)) return dQ.sort(A);
        var Q = pQ.pageYOffset || 0;
        return TA.getAll().forEach(function(B) {
            return B._sortY = B.trigger ? Q + B.trigger.getBoundingClientRect().top : B.start + pQ.innerHeight;
        }), dQ.sort(A || function(B, E) {
            return (B.vars.refreshPriority || 0) * -1e6 + (B.vars.containerAnimation ? 1e6 : B._sortY) - ((E.vars.containerAnimation ? 1e6 : E._sortY) + (E.vars.refreshPriority || 0) * -1e6);
        });
    };
    TA.observe = function(A) {
        return new aB(A);
    };
    TA.normalizeScroll = function(A) {
        if (typeof A === "undefined") return UE;
        if (A === !0 && UE) return UE.enable();
        if (A === !1) {
            UE && UE.kill(), UE = A;
            return;
        }
        var Q = A instanceof aB ? A : $2(A);
        return UE && UE.target === Q.target && UE.kill(), x8(Q.target) && (UE = Q), Q;
    };
    TA.core = {
        _getVelocityProp: H6,
        _inputObserver: CR,
        _scrollers: uQ,
        _proxies: EI,
        bridge: {
            ss: function() {
                lE || b8("scrollStart"), lE = c0();
            },
            ref: function() {
                return m0;
            }
        }
    };
    iW() && IQ.registerPlugin(TA);
});

function L1(A) {
    A = JR(A) && X2.test(A) ? document.querySelector(A) || A : A;
    var B, Q = A.getAttribute ? A : 0;
    if (Q && (A = A.getAttribute("d"))) {
        if (!Q._gsPath) Q._gsPath = {};
        return B = Q._gsPath[A], B && !B._dirty ? B : Q._gsPath[A] = M1(A);
    }
    return !A ? console.warn("Expecting a <path> element or an SVG path data string") : JR(A) ? M1(A) : qR(A[0]) ? [ A ] : A;
}

function w2(A) {
    var Q = [], B = 0;
    for (;B < A.length; B++) Q[B] = ZR(A[B], A[B].slice(0));
    return ZR(A, Q);
}

function P2(A) {
    var B, Q = 0;
    A.reverse();
    for (;Q < A.length; Q += 2) B = A[Q], A[Q] = A[Q + 1], A[Q + 1] = B;
    A.reversed = !A.reversed;
}

function DR(A, Q) {
    var I, C, K, J, U, G, H, Z, q, Y, W, $, D, R, N, X, F, P, L, z, T, V, B = A.tagName.toLowerCase(), E = .552284749831;
    if (B === "path" || !A.getBBox) return A;
    if (G = S2(A, "x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"), V = j2(A, T2[B]), 
    B === "rect") if (J = V.rx, U = V.ry || J, C = V.x, K = V.y, Y = V.width - J * 2, 
    W = V.height - U * 2, J || U) $ = C + J * (1 - E), D = C + J, R = D + Y, N = R + J * E, 
    X = R + J, F = K + U * (1 - E), P = K + U, L = P + W, z = L + U * E, T = L + U, 
    I = "M" + X + "," + P + " V" + L + " C" + [ X, z, N, T, R, T, R - (R - D) / 3, T, D + (R - D) / 3, T, D, T, $, T, C, z, C, L, C, L - (L - P) / 3, C, P + (L - P) / 3, C, P, C, F, $, K, D, K, D + (R - D) / 3, K, R - (R - D) / 3, K, R, K, N, K, X, F, X, P ].join(",") + "z"; else I = "M" + (C + Y) + "," + K + " v" + W + " h" + -Y + " v" + -W + " h" + Y + "z"; else if (B === "circle" || B === "ellipse") {
        if (B === "circle") J = U = V.r, Z = J * E; else J = V.rx, U = V.ry, Z = U * E;
        C = V.cx, K = V.cy, H = J * E, I = "M" + (C + J) + "," + K + " C" + [ C + J, K + Z, C + H, K + U, C, K + U, C - H, K + U, C - J, K + Z, C - J, K, C - J, K - Z, C - H, K - U, C, K - U, C + H, K - U, C + J, K - Z, C + J, K ].join(",") + "z";
    } else if (B === "line") I = "M" + V.x1 + "," + V.y1 + " L" + V.x2 + "," + V.y2; else if (B === "polyline" || B === "polygon") if (q = (A.getAttribute("points") + "").match(W2) || [], 
    C = q.shift(), K = q.shift(), I = "M" + C + "," + K + " L" + q.join(","), B === "polygon") I += "," + C + "," + K + "z";
    if (G.setAttribute("d", l7(G._gsRawPath = M1(I))), Q && A.parentNode) A.parentNode.insertBefore(G, A), 
    A.parentNode.removeChild(A);
    return G;
}

function WR(A, Q, B) {
    var K, E = A[Q], I = A[Q + 2], C = A[Q + 4];
    return E += (I - E) * B, I += (C - I) * B, E += (I - E) * B, K = I + (C + (A[Q + 6] - C) * B - I) * B - E, 
    E = A[Q + 1], I = A[Q + 3], C = A[Q + 5], E += (I - E) * B, I += (C - I) * B, E += (I - E) * B, 
    UB(O2(I + (C + (A[Q + 7] - C) * B - I) * B - E, K) * N2);
}

function m7(A, Q, B) {
    B = M2(B) ? 1 : UR(B) || 0, Q = UR(Q) || 0;
    var E = Math.max(0, ~~(sE(B - Q) - 1e-8)), I = w2(A);
    if (Q > B) Q = 1 - Q, B = 1 - B, z2(I), I.totalLength = 0;
    if (Q < 0 || B < 0) {
        var C = Math.abs(~~Math.min(Q, B)) + 1;
        Q += C, B += C;
    }
    I.totalLength || hC(I);
    var R, N, X, F, P, L, z, T, K = B > 1, J = HR(I, Q, L2, !0), U = HR(I, B, V2), G = U.segment, H = J.segment, Z = U.segIndex, q = J.segIndex, Y = U.i, W = J.i, $ = q === Z, D = Y === W && $;
    if (K || E) {
        if (R = Z < q || $ && Y < W || D && U.t < J.t, GR(I, q, W, J.t)) if (q++, !R) if (Z++, 
        D) U.t = (U.t - J.t) / (1 - J.t), Y = 0; else if ($) Y -= W;
        if (Math.abs(1 - (B - Q)) < 1e-5) Z = q - 1; else if (!U.t && Z) Z--; else if (GR(I, Z, Y, U.t) && R) q++;
        if (J.t === 1) q = (q + 1) % I.length;
        P = [], L = I.length, z = 1 + L * E, T = q, z += (L - q + Z) % L;
        for (F = 0; F < z; F++) k2(P, I[T++ % L]);
        I = P;
    } else if (X = U.t === 1 ? 6 : p7(G, Y, U.t), Q !== B) {
        N = p7(H, W, D ? J.t / U.t : J.t), $ && (X += N), G.splice(Y + X + 2), (N || W) && H.splice(0, W + N), 
        F = I.length;
        while (F--) (F < q || F > Z) && I.splice(F, 1);
    } else G.angle = WR(G, Y + X, 0), Y += X, J = G[Y], U = G[Y + 1], G.length = G.totalLength = 0, 
    G.totalPoints = I.totalPoints = 8, G.push(J, U, J, U, J, U, J, U);
    return I.totalLength = 0, I;
}

function _2(A, Q, B) {
    if (Q = Q || 0, !A.samples) A.samples = [], A.lookup = [];
    var W, $, D, R, N, X, F, P, L, z, T, V, O, x, j, h, p, E = ~~A.resolution || 12, I = 1 / E, C = B ? Q + B * 6 + 1 : A.length, K = A[Q], J = A[Q + 1], U = Q ? Q / 6 * E : 0, G = A.samples, H = A.lookup, Z = (Q ? A.minLength : d7) || d7, q = G[U + B * E - 1], Y = Q ? G[U - 1] : 0;
    G.length = H.length = 0;
    for ($ = Q + 2; $ < C; $ += 6) {
        if (D = A[$ + 4] - K, R = A[$ + 2] - K, N = A[$] - K, P = A[$ + 5] - J, L = A[$ + 3] - J, 
        z = A[$ + 1] - J, X = F = T = V = 0, sE(D) < .01 && sE(P) < .01 && sE(N) + sE(z) < .01) {
            if (A.length > 8) A.splice($, 6), $ -= 6, C -= 6;
        } else for (W = 1; W <= E; W++) {
            if (x = I * W, O = 1 - x, X = F - (F = (x * x * D + 3 * O * (x * R + O * N)) * x), 
            T = V - (V = (x * x * P + 3 * O * (x * L + O * z)) * x), h = tI(T * T + X * X), 
            h < Z) Z = h;
            Y += h, G[U++] = Y;
        }
        K += D, J += P;
    }
    if (q) {
        q -= Y;
        for (;U < G.length; U++) G[U] += q;
    }
    if (G.length && Z) {
        if (A.totalLength = p = G[G.length - 1] || 0, A.minLength = Z, p / Z < 9999) {
            h = j = 0;
            for (W = 0; W < p; W += Z) H[h++] = G[j] < W ? ++j : j;
        }
    } else A.totalLength = G[0] = 0;
    return Q ? Y - G[Q / 2 - 1] : Y;
}

function hC(A, Q) {
    var B, E, I;
    for (I = B = E = 0; I < A.length; I++) A[I].resolution = ~~Q || 12, E += A[I].length, 
    B += _2(A[I]);
    return A.totalPoints = E, A.totalLength = B, A;
}

function p7(A, Q, B) {
    if (B <= 0 || B >= 1) return 0;
    var E = A[Q], I = A[Q + 1], C = A[Q + 2], K = A[Q + 3], J = A[Q + 4], U = A[Q + 5], G = A[Q + 6], H = A[Q + 7], Z = E + (C - E) * B, q = C + (J - C) * B, Y = I + (K - I) * B, W = K + (U - K) * B, $ = Z + (q - Z) * B, D = Y + (W - Y) * B, R = J + (G - J) * B, N = U + (H - U) * B;
    return q += (R - q) * B, W += (N - W) * B, A.splice(Q + 2, 4, UB(Z), UB(Y), UB($), UB(D), UB($ + (q - $) * B), UB(D + (W - D) * B), UB(q), UB(W), UB(R), UB(N)), 
    A.samples && A.samples.splice(Q / 6 * A.resolution | 0, 0, 0, 0, 0, 0, 0, 0), 6;
}

function HR(A, Q, B, E) {
    if (B = B || {}, A.totalLength || hC(A), Q < 0 || Q > 1) Q = YR(Q);
    var K, J, U, G, H, Z, q, I = 0, C = A[0];
    if (!Q) q = Z = I = 0, C = A[0]; else if (Q === 1) q = 1, I = A.length - 1, C = A[I], 
    Z = C.length - 8; else {
        if (A.length > 1) {
            U = A.totalLength * Q, H = Z = 0;
            while ((H += A[Z++].totalLength) < U) I = Z;
            C = A[I], G = H - C.totalLength, Q = (U - G) / (H - G) || 0;
        }
        if (K = C.samples, J = C.resolution, U = C.totalLength * Q, Z = C.lookup.length ? C.lookup[~~(U / C.minLength)] || 0 : $R(K, U, Q), 
        G = Z ? K[Z - 1] : 0, H = K[Z], H < U) G = H, H = K[++Z];
        if (q = 1 / J * ((U - G) / (H - G) + Z % J), Z = ~~(Z / J) * 6, E && q === 1) if (Z + 6 < C.length) Z += 6, 
        q = 0; else if (I + 1 < A.length) Z = q = 0, C = A[++I];
    }
    return B.t = q, B.i = Z, B.path = A, B.segment = C, B.segIndex = I, B;
}

function c7(A, Q, B, E) {
    var K, J, U, G, H, Z, q, Y, W, I = A[0], C = E || {};
    if (Q < 0 || Q > 1) Q = YR(Q);
    if (I.lookup || hC(A), A.length > 1) {
        U = A.totalLength * Q, H = Z = 0;
        while ((H += A[Z++].totalLength) < U) I = A[Z];
        G = H - I.totalLength, Q = (U - G) / (H - G) || 0;
    }
    if (K = I.samples, J = I.resolution, U = I.totalLength * Q, Z = I.lookup.length ? I.lookup[Q < 1 ? ~~(U / I.minLength) : I.lookup.length - 1] || 0 : $R(K, U, Q), 
    G = Z ? K[Z - 1] : 0, H = K[Z], H < U) G = H, H = K[++Z];
    if (q = 1 / J * ((U - G) / (H - G) + Z % J) || 0, W = 1 - q, Z = ~~(Z / J) * 6, 
    Y = I[Z], C.x = UB((q * q * (I[Z + 6] - Y) + 3 * W * (q * (I[Z + 4] - Y) + W * (I[Z + 2] - Y))) * q + Y), 
    C.y = UB((q * q * (I[Z + 7] - (Y = I[Z + 1])) + 3 * W * (q * (I[Z + 5] - Y) + W * (I[Z + 3] - Y))) * q + Y), 
    B) C.angle = I.totalLength ? WR(I, Z, q >= 1 ? .999999999 : q ? q : 1e-9) : I.angle || 0;
    return C;
}

function bK(A, Q, B, E, I, C, K) {
    var U, G, H, Z, q, J = A.length;
    while (--J > -1) {
        U = A[J], G = U.length;
        for (H = 0; H < G; H += 2) Z = U[H], q = U[H + 1], U[H] = Z * Q + q * E + C, U[H + 1] = Z * B + q * I + K;
    }
    return A._dirty = 1, A;
}

function y2(A, Q, B, E, I, C, K, J, U) {
    if (A === J && Q === U) return;
    B = sE(B), E = sE(E);
    var G = I % 360 * F2, H = y6(G), Z = _6(G), q = Math.PI, Y = q * 2, W = (A - J) / 2, $ = (Q - U) / 2, D = H * W + Z * $, R = -Z * W + H * $, N = D * D, X = R * R, F = N / (B * B) + X / (E * E);
    if (F > 1) B = tI(F) * B, E = tI(F) * E;
    var P = B * B, L = E * E, z = (P * L - P * X - L * N) / (P * X + L * N);
    if (z < 0) z = 0;
    var T = (C === K ? -1 : 1) * tI(z), V = T * (B * R / E), O = T * (-E * D / B), x = (A + J) / 2, j = (Q + U) / 2, h = x + (H * V - Z * O), p = j + (Z * V + H * O), i = (D - V) / B, c = (R - O) / E, t = (-D - V) / B, a = (-R - O) / E, KA = i * i + c * c, g = (c < 0 ? -1 : 1) * Math.acos(i / tI(KA)), OA = (i * a - c * t < 0 ? -1 : 1) * Math.acos((i * t + c * a) / tI(KA * (t * t + a * a)));
    if (isNaN(OA) && (OA = q), !K && OA > 0) OA -= Y; else if (K && OA < 0) OA += Y;
    g %= Y, OA %= Y;
    var JA, PA = Math.ceil(sE(OA) / (Y / 4)), IA = [], XA = OA / PA, f = 1.3333333333333333 * _6(XA / 2) / (1 + y6(XA / 2)), M = H * B, S = Z * B, s = Z * -E, QA = H * E;
    for (JA = 0; JA < PA; JA++) I = g + JA * XA, D = y6(I), R = _6(I), i = y6(I += XA), 
    c = _6(I), IA.push(D - f * R, R + f * D, i + f * c, c - f * i, i, c);
    for (JA = 0; JA < IA.length; JA += 2) D = IA[JA], R = IA[JA + 1], IA[JA] = D * M + R * s + h, 
    IA[JA + 1] = D * S + R * QA + p;
    return IA[JA - 2] = J, IA[JA - 1] = U, IA;
}

function M1(A) {
    var G, H, Z, q, Y, W, $, D, R, N, X, F, P, L, z, Q = (A + "").replace(R2, function(V) {
        var O = +V;
        return O < 1e-4 && O > -1e-4 ? 0 : O;
    }).match(D2) || [], B = [], E = 0, I = 0, C = .6666666666666666, K = Q.length, J = 0, U = "ERROR: malformed path: " + A, T = function(O, x, j, h) {
        N = (j - O) / 3, X = (h - x) / 3, $.push(O + N, x + X, j - N, h - X, j, h);
    };
    if (!A || !isNaN(Q[0]) || isNaN(Q[1])) return console.log(U), B;
    for (G = 0; G < K; G++) {
        if (P = Y, isNaN(Q[G])) Y = Q[G].toUpperCase(), W = Y !== Q[G]; else G--;
        if (Z = +Q[G + 1], q = +Q[G + 2], W) Z += E, q += I;
        if (!G) D = Z, R = q;
        if (Y === "M") {
            if ($) if ($.length < 8) B.length -= 1; else J += $.length;
            E = D = Z, I = R = q, $ = [ Z, q ], B.push($), G += 2, Y = "L";
        } else if (Y === "C") {
            if (!$) $ = [ 0, 0 ];
            if (!W) E = I = 0;
            $.push(Z, q, E + Q[G + 3] * 1, I + Q[G + 4] * 1, E += Q[G + 5] * 1, I += Q[G + 6] * 1), 
            G += 6;
        } else if (Y === "S") {
            if (N = E, X = I, P === "C" || P === "S") N += E - $[$.length - 4], X += I - $[$.length - 3];
            if (!W) E = I = 0;
            $.push(N, X, Z, q, E += Q[G + 3] * 1, I += Q[G + 4] * 1), G += 4;
        } else if (Y === "Q") {
            if (N = E + (Z - E) * C, X = I + (q - I) * C, !W) E = I = 0;
            E += Q[G + 3] * 1, I += Q[G + 4] * 1, $.push(N, X, E + (Z - E) * C, I + (q - I) * C, E, I), 
            G += 4;
        } else if (Y === "T") N = E - $[$.length - 4], X = I - $[$.length - 3], $.push(E + N, I + X, Z + (E + N * 1.5 - Z) * C, q + (I + X * 1.5 - q) * C, E = Z, I = q), 
        G += 2; else if (Y === "H") T(E, I, E = Z, I), G += 1; else if (Y === "V") T(E, I, E, I = Z + (W ? I - E : 0)), 
        G += 1; else if (Y === "L" || Y === "Z") {
            if (Y === "Z") Z = D, q = R, $.closed = !0;
            if (Y === "L" || sE(E - Z) > .5 || sE(I - q) > .5) if (T(E, I, Z, q), Y === "L") G += 2;
            E = Z, I = q;
        } else if (Y === "A") {
            if (L = Q[G + 4], z = Q[G + 5], N = Q[G + 6], X = Q[G + 7], H = 7, L.length > 1) {
                if (L.length < 3) X = N, N = z, H--; else X = z, N = L.substr(2), H -= 2;
                z = L.charAt(1), L = L.charAt(0);
            }
            if (F = y2(E, I, +Q[G + 1], +Q[G + 2], +Q[G + 3], +L, +z, (W ? E : 0) + N * 1, (W ? I : 0) + X * 1), 
            G += H, F) for (H = 0; H < F.length; H++) $.push(F[H]);
            E = $[$.length - 2], I = $[$.length - 1];
        } else console.log(U);
    }
    if (G = $.length, G < 6) B.pop(), G = 0; else if ($[0] === $[G - 2] && $[1] === $[G - 1]) $.closed = !0;
    return B.totalPoints = J + G, B;
}

function RR(A, Q) {
    if (Q === void 0) Q = 1;
    var B = A[0], E = 0, I = [ B, E ], C = 2;
    for (;C < A.length; C += 2) I.push(B, E, A[C], E = (A[C] - B) * Q / 2, B = A[C], -E);
    return I;
}

function f6(A, Q) {
    sE(A[0] - A[2]) < 1e-4 && sE(A[1] - A[3]) < 1e-4 && (A = A.slice(2));
    var Z, q, Y, W, $, D, R, N, X, F, P, L, z, T, V, B = A.length - 2, E = +A[0], I = +A[1], C = +A[2], K = +A[3], J = [ E, I, E, I ], U = C - E, G = K - I, H = Math.abs(A[B] - E) < .001 && Math.abs(A[B + 1] - I) < .001;
    if (H) A.push(C, K), C = E, K = I, E = A[B - 2], I = A[B - 1], A.unshift(E, I), 
    B += 4;
    Q = Q || Q === 0 ? +Q : 1;
    for (Y = 2; Y < B; Y += 2) {
        if (Z = E, q = I, E = C, I = K, C = +A[Y + 2], K = +A[Y + 3], E === C && I === K) continue;
        if (W = U, $ = G, U = C - E, G = K - I, D = tI(W * W + $ * $), R = tI(U * U + G * G), 
        N = tI(Math.pow(U / R + W / D, 2) + Math.pow(G / R + $ / D, 2)), X = (D + R) * Q * .25 / N, 
        F = E - (E - Z) * (D ? X / D : 0), P = E + (C - E) * (R ? X / R : 0), L = E - (F + ((P - F) * (D * 3 / (D + R) + .5) / 4 || 0)), 
        z = I - (I - q) * (D ? X / D : 0), T = I + (K - I) * (R ? X / R : 0), V = I - (z + ((T - z) * (D * 3 / (D + R) + .5) / 4 || 0)), 
        E !== Z || I !== q) J.push(UB(F + L), UB(z + V), UB(E), UB(I), UB(P + L), UB(T + V));
    }
    if (E !== C || I !== K || J.length < 4 ? J.push(UB(C), UB(K), UB(C), UB(K)) : J.length -= 2, 
    J.length === 2) J.push(E, I, E, I, E, I); else if (H) J.splice(0, 6), J.length = J.length - 6;
    return J;
}

function l7(A) {
    if (qR(A[0])) A = [ A ];
    var E, I, C, K, Q = "", B = A.length;
    for (I = 0; I < B; I++) {
        K = A[I], Q += "M" + UB(K[0]) + "," + UB(K[1]) + " C", E = K.length;
        for (C = 2; C < E; C++) Q += UB(K[C++]) + "," + UB(K[C++]) + " " + UB(K[C++]) + "," + UB(K[C++]) + " " + UB(K[C++]) + "," + UB(K[C]) + " ";
        if (K.closed) Q += "z";
    }
    return Q;
}

var D2, W2, R2, X2, F2, N2, _6, y6, sE, tI, O2, L2, V2, T2, d7 = 1e8, JR = function(Q) {
    return typeof Q === "string";
}, qR = function(Q) {
    return typeof Q === "number";
}, M2 = function(Q) {
    return typeof Q === "undefined";
}, x6 = 1e5, YR = function(Q) {
    return Math.round((Q + d7) % 1 * x6) / x6 || (Q < 0 ? 0 : 1);
}, UB = function(Q) {
    return Math.round(Q * x6) / x6 || 0;
}, UR = function(Q) {
    return Math.round(Q * 1e10) / 1e10 || 0;
}, GR = function(Q, B, E, I) {
    var C = Q[B], K = I === 1 ? 6 : p7(C, E, I);
    if ((K || !I) && K + E + 2 < C.length) return Q.splice(B, 0, C.slice(0, E + K + 2)), 
    C.splice(0, E + K), 1;
}, $R = function(Q, B, E) {
    var I = Q.length, C = ~~(E * I);
    if (Q[C] > B) {
        while (--C && Q[C] > B) ;
        C < 0 && (C = 0);
    } else while (Q[++C] < B && C < I) ;
    return C < I ? C : I - 1;
}, z2 = function(Q, B) {
    var E = Q.length;
    B || Q.reverse();
    while (E--) Q[E].reversed || P2(Q[E]);
}, ZR = function(Q, B) {
    if (B.totalLength = Q.totalLength, Q.samples) B.samples = Q.samples.slice(0), B.lookup = Q.lookup.slice(0), 
    B.minLength = Q.minLength, B.resolution = Q.resolution; else if (Q.totalPoints) B.totalPoints = Q.totalPoints;
    return B;
}, k2 = function(Q, B) {
    var E = Q.length, I = Q[E - 1] || [], C = I.length;
    if (E && B[0] === I[C - 2] && B[1] === I[C - 1]) B = I.concat(B.slice(2)), E--;
    Q[E] = B;
}, S2 = function(Q, B) {
    var K, E = document.createElementNS("http://www.w3.org/2000/svg", "path"), I = [].slice.call(Q.attributes), C = I.length;
    B = "," + B + ",";
    while (--C > -1) if (K = I[C].nodeName.toLowerCase(), B.indexOf("," + K + ",") < 0) E.setAttributeNS(null, K, I[C].nodeValue);
    return E;
}, j2 = function(Q, B) {
    var E = B ? B.split(",") : [], I = {}, C = E.length;
    while (--C > -1) I[E[C]] = +Q.getAttribute(E[C]) || 0;
    return I;
};

var XR = VA(() => {
    /*!
 * paths 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
    D2 = /[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, W2 = /(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/gi, 
    R2 = /[\+\-]?\d*\.?\d+e[\+\-]?\d+/gi, X2 = /(^[#\.][a-z]|[a-y][a-z])/i, F2 = Math.PI / 180, 
    N2 = 180 / Math.PI, _6 = Math.sin, y6 = Math.cos, sE = Math.abs, tI = Math.sqrt, 
    O2 = Math.atan2, L2 = {}, V2 = {};
    T2 = {
        rect: "rx,ry,x,y,width,height",
        circle: "r,cx,cy",
        ellipse: "rx,ry,cx,cy",
        line: "x1,x2,y1,y2"
    };
});

function v8(A, Q, B, E) {
    if (!A || !A.parentNode || (eI || NR(A)).documentElement === A) return new k1;
    var I = x2(A), C = a7(A), K = C ? OR : MR, J = u2(A, B), U = K[0].getBoundingClientRect(), G = K[1].getBoundingClientRect(), H = K[2].getBoundingClientRect(), Z = J.parentNode, q = !E && h2(A), Y = new k1((G.left - U.left) / 100, (G.top - U.top) / 100, (H.left - U.left) / 100, (H.top - U.top) / 100, U.left + (q ? 0 : b2()), U.top + (q ? 0 : f2()));
    if (Z.removeChild(J), I) {
        U = I.length;
        while (U--) G = I[U], G.scaleX = G.scaleY = 0, G.renderTransform(1, G);
    }
    return Q ? Y.inverse() : Y;
}

var eI, h8, n7, v6, V1, b6, h6, z1, i7, FR, OR, MR, k1, II = "transform", NR = function(Q) {
    var B = Q.ownerDocument || Q;
    if (!(II in Q.style) && "msTransform" in Q.style) II = "msTransform", i7 = II + "Origin";
    while (B.parentNode && (B = B.parentNode)) ;
    if (h8 = window, h6 = new k1, B) {
        eI = B, n7 = B.documentElement, v6 = B.body, z1 = eI.createElementNS("http://www.w3.org/2000/svg", "g"), 
        z1.style.transform = "none";
        var E = B.createElement("div"), I = B.createElement("div"), C = B && (B.body || B.firstElementChild);
        if (C && C.appendChild) C.appendChild(E), E.appendChild(I), E.setAttribute("style", "position:static;transform:translate3d(0,0,1px)"), 
        FR = I.offsetParent !== E, C.removeChild(E);
    }
    return B;
}, x2 = function(Q) {
    var B, E;
    while (Q && Q !== v6) {
        if (E = Q._gsap, E && E.uncache && E.get(Q, "x"), E && !E.scaleX && !E.scaleY && E.renderTransform) E.scaleX = E.scaleY = 1e-4, 
        E.renderTransform(1, E), B ? B.push(E) : B = [ E ];
        Q = Q.parentNode;
    }
    return B;
}, f2 = function() {
    return h8.pageYOffset || eI.scrollTop || n7.scrollTop || v6.scrollTop || 0;
}, b2 = function() {
    return h8.pageXOffset || eI.scrollLeft || n7.scrollLeft || v6.scrollLeft || 0;
}, a7 = function(Q) {
    return Q.ownerSVGElement || ((Q.tagName + "").toLowerCase() === "svg" ? Q : null);
}, h2 = function A(Q) {
    if (h8.getComputedStyle(Q).position === "fixed") return !0;
    if (Q = Q.parentNode, Q && Q.nodeType === 1) return A(Q);
}, s7 = function A(Q, B) {
    if (Q.parentNode && (eI || NR(Q))) {
        var E = a7(Q), I = E ? E.getAttribute("xmlns") || "http://www.w3.org/2000/svg" : "http://www.w3.org/1999/xhtml", C = E ? B ? "rect" : "g" : "div", K = B !== 2 ? 0 : 100, J = B === 3 ? 100 : 0, U = "position:absolute;display:block;pointer-events:none;margin:0;padding:0;", G = eI.createElementNS ? eI.createElementNS(I.replace(/^https/, "http"), C) : eI.createElement(C);
        if (B) if (!E) {
            if (!V1) V1 = A(Q), V1.style.cssText = U;
            G.style.cssText = U + "width:0.1px;height:0.1px;top:" + J + "px;left:" + K + "px", 
            V1.appendChild(G);
        } else b6 || (b6 = A(Q)), G.setAttribute("width", .01), G.setAttribute("height", .01), 
        G.setAttribute("transform", "translate(" + K + "," + J + ")"), b6.appendChild(G);
        return G;
    }
    throw "Need document and parent.";
}, v2 = function(Q) {
    var B = new k1, E = 0;
    for (;E < Q.numberOfItems; E++) B.multiply(Q.getItem(E).matrix);
    return B;
}, g2 = function(Q) {
    var E, B = Q.getCTM();
    if (!B) E = Q.style[II], Q.style[II] = "none", Q.appendChild(z1), B = z1.getCTM(), 
    Q.removeChild(z1), E ? Q.style[II] = E : Q.style.removeProperty(II.replace(/([A-Z])/g, "-$1").toLowerCase());
    return B || h6.clone();
}, u2 = function(Q, B) {
    var U, G, H, Z, q, Y, E = a7(Q), I = Q === E, C = E ? OR : MR, K = Q.parentNode, J = K && !E && K.shadowRoot && K.shadowRoot.appendChild ? K.shadowRoot : K;
    if (Q === h8) return Q;
    if (C.length || C.push(s7(Q, 1), s7(Q, 2), s7(Q, 3)), U = E ? b6 : V1, E) {
        if (I) H = g2(Q), Z = -H.e / H.a, q = -H.f / H.d, G = h6; else if (Q.getBBox) H = Q.getBBox(), 
        G = Q.transform ? Q.transform.baseVal : {}, G = !G.numberOfItems ? h6 : G.numberOfItems > 1 ? v2(G) : G.getItem(0).matrix, 
        Z = G.a * H.x + G.c * H.y, q = G.b * H.x + G.d * H.y; else G = new k1, Z = q = 0;
        if (B && Q.tagName.toLowerCase() === "g") Z = q = 0;
        (I ? E : K).appendChild(U), U.setAttribute("transform", "matrix(" + G.a + "," + G.b + "," + G.c + "," + G.d + "," + (G.e + Z) + "," + (G.f + q) + ")");
    } else {
        if (Z = q = 0, FR) {
            G = Q.offsetParent, H = Q;
            while (H && (H = H.parentNode) && H !== G && H.parentNode) if ((h8.getComputedStyle(H)[II] + "").length > 4) Z = H.offsetLeft, 
            q = H.offsetTop, H = 0;
        }
        if (Y = h8.getComputedStyle(Q), Y.position !== "absolute" && Y.position !== "fixed") {
            G = Q.offsetParent;
            while (K && K !== G) Z += K.scrollLeft || 0, q += K.scrollTop || 0, K = K.parentNode;
        }
        H = U.style, H.top = Q.offsetTop - q + "px", H.left = Q.offsetLeft - Z + "px", H[II] = Y[II], 
        H[i7] = Y[i7], H.position = Y.position === "fixed" ? "fixed" : "absolute", J.appendChild(U);
    }
    return U;
}, o7 = function(Q, B, E, I, C, K, J) {
    return Q.a = B, Q.b = E, Q.c = I, Q.d = C, Q.e = K, Q.f = J, Q;
};

var LR = VA(() => {
    /*!
 * matrix 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
    i7 = II + "Origin", OR = [], MR = [], k1 = function() {
        function A(B, E, I, C, K, J) {
            if (B === void 0) B = 1;
            if (E === void 0) E = 0;
            if (I === void 0) I = 0;
            if (C === void 0) C = 1;
            if (K === void 0) K = 0;
            if (J === void 0) J = 0;
            o7(this, B, E, I, C, K, J);
        }
        var Q = A.prototype;
        return Q.inverse = function() {
            var E = this.a, I = this.b, C = this.c, K = this.d, J = this.e, U = this.f, G = E * K - I * C || 1e-10;
            return o7(this, K / G, -I / G, -C / G, E / G, (C * U - K * J) / G, -(E * U - I * J) / G);
        }, Q.multiply = function(E) {
            var I = this.a, C = this.b, K = this.c, J = this.d, U = this.e, G = this.f, H = E.a, Z = E.c, q = E.b, Y = E.d, W = E.e, $ = E.f;
            return o7(this, H * I + q * K, H * C + q * J, Z * I + Y * K, Z * C + Y * J, U + W * I + $ * K, G + W * C + $ * J);
        }, Q.clone = function() {
            return new A(this.a, this.b, this.c, this.d, this.e, this.f);
        }, Q.equals = function(E) {
            var I = this.a, C = this.b, K = this.c, J = this.d, U = this.e, G = this.f;
            return I === E.a && C === E.b && K === E.c && J === E.d && U === E.e && G === E.f;
        }, Q.apply = function(E, I) {
            if (I === void 0) I = {};
            var {x: C, y: K} = E, J = this.a, U = this.b, G = this.c, H = this.d, Z = this.e, q = this.f;
            return I.x = C * J + K * G + Z || 0, I.y = C * U + K * H + q || 0, I;
        }, A;
    }();
});

var d2, p2, m2, oE, wR, hK, t7, r7, VR, s2, u6, c2 = function() {
    return oE || typeof window !== "undefined" && (oE = window.gsap) && oE.registerPlugin && oE;
}, w1 = function(Q, B, E, I) {
    var C = B.length, K = I === 2 ? 0 : I, J = 0;
    for (;J < C; J++) Q[K] = parseFloat(B[J][E]), I === 2 && (Q[K + 1] = 0), K += 2;
    return Q;
}, vK = function(Q, B, E) {
    return parseFloat(Q._gsap.get(Q, B, E || "px")) || 0;
}, PR = function(Q) {
    var I, B = Q[0], E = Q[1];
    for (I = 2; I < Q.length; I += 2) B = Q[I] += B, E = Q[I + 1] += E;
}, zR = function(Q, B, E, I, C, K, J, U, G) {
    if (J.type === "cubic") B = [ B ]; else {
        J.fromCurrent !== !1 && B.unshift(vK(E, I, U), C ? vK(E, C, G) : 0), J.relative && PR(B);
        var H = C ? f6 : RR;
        B = [ H(B, J.curviness) ];
    }
    return B = K(SR(B, E, J)), g6(Q, E, I, B, "x", U), C && g6(Q, E, C, B, "y", G), 
    hC(B, J.resolution || (J.curviness === 0 ? 20 : 12));
}, l2 = function(Q) {
    return Q;
}, kR = function(Q, B, E) {
    var J, I = v8(Q), C = 0, K = 0;
    if ((Q.tagName + "").toLowerCase() === "svg") J = Q.viewBox.baseVal, J.width || (J = {
        width: +Q.getAttribute("width"),
        height: +Q.getAttribute("height")
    }); else J = B && Q.getBBox && Q.getBBox();
    if (B && B !== "auto") C = B.push ? B[0] * (J ? J.width : Q.offsetWidth || 0) : B.x, 
    K = B.push ? B[1] * (J ? J.height : Q.offsetHeight || 0) : B.y;
    return E.apply(C || K ? I.apply({
        x: C,
        y: K
    }) : {
        x: I.e,
        y: I.f
    });
}, e7 = function(Q, B, E, I) {
    var Z, C = v8(Q.parentNode, !0, !0), K = C.clone().multiply(v8(B)), J = kR(Q, E, C), U = kR(B, I, C), G = U.x, H = U.y;
    if (K.e = K.f = 0, I === "auto" && B.getTotalLength && B.tagName.toLowerCase() === "path") Z = B.getAttribute("d").match(s2) || [], 
    Z = K.apply({
        x: +Z[0],
        y: +Z[1]
    }), G += Z.x, H += Z.y;
    if (Z) Z = K.apply(B.getBBox()), G -= Z.x, H -= Z.y;
    return K.e = G - J.x, K.f = H - J.y, K;
}, SR = function(Q, B, E) {
    var Y, W, $, {align: I, matrix: C, offsetX: K, offsetY: J, alignOrigin: U} = E, G = Q[0][0], H = Q[0][1], Z = vK(B, "x"), q = vK(B, "y");
    if (!Q || !Q.length) return L1("M0,0L0,0");
    if (I) if (I === "self" || (Y = t7(I)[0] || B) === B) bK(Q, 1, 0, 0, 1, Z - G, q - H); else {
        if (U && U[2] !== !1) oE.set(B, {
            transformOrigin: U[0] * 100 + "% " + U[1] * 100 + "%"
        }); else U = [ vK(B, "xPercent") / -100, vK(B, "yPercent") / -100 ];
        W = e7(B, Y, U, "auto"), $ = W.apply({
            x: G,
            y: H
        }), bK(Q, W.a, W.b, W.c, W.d, Z + W.e - ($.x - W.e), q + W.f - ($.y - W.f));
    }
    if (C) bK(Q, C.a, C.b, C.c, C.d, C.e, C.f); else if (K || J) bK(Q, 1, 0, 0, 1, K || 0, J || 0);
    return Q;
}, g6 = function(Q, B, E, I, C, K) {
    var J = B._gsap, U = J.harness, G = U && U.aliases && U.aliases[E], H = G && G.indexOf(",") < 0 ? G : E, Z = Q._pt = new wR(Q._pt, B, H, 0, 0, l2, 0, J.set(B, H, Q));
    Z.u = hK(J.get(B, H, K)) || 0, Z.path = I, Z.pp = C, Q._props.push(H);
}, o2 = function(Q, B) {
    return function(E) {
        return Q || B !== 1 ? m7(E, Q, B) : E;
    };
};

var TR = VA(() => {
    XR();
    LR();
    /*!
 * MotionPathPlugin 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/    d2 = "x,translateX,left,marginLeft,xPercent".split(","), p2 = "y,translateY,top,marginTop,yPercent".split(","), 
    m2 = Math.PI / 180, s2 = /[-+\.]*\d+\.?(?:e-|e\+)?\d*/g, u6 = {
        version: "3.13.0",
        name: "motionPath",
        register: function(Q, B, E) {
            oE = Q, hK = oE.utils.getUnit, t7 = oE.utils.toArray, r7 = oE.core.getStyleSaver, 
            VR = oE.core.reverting || function() {}, wR = E;
        },
        init: function(Q, B, E) {
            if (!oE) return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"), !1;
            if (!(typeof B === "object" && !B.style) || !B.path) B = {
                path: B
            };
            var W, $, I = [], C = B, K = C.path, J = C.autoRotate, U = C.unitX, G = C.unitY, H = C.x, Z = C.y, q = K[0], Y = o2(B.start, "end" in B ? B.end : 1);
            if (this.rawPaths = I, this.target = Q, this.tween = E, this.styles = r7 && r7(Q, "transform"), 
            this.rotate = J || J === 0) this.rOffset = parseFloat(J) || 0, this.radians = !!B.useRadians, 
            this.rProp = B.rotation || "rotation", this.rSet = Q._gsap.set(Q, this.rProp, this), 
            this.ru = hK(Q._gsap.get(Q, this.rProp)) || 0;
            if (Array.isArray(K) && !("closed" in K) && typeof q !== "number") {
                for ($ in q) if (!H && ~d2.indexOf($)) H = $; else if (!Z && ~p2.indexOf($)) Z = $;
                if (H && Z) I.push(zR(this, w1(w1([], K, H, 0), K, Z, 1), Q, H, Z, Y, B, U || hK(K[0][H]), G || hK(K[0][Z]))); else H = Z = 0;
                for ($ in q) $ !== H && $ !== Z && I.push(zR(this, w1([], K, $, 2), Q, $, 0, Y, B, hK(K[0][$])));
            } else W = Y(SR(L1(B.path), Q, B)), hC(W, B.resolution), I.push(W), g6(this, Q, B.x || "x", W, "x", B.unitX || "px"), 
            g6(this, Q, B.y || "y", W, "y", B.unitY || "px");
            E.vars.immediateRender && this.render(E.progress(), this);
        },
        render: function(Q, B) {
            var E = B.rawPaths, I = E.length, C = B._pt;
            if (B.tween._time || !VR()) {
                if (Q > 1) Q = 1; else if (Q < 0) Q = 0;
                while (I--) c7(E[I], Q, !I && B.rotate, E[I]);
                while (C) C.set(C.t, C.p, C.path[C.pp] + C.u, C.d, Q), C = C._next;
                B.rotate && B.rSet(B.target, B.rProp, E[0].angle * (B.radians ? m2 : 1) + B.rOffset + B.ru, B, Q);
            } else B.styles.revert();
        },
        getLength: function(Q) {
            return hC(L1(Q)).totalLength;
        },
        sliceRawPath: m7,
        getRawPath: L1,
        pointsToSegment: f6,
        stringToRawPath: M1,
        rawPathToString: l7,
        transformRawPath: bK,
        getGlobalMatrix: v8,
        getPositionOnPath: c7,
        cacheRawPathMeasurements: hC,
        convertToPath: function(Q, B) {
            return t7(Q).map(function(E) {
                return DR(E, B !== !1);
            });
        },
        convertCoordinates: function(Q, B, E) {
            var I = v8(B, !0, !0).multiply(v8(Q));
            return E ? I.apply(E) : I;
        },
        getAlignMatrix: e7,
        getRelativePosition: function(Q, B, E, I) {
            var C = e7(Q, B, E, I);
            return {
                x: C.e,
                y: C.f
            };
        },
        arrayToRawPath: function(Q, B) {
            B = B || {};
            var E = w1(w1([], Q, B.x || "x", 0), Q, B.y || "y", 1);
            return B.relative && PR(E), [ B.type === "cubic" ? E : f6(E, B.curviness) ];
        }
    };
    c2() && oE.registerPlugin(u6);
});

var P1, gK, QH, jR, BH, n2, yR, xR, CI, i2 = () => QH || CI.register(window.gsap), d6 = A => typeof A === "string" ? d6(document.querySelectorAll(A)) : "length" in A ? Array.from(A) : [ A ], _R = A => d6(A).filter(Q => Q instanceof HTMLElement), AH = function() {}, fR = (A, Q) => {
    if (Q) {
        let I, C, K, J, B = new Set(A.join("").match(Q) || BH), E = A.length;
        if (B.size) while (--E > -1) {
            C = A[E];
            for (K of B) if (K.startsWith(C) && K.length > C.length) {
                I = 0, J = C;
                while (K.startsWith(J += A[E + ++I]) && J.length < K.length) ;
                if (I && J.length === K.length) {
                    A[E] = K, A.splice(E + 1, I);
                    break;
                }
            }
        }
    }
    return A;
}, bR = A => window.getComputedStyle(A).display === "inline" && (A.style.display = "inline-block"), uK = (A, Q, B) => Q.insertBefore(typeof A === "string" ? document.createTextNode(A) : A, B), EH = (A, Q, B) => {
    let E = Q[A + "sClass"] || "", {tag: I = "div", aria: C = "auto", propIndex: K = !1} = Q, J = A === "line" ? "block" : "inline-block", U = E.indexOf("++") > -1, G = H => {
        let Z = document.createElement(I), q = B.length + 1;
        if (E && (Z.className = E + (U ? " " + E + q : "")), K && Z.style.setProperty("--" + A, q + ""), 
        C !== "none" && Z.setAttribute("aria-hidden", "true"), I !== "span") Z.style.position = "relative", 
        Z.style.display = J;
        return Z.textContent = H, B.push(Z), Z;
    };
    return U && (E = E.replace("++", "")), G.collection = B, G;
}, a2 = (A, Q, B, E) => {
    let I = EH("line", B, E), C = window.getComputedStyle(A).textAlign || "left";
    return (K, J) => {
        let U = I("");
        U.style.textAlign = C, A.insertBefore(U, Q[K]);
        for (;K < J; K++) U.appendChild(Q[K]);
        U.normalize();
    };
}, hR = (A, Q, B, E, I, C, K, J, U, G) => {
    var H;
    let P, L, z, T, V, O, x, j, h, p, i, c, t, a, KA, g, OA, PA, Z = Array.from(A.childNodes), q = 0, {wordDelimiter: Y, reduceWhiteSpace: W = !0, prepareText: $} = Q, D = A.getBoundingClientRect(), R = D, N = !W && window.getComputedStyle(A).whiteSpace.substring(0, 3) === "pre", X = 0, F = B.collection;
    if (typeof Y === "object") z = Y.delimiter || Y, L = Y.replaceWith || ""; else L = Y === "" ? "" : Y || " ";
    P = L !== " ";
    for (;q < Z.length; q++) if (T = Z[q], T.nodeType === 3) {
        if (KA = T.textContent || "", W) KA = KA.replace(n2, " "); else if (N) KA = KA.replace(/\n/g, L + `\n`);
        $ && (KA = $(KA, A)), T.textContent = KA, V = L || z ? KA.split(z || L) : KA.match(J) || BH, 
        OA = V[V.length - 1], j = P ? OA.slice(-1) === " " : !OA, OA || V.pop(), R = D, 
        x = P ? V[0].charAt(0) === " " : !V[0], x && uK(" ", A, T), V[0] || V.shift(), fR(V, U), 
        C && G || (T.textContent = "");
        for (h = 1; h <= V.length; h++) {
            if (g = V[h - 1], !W && N && g.charAt(0) === `\n`) (H = T.previousSibling) == null || H.remove(), 
            uK(document.createElement("br"), A, T), g = g.slice(1);
            if (!W && g === "") uK(L, A, T); else if (g === " ") A.insertBefore(document.createTextNode(" "), T); else {
                if (P && g.charAt(0) === " " && uK(" ", A, T), X && h === 1 && !x && F.indexOf(X.parentNode) > -1) O = F[F.length - 1], 
                O.appendChild(document.createTextNode(E ? "" : g)); else O = B(E ? "" : g), uK(O, A, T), 
                X && h === 1 && !x && O.insertBefore(X, O.firstChild);
                if (E) {
                    i = jR ? fR([ ...jR.segment(g) ].map(IA => IA.segment), U) : g.match(J) || BH;
                    for (PA = 0; PA < i.length; PA++) O.appendChild(i[PA] === " " ? document.createTextNode(" ") : E(i[PA]));
                }
                if (C && G) {
                    if (KA = T.textContent = KA.substring(g.length + 1, KA.length), p = O.getBoundingClientRect(), 
                    p.top > R.top && p.left <= R.left) {
                        c = A.cloneNode(), t = A.childNodes[0];
                        while (t && t !== O) a = t, t = t.nextSibling, c.appendChild(a);
                        A.parentNode.insertBefore(c, A), I && bR(c);
                    }
                    R = p;
                }
                if (h < V.length || j) uK(h >= V.length ? " " : P && g.slice(-1) === " " ? " " + L : L, A, T);
            }
        }
        A.removeChild(T), X = 0;
    } else if (T.nodeType === 1) {
        if (K && K.indexOf(T) > -1) F.indexOf(T.previousSibling) > -1 && F[F.length - 1].appendChild(T), 
        X = T; else hR(T, Q, B, E, I, C, K, J, U, !0), X = 0;
        I && bR(T);
    }
}, vR = class A {
    constructor(Q, B) {
        this.isSplit = !1, i2(), this.elements = _R(Q), this.chars = [], this.words = [], 
        this.lines = [], this.masks = [], this.vars = B, this._split = () => this.isSplit && this.split(this.vars);
        let I, E = [], C = () => {
            let J, K = E.length;
            while (K--) {
                J = E[K];
                let U = J.element.offsetWidth;
                if (U !== J.width) {
                    J.width = U, this._split();
                    return;
                }
            }
        };
        this._data = {
            orig: E,
            obs: typeof ResizeObserver !== "undefined" && new ResizeObserver(() => {
                clearTimeout(I), I = setTimeout(C, 200);
            })
        }, AH(this), this.split(B);
    }
    split(Q) {
        this.isSplit && this.revert(), this.vars = Q = Q || this.vars || {};
        let F, {type: B = "chars,words,lines", aria: E = "auto", deepSlice: I = !0, smartWrap: C, onSplit: K, autoSplit: J = !1, specialChars: U, mask: G} = this.vars, H = B.indexOf("lines") > -1, Z = B.indexOf("chars") > -1, q = B.indexOf("words") > -1, Y = Z && !q && !H, W = U && ("push" in U ? new RegExp("(?:" + U.join("|") + ")", "gu") : U), $ = W ? new RegExp(W.source + "|" + yR.source, "gu") : yR, D = !!Q.ignore && _R(Q.ignore), {orig: R, animTime: N, obs: X} = this._data;
        if (Z || q || H) this.elements.forEach((P, L) => {
            R[L] = {
                element: P,
                html: P.innerHTML,
                ariaL: P.getAttribute("aria-label"),
                ariaH: P.getAttribute("aria-hidden")
            }, E === "auto" ? P.setAttribute("aria-label", (P.textContent || "").trim()) : E === "hidden" && P.setAttribute("aria-hidden", "true");
            let j, h, p, i, z = [], T = [], V = [], O = Z ? EH("char", Q, z) : null, x = EH("word", Q, T);
            if (hR(P, Q, x, O, Y, I && (H || Y), D, $, W, !1), H) {
                let a, c = d6(P.childNodes), t = a2(P, c, Q, V), KA = [], g = 0, OA = c.map(IA => IA.nodeType === 1 ? IA.getBoundingClientRect() : xR), PA = xR;
                for (j = 0; j < c.length; j++) if (a = c[j], a.nodeType === 1) if (a.nodeName === "BR") KA.push(a), 
                t(g, j + 1), g = j + 1, PA = OA[g]; else {
                    if (j && OA[j].top > PA.top && OA[j].left <= PA.left) t(g, j), g = j;
                    PA = OA[j];
                }
                g < j && t(g, j), KA.forEach(IA => {
                    var XA;
                    return (XA = IA.parentNode) == null ? void 0 : XA.removeChild(IA);
                });
            }
            if (!q) {
                for (j = 0; j < T.length; j++) if (h = T[j], Z || !h.nextSibling || h.nextSibling.nodeType !== 3) if (C && !H) {
                    p = document.createElement("span"), p.style.whiteSpace = "nowrap";
                    while (h.firstChild) p.appendChild(h.firstChild);
                    h.replaceWith(p);
                } else h.replaceWith(...h.childNodes); else if (i = h.nextSibling, i && i.nodeType === 3) i.textContent = (h.textContent || "") + (i.textContent || ""), 
                h.remove();
                T.length = 0, P.normalize();
            }
            this.lines.push(...V), this.words.push(...T), this.chars.push(...z);
        }), G && this[G] && this.masks.push(...this[G].map(P => {
            let L = P.cloneNode();
            return P.replaceWith(L), L.appendChild(P), P.className && (L.className = P.className.replace(/(\b\w+\b)/g, "$1-mask")), 
            L.style.overflow = "clip", L;
        }));
        if (this.isSplit = !0, gK && (J ? gK.addEventListener("loadingdone", this._split) : gK.status === "loading" && console.warn("SplitText called before fonts loaded")), 
        (F = K && K(this)) && F.totalTime) this._data.anim = N ? F.totalTime(N) : F;
        return H && J && this.elements.forEach((P, L) => {
            R[L].width = P.offsetWidth, X && X.observe(P);
        }), this;
    }
    revert() {
        var Q, B;
        let {orig: E, anim: I, obs: C} = this._data;
        if (C && C.disconnect(), E.forEach(({element: K, html: J, ariaL: U, ariaH: G}) => {
            K.innerHTML = J, U ? K.setAttribute("aria-label", U) : K.removeAttribute("aria-label"), 
            G ? K.setAttribute("aria-hidden", G) : K.removeAttribute("aria-hidden");
        }), this.chars.length = this.words.length = this.lines.length = E.length = this.masks.length = 0, 
        this.isSplit = !1, gK == null || gK.removeEventListener("loadingdone", this._split), 
        I) this._data.animTime = I.totalTime(), I.revert();
        return (B = (Q = this.vars).onRevert) == null || B.call(Q, this), this;
    }
    static create(Q, B) {
        return new A(Q, B);
    }
    static register(Q) {
        if (P1 = P1 || Q || window.gsap, P1) d6 = P1.utils.toArray, AH = P1.core.context || AH;
        if (!QH && window.innerWidth > 0) gK = document.fonts, QH = !0;
    }
};

var gR = VA(() => {
    /*!
 * SplitText 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2025, GreenSock. All rights reserved. Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle
 */
    jR = typeof Intl !== "undefined" ? new Intl.Segmenter : 0, BH = [], n2 = /\s+/g, 
    yR = new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.", "gu"), 
    xR = {
        left: 0,
        top: 0,
        width: 0,
        height: 0
    };
    vR.version = "3.13.0";
    CI = vR;
});

function dR() {
    let Q = window.innerWidth <= 991 ? uR : uR;
    TA.defaults({
        scroller: Q
    }), TA.refresh();
}

function t2(A, Q) {
    let B;
    return function() {
        let E = this, I = arguments;
        clearTimeout(B), B = setTimeout(() => A.apply(E, I), Q);
    };
}

var r2, m, uR = "body";

var LB = VA(() => {
    DW();
    KR();
    TR();
    gR();
    E1.registerPlugin(TA, u6, CI);
    r2 = {};
    E1.defaults(r2);
    dR();
    window.addEventListener("resize", t2(dR, 250));
    m = E1;
});

class WC {
    addEventListener(A, Q) {
        if (this._listeners === void 0) this._listeners = {};
        let B = this._listeners;
        if (B[A] === void 0) B[A] = [];
        if (B[A].indexOf(Q) === -1) B[A].push(Q);
    }
    hasEventListener(A, Q) {
        let B = this._listeners;
        if (B === void 0) return !1;
        return B[A] !== void 0 && B[A].indexOf(Q) !== -1;
    }
    removeEventListener(A, Q) {
        let B = this._listeners;
        if (B === void 0) return;
        let E = B[A];
        if (E !== void 0) {
            let I = E.indexOf(Q);
            if (I !== -1) E.splice(I, 1);
        }
    }
    dispatchEvent(A) {
        let Q = this._listeners;
        if (Q === void 0) return;
        let B = Q[A.type];
        if (B !== void 0) {
            A.target = this;
            let E = B.slice(0);
            for (let I = 0, C = E.length; I < C; I++) E[I].call(this, A);
            A.target = null;
        }
    }
}

function aE() {
    let A = Math.random() * 4294967295 | 0, Q = Math.random() * 4294967295 | 0, B = Math.random() * 4294967295 | 0, E = Math.random() * 4294967295 | 0;
    return (i0[A & 255] + i0[A >> 8 & 255] + i0[A >> 16 & 255] + i0[A >> 24 & 255] + "-" + i0[Q & 255] + i0[Q >> 8 & 255] + "-" + i0[Q >> 16 & 15 | 64] + i0[Q >> 24 & 255] + "-" + i0[B & 63 | 128] + i0[B >> 8 & 255] + "-" + i0[B >> 16 & 255] + i0[B >> 24 & 255] + i0[E & 255] + i0[E >> 8 & 255] + i0[E >> 16 & 255] + i0[E >> 24 & 255]).toLowerCase();
}

function xQ(A, Q, B) {
    return Math.max(Q, Math.min(B, A));
}

function Rq(A, Q) {
    return (A % Q + Q) % Q;
}

function J4(A, Q, B, E, I) {
    return E + (A - Q) * (I - E) / (B - Q);
}

function U4(A, Q, B) {
    if (A !== Q) return (B - A) / (Q - A); else return 0;
}

function g1(A, Q, B) {
    return (1 - B) * A + B * Q;
}

function G4(A, Q, B, E) {
    return g1(A, Q, 1 - Math.exp(-B * E));
}

function Z4(A, Q = 1) {
    return Q - Math.abs(Rq(A, Q * 2) - Q);
}

function H4(A, Q, B) {
    if (A <= Q) return 0;
    if (A >= B) return 1;
    return A = (A - Q) / (B - Q), A * A * (3 - 2 * A);
}

function q4(A, Q, B) {
    if (A <= Q) return 0;
    if (A >= B) return 1;
    return A = (A - Q) / (B - Q), A * A * A * (A * (A * 6 - 15) + 10);
}

function Y4(A, Q) {
    return A + Math.floor(Math.random() * (Q - A + 1));
}

function $4(A, Q) {
    return A + Math.random() * (Q - A);
}

function D4(A) {
    return A * (.5 - Math.random());
}

function W4(A) {
    if (A !== void 0) QX = A;
    let Q = QX += 1831565813;
    return Q = Math.imul(Q ^ Q >>> 15, Q | 1), Q ^= Q + Math.imul(Q ^ Q >>> 7, Q | 61), 
    ((Q ^ Q >>> 14) >>> 0) / 4294967296;
}

function R4(A) {
    return A * v1;
}

function X4(A) {
    return A * l8;
}

function F4(A) {
    return (A & A - 1) === 0 && A !== 0;
}

function N4(A) {
    return Math.pow(2, Math.ceil(Math.log(A) / Math.LN2));
}

function O4(A) {
    return Math.pow(2, Math.floor(Math.log(A) / Math.LN2));
}

function M4(A, Q, B, E, I) {
    let {cos: C, sin: K} = Math, J = C(B / 2), U = K(B / 2), G = C((Q + E) / 2), H = K((Q + E) / 2), Z = C((Q - E) / 2), q = K((Q - E) / 2), Y = C((E - Q) / 2), W = K((E - Q) / 2);
    switch (I) {
      case "XYX":
        A.set(J * H, U * Z, U * q, J * G);
        break;

      case "YZY":
        A.set(U * q, J * H, U * Z, J * G);
        break;

      case "ZXZ":
        A.set(U * Z, U * q, J * H, J * G);
        break;

      case "XZX":
        A.set(J * H, U * W, U * Y, J * G);
        break;

      case "YXY":
        A.set(U * Y, J * H, U * W, J * G);
        break;

      case "ZYZ":
        A.set(U * W, U * Y, J * H, J * G);
        break;

      default:
        console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + I);
    }
}

function YI(A, Q) {
    switch (Q.constructor) {
      case Float32Array:
        return A;

      case Uint32Array:
        return A / 4294967295;

      case Uint16Array:
        return A / 65535;

      case Uint8Array:
        return A / 255;

      case Int32Array:
        return Math.max(A / 2147483647, -1);

      case Int16Array:
        return Math.max(A / 32767, -1);

      case Int8Array:
        return Math.max(A / 127, -1);

      default:
        throw new Error("Invalid component type.");
    }
}

function WB(A, Q) {
    switch (Q.constructor) {
      case Float32Array:
        return A;

      case Uint32Array:
        return Math.round(A * 4294967295);

      case Uint16Array:
        return Math.round(A * 65535);

      case Uint8Array:
        return Math.round(A * 255);

      case Int32Array:
        return Math.round(A * 2147483647);

      case Int16Array:
        return Math.round(A * 32767);

      case Int8Array:
        return Math.round(A * 127);

      default:
        throw new Error("Invalid component type.");
    }
}

class _Q {
    constructor(A, Q, B, E, I, C, K, J, U) {
        if (_Q.prototype.isMatrix3 = !0, this.elements = [ 1, 0, 0, 0, 1, 0, 0, 0, 1 ], 
        A !== void 0) this.set(A, Q, B, E, I, C, K, J, U);
    }
    set(A, Q, B, E, I, C, K, J, U) {
        let G = this.elements;
        return G[0] = A, G[1] = E, G[2] = K, G[3] = Q, G[4] = I, G[5] = J, G[6] = B, G[7] = C, 
        G[8] = U, this;
    }
    identity() {
        return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
    }
    copy(A) {
        let Q = this.elements, B = A.elements;
        return Q[0] = B[0], Q[1] = B[1], Q[2] = B[2], Q[3] = B[3], Q[4] = B[4], Q[5] = B[5], 
        Q[6] = B[6], Q[7] = B[7], Q[8] = B[8], this;
    }
    extractBasis(A, Q, B) {
        return A.setFromMatrix3Column(this, 0), Q.setFromMatrix3Column(this, 1), B.setFromMatrix3Column(this, 2), 
        this;
    }
    setFromMatrix4(A) {
        let Q = A.elements;
        return this.set(Q[0], Q[4], Q[8], Q[1], Q[5], Q[9], Q[2], Q[6], Q[10]), this;
    }
    multiply(A) {
        return this.multiplyMatrices(this, A);
    }
    premultiply(A) {
        return this.multiplyMatrices(A, this);
    }
    multiplyMatrices(A, Q) {
        let B = A.elements, E = Q.elements, I = this.elements, C = B[0], K = B[3], J = B[6], U = B[1], G = B[4], H = B[7], Z = B[2], q = B[5], Y = B[8], W = E[0], $ = E[3], D = E[6], R = E[1], N = E[4], X = E[7], F = E[2], P = E[5], L = E[8];
        return I[0] = C * W + K * R + J * F, I[3] = C * $ + K * N + J * P, I[6] = C * D + K * X + J * L, 
        I[1] = U * W + G * R + H * F, I[4] = U * $ + G * N + H * P, I[7] = U * D + G * X + H * L, 
        I[2] = Z * W + q * R + Y * F, I[5] = Z * $ + q * N + Y * P, I[8] = Z * D + q * X + Y * L, 
        this;
    }
    multiplyScalar(A) {
        let Q = this.elements;
        return Q[0] *= A, Q[3] *= A, Q[6] *= A, Q[1] *= A, Q[4] *= A, Q[7] *= A, Q[2] *= A, 
        Q[5] *= A, Q[8] *= A, this;
    }
    determinant() {
        let A = this.elements, Q = A[0], B = A[1], E = A[2], I = A[3], C = A[4], K = A[5], J = A[6], U = A[7], G = A[8];
        return Q * C * G - Q * K * U - B * I * G + B * K * J + E * I * U - E * C * J;
    }
    invert() {
        let A = this.elements, Q = A[0], B = A[1], E = A[2], I = A[3], C = A[4], K = A[5], J = A[6], U = A[7], G = A[8], H = G * C - K * U, Z = K * J - G * I, q = U * I - C * J, Y = Q * H + B * Z + E * q;
        if (Y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let W = 1 / Y;
        return A[0] = H * W, A[1] = (E * U - G * B) * W, A[2] = (K * B - E * C) * W, A[3] = Z * W, 
        A[4] = (G * Q - E * J) * W, A[5] = (E * I - K * Q) * W, A[6] = q * W, A[7] = (B * J - U * Q) * W, 
        A[8] = (C * Q - B * I) * W, this;
    }
    transpose() {
        let A, Q = this.elements;
        return A = Q[1], Q[1] = Q[3], Q[3] = A, A = Q[2], Q[2] = Q[6], Q[6] = A, A = Q[5], 
        Q[5] = Q[7], Q[7] = A, this;
    }
    getNormalMatrix(A) {
        return this.setFromMatrix4(A).invert().transpose();
    }
    transposeIntoArray(A) {
        let Q = this.elements;
        return A[0] = Q[0], A[1] = Q[3], A[2] = Q[6], A[3] = Q[1], A[4] = Q[4], A[5] = Q[7], 
        A[6] = Q[2], A[7] = Q[5], A[8] = Q[8], this;
    }
    setUvTransform(A, Q, B, E, I, C, K) {
        let J = Math.cos(I), U = Math.sin(I);
        return this.set(B * J, B * U, -B * (J * C + U * K) + C + A, -E * U, E * J, -E * (-U * C + J * K) + K + Q, 0, 0, 1), 
        this;
    }
    scale(A, Q) {
        return this.premultiply(UH.makeScale(A, Q)), this;
    }
    rotate(A) {
        return this.premultiply(UH.makeRotation(-A)), this;
    }
    translate(A, Q) {
        return this.premultiply(UH.makeTranslation(A, Q)), this;
    }
    makeTranslation(A, Q) {
        if (A.isVector2) this.set(1, 0, A.x, 0, 1, A.y, 0, 0, 1); else this.set(1, 0, A, 0, 1, Q, 0, 0, 1);
        return this;
    }
    makeRotation(A) {
        let Q = Math.cos(A), B = Math.sin(A);
        return this.set(Q, -B, 0, B, Q, 0, 0, 0, 1), this;
    }
    makeScale(A, Q) {
        return this.set(A, 0, 0, 0, Q, 0, 0, 0, 1), this;
    }
    equals(A) {
        let Q = this.elements, B = A.elements;
        for (let E = 0; E < 9; E++) if (Q[E] !== B[E]) return !1;
        return !0;
    }
    fromArray(A, Q = 0) {
        for (let B = 0; B < 9; B++) this.elements[B] = A[B + Q];
        return this;
    }
    toArray(A = [], Q = 0) {
        let B = this.elements;
        return A[Q] = B[0], A[Q + 1] = B[1], A[Q + 2] = B[2], A[Q + 3] = B[3], A[Q + 4] = B[4], 
        A[Q + 5] = B[5], A[Q + 6] = B[6], A[Q + 7] = B[7], A[Q + 8] = B[8], A;
    }
    clone() {
        return (new this.constructor).fromArray(this.elements);
    }
}

function Xq(A) {
    for (let Q = A.length - 1; Q >= 0; --Q) if (A[Q] >= 65535) return !0;
    return !1;
}

function IJ(A) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", A);
}

function pF() {
    let A = IJ("canvas");
    return A.style.display = "block", A;
}

function nC(A) {
    if (A in BX) return;
    BX[A] = !0, console.warn(A);
}

function mF(A, Q, B) {
    return new Promise(function(E, I) {
        function C() {
            switch (A.clientWaitSync(Q, A.SYNC_FLUSH_COMMANDS_BIT, 0)) {
              case A.WAIT_FAILED:
                I();
                break;

              case A.TIMEOUT_EXPIRED:
                setTimeout(C, B);
                break;

              default:
                E();
            }
        }
        setTimeout(C, B);
    });
}

function cF(A) {
    let Q = A.elements;
    Q[2] = .5 * Q[2] + .5 * Q[3], Q[6] = .5 * Q[6] + .5 * Q[7], Q[10] = .5 * Q[10] + .5 * Q[11], 
    Q[14] = .5 * Q[14] + .5 * Q[15];
}

function lF(A) {
    let Q = A.elements;
    if (Q[11] === -1) Q[10] = -Q[10] - 1, Q[14] = -Q[14]; else Q[10] = -Q[10], Q[14] = -Q[14] + 1;
}

function L4() {
    let A = {
        enabled: !0,
        workingColorSpace: "srgb-linear",
        spaces: {},
        convert: function(I, C, K) {
            if (this.enabled === !1 || C === K || !C || !K) return I;
            if (this.spaces[C].transfer === "srgb") I.r = GC(I.r), I.g = GC(I.g), I.b = GC(I.b);
            if (this.spaces[C].primaries !== this.spaces[K].primaries) I.applyMatrix3(this.spaces[C].toXYZ), 
            I.applyMatrix3(this.spaces[K].fromXYZ);
            if (this.spaces[K].transfer === "srgb") I.r = EJ(I.r), I.g = EJ(I.g), I.b = EJ(I.b);
            return I;
        },
        fromWorkingColorSpace: function(I, C) {
            return this.convert(I, this.workingColorSpace, C);
        },
        toWorkingColorSpace: function(I, C) {
            return this.convert(I, C, this.workingColorSpace);
        },
        getPrimaries: function(I) {
            return this.spaces[I].primaries;
        },
        getTransfer: function(I) {
            if (I === "") return "linear";
            return this.spaces[I].transfer;
        },
        getLuminanceCoefficients: function(I, C = this.workingColorSpace) {
            return I.fromArray(this.spaces[C].luminanceCoefficients);
        },
        define: function(I) {
            Object.assign(this.spaces, I);
        },
        _getMatrix: function(I, C, K) {
            return I.copy(this.spaces[C].toXYZ).multiply(this.spaces[K].fromXYZ);
        },
        _getDrawingBufferColorSpace: function(I) {
            return this.spaces[I].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function(I = this.workingColorSpace) {
            return this.spaces[I].workingColorSpaceConfig.unpackColorSpace;
        }
    }, Q = [ .64, .33, .3, .6, .15, .06 ], B = [ .2126, .7152, .0722 ], E = [ .3127, .329 ];
    return A.define({
        ["srgb-linear"]: {
            primaries: Q,
            whitePoint: E,
            transfer: "linear",
            toXYZ: EX,
            fromXYZ: IX,
            luminanceCoefficients: B,
            workingColorSpaceConfig: {
                unpackColorSpace: "srgb"
            },
            outputColorSpaceConfig: {
                drawingBufferColorSpace: "srgb"
            }
        },
        ["srgb"]: {
            primaries: Q,
            whitePoint: E,
            transfer: "srgb",
            toXYZ: EX,
            fromXYZ: IX,
            luminanceCoefficients: B,
            outputColorSpaceConfig: {
                drawingBufferColorSpace: "srgb"
            }
        }
    }), A;
}

function GC(A) {
    return A < .04045 ? A * .0773993808 : Math.pow(A * .9478672986 + .0521327014, 2.4);
}

function EJ(A) {
    return A < .0031308 ? A * 12.92 : 1.055 * Math.pow(A, .41666) - .055;
}

class Fq {
    static getDataURL(A) {
        if (/^data:/i.test(A.src)) return A.src;
        if (typeof HTMLCanvasElement === "undefined") return A.src;
        let Q;
        if (A instanceof HTMLCanvasElement) Q = A; else {
            if (mK === void 0) mK = IJ("canvas");
            mK.width = A.width, mK.height = A.height;
            let B = mK.getContext("2d");
            if (A instanceof ImageData) B.putImageData(A, 0, 0); else B.drawImage(A, 0, 0, A.width, A.height);
            Q = mK;
        }
        return Q.toDataURL("image/png");
    }
    static sRGBToLinear(A) {
        if (typeof HTMLImageElement !== "undefined" && A instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && A instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && A instanceof ImageBitmap) {
            let Q = IJ("canvas");
            Q.width = A.width, Q.height = A.height;
            let B = Q.getContext("2d");
            B.drawImage(A, 0, 0, A.width, A.height);
            let E = B.getImageData(0, 0, A.width, A.height), I = E.data;
            for (let C = 0; C < I.length; C++) I[C] = GC(I[C] / 255) * 255;
            return B.putImageData(E, 0, 0), Q;
        } else if (A.data) {
            let Q = A.data.slice(0);
            for (let B = 0; B < Q.length; B++) if (Q instanceof Uint8Array || Q instanceof Uint8ClampedArray) Q[B] = Math.floor(GC(Q[B] / 255) * 255); else Q[B] = GC(Q[B]);
            return {
                data: Q,
                width: A.width,
                height: A.height
            };
        } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), 
        A;
    }
}

class CU {
    constructor(A = null) {
        this.isSource = !0, Object.defineProperty(this, "id", {
            value: V4++
        }), this.uuid = aE(), this.data = A, this.dataReady = !0, this.version = 0;
    }
    set needsUpdate(A) {
        if (A === !0) this.version++;
    }
    toJSON(A) {
        let Q = A === void 0 || typeof A === "string";
        if (!Q && A.images[this.uuid] !== void 0) return A.images[this.uuid];
        let B = {
            uuid: this.uuid,
            url: ""
        }, E = this.data;
        if (E !== null) {
            let I;
            if (Array.isArray(E)) {
                I = [];
                for (let C = 0, K = E.length; C < K; C++) if (E[C].isDataTexture) I.push(GH(E[C].image)); else I.push(GH(E[C]));
            } else I = GH(E);
            B.url = I;
        }
        if (!Q) A.images[this.uuid] = B;
        return B;
    }
}

function GH(A) {
    if (typeof HTMLImageElement !== "undefined" && A instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && A instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && A instanceof ImageBitmap) return Fq.getDataURL(A); else if (A.data) return {
        data: Array.from(A.data),
        width: A.width,
        height: A.height,
        type: A.data.constructor.name
    }; else return console.warn("THREE.Texture: Unable to serialize Texture."), {};
}

class V0 {
    constructor(A = new o(1 / 0, 1 / 0, 1 / 0), Q = new o(-1 / 0, -1 / 0, -1 / 0)) {
        this.isBox3 = !0, this.min = A, this.max = Q;
    }
    set(A, Q) {
        return this.min.copy(A), this.max.copy(Q), this;
    }
    setFromArray(A) {
        this.makeEmpty();
        for (let Q = 0, B = A.length; Q < B; Q += 3) this.expandByPoint(GI.fromArray(A, Q));
        return this;
    }
    setFromBufferAttribute(A) {
        this.makeEmpty();
        for (let Q = 0, B = A.count; Q < B; Q++) this.expandByPoint(GI.fromBufferAttribute(A, Q));
        return this;
    }
    setFromPoints(A) {
        this.makeEmpty();
        for (let Q = 0, B = A.length; Q < B; Q++) this.expandByPoint(A[Q]);
        return this;
    }
    setFromCenterAndSize(A, Q) {
        let B = GI.copy(Q).multiplyScalar(.5);
        return this.min.copy(A).sub(B), this.max.copy(A).add(B), this;
    }
    setFromObject(A, Q = !1) {
        return this.makeEmpty(), this.expandByObject(A, Q);
    }
    clone() {
        return (new this.constructor).copy(this);
    }
    copy(A) {
        return this.min.copy(A.min), this.max.copy(A.max), this;
    }
    makeEmpty() {
        return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, 
        this;
    }
    isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(A) {
        return this.isEmpty() ? A.set(0, 0, 0) : A.addVectors(this.min, this.max).multiplyScalar(.5);
    }
    getSize(A) {
        return this.isEmpty() ? A.set(0, 0, 0) : A.subVectors(this.max, this.min);
    }
    expandByPoint(A) {
        return this.min.min(A), this.max.max(A), this;
    }
    expandByVector(A) {
        return this.min.sub(A), this.max.add(A), this;
    }
    expandByScalar(A) {
        return this.min.addScalar(-A), this.max.addScalar(A), this;
    }
    expandByObject(A, Q = !1) {
        A.updateWorldMatrix(!1, !1);
        let B = A.geometry;
        if (B !== void 0) {
            let I = B.getAttribute("position");
            if (Q === !0 && I !== void 0 && A.isInstancedMesh !== !0) for (let C = 0, K = I.count; C < K; C++) {
                if (A.isMesh === !0) A.getVertexPosition(C, GI); else GI.fromBufferAttribute(I, C);
                GI.applyMatrix4(A.matrixWorld), this.expandByPoint(GI);
            } else {
                if (A.boundingBox !== void 0) {
                    if (A.boundingBox === null) A.computeBoundingBox();
                    m6.copy(A.boundingBox);
                } else {
                    if (B.boundingBox === null) B.computeBoundingBox();
                    m6.copy(B.boundingBox);
                }
                m6.applyMatrix4(A.matrixWorld), this.union(m6);
            }
        }
        let E = A.children;
        for (let I = 0, C = E.length; I < C; I++) this.expandByObject(E[I], Q);
        return this;
    }
    containsPoint(A) {
        return A.x >= this.min.x && A.x <= this.max.x && A.y >= this.min.y && A.y <= this.max.y && A.z >= this.min.z && A.z <= this.max.z;
    }
    containsBox(A) {
        return this.min.x <= A.min.x && A.max.x <= this.max.x && this.min.y <= A.min.y && A.max.y <= this.max.y && this.min.z <= A.min.z && A.max.z <= this.max.z;
    }
    getParameter(A, Q) {
        return Q.set((A.x - this.min.x) / (this.max.x - this.min.x), (A.y - this.min.y) / (this.max.y - this.min.y), (A.z - this.min.z) / (this.max.z - this.min.z));
    }
    intersectsBox(A) {
        return A.max.x >= this.min.x && A.min.x <= this.max.x && A.max.y >= this.min.y && A.min.y <= this.max.y && A.max.z >= this.min.z && A.min.z <= this.max.z;
    }
    intersectsSphere(A) {
        return this.clampPoint(A.center, GI), GI.distanceToSquared(A.center) <= A.radius * A.radius;
    }
    intersectsPlane(A) {
        let Q, B;
        if (A.normal.x > 0) Q = A.normal.x * this.min.x, B = A.normal.x * this.max.x; else Q = A.normal.x * this.max.x, 
        B = A.normal.x * this.min.x;
        if (A.normal.y > 0) Q += A.normal.y * this.min.y, B += A.normal.y * this.max.y; else Q += A.normal.y * this.max.y, 
        B += A.normal.y * this.min.y;
        if (A.normal.z > 0) Q += A.normal.z * this.min.z, B += A.normal.z * this.max.z; else Q += A.normal.z * this.max.z, 
        B += A.normal.z * this.min.z;
        return Q <= -A.constant && B >= -A.constant;
    }
    intersectsTriangle(A) {
        if (this.isEmpty()) return !1;
        this.getCenter(T1), c6.subVectors(this.max, T1), cK.subVectors(A.a, T1), lK.subVectors(A.b, T1), 
        sK.subVectors(A.c, T1), gC.subVectors(lK, cK), uC.subVectors(sK, lK), d8.subVectors(cK, sK);
        let Q = [ 0, -gC.z, gC.y, 0, -uC.z, uC.y, 0, -d8.z, d8.y, gC.z, 0, -gC.x, uC.z, 0, -uC.x, d8.z, 0, -d8.x, -gC.y, gC.x, 0, -uC.y, uC.x, 0, -d8.y, d8.x, 0 ];
        if (!HH(Q, cK, lK, sK, c6)) return !1;
        if (Q = [ 1, 0, 0, 0, 1, 0, 0, 0, 1 ], !HH(Q, cK, lK, sK, c6)) return !1;
        return l6.crossVectors(gC, uC), Q = [ l6.x, l6.y, l6.z ], HH(Q, cK, lK, sK, c6);
    }
    clampPoint(A, Q) {
        return Q.copy(A).clamp(this.min, this.max);
    }
    distanceToPoint(A) {
        return this.clampPoint(A, GI).distanceTo(A);
    }
    getBoundingSphere(A) {
        if (this.isEmpty()) A.makeEmpty(); else this.getCenter(A.center), A.radius = this.getSize(GI).length() * .5;
        return A;
    }
    intersect(A) {
        if (this.min.max(A.min), this.max.min(A.max), this.isEmpty()) this.makeEmpty();
        return this;
    }
    union(A) {
        return this.min.min(A.min), this.max.max(A.max), this;
    }
    applyMatrix4(A) {
        if (this.isEmpty()) return this;
        return QC[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(A), QC[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(A), 
        QC[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(A), QC[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(A), 
        QC[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(A), QC[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(A), 
        QC[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(A), QC[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(A), 
        this.setFromPoints(QC), this;
    }
    translate(A) {
        return this.min.add(A), this.max.add(A), this;
    }
    equals(A) {
        return A.min.equals(this.min) && A.max.equals(this.max);
    }
}

function HH(A, Q, B, E, I) {
    for (let C = 0, K = A.length - 3; C <= K; C += 3) {
        p8.fromArray(A, C);
        let J = I.x * Math.abs(p8.x) + I.y * Math.abs(p8.y) + I.z * Math.abs(p8.z), U = Q.dot(p8), G = B.dot(p8), H = E.dot(p8);
        if (Math.max(-Math.max(U, G, H), Math.min(U, G, H)) > J) return !1;
    }
    return !0;
}

class f0 {
    constructor(A = new o, Q = -1) {
        this.isSphere = !0, this.center = A, this.radius = Q;
    }
    set(A, Q) {
        return this.center.copy(A), this.radius = Q, this;
    }
    setFromPoints(A, Q) {
        let B = this.center;
        if (Q !== void 0) B.copy(Q); else k4.setFromPoints(A).getCenter(B);
        let E = 0;
        for (let I = 0, C = A.length; I < C; I++) E = Math.max(E, B.distanceToSquared(A[I]));
        return this.radius = Math.sqrt(E), this;
    }
    copy(A) {
        return this.center.copy(A.center), this.radius = A.radius, this;
    }
    isEmpty() {
        return this.radius < 0;
    }
    makeEmpty() {
        return this.center.set(0, 0, 0), this.radius = -1, this;
    }
    containsPoint(A) {
        return A.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(A) {
        return A.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(A) {
        let Q = this.radius + A.radius;
        return A.center.distanceToSquared(this.center) <= Q * Q;
    }
    intersectsBox(A) {
        return A.intersectsSphere(this);
    }
    intersectsPlane(A) {
        return Math.abs(A.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(A, Q) {
        let B = this.center.distanceToSquared(A);
        if (Q.copy(A), B > this.radius * this.radius) Q.sub(this.center).normalize(), Q.multiplyScalar(this.radius).add(this.center);
        return Q;
    }
    getBoundingBox(A) {
        if (this.isEmpty()) return A.makeEmpty(), A;
        return A.set(this.center, this.center), A.expandByScalar(this.radius), A;
    }
    applyMatrix4(A) {
        return this.center.applyMatrix4(A), this.radius = this.radius * A.getMaxScaleOnAxis(), 
        this;
    }
    translate(A) {
        return this.center.add(A), this;
    }
    expandByPoint(A) {
        if (this.isEmpty()) return this.center.copy(A), this.radius = 0, this;
        j1.subVectors(A, this.center);
        let Q = j1.lengthSq();
        if (Q > this.radius * this.radius) {
            let B = Math.sqrt(Q), E = (B - this.radius) * .5;
            this.center.addScaledVector(j1, E / B), this.radius += E;
        }
        return this;
    }
    union(A) {
        if (A.isEmpty()) return this;
        if (this.isEmpty()) return this.copy(A), this;
        if (this.center.equals(A.center) === !0) this.radius = Math.max(this.radius, A.radius); else qH.subVectors(A.center, this.center).setLength(A.radius), 
        this.expandByPoint(j1.copy(A.center).add(qH)), this.expandByPoint(j1.copy(A.center).sub(qH));
        return this;
    }
    equals(A) {
        return A.center.equals(this.center) && A.radius === this.radius;
    }
    clone() {
        return (new this.constructor).copy(this);
    }
}

class aC {
    constructor(A = new o, Q = new o(0, 0, -1)) {
        this.origin = A, this.direction = Q;
    }
    set(A, Q) {
        return this.origin.copy(A), this.direction.copy(Q), this;
    }
    copy(A) {
        return this.origin.copy(A.origin), this.direction.copy(A.direction), this;
    }
    at(A, Q) {
        return Q.copy(this.origin).addScaledVector(this.direction, A);
    }
    lookAt(A) {
        return this.direction.copy(A).sub(this.origin).normalize(), this;
    }
    recast(A) {
        return this.origin.copy(this.at(A, BC)), this;
    }
    closestPointToPoint(A, Q) {
        Q.subVectors(A, this.origin);
        let B = Q.dot(this.direction);
        if (B < 0) return Q.copy(this.origin);
        return Q.copy(this.origin).addScaledVector(this.direction, B);
    }
    distanceToPoint(A) {
        return Math.sqrt(this.distanceSqToPoint(A));
    }
    distanceSqToPoint(A) {
        let Q = BC.subVectors(A, this.origin).dot(this.direction);
        if (Q < 0) return this.origin.distanceToSquared(A);
        return BC.copy(this.origin).addScaledVector(this.direction, Q), BC.distanceToSquared(A);
    }
    distanceSqToSegment(A, Q, B, E) {
        YH.copy(A).add(Q).multiplyScalar(.5), s6.copy(Q).sub(A).normalize(), dC.copy(this.origin).sub(YH);
        let H, Z, q, Y, I = A.distanceTo(Q) * .5, C = -this.direction.dot(s6), K = dC.dot(this.direction), J = -dC.dot(s6), U = dC.lengthSq(), G = Math.abs(1 - C * C);
        if (G > 0) if (H = C * J - K, Z = C * K - J, Y = I * G, H >= 0) if (Z >= -Y) if (Z <= Y) {
            let W = 1 / G;
            H *= W, Z *= W, q = H * (H + C * Z + 2 * K) + Z * (C * H + Z + 2 * J) + U;
        } else Z = I, H = Math.max(0, -(C * Z + K)), q = -H * H + Z * (Z + 2 * J) + U; else Z = -I, 
        H = Math.max(0, -(C * Z + K)), q = -H * H + Z * (Z + 2 * J) + U; else if (Z <= -Y) H = Math.max(0, -(-C * I + K)), 
        Z = H > 0 ? -I : Math.min(Math.max(-I, -J), I), q = -H * H + Z * (Z + 2 * J) + U; else if (Z <= Y) H = 0, 
        Z = Math.min(Math.max(-I, -J), I), q = Z * (Z + 2 * J) + U; else H = Math.max(0, -(C * I + K)), 
        Z = H > 0 ? I : Math.min(Math.max(-I, -J), I), q = -H * H + Z * (Z + 2 * J) + U; else Z = C > 0 ? -I : I, 
        H = Math.max(0, -(C * Z + K)), q = -H * H + Z * (Z + 2 * J) + U;
        if (B) B.copy(this.origin).addScaledVector(this.direction, H);
        if (E) E.copy(YH).addScaledVector(s6, Z);
        return q;
    }
    intersectSphere(A, Q) {
        BC.subVectors(A.center, this.origin);
        let B = BC.dot(this.direction), E = BC.dot(BC) - B * B, I = A.radius * A.radius;
        if (E > I) return null;
        let C = Math.sqrt(I - E), K = B - C, J = B + C;
        if (J < 0) return null;
        if (K < 0) return this.at(J, Q);
        return this.at(K, Q);
    }
    intersectsSphere(A) {
        return this.distanceSqToPoint(A.center) <= A.radius * A.radius;
    }
    distanceToPlane(A) {
        let Q = A.normal.dot(this.direction);
        if (Q === 0) {
            if (A.distanceToPoint(this.origin) === 0) return 0;
            return null;
        }
        let B = -(this.origin.dot(A.normal) + A.constant) / Q;
        return B >= 0 ? B : null;
    }
    intersectPlane(A, Q) {
        let B = this.distanceToPlane(A);
        if (B === null) return null;
        return this.at(B, Q);
    }
    intersectsPlane(A) {
        let Q = A.distanceToPoint(this.origin);
        if (Q === 0) return !0;
        if (A.normal.dot(this.direction) * Q < 0) return !0;
        return !1;
    }
    intersectBox(A, Q) {
        let B, E, I, C, K, J, U = 1 / this.direction.x, G = 1 / this.direction.y, H = 1 / this.direction.z, Z = this.origin;
        if (U >= 0) B = (A.min.x - Z.x) * U, E = (A.max.x - Z.x) * U; else B = (A.max.x - Z.x) * U, 
        E = (A.min.x - Z.x) * U;
        if (G >= 0) I = (A.min.y - Z.y) * G, C = (A.max.y - Z.y) * G; else I = (A.max.y - Z.y) * G, 
        C = (A.min.y - Z.y) * G;
        if (B > C || I > E) return null;
        if (I > B || isNaN(B)) B = I;
        if (C < E || isNaN(E)) E = C;
        if (H >= 0) K = (A.min.z - Z.z) * H, J = (A.max.z - Z.z) * H; else K = (A.max.z - Z.z) * H, 
        J = (A.min.z - Z.z) * H;
        if (B > J || K > E) return null;
        if (K > B || B !== B) B = K;
        if (J < E || E !== E) E = J;
        if (E < 0) return null;
        return this.at(B >= 0 ? B : E, Q);
    }
    intersectsBox(A) {
        return this.intersectBox(A, BC) !== null;
    }
    intersectTriangle(A, Q, B, E, I) {
        $H.subVectors(Q, A), o6.subVectors(B, A), DH.crossVectors($H, o6);
        let K, C = this.direction.dot(DH);
        if (C > 0) {
            if (E) return null;
            K = 1;
        } else if (C < 0) K = -1, C = -C; else return null;
        dC.subVectors(this.origin, A);
        let J = K * this.direction.dot(o6.crossVectors(dC, o6));
        if (J < 0) return null;
        let U = K * this.direction.dot($H.cross(dC));
        if (U < 0) return null;
        if (J + U > C) return null;
        let G = -K * dC.dot(DH);
        if (G < 0) return null;
        return this.at(G / C, I);
    }
    applyMatrix4(A) {
        return this.origin.applyMatrix4(A), this.direction.transformDirection(A), this;
    }
    equals(A) {
        return A.origin.equals(this.origin) && A.direction.equals(this.direction);
    }
    clone() {
        return (new this.constructor).copy(this);
    }
}

class SQ {
    constructor(A, Q, B, E, I, C, K, J, U, G, H, Z, q, Y, W, $) {
        if (SQ.prototype.isMatrix4 = !0, this.elements = [ 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1 ], 
        A !== void 0) this.set(A, Q, B, E, I, C, K, J, U, G, H, Z, q, Y, W, $);
    }
    set(A, Q, B, E, I, C, K, J, U, G, H, Z, q, Y, W, $) {
        let D = this.elements;
        return D[0] = A, D[4] = Q, D[8] = B, D[12] = E, D[1] = I, D[5] = C, D[9] = K, D[13] = J, 
        D[2] = U, D[6] = G, D[10] = H, D[14] = Z, D[3] = q, D[7] = Y, D[11] = W, D[15] = $, 
        this;
    }
    identity() {
        return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    clone() {
        return (new SQ).fromArray(this.elements);
    }
    copy(A) {
        let Q = this.elements, B = A.elements;
        return Q[0] = B[0], Q[1] = B[1], Q[2] = B[2], Q[3] = B[3], Q[4] = B[4], Q[5] = B[5], 
        Q[6] = B[6], Q[7] = B[7], Q[8] = B[8], Q[9] = B[9], Q[10] = B[10], Q[11] = B[11], 
        Q[12] = B[12], Q[13] = B[13], Q[14] = B[14], Q[15] = B[15], this;
    }
    copyPosition(A) {
        let Q = this.elements, B = A.elements;
        return Q[12] = B[12], Q[13] = B[13], Q[14] = B[14], this;
    }
    setFromMatrix3(A) {
        let Q = A.elements;
        return this.set(Q[0], Q[3], Q[6], 0, Q[1], Q[4], Q[7], 0, Q[2], Q[5], Q[8], 0, 0, 0, 0, 1), 
        this;
    }
    extractBasis(A, Q, B) {
        return A.setFromMatrixColumn(this, 0), Q.setFromMatrixColumn(this, 1), B.setFromMatrixColumn(this, 2), 
        this;
    }
    makeBasis(A, Q, B) {
        return this.set(A.x, Q.x, B.x, 0, A.y, Q.y, B.y, 0, A.z, Q.z, B.z, 0, 0, 0, 0, 1), 
        this;
    }
    extractRotation(A) {
        let Q = this.elements, B = A.elements, E = 1 / oK.setFromMatrixColumn(A, 0).length(), I = 1 / oK.setFromMatrixColumn(A, 1).length(), C = 1 / oK.setFromMatrixColumn(A, 2).length();
        return Q[0] = B[0] * E, Q[1] = B[1] * E, Q[2] = B[2] * E, Q[3] = 0, Q[4] = B[4] * I, 
        Q[5] = B[5] * I, Q[6] = B[6] * I, Q[7] = 0, Q[8] = B[8] * C, Q[9] = B[9] * C, Q[10] = B[10] * C, 
        Q[11] = 0, Q[12] = 0, Q[13] = 0, Q[14] = 0, Q[15] = 1, this;
    }
    makeRotationFromEuler(A) {
        let Q = this.elements, B = A.x, E = A.y, I = A.z, C = Math.cos(B), K = Math.sin(B), J = Math.cos(E), U = Math.sin(E), G = Math.cos(I), H = Math.sin(I);
        if (A.order === "XYZ") {
            let Z = C * G, q = C * H, Y = K * G, W = K * H;
            Q[0] = J * G, Q[4] = -J * H, Q[8] = U, Q[1] = q + Y * U, Q[5] = Z - W * U, Q[9] = -K * J, 
            Q[2] = W - Z * U, Q[6] = Y + q * U, Q[10] = C * J;
        } else if (A.order === "YXZ") {
            let Z = J * G, q = J * H, Y = U * G, W = U * H;
            Q[0] = Z + W * K, Q[4] = Y * K - q, Q[8] = C * U, Q[1] = C * H, Q[5] = C * G, Q[9] = -K, 
            Q[2] = q * K - Y, Q[6] = W + Z * K, Q[10] = C * J;
        } else if (A.order === "ZXY") {
            let Z = J * G, q = J * H, Y = U * G, W = U * H;
            Q[0] = Z - W * K, Q[4] = -C * H, Q[8] = Y + q * K, Q[1] = q + Y * K, Q[5] = C * G, 
            Q[9] = W - Z * K, Q[2] = -C * U, Q[6] = K, Q[10] = C * J;
        } else if (A.order === "ZYX") {
            let Z = C * G, q = C * H, Y = K * G, W = K * H;
            Q[0] = J * G, Q[4] = Y * U - q, Q[8] = Z * U + W, Q[1] = J * H, Q[5] = W * U + Z, 
            Q[9] = q * U - Y, Q[2] = -U, Q[6] = K * J, Q[10] = C * J;
        } else if (A.order === "YZX") {
            let Z = C * J, q = C * U, Y = K * J, W = K * U;
            Q[0] = J * G, Q[4] = W - Z * H, Q[8] = Y * H + q, Q[1] = H, Q[5] = C * G, Q[9] = -K * G, 
            Q[2] = -U * G, Q[6] = q * H + Y, Q[10] = Z - W * H;
        } else if (A.order === "XZY") {
            let Z = C * J, q = C * U, Y = K * J, W = K * U;
            Q[0] = J * G, Q[4] = -H, Q[8] = U * G, Q[1] = Z * H + W, Q[5] = C * G, Q[9] = q * H - Y, 
            Q[2] = Y * H - q, Q[6] = K * G, Q[10] = W * H + Z;
        }
        return Q[3] = 0, Q[7] = 0, Q[11] = 0, Q[12] = 0, Q[13] = 0, Q[14] = 0, Q[15] = 1, 
        this;
    }
    makeRotationFromQuaternion(A) {
        return this.compose(w4, A, P4);
    }
    lookAt(A, Q, B) {
        let E = this.elements;
        if (yE.subVectors(A, Q), yE.lengthSq() === 0) yE.z = 1;
        if (yE.normalize(), pC.crossVectors(B, yE), pC.lengthSq() === 0) {
            if (Math.abs(B.z) === 1) yE.x += 1e-4; else yE.z += 1e-4;
            yE.normalize(), pC.crossVectors(B, yE);
        }
        return pC.normalize(), i6.crossVectors(yE, pC), E[0] = pC.x, E[4] = i6.x, E[8] = yE.x, 
        E[1] = pC.y, E[5] = i6.y, E[9] = yE.y, E[2] = pC.z, E[6] = i6.z, E[10] = yE.z, this;
    }
    multiply(A) {
        return this.multiplyMatrices(this, A);
    }
    premultiply(A) {
        return this.multiplyMatrices(A, this);
    }
    multiplyMatrices(A, Q) {
        let B = A.elements, E = Q.elements, I = this.elements, C = B[0], K = B[4], J = B[8], U = B[12], G = B[1], H = B[5], Z = B[9], q = B[13], Y = B[2], W = B[6], $ = B[10], D = B[14], R = B[3], N = B[7], X = B[11], F = B[15], P = E[0], L = E[4], z = E[8], T = E[12], V = E[1], O = E[5], x = E[9], j = E[13], h = E[2], p = E[6], i = E[10], c = E[14], t = E[3], a = E[7], KA = E[11], g = E[15];
        return I[0] = C * P + K * V + J * h + U * t, I[4] = C * L + K * O + J * p + U * a, 
        I[8] = C * z + K * x + J * i + U * KA, I[12] = C * T + K * j + J * c + U * g, I[1] = G * P + H * V + Z * h + q * t, 
        I[5] = G * L + H * O + Z * p + q * a, I[9] = G * z + H * x + Z * i + q * KA, I[13] = G * T + H * j + Z * c + q * g, 
        I[2] = Y * P + W * V + $ * h + D * t, I[6] = Y * L + W * O + $ * p + D * a, I[10] = Y * z + W * x + $ * i + D * KA, 
        I[14] = Y * T + W * j + $ * c + D * g, I[3] = R * P + N * V + X * h + F * t, I[7] = R * L + N * O + X * p + F * a, 
        I[11] = R * z + N * x + X * i + F * KA, I[15] = R * T + N * j + X * c + F * g, this;
    }
    multiplyScalar(A) {
        let Q = this.elements;
        return Q[0] *= A, Q[4] *= A, Q[8] *= A, Q[12] *= A, Q[1] *= A, Q[5] *= A, Q[9] *= A, 
        Q[13] *= A, Q[2] *= A, Q[6] *= A, Q[10] *= A, Q[14] *= A, Q[3] *= A, Q[7] *= A, 
        Q[11] *= A, Q[15] *= A, this;
    }
    determinant() {
        let A = this.elements, Q = A[0], B = A[4], E = A[8], I = A[12], C = A[1], K = A[5], J = A[9], U = A[13], G = A[2], H = A[6], Z = A[10], q = A[14], Y = A[3], W = A[7], $ = A[11], D = A[15];
        return Y * (+I * J * H - E * U * H - I * K * Z + B * U * Z + E * K * q - B * J * q) + W * (+Q * J * q - Q * U * Z + I * C * Z - E * C * q + E * U * G - I * J * G) + $ * (+Q * U * H - Q * K * q - I * C * H + B * C * q + I * K * G - B * U * G) + D * (-E * K * G - Q * J * H + Q * K * Z + E * C * H - B * C * Z + B * J * G);
    }
    transpose() {
        let Q, A = this.elements;
        return Q = A[1], A[1] = A[4], A[4] = Q, Q = A[2], A[2] = A[8], A[8] = Q, Q = A[6], 
        A[6] = A[9], A[9] = Q, Q = A[3], A[3] = A[12], A[12] = Q, Q = A[7], A[7] = A[13], 
        A[13] = Q, Q = A[11], A[11] = A[14], A[14] = Q, this;
    }
    setPosition(A, Q, B) {
        let E = this.elements;
        if (A.isVector3) E[12] = A.x, E[13] = A.y, E[14] = A.z; else E[12] = A, E[13] = Q, 
        E[14] = B;
        return this;
    }
    invert() {
        let A = this.elements, Q = A[0], B = A[1], E = A[2], I = A[3], C = A[4], K = A[5], J = A[6], U = A[7], G = A[8], H = A[9], Z = A[10], q = A[11], Y = A[12], W = A[13], $ = A[14], D = A[15], R = H * $ * U - W * Z * U + W * J * q - K * $ * q - H * J * D + K * Z * D, N = Y * Z * U - G * $ * U - Y * J * q + C * $ * q + G * J * D - C * Z * D, X = G * W * U - Y * H * U + Y * K * q - C * W * q - G * K * D + C * H * D, F = Y * H * J - G * W * J - Y * K * Z + C * W * Z + G * K * $ - C * H * $, P = Q * R + B * N + E * X + I * F;
        if (P === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let L = 1 / P;
        return A[0] = R * L, A[1] = (W * Z * I - H * $ * I - W * E * q + B * $ * q + H * E * D - B * Z * D) * L, 
        A[2] = (K * $ * I - W * J * I + W * E * U - B * $ * U - K * E * D + B * J * D) * L, 
        A[3] = (H * J * I - K * Z * I - H * E * U + B * Z * U + K * E * q - B * J * q) * L, 
        A[4] = N * L, A[5] = (G * $ * I - Y * Z * I + Y * E * q - Q * $ * q - G * E * D + Q * Z * D) * L, 
        A[6] = (Y * J * I - C * $ * I - Y * E * U + Q * $ * U + C * E * D - Q * J * D) * L, 
        A[7] = (C * Z * I - G * J * I + G * E * U - Q * Z * U - C * E * q + Q * J * q) * L, 
        A[8] = X * L, A[9] = (Y * H * I - G * W * I - Y * B * q + Q * W * q + G * B * D - Q * H * D) * L, 
        A[10] = (C * W * I - Y * K * I + Y * B * U - Q * W * U - C * B * D + Q * K * D) * L, 
        A[11] = (G * K * I - C * H * I - G * B * U + Q * H * U + C * B * q - Q * K * q) * L, 
        A[12] = F * L, A[13] = (G * W * E - Y * H * E + Y * B * Z - Q * W * Z - G * B * $ + Q * H * $) * L, 
        A[14] = (Y * K * E - C * W * E - Y * B * J + Q * W * J + C * B * $ - Q * K * $) * L, 
        A[15] = (C * H * E - G * K * E + G * B * J - Q * H * J - C * B * Z + Q * K * Z) * L, 
        this;
    }
    scale(A) {
        let Q = this.elements, B = A.x, E = A.y, I = A.z;
        return Q[0] *= B, Q[4] *= E, Q[8] *= I, Q[1] *= B, Q[5] *= E, Q[9] *= I, Q[2] *= B, 
        Q[6] *= E, Q[10] *= I, Q[3] *= B, Q[7] *= E, Q[11] *= I, this;
    }
    getMaxScaleOnAxis() {
        let A = this.elements, Q = A[0] * A[0] + A[1] * A[1] + A[2] * A[2], B = A[4] * A[4] + A[5] * A[5] + A[6] * A[6], E = A[8] * A[8] + A[9] * A[9] + A[10] * A[10];
        return Math.sqrt(Math.max(Q, B, E));
    }
    makeTranslation(A, Q, B) {
        if (A.isVector3) this.set(1, 0, 0, A.x, 0, 1, 0, A.y, 0, 0, 1, A.z, 0, 0, 0, 1); else this.set(1, 0, 0, A, 0, 1, 0, Q, 0, 0, 1, B, 0, 0, 0, 1);
        return this;
    }
    makeRotationX(A) {
        let Q = Math.cos(A), B = Math.sin(A);
        return this.set(1, 0, 0, 0, 0, Q, -B, 0, 0, B, Q, 0, 0, 0, 0, 1), this;
    }
    makeRotationY(A) {
        let Q = Math.cos(A), B = Math.sin(A);
        return this.set(Q, 0, B, 0, 0, 1, 0, 0, -B, 0, Q, 0, 0, 0, 0, 1), this;
    }
    makeRotationZ(A) {
        let Q = Math.cos(A), B = Math.sin(A);
        return this.set(Q, -B, 0, 0, B, Q, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
    }
    makeRotationAxis(A, Q) {
        let B = Math.cos(Q), E = Math.sin(Q), I = 1 - B, C = A.x, K = A.y, J = A.z, U = I * C, G = I * K;
        return this.set(U * C + B, U * K - E * J, U * J + E * K, 0, U * K + E * J, G * K + B, G * J - E * C, 0, U * J - E * K, G * J + E * C, I * J * J + B, 0, 0, 0, 0, 1), 
        this;
    }
    makeScale(A, Q, B) {
        return this.set(A, 0, 0, 0, 0, Q, 0, 0, 0, 0, B, 0, 0, 0, 0, 1), this;
    }
    makeShear(A, Q, B, E, I, C) {
        return this.set(1, B, I, 0, A, 1, C, 0, Q, E, 1, 0, 0, 0, 0, 1), this;
    }
    compose(A, Q, B) {
        let E = this.elements, I = Q._x, C = Q._y, K = Q._z, J = Q._w, U = I + I, G = C + C, H = K + K, Z = I * U, q = I * G, Y = I * H, W = C * G, $ = C * H, D = K * H, R = J * U, N = J * G, X = J * H, F = B.x, P = B.y, L = B.z;
        return E[0] = (1 - (W + D)) * F, E[1] = (q + X) * F, E[2] = (Y - N) * F, E[3] = 0, 
        E[4] = (q - X) * P, E[5] = (1 - (Z + D)) * P, E[6] = ($ + R) * P, E[7] = 0, E[8] = (Y + N) * L, 
        E[9] = ($ - R) * L, E[10] = (1 - (Z + W)) * L, E[11] = 0, E[12] = A.x, E[13] = A.y, 
        E[14] = A.z, E[15] = 1, this;
    }
    decompose(A, Q, B) {
        let E = this.elements, I = oK.set(E[0], E[1], E[2]).length(), C = oK.set(E[4], E[5], E[6]).length(), K = oK.set(E[8], E[9], E[10]).length();
        if (this.determinant() < 0) I = -I;
        A.x = E[12], A.y = E[13], A.z = E[14], ZI.copy(this);
        let U = 1 / I, G = 1 / C, H = 1 / K;
        return ZI.elements[0] *= U, ZI.elements[1] *= U, ZI.elements[2] *= U, ZI.elements[4] *= G, 
        ZI.elements[5] *= G, ZI.elements[6] *= G, ZI.elements[8] *= H, ZI.elements[9] *= H, 
        ZI.elements[10] *= H, Q.setFromRotationMatrix(ZI), B.x = I, B.y = C, B.z = K, this;
    }
    makePerspective(A, Q, B, E, I, C, K = 2e3) {
        let q, Y, J = this.elements, U = 2 * I / (Q - A), G = 2 * I / (B - E), H = (Q + A) / (Q - A), Z = (B + E) / (B - E);
        if (K === 2e3) q = -(C + I) / (C - I), Y = -2 * C * I / (C - I); else if (K === 2001) q = -C / (C - I), 
        Y = -C * I / (C - I); else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + K);
        return J[0] = U, J[4] = 0, J[8] = H, J[12] = 0, J[1] = 0, J[5] = G, J[9] = Z, J[13] = 0, 
        J[2] = 0, J[6] = 0, J[10] = q, J[14] = Y, J[3] = 0, J[7] = 0, J[11] = -1, J[15] = 0, 
        this;
    }
    makeOrthographic(A, Q, B, E, I, C, K = 2e3) {
        let Y, W, J = this.elements, U = 1 / (Q - A), G = 1 / (B - E), H = 1 / (C - I), Z = (Q + A) * U, q = (B + E) * G;
        if (K === 2e3) Y = (C + I) * H, W = -2 * H; else if (K === 2001) Y = I * H, W = -1 * H; else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + K);
        return J[0] = 2 * U, J[4] = 0, J[8] = 0, J[12] = -Z, J[1] = 0, J[5] = 2 * G, J[9] = 0, 
        J[13] = -q, J[2] = 0, J[6] = 0, J[10] = W, J[14] = -Y, J[3] = 0, J[7] = 0, J[11] = 0, 
        J[15] = 1, this;
    }
    equals(A) {
        let Q = this.elements, B = A.elements;
        for (let E = 0; E < 16; E++) if (Q[E] !== B[E]) return !1;
        return !0;
    }
    fromArray(A, Q = 0) {
        for (let B = 0; B < 16; B++) this.elements[B] = A[B + Q];
        return this;
    }
    toArray(A = [], Q = 0) {
        let B = this.elements;
        return A[Q] = B[0], A[Q + 1] = B[1], A[Q + 2] = B[2], A[Q + 3] = B[3], A[Q + 4] = B[4], 
        A[Q + 5] = B[5], A[Q + 6] = B[6], A[Q + 7] = B[7], A[Q + 8] = B[8], A[Q + 9] = B[9], 
        A[Q + 10] = B[10], A[Q + 11] = B[11], A[Q + 12] = B[12], A[Q + 13] = B[13], A[Q + 14] = B[14], 
        A[Q + 15] = B[15], A;
    }
}

class fG {
    constructor() {
        this.mask = 1;
    }
    set(A) {
        this.mask = (1 << A | 0) >>> 0;
    }
    enable(A) {
        this.mask |= 1 << A | 0;
    }
    enableAll() {
        this.mask = -1;
    }
    toggle(A) {
        this.mask ^= 1 << A | 0;
    }
    disable(A) {
        this.mask &= ~(1 << A | 0);
    }
    disableAll() {
        this.mask = 0;
    }
    test(A) {
        return (this.mask & A.mask) !== 0;
    }
    isEnabled(A) {
        return (this.mask & (1 << A | 0)) !== 0;
    }
}

class nE {
    constructor(A = new o, Q = new o, B = new o) {
        this.a = A, this.b = Q, this.c = B;
    }
    static getNormal(A, Q, B, E) {
        E.subVectors(B, Q), HI.subVectors(A, Q), E.cross(HI);
        let I = E.lengthSq();
        if (I > 0) return E.multiplyScalar(1 / Math.sqrt(I));
        return E.set(0, 0, 0);
    }
    static getBarycoord(A, Q, B, E, I) {
        HI.subVectors(E, Q), IC.subVectors(B, Q), RH.subVectors(A, Q);
        let C = HI.dot(HI), K = HI.dot(IC), J = HI.dot(RH), U = IC.dot(IC), G = IC.dot(RH), H = C * U - K * K;
        if (H === 0) return I.set(0, 0, 0), null;
        let Z = 1 / H, q = (U * J - K * G) * Z, Y = (C * G - K * J) * Z;
        return I.set(1 - q - Y, Y, q);
    }
    static containsPoint(A, Q, B, E) {
        if (this.getBarycoord(A, Q, B, E, CC) === null) return !1;
        return CC.x >= 0 && CC.y >= 0 && CC.x + CC.y <= 1;
    }
    static getInterpolation(A, Q, B, E, I, C, K, J) {
        if (this.getBarycoord(A, Q, B, E, CC) === null) {
            if (J.x = 0, J.y = 0, "z" in J) J.z = 0;
            if ("w" in J) J.w = 0;
            return null;
        }
        return J.setScalar(0), J.addScaledVector(I, CC.x), J.addScaledVector(C, CC.y), J.addScaledVector(K, CC.z), 
        J;
    }
    static getInterpolatedAttribute(A, Q, B, E, I, C) {
        return OH.setScalar(0), MH.setScalar(0), LH.setScalar(0), OH.fromBufferAttribute(A, Q), 
        MH.fromBufferAttribute(A, B), LH.fromBufferAttribute(A, E), C.setScalar(0), C.addScaledVector(OH, I.x), 
        C.addScaledVector(MH, I.y), C.addScaledVector(LH, I.z), C;
    }
    static isFrontFacing(A, Q, B, E) {
        return HI.subVectors(B, Q), IC.subVectors(A, Q), HI.cross(IC).dot(E) < 0 ? !0 : !1;
    }
    set(A, Q, B) {
        return this.a.copy(A), this.b.copy(Q), this.c.copy(B), this;
    }
    setFromPointsAndIndices(A, Q, B, E) {
        return this.a.copy(A[Q]), this.b.copy(A[B]), this.c.copy(A[E]), this;
    }
    setFromAttributeAndIndices(A, Q, B, E) {
        return this.a.fromBufferAttribute(A, Q), this.b.fromBufferAttribute(A, B), this.c.fromBufferAttribute(A, E), 
        this;
    }
    clone() {
        return (new this.constructor).copy(this);
    }
    copy(A) {
        return this.a.copy(A.a), this.b.copy(A.b), this.c.copy(A.c), this;
    }
    getArea() {
        return HI.subVectors(this.c, this.b), IC.subVectors(this.a, this.b), HI.cross(IC).length() * .5;
    }
    getMidpoint(A) {
        return A.addVectors(this.a, this.b).add(this.c).multiplyScalar(.3333333333333333);
    }
    getNormal(A) {
        return nE.getNormal(this.a, this.b, this.c, A);
    }
    getPlane(A) {
        return A.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(A, Q) {
        return nE.getBarycoord(A, this.a, this.b, this.c, Q);
    }
    getInterpolation(A, Q, B, E, I) {
        return nE.getInterpolation(A, this.a, this.b, this.c, Q, B, E, I);
    }
    containsPoint(A) {
        return nE.containsPoint(A, this.a, this.b, this.c);
    }
    isFrontFacing(A) {
        return nE.isFrontFacing(this.a, this.b, this.c, A);
    }
    intersectsBox(A) {
        return A.intersectsTriangle(this);
    }
    closestPointToPoint(A, Q) {
        let C, K, B = this.a, E = this.b, I = this.c;
        aK.subVectors(E, B), rK.subVectors(I, B), XH.subVectors(A, B);
        let J = aK.dot(XH), U = rK.dot(XH);
        if (J <= 0 && U <= 0) return Q.copy(B);
        FH.subVectors(A, E);
        let G = aK.dot(FH), H = rK.dot(FH);
        if (G >= 0 && H <= G) return Q.copy(E);
        let Z = J * H - G * U;
        if (Z <= 0 && J >= 0 && G <= 0) return C = J / (J - G), Q.copy(B).addScaledVector(aK, C);
        NH.subVectors(A, I);
        let q = aK.dot(NH), Y = rK.dot(NH);
        if (Y >= 0 && q <= Y) return Q.copy(I);
        let W = q * U - J * Y;
        if (W <= 0 && U >= 0 && Y <= 0) return K = U / (U - Y), Q.copy(B).addScaledVector(rK, K);
        let $ = G * Y - q * H;
        if ($ <= 0 && H - G >= 0 && q - Y >= 0) return YX.subVectors(I, E), K = (H - G) / (H - G + (q - Y)), 
        Q.copy(E).addScaledVector(YX, K);
        let D = 1 / ($ + W + Z);
        return C = W * D, K = Z * D, Q.copy(B).addScaledVector(aK, C).addScaledVector(rK, K);
    }
    equals(A) {
        return A.a.equals(this.a) && A.b.equals(this.b) && A.c.equals(this.c);
    }
}

function VH(A, Q, B) {
    if (B < 0) B += 1;
    if (B > 1) B -= 1;
    if (B < .16666666666666666) return A + (Q - A) * 6 * B;
    if (B < .5) return Q;
    if (B < .6666666666666666) return A + (Q - A) * 6 * (.6666666666666666 - B);
    return A;
}

function x4() {
    let A = new ArrayBuffer(4), Q = new Float32Array(A), B = new Uint32Array(A), E = new Uint32Array(512), I = new Uint32Array(512);
    for (let U = 0; U < 256; ++U) {
        let G = U - 127;
        if (G < -27) E[U] = 0, E[U | 256] = 32768, I[U] = 24, I[U | 256] = 24; else if (G < -14) E[U] = 1024 >> -G - 14, 
        E[U | 256] = 1024 >> -G - 14 | 32768, I[U] = -G - 1, I[U | 256] = -G - 1; else if (G <= 15) E[U] = G + 15 << 10, 
        E[U | 256] = G + 15 << 10 | 32768, I[U] = 13, I[U | 256] = 13; else if (G < 128) E[U] = 31744, 
        E[U | 256] = 64512, I[U] = 24, I[U | 256] = 24; else E[U] = 31744, E[U | 256] = 64512, 
        I[U] = 13, I[U | 256] = 13;
    }
    let C = new Uint32Array(2048), K = new Uint32Array(64), J = new Uint32Array(64);
    for (let U = 1; U < 1024; ++U) {
        let G = U << 13, H = 0;
        while ((G & 8388608) === 0) G <<= 1, H -= 8388608;
        G &= -8388609, H += 947912704, C[U] = G | H;
    }
    for (let U = 1024; U < 2048; ++U) C[U] = 939524096 + (U - 1024 << 13);
    for (let U = 1; U < 31; ++U) K[U] = U << 23;
    K[31] = 1199570944, K[32] = 2147483648;
    for (let U = 33; U < 63; ++U) K[U] = 2147483648 + (U - 32 << 23);
    K[63] = 3347054592;
    for (let U = 1; U < 64; ++U) if (U !== 32) J[U] = 1024;
    return {
        floatView: Q,
        uint32View: B,
        baseTable: E,
        shiftTable: I,
        mantissaTable: C,
        exponentTable: K,
        offsetTable: J
    };
}

class hQ {
    constructor(A, Q, B = !1) {
        if (Array.isArray(A)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
            value: h4++
        }), this.name = "", this.array = A, this.itemSize = Q, this.count = A !== void 0 ? A.length / Q : 0, 
        this.normalized = B, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, 
        this.version = 0;
    }
    onUploadCallback() {}
    set needsUpdate(A) {
        if (A === !0) this.version++;
    }
    setUsage(A) {
        return this.usage = A, this;
    }
    addUpdateRange(A, Q) {
        this.updateRanges.push({
            start: A,
            count: Q
        });
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0;
    }
    copy(A) {
        return this.name = A.name, this.array = new A.array.constructor(A.array), this.itemSize = A.itemSize, 
        this.count = A.count, this.normalized = A.normalized, this.usage = A.usage, this.gpuType = A.gpuType, 
        this;
    }
    copyAt(A, Q, B) {
        A *= this.itemSize, B *= Q.itemSize;
        for (let E = 0, I = this.itemSize; E < I; E++) this.array[A + E] = Q.array[B + E];
        return this;
    }
    copyArray(A) {
        return this.array.set(A), this;
    }
    applyMatrix3(A) {
        if (this.itemSize === 2) for (let Q = 0, B = this.count; Q < B; Q++) r6.fromBufferAttribute(this, Q), 
        r6.applyMatrix3(A), this.setXY(Q, r6.x, r6.y); else if (this.itemSize === 3) for (let Q = 0, B = this.count; Q < B; Q++) C0.fromBufferAttribute(this, Q), 
        C0.applyMatrix3(A), this.setXYZ(Q, C0.x, C0.y, C0.z);
        return this;
    }
    applyMatrix4(A) {
        for (let Q = 0, B = this.count; Q < B; Q++) C0.fromBufferAttribute(this, Q), C0.applyMatrix4(A), 
        this.setXYZ(Q, C0.x, C0.y, C0.z);
        return this;
    }
    applyNormalMatrix(A) {
        for (let Q = 0, B = this.count; Q < B; Q++) C0.fromBufferAttribute(this, Q), C0.applyNormalMatrix(A), 
        this.setXYZ(Q, C0.x, C0.y, C0.z);
        return this;
    }
    transformDirection(A) {
        for (let Q = 0, B = this.count; Q < B; Q++) C0.fromBufferAttribute(this, Q), C0.transformDirection(A), 
        this.setXYZ(Q, C0.x, C0.y, C0.z);
        return this;
    }
    set(A, Q = 0) {
        return this.array.set(A, Q), this;
    }
    getComponent(A, Q) {
        let B = this.array[A * this.itemSize + Q];
        if (this.normalized) B = YI(B, this.array);
        return B;
    }
    setComponent(A, Q, B) {
        if (this.normalized) B = WB(B, this.array);
        return this.array[A * this.itemSize + Q] = B, this;
    }
    getX(A) {
        let Q = this.array[A * this.itemSize];
        if (this.normalized) Q = YI(Q, this.array);
        return Q;
    }
    setX(A, Q) {
        if (this.normalized) Q = WB(Q, this.array);
        return this.array[A * this.itemSize] = Q, this;
    }
    getY(A) {
        let Q = this.array[A * this.itemSize + 1];
        if (this.normalized) Q = YI(Q, this.array);
        return Q;
    }
    setY(A, Q) {
        if (this.normalized) Q = WB(Q, this.array);
        return this.array[A * this.itemSize + 1] = Q, this;
    }
    getZ(A) {
        let Q = this.array[A * this.itemSize + 2];
        if (this.normalized) Q = YI(Q, this.array);
        return Q;
    }
    setZ(A, Q) {
        if (this.normalized) Q = WB(Q, this.array);
        return this.array[A * this.itemSize + 2] = Q, this;
    }
    getW(A) {
        let Q = this.array[A * this.itemSize + 3];
        if (this.normalized) Q = YI(Q, this.array);
        return Q;
    }
    setW(A, Q) {
        if (this.normalized) Q = WB(Q, this.array);
        return this.array[A * this.itemSize + 3] = Q, this;
    }
    setXY(A, Q, B) {
        if (A *= this.itemSize, this.normalized) Q = WB(Q, this.array), B = WB(B, this.array);
        return this.array[A + 0] = Q, this.array[A + 1] = B, this;
    }
    setXYZ(A, Q, B, E) {
        if (A *= this.itemSize, this.normalized) Q = WB(Q, this.array), B = WB(B, this.array), 
        E = WB(E, this.array);
        return this.array[A + 0] = Q, this.array[A + 1] = B, this.array[A + 2] = E, this;
    }
    setXYZW(A, Q, B, E, I) {
        if (A *= this.itemSize, this.normalized) Q = WB(Q, this.array), B = WB(B, this.array), 
        E = WB(E, this.array), I = WB(I, this.array);
        return this.array[A + 0] = Q, this.array[A + 1] = B, this.array[A + 2] = E, this.array[A + 3] = I, 
        this;
    }
    onUpload(A) {
        return this.onUploadCallback = A, this;
    }
    clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
        let A = {
            itemSize: this.itemSize,
            type: this.array.constructor.name,
            array: Array.from(this.array),
            normalized: this.normalized
        };
        if (this.name !== "") A.name = this.name;
        if (this.usage !== 35044) A.usage = this.usage;
        return A;
    }
}

function g4(A, Q, B, E, I, C, K, J) {
    let U;
    if (Q.side === 1) U = E.intersectTriangle(K, C, I, !0, J); else U = E.intersectTriangle(I, C, K, Q.side === 0, J);
    if (U === null) return null;
    EG.copy(J), EG.applyMatrix4(A.matrixWorld);
    let G = B.ray.origin.distanceTo(EG);
    if (G < B.near || G > B.far) return null;
    return {
        distance: G,
        point: EG.clone(),
        object: A
    };
}

function IG(A, Q, B, E, I, C, K, J, U, G) {
    A.getVertexPosition(J, e6), A.getVertexPosition(U, AG), A.getVertexPosition(G, QG);
    let H = g4(A, Q, B, E, e6, AG, QG, WX);
    if (H) {
        let Z = new o;
        if (nE.getBarycoord(WX, e6, AG, QG, Z), I) H.uv = nE.getInterpolatedAttribute(I, J, U, G, Z, new kA);
        if (C) H.uv1 = nE.getInterpolatedAttribute(C, J, U, G, Z, new kA);
        if (K) if (H.normal = nE.getInterpolatedAttribute(K, J, U, G, Z, new o), H.normal.dot(E.direction) > 0) H.normal.multiplyScalar(-1);
        let q = {
            a: J,
            b: U,
            c: G,
            normal: new o,
            materialIndex: 0
        };
        nE.getNormal(e6, AG, QG, q.normal), H.face = q, H.barycoord = Z;
    }
    return H;
}

function r8(A) {
    let Q = {};
    for (let B in A) {
        Q[B] = {};
        for (let E in A[B]) {
            let I = A[B][E];
            if (I && (I.isColor || I.isMatrix3 || I.isMatrix4 || I.isVector2 || I.isVector3 || I.isVector4 || I.isTexture || I.isQuaternion)) if (I.isRenderTargetTexture) console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), 
            Q[B][E] = null; else Q[B][E] = I.clone(); else if (Array.isArray(I)) Q[B][E] = I.slice(); else Q[B][E] = I;
        }
    }
    return Q;
}

function r0(A) {
    let Q = {};
    for (let B = 0; B < A.length; B++) {
        let E = r8(A[B]);
        for (let I in E) Q[I] = E[I];
    }
    return Q;
}

function u4(A) {
    let Q = [];
    for (let B = 0; B < A.length; B++) Q.push(A[B].clone());
    return Q;
}

function Nq(A) {
    let Q = A.getRenderTarget();
    if (Q === null) return A.outputColorSpace;
    if (Q.isXRRenderTarget === !0) return Q.texture.colorSpace;
    return bQ.workingColorSpace;
}

class JU {
    constructor() {
        this._targetRay = null, this._grip = null, this._hand = null;
    }
    getHandSpace() {
        if (this._hand === null) this._hand = new TB, this._hand.matrixAutoUpdate = !1, 
        this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
            pinching: !1
        };
        return this._hand;
    }
    getTargetRaySpace() {
        if (this._targetRay === null) this._targetRay = new TB, this._targetRay.matrixAutoUpdate = !1, 
        this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new o, 
        this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new o;
        return this._targetRay;
    }
    getGripSpace() {
        if (this._grip === null) this._grip = new TB, this._grip.matrixAutoUpdate = !1, 
        this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new o, 
        this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new o;
        return this._grip;
    }
    dispatchEvent(A) {
        if (this._targetRay !== null) this._targetRay.dispatchEvent(A);
        if (this._grip !== null) this._grip.dispatchEvent(A);
        if (this._hand !== null) this._hand.dispatchEvent(A);
        return this;
    }
    connect(A) {
        if (A && A.hand) {
            let Q = this._hand;
            if (Q) for (let B of A.hand.values()) this._getHandJoint(Q, B);
        }
        return this.dispatchEvent({
            type: "connected",
            data: A
        }), this;
    }
    disconnect(A) {
        if (this.dispatchEvent({
            type: "disconnected",
            data: A
        }), this._targetRay !== null) this._targetRay.visible = !1;
        if (this._grip !== null) this._grip.visible = !1;
        if (this._hand !== null) this._hand.visible = !1;
        return this;
    }
    update(A, Q, B) {
        let E = null, I = null, C = null, K = this._targetRay, J = this._grip, U = this._hand;
        if (A && Q.session.visibilityState !== "visible-blurred") {
            if (U && A.hand) {
                C = !0;
                for (let W of A.hand.values()) {
                    let $ = Q.getJointPose(W, B), D = this._getHandJoint(U, W);
                    if ($ !== null) D.matrix.fromArray($.transform.matrix), D.matrix.decompose(D.position, D.rotation, D.scale), 
                    D.matrixWorldNeedsUpdate = !0, D.jointRadius = $.radius;
                    D.visible = $ !== null;
                }
                let G = U.joints["index-finger-tip"], H = U.joints["thumb-tip"], Z = G.position.distanceTo(H.position), q = .02, Y = .005;
                if (U.inputState.pinching && Z > q + Y) U.inputState.pinching = !1, this.dispatchEvent({
                    type: "pinchend",
                    handedness: A.handedness,
                    target: this
                }); else if (!U.inputState.pinching && Z <= q - Y) U.inputState.pinching = !0, this.dispatchEvent({
                    type: "pinchstart",
                    handedness: A.handedness,
                    target: this
                });
            } else if (J !== null && A.gripSpace) if (I = Q.getPose(A.gripSpace, B), I !== null) {
                if (J.matrix.fromArray(I.transform.matrix), J.matrix.decompose(J.position, J.rotation, J.scale), 
                J.matrixWorldNeedsUpdate = !0, I.linearVelocity) J.hasLinearVelocity = !0, J.linearVelocity.copy(I.linearVelocity); else J.hasLinearVelocity = !1;
                if (I.angularVelocity) J.hasAngularVelocity = !0, J.angularVelocity.copy(I.angularVelocity); else J.hasAngularVelocity = !1;
            }
            if (K !== null) {
                if (E = Q.getPose(A.targetRaySpace, B), E === null && I !== null) E = I;
                if (E !== null) {
                    if (K.matrix.fromArray(E.transform.matrix), K.matrix.decompose(K.position, K.rotation, K.scale), 
                    K.matrixWorldNeedsUpdate = !0, E.linearVelocity) K.hasLinearVelocity = !0, K.linearVelocity.copy(E.linearVelocity); else K.hasLinearVelocity = !1;
                    if (E.angularVelocity) K.hasAngularVelocity = !0, K.angularVelocity.copy(E.angularVelocity); else K.hasAngularVelocity = !1;
                    this.dispatchEvent(m4);
                }
            }
        }
        if (K !== null) K.visible = E !== null;
        if (J !== null) J.visible = I !== null;
        if (U !== null) U.visible = C !== null;
        return this;
    }
    _getHandJoint(A, Q) {
        if (A.joints[Q.jointName] === void 0) {
            let B = new TB;
            B.matrixAutoUpdate = !1, B.visible = !1, A.joints[Q.jointName] = B, A.add(B);
        }
        return A.joints[Q.jointName];
    }
}

class qI {
    constructor(A = new o(1, 0, 0), Q = 0) {
        this.isPlane = !0, this.normal = A, this.constant = Q;
    }
    set(A, Q) {
        return this.normal.copy(A), this.constant = Q, this;
    }
    setComponents(A, Q, B, E) {
        return this.normal.set(A, Q, B), this.constant = E, this;
    }
    setFromNormalAndCoplanarPoint(A, Q) {
        return this.normal.copy(A), this.constant = -Q.dot(this.normal), this;
    }
    setFromCoplanarPoints(A, Q, B) {
        let E = SH.subVectors(B, Q).cross(o4.subVectors(A, Q)).normalize();
        return this.setFromNormalAndCoplanarPoint(E, A), this;
    }
    copy(A) {
        return this.normal.copy(A.normal), this.constant = A.constant, this;
    }
    normalize() {
        let A = 1 / this.normal.length();
        return this.normal.multiplyScalar(A), this.constant *= A, this;
    }
    negate() {
        return this.constant *= -1, this.normal.negate(), this;
    }
    distanceToPoint(A) {
        return this.normal.dot(A) + this.constant;
    }
    distanceToSphere(A) {
        return this.distanceToPoint(A.center) - A.radius;
    }
    projectPoint(A, Q) {
        return Q.copy(A).addScaledVector(this.normal, -this.distanceToPoint(A));
    }
    intersectLine(A, Q) {
        let B = A.delta(SH), E = this.normal.dot(B);
        if (E === 0) {
            if (this.distanceToPoint(A.start) === 0) return Q.copy(A.start);
            return null;
        }
        let I = -(A.start.dot(this.normal) + this.constant) / E;
        if (I < 0 || I > 1) return null;
        return Q.copy(A.start).addScaledVector(B, I);
    }
    intersectsLine(A) {
        let Q = this.distanceToPoint(A.start), B = this.distanceToPoint(A.end);
        return Q < 0 && B > 0 || B < 0 && Q > 0;
    }
    intersectsBox(A) {
        return A.intersectsPlane(this);
    }
    intersectsSphere(A) {
        return A.intersectsPlane(this);
    }
    coplanarPoint(A) {
        return A.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(A, Q) {
        let B = Q || i4.getNormalMatrix(A), E = this.coplanarPoint(SH).applyMatrix4(A), I = this.normal.applyMatrix3(B).normalize();
        return this.constant = -E.dot(I), this;
    }
    translate(A) {
        return this.constant -= A.dot(this.normal), this;
    }
    equals(A) {
        return A.normal.equals(this.normal) && A.constant === this.constant;
    }
    clone() {
        return (new this.constructor).copy(this);
    }
}

class HU {
    constructor(A = new qI, Q = new qI, B = new qI, E = new qI, I = new qI, C = new qI) {
        this.planes = [ A, Q, B, E, I, C ];
    }
    set(A, Q, B, E, I, C) {
        let K = this.planes;
        return K[0].copy(A), K[1].copy(Q), K[2].copy(B), K[3].copy(E), K[4].copy(I), K[5].copy(C), 
        this;
    }
    copy(A) {
        let Q = this.planes;
        for (let B = 0; B < 6; B++) Q[B].copy(A.planes[B]);
        return this;
    }
    setFromProjectionMatrix(A, Q = 2e3) {
        let B = this.planes, E = A.elements, I = E[0], C = E[1], K = E[2], J = E[3], U = E[4], G = E[5], H = E[6], Z = E[7], q = E[8], Y = E[9], W = E[10], $ = E[11], D = E[12], R = E[13], N = E[14], X = E[15];
        if (B[0].setComponents(J - I, Z - U, $ - q, X - D).normalize(), B[1].setComponents(J + I, Z + U, $ + q, X + D).normalize(), 
        B[2].setComponents(J + C, Z + G, $ + Y, X + R).normalize(), B[3].setComponents(J - C, Z - G, $ - Y, X - R).normalize(), 
        B[4].setComponents(J - K, Z - H, $ - W, X - N).normalize(), Q === 2e3) B[5].setComponents(J + K, Z + H, $ + W, X + N).normalize(); else if (Q === 2001) B[5].setComponents(K, H, W, N).normalize(); else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + Q);
        return this;
    }
    intersectsObject(A) {
        if (A.boundingSphere !== void 0) {
            if (A.boundingSphere === null) A.computeBoundingSphere();
            c8.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);
        } else {
            let Q = A.geometry;
            if (Q.boundingSphere === null) Q.computeBoundingSphere();
            c8.copy(Q.boundingSphere).applyMatrix4(A.matrixWorld);
        }
        return this.intersectsSphere(c8);
    }
    intersectsSprite(A) {
        return c8.center.set(0, 0, 0), c8.radius = .7071067811865476, c8.applyMatrix4(A.matrixWorld), 
        this.intersectsSphere(c8);
    }
    intersectsSphere(A) {
        let Q = this.planes, B = A.center, E = -A.radius;
        for (let I = 0; I < 6; I++) if (Q[I].distanceToPoint(B) < E) return !1;
        return !0;
    }
    intersectsBox(A) {
        let Q = this.planes;
        for (let B = 0; B < 6; B++) {
            let E = Q[B];
            if (JG.x = E.normal.x > 0 ? A.max.x : A.min.x, JG.y = E.normal.y > 0 ? A.max.y : A.min.y, 
            JG.z = E.normal.z > 0 ? A.max.z : A.min.z, E.distanceToPoint(JG) < 0) return !1;
        }
        return !0;
    }
    containsPoint(A) {
        let Q = this.planes;
        for (let B = 0; B < 6; B++) if (Q[B].distanceToPoint(A) < 0) return !1;
        return !0;
    }
    clone() {
        return (new this.constructor).copy(this);
    }
}

function GG(A, Q, B, E, I, C, K) {
    let J = A.geometry.attributes.position;
    if (WG.fromBufferAttribute(J, I), RG.fromBufferAttribute(J, C), B.distanceSqToSegment(WG, RG, TH, PX) > E) return;
    TH.applyMatrix4(A.matrixWorld);
    let G = Q.ray.origin.distanceTo(TH);
    if (G < Q.near || G > Q.far) return;
    return {
        distance: G,
        point: PX.clone().applyMatrix4(A.matrixWorld),
        index: K,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: A
    };
}

class tE {
    constructor() {
        this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
    }
    getPoint() {
        console.warn("THREE.Curve: .getPoint() not implemented.");
    }
    getPointAt(A, Q) {
        let B = this.getUtoTmapping(A);
        return this.getPoint(B, Q);
    }
    getPoints(A = 5) {
        let Q = [];
        for (let B = 0; B <= A; B++) Q.push(this.getPoint(B / A));
        return Q;
    }
    getSpacedPoints(A = 5) {
        let Q = [];
        for (let B = 0; B <= A; B++) Q.push(this.getPointAt(B / A));
        return Q;
    }
    getLength() {
        let A = this.getLengths();
        return A[A.length - 1];
    }
    getLengths(A = this.arcLengthDivisions) {
        if (this.cacheArcLengths && this.cacheArcLengths.length === A + 1 && !this.needsUpdate) return this.cacheArcLengths;
        this.needsUpdate = !1;
        let B, Q = [], E = this.getPoint(0), I = 0;
        Q.push(0);
        for (let C = 1; C <= A; C++) B = this.getPoint(C / A), I += B.distanceTo(E), Q.push(I), 
        E = B;
        return this.cacheArcLengths = Q, Q;
    }
    updateArcLengths() {
        this.needsUpdate = !0, this.getLengths();
    }
    getUtoTmapping(A, Q = null) {
        let C, B = this.getLengths(), E = 0, I = B.length;
        if (Q) C = Q; else C = A * B[I - 1];
        let U, K = 0, J = I - 1;
        while (K <= J) if (E = Math.floor(K + (J - K) / 2), U = B[E] - C, U < 0) K = E + 1; else if (U > 0) J = E - 1; else {
            J = E;
            break;
        }
        if (E = J, B[E] === C) return E / (I - 1);
        let G = B[E], Z = B[E + 1] - G, q = (C - G) / Z;
        return (E + q) / (I - 1);
    }
    getTangent(A, Q) {
        let E = A - 1e-4, I = A + 1e-4;
        if (E < 0) E = 0;
        if (I > 1) I = 1;
        let C = this.getPoint(E), K = this.getPoint(I), J = Q || (C.isVector2 ? new kA : new o);
        return J.copy(K).sub(C).normalize(), J;
    }
    getTangentAt(A, Q) {
        let B = this.getUtoTmapping(A);
        return this.getTangent(B, Q);
    }
    computeFrenetFrames(A, Q = !1) {
        let B = new o, E = [], I = [], C = [], K = new o, J = new SQ;
        for (let q = 0; q <= A; q++) {
            let Y = q / A;
            E[q] = this.getTangentAt(Y, new o);
        }
        I[0] = new o, C[0] = new o;
        let U = Number.MAX_VALUE, G = Math.abs(E[0].x), H = Math.abs(E[0].y), Z = Math.abs(E[0].z);
        if (G <= U) U = G, B.set(1, 0, 0);
        if (H <= U) U = H, B.set(0, 1, 0);
        if (Z <= U) B.set(0, 0, 1);
        K.crossVectors(E[0], B).normalize(), I[0].crossVectors(E[0], K), C[0].crossVectors(E[0], I[0]);
        for (let q = 1; q <= A; q++) {
            if (I[q] = I[q - 1].clone(), C[q] = C[q - 1].clone(), K.crossVectors(E[q - 1], E[q]), 
            K.length() > Number.EPSILON) {
                K.normalize();
                let Y = Math.acos(xQ(E[q - 1].dot(E[q]), -1, 1));
                I[q].applyMatrix4(J.makeRotationAxis(K, Y));
            }
            C[q].crossVectors(E[q], I[q]);
        }
        if (Q === !0) {
            let q = Math.acos(xQ(I[0].dot(I[A]), -1, 1));
            if (q /= A, E[0].dot(K.crossVectors(I[0], I[A])) > 0) q = -q;
            for (let Y = 1; Y <= A; Y++) I[Y].applyMatrix4(J.makeRotationAxis(E[Y], q * Y)), 
            C[Y].crossVectors(E[Y], I[Y]);
        }
        return {
            tangents: E,
            normals: I,
            binormals: C
        };
    }
    clone() {
        return (new this.constructor).copy(this);
    }
    copy(A) {
        return this.arcLengthDivisions = A.arcLengthDivisions, this;
    }
    toJSON() {
        let A = {
            metadata: {
                version: 4.6,
                type: "Curve",
                generator: "Curve.toJSON"
            }
        };
        return A.arcLengthDivisions = this.arcLengthDivisions, A.type = this.type, A;
    }
    fromJSON(A) {
        return this.arcLengthDivisions = A.arcLengthDivisions, this;
    }
}

function Vq() {
    let A = 0, Q = 0, B = 0, E = 0;
    function I(C, K, J, U) {
        A = C, Q = J, B = -3 * C + 3 * K - 2 * J - U, E = 2 * C - 2 * K + J + U;
    }
    return {
        initCatmullRom: function(C, K, J, U, G) {
            I(K, J, G * (J - C), G * (U - K));
        },
        initNonuniformCatmullRom: function(C, K, J, U, G, H, Z) {
            let q = (K - C) / G - (J - C) / (G + H) + (J - K) / H, Y = (J - K) / H - (U - K) / (H + Z) + (U - J) / Z;
            q *= H, Y *= H, I(K, J, q, Y);
        },
        calc: function(C) {
            let K = C * C, J = K * C;
            return A + Q * C + B * K + E * J;
        }
    };
}

function yX(A, Q, B, E, I) {
    let C = (E - Q) * .5, K = (I - B) * .5, J = A * A, U = A * J;
    return (2 * B - 2 * E + C + K) * U + (-3 * B + 3 * E - 2 * C - K) * J + C * A + B;
}

function n4(A, Q) {
    let B = 1 - A;
    return B * B * Q;
}

function a4(A, Q) {
    return 2 * (1 - A) * A * Q;
}

function r4(A, Q) {
    return A * A * Q;
}

function u1(A, Q, B, E) {
    return n4(A, Q) + a4(A, B) + r4(A, E);
}

function t4(A, Q) {
    let B = 1 - A;
    return B * B * B * Q;
}

function e4(A, Q) {
    let B = 1 - A;
    return 3 * B * B * A * Q;
}

function Ak(A, Q) {
    return 3 * (1 - A) * A * A * Q;
}

function Qk(A, Q) {
    return A * A * A * Q;
}

function d1(A, Q, B, E, I) {
    return t4(A, Q) + e4(A, B) + Ak(A, E) + Qk(A, I);
}

function DG(A, Q, B) {
    if (!A || !B && A.constructor === Q) return A;
    if (typeof Q.BYTES_PER_ELEMENT === "number") return new Q(A);
    return Array.prototype.slice.call(A);
}

function Xk(A) {
    return ArrayBuffer.isView(A) && !(A instanceof DataView);
}

class tC {
    constructor(A, Q, B, E) {
        this.parameterPositions = A, this._cachedIndex = 0, this.resultBuffer = E !== void 0 ? E : new Q.constructor(B), 
        this.sampleValues = Q, this.valueSize = B, this.settings = null, this.DefaultSettings_ = {};
    }
    evaluate(A) {
        let Q = this.parameterPositions, B = this._cachedIndex, E = Q[B], I = Q[B - 1];
        A: {
            Q: {
                let C;
                B: {
                    E: if (!(A < E)) {
                        for (let K = B + 2; ;) {
                            if (E === void 0) {
                                if (A < I) break E;
                                return B = Q.length, this._cachedIndex = B, this.copySampleValue_(B - 1);
                            }
                            if (B === K) break;
                            if (I = E, E = Q[++B], A < E) break Q;
                        }
                        C = Q.length;
                        break B;
                    }
                    if (!(A >= I)) {
                        let K = Q[1];
                        if (A < K) B = 2, I = K;
                        for (let J = B - 2; ;) {
                            if (I === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                            if (B === J) break;
                            if (E = I, I = Q[--B - 1], A >= I) break Q;
                        }
                        C = B, B = 0;
                        break B;
                    }
                    break A;
                }
                while (B < C) {
                    let K = B + C >>> 1;
                    if (A < Q[K]) C = K; else B = K + 1;
                }
                if (E = Q[B], I = Q[B - 1], I === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                if (E === void 0) return B = Q.length, this._cachedIndex = B, this.copySampleValue_(B - 1);
            }
            this._cachedIndex = B, this.intervalChanged_(B, I, E);
        }
        return this.interpolate_(B, I, A, E);
    }
    getSettings_() {
        return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(A) {
        let Q = this.resultBuffer, B = this.sampleValues, E = this.valueSize, I = A * E;
        for (let C = 0; C !== E; ++C) Q[C] = B[I + C];
        return Q;
    }
    interpolate_() {
        throw new Error("call to abstract method");
    }
    intervalChanged_() {}
}

class eE {
    constructor(A, Q, B, E) {
        if (A === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (Q === void 0 || Q.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + A);
        this.name = A, this.times = DG(Q, this.TimeBufferType), this.values = DG(B, this.ValueBufferType), 
        this.setInterpolation(E || this.DefaultInterpolation);
    }
    static toJSON(A) {
        let B, Q = A.constructor;
        if (Q.toJSON !== this.toJSON) B = Q.toJSON(A); else {
            B = {
                name: A.name,
                times: DG(A.times, Array),
                values: DG(A.values, Array)
            };
            let E = A.getInterpolation();
            if (E !== A.DefaultInterpolation) B.interpolation = E;
        }
        return B.type = A.ValueTypeName, B;
    }
    InterpolantFactoryMethodDiscrete(A) {
        return new xq(this.times, this.values, this.getValueSize(), A);
    }
    InterpolantFactoryMethodLinear(A) {
        return new yq(this.times, this.values, this.getValueSize(), A);
    }
    InterpolantFactoryMethodSmooth(A) {
        return new _q(this.times, this.values, this.getValueSize(), A);
    }
    setInterpolation(A) {
        let Q;
        switch (A) {
          case 2300:
            Q = this.InterpolantFactoryMethodDiscrete;
            break;

          case 2301:
            Q = this.InterpolantFactoryMethodLinear;
            break;

          case 2302:
            Q = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (Q === void 0) {
            let B = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
            if (this.createInterpolant === void 0) if (A !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation); else throw new Error(B);
            return console.warn("THREE.KeyframeTrack:", B), this;
        }
        return this.createInterpolant = Q, this;
    }
    getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return 2300;

          case this.InterpolantFactoryMethodLinear:
            return 2301;

          case this.InterpolantFactoryMethodSmooth:
            return 2302;
        }
    }
    getValueSize() {
        return this.values.length / this.times.length;
    }
    shift(A) {
        if (A !== 0) {
            let Q = this.times;
            for (let B = 0, E = Q.length; B !== E; ++B) Q[B] += A;
        }
        return this;
    }
    scale(A) {
        if (A !== 1) {
            let Q = this.times;
            for (let B = 0, E = Q.length; B !== E; ++B) Q[B] *= A;
        }
        return this;
    }
    trim(A, Q) {
        let B = this.times, E = B.length, I = 0, C = E - 1;
        while (I !== E && B[I] < A) ++I;
        while (C !== -1 && B[C] > Q) --C;
        if (++C, I !== 0 || C !== E) {
            if (I >= C) C = Math.max(C, 1), I = C - 1;
            let K = this.getValueSize();
            this.times = B.slice(I, C), this.values = this.values.slice(I * K, C * K);
        }
        return this;
    }
    validate() {
        let A = !0, Q = this.getValueSize();
        if (Q - Math.floor(Q) !== 0) console.error("THREE.KeyframeTrack: Invalid value size in track.", this), 
        A = !1;
        let B = this.times, E = this.values, I = B.length;
        if (I === 0) console.error("THREE.KeyframeTrack: Track is empty.", this), A = !1;
        let C = null;
        for (let K = 0; K !== I; K++) {
            let J = B[K];
            if (typeof J === "number" && isNaN(J)) {
                console.error("THREE.KeyframeTrack: Time is not a valid number.", this, K, J), A = !1;
                break;
            }
            if (C !== null && C > J) {
                console.error("THREE.KeyframeTrack: Out of order keys.", this, K, J, C), A = !1;
                break;
            }
            C = J;
        }
        if (E !== void 0) if (Xk(E)) for (let K = 0, J = E.length; K !== J; ++K) {
            let U = E[K];
            if (isNaN(U)) {
                console.error("THREE.KeyframeTrack: Value is not a valid number.", this, K, U), 
                A = !1;
                break;
            }
        }
        return A;
    }
    optimize() {
        let A = this.times.slice(), Q = this.values.slice(), B = this.getValueSize(), E = this.getInterpolation() === 2302, I = A.length - 1, C = 1;
        for (let K = 1; K < I; ++K) {
            let J = !1, U = A[K], G = A[K + 1];
            if (U !== G && (K !== 1 || U !== A[0])) if (!E) {
                let H = K * B, Z = H - B, q = H + B;
                for (let Y = 0; Y !== B; ++Y) {
                    let W = Q[H + Y];
                    if (W !== Q[Z + Y] || W !== Q[q + Y]) {
                        J = !0;
                        break;
                    }
                }
            } else J = !0;
            if (J) {
                if (K !== C) {
                    A[C] = A[K];
                    let H = K * B, Z = C * B;
                    for (let q = 0; q !== B; ++q) Q[Z + q] = Q[H + q];
                }
                ++C;
            }
        }
        if (I > 0) {
            A[C] = A[I];
            for (let K = I * B, J = C * B, U = 0; U !== B; ++U) Q[J + U] = Q[K + U];
            ++C;
        }
        if (C !== A.length) this.times = A.slice(0, C), this.values = Q.slice(0, C * B); else this.times = A, 
        this.values = Q;
        return this;
    }
    clone() {
        let A = this.times.slice(), Q = this.values.slice(), E = new this.constructor(this.name, A, Q);
        return E.createInterpolant = this.createInterpolant, E;
    }
}

class bq {
    constructor(A, Q, B) {
        let J, E = this, I = !1, C = 0, K = 0, U = [];
        this.onStart = void 0, this.onLoad = A, this.onProgress = Q, this.onError = B, this.itemStart = function(G) {
            if (K++, I === !1) if (E.onStart !== void 0) E.onStart(G, C, K);
            I = !0;
        }, this.itemEnd = function(G) {
            if (C++, E.onProgress !== void 0) E.onProgress(G, C, K);
            if (C === K) if (I = !1, E.onLoad !== void 0) E.onLoad();
        }, this.itemError = function(G) {
            if (E.onError !== void 0) E.onError(G);
        }, this.resolveURL = function(G) {
            if (J) return J(G);
            return G;
        }, this.setURLModifier = function(G) {
            return J = G, this;
        }, this.addHandler = function(G, H) {
            return U.push(G, H), this;
        }, this.removeHandler = function(G) {
            let H = U.indexOf(G);
            if (H !== -1) U.splice(H, 2);
            return this;
        }, this.getHandler = function(G) {
            for (let H = 0, Z = U.length; H < Z; H += 2) {
                let q = U[H], Y = U[H + 1];
                if (q.global) q.lastIndex = 0;
                if (q.test(G)) return Y;
            }
            return null;
        };
    }
}

class t0 {
    constructor(A) {
        this.manager = A !== void 0 ? A : tF, this.crossOrigin = "anonymous", this.withCredentials = !1, 
        this.path = "", this.resourcePath = "", this.requestHeader = {};
    }
    load() {}
    loadAsync(A, Q) {
        let B = this;
        return new Promise(function(E, I) {
            B.load(A, E, Q, I);
        });
    }
    parse() {}
    setCrossOrigin(A) {
        return this.crossOrigin = A, this;
    }
    setWithCredentials(A) {
        return this.withCredentials = A, this;
    }
    setPath(A) {
        return this.path = A, this;
    }
    setResourcePath(A) {
        return this.resourcePath = A, this;
    }
    setRequestHeader(A) {
        return this.requestHeader = A, this;
    }
}

class E8 {
    constructor(A = !0) {
        this.autoStart = A, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, 
        this.running = !1;
    }
    start() {
        this.startTime = pX(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
    }
    stop() {
        this.getElapsedTime(), this.running = !1, this.autoStart = !1;
    }
    getElapsedTime() {
        return this.getDelta(), this.elapsedTime;
    }
    getDelta() {
        let A = 0;
        if (this.autoStart && !this.running) return this.start(), 0;
        if (this.running) {
            let Q = pX();
            A = (Q - this.oldTime) / 1e3, this.oldTime = Q, this.elapsedTime += A;
        }
        return A;
    }
}

function pX() {
    return performance.now();
}

class E5 {
    constructor(A, Q, B) {
        let E = B || GB.parseTrackName(Q);
        this._targetGroup = A, this._bindings = A.subscribe_(Q, E);
    }
    getValue(A, Q) {
        this.bind();
        let B = this._targetGroup.nCachedObjects_, E = this._bindings[B];
        if (E !== void 0) E.getValue(A, Q);
    }
    setValue(A, Q) {
        let B = this._bindings;
        for (let E = this._targetGroup.nCachedObjects_, I = B.length; E !== I; ++E) B[E].setValue(A, Q);
    }
    bind() {
        let A = this._bindings;
        for (let Q = this._targetGroup.nCachedObjects_, B = A.length; Q !== B; ++Q) A[Q].bind();
    }
    unbind() {
        let A = this._bindings;
        for (let Q = this._targetGroup.nCachedObjects_, B = A.length; Q !== B; ++Q) A[Q].unbind();
    }
}

class GB {
    constructor(A, Q, B) {
        this.path = Q, this.parsedPath = B || GB.parseTrackName(Q), this.node = GB.findNode(A, this.parsedPath.nodeName), 
        this.rootNode = A, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
    static create(A, Q, B) {
        if (!(A && A.isAnimationObjectGroup)) return new GB(A, Q, B); else return new GB.Composite(A, Q, B);
    }
    static sanitizeNodeName(A) {
        return A.replace(/\s/g, "_").replace(Mk, "");
    }
    static parseTrackName(A) {
        let Q = Pk.exec(A);
        if (Q === null) throw new Error("PropertyBinding: Cannot parse trackName: " + A);
        let B = {
            nodeName: Q[2],
            objectName: Q[3],
            objectIndex: Q[4],
            propertyName: Q[5],
            propertyIndex: Q[6]
        }, E = B.nodeName && B.nodeName.lastIndexOf(".");
        if (E !== void 0 && E !== -1) {
            let I = B.nodeName.substring(E + 1);
            if (Sk.indexOf(I) !== -1) B.nodeName = B.nodeName.substring(0, E), B.objectName = I;
        }
        if (B.propertyName === null || B.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + A);
        return B;
    }
    static findNode(A, Q) {
        if (Q === void 0 || Q === "" || Q === "." || Q === -1 || Q === A.name || Q === A.uuid) return A;
        if (A.skeleton) {
            let B = A.skeleton.getBoneByName(Q);
            if (B !== void 0) return B;
        }
        if (A.children) {
            let B = function(I) {
                for (let C = 0; C < I.length; C++) {
                    let K = I[C];
                    if (K.name === Q || K.uuid === Q) return K;
                    let J = B(K.children);
                    if (J) return J;
                }
                return null;
            }, E = B(A.children);
            if (E) return E;
        }
        return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(A, Q) {
        A[Q] = this.targetObject[this.propertyName];
    }
    _getValue_array(A, Q) {
        let B = this.resolvedProperty;
        for (let E = 0, I = B.length; E !== I; ++E) A[Q++] = B[E];
    }
    _getValue_arrayElement(A, Q) {
        A[Q] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(A, Q) {
        this.resolvedProperty.toArray(A, Q);
    }
    _setValue_direct(A, Q) {
        this.targetObject[this.propertyName] = A[Q];
    }
    _setValue_direct_setNeedsUpdate(A, Q) {
        this.targetObject[this.propertyName] = A[Q], this.targetObject.needsUpdate = !0;
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(A, Q) {
        this.targetObject[this.propertyName] = A[Q], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_array(A, Q) {
        let B = this.resolvedProperty;
        for (let E = 0, I = B.length; E !== I; ++E) B[E] = A[Q++];
    }
    _setValue_array_setNeedsUpdate(A, Q) {
        let B = this.resolvedProperty;
        for (let E = 0, I = B.length; E !== I; ++E) B[E] = A[Q++];
        this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(A, Q) {
        let B = this.resolvedProperty;
        for (let E = 0, I = B.length; E !== I; ++E) B[E] = A[Q++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(A, Q) {
        this.resolvedProperty[this.propertyIndex] = A[Q];
    }
    _setValue_arrayElement_setNeedsUpdate(A, Q) {
        this.resolvedProperty[this.propertyIndex] = A[Q], this.targetObject.needsUpdate = !0;
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(A, Q) {
        this.resolvedProperty[this.propertyIndex] = A[Q], this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_fromArray(A, Q) {
        this.resolvedProperty.fromArray(A, Q);
    }
    _setValue_fromArray_setNeedsUpdate(A, Q) {
        this.resolvedProperty.fromArray(A, Q), this.targetObject.needsUpdate = !0;
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(A, Q) {
        this.resolvedProperty.fromArray(A, Q), this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _getValue_unbound(A, Q) {
        this.bind(), this.getValue(A, Q);
    }
    _setValue_unbound(A, Q) {
        this.bind(), this.setValue(A, Q);
    }
    bind() {
        let A = this.node, Q = this.parsedPath, B = Q.objectName, E = Q.propertyName, I = Q.propertyIndex;
        if (!A) A = GB.findNode(this.rootNode, Q.nodeName), this.node = A;
        if (this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, 
        !A) {
            console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
            return;
        }
        if (B) {
            let U = Q.objectIndex;
            switch (B) {
              case "materials":
                if (!A.material) {
                    console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                    return;
                }
                if (!A.material.materials) {
                    console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                    return;
                }
                A = A.material.materials;
                break;

              case "bones":
                if (!A.skeleton) {
                    console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                    return;
                }
                A = A.skeleton.bones;
                for (let G = 0; G < A.length; G++) if (A[G].name === U) {
                    U = G;
                    break;
                }
                break;

              case "map":
                if ("map" in A) {
                    A = A.map;
                    break;
                }
                if (!A.material) {
                    console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
                    return;
                }
                if (!A.material.map) {
                    console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                    return;
                }
                A = A.material.map;
                break;

              default:
                if (A[B] === void 0) {
                    console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
                    return;
                }
                A = A[B];
            }
            if (U !== void 0) {
                if (A[U] === void 0) {
                    console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, A);
                    return;
                }
                A = A[U];
            }
        }
        let C = A[E];
        if (C === void 0) {
            let U = Q.nodeName;
            console.error("THREE.PropertyBinding: Trying to update property for track: " + U + "." + E + " but it wasn't found.", A);
            return;
        }
        let K = this.Versioning.None;
        if (this.targetObject = A, A.isMaterial === !0) K = this.Versioning.NeedsUpdate; else if (A.isObject3D === !0) K = this.Versioning.MatrixWorldNeedsUpdate;
        let J = this.BindingType.Direct;
        if (I !== void 0) {
            if (E === "morphTargetInfluences") {
                if (!A.geometry) {
                    console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
                    return;
                }
                if (!A.geometry.morphAttributes) {
                    console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
                    return;
                }
                if (A.morphTargetDictionary[I] !== void 0) I = A.morphTargetDictionary[I];
            }
            J = this.BindingType.ArrayElement, this.resolvedProperty = C, this.propertyIndex = I;
        } else if (C.fromArray !== void 0 && C.toArray !== void 0) J = this.BindingType.HasFromToArray, 
        this.resolvedProperty = C; else if (Array.isArray(C)) J = this.BindingType.EntireArray, 
        this.resolvedProperty = C; else this.propertyName = E;
        this.getValue = this.GetterByBindingType[J], this.setValue = this.SetterByBindingTypeAndVersioning[J][K];
    }
    unbind() {
        this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
    }
}

function dq(A, Q, B, E) {
    let I = Tk(E);
    switch (B) {
      case 1021:
        return A * Q;

      case 1024:
        return A * Q;

      case 1025:
        return A * Q * 2;

      case 1028:
        return A * Q / I.components * I.byteLength;

      case 1029:
        return A * Q / I.components * I.byteLength;

      case 1030:
        return A * Q * 2 / I.components * I.byteLength;

      case 1031:
        return A * Q * 2 / I.components * I.byteLength;

      case 1022:
        return A * Q * 3 / I.components * I.byteLength;

      case 1023:
        return A * Q * 4 / I.components * I.byteLength;

      case 1033:
        return A * Q * 4 / I.components * I.byteLength;

      case 33776:
      case 33777:
        return Math.floor((A + 3) / 4) * Math.floor((Q + 3) / 4) * 8;

      case 33778:
      case 33779:
        return Math.floor((A + 3) / 4) * Math.floor((Q + 3) / 4) * 16;

      case 35841:
      case 35843:
        return Math.max(A, 16) * Math.max(Q, 8) / 4;

      case 35840:
      case 35842:
        return Math.max(A, 8) * Math.max(Q, 8) / 2;

      case 36196:
      case 37492:
        return Math.floor((A + 3) / 4) * Math.floor((Q + 3) / 4) * 8;

      case 37496:
        return Math.floor((A + 3) / 4) * Math.floor((Q + 3) / 4) * 16;

      case 37808:
        return Math.floor((A + 3) / 4) * Math.floor((Q + 3) / 4) * 16;

      case 37809:
        return Math.floor((A + 4) / 5) * Math.floor((Q + 3) / 4) * 16;

      case 37810:
        return Math.floor((A + 4) / 5) * Math.floor((Q + 4) / 5) * 16;

      case 37811:
        return Math.floor((A + 5) / 6) * Math.floor((Q + 4) / 5) * 16;

      case 37812:
        return Math.floor((A + 5) / 6) * Math.floor((Q + 5) / 6) * 16;

      case 37813:
        return Math.floor((A + 7) / 8) * Math.floor((Q + 4) / 5) * 16;

      case 37814:
        return Math.floor((A + 7) / 8) * Math.floor((Q + 5) / 6) * 16;

      case 37815:
        return Math.floor((A + 7) / 8) * Math.floor((Q + 7) / 8) * 16;

      case 37816:
        return Math.floor((A + 9) / 10) * Math.floor((Q + 4) / 5) * 16;

      case 37817:
        return Math.floor((A + 9) / 10) * Math.floor((Q + 5) / 6) * 16;

      case 37818:
        return Math.floor((A + 9) / 10) * Math.floor((Q + 7) / 8) * 16;

      case 37819:
        return Math.floor((A + 9) / 10) * Math.floor((Q + 9) / 10) * 16;

      case 37820:
        return Math.floor((A + 11) / 12) * Math.floor((Q + 9) / 10) * 16;

      case 37821:
        return Math.floor((A + 11) / 12) * Math.floor((Q + 11) / 12) * 16;

      case 36492:
      case 36494:
      case 36495:
        return Math.ceil(A / 4) * Math.ceil(Q / 4) * 16;

      case 36283:
      case 36284:
        return Math.ceil(A / 4) * Math.ceil(Q / 4) * 8;

      case 36285:
      case 36286:
        return Math.ceil(A / 4) * Math.ceil(Q / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${B} format.`);
}

function Tk(A) {
    switch (A) {
      case 1009:
      case 1010:
        return {
            byteLength: 1,
            components: 1
        };

      case 1012:
      case 1011:
      case 1016:
        return {
            byteLength: 2,
            components: 1
        };

      case 1017:
      case 1018:
        return {
            byteLength: 2,
            components: 4
        };

      case 1014:
      case 1013:
      case 1015:
        return {
            byteLength: 4,
            components: 1
        };

      case 35902:
        return {
            byteLength: 4,
            components: 3
        };
    }
    throw new Error(`Unknown texture type ${A}.`);
}

var i0, v1, l8, jB, kA, UH, BX, EX, IX, bQ, mK, A0, CB, n8, XB, xG, KU, ME, o, ZH, CX, QC, GI, m6, cK, lK, sK, gC, uC, d8, T1, c6, l6, p8, k4, j1, qH, BC, YH, s6, dC, $H, o6, DH, oK, ZI, w4, P4, pC, i6, yE, KX, JX, M0, UX, iK, EC, n6, _1, T4, j4, GX, ZX, HX, qX, _4, nK, WH, qB, HI, IC, RH, CC, aK, rK, YX, XH, FH, NH, OH, MH, LH, sF, mC, a6, pA, n0, LE, a0, C0, r6, bG, hG, O0, iE, zH, tK, xE, y1, N0, sB, $X, m8, t6, DX, e6, AG, QG, kH, BG, WX, EG, OQ, WJ, t8, fQ, jI, cC, RX, XX, RB, Oq, vG, Mq, TB, m4, rB, SH, o4, i4, c8, JG, qU, WG, RG, wX, b1, UG, TH, PX, FJ, SX, TX, NJ, cG, $U, Lq, qG, jH, _H, yH, zq, lG, kq, sG, wq, oG, Pq, iG, xX, QB, _I, Tq, jq, _q, yq, xq, eC, tG, HC, fq, RC, A8, qC, tF, Q8, vq, Mk, uq, Lk, Vk, zk, kk, wk, Pk, Sk, mX = "174", cX = 0, gH = 1, lX = 2, uH = 1, sX = 2, wI = 3, PI = 0, fE = 1, hB = 2, SI = 0, o1 = 1, YC = 2, dH = 3, pH = 4, oX = 5, CJ = 100, iX = 101, nX = 102, aX = 103, rX = 104, tX = 200, eX = 201, AF = 202, QF = 203, BF = 204, EF = 205, IF = 206, CF = 207, KF = 208, JF = 209, UF = 210, GF = 211, ZF = 212, HF = 213, qF = 214, XG = 0, FG = 1, NG = 2, i1 = 3, OG = 4, MG = 5, LG = 6, VG = 7, YF = 0, $F = 1, DF = 2, $C = 0, WF = 1, RF = 2, XF = 3, FF = 4, NF = 5, OF = 6, MF = 7, KJ = 301, o8 = 302, $I = 303, zG = 304, n1 = 306, DC = 1e3, kG = 1001, wG = 1002, K0 = 1003, PG = 1004, i8 = 1005, q0 = 1006, JJ = 1007, rE = 1008, L0 = 1009, LF = 1010, VF = 1011, a1 = 1012, mH = 1013, UJ = 1014, J0 = 1015, vB = 1016, cH = 1017, lH = 1018, GJ = 1020, zF = 35902, kF = 1021, wF = 1022, x0 = 1023, PF = 1024, SF = 1025, SG = 1026, r1 = 1027, oC = 1028, sH = 1029, iC = 1030, oH = 1031, iH = 1033, TG = 33776, ZJ = 33777, jG = 33778, HJ = 33779, t1 = 35840, nH = 35841, e1 = 35842, aH = 35843, AU = 36196, QU = 37492, BU = 37496, qJ = 37808, rH = 37809, tH = 37810, eH = 37811, YJ = 37812, Aq = 37813, Qq = 37814, Bq = 37815, Eq = 37816, Iq = 37817, Cq = 37818, Kq = 37819, Jq = 37820, Uq = 37821, $J = 36492, Gq = 36494, EU = 36495, TF = 36283, Zq = 36284, Hq = 36285, qq = 36286, jF = 3201, _F = 0, yF = 1, TI = "", VB = "srgb", Q0 = "srgb-linear", yG = "linear", zB = "srgb", xF = 512, fF = 513, bF = 514, Dq = 515, hF = 516, vF = 517, gF = 518, uF = 519, Wq = "300 es", dF = 2e3, QX = 1234567, V4 = 0, z4 = 0, S4 = 0, y4 = 0, h4 = 0, v4 = 0, d4 = `void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}`, p4 = `void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}`, eK = -90, AJ = 1, gq = "\\[\\]\\.:\\/";

var pq = VA(() => {
    i0 = [ "00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff" ], 
    v1 = Math.PI / 180, l8 = 180 / Math.PI;
    jB = {
        DEG2RAD: v1,
        RAD2DEG: l8,
        generateUUID: aE,
        clamp: xQ,
        euclideanModulo: Rq,
        mapLinear: J4,
        inverseLerp: U4,
        lerp: g1,
        damp: G4,
        pingpong: Z4,
        smoothstep: H4,
        smootherstep: q4,
        randInt: Y4,
        randFloat: $4,
        randFloatSpread: D4,
        seededRandom: W4,
        degToRad: R4,
        radToDeg: X4,
        isPowerOfTwo: F4,
        ceilPowerOfTwo: N4,
        floorPowerOfTwo: O4,
        setQuaternionFromProperEuler: M4,
        normalize: WB,
        denormalize: YI
    };
    kA = class kA {
        constructor(A = 0, Q = 0) {
            kA.prototype.isVector2 = !0, this.x = A, this.y = Q;
        }
        get width() {
            return this.x;
        }
        set width(A) {
            this.x = A;
        }
        get height() {
            return this.y;
        }
        set height(A) {
            this.y = A;
        }
        set(A, Q) {
            return this.x = A, this.y = Q, this;
        }
        setScalar(A) {
            return this.x = A, this.y = A, this;
        }
        setX(A) {
            return this.x = A, this;
        }
        setY(A) {
            return this.y = A, this;
        }
        setComponent(A, Q) {
            switch (A) {
              case 0:
                this.x = Q;
                break;

              case 1:
                this.y = Q;
                break;

              default:
                throw new Error("index is out of range: " + A);
            }
            return this;
        }
        getComponent(A) {
            switch (A) {
              case 0:
                return this.x;

              case 1:
                return this.y;

              default:
                throw new Error("index is out of range: " + A);
            }
        }
        clone() {
            return new this.constructor(this.x, this.y);
        }
        copy(A) {
            return this.x = A.x, this.y = A.y, this;
        }
        add(A) {
            return this.x += A.x, this.y += A.y, this;
        }
        addScalar(A) {
            return this.x += A, this.y += A, this;
        }
        addVectors(A, Q) {
            return this.x = A.x + Q.x, this.y = A.y + Q.y, this;
        }
        addScaledVector(A, Q) {
            return this.x += A.x * Q, this.y += A.y * Q, this;
        }
        sub(A) {
            return this.x -= A.x, this.y -= A.y, this;
        }
        subScalar(A) {
            return this.x -= A, this.y -= A, this;
        }
        subVectors(A, Q) {
            return this.x = A.x - Q.x, this.y = A.y - Q.y, this;
        }
        multiply(A) {
            return this.x *= A.x, this.y *= A.y, this;
        }
        multiplyScalar(A) {
            return this.x *= A, this.y *= A, this;
        }
        divide(A) {
            return this.x /= A.x, this.y /= A.y, this;
        }
        divideScalar(A) {
            return this.multiplyScalar(1 / A);
        }
        applyMatrix3(A) {
            let Q = this.x, B = this.y, E = A.elements;
            return this.x = E[0] * Q + E[3] * B + E[6], this.y = E[1] * Q + E[4] * B + E[7], 
            this;
        }
        min(A) {
            return this.x = Math.min(this.x, A.x), this.y = Math.min(this.y, A.y), this;
        }
        max(A) {
            return this.x = Math.max(this.x, A.x), this.y = Math.max(this.y, A.y), this;
        }
        clamp(A, Q) {
            return this.x = xQ(this.x, A.x, Q.x), this.y = xQ(this.y, A.y, Q.y), this;
        }
        clampScalar(A, Q) {
            return this.x = xQ(this.x, A, Q), this.y = xQ(this.y, A, Q), this;
        }
        clampLength(A, Q) {
            let B = this.length();
            return this.divideScalar(B || 1).multiplyScalar(xQ(B, A, Q));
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
        dot(A) {
            return this.x * A.x + this.y * A.y;
        }
        cross(A) {
            return this.x * A.y - this.y * A.x;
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
        angleTo(A) {
            let Q = Math.sqrt(this.lengthSq() * A.lengthSq());
            if (Q === 0) return Math.PI / 2;
            let B = this.dot(A) / Q;
            return Math.acos(xQ(B, -1, 1));
        }
        distanceTo(A) {
            return Math.sqrt(this.distanceToSquared(A));
        }
        distanceToSquared(A) {
            let Q = this.x - A.x, B = this.y - A.y;
            return Q * Q + B * B;
        }
        manhattanDistanceTo(A) {
            return Math.abs(this.x - A.x) + Math.abs(this.y - A.y);
        }
        setLength(A) {
            return this.normalize().multiplyScalar(A);
        }
        lerp(A, Q) {
            return this.x += (A.x - this.x) * Q, this.y += (A.y - this.y) * Q, this;
        }
        lerpVectors(A, Q, B) {
            return this.x = A.x + (Q.x - A.x) * B, this.y = A.y + (Q.y - A.y) * B, this;
        }
        equals(A) {
            return A.x === this.x && A.y === this.y;
        }
        fromArray(A, Q = 0) {
            return this.x = A[Q], this.y = A[Q + 1], this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this.x, A[Q + 1] = this.y, A;
        }
        fromBufferAttribute(A, Q) {
            return this.x = A.getX(Q), this.y = A.getY(Q), this;
        }
        rotateAround(A, Q) {
            let B = Math.cos(Q), E = Math.sin(Q), I = this.x - A.x, C = this.y - A.y;
            return this.x = I * B - C * E + A.x, this.y = I * E + C * B + A.y, this;
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this;
        }
        * [Symbol.iterator]() {
            yield this.x, yield this.y;
        }
    };
    UH = new _Q;
    BX = {};
    EX = (new _Q).set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), 
    IX = (new _Q).set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
    bQ = L4();
    A0 = class A0 extends WC {
        constructor(A = A0.DEFAULT_IMAGE, Q = A0.DEFAULT_MAPPING, B = 1001, E = 1001, I = 1006, C = 1008, K = 1023, J = 1009, U = A0.DEFAULT_ANISOTROPY, G = "") {
            super();
            this.isTexture = !0, Object.defineProperty(this, "id", {
                value: z4++
            }), this.uuid = aE(), this.name = "", this.source = new CU(A), this.mipmaps = [], 
            this.mapping = Q, this.channel = 0, this.wrapS = B, this.wrapT = E, this.magFilter = I, 
            this.minFilter = C, this.anisotropy = U, this.format = K, this.internalFormat = null, 
            this.type = J, this.offset = new kA(0, 0), this.repeat = new kA(1, 1), this.center = new kA(0, 0), 
            this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new _Q, this.generateMipmaps = !0, 
            this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = G, 
            this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, 
            this.isRenderTargetTexture = !1, this.pmremVersion = 0;
        }
        get image() {
            return this.source.data;
        }
        set image(A = null) {
            this.source.data = A;
        }
        updateMatrix() {
            this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
        }
        clone() {
            return (new this.constructor).copy(this);
        }
        copy(A) {
            return this.name = A.name, this.source = A.source, this.mipmaps = A.mipmaps.slice(0), 
            this.mapping = A.mapping, this.channel = A.channel, this.wrapS = A.wrapS, this.wrapT = A.wrapT, 
            this.magFilter = A.magFilter, this.minFilter = A.minFilter, this.anisotropy = A.anisotropy, 
            this.format = A.format, this.internalFormat = A.internalFormat, this.type = A.type, 
            this.offset.copy(A.offset), this.repeat.copy(A.repeat), this.center.copy(A.center), 
            this.rotation = A.rotation, this.matrixAutoUpdate = A.matrixAutoUpdate, this.matrix.copy(A.matrix), 
            this.generateMipmaps = A.generateMipmaps, this.premultiplyAlpha = A.premultiplyAlpha, 
            this.flipY = A.flipY, this.unpackAlignment = A.unpackAlignment, this.colorSpace = A.colorSpace, 
            this.renderTarget = A.renderTarget, this.isRenderTargetTexture = A.isRenderTargetTexture, 
            this.userData = JSON.parse(JSON.stringify(A.userData)), this.needsUpdate = !0, this;
        }
        toJSON(A) {
            let Q = A === void 0 || typeof A === "string";
            if (!Q && A.textures[this.uuid] !== void 0) return A.textures[this.uuid];
            let B = {
                metadata: {
                    version: 4.6,
                    type: "Texture",
                    generator: "Texture.toJSON"
                },
                uuid: this.uuid,
                name: this.name,
                image: this.source.toJSON(A).uuid,
                mapping: this.mapping,
                channel: this.channel,
                repeat: [ this.repeat.x, this.repeat.y ],
                offset: [ this.offset.x, this.offset.y ],
                center: [ this.center.x, this.center.y ],
                rotation: this.rotation,
                wrap: [ this.wrapS, this.wrapT ],
                format: this.format,
                internalFormat: this.internalFormat,
                type: this.type,
                colorSpace: this.colorSpace,
                minFilter: this.minFilter,
                magFilter: this.magFilter,
                anisotropy: this.anisotropy,
                flipY: this.flipY,
                generateMipmaps: this.generateMipmaps,
                premultiplyAlpha: this.premultiplyAlpha,
                unpackAlignment: this.unpackAlignment
            };
            if (Object.keys(this.userData).length > 0) B.userData = this.userData;
            if (!Q) A.textures[this.uuid] = B;
            return B;
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            });
        }
        transformUv(A) {
            if (this.mapping !== 300) return A;
            if (A.applyMatrix3(this.matrix), A.x < 0 || A.x > 1) switch (this.wrapS) {
              case 1e3:
                A.x = A.x - Math.floor(A.x);
                break;

              case 1001:
                A.x = A.x < 0 ? 0 : 1;
                break;

              case 1002:
                if (Math.abs(Math.floor(A.x) % 2) === 1) A.x = Math.ceil(A.x) - A.x; else A.x = A.x - Math.floor(A.x);
                break;
            }
            if (A.y < 0 || A.y > 1) switch (this.wrapT) {
              case 1e3:
                A.y = A.y - Math.floor(A.y);
                break;

              case 1001:
                A.y = A.y < 0 ? 0 : 1;
                break;

              case 1002:
                if (Math.abs(Math.floor(A.y) % 2) === 1) A.y = Math.ceil(A.y) - A.y; else A.y = A.y - Math.floor(A.y);
                break;
            }
            if (this.flipY) A.y = 1 - A.y;
            return A;
        }
        set needsUpdate(A) {
            if (A === !0) this.version++, this.source.needsUpdate = !0;
        }
        set needsPMREMUpdate(A) {
            if (A === !0) this.pmremVersion++;
        }
    };
    A0.DEFAULT_IMAGE = null;
    A0.DEFAULT_MAPPING = 300;
    A0.DEFAULT_ANISOTROPY = 1;
    CB = class CB {
        constructor(A = 0, Q = 0, B = 0, E = 1) {
            CB.prototype.isVector4 = !0, this.x = A, this.y = Q, this.z = B, this.w = E;
        }
        get width() {
            return this.z;
        }
        set width(A) {
            this.z = A;
        }
        get height() {
            return this.w;
        }
        set height(A) {
            this.w = A;
        }
        set(A, Q, B, E) {
            return this.x = A, this.y = Q, this.z = B, this.w = E, this;
        }
        setScalar(A) {
            return this.x = A, this.y = A, this.z = A, this.w = A, this;
        }
        setX(A) {
            return this.x = A, this;
        }
        setY(A) {
            return this.y = A, this;
        }
        setZ(A) {
            return this.z = A, this;
        }
        setW(A) {
            return this.w = A, this;
        }
        setComponent(A, Q) {
            switch (A) {
              case 0:
                this.x = Q;
                break;

              case 1:
                this.y = Q;
                break;

              case 2:
                this.z = Q;
                break;

              case 3:
                this.w = Q;
                break;

              default:
                throw new Error("index is out of range: " + A);
            }
            return this;
        }
        getComponent(A) {
            switch (A) {
              case 0:
                return this.x;

              case 1:
                return this.y;

              case 2:
                return this.z;

              case 3:
                return this.w;

              default:
                throw new Error("index is out of range: " + A);
            }
        }
        clone() {
            return new this.constructor(this.x, this.y, this.z, this.w);
        }
        copy(A) {
            return this.x = A.x, this.y = A.y, this.z = A.z, this.w = A.w !== void 0 ? A.w : 1, 
            this;
        }
        add(A) {
            return this.x += A.x, this.y += A.y, this.z += A.z, this.w += A.w, this;
        }
        addScalar(A) {
            return this.x += A, this.y += A, this.z += A, this.w += A, this;
        }
        addVectors(A, Q) {
            return this.x = A.x + Q.x, this.y = A.y + Q.y, this.z = A.z + Q.z, this.w = A.w + Q.w, 
            this;
        }
        addScaledVector(A, Q) {
            return this.x += A.x * Q, this.y += A.y * Q, this.z += A.z * Q, this.w += A.w * Q, 
            this;
        }
        sub(A) {
            return this.x -= A.x, this.y -= A.y, this.z -= A.z, this.w -= A.w, this;
        }
        subScalar(A) {
            return this.x -= A, this.y -= A, this.z -= A, this.w -= A, this;
        }
        subVectors(A, Q) {
            return this.x = A.x - Q.x, this.y = A.y - Q.y, this.z = A.z - Q.z, this.w = A.w - Q.w, 
            this;
        }
        multiply(A) {
            return this.x *= A.x, this.y *= A.y, this.z *= A.z, this.w *= A.w, this;
        }
        multiplyScalar(A) {
            return this.x *= A, this.y *= A, this.z *= A, this.w *= A, this;
        }
        applyMatrix4(A) {
            let Q = this.x, B = this.y, E = this.z, I = this.w, C = A.elements;
            return this.x = C[0] * Q + C[4] * B + C[8] * E + C[12] * I, this.y = C[1] * Q + C[5] * B + C[9] * E + C[13] * I, 
            this.z = C[2] * Q + C[6] * B + C[10] * E + C[14] * I, this.w = C[3] * Q + C[7] * B + C[11] * E + C[15] * I, 
            this;
        }
        divide(A) {
            return this.x /= A.x, this.y /= A.y, this.z /= A.z, this.w /= A.w, this;
        }
        divideScalar(A) {
            return this.multiplyScalar(1 / A);
        }
        setAxisAngleFromQuaternion(A) {
            this.w = 2 * Math.acos(A.w);
            let Q = Math.sqrt(1 - A.w * A.w);
            if (Q < 1e-4) this.x = 1, this.y = 0, this.z = 0; else this.x = A.x / Q, this.y = A.y / Q, 
            this.z = A.z / Q;
            return this;
        }
        setAxisAngleFromRotationMatrix(A) {
            let Q, B, E, I, J = A.elements, U = J[0], G = J[4], H = J[8], Z = J[1], q = J[5], Y = J[9], W = J[2], $ = J[6], D = J[10];
            if (Math.abs(G - Z) < .01 && Math.abs(H - W) < .01 && Math.abs(Y - $) < .01) {
                if (Math.abs(G + Z) < .1 && Math.abs(H + W) < .1 && Math.abs(Y + $) < .1 && Math.abs(U + q + D - 3) < .1) return this.set(1, 0, 0, 0), 
                this;
                Q = Math.PI;
                let N = (U + 1) / 2, X = (q + 1) / 2, F = (D + 1) / 2, P = (G + Z) / 4, L = (H + W) / 4, z = (Y + $) / 4;
                if (N > X && N > F) if (N < .01) B = 0, E = .707106781, I = .707106781; else B = Math.sqrt(N), 
                E = P / B, I = L / B; else if (X > F) if (X < .01) B = .707106781, E = 0, I = .707106781; else E = Math.sqrt(X), 
                B = P / E, I = z / E; else if (F < .01) B = .707106781, E = .707106781, I = 0; else I = Math.sqrt(F), 
                B = L / I, E = z / I;
                return this.set(B, E, I, Q), this;
            }
            let R = Math.sqrt(($ - Y) * ($ - Y) + (H - W) * (H - W) + (Z - G) * (Z - G));
            if (Math.abs(R) < .001) R = 1;
            return this.x = ($ - Y) / R, this.y = (H - W) / R, this.z = (Z - G) / R, this.w = Math.acos((U + q + D - 1) / 2), 
            this;
        }
        setFromMatrixPosition(A) {
            let Q = A.elements;
            return this.x = Q[12], this.y = Q[13], this.z = Q[14], this.w = Q[15], this;
        }
        min(A) {
            return this.x = Math.min(this.x, A.x), this.y = Math.min(this.y, A.y), this.z = Math.min(this.z, A.z), 
            this.w = Math.min(this.w, A.w), this;
        }
        max(A) {
            return this.x = Math.max(this.x, A.x), this.y = Math.max(this.y, A.y), this.z = Math.max(this.z, A.z), 
            this.w = Math.max(this.w, A.w), this;
        }
        clamp(A, Q) {
            return this.x = xQ(this.x, A.x, Q.x), this.y = xQ(this.y, A.y, Q.y), this.z = xQ(this.z, A.z, Q.z), 
            this.w = xQ(this.w, A.w, Q.w), this;
        }
        clampScalar(A, Q) {
            return this.x = xQ(this.x, A, Q), this.y = xQ(this.y, A, Q), this.z = xQ(this.z, A, Q), 
            this.w = xQ(this.w, A, Q), this;
        }
        clampLength(A, Q) {
            let B = this.length();
            return this.divideScalar(B || 1).multiplyScalar(xQ(B, A, Q));
        }
        floor() {
            return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), 
            this.w = Math.floor(this.w), this;
        }
        ceil() {
            return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), 
            this.w = Math.ceil(this.w), this;
        }
        round() {
            return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), 
            this.w = Math.round(this.w), this;
        }
        roundToZero() {
            return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), 
            this.w = Math.trunc(this.w), this;
        }
        negate() {
            return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
        }
        dot(A) {
            return this.x * A.x + this.y * A.y + this.z * A.z + this.w * A.w;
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
        setLength(A) {
            return this.normalize().multiplyScalar(A);
        }
        lerp(A, Q) {
            return this.x += (A.x - this.x) * Q, this.y += (A.y - this.y) * Q, this.z += (A.z - this.z) * Q, 
            this.w += (A.w - this.w) * Q, this;
        }
        lerpVectors(A, Q, B) {
            return this.x = A.x + (Q.x - A.x) * B, this.y = A.y + (Q.y - A.y) * B, this.z = A.z + (Q.z - A.z) * B, 
            this.w = A.w + (Q.w - A.w) * B, this;
        }
        equals(A) {
            return A.x === this.x && A.y === this.y && A.z === this.z && A.w === this.w;
        }
        fromArray(A, Q = 0) {
            return this.x = A[Q], this.y = A[Q + 1], this.z = A[Q + 2], this.w = A[Q + 3], this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this.x, A[Q + 1] = this.y, A[Q + 2] = this.z, A[Q + 3] = this.w, A;
        }
        fromBufferAttribute(A, Q) {
            return this.x = A.getX(Q), this.y = A.getY(Q), this.z = A.getZ(Q), this.w = A.getW(Q), 
            this;
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), 
            this;
        }
        * [Symbol.iterator]() {
            yield this.x, yield this.y, yield this.z, yield this.w;
        }
    };
    n8 = class n8 extends WC {
        constructor(A = 1, Q = 1, B = {}) {
            super();
            this.isRenderTarget = !0, this.width = A, this.height = Q, this.depth = 1, this.scissor = new CB(0, 0, A, Q), 
            this.scissorTest = !1, this.viewport = new CB(0, 0, A, Q);
            let E = {
                width: A,
                height: Q,
                depth: 1
            };
            B = Object.assign({
                generateMipmaps: !1,
                internalFormat: null,
                minFilter: 1006,
                depthBuffer: !0,
                stencilBuffer: !1,
                resolveDepthBuffer: !0,
                resolveStencilBuffer: !0,
                depthTexture: null,
                samples: 0,
                count: 1
            }, B);
            let I = new A0(E, B.mapping, B.wrapS, B.wrapT, B.magFilter, B.minFilter, B.format, B.type, B.anisotropy, B.colorSpace);
            I.flipY = !1, I.generateMipmaps = B.generateMipmaps, I.internalFormat = B.internalFormat, 
            this.textures = [];
            let C = B.count;
            for (let K = 0; K < C; K++) this.textures[K] = I.clone(), this.textures[K].isRenderTargetTexture = !0, 
            this.textures[K].renderTarget = this;
            this.depthBuffer = B.depthBuffer, this.stencilBuffer = B.stencilBuffer, this.resolveDepthBuffer = B.resolveDepthBuffer, 
            this.resolveStencilBuffer = B.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = B.depthTexture, 
            this.samples = B.samples;
        }
        get texture() {
            return this.textures[0];
        }
        set texture(A) {
            this.textures[0] = A;
        }
        set depthTexture(A) {
            if (this._depthTexture !== null) this._depthTexture.renderTarget = null;
            if (A !== null) A.renderTarget = this;
            this._depthTexture = A;
        }
        get depthTexture() {
            return this._depthTexture;
        }
        setSize(A, Q, B = 1) {
            if (this.width !== A || this.height !== Q || this.depth !== B) {
                this.width = A, this.height = Q, this.depth = B;
                for (let E = 0, I = this.textures.length; E < I; E++) this.textures[E].image.width = A, 
                this.textures[E].image.height = Q, this.textures[E].image.depth = B;
                this.dispose();
            }
            this.viewport.set(0, 0, A, Q), this.scissor.set(0, 0, A, Q);
        }
        clone() {
            return (new this.constructor).copy(this);
        }
        copy(A) {
            this.width = A.width, this.height = A.height, this.depth = A.depth, this.scissor.copy(A.scissor), 
            this.scissorTest = A.scissorTest, this.viewport.copy(A.viewport), this.textures.length = 0;
            for (let Q = 0, B = A.textures.length; Q < B; Q++) {
                this.textures[Q] = A.textures[Q].clone(), this.textures[Q].isRenderTargetTexture = !0, 
                this.textures[Q].renderTarget = this;
                let E = Object.assign({}, A.textures[Q].image);
                this.textures[Q].source = new CU(E);
            }
            if (this.depthBuffer = A.depthBuffer, this.stencilBuffer = A.stencilBuffer, this.resolveDepthBuffer = A.resolveDepthBuffer, 
            this.resolveStencilBuffer = A.resolveStencilBuffer, A.depthTexture !== null) this.depthTexture = A.depthTexture.clone();
            return this.samples = A.samples, this;
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            });
        }
    };
    XB = class XB extends n8 {
        constructor(A = 1, Q = 1, B = {}) {
            super(A, Q, B);
            this.isWebGLRenderTarget = !0;
        }
    };
    xG = class xG extends A0 {
        constructor(A = null, Q = 1, B = 1, E = 1) {
            super(null);
            this.isDataArrayTexture = !0, this.image = {
                data: A,
                width: Q,
                height: B,
                depth: E
            }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, 
            this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set;
        }
        addLayerUpdate(A) {
            this.layerUpdates.add(A);
        }
        clearLayerUpdates() {
            this.layerUpdates.clear();
        }
    };
    KU = class KU extends A0 {
        constructor(A = null, Q = 1, B = 1, E = 1) {
            super(null);
            this.isData3DTexture = !0, this.image = {
                data: A,
                width: Q,
                height: B,
                depth: E
            }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, 
            this.flipY = !1, this.unpackAlignment = 1;
        }
    };
    ME = class ME {
        constructor(A = 0, Q = 0, B = 0, E = 1) {
            this.isQuaternion = !0, this._x = A, this._y = Q, this._z = B, this._w = E;
        }
        static slerpFlat(A, Q, B, E, I, C, K) {
            let J = B[E + 0], U = B[E + 1], G = B[E + 2], H = B[E + 3], Z = I[C + 0], q = I[C + 1], Y = I[C + 2], W = I[C + 3];
            if (K === 0) {
                A[Q + 0] = J, A[Q + 1] = U, A[Q + 2] = G, A[Q + 3] = H;
                return;
            }
            if (K === 1) {
                A[Q + 0] = Z, A[Q + 1] = q, A[Q + 2] = Y, A[Q + 3] = W;
                return;
            }
            if (H !== W || J !== Z || U !== q || G !== Y) {
                let $ = 1 - K, D = J * Z + U * q + G * Y + H * W, R = D >= 0 ? 1 : -1, N = 1 - D * D;
                if (N > Number.EPSILON) {
                    let F = Math.sqrt(N), P = Math.atan2(F, D * R);
                    $ = Math.sin($ * P) / F, K = Math.sin(K * P) / F;
                }
                let X = K * R;
                if (J = J * $ + Z * X, U = U * $ + q * X, G = G * $ + Y * X, H = H * $ + W * X, 
                $ === 1 - K) {
                    let F = 1 / Math.sqrt(J * J + U * U + G * G + H * H);
                    J *= F, U *= F, G *= F, H *= F;
                }
            }
            A[Q] = J, A[Q + 1] = U, A[Q + 2] = G, A[Q + 3] = H;
        }
        static multiplyQuaternionsFlat(A, Q, B, E, I, C) {
            let K = B[E], J = B[E + 1], U = B[E + 2], G = B[E + 3], H = I[C], Z = I[C + 1], q = I[C + 2], Y = I[C + 3];
            return A[Q] = K * Y + G * H + J * q - U * Z, A[Q + 1] = J * Y + G * Z + U * H - K * q, 
            A[Q + 2] = U * Y + G * q + K * Z - J * H, A[Q + 3] = G * Y - K * H - J * Z - U * q, 
            A;
        }
        get x() {
            return this._x;
        }
        set x(A) {
            this._x = A, this._onChangeCallback();
        }
        get y() {
            return this._y;
        }
        set y(A) {
            this._y = A, this._onChangeCallback();
        }
        get z() {
            return this._z;
        }
        set z(A) {
            this._z = A, this._onChangeCallback();
        }
        get w() {
            return this._w;
        }
        set w(A) {
            this._w = A, this._onChangeCallback();
        }
        set(A, Q, B, E) {
            return this._x = A, this._y = Q, this._z = B, this._w = E, this._onChangeCallback(), 
            this;
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._w);
        }
        copy(A) {
            return this._x = A.x, this._y = A.y, this._z = A.z, this._w = A.w, this._onChangeCallback(), 
            this;
        }
        setFromEuler(A, Q = !0) {
            let {_x: B, _y: E, _z: I, _order: C} = A, K = Math.cos, J = Math.sin, U = K(B / 2), G = K(E / 2), H = K(I / 2), Z = J(B / 2), q = J(E / 2), Y = J(I / 2);
            switch (C) {
              case "XYZ":
                this._x = Z * G * H + U * q * Y, this._y = U * q * H - Z * G * Y, this._z = U * G * Y + Z * q * H, 
                this._w = U * G * H - Z * q * Y;
                break;

              case "YXZ":
                this._x = Z * G * H + U * q * Y, this._y = U * q * H - Z * G * Y, this._z = U * G * Y - Z * q * H, 
                this._w = U * G * H + Z * q * Y;
                break;

              case "ZXY":
                this._x = Z * G * H - U * q * Y, this._y = U * q * H + Z * G * Y, this._z = U * G * Y + Z * q * H, 
                this._w = U * G * H - Z * q * Y;
                break;

              case "ZYX":
                this._x = Z * G * H - U * q * Y, this._y = U * q * H + Z * G * Y, this._z = U * G * Y - Z * q * H, 
                this._w = U * G * H + Z * q * Y;
                break;

              case "YZX":
                this._x = Z * G * H + U * q * Y, this._y = U * q * H + Z * G * Y, this._z = U * G * Y - Z * q * H, 
                this._w = U * G * H - Z * q * Y;
                break;

              case "XZY":
                this._x = Z * G * H - U * q * Y, this._y = U * q * H - Z * G * Y, this._z = U * G * Y + Z * q * H, 
                this._w = U * G * H + Z * q * Y;
                break;

              default:
                console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + C);
            }
            if (Q === !0) this._onChangeCallback();
            return this;
        }
        setFromAxisAngle(A, Q) {
            let B = Q / 2, E = Math.sin(B);
            return this._x = A.x * E, this._y = A.y * E, this._z = A.z * E, this._w = Math.cos(B), 
            this._onChangeCallback(), this;
        }
        setFromRotationMatrix(A) {
            let Q = A.elements, B = Q[0], E = Q[4], I = Q[8], C = Q[1], K = Q[5], J = Q[9], U = Q[2], G = Q[6], H = Q[10], Z = B + K + H;
            if (Z > 0) {
                let q = .5 / Math.sqrt(Z + 1);
                this._w = .25 / q, this._x = (G - J) * q, this._y = (I - U) * q, this._z = (C - E) * q;
            } else if (B > K && B > H) {
                let q = 2 * Math.sqrt(1 + B - K - H);
                this._w = (G - J) / q, this._x = .25 * q, this._y = (E + C) / q, this._z = (I + U) / q;
            } else if (K > H) {
                let q = 2 * Math.sqrt(1 + K - B - H);
                this._w = (I - U) / q, this._x = (E + C) / q, this._y = .25 * q, this._z = (J + G) / q;
            } else {
                let q = 2 * Math.sqrt(1 + H - B - K);
                this._w = (C - E) / q, this._x = (I + U) / q, this._y = (J + G) / q, this._z = .25 * q;
            }
            return this._onChangeCallback(), this;
        }
        setFromUnitVectors(A, Q) {
            let B = A.dot(Q) + 1;
            if (B < Number.EPSILON) if (B = 0, Math.abs(A.x) > Math.abs(A.z)) this._x = -A.y, 
            this._y = A.x, this._z = 0, this._w = B; else this._x = 0, this._y = -A.z, this._z = A.y, 
            this._w = B; else this._x = A.y * Q.z - A.z * Q.y, this._y = A.z * Q.x - A.x * Q.z, 
            this._z = A.x * Q.y - A.y * Q.x, this._w = B;
            return this.normalize();
        }
        angleTo(A) {
            return 2 * Math.acos(Math.abs(xQ(this.dot(A), -1, 1)));
        }
        rotateTowards(A, Q) {
            let B = this.angleTo(A);
            if (B === 0) return this;
            let E = Math.min(1, Q / B);
            return this.slerp(A, E), this;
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
        dot(A) {
            return this._x * A._x + this._y * A._y + this._z * A._z + this._w * A._w;
        }
        lengthSq() {
            return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
        }
        length() {
            return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
        }
        normalize() {
            let A = this.length();
            if (A === 0) this._x = 0, this._y = 0, this._z = 0, this._w = 1; else A = 1 / A, 
            this._x = this._x * A, this._y = this._y * A, this._z = this._z * A, this._w = this._w * A;
            return this._onChangeCallback(), this;
        }
        multiply(A) {
            return this.multiplyQuaternions(this, A);
        }
        premultiply(A) {
            return this.multiplyQuaternions(A, this);
        }
        multiplyQuaternions(A, Q) {
            let {_x: B, _y: E, _z: I, _w: C} = A, K = Q._x, J = Q._y, U = Q._z, G = Q._w;
            return this._x = B * G + C * K + E * U - I * J, this._y = E * G + C * J + I * K - B * U, 
            this._z = I * G + C * U + B * J - E * K, this._w = C * G - B * K - E * J - I * U, 
            this._onChangeCallback(), this;
        }
        slerp(A, Q) {
            if (Q === 0) return this;
            if (Q === 1) return this.copy(A);
            let B = this._x, E = this._y, I = this._z, C = this._w, K = C * A._w + B * A._x + E * A._y + I * A._z;
            if (K < 0) this._w = -A._w, this._x = -A._x, this._y = -A._y, this._z = -A._z, K = -K; else this.copy(A);
            if (K >= 1) return this._w = C, this._x = B, this._y = E, this._z = I, this;
            let J = 1 - K * K;
            if (J <= Number.EPSILON) {
                let q = 1 - Q;
                return this._w = q * C + Q * this._w, this._x = q * B + Q * this._x, this._y = q * E + Q * this._y, 
                this._z = q * I + Q * this._z, this.normalize(), this;
            }
            let U = Math.sqrt(J), G = Math.atan2(U, K), H = Math.sin((1 - Q) * G) / U, Z = Math.sin(Q * G) / U;
            return this._w = C * H + this._w * Z, this._x = B * H + this._x * Z, this._y = E * H + this._y * Z, 
            this._z = I * H + this._z * Z, this._onChangeCallback(), this;
        }
        slerpQuaternions(A, Q, B) {
            return this.copy(A).slerp(Q, B);
        }
        random() {
            let A = 2 * Math.PI * Math.random(), Q = 2 * Math.PI * Math.random(), B = Math.random(), E = Math.sqrt(1 - B), I = Math.sqrt(B);
            return this.set(E * Math.sin(A), E * Math.cos(A), I * Math.sin(Q), I * Math.cos(Q));
        }
        equals(A) {
            return A._x === this._x && A._y === this._y && A._z === this._z && A._w === this._w;
        }
        fromArray(A, Q = 0) {
            return this._x = A[Q], this._y = A[Q + 1], this._z = A[Q + 2], this._w = A[Q + 3], 
            this._onChangeCallback(), this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this._x, A[Q + 1] = this._y, A[Q + 2] = this._z, A[Q + 3] = this._w, 
            A;
        }
        fromBufferAttribute(A, Q) {
            return this._x = A.getX(Q), this._y = A.getY(Q), this._z = A.getZ(Q), this._w = A.getW(Q), 
            this._onChangeCallback(), this;
        }
        toJSON() {
            return this.toArray();
        }
        _onChange(A) {
            return this._onChangeCallback = A, this;
        }
        _onChangeCallback() {}
        * [Symbol.iterator]() {
            yield this._x, yield this._y, yield this._z, yield this._w;
        }
    };
    o = class o {
        constructor(A = 0, Q = 0, B = 0) {
            o.prototype.isVector3 = !0, this.x = A, this.y = Q, this.z = B;
        }
        set(A, Q, B) {
            if (B === void 0) B = this.z;
            return this.x = A, this.y = Q, this.z = B, this;
        }
        setScalar(A) {
            return this.x = A, this.y = A, this.z = A, this;
        }
        setX(A) {
            return this.x = A, this;
        }
        setY(A) {
            return this.y = A, this;
        }
        setZ(A) {
            return this.z = A, this;
        }
        setComponent(A, Q) {
            switch (A) {
              case 0:
                this.x = Q;
                break;

              case 1:
                this.y = Q;
                break;

              case 2:
                this.z = Q;
                break;

              default:
                throw new Error("index is out of range: " + A);
            }
            return this;
        }
        getComponent(A) {
            switch (A) {
              case 0:
                return this.x;

              case 1:
                return this.y;

              case 2:
                return this.z;

              default:
                throw new Error("index is out of range: " + A);
            }
        }
        clone() {
            return new this.constructor(this.x, this.y, this.z);
        }
        copy(A) {
            return this.x = A.x, this.y = A.y, this.z = A.z, this;
        }
        add(A) {
            return this.x += A.x, this.y += A.y, this.z += A.z, this;
        }
        addScalar(A) {
            return this.x += A, this.y += A, this.z += A, this;
        }
        addVectors(A, Q) {
            return this.x = A.x + Q.x, this.y = A.y + Q.y, this.z = A.z + Q.z, this;
        }
        addScaledVector(A, Q) {
            return this.x += A.x * Q, this.y += A.y * Q, this.z += A.z * Q, this;
        }
        sub(A) {
            return this.x -= A.x, this.y -= A.y, this.z -= A.z, this;
        }
        subScalar(A) {
            return this.x -= A, this.y -= A, this.z -= A, this;
        }
        subVectors(A, Q) {
            return this.x = A.x - Q.x, this.y = A.y - Q.y, this.z = A.z - Q.z, this;
        }
        multiply(A) {
            return this.x *= A.x, this.y *= A.y, this.z *= A.z, this;
        }
        multiplyScalar(A) {
            return this.x *= A, this.y *= A, this.z *= A, this;
        }
        multiplyVectors(A, Q) {
            return this.x = A.x * Q.x, this.y = A.y * Q.y, this.z = A.z * Q.z, this;
        }
        applyEuler(A) {
            return this.applyQuaternion(CX.setFromEuler(A));
        }
        applyAxisAngle(A, Q) {
            return this.applyQuaternion(CX.setFromAxisAngle(A, Q));
        }
        applyMatrix3(A) {
            let Q = this.x, B = this.y, E = this.z, I = A.elements;
            return this.x = I[0] * Q + I[3] * B + I[6] * E, this.y = I[1] * Q + I[4] * B + I[7] * E, 
            this.z = I[2] * Q + I[5] * B + I[8] * E, this;
        }
        applyNormalMatrix(A) {
            return this.applyMatrix3(A).normalize();
        }
        applyMatrix4(A) {
            let Q = this.x, B = this.y, E = this.z, I = A.elements, C = 1 / (I[3] * Q + I[7] * B + I[11] * E + I[15]);
            return this.x = (I[0] * Q + I[4] * B + I[8] * E + I[12]) * C, this.y = (I[1] * Q + I[5] * B + I[9] * E + I[13]) * C, 
            this.z = (I[2] * Q + I[6] * B + I[10] * E + I[14]) * C, this;
        }
        applyQuaternion(A) {
            let Q = this.x, B = this.y, E = this.z, I = A.x, C = A.y, K = A.z, J = A.w, U = 2 * (C * E - K * B), G = 2 * (K * Q - I * E), H = 2 * (I * B - C * Q);
            return this.x = Q + J * U + C * H - K * G, this.y = B + J * G + K * U - I * H, this.z = E + J * H + I * G - C * U, 
            this;
        }
        project(A) {
            return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix);
        }
        unproject(A) {
            return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld);
        }
        transformDirection(A) {
            let Q = this.x, B = this.y, E = this.z, I = A.elements;
            return this.x = I[0] * Q + I[4] * B + I[8] * E, this.y = I[1] * Q + I[5] * B + I[9] * E, 
            this.z = I[2] * Q + I[6] * B + I[10] * E, this.normalize();
        }
        divide(A) {
            return this.x /= A.x, this.y /= A.y, this.z /= A.z, this;
        }
        divideScalar(A) {
            return this.multiplyScalar(1 / A);
        }
        min(A) {
            return this.x = Math.min(this.x, A.x), this.y = Math.min(this.y, A.y), this.z = Math.min(this.z, A.z), 
            this;
        }
        max(A) {
            return this.x = Math.max(this.x, A.x), this.y = Math.max(this.y, A.y), this.z = Math.max(this.z, A.z), 
            this;
        }
        clamp(A, Q) {
            return this.x = xQ(this.x, A.x, Q.x), this.y = xQ(this.y, A.y, Q.y), this.z = xQ(this.z, A.z, Q.z), 
            this;
        }
        clampScalar(A, Q) {
            return this.x = xQ(this.x, A, Q), this.y = xQ(this.y, A, Q), this.z = xQ(this.z, A, Q), 
            this;
        }
        clampLength(A, Q) {
            let B = this.length();
            return this.divideScalar(B || 1).multiplyScalar(xQ(B, A, Q));
        }
        floor() {
            return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), 
            this;
        }
        ceil() {
            return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), 
            this;
        }
        round() {
            return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), 
            this;
        }
        roundToZero() {
            return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), 
            this;
        }
        negate() {
            return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
        }
        dot(A) {
            return this.x * A.x + this.y * A.y + this.z * A.z;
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
        setLength(A) {
            return this.normalize().multiplyScalar(A);
        }
        lerp(A, Q) {
            return this.x += (A.x - this.x) * Q, this.y += (A.y - this.y) * Q, this.z += (A.z - this.z) * Q, 
            this;
        }
        lerpVectors(A, Q, B) {
            return this.x = A.x + (Q.x - A.x) * B, this.y = A.y + (Q.y - A.y) * B, this.z = A.z + (Q.z - A.z) * B, 
            this;
        }
        cross(A) {
            return this.crossVectors(this, A);
        }
        crossVectors(A, Q) {
            let {x: B, y: E, z: I} = A, C = Q.x, K = Q.y, J = Q.z;
            return this.x = E * J - I * K, this.y = I * C - B * J, this.z = B * K - E * C, this;
        }
        projectOnVector(A) {
            let Q = A.lengthSq();
            if (Q === 0) return this.set(0, 0, 0);
            let B = A.dot(this) / Q;
            return this.copy(A).multiplyScalar(B);
        }
        projectOnPlane(A) {
            return ZH.copy(this).projectOnVector(A), this.sub(ZH);
        }
        reflect(A) {
            return this.sub(ZH.copy(A).multiplyScalar(2 * this.dot(A)));
        }
        angleTo(A) {
            let Q = Math.sqrt(this.lengthSq() * A.lengthSq());
            if (Q === 0) return Math.PI / 2;
            let B = this.dot(A) / Q;
            return Math.acos(xQ(B, -1, 1));
        }
        distanceTo(A) {
            return Math.sqrt(this.distanceToSquared(A));
        }
        distanceToSquared(A) {
            let Q = this.x - A.x, B = this.y - A.y, E = this.z - A.z;
            return Q * Q + B * B + E * E;
        }
        manhattanDistanceTo(A) {
            return Math.abs(this.x - A.x) + Math.abs(this.y - A.y) + Math.abs(this.z - A.z);
        }
        setFromSpherical(A) {
            return this.setFromSphericalCoords(A.radius, A.phi, A.theta);
        }
        setFromSphericalCoords(A, Q, B) {
            let E = Math.sin(Q) * A;
            return this.x = E * Math.sin(B), this.y = Math.cos(Q) * A, this.z = E * Math.cos(B), 
            this;
        }
        setFromCylindrical(A) {
            return this.setFromCylindricalCoords(A.radius, A.theta, A.y);
        }
        setFromCylindricalCoords(A, Q, B) {
            return this.x = A * Math.sin(Q), this.y = B, this.z = A * Math.cos(Q), this;
        }
        setFromMatrixPosition(A) {
            let Q = A.elements;
            return this.x = Q[12], this.y = Q[13], this.z = Q[14], this;
        }
        setFromMatrixScale(A) {
            let Q = this.setFromMatrixColumn(A, 0).length(), B = this.setFromMatrixColumn(A, 1).length(), E = this.setFromMatrixColumn(A, 2).length();
            return this.x = Q, this.y = B, this.z = E, this;
        }
        setFromMatrixColumn(A, Q) {
            return this.fromArray(A.elements, Q * 4);
        }
        setFromMatrix3Column(A, Q) {
            return this.fromArray(A.elements, Q * 3);
        }
        setFromEuler(A) {
            return this.x = A._x, this.y = A._y, this.z = A._z, this;
        }
        setFromColor(A) {
            return this.x = A.r, this.y = A.g, this.z = A.b, this;
        }
        equals(A) {
            return A.x === this.x && A.y === this.y && A.z === this.z;
        }
        fromArray(A, Q = 0) {
            return this.x = A[Q], this.y = A[Q + 1], this.z = A[Q + 2], this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this.x, A[Q + 1] = this.y, A[Q + 2] = this.z, A;
        }
        fromBufferAttribute(A, Q) {
            return this.x = A.getX(Q), this.y = A.getY(Q), this.z = A.getZ(Q), this;
        }
        random() {
            return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
        }
        randomDirection() {
            let A = Math.random() * Math.PI * 2, Q = Math.random() * 2 - 1, B = Math.sqrt(1 - Q * Q);
            return this.x = B * Math.cos(A), this.y = Q, this.z = B * Math.sin(A), this;
        }
        * [Symbol.iterator]() {
            yield this.x, yield this.y, yield this.z;
        }
    };
    ZH = new o, CX = new ME;
    QC = [ new o, new o, new o, new o, new o, new o, new o, new o ], GI = new o, m6 = new V0, 
    cK = new o, lK = new o, sK = new o, gC = new o, uC = new o, d8 = new o, T1 = new o, 
    c6 = new o, l6 = new o, p8 = new o;
    k4 = new V0, j1 = new o, qH = new o;
    BC = new o, YH = new o, s6 = new o, dC = new o, $H = new o, o6 = new o, DH = new o;
    oK = new o, ZI = new SQ, w4 = new o(0, 0, 0), P4 = new o(1, 1, 1), pC = new o, i6 = new o, 
    yE = new o, KX = new SQ, JX = new ME;
    M0 = class M0 {
        constructor(A = 0, Q = 0, B = 0, E = M0.DEFAULT_ORDER) {
            this.isEuler = !0, this._x = A, this._y = Q, this._z = B, this._order = E;
        }
        get x() {
            return this._x;
        }
        set x(A) {
            this._x = A, this._onChangeCallback();
        }
        get y() {
            return this._y;
        }
        set y(A) {
            this._y = A, this._onChangeCallback();
        }
        get z() {
            return this._z;
        }
        set z(A) {
            this._z = A, this._onChangeCallback();
        }
        get order() {
            return this._order;
        }
        set order(A) {
            this._order = A, this._onChangeCallback();
        }
        set(A, Q, B, E = this._order) {
            return this._x = A, this._y = Q, this._z = B, this._order = E, this._onChangeCallback(), 
            this;
        }
        clone() {
            return new this.constructor(this._x, this._y, this._z, this._order);
        }
        copy(A) {
            return this._x = A._x, this._y = A._y, this._z = A._z, this._order = A._order, this._onChangeCallback(), 
            this;
        }
        setFromRotationMatrix(A, Q = this._order, B = !0) {
            let E = A.elements, I = E[0], C = E[4], K = E[8], J = E[1], U = E[5], G = E[9], H = E[2], Z = E[6], q = E[10];
            switch (Q) {
              case "XYZ":
                if (this._y = Math.asin(xQ(K, -1, 1)), Math.abs(K) < .9999999) this._x = Math.atan2(-G, q), 
                this._z = Math.atan2(-C, I); else this._x = Math.atan2(Z, U), this._z = 0;
                break;

              case "YXZ":
                if (this._x = Math.asin(-xQ(G, -1, 1)), Math.abs(G) < .9999999) this._y = Math.atan2(K, q), 
                this._z = Math.atan2(J, U); else this._y = Math.atan2(-H, I), this._z = 0;
                break;

              case "ZXY":
                if (this._x = Math.asin(xQ(Z, -1, 1)), Math.abs(Z) < .9999999) this._y = Math.atan2(-H, q), 
                this._z = Math.atan2(-C, U); else this._y = 0, this._z = Math.atan2(J, I);
                break;

              case "ZYX":
                if (this._y = Math.asin(-xQ(H, -1, 1)), Math.abs(H) < .9999999) this._x = Math.atan2(Z, q), 
                this._z = Math.atan2(J, I); else this._x = 0, this._z = Math.atan2(-C, U);
                break;

              case "YZX":
                if (this._z = Math.asin(xQ(J, -1, 1)), Math.abs(J) < .9999999) this._x = Math.atan2(-G, U), 
                this._y = Math.atan2(-H, I); else this._x = 0, this._y = Math.atan2(K, q);
                break;

              case "XZY":
                if (this._z = Math.asin(-xQ(C, -1, 1)), Math.abs(C) < .9999999) this._x = Math.atan2(Z, U), 
                this._y = Math.atan2(K, I); else this._x = Math.atan2(-G, q), this._y = 0;
                break;

              default:
                console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + Q);
            }
            if (this._order = Q, B === !0) this._onChangeCallback();
            return this;
        }
        setFromQuaternion(A, Q, B) {
            return KX.makeRotationFromQuaternion(A), this.setFromRotationMatrix(KX, Q, B);
        }
        setFromVector3(A, Q = this._order) {
            return this.set(A.x, A.y, A.z, Q);
        }
        reorder(A) {
            return JX.setFromEuler(this), this.setFromQuaternion(JX, A);
        }
        equals(A) {
            return A._x === this._x && A._y === this._y && A._z === this._z && A._order === this._order;
        }
        fromArray(A) {
            if (this._x = A[0], this._y = A[1], this._z = A[2], A[3] !== void 0) this._order = A[3];
            return this._onChangeCallback(), this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this._x, A[Q + 1] = this._y, A[Q + 2] = this._z, A[Q + 3] = this._order, 
            A;
        }
        _onChange(A) {
            return this._onChangeCallback = A, this;
        }
        _onChangeCallback() {}
        * [Symbol.iterator]() {
            yield this._x, yield this._y, yield this._z, yield this._order;
        }
    };
    M0.DEFAULT_ORDER = "XYZ";
    UX = new o, iK = new ME, EC = new SQ, n6 = new o, _1 = new o, T4 = new o, j4 = new ME, 
    GX = new o(1, 0, 0), ZX = new o(0, 1, 0), HX = new o(0, 0, 1), qX = {
        type: "added"
    }, _4 = {
        type: "removed"
    }, nK = {
        type: "childadded",
        child: null
    }, WH = {
        type: "childremoved",
        child: null
    };
    qB = class qB extends WC {
        constructor() {
            super();
            this.isObject3D = !0, Object.defineProperty(this, "id", {
                value: S4++
            }), this.uuid = aE(), this.name = "", this.type = "Object3D", this.parent = null, 
            this.children = [], this.up = qB.DEFAULT_UP.clone();
            let A = new o, Q = new M0, B = new ME, E = new o(1, 1, 1);
            function I() {
                B.setFromEuler(Q, !1);
            }
            function C() {
                Q.setFromQuaternion(B, void 0, !1);
            }
            Q._onChange(I), B._onChange(C), Object.defineProperties(this, {
                position: {
                    configurable: !0,
                    enumerable: !0,
                    value: A
                },
                rotation: {
                    configurable: !0,
                    enumerable: !0,
                    value: Q
                },
                quaternion: {
                    configurable: !0,
                    enumerable: !0,
                    value: B
                },
                scale: {
                    configurable: !0,
                    enumerable: !0,
                    value: E
                },
                modelViewMatrix: {
                    value: new SQ
                },
                normalMatrix: {
                    value: new _Q
                }
            }), this.matrix = new SQ, this.matrixWorld = new SQ, this.matrixAutoUpdate = qB.DEFAULT_MATRIX_AUTO_UPDATE, 
            this.matrixWorldAutoUpdate = qB.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, 
            this.layers = new fG, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, 
            this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
        }
        onBeforeShadow() {}
        onAfterShadow() {}
        onBeforeRender() {}
        onAfterRender() {}
        applyMatrix4(A) {
            if (this.matrixAutoUpdate) this.updateMatrix();
            this.matrix.premultiply(A), this.matrix.decompose(this.position, this.quaternion, this.scale);
        }
        applyQuaternion(A) {
            return this.quaternion.premultiply(A), this;
        }
        setRotationFromAxisAngle(A, Q) {
            this.quaternion.setFromAxisAngle(A, Q);
        }
        setRotationFromEuler(A) {
            this.quaternion.setFromEuler(A, !0);
        }
        setRotationFromMatrix(A) {
            this.quaternion.setFromRotationMatrix(A);
        }
        setRotationFromQuaternion(A) {
            this.quaternion.copy(A);
        }
        rotateOnAxis(A, Q) {
            return iK.setFromAxisAngle(A, Q), this.quaternion.multiply(iK), this;
        }
        rotateOnWorldAxis(A, Q) {
            return iK.setFromAxisAngle(A, Q), this.quaternion.premultiply(iK), this;
        }
        rotateX(A) {
            return this.rotateOnAxis(GX, A);
        }
        rotateY(A) {
            return this.rotateOnAxis(ZX, A);
        }
        rotateZ(A) {
            return this.rotateOnAxis(HX, A);
        }
        translateOnAxis(A, Q) {
            return UX.copy(A).applyQuaternion(this.quaternion), this.position.add(UX.multiplyScalar(Q)), 
            this;
        }
        translateX(A) {
            return this.translateOnAxis(GX, A);
        }
        translateY(A) {
            return this.translateOnAxis(ZX, A);
        }
        translateZ(A) {
            return this.translateOnAxis(HX, A);
        }
        localToWorld(A) {
            return this.updateWorldMatrix(!0, !1), A.applyMatrix4(this.matrixWorld);
        }
        worldToLocal(A) {
            return this.updateWorldMatrix(!0, !1), A.applyMatrix4(EC.copy(this.matrixWorld).invert());
        }
        lookAt(A, Q, B) {
            if (A.isVector3) n6.copy(A); else n6.set(A, Q, B);
            let E = this.parent;
            if (this.updateWorldMatrix(!0, !1), _1.setFromMatrixPosition(this.matrixWorld), 
            this.isCamera || this.isLight) EC.lookAt(_1, n6, this.up); else EC.lookAt(n6, _1, this.up);
            if (this.quaternion.setFromRotationMatrix(EC), E) EC.extractRotation(E.matrixWorld), 
            iK.setFromRotationMatrix(EC), this.quaternion.premultiply(iK.invert());
        }
        add(A) {
            if (arguments.length > 1) {
                for (let Q = 0; Q < arguments.length; Q++) this.add(arguments[Q]);
                return this;
            }
            if (A === this) return console.error("THREE.Object3D.add: object can't be added as a child of itself.", A), 
            this;
            if (A && A.isObject3D) A.removeFromParent(), A.parent = this, this.children.push(A), 
            A.dispatchEvent(qX), nK.child = A, this.dispatchEvent(nK), nK.child = null; else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", A);
            return this;
        }
        remove(A) {
            if (arguments.length > 1) {
                for (let B = 0; B < arguments.length; B++) this.remove(arguments[B]);
                return this;
            }
            let Q = this.children.indexOf(A);
            if (Q !== -1) A.parent = null, this.children.splice(Q, 1), A.dispatchEvent(_4), 
            WH.child = A, this.dispatchEvent(WH), WH.child = null;
            return this;
        }
        removeFromParent() {
            let A = this.parent;
            if (A !== null) A.remove(this);
            return this;
        }
        clear() {
            return this.remove(...this.children);
        }
        attach(A) {
            if (this.updateWorldMatrix(!0, !1), EC.copy(this.matrixWorld).invert(), A.parent !== null) A.parent.updateWorldMatrix(!0, !1), 
            EC.multiply(A.parent.matrixWorld);
            return A.applyMatrix4(EC), A.removeFromParent(), A.parent = this, this.children.push(A), 
            A.updateWorldMatrix(!1, !0), A.dispatchEvent(qX), nK.child = A, this.dispatchEvent(nK), 
            nK.child = null, this;
        }
        getObjectById(A) {
            return this.getObjectByProperty("id", A);
        }
        getObjectByName(A) {
            return this.getObjectByProperty("name", A);
        }
        getObjectByProperty(A, Q) {
            if (this[A] === Q) return this;
            for (let B = 0, E = this.children.length; B < E; B++) {
                let C = this.children[B].getObjectByProperty(A, Q);
                if (C !== void 0) return C;
            }
            return;
        }
        getObjectsByProperty(A, Q, B = []) {
            if (this[A] === Q) B.push(this);
            let E = this.children;
            for (let I = 0, C = E.length; I < C; I++) E[I].getObjectsByProperty(A, Q, B);
            return B;
        }
        getWorldPosition(A) {
            return this.updateWorldMatrix(!0, !1), A.setFromMatrixPosition(this.matrixWorld);
        }
        getWorldQuaternion(A) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_1, A, T4), A;
        }
        getWorldScale(A) {
            return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_1, j4, A), A;
        }
        getWorldDirection(A) {
            this.updateWorldMatrix(!0, !1);
            let Q = this.matrixWorld.elements;
            return A.set(Q[8], Q[9], Q[10]).normalize();
        }
        raycast() {}
        traverse(A) {
            A(this);
            let Q = this.children;
            for (let B = 0, E = Q.length; B < E; B++) Q[B].traverse(A);
        }
        traverseVisible(A) {
            if (this.visible === !1) return;
            A(this);
            let Q = this.children;
            for (let B = 0, E = Q.length; B < E; B++) Q[B].traverseVisible(A);
        }
        traverseAncestors(A) {
            let Q = this.parent;
            if (Q !== null) A(Q), Q.traverseAncestors(A);
        }
        updateMatrix() {
            this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
        }
        updateMatrixWorld(A) {
            if (this.matrixAutoUpdate) this.updateMatrix();
            if (this.matrixWorldNeedsUpdate || A) {
                if (this.matrixWorldAutoUpdate === !0) if (this.parent === null) this.matrixWorld.copy(this.matrix); else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
                this.matrixWorldNeedsUpdate = !1, A = !0;
            }
            let Q = this.children;
            for (let B = 0, E = Q.length; B < E; B++) Q[B].updateMatrixWorld(A);
        }
        updateWorldMatrix(A, Q) {
            let B = this.parent;
            if (A === !0 && B !== null) B.updateWorldMatrix(!0, !1);
            if (this.matrixAutoUpdate) this.updateMatrix();
            if (this.matrixWorldAutoUpdate === !0) if (this.parent === null) this.matrixWorld.copy(this.matrix); else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
            if (Q === !0) {
                let E = this.children;
                for (let I = 0, C = E.length; I < C; I++) E[I].updateWorldMatrix(!1, !0);
            }
        }
        toJSON(A) {
            let Q = A === void 0 || typeof A === "string", B = {};
            if (Q) A = {
                geometries: {},
                materials: {},
                textures: {},
                images: {},
                shapes: {},
                skeletons: {},
                animations: {},
                nodes: {}
            }, B.metadata = {
                version: 4.6,
                type: "Object",
                generator: "Object3D.toJSON"
            };
            let E = {};
            if (E.uuid = this.uuid, E.type = this.type, this.name !== "") E.name = this.name;
            if (this.castShadow === !0) E.castShadow = !0;
            if (this.receiveShadow === !0) E.receiveShadow = !0;
            if (this.visible === !1) E.visible = !1;
            if (this.frustumCulled === !1) E.frustumCulled = !1;
            if (this.renderOrder !== 0) E.renderOrder = this.renderOrder;
            if (Object.keys(this.userData).length > 0) E.userData = this.userData;
            if (E.layers = this.layers.mask, E.matrix = this.matrix.toArray(), E.up = this.up.toArray(), 
            this.matrixAutoUpdate === !1) E.matrixAutoUpdate = !1;
            if (this.isInstancedMesh) if (E.type = "InstancedMesh", E.count = this.count, E.instanceMatrix = this.instanceMatrix.toJSON(), 
            this.instanceColor !== null) E.instanceColor = this.instanceColor.toJSON();
            if (this.isBatchedMesh) {
                if (E.type = "BatchedMesh", E.perObjectFrustumCulled = this.perObjectFrustumCulled, 
                E.sortObjects = this.sortObjects, E.drawRanges = this._drawRanges, E.reservedRanges = this._reservedRanges, 
                E.visibility = this._visibility, E.active = this._active, E.bounds = this._bounds.map(K => ({
                    boxInitialized: K.boxInitialized,
                    boxMin: K.box.min.toArray(),
                    boxMax: K.box.max.toArray(),
                    sphereInitialized: K.sphereInitialized,
                    sphereRadius: K.sphere.radius,
                    sphereCenter: K.sphere.center.toArray()
                })), E.maxInstanceCount = this._maxInstanceCount, E.maxVertexCount = this._maxVertexCount, 
                E.maxIndexCount = this._maxIndexCount, E.geometryInitialized = this._geometryInitialized, 
                E.geometryCount = this._geometryCount, E.matricesTexture = this._matricesTexture.toJSON(A), 
                this._colorsTexture !== null) E.colorsTexture = this._colorsTexture.toJSON(A);
                if (this.boundingSphere !== null) E.boundingSphere = {
                    center: E.boundingSphere.center.toArray(),
                    radius: E.boundingSphere.radius
                };
                if (this.boundingBox !== null) E.boundingBox = {
                    min: E.boundingBox.min.toArray(),
                    max: E.boundingBox.max.toArray()
                };
            }
            function I(K, J) {
                if (K[J.uuid] === void 0) K[J.uuid] = J.toJSON(A);
                return J.uuid;
            }
            if (this.isScene) {
                if (this.background) if (this.background.isColor) E.background = this.background.toJSON(); else if (this.background.isTexture) E.background = this.background.toJSON(A).uuid;
                if (this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0) E.environment = this.environment.toJSON(A).uuid;
            } else if (this.isMesh || this.isLine || this.isPoints) {
                E.geometry = I(A.geometries, this.geometry);
                let K = this.geometry.parameters;
                if (K !== void 0 && K.shapes !== void 0) {
                    let J = K.shapes;
                    if (Array.isArray(J)) for (let U = 0, G = J.length; U < G; U++) {
                        let H = J[U];
                        I(A.shapes, H);
                    } else I(A.shapes, J);
                }
            }
            if (this.isSkinnedMesh) if (E.bindMode = this.bindMode, E.bindMatrix = this.bindMatrix.toArray(), 
            this.skeleton !== void 0) I(A.skeletons, this.skeleton), E.skeleton = this.skeleton.uuid;
            if (this.material !== void 0) if (Array.isArray(this.material)) {
                let K = [];
                for (let J = 0, U = this.material.length; J < U; J++) K.push(I(A.materials, this.material[J]));
                E.material = K;
            } else E.material = I(A.materials, this.material);
            if (this.children.length > 0) {
                E.children = [];
                for (let K = 0; K < this.children.length; K++) E.children.push(this.children[K].toJSON(A).object);
            }
            if (this.animations.length > 0) {
                E.animations = [];
                for (let K = 0; K < this.animations.length; K++) {
                    let J = this.animations[K];
                    E.animations.push(I(A.animations, J));
                }
            }
            if (Q) {
                let K = C(A.geometries), J = C(A.materials), U = C(A.textures), G = C(A.images), H = C(A.shapes), Z = C(A.skeletons), q = C(A.animations), Y = C(A.nodes);
                if (K.length > 0) B.geometries = K;
                if (J.length > 0) B.materials = J;
                if (U.length > 0) B.textures = U;
                if (G.length > 0) B.images = G;
                if (H.length > 0) B.shapes = H;
                if (Z.length > 0) B.skeletons = Z;
                if (q.length > 0) B.animations = q;
                if (Y.length > 0) B.nodes = Y;
            }
            return B.object = E, B;
            function C(K) {
                let J = [];
                for (let U in K) {
                    let G = K[U];
                    delete G.metadata, J.push(G);
                }
                return J;
            }
        }
        clone(A) {
            return (new this.constructor).copy(this, A);
        }
        copy(A, Q = !0) {
            if (this.name = A.name, this.up.copy(A.up), this.position.copy(A.position), this.rotation.order = A.rotation.order, 
            this.quaternion.copy(A.quaternion), this.scale.copy(A.scale), this.matrix.copy(A.matrix), 
            this.matrixWorld.copy(A.matrixWorld), this.matrixAutoUpdate = A.matrixAutoUpdate, 
            this.matrixWorldAutoUpdate = A.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = A.matrixWorldNeedsUpdate, 
            this.layers.mask = A.layers.mask, this.visible = A.visible, this.castShadow = A.castShadow, 
            this.receiveShadow = A.receiveShadow, this.frustumCulled = A.frustumCulled, this.renderOrder = A.renderOrder, 
            this.animations = A.animations.slice(), this.userData = JSON.parse(JSON.stringify(A.userData)), 
            Q === !0) for (let B = 0; B < A.children.length; B++) {
                let E = A.children[B];
                this.add(E.clone());
            }
            return this;
        }
    };
    qB.DEFAULT_UP = new o(0, 1, 0);
    qB.DEFAULT_MATRIX_AUTO_UPDATE = !0;
    qB.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
    HI = new o, IC = new o, RH = new o, CC = new o, aK = new o, rK = new o, YX = new o, 
    XH = new o, FH = new o, NH = new o, OH = new CB, MH = new CB, LH = new CB;
    sF = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
    }, mC = {
        h: 0,
        s: 0,
        l: 0
    }, a6 = {
        h: 0,
        s: 0,
        l: 0
    };
    pA = class pA {
        constructor(A, Q, B) {
            return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(A, Q, B);
        }
        set(A, Q, B) {
            if (Q === void 0 && B === void 0) {
                let E = A;
                if (E && E.isColor) this.copy(E); else if (typeof E === "number") this.setHex(E); else if (typeof E === "string") this.setStyle(E);
            } else this.setRGB(A, Q, B);
            return this;
        }
        setScalar(A) {
            return this.r = A, this.g = A, this.b = A, this;
        }
        setHex(A, Q = "srgb") {
            return A = Math.floor(A), this.r = (A >> 16 & 255) / 255, this.g = (A >> 8 & 255) / 255, 
            this.b = (A & 255) / 255, bQ.toWorkingColorSpace(this, Q), this;
        }
        setRGB(A, Q, B, E = bQ.workingColorSpace) {
            return this.r = A, this.g = Q, this.b = B, bQ.toWorkingColorSpace(this, E), this;
        }
        setHSL(A, Q, B, E = bQ.workingColorSpace) {
            if (A = Rq(A, 1), Q = xQ(Q, 0, 1), B = xQ(B, 0, 1), Q === 0) this.r = this.g = this.b = B; else {
                let I = B <= .5 ? B * (1 + Q) : B + Q - B * Q, C = 2 * B - I;
                this.r = VH(C, I, A + .3333333333333333), this.g = VH(C, I, A), this.b = VH(C, I, A - .3333333333333333);
            }
            return bQ.toWorkingColorSpace(this, E), this;
        }
        setStyle(A, Q = "srgb") {
            function B(I) {
                if (I === void 0) return;
                if (parseFloat(I) < 1) console.warn("THREE.Color: Alpha component of " + A + " will be ignored.");
            }
            let E;
            if (E = /^(\w+)\(([^\)]*)\)/.exec(A)) {
                let I, C = E[1], K = E[2];
                switch (C) {
                  case "rgb":
                  case "rgba":
                    if (I = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K)) return B(I[4]), 
                    this.setRGB(Math.min(255, parseInt(I[1], 10)) / 255, Math.min(255, parseInt(I[2], 10)) / 255, Math.min(255, parseInt(I[3], 10)) / 255, Q);
                    if (I = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K)) return B(I[4]), 
                    this.setRGB(Math.min(100, parseInt(I[1], 10)) / 100, Math.min(100, parseInt(I[2], 10)) / 100, Math.min(100, parseInt(I[3], 10)) / 100, Q);
                    break;

                  case "hsl":
                  case "hsla":
                    if (I = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K)) return B(I[4]), 
                    this.setHSL(parseFloat(I[1]) / 360, parseFloat(I[2]) / 100, parseFloat(I[3]) / 100, Q);
                    break;

                  default:
                    console.warn("THREE.Color: Unknown color model " + A);
                }
            } else if (E = /^\#([A-Fa-f\d]+)$/.exec(A)) {
                let I = E[1], C = I.length;
                if (C === 3) return this.setRGB(parseInt(I.charAt(0), 16) / 15, parseInt(I.charAt(1), 16) / 15, parseInt(I.charAt(2), 16) / 15, Q); else if (C === 6) return this.setHex(parseInt(I, 16), Q); else console.warn("THREE.Color: Invalid hex color " + A);
            } else if (A && A.length > 0) return this.setColorName(A, Q);
            return this;
        }
        setColorName(A, Q = "srgb") {
            let B = sF[A.toLowerCase()];
            if (B !== void 0) this.setHex(B, Q); else console.warn("THREE.Color: Unknown color " + A);
            return this;
        }
        clone() {
            return new this.constructor(this.r, this.g, this.b);
        }
        copy(A) {
            return this.r = A.r, this.g = A.g, this.b = A.b, this;
        }
        copySRGBToLinear(A) {
            return this.r = GC(A.r), this.g = GC(A.g), this.b = GC(A.b), this;
        }
        copyLinearToSRGB(A) {
            return this.r = EJ(A.r), this.g = EJ(A.g), this.b = EJ(A.b), this;
        }
        convertSRGBToLinear() {
            return this.copySRGBToLinear(this), this;
        }
        convertLinearToSRGB() {
            return this.copyLinearToSRGB(this), this;
        }
        getHex(A = "srgb") {
            return bQ.fromWorkingColorSpace(n0.copy(this), A), Math.round(xQ(n0.r * 255, 0, 255)) * 65536 + Math.round(xQ(n0.g * 255, 0, 255)) * 256 + Math.round(xQ(n0.b * 255, 0, 255));
        }
        getHexString(A = "srgb") {
            return ("000000" + this.getHex(A).toString(16)).slice(-6);
        }
        getHSL(A, Q = bQ.workingColorSpace) {
            bQ.fromWorkingColorSpace(n0.copy(this), Q);
            let J, U, {r: B, g: E, b: I} = n0, C = Math.max(B, E, I), K = Math.min(B, E, I), G = (K + C) / 2;
            if (K === C) J = 0, U = 0; else {
                let H = C - K;
                switch (U = G <= .5 ? H / (C + K) : H / (2 - C - K), C) {
                  case B:
                    J = (E - I) / H + (E < I ? 6 : 0);
                    break;

                  case E:
                    J = (I - B) / H + 2;
                    break;

                  case I:
                    J = (B - E) / H + 4;
                    break;
                }
                J /= 6;
            }
            return A.h = J, A.s = U, A.l = G, A;
        }
        getRGB(A, Q = bQ.workingColorSpace) {
            return bQ.fromWorkingColorSpace(n0.copy(this), Q), A.r = n0.r, A.g = n0.g, A.b = n0.b, 
            A;
        }
        getStyle(A = "srgb") {
            bQ.fromWorkingColorSpace(n0.copy(this), A);
            let {r: Q, g: B, b: E} = n0;
            if (A !== "srgb") return `color(${A} ${Q.toFixed(3)} ${B.toFixed(3)} ${E.toFixed(3)})`;
            return `rgb(${Math.round(Q * 255)},${Math.round(B * 255)},${Math.round(E * 255)})`;
        }
        offsetHSL(A, Q, B) {
            return this.getHSL(mC), this.setHSL(mC.h + A, mC.s + Q, mC.l + B);
        }
        add(A) {
            return this.r += A.r, this.g += A.g, this.b += A.b, this;
        }
        addColors(A, Q) {
            return this.r = A.r + Q.r, this.g = A.g + Q.g, this.b = A.b + Q.b, this;
        }
        addScalar(A) {
            return this.r += A, this.g += A, this.b += A, this;
        }
        sub(A) {
            return this.r = Math.max(0, this.r - A.r), this.g = Math.max(0, this.g - A.g), this.b = Math.max(0, this.b - A.b), 
            this;
        }
        multiply(A) {
            return this.r *= A.r, this.g *= A.g, this.b *= A.b, this;
        }
        multiplyScalar(A) {
            return this.r *= A, this.g *= A, this.b *= A, this;
        }
        lerp(A, Q) {
            return this.r += (A.r - this.r) * Q, this.g += (A.g - this.g) * Q, this.b += (A.b - this.b) * Q, 
            this;
        }
        lerpColors(A, Q, B) {
            return this.r = A.r + (Q.r - A.r) * B, this.g = A.g + (Q.g - A.g) * B, this.b = A.b + (Q.b - A.b) * B, 
            this;
        }
        lerpHSL(A, Q) {
            this.getHSL(mC), A.getHSL(a6);
            let B = g1(mC.h, a6.h, Q), E = g1(mC.s, a6.s, Q), I = g1(mC.l, a6.l, Q);
            return this.setHSL(B, E, I), this;
        }
        setFromVector3(A) {
            return this.r = A.x, this.g = A.y, this.b = A.z, this;
        }
        applyMatrix3(A) {
            let Q = this.r, B = this.g, E = this.b, I = A.elements;
            return this.r = I[0] * Q + I[3] * B + I[6] * E, this.g = I[1] * Q + I[4] * B + I[7] * E, 
            this.b = I[2] * Q + I[5] * B + I[8] * E, this;
        }
        equals(A) {
            return A.r === this.r && A.g === this.g && A.b === this.b;
        }
        fromArray(A, Q = 0) {
            return this.r = A[Q], this.g = A[Q + 1], this.b = A[Q + 2], this;
        }
        toArray(A = [], Q = 0) {
            return A[Q] = this.r, A[Q + 1] = this.g, A[Q + 2] = this.b, A;
        }
        fromBufferAttribute(A, Q) {
            return this.r = A.getX(Q), this.g = A.getY(Q), this.b = A.getZ(Q), this;
        }
        toJSON() {
            return this.getHex();
        }
        * [Symbol.iterator]() {
            yield this.r, yield this.g, yield this.b;
        }
    };
    n0 = new pA;
    pA.NAMES = sF;
    LE = class LE extends WC {
        constructor() {
            super();
            this.isMaterial = !0, Object.defineProperty(this, "id", {
                value: y4++
            }), this.uuid = aE(), this.name = "", this.type = "Material", this.blending = 1, 
            this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, 
            this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, 
            this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, 
            this.blendColor = new pA(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, 
            this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, 
            this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, 
            this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, 
            this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, 
            this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, 
            this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, 
            this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
        }
        get alphaTest() {
            return this._alphaTest;
        }
        set alphaTest(A) {
            if (this._alphaTest > 0 !== A > 0) this.version++;
            this._alphaTest = A;
        }
        onBeforeRender() {}
        onBeforeCompile() {}
        customProgramCacheKey() {
            return this.onBeforeCompile.toString();
        }
        setValues(A) {
            if (A === void 0) return;
            for (let Q in A) {
                let B = A[Q];
                if (B === void 0) {
                    console.warn(`THREE.Material: parameter '${Q}' has value of undefined.`);
                    continue;
                }
                let E = this[Q];
                if (E === void 0) {
                    console.warn(`THREE.Material: '${Q}' is not a property of THREE.${this.type}.`);
                    continue;
                }
                if (E && E.isColor) E.set(B); else if (E && E.isVector3 && B && B.isVector3) E.copy(B); else this[Q] = B;
            }
        }
        toJSON(A) {
            let Q = A === void 0 || typeof A === "string";
            if (Q) A = {
                textures: {},
                images: {}
            };
            let B = {
                metadata: {
                    version: 4.6,
                    type: "Material",
                    generator: "Material.toJSON"
                }
            };
            if (B.uuid = this.uuid, B.type = this.type, this.name !== "") B.name = this.name;
            if (this.color && this.color.isColor) B.color = this.color.getHex();
            if (this.roughness !== void 0) B.roughness = this.roughness;
            if (this.metalness !== void 0) B.metalness = this.metalness;
            if (this.sheen !== void 0) B.sheen = this.sheen;
            if (this.sheenColor && this.sheenColor.isColor) B.sheenColor = this.sheenColor.getHex();
            if (this.sheenRoughness !== void 0) B.sheenRoughness = this.sheenRoughness;
            if (this.emissive && this.emissive.isColor) B.emissive = this.emissive.getHex();
            if (this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1) B.emissiveIntensity = this.emissiveIntensity;
            if (this.specular && this.specular.isColor) B.specular = this.specular.getHex();
            if (this.specularIntensity !== void 0) B.specularIntensity = this.specularIntensity;
            if (this.specularColor && this.specularColor.isColor) B.specularColor = this.specularColor.getHex();
            if (this.shininess !== void 0) B.shininess = this.shininess;
            if (this.clearcoat !== void 0) B.clearcoat = this.clearcoat;
            if (this.clearcoatRoughness !== void 0) B.clearcoatRoughness = this.clearcoatRoughness;
            if (this.clearcoatMap && this.clearcoatMap.isTexture) B.clearcoatMap = this.clearcoatMap.toJSON(A).uuid;
            if (this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture) B.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(A).uuid;
            if (this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture) B.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(A).uuid, 
            B.clearcoatNormalScale = this.clearcoatNormalScale.toArray();
            if (this.dispersion !== void 0) B.dispersion = this.dispersion;
            if (this.iridescence !== void 0) B.iridescence = this.iridescence;
            if (this.iridescenceIOR !== void 0) B.iridescenceIOR = this.iridescenceIOR;
            if (this.iridescenceThicknessRange !== void 0) B.iridescenceThicknessRange = this.iridescenceThicknessRange;
            if (this.iridescenceMap && this.iridescenceMap.isTexture) B.iridescenceMap = this.iridescenceMap.toJSON(A).uuid;
            if (this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture) B.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(A).uuid;
            if (this.anisotropy !== void 0) B.anisotropy = this.anisotropy;
            if (this.anisotropyRotation !== void 0) B.anisotropyRotation = this.anisotropyRotation;
            if (this.anisotropyMap && this.anisotropyMap.isTexture) B.anisotropyMap = this.anisotropyMap.toJSON(A).uuid;
            if (this.map && this.map.isTexture) B.map = this.map.toJSON(A).uuid;
            if (this.matcap && this.matcap.isTexture) B.matcap = this.matcap.toJSON(A).uuid;
            if (this.alphaMap && this.alphaMap.isTexture) B.alphaMap = this.alphaMap.toJSON(A).uuid;
            if (this.lightMap && this.lightMap.isTexture) B.lightMap = this.lightMap.toJSON(A).uuid, 
            B.lightMapIntensity = this.lightMapIntensity;
            if (this.aoMap && this.aoMap.isTexture) B.aoMap = this.aoMap.toJSON(A).uuid, B.aoMapIntensity = this.aoMapIntensity;
            if (this.bumpMap && this.bumpMap.isTexture) B.bumpMap = this.bumpMap.toJSON(A).uuid, 
            B.bumpScale = this.bumpScale;
            if (this.normalMap && this.normalMap.isTexture) B.normalMap = this.normalMap.toJSON(A).uuid, 
            B.normalMapType = this.normalMapType, B.normalScale = this.normalScale.toArray();
            if (this.displacementMap && this.displacementMap.isTexture) B.displacementMap = this.displacementMap.toJSON(A).uuid, 
            B.displacementScale = this.displacementScale, B.displacementBias = this.displacementBias;
            if (this.roughnessMap && this.roughnessMap.isTexture) B.roughnessMap = this.roughnessMap.toJSON(A).uuid;
            if (this.metalnessMap && this.metalnessMap.isTexture) B.metalnessMap = this.metalnessMap.toJSON(A).uuid;
            if (this.emissiveMap && this.emissiveMap.isTexture) B.emissiveMap = this.emissiveMap.toJSON(A).uuid;
            if (this.specularMap && this.specularMap.isTexture) B.specularMap = this.specularMap.toJSON(A).uuid;
            if (this.specularIntensityMap && this.specularIntensityMap.isTexture) B.specularIntensityMap = this.specularIntensityMap.toJSON(A).uuid;
            if (this.specularColorMap && this.specularColorMap.isTexture) B.specularColorMap = this.specularColorMap.toJSON(A).uuid;
            if (this.envMap && this.envMap.isTexture) if (B.envMap = this.envMap.toJSON(A).uuid, 
            this.combine !== void 0) B.combine = this.combine;
            if (this.envMapRotation !== void 0) B.envMapRotation = this.envMapRotation.toArray();
            if (this.envMapIntensity !== void 0) B.envMapIntensity = this.envMapIntensity;
            if (this.reflectivity !== void 0) B.reflectivity = this.reflectivity;
            if (this.refractionRatio !== void 0) B.refractionRatio = this.refractionRatio;
            if (this.gradientMap && this.gradientMap.isTexture) B.gradientMap = this.gradientMap.toJSON(A).uuid;
            if (this.transmission !== void 0) B.transmission = this.transmission;
            if (this.transmissionMap && this.transmissionMap.isTexture) B.transmissionMap = this.transmissionMap.toJSON(A).uuid;
            if (this.thickness !== void 0) B.thickness = this.thickness;
            if (this.thicknessMap && this.thicknessMap.isTexture) B.thicknessMap = this.thicknessMap.toJSON(A).uuid;
            if (this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0) B.attenuationDistance = this.attenuationDistance;
            if (this.attenuationColor !== void 0) B.attenuationColor = this.attenuationColor.getHex();
            if (this.size !== void 0) B.size = this.size;
            if (this.shadowSide !== null) B.shadowSide = this.shadowSide;
            if (this.sizeAttenuation !== void 0) B.sizeAttenuation = this.sizeAttenuation;
            if (this.blending !== 1) B.blending = this.blending;
            if (this.side !== 0) B.side = this.side;
            if (this.vertexColors === !0) B.vertexColors = !0;
            if (this.opacity < 1) B.opacity = this.opacity;
            if (this.transparent === !0) B.transparent = !0;
            if (this.blendSrc !== 204) B.blendSrc = this.blendSrc;
            if (this.blendDst !== 205) B.blendDst = this.blendDst;
            if (this.blendEquation !== 100) B.blendEquation = this.blendEquation;
            if (this.blendSrcAlpha !== null) B.blendSrcAlpha = this.blendSrcAlpha;
            if (this.blendDstAlpha !== null) B.blendDstAlpha = this.blendDstAlpha;
            if (this.blendEquationAlpha !== null) B.blendEquationAlpha = this.blendEquationAlpha;
            if (this.blendColor && this.blendColor.isColor) B.blendColor = this.blendColor.getHex();
            if (this.blendAlpha !== 0) B.blendAlpha = this.blendAlpha;
            if (this.depthFunc !== 3) B.depthFunc = this.depthFunc;
            if (this.depthTest === !1) B.depthTest = this.depthTest;
            if (this.depthWrite === !1) B.depthWrite = this.depthWrite;
            if (this.colorWrite === !1) B.colorWrite = this.colorWrite;
            if (this.stencilWriteMask !== 255) B.stencilWriteMask = this.stencilWriteMask;
            if (this.stencilFunc !== 519) B.stencilFunc = this.stencilFunc;
            if (this.stencilRef !== 0) B.stencilRef = this.stencilRef;
            if (this.stencilFuncMask !== 255) B.stencilFuncMask = this.stencilFuncMask;
            if (this.stencilFail !== 7680) B.stencilFail = this.stencilFail;
            if (this.stencilZFail !== 7680) B.stencilZFail = this.stencilZFail;
            if (this.stencilZPass !== 7680) B.stencilZPass = this.stencilZPass;
            if (this.stencilWrite === !0) B.stencilWrite = this.stencilWrite;
            if (this.rotation !== void 0 && this.rotation !== 0) B.rotation = this.rotation;
            if (this.polygonOffset === !0) B.polygonOffset = !0;
            if (this.polygonOffsetFactor !== 0) B.polygonOffsetFactor = this.polygonOffsetFactor;
            if (this.polygonOffsetUnits !== 0) B.polygonOffsetUnits = this.polygonOffsetUnits;
            if (this.linewidth !== void 0 && this.linewidth !== 1) B.linewidth = this.linewidth;
            if (this.dashSize !== void 0) B.dashSize = this.dashSize;
            if (this.gapSize !== void 0) B.gapSize = this.gapSize;
            if (this.scale !== void 0) B.scale = this.scale;
            if (this.dithering === !0) B.dithering = !0;
            if (this.alphaTest > 0) B.alphaTest = this.alphaTest;
            if (this.alphaHash === !0) B.alphaHash = !0;
            if (this.alphaToCoverage === !0) B.alphaToCoverage = !0;
            if (this.premultipliedAlpha === !0) B.premultipliedAlpha = !0;
            if (this.forceSinglePass === !0) B.forceSinglePass = !0;
            if (this.wireframe === !0) B.wireframe = !0;
            if (this.wireframeLinewidth > 1) B.wireframeLinewidth = this.wireframeLinewidth;
            if (this.wireframeLinecap !== "round") B.wireframeLinecap = this.wireframeLinecap;
            if (this.wireframeLinejoin !== "round") B.wireframeLinejoin = this.wireframeLinejoin;
            if (this.flatShading === !0) B.flatShading = !0;
            if (this.visible === !1) B.visible = !1;
            if (this.toneMapped === !1) B.toneMapped = !1;
            if (this.fog === !1) B.fog = !1;
            if (Object.keys(this.userData).length > 0) B.userData = this.userData;
            function E(I) {
                let C = [];
                for (let K in I) {
                    let J = I[K];
                    delete J.metadata, C.push(J);
                }
                return C;
            }
            if (Q) {
                let I = E(A.textures), C = E(A.images);
                if (I.length > 0) B.textures = I;
                if (C.length > 0) B.images = C;
            }
            return B;
        }
        clone() {
            return (new this.constructor).copy(this);
        }
        copy(A) {
            this.name = A.name, this.blending = A.blending, this.side = A.side, this.vertexColors = A.vertexColors, 
            this.opacity = A.opacity, this.transparent = A.transparent, this.blendSrc = A.blendSrc, 
            this.blendDst = A.blendDst, this.blendEquation = A.blendEquation, this.blendSrcAlpha = A.blendSrcAlpha, 
            this.blendDstAlpha = A.blendDstAlpha, this.blendEquationAlpha = A.blendEquationAlpha, 
            this.blendColor.copy(A.blendColor), this.blendAlpha = A.blendAlpha, this.depthFunc = A.depthFunc, 
            this.depthTest = A.depthTest, this.depthWrite = A.depthWrite, this.stencilWriteMask = A.stencilWriteMask, 
            this.stencilFunc = A.stencilFunc, this.stencilRef = A.stencilRef, this.stencilFuncMask = A.stencilFuncMask, 
            this.stencilFail = A.stencilFail, this.stencilZFail = A.stencilZFail, this.stencilZPass = A.stencilZPass, 
            this.stencilWrite = A.stencilWrite;
            let Q = A.clippingPlanes, B = null;
            if (Q !== null) {
                let E = Q.length;
                B = new Array(E);
                for (let I = 0; I !== E; ++I) B[I] = Q[I].clone();
            }
            return this.clippingPlanes = B, this.clipIntersection = A.clipIntersection, this.clipShadows = A.clipShadows, 
            this.shadowSide = A.shadowSide, this.colorWrite = A.colorWrite, this.precision = A.precision, 
            this.polygonOffset = A.polygonOffset, this.polygonOffsetFactor = A.polygonOffsetFactor, 
            this.polygonOffsetUnits = A.polygonOffsetUnits, this.dithering = A.dithering, this.alphaTest = A.alphaTest, 
            this.alphaHash = A.alphaHash, this.alphaToCoverage = A.alphaToCoverage, this.premultipliedAlpha = A.premultipliedAlpha, 
            this.forceSinglePass = A.forceSinglePass, this.visible = A.visible, this.toneMapped = A.toneMapped, 
            this.userData = JSON.parse(JSON.stringify(A.userData)), this;
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            });
        }
        set needsUpdate(A) {
            if (A === !0) this.version++;
        }
        onBuild() {
            console.warn("Material: onBuild() has been removed.");
        }
    };
    a0 = class a0 extends LE {
        constructor(A) {
            super();
            this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new pA(16777215), 
            this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, 
            this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, 
            this.envMapRotation = new M0, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, 
            this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", 
            this.wireframeLinejoin = "round", this.fog = !0, this.setValues(A);
        }
        copy(A) {
            return super.copy(A), this.color.copy(A.color), this.map = A.map, this.lightMap = A.lightMap, 
            this.lightMapIntensity = A.lightMapIntensity, this.aoMap = A.aoMap, this.aoMapIntensity = A.aoMapIntensity, 
            this.specularMap = A.specularMap, this.alphaMap = A.alphaMap, this.envMap = A.envMap, 
            this.envMapRotation.copy(A.envMapRotation), this.combine = A.combine, this.reflectivity = A.reflectivity, 
            this.refractionRatio = A.refractionRatio, this.wireframe = A.wireframe, this.wireframeLinewidth = A.wireframeLinewidth, 
            this.wireframeLinecap = A.wireframeLinecap, this.wireframeLinejoin = A.wireframeLinejoin, 
            this.fog = A.fog, this;
        }
    };
    x4();
    C0 = new o, r6 = new kA;
    bG = class bG extends hQ {
        constructor(A, Q, B) {
            super(new Uint16Array(A), Q, B);
        }
    };
    hG = class hG extends hQ {
        constructor(A, Q, B) {
            super(new Uint32Array(A), Q, B);
        }
    };
    O0 = class O0 extends hQ {
        constructor(A, Q, B) {
            super(new Float32Array(A), Q, B);
        }
    };
    iE = new SQ, zH = new qB, tK = new o, xE = new V0, y1 = new V0, N0 = new o;
    sB = class sB extends WC {
        constructor() {
            super();
            this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
                value: v4++
            }), this.uuid = aE(), this.name = "", this.type = "BufferGeometry", this.index = null, 
            this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, 
            this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
                start: 0,
                count: 1 / 0
            }, this.userData = {};
        }
        getIndex() {
            return this.index;
        }
        setIndex(A) {
            if (Array.isArray(A)) this.index = new (Xq(A) ? hG : bG)(A, 1); else this.index = A;
            return this;
        }
        setIndirect(A) {
            return this.indirect = A, this;
        }
        getIndirect() {
            return this.indirect;
        }
        getAttribute(A) {
            return this.attributes[A];
        }
        setAttribute(A, Q) {
            return this.attributes[A] = Q, this;
        }
        deleteAttribute(A) {
            return delete this.attributes[A], this;
        }
        hasAttribute(A) {
            return this.attributes[A] !== void 0;
        }
        addGroup(A, Q, B = 0) {
            this.groups.push({
                start: A,
                count: Q,
                materialIndex: B
            });
        }
        clearGroups() {
            this.groups = [];
        }
        setDrawRange(A, Q) {
            this.drawRange.start = A, this.drawRange.count = Q;
        }
        applyMatrix4(A) {
            let Q = this.attributes.position;
            if (Q !== void 0) Q.applyMatrix4(A), Q.needsUpdate = !0;
            let B = this.attributes.normal;
            if (B !== void 0) {
                let I = (new _Q).getNormalMatrix(A);
                B.applyNormalMatrix(I), B.needsUpdate = !0;
            }
            let E = this.attributes.tangent;
            if (E !== void 0) E.transformDirection(A), E.needsUpdate = !0;
            if (this.boundingBox !== null) this.computeBoundingBox();
            if (this.boundingSphere !== null) this.computeBoundingSphere();
            return this;
        }
        applyQuaternion(A) {
            return iE.makeRotationFromQuaternion(A), this.applyMatrix4(iE), this;
        }
        rotateX(A) {
            return iE.makeRotationX(A), this.applyMatrix4(iE), this;
        }
        rotateY(A) {
            return iE.makeRotationY(A), this.applyMatrix4(iE), this;
        }
        rotateZ(A) {
            return iE.makeRotationZ(A), this.applyMatrix4(iE), this;
        }
        translate(A, Q, B) {
            return iE.makeTranslation(A, Q, B), this.applyMatrix4(iE), this;
        }
        scale(A, Q, B) {
            return iE.makeScale(A, Q, B), this.applyMatrix4(iE), this;
        }
        lookAt(A) {
            return zH.lookAt(A), zH.updateMatrix(), this.applyMatrix4(zH.matrix), this;
        }
        center() {
            return this.computeBoundingBox(), this.boundingBox.getCenter(tK).negate(), this.translate(tK.x, tK.y, tK.z), 
            this;
        }
        setFromPoints(A) {
            let Q = this.getAttribute("position");
            if (Q === void 0) {
                let B = [];
                for (let E = 0, I = A.length; E < I; E++) {
                    let C = A[E];
                    B.push(C.x, C.y, C.z || 0);
                }
                this.setAttribute("position", new O0(B, 3));
            } else {
                let B = Math.min(A.length, Q.count);
                for (let E = 0; E < B; E++) {
                    let I = A[E];
                    Q.setXYZ(E, I.x, I.y, I.z || 0);
                }
                if (A.length > Q.count) console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");
                Q.needsUpdate = !0;
            }
            return this;
        }
        computeBoundingBox() {
            if (this.boundingBox === null) this.boundingBox = new V0;
            let A = this.attributes.position, Q = this.morphAttributes.position;
            if (A && A.isGLBufferAttribute) {
                console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), 
                this.boundingBox.set(new o(-1 / 0, -1 / 0, -1 / 0), new o(1 / 0, 1 / 0, 1 / 0));
                return;
            }
            if (A !== void 0) {
                if (this.boundingBox.setFromBufferAttribute(A), Q) for (let B = 0, E = Q.length; B < E; B++) {
                    let I = Q[B];
                    if (xE.setFromBufferAttribute(I), this.morphTargetsRelative) N0.addVectors(this.boundingBox.min, xE.min), 
                    this.boundingBox.expandByPoint(N0), N0.addVectors(this.boundingBox.max, xE.max), 
                    this.boundingBox.expandByPoint(N0); else this.boundingBox.expandByPoint(xE.min), 
                    this.boundingBox.expandByPoint(xE.max);
                }
            } else this.boundingBox.makeEmpty();
            if (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
        }
        computeBoundingSphere() {
            if (this.boundingSphere === null) this.boundingSphere = new f0;
            let A = this.attributes.position, Q = this.morphAttributes.position;
            if (A && A.isGLBufferAttribute) {
                console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), 
                this.boundingSphere.set(new o, 1 / 0);
                return;
            }
            if (A) {
                let B = this.boundingSphere.center;
                if (xE.setFromBufferAttribute(A), Q) for (let I = 0, C = Q.length; I < C; I++) {
                    let K = Q[I];
                    if (y1.setFromBufferAttribute(K), this.morphTargetsRelative) N0.addVectors(xE.min, y1.min), 
                    xE.expandByPoint(N0), N0.addVectors(xE.max, y1.max), xE.expandByPoint(N0); else xE.expandByPoint(y1.min), 
                    xE.expandByPoint(y1.max);
                }
                xE.getCenter(B);
                let E = 0;
                for (let I = 0, C = A.count; I < C; I++) N0.fromBufferAttribute(A, I), E = Math.max(E, B.distanceToSquared(N0));
                if (Q) for (let I = 0, C = Q.length; I < C; I++) {
                    let K = Q[I], J = this.morphTargetsRelative;
                    for (let U = 0, G = K.count; U < G; U++) {
                        if (N0.fromBufferAttribute(K, U), J) tK.fromBufferAttribute(A, U), N0.add(tK);
                        E = Math.max(E, B.distanceToSquared(N0));
                    }
                }
                if (this.boundingSphere.radius = Math.sqrt(E), isNaN(this.boundingSphere.radius)) console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
            }
        }
        computeTangents() {
            let A = this.index, Q = this.attributes;
            if (A === null || Q.position === void 0 || Q.normal === void 0 || Q.uv === void 0) {
                console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                return;
            }
            let {position: B, normal: E, uv: I} = Q;
            if (this.hasAttribute("tangent") === !1) this.setAttribute("tangent", new hQ(new Float32Array(4 * B.count), 4));
            let C = this.getAttribute("tangent"), K = [], J = [];
            for (let z = 0; z < B.count; z++) K[z] = new o, J[z] = new o;
            let U = new o, G = new o, H = new o, Z = new kA, q = new kA, Y = new kA, W = new o, $ = new o;
            function D(z, T, V) {
                U.fromBufferAttribute(B, z), G.fromBufferAttribute(B, T), H.fromBufferAttribute(B, V), 
                Z.fromBufferAttribute(I, z), q.fromBufferAttribute(I, T), Y.fromBufferAttribute(I, V), 
                G.sub(U), H.sub(U), q.sub(Z), Y.sub(Z);
                let O = 1 / (q.x * Y.y - Y.x * q.y);
                if (!isFinite(O)) return;
                W.copy(G).multiplyScalar(Y.y).addScaledVector(H, -q.y).multiplyScalar(O), $.copy(H).multiplyScalar(q.x).addScaledVector(G, -Y.x).multiplyScalar(O), 
                K[z].add(W), K[T].add(W), K[V].add(W), J[z].add($), J[T].add($), J[V].add($);
            }
            let R = this.groups;
            if (R.length === 0) R = [ {
                start: 0,
                count: A.count
            } ];
            for (let z = 0, T = R.length; z < T; ++z) {
                let V = R[z], O = V.start, x = V.count;
                for (let j = O, h = O + x; j < h; j += 3) D(A.getX(j + 0), A.getX(j + 1), A.getX(j + 2));
            }
            let N = new o, X = new o, F = new o, P = new o;
            function L(z) {
                F.fromBufferAttribute(E, z), P.copy(F);
                let T = K[z];
                N.copy(T), N.sub(F.multiplyScalar(F.dot(T))).normalize(), X.crossVectors(P, T);
                let O = X.dot(J[z]) < 0 ? -1 : 1;
                C.setXYZW(z, N.x, N.y, N.z, O);
            }
            for (let z = 0, T = R.length; z < T; ++z) {
                let V = R[z], O = V.start, x = V.count;
                for (let j = O, h = O + x; j < h; j += 3) L(A.getX(j + 0)), L(A.getX(j + 1)), L(A.getX(j + 2));
            }
        }
        computeVertexNormals() {
            let A = this.index, Q = this.getAttribute("position");
            if (Q !== void 0) {
                let B = this.getAttribute("normal");
                if (B === void 0) B = new hQ(new Float32Array(Q.count * 3), 3), this.setAttribute("normal", B); else for (let Z = 0, q = B.count; Z < q; Z++) B.setXYZ(Z, 0, 0, 0);
                let E = new o, I = new o, C = new o, K = new o, J = new o, U = new o, G = new o, H = new o;
                if (A) for (let Z = 0, q = A.count; Z < q; Z += 3) {
                    let Y = A.getX(Z + 0), W = A.getX(Z + 1), $ = A.getX(Z + 2);
                    E.fromBufferAttribute(Q, Y), I.fromBufferAttribute(Q, W), C.fromBufferAttribute(Q, $), 
                    G.subVectors(C, I), H.subVectors(E, I), G.cross(H), K.fromBufferAttribute(B, Y), 
                    J.fromBufferAttribute(B, W), U.fromBufferAttribute(B, $), K.add(G), J.add(G), U.add(G), 
                    B.setXYZ(Y, K.x, K.y, K.z), B.setXYZ(W, J.x, J.y, J.z), B.setXYZ($, U.x, U.y, U.z);
                } else for (let Z = 0, q = Q.count; Z < q; Z += 3) E.fromBufferAttribute(Q, Z + 0), 
                I.fromBufferAttribute(Q, Z + 1), C.fromBufferAttribute(Q, Z + 2), G.subVectors(C, I), 
                H.subVectors(E, I), G.cross(H), B.setXYZ(Z + 0, G.x, G.y, G.z), B.setXYZ(Z + 1, G.x, G.y, G.z), 
                B.setXYZ(Z + 2, G.x, G.y, G.z);
                this.normalizeNormals(), B.needsUpdate = !0;
            }
        }
        normalizeNormals() {
            let A = this.attributes.normal;
            for (let Q = 0, B = A.count; Q < B; Q++) N0.fromBufferAttribute(A, Q), N0.normalize(), 
            A.setXYZ(Q, N0.x, N0.y, N0.z);
        }
        toNonIndexed() {
            function A(K, J) {
                let {array: U, itemSize: G, normalized: H} = K, Z = new U.constructor(J.length * G), q = 0, Y = 0;
                for (let W = 0, $ = J.length; W < $; W++) {
                    if (K.isInterleavedBufferAttribute) q = J[W] * K.data.stride + K.offset; else q = J[W] * G;
                    for (let D = 0; D < G; D++) Z[Y++] = U[q++];
                }
                return new hQ(Z, G, H);
            }
            if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), 
            this;
            let Q = new sB, B = this.index.array, E = this.attributes;
            for (let K in E) {
                let J = E[K], U = A(J, B);
                Q.setAttribute(K, U);
            }
            let I = this.morphAttributes;
            for (let K in I) {
                let J = [], U = I[K];
                for (let G = 0, H = U.length; G < H; G++) {
                    let Z = U[G], q = A(Z, B);
                    J.push(q);
                }
                Q.morphAttributes[K] = J;
            }
            Q.morphTargetsRelative = this.morphTargetsRelative;
            let C = this.groups;
            for (let K = 0, J = C.length; K < J; K++) {
                let U = C[K];
                Q.addGroup(U.start, U.count, U.materialIndex);
            }
            return Q;
        }
        toJSON() {
            let A = {
                metadata: {
                    version: 4.6,
                    type: "BufferGeometry",
                    generator: "BufferGeometry.toJSON"
                }
            };
            if (A.uuid = this.uuid, A.type = this.type, this.name !== "") A.name = this.name;
            if (Object.keys(this.userData).length > 0) A.userData = this.userData;
            if (this.parameters !== void 0) {
                let J = this.parameters;
                for (let U in J) if (J[U] !== void 0) A[U] = J[U];
                return A;
            }
            A.data = {
                attributes: {}
            };
            let Q = this.index;
            if (Q !== null) A.data.index = {
                type: Q.array.constructor.name,
                array: Array.prototype.slice.call(Q.array)
            };
            let B = this.attributes;
            for (let J in B) {
                let U = B[J];
                A.data.attributes[J] = U.toJSON(A.data);
            }
            let E = {}, I = !1;
            for (let J in this.morphAttributes) {
                let U = this.morphAttributes[J], G = [];
                for (let H = 0, Z = U.length; H < Z; H++) {
                    let q = U[H];
                    G.push(q.toJSON(A.data));
                }
                if (G.length > 0) E[J] = G, I = !0;
            }
            if (I) A.data.morphAttributes = E, A.data.morphTargetsRelative = this.morphTargetsRelative;
            let C = this.groups;
            if (C.length > 0) A.data.groups = JSON.parse(JSON.stringify(C));
            let K = this.boundingSphere;
            if (K !== null) A.data.boundingSphere = {
                center: K.center.toArray(),
                radius: K.radius
            };
            return A;
        }
        clone() {
            return (new this.constructor).copy(this);
        }
        copy(A) {
            this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], 
            this.boundingBox = null, this.boundingSphere = null;
            let Q = {};
            this.name = A.name;
            let B = A.index;
            if (B !== null) this.setIndex(B.clone(Q));
            let E = A.attributes;
            for (let U in E) {
                let G = E[U];
                this.setAttribute(U, G.clone(Q));
            }
            let I = A.morphAttributes;
            for (let U in I) {
                let G = [], H = I[U];
                for (let Z = 0, q = H.length; Z < q; Z++) G.push(H[Z].clone(Q));
                this.morphAttributes[U] = G;
            }
            this.morphTargetsRelative = A.morphTargetsRelative;
            let C = A.groups;
            for (let U = 0, G = C.length; U < G; U++) {
                let H = C[U];
                this.addGroup(H.start, H.count, H.materialIndex);
            }
            let K = A.boundingBox;
            if (K !== null) this.boundingBox = K.clone();
            let J = A.boundingSphere;
            if (J !== null) this.boundingSphere = J.clone();
            return this.drawRange.start = A.drawRange.start, this.drawRange.count = A.drawRange.count, 
            this.userData = A.userData, this;
        }
        dispose() {
            this.dispatchEvent({
                type: "dispose"
            });
        }
    };
    $X = new SQ, m8 = new aC, t6 = new f0, DX = new o, e6 = new o, AG = new o, QG = new o, 
    kH = new o, BG = new o, WX = new o, EG = new o;
    OQ = class OQ extends qB {
        constructor(A = new sB, Q = new a0) {
            super();
            this.isMesh = !0, this.type = "Mesh", this.geometry = A, this.material = Q, this.morphTargetDictionary = void 0, 
            this.morphTargetInfluences = void 0, this.updateMorphTargets();
        }
        copy(A, Q) {
            if (super.copy(A, Q), A.morphTargetInfluences !== void 0) this.morphTargetInfluences = A.morphTargetInfluences.slice();
            if (A.morphTargetDictionary !== void 0) this.morphTargetDictionary = Object.assign({}, A.morphTargetDictionary);
            return this.material = Array.isArray(A.material) ? A.material.slice() : A.material, 
            this.geometry = A.geometry, this;
        }
        updateMorphTargets() {
            let Q = this.geometry.morphAttributes, B = Object.keys(Q);
            if (B.length > 0) {
                let E = Q[B[0]];
                if (E !== void 0) {
                    this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                    for (let I = 0, C = E.length; I < C; I++) {
                        let K = E[I].name || String(I);
                        this.morphTargetInfluences.push(0), this.morphTargetDictionary[K] = I;
                    }
                }
            }
        }
        getVertexPosition(A, Q) {
            let B = this.geometry, E = B.attributes.position, I = B.morphAttributes.position, C = B.morphTargetsRelative;
            Q.fromBufferAttribute(E, A);
            let K = this.morphTargetInfluences;
            if (I && K) {
                BG.set(0, 0, 0);
                for (let J = 0, U = I.length; J < U; J++) {
                    let G = K[J], H = I[J];
                    if (G === 0) continue;
                    if (kH.fromBufferAttribute(H, A), C) BG.addScaledVector(kH, G); else BG.addScaledVector(kH.sub(Q), G);
                }
                Q.add(BG);
            }
            return Q;
        }
        raycast(A, Q) {
            let B = this.geometry, E = this.material, I = this.matrixWorld;
            if (E === void 0) return;
            if (B.boundingSphere === null) B.computeBoundingSphere();
            if (t6.copy(B.boundingSphere), t6.applyMatrix4(I), m8.copy(A.ray).recast(A.near), 
            t6.containsPoint(m8.origin) === !1) {
                if (m8.intersectSphere(t6, DX) === null) return;
                if (m8.origin.distanceToSquared(DX) > (A.far - A.near) ** 2) return;
            }
            if ($X.copy(I).invert(), m8.copy(A.ray).applyMatrix4($X), B.boundingBox !== null) if (m8.intersectsBox(B.boundingBox) === !1) return;
            this._computeIntersections(A, Q, m8);
        }
        _computeIntersections(A, Q, B) {
            let E, I = this.geometry, C = this.material, K = I.index, J = I.attributes.position, U = I.attributes.uv, G = I.attributes.uv1, H = I.attributes.normal, Z = I.groups, q = I.drawRange;
            if (K !== null) if (Array.isArray(C)) for (let Y = 0, W = Z.length; Y < W; Y++) {
                let $ = Z[Y], D = C[$.materialIndex], R = Math.max($.start, q.start), N = Math.min(K.count, Math.min($.start + $.count, q.start + q.count));
                for (let X = R, F = N; X < F; X += 3) {
                    let P = K.getX(X), L = K.getX(X + 1), z = K.getX(X + 2);
                    if (E = IG(this, D, A, B, U, G, H, P, L, z), E) E.faceIndex = Math.floor(X / 3), 
                    E.face.materialIndex = $.materialIndex, Q.push(E);
                }
            } else {
                let Y = Math.max(0, q.start), W = Math.min(K.count, q.start + q.count);
                for (let $ = Y, D = W; $ < D; $ += 3) {
                    let R = K.getX($), N = K.getX($ + 1), X = K.getX($ + 2);
                    if (E = IG(this, C, A, B, U, G, H, R, N, X), E) E.faceIndex = Math.floor($ / 3), 
                    Q.push(E);
                }
            } else if (J !== void 0) if (Array.isArray(C)) for (let Y = 0, W = Z.length; Y < W; Y++) {
                let $ = Z[Y], D = C[$.materialIndex], R = Math.max($.start, q.start), N = Math.min(J.count, Math.min($.start + $.count, q.start + q.count));
                for (let X = R, F = N; X < F; X += 3) {
                    let P = X, L = X + 1, z = X + 2;
                    if (E = IG(this, D, A, B, U, G, H, P, L, z), E) E.faceIndex = Math.floor(X / 3), 
                    E.face.materialIndex = $.materialIndex, Q.push(E);
                }
            } else {
                let Y = Math.max(0, q.start), W = Math.min(J.count, q.start + q.count);
                for (let $ = Y, D = W; $ < D; $ += 3) {
                    let R = $, N = $ + 1, X = $ + 2;
                    if (E = IG(this, C, A, B, U, G, H, R, N, X), E) E.faceIndex = Math.floor($ / 3), 
                    Q.push(E);
                }
            }
        }
    };
    WJ = class WJ extends sB {
        constructor(A = 1, Q = 1, B = 1, E = 1, I = 1, C = 1) {
            super();
            this.type = "BoxGeometry", this.parameters = {
                width: A,
                height: Q,
                depth: B,
                widthSegments: E,
                heightSegments: I,
                depthSegments: C
            };
            let K = this;
            E = Math.floor(E), I = Math.floor(I), C = Math.floor(C);
            let J = [], U = [], G = [], H = [], Z = 0, q = 0;
            Y("z", "y", "x", -1, -1, B, Q, A, C, I, 0), Y("z", "y", "x", 1, -1, B, Q, -A, C, I, 1), 
            Y("x", "z", "y", 1, 1, A, B, Q, E, C, 2), Y("x", "z", "y", 1, -1, A, B, -Q, E, C, 3), 
            Y("x", "y", "z", 1, -1, A, Q, B, E, I, 4), Y("x", "y", "z", -1, -1, A, Q, -B, E, I, 5), 
            this.setIndex(J), this.setAttribute("position", new O0(U, 3)), this.setAttribute("normal", new O0(G, 3)), 
            this.setAttribute("uv", new O0(H, 2));
            function Y(W, $, D, R, N, X, F, P, L, z, T) {
                let V = X / L, O = F / z, x = X / 2, j = F / 2, h = P / 2, p = L + 1, i = z + 1, c = 0, t = 0, a = new o;
                for (let KA = 0; KA < i; KA++) {
                    let g = KA * O - j;
                    for (let OA = 0; OA < p; OA++) {
                        let PA = OA * V - x;
                        a[W] = PA * R, a[$] = g * N, a[D] = h, U.push(a.x, a.y, a.z), a[W] = 0, a[$] = 0, 
                        a[D] = P > 0 ? 1 : -1, G.push(a.x, a.y, a.z), H.push(OA / L), H.push(1 - KA / z), 
                        c += 1;
                    }
                }
                for (let KA = 0; KA < z; KA++) for (let g = 0; g < L; g++) {
                    let OA = Z + g + p * KA, PA = Z + g + p * (KA + 1), IA = Z + (g + 1) + p * (KA + 1), XA = Z + (g + 1) + p * KA;
                    J.push(OA, PA, XA), J.push(PA, IA, XA), t += 6;
                }
                K.addGroup(q, t, T), q += t, Z += c;
            }
        }
        copy(A) {
            return super.copy(A), this.parameters = Object.assign({}, A.parameters), this;
        }
        static fromJSON(A) {
            return new WJ(A.width, A.height, A.depth, A.widthSegments, A.heightSegments, A.depthSegments);
        }
    };
    t8 = {
        clone: r8,
        merge: r0
    };
    fQ = class fQ extends LE {
        constructor(A) {
            super();
            if (this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, 
            this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = d4, this.fragmentShader = p4, 
            this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, 
            this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
                clipCullDistance: !1,
                multiDraw: !1
            }, this.defaultAttributeValues = {
                color: [ 1, 1, 1 ],
                uv: [ 0, 0 ],
                uv1: [ 0, 0 ]
            }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, 
            A !== void 0) this.setValues(A);
        }
        copy(A) {
            return super.copy(A), this.fragmentShader = A.fragmentShader, this.vertexShader = A.vertexShader, 
            this.uniforms = r8(A.uniforms), this.uniformsGroups = u4(A.uniformsGroups), this.defines = Object.assign({}, A.defines), 
            this.wireframe = A.wireframe, this.wireframeLinewidth = A.wireframeLinewidth, this.fog = A.fog, 
            this.lights = A.lights, this.clipping = A.clipping, this.extensions = Object.assign({}, A.extensions), 
            this.glslVersion = A.glslVersion, this;
        }
        toJSON(A) {
            let Q = super.toJSON(A);
            Q.glslVersion = this.glslVersion, Q.uniforms = {};
            for (let E in this.uniforms) {
                let C = this.uniforms[E].value;
                if (C && C.isTexture) Q.uniforms[E] = {
                    type: "t",
                    value: C.toJSON(A).uuid
                }; else if (C && C.isColor) Q.uniforms[E] = {
                    type: "c",
                    value: C.getHex()
                }; else if (C && C.isVector2) Q.uniforms[E] = {
                    type: "v2",
                    value: C.toArray()
                }; else if (C && C.isVector3) Q.uniforms[E] = {
                    type: "v3",
                    value: C.toArray()
                }; else if (C && C.isVector4) Q.uniforms[E] = {
                    type: "v4",
                    value: C.toArray()
                }; else if (C && C.isMatrix3) Q.uniforms[E] = {
                    type: "m3",
                    value: C.toArray()
                }; else if (C && C.isMatrix4) Q.uniforms[E] = {
                    type: "m4",
                    value: C.toArray()
                }; else Q.uniforms[E] = {
                    value: C
                };
            }
            if (Object.keys(this.defines).length > 0) Q.defines = this.defines;
            Q.vertexShader = this.vertexShader, Q.fragmentShader = this.fragmentShader, Q.lights = this.lights, 
            Q.clipping = this.clipping;
            let B = {};
            for (let E in this.extensions) if (this.extensions[E] === !0) B[E] = !0;
            if (Object.keys(B).length > 0) Q.extensions = B;
            return Q;
        }
    };
    jI = class jI extends qB {
        constructor() {
            super();
            this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new SQ, this.projectionMatrix = new SQ, 
            this.projectionMatrixInverse = new SQ, this.coordinateSystem = 2e3;
        }
        copy(A, Q) {
            return super.copy(A, Q), this.matrixWorldInverse.copy(A.matrixWorldInverse), this.projectionMatrix.copy(A.projectionMatrix), 
            this.projectionMatrixInverse.copy(A.projectionMatrixInverse), this.coordinateSystem = A.coordinateSystem, 
            this;
        }
        getWorldDirection(A) {
            return super.getWorldDirection(A).negate();
        }
        updateMatrixWorld(A) {
            super.updateMatrixWorld(A), this.matrixWorldInverse.copy(this.matrixWorld).invert();
        }
        updateWorldMatrix(A, Q) {
            super.updateWorldMatrix(A, Q), this.matrixWorldInverse.copy(this.matrixWorld).invert();
        }
        clone() {
            return (new this.constructor).copy(this);
        }
    };
    cC = new o, RX = new kA, XX = new kA;
    RB = class RB extends jI {
        constructor(A = 50, Q = 1, B = .1, E = 2e3) {
            super();
            this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = A, this.zoom = 1, 
            this.near = B, this.far = E, this.focus = 10, this.aspect = Q, this.view = null, 
            this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
        }
        copy(A, Q) {
            return super.copy(A, Q), this.fov = A.fov, this.zoom = A.zoom, this.near = A.near, 
            this.far = A.far, this.focus = A.focus, this.aspect = A.aspect, this.view = A.view === null ? null : Object.assign({}, A.view), 
            this.filmGauge = A.filmGauge, this.filmOffset = A.filmOffset, this;
        }
        setFocalLength(A) {
            let Q = .5 * this.getFilmHeight() / A;
            this.fov = l8 * 2 * Math.atan(Q), this.updateProjectionMatrix();
        }
        getFocalLength() {
            let A = Math.tan(v1 * .5 * this.fov);
            return .5 * this.getFilmHeight() / A;
        }
        getEffectiveFOV() {
            return l8 * 2 * Math.atan(Math.tan(v1 * .5 * this.fov) / this.zoom);
        }
        getFilmWidth() {
            return this.filmGauge * Math.min(this.aspect, 1);
        }
        getFilmHeight() {
            return this.filmGauge / Math.max(this.aspect, 1);
        }
        getViewBounds(A, Q, B) {
            cC.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), Q.set(cC.x, cC.y).multiplyScalar(-A / cC.z), 
            cC.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), B.set(cC.x, cC.y).multiplyScalar(-A / cC.z);
        }
        getViewSize(A, Q) {
            return this.getViewBounds(A, RX, XX), Q.subVectors(XX, RX);
        }
        setViewOffset(A, Q, B, E, I, C) {
            if (this.aspect = A / Q, this.view === null) this.view = {
                enabled: !0,
                fullWidth: 1,
                fullHeight: 1,
                offsetX: 0,
                offsetY: 0,
                width: 1,
                height: 1
            };
            this.view.enabled = !0, this.view.fullWidth = A, this.view.fullHeight = Q, this.view.offsetX = B, 
            this.view.offsetY = E, this.view.width = I, this.view.height = C, this.updateProjectionMatrix();
        }
        clearViewOffset() {
            if (this.view !== null) this.view.enabled = !1;
            this.updateProjectionMatrix();
        }
        updateProjectionMatrix() {
            let A = this.near, Q = A * Math.tan(v1 * .5 * this.fov) / this.zoom, B = 2 * Q, E = this.aspect * B, I = -.5 * E, C = this.view;
            if (this.view !== null && this.view.enabled) {
                let {fullWidth: J, fullHeight: U} = C;
                I += C.offsetX * E / J, Q -= C.offsetY * B / U, E *= C.width / J, B *= C.height / U;
            }
            let K = this.filmOffset;
            if (K !== 0) I += A * K / this.getFilmWidth();
            this.projectionMatrix.makePerspective(I, I + E, Q, Q - B, A, this.far, this.coordinateSystem), 
            this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
        }
        toJSON(A) {
            let Q = super.toJSON(A);
            if (Q.object.fov = this.fov, Q.object.zoom = this.zoom, Q.object.near = this.near, 
            Q.object.far = this.far, Q.object.focus = this.focus, Q.object.aspect = this.aspect, 
            this.view !== null) Q.object.view = Object.assign({}, this.view);
            return Q.object.filmGauge = this.filmGauge, Q.object.filmOffset = this.filmOffset, 
            Q;
        }
    };
    Oq = class Oq extends qB {
        constructor(A, Q, B) {
            super();
            this.type = "CubeCamera", this.renderTarget = B, this.coordinateSystem = null, this.activeMipmapLevel = 0;
            let E = new RB(eK, AJ, A, Q);
            E.layers = this.layers, this.add(E);
            let I = new RB(eK, AJ, A, Q);
            I.layers = this.layers, this.add(I);
            let C = new RB(eK, AJ, A, Q);
            C.layers = this.layers, this.add(C);
            let K = new RB(eK, AJ, A, Q);
            K.layers = this.layers, this.add(K);
            let J = new RB(eK, AJ, A, Q);
            J.layers = this.layers, this.add(J);
            let U = new RB(eK, AJ, A, Q);
            U.layers = this.layers, this.add(U);
        }
        updateCoordinateSystem() {
            let A = this.coordinateSystem, Q = this.children.concat(), [B, E, I, C, K, J] = Q;
            for (let U of Q) this.remove(U);
            if (A === 2e3) B.up.set(0, 1, 0), B.lookAt(1, 0, 0), E.up.set(0, 1, 0), E.lookAt(-1, 0, 0), 
            I.up.set(0, 0, -1), I.lookAt(0, 1, 0), C.up.set(0, 0, 1), C.lookAt(0, -1, 0), K.up.set(0, 1, 0), 
            K.lookAt(0, 0, 1), J.up.set(0, 1, 0), J.lookAt(0, 0, -1); else if (A === 2001) B.up.set(0, -1, 0), 
            B.lookAt(-1, 0, 0), E.up.set(0, -1, 0), E.lookAt(1, 0, 0), I.up.set(0, 0, 1), I.lookAt(0, 1, 0), 
            C.up.set(0, 0, -1), C.lookAt(0, -1, 0), K.up.set(0, -1, 0), K.lookAt(0, 0, 1), J.up.set(0, -1, 0), 
            J.lookAt(0, 0, -1); else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + A);
            for (let U of Q) this.add(U), U.updateMatrixWorld();
        }
        update(A, Q) {
            if (this.parent === null) this.updateMatrixWorld();
            let {renderTarget: B, activeMipmapLevel: E} = this;
            if (this.coordinateSystem !== A.coordinateSystem) this.coordinateSystem = A.coordinateSystem, 
            this.updateCoordinateSystem();
            let [I, C, K, J, U, G] = this.children, H = A.getRenderTarget(), Z = A.getActiveCubeFace(), q = A.getActiveMipmapLevel(), Y = A.xr.enabled;
            A.xr.enabled = !1;
            let W = B.texture.generateMipmaps;
            B.texture.generateMipmaps = !1, A.setRenderTarget(B, 0, E), A.render(Q, I), A.setRenderTarget(B, 1, E), 
            A.render(Q, C), A.setRenderTarget(B, 2, E), A.render(Q, K), A.setRenderTarget(B, 3, E), 
            A.render(Q, J), A.setRenderTarget(B, 4, E), A.render(Q, U), B.texture.generateMipmaps = W, 
            A.setRenderTarget(B, 5, E), A.render(Q, G), A.setRenderTarget(H, Z, q), A.xr.enabled = Y, 
            B.texture.needsPMREMUpdate = !0;
        }
    };
    vG = class vG extends A0 {
        constructor(A, Q, B, E, I, C, K, J, U, G) {
            A = A !== void 0 ? A : [], Q = Q !== void 0 ? Q : 301;
            super(A, Q, B, E, I, C, K, J, U, G);
            this.isCubeTexture = !0, this.flipY = !1;
        }
        get images() {
            return this.image;
        }
        set images(A) {
            this.image = A;
        }
    };
    Mq = class Mq extends XB {
        constructor(A = 1, Q = {}) {
            super(A, A, Q);
            this.isWebGLCubeRenderTarget = !0;
            let B = {
                width: A,
                height: A,
                depth: 1
            }, E = [ B, B, B, B, B, B ];
            this.texture = new vG(E, Q.mapping, Q.wrapS, Q.wrapT, Q.magFilter, Q.minFilter, Q.format, Q.type, Q.anisotropy, Q.colorSpace), 
            this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = Q.generateMipmaps !== void 0 ? Q.generateMipmaps : !1, 
            this.texture.minFilter = Q.minFilter !== void 0 ? Q.minFilter : 1006;
        }
        fromEquirectangularTexture(A, Q) {
            this.texture.type = Q.type, this.texture.colorSpace = Q.colorSpace, this.texture.generateMipmaps = Q.generateMipmaps, 
            this.texture.minFilter = Q.minFilter, this.texture.magFilter = Q.magFilter;
            let B = {
                uniforms: {
                    tEquirect: {
                        value: null
                    }
                },
                vertexShader: `\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t`,
                fragmentShader: `\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t`
            }, E = new WJ(5, 5, 5), I = new fQ({
                name: "CubemapFromEquirect",
                uniforms: r8(B.uniforms),
                vertexShader: B.vertexShader,
                fragmentShader: B.fragmentShader,
                side: 1,
                blending: 0
            });
            I.uniforms.tEquirect.value = Q;
            let C = new OQ(E, I), K = Q.minFilter;
            if (Q.minFilter === 1008) Q.minFilter = 1006;
            return new Oq(1, 10, this).update(A, C), Q.minFilter = K, C.geometry.dispose(), 
            C.material.dispose(), this;
        }
        clear(A, Q, B, E) {
            let I = A.getRenderTarget();
            for (let C = 0; C < 6; C++) A.setRenderTarget(this, C), A.clear(Q, B, E);
            A.setRenderTarget(I);
        }
    };
    TB = class TB extends qB {
        constructor() {
            super();
            this.isGroup = !0, this.type = "Group";
        }
    };
    m4 = {
        type: "move"
    };
    rB = class rB extends qB {
        constructor() {
            super();
            if (this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, 
            this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new M0, 
            this.environmentIntensity = 1, this.environmentRotation = new M0, this.overrideMaterial = null, 
            typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
                detail: this
            }));
        }
        copy(A, Q) {
            if (super.copy(A, Q), A.background !== null) this.background = A.background.clone();
            if (A.environment !== null) this.environment = A.environment.clone();
            if (A.fog !== null) this.fog = A.fog.clone();
            if (this.backgroundBlurriness = A.backgroundBlurriness, this.backgroundIntensity = A.backgroundIntensity, 
            this.backgroundRotation.copy(A.backgroundRotation), this.environmentIntensity = A.environmentIntensity, 
            this.environmentRotation.copy(A.environmentRotation), A.overrideMaterial !== null) this.overrideMaterial = A.overrideMaterial.clone();
            return this.matrixAutoUpdate = A.matrixAutoUpdate, this;
        }
        toJSON(A) {
            let Q = super.toJSON(A);
            if (this.fog !== null) Q.object.fog = this.fog.toJSON();
            if (this.backgroundBlurriness > 0) Q.object.backgroundBlurriness = this.backgroundBlurriness;
            if (this.backgroundIntensity !== 1) Q.object.backgroundIntensity = this.backgroundIntensity;
            if (Q.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1) Q.object.environmentIntensity = this.environmentIntensity;
            return Q.object.environmentRotation = this.environmentRotation.toArray(), Q;
        }
    };
    new o;
    new o, new CB, new CB, new o, new SQ, new o, new f0, new SQ, new aC;
    new SQ, new SQ;
    new SQ, new SQ, new V0, new SQ, new OQ, new f0;
    SH = new o, o4 = new o, i4 = new _Q;
    c8 = new f0, JG = new o;
    qU = class qU extends LE {
        constructor(A) {
            super();
            this.isLineBasicMaterial = !0, this.type = "LineBasicMaterial", this.color = new pA(16777215), 
            this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", 
            this.fog = !0, this.setValues(A);
        }
        copy(A) {
            return super.copy(A), this.color.copy(A.color), this.map = A.map, this.linewidth = A.linewidth, 
            this.linecap = A.linecap, this.linejoin = A.linejoin, this.fog = A.fog, this;
        }
    };
    WG = new o, RG = new o, wX = new SQ, b1 = new aC, UG = new f0, TH = new o, PX = new o;
    FJ = class FJ extends qB {
        constructor(A = new sB, Q = new qU) {
            super();
            this.isLine = !0, this.type = "Line", this.geometry = A, this.material = Q, this.morphTargetDictionary = void 0, 
            this.morphTargetInfluences = void 0, this.updateMorphTargets();
        }
        copy(A, Q) {
            return super.copy(A, Q), this.material = Array.isArray(A.material) ? A.material.slice() : A.material, 
            this.geometry = A.geometry, this;
        }
        computeLineDistances() {
            let A = this.geometry;
            if (A.index === null) {
                let Q = A.attributes.position, B = [ 0 ];
                for (let E = 1, I = Q.count; E < I; E++) WG.fromBufferAttribute(Q, E - 1), RG.fromBufferAttribute(Q, E), 
                B[E] = B[E - 1], B[E] += WG.distanceTo(RG);
                A.setAttribute("lineDistance", new O0(B, 1));
            } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
            return this;
        }
        raycast(A, Q) {
            let B = this.geometry, E = this.matrixWorld, I = A.params.Line.threshold, C = B.drawRange;
            if (B.boundingSphere === null) B.computeBoundingSphere();
            if (UG.copy(B.boundingSphere), UG.applyMatrix4(E), UG.radius += I, A.ray.intersectsSphere(UG) === !1) return;
            wX.copy(E).invert(), b1.copy(A.ray).applyMatrix4(wX);
            let K = I / ((this.scale.x + this.scale.y + this.scale.z) / 3), J = K * K, U = this.isLineSegments ? 2 : 1, G = B.index, Z = B.attributes.position;
            if (G !== null) {
                let q = Math.max(0, C.start), Y = Math.min(G.count, C.start + C.count);
                for (let W = q, $ = Y - 1; W < $; W += U) {
                    let D = G.getX(W), R = G.getX(W + 1), N = GG(this, A, b1, J, D, R, W);
                    if (N) Q.push(N);
                }
                if (this.isLineLoop) {
                    let W = G.getX(Y - 1), $ = G.getX(q), D = GG(this, A, b1, J, W, $, Y - 1);
                    if (D) Q.push(D);
                }
            } else {
                let q = Math.max(0, C.start), Y = Math.min(Z.count, C.start + C.count);
                for (let W = q, $ = Y - 1; W < $; W += U) {
                    let D = GG(this, A, b1, J, W, W + 1, W);
                    if (D) Q.push(D);
                }
                if (this.isLineLoop) {
                    let W = GG(this, A, b1, J, Y - 1, q, Y - 1);
                    if (W) Q.push(W);
                }
            }
        }
        updateMorphTargets() {
            let Q = this.geometry.morphAttributes, B = Object.keys(Q);
            if (B.length > 0) {
                let E = Q[B[0]];
                if (E !== void 0) {
                    this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                    for (let I = 0, C = E.length; I < C; I++) {
                        let K = E[I].name || String(I);
                        this.morphTargetInfluences.push(0), this.morphTargetDictionary[K] = I;
                    }
                }
            }
        }
    };
    SX = new o, TX = new o;
    NJ = class NJ extends FJ {
        constructor(A, Q) {
            super(A, Q);
            this.isLineSegments = !0, this.type = "LineSegments";
        }
        computeLineDistances() {
            let A = this.geometry;
            if (A.index === null) {
                let Q = A.attributes.position, B = [];
                for (let E = 0, I = Q.count; E < I; E += 2) SX.fromBufferAttribute(Q, E), TX.fromBufferAttribute(Q, E + 1), 
                B[E] = E === 0 ? 0 : B[E - 1], B[E + 1] = B[E] + SX.distanceTo(TX);
                A.setAttribute("lineDistance", new O0(B, 1));
            } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
            return this;
        }
    };
    new SQ, new aC, new f0, new o;
    cG = class cG extends A0 {
        constructor(A, Q, B, E, I, C, K, J, U, G = 1026) {
            if (G !== 1026 && G !== 1027) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
            if (B === void 0 && G === 1026) B = 1014;
            if (B === void 0 && G === 1027) B = 1020;
            super(null, E, I, C, K, J, G, B, U);
            this.isDepthTexture = !0, this.image = {
                width: A,
                height: Q
            }, this.magFilter = K !== void 0 ? K : 1003, this.minFilter = J !== void 0 ? J : 1003, 
            this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
        }
        copy(A) {
            return super.copy(A), this.source = new CU(Object.assign({}, A.image)), this.compareFunction = A.compareFunction, 
            this;
        }
        toJSON(A) {
            let Q = super.toJSON(A);
            if (this.compareFunction !== null) Q.compareFunction = this.compareFunction;
            return Q;
        }
    };
    $U = class $U extends tE {
        constructor(A = 0, Q = 0, B = 1, E = 1, I = 0, C = Math.PI * 2, K = !1, J = 0) {
            super();
            this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = A, this.aY = Q, 
            this.xRadius = B, this.yRadius = E, this.aStartAngle = I, this.aEndAngle = C, this.aClockwise = K, 
            this.aRotation = J;
        }
        getPoint(A, Q = new kA) {
            let B = Q, E = Math.PI * 2, I = this.aEndAngle - this.aStartAngle, C = Math.abs(I) < Number.EPSILON;
            while (I < 0) I += E;
            while (I > E) I -= E;
            if (I < Number.EPSILON) if (C) I = 0; else I = E;
            if (this.aClockwise === !0 && !C) if (I === E) I = -E; else I -= E;
            let K = this.aStartAngle + A * I, J = this.aX + this.xRadius * Math.cos(K), U = this.aY + this.yRadius * Math.sin(K);
            if (this.aRotation !== 0) {
                let G = Math.cos(this.aRotation), H = Math.sin(this.aRotation), Z = J - this.aX, q = U - this.aY;
                J = Z * G - q * H + this.aX, U = Z * H + q * G + this.aY;
            }
            return B.set(J, U);
        }
        copy(A) {
            return super.copy(A), this.aX = A.aX, this.aY = A.aY, this.xRadius = A.xRadius, 
            this.yRadius = A.yRadius, this.aStartAngle = A.aStartAngle, this.aEndAngle = A.aEndAngle, 
            this.aClockwise = A.aClockwise, this.aRotation = A.aRotation, this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.aX = this.aX, A.aY = this.aY, A.xRadius = this.xRadius, A.yRadius = this.yRadius, 
            A.aStartAngle = this.aStartAngle, A.aEndAngle = this.aEndAngle, A.aClockwise = this.aClockwise, 
            A.aRotation = this.aRotation, A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.aX = A.aX, this.aY = A.aY, this.xRadius = A.xRadius, 
            this.yRadius = A.yRadius, this.aStartAngle = A.aStartAngle, this.aEndAngle = A.aEndAngle, 
            this.aClockwise = A.aClockwise, this.aRotation = A.aRotation, this;
        }
    };
    Lq = class Lq extends $U {
        constructor(A, Q, B, E, I, C) {
            super(A, Q, B, B, E, I, C);
            this.isArcCurve = !0, this.type = "ArcCurve";
        }
    };
    qG = new o, jH = new Vq, _H = new Vq, yH = new Vq;
    zq = class zq extends tE {
        constructor(A = [], Q = !1, B = "centripetal", E = .5) {
            super();
            this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = A, this.closed = Q, 
            this.curveType = B, this.tension = E;
        }
        getPoint(A, Q = new o) {
            let B = Q, E = this.points, I = E.length, C = (I - (this.closed ? 0 : 1)) * A, K = Math.floor(C), J = C - K;
            if (this.closed) K += K > 0 ? 0 : (Math.floor(Math.abs(K) / I) + 1) * I; else if (J === 0 && K === I - 1) K = I - 2, 
            J = 1;
            let U, G;
            if (this.closed || K > 0) U = E[(K - 1) % I]; else qG.subVectors(E[0], E[1]).add(E[0]), 
            U = qG;
            let H = E[K % I], Z = E[(K + 1) % I];
            if (this.closed || K + 2 < I) G = E[(K + 2) % I]; else qG.subVectors(E[I - 1], E[I - 2]).add(E[I - 1]), 
            G = qG;
            if (this.curveType === "centripetal" || this.curveType === "chordal") {
                let q = this.curveType === "chordal" ? .5 : .25, Y = Math.pow(U.distanceToSquared(H), q), W = Math.pow(H.distanceToSquared(Z), q), $ = Math.pow(Z.distanceToSquared(G), q);
                if (W < 1e-4) W = 1;
                if (Y < 1e-4) Y = W;
                if ($ < 1e-4) $ = W;
                jH.initNonuniformCatmullRom(U.x, H.x, Z.x, G.x, Y, W, $), _H.initNonuniformCatmullRom(U.y, H.y, Z.y, G.y, Y, W, $), 
                yH.initNonuniformCatmullRom(U.z, H.z, Z.z, G.z, Y, W, $);
            } else if (this.curveType === "catmullrom") jH.initCatmullRom(U.x, H.x, Z.x, G.x, this.tension), 
            _H.initCatmullRom(U.y, H.y, Z.y, G.y, this.tension), yH.initCatmullRom(U.z, H.z, Z.z, G.z, this.tension);
            return B.set(jH.calc(J), _H.calc(J), yH.calc(J)), B;
        }
        copy(A) {
            super.copy(A), this.points = [];
            for (let Q = 0, B = A.points.length; Q < B; Q++) {
                let E = A.points[Q];
                this.points.push(E.clone());
            }
            return this.closed = A.closed, this.curveType = A.curveType, this.tension = A.tension, 
            this;
        }
        toJSON() {
            let A = super.toJSON();
            A.points = [];
            for (let Q = 0, B = this.points.length; Q < B; Q++) {
                let E = this.points[Q];
                A.points.push(E.toArray());
            }
            return A.closed = this.closed, A.curveType = this.curveType, A.tension = this.tension, 
            A;
        }
        fromJSON(A) {
            super.fromJSON(A), this.points = [];
            for (let Q = 0, B = A.points.length; Q < B; Q++) {
                let E = A.points[Q];
                this.points.push((new o).fromArray(E));
            }
            return this.closed = A.closed, this.curveType = A.curveType, this.tension = A.tension, 
            this;
        }
    };
    lG = class lG extends tE {
        constructor(A = new kA, Q = new kA, B = new kA, E = new kA) {
            super();
            this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = A, this.v1 = Q, 
            this.v2 = B, this.v3 = E;
        }
        getPoint(A, Q = new kA) {
            let B = Q, E = this.v0, I = this.v1, C = this.v2, K = this.v3;
            return B.set(d1(A, E.x, I.x, C.x, K.x), d1(A, E.y, I.y, C.y, K.y)), B;
        }
        copy(A) {
            return super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), 
            this.v3.copy(A.v3), this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v0 = this.v0.toArray(), A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), 
            A.v3 = this.v3.toArray(), A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), 
            this.v3.fromArray(A.v3), this;
        }
    };
    kq = class kq extends tE {
        constructor(A = new o, Q = new o, B = new o, E = new o) {
            super();
            this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = A, this.v1 = Q, 
            this.v2 = B, this.v3 = E;
        }
        getPoint(A, Q = new o) {
            let B = Q, E = this.v0, I = this.v1, C = this.v2, K = this.v3;
            return B.set(d1(A, E.x, I.x, C.x, K.x), d1(A, E.y, I.y, C.y, K.y), d1(A, E.z, I.z, C.z, K.z)), 
            B;
        }
        copy(A) {
            return super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), 
            this.v3.copy(A.v3), this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v0 = this.v0.toArray(), A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), 
            A.v3 = this.v3.toArray(), A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), 
            this.v3.fromArray(A.v3), this;
        }
    };
    sG = class sG extends tE {
        constructor(A = new kA, Q = new kA) {
            super();
            this.isLineCurve = !0, this.type = "LineCurve", this.v1 = A, this.v2 = Q;
        }
        getPoint(A, Q = new kA) {
            let B = Q;
            if (A === 1) B.copy(this.v2); else B.copy(this.v2).sub(this.v1), B.multiplyScalar(A).add(this.v1);
            return B;
        }
        getPointAt(A, Q) {
            return this.getPoint(A, Q);
        }
        getTangent(A, Q = new kA) {
            return Q.subVectors(this.v2, this.v1).normalize();
        }
        getTangentAt(A, Q) {
            return this.getTangent(A, Q);
        }
        copy(A) {
            return super.copy(A), this.v1.copy(A.v1), this.v2.copy(A.v2), this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this;
        }
    };
    wq = class wq extends tE {
        constructor(A = new o, Q = new o) {
            super();
            this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = A, this.v2 = Q;
        }
        getPoint(A, Q = new o) {
            let B = Q;
            if (A === 1) B.copy(this.v2); else B.copy(this.v2).sub(this.v1), B.multiplyScalar(A).add(this.v1);
            return B;
        }
        getPointAt(A, Q) {
            return this.getPoint(A, Q);
        }
        getTangent(A, Q = new o) {
            return Q.subVectors(this.v2, this.v1).normalize();
        }
        getTangentAt(A, Q) {
            return this.getTangent(A, Q);
        }
        copy(A) {
            return super.copy(A), this.v1.copy(A.v1), this.v2.copy(A.v2), this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), this;
        }
    };
    oG = class oG extends tE {
        constructor(A = new kA, Q = new kA, B = new kA) {
            super();
            this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = A, 
            this.v1 = Q, this.v2 = B;
        }
        getPoint(A, Q = new kA) {
            let B = Q, E = this.v0, I = this.v1, C = this.v2;
            return B.set(u1(A, E.x, I.x, C.x), u1(A, E.y, I.y, C.y)), B;
        }
        copy(A) {
            return super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), 
            this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v0 = this.v0.toArray(), A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), 
            A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), 
            this;
        }
    };
    Pq = class Pq extends tE {
        constructor(A = new o, Q = new o, B = new o) {
            super();
            this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = A, 
            this.v1 = Q, this.v2 = B;
        }
        getPoint(A, Q = new o) {
            let B = Q, E = this.v0, I = this.v1, C = this.v2;
            return B.set(u1(A, E.x, I.x, C.x), u1(A, E.y, I.y, C.y), u1(A, E.z, I.z, C.z)), 
            B;
        }
        copy(A) {
            return super.copy(A), this.v0.copy(A.v0), this.v1.copy(A.v1), this.v2.copy(A.v2), 
            this;
        }
        toJSON() {
            let A = super.toJSON();
            return A.v0 = this.v0.toArray(), A.v1 = this.v1.toArray(), A.v2 = this.v2.toArray(), 
            A;
        }
        fromJSON(A) {
            return super.fromJSON(A), this.v0.fromArray(A.v0), this.v1.fromArray(A.v1), this.v2.fromArray(A.v2), 
            this;
        }
    };
    iG = class iG extends tE {
        constructor(A = []) {
            super();
            this.isSplineCurve = !0, this.type = "SplineCurve", this.points = A;
        }
        getPoint(A, Q = new kA) {
            let B = Q, E = this.points, I = (E.length - 1) * A, C = Math.floor(I), K = I - C, J = E[C === 0 ? C : C - 1], U = E[C], G = E[C > E.length - 2 ? E.length - 1 : C + 1], H = E[C > E.length - 3 ? E.length - 1 : C + 2];
            return B.set(yX(K, J.x, U.x, G.x, H.x), yX(K, J.y, U.y, G.y, H.y)), B;
        }
        copy(A) {
            super.copy(A), this.points = [];
            for (let Q = 0, B = A.points.length; Q < B; Q++) {
                let E = A.points[Q];
                this.points.push(E.clone());
            }
            return this;
        }
        toJSON() {
            let A = super.toJSON();
            A.points = [];
            for (let Q = 0, B = this.points.length; Q < B; Q++) {
                let E = this.points[Q];
                A.points.push(E.toArray());
            }
            return A;
        }
        fromJSON(A) {
            super.fromJSON(A), this.points = [];
            for (let Q = 0, B = A.points.length; Q < B; Q++) {
                let E = A.points[Q];
                this.points.push((new kA).fromArray(E));
            }
            return this;
        }
    };
    xX = Object.freeze({
        __proto__: null,
        ArcCurve: Lq,
        CatmullRomCurve3: zq,
        CubicBezierCurve: lG,
        CubicBezierCurve3: kq,
        EllipseCurve: $U,
        LineCurve: sG,
        LineCurve3: wq,
        QuadraticBezierCurve: oG,
        QuadraticBezierCurve3: Pq,
        SplineCurve: iG
    });
    0;
    QB = class QB extends sB {
        constructor(A = 1, Q = 1, B = 1, E = 1) {
            super();
            this.type = "PlaneGeometry", this.parameters = {
                width: A,
                height: Q,
                widthSegments: B,
                heightSegments: E
            };
            let I = A / 2, C = Q / 2, K = Math.floor(B), J = Math.floor(E), U = K + 1, G = J + 1, H = A / K, Z = Q / J, q = [], Y = [], W = [], $ = [];
            for (let D = 0; D < G; D++) {
                let R = D * Z - C;
                for (let N = 0; N < U; N++) {
                    let X = N * H - I;
                    Y.push(X, -R, 0), W.push(0, 0, 1), $.push(N / K), $.push(1 - D / J);
                }
            }
            for (let D = 0; D < J; D++) for (let R = 0; R < K; R++) {
                let N = R + U * D, X = R + U * (D + 1), F = R + 1 + U * (D + 1), P = R + 1 + U * D;
                q.push(N, X, P), q.push(X, F, P);
            }
            this.setIndex(q), this.setAttribute("position", new O0(Y, 3)), this.setAttribute("normal", new O0(W, 3)), 
            this.setAttribute("uv", new O0($, 2));
        }
        copy(A) {
            return super.copy(A), this.parameters = Object.assign({}, A.parameters), this;
        }
        static fromJSON(A) {
            return new QB(A.width, A.height, A.widthSegments, A.heightSegments);
        }
    };
    _I = class _I extends fQ {
        constructor(A) {
            super(A);
            this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial";
        }
    };
    Tq = class Tq extends LE {
        constructor(A) {
            super();
            this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = 3200, 
            this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, 
            this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(A);
        }
        copy(A) {
            return super.copy(A), this.depthPacking = A.depthPacking, this.map = A.map, this.alphaMap = A.alphaMap, 
            this.displacementMap = A.displacementMap, this.displacementScale = A.displacementScale, 
            this.displacementBias = A.displacementBias, this.wireframe = A.wireframe, this.wireframeLinewidth = A.wireframeLinewidth, 
            this;
        }
    };
    jq = class jq extends LE {
        constructor(A) {
            super();
            this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, 
            this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, 
            this.setValues(A);
        }
        copy(A) {
            return super.copy(A), this.map = A.map, this.alphaMap = A.alphaMap, this.displacementMap = A.displacementMap, 
            this.displacementScale = A.displacementScale, this.displacementBias = A.displacementBias, 
            this;
        }
    };
    _q = class _q extends tC {
        constructor(A, Q, B, E) {
            super(A, Q, B, E);
            this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, 
            this.DefaultSettings_ = {
                endingStart: 2400,
                endingEnd: 2400
            };
        }
        intervalChanged_(A, Q, B) {
            let E = this.parameterPositions, I = A - 2, C = A + 1, K = E[I], J = E[C];
            if (K === void 0) switch (this.getSettings_().endingStart) {
              case 2401:
                I = A, K = 2 * Q - B;
                break;

              case 2402:
                I = E.length - 2, K = Q + E[I] - E[I + 1];
                break;

              default:
                I = A, K = B;
            }
            if (J === void 0) switch (this.getSettings_().endingEnd) {
              case 2401:
                C = A, J = 2 * B - Q;
                break;

              case 2402:
                C = 1, J = B + E[1] - E[0];
                break;

              default:
                C = A - 1, J = Q;
            }
            let U = (B - Q) * .5, G = this.valueSize;
            this._weightPrev = U / (Q - K), this._weightNext = U / (J - B), this._offsetPrev = I * G, 
            this._offsetNext = C * G;
        }
        interpolate_(A, Q, B, E) {
            let I = this.resultBuffer, C = this.sampleValues, K = this.valueSize, J = A * K, U = J - K, G = this._offsetPrev, H = this._offsetNext, Z = this._weightPrev, q = this._weightNext, Y = (B - Q) / (E - Q), W = Y * Y, $ = W * Y, D = -Z * $ + 2 * Z * W - Z * Y, R = (1 + Z) * $ + (-1.5 - 2 * Z) * W + (-.5 + Z) * Y + 1, N = (-1 - q) * $ + (1.5 + q) * W + .5 * Y, X = q * $ - q * W;
            for (let F = 0; F !== K; ++F) I[F] = D * C[G + F] + R * C[U + F] + N * C[J + F] + X * C[H + F];
            return I;
        }
    };
    yq = class yq extends tC {
        constructor(A, Q, B, E) {
            super(A, Q, B, E);
        }
        interpolate_(A, Q, B, E) {
            let I = this.resultBuffer, C = this.sampleValues, K = this.valueSize, J = A * K, U = J - K, G = (B - Q) / (E - Q), H = 1 - G;
            for (let Z = 0; Z !== K; ++Z) I[Z] = C[U + Z] * H + C[J + Z] * G;
            return I;
        }
    };
    xq = class xq extends tC {
        constructor(A, Q, B, E) {
            super(A, Q, B, E);
        }
        interpolate_(A) {
            return this.copySampleValue_(A - 1);
        }
    };
    eE.prototype.TimeBufferType = Float32Array;
    eE.prototype.ValueBufferType = Float32Array;
    eE.prototype.DefaultInterpolation = 2301;
    eC = class eC extends eE {
        constructor(A, Q, B) {
            super(A, Q, B);
        }
    };
    eC.prototype.ValueTypeName = "bool";
    eC.prototype.ValueBufferType = Array;
    eC.prototype.DefaultInterpolation = 2300;
    eC.prototype.InterpolantFactoryMethodLinear = void 0;
    eC.prototype.InterpolantFactoryMethodSmooth = void 0;
    tG = class tG extends eE {};
    tG.prototype.ValueTypeName = "color";
    HC = class HC extends eE {};
    HC.prototype.ValueTypeName = "number";
    fq = class fq extends tC {
        constructor(A, Q, B, E) {
            super(A, Q, B, E);
        }
        interpolate_(A, Q, B, E) {
            let I = this.resultBuffer, C = this.sampleValues, K = this.valueSize, J = (B - Q) / (E - Q), U = A * K;
            for (let G = U + K; U !== G; U += 4) ME.slerpFlat(I, 0, C, U - K, C, U, J);
            return I;
        }
    };
    RC = class RC extends eE {
        InterpolantFactoryMethodLinear(A) {
            return new fq(this.times, this.values, this.getValueSize(), A);
        }
    };
    RC.prototype.ValueTypeName = "quaternion";
    RC.prototype.InterpolantFactoryMethodSmooth = void 0;
    A8 = class A8 extends eE {
        constructor(A, Q, B) {
            super(A, Q, B);
        }
    };
    A8.prototype.ValueTypeName = "string";
    A8.prototype.ValueBufferType = Array;
    A8.prototype.DefaultInterpolation = 2300;
    A8.prototype.InterpolantFactoryMethodLinear = void 0;
    A8.prototype.InterpolantFactoryMethodSmooth = void 0;
    qC = class qC extends eE {};
    qC.prototype.ValueTypeName = "vector";
    0;
    tF = new bq;
    t0.DEFAULT_MATERIAL_NAME = "__DEFAULT";
    0;
    (class eF extends Error {
        constructor(A, Q) {
            super(A);
            this.response = Q;
        }
    });
    new SQ, new o, new o;
    new SQ, new o, new o;
    Q8 = class Q8 extends jI {
        constructor(A = -1, Q = 1, B = 1, E = -1, I = .1, C = 2e3) {
            super();
            this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, 
            this.view = null, this.left = A, this.right = Q, this.top = B, this.bottom = E, 
            this.near = I, this.far = C, this.updateProjectionMatrix();
        }
        copy(A, Q) {
            return super.copy(A, Q), this.left = A.left, this.right = A.right, this.top = A.top, 
            this.bottom = A.bottom, this.near = A.near, this.far = A.far, this.zoom = A.zoom, 
            this.view = A.view === null ? null : Object.assign({}, A.view), this;
        }
        setViewOffset(A, Q, B, E, I, C) {
            if (this.view === null) this.view = {
                enabled: !0,
                fullWidth: 1,
                fullHeight: 1,
                offsetX: 0,
                offsetY: 0,
                width: 1,
                height: 1
            };
            this.view.enabled = !0, this.view.fullWidth = A, this.view.fullHeight = Q, this.view.offsetX = B, 
            this.view.offsetY = E, this.view.width = I, this.view.height = C, this.updateProjectionMatrix();
        }
        clearViewOffset() {
            if (this.view !== null) this.view.enabled = !1;
            this.updateProjectionMatrix();
        }
        updateProjectionMatrix() {
            let A = (this.right - this.left) / (2 * this.zoom), Q = (this.top - this.bottom) / (2 * this.zoom), B = (this.right + this.left) / 2, E = (this.top + this.bottom) / 2, I = B - A, C = B + A, K = E + Q, J = E - Q;
            if (this.view !== null && this.view.enabled) {
                let U = (this.right - this.left) / this.view.fullWidth / this.zoom, G = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
                I += U * this.view.offsetX, C = I + U * this.view.width, K -= G * this.view.offsetY, 
                J = K - G * this.view.height;
            }
            this.projectionMatrix.makeOrthographic(I, C, K, J, this.near, this.far, this.coordinateSystem), 
            this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
        }
        toJSON(A) {
            let Q = super.toJSON(A);
            if (Q.object.zoom = this.zoom, Q.object.left = this.left, Q.object.right = this.right, 
            Q.object.top = this.top, Q.object.bottom = this.bottom, Q.object.near = this.near, 
            Q.object.far = this.far, this.view !== null) Q.object.view = Object.assign({}, this.view);
            return Q;
        }
    };
    vq = class vq extends RB {
        constructor(A = []) {
            super();
            this.isArrayCamera = !0, this.cameras = A, this.index = 0;
        }
    };
    Mk = new RegExp("[" + gq + "]", "g"), uq = "[^" + gq + "]", Lk = "[^" + gq.replace("\\.", "") + "]", 
    Vk = /((?:WC+[\/:])*)/.source.replace("WC", uq), zk = /(WCOD+)?/.source.replace("WCOD", Lk), 
    kk = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", uq), wk = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", uq), 
    Pk = new RegExp("^" + Vk + zk + kk + wk + "$"), Sk = [ "material", "materials", "bones", "map" ];
    GB.Composite = E5;
    GB.prototype.BindingType = {
        Direct: 0,
        EntireArray: 1,
        ArrayElement: 2,
        HasFromToArray: 3
    };
    GB.prototype.Versioning = {
        None: 0,
        NeedsUpdate: 1,
        MatrixWorldNeedsUpdate: 2
    };
    GB.prototype.GetterByBindingType = [ GB.prototype._getValue_direct, GB.prototype._getValue_array, GB.prototype._getValue_arrayElement, GB.prototype._getValue_toArray ];
    GB.prototype.SetterByBindingTypeAndVersioning = [ [ GB.prototype._setValue_direct, GB.prototype._setValue_direct_setNeedsUpdate, GB.prototype._setValue_direct_setMatrixWorldNeedsUpdate ], [ GB.prototype._setValue_array, GB.prototype._setValue_array_setNeedsUpdate, GB.prototype._setValue_array_setMatrixWorldNeedsUpdate ], [ GB.prototype._setValue_arrayElement, GB.prototype._setValue_arrayElement_setNeedsUpdate, GB.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate ], [ GB.prototype._setValue_fromArray, GB.prototype._setValue_fromArray_setNeedsUpdate, GB.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate ] ];
    new Float32Array(1);
    if (typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
        detail: {
            revision: "174"
        }
    }));
    if (typeof window !== "undefined") if (window.__THREE__) console.warn("WARNING: Multiple instances of Three.js being imported."); else window.__THREE__ = "174";
});

function w5() {
    let A = null, Q = !1, B = null, E = null;
    function I(C, K) {
        B(C, K), E = A.requestAnimationFrame(I);
    }
    return {
        start: function() {
            if (Q === !0) return;
            if (B === null) return;
            E = A.requestAnimationFrame(I), Q = !0;
        },
        stop: function() {
            A.cancelAnimationFrame(E), Q = !1;
        },
        setAnimationLoop: function(C) {
            B = C;
        },
        setContext: function(C) {
            A = C;
        }
    };
}

function jk(A) {
    let Q = new WeakMap;
    function B(J, U) {
        let {array: G, usage: H} = J, Z = G.byteLength, q = A.createBuffer();
        A.bindBuffer(U, q), A.bufferData(U, G, H), J.onUploadCallback();
        let Y;
        if (G instanceof Float32Array) Y = A.FLOAT; else if (G instanceof Uint16Array) if (J.isFloat16BufferAttribute) Y = A.HALF_FLOAT; else Y = A.UNSIGNED_SHORT; else if (G instanceof Int16Array) Y = A.SHORT; else if (G instanceof Uint32Array) Y = A.UNSIGNED_INT; else if (G instanceof Int32Array) Y = A.INT; else if (G instanceof Int8Array) Y = A.BYTE; else if (G instanceof Uint8Array) Y = A.UNSIGNED_BYTE; else if (G instanceof Uint8ClampedArray) Y = A.UNSIGNED_BYTE; else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + G);
        return {
            buffer: q,
            type: Y,
            bytesPerElement: G.BYTES_PER_ELEMENT,
            version: J.version,
            size: Z
        };
    }
    function E(J, U, G) {
        let {array: H, updateRanges: Z} = U;
        if (A.bindBuffer(G, J), Z.length === 0) A.bufferSubData(G, 0, H); else {
            Z.sort((Y, W) => Y.start - W.start);
            let q = 0;
            for (let Y = 1; Y < Z.length; Y++) {
                let W = Z[q], $ = Z[Y];
                if ($.start <= W.start + W.count + 1) W.count = Math.max(W.count, $.start + $.count - W.start); else ++q, 
                Z[q] = $;
            }
            Z.length = q + 1;
            for (let Y = 0, W = Z.length; Y < W; Y++) {
                let $ = Z[Y];
                A.bufferSubData(G, $.start * H.BYTES_PER_ELEMENT, H, $.start, $.count);
            }
            U.clearUpdateRanges();
        }
        U.onUploadCallback();
    }
    function I(J) {
        if (J.isInterleavedBufferAttribute) J = J.data;
        return Q.get(J);
    }
    function C(J) {
        if (J.isInterleavedBufferAttribute) J = J.data;
        let U = Q.get(J);
        if (U) A.deleteBuffer(U.buffer), Q.delete(J);
    }
    function K(J, U) {
        if (J.isInterleavedBufferAttribute) J = J.data;
        if (J.isGLBufferAttribute) {
            let H = Q.get(J);
            if (!H || H.version < J.version) Q.set(J, {
                buffer: J.buffer,
                type: J.type,
                bytesPerElement: J.elementSize,
                version: J.version
            });
            return;
        }
        let G = Q.get(J);
        if (G === void 0) Q.set(J, B(J, U)); else if (G.version < J.version) {
            if (G.size !== J.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
            E(G.buffer, J, U), G.version = J.version;
        }
    }
    return {
        get: I,
        remove: C,
        update: K
    };
}

function qP(A, Q, B, E, I, C, K) {
    let G, H, J = new pA(0), U = C === !0 ? 0 : 1, Z = null, q = 0, Y = null;
    function W(X) {
        let F = X.isScene === !0 ? X.background : null;
        if (F && F.isTexture) F = (X.backgroundBlurriness > 0 ? B : Q).get(F);
        return F;
    }
    function $(X) {
        let F = !1, P = W(X);
        if (P === null) R(J, U); else if (P && P.isColor) R(P, 1), F = !0;
        let L = A.xr.getEnvironmentBlendMode();
        if (L === "additive") E.buffers.color.setClear(0, 0, 0, 1, K); else if (L === "alpha-blend") E.buffers.color.setClear(0, 0, 0, 0, K);
        if (A.autoClear || F) E.buffers.depth.setTest(!0), E.buffers.depth.setMask(!0), 
        E.buffers.color.setMask(!0), A.clear(A.autoClearColor, A.autoClearDepth, A.autoClearStencil);
    }
    function D(X, F) {
        let P = W(F);
        if (P && (P.isCubeTexture || P.mapping === n1)) {
            if (H === void 0) H = new OQ(new WJ(1, 1, 1), new fQ({
                name: "BackgroundCubeMaterial",
                uniforms: r8(yI.backgroundCube.uniforms),
                vertexShader: yI.backgroundCube.vertexShader,
                fragmentShader: yI.backgroundCube.fragmentShader,
                side: fE,
                depthTest: !1,
                depthWrite: !1,
                fog: !1
            })), H.geometry.deleteAttribute("normal"), H.geometry.deleteAttribute("uv"), H.onBeforeRender = function(L, z, T) {
                this.matrixWorld.copyPosition(T.matrixWorld);
            }, Object.defineProperty(H.material, "envMap", {
                get: function() {
                    return this.uniforms.envMap.value;
                }
            }), I.update(H);
            if (QK.copy(F.backgroundRotation), QK.x *= -1, QK.y *= -1, QK.z *= -1, P.isCubeTexture && P.isRenderTargetTexture === !1) QK.y *= -1, 
            QK.z *= -1;
            if (H.material.uniforms.envMap.value = P, H.material.uniforms.flipEnvMap.value = P.isCubeTexture && P.isRenderTargetTexture === !1 ? -1 : 1, 
            H.material.uniforms.backgroundBlurriness.value = F.backgroundBlurriness, H.material.uniforms.backgroundIntensity.value = F.backgroundIntensity, 
            H.material.uniforms.backgroundRotation.value.setFromMatrix4(HP.makeRotationFromEuler(QK)), 
            H.material.toneMapped = bQ.getTransfer(P.colorSpace) !== zB, Z !== P || q !== P.version || Y !== A.toneMapping) H.material.needsUpdate = !0, 
            Z = P, q = P.version, Y = A.toneMapping;
            H.layers.enableAll(), X.unshift(H, H.geometry, H.material, 0, 0, null);
        } else if (P && P.isTexture) {
            if (G === void 0) G = new OQ(new QB(2, 2), new fQ({
                name: "BackgroundMaterial",
                uniforms: r8(yI.background.uniforms),
                vertexShader: yI.background.vertexShader,
                fragmentShader: yI.background.fragmentShader,
                side: PI,
                depthTest: !1,
                depthWrite: !1,
                fog: !1
            })), G.geometry.deleteAttribute("normal"), Object.defineProperty(G.material, "map", {
                get: function() {
                    return this.uniforms.t2D.value;
                }
            }), I.update(G);
            if (G.material.uniforms.t2D.value = P, G.material.uniforms.backgroundIntensity.value = F.backgroundIntensity, 
            G.material.toneMapped = bQ.getTransfer(P.colorSpace) !== zB, P.matrixAutoUpdate === !0) P.updateMatrix();
            if (G.material.uniforms.uvTransform.value.copy(P.matrix), Z !== P || q !== P.version || Y !== A.toneMapping) G.material.needsUpdate = !0, 
            Z = P, q = P.version, Y = A.toneMapping;
            G.layers.enableAll(), X.unshift(G, G.geometry, G.material, 0, 0, null);
        }
    }
    function R(X, F) {
        X.getRGB(G9, Nq(A)), E.buffers.color.setClear(G9.r, G9.g, G9.b, F, K);
    }
    function N() {
        if (H !== void 0) H.geometry.dispose(), H.material.dispose(), H = void 0;
        if (G !== void 0) G.geometry.dispose(), G.material.dispose(), G = void 0;
    }
    return {
        getClearColor: function() {
            return J;
        },
        setClearColor: function(X, F = 1) {
            J.set(X), U = F, R(J, U);
        },
        getClearAlpha: function() {
            return U;
        },
        setClearAlpha: function(X) {
            U = X, R(J, U);
        },
        render: $,
        addToRenderList: D,
        dispose: N
    };
}

function YP(A, Q) {
    let B = A.getParameter(A.MAX_VERTEX_ATTRIBS), E = {}, I = q(null), C = I, K = !1;
    function J(O, x, j, h, p) {
        let i = !1, c = Z(h, j, x);
        if (C !== c) C = c, G(C.object);
        if (i = Y(O, h, j, p), i) W(O, h, j, p);
        if (p !== null) Q.update(p, A.ELEMENT_ARRAY_BUFFER);
        if (i || K) if (K = !1, F(O, x, j, h), p !== null) A.bindBuffer(A.ELEMENT_ARRAY_BUFFER, Q.get(p).buffer);
    }
    function U() {
        return A.createVertexArray();
    }
    function G(O) {
        return A.bindVertexArray(O);
    }
    function H(O) {
        return A.deleteVertexArray(O);
    }
    function Z(O, x, j) {
        let h = j.wireframe === !0, p = E[O.id];
        if (p === void 0) p = {}, E[O.id] = p;
        let i = p[x.id];
        if (i === void 0) i = {}, p[x.id] = i;
        let c = i[h];
        if (c === void 0) c = q(U()), i[h] = c;
        return c;
    }
    function q(O) {
        let x = [], j = [], h = [];
        for (let p = 0; p < B; p++) x[p] = 0, j[p] = 0, h[p] = 0;
        return {
            geometry: null,
            program: null,
            wireframe: !1,
            newAttributes: x,
            enabledAttributes: j,
            attributeDivisors: h,
            object: O,
            attributes: {},
            index: null
        };
    }
    function Y(O, x, j, h) {
        let p = C.attributes, i = x.attributes, c = 0, t = j.getAttributes();
        for (let a in t) if (t[a].location >= 0) {
            let g = p[a], OA = i[a];
            if (OA === void 0) {
                if (a === "instanceMatrix" && O.instanceMatrix) OA = O.instanceMatrix;
                if (a === "instanceColor" && O.instanceColor) OA = O.instanceColor;
            }
            if (g === void 0) return !0;
            if (g.attribute !== OA) return !0;
            if (OA && g.data !== OA.data) return !0;
            c++;
        }
        if (C.attributesNum !== c) return !0;
        if (C.index !== h) return !0;
        return !1;
    }
    function W(O, x, j, h) {
        let p = {}, i = x.attributes, c = 0, t = j.getAttributes();
        for (let a in t) if (t[a].location >= 0) {
            let g = i[a];
            if (g === void 0) {
                if (a === "instanceMatrix" && O.instanceMatrix) g = O.instanceMatrix;
                if (a === "instanceColor" && O.instanceColor) g = O.instanceColor;
            }
            let OA = {};
            if (OA.attribute = g, g && g.data) OA.data = g.data;
            p[a] = OA, c++;
        }
        C.attributes = p, C.attributesNum = c, C.index = h;
    }
    function $() {
        let O = C.newAttributes;
        for (let x = 0, j = O.length; x < j; x++) O[x] = 0;
    }
    function D(O) {
        R(O, 0);
    }
    function R(O, x) {
        let {newAttributes: j, enabledAttributes: h, attributeDivisors: p} = C;
        if (j[O] = 1, h[O] === 0) A.enableVertexAttribArray(O), h[O] = 1;
        if (p[O] !== x) A.vertexAttribDivisor(O, x), p[O] = x;
    }
    function N() {
        let {newAttributes: O, enabledAttributes: x} = C;
        for (let j = 0, h = x.length; j < h; j++) if (x[j] !== O[j]) A.disableVertexAttribArray(j), 
        x[j] = 0;
    }
    function X(O, x, j, h, p, i, c) {
        if (c === !0) A.vertexAttribIPointer(O, x, j, p, i); else A.vertexAttribPointer(O, x, j, h, p, i);
    }
    function F(O, x, j, h) {
        $();
        let p = h.attributes, i = j.getAttributes(), c = x.defaultAttributeValues;
        for (let t in i) {
            let a = i[t];
            if (a.location >= 0) {
                let KA = p[t];
                if (KA === void 0) {
                    if (t === "instanceMatrix" && O.instanceMatrix) KA = O.instanceMatrix;
                    if (t === "instanceColor" && O.instanceColor) KA = O.instanceColor;
                }
                if (KA !== void 0) {
                    let {normalized: g, itemSize: OA} = KA, PA = Q.get(KA);
                    if (PA === void 0) continue;
                    let {buffer: IA, type: XA, bytesPerElement: f} = PA, M = XA === A.INT || XA === A.UNSIGNED_INT || KA.gpuType === mH;
                    if (KA.isInterleavedBufferAttribute) {
                        let S = KA.data, s = S.stride, QA = KA.offset;
                        if (S.isInstancedInterleavedBuffer) {
                            for (let JA = 0; JA < a.locationSize; JA++) R(a.location + JA, S.meshPerAttribute);
                            if (O.isInstancedMesh !== !0 && h._maxInstanceCount === void 0) h._maxInstanceCount = S.meshPerAttribute * S.count;
                        } else for (let JA = 0; JA < a.locationSize; JA++) D(a.location + JA);
                        A.bindBuffer(A.ARRAY_BUFFER, IA);
                        for (let JA = 0; JA < a.locationSize; JA++) X(a.location + JA, OA / a.locationSize, XA, g, s * f, (QA + OA / a.locationSize * JA) * f, M);
                    } else {
                        if (KA.isInstancedBufferAttribute) {
                            for (let S = 0; S < a.locationSize; S++) R(a.location + S, KA.meshPerAttribute);
                            if (O.isInstancedMesh !== !0 && h._maxInstanceCount === void 0) h._maxInstanceCount = KA.meshPerAttribute * KA.count;
                        } else for (let S = 0; S < a.locationSize; S++) D(a.location + S);
                        A.bindBuffer(A.ARRAY_BUFFER, IA);
                        for (let S = 0; S < a.locationSize; S++) X(a.location + S, OA / a.locationSize, XA, g, OA * f, OA / a.locationSize * S * f, M);
                    }
                } else if (c !== void 0) {
                    let g = c[t];
                    if (g !== void 0) switch (g.length) {
                      case 2:
                        A.vertexAttrib2fv(a.location, g);
                        break;

                      case 3:
                        A.vertexAttrib3fv(a.location, g);
                        break;

                      case 4:
                        A.vertexAttrib4fv(a.location, g);
                        break;

                      default:
                        A.vertexAttrib1fv(a.location, g);
                    }
                }
            }
        }
        N();
    }
    function P() {
        T();
        for (let O in E) {
            let x = E[O];
            for (let j in x) {
                let h = x[j];
                for (let p in h) H(h[p].object), delete h[p];
                delete x[j];
            }
            delete E[O];
        }
    }
    function L(O) {
        if (E[O.id] === void 0) return;
        let x = E[O.id];
        for (let j in x) {
            let h = x[j];
            for (let p in h) H(h[p].object), delete h[p];
            delete x[j];
        }
        delete E[O.id];
    }
    function z(O) {
        for (let x in E) {
            let j = E[x];
            if (j[O.id] === void 0) continue;
            let h = j[O.id];
            for (let p in h) H(h[p].object), delete h[p];
            delete j[O.id];
        }
    }
    function T() {
        if (V(), K = !0, C === I) return;
        C = I, G(C.object);
    }
    function V() {
        I.geometry = null, I.program = null, I.wireframe = !1;
    }
    return {
        setup: J,
        reset: T,
        resetDefaultState: V,
        dispose: P,
        releaseStatesOfGeometry: L,
        releaseStatesOfProgram: z,
        initAttributes: $,
        enableAttribute: D,
        disableUnusedAttributes: N
    };
}

function $P(A, Q, B) {
    let E;
    function I(G) {
        E = G;
    }
    function C(G, H) {
        A.drawArrays(E, G, H), B.update(H, E, 1);
    }
    function K(G, H, Z) {
        if (Z === 0) return;
        A.drawArraysInstanced(E, G, H, Z), B.update(H, E, Z);
    }
    function J(G, H, Z) {
        if (Z === 0) return;
        Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(E, G, 0, H, 0, Z);
        let Y = 0;
        for (let W = 0; W < Z; W++) Y += H[W];
        B.update(Y, E, 1);
    }
    function U(G, H, Z, q) {
        if (Z === 0) return;
        let Y = Q.get("WEBGL_multi_draw");
        if (Y === null) for (let W = 0; W < G.length; W++) K(G[W], H[W], q[W]); else {
            Y.multiDrawArraysInstancedWEBGL(E, G, 0, H, 0, q, 0, Z);
            let W = 0;
            for (let $ = 0; $ < Z; $++) W += H[$] * q[$];
            B.update(W, E, 1);
        }
    }
    this.setMode = I, this.render = C, this.renderInstances = K, this.renderMultiDraw = J, 
    this.renderMultiDrawInstances = U;
}

function DP(A, Q, B, E) {
    let I;
    function C() {
        if (I !== void 0) return I;
        if (Q.has("EXT_texture_filter_anisotropic") === !0) {
            let z = Q.get("EXT_texture_filter_anisotropic");
            I = A.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        } else I = 0;
        return I;
    }
    function K(z) {
        if (z !== x0 && E.convert(z) !== A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT)) return !1;
        return !0;
    }
    function J(z) {
        let T = z === vB && (Q.has("EXT_color_buffer_half_float") || Q.has("EXT_color_buffer_float"));
        if (z !== L0 && E.convert(z) !== A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE) && z !== J0 && !T) return !1;
        return !0;
    }
    function U(z) {
        if (z === "highp") {
            if (A.getShaderPrecisionFormat(A.VERTEX_SHADER, A.HIGH_FLOAT).precision > 0 && A.getShaderPrecisionFormat(A.FRAGMENT_SHADER, A.HIGH_FLOAT).precision > 0) return "highp";
            z = "mediump";
        }
        if (z === "mediump") if (A.getShaderPrecisionFormat(A.VERTEX_SHADER, A.MEDIUM_FLOAT).precision > 0 && A.getShaderPrecisionFormat(A.FRAGMENT_SHADER, A.MEDIUM_FLOAT).precision > 0) return "mediump";
        return "lowp";
    }
    let G = B.precision !== void 0 ? B.precision : "highp", H = U(G);
    if (H !== G) console.warn("THREE.WebGLRenderer:", G, "not supported, using", H, "instead."), 
    G = H;
    let Z = B.logarithmicDepthBuffer === !0, q = B.reverseDepthBuffer === !0 && Q.has("EXT_clip_control"), Y = A.getParameter(A.MAX_TEXTURE_IMAGE_UNITS), W = A.getParameter(A.MAX_VERTEX_TEXTURE_IMAGE_UNITS), $ = A.getParameter(A.MAX_TEXTURE_SIZE), D = A.getParameter(A.MAX_CUBE_MAP_TEXTURE_SIZE), R = A.getParameter(A.MAX_VERTEX_ATTRIBS), N = A.getParameter(A.MAX_VERTEX_UNIFORM_VECTORS), X = A.getParameter(A.MAX_VARYING_VECTORS), F = A.getParameter(A.MAX_FRAGMENT_UNIFORM_VECTORS), P = W > 0, L = A.getParameter(A.MAX_SAMPLES);
    return {
        isWebGL2: !0,
        getMaxAnisotropy: C,
        getMaxPrecision: U,
        textureFormatReadable: K,
        textureTypeReadable: J,
        precision: G,
        logarithmicDepthBuffer: Z,
        reverseDepthBuffer: q,
        maxTextures: Y,
        maxVertexTextures: W,
        maxTextureSize: $,
        maxCubemapSize: D,
        maxAttributes: R,
        maxVertexUniforms: N,
        maxVaryings: X,
        maxFragmentUniforms: F,
        vertexTextures: P,
        maxSamples: L
    };
}

function WP(A) {
    let Q = this, B = null, E = 0, I = !1, C = !1, K = new qI, J = new _Q, U = {
        value: null,
        needsUpdate: !1
    };
    this.uniform = U, this.numPlanes = 0, this.numIntersection = 0, this.init = function(Z, q) {
        let Y = Z.length !== 0 || q || E !== 0 || I;
        return I = q, E = Z.length, Y;
    }, this.beginShadows = function() {
        C = !0, H(null);
    }, this.endShadows = function() {
        C = !1;
    }, this.setGlobalState = function(Z, q) {
        B = H(Z, q, 0);
    }, this.setState = function(Z, q, Y) {
        let {clippingPlanes: W, clipIntersection: $, clipShadows: D} = Z, R = A.get(Z);
        if (!I || W === null || W.length === 0 || C && !D) if (C) H(null); else G(); else {
            let N = C ? 0 : E, X = N * 4, F = R.clippingState || null;
            U.value = F, F = H(W, q, X, Y);
            for (let P = 0; P !== X; ++P) F[P] = B[P];
            R.clippingState = F, this.numIntersection = $ ? this.numPlanes : 0, this.numPlanes += N;
        }
    };
    function G() {
        if (U.value !== B) U.value = B, U.needsUpdate = E > 0;
        Q.numPlanes = E, Q.numIntersection = 0;
    }
    function H(Z, q, Y, W) {
        let $ = Z !== null ? Z.length : 0, D = null;
        if ($ !== 0) {
            if (D = U.value, W !== !0 || D === null) {
                let R = Y + $ * 4, N = q.matrixWorldInverse;
                if (J.getNormalMatrix(N), D === null || D.length < R) D = new Float32Array(R);
                for (let X = 0, F = Y; X !== $; ++X, F += 4) K.copy(Z[X]).applyMatrix4(N, J), K.normal.toArray(D, F), 
                D[F + 3] = K.constant;
            }
            U.value = D, U.needsUpdate = !0;
        }
        return Q.numPlanes = $, Q.numIntersection = 0, D;
    }
}

function RP(A) {
    let Q = new WeakMap;
    function B(K, J) {
        if (J === $I) K.mapping = KJ; else if (J === zG) K.mapping = o8;
        return K;
    }
    function E(K) {
        if (K && K.isTexture) {
            let J = K.mapping;
            if (J === $I || J === zG) if (Q.has(K)) {
                let U = Q.get(K).texture;
                return B(U, K.mapping);
            } else {
                let U = K.image;
                if (U && U.height > 0) {
                    let G = new Mq(U.height);
                    return G.fromEquirectangularTexture(A, K), Q.set(K, G), K.addEventListener("dispose", I), 
                    B(G.texture, K.mapping);
                } else return null;
            }
        }
        return K;
    }
    function I(K) {
        let J = K.target;
        J.removeEventListener("dispose", I);
        let U = Q.get(J);
        if (U !== void 0) Q.delete(J), U.dispose();
    }
    function C() {
        Q = new WeakMap;
    }
    return {
        get: E,
        dispose: C
    };
}

class nq {
    constructor(A) {
        this._renderer = A, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, 
        this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, 
        this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
    }
    fromScene(A, Q = 0, B = .1, E = 100, I = {}) {
        let {size: C = 256, position: K = XP} = I;
        cq = this._renderer.getRenderTarget(), lq = this._renderer.getActiveCubeFace(), 
        sq = this._renderer.getActiveMipmapLevel(), oq = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, 
        this._setSize(C);
        let J = this._allocateTargets();
        if (J.depthBuffer = !0, this._sceneToCubeUV(A, B, E, J, K), Q > 0) this._blur(J, 0, 0, Q);
        return this._applyPMREM(J), this._cleanup(J), J;
    }
    fromEquirectangular(A, Q = null) {
        return this._fromTexture(A, Q);
    }
    fromCubemap(A, Q = null) {
        return this._fromTexture(A, Q);
    }
    compileCubemapShader() {
        if (this._cubemapMaterial === null) this._cubemapMaterial = G5(), this._compileMaterial(this._cubemapMaterial);
    }
    compileEquirectangularShader() {
        if (this._equirectMaterial === null) this._equirectMaterial = U5(), this._compileMaterial(this._equirectMaterial);
    }
    dispose() {
        if (this._dispose(), this._cubemapMaterial !== null) this._cubemapMaterial.dispose();
        if (this._equirectMaterial !== null) this._equirectMaterial.dispose();
    }
    _setSize(A) {
        this._lodMax = Math.floor(Math.log2(A)), this._cubeSize = Math.pow(2, this._lodMax);
    }
    _dispose() {
        if (this._blurMaterial !== null) this._blurMaterial.dispose();
        if (this._pingPongRenderTarget !== null) this._pingPongRenderTarget.dispose();
        for (let A = 0; A < this._lodPlanes.length; A++) this._lodPlanes[A].dispose();
    }
    _cleanup(A) {
        this._renderer.setRenderTarget(cq, lq, sq), this._renderer.xr.enabled = oq, A.scissorTest = !1, 
        Z9(A, 0, 0, A.width, A.height);
    }
    _fromTexture(A, Q) {
        if (A.mapping === KJ || A.mapping === o8) this._setSize(A.image.length === 0 ? 16 : A.image[0].width || A.image[0].image.width); else this._setSize(A.image.width / 4);
        cq = this._renderer.getRenderTarget(), lq = this._renderer.getActiveCubeFace(), 
        sq = this._renderer.getActiveMipmapLevel(), oq = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
        let B = Q || this._allocateTargets();
        return this._textureToCubeUV(A, B), this._applyPMREM(B), this._cleanup(B), B;
    }
    _allocateTargets() {
        let A = 3 * Math.max(this._cubeSize, 112), Q = 4 * this._cubeSize, B = {
            magFilter: q0,
            minFilter: q0,
            generateMipmaps: !1,
            type: vB,
            format: x0,
            colorSpace: Q0,
            depthBuffer: !1
        }, E = J5(A, Q, B);
        if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== A || this._pingPongRenderTarget.height !== Q) {
            if (this._pingPongRenderTarget !== null) this._dispose();
            this._pingPongRenderTarget = J5(A, Q, B);
            let {_lodMax: I} = this;
            ({sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas} = FP(I)), 
            this._blurMaterial = NP(I, A, Q);
        }
        return E;
    }
    _compileMaterial(A) {
        let Q = new OQ(this._lodPlanes[0], A);
        this._renderer.compile(Q, mq);
    }
    _sceneToCubeUV(A, Q, B, E, I) {
        let J = new RB(90, 1, Q, B), U = [ 1, -1, 1, 1, 1, 1 ], G = [ 1, 1, 1, -1, -1, -1 ], H = this._renderer, Z = H.autoClear, q = H.toneMapping;
        H.getClearColor(C5), H.toneMapping = $C, H.autoClear = !1;
        let Y = new a0({
            name: "PMREM.Background",
            side: fE,
            depthWrite: !1,
            depthTest: !1
        }), W = new OQ(new WJ, Y), $ = !1, D = A.background;
        if (D) {
            if (D.isColor) Y.color.copy(D), A.background = null, $ = !0;
        } else Y.color.copy(C5), $ = !0;
        for (let R = 0; R < 6; R++) {
            let N = R % 3;
            if (N === 0) J.up.set(0, U[R], 0), J.position.set(I.x, I.y, I.z), J.lookAt(I.x + G[R], I.y, I.z); else if (N === 1) J.up.set(0, 0, U[R]), 
            J.position.set(I.x, I.y, I.z), J.lookAt(I.x, I.y + G[R], I.z); else J.up.set(0, U[R], 0), 
            J.position.set(I.x, I.y, I.z), J.lookAt(I.x, I.y, I.z + G[R]);
            let X = this._cubeSize;
            if (Z9(E, N * X, R > 2 ? X : 0, X, X), H.setRenderTarget(E), $) H.render(W, J);
            H.render(A, J);
        }
        W.geometry.dispose(), W.material.dispose(), H.toneMapping = q, H.autoClear = Z, 
        A.background = D;
    }
    _textureToCubeUV(A, Q) {
        let B = this._renderer, E = A.mapping === KJ || A.mapping === o8;
        if (E) {
            if (this._cubemapMaterial === null) this._cubemapMaterial = G5();
            this._cubemapMaterial.uniforms.flipEnvMap.value = A.isRenderTargetTexture === !1 ? -1 : 1;
        } else if (this._equirectMaterial === null) this._equirectMaterial = U5();
        let I = E ? this._cubemapMaterial : this._equirectMaterial, C = new OQ(this._lodPlanes[0], I), K = I.uniforms;
        K.envMap.value = A;
        let J = this._cubeSize;
        Z9(Q, 0, 0, 3 * J, 2 * J), B.setRenderTarget(Q), B.render(C, mq);
    }
    _applyPMREM(A) {
        let Q = this._renderer, B = Q.autoClear;
        Q.autoClear = !1;
        let E = this._lodPlanes.length;
        for (let I = 1; I < E; I++) {
            let C = Math.sqrt(this._sigmas[I] * this._sigmas[I] - this._sigmas[I - 1] * this._sigmas[I - 1]), K = K5[(E - I - 1) % K5.length];
            this._blur(A, I - 1, I, C, K);
        }
        Q.autoClear = B;
    }
    _blur(A, Q, B, E, I) {
        let C = this._pingPongRenderTarget;
        this._halfBlur(A, C, Q, B, E, "latitudinal", I), this._halfBlur(C, A, B, B, E, "longitudinal", I);
    }
    _halfBlur(A, Q, B, E, I, C, K) {
        let J = this._renderer, U = this._blurMaterial;
        if (C !== "latitudinal" && C !== "longitudinal") console.error("blur direction must be either latitudinal or longitudinal!");
        let G = 3, H = new OQ(this._lodPlanes[E], U), Z = U.uniforms, q = this._sizeLods[B] - 1, Y = isFinite(I) ? Math.PI / (2 * q) : 2 * Math.PI / (2 * IK - 1), W = I / Y, $ = isFinite(I) ? 1 + Math.floor(G * W) : IK;
        if ($ > IK) console.warn(`sigmaRadians, ${I}, is too large and will clip, as it requested ${$} samples when the maximum is set to ${IK}`);
        let D = [], R = 0;
        for (let L = 0; L < IK; ++L) {
            let z = L / W, T = Math.exp(-z * z / 2);
            if (D.push(T), L === 0) R += T; else if (L < $) R += 2 * T;
        }
        for (let L = 0; L < D.length; L++) D[L] = D[L] / R;
        if (Z.envMap.value = A.texture, Z.samples.value = $, Z.weights.value = D, Z.latitudinal.value = C === "latitudinal", 
        K) Z.poleAxis.value = K;
        let {_lodMax: N} = this;
        Z.dTheta.value = Y, Z.mipInt.value = N - B;
        let X = this._sizeLods[E], F = 3 * X * (E > N - zJ ? E - N + zJ : 0), P = 4 * (this._cubeSize - X);
        Z9(Q, F, P, 3 * X, 2 * X), J.setRenderTarget(Q), J.render(H, mq);
    }
}

function FP(A) {
    let Q = [], B = [], E = [], I = A, C = A - zJ + 1 + I5.length;
    for (let K = 0; K < C; K++) {
        let J = Math.pow(2, I);
        B.push(J);
        let U = 1 / J;
        if (K > A - zJ) U = I5[K - A + zJ - 1]; else if (K === 0) U = 0;
        E.push(U);
        let G = 1 / (J - 2), H = -G, Z = 1 + G, q = [ H, H, Z, H, Z, Z, H, H, Z, Z, H, Z ], Y = 6, W = 6, $ = 3, D = 2, R = 1, N = new Float32Array($ * W * Y), X = new Float32Array(D * W * Y), F = new Float32Array(R * W * Y);
        for (let L = 0; L < Y; L++) {
            let z = L % 3 * 2 / 3 - 1, T = L > 2 ? 0 : -1, V = [ z, T, 0, z + .6666666666666666, T, 0, z + .6666666666666666, T + 1, 0, z, T, 0, z + .6666666666666666, T + 1, 0, z, T + 1, 0 ];
            N.set(V, $ * W * L), X.set(q, D * W * L);
            let O = [ L, L, L, L, L, L ];
            F.set(O, R * W * L);
        }
        let P = new sB;
        if (P.setAttribute("position", new hQ(N, $)), P.setAttribute("uv", new hQ(X, D)), 
        P.setAttribute("faceIndex", new hQ(F, R)), Q.push(P), I > zJ) I--;
    }
    return {
        lodPlanes: Q,
        sizeLods: B,
        sigmas: E
    };
}

function J5(A, Q, B) {
    let E = new XB(A, Q, B);
    return E.texture.mapping = n1, E.texture.name = "PMREM.cubeUv", E.scissorTest = !0, 
    E;
}

function Z9(A, Q, B, E, I) {
    A.viewport.set(Q, B, E, I), A.scissor.set(Q, B, E, I);
}

function NP(A, Q, B) {
    let E = new Float32Array(IK), I = new o(0, 1, 0);
    return new fQ({
        name: "SphericalGaussianBlur",
        defines: {
            n: IK,
            CUBEUV_TEXEL_WIDTH: 1 / Q,
            CUBEUV_TEXEL_HEIGHT: 1 / B,
            CUBEUV_MAX_MIP: `${A}.0`
        },
        uniforms: {
            envMap: {
                value: null
            },
            samples: {
                value: 1
            },
            weights: {
                value: E
            },
            latitudinal: {
                value: !1
            },
            dTheta: {
                value: 0
            },
            mipInt: {
                value: 0
            },
            poleAxis: {
                value: I
            }
        },
        vertexShader: rq(),
        fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t`,
        blending: SI,
        depthTest: !1,
        depthWrite: !1
    });
}

function U5() {
    return new fQ({
        name: "EquirectangularToCubeUV",
        uniforms: {
            envMap: {
                value: null
            }
        },
        vertexShader: rq(),
        fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t`,
        blending: SI,
        depthTest: !1,
        depthWrite: !1
    });
}

function G5() {
    return new fQ({
        name: "CubemapToCubeUV",
        uniforms: {
            envMap: {
                value: null
            },
            flipEnvMap: {
                value: -1
            }
        },
        vertexShader: rq(),
        fragmentShader: `\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t`,
        blending: SI,
        depthTest: !1,
        depthWrite: !1
    });
}

function rq() {
    return `\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t`;
}

function OP(A) {
    let Q = new WeakMap, B = null;
    function E(J) {
        if (J && J.isTexture) {
            let U = J.mapping, G = U === $I || U === zG, H = U === KJ || U === o8;
            if (G || H) {
                let Z = Q.get(J), q = Z !== void 0 ? Z.texture.pmremVersion : 0;
                if (J.isRenderTargetTexture && J.pmremVersion !== q) {
                    if (B === null) B = new nq(A);
                    return Z = G ? B.fromEquirectangular(J, Z) : B.fromCubemap(J, Z), Z.texture.pmremVersion = J.pmremVersion, 
                    Q.set(J, Z), Z.texture;
                } else if (Z !== void 0) return Z.texture; else {
                    let Y = J.image;
                    if (G && Y && Y.height > 0 || H && Y && I(Y)) {
                        if (B === null) B = new nq(A);
                        return Z = G ? B.fromEquirectangular(J) : B.fromCubemap(J), Z.texture.pmremVersion = J.pmremVersion, 
                        Q.set(J, Z), J.addEventListener("dispose", C), Z.texture;
                    } else return null;
                }
            }
        }
        return J;
    }
    function I(J) {
        let U = 0, G = 6;
        for (let H = 0; H < G; H++) if (J[H] !== void 0) U++;
        return U === G;
    }
    function C(J) {
        let U = J.target;
        U.removeEventListener("dispose", C);
        let G = Q.get(U);
        if (G !== void 0) Q.delete(U), G.dispose();
    }
    function K() {
        if (Q = new WeakMap, B !== null) B.dispose(), B = null;
    }
    return {
        get: E,
        dispose: K
    };
}

function MP(A) {
    let Q = {};
    function B(E) {
        if (Q[E] !== void 0) return Q[E];
        let I;
        switch (E) {
          case "WEBGL_depth_texture":
            I = A.getExtension("WEBGL_depth_texture") || A.getExtension("MOZ_WEBGL_depth_texture") || A.getExtension("WEBKIT_WEBGL_depth_texture");
            break;

          case "EXT_texture_filter_anisotropic":
            I = A.getExtension("EXT_texture_filter_anisotropic") || A.getExtension("MOZ_EXT_texture_filter_anisotropic") || A.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
            break;

          case "WEBGL_compressed_texture_s3tc":
            I = A.getExtension("WEBGL_compressed_texture_s3tc") || A.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || A.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
            break;

          case "WEBGL_compressed_texture_pvrtc":
            I = A.getExtension("WEBGL_compressed_texture_pvrtc") || A.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
            break;

          default:
            I = A.getExtension(E);
        }
        return Q[E] = I, I;
    }
    return {
        has: function(E) {
            return B(E) !== null;
        },
        init: function() {
            B("EXT_color_buffer_float"), B("WEBGL_clip_cull_distance"), B("OES_texture_float_linear"), 
            B("EXT_color_buffer_half_float"), B("WEBGL_multisampled_render_to_texture"), B("WEBGL_render_shared_exponent");
        },
        get: function(E) {
            let I = B(E);
            if (I === null) nC("THREE.WebGLRenderer: " + E + " extension not supported.");
            return I;
        }
    };
}

function LP(A, Q, B, E) {
    let I = {}, C = new WeakMap;
    function K(Z) {
        let q = Z.target;
        if (q.index !== null) Q.remove(q.index);
        for (let W in q.attributes) Q.remove(q.attributes[W]);
        q.removeEventListener("dispose", K), delete I[q.id];
        let Y = C.get(q);
        if (Y) Q.remove(Y), C.delete(q);
        if (E.releaseStatesOfGeometry(q), q.isInstancedBufferGeometry === !0) delete q._maxInstanceCount;
        B.memory.geometries--;
    }
    function J(Z, q) {
        if (I[q.id] === !0) return q;
        return q.addEventListener("dispose", K), I[q.id] = !0, B.memory.geometries++, q;
    }
    function U(Z) {
        let q = Z.attributes;
        for (let Y in q) Q.update(q[Y], A.ARRAY_BUFFER);
    }
    function G(Z) {
        let q = [], Y = Z.index, W = Z.attributes.position, $ = 0;
        if (Y !== null) {
            let N = Y.array;
            $ = Y.version;
            for (let X = 0, F = N.length; X < F; X += 3) {
                let P = N[X + 0], L = N[X + 1], z = N[X + 2];
                q.push(P, L, L, z, z, P);
            }
        } else if (W !== void 0) {
            let N = W.array;
            $ = W.version;
            for (let X = 0, F = N.length / 3 - 1; X < F; X += 3) {
                let P = X + 0, L = X + 1, z = X + 2;
                q.push(P, L, L, z, z, P);
            }
        } else return;
        let D = new (Xq(q) ? hG : bG)(q, 1);
        D.version = $;
        let R = C.get(Z);
        if (R) Q.remove(R);
        C.set(Z, D);
    }
    function H(Z) {
        let q = C.get(Z);
        if (q) {
            let Y = Z.index;
            if (Y !== null) if (q.version < Y.version) G(Z);
        } else G(Z);
        return C.get(Z);
    }
    return {
        get: J,
        update: U,
        getWireframeAttribute: H
    };
}

function VP(A, Q, B) {
    let E;
    function I(q) {
        E = q;
    }
    let C, K;
    function J(q) {
        C = q.type, K = q.bytesPerElement;
    }
    function U(q, Y) {
        A.drawElements(E, Y, C, q * K), B.update(Y, E, 1);
    }
    function G(q, Y, W) {
        if (W === 0) return;
        A.drawElementsInstanced(E, Y, C, q * K, W), B.update(Y, E, W);
    }
    function H(q, Y, W) {
        if (W === 0) return;
        Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(E, Y, 0, C, q, 0, W);
        let D = 0;
        for (let R = 0; R < W; R++) D += Y[R];
        B.update(D, E, 1);
    }
    function Z(q, Y, W, $) {
        if (W === 0) return;
        let D = Q.get("WEBGL_multi_draw");
        if (D === null) for (let R = 0; R < q.length; R++) G(q[R] / K, Y[R], $[R]); else {
            D.multiDrawElementsInstancedWEBGL(E, Y, 0, C, q, 0, $, 0, W);
            let R = 0;
            for (let N = 0; N < W; N++) R += Y[N] * $[N];
            B.update(R, E, 1);
        }
    }
    this.setMode = I, this.setIndex = J, this.render = U, this.renderInstances = G, 
    this.renderMultiDraw = H, this.renderMultiDrawInstances = Z;
}

function zP(A) {
    let Q = {
        geometries: 0,
        textures: 0
    }, B = {
        frame: 0,
        calls: 0,
        triangles: 0,
        points: 0,
        lines: 0
    };
    function E(C, K, J) {
        switch (B.calls++, K) {
          case A.TRIANGLES:
            B.triangles += J * (C / 3);
            break;

          case A.LINES:
            B.lines += J * (C / 2);
            break;

          case A.LINE_STRIP:
            B.lines += J * (C - 1);
            break;

          case A.LINE_LOOP:
            B.lines += J * C;
            break;

          case A.POINTS:
            B.points += J * C;
            break;

          default:
            console.error("THREE.WebGLInfo: Unknown draw mode:", K);
            break;
        }
    }
    function I() {
        B.calls = 0, B.triangles = 0, B.points = 0, B.lines = 0;
    }
    return {
        memory: Q,
        render: B,
        programs: null,
        autoReset: !0,
        reset: I,
        update: E
    };
}

function kP(A, Q, B) {
    let E = new WeakMap, I = new CB;
    function C(K, J, U) {
        let G = K.morphTargetInfluences, H = J.morphAttributes.position || J.morphAttributes.normal || J.morphAttributes.color, Z = H !== void 0 ? H.length : 0, q = E.get(J);
        if (q === void 0 || q.count !== Z) {
            let V = function() {
                z.dispose(), E.delete(J), J.removeEventListener("dispose", V);
            };
            if (q !== void 0) q.texture.dispose();
            let Y = J.morphAttributes.position !== void 0, W = J.morphAttributes.normal !== void 0, $ = J.morphAttributes.color !== void 0, D = J.morphAttributes.position || [], R = J.morphAttributes.normal || [], N = J.morphAttributes.color || [], X = 0;
            if (Y === !0) X = 1;
            if (W === !0) X = 2;
            if ($ === !0) X = 3;
            let F = J.attributes.position.count * X, P = 1;
            if (F > Q.maxTextureSize) P = Math.ceil(F / Q.maxTextureSize), F = Q.maxTextureSize;
            let L = new Float32Array(F * P * 4 * Z), z = new xG(L, F, P, Z);
            z.type = J0, z.needsUpdate = !0;
            let T = X * 4;
            for (let O = 0; O < Z; O++) {
                let x = D[O], j = R[O], h = N[O], p = F * P * 4 * O;
                for (let i = 0; i < x.count; i++) {
                    let c = i * T;
                    if (Y === !0) I.fromBufferAttribute(x, i), L[p + c + 0] = I.x, L[p + c + 1] = I.y, 
                    L[p + c + 2] = I.z, L[p + c + 3] = 0;
                    if (W === !0) I.fromBufferAttribute(j, i), L[p + c + 4] = I.x, L[p + c + 5] = I.y, 
                    L[p + c + 6] = I.z, L[p + c + 7] = 0;
                    if ($ === !0) I.fromBufferAttribute(h, i), L[p + c + 8] = I.x, L[p + c + 9] = I.y, 
                    L[p + c + 10] = I.z, L[p + c + 11] = h.itemSize === 4 ? I.w : 1;
                }
            }
            q = {
                count: Z,
                texture: z,
                size: new kA(F, P)
            }, E.set(J, q), J.addEventListener("dispose", V);
        }
        if (K.isInstancedMesh === !0 && K.morphTexture !== null) U.getUniforms().setValue(A, "morphTexture", K.morphTexture, B); else {
            let Y = 0;
            for (let $ = 0; $ < G.length; $++) Y += G[$];
            let W = J.morphTargetsRelative ? 1 : 1 - Y;
            U.getUniforms().setValue(A, "morphTargetBaseInfluence", W), U.getUniforms().setValue(A, "morphTargetInfluences", G);
        }
        U.getUniforms().setValue(A, "morphTargetsTexture", q.texture, B), U.getUniforms().setValue(A, "morphTargetsTextureSize", q.size);
    }
    return {
        update: C
    };
}

function wP(A, Q, B, E) {
    let I = new WeakMap;
    function C(U) {
        let G = E.render.frame, H = U.geometry, Z = Q.get(U, H);
        if (I.get(Z) !== G) Q.update(Z), I.set(Z, G);
        if (U.isInstancedMesh) {
            if (U.hasEventListener("dispose", J) === !1) U.addEventListener("dispose", J);
            if (I.get(U) !== G) {
                if (B.update(U.instanceMatrix, A.ARRAY_BUFFER), U.instanceColor !== null) B.update(U.instanceColor, A.ARRAY_BUFFER);
                I.set(U, G);
            }
        }
        if (U.isSkinnedMesh) {
            let q = U.skeleton;
            if (I.get(q) !== G) q.update(), I.set(q, G);
        }
        return Z;
    }
    function K() {
        I = new WeakMap;
    }
    function J(U) {
        let G = U.target;
        if (G.removeEventListener("dispose", J), B.remove(G.instanceMatrix), G.instanceColor !== null) B.remove(G.instanceColor);
    }
    return {
        update: C,
        dispose: K
    };
}

function kJ(A, Q, B) {
    let E = A[0];
    if (E <= 0 || E > 0) return A;
    let I = Q * B, C = H5[I];
    if (C === void 0) C = new Float32Array(I), H5[I] = C;
    if (Q !== 0) {
        E.toArray(C, 0);
        for (let K = 1, J = 0; K !== Q; ++K) J += B, A[K].toArray(C, J);
    }
    return C;
}

function $0(A, Q) {
    if (A.length !== Q.length) return !1;
    for (let B = 0, E = A.length; B < E; B++) if (A[B] !== Q[B]) return !1;
    return !0;
}

function D0(A, Q) {
    for (let B = 0, E = Q.length; B < E; B++) A[B] = Q[B];
}

function q9(A, Q) {
    let B = q5[Q];
    if (B === void 0) B = new Int32Array(Q), q5[Q] = B;
    for (let E = 0; E !== Q; ++E) B[E] = A.allocateTextureUnit();
    return B;
}

function PP(A, Q) {
    let B = this.cache;
    if (B[0] === Q) return;
    A.uniform1f(this.addr, Q), B[0] = Q;
}

function SP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y) A.uniform2f(this.addr, Q.x, Q.y), B[0] = Q.x, 
        B[1] = Q.y;
    } else {
        if ($0(B, Q)) return;
        A.uniform2fv(this.addr, Q), D0(B, Q);
    }
}

function TP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z) A.uniform3f(this.addr, Q.x, Q.y, Q.z), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z;
    } else if (Q.r !== void 0) {
        if (B[0] !== Q.r || B[1] !== Q.g || B[2] !== Q.b) A.uniform3f(this.addr, Q.r, Q.g, Q.b), 
        B[0] = Q.r, B[1] = Q.g, B[2] = Q.b;
    } else {
        if ($0(B, Q)) return;
        A.uniform3fv(this.addr, Q), D0(B, Q);
    }
}

function jP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z || B[3] !== Q.w) A.uniform4f(this.addr, Q.x, Q.y, Q.z, Q.w), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z, B[3] = Q.w;
    } else {
        if ($0(B, Q)) return;
        A.uniform4fv(this.addr, Q), D0(B, Q);
    }
}

function _P(A, Q) {
    let B = this.cache, E = Q.elements;
    if (E === void 0) {
        if ($0(B, Q)) return;
        A.uniformMatrix2fv(this.addr, !1, Q), D0(B, Q);
    } else {
        if ($0(B, E)) return;
        D5.set(E), A.uniformMatrix2fv(this.addr, !1, D5), D0(B, E);
    }
}

function yP(A, Q) {
    let B = this.cache, E = Q.elements;
    if (E === void 0) {
        if ($0(B, Q)) return;
        A.uniformMatrix3fv(this.addr, !1, Q), D0(B, Q);
    } else {
        if ($0(B, E)) return;
        $5.set(E), A.uniformMatrix3fv(this.addr, !1, $5), D0(B, E);
    }
}

function xP(A, Q) {
    let B = this.cache, E = Q.elements;
    if (E === void 0) {
        if ($0(B, Q)) return;
        A.uniformMatrix4fv(this.addr, !1, Q), D0(B, Q);
    } else {
        if ($0(B, E)) return;
        Y5.set(E), A.uniformMatrix4fv(this.addr, !1, Y5), D0(B, E);
    }
}

function fP(A, Q) {
    let B = this.cache;
    if (B[0] === Q) return;
    A.uniform1i(this.addr, Q), B[0] = Q;
}

function bP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y) A.uniform2i(this.addr, Q.x, Q.y), B[0] = Q.x, 
        B[1] = Q.y;
    } else {
        if ($0(B, Q)) return;
        A.uniform2iv(this.addr, Q), D0(B, Q);
    }
}

function hP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z) A.uniform3i(this.addr, Q.x, Q.y, Q.z), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z;
    } else {
        if ($0(B, Q)) return;
        A.uniform3iv(this.addr, Q), D0(B, Q);
    }
}

function vP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z || B[3] !== Q.w) A.uniform4i(this.addr, Q.x, Q.y, Q.z, Q.w), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z, B[3] = Q.w;
    } else {
        if ($0(B, Q)) return;
        A.uniform4iv(this.addr, Q), D0(B, Q);
    }
}

function gP(A, Q) {
    let B = this.cache;
    if (B[0] === Q) return;
    A.uniform1ui(this.addr, Q), B[0] = Q;
}

function uP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y) A.uniform2ui(this.addr, Q.x, Q.y), B[0] = Q.x, 
        B[1] = Q.y;
    } else {
        if ($0(B, Q)) return;
        A.uniform2uiv(this.addr, Q), D0(B, Q);
    }
}

function dP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z) A.uniform3ui(this.addr, Q.x, Q.y, Q.z), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z;
    } else {
        if ($0(B, Q)) return;
        A.uniform3uiv(this.addr, Q), D0(B, Q);
    }
}

function pP(A, Q) {
    let B = this.cache;
    if (Q.x !== void 0) {
        if (B[0] !== Q.x || B[1] !== Q.y || B[2] !== Q.z || B[3] !== Q.w) A.uniform4ui(this.addr, Q.x, Q.y, Q.z, Q.w), 
        B[0] = Q.x, B[1] = Q.y, B[2] = Q.z, B[3] = Q.w;
    } else {
        if ($0(B, Q)) return;
        A.uniform4uiv(this.addr, Q), D0(B, Q);
    }
}

function mP(A, Q, B) {
    let E = this.cache, I = B.allocateTextureUnit();
    if (E[0] !== I) A.uniform1i(this.addr, I), E[0] = I;
    let C;
    if (this.type === A.SAMPLER_2D_SHADOW) Z5.compareFunction = Dq, C = Z5; else C = P5;
    B.setTexture2D(Q || C, I);
}

function cP(A, Q, B) {
    let E = this.cache, I = B.allocateTextureUnit();
    if (E[0] !== I) A.uniform1i(this.addr, I), E[0] = I;
    B.setTexture3D(Q || T5, I);
}

function lP(A, Q, B) {
    let E = this.cache, I = B.allocateTextureUnit();
    if (E[0] !== I) A.uniform1i(this.addr, I), E[0] = I;
    B.setTextureCube(Q || j5, I);
}

function sP(A, Q, B) {
    let E = this.cache, I = B.allocateTextureUnit();
    if (E[0] !== I) A.uniform1i(this.addr, I), E[0] = I;
    B.setTexture2DArray(Q || S5, I);
}

function oP(A) {
    switch (A) {
      case 5126:
        return PP;

      case 35664:
        return SP;

      case 35665:
        return TP;

      case 35666:
        return jP;

      case 35674:
        return _P;

      case 35675:
        return yP;

      case 35676:
        return xP;

      case 5124:
      case 35670:
        return fP;

      case 35667:
      case 35671:
        return bP;

      case 35668:
      case 35672:
        return hP;

      case 35669:
      case 35673:
        return vP;

      case 5125:
        return gP;

      case 36294:
        return uP;

      case 36295:
        return dP;

      case 36296:
        return pP;

      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return mP;

      case 35679:
      case 36299:
      case 36307:
        return cP;

      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return lP;

      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return sP;
    }
}

function iP(A, Q) {
    A.uniform1fv(this.addr, Q);
}

function nP(A, Q) {
    let B = kJ(Q, this.size, 2);
    A.uniform2fv(this.addr, B);
}

function aP(A, Q) {
    let B = kJ(Q, this.size, 3);
    A.uniform3fv(this.addr, B);
}

function rP(A, Q) {
    let B = kJ(Q, this.size, 4);
    A.uniform4fv(this.addr, B);
}

function tP(A, Q) {
    let B = kJ(Q, this.size, 4);
    A.uniformMatrix2fv(this.addr, !1, B);
}

function eP(A, Q) {
    let B = kJ(Q, this.size, 9);
    A.uniformMatrix3fv(this.addr, !1, B);
}

function AS(A, Q) {
    let B = kJ(Q, this.size, 16);
    A.uniformMatrix4fv(this.addr, !1, B);
}

function QS(A, Q) {
    A.uniform1iv(this.addr, Q);
}

function BS(A, Q) {
    A.uniform2iv(this.addr, Q);
}

function ES(A, Q) {
    A.uniform3iv(this.addr, Q);
}

function IS(A, Q) {
    A.uniform4iv(this.addr, Q);
}

function CS(A, Q) {
    A.uniform1uiv(this.addr, Q);
}

function KS(A, Q) {
    A.uniform2uiv(this.addr, Q);
}

function JS(A, Q) {
    A.uniform3uiv(this.addr, Q);
}

function US(A, Q) {
    A.uniform4uiv(this.addr, Q);
}

function GS(A, Q, B) {
    let E = this.cache, I = Q.length, C = q9(B, I);
    if (!$0(E, C)) A.uniform1iv(this.addr, C), D0(E, C);
    for (let K = 0; K !== I; ++K) B.setTexture2D(Q[K] || P5, C[K]);
}

function ZS(A, Q, B) {
    let E = this.cache, I = Q.length, C = q9(B, I);
    if (!$0(E, C)) A.uniform1iv(this.addr, C), D0(E, C);
    for (let K = 0; K !== I; ++K) B.setTexture3D(Q[K] || T5, C[K]);
}

function HS(A, Q, B) {
    let E = this.cache, I = Q.length, C = q9(B, I);
    if (!$0(E, C)) A.uniform1iv(this.addr, C), D0(E, C);
    for (let K = 0; K !== I; ++K) B.setTextureCube(Q[K] || j5, C[K]);
}

function qS(A, Q, B) {
    let E = this.cache, I = Q.length, C = q9(B, I);
    if (!$0(E, C)) A.uniform1iv(this.addr, C), D0(E, C);
    for (let K = 0; K !== I; ++K) B.setTexture2DArray(Q[K] || S5, C[K]);
}

function YS(A) {
    switch (A) {
      case 5126:
        return iP;

      case 35664:
        return nP;

      case 35665:
        return aP;

      case 35666:
        return rP;

      case 35674:
        return tP;

      case 35675:
        return eP;

      case 35676:
        return AS;

      case 5124:
      case 35670:
        return QS;

      case 35667:
      case 35671:
        return BS;

      case 35668:
      case 35672:
        return ES;

      case 35669:
      case 35673:
        return IS;

      case 5125:
        return CS;

      case 36294:
        return KS;

      case 36295:
        return JS;

      case 36296:
        return US;

      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return GS;

      case 35679:
      case 36299:
      case 36307:
        return ZS;

      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return HS;

      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return qS;
    }
}

class _5 {
    constructor(A, Q, B) {
        this.id = A, this.addr = B, this.cache = [], this.type = Q.type, this.setValue = oP(Q.type);
    }
}

class y5 {
    constructor(A, Q, B) {
        this.id = A, this.addr = B, this.cache = [], this.type = Q.type, this.size = Q.size, 
        this.setValue = YS(Q.type);
    }
}

class x5 {
    constructor(A) {
        this.id = A, this.seq = [], this.map = {};
    }
    setValue(A, Q, B) {
        let E = this.seq;
        for (let I = 0, C = E.length; I !== C; ++I) {
            let K = E[I];
            K.setValue(A, Q[K.id], B);
        }
    }
}

function W5(A, Q) {
    A.seq.push(Q), A.map[Q.id] = Q;
}

function $S(A, Q, B) {
    let E = A.name, I = E.length;
    iq.lastIndex = 0;
    while (!0) {
        let C = iq.exec(E), K = iq.lastIndex, J = C[1], U = C[2] === "]", G = C[3];
        if (U) J |= 0;
        if (G === void 0 || G === "[" && K + 2 === I) {
            W5(B, G === void 0 ? new _5(J, A, Q) : new y5(J, A, Q));
            break;
        } else {
            let Z = B.map[J];
            if (Z === void 0) Z = new x5(J), W5(B, Z);
            B = Z;
        }
    }
}

class RU {
    constructor(A, Q) {
        this.seq = [], this.map = {};
        let B = A.getProgramParameter(Q, A.ACTIVE_UNIFORMS);
        for (let E = 0; E < B; ++E) {
            let I = A.getActiveUniform(Q, E), C = A.getUniformLocation(Q, I.name);
            $S(I, C, this);
        }
    }
    setValue(A, Q, B, E) {
        let I = this.map[Q];
        if (I !== void 0) I.setValue(A, B, E);
    }
    setOptional(A, Q, B) {
        let E = Q[B];
        if (E !== void 0) this.setValue(A, B, E);
    }
    static upload(A, Q, B, E) {
        for (let I = 0, C = Q.length; I !== C; ++I) {
            let K = Q[I], J = B[K.id];
            if (J.needsUpdate !== !1) K.setValue(A, J.value, E);
        }
    }
    static seqWithValue(A, Q) {
        let B = [];
        for (let E = 0, I = A.length; E !== I; ++E) {
            let C = A[E];
            if (C.id in Q) B.push(C);
        }
        return B;
    }
}

function R5(A, Q, B) {
    let E = A.createShader(Q);
    return A.shaderSource(E, B), A.compileShader(E), E;
}

function RS(A, Q) {
    let B = A.split(`\n`), E = [], I = Math.max(Q - 6, 0), C = Math.min(Q + 6, B.length);
    for (let K = I; K < C; K++) {
        let J = K + 1;
        E.push(`${J === Q ? ">" : " "} ${J}: ${B[K]}`);
    }
    return E.join(`\n`);
}

function XS(A) {
    bQ._getMatrix(X5, bQ.workingColorSpace, A);
    let Q = `mat3( ${X5.elements.map(B => B.toFixed(4))} )`;
    switch (bQ.getTransfer(A)) {
      case yG:
        return [ Q, "LinearTransferOETF" ];

      case zB:
        return [ Q, "sRGBTransferOETF" ];

      default:
        return console.warn("THREE.WebGLProgram: Unsupported color space: ", A), [ Q, "LinearTransferOETF" ];
    }
}

function F5(A, Q, B) {
    let E = A.getShaderParameter(Q, A.COMPILE_STATUS), I = A.getShaderInfoLog(Q).trim();
    if (E && I === "") return "";
    let C = /ERROR: 0:(\d+)/.exec(I);
    if (C) {
        let K = parseInt(C[1]);
        return B.toUpperCase() + `\n\n` + I + `\n\n` + RS(A.getShaderSource(Q), K);
    } else return I;
}

function FS(A, Q) {
    let B = XS(Q);
    return [ `vec4 ${A}( vec4 value ) {`, `\treturn ${B[1]}( vec4( value.rgb * ${B[0]}, value.a ) );`, "}" ].join(`\n`);
}

function NS(A, Q) {
    let B;
    switch (Q) {
      case WF:
        B = "Linear";
        break;

      case RF:
        B = "Reinhard";
        break;

      case XF:
        B = "Cineon";
        break;

      case FF:
        B = "ACESFilmic";
        break;

      case OF:
        B = "AgX";
        break;

      case MF:
        B = "Neutral";
        break;

      case NF:
        B = "Custom";
        break;

      default:
        console.warn("THREE.WebGLProgram: Unsupported toneMapping:", Q), B = "Linear";
    }
    return "vec3 " + A + "( vec3 color ) { return " + B + "ToneMapping( color ); }";
}

function OS() {
    bQ.getLuminanceCoefficients(H9);
    let A = H9.x.toFixed(4), Q = H9.y.toFixed(4), B = H9.z.toFixed(4);
    return [ "float luminance( const in vec3 rgb ) {", `\tconst vec3 weights = vec3( ${A}, ${Q}, ${B} );`, "\treturn dot( weights, rgb );", "}" ].join(`\n`);
}

function MS(A) {
    return [ A.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", A.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "" ].filter(WU).join(`\n`);
}

function LS(A) {
    let Q = [];
    for (let B in A) {
        let E = A[B];
        if (E === !1) continue;
        Q.push("#define " + B + " " + E);
    }
    return Q.join(`\n`);
}

function VS(A, Q) {
    let B = {}, E = A.getProgramParameter(Q, A.ACTIVE_ATTRIBUTES);
    for (let I = 0; I < E; I++) {
        let C = A.getActiveAttrib(Q, I), K = C.name, J = 1;
        if (C.type === A.FLOAT_MAT2) J = 2;
        if (C.type === A.FLOAT_MAT3) J = 3;
        if (C.type === A.FLOAT_MAT4) J = 4;
        B[K] = {
            type: C.type,
            location: A.getAttribLocation(Q, K),
            locationSize: J
        };
    }
    return B;
}

function WU(A) {
    return A !== "";
}

function N5(A, Q) {
    let B = Q.numSpotLightShadows + Q.numSpotLightMaps - Q.numSpotLightShadowsWithMaps;
    return A.replace(/NUM_DIR_LIGHTS/g, Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g, Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, B).replace(/NUM_RECT_AREA_LIGHTS/g, Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g, Q.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, Q.numPointLightShadows);
}

function O5(A, Q) {
    return A.replace(/NUM_CLIPPING_PLANES/g, Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, Q.numClippingPlanes - Q.numClipIntersection);
}

function aq(A) {
    return A.replace(zS, wS);
}

function wS(A, Q) {
    let B = TQ[Q];
    if (B === void 0) {
        let E = kS.get(Q);
        if (E !== void 0) B = TQ[E], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', Q, E); else throw new Error("Can not resolve #include <" + Q + ">");
    }
    return aq(B);
}

function M5(A) {
    return A.replace(PS, SS);
}

function SS(A, Q, B, E) {
    let I = "";
    for (let C = parseInt(Q); C < parseInt(B); C++) I += E.replace(/\[\s*i\s*\]/g, "[ " + C + " ]").replace(/UNROLLED_LOOP_INDEX/g, C);
    return I;
}

function L5(A) {
    let Q = `precision ${A.precision} float;\n\tprecision ${A.precision} int;\n\tprecision ${A.precision} sampler2D;\n\tprecision ${A.precision} samplerCube;\n\tprecision ${A.precision} sampler3D;\n\tprecision ${A.precision} sampler2DArray;\n\tprecision ${A.precision} sampler2DShadow;\n\tprecision ${A.precision} samplerCubeShadow;\n\tprecision ${A.precision} sampler2DArrayShadow;\n\tprecision ${A.precision} isampler2D;\n\tprecision ${A.precision} isampler3D;\n\tprecision ${A.precision} isamplerCube;\n\tprecision ${A.precision} isampler2DArray;\n\tprecision ${A.precision} usampler2D;\n\tprecision ${A.precision} usampler3D;\n\tprecision ${A.precision} usamplerCube;\n\tprecision ${A.precision} usampler2DArray;\n\t`;
    if (A.precision === "highp") Q += `\n#define HIGH_PRECISION`; else if (A.precision === "mediump") Q += `\n#define MEDIUM_PRECISION`; else if (A.precision === "lowp") Q += `\n#define LOW_PRECISION`;
    return Q;
}

function TS(A) {
    let Q = "SHADOWMAP_TYPE_BASIC";
    if (A.shadowMapType === uH) Q = "SHADOWMAP_TYPE_PCF"; else if (A.shadowMapType === sX) Q = "SHADOWMAP_TYPE_PCF_SOFT"; else if (A.shadowMapType === wI) Q = "SHADOWMAP_TYPE_VSM";
    return Q;
}

function jS(A) {
    let Q = "ENVMAP_TYPE_CUBE";
    if (A.envMap) switch (A.envMapMode) {
      case KJ:
      case o8:
        Q = "ENVMAP_TYPE_CUBE";
        break;

      case n1:
        Q = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
    return Q;
}

function _S(A) {
    let Q = "ENVMAP_MODE_REFLECTION";
    if (A.envMap) switch (A.envMapMode) {
      case o8:
        Q = "ENVMAP_MODE_REFRACTION";
        break;
    }
    return Q;
}

function yS(A) {
    let Q = "ENVMAP_BLENDING_NONE";
    if (A.envMap) switch (A.combine) {
      case YF:
        Q = "ENVMAP_BLENDING_MULTIPLY";
        break;

      case $F:
        Q = "ENVMAP_BLENDING_MIX";
        break;

      case DF:
        Q = "ENVMAP_BLENDING_ADD";
        break;
    }
    return Q;
}

function xS(A) {
    let Q = A.envMapCubeUVHeight;
    if (Q === null) return null;
    let B = Math.log2(Q) - 2, E = 1 / Q;
    return {
        texelWidth: 1 / (3 * Math.max(Math.pow(2, B), 112)),
        texelHeight: E,
        maxMip: B
    };
}

function fS(A, Q, B, E) {
    let D, R, I = A.getContext(), C = B.defines, K = B.vertexShader, J = B.fragmentShader, U = TS(B), G = jS(B), H = _S(B), Z = yS(B), q = xS(B), Y = MS(B), W = LS(C), $ = I.createProgram(), N = B.glslVersion ? "#version " + B.glslVersion + `\n` : "";
    if (B.isRawShaderMaterial) {
        if (D = [ "#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, W ].filter(WU).join(`\n`), 
        D.length > 0) D += `\n`;
        if (R = [ "#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, W ].filter(WU).join(`\n`), 
        R.length > 0) R += `\n`;
    } else D = [ L5(B), "#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, W, B.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", B.batching ? "#define USE_BATCHING" : "", B.batchingColor ? "#define USE_BATCHING_COLOR" : "", B.instancing ? "#define USE_INSTANCING" : "", B.instancingColor ? "#define USE_INSTANCING_COLOR" : "", B.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", B.useFog && B.fog ? "#define USE_FOG" : "", B.useFog && B.fogExp2 ? "#define FOG_EXP2" : "", B.map ? "#define USE_MAP" : "", B.envMap ? "#define USE_ENVMAP" : "", B.envMap ? "#define " + H : "", B.lightMap ? "#define USE_LIGHTMAP" : "", B.aoMap ? "#define USE_AOMAP" : "", B.bumpMap ? "#define USE_BUMPMAP" : "", B.normalMap ? "#define USE_NORMALMAP" : "", B.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", B.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", B.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", B.emissiveMap ? "#define USE_EMISSIVEMAP" : "", B.anisotropy ? "#define USE_ANISOTROPY" : "", B.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", B.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", B.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", B.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", B.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", B.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", B.specularMap ? "#define USE_SPECULARMAP" : "", B.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", B.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", B.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", B.metalnessMap ? "#define USE_METALNESSMAP" : "", B.alphaMap ? "#define USE_ALPHAMAP" : "", B.alphaHash ? "#define USE_ALPHAHASH" : "", B.transmission ? "#define USE_TRANSMISSION" : "", B.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", B.thicknessMap ? "#define USE_THICKNESSMAP" : "", B.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", B.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", B.mapUv ? "#define MAP_UV " + B.mapUv : "", B.alphaMapUv ? "#define ALPHAMAP_UV " + B.alphaMapUv : "", B.lightMapUv ? "#define LIGHTMAP_UV " + B.lightMapUv : "", B.aoMapUv ? "#define AOMAP_UV " + B.aoMapUv : "", B.emissiveMapUv ? "#define EMISSIVEMAP_UV " + B.emissiveMapUv : "", B.bumpMapUv ? "#define BUMPMAP_UV " + B.bumpMapUv : "", B.normalMapUv ? "#define NORMALMAP_UV " + B.normalMapUv : "", B.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + B.displacementMapUv : "", B.metalnessMapUv ? "#define METALNESSMAP_UV " + B.metalnessMapUv : "", B.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + B.roughnessMapUv : "", B.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + B.anisotropyMapUv : "", B.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + B.clearcoatMapUv : "", B.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + B.clearcoatNormalMapUv : "", B.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + B.clearcoatRoughnessMapUv : "", B.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + B.iridescenceMapUv : "", B.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + B.iridescenceThicknessMapUv : "", B.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + B.sheenColorMapUv : "", B.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + B.sheenRoughnessMapUv : "", B.specularMapUv ? "#define SPECULARMAP_UV " + B.specularMapUv : "", B.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + B.specularColorMapUv : "", B.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + B.specularIntensityMapUv : "", B.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + B.transmissionMapUv : "", B.thicknessMapUv ? "#define THICKNESSMAP_UV " + B.thicknessMapUv : "", B.vertexTangents && B.flatShading === !1 ? "#define USE_TANGENT" : "", B.vertexColors ? "#define USE_COLOR" : "", B.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", B.vertexUv1s ? "#define USE_UV1" : "", B.vertexUv2s ? "#define USE_UV2" : "", B.vertexUv3s ? "#define USE_UV3" : "", B.pointsUvs ? "#define USE_POINTS_UV" : "", B.flatShading ? "#define FLAT_SHADED" : "", B.skinning ? "#define USE_SKINNING" : "", B.morphTargets ? "#define USE_MORPHTARGETS" : "", B.morphNormals && B.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", B.morphColors ? "#define USE_MORPHCOLORS" : "", B.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + B.morphTextureStride : "", B.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + B.morphTargetsCount : "", B.doubleSided ? "#define DOUBLE_SIDED" : "", B.flipSided ? "#define FLIP_SIDED" : "", B.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", B.shadowMapEnabled ? "#define " + U : "", B.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", B.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", B.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", B.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "\tattribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "\tattribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "\tuniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "\tattribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "\tattribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "\tattribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "\tattribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "\tattribute vec4 color;", "#elif defined( USE_COLOR )", "\tattribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "\tattribute vec4 skinIndex;", "\tattribute vec4 skinWeight;", "#endif", `\n` ].filter(WU).join(`\n`), 
    R = [ L5(B), "#define SHADER_TYPE " + B.shaderType, "#define SHADER_NAME " + B.shaderName, W, B.useFog && B.fog ? "#define USE_FOG" : "", B.useFog && B.fogExp2 ? "#define FOG_EXP2" : "", B.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", B.map ? "#define USE_MAP" : "", B.matcap ? "#define USE_MATCAP" : "", B.envMap ? "#define USE_ENVMAP" : "", B.envMap ? "#define " + G : "", B.envMap ? "#define " + H : "", B.envMap ? "#define " + Z : "", q ? "#define CUBEUV_TEXEL_WIDTH " + q.texelWidth : "", q ? "#define CUBEUV_TEXEL_HEIGHT " + q.texelHeight : "", q ? "#define CUBEUV_MAX_MIP " + q.maxMip + ".0" : "", B.lightMap ? "#define USE_LIGHTMAP" : "", B.aoMap ? "#define USE_AOMAP" : "", B.bumpMap ? "#define USE_BUMPMAP" : "", B.normalMap ? "#define USE_NORMALMAP" : "", B.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", B.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", B.emissiveMap ? "#define USE_EMISSIVEMAP" : "", B.anisotropy ? "#define USE_ANISOTROPY" : "", B.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", B.clearcoat ? "#define USE_CLEARCOAT" : "", B.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", B.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", B.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", B.dispersion ? "#define USE_DISPERSION" : "", B.iridescence ? "#define USE_IRIDESCENCE" : "", B.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", B.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", B.specularMap ? "#define USE_SPECULARMAP" : "", B.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", B.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", B.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", B.metalnessMap ? "#define USE_METALNESSMAP" : "", B.alphaMap ? "#define USE_ALPHAMAP" : "", B.alphaTest ? "#define USE_ALPHATEST" : "", B.alphaHash ? "#define USE_ALPHAHASH" : "", B.sheen ? "#define USE_SHEEN" : "", B.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", B.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", B.transmission ? "#define USE_TRANSMISSION" : "", B.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", B.thicknessMap ? "#define USE_THICKNESSMAP" : "", B.vertexTangents && B.flatShading === !1 ? "#define USE_TANGENT" : "", B.vertexColors || B.instancingColor || B.batchingColor ? "#define USE_COLOR" : "", B.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", B.vertexUv1s ? "#define USE_UV1" : "", B.vertexUv2s ? "#define USE_UV2" : "", B.vertexUv3s ? "#define USE_UV3" : "", B.pointsUvs ? "#define USE_POINTS_UV" : "", B.gradientMap ? "#define USE_GRADIENTMAP" : "", B.flatShading ? "#define FLAT_SHADED" : "", B.doubleSided ? "#define DOUBLE_SIDED" : "", B.flipSided ? "#define FLIP_SIDED" : "", B.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", B.shadowMapEnabled ? "#define " + U : "", B.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", B.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", B.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", B.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", B.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "", B.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", B.toneMapping !== $C ? "#define TONE_MAPPING" : "", B.toneMapping !== $C ? TQ.tonemapping_pars_fragment : "", B.toneMapping !== $C ? NS("toneMapping", B.toneMapping) : "", B.dithering ? "#define DITHERING" : "", B.opaque ? "#define OPAQUE" : "", TQ.colorspace_pars_fragment, FS("linearToOutputTexel", B.outputColorSpace), OS(), B.useDepthPacking ? "#define DEPTH_PACKING " + B.depthPacking : "", `\n` ].filter(WU).join(`\n`);
    if (K = aq(K), K = N5(K, B), K = O5(K, B), J = aq(J), J = N5(J, B), J = O5(J, B), 
    K = M5(K), J = M5(J), B.isRawShaderMaterial !== !0) N = `#version 300 es\n`, D = [ Y, "#define attribute in", "#define varying out", "#define texture2D texture" ].join(`\n`) + `\n` + D, 
    R = [ "#define varying in", B.glslVersion === Wq ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", B.glslVersion === Wq ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad" ].join(`\n`) + `\n` + R;
    let X = N + D + K, F = N + R + J, P = R5(I, I.VERTEX_SHADER, X), L = R5(I, I.FRAGMENT_SHADER, F);
    if (I.attachShader($, P), I.attachShader($, L), B.index0AttributeName !== void 0) I.bindAttribLocation($, 0, B.index0AttributeName); else if (B.morphTargets === !0) I.bindAttribLocation($, 0, "position");
    I.linkProgram($);
    function z(x) {
        if (A.debug.checkShaderErrors) {
            let j = I.getProgramInfoLog($).trim(), h = I.getShaderInfoLog(P).trim(), p = I.getShaderInfoLog(L).trim(), i = !0, c = !0;
            if (I.getProgramParameter($, I.LINK_STATUS) === !1) if (i = !1, typeof A.debug.onShaderError === "function") A.debug.onShaderError(I, $, P, L); else {
                let t = F5(I, P, "vertex"), a = F5(I, L, "fragment");
                console.error("THREE.WebGLProgram: Shader Error " + I.getError() + " - VALIDATE_STATUS " + I.getProgramParameter($, I.VALIDATE_STATUS) + `\n\nMaterial Name: ` + x.name + `\nMaterial Type: ` + x.type + `\n\nProgram Info Log: ` + j + `\n` + t + `\n` + a);
            } else if (j !== "") console.warn("THREE.WebGLProgram: Program Info Log:", j); else if (h === "" || p === "") c = !1;
            if (c) x.diagnostics = {
                runnable: i,
                programLog: j,
                vertexShader: {
                    log: h,
                    prefix: D
                },
                fragmentShader: {
                    log: p,
                    prefix: R
                }
            };
        }
        I.deleteShader(P), I.deleteShader(L), T = new RU(I, $), V = VS(I, $);
    }
    let T;
    this.getUniforms = function() {
        if (T === void 0) z(this);
        return T;
    };
    let V;
    this.getAttributes = function() {
        if (V === void 0) z(this);
        return V;
    };
    let O = B.rendererExtensionParallelShaderCompile === !1;
    return this.isReady = function() {
        if (O === !1) O = I.getProgramParameter($, DS);
        return O;
    }, this.destroy = function() {
        E.releaseStatesOfProgram(this), I.deleteProgram($), this.program = void 0;
    }, this.type = B.shaderType, this.name = B.shaderName, this.id = WS++, this.cacheKey = Q, 
    this.usedTimes = 1, this.program = $, this.vertexShader = P, this.fragmentShader = L, 
    this;
}

class f5 {
    constructor() {
        this.shaderCache = new Map, this.materialCache = new Map;
    }
    update(A) {
        let {vertexShader: Q, fragmentShader: B} = A, E = this._getShaderStage(Q), I = this._getShaderStage(B), C = this._getShaderCacheForMaterial(A);
        if (C.has(E) === !1) C.add(E), E.usedTimes++;
        if (C.has(I) === !1) C.add(I), I.usedTimes++;
        return this;
    }
    remove(A) {
        let Q = this.materialCache.get(A);
        for (let B of Q) if (B.usedTimes--, B.usedTimes === 0) this.shaderCache.delete(B.code);
        return this.materialCache.delete(A), this;
    }
    getVertexShaderID(A) {
        return this._getShaderStage(A.vertexShader).id;
    }
    getFragmentShaderID(A) {
        return this._getShaderStage(A.fragmentShader).id;
    }
    dispose() {
        this.shaderCache.clear(), this.materialCache.clear();
    }
    _getShaderCacheForMaterial(A) {
        let Q = this.materialCache, B = Q.get(A);
        if (B === void 0) B = new Set, Q.set(A, B);
        return B;
    }
    _getShaderStage(A) {
        let Q = this.shaderCache, B = Q.get(A);
        if (B === void 0) B = new b5(A), Q.set(A, B);
        return B;
    }
}

class b5 {
    constructor(A) {
        this.id = bS++, this.code = A, this.usedTimes = 0;
    }
}

function hS(A, Q, B, E, I, C, K) {
    let J = new fG, U = new f5, G = new Set, H = [], Z = I.logarithmicDepthBuffer, q = I.vertexTextures, Y = I.precision, W = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite"
    };
    function $(V) {
        if (G.add(V), V === 0) return "uv";
        return `uv${V}`;
    }
    function D(V, O, x, j, h) {
        let p = j.fog, i = h.geometry, c = V.isMeshStandardMaterial ? j.environment : null, t = (V.isMeshStandardMaterial ? B : Q).get(V.envMap || c), a = !!t && t.mapping === n1 ? t.image.height : null, KA = W[V.type];
        if (V.precision !== null) if (Y = I.getMaxPrecision(V.precision), Y !== V.precision) console.warn("THREE.WebGLProgram.getParameters:", V.precision, "not supported, using", Y, "instead.");
        let g = i.morphAttributes.position || i.morphAttributes.normal || i.morphAttributes.color, OA = g !== void 0 ? g.length : 0, PA = 0;
        if (i.morphAttributes.position !== void 0) PA = 1;
        if (i.morphAttributes.normal !== void 0) PA = 2;
        if (i.morphAttributes.color !== void 0) PA = 3;
        let IA, XA, f, M;
        if (KA) {
            let iA = yI[KA];
            IA = iA.vertexShader, XA = iA.fragmentShader;
        } else IA = V.vertexShader, XA = V.fragmentShader, U.update(V), f = U.getVertexShaderID(V), 
        M = U.getFragmentShaderID(V);
        let S = A.getRenderTarget(), s = A.state.buffers.depth.getReversed(), QA = h.isInstancedMesh === !0, JA = h.isBatchedMesh === !0, DA = !!V.map, xA = !!V.matcap, u = !!t, vA = !!V.aoMap, tA = !!V.lightMap, UQ = !!V.bumpMap, n = !!V.normalMap, YQ = !!V.displacementMap, rA = !!V.emissiveMap, CQ = !!V.metalnessMap, d = !!V.roughnessMap, y = V.anisotropy > 0, CA = V.clearcoat > 0, zA = V.dispersion > 0, WA = V.iridescence > 0, HA = V.sheen > 0, gA = V.transmission > 0, fA = y && !!V.anisotropyMap, MA = CA && !!V.clearcoatMap, KQ = CA && !!V.clearcoatNormalMap, jA = CA && !!V.clearcoatRoughnessMap, uA = WA && !!V.iridescenceMap, kQ = WA && !!V.iridescenceThicknessMap, HQ = HA && !!V.sheenColorMap, bA = HA && !!V.sheenRoughnessMap, $Q = !!V.specularMap, XQ = !!V.specularColorMap, mQ = !!V.specularIntensityMap, l = gA && !!V.transmissionMap, _A = gA && !!V.thicknessMap, qA = !!V.gradientMap, FA = !!V.alphaMap, dA = V.alphaTest > 0, cA = !!V.alphaHash, FQ = !!V.extensions, nQ = $C;
        if (V.toneMapped) if (S === null || S.isXRRenderTarget === !0) nQ = A.toneMapping;
        let wB = {
            shaderID: KA,
            shaderType: V.type,
            shaderName: V.name,
            vertexShader: IA,
            fragmentShader: XA,
            defines: V.defines,
            customVertexShaderID: f,
            customFragmentShaderID: M,
            isRawShaderMaterial: V.isRawShaderMaterial === !0,
            glslVersion: V.glslVersion,
            precision: Y,
            batching: JA,
            batchingColor: JA && h._colorsTexture !== null,
            instancing: QA,
            instancingColor: QA && h.instanceColor !== null,
            instancingMorph: QA && h.morphTexture !== null,
            supportsVertexTextures: q,
            outputColorSpace: S === null ? A.outputColorSpace : S.isXRRenderTarget === !0 ? S.texture.colorSpace : Q0,
            alphaToCoverage: !!V.alphaToCoverage,
            map: DA,
            matcap: xA,
            envMap: u,
            envMapMode: u && t.mapping,
            envMapCubeUVHeight: a,
            aoMap: vA,
            lightMap: tA,
            bumpMap: UQ,
            normalMap: n,
            displacementMap: q && YQ,
            emissiveMap: rA,
            normalMapObjectSpace: n && V.normalMapType === yF,
            normalMapTangentSpace: n && V.normalMapType === _F,
            metalnessMap: CQ,
            roughnessMap: d,
            anisotropy: y,
            anisotropyMap: fA,
            clearcoat: CA,
            clearcoatMap: MA,
            clearcoatNormalMap: KQ,
            clearcoatRoughnessMap: jA,
            dispersion: zA,
            iridescence: WA,
            iridescenceMap: uA,
            iridescenceThicknessMap: kQ,
            sheen: HA,
            sheenColorMap: HQ,
            sheenRoughnessMap: bA,
            specularMap: $Q,
            specularColorMap: XQ,
            specularIntensityMap: mQ,
            transmission: gA,
            transmissionMap: l,
            thicknessMap: _A,
            gradientMap: qA,
            opaque: V.transparent === !1 && V.blending === o1 && V.alphaToCoverage === !1,
            alphaMap: FA,
            alphaTest: dA,
            alphaHash: cA,
            combine: V.combine,
            mapUv: DA && $(V.map.channel),
            aoMapUv: vA && $(V.aoMap.channel),
            lightMapUv: tA && $(V.lightMap.channel),
            bumpMapUv: UQ && $(V.bumpMap.channel),
            normalMapUv: n && $(V.normalMap.channel),
            displacementMapUv: YQ && $(V.displacementMap.channel),
            emissiveMapUv: rA && $(V.emissiveMap.channel),
            metalnessMapUv: CQ && $(V.metalnessMap.channel),
            roughnessMapUv: d && $(V.roughnessMap.channel),
            anisotropyMapUv: fA && $(V.anisotropyMap.channel),
            clearcoatMapUv: MA && $(V.clearcoatMap.channel),
            clearcoatNormalMapUv: KQ && $(V.clearcoatNormalMap.channel),
            clearcoatRoughnessMapUv: jA && $(V.clearcoatRoughnessMap.channel),
            iridescenceMapUv: uA && $(V.iridescenceMap.channel),
            iridescenceThicknessMapUv: kQ && $(V.iridescenceThicknessMap.channel),
            sheenColorMapUv: HQ && $(V.sheenColorMap.channel),
            sheenRoughnessMapUv: bA && $(V.sheenRoughnessMap.channel),
            specularMapUv: $Q && $(V.specularMap.channel),
            specularColorMapUv: XQ && $(V.specularColorMap.channel),
            specularIntensityMapUv: mQ && $(V.specularIntensityMap.channel),
            transmissionMapUv: l && $(V.transmissionMap.channel),
            thicknessMapUv: _A && $(V.thicknessMap.channel),
            alphaMapUv: FA && $(V.alphaMap.channel),
            vertexTangents: !!i.attributes.tangent && (n || y),
            vertexColors: V.vertexColors,
            vertexAlphas: V.vertexColors === !0 && !!i.attributes.color && i.attributes.color.itemSize === 4,
            pointsUvs: h.isPoints === !0 && !!i.attributes.uv && (DA || FA),
            fog: !!p,
            useFog: V.fog === !0,
            fogExp2: !!p && p.isFogExp2,
            flatShading: V.flatShading === !0,
            sizeAttenuation: V.sizeAttenuation === !0,
            logarithmicDepthBuffer: Z,
            reverseDepthBuffer: s,
            skinning: h.isSkinnedMesh === !0,
            morphTargets: i.morphAttributes.position !== void 0,
            morphNormals: i.morphAttributes.normal !== void 0,
            morphColors: i.morphAttributes.color !== void 0,
            morphTargetsCount: OA,
            morphTextureStride: PA,
            numDirLights: O.directional.length,
            numPointLights: O.point.length,
            numSpotLights: O.spot.length,
            numSpotLightMaps: O.spotLightMap.length,
            numRectAreaLights: O.rectArea.length,
            numHemiLights: O.hemi.length,
            numDirLightShadows: O.directionalShadowMap.length,
            numPointLightShadows: O.pointShadowMap.length,
            numSpotLightShadows: O.spotShadowMap.length,
            numSpotLightShadowsWithMaps: O.numSpotLightShadowsWithMaps,
            numLightProbes: O.numLightProbes,
            numClippingPlanes: K.numPlanes,
            numClipIntersection: K.numIntersection,
            dithering: V.dithering,
            shadowMapEnabled: A.shadowMap.enabled && x.length > 0,
            shadowMapType: A.shadowMap.type,
            toneMapping: nQ,
            decodeVideoTexture: DA && V.map.isVideoTexture === !0 && bQ.getTransfer(V.map.colorSpace) === zB,
            decodeVideoTextureEmissive: rA && V.emissiveMap.isVideoTexture === !0 && bQ.getTransfer(V.emissiveMap.colorSpace) === zB,
            premultipliedAlpha: V.premultipliedAlpha,
            doubleSided: V.side === hB,
            flipSided: V.side === fE,
            useDepthPacking: V.depthPacking >= 0,
            depthPacking: V.depthPacking || 0,
            index0AttributeName: V.index0AttributeName,
            extensionClipCullDistance: FQ && V.extensions.clipCullDistance === !0 && E.has("WEBGL_clip_cull_distance"),
            extensionMultiDraw: (FQ && V.extensions.multiDraw === !0 || JA) && E.has("WEBGL_multi_draw"),
            rendererExtensionParallelShaderCompile: E.has("KHR_parallel_shader_compile"),
            customProgramCacheKey: V.customProgramCacheKey()
        };
        return wB.vertexUv1s = G.has(1), wB.vertexUv2s = G.has(2), wB.vertexUv3s = G.has(3), 
        G.clear(), wB;
    }
    function R(V) {
        let O = [];
        if (V.shaderID) O.push(V.shaderID); else O.push(V.customVertexShaderID), O.push(V.customFragmentShaderID);
        if (V.defines !== void 0) for (let x in V.defines) O.push(x), O.push(V.defines[x]);
        if (V.isRawShaderMaterial === !1) N(O, V), X(O, V), O.push(A.outputColorSpace);
        return O.push(V.customProgramCacheKey), O.join();
    }
    function N(V, O) {
        V.push(O.precision), V.push(O.outputColorSpace), V.push(O.envMapMode), V.push(O.envMapCubeUVHeight), 
        V.push(O.mapUv), V.push(O.alphaMapUv), V.push(O.lightMapUv), V.push(O.aoMapUv), 
        V.push(O.bumpMapUv), V.push(O.normalMapUv), V.push(O.displacementMapUv), V.push(O.emissiveMapUv), 
        V.push(O.metalnessMapUv), V.push(O.roughnessMapUv), V.push(O.anisotropyMapUv), V.push(O.clearcoatMapUv), 
        V.push(O.clearcoatNormalMapUv), V.push(O.clearcoatRoughnessMapUv), V.push(O.iridescenceMapUv), 
        V.push(O.iridescenceThicknessMapUv), V.push(O.sheenColorMapUv), V.push(O.sheenRoughnessMapUv), 
        V.push(O.specularMapUv), V.push(O.specularColorMapUv), V.push(O.specularIntensityMapUv), 
        V.push(O.transmissionMapUv), V.push(O.thicknessMapUv), V.push(O.combine), V.push(O.fogExp2), 
        V.push(O.sizeAttenuation), V.push(O.morphTargetsCount), V.push(O.morphAttributeCount), 
        V.push(O.numDirLights), V.push(O.numPointLights), V.push(O.numSpotLights), V.push(O.numSpotLightMaps), 
        V.push(O.numHemiLights), V.push(O.numRectAreaLights), V.push(O.numDirLightShadows), 
        V.push(O.numPointLightShadows), V.push(O.numSpotLightShadows), V.push(O.numSpotLightShadowsWithMaps), 
        V.push(O.numLightProbes), V.push(O.shadowMapType), V.push(O.toneMapping), V.push(O.numClippingPlanes), 
        V.push(O.numClipIntersection), V.push(O.depthPacking);
    }
    function X(V, O) {
        if (J.disableAll(), O.supportsVertexTextures) J.enable(0);
        if (O.instancing) J.enable(1);
        if (O.instancingColor) J.enable(2);
        if (O.instancingMorph) J.enable(3);
        if (O.matcap) J.enable(4);
        if (O.envMap) J.enable(5);
        if (O.normalMapObjectSpace) J.enable(6);
        if (O.normalMapTangentSpace) J.enable(7);
        if (O.clearcoat) J.enable(8);
        if (O.iridescence) J.enable(9);
        if (O.alphaTest) J.enable(10);
        if (O.vertexColors) J.enable(11);
        if (O.vertexAlphas) J.enable(12);
        if (O.vertexUv1s) J.enable(13);
        if (O.vertexUv2s) J.enable(14);
        if (O.vertexUv3s) J.enable(15);
        if (O.vertexTangents) J.enable(16);
        if (O.anisotropy) J.enable(17);
        if (O.alphaHash) J.enable(18);
        if (O.batching) J.enable(19);
        if (O.dispersion) J.enable(20);
        if (O.batchingColor) J.enable(21);
        if (V.push(J.mask), J.disableAll(), O.fog) J.enable(0);
        if (O.useFog) J.enable(1);
        if (O.flatShading) J.enable(2);
        if (O.logarithmicDepthBuffer) J.enable(3);
        if (O.reverseDepthBuffer) J.enable(4);
        if (O.skinning) J.enable(5);
        if (O.morphTargets) J.enable(6);
        if (O.morphNormals) J.enable(7);
        if (O.morphColors) J.enable(8);
        if (O.premultipliedAlpha) J.enable(9);
        if (O.shadowMapEnabled) J.enable(10);
        if (O.doubleSided) J.enable(11);
        if (O.flipSided) J.enable(12);
        if (O.useDepthPacking) J.enable(13);
        if (O.dithering) J.enable(14);
        if (O.transmission) J.enable(15);
        if (O.sheen) J.enable(16);
        if (O.opaque) J.enable(17);
        if (O.pointsUvs) J.enable(18);
        if (O.decodeVideoTexture) J.enable(19);
        if (O.decodeVideoTextureEmissive) J.enable(20);
        if (O.alphaToCoverage) J.enable(21);
        V.push(J.mask);
    }
    function F(V) {
        let x, O = W[V.type];
        if (O) {
            let j = yI[O];
            x = t8.clone(j.uniforms);
        } else x = V.uniforms;
        return x;
    }
    function P(V, O) {
        let x;
        for (let j = 0, h = H.length; j < h; j++) {
            let p = H[j];
            if (p.cacheKey === O) {
                x = p, ++x.usedTimes;
                break;
            }
        }
        if (x === void 0) x = new fS(A, O, V, C), H.push(x);
        return x;
    }
    function L(V) {
        if (--V.usedTimes === 0) {
            let O = H.indexOf(V);
            H[O] = H[H.length - 1], H.pop(), V.destroy();
        }
    }
    function z(V) {
        U.remove(V);
    }
    function T() {
        U.dispose();
    }
    return {
        getParameters: D,
        getProgramCacheKey: R,
        getUniforms: F,
        acquireProgram: P,
        releaseProgram: L,
        releaseShaderCache: z,
        programs: H,
        dispose: T
    };
}

function vS() {
    let A = new WeakMap;
    function Q(K) {
        return A.has(K);
    }
    function B(K) {
        let J = A.get(K);
        if (J === void 0) J = {}, A.set(K, J);
        return J;
    }
    function E(K) {
        A.delete(K);
    }
    function I(K, J, U) {
        A.get(K)[J] = U;
    }
    function C() {
        A = new WeakMap;
    }
    return {
        has: Q,
        get: B,
        remove: E,
        update: I,
        dispose: C
    };
}

function gS(A, Q) {
    if (A.groupOrder !== Q.groupOrder) return A.groupOrder - Q.groupOrder; else if (A.renderOrder !== Q.renderOrder) return A.renderOrder - Q.renderOrder; else if (A.material.id !== Q.material.id) return A.material.id - Q.material.id; else if (A.z !== Q.z) return A.z - Q.z; else return A.id - Q.id;
}

function V5(A, Q) {
    if (A.groupOrder !== Q.groupOrder) return A.groupOrder - Q.groupOrder; else if (A.renderOrder !== Q.renderOrder) return A.renderOrder - Q.renderOrder; else if (A.z !== Q.z) return Q.z - A.z; else return A.id - Q.id;
}

function z5() {
    let A = [], Q = 0, B = [], E = [], I = [];
    function C() {
        Q = 0, B.length = 0, E.length = 0, I.length = 0;
    }
    function K(Z, q, Y, W, $, D) {
        let R = A[Q];
        if (R === void 0) R = {
            id: Z.id,
            object: Z,
            geometry: q,
            material: Y,
            groupOrder: W,
            renderOrder: Z.renderOrder,
            z: $,
            group: D
        }, A[Q] = R; else R.id = Z.id, R.object = Z, R.geometry = q, R.material = Y, R.groupOrder = W, 
        R.renderOrder = Z.renderOrder, R.z = $, R.group = D;
        return Q++, R;
    }
    function J(Z, q, Y, W, $, D) {
        let R = K(Z, q, Y, W, $, D);
        if (Y.transmission > 0) E.push(R); else if (Y.transparent === !0) I.push(R); else B.push(R);
    }
    function U(Z, q, Y, W, $, D) {
        let R = K(Z, q, Y, W, $, D);
        if (Y.transmission > 0) E.unshift(R); else if (Y.transparent === !0) I.unshift(R); else B.unshift(R);
    }
    function G(Z, q) {
        if (B.length > 1) B.sort(Z || gS);
        if (E.length > 1) E.sort(q || V5);
        if (I.length > 1) I.sort(q || V5);
    }
    function H() {
        for (let Z = Q, q = A.length; Z < q; Z++) {
            let Y = A[Z];
            if (Y.id === null) break;
            Y.id = null, Y.object = null, Y.geometry = null, Y.material = null, Y.group = null;
        }
    }
    return {
        opaque: B,
        transmissive: E,
        transparent: I,
        init: C,
        push: J,
        unshift: U,
        finish: H,
        sort: G
    };
}

function uS() {
    let A = new WeakMap;
    function Q(E, I) {
        let K, C = A.get(E);
        if (C === void 0) K = new z5, A.set(E, [ K ]); else if (I >= C.length) K = new z5, 
        C.push(K); else K = C[I];
        return K;
    }
    function B() {
        A = new WeakMap;
    }
    return {
        get: Q,
        dispose: B
    };
}

function dS() {
    let A = {};
    return {
        get: function(Q) {
            if (A[Q.id] !== void 0) return A[Q.id];
            let B;
            switch (Q.type) {
              case "DirectionalLight":
                B = {
                    direction: new o,
                    color: new pA
                };
                break;

              case "SpotLight":
                B = {
                    position: new o,
                    direction: new o,
                    color: new pA,
                    distance: 0,
                    coneCos: 0,
                    penumbraCos: 0,
                    decay: 0
                };
                break;

              case "PointLight":
                B = {
                    position: new o,
                    color: new pA,
                    distance: 0,
                    decay: 0
                };
                break;

              case "HemisphereLight":
                B = {
                    direction: new o,
                    skyColor: new pA,
                    groundColor: new pA
                };
                break;

              case "RectAreaLight":
                B = {
                    color: new pA,
                    position: new o,
                    halfWidth: new o,
                    halfHeight: new o
                };
                break;
            }
            return A[Q.id] = B, B;
        }
    };
}

function pS() {
    let A = {};
    return {
        get: function(Q) {
            if (A[Q.id] !== void 0) return A[Q.id];
            let B;
            switch (Q.type) {
              case "DirectionalLight":
                B = {
                    shadowIntensity: 1,
                    shadowBias: 0,
                    shadowNormalBias: 0,
                    shadowRadius: 1,
                    shadowMapSize: new kA
                };
                break;

              case "SpotLight":
                B = {
                    shadowIntensity: 1,
                    shadowBias: 0,
                    shadowNormalBias: 0,
                    shadowRadius: 1,
                    shadowMapSize: new kA
                };
                break;

              case "PointLight":
                B = {
                    shadowIntensity: 1,
                    shadowBias: 0,
                    shadowNormalBias: 0,
                    shadowRadius: 1,
                    shadowMapSize: new kA,
                    shadowCameraNear: 1,
                    shadowCameraFar: 1e3
                };
                break;
            }
            return A[Q.id] = B, B;
        }
    };
}

function cS(A, Q) {
    return (Q.castShadow ? 2 : 0) - (A.castShadow ? 2 : 0) + (Q.map ? 1 : 0) - (A.map ? 1 : 0);
}

function lS(A) {
    let Q = new dS, B = pS(), E = {
        version: 0,
        hash: {
            directionalLength: -1,
            pointLength: -1,
            spotLength: -1,
            rectAreaLength: -1,
            hemiLength: -1,
            numDirectionalShadows: -1,
            numPointShadows: -1,
            numSpotShadows: -1,
            numSpotMaps: -1,
            numLightProbes: -1
        },
        ambient: [ 0, 0, 0 ],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0
    };
    for (let G = 0; G < 9; G++) E.probe.push(new o);
    let I = new o, C = new SQ, K = new SQ;
    function J(G) {
        let H = 0, Z = 0, q = 0;
        for (let V = 0; V < 9; V++) E.probe[V].set(0, 0, 0);
        let Y = 0, W = 0, $ = 0, D = 0, R = 0, N = 0, X = 0, F = 0, P = 0, L = 0, z = 0;
        G.sort(cS);
        for (let V = 0, O = G.length; V < O; V++) {
            let x = G[V], j = x.color, h = x.intensity, p = x.distance, i = x.shadow && x.shadow.map ? x.shadow.map.texture : null;
            if (x.isAmbientLight) H += j.r * h, Z += j.g * h, q += j.b * h; else if (x.isLightProbe) {
                for (let c = 0; c < 9; c++) E.probe[c].addScaledVector(x.sh.coefficients[c], h);
                z++;
            } else if (x.isDirectionalLight) {
                let c = Q.get(x);
                if (c.color.copy(x.color).multiplyScalar(x.intensity), x.castShadow) {
                    let t = x.shadow, a = B.get(x);
                    a.shadowIntensity = t.intensity, a.shadowBias = t.bias, a.shadowNormalBias = t.normalBias, 
                    a.shadowRadius = t.radius, a.shadowMapSize = t.mapSize, E.directionalShadow[Y] = a, 
                    E.directionalShadowMap[Y] = i, E.directionalShadowMatrix[Y] = x.shadow.matrix, N++;
                }
                E.directional[Y] = c, Y++;
            } else if (x.isSpotLight) {
                let c = Q.get(x);
                c.position.setFromMatrixPosition(x.matrixWorld), c.color.copy(j).multiplyScalar(h), 
                c.distance = p, c.coneCos = Math.cos(x.angle), c.penumbraCos = Math.cos(x.angle * (1 - x.penumbra)), 
                c.decay = x.decay, E.spot[$] = c;
                let t = x.shadow;
                if (x.map) if (E.spotLightMap[P] = x.map, P++, t.updateMatrices(x), x.castShadow) L++;
                if (E.spotLightMatrix[$] = t.matrix, x.castShadow) {
                    let a = B.get(x);
                    a.shadowIntensity = t.intensity, a.shadowBias = t.bias, a.shadowNormalBias = t.normalBias, 
                    a.shadowRadius = t.radius, a.shadowMapSize = t.mapSize, E.spotShadow[$] = a, E.spotShadowMap[$] = i, 
                    F++;
                }
                $++;
            } else if (x.isRectAreaLight) {
                let c = Q.get(x);
                c.color.copy(j).multiplyScalar(h), c.halfWidth.set(x.width * .5, 0, 0), c.halfHeight.set(0, x.height * .5, 0), 
                E.rectArea[D] = c, D++;
            } else if (x.isPointLight) {
                let c = Q.get(x);
                if (c.color.copy(x.color).multiplyScalar(x.intensity), c.distance = x.distance, 
                c.decay = x.decay, x.castShadow) {
                    let t = x.shadow, a = B.get(x);
                    a.shadowIntensity = t.intensity, a.shadowBias = t.bias, a.shadowNormalBias = t.normalBias, 
                    a.shadowRadius = t.radius, a.shadowMapSize = t.mapSize, a.shadowCameraNear = t.camera.near, 
                    a.shadowCameraFar = t.camera.far, E.pointShadow[W] = a, E.pointShadowMap[W] = i, 
                    E.pointShadowMatrix[W] = x.shadow.matrix, X++;
                }
                E.point[W] = c, W++;
            } else if (x.isHemisphereLight) {
                let c = Q.get(x);
                c.skyColor.copy(x.color).multiplyScalar(h), c.groundColor.copy(x.groundColor).multiplyScalar(h), 
                E.hemi[R] = c, R++;
            }
        }
        if (D > 0) if (A.has("OES_texture_float_linear") === !0) E.rectAreaLTC1 = nA.LTC_FLOAT_1, 
        E.rectAreaLTC2 = nA.LTC_FLOAT_2; else E.rectAreaLTC1 = nA.LTC_HALF_1, E.rectAreaLTC2 = nA.LTC_HALF_2;
        E.ambient[0] = H, E.ambient[1] = Z, E.ambient[2] = q;
        let T = E.hash;
        if (T.directionalLength !== Y || T.pointLength !== W || T.spotLength !== $ || T.rectAreaLength !== D || T.hemiLength !== R || T.numDirectionalShadows !== N || T.numPointShadows !== X || T.numSpotShadows !== F || T.numSpotMaps !== P || T.numLightProbes !== z) E.directional.length = Y, 
        E.spot.length = $, E.rectArea.length = D, E.point.length = W, E.hemi.length = R, 
        E.directionalShadow.length = N, E.directionalShadowMap.length = N, E.pointShadow.length = X, 
        E.pointShadowMap.length = X, E.spotShadow.length = F, E.spotShadowMap.length = F, 
        E.directionalShadowMatrix.length = N, E.pointShadowMatrix.length = X, E.spotLightMatrix.length = F + P - L, 
        E.spotLightMap.length = P, E.numSpotLightShadowsWithMaps = L, E.numLightProbes = z, 
        T.directionalLength = Y, T.pointLength = W, T.spotLength = $, T.rectAreaLength = D, 
        T.hemiLength = R, T.numDirectionalShadows = N, T.numPointShadows = X, T.numSpotShadows = F, 
        T.numSpotMaps = P, T.numLightProbes = z, E.version = mS++;
    }
    function U(G, H) {
        let Z = 0, q = 0, Y = 0, W = 0, $ = 0, D = H.matrixWorldInverse;
        for (let R = 0, N = G.length; R < N; R++) {
            let X = G[R];
            if (X.isDirectionalLight) {
                let F = E.directional[Z];
                F.direction.setFromMatrixPosition(X.matrixWorld), I.setFromMatrixPosition(X.target.matrixWorld), 
                F.direction.sub(I), F.direction.transformDirection(D), Z++;
            } else if (X.isSpotLight) {
                let F = E.spot[Y];
                F.position.setFromMatrixPosition(X.matrixWorld), F.position.applyMatrix4(D), F.direction.setFromMatrixPosition(X.matrixWorld), 
                I.setFromMatrixPosition(X.target.matrixWorld), F.direction.sub(I), F.direction.transformDirection(D), 
                Y++;
            } else if (X.isRectAreaLight) {
                let F = E.rectArea[W];
                F.position.setFromMatrixPosition(X.matrixWorld), F.position.applyMatrix4(D), K.identity(), 
                C.copy(X.matrixWorld), C.premultiply(D), K.extractRotation(C), F.halfWidth.set(X.width * .5, 0, 0), 
                F.halfHeight.set(0, X.height * .5, 0), F.halfWidth.applyMatrix4(K), F.halfHeight.applyMatrix4(K), 
                W++;
            } else if (X.isPointLight) {
                let F = E.point[q];
                F.position.setFromMatrixPosition(X.matrixWorld), F.position.applyMatrix4(D), q++;
            } else if (X.isHemisphereLight) {
                let F = E.hemi[$];
                F.direction.setFromMatrixPosition(X.matrixWorld), F.direction.transformDirection(D), 
                $++;
            }
        }
    }
    return {
        setup: J,
        setupView: U,
        state: E
    };
}

function k5(A) {
    let Q = new lS(A), B = [], E = [];
    function I(H) {
        G.camera = H, B.length = 0, E.length = 0;
    }
    function C(H) {
        B.push(H);
    }
    function K(H) {
        E.push(H);
    }
    function J() {
        Q.setup(B);
    }
    function U(H) {
        Q.setupView(B, H);
    }
    let G = {
        lightsArray: B,
        shadowsArray: E,
        camera: null,
        lights: Q,
        transmissionRenderTarget: {}
    };
    return {
        init: I,
        state: G,
        setupLights: J,
        setupLightsView: U,
        pushLight: C,
        pushShadow: K
    };
}

function sS(A) {
    let Q = new WeakMap;
    function B(I, C = 0) {
        let J, K = Q.get(I);
        if (K === void 0) J = new k5(A), Q.set(I, [ J ]); else if (C >= K.length) J = new k5(A), 
        K.push(J); else J = K[C];
        return J;
    }
    function E() {
        Q = new WeakMap;
    }
    return {
        get: B,
        dispose: E
    };
}

function nS(A, Q, B) {
    let E = new HU, I = new kA, C = new kA, K = new CB, J = new Tq({
        depthPacking: jF
    }), U = new jq, G = {}, H = B.maxTextureSize, Z = {
        [PI]: fE,
        [fE]: PI,
        [hB]: hB
    }, q = new fQ({
        defines: {
            VSM_SAMPLES: 8
        },
        uniforms: {
            shadow_pass: {
                value: null
            },
            resolution: {
                value: new kA
            },
            radius: {
                value: 4
            }
        },
        vertexShader: oS,
        fragmentShader: iS
    }), Y = q.clone();
    Y.defines.HORIZONTAL_PASS = 1;
    let W = new sB;
    W.setAttribute("position", new hQ(new Float32Array([ -1, -1, .5, 3, -1, .5, -1, 3, .5 ]), 3));
    let $ = new OQ(W, q), D = this;
    this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = uH;
    let R = this.type;
    this.render = function(L, z, T) {
        if (D.enabled === !1) return;
        if (D.autoUpdate === !1 && D.needsUpdate === !1) return;
        if (L.length === 0) return;
        let V = A.getRenderTarget(), O = A.getActiveCubeFace(), x = A.getActiveMipmapLevel(), j = A.state;
        j.setBlending(SI), j.buffers.color.setClear(1, 1, 1, 1), j.buffers.depth.setTest(!0), 
        j.setScissorTest(!1);
        let h = R !== wI && this.type === wI, p = R === wI && this.type !== wI;
        for (let i = 0, c = L.length; i < c; i++) {
            let t = L[i], a = t.shadow;
            if (a === void 0) {
                console.warn("THREE.WebGLShadowMap:", t, "has no shadow.");
                continue;
            }
            if (a.autoUpdate === !1 && a.needsUpdate === !1) continue;
            I.copy(a.mapSize);
            let KA = a.getFrameExtents();
            if (I.multiply(KA), C.copy(a.mapSize), I.x > H || I.y > H) {
                if (I.x > H) C.x = Math.floor(H / KA.x), I.x = C.x * KA.x, a.mapSize.x = C.x;
                if (I.y > H) C.y = Math.floor(H / KA.y), I.y = C.y * KA.y, a.mapSize.y = C.y;
            }
            if (a.map === null || h === !0 || p === !0) {
                let OA = this.type !== wI ? {
                    minFilter: K0,
                    magFilter: K0
                } : {};
                if (a.map !== null) a.map.dispose();
                a.map = new XB(I.x, I.y, OA), a.map.texture.name = t.name + ".shadowMap", a.camera.updateProjectionMatrix();
            }
            A.setRenderTarget(a.map), A.clear();
            let g = a.getViewportCount();
            for (let OA = 0; OA < g; OA++) {
                let PA = a.getViewport(OA);
                K.set(C.x * PA.x, C.y * PA.y, C.x * PA.z, C.y * PA.w), j.viewport(K), a.updateMatrices(t, OA), 
                E = a.getFrustum(), F(z, T, a.camera, t, this.type);
            }
            if (a.isPointLightShadow !== !0 && this.type === wI) N(a, T);
            a.needsUpdate = !1;
        }
        R = this.type, D.needsUpdate = !1, A.setRenderTarget(V, O, x);
    };
    function N(L, z) {
        let T = Q.update($);
        if (q.defines.VSM_SAMPLES !== L.blurSamples) q.defines.VSM_SAMPLES = L.blurSamples, 
        Y.defines.VSM_SAMPLES = L.blurSamples, q.needsUpdate = !0, Y.needsUpdate = !0;
        if (L.mapPass === null) L.mapPass = new XB(I.x, I.y);
        q.uniforms.shadow_pass.value = L.map.texture, q.uniforms.resolution.value = L.mapSize, 
        q.uniforms.radius.value = L.radius, A.setRenderTarget(L.mapPass), A.clear(), A.renderBufferDirect(z, null, T, q, $, null), 
        Y.uniforms.shadow_pass.value = L.mapPass.texture, Y.uniforms.resolution.value = L.mapSize, 
        Y.uniforms.radius.value = L.radius, A.setRenderTarget(L.map), A.clear(), A.renderBufferDirect(z, null, T, Y, $, null);
    }
    function X(L, z, T, V) {
        let O = null, x = T.isPointLight === !0 ? L.customDistanceMaterial : L.customDepthMaterial;
        if (x !== void 0) O = x; else if (O = T.isPointLight === !0 ? U : J, A.localClippingEnabled && z.clipShadows === !0 && Array.isArray(z.clippingPlanes) && z.clippingPlanes.length !== 0 || z.displacementMap && z.displacementScale !== 0 || z.alphaMap && z.alphaTest > 0 || z.map && z.alphaTest > 0) {
            let j = O.uuid, h = z.uuid, p = G[j];
            if (p === void 0) p = {}, G[j] = p;
            let i = p[h];
            if (i === void 0) i = O.clone(), p[h] = i, z.addEventListener("dispose", P);
            O = i;
        }
        if (O.visible = z.visible, O.wireframe = z.wireframe, V === wI) O.side = z.shadowSide !== null ? z.shadowSide : z.side; else O.side = z.shadowSide !== null ? z.shadowSide : Z[z.side];
        if (O.alphaMap = z.alphaMap, O.alphaTest = z.alphaTest, O.map = z.map, O.clipShadows = z.clipShadows, 
        O.clippingPlanes = z.clippingPlanes, O.clipIntersection = z.clipIntersection, O.displacementMap = z.displacementMap, 
        O.displacementScale = z.displacementScale, O.displacementBias = z.displacementBias, 
        O.wireframeLinewidth = z.wireframeLinewidth, O.linewidth = z.linewidth, T.isPointLight === !0 && O.isMeshDistanceMaterial === !0) {
            let j = A.properties.get(O);
            j.light = T;
        }
        return O;
    }
    function F(L, z, T, V, O) {
        if (L.visible === !1) return;
        if (L.layers.test(z.layers) && (L.isMesh || L.isLine || L.isPoints)) if ((L.castShadow || L.receiveShadow && O === wI) && (!L.frustumCulled || E.intersectsObject(L))) {
            L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse, L.matrixWorld);
            let h = Q.update(L), p = L.material;
            if (Array.isArray(p)) {
                let i = h.groups;
                for (let c = 0, t = i.length; c < t; c++) {
                    let a = i[c], KA = p[a.materialIndex];
                    if (KA && KA.visible) {
                        let g = X(L, KA, V, O);
                        L.onBeforeShadow(A, L, z, T, h, g, a), A.renderBufferDirect(T, null, h, g, L, a), 
                        L.onAfterShadow(A, L, z, T, h, g, a);
                    }
                }
            } else if (p.visible) {
                let i = X(L, p, V, O);
                L.onBeforeShadow(A, L, z, T, h, i, null), A.renderBufferDirect(T, null, h, i, L, null), 
                L.onAfterShadow(A, L, z, T, h, i, null);
            }
        }
        let j = L.children;
        for (let h = 0, p = j.length; h < p; h++) F(j[h], z, T, V, O);
    }
    function P(L) {
        L.target.removeEventListener("dispose", P);
        for (let T in G) {
            let V = G[T], O = L.target.uuid;
            if (O in V) V[O].dispose(), delete V[O];
        }
    }
}

function rS(A, Q) {
    function B() {
        let l = !1, _A = new CB, qA = null, FA = new CB(0, 0, 0, 0);
        return {
            setMask: function(dA) {
                if (qA !== dA && !l) A.colorMask(dA, dA, dA, dA), qA = dA;
            },
            setLocked: function(dA) {
                l = dA;
            },
            setClear: function(dA, cA, FQ, nQ, wB) {
                if (wB === !0) dA *= nQ, cA *= nQ, FQ *= nQ;
                if (_A.set(dA, cA, FQ, nQ), FA.equals(_A) === !1) A.clearColor(dA, cA, FQ, nQ), 
                FA.copy(_A);
            },
            reset: function() {
                l = !1, qA = null, FA.set(-1, 0, 0, 0);
            }
        };
    }
    function E() {
        let l = !1, _A = !1, qA = null, FA = null, dA = null;
        return {
            setReversed: function(cA) {
                if (_A !== cA) {
                    let FQ = Q.get("EXT_clip_control");
                    if (_A) FQ.clipControlEXT(FQ.LOWER_LEFT_EXT, FQ.ZERO_TO_ONE_EXT); else FQ.clipControlEXT(FQ.LOWER_LEFT_EXT, FQ.NEGATIVE_ONE_TO_ONE_EXT);
                    let nQ = dA;
                    dA = null, this.setClear(nQ);
                }
                _A = cA;
            },
            getReversed: function() {
                return _A;
            },
            setTest: function(cA) {
                if (cA) S(A.DEPTH_TEST); else s(A.DEPTH_TEST);
            },
            setMask: function(cA) {
                if (qA !== cA && !l) A.depthMask(cA), qA = cA;
            },
            setFunc: function(cA) {
                if (_A) cA = aS[cA];
                if (FA !== cA) {
                    switch (cA) {
                      case XG:
                        A.depthFunc(A.NEVER);
                        break;

                      case FG:
                        A.depthFunc(A.ALWAYS);
                        break;

                      case NG:
                        A.depthFunc(A.LESS);
                        break;

                      case i1:
                        A.depthFunc(A.LEQUAL);
                        break;

                      case OG:
                        A.depthFunc(A.EQUAL);
                        break;

                      case MG:
                        A.depthFunc(A.GEQUAL);
                        break;

                      case LG:
                        A.depthFunc(A.GREATER);
                        break;

                      case VG:
                        A.depthFunc(A.NOTEQUAL);
                        break;

                      default:
                        A.depthFunc(A.LEQUAL);
                    }
                    FA = cA;
                }
            },
            setLocked: function(cA) {
                l = cA;
            },
            setClear: function(cA) {
                if (dA !== cA) {
                    if (_A) cA = 1 - cA;
                    A.clearDepth(cA), dA = cA;
                }
            },
            reset: function() {
                l = !1, qA = null, FA = null, dA = null, _A = !1;
            }
        };
    }
    function I() {
        let l = !1, _A = null, qA = null, FA = null, dA = null, cA = null, FQ = null, nQ = null, wB = null;
        return {
            setTest: function(iA) {
                if (!l) if (iA) S(A.STENCIL_TEST); else s(A.STENCIL_TEST);
            },
            setMask: function(iA) {
                if (_A !== iA && !l) A.stencilMask(iA), _A = iA;
            },
            setFunc: function(iA, GQ, wQ) {
                if (qA !== iA || FA !== GQ || dA !== wQ) A.stencilFunc(iA, GQ, wQ), qA = iA, FA = GQ, 
                dA = wQ;
            },
            setOp: function(iA, GQ, wQ) {
                if (cA !== iA || FQ !== GQ || nQ !== wQ) A.stencilOp(iA, GQ, wQ), cA = iA, FQ = GQ, 
                nQ = wQ;
            },
            setLocked: function(iA) {
                l = iA;
            },
            setClear: function(iA) {
                if (wB !== iA) A.clearStencil(iA), wB = iA;
            },
            reset: function() {
                l = !1, _A = null, qA = null, FA = null, dA = null, cA = null, FQ = null, nQ = null, 
                wB = null;
            }
        };
    }
    let C = new B, K = new E, J = new I, U = new WeakMap, G = new WeakMap, H = {}, Z = {}, q = new WeakMap, Y = [], W = null, $ = !1, D = null, R = null, N = null, X = null, F = null, P = null, L = null, z = new pA(0, 0, 0), T = 0, V = !1, O = null, x = null, j = null, h = null, p = null, i = A.getParameter(A.MAX_COMBINED_TEXTURE_IMAGE_UNITS), c = !1, t = 0, a = A.getParameter(A.VERSION);
    if (a.indexOf("WebGL") !== -1) t = parseFloat(/^WebGL (\d)/.exec(a)[1]), c = t >= 1; else if (a.indexOf("OpenGL ES") !== -1) t = parseFloat(/^OpenGL ES (\d)/.exec(a)[1]), 
    c = t >= 2;
    let KA = null, g = {}, OA = A.getParameter(A.SCISSOR_BOX), PA = A.getParameter(A.VIEWPORT), IA = (new CB).fromArray(OA), XA = (new CB).fromArray(PA);
    function f(l, _A, qA, FA) {
        let dA = new Uint8Array(4), cA = A.createTexture();
        A.bindTexture(l, cA), A.texParameteri(l, A.TEXTURE_MIN_FILTER, A.NEAREST), A.texParameteri(l, A.TEXTURE_MAG_FILTER, A.NEAREST);
        for (let FQ = 0; FQ < qA; FQ++) if (l === A.TEXTURE_3D || l === A.TEXTURE_2D_ARRAY) A.texImage3D(_A, 0, A.RGBA, 1, 1, FA, 0, A.RGBA, A.UNSIGNED_BYTE, dA); else A.texImage2D(_A + FQ, 0, A.RGBA, 1, 1, 0, A.RGBA, A.UNSIGNED_BYTE, dA);
        return cA;
    }
    let M = {};
    M[A.TEXTURE_2D] = f(A.TEXTURE_2D, A.TEXTURE_2D, 1), M[A.TEXTURE_CUBE_MAP] = f(A.TEXTURE_CUBE_MAP, A.TEXTURE_CUBE_MAP_POSITIVE_X, 6), 
    M[A.TEXTURE_2D_ARRAY] = f(A.TEXTURE_2D_ARRAY, A.TEXTURE_2D_ARRAY, 1, 1), M[A.TEXTURE_3D] = f(A.TEXTURE_3D, A.TEXTURE_3D, 1, 1), 
    C.setClear(0, 0, 0, 1), K.setClear(1), J.setClear(0), S(A.DEPTH_TEST), K.setFunc(i1), 
    UQ(!1), n(gH), S(A.CULL_FACE), vA(SI);
    function S(l) {
        if (H[l] !== !0) A.enable(l), H[l] = !0;
    }
    function s(l) {
        if (H[l] !== !1) A.disable(l), H[l] = !1;
    }
    function QA(l, _A) {
        if (Z[l] !== _A) {
            if (A.bindFramebuffer(l, _A), Z[l] = _A, l === A.DRAW_FRAMEBUFFER) Z[A.FRAMEBUFFER] = _A;
            if (l === A.FRAMEBUFFER) Z[A.DRAW_FRAMEBUFFER] = _A;
            return !0;
        }
        return !1;
    }
    function JA(l, _A) {
        let qA = Y, FA = !1;
        if (l) {
            if (qA = q.get(_A), qA === void 0) qA = [], q.set(_A, qA);
            let dA = l.textures;
            if (qA.length !== dA.length || qA[0] !== A.COLOR_ATTACHMENT0) {
                for (let cA = 0, FQ = dA.length; cA < FQ; cA++) qA[cA] = A.COLOR_ATTACHMENT0 + cA;
                qA.length = dA.length, FA = !0;
            }
        } else if (qA[0] !== A.BACK) qA[0] = A.BACK, FA = !0;
        if (FA) A.drawBuffers(qA);
    }
    function DA(l) {
        if (W !== l) return A.useProgram(l), W = l, !0;
        return !1;
    }
    let xA = {
        [CJ]: A.FUNC_ADD,
        [iX]: A.FUNC_SUBTRACT,
        [nX]: A.FUNC_REVERSE_SUBTRACT
    };
    xA[aX] = A.MIN, xA[rX] = A.MAX;
    let u = {
        [tX]: A.ZERO,
        [eX]: A.ONE,
        [AF]: A.SRC_COLOR,
        [BF]: A.SRC_ALPHA,
        [UF]: A.SRC_ALPHA_SATURATE,
        [KF]: A.DST_COLOR,
        [IF]: A.DST_ALPHA,
        [QF]: A.ONE_MINUS_SRC_COLOR,
        [EF]: A.ONE_MINUS_SRC_ALPHA,
        [JF]: A.ONE_MINUS_DST_COLOR,
        [CF]: A.ONE_MINUS_DST_ALPHA,
        [GF]: A.CONSTANT_COLOR,
        [ZF]: A.ONE_MINUS_CONSTANT_COLOR,
        [HF]: A.CONSTANT_ALPHA,
        [qF]: A.ONE_MINUS_CONSTANT_ALPHA
    };
    function vA(l, _A, qA, FA, dA, cA, FQ, nQ, wB, iA) {
        if (l === SI) {
            if ($ === !0) s(A.BLEND), $ = !1;
            return;
        }
        if ($ === !1) S(A.BLEND), $ = !0;
        if (l !== oX) {
            if (l !== D || iA !== V) {
                if (R !== CJ || F !== CJ) A.blendEquation(A.FUNC_ADD), R = CJ, F = CJ;
                if (iA) switch (l) {
                  case o1:
                    A.blendFuncSeparate(A.ONE, A.ONE_MINUS_SRC_ALPHA, A.ONE, A.ONE_MINUS_SRC_ALPHA);
                    break;

                  case YC:
                    A.blendFunc(A.ONE, A.ONE);
                    break;

                  case dH:
                    A.blendFuncSeparate(A.ZERO, A.ONE_MINUS_SRC_COLOR, A.ZERO, A.ONE);
                    break;

                  case pH:
                    A.blendFuncSeparate(A.ZERO, A.SRC_COLOR, A.ZERO, A.SRC_ALPHA);
                    break;

                  default:
                    console.error("THREE.WebGLState: Invalid blending: ", l);
                    break;
                } else switch (l) {
                  case o1:
                    A.blendFuncSeparate(A.SRC_ALPHA, A.ONE_MINUS_SRC_ALPHA, A.ONE, A.ONE_MINUS_SRC_ALPHA);
                    break;

                  case YC:
                    A.blendFunc(A.SRC_ALPHA, A.ONE);
                    break;

                  case dH:
                    A.blendFuncSeparate(A.ZERO, A.ONE_MINUS_SRC_COLOR, A.ZERO, A.ONE);
                    break;

                  case pH:
                    A.blendFunc(A.ZERO, A.SRC_COLOR);
                    break;

                  default:
                    console.error("THREE.WebGLState: Invalid blending: ", l);
                    break;
                }
                N = null, X = null, P = null, L = null, z.set(0, 0, 0), T = 0, D = l, V = iA;
            }
            return;
        }
        if (dA = dA || _A, cA = cA || qA, FQ = FQ || FA, _A !== R || dA !== F) A.blendEquationSeparate(xA[_A], xA[dA]), 
        R = _A, F = dA;
        if (qA !== N || FA !== X || cA !== P || FQ !== L) A.blendFuncSeparate(u[qA], u[FA], u[cA], u[FQ]), 
        N = qA, X = FA, P = cA, L = FQ;
        if (nQ.equals(z) === !1 || wB !== T) A.blendColor(nQ.r, nQ.g, nQ.b, wB), z.copy(nQ), 
        T = wB;
        D = l, V = !1;
    }
    function tA(l, _A) {
        l.side === hB ? s(A.CULL_FACE) : S(A.CULL_FACE);
        let qA = l.side === fE;
        if (_A) qA = !qA;
        UQ(qA), l.blending === o1 && l.transparent === !1 ? vA(SI) : vA(l.blending, l.blendEquation, l.blendSrc, l.blendDst, l.blendEquationAlpha, l.blendSrcAlpha, l.blendDstAlpha, l.blendColor, l.blendAlpha, l.premultipliedAlpha), 
        K.setFunc(l.depthFunc), K.setTest(l.depthTest), K.setMask(l.depthWrite), C.setMask(l.colorWrite);
        let FA = l.stencilWrite;
        if (J.setTest(FA), FA) J.setMask(l.stencilWriteMask), J.setFunc(l.stencilFunc, l.stencilRef, l.stencilFuncMask), 
        J.setOp(l.stencilFail, l.stencilZFail, l.stencilZPass);
        rA(l.polygonOffset, l.polygonOffsetFactor, l.polygonOffsetUnits), l.alphaToCoverage === !0 ? S(A.SAMPLE_ALPHA_TO_COVERAGE) : s(A.SAMPLE_ALPHA_TO_COVERAGE);
    }
    function UQ(l) {
        if (O !== l) {
            if (l) A.frontFace(A.CW); else A.frontFace(A.CCW);
            O = l;
        }
    }
    function n(l) {
        if (l !== cX) {
            if (S(A.CULL_FACE), l !== x) if (l === gH) A.cullFace(A.BACK); else if (l === lX) A.cullFace(A.FRONT); else A.cullFace(A.FRONT_AND_BACK);
        } else s(A.CULL_FACE);
        x = l;
    }
    function YQ(l) {
        if (l !== j) {
            if (c) A.lineWidth(l);
            j = l;
        }
    }
    function rA(l, _A, qA) {
        if (l) {
            if (S(A.POLYGON_OFFSET_FILL), h !== _A || p !== qA) A.polygonOffset(_A, qA), h = _A, 
            p = qA;
        } else s(A.POLYGON_OFFSET_FILL);
    }
    function CQ(l) {
        if (l) S(A.SCISSOR_TEST); else s(A.SCISSOR_TEST);
    }
    function d(l) {
        if (l === void 0) l = A.TEXTURE0 + i - 1;
        if (KA !== l) A.activeTexture(l), KA = l;
    }
    function y(l, _A, qA) {
        if (qA === void 0) if (KA === null) qA = A.TEXTURE0 + i - 1; else qA = KA;
        let FA = g[qA];
        if (FA === void 0) FA = {
            type: void 0,
            texture: void 0
        }, g[qA] = FA;
        if (FA.type !== l || FA.texture !== _A) {
            if (KA !== qA) A.activeTexture(qA), KA = qA;
            A.bindTexture(l, _A || M[l]), FA.type = l, FA.texture = _A;
        }
    }
    function CA() {
        let l = g[KA];
        if (l !== void 0 && l.type !== void 0) A.bindTexture(l.type, null), l.type = void 0, 
        l.texture = void 0;
    }
    function zA() {
        try {
            A.compressedTexImage2D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function WA() {
        try {
            A.compressedTexImage3D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function HA() {
        try {
            A.texSubImage2D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function gA() {
        try {
            A.texSubImage3D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function fA() {
        try {
            A.compressedTexSubImage2D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function MA() {
        try {
            A.compressedTexSubImage3D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function KQ() {
        try {
            A.texStorage2D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function jA() {
        try {
            A.texStorage3D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function uA() {
        try {
            A.texImage2D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function kQ() {
        try {
            A.texImage3D(...arguments);
        } catch (l) {
            console.error("THREE.WebGLState:", l);
        }
    }
    function HQ(l) {
        if (IA.equals(l) === !1) A.scissor(l.x, l.y, l.z, l.w), IA.copy(l);
    }
    function bA(l) {
        if (XA.equals(l) === !1) A.viewport(l.x, l.y, l.z, l.w), XA.copy(l);
    }
    function $Q(l, _A) {
        let qA = G.get(_A);
        if (qA === void 0) qA = new WeakMap, G.set(_A, qA);
        let FA = qA.get(l);
        if (FA === void 0) FA = A.getUniformBlockIndex(_A, l.name), qA.set(l, FA);
    }
    function XQ(l, _A) {
        let FA = G.get(_A).get(l);
        if (U.get(_A) !== FA) A.uniformBlockBinding(_A, FA, l.__bindingPointIndex), U.set(_A, FA);
    }
    function mQ() {
        A.disable(A.BLEND), A.disable(A.CULL_FACE), A.disable(A.DEPTH_TEST), A.disable(A.POLYGON_OFFSET_FILL), 
        A.disable(A.SCISSOR_TEST), A.disable(A.STENCIL_TEST), A.disable(A.SAMPLE_ALPHA_TO_COVERAGE), 
        A.blendEquation(A.FUNC_ADD), A.blendFunc(A.ONE, A.ZERO), A.blendFuncSeparate(A.ONE, A.ZERO, A.ONE, A.ZERO), 
        A.blendColor(0, 0, 0, 0), A.colorMask(!0, !0, !0, !0), A.clearColor(0, 0, 0, 0), 
        A.depthMask(!0), A.depthFunc(A.LESS), K.setReversed(!1), A.clearDepth(1), A.stencilMask(4294967295), 
        A.stencilFunc(A.ALWAYS, 0, 4294967295), A.stencilOp(A.KEEP, A.KEEP, A.KEEP), A.clearStencil(0), 
        A.cullFace(A.BACK), A.frontFace(A.CCW), A.polygonOffset(0, 0), A.activeTexture(A.TEXTURE0), 
        A.bindFramebuffer(A.FRAMEBUFFER, null), A.bindFramebuffer(A.DRAW_FRAMEBUFFER, null), 
        A.bindFramebuffer(A.READ_FRAMEBUFFER, null), A.useProgram(null), A.lineWidth(1), 
        A.scissor(0, 0, A.canvas.width, A.canvas.height), A.viewport(0, 0, A.canvas.width, A.canvas.height), 
        H = {}, KA = null, g = {}, Z = {}, q = new WeakMap, Y = [], W = null, $ = !1, D = null, 
        R = null, N = null, X = null, F = null, P = null, L = null, z = new pA(0, 0, 0), 
        T = 0, V = !1, O = null, x = null, j = null, h = null, p = null, IA.set(0, 0, A.canvas.width, A.canvas.height), 
        XA.set(0, 0, A.canvas.width, A.canvas.height), C.reset(), K.reset(), J.reset();
    }
    return {
        buffers: {
            color: C,
            depth: K,
            stencil: J
        },
        enable: S,
        disable: s,
        bindFramebuffer: QA,
        drawBuffers: JA,
        useProgram: DA,
        setBlending: vA,
        setMaterial: tA,
        setFlipSided: UQ,
        setCullFace: n,
        setLineWidth: YQ,
        setPolygonOffset: rA,
        setScissorTest: CQ,
        activeTexture: d,
        bindTexture: y,
        unbindTexture: CA,
        compressedTexImage2D: zA,
        compressedTexImage3D: WA,
        texImage2D: uA,
        texImage3D: kQ,
        updateUBOMapping: $Q,
        uniformBlockBinding: XQ,
        texStorage2D: KQ,
        texStorage3D: jA,
        texSubImage2D: HA,
        texSubImage3D: gA,
        compressedTexSubImage2D: fA,
        compressedTexSubImage3D: MA,
        scissor: HQ,
        viewport: bA,
        reset: mQ
    };
}

function tS(A, Q, B, E, I, C, K) {
    let Z, J = Q.has("WEBGL_multisampled_render_to_texture") ? Q.get("WEBGL_multisampled_render_to_texture") : null, U = typeof navigator === "undefined" ? !1 : /OculusBrowser/g.test(navigator.userAgent), G = new kA, H = new WeakMap, q = new WeakMap, Y = !1;
    try {
        Y = typeof OffscreenCanvas !== "undefined" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch (d) {}
    function W(d, y) {
        return Y ? new OffscreenCanvas(d, y) : IJ("canvas");
    }
    function $(d, y, CA) {
        let zA = 1, WA = CQ(d);
        if (WA.width > CA || WA.height > CA) zA = CA / Math.max(WA.width, WA.height);
        if (zA < 1) if (typeof HTMLImageElement !== "undefined" && d instanceof HTMLImageElement || typeof HTMLCanvasElement !== "undefined" && d instanceof HTMLCanvasElement || typeof ImageBitmap !== "undefined" && d instanceof ImageBitmap || typeof VideoFrame !== "undefined" && d instanceof VideoFrame) {
            let HA = Math.floor(zA * WA.width), gA = Math.floor(zA * WA.height);
            if (Z === void 0) Z = W(HA, gA);
            let fA = y ? W(HA, gA) : Z;
            return fA.width = HA, fA.height = gA, fA.getContext("2d").drawImage(d, 0, 0, HA, gA), 
            console.warn("THREE.WebGLRenderer: Texture has been resized from (" + WA.width + "x" + WA.height + ") to (" + HA + "x" + gA + ")."), 
            fA;
        } else {
            if ("data" in d) console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + WA.width + "x" + WA.height + ").");
            return d;
        }
        return d;
    }
    function D(d) {
        return d.generateMipmaps;
    }
    function R(d) {
        A.generateMipmap(d);
    }
    function N(d) {
        if (d.isWebGLCubeRenderTarget) return A.TEXTURE_CUBE_MAP;
        if (d.isWebGL3DRenderTarget) return A.TEXTURE_3D;
        if (d.isWebGLArrayRenderTarget || d.isCompressedArrayTexture) return A.TEXTURE_2D_ARRAY;
        return A.TEXTURE_2D;
    }
    function X(d, y, CA, zA, WA = !1) {
        if (d !== null) {
            if (A[d] !== void 0) return A[d];
            console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + d + "'");
        }
        let HA = y;
        if (y === A.RED) {
            if (CA === A.FLOAT) HA = A.R32F;
            if (CA === A.HALF_FLOAT) HA = A.R16F;
            if (CA === A.UNSIGNED_BYTE) HA = A.R8;
        }
        if (y === A.RED_INTEGER) {
            if (CA === A.UNSIGNED_BYTE) HA = A.R8UI;
            if (CA === A.UNSIGNED_SHORT) HA = A.R16UI;
            if (CA === A.UNSIGNED_INT) HA = A.R32UI;
            if (CA === A.BYTE) HA = A.R8I;
            if (CA === A.SHORT) HA = A.R16I;
            if (CA === A.INT) HA = A.R32I;
        }
        if (y === A.RG) {
            if (CA === A.FLOAT) HA = A.RG32F;
            if (CA === A.HALF_FLOAT) HA = A.RG16F;
            if (CA === A.UNSIGNED_BYTE) HA = A.RG8;
        }
        if (y === A.RG_INTEGER) {
            if (CA === A.UNSIGNED_BYTE) HA = A.RG8UI;
            if (CA === A.UNSIGNED_SHORT) HA = A.RG16UI;
            if (CA === A.UNSIGNED_INT) HA = A.RG32UI;
            if (CA === A.BYTE) HA = A.RG8I;
            if (CA === A.SHORT) HA = A.RG16I;
            if (CA === A.INT) HA = A.RG32I;
        }
        if (y === A.RGB_INTEGER) {
            if (CA === A.UNSIGNED_BYTE) HA = A.RGB8UI;
            if (CA === A.UNSIGNED_SHORT) HA = A.RGB16UI;
            if (CA === A.UNSIGNED_INT) HA = A.RGB32UI;
            if (CA === A.BYTE) HA = A.RGB8I;
            if (CA === A.SHORT) HA = A.RGB16I;
            if (CA === A.INT) HA = A.RGB32I;
        }
        if (y === A.RGBA_INTEGER) {
            if (CA === A.UNSIGNED_BYTE) HA = A.RGBA8UI;
            if (CA === A.UNSIGNED_SHORT) HA = A.RGBA16UI;
            if (CA === A.UNSIGNED_INT) HA = A.RGBA32UI;
            if (CA === A.BYTE) HA = A.RGBA8I;
            if (CA === A.SHORT) HA = A.RGBA16I;
            if (CA === A.INT) HA = A.RGBA32I;
        }
        if (y === A.RGB) if (CA === A.UNSIGNED_INT_5_9_9_9_REV) HA = A.RGB9_E5;
        if (y === A.RGBA) {
            let gA = WA ? yG : bQ.getTransfer(zA);
            if (CA === A.FLOAT) HA = A.RGBA32F;
            if (CA === A.HALF_FLOAT) HA = A.RGBA16F;
            if (CA === A.UNSIGNED_BYTE) HA = gA === zB ? A.SRGB8_ALPHA8 : A.RGBA8;
            if (CA === A.UNSIGNED_SHORT_4_4_4_4) HA = A.RGBA4;
            if (CA === A.UNSIGNED_SHORT_5_5_5_1) HA = A.RGB5_A1;
        }
        if (HA === A.R16F || HA === A.R32F || HA === A.RG16F || HA === A.RG32F || HA === A.RGBA16F || HA === A.RGBA32F) Q.get("EXT_color_buffer_float");
        return HA;
    }
    function F(d, y) {
        let CA;
        if (d) {
            if (y === null || y === UJ || y === GJ) CA = A.DEPTH24_STENCIL8; else if (y === J0) CA = A.DEPTH32F_STENCIL8; else if (y === a1) CA = A.DEPTH24_STENCIL8, 
            console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.");
        } else if (y === null || y === UJ || y === GJ) CA = A.DEPTH_COMPONENT24; else if (y === J0) CA = A.DEPTH_COMPONENT32F; else if (y === a1) CA = A.DEPTH_COMPONENT16;
        return CA;
    }
    function P(d, y) {
        if (D(d) === !0 || d.isFramebufferTexture && d.minFilter !== K0 && d.minFilter !== q0) return Math.log2(Math.max(y.width, y.height)) + 1; else if (d.mipmaps !== void 0 && d.mipmaps.length > 0) return d.mipmaps.length; else if (d.isCompressedTexture && Array.isArray(d.image)) return y.mipmaps.length; else return 1;
    }
    function L(d) {
        let y = d.target;
        if (y.removeEventListener("dispose", L), T(y), y.isVideoTexture) H.delete(y);
    }
    function z(d) {
        let y = d.target;
        y.removeEventListener("dispose", z), O(y);
    }
    function T(d) {
        let y = E.get(d);
        if (y.__webglInit === void 0) return;
        let CA = d.source, zA = q.get(CA);
        if (zA) {
            let WA = zA[y.__cacheKey];
            if (WA.usedTimes--, WA.usedTimes === 0) V(d);
            if (Object.keys(zA).length === 0) q.delete(CA);
        }
        E.remove(d);
    }
    function V(d) {
        let y = E.get(d);
        A.deleteTexture(y.__webglTexture);
        let CA = d.source, zA = q.get(CA);
        delete zA[y.__cacheKey], K.memory.textures--;
    }
    function O(d) {
        let y = E.get(d);
        if (d.depthTexture) d.depthTexture.dispose(), E.remove(d.depthTexture);
        if (d.isWebGLCubeRenderTarget) for (let zA = 0; zA < 6; zA++) {
            if (Array.isArray(y.__webglFramebuffer[zA])) for (let WA = 0; WA < y.__webglFramebuffer[zA].length; WA++) A.deleteFramebuffer(y.__webglFramebuffer[zA][WA]); else A.deleteFramebuffer(y.__webglFramebuffer[zA]);
            if (y.__webglDepthbuffer) A.deleteRenderbuffer(y.__webglDepthbuffer[zA]);
        } else {
            if (Array.isArray(y.__webglFramebuffer)) for (let zA = 0; zA < y.__webglFramebuffer.length; zA++) A.deleteFramebuffer(y.__webglFramebuffer[zA]); else A.deleteFramebuffer(y.__webglFramebuffer);
            if (y.__webglDepthbuffer) A.deleteRenderbuffer(y.__webglDepthbuffer);
            if (y.__webglMultisampledFramebuffer) A.deleteFramebuffer(y.__webglMultisampledFramebuffer);
            if (y.__webglColorRenderbuffer) for (let zA = 0; zA < y.__webglColorRenderbuffer.length; zA++) if (y.__webglColorRenderbuffer[zA]) A.deleteRenderbuffer(y.__webglColorRenderbuffer[zA]);
            if (y.__webglDepthRenderbuffer) A.deleteRenderbuffer(y.__webglDepthRenderbuffer);
        }
        let CA = d.textures;
        for (let zA = 0, WA = CA.length; zA < WA; zA++) {
            let HA = E.get(CA[zA]);
            if (HA.__webglTexture) A.deleteTexture(HA.__webglTexture), K.memory.textures--;
            E.remove(CA[zA]);
        }
        E.remove(d);
    }
    let x = 0;
    function j() {
        x = 0;
    }
    function h() {
        let d = x;
        if (d >= I.maxTextures) console.warn("THREE.WebGLTextures: Trying to use " + d + " texture units while this GPU supports only " + I.maxTextures);
        return x += 1, d;
    }
    function p(d) {
        let y = [];
        return y.push(d.wrapS), y.push(d.wrapT), y.push(d.wrapR || 0), y.push(d.magFilter), 
        y.push(d.minFilter), y.push(d.anisotropy), y.push(d.internalFormat), y.push(d.format), 
        y.push(d.type), y.push(d.generateMipmaps), y.push(d.premultiplyAlpha), y.push(d.flipY), 
        y.push(d.unpackAlignment), y.push(d.colorSpace), y.join();
    }
    function i(d, y) {
        let CA = E.get(d);
        if (d.isVideoTexture) YQ(d);
        if (d.isRenderTargetTexture === !1 && d.version > 0 && CA.__version !== d.version) {
            let zA = d.image;
            if (zA === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found."); else if (zA.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete"); else {
                XA(CA, d, y);
                return;
            }
        }
        B.bindTexture(A.TEXTURE_2D, CA.__webglTexture, A.TEXTURE0 + y);
    }
    function c(d, y) {
        let CA = E.get(d);
        if (d.version > 0 && CA.__version !== d.version) {
            XA(CA, d, y);
            return;
        }
        B.bindTexture(A.TEXTURE_2D_ARRAY, CA.__webglTexture, A.TEXTURE0 + y);
    }
    function t(d, y) {
        let CA = E.get(d);
        if (d.version > 0 && CA.__version !== d.version) {
            XA(CA, d, y);
            return;
        }
        B.bindTexture(A.TEXTURE_3D, CA.__webglTexture, A.TEXTURE0 + y);
    }
    function a(d, y) {
        let CA = E.get(d);
        if (d.version > 0 && CA.__version !== d.version) {
            f(CA, d, y);
            return;
        }
        B.bindTexture(A.TEXTURE_CUBE_MAP, CA.__webglTexture, A.TEXTURE0 + y);
    }
    let KA = {
        [DC]: A.REPEAT,
        [kG]: A.CLAMP_TO_EDGE,
        [wG]: A.MIRRORED_REPEAT
    }, g = {
        [K0]: A.NEAREST,
        [PG]: A.NEAREST_MIPMAP_NEAREST,
        [i8]: A.NEAREST_MIPMAP_LINEAR,
        [q0]: A.LINEAR,
        [JJ]: A.LINEAR_MIPMAP_NEAREST,
        [rE]: A.LINEAR_MIPMAP_LINEAR
    }, OA = {
        [xF]: A.NEVER,
        [uF]: A.ALWAYS,
        [fF]: A.LESS,
        [Dq]: A.LEQUAL,
        [bF]: A.EQUAL,
        [gF]: A.GEQUAL,
        [hF]: A.GREATER,
        [vF]: A.NOTEQUAL
    };
    function PA(d, y) {
        if (y.type === J0 && Q.has("OES_texture_float_linear") === !1 && (y.magFilter === q0 || y.magFilter === JJ || y.magFilter === i8 || y.magFilter === rE || y.minFilter === q0 || y.minFilter === JJ || y.minFilter === i8 || y.minFilter === rE)) console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");
        if (A.texParameteri(d, A.TEXTURE_WRAP_S, KA[y.wrapS]), A.texParameteri(d, A.TEXTURE_WRAP_T, KA[y.wrapT]), 
        d === A.TEXTURE_3D || d === A.TEXTURE_2D_ARRAY) A.texParameteri(d, A.TEXTURE_WRAP_R, KA[y.wrapR]);
        if (A.texParameteri(d, A.TEXTURE_MAG_FILTER, g[y.magFilter]), A.texParameteri(d, A.TEXTURE_MIN_FILTER, g[y.minFilter]), 
        y.compareFunction) A.texParameteri(d, A.TEXTURE_COMPARE_MODE, A.COMPARE_REF_TO_TEXTURE), 
        A.texParameteri(d, A.TEXTURE_COMPARE_FUNC, OA[y.compareFunction]);
        if (Q.has("EXT_texture_filter_anisotropic") === !0) {
            if (y.magFilter === K0) return;
            if (y.minFilter !== i8 && y.minFilter !== rE) return;
            if (y.type === J0 && Q.has("OES_texture_float_linear") === !1) return;
            if (y.anisotropy > 1 || E.get(y).__currentAnisotropy) {
                let CA = Q.get("EXT_texture_filter_anisotropic");
                A.texParameterf(d, CA.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, I.getMaxAnisotropy())), 
                E.get(y).__currentAnisotropy = y.anisotropy;
            }
        }
    }
    function IA(d, y) {
        let CA = !1;
        if (d.__webglInit === void 0) d.__webglInit = !0, y.addEventListener("dispose", L);
        let zA = y.source, WA = q.get(zA);
        if (WA === void 0) WA = {}, q.set(zA, WA);
        let HA = p(y);
        if (HA !== d.__cacheKey) {
            if (WA[HA] === void 0) WA[HA] = {
                texture: A.createTexture(),
                usedTimes: 0
            }, K.memory.textures++, CA = !0;
            WA[HA].usedTimes++;
            let gA = WA[d.__cacheKey];
            if (gA !== void 0) if (WA[d.__cacheKey].usedTimes--, gA.usedTimes === 0) V(y);
            d.__cacheKey = HA, d.__webglTexture = WA[HA].texture;
        }
        return CA;
    }
    function XA(d, y, CA) {
        let zA = A.TEXTURE_2D;
        if (y.isDataArrayTexture || y.isCompressedArrayTexture) zA = A.TEXTURE_2D_ARRAY;
        if (y.isData3DTexture) zA = A.TEXTURE_3D;
        let WA = IA(d, y), HA = y.source;
        B.bindTexture(zA, d.__webglTexture, A.TEXTURE0 + CA);
        let gA = E.get(HA);
        if (HA.version !== gA.__version || WA === !0) {
            B.activeTexture(A.TEXTURE0 + CA);
            let fA = bQ.getPrimaries(bQ.workingColorSpace), MA = y.colorSpace === TI ? null : bQ.getPrimaries(y.colorSpace), KQ = y.colorSpace === TI || fA === MA ? A.NONE : A.BROWSER_DEFAULT_WEBGL;
            A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, y.flipY), A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), 
            A.pixelStorei(A.UNPACK_ALIGNMENT, y.unpackAlignment), A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL, KQ);
            let jA = $(y.image, !1, I.maxTextureSize);
            jA = rA(y, jA);
            let uA = C.convert(y.format, y.colorSpace), kQ = C.convert(y.type), HQ = X(y.internalFormat, uA, kQ, y.colorSpace, y.isVideoTexture);
            PA(zA, y);
            let bA, $Q = y.mipmaps, XQ = y.isVideoTexture !== !0, mQ = gA.__version === void 0 || WA === !0, l = HA.dataReady, _A = P(y, jA);
            if (y.isDepthTexture) {
                if (HQ = F(y.format === r1, y.type), mQ) if (XQ) B.texStorage2D(A.TEXTURE_2D, 1, HQ, jA.width, jA.height); else B.texImage2D(A.TEXTURE_2D, 0, HQ, jA.width, jA.height, 0, uA, kQ, null);
            } else if (y.isDataTexture) if ($Q.length > 0) {
                if (XQ && mQ) B.texStorage2D(A.TEXTURE_2D, _A, HQ, $Q[0].width, $Q[0].height);
                for (let qA = 0, FA = $Q.length; qA < FA; qA++) if (bA = $Q[qA], XQ) {
                    if (l) B.texSubImage2D(A.TEXTURE_2D, qA, 0, 0, bA.width, bA.height, uA, kQ, bA.data);
                } else B.texImage2D(A.TEXTURE_2D, qA, HQ, bA.width, bA.height, 0, uA, kQ, bA.data);
                y.generateMipmaps = !1;
            } else if (XQ) {
                if (mQ) B.texStorage2D(A.TEXTURE_2D, _A, HQ, jA.width, jA.height);
                if (l) B.texSubImage2D(A.TEXTURE_2D, 0, 0, 0, jA.width, jA.height, uA, kQ, jA.data);
            } else B.texImage2D(A.TEXTURE_2D, 0, HQ, jA.width, jA.height, 0, uA, kQ, jA.data); else if (y.isCompressedTexture) if (y.isCompressedArrayTexture) {
                if (XQ && mQ) B.texStorage3D(A.TEXTURE_2D_ARRAY, _A, HQ, $Q[0].width, $Q[0].height, jA.depth);
                for (let qA = 0, FA = $Q.length; qA < FA; qA++) if (bA = $Q[qA], y.format !== x0) if (uA !== null) if (XQ) {
                    if (l) if (y.layerUpdates.size > 0) {
                        let dA = dq(bA.width, bA.height, y.format, y.type);
                        for (let cA of y.layerUpdates) {
                            let FQ = bA.data.subarray(cA * dA / bA.data.BYTES_PER_ELEMENT, (cA + 1) * dA / bA.data.BYTES_PER_ELEMENT);
                            B.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY, qA, 0, 0, cA, bA.width, bA.height, 1, uA, FQ);
                        }
                        y.clearLayerUpdates();
                    } else B.compressedTexSubImage3D(A.TEXTURE_2D_ARRAY, qA, 0, 0, 0, bA.width, bA.height, jA.depth, uA, bA.data);
                } else B.compressedTexImage3D(A.TEXTURE_2D_ARRAY, qA, HQ, bA.width, bA.height, jA.depth, 0, bA.data, 0, 0); else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"); else if (XQ) {
                    if (l) B.texSubImage3D(A.TEXTURE_2D_ARRAY, qA, 0, 0, 0, bA.width, bA.height, jA.depth, uA, kQ, bA.data);
                } else B.texImage3D(A.TEXTURE_2D_ARRAY, qA, HQ, bA.width, bA.height, jA.depth, 0, uA, kQ, bA.data);
            } else {
                if (XQ && mQ) B.texStorage2D(A.TEXTURE_2D, _A, HQ, $Q[0].width, $Q[0].height);
                for (let qA = 0, FA = $Q.length; qA < FA; qA++) if (bA = $Q[qA], y.format !== x0) if (uA !== null) if (XQ) {
                    if (l) B.compressedTexSubImage2D(A.TEXTURE_2D, qA, 0, 0, bA.width, bA.height, uA, bA.data);
                } else B.compressedTexImage2D(A.TEXTURE_2D, qA, HQ, bA.width, bA.height, 0, bA.data); else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"); else if (XQ) {
                    if (l) B.texSubImage2D(A.TEXTURE_2D, qA, 0, 0, bA.width, bA.height, uA, kQ, bA.data);
                } else B.texImage2D(A.TEXTURE_2D, qA, HQ, bA.width, bA.height, 0, uA, kQ, bA.data);
            } else if (y.isDataArrayTexture) if (XQ) {
                if (mQ) B.texStorage3D(A.TEXTURE_2D_ARRAY, _A, HQ, jA.width, jA.height, jA.depth);
                if (l) if (y.layerUpdates.size > 0) {
                    let qA = dq(jA.width, jA.height, y.format, y.type);
                    for (let FA of y.layerUpdates) {
                        let dA = jA.data.subarray(FA * qA / jA.data.BYTES_PER_ELEMENT, (FA + 1) * qA / jA.data.BYTES_PER_ELEMENT);
                        B.texSubImage3D(A.TEXTURE_2D_ARRAY, 0, 0, 0, FA, jA.width, jA.height, 1, uA, kQ, dA);
                    }
                    y.clearLayerUpdates();
                } else B.texSubImage3D(A.TEXTURE_2D_ARRAY, 0, 0, 0, 0, jA.width, jA.height, jA.depth, uA, kQ, jA.data);
            } else B.texImage3D(A.TEXTURE_2D_ARRAY, 0, HQ, jA.width, jA.height, jA.depth, 0, uA, kQ, jA.data); else if (y.isData3DTexture) if (XQ) {
                if (mQ) B.texStorage3D(A.TEXTURE_3D, _A, HQ, jA.width, jA.height, jA.depth);
                if (l) B.texSubImage3D(A.TEXTURE_3D, 0, 0, 0, 0, jA.width, jA.height, jA.depth, uA, kQ, jA.data);
            } else B.texImage3D(A.TEXTURE_3D, 0, HQ, jA.width, jA.height, jA.depth, 0, uA, kQ, jA.data); else if (y.isFramebufferTexture) {
                if (mQ) if (XQ) B.texStorage2D(A.TEXTURE_2D, _A, HQ, jA.width, jA.height); else {
                    let {width: qA, height: FA} = jA;
                    for (let dA = 0; dA < _A; dA++) B.texImage2D(A.TEXTURE_2D, dA, HQ, qA, FA, 0, uA, kQ, null), 
                    qA >>= 1, FA >>= 1;
                }
            } else if ($Q.length > 0) {
                if (XQ && mQ) {
                    let qA = CQ($Q[0]);
                    B.texStorage2D(A.TEXTURE_2D, _A, HQ, qA.width, qA.height);
                }
                for (let qA = 0, FA = $Q.length; qA < FA; qA++) if (bA = $Q[qA], XQ) {
                    if (l) B.texSubImage2D(A.TEXTURE_2D, qA, 0, 0, uA, kQ, bA);
                } else B.texImage2D(A.TEXTURE_2D, qA, HQ, uA, kQ, bA);
                y.generateMipmaps = !1;
            } else if (XQ) {
                if (mQ) {
                    let qA = CQ(jA);
                    B.texStorage2D(A.TEXTURE_2D, _A, HQ, qA.width, qA.height);
                }
                if (l) B.texSubImage2D(A.TEXTURE_2D, 0, 0, 0, uA, kQ, jA);
            } else B.texImage2D(A.TEXTURE_2D, 0, HQ, uA, kQ, jA);
            if (D(y)) R(zA);
            if (gA.__version = HA.version, y.onUpdate) y.onUpdate(y);
        }
        d.__version = y.version;
    }
    function f(d, y, CA) {
        if (y.image.length !== 6) return;
        let zA = IA(d, y), WA = y.source;
        B.bindTexture(A.TEXTURE_CUBE_MAP, d.__webglTexture, A.TEXTURE0 + CA);
        let HA = E.get(WA);
        if (WA.version !== HA.__version || zA === !0) {
            B.activeTexture(A.TEXTURE0 + CA);
            let gA = bQ.getPrimaries(bQ.workingColorSpace), fA = y.colorSpace === TI ? null : bQ.getPrimaries(y.colorSpace), MA = y.colorSpace === TI || gA === fA ? A.NONE : A.BROWSER_DEFAULT_WEBGL;
            A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, y.flipY), A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), 
            A.pixelStorei(A.UNPACK_ALIGNMENT, y.unpackAlignment), A.pixelStorei(A.UNPACK_COLORSPACE_CONVERSION_WEBGL, MA);
            let KQ = y.isCompressedTexture || y.image[0].isCompressedTexture, jA = y.image[0] && y.image[0].isDataTexture, uA = [];
            for (let FA = 0; FA < 6; FA++) {
                if (!KQ && !jA) uA[FA] = $(y.image[FA], !0, I.maxCubemapSize); else uA[FA] = jA ? y.image[FA].image : y.image[FA];
                uA[FA] = rA(y, uA[FA]);
            }
            let kQ = uA[0], HQ = C.convert(y.format, y.colorSpace), bA = C.convert(y.type), $Q = X(y.internalFormat, HQ, bA, y.colorSpace), XQ = y.isVideoTexture !== !0, mQ = HA.__version === void 0 || zA === !0, l = WA.dataReady, _A = P(y, kQ);
            PA(A.TEXTURE_CUBE_MAP, y);
            let qA;
            if (KQ) {
                if (XQ && mQ) B.texStorage2D(A.TEXTURE_CUBE_MAP, _A, $Q, kQ.width, kQ.height);
                for (let FA = 0; FA < 6; FA++) {
                    qA = uA[FA].mipmaps;
                    for (let dA = 0; dA < qA.length; dA++) {
                        let cA = qA[dA];
                        if (y.format !== x0) if (HQ !== null) if (XQ) {
                            if (l) B.compressedTexSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA, 0, 0, cA.width, cA.height, HQ, cA.data);
                        } else B.compressedTexImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA, $Q, cA.width, cA.height, 0, cA.data); else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"); else if (XQ) {
                            if (l) B.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA, 0, 0, cA.width, cA.height, HQ, bA, cA.data);
                        } else B.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA, $Q, cA.width, cA.height, 0, HQ, bA, cA.data);
                    }
                }
            } else {
                if (qA = y.mipmaps, XQ && mQ) {
                    if (qA.length > 0) _A++;
                    let FA = CQ(uA[0]);
                    B.texStorage2D(A.TEXTURE_CUBE_MAP, _A, $Q, FA.width, FA.height);
                }
                for (let FA = 0; FA < 6; FA++) if (jA) {
                    if (XQ) {
                        if (l) B.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, 0, 0, 0, uA[FA].width, uA[FA].height, HQ, bA, uA[FA].data);
                    } else B.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, 0, $Q, uA[FA].width, uA[FA].height, 0, HQ, bA, uA[FA].data);
                    for (let dA = 0; dA < qA.length; dA++) {
                        let FQ = qA[dA].image[FA].image;
                        if (XQ) {
                            if (l) B.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA + 1, 0, 0, FQ.width, FQ.height, HQ, bA, FQ.data);
                        } else B.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA + 1, $Q, FQ.width, FQ.height, 0, HQ, bA, FQ.data);
                    }
                } else {
                    if (XQ) {
                        if (l) B.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, 0, 0, 0, HQ, bA, uA[FA]);
                    } else B.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, 0, $Q, HQ, bA, uA[FA]);
                    for (let dA = 0; dA < qA.length; dA++) {
                        let cA = qA[dA];
                        if (XQ) {
                            if (l) B.texSubImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA + 1, 0, 0, HQ, bA, cA.image[FA]);
                        } else B.texImage2D(A.TEXTURE_CUBE_MAP_POSITIVE_X + FA, dA + 1, $Q, HQ, bA, cA.image[FA]);
                    }
                }
            }
            if (D(y)) R(A.TEXTURE_CUBE_MAP);
            if (HA.__version = WA.version, y.onUpdate) y.onUpdate(y);
        }
        d.__version = y.version;
    }
    function M(d, y, CA, zA, WA, HA) {
        let gA = C.convert(CA.format, CA.colorSpace), fA = C.convert(CA.type), MA = X(CA.internalFormat, gA, fA, CA.colorSpace), KQ = E.get(y), jA = E.get(CA);
        if (jA.__renderTarget = y, !KQ.__hasExternalTextures) {
            let uA = Math.max(1, y.width >> HA), kQ = Math.max(1, y.height >> HA);
            if (WA === A.TEXTURE_3D || WA === A.TEXTURE_2D_ARRAY) B.texImage3D(WA, HA, MA, uA, kQ, y.depth, 0, gA, fA, null); else B.texImage2D(WA, HA, MA, uA, kQ, 0, gA, fA, null);
        }
        if (B.bindFramebuffer(A.FRAMEBUFFER, d), n(y)) J.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER, zA, WA, jA.__webglTexture, 0, UQ(y)); else if (WA === A.TEXTURE_2D || WA >= A.TEXTURE_CUBE_MAP_POSITIVE_X && WA <= A.TEXTURE_CUBE_MAP_NEGATIVE_Z) A.framebufferTexture2D(A.FRAMEBUFFER, zA, WA, jA.__webglTexture, HA);
        B.bindFramebuffer(A.FRAMEBUFFER, null);
    }
    function S(d, y, CA) {
        if (A.bindRenderbuffer(A.RENDERBUFFER, d), y.depthBuffer) {
            let zA = y.depthTexture, WA = zA && zA.isDepthTexture ? zA.type : null, HA = F(y.stencilBuffer, WA), gA = y.stencilBuffer ? A.DEPTH_STENCIL_ATTACHMENT : A.DEPTH_ATTACHMENT, fA = UQ(y);
            if (n(y)) J.renderbufferStorageMultisampleEXT(A.RENDERBUFFER, fA, HA, y.width, y.height); else if (CA) A.renderbufferStorageMultisample(A.RENDERBUFFER, fA, HA, y.width, y.height); else A.renderbufferStorage(A.RENDERBUFFER, HA, y.width, y.height);
            A.framebufferRenderbuffer(A.FRAMEBUFFER, gA, A.RENDERBUFFER, d);
        } else {
            let zA = y.textures;
            for (let WA = 0; WA < zA.length; WA++) {
                let HA = zA[WA], gA = C.convert(HA.format, HA.colorSpace), fA = C.convert(HA.type), MA = X(HA.internalFormat, gA, fA, HA.colorSpace), KQ = UQ(y);
                if (CA && n(y) === !1) A.renderbufferStorageMultisample(A.RENDERBUFFER, KQ, MA, y.width, y.height); else if (n(y)) J.renderbufferStorageMultisampleEXT(A.RENDERBUFFER, KQ, MA, y.width, y.height); else A.renderbufferStorage(A.RENDERBUFFER, MA, y.width, y.height);
            }
        }
        A.bindRenderbuffer(A.RENDERBUFFER, null);
    }
    function s(d, y) {
        if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
        if (B.bindFramebuffer(A.FRAMEBUFFER, d), !(y.depthTexture && y.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
        let zA = E.get(y.depthTexture);
        if (zA.__renderTarget = y, !zA.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) y.depthTexture.image.width = y.width, 
        y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = !0;
        i(y.depthTexture, 0);
        let WA = zA.__webglTexture, HA = UQ(y);
        if (y.depthTexture.format === SG) if (n(y)) J.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER, A.DEPTH_ATTACHMENT, A.TEXTURE_2D, WA, 0, HA); else A.framebufferTexture2D(A.FRAMEBUFFER, A.DEPTH_ATTACHMENT, A.TEXTURE_2D, WA, 0); else if (y.depthTexture.format === r1) if (n(y)) J.framebufferTexture2DMultisampleEXT(A.FRAMEBUFFER, A.DEPTH_STENCIL_ATTACHMENT, A.TEXTURE_2D, WA, 0, HA); else A.framebufferTexture2D(A.FRAMEBUFFER, A.DEPTH_STENCIL_ATTACHMENT, A.TEXTURE_2D, WA, 0); else throw new Error("Unknown depthTexture format");
    }
    function QA(d) {
        let y = E.get(d), CA = d.isWebGLCubeRenderTarget === !0;
        if (y.__boundDepthTexture !== d.depthTexture) {
            let zA = d.depthTexture;
            if (y.__depthDisposeCallback) y.__depthDisposeCallback();
            if (zA) {
                let WA = () => {
                    delete y.__boundDepthTexture, delete y.__depthDisposeCallback, zA.removeEventListener("dispose", WA);
                };
                zA.addEventListener("dispose", WA), y.__depthDisposeCallback = WA;
            }
            y.__boundDepthTexture = zA;
        }
        if (d.depthTexture && !y.__autoAllocateDepthBuffer) {
            if (CA) throw new Error("target.depthTexture not supported in Cube render targets");
            s(y.__webglFramebuffer, d);
        } else if (CA) {
            y.__webglDepthbuffer = [];
            for (let zA = 0; zA < 6; zA++) if (B.bindFramebuffer(A.FRAMEBUFFER, y.__webglFramebuffer[zA]), 
            y.__webglDepthbuffer[zA] === void 0) y.__webglDepthbuffer[zA] = A.createRenderbuffer(), 
            S(y.__webglDepthbuffer[zA], d, !1); else {
                let WA = d.stencilBuffer ? A.DEPTH_STENCIL_ATTACHMENT : A.DEPTH_ATTACHMENT, HA = y.__webglDepthbuffer[zA];
                A.bindRenderbuffer(A.RENDERBUFFER, HA), A.framebufferRenderbuffer(A.FRAMEBUFFER, WA, A.RENDERBUFFER, HA);
            }
        } else if (B.bindFramebuffer(A.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0) y.__webglDepthbuffer = A.createRenderbuffer(), 
        S(y.__webglDepthbuffer, d, !1); else {
            let zA = d.stencilBuffer ? A.DEPTH_STENCIL_ATTACHMENT : A.DEPTH_ATTACHMENT, WA = y.__webglDepthbuffer;
            A.bindRenderbuffer(A.RENDERBUFFER, WA), A.framebufferRenderbuffer(A.FRAMEBUFFER, zA, A.RENDERBUFFER, WA);
        }
        B.bindFramebuffer(A.FRAMEBUFFER, null);
    }
    function JA(d, y, CA) {
        let zA = E.get(d);
        if (y !== void 0) M(zA.__webglFramebuffer, d, d.texture, A.COLOR_ATTACHMENT0, A.TEXTURE_2D, 0);
        if (CA !== void 0) QA(d);
    }
    function DA(d) {
        let y = d.texture, CA = E.get(d), zA = E.get(y);
        d.addEventListener("dispose", z);
        let WA = d.textures, HA = d.isWebGLCubeRenderTarget === !0, gA = WA.length > 1;
        if (!gA) {
            if (zA.__webglTexture === void 0) zA.__webglTexture = A.createTexture();
            zA.__version = y.version, K.memory.textures++;
        }
        if (HA) {
            CA.__webglFramebuffer = [];
            for (let fA = 0; fA < 6; fA++) if (y.mipmaps && y.mipmaps.length > 0) {
                CA.__webglFramebuffer[fA] = [];
                for (let MA = 0; MA < y.mipmaps.length; MA++) CA.__webglFramebuffer[fA][MA] = A.createFramebuffer();
            } else CA.__webglFramebuffer[fA] = A.createFramebuffer();
        } else {
            if (y.mipmaps && y.mipmaps.length > 0) {
                CA.__webglFramebuffer = [];
                for (let fA = 0; fA < y.mipmaps.length; fA++) CA.__webglFramebuffer[fA] = A.createFramebuffer();
            } else CA.__webglFramebuffer = A.createFramebuffer();
            if (gA) for (let fA = 0, MA = WA.length; fA < MA; fA++) {
                let KQ = E.get(WA[fA]);
                if (KQ.__webglTexture === void 0) KQ.__webglTexture = A.createTexture(), K.memory.textures++;
            }
            if (d.samples > 0 && n(d) === !1) {
                CA.__webglMultisampledFramebuffer = A.createFramebuffer(), CA.__webglColorRenderbuffer = [], 
                B.bindFramebuffer(A.FRAMEBUFFER, CA.__webglMultisampledFramebuffer);
                for (let fA = 0; fA < WA.length; fA++) {
                    let MA = WA[fA];
                    CA.__webglColorRenderbuffer[fA] = A.createRenderbuffer(), A.bindRenderbuffer(A.RENDERBUFFER, CA.__webglColorRenderbuffer[fA]);
                    let KQ = C.convert(MA.format, MA.colorSpace), jA = C.convert(MA.type), uA = X(MA.internalFormat, KQ, jA, MA.colorSpace, d.isXRRenderTarget === !0), kQ = UQ(d);
                    A.renderbufferStorageMultisample(A.RENDERBUFFER, kQ, uA, d.width, d.height), A.framebufferRenderbuffer(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0 + fA, A.RENDERBUFFER, CA.__webglColorRenderbuffer[fA]);
                }
                if (A.bindRenderbuffer(A.RENDERBUFFER, null), d.depthBuffer) CA.__webglDepthRenderbuffer = A.createRenderbuffer(), 
                S(CA.__webglDepthRenderbuffer, d, !0);
                B.bindFramebuffer(A.FRAMEBUFFER, null);
            }
        }
        if (HA) {
            B.bindTexture(A.TEXTURE_CUBE_MAP, zA.__webglTexture), PA(A.TEXTURE_CUBE_MAP, y);
            for (let fA = 0; fA < 6; fA++) if (y.mipmaps && y.mipmaps.length > 0) for (let MA = 0; MA < y.mipmaps.length; MA++) M(CA.__webglFramebuffer[fA][MA], d, y, A.COLOR_ATTACHMENT0, A.TEXTURE_CUBE_MAP_POSITIVE_X + fA, MA); else M(CA.__webglFramebuffer[fA], d, y, A.COLOR_ATTACHMENT0, A.TEXTURE_CUBE_MAP_POSITIVE_X + fA, 0);
            if (D(y)) R(A.TEXTURE_CUBE_MAP);
            B.unbindTexture();
        } else if (gA) {
            for (let fA = 0, MA = WA.length; fA < MA; fA++) {
                let KQ = WA[fA], jA = E.get(KQ);
                if (B.bindTexture(A.TEXTURE_2D, jA.__webglTexture), PA(A.TEXTURE_2D, KQ), M(CA.__webglFramebuffer, d, KQ, A.COLOR_ATTACHMENT0 + fA, A.TEXTURE_2D, 0), 
                D(KQ)) R(A.TEXTURE_2D);
            }
            B.unbindTexture();
        } else {
            let fA = A.TEXTURE_2D;
            if (d.isWebGL3DRenderTarget || d.isWebGLArrayRenderTarget) fA = d.isWebGL3DRenderTarget ? A.TEXTURE_3D : A.TEXTURE_2D_ARRAY;
            if (B.bindTexture(fA, zA.__webglTexture), PA(fA, y), y.mipmaps && y.mipmaps.length > 0) for (let MA = 0; MA < y.mipmaps.length; MA++) M(CA.__webglFramebuffer[MA], d, y, A.COLOR_ATTACHMENT0, fA, MA); else M(CA.__webglFramebuffer, d, y, A.COLOR_ATTACHMENT0, fA, 0);
            if (D(y)) R(fA);
            B.unbindTexture();
        }
        if (d.depthBuffer) QA(d);
    }
    function xA(d) {
        let y = d.textures;
        for (let CA = 0, zA = y.length; CA < zA; CA++) {
            let WA = y[CA];
            if (D(WA)) {
                let HA = N(d), gA = E.get(WA).__webglTexture;
                B.bindTexture(HA, gA), R(HA), B.unbindTexture();
            }
        }
    }
    let u = [], vA = [];
    function tA(d) {
        if (d.samples > 0) if (n(d) === !1) {
            let {textures: y, width: CA, height: zA} = d, WA = A.COLOR_BUFFER_BIT, HA = d.stencilBuffer ? A.DEPTH_STENCIL_ATTACHMENT : A.DEPTH_ATTACHMENT, gA = E.get(d), fA = y.length > 1;
            if (fA) for (let MA = 0; MA < y.length; MA++) B.bindFramebuffer(A.FRAMEBUFFER, gA.__webglMultisampledFramebuffer), 
            A.framebufferRenderbuffer(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0 + MA, A.RENDERBUFFER, null), 
            B.bindFramebuffer(A.FRAMEBUFFER, gA.__webglFramebuffer), A.framebufferTexture2D(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0 + MA, A.TEXTURE_2D, null, 0);
            B.bindFramebuffer(A.READ_FRAMEBUFFER, gA.__webglMultisampledFramebuffer), B.bindFramebuffer(A.DRAW_FRAMEBUFFER, gA.__webglFramebuffer);
            for (let MA = 0; MA < y.length; MA++) {
                if (d.resolveDepthBuffer) {
                    if (d.depthBuffer) WA |= A.DEPTH_BUFFER_BIT;
                    if (d.stencilBuffer && d.resolveStencilBuffer) WA |= A.STENCIL_BUFFER_BIT;
                }
                if (fA) {
                    A.framebufferRenderbuffer(A.READ_FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.RENDERBUFFER, gA.__webglColorRenderbuffer[MA]);
                    let KQ = E.get(y[MA]).__webglTexture;
                    A.framebufferTexture2D(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0, A.TEXTURE_2D, KQ, 0);
                }
                if (A.blitFramebuffer(0, 0, CA, zA, 0, 0, CA, zA, WA, A.NEAREST), U === !0) {
                    if (u.length = 0, vA.length = 0, u.push(A.COLOR_ATTACHMENT0 + MA), d.depthBuffer && d.resolveDepthBuffer === !1) u.push(HA), 
                    vA.push(HA), A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER, vA);
                    A.invalidateFramebuffer(A.READ_FRAMEBUFFER, u);
                }
            }
            if (B.bindFramebuffer(A.READ_FRAMEBUFFER, null), B.bindFramebuffer(A.DRAW_FRAMEBUFFER, null), 
            fA) for (let MA = 0; MA < y.length; MA++) {
                B.bindFramebuffer(A.FRAMEBUFFER, gA.__webglMultisampledFramebuffer), A.framebufferRenderbuffer(A.FRAMEBUFFER, A.COLOR_ATTACHMENT0 + MA, A.RENDERBUFFER, gA.__webglColorRenderbuffer[MA]);
                let KQ = E.get(y[MA]).__webglTexture;
                B.bindFramebuffer(A.FRAMEBUFFER, gA.__webglFramebuffer), A.framebufferTexture2D(A.DRAW_FRAMEBUFFER, A.COLOR_ATTACHMENT0 + MA, A.TEXTURE_2D, KQ, 0);
            }
            B.bindFramebuffer(A.DRAW_FRAMEBUFFER, gA.__webglMultisampledFramebuffer);
        } else if (d.depthBuffer && d.resolveDepthBuffer === !1 && U) {
            let y = d.stencilBuffer ? A.DEPTH_STENCIL_ATTACHMENT : A.DEPTH_ATTACHMENT;
            A.invalidateFramebuffer(A.DRAW_FRAMEBUFFER, [ y ]);
        }
    }
    function UQ(d) {
        return Math.min(I.maxSamples, d.samples);
    }
    function n(d) {
        let y = E.get(d);
        return d.samples > 0 && Q.has("WEBGL_multisampled_render_to_texture") === !0 && y.__useRenderToTexture !== !1;
    }
    function YQ(d) {
        let y = K.render.frame;
        if (H.get(d) !== y) H.set(d, y), d.update();
    }
    function rA(d, y) {
        let {colorSpace: CA, format: zA, type: WA} = d;
        if (d.isCompressedTexture === !0 || d.isVideoTexture === !0) return y;
        if (CA !== Q0 && CA !== TI) if (bQ.getTransfer(CA) === zB) {
            if (zA !== x0 || WA !== L0) console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.");
        } else console.error("THREE.WebGLTextures: Unsupported texture color space:", CA);
        return y;
    }
    function CQ(d) {
        if (typeof HTMLImageElement !== "undefined" && d instanceof HTMLImageElement) G.width = d.naturalWidth || d.width, 
        G.height = d.naturalHeight || d.height; else if (typeof VideoFrame !== "undefined" && d instanceof VideoFrame) G.width = d.displayWidth, 
        G.height = d.displayHeight; else G.width = d.width, G.height = d.height;
        return G;
    }
    this.allocateTextureUnit = h, this.resetTextureUnits = j, this.setTexture2D = i, 
    this.setTexture2DArray = c, this.setTexture3D = t, this.setTextureCube = a, this.rebindTextures = JA, 
    this.setupRenderTarget = DA, this.updateRenderTargetMipmap = xA, this.updateMultisampleRenderTarget = tA, 
    this.setupDepthRenderbuffer = QA, this.setupFrameBufferTexture = M, this.useMultisampledRTT = n;
}

function eS(A, Q) {
    function B(E, I = TI) {
        let C, K = bQ.getTransfer(I);
        if (E === L0) return A.UNSIGNED_BYTE;
        if (E === cH) return A.UNSIGNED_SHORT_4_4_4_4;
        if (E === lH) return A.UNSIGNED_SHORT_5_5_5_1;
        if (E === zF) return A.UNSIGNED_INT_5_9_9_9_REV;
        if (E === LF) return A.BYTE;
        if (E === VF) return A.SHORT;
        if (E === a1) return A.UNSIGNED_SHORT;
        if (E === mH) return A.INT;
        if (E === UJ) return A.UNSIGNED_INT;
        if (E === J0) return A.FLOAT;
        if (E === vB) return A.HALF_FLOAT;
        if (E === kF) return A.ALPHA;
        if (E === wF) return A.RGB;
        if (E === x0) return A.RGBA;
        if (E === PF) return A.LUMINANCE;
        if (E === SF) return A.LUMINANCE_ALPHA;
        if (E === SG) return A.DEPTH_COMPONENT;
        if (E === r1) return A.DEPTH_STENCIL;
        if (E === oC) return A.RED;
        if (E === sH) return A.RED_INTEGER;
        if (E === iC) return A.RG;
        if (E === oH) return A.RG_INTEGER;
        if (E === iH) return A.RGBA_INTEGER;
        if (E === TG || E === ZJ || E === jG || E === HJ) if (K === zB) if (C = Q.get("WEBGL_compressed_texture_s3tc_srgb"), 
        C !== null) {
            if (E === TG) return C.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (E === ZJ) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (E === jG) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (E === HJ) return C.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null; else if (C = Q.get("WEBGL_compressed_texture_s3tc"), C !== null) {
            if (E === TG) return C.COMPRESSED_RGB_S3TC_DXT1_EXT;
            if (E === ZJ) return C.COMPRESSED_RGBA_S3TC_DXT1_EXT;
            if (E === jG) return C.COMPRESSED_RGBA_S3TC_DXT3_EXT;
            if (E === HJ) return C.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
        if (E === t1 || E === nH || E === e1 || E === aH) if (C = Q.get("WEBGL_compressed_texture_pvrtc"), 
        C !== null) {
            if (E === t1) return C.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
            if (E === nH) return C.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
            if (E === e1) return C.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
            if (E === aH) return C.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
        if (E === AU || E === QU || E === BU) if (C = Q.get("WEBGL_compressed_texture_etc"), 
        C !== null) {
            if (E === AU || E === QU) return K === zB ? C.COMPRESSED_SRGB8_ETC2 : C.COMPRESSED_RGB8_ETC2;
            if (E === BU) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : C.COMPRESSED_RGBA8_ETC2_EAC;
        } else return null;
        if (E === qJ || E === rH || E === tH || E === eH || E === YJ || E === Aq || E === Qq || E === Bq || E === Eq || E === Iq || E === Cq || E === Kq || E === Jq || E === Uq) if (C = Q.get("WEBGL_compressed_texture_astc"), 
        C !== null) {
            if (E === qJ) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : C.COMPRESSED_RGBA_ASTC_4x4_KHR;
            if (E === rH) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : C.COMPRESSED_RGBA_ASTC_5x4_KHR;
            if (E === tH) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : C.COMPRESSED_RGBA_ASTC_5x5_KHR;
            if (E === eH) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : C.COMPRESSED_RGBA_ASTC_6x5_KHR;
            if (E === YJ) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : C.COMPRESSED_RGBA_ASTC_6x6_KHR;
            if (E === Aq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : C.COMPRESSED_RGBA_ASTC_8x5_KHR;
            if (E === Qq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : C.COMPRESSED_RGBA_ASTC_8x6_KHR;
            if (E === Bq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : C.COMPRESSED_RGBA_ASTC_8x8_KHR;
            if (E === Eq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : C.COMPRESSED_RGBA_ASTC_10x5_KHR;
            if (E === Iq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : C.COMPRESSED_RGBA_ASTC_10x6_KHR;
            if (E === Cq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : C.COMPRESSED_RGBA_ASTC_10x8_KHR;
            if (E === Kq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : C.COMPRESSED_RGBA_ASTC_10x10_KHR;
            if (E === Jq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : C.COMPRESSED_RGBA_ASTC_12x10_KHR;
            if (E === Uq) return K === zB ? C.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : C.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
        if (E === $J || E === Gq || E === EU) if (C = Q.get("EXT_texture_compression_bptc"), 
        C !== null) {
            if (E === $J) return K === zB ? C.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : C.COMPRESSED_RGBA_BPTC_UNORM_EXT;
            if (E === Gq) return C.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
            if (E === EU) return C.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
        if (E === TF || E === Zq || E === Hq || E === qq) if (C = Q.get("EXT_texture_compression_rgtc"), 
        C !== null) {
            if (E === $J) return C.COMPRESSED_RED_RGTC1_EXT;
            if (E === Zq) return C.COMPRESSED_SIGNED_RED_RGTC1_EXT;
            if (E === Hq) return C.COMPRESSED_RED_GREEN_RGTC2_EXT;
            if (E === qq) return C.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
        if (E === GJ) return A.UNSIGNED_INT_24_8;
        return A[E] !== void 0 ? A[E] : null;
    }
    return {
        convert: B
    };
}

class h5 {
    constructor() {
        this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
    }
    init(A, Q, B) {
        if (this.texture === null) {
            let E = new A0, I = A.properties.get(E);
            if (I.__webglTexture = Q.texture, Q.depthNear !== B.depthNear || Q.depthFar !== B.depthFar) this.depthNear = Q.depthNear, 
            this.depthFar = Q.depthFar;
            this.texture = E;
        }
    }
    getMesh(A) {
        if (this.texture !== null) if (this.mesh === null) {
            let Q = A.cameras[0].viewport, B = new fQ({
                vertexShader: AT,
                fragmentShader: QT,
                uniforms: {
                    depthColor: {
                        value: this.texture
                    },
                    depthWidth: {
                        value: Q.z
                    },
                    depthHeight: {
                        value: Q.w
                    }
                }
            });
            this.mesh = new OQ(new QB(20, 20), B);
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

function ET(A, Q) {
    function B(D, R) {
        if (D.matrixAutoUpdate === !0) D.updateMatrix();
        R.value.copy(D.matrix);
    }
    function E(D, R) {
        if (R.color.getRGB(D.fogColor.value, Nq(A)), R.isFog) D.fogNear.value = R.near, 
        D.fogFar.value = R.far; else if (R.isFogExp2) D.fogDensity.value = R.density;
    }
    function I(D, R, N, X, F) {
        if (R.isMeshBasicMaterial) C(D, R); else if (R.isMeshLambertMaterial) C(D, R); else if (R.isMeshToonMaterial) C(D, R), 
        Z(D, R); else if (R.isMeshPhongMaterial) C(D, R), H(D, R); else if (R.isMeshStandardMaterial) {
            if (C(D, R), q(D, R), R.isMeshPhysicalMaterial) Y(D, R, F);
        } else if (R.isMeshMatcapMaterial) C(D, R), W(D, R); else if (R.isMeshDepthMaterial) C(D, R); else if (R.isMeshDistanceMaterial) C(D, R), 
        $(D, R); else if (R.isMeshNormalMaterial) C(D, R); else if (R.isLineBasicMaterial) {
            if (K(D, R), R.isLineDashedMaterial) J(D, R);
        } else if (R.isPointsMaterial) U(D, R, N, X); else if (R.isSpriteMaterial) G(D, R); else if (R.isShadowMaterial) D.color.value.copy(R.color), 
        D.opacity.value = R.opacity; else if (R.isShaderMaterial) R.uniformsNeedUpdate = !1;
    }
    function C(D, R) {
        if (D.opacity.value = R.opacity, R.color) D.diffuse.value.copy(R.color);
        if (R.emissive) D.emissive.value.copy(R.emissive).multiplyScalar(R.emissiveIntensity);
        if (R.map) D.map.value = R.map, B(R.map, D.mapTransform);
        if (R.alphaMap) D.alphaMap.value = R.alphaMap, B(R.alphaMap, D.alphaMapTransform);
        if (R.bumpMap) if (D.bumpMap.value = R.bumpMap, B(R.bumpMap, D.bumpMapTransform), 
        D.bumpScale.value = R.bumpScale, R.side === fE) D.bumpScale.value *= -1;
        if (R.normalMap) if (D.normalMap.value = R.normalMap, B(R.normalMap, D.normalMapTransform), 
        D.normalScale.value.copy(R.normalScale), R.side === fE) D.normalScale.value.negate();
        if (R.displacementMap) D.displacementMap.value = R.displacementMap, B(R.displacementMap, D.displacementMapTransform), 
        D.displacementScale.value = R.displacementScale, D.displacementBias.value = R.displacementBias;
        if (R.emissiveMap) D.emissiveMap.value = R.emissiveMap, B(R.emissiveMap, D.emissiveMapTransform);
        if (R.specularMap) D.specularMap.value = R.specularMap, B(R.specularMap, D.specularMapTransform);
        if (R.alphaTest > 0) D.alphaTest.value = R.alphaTest;
        let N = Q.get(R), X = N.envMap, F = N.envMapRotation;
        if (X) {
            if (D.envMap.value = X, BK.copy(F), BK.x *= -1, BK.y *= -1, BK.z *= -1, X.isCubeTexture && X.isRenderTargetTexture === !1) BK.y *= -1, 
            BK.z *= -1;
            D.envMapRotation.value.setFromMatrix4(BT.makeRotationFromEuler(BK)), D.flipEnvMap.value = X.isCubeTexture && X.isRenderTargetTexture === !1 ? -1 : 1, 
            D.reflectivity.value = R.reflectivity, D.ior.value = R.ior, D.refractionRatio.value = R.refractionRatio;
        }
        if (R.lightMap) D.lightMap.value = R.lightMap, D.lightMapIntensity.value = R.lightMapIntensity, 
        B(R.lightMap, D.lightMapTransform);
        if (R.aoMap) D.aoMap.value = R.aoMap, D.aoMapIntensity.value = R.aoMapIntensity, 
        B(R.aoMap, D.aoMapTransform);
    }
    function K(D, R) {
        if (D.diffuse.value.copy(R.color), D.opacity.value = R.opacity, R.map) D.map.value = R.map, 
        B(R.map, D.mapTransform);
    }
    function J(D, R) {
        D.dashSize.value = R.dashSize, D.totalSize.value = R.dashSize + R.gapSize, D.scale.value = R.scale;
    }
    function U(D, R, N, X) {
        if (D.diffuse.value.copy(R.color), D.opacity.value = R.opacity, D.size.value = R.size * N, 
        D.scale.value = X * .5, R.map) D.map.value = R.map, B(R.map, D.uvTransform);
        if (R.alphaMap) D.alphaMap.value = R.alphaMap, B(R.alphaMap, D.alphaMapTransform);
        if (R.alphaTest > 0) D.alphaTest.value = R.alphaTest;
    }
    function G(D, R) {
        if (D.diffuse.value.copy(R.color), D.opacity.value = R.opacity, D.rotation.value = R.rotation, 
        R.map) D.map.value = R.map, B(R.map, D.mapTransform);
        if (R.alphaMap) D.alphaMap.value = R.alphaMap, B(R.alphaMap, D.alphaMapTransform);
        if (R.alphaTest > 0) D.alphaTest.value = R.alphaTest;
    }
    function H(D, R) {
        D.specular.value.copy(R.specular), D.shininess.value = Math.max(R.shininess, 1e-4);
    }
    function Z(D, R) {
        if (R.gradientMap) D.gradientMap.value = R.gradientMap;
    }
    function q(D, R) {
        if (D.metalness.value = R.metalness, R.metalnessMap) D.metalnessMap.value = R.metalnessMap, 
        B(R.metalnessMap, D.metalnessMapTransform);
        if (D.roughness.value = R.roughness, R.roughnessMap) D.roughnessMap.value = R.roughnessMap, 
        B(R.roughnessMap, D.roughnessMapTransform);
        if (R.envMap) D.envMapIntensity.value = R.envMapIntensity;
    }
    function Y(D, R, N) {
        if (D.ior.value = R.ior, R.sheen > 0) {
            if (D.sheenColor.value.copy(R.sheenColor).multiplyScalar(R.sheen), D.sheenRoughness.value = R.sheenRoughness, 
            R.sheenColorMap) D.sheenColorMap.value = R.sheenColorMap, B(R.sheenColorMap, D.sheenColorMapTransform);
            if (R.sheenRoughnessMap) D.sheenRoughnessMap.value = R.sheenRoughnessMap, B(R.sheenRoughnessMap, D.sheenRoughnessMapTransform);
        }
        if (R.clearcoat > 0) {
            if (D.clearcoat.value = R.clearcoat, D.clearcoatRoughness.value = R.clearcoatRoughness, 
            R.clearcoatMap) D.clearcoatMap.value = R.clearcoatMap, B(R.clearcoatMap, D.clearcoatMapTransform);
            if (R.clearcoatRoughnessMap) D.clearcoatRoughnessMap.value = R.clearcoatRoughnessMap, 
            B(R.clearcoatRoughnessMap, D.clearcoatRoughnessMapTransform);
            if (R.clearcoatNormalMap) if (D.clearcoatNormalMap.value = R.clearcoatNormalMap, 
            B(R.clearcoatNormalMap, D.clearcoatNormalMapTransform), D.clearcoatNormalScale.value.copy(R.clearcoatNormalScale), 
            R.side === fE) D.clearcoatNormalScale.value.negate();
        }
        if (R.dispersion > 0) D.dispersion.value = R.dispersion;
        if (R.iridescence > 0) {
            if (D.iridescence.value = R.iridescence, D.iridescenceIOR.value = R.iridescenceIOR, 
            D.iridescenceThicknessMinimum.value = R.iridescenceThicknessRange[0], D.iridescenceThicknessMaximum.value = R.iridescenceThicknessRange[1], 
            R.iridescenceMap) D.iridescenceMap.value = R.iridescenceMap, B(R.iridescenceMap, D.iridescenceMapTransform);
            if (R.iridescenceThicknessMap) D.iridescenceThicknessMap.value = R.iridescenceThicknessMap, 
            B(R.iridescenceThicknessMap, D.iridescenceThicknessMapTransform);
        }
        if (R.transmission > 0) {
            if (D.transmission.value = R.transmission, D.transmissionSamplerMap.value = N.texture, 
            D.transmissionSamplerSize.value.set(N.width, N.height), R.transmissionMap) D.transmissionMap.value = R.transmissionMap, 
            B(R.transmissionMap, D.transmissionMapTransform);
            if (D.thickness.value = R.thickness, R.thicknessMap) D.thicknessMap.value = R.thicknessMap, 
            B(R.thicknessMap, D.thicknessMapTransform);
            D.attenuationDistance.value = R.attenuationDistance, D.attenuationColor.value.copy(R.attenuationColor);
        }
        if (R.anisotropy > 0) if (D.anisotropyVector.value.set(R.anisotropy * Math.cos(R.anisotropyRotation), R.anisotropy * Math.sin(R.anisotropyRotation)), 
        R.anisotropyMap) D.anisotropyMap.value = R.anisotropyMap, B(R.anisotropyMap, D.anisotropyMapTransform);
        if (D.specularIntensity.value = R.specularIntensity, D.specularColor.value.copy(R.specularColor), 
        R.specularColorMap) D.specularColorMap.value = R.specularColorMap, B(R.specularColorMap, D.specularColorMapTransform);
        if (R.specularIntensityMap) D.specularIntensityMap.value = R.specularIntensityMap, 
        B(R.specularIntensityMap, D.specularIntensityMapTransform);
    }
    function W(D, R) {
        if (R.matcap) D.matcap.value = R.matcap;
    }
    function $(D, R) {
        let N = Q.get(R).light;
        D.referencePosition.value.setFromMatrixPosition(N.matrixWorld), D.nearDistance.value = N.shadow.camera.near, 
        D.farDistance.value = N.shadow.camera.far;
    }
    return {
        refreshFogUniforms: E,
        refreshMaterialUniforms: I
    };
}

function IT(A, Q, B, E) {
    let I = {}, C = {}, K = [], J = A.getParameter(A.MAX_UNIFORM_BUFFER_BINDINGS);
    function U(N, X) {
        let F = X.program;
        E.uniformBlockBinding(N, F);
    }
    function G(N, X) {
        let F = I[N.id];
        if (F === void 0) W(N), F = H(N), I[N.id] = F, N.addEventListener("dispose", D);
        let P = X.program;
        E.updateUBOMapping(N, P);
        let L = Q.render.frame;
        if (C[N.id] !== L) q(N), C[N.id] = L;
    }
    function H(N) {
        let X = Z();
        N.__bindingPointIndex = X;
        let F = A.createBuffer(), P = N.__size, L = N.usage;
        return A.bindBuffer(A.UNIFORM_BUFFER, F), A.bufferData(A.UNIFORM_BUFFER, P, L), 
        A.bindBuffer(A.UNIFORM_BUFFER, null), A.bindBufferBase(A.UNIFORM_BUFFER, X, F), 
        F;
    }
    function Z() {
        for (let N = 0; N < J; N++) if (K.indexOf(N) === -1) return K.push(N), N;
        return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 
        0;
    }
    function q(N) {
        let X = I[N.id], F = N.uniforms, P = N.__cache;
        A.bindBuffer(A.UNIFORM_BUFFER, X);
        for (let L = 0, z = F.length; L < z; L++) {
            let T = Array.isArray(F[L]) ? F[L] : [ F[L] ];
            for (let V = 0, O = T.length; V < O; V++) {
                let x = T[V];
                if (Y(x, L, V, P) === !0) {
                    let j = x.__offset, h = Array.isArray(x.value) ? x.value : [ x.value ], p = 0;
                    for (let i = 0; i < h.length; i++) {
                        let c = h[i], t = $(c);
                        if (typeof c === "number" || typeof c === "boolean") x.__data[0] = c, A.bufferSubData(A.UNIFORM_BUFFER, j + p, x.__data); else if (c.isMatrix3) x.__data[0] = c.elements[0], 
                        x.__data[1] = c.elements[1], x.__data[2] = c.elements[2], x.__data[3] = 0, x.__data[4] = c.elements[3], 
                        x.__data[5] = c.elements[4], x.__data[6] = c.elements[5], x.__data[7] = 0, x.__data[8] = c.elements[6], 
                        x.__data[9] = c.elements[7], x.__data[10] = c.elements[8], x.__data[11] = 0; else c.toArray(x.__data, p), 
                        p += t.storage / Float32Array.BYTES_PER_ELEMENT;
                    }
                    A.bufferSubData(A.UNIFORM_BUFFER, j, x.__data);
                }
            }
        }
        A.bindBuffer(A.UNIFORM_BUFFER, null);
    }
    function Y(N, X, F, P) {
        let L = N.value, z = X + "_" + F;
        if (P[z] === void 0) {
            if (typeof L === "number" || typeof L === "boolean") P[z] = L; else P[z] = L.clone();
            return !0;
        } else {
            let T = P[z];
            if (typeof L === "number" || typeof L === "boolean") {
                if (T !== L) return P[z] = L, !0;
            } else if (T.equals(L) === !1) return T.copy(L), !0;
        }
        return !1;
    }
    function W(N) {
        let X = N.uniforms, F = 0, P = 16;
        for (let z = 0, T = X.length; z < T; z++) {
            let V = Array.isArray(X[z]) ? X[z] : [ X[z] ];
            for (let O = 0, x = V.length; O < x; O++) {
                let j = V[O], h = Array.isArray(j.value) ? j.value : [ j.value ];
                for (let p = 0, i = h.length; p < i; p++) {
                    let c = h[p], t = $(c), a = F % P, KA = a % t.boundary, g = a + KA;
                    if (F += KA, g !== 0 && P - g < t.storage) F += P - g;
                    j.__data = new Float32Array(t.storage / Float32Array.BYTES_PER_ELEMENT), j.__offset = F, 
                    F += t.storage;
                }
            }
        }
        let L = F % P;
        if (L > 0) F += P - L;
        return N.__size = F, N.__cache = {}, this;
    }
    function $(N) {
        let X = {
            boundary: 0,
            storage: 0
        };
        if (typeof N === "number" || typeof N === "boolean") X.boundary = 4, X.storage = 4; else if (N.isVector2) X.boundary = 8, 
        X.storage = 8; else if (N.isVector3 || N.isColor) X.boundary = 16, X.storage = 12; else if (N.isVector4) X.boundary = 16, 
        X.storage = 16; else if (N.isMatrix3) X.boundary = 48, X.storage = 48; else if (N.isMatrix4) X.boundary = 64, 
        X.storage = 64; else if (N.isTexture) console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."); else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", N);
        return X;
    }
    function D(N) {
        let X = N.target;
        X.removeEventListener("dispose", D);
        let F = K.indexOf(X.__bindingPointIndex);
        K.splice(F, 1), A.deleteBuffer(I[X.id]), delete I[X.id], delete C[X.id];
    }
    function R() {
        for (let N in I) A.deleteBuffer(I[N]);
        K = [], I = {}, C = {};
    }
    return {
        bind: U,
        update: G,
        dispose: R
    };
}

class tq {
    constructor(A = {}) {
        let {canvas: Q = pF(), context: B = null, depth: E = !0, stencil: I = !1, alpha: C = !1, antialias: K = !1, premultipliedAlpha: J = !0, preserveDrawingBuffer: U = !1, powerPreference: G = "default", failIfMajorPerformanceCaveat: H = !1, reverseDepthBuffer: Z = !1} = A;
        this.isWebGLRenderer = !0;
        let q;
        if (B !== null) {
            if (typeof WebGLRenderingContext !== "undefined" && B instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
            q = B.getContextAttributes().alpha;
        } else q = C;
        let Y = new Uint32Array(4), W = new Int32Array(4), $ = null, D = null, R = [], N = [];
        this.domElement = Q, this.debug = {
            checkShaderErrors: !0,
            onShaderError: null
        }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, 
        this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, 
        this._outputColorSpace = VB, this.toneMapping = $C, this.toneMappingExposure = 1;
        let X = this, F = !1, P = 0, L = 0, z = null, T = -1, V = null, O = new CB, x = new CB, j = null, h = new pA(0), p = 0, i = Q.width, c = Q.height, t = 1, a = null, KA = null, g = new CB(0, 0, i, c), OA = new CB(0, 0, i, c), PA = !1, IA = new HU, XA = !1, f = !1;
        this.transmissionResolutionScale = 1;
        let M = new SQ, S = new SQ, s = new o, QA = new CB, JA = {
            background: null,
            fog: null,
            environment: null,
            overrideMaterial: null,
            isScene: !0
        }, DA = !1;
        function xA() {
            return z === null ? t : 1;
        }
        let u = B;
        function vA(b, e) {
            return Q.getContext(b, e);
        }
        try {
            let b = {
                alpha: !0,
                depth: E,
                stencil: I,
                antialias: K,
                premultipliedAlpha: J,
                preserveDrawingBuffer: U,
                powerPreference: G,
                failIfMajorPerformanceCaveat: H
            };
            if ("setAttribute" in Q) Q.setAttribute("data-engine", `three.js r${mX}`);
            if (Q.addEventListener("webglcontextlost", qA, !1), Q.addEventListener("webglcontextrestored", FA, !1), 
            Q.addEventListener("webglcontextcreationerror", dA, !1), u === null) if (u = vA("webgl2", b), 
            u === null) if (vA("webgl2")) throw new Error("Error creating WebGL context with your selected attributes."); else throw new Error("Error creating WebGL context.");
        } catch (b) {
            throw console.error("THREE.WebGLRenderer: " + b.message), b;
        }
        let tA, UQ, n, YQ, rA, CQ, d, y, CA, zA, WA, HA, gA, fA, MA, KQ, jA, uA, kQ, HQ, bA, $Q, XQ, mQ;
        function l() {
            if (tA = new MP(u), tA.init(), $Q = new eS(u, tA), UQ = new DP(u, tA, A, $Q), n = new rS(u, tA), 
            UQ.reverseDepthBuffer && Z) n.buffers.depth.setReversed(!0);
            YQ = new zP(u), rA = new vS, CQ = new tS(u, tA, n, rA, UQ, $Q, YQ), d = new RP(X), 
            y = new OP(X), CA = new jk(u), XQ = new YP(u, CA), zA = new LP(u, CA, YQ, XQ), WA = new wP(u, zA, CA, YQ), 
            kQ = new kP(u, UQ, CQ), KQ = new WP(rA), HA = new hS(X, d, y, tA, UQ, XQ, KQ), gA = new ET(X, rA), 
            fA = new uS, MA = new sS(tA), uA = new qP(X, d, y, n, WA, q, J), jA = new nS(X, WA, UQ), 
            mQ = new IT(u, YQ, UQ, n), HQ = new $P(u, tA, YQ), bA = new VP(u, tA, YQ), YQ.programs = HA.programs, 
            X.capabilities = UQ, X.extensions = tA, X.properties = rA, X.renderLists = fA, X.shadowMap = jA, 
            X.state = n, X.info = YQ;
        }
        l();
        let _A = new v5(X, u);
        this.xr = _A, this.getContext = function() {
            return u;
        }, this.getContextAttributes = function() {
            return u.getContextAttributes();
        }, this.forceContextLoss = function() {
            let b = tA.get("WEBGL_lose_context");
            if (b) b.loseContext();
        }, this.forceContextRestore = function() {
            let b = tA.get("WEBGL_lose_context");
            if (b) b.restoreContext();
        }, this.getPixelRatio = function() {
            return t;
        }, this.setPixelRatio = function(b) {
            if (b === void 0) return;
            t = b, this.setSize(i, c, !1);
        }, this.getSize = function(b) {
            return b.set(i, c);
        }, this.setSize = function(b, e, UA = !0) {
            if (_A.isPresenting) {
                console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
                return;
            }
            if (i = b, c = e, Q.width = Math.floor(b * t), Q.height = Math.floor(e * t), UA === !0) Q.style.width = b + "px", 
            Q.style.height = e + "px";
            this.setViewport(0, 0, b, e);
        }, this.getDrawingBufferSize = function(b) {
            return b.set(i * t, c * t).floor();
        }, this.setDrawingBufferSize = function(b, e, UA) {
            i = b, c = e, t = UA, Q.width = Math.floor(b * UA), Q.height = Math.floor(e * UA), 
            this.setViewport(0, 0, b, e);
        }, this.getCurrentViewport = function(b) {
            return b.copy(O);
        }, this.getViewport = function(b) {
            return b.copy(g);
        }, this.setViewport = function(b, e, UA, GA) {
            if (b.isVector4) g.set(b.x, b.y, b.z, b.w); else g.set(b, e, UA, GA);
            n.viewport(O.copy(g).multiplyScalar(t).round());
        }, this.getScissor = function(b) {
            return b.copy(OA);
        }, this.setScissor = function(b, e, UA, GA) {
            if (b.isVector4) OA.set(b.x, b.y, b.z, b.w); else OA.set(b, e, UA, GA);
            n.scissor(x.copy(OA).multiplyScalar(t).round());
        }, this.getScissorTest = function() {
            return PA;
        }, this.setScissorTest = function(b) {
            n.setScissorTest(PA = b);
        }, this.setOpaqueSort = function(b) {
            a = b;
        }, this.setTransparentSort = function(b) {
            KA = b;
        }, this.getClearColor = function(b) {
            return b.copy(uA.getClearColor());
        }, this.setClearColor = function() {
            uA.setClearColor(...arguments);
        }, this.getClearAlpha = function() {
            return uA.getClearAlpha();
        }, this.setClearAlpha = function() {
            uA.setClearAlpha(...arguments);
        }, this.clear = function(b = !0, e = !0, UA = !0) {
            let GA = 0;
            if (b) {
                let AA = !1;
                if (z !== null) {
                    let NA = z.texture.format;
                    AA = NA === iH || NA === oH || NA === sH;
                }
                if (AA) {
                    let NA = z.texture.type, mA = NA === L0 || NA === UJ || NA === a1 || NA === GJ || NA === cH || NA === lH, aA = uA.getClearColor(), AQ = uA.getClearAlpha(), DQ = aA.r, eA = aA.g, ZQ = aA.b;
                    if (mA) Y[0] = DQ, Y[1] = eA, Y[2] = ZQ, Y[3] = AQ, u.clearBufferuiv(u.COLOR, 0, Y); else W[0] = DQ, 
                    W[1] = eA, W[2] = ZQ, W[3] = AQ, u.clearBufferiv(u.COLOR, 0, W);
                } else GA |= u.COLOR_BUFFER_BIT;
            }
            if (e) GA |= u.DEPTH_BUFFER_BIT;
            if (UA) GA |= u.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295);
            u.clear(GA);
        }, this.clearColor = function() {
            this.clear(!0, !1, !1);
        }, this.clearDepth = function() {
            this.clear(!1, !0, !1);
        }, this.clearStencil = function() {
            this.clear(!1, !1, !0);
        }, this.dispose = function() {
            Q.removeEventListener("webglcontextlost", qA, !1), Q.removeEventListener("webglcontextrestored", FA, !1), 
            Q.removeEventListener("webglcontextcreationerror", dA, !1), uA.dispose(), fA.dispose(), 
            MA.dispose(), rA.dispose(), d.dispose(), y.dispose(), WA.dispose(), XQ.dispose(), 
            mQ.dispose(), HA.dispose(), _A.dispose(), _A.removeEventListener("sessionstart", wQ), 
            _A.removeEventListener("sessionend", sA), qQ.stop();
        };
        function qA(b) {
            b.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), F = !0;
        }
        function FA() {
            console.log("THREE.WebGLRenderer: Context Restored."), F = !1;
            let b = YQ.autoReset, e = jA.enabled, UA = jA.autoUpdate, GA = jA.needsUpdate, AA = jA.type;
            l(), YQ.autoReset = b, jA.enabled = e, jA.autoUpdate = UA, jA.needsUpdate = GA, 
            jA.type = AA;
        }
        function dA(b) {
            console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage);
        }
        function cA(b) {
            let e = b.target;
            e.removeEventListener("dispose", cA), FQ(e);
        }
        function FQ(b) {
            nQ(b), rA.remove(b);
        }
        function nQ(b) {
            let e = rA.get(b).programs;
            if (e !== void 0) if (e.forEach(function(UA) {
                HA.releaseProgram(UA);
            }), b.isShaderMaterial) HA.releaseShaderCache(b);
        }
        this.renderBufferDirect = function(b, e, UA, GA, AA, NA) {
            if (e === null) e = JA;
            let mA = AA.isMesh && AA.matrixWorld.determinant() < 0, aA = JB(b, e, UA, GA, AA);
            n.setMaterial(GA, mA);
            let AQ = UA.index, DQ = 1;
            if (GA.wireframe === !0) {
                if (AQ = zA.getWireframeAttribute(UA), AQ === void 0) return;
                DQ = 2;
            }
            let eA = UA.drawRange, ZQ = UA.attributes.position, MQ = eA.start * DQ, PQ = (eA.start + eA.count) * DQ;
            if (NA !== null) MQ = Math.max(MQ, NA.start * DQ), PQ = Math.min(PQ, (NA.start + NA.count) * DQ);
            if (AQ !== null) MQ = Math.max(MQ, 0), PQ = Math.min(PQ, AQ.count); else if (ZQ !== void 0 && ZQ !== null) MQ = Math.max(MQ, 0), 
            PQ = Math.min(PQ, ZQ.count);
            let xB = PQ - MQ;
            if (xB < 0 || xB === 1 / 0) return;
            XQ.setup(AA, GA, aA, UA, AQ);
            let fB, lQ = HQ;
            if (AQ !== null) fB = CA.get(AQ), lQ = bA, lQ.setIndex(fB);
            if (AA.isMesh) if (GA.wireframe === !0) n.setLineWidth(GA.wireframeLinewidth * xA()), 
            lQ.setMode(u.LINES); else lQ.setMode(u.TRIANGLES); else if (AA.isLine) {
                let WQ = GA.linewidth;
                if (WQ === void 0) WQ = 1;
                if (n.setLineWidth(WQ * xA()), AA.isLineSegments) lQ.setMode(u.LINES); else if (AA.isLineLoop) lQ.setMode(u.LINE_LOOP); else lQ.setMode(u.LINE_STRIP);
            } else if (AA.isPoints) lQ.setMode(u.POINTS); else if (AA.isSprite) lQ.setMode(u.TRIANGLES);
            if (AA.isBatchedMesh) if (AA._multiDrawInstances !== null) nC("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."), 
            lQ.renderMultiDrawInstances(AA._multiDrawStarts, AA._multiDrawCounts, AA._multiDrawCount, AA._multiDrawInstances); else if (!tA.get("WEBGL_multi_draw")) {
                let {_multiDrawStarts: WQ, _multiDrawCounts: tB, _multiDrawCount: EB} = AA, kE = AQ ? CA.get(AQ).bytesPerElement : 1, vI = rA.get(GA).currentProgram.getUniforms();
                for (let v0 = 0; v0 < EB; v0++) vI.setValue(u, "_gl_DrawID", v0), lQ.render(WQ[v0] / kE, tB[v0]);
            } else lQ.renderMultiDraw(AA._multiDrawStarts, AA._multiDrawCounts, AA._multiDrawCount); else if (AA.isInstancedMesh) lQ.renderInstances(MQ, xB, AA.count); else if (UA.isInstancedBufferGeometry) {
                let WQ = UA._maxInstanceCount !== void 0 ? UA._maxInstanceCount : 1 / 0, tB = Math.min(UA.instanceCount, WQ);
                lQ.renderInstances(MQ, xB, tB);
            } else lQ.render(MQ, xB);
        };
        function wB(b, e, UA) {
            if (b.transparent === !0 && b.side === hB && b.forceSinglePass === !1) b.side = fE, 
            b.needsUpdate = !0, PB(b, e, UA), b.side = PI, b.needsUpdate = !0, PB(b, e, UA), 
            b.side = hB; else PB(b, e, UA);
        }
        this.compile = function(b, e, UA = null) {
            if (UA === null) UA = b;
            if (D = MA.get(UA), D.init(e), N.push(D), UA.traverseVisible(function(AA) {
                if (AA.isLight && AA.layers.test(e.layers)) if (D.pushLight(AA), AA.castShadow) D.pushShadow(AA);
            }), b !== UA) b.traverseVisible(function(AA) {
                if (AA.isLight && AA.layers.test(e.layers)) if (D.pushLight(AA), AA.castShadow) D.pushShadow(AA);
            });
            D.setupLights();
            let GA = new Set;
            return b.traverse(function(AA) {
                if (!(AA.isMesh || AA.isPoints || AA.isLine || AA.isSprite)) return;
                let NA = AA.material;
                if (NA) if (Array.isArray(NA)) for (let mA = 0; mA < NA.length; mA++) {
                    let aA = NA[mA];
                    wB(aA, UA, AA), GA.add(aA);
                } else wB(NA, UA, AA), GA.add(NA);
            }), D = N.pop(), GA;
        }, this.compileAsync = function(b, e, UA = null) {
            let GA = this.compile(b, e, UA);
            return new Promise(AA => {
                function NA() {
                    if (GA.forEach(function(mA) {
                        if (rA.get(mA).currentProgram.isReady()) GA.delete(mA);
                    }), GA.size === 0) {
                        AA(b);
                        return;
                    }
                    setTimeout(NA, 10);
                }
                if (tA.get("KHR_parallel_shader_compile") !== null) NA(); else setTimeout(NA, 10);
            });
        };
        let iA = null;
        function GQ(b) {
            if (iA) iA(b);
        }
        function wQ() {
            qQ.stop();
        }
        function sA() {
            qQ.start();
        }
        let qQ = new w5;
        if (qQ.setAnimationLoop(GQ), typeof self !== "undefined") qQ.setContext(self);
        this.setAnimationLoop = function(b) {
            iA = b, _A.setAnimationLoop(b), b === null ? qQ.stop() : qQ.start();
        }, _A.addEventListener("sessionstart", wQ), _A.addEventListener("sessionend", sA), 
        this.render = function(b, e) {
            if (e !== void 0 && e.isCamera !== !0) {
                console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
                return;
            }
            if (F === !0) return;
            if (b.matrixWorldAutoUpdate === !0) b.updateMatrixWorld();
            if (e.parent === null && e.matrixWorldAutoUpdate === !0) e.updateMatrixWorld();
            if (_A.enabled === !0 && _A.isPresenting === !0) {
                if (_A.cameraAutoUpdate === !0) _A.updateCamera(e);
                e = _A.getCamera();
            }
            if (b.isScene === !0) b.onBeforeRender(X, b, e, z);
            if (D = MA.get(b, N.length), D.init(e), N.push(D), S.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), 
            IA.setFromProjectionMatrix(S), f = this.localClippingEnabled, XA = KQ.init(this.clippingPlanes, f), 
            $ = fA.get(b, R.length), $.init(), R.push($), _A.enabled === !0 && _A.isPresenting === !0) {
                let NA = X.xr.getDepthSensingMesh();
                if (NA !== null) JQ(NA, e, -1 / 0, X.sortObjects);
            }
            if (JQ(b, e, 0, X.sortObjects), $.finish(), X.sortObjects === !0) $.sort(a, KA);
            if (DA = _A.enabled === !1 || _A.isPresenting === !1 || _A.hasDepthSensing() === !1, 
            DA) uA.addToRenderList($, b);
            if (this.info.render.frame++, XA === !0) KQ.beginShadows();
            let UA = D.state.shadowsArray;
            if (jA.render(UA, b, e), XA === !0) KQ.endShadows();
            if (this.info.autoReset === !0) this.info.reset();
            let {opaque: GA, transmissive: AA} = $;
            if (D.setupLights(), e.isArrayCamera) {
                let NA = e.cameras;
                if (AA.length > 0) for (let mA = 0, aA = NA.length; mA < aA; mA++) {
                    let AQ = NA[mA];
                    NB(GA, AA, b, AQ);
                }
                if (DA) uA.render(b);
                for (let mA = 0, aA = NA.length; mA < aA; mA++) {
                    let AQ = NA[mA];
                    NQ($, b, AQ, AQ.viewport);
                }
            } else {
                if (AA.length > 0) NB(GA, AA, b, e);
                if (DA) uA.render(b);
                NQ($, b, e);
            }
            if (z !== null && L === 0) CQ.updateMultisampleRenderTarget(z), CQ.updateRenderTargetMipmap(z);
            if (b.isScene === !0) b.onAfterRender(X, b, e);
            if (XQ.resetDefaultState(), T = -1, V = null, N.pop(), N.length > 0) {
                if (D = N[N.length - 1], XA === !0) KQ.setGlobalState(X.clippingPlanes, D.state.camera);
            } else D = null;
            if (R.pop(), R.length > 0) $ = R[R.length - 1]; else $ = null;
        };
        function JQ(b, e, UA, GA) {
            if (b.visible === !1) return;
            if (b.layers.test(e.layers)) if (b.isGroup) UA = b.renderOrder; else if (b.isLOD) {
                if (b.autoUpdate === !0) b.update(e);
            } else if (b.isLight) {
                if (D.pushLight(b), b.castShadow) D.pushShadow(b);
            } else if (b.isSprite) {
                if (!b.frustumCulled || IA.intersectsSprite(b)) {
                    if (GA) QA.setFromMatrixPosition(b.matrixWorld).applyMatrix4(S);
                    let mA = WA.update(b), aA = b.material;
                    if (aA.visible) $.push(b, mA, aA, UA, QA.z, null);
                }
            } else if (b.isMesh || b.isLine || b.isPoints) if (!b.frustumCulled || IA.intersectsObject(b)) {
                let mA = WA.update(b), aA = b.material;
                if (GA) {
                    if (b.boundingSphere !== void 0) {
                        if (b.boundingSphere === null) b.computeBoundingSphere();
                        QA.copy(b.boundingSphere.center);
                    } else {
                        if (mA.boundingSphere === null) mA.computeBoundingSphere();
                        QA.copy(mA.boundingSphere.center);
                    }
                    QA.applyMatrix4(b.matrixWorld).applyMatrix4(S);
                }
                if (Array.isArray(aA)) {
                    let AQ = mA.groups;
                    for (let DQ = 0, eA = AQ.length; DQ < eA; DQ++) {
                        let ZQ = AQ[DQ], MQ = aA[ZQ.materialIndex];
                        if (MQ && MQ.visible) $.push(b, mA, MQ, UA, QA.z, ZQ);
                    }
                } else if (aA.visible) $.push(b, mA, aA, UA, QA.z, null);
            }
            let NA = b.children;
            for (let mA = 0, aA = NA.length; mA < aA; mA++) JQ(NA[mA], e, UA, GA);
        }
        function NQ(b, e, UA, GA) {
            let {opaque: AA, transmissive: NA, transparent: mA} = b;
            if (D.setupLightsView(UA), XA === !0) KQ.setGlobalState(X.clippingPlanes, UA);
            if (GA) n.viewport(O.copy(GA));
            if (AA.length > 0) zQ(AA, e, UA);
            if (NA.length > 0) zQ(NA, e, UA);
            if (mA.length > 0) zQ(mA, e, UA);
            n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), 
            n.setPolygonOffset(!1);
        }
        function NB(b, e, UA, GA) {
            if ((UA.isScene === !0 ? UA.overrideMaterial : null) !== null) return;
            if (D.state.transmissionRenderTarget[GA.id] === void 0) D.state.transmissionRenderTarget[GA.id] = new XB(1, 1, {
                generateMipmaps: !0,
                type: tA.has("EXT_color_buffer_half_float") || tA.has("EXT_color_buffer_float") ? vB : L0,
                minFilter: rE,
                samples: 4,
                stencilBuffer: I,
                resolveDepthBuffer: !1,
                resolveStencilBuffer: !1,
                colorSpace: bQ.workingColorSpace
            });
            let NA = D.state.transmissionRenderTarget[GA.id], mA = GA.viewport || O;
            NA.setSize(mA.z * X.transmissionResolutionScale, mA.w * X.transmissionResolutionScale);
            let aA = X.getRenderTarget();
            if (X.setRenderTarget(NA), X.getClearColor(h), p = X.getClearAlpha(), p < 1) X.setClearColor(16777215, .5);
            if (X.clear(), DA) uA.render(UA);
            let AQ = X.toneMapping;
            X.toneMapping = $C;
            let DQ = GA.viewport;
            if (GA.viewport !== void 0) GA.viewport = void 0;
            if (D.setupLightsView(GA), XA === !0) KQ.setGlobalState(X.clippingPlanes, GA);
            if (zQ(b, UA, GA), CQ.updateMultisampleRenderTarget(NA), CQ.updateRenderTargetMipmap(NA), 
            tA.has("WEBGL_multisampled_render_to_texture") === !1) {
                let eA = !1;
                for (let ZQ = 0, MQ = e.length; ZQ < MQ; ZQ++) {
                    let PQ = e[ZQ], xB = PQ.object, fB = PQ.geometry, lQ = PQ.material, WQ = PQ.group;
                    if (lQ.side === hB && xB.layers.test(GA.layers)) {
                        let tB = lQ.side;
                        lQ.side = fE, lQ.needsUpdate = !0, KB(xB, UA, GA, fB, lQ, WQ), lQ.side = tB, lQ.needsUpdate = !0, 
                        eA = !0;
                    }
                }
                if (eA === !0) CQ.updateMultisampleRenderTarget(NA), CQ.updateRenderTargetMipmap(NA);
            }
            if (X.setRenderTarget(aA), X.setClearColor(h, p), DQ !== void 0) GA.viewport = DQ;
            X.toneMapping = AQ;
        }
        function zQ(b, e, UA) {
            let GA = e.isScene === !0 ? e.overrideMaterial : null;
            for (let AA = 0, NA = b.length; AA < NA; AA++) {
                let mA = b[AA], aA = mA.object, AQ = mA.geometry, DQ = GA === null ? mA.material : GA, eA = mA.group;
                if (aA.layers.test(UA.layers)) KB(aA, e, UA, AQ, DQ, eA);
            }
        }
        function KB(b, e, UA, GA, AA, NA) {
            if (b.onBeforeRender(X, e, UA, GA, AA, NA), b.modelViewMatrix.multiplyMatrices(UA.matrixWorldInverse, b.matrixWorld), 
            b.normalMatrix.getNormalMatrix(b.modelViewMatrix), AA.onBeforeRender(X, e, UA, GA, b, NA), 
            AA.transparent === !0 && AA.side === hB && AA.forceSinglePass === !1) AA.side = fE, 
            AA.needsUpdate = !0, X.renderBufferDirect(UA, e, GA, AA, b, NA), AA.side = PI, AA.needsUpdate = !0, 
            X.renderBufferDirect(UA, e, GA, AA, b, NA), AA.side = hB; else X.renderBufferDirect(UA, e, GA, AA, b, NA);
            b.onAfterRender(X, e, UA, GA, AA, NA);
        }
        function PB(b, e, UA) {
            if (e.isScene !== !0) e = JA;
            let GA = rA.get(b), AA = D.state.lights, NA = D.state.shadowsArray, mA = AA.state.version, aA = HA.getParameters(b, AA.state, NA, e, UA), AQ = HA.getProgramCacheKey(aA), DQ = GA.programs;
            if (GA.environment = b.isMeshStandardMaterial ? e.environment : null, GA.fog = e.fog, 
            GA.envMap = (b.isMeshStandardMaterial ? y : d).get(b.envMap || GA.environment), 
            GA.envMapRotation = GA.environment !== null && b.envMap === null ? e.environmentRotation : b.envMapRotation, 
            DQ === void 0) b.addEventListener("dispose", cA), DQ = new Map, GA.programs = DQ;
            let eA = DQ.get(AQ);
            if (eA !== void 0) {
                if (GA.currentProgram === eA && GA.lightsStateVersion === mA) return BB(b, aA), 
                eA;
            } else aA.uniforms = HA.getUniforms(b), b.onBeforeCompile(aA, X), eA = HA.acquireProgram(aA, AQ), 
            DQ.set(AQ, eA), GA.uniforms = aA.uniforms;
            let ZQ = GA.uniforms;
            if (!b.isShaderMaterial && !b.isRawShaderMaterial || b.clipping === !0) ZQ.clippingPlanes = KQ.uniform;
            if (BB(b, aA), GA.needsLights = YB(b), GA.lightsStateVersion = mA, GA.needsLights) ZQ.ambientLightColor.value = AA.state.ambient, 
            ZQ.lightProbe.value = AA.state.probe, ZQ.directionalLights.value = AA.state.directional, 
            ZQ.directionalLightShadows.value = AA.state.directionalShadow, ZQ.spotLights.value = AA.state.spot, 
            ZQ.spotLightShadows.value = AA.state.spotShadow, ZQ.rectAreaLights.value = AA.state.rectArea, 
            ZQ.ltc_1.value = AA.state.rectAreaLTC1, ZQ.ltc_2.value = AA.state.rectAreaLTC2, 
            ZQ.pointLights.value = AA.state.point, ZQ.pointLightShadows.value = AA.state.pointShadow, 
            ZQ.hemisphereLights.value = AA.state.hemi, ZQ.directionalShadowMap.value = AA.state.directionalShadowMap, 
            ZQ.directionalShadowMatrix.value = AA.state.directionalShadowMatrix, ZQ.spotShadowMap.value = AA.state.spotShadowMap, 
            ZQ.spotLightMatrix.value = AA.state.spotLightMatrix, ZQ.spotLightMap.value = AA.state.spotLightMap, 
            ZQ.pointShadowMap.value = AA.state.pointShadowMap, ZQ.pointShadowMatrix.value = AA.state.pointShadowMatrix;
            return GA.currentProgram = eA, GA.uniformsList = null, eA;
        }
        function gQ(b) {
            if (b.uniformsList === null) {
                let e = b.currentProgram.getUniforms();
                b.uniformsList = RU.seqWithValue(e.seq, b.uniforms);
            }
            return b.uniformsList;
        }
        function BB(b, e) {
            let UA = rA.get(b);
            UA.outputColorSpace = e.outputColorSpace, UA.batching = e.batching, UA.batchingColor = e.batchingColor, 
            UA.instancing = e.instancing, UA.instancingColor = e.instancingColor, UA.instancingMorph = e.instancingMorph, 
            UA.skinning = e.skinning, UA.morphTargets = e.morphTargets, UA.morphNormals = e.morphNormals, 
            UA.morphColors = e.morphColors, UA.morphTargetsCount = e.morphTargetsCount, UA.numClippingPlanes = e.numClippingPlanes, 
            UA.numIntersection = e.numClipIntersection, UA.vertexAlphas = e.vertexAlphas, UA.vertexTangents = e.vertexTangents, 
            UA.toneMapping = e.toneMapping;
        }
        function JB(b, e, UA, GA, AA) {
            if (e.isScene !== !0) e = JA;
            CQ.resetTextureUnits();
            let NA = e.fog, mA = GA.isMeshStandardMaterial ? e.environment : null, aA = z === null ? X.outputColorSpace : z.isXRRenderTarget === !0 ? z.texture.colorSpace : Q0, AQ = (GA.isMeshStandardMaterial ? y : d).get(GA.envMap || mA), DQ = GA.vertexColors === !0 && !!UA.attributes.color && UA.attributes.color.itemSize === 4, eA = !!UA.attributes.tangent && (!!GA.normalMap || GA.anisotropy > 0), ZQ = !!UA.morphAttributes.position, MQ = !!UA.morphAttributes.normal, PQ = !!UA.morphAttributes.color, xB = $C;
            if (GA.toneMapped) if (z === null || z.isXRRenderTarget === !0) xB = X.toneMapping;
            let fB = UA.morphAttributes.position || UA.morphAttributes.normal || UA.morphAttributes.color, lQ = fB !== void 0 ? fB.length : 0, WQ = rA.get(GA), tB = D.state.lights;
            if (XA === !0) if (f === !0 || b !== V) {
                let P0 = b === V && GA.id === T;
                KQ.setState(GA, b, P0);
            }
            let EB = !1;
            if (GA.version === WQ.__version) {
                if (WQ.needsLights && WQ.lightsStateVersion !== tB.state.version) EB = !0; else if (WQ.outputColorSpace !== aA) EB = !0; else if (AA.isBatchedMesh && WQ.batching === !1) EB = !0; else if (!AA.isBatchedMesh && WQ.batching === !0) EB = !0; else if (AA.isBatchedMesh && WQ.batchingColor === !0 && AA.colorTexture === null) EB = !0; else if (AA.isBatchedMesh && WQ.batchingColor === !1 && AA.colorTexture !== null) EB = !0; else if (AA.isInstancedMesh && WQ.instancing === !1) EB = !0; else if (!AA.isInstancedMesh && WQ.instancing === !0) EB = !0; else if (AA.isSkinnedMesh && WQ.skinning === !1) EB = !0; else if (!AA.isSkinnedMesh && WQ.skinning === !0) EB = !0; else if (AA.isInstancedMesh && WQ.instancingColor === !0 && AA.instanceColor === null) EB = !0; else if (AA.isInstancedMesh && WQ.instancingColor === !1 && AA.instanceColor !== null) EB = !0; else if (AA.isInstancedMesh && WQ.instancingMorph === !0 && AA.morphTexture === null) EB = !0; else if (AA.isInstancedMesh && WQ.instancingMorph === !1 && AA.morphTexture !== null) EB = !0; else if (WQ.envMap !== AQ) EB = !0; else if (GA.fog === !0 && WQ.fog !== NA) EB = !0; else if (WQ.numClippingPlanes !== void 0 && (WQ.numClippingPlanes !== KQ.numPlanes || WQ.numIntersection !== KQ.numIntersection)) EB = !0; else if (WQ.vertexAlphas !== DQ) EB = !0; else if (WQ.vertexTangents !== eA) EB = !0; else if (WQ.morphTargets !== ZQ) EB = !0; else if (WQ.morphNormals !== MQ) EB = !0; else if (WQ.morphColors !== PQ) EB = !0; else if (WQ.toneMapping !== xB) EB = !0; else if (WQ.morphTargetsCount !== lQ) EB = !0;
            } else EB = !0, WQ.__version = GA.version;
            let kE = WQ.currentProgram;
            if (EB === !0) kE = PB(GA, e, AA);
            let vI = !1, v0 = !1, zC = !1, $B = kE.getUniforms(), BE = WQ.uniforms;
            if (n.useProgram(kE.program)) vI = !0, v0 = !0, zC = !0;
            if (GA.id !== T) T = GA.id, v0 = !0;
            if (vI || V !== b) {
                if (n.buffers.depth.getReversed()) M.copy(b.projectionMatrix), cF(M), lF(M), $B.setValue(u, "projectionMatrix", M); else $B.setValue(u, "projectionMatrix", b.projectionMatrix);
                $B.setValue(u, "viewMatrix", b.matrixWorldInverse);
                let g0 = $B.map.cameraPosition;
                if (g0 !== void 0) g0.setValue(u, s.setFromMatrixPosition(b.matrixWorld));
                if (UQ.logarithmicDepthBuffer) $B.setValue(u, "logDepthBufFC", 2 / (Math.log(b.far + 1) / Math.LN2));
                if (GA.isMeshPhongMaterial || GA.isMeshToonMaterial || GA.isMeshLambertMaterial || GA.isMeshBasicMaterial || GA.isMeshStandardMaterial || GA.isShaderMaterial) $B.setValue(u, "isOrthographic", b.isOrthographicCamera === !0);
                if (V !== b) V = b, v0 = !0, zC = !0;
            }
            if (AA.isSkinnedMesh) {
                $B.setOptional(u, AA, "bindMatrix"), $B.setOptional(u, AA, "bindMatrixInverse");
                let P0 = AA.skeleton;
                if (P0) {
                    if (P0.boneTexture === null) P0.computeBoneTexture();
                    $B.setValue(u, "boneTexture", P0.boneTexture, CQ);
                }
            }
            if (AA.isBatchedMesh) if ($B.setOptional(u, AA, "batchingTexture"), $B.setValue(u, "batchingTexture", AA._matricesTexture, CQ), 
            $B.setOptional(u, AA, "batchingIdTexture"), $B.setValue(u, "batchingIdTexture", AA._indirectTexture, CQ), 
            $B.setOptional(u, AA, "batchingColorTexture"), AA._colorsTexture !== null) $B.setValue(u, "batchingColorTexture", AA._colorsTexture, CQ);
            let DE = UA.morphAttributes;
            if (DE.position !== void 0 || DE.normal !== void 0 || DE.color !== void 0) kQ.update(AA, UA, kE);
            if (v0 || WQ.receiveShadow !== AA.receiveShadow) WQ.receiveShadow = AA.receiveShadow, 
            $B.setValue(u, "receiveShadow", AA.receiveShadow);
            if (GA.isMeshGouraudMaterial && GA.envMap !== null) BE.envMap.value = AQ, BE.flipEnvMap.value = AQ.isCubeTexture && AQ.isRenderTargetTexture === !1 ? -1 : 1;
            if (GA.isMeshStandardMaterial && GA.envMap === null && e.environment !== null) BE.envMapIntensity.value = e.environmentIntensity;
            if (v0) {
                if ($B.setValue(u, "toneMappingExposure", X.toneMappingExposure), WQ.needsLights) gB(BE, zC);
                if (NA && GA.fog === !0) gA.refreshFogUniforms(BE, NA);
                gA.refreshMaterialUniforms(BE, GA, t, c, D.state.transmissionRenderTarget[b.id]), 
                RU.upload(u, gQ(WQ), BE, CQ);
            }
            if (GA.isShaderMaterial && GA.uniformsNeedUpdate === !0) RU.upload(u, gQ(WQ), BE, CQ), 
            GA.uniformsNeedUpdate = !1;
            if (GA.isSpriteMaterial) $B.setValue(u, "center", AA.center);
            if ($B.setValue(u, "modelViewMatrix", AA.modelViewMatrix), $B.setValue(u, "normalMatrix", AA.normalMatrix), 
            $B.setValue(u, "modelMatrix", AA.matrixWorld), GA.isShaderMaterial || GA.isRawShaderMaterial) {
                let P0 = GA.uniformsGroups;
                for (let g0 = 0, vJ = P0.length; g0 < vJ; g0++) {
                    let gI = P0[g0];
                    mQ.update(gI, kE), mQ.bind(gI, kE);
                }
            }
            return kE;
        }
        function gB(b, e) {
            b.ambientLightColor.needsUpdate = e, b.lightProbe.needsUpdate = e, b.directionalLights.needsUpdate = e, 
            b.directionalLightShadows.needsUpdate = e, b.pointLights.needsUpdate = e, b.pointLightShadows.needsUpdate = e, 
            b.spotLights.needsUpdate = e, b.spotLightShadows.needsUpdate = e, b.rectAreaLights.needsUpdate = e, 
            b.hemisphereLights.needsUpdate = e;
        }
        function YB(b) {
            return b.isMeshLambertMaterial || b.isMeshToonMaterial || b.isMeshPhongMaterial || b.isMeshStandardMaterial || b.isShadowMaterial || b.isShaderMaterial && b.lights === !0;
        }
        this.getActiveCubeFace = function() {
            return P;
        }, this.getActiveMipmapLevel = function() {
            return L;
        }, this.getRenderTarget = function() {
            return z;
        }, this.setRenderTargetTextures = function(b, e, UA) {
            rA.get(b.texture).__webglTexture = e, rA.get(b.depthTexture).__webglTexture = UA;
            let GA = rA.get(b);
            if (GA.__hasExternalTextures = !0, GA.__autoAllocateDepthBuffer = UA === void 0, 
            !GA.__autoAllocateDepthBuffer) if (tA.has("WEBGL_multisampled_render_to_texture") === !0) console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), 
            GA.__useRenderToTexture = !1;
        }, this.setRenderTargetFramebuffer = function(b, e) {
            let UA = rA.get(b);
            UA.__webglFramebuffer = e, UA.__useDefaultFramebuffer = e === void 0;
        };
        let uB = u.createFramebuffer();
        this.setRenderTarget = function(b, e = 0, UA = 0) {
            z = b, P = e, L = UA;
            let GA = !0, AA = null, NA = !1, mA = !1;
            if (b) {
                let AQ = rA.get(b);
                if (AQ.__useDefaultFramebuffer !== void 0) n.bindFramebuffer(u.FRAMEBUFFER, null), 
                GA = !1; else if (AQ.__webglFramebuffer === void 0) CQ.setupRenderTarget(b); else if (AQ.__hasExternalTextures) CQ.rebindTextures(b, rA.get(b.texture).__webglTexture, rA.get(b.depthTexture).__webglTexture); else if (b.depthBuffer) {
                    let ZQ = b.depthTexture;
                    if (AQ.__boundDepthTexture !== ZQ) {
                        if (ZQ !== null && rA.has(ZQ) && (b.width !== ZQ.image.width || b.height !== ZQ.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
                        CQ.setupDepthRenderbuffer(b);
                    }
                }
                let DQ = b.texture;
                if (DQ.isData3DTexture || DQ.isDataArrayTexture || DQ.isCompressedArrayTexture) mA = !0;
                let eA = rA.get(b).__webglFramebuffer;
                if (b.isWebGLCubeRenderTarget) {
                    if (Array.isArray(eA[e])) AA = eA[e][UA]; else AA = eA[e];
                    NA = !0;
                } else if (b.samples > 0 && CQ.useMultisampledRTT(b) === !1) AA = rA.get(b).__webglMultisampledFramebuffer; else if (Array.isArray(eA)) AA = eA[UA]; else AA = eA;
                O.copy(b.viewport), x.copy(b.scissor), j = b.scissorTest;
            } else O.copy(g).multiplyScalar(t).floor(), x.copy(OA).multiplyScalar(t).floor(), 
            j = PA;
            if (UA !== 0) AA = uB;
            if (n.bindFramebuffer(u.FRAMEBUFFER, AA) && GA) n.drawBuffers(b, AA);
            if (n.viewport(O), n.scissor(x), n.setScissorTest(j), NA) {
                let AQ = rA.get(b.texture);
                u.framebufferTexture2D(u.FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_CUBE_MAP_POSITIVE_X + e, AQ.__webglTexture, UA);
            } else if (mA) {
                let AQ = rA.get(b.texture), DQ = e;
                u.framebufferTextureLayer(u.FRAMEBUFFER, u.COLOR_ATTACHMENT0, AQ.__webglTexture, UA, DQ);
            } else if (b !== null && UA !== 0) {
                let AQ = rA.get(b.texture);
                u.framebufferTexture2D(u.FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_2D, AQ.__webglTexture, UA);
            }
            T = -1;
        }, this.readRenderTargetPixels = function(b, e, UA, GA, AA, NA, mA) {
            if (!(b && b.isWebGLRenderTarget)) {
                console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                return;
            }
            let aA = rA.get(b).__webglFramebuffer;
            if (b.isWebGLCubeRenderTarget && mA !== void 0) aA = aA[mA];
            if (aA) {
                n.bindFramebuffer(u.FRAMEBUFFER, aA);
                try {
                    let AQ = b.texture, DQ = AQ.format, eA = AQ.type;
                    if (!UQ.textureFormatReadable(DQ)) {
                        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                        return;
                    }
                    if (!UQ.textureTypeReadable(eA)) {
                        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                        return;
                    }
                    if (e >= 0 && e <= b.width - GA && UA >= 0 && UA <= b.height - AA) u.readPixels(e, UA, GA, AA, $Q.convert(DQ), $Q.convert(eA), NA);
                } finally {
                    let AQ = z !== null ? rA.get(z).__webglFramebuffer : null;
                    n.bindFramebuffer(u.FRAMEBUFFER, AQ);
                }
            }
        }, this.readRenderTargetPixelsAsync = async function(b, e, UA, GA, AA, NA, mA) {
            if (!(b && b.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            let aA = rA.get(b).__webglFramebuffer;
            if (b.isWebGLCubeRenderTarget && mA !== void 0) aA = aA[mA];
            if (aA) {
                let AQ = b.texture, DQ = AQ.format, eA = AQ.type;
                if (!UQ.textureFormatReadable(DQ)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
                if (!UQ.textureTypeReadable(eA)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
                if (e >= 0 && e <= b.width - GA && UA >= 0 && UA <= b.height - AA) {
                    n.bindFramebuffer(u.FRAMEBUFFER, aA);
                    let ZQ = u.createBuffer();
                    u.bindBuffer(u.PIXEL_PACK_BUFFER, ZQ), u.bufferData(u.PIXEL_PACK_BUFFER, NA.byteLength, u.STREAM_READ), 
                    u.readPixels(e, UA, GA, AA, $Q.convert(DQ), $Q.convert(eA), 0);
                    let MQ = z !== null ? rA.get(z).__webglFramebuffer : null;
                    n.bindFramebuffer(u.FRAMEBUFFER, MQ);
                    let PQ = u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE, 0);
                    return u.flush(), await mF(u, PQ, 4), u.bindBuffer(u.PIXEL_PACK_BUFFER, ZQ), u.getBufferSubData(u.PIXEL_PACK_BUFFER, 0, NA), 
                    u.deleteBuffer(ZQ), u.deleteSync(PQ), NA;
                } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
            }
        }, this.copyFramebufferToTexture = function(b, e = null, UA = 0) {
            if (b.isTexture !== !0) nC("WebGLRenderer: copyFramebufferToTexture function signature has changed."), 
            e = arguments[0] || null, b = arguments[1];
            let GA = Math.pow(2, -UA), AA = Math.floor(b.image.width * GA), NA = Math.floor(b.image.height * GA), mA = e !== null ? e.x : 0, aA = e !== null ? e.y : 0;
            CQ.setTexture2D(b, 0), u.copyTexSubImage2D(u.TEXTURE_2D, UA, 0, 0, mA, aA, AA, NA), 
            n.unbindTexture();
        };
        let h0 = u.createFramebuffer(), pB = u.createFramebuffer();
        if (this.copyTextureToTexture = function(b, e, UA = null, GA = null, AA = 0, NA = null) {
            if (b.isTexture !== !0) nC("WebGLRenderer: copyTextureToTexture function signature has changed."), 
            GA = arguments[0] || null, b = arguments[1], e = arguments[2], NA = arguments[3] || 0, 
            UA = null;
            if (NA === null) if (AA !== 0) nC("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."), 
            NA = AA, AA = 0; else NA = 0;
            let mA, aA, AQ, DQ, eA, ZQ, MQ, PQ, xB, fB = b.isCompressedTexture ? b.mipmaps[NA] : b.image;
            if (UA !== null) mA = UA.max.x - UA.min.x, aA = UA.max.y - UA.min.y, AQ = UA.isBox3 ? UA.max.z - UA.min.z : 1, 
            DQ = UA.min.x, eA = UA.min.y, ZQ = UA.isBox3 ? UA.min.z : 0; else {
                let DE = Math.pow(2, -AA);
                if (mA = Math.floor(fB.width * DE), aA = Math.floor(fB.height * DE), b.isDataArrayTexture) AQ = fB.depth; else if (b.isData3DTexture) AQ = Math.floor(fB.depth * DE); else AQ = 1;
                DQ = 0, eA = 0, ZQ = 0;
            }
            if (GA !== null) MQ = GA.x, PQ = GA.y, xB = GA.z; else MQ = 0, PQ = 0, xB = 0;
            let tB, lQ = $Q.convert(e.format), WQ = $Q.convert(e.type);
            if (e.isData3DTexture) CQ.setTexture3D(e, 0), tB = u.TEXTURE_3D; else if (e.isDataArrayTexture || e.isCompressedArrayTexture) CQ.setTexture2DArray(e, 0), 
            tB = u.TEXTURE_2D_ARRAY; else CQ.setTexture2D(e, 0), tB = u.TEXTURE_2D;
            u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL, e.flipY), u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL, e.premultiplyAlpha), 
            u.pixelStorei(u.UNPACK_ALIGNMENT, e.unpackAlignment);
            let EB = u.getParameter(u.UNPACK_ROW_LENGTH), kE = u.getParameter(u.UNPACK_IMAGE_HEIGHT), vI = u.getParameter(u.UNPACK_SKIP_PIXELS), v0 = u.getParameter(u.UNPACK_SKIP_ROWS), zC = u.getParameter(u.UNPACK_SKIP_IMAGES);
            u.pixelStorei(u.UNPACK_ROW_LENGTH, fB.width), u.pixelStorei(u.UNPACK_IMAGE_HEIGHT, fB.height), 
            u.pixelStorei(u.UNPACK_SKIP_PIXELS, DQ), u.pixelStorei(u.UNPACK_SKIP_ROWS, eA), 
            u.pixelStorei(u.UNPACK_SKIP_IMAGES, ZQ);
            let $B = b.isDataArrayTexture || b.isData3DTexture, BE = e.isDataArrayTexture || e.isData3DTexture;
            if (b.isDepthTexture) {
                let DE = rA.get(b), P0 = rA.get(e), g0 = rA.get(DE.__renderTarget), vJ = rA.get(P0.__renderTarget);
                n.bindFramebuffer(u.READ_FRAMEBUFFER, g0.__webglFramebuffer), n.bindFramebuffer(u.DRAW_FRAMEBUFFER, vJ.__webglFramebuffer);
                for (let gI = 0; gI < AQ; gI++) {
                    if ($B) u.framebufferTextureLayer(u.READ_FRAMEBUFFER, u.COLOR_ATTACHMENT0, rA.get(b).__webglTexture, AA, ZQ + gI), 
                    u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER, u.COLOR_ATTACHMENT0, rA.get(e).__webglTexture, NA, xB + gI);
                    u.blitFramebuffer(DQ, eA, mA, aA, MQ, PQ, mA, aA, u.DEPTH_BUFFER_BIT, u.NEAREST);
                }
                n.bindFramebuffer(u.READ_FRAMEBUFFER, null), n.bindFramebuffer(u.DRAW_FRAMEBUFFER, null);
            } else if (AA !== 0 || b.isRenderTargetTexture || rA.has(b)) {
                let DE = rA.get(b), P0 = rA.get(e);
                n.bindFramebuffer(u.READ_FRAMEBUFFER, h0), n.bindFramebuffer(u.DRAW_FRAMEBUFFER, pB);
                for (let g0 = 0; g0 < AQ; g0++) {
                    if ($B) u.framebufferTextureLayer(u.READ_FRAMEBUFFER, u.COLOR_ATTACHMENT0, DE.__webglTexture, AA, ZQ + g0); else u.framebufferTexture2D(u.READ_FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_2D, DE.__webglTexture, AA);
                    if (BE) u.framebufferTextureLayer(u.DRAW_FRAMEBUFFER, u.COLOR_ATTACHMENT0, P0.__webglTexture, NA, xB + g0); else u.framebufferTexture2D(u.DRAW_FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_2D, P0.__webglTexture, NA);
                    if (AA !== 0) u.blitFramebuffer(DQ, eA, mA, aA, MQ, PQ, mA, aA, u.COLOR_BUFFER_BIT, u.NEAREST); else if (BE) u.copyTexSubImage3D(tB, NA, MQ, PQ, xB + g0, DQ, eA, mA, aA); else u.copyTexSubImage2D(tB, NA, MQ, PQ, DQ, eA, mA, aA);
                }
                n.bindFramebuffer(u.READ_FRAMEBUFFER, null), n.bindFramebuffer(u.DRAW_FRAMEBUFFER, null);
            } else if (BE) if (b.isDataTexture || b.isData3DTexture) u.texSubImage3D(tB, NA, MQ, PQ, xB, mA, aA, AQ, lQ, WQ, fB.data); else if (e.isCompressedArrayTexture) u.compressedTexSubImage3D(tB, NA, MQ, PQ, xB, mA, aA, AQ, lQ, fB.data); else u.texSubImage3D(tB, NA, MQ, PQ, xB, mA, aA, AQ, lQ, WQ, fB); else if (b.isDataTexture) u.texSubImage2D(u.TEXTURE_2D, NA, MQ, PQ, mA, aA, lQ, WQ, fB.data); else if (b.isCompressedTexture) u.compressedTexSubImage2D(u.TEXTURE_2D, NA, MQ, PQ, fB.width, fB.height, lQ, fB.data); else u.texSubImage2D(u.TEXTURE_2D, NA, MQ, PQ, mA, aA, lQ, WQ, fB);
            if (u.pixelStorei(u.UNPACK_ROW_LENGTH, EB), u.pixelStorei(u.UNPACK_IMAGE_HEIGHT, kE), 
            u.pixelStorei(u.UNPACK_SKIP_PIXELS, vI), u.pixelStorei(u.UNPACK_SKIP_ROWS, v0), 
            u.pixelStorei(u.UNPACK_SKIP_IMAGES, zC), NA === 0 && e.generateMipmaps) u.generateMipmap(tB);
            n.unbindTexture();
        }, this.copyTextureToTexture3D = function(b, e, UA = null, GA = null, AA = 0) {
            if (b.isTexture !== !0) nC("WebGLRenderer: copyTextureToTexture3D function signature has changed."), 
            UA = arguments[0] || null, GA = arguments[1] || null, b = arguments[2], e = arguments[3], 
            AA = arguments[4] || 0;
            return nC('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), 
            this.copyTextureToTexture(b, e, UA, GA, AA);
        }, this.initRenderTarget = function(b) {
            if (rA.get(b).__webglFramebuffer === void 0) CQ.setupRenderTarget(b);
        }, this.initTexture = function(b) {
            if (b.isCubeTexture) CQ.setTextureCube(b, 0); else if (b.isData3DTexture) CQ.setTexture3D(b, 0); else if (b.isDataArrayTexture || b.isCompressedArrayTexture) CQ.setTexture2DArray(b, 0); else CQ.setTexture2D(b, 0);
            n.unbindTexture();
        }, this.resetState = function() {
            P = 0, L = 0, z = null, n.reset(), XQ.reset();
        }, typeof __THREE_DEVTOOLS__ !== "undefined") __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
            detail: this
        }));
    }
    get coordinateSystem() {
        return dF;
    }
    get outputColorSpace() {
        return this._outputColorSpace;
    }
    set outputColorSpace(A) {
        this._outputColorSpace = A;
        let Q = this.getContext();
        Q.drawingBufferColorspace = bQ._getDrawingBufferColorSpace(A), Q.unpackColorSpace = bQ._getUnpackColorSpace();
    }
}

var TQ, nA, yI, G9, QK, HP, I5, mq, C5, EK, VJ, K5, XP, P5, Z5, S5, T5, j5, H5, q5, Y5, $5, D5, iq, X5, H9, zS, kS, PS, aS, v5, BK, BT, _k = `#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif`, yk = `#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif`, xk = `#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif`, fk = `#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif`, bk = `#ifdef USE_ALPHATEST\n\t#ifdef ALPHA_TO_COVERAGE\n\tdiffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );\n\tif ( diffuseColor.a == 0.0 ) discard;\n\t#else\n\tif ( diffuseColor.a < alphaTest ) discard;\n\t#endif\n#endif`, hk = `#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif`, vk = `#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif`, gk = `#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif`, uk = `#ifdef USE_BATCHING\n\t#if ! defined( GL_ANGLE_multi_draw )\n\t#define gl_DrawID _gl_DrawID\n\tuniform int _gl_DrawID;\n\t#endif\n\tuniform highp sampler2D batchingTexture;\n\tuniform highp usampler2D batchingIdTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n\tfloat getIndirectIndex( const in int i ) {\n\t\tint size = textureSize( batchingIdTexture, 0 ).x;\n\t\tint x = i % size;\n\t\tint y = i / size;\n\t\treturn float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );\n\t}\n#endif\n#ifdef USE_BATCHING_COLOR\n\tuniform sampler2D batchingColorTexture;\n\tvec3 getBatchingColor( const in float i ) {\n\t\tint size = textureSize( batchingColorTexture, 0 ).x;\n\t\tint j = int( i );\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\treturn texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;\n\t}\n#endif`, dk = `#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );\n#endif`, pk = `vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif`, mk = `vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif`, ck = `float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated`, lk = `#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif`, sk = `#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif`, ok = `#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#ifdef ALPHA_TO_COVERAGE\n\t\tfloat distanceToPlane, distanceGradient;\n\t\tfloat clipOpacity = 1.0;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tdistanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n\t\t\tdistanceGradient = fwidth( distanceToPlane ) / 2.0;\n\t\t\tclipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n\t\t\tif ( clipOpacity == 0.0 ) discard;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\t\tfloat unionClipOpacity = 1.0;\n\t\t\t#pragma unroll_loop_start\n\t\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\t\tplane = clippingPlanes[ i ];\n\t\t\t\tdistanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;\n\t\t\t\tdistanceGradient = fwidth( distanceToPlane ) / 2.0;\n\t\t\t\tunionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );\n\t\t\t}\n\t\t\t#pragma unroll_loop_end\n\t\t\tclipOpacity *= 1.0 - unionClipOpacity;\n\t\t#endif\n\t\tdiffuseColor.a *= clipOpacity;\n\t\tif ( diffuseColor.a == 0.0 ) discard;\n\t#else\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\t\tbool clipped = true;\n\t\t\t#pragma unroll_loop_start\n\t\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\t\tplane = clippingPlanes[ i ];\n\t\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t\t}\n\t\t\t#pragma unroll_loop_end\n\t\t\tif ( clipped ) discard;\n\t\t#endif\n\t#endif\n#endif`, ik = `#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif`, nk = `#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif`, ak = `#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif`, rk = `#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif`, tk = `#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif`, ek = `#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n\tvarying vec3 vColor;\n#endif`, A3 = `#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif\n#ifdef USE_BATCHING_COLOR\n\tvec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );\n\tvColor.xyz *= batchingColor.xyz;\n#endif`, Q3 = `#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated`, B3 = `#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif`, E3 = `vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif`, I3 = `#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif`, C3 = `#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif`, K3 = `#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE\n\t\temissiveColor = sRGBTransferEOTF( emissiveColor );\n\t#endif\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif`, J3 = `#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif`, U3 = "gl_FragColor = linearToOutputTexel( gl_FragColor );", G3 = `vec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferEOTF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}`, Z3 = `#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif`, H3 = `#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\tuniform mat3 envMapRotation;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif`, q3 = `#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif`, Y3 = `#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif`, $3 = `#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif`, D3 = `#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif`, W3 = `#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif`, R3 = `#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif`, X3 = `#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif`, F3 = `#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}`, N3 = `#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif`, O3 = `LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;`, M3 = `varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert`, L3 = `uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\tif ( cutoffDistance > 0.0 ) {\n\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t}\n\treturn distanceFalloff;\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif`, V3 = `#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif`, z3 = `ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;`, k3 = `varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon`, w3 = `BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;`, P3 = `varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong`, S3 = `PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_DISPERSION\n\tmaterial.dispersion = dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif`, T3 = `struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\tfloat dispersion;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}`, j3 = `\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif`, _3 = `#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif`, y3 = `#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif`, x3 = `#if defined( USE_LOGDEPTHBUF )\n\tgl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif`, f3 = `#if defined( USE_LOGDEPTHBUF )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif`, b3 = `#ifdef USE_LOGDEPTHBUF\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif`, h3 = `#ifdef USE_LOGDEPTHBUF\n\tvFragDepth = 1.0 + gl_Position.w;\n\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n#endif`, v3 = `#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif`, g3 = `#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif`, u3 = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif`, d3 = `#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif`, p3 = `float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif`, m3 = `#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif`, c3 = `#ifdef USE_INSTANCING_MORPH\n\tfloat morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\tfloat morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tmorphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;\n\t}\n#endif`, l3 = `#if defined( USE_MORPHCOLORS )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif`, s3 = `#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t}\n#endif`, o3 = `#ifdef USE_MORPHTARGETS\n\t#ifndef USE_INSTANCING_MORPH\n\t\tuniform float morphTargetBaseInfluence;\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t#endif\n\tuniform sampler2DArray morphTargetsTexture;\n\tuniform ivec2 morphTargetsTextureSize;\n\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t}\n#endif`, i3 = `#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t}\n#endif`, n3 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;`, a3 = `#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif`, r3 = `#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif`, t3 = `#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif`, e3 = `#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif`, Aw = `#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif`, Qw = `#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif`, Bw = `#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif`, Ew = `#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif`, Iw = `#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif`, Cw = `#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Kw = `vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;\nconst float Inv255 = 1. / 255.;\nconst vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );\nconst vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );\nconst vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );\nconst vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );\nvec4 packDepthToRGBA( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec4( 0., 0., 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec4( 1., 1., 1., 1. );\n\tfloat vuf;\n\tfloat af = modf( v * PackFactors.a, vuf );\n\tfloat bf = modf( vuf * ShiftRight8, vuf );\n\tfloat gf = modf( vuf * ShiftRight8, vuf );\n\treturn vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );\n}\nvec3 packDepthToRGB( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec3( 0., 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec3( 1., 1., 1. );\n\tfloat vuf;\n\tfloat bf = modf( v * PackFactors.b, vuf );\n\tfloat gf = modf( vuf * ShiftRight8, vuf );\n\treturn vec3( vuf * Inv255, gf * PackUpscale, bf );\n}\nvec2 packDepthToRG( const in float v ) {\n\tif( v <= 0.0 )\n\t\treturn vec2( 0., 0. );\n\tif( v >= 1.0 )\n\t\treturn vec2( 1., 1. );\n\tfloat vuf;\n\tfloat gf = modf( v * 256., vuf );\n\treturn vec2( vuf * Inv255, gf );\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors4 );\n}\nfloat unpackRGBToDepth( const in vec3 v ) {\n\treturn dot( v, UnpackFactors3 );\n}\nfloat unpackRGToDepth( const in vec2 v ) {\n\treturn v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;\n}\nvec4 pack2HalfToRGBA( const in vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( const in vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}`, Jw = `#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif`, Uw = `vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;`, Gw = `#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif`, Zw = `#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif`, Hw = `float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif`, qw = `#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif`, Yw = `#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn mix( 1.0, shadow, shadowIntensity );\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tfloat shadow = 1.0;\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\t\n\t\tfloat lightToPositionLength = length( lightToPosition );\n\t\tif ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {\n\t\t\tfloat dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\t\tdp += shadowBias;\n\t\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\t\tshadow = (\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t\t) * ( 1.0 / 9.0 );\n\t\t\t#else\n\t\t\t\tshadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t\t#endif\n\t\t}\n\t\treturn mix( 1.0, shadow, shadowIntensity );\n\t}\n#endif`, $w = `#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowIntensity;\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif`, Dw = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif`, Ww = `float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}`, Rw = `#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif`, Xw = `#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif`, Fw = `#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif`, Nw = `#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif`, Ow = `float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif`, Mw = `#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif`, Lw = `#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif`, Vw = `#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 CineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor *= toneMappingExposure;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\tcolor = clamp( color, 0.0, 1.0 );\n\treturn color;\n}\nvec3 NeutralToneMapping( vec3 color ) {\n\tconst float StartCompression = 0.8 - 0.04;\n\tconst float Desaturation = 0.15;\n\tcolor *= toneMappingExposure;\n\tfloat x = min( color.r, min( color.g, color.b ) );\n\tfloat offset = x < 0.08 ? x - 6.25 * x * x : 0.04;\n\tcolor -= offset;\n\tfloat peak = max( color.r, max( color.g, color.b ) );\n\tif ( peak < StartCompression ) return color;\n\tfloat d = 1. - StartCompression;\n\tfloat newPeak = 1. - d * d / ( peak + d - StartCompression );\n\tcolor *= newPeak / peak;\n\tfloat g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );\n\treturn mix( color, vec3( newPeak ), g );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }`, zw = `#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif`, kw = `#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec4 transmittedLight;\n\t\tvec3 transmittance;\n\t\t#ifdef USE_DISPERSION\n\t\t\tfloat halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;\n\t\t\tvec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );\n\t\t\tfor ( int i = 0; i < 3; i ++ ) {\n\t\t\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );\n\t\t\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\t\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\t\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\t\t\trefractionCoords += 1.0;\n\t\t\t\trefractionCoords /= 2.0;\n\t\t\t\tvec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );\n\t\t\t\ttransmittedLight[ i ] = transmissionSample[ i ];\n\t\t\t\ttransmittedLight.a += transmissionSample.a;\n\t\t\t\ttransmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];\n\t\t\t}\n\t\t\ttransmittedLight.a /= 3.0;\n\t\t#else\n\t\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\t\trefractionCoords += 1.0;\n\t\t\trefractionCoords /= 2.0;\n\t\t\ttransmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\t\ttransmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\t#endif\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif`, ww = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif`, Pw = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif`, Sw = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif`, Tw = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif`, jw = `varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}`, _w = `uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, yw = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}`, xw = `#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nuniform mat3 backgroundRotation;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, fw = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}`, bw = `uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, hw = `#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#include <morphinstance_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}`, vw = `#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <clipping_planes_fragment>\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#elif DEPTH_PACKING == 3202\n\t\tgl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );\n\t#elif DEPTH_PACKING == 3203\n\t\tgl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );\n\t#endif\n}`, gw = `#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#include <morphinstance_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}`, uw = `#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <clipping_planes_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}`, dw = `varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}`, pw = `uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}`, mw = `uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}`, cw = `uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}`, lw = `#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}`, sw = `uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, ow = `#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, iw = `#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, nw = `#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}`, aw = `#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, rw = `#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}`, tw = `#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}`, ew = `#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, AP = `#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, QP = `#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}`, BP = `#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_DISPERSION\n\tuniform float dispersion;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, EP = `#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, IP = `#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}`, CP = `uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}`, KP = `uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}`, JP = `#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphinstance_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}`, UP = `uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}`, GP = `uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix[ 3 ];\n\tvec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}`, ZP = `uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}`, zJ = 4, IK = 20, cq = null, lq = 0, sq = 0, oq = !1, DS = 37297, WS = 0, bS = 0, mS = 0, oS = `void main() {\n\tgl_Position = vec4( position, 1.0 );\n}`, iS = `uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}`, AT = `\nvoid main() {\n\n\tgl_Position = vec4( position, 1.0 );\n\n}`, QT = `\nuniform sampler2DArray depthColor;\nuniform float depthWidth;\nuniform float depthHeight;\n\nvoid main() {\n\n\tvec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );\n\n\tif ( coord.x >= 1.0 ) {\n\n\t\tgl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;\n\n\t} else {\n\n\t\tgl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;\n\n\t}\n\n}`;

var VQ = VA(() => {
    pq();
    pq();
    TQ = {
        alphahash_fragment: _k,
        alphahash_pars_fragment: yk,
        alphamap_fragment: xk,
        alphamap_pars_fragment: fk,
        alphatest_fragment: bk,
        alphatest_pars_fragment: hk,
        aomap_fragment: vk,
        aomap_pars_fragment: gk,
        batching_pars_vertex: uk,
        batching_vertex: dk,
        begin_vertex: pk,
        beginnormal_vertex: mk,
        bsdfs: ck,
        iridescence_fragment: lk,
        bumpmap_pars_fragment: sk,
        clipping_planes_fragment: ok,
        clipping_planes_pars_fragment: ik,
        clipping_planes_pars_vertex: nk,
        clipping_planes_vertex: ak,
        color_fragment: rk,
        color_pars_fragment: tk,
        color_pars_vertex: ek,
        color_vertex: A3,
        common: Q3,
        cube_uv_reflection_fragment: B3,
        defaultnormal_vertex: E3,
        displacementmap_pars_vertex: I3,
        displacementmap_vertex: C3,
        emissivemap_fragment: K3,
        emissivemap_pars_fragment: J3,
        colorspace_fragment: U3,
        colorspace_pars_fragment: G3,
        envmap_fragment: Z3,
        envmap_common_pars_fragment: H3,
        envmap_pars_fragment: q3,
        envmap_pars_vertex: Y3,
        envmap_physical_pars_fragment: V3,
        envmap_vertex: $3,
        fog_vertex: D3,
        fog_pars_vertex: W3,
        fog_fragment: R3,
        fog_pars_fragment: X3,
        gradientmap_pars_fragment: F3,
        lightmap_pars_fragment: N3,
        lights_lambert_fragment: O3,
        lights_lambert_pars_fragment: M3,
        lights_pars_begin: L3,
        lights_toon_fragment: z3,
        lights_toon_pars_fragment: k3,
        lights_phong_fragment: w3,
        lights_phong_pars_fragment: P3,
        lights_physical_fragment: S3,
        lights_physical_pars_fragment: T3,
        lights_fragment_begin: j3,
        lights_fragment_maps: _3,
        lights_fragment_end: y3,
        logdepthbuf_fragment: x3,
        logdepthbuf_pars_fragment: f3,
        logdepthbuf_pars_vertex: b3,
        logdepthbuf_vertex: h3,
        map_fragment: v3,
        map_pars_fragment: g3,
        map_particle_fragment: u3,
        map_particle_pars_fragment: d3,
        metalnessmap_fragment: p3,
        metalnessmap_pars_fragment: m3,
        morphinstance_vertex: c3,
        morphcolor_vertex: l3,
        morphnormal_vertex: s3,
        morphtarget_pars_vertex: o3,
        morphtarget_vertex: i3,
        normal_fragment_begin: n3,
        normal_fragment_maps: a3,
        normal_pars_fragment: r3,
        normal_pars_vertex: t3,
        normal_vertex: e3,
        normalmap_pars_fragment: Aw,
        clearcoat_normal_fragment_begin: Qw,
        clearcoat_normal_fragment_maps: Bw,
        clearcoat_pars_fragment: Ew,
        iridescence_pars_fragment: Iw,
        opaque_fragment: Cw,
        packing: Kw,
        premultiplied_alpha_fragment: Jw,
        project_vertex: Uw,
        dithering_fragment: Gw,
        dithering_pars_fragment: Zw,
        roughnessmap_fragment: Hw,
        roughnessmap_pars_fragment: qw,
        shadowmap_pars_fragment: Yw,
        shadowmap_pars_vertex: $w,
        shadowmap_vertex: Dw,
        shadowmask_pars_fragment: Ww,
        skinbase_vertex: Rw,
        skinning_pars_vertex: Xw,
        skinning_vertex: Fw,
        skinnormal_vertex: Nw,
        specularmap_fragment: Ow,
        specularmap_pars_fragment: Mw,
        tonemapping_fragment: Lw,
        tonemapping_pars_fragment: Vw,
        transmission_fragment: zw,
        transmission_pars_fragment: kw,
        uv_pars_fragment: ww,
        uv_pars_vertex: Pw,
        uv_vertex: Sw,
        worldpos_vertex: Tw,
        background_vert: jw,
        background_frag: _w,
        backgroundCube_vert: yw,
        backgroundCube_frag: xw,
        cube_vert: fw,
        cube_frag: bw,
        depth_vert: hw,
        depth_frag: vw,
        distanceRGBA_vert: gw,
        distanceRGBA_frag: uw,
        equirect_vert: dw,
        equirect_frag: pw,
        linedashed_vert: mw,
        linedashed_frag: cw,
        meshbasic_vert: lw,
        meshbasic_frag: sw,
        meshlambert_vert: ow,
        meshlambert_frag: iw,
        meshmatcap_vert: nw,
        meshmatcap_frag: aw,
        meshnormal_vert: rw,
        meshnormal_frag: tw,
        meshphong_vert: ew,
        meshphong_frag: AP,
        meshphysical_vert: QP,
        meshphysical_frag: BP,
        meshtoon_vert: EP,
        meshtoon_frag: IP,
        points_vert: CP,
        points_frag: KP,
        shadow_vert: JP,
        shadow_frag: UP,
        sprite_vert: GP,
        sprite_frag: ZP
    }, nA = {
        common: {
            diffuse: {
                value: new pA(16777215)
            },
            opacity: {
                value: 1
            },
            map: {
                value: null
            },
            mapTransform: {
                value: new _Q
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new _Q
            },
            alphaTest: {
                value: 0
            }
        },
        specularmap: {
            specularMap: {
                value: null
            },
            specularMapTransform: {
                value: new _Q
            }
        },
        envmap: {
            envMap: {
                value: null
            },
            envMapRotation: {
                value: new _Q
            },
            flipEnvMap: {
                value: -1
            },
            reflectivity: {
                value: 1
            },
            ior: {
                value: 1.5
            },
            refractionRatio: {
                value: .98
            }
        },
        aomap: {
            aoMap: {
                value: null
            },
            aoMapIntensity: {
                value: 1
            },
            aoMapTransform: {
                value: new _Q
            }
        },
        lightmap: {
            lightMap: {
                value: null
            },
            lightMapIntensity: {
                value: 1
            },
            lightMapTransform: {
                value: new _Q
            }
        },
        bumpmap: {
            bumpMap: {
                value: null
            },
            bumpMapTransform: {
                value: new _Q
            },
            bumpScale: {
                value: 1
            }
        },
        normalmap: {
            normalMap: {
                value: null
            },
            normalMapTransform: {
                value: new _Q
            },
            normalScale: {
                value: new kA(1, 1)
            }
        },
        displacementmap: {
            displacementMap: {
                value: null
            },
            displacementMapTransform: {
                value: new _Q
            },
            displacementScale: {
                value: 1
            },
            displacementBias: {
                value: 0
            }
        },
        emissivemap: {
            emissiveMap: {
                value: null
            },
            emissiveMapTransform: {
                value: new _Q
            }
        },
        metalnessmap: {
            metalnessMap: {
                value: null
            },
            metalnessMapTransform: {
                value: new _Q
            }
        },
        roughnessmap: {
            roughnessMap: {
                value: null
            },
            roughnessMapTransform: {
                value: new _Q
            }
        },
        gradientmap: {
            gradientMap: {
                value: null
            }
        },
        fog: {
            fogDensity: {
                value: 25e-5
            },
            fogNear: {
                value: 1
            },
            fogFar: {
                value: 2e3
            },
            fogColor: {
                value: new pA(16777215)
            }
        },
        lights: {
            ambientLightColor: {
                value: []
            },
            lightProbe: {
                value: []
            },
            directionalLights: {
                value: [],
                properties: {
                    direction: {},
                    color: {}
                }
            },
            directionalLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {}
                }
            },
            directionalShadowMap: {
                value: []
            },
            directionalShadowMatrix: {
                value: []
            },
            spotLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    direction: {},
                    distance: {},
                    coneCos: {},
                    penumbraCos: {},
                    decay: {}
                }
            },
            spotLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {}
                }
            },
            spotLightMap: {
                value: []
            },
            spotShadowMap: {
                value: []
            },
            spotLightMatrix: {
                value: []
            },
            pointLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    decay: {},
                    distance: {}
                }
            },
            pointLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {},
                    shadowCameraNear: {},
                    shadowCameraFar: {}
                }
            },
            pointShadowMap: {
                value: []
            },
            pointShadowMatrix: {
                value: []
            },
            hemisphereLights: {
                value: [],
                properties: {
                    direction: {},
                    skyColor: {},
                    groundColor: {}
                }
            },
            rectAreaLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    width: {},
                    height: {}
                }
            },
            ltc_1: {
                value: null
            },
            ltc_2: {
                value: null
            }
        },
        points: {
            diffuse: {
                value: new pA(16777215)
            },
            opacity: {
                value: 1
            },
            size: {
                value: 1
            },
            scale: {
                value: 1
            },
            map: {
                value: null
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new _Q
            },
            alphaTest: {
                value: 0
            },
            uvTransform: {
                value: new _Q
            }
        },
        sprite: {
            diffuse: {
                value: new pA(16777215)
            },
            opacity: {
                value: 1
            },
            center: {
                value: new kA(.5, .5)
            },
            rotation: {
                value: 0
            },
            map: {
                value: null
            },
            mapTransform: {
                value: new _Q
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new _Q
            },
            alphaTest: {
                value: 0
            }
        }
    }, yI = {
        basic: {
            uniforms: r0([ nA.common, nA.specularmap, nA.envmap, nA.aomap, nA.lightmap, nA.fog ]),
            vertexShader: TQ.meshbasic_vert,
            fragmentShader: TQ.meshbasic_frag
        },
        lambert: {
            uniforms: r0([ nA.common, nA.specularmap, nA.envmap, nA.aomap, nA.lightmap, nA.emissivemap, nA.bumpmap, nA.normalmap, nA.displacementmap, nA.fog, nA.lights, {
                emissive: {
                    value: new pA(0)
                }
            } ]),
            vertexShader: TQ.meshlambert_vert,
            fragmentShader: TQ.meshlambert_frag
        },
        phong: {
            uniforms: r0([ nA.common, nA.specularmap, nA.envmap, nA.aomap, nA.lightmap, nA.emissivemap, nA.bumpmap, nA.normalmap, nA.displacementmap, nA.fog, nA.lights, {
                emissive: {
                    value: new pA(0)
                },
                specular: {
                    value: new pA(1118481)
                },
                shininess: {
                    value: 30
                }
            } ]),
            vertexShader: TQ.meshphong_vert,
            fragmentShader: TQ.meshphong_frag
        },
        standard: {
            uniforms: r0([ nA.common, nA.envmap, nA.aomap, nA.lightmap, nA.emissivemap, nA.bumpmap, nA.normalmap, nA.displacementmap, nA.roughnessmap, nA.metalnessmap, nA.fog, nA.lights, {
                emissive: {
                    value: new pA(0)
                },
                roughness: {
                    value: 1
                },
                metalness: {
                    value: 0
                },
                envMapIntensity: {
                    value: 1
                }
            } ]),
            vertexShader: TQ.meshphysical_vert,
            fragmentShader: TQ.meshphysical_frag
        },
        toon: {
            uniforms: r0([ nA.common, nA.aomap, nA.lightmap, nA.emissivemap, nA.bumpmap, nA.normalmap, nA.displacementmap, nA.gradientmap, nA.fog, nA.lights, {
                emissive: {
                    value: new pA(0)
                }
            } ]),
            vertexShader: TQ.meshtoon_vert,
            fragmentShader: TQ.meshtoon_frag
        },
        matcap: {
            uniforms: r0([ nA.common, nA.bumpmap, nA.normalmap, nA.displacementmap, nA.fog, {
                matcap: {
                    value: null
                }
            } ]),
            vertexShader: TQ.meshmatcap_vert,
            fragmentShader: TQ.meshmatcap_frag
        },
        points: {
            uniforms: r0([ nA.points, nA.fog ]),
            vertexShader: TQ.points_vert,
            fragmentShader: TQ.points_frag
        },
        dashed: {
            uniforms: r0([ nA.common, nA.fog, {
                scale: {
                    value: 1
                },
                dashSize: {
                    value: 1
                },
                totalSize: {
                    value: 2
                }
            } ]),
            vertexShader: TQ.linedashed_vert,
            fragmentShader: TQ.linedashed_frag
        },
        depth: {
            uniforms: r0([ nA.common, nA.displacementmap ]),
            vertexShader: TQ.depth_vert,
            fragmentShader: TQ.depth_frag
        },
        normal: {
            uniforms: r0([ nA.common, nA.bumpmap, nA.normalmap, nA.displacementmap, {
                opacity: {
                    value: 1
                }
            } ]),
            vertexShader: TQ.meshnormal_vert,
            fragmentShader: TQ.meshnormal_frag
        },
        sprite: {
            uniforms: r0([ nA.sprite, nA.fog ]),
            vertexShader: TQ.sprite_vert,
            fragmentShader: TQ.sprite_frag
        },
        background: {
            uniforms: {
                uvTransform: {
                    value: new _Q
                },
                t2D: {
                    value: null
                },
                backgroundIntensity: {
                    value: 1
                }
            },
            vertexShader: TQ.background_vert,
            fragmentShader: TQ.background_frag
        },
        backgroundCube: {
            uniforms: {
                envMap: {
                    value: null
                },
                flipEnvMap: {
                    value: -1
                },
                backgroundBlurriness: {
                    value: 0
                },
                backgroundIntensity: {
                    value: 1
                },
                backgroundRotation: {
                    value: new _Q
                }
            },
            vertexShader: TQ.backgroundCube_vert,
            fragmentShader: TQ.backgroundCube_frag
        },
        cube: {
            uniforms: {
                tCube: {
                    value: null
                },
                tFlip: {
                    value: -1
                },
                opacity: {
                    value: 1
                }
            },
            vertexShader: TQ.cube_vert,
            fragmentShader: TQ.cube_frag
        },
        equirect: {
            uniforms: {
                tEquirect: {
                    value: null
                }
            },
            vertexShader: TQ.equirect_vert,
            fragmentShader: TQ.equirect_frag
        },
        distanceRGBA: {
            uniforms: r0([ nA.common, nA.displacementmap, {
                referencePosition: {
                    value: new o
                },
                nearDistance: {
                    value: 1
                },
                farDistance: {
                    value: 1e3
                }
            } ]),
            vertexShader: TQ.distanceRGBA_vert,
            fragmentShader: TQ.distanceRGBA_frag
        },
        shadow: {
            uniforms: r0([ nA.lights, nA.fog, {
                color: {
                    value: new pA(0)
                },
                opacity: {
                    value: 1
                }
            } ]),
            vertexShader: TQ.shadow_vert,
            fragmentShader: TQ.shadow_frag
        }
    };
    yI.physical = {
        uniforms: r0([ yI.standard.uniforms, {
            clearcoat: {
                value: 0
            },
            clearcoatMap: {
                value: null
            },
            clearcoatMapTransform: {
                value: new _Q
            },
            clearcoatNormalMap: {
                value: null
            },
            clearcoatNormalMapTransform: {
                value: new _Q
            },
            clearcoatNormalScale: {
                value: new kA(1, 1)
            },
            clearcoatRoughness: {
                value: 0
            },
            clearcoatRoughnessMap: {
                value: null
            },
            clearcoatRoughnessMapTransform: {
                value: new _Q
            },
            dispersion: {
                value: 0
            },
            iridescence: {
                value: 0
            },
            iridescenceMap: {
                value: null
            },
            iridescenceMapTransform: {
                value: new _Q
            },
            iridescenceIOR: {
                value: 1.3
            },
            iridescenceThicknessMinimum: {
                value: 100
            },
            iridescenceThicknessMaximum: {
                value: 400
            },
            iridescenceThicknessMap: {
                value: null
            },
            iridescenceThicknessMapTransform: {
                value: new _Q
            },
            sheen: {
                value: 0
            },
            sheenColor: {
                value: new pA(0)
            },
            sheenColorMap: {
                value: null
            },
            sheenColorMapTransform: {
                value: new _Q
            },
            sheenRoughness: {
                value: 1
            },
            sheenRoughnessMap: {
                value: null
            },
            sheenRoughnessMapTransform: {
                value: new _Q
            },
            transmission: {
                value: 0
            },
            transmissionMap: {
                value: null
            },
            transmissionMapTransform: {
                value: new _Q
            },
            transmissionSamplerSize: {
                value: new kA
            },
            transmissionSamplerMap: {
                value: null
            },
            thickness: {
                value: 0
            },
            thicknessMap: {
                value: null
            },
            thicknessMapTransform: {
                value: new _Q
            },
            attenuationDistance: {
                value: 0
            },
            attenuationColor: {
                value: new pA(0)
            },
            specularColor: {
                value: new pA(1, 1, 1)
            },
            specularColorMap: {
                value: null
            },
            specularColorMapTransform: {
                value: new _Q
            },
            specularIntensity: {
                value: 1
            },
            specularIntensityMap: {
                value: null
            },
            specularIntensityMapTransform: {
                value: new _Q
            },
            anisotropyVector: {
                value: new kA
            },
            anisotropyMap: {
                value: null
            },
            anisotropyMapTransform: {
                value: new _Q
            }
        } ]),
        vertexShader: TQ.meshphysical_vert,
        fragmentShader: TQ.meshphysical_frag
    };
    G9 = {
        r: 0,
        b: 0,
        g: 0
    }, QK = new M0, HP = new SQ;
    I5 = [ .125, .215, .35, .446, .526, .582 ], mq = new Q8, C5 = new pA, EK = (1 + Math.sqrt(5)) / 2, 
    VJ = 1 / EK, K5 = [ new o(-EK, VJ, 0), new o(EK, VJ, 0), new o(-VJ, 0, EK), new o(VJ, 0, EK), new o(0, EK, -VJ), new o(0, EK, VJ), new o(-1, 1, -1), new o(1, 1, -1), new o(-1, 1, 1), new o(1, 1, 1) ], 
    XP = new o;
    P5 = new A0, Z5 = new cG(1, 1), S5 = new xG, T5 = new KU, j5 = new vG, H5 = [], 
    q5 = [], Y5 = new Float32Array(16), $5 = new Float32Array(9), D5 = new Float32Array(4);
    iq = /(\w+)(\])?(\[|\.)?/g;
    X5 = new _Q;
    H9 = new o;
    zS = /^[ \t]*#include +<([\w\d./]+)>/gm;
    kS = new Map;
    PS = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
    aS = {
        [XG]: FG,
        [NG]: LG,
        [OG]: VG,
        [i1]: MG,
        [FG]: XG,
        [LG]: NG,
        [VG]: OG,
        [MG]: i1
    };
    v5 = class v5 extends WC {
        constructor(A, Q) {
            super();
            let B = this, E = null, I = 1, C = null, K = "local-floor", J = 1, U = null, G = null, H = null, Z = null, q = null, Y = null, W = new h5, $ = Q.getContextAttributes(), D = null, R = null, N = [], X = [], F = new kA, P = null, L = new RB;
            L.viewport = new CB;
            let z = new RB;
            z.viewport = new CB;
            let T = [ L, z ], V = new vq, O = null, x = null;
            this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(IA) {
                let XA = N[IA];
                if (XA === void 0) XA = new JU, N[IA] = XA;
                return XA.getTargetRaySpace();
            }, this.getControllerGrip = function(IA) {
                let XA = N[IA];
                if (XA === void 0) XA = new JU, N[IA] = XA;
                return XA.getGripSpace();
            }, this.getHand = function(IA) {
                let XA = N[IA];
                if (XA === void 0) XA = new JU, N[IA] = XA;
                return XA.getHandSpace();
            };
            function j(IA) {
                let XA = X.indexOf(IA.inputSource);
                if (XA === -1) return;
                let f = N[XA];
                if (f !== void 0) f.update(IA.inputSource, IA.frame, U || C), f.dispatchEvent({
                    type: IA.type,
                    data: IA.inputSource
                });
            }
            function h() {
                E.removeEventListener("select", j), E.removeEventListener("selectstart", j), E.removeEventListener("selectend", j), 
                E.removeEventListener("squeeze", j), E.removeEventListener("squeezestart", j), E.removeEventListener("squeezeend", j), 
                E.removeEventListener("end", h), E.removeEventListener("inputsourceschange", p);
                for (let IA = 0; IA < N.length; IA++) {
                    let XA = X[IA];
                    if (XA === null) continue;
                    X[IA] = null, N[IA].disconnect(XA);
                }
                O = null, x = null, W.reset(), A.setRenderTarget(D), q = null, Z = null, H = null, 
                E = null, R = null, PA.stop(), B.isPresenting = !1, A.setPixelRatio(P), A.setSize(F.width, F.height, !1), 
                B.dispatchEvent({
                    type: "sessionend"
                });
            }
            this.setFramebufferScaleFactor = function(IA) {
                if (I = IA, B.isPresenting === !0) console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
            }, this.setReferenceSpaceType = function(IA) {
                if (K = IA, B.isPresenting === !0) console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
            }, this.getReferenceSpace = function() {
                return U || C;
            }, this.setReferenceSpace = function(IA) {
                U = IA;
            }, this.getBaseLayer = function() {
                return Z !== null ? Z : q;
            }, this.getBinding = function() {
                return H;
            }, this.getFrame = function() {
                return Y;
            }, this.getSession = function() {
                return E;
            }, this.setSession = async function(IA) {
                if (E = IA, E !== null) {
                    if (D = A.getRenderTarget(), E.addEventListener("select", j), E.addEventListener("selectstart", j), 
                    E.addEventListener("selectend", j), E.addEventListener("squeeze", j), E.addEventListener("squeezestart", j), 
                    E.addEventListener("squeezeend", j), E.addEventListener("end", h), E.addEventListener("inputsourceschange", p), 
                    $.xrCompatible !== !0) await Q.makeXRCompatible();
                    if (P = A.getPixelRatio(), A.getSize(F), !(typeof XRWebGLBinding !== "undefined" && "createProjectionLayer" in XRWebGLBinding.prototype)) {
                        let f = {
                            antialias: $.antialias,
                            alpha: !0,
                            depth: $.depth,
                            stencil: $.stencil,
                            framebufferScaleFactor: I
                        };
                        q = new XRWebGLLayer(E, Q, f), E.updateRenderState({
                            baseLayer: q
                        }), A.setPixelRatio(1), A.setSize(q.framebufferWidth, q.framebufferHeight, !1), 
                        R = new XB(q.framebufferWidth, q.framebufferHeight, {
                            format: x0,
                            type: L0,
                            colorSpace: A.outputColorSpace,
                            stencilBuffer: $.stencil,
                            resolveDepthBuffer: q.ignoreDepthValues === !1,
                            resolveStencilBuffer: q.ignoreDepthValues === !1
                        });
                    } else {
                        let f = null, M = null, S = null;
                        if ($.depth) S = $.stencil ? Q.DEPTH24_STENCIL8 : Q.DEPTH_COMPONENT24, f = $.stencil ? r1 : SG, 
                        M = $.stencil ? GJ : UJ;
                        let s = {
                            colorFormat: Q.RGBA8,
                            depthFormat: S,
                            scaleFactor: I
                        };
                        H = new XRWebGLBinding(E, Q), Z = H.createProjectionLayer(s), E.updateRenderState({
                            layers: [ Z ]
                        }), A.setPixelRatio(1), A.setSize(Z.textureWidth, Z.textureHeight, !1), R = new XB(Z.textureWidth, Z.textureHeight, {
                            format: x0,
                            type: L0,
                            depthTexture: new cG(Z.textureWidth, Z.textureHeight, M, void 0, void 0, void 0, void 0, void 0, void 0, f),
                            stencilBuffer: $.stencil,
                            colorSpace: A.outputColorSpace,
                            samples: $.antialias ? 4 : 0,
                            resolveDepthBuffer: Z.ignoreDepthValues === !1,
                            resolveStencilBuffer: Z.ignoreDepthValues === !1
                        });
                    }
                    R.isXRRenderTarget = !0, this.setFoveation(J), U = null, C = await E.requestReferenceSpace(K), 
                    PA.setContext(E), PA.start(), B.isPresenting = !0, B.dispatchEvent({
                        type: "sessionstart"
                    });
                }
            }, this.getEnvironmentBlendMode = function() {
                if (E !== null) return E.environmentBlendMode;
            }, this.getDepthTexture = function() {
                return W.getDepthTexture();
            };
            function p(IA) {
                for (let XA = 0; XA < IA.removed.length; XA++) {
                    let f = IA.removed[XA], M = X.indexOf(f);
                    if (M >= 0) X[M] = null, N[M].disconnect(f);
                }
                for (let XA = 0; XA < IA.added.length; XA++) {
                    let f = IA.added[XA], M = X.indexOf(f);
                    if (M === -1) {
                        for (let s = 0; s < N.length; s++) if (s >= X.length) {
                            X.push(f), M = s;
                            break;
                        } else if (X[s] === null) {
                            X[s] = f, M = s;
                            break;
                        }
                        if (M === -1) break;
                    }
                    let S = N[M];
                    if (S) S.connect(f);
                }
            }
            let i = new o, c = new o;
            function t(IA, XA, f) {
                i.setFromMatrixPosition(XA.matrixWorld), c.setFromMatrixPosition(f.matrixWorld);
                let M = i.distanceTo(c), S = XA.projectionMatrix.elements, s = f.projectionMatrix.elements, QA = S[14] / (S[10] - 1), JA = S[14] / (S[10] + 1), DA = (S[9] + 1) / S[5], xA = (S[9] - 1) / S[5], u = (S[8] - 1) / S[0], vA = (s[8] + 1) / s[0], tA = QA * u, UQ = QA * vA, n = M / (-u + vA), YQ = n * -u;
                if (XA.matrixWorld.decompose(IA.position, IA.quaternion, IA.scale), IA.translateX(YQ), 
                IA.translateZ(n), IA.matrixWorld.compose(IA.position, IA.quaternion, IA.scale), 
                IA.matrixWorldInverse.copy(IA.matrixWorld).invert(), S[10] === -1) IA.projectionMatrix.copy(XA.projectionMatrix), 
                IA.projectionMatrixInverse.copy(XA.projectionMatrixInverse); else {
                    let rA = QA + n, CQ = JA + n, d = tA - YQ, y = UQ + (M - YQ), CA = DA * JA / CQ * rA, zA = xA * JA / CQ * rA;
                    IA.projectionMatrix.makePerspective(d, y, CA, zA, rA, CQ), IA.projectionMatrixInverse.copy(IA.projectionMatrix).invert();
                }
            }
            function a(IA, XA) {
                if (XA === null) IA.matrixWorld.copy(IA.matrix); else IA.matrixWorld.multiplyMatrices(XA.matrixWorld, IA.matrix);
                IA.matrixWorldInverse.copy(IA.matrixWorld).invert();
            }
            this.updateCamera = function(IA) {
                if (E === null) return;
                let {near: XA, far: f} = IA;
                if (W.texture !== null) {
                    if (W.depthNear > 0) XA = W.depthNear;
                    if (W.depthFar > 0) f = W.depthFar;
                }
                if (V.near = z.near = L.near = XA, V.far = z.far = L.far = f, O !== V.near || x !== V.far) E.updateRenderState({
                    depthNear: V.near,
                    depthFar: V.far
                }), O = V.near, x = V.far;
                L.layers.mask = IA.layers.mask | 2, z.layers.mask = IA.layers.mask | 4, V.layers.mask = L.layers.mask | z.layers.mask;
                let M = IA.parent, S = V.cameras;
                a(V, M);
                for (let s = 0; s < S.length; s++) a(S[s], M);
                if (S.length === 2) t(V, L, z); else V.projectionMatrix.copy(L.projectionMatrix);
                KA(IA, V, M);
            };
            function KA(IA, XA, f) {
                if (f === null) IA.matrix.copy(XA.matrixWorld); else IA.matrix.copy(f.matrixWorld), 
                IA.matrix.invert(), IA.matrix.multiply(XA.matrixWorld);
                if (IA.matrix.decompose(IA.position, IA.quaternion, IA.scale), IA.updateMatrixWorld(!0), 
                IA.projectionMatrix.copy(XA.projectionMatrix), IA.projectionMatrixInverse.copy(XA.projectionMatrixInverse), 
                IA.isPerspectiveCamera) IA.fov = l8 * 2 * Math.atan(1 / IA.projectionMatrix.elements[5]), 
                IA.zoom = 1;
            }
            this.getCamera = function() {
                return V;
            }, this.getFoveation = function() {
                if (Z === null && q === null) return;
                return J;
            }, this.setFoveation = function(IA) {
                if (J = IA, Z !== null) Z.fixedFoveation = IA;
                if (q !== null && q.fixedFoveation !== void 0) q.fixedFoveation = IA;
            }, this.hasDepthSensing = function() {
                return W.texture !== null;
            }, this.getDepthSensingMesh = function() {
                return W.getMesh(V);
            };
            let g = null;
            function OA(IA, XA) {
                if (G = XA.getViewerPose(U || C), Y = XA, G !== null) {
                    let f = G.views;
                    if (q !== null) A.setRenderTargetFramebuffer(R, q.framebuffer), A.setRenderTarget(R);
                    let M = !1;
                    if (f.length !== V.cameras.length) V.cameras.length = 0, M = !0;
                    for (let QA = 0; QA < f.length; QA++) {
                        let JA = f[QA], DA = null;
                        if (q !== null) DA = q.getViewport(JA); else {
                            let u = H.getViewSubImage(Z, JA);
                            if (DA = u.viewport, QA === 0) A.setRenderTargetTextures(R, u.colorTexture, Z.ignoreDepthValues ? void 0 : u.depthStencilTexture), 
                            A.setRenderTarget(R);
                        }
                        let xA = T[QA];
                        if (xA === void 0) xA = new RB, xA.layers.enable(QA), xA.viewport = new CB, T[QA] = xA;
                        if (xA.matrix.fromArray(JA.transform.matrix), xA.matrix.decompose(xA.position, xA.quaternion, xA.scale), 
                        xA.projectionMatrix.fromArray(JA.projectionMatrix), xA.projectionMatrixInverse.copy(xA.projectionMatrix).invert(), 
                        xA.viewport.set(DA.x, DA.y, DA.width, DA.height), QA === 0) V.matrix.copy(xA.matrix), 
                        V.matrix.decompose(V.position, V.quaternion, V.scale);
                        if (M === !0) V.cameras.push(xA);
                    }
                    let S = E.enabledFeatures;
                    if (S && S.includes("depth-sensing") && E.depthUsage == "gpu-optimized" && H) {
                        let QA = H.getDepthInformation(f[0]);
                        if (QA && QA.isValid && QA.texture) W.init(A, QA, E.renderState);
                    }
                }
                for (let f = 0; f < N.length; f++) {
                    let M = X[f], S = N[f];
                    if (M !== null && S !== void 0) S.update(M, XA, U || C);
                }
                if (g) g(IA, XA);
                if (XA.detectedPlanes) B.dispatchEvent({
                    type: "planesdetected",
                    data: XA
                });
                Y = null;
            }
            let PA = new w5;
            PA.setAnimationLoop(OA), this.setAnimationLoop = function(IA) {
                g = IA;
            }, this.dispose = function() {};
        }
    };
    BK = new M0, BT = new SQ;
});

/* reference-core:$9:start */class $9{constructor(){bQ.enabled=!0,this.gl=new RQ,this.instance=new tq({powerPreference:"high-performance",alpha:!0,precision:"lowp"}),this.instance.autoClear=!1,this.instance.setPixelRatio(this.gl.sizes.pixelRatio),this.instance.setSize(this.gl.sizes.width,this.gl.sizes.height)}add(){let A=document.querySelector(".gl-wrap");if(A)A.appendChild(this.instance.domElement).classList.add("gl")}update(){for(let A in this.gl.world.scenes)this.gl.world.scenes[A].renderPipeline(),this.instance.clear();this.instance.setRenderTarget(null),this.instance.render(this.gl.scene,this.gl.camera.instance)}resize(){this.instance.setPixelRatio(this.gl.sizes.pixelRatio),this.instance.setSize(this.gl.sizes.width,this.gl.sizes.height)}}/* reference-core:$9:end */

var AI = `attribute vec3 position;\nuniform vec2 px;\nuniform vec2 boundarySpace;\nvarying vec2 uv;\n\nprecision highp float;\n\nvoid main(){\n    vec3 pos = position;\n    vec2 scale = 1.0 - boundarySpace * 2.0;\n    pos.xy = pos.xy * scale;\n    uv = vec2(0.5)+(pos.xy)*0.5;\n    gl_Position = vec4(pos, 1.0);\n}\n`;

var KK = () => {};

var tN = `precision highp float;\nuniform sampler2D velocity;\nvarying vec2 uv;\n\nvoid main(){\n    vec2 vel = texture2D(velocity, uv).xy;\n    float len = length(vel);\n    vel = vel * 0.5 + 0.5;\n    \n    vec3 color = vec3(vel.x, vel.y, 1.0);\n    color = mix(vec3(1.0), color, len);\n\n    gl_FragColor = vec4(color,  1.0);\n}\n`;

var rN = () => {};

var AO = `attribute vec3 position;\nvarying vec2 uv;\nuniform vec2 px;\n\n\nprecision highp float;\n\nvoid main(){\n    vec3 pos = position;\n    uv = 0.5 + pos.xy * 0.5;\n    vec2 n = sign(pos.xy);\n    pos.xy = abs(pos.xy) - px * 1.0;\n    pos.xy *= n;\n    gl_Position = vec4(pos, 1.0);\n}`;

var eN = () => {};

var qY = `precision highp float;\nuniform sampler2D velocity;\nuniform float dt;\nuniform float dissipation;\nuniform bool isBFECC;\n\nuniform vec2 fboSize;\nuniform vec2 px;\nvarying vec2 uv;\n\nvoid main(){\n    vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;\n\n    if(isBFECC == false){\n        vec2 vel = texture2D(velocity, uv).xy;\n        vec2 uv2 = uv - vel * dt * ratio;\n        vec2 newVel = texture2D(velocity, uv2).xy;\n        gl_FragColor = vec4(newVel, 0.0, 0.0);\n    } else {\n        vec2 spot_new = uv;\n        vec2 vel_old = texture2D(velocity, uv).xy;\n        \n        vec2 spot_old = spot_new - vel_old * dt * ratio;\n        vec2 vel_new1 = texture2D(velocity, spot_old).xy;\n\n        \n        vec2 spot_new2 = spot_old + vel_new1 * dt * ratio;\n        \n        vec2 error = spot_new2 - spot_new;\n\n        vec2 spot_new3 = spot_new - error / 2.0;\n        vec2 vel_2 = texture2D(velocity, spot_new3).xy;\n\n        \n        vec2 spot_old2 = spot_new3 - vel_2 * dt * ratio;\n        \n        vec2 newVel2 = texture2D(velocity, spot_old2).xy * dissipation; \n        gl_FragColor = vec4(newVel2, 0.0, 0.0);\n    }\n}\n`;

var QO = () => {};

/* reference-core:zE:start */class zE{constructor(A){this.gl=new RQ,this.props=A,this.uniforms=this.props.material?.uniforms}init(){if(this.scene=new rB,this.camera=new jI,this.uniforms)this.material=new _I(this.props.material),this.geometry=new QB(2,2),this.plane=new OQ(this.geometry,this.material),this.scene.add(this.plane)}update(){this.gl.renderer.instance.setRenderTarget(this.props.output),this.gl.renderer.instance.render(this.scene,this.camera),this.gl.renderer.instance.setRenderTarget(null)}}/* reference-core:zE:end */

var JK = VA(() => {
    VQ();
    _B();
});

var b9;

var BO = VA(() => {
    KK();
    eN();
    QO();
    JK();
    VQ();
    b9 = /* reference-core:b9:start */class b9 extends zE{constructor(A){super({material:{vertexShader:AI,fragmentShader:qY,uniforms:{boundarySpace:{value:A.cellScale},px:{value:A.cellScale},fboSize:{value:A.fboSize},velocity:{value:A.src.texture},dt:{value:A.dt},isBFECC:{value:!0},dissipation:{value:A.dissipation}}},output:A.dst});this.init()}init(){super.init(),this.createBoundary()}createBoundary(){let A=new sB,Q=new Float32Array([-1,-1,0,-1,1,0,-1,1,0,1,1,0,1,1,0,1,-1,0,1,-1,0,-1,-1,0]);A.setAttribute("position",new hQ(Q,3));let B=new _I({vertexShader:AO,fragmentShader:qY,uniforms:this.uniforms});this.line=new NJ(A,B),this.scene.add(this.line)}update({dt:A,isBounce:Q,BFECC:B}){this.uniforms.dt.value=A,this.line.visible=Q,this.uniforms.isBFECC.value=B,super.update()}}/* reference-core:b9:end */;
});

var IO = `precision highp float;\n\nattribute vec3 position;\nattribute vec2 uv;\nuniform vec2 center;\nuniform vec2 scale;\nuniform vec2 px;\nvarying vec2 vUv;\n\nvoid main(){\n    vec2 pos = position.xy * scale * 2.0 * px + center;\n    vUv = uv;\n    gl_Position = vec4(pos, 0.0, 1.0);\n}\n`;

var EO = () => {};

var KO = `precision highp float;\n\nuniform vec2 force;\nuniform vec2 center;\nuniform vec2 scale;\nuniform vec2 px;\nvarying vec2 vUv;\n\nvoid main(){\n    vec2 circle = (vUv - 0.5) * 2.0;\n    float d = 1.0-min(length(circle), 1.0);\n    d *= d;\n    gl_FragColor = vec4(force * d, 0, 1);\n}\n`;

var CO = () => {};

/* reference-core:wJ:start */class wJ{constructor(){this.gl=new RQ,this.mouseMoved=!1,this.coords=new kA,this.coords_old=new kA,this.diff=new kA,this.timer=null,this.count=0}init(){document.body.addEventListener("mousemove",this.onDocumentMouseMove.bind(this),!1),document.body.addEventListener("touchstart",this.onDocumentTouchStart.bind(this),!1),document.body.addEventListener("touchmove",this.onDocumentTouchMove.bind(this),!1)}setCoords(A,Q){if(this.timer)clearTimeout(this.timer);this.coords.set(A,Q),this.mouseMoved=!0,this.timer=setTimeout(()=>{this.mouseMoved=!1},100)}onDocumentMouseMove(A){this.setCoords(this.gl.mouse.normalized.current.x,this.gl.mouse.normalized.current.y)}onDocumentTouchStart(A){if(A.touches.length===1)this.setCoords(this.gl.mouse.normalized.current.x,this.gl.mouse.normalized.current.y)}onDocumentTouchMove(A){if(A.touches.length===1)this.setCoords(this.gl.mouse.normalized.current.x,this.gl.mouse.normalized.current.y)}update(){if(this.gl.world.idleState.isMoving){if(this.diff.subVectors(this.coords,this.coords_old),this.coords_old.copy(this.coords),this.coords_old.x===0&&this.coords_old.y===0)this.diff.set(0,0)}else this.coords.copy(this.gl.world.idleState.idleCursor),this.diff.subVectors(this.coords,this.coords_old),this.coords_old.copy(this.coords)}}/* reference-core:wJ:end */

var YY = VA(() => {
    VQ();
    _B();
});

var h9;

var JO = VA(() => {
    EO();
    CO();
    JK();
    YY();
    VQ();
    h9 = /* reference-core:h9:start */class h9 extends zE{constructor(A){super({output:A.dst});this.mouse=new wJ,this.mouse.init(),this.init(A)}init(A){super.init();let Q=new QB(1,1);this.mouseMaterial=new _I({vertexShader:IO,fragmentShader:KO,blending:YC,uniforms:{px:{value:A.cellScale},force:{value:new kA(0,0)},center:{value:new kA(0,0)},scale:{value:new kA(A.cursor_size,A.cursor_size)}}}),this.mouseMesh=new OQ(Q,this.mouseMaterial),this.scene.add(this.mouseMesh)}update(A){this.mouse.update();let Q=this.mouse.diff.x/2*A.mouse_force,B=this.mouse.diff.y/2*A.mouse_force,E=A.cursor_size*A.cellScale.x,I=A.cursor_size*A.cellScale.y,C=Math.min(Math.max(this.mouse.coords.x,-1+E+A.cellScale.x*2),1-E-A.cellScale.x*2),K=Math.min(Math.max(this.mouse.coords.y,-1+I+A.cellScale.y*2),1-I-A.cellScale.y*2),J=this.mouseMesh.material.uniforms;J.force.value.set(Q,B),J.center.value.set(C,K),J.scale.value.set(A.cursor_size,A.cursor_size),super.update()}}/* reference-core:h9:end */;
});

var GO = `precision highp float;\nuniform sampler2D velocity;\nuniform sampler2D velocity_new;\nuniform float v;\nuniform vec2 px;\nuniform float dt;\n\nvarying vec2 uv;\n\nvoid main(){\n    \n    vec2 old = texture2D(velocity, uv).xy;\n    vec2 new0 = texture2D(velocity_new, uv + vec2(px.x * 2.0, 0)).xy;\n    vec2 new1 = texture2D(velocity_new, uv - vec2(px.x * 2.0, 0)).xy;\n    vec2 new2 = texture2D(velocity_new, uv + vec2(0, px.y * 2.0)).xy;\n    vec2 new3 = texture2D(velocity_new, uv - vec2(0, px.y * 2.0)).xy;\n\n    vec2 new = 4.0 * old + v * dt * (new0 + new1 + new2 + new3);\n    new /= 4.0 * (1.0 + v * dt);\n    \n    gl_FragColor = vec4(new, 0.0, 0.0);\n}\n`;

var UO = () => {};

var v9;

var ZO = VA(() => {
    KK();
    UO();
    JK();
    VQ();
    v9 = /* reference-core:v9:start */class v9 extends zE{constructor(A){super({material:{vertexShader:AI,fragmentShader:GO,uniforms:{boundarySpace:{value:A.boundarySpace},velocity:{value:A.src.texture},velocity_new:{value:A.dst_.texture},v:{value:A.viscous},px:{value:A.cellScale},dt:{value:A.dt}}},output:A.dst,output0:A.dst_,output1:A.dst});this.init()}update({viscous:A,iterations:Q,dt:B}){let E,I;this.uniforms.v.value=A;for(var C=0;C<Q;C++){if(C%2==0)E=this.props.output0,I=this.props.output1;else E=this.props.output1,I=this.props.output0;this.uniforms.velocity_new.value=E.texture,this.props.output=I,this.uniforms.dt.value=B,super.update()}return I}}/* reference-core:v9:end */;
});

var qO = `precision highp float;\nuniform sampler2D velocity;\nuniform float dt;\nuniform vec2 px;\nvarying vec2 uv;\n\nvoid main(){\n    float x0 = texture2D(velocity, uv-vec2(px.x, 0)).x;\n    float x1 = texture2D(velocity, uv+vec2(px.x, 0)).x;\n    float y0 = texture2D(velocity, uv-vec2(0, px.y)).y;\n    float y1 = texture2D(velocity, uv+vec2(0, px.y)).y;\n    float divergence = (x1-x0 + y1-y0) / 2.0;\n\n    gl_FragColor = vec4(divergence / dt);\n}\n`;

var HO = () => {};

var g9;

var YO = VA(() => {
    KK();
    HO();
    JK();
    g9 = /* reference-core:g9:start */class g9 extends zE{constructor(A){super({material:{vertexShader:AI,fragmentShader:qO,uniforms:{boundarySpace:{value:A.boundarySpace},velocity:{value:A.src.texture},px:{value:A.cellScale},dt:{value:A.dt}}},output:A.dst});this.init()}update({vel:A}){this.uniforms.velocity.value=A.texture,super.update()}}/* reference-core:g9:end */;
});

var DO = `precision highp float;\nuniform sampler2D pressure;\nuniform sampler2D divergence;\nuniform float straightness;\nuniform vec2 px;\nvarying vec2 uv;\n\nvoid main(){    \n    \n    float p0 = texture2D(pressure, uv+vec2(px.x * 2.0,  0)).r;\n    float p1 = texture2D(pressure, uv-vec2(px.x * 2.0, 0)).r;\n    float p2 = texture2D(pressure, uv+vec2(0, px.y * 2.0 )).r;\n    float p3 = texture2D(pressure, uv-vec2(0, px.y * 2.0 )).r;\n    float div = texture2D(divergence, uv).r;\n    \n    float newP = (p0 + p1 + p2 + p3) / (4.0 + straightness) - div;\n    gl_FragColor = vec4(newP);\n}\n`;

var $O = () => {};

var u9;

var WO = VA(() => {
    KK();
    $O();
    JK();
    u9 = /* reference-core:u9:start */class u9 extends zE{constructor(A){super({material:{vertexShader:AI,fragmentShader:DO,uniforms:{boundarySpace:{value:A.boundarySpace},pressure:{value:A.dst_.texture},divergence:{value:A.src.texture},px:{value:A.cellScale},straightness:{value:A.straightness}}},output:A.dst,output0:A.dst_,output1:A.dst});this.init()}update({iterations:A}){let Q,B;for(var E=0;E<A;E++){if(E%2==0)Q=this.props.output0,B=this.props.output1;else Q=this.props.output1,B=this.props.output0;this.uniforms.pressure.value=Q.texture,this.props.output=B,super.update()}return B}}/* reference-core:u9:end */;
});

var XO = `precision highp float;\nuniform sampler2D pressure;\nuniform sampler2D velocity;\nuniform vec2 px;\nuniform float dt;\nvarying vec2 uv;\n\nvoid main(){\n    float step = 1.0;\n\n    float p0 = texture2D(pressure, uv+vec2(px.x * step, 0)).r;\n    float p1 = texture2D(pressure, uv-vec2(px.x * step, 0)).r;\n    float p2 = texture2D(pressure, uv+vec2(0, px.y * step)).r;\n    float p3 = texture2D(pressure, uv-vec2(0, px.y * step)).r;\n\n    vec2 v = texture2D(velocity, uv).xy;\n    vec2 gradP = vec2(p0 - p1, p2 - p3) * 0.5;\n    v = v - gradP * dt;\n    gl_FragColor = vec4(v, 0.0, 1.0);\n}\n`;

var RO = () => {};

var d9;

var FO = VA(() => {
    KK();
    RO();
    JK();
    d9 = /* reference-core:d9:start */class d9 extends zE{constructor(A){super({material:{vertexShader:AI,fragmentShader:XO,uniforms:{boundarySpace:{value:A.boundarySpace},pressure:{value:A.src_p.texture},velocity:{value:A.src_v.texture},px:{value:A.cellScale},dt:{value:A.dt}}},output:A.dst});this.init()}update({vel:A,pressure:Q}){this.uniforms.velocity.value=A.texture,this.uniforms.pressure.value=Q.texture,super.update()}}/* reference-core:d9:end */;
});

/* reference-core:p9:start */class p9{constructor(A){this.gl=new RQ,this.props=A,this.fbos={vel_0:null,vel_1:null,vel_viscous0:null,vel_viscous1:null,div:null,pressure_0:null,pressure_1:null},this.options={iterations_poisson:4,iterations_viscous:4,dissipation:0.96,mouse_force:50,resolution:0.1,cursor_size:18,straightness:1,viscous:30,isBounce:!1,dt:0.014,isViscous:!1,BFECC:!0},this.fboSize=new kA,this.cellScale=new kA,this.boundarySpace=new kA,this.init()}init(){this.calcSize(),this.createAllFBO(),this.createShaderPass()}createAllFBO(){let A=/(iPad|iPhone|iPod)/g.test(navigator.userAgent)?vB:J0;for(let Q in this.fbos)this.fbos[Q]=new XB(this.fboSize.x,this.fboSize.y,{type:A})}createShaderPass(){this.advection=new b9({cellScale:this.cellScale,fboSize:this.fboSize,dt:this.options.dt,src:this.fbos.vel_0,dst:this.fbos.vel_1,dissipation:this.options.dissipation}),this.externalForce=new h9({cellScale:this.cellScale,cursor_size:this.options.cursor_size,dst:this.fbos.vel_1}),this.viscous=new v9({cellScale:this.cellScale,boundarySpace:this.boundarySpace,viscous:this.options.viscous,src:this.fbos.vel_1,dst:this.fbos.vel_viscous1,dst_:this.fbos.vel_viscous0,dt:this.options.dt}),this.divergence=new g9({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src:this.fbos.vel_viscous0,dst:this.fbos.div,dt:this.options.dt}),this.poisson=new u9({cellScale:this.cellScale,boundarySpace:this.boundarySpace,straightness:this.options.straightness,src:this.fbos.div,dst:this.fbos.pressure_1,dst_:this.fbos.pressure_0}),this.pressure=new d9({cellScale:this.cellScale,boundarySpace:this.boundarySpace,src_p:this.fbos.pressure_0,src_v:this.fbos.vel_viscous0,dst:this.fbos.vel_0,dt:this.options.dt})}calcSize(){let A=Math.round(this.options.resolution*this.gl.sizes.width),Q=Math.round(this.options.resolution*this.gl.sizes.height),B=1/A,E=1/Q;B*=A/(1100*this.options.resolution),E*=A/(1100*this.options.resolution),this.cellScale.set(B,E),this.fboSize.set(A,Q)}resize(){this.calcSize();for(let A in this.fbos)this.fbos[A].setSize(this.fboSize.x,this.fboSize.y)}update(){if(this.options.isBounce)this.boundarySpace.set(0,0);else this.boundarySpace.copy(this.cellScale);this.advection.update(this.options),this.externalForce.update({cursor_size:this.options.cursor_size,mouse_force:this.options.mouse_force,cellScale:this.cellScale});let A=this.fbos.vel_1;if(this.options.isViscous)A=this.viscous.update({viscous:this.options.viscous,iterations:this.options.iterations_viscous,dt:this.options.dt});this.divergence.update({vel:A});let Q=this.poisson.update({iterations:this.options.iterations_poisson});this.pressure.update({vel:A,pressure:Q})}}/* reference-core:p9:end */

var NO = VA(() => {
    VQ();
    BO();
    JO();
    ZO();
    YO();
    WO();
    FO();
    _B();
});

/* reference-core:m9:start */class m9{constructor(){this.gl=new RQ,this.simulation=new p9,this.mouse=new wJ,this.mouse.init(),this.scene=new rB,this.camera=new jI,this.output=new OQ(new QB(2,2),new _I({vertexShader:AI,fragmentShader:tN,uniforms:{velocity:{value:this.simulation.fbos.vel_0.texture},boundarySpace:{value:new kA}}})),this.scene.add(this.output),this.sourceTarget=new n8(this.gl.sizes.width,this.gl.sizes.height,{samples:2}),this.clock=new E8,this.delta=0,this.interval=0.016666666666666666}resize(){this.simulation.resize()}update(){if(this.delta+=this.clock.getDelta(),this.delta>this.interval)this.mouse.update(),this.simulation.update(),this.gl.renderer.instance.setRenderTarget(this.sourceTarget),this.gl.renderer.instance.render(this.scene,this.camera),this.delta=this.delta%this.interval}}/* reference-core:m9:end */

var OO = VA(() => {
    VQ();
    _B();
    KK();
    rN();
    NO();
    YY();
});

/* reference-core:c9:start */class c9{constructor(){this.gl=new RQ,this.isMoving=!0,this.isMovingPrevious=!0,this.idleInterval=null,this.moveTimeout=null,this.elapsed=0,this.progress=new kA,this.idleCursor=new kA,this.initial=setTimeout(()=>{this.isMoving=!1},2500),document.addEventListener("mousemove",this.move.bind(this)),document.addEventListener("touchmove",this.move.bind(this)),this.setTimeline()}setTimeline(){this.timeline=m.timeline({paused:!0,repeat:-1,repeatDelay:3}),this.timeline.fromTo(this.progress,{y:0},{y:1,duration:2.5,ease:"none"},0),this.timeline.fromTo(this.progress,{x:0},{x:1,duration:2.5,ease:"power1.inOut"},0),this.timeline.fromTo(this.progress,{y:1},{y:0,duration:2.5,ease:"none"},4),this.timeline.fromTo(this.progress,{x:1},{x:0,duration:2.5,ease:"power1.inOut"},4)}move(){this.isMoving=!0,clearTimeout(this.initial),clearInterval(this.idleInterval),clearTimeout(this.moveTimeout),this.moveTimeout=setTimeout(()=>{this.isMoving=!1},2000)}update(){if(!this.isMoving)this.idleCursor.x=-Math.cos(this.progress.x*Math.PI*4)*0.75,this.idleCursor.y=Math.cos(this.progress.y*Math.PI)*0.5;if(this.isMoving!=this.isMovingPrevious)if(!this.isMoving)this.timeline.seek(0),this.timeline.play();else this.timeline.pause();this.isMovingPrevious=this.isMoving}}/* reference-core:c9:end */

var MO = VA(() => {
    LB();
    VQ();
    _B();
});

/* reference-core:e9:start */class e9{constructor(A){this.gl=new RQ,this.dom=A,this.isMouseHolding=!1,this.isMouseMoved=!1,this.default=new kA,this.normalized={current:new kA,previous:new kA},this.direction=new kA,this.pace={default:0,separated:new kA},this.drag={start:new kA,distance:0,side:"left",pace:{default:0,separated:new kA}},this.dom.addEventListener("mousemove",this.mousemove.bind(this)),this.dom.addEventListener("touchmove",this.touchmove.bind(this)),this.dom.addEventListener("mousedown",this.down.bind(this)),this.dom.addEventListener("touchstart",this.down.bind(this)),this.dom.addEventListener("mouseup",this.up.bind(this)),this.dom.addEventListener("touchend",this.up.bind(this))}mousemove(A){if(this.isMouseMoved=!0,this.default.x=A.clientX,this.default.y=A.clientY,this.normalized.current.x=A.clientX/this.gl.sizes.width*2-1,this.normalized.current.y=-(A.clientY/this.gl.sizes.height)*2+1,this.isMouseHolding)if(this.drag.distance=this.drag.start.distanceTo(this.default),this.drag.start.x<this.default.x)this.drag.side="right";else this.drag.side="left"}touchmove(A){if(A.touches)this.isMouseMoved=!0,this.normalized.current.x=A.touches[0].pageX/this.gl.sizes.width*2-1,this.normalized.current.y=-(A.touches[0].pageY/this.gl.sizes.height)*2+1}down(A){if(this.isMouseHolding=!0,this.drag.start.copy(this.default),A.touches)this.normalized.current.x=A.touches[0].pageX/this.gl.sizes.width*2-1,this.normalized.current.y=-(A.touches[0].pageY/this.gl.sizes.height)*2+1}up(A){this.isMouseHolding=!1}update(){if(this.pace.default=this.normalized.current.distanceTo(this.normalized.previous),this.pace.separated.x=this.normalized.current.x-this.normalized.previous.x,this.pace.separated.y=this.normalized.current.y-this.normalized.previous.y,this.direction.subVectors(this.normalized.current,this.normalized.previous).normalize(),this.isMouseHolding)this.drag.pace.default=this.normalized.current.distanceTo(this.normalized.previous),this.drag.pace.separated.x=this.normalized.current.x-this.normalized.previous.x,this.drag.pace.separated.y=this.normalized.current.y-this.normalized.previous.y;else this.drag.pace.default=0,this.drag.pace.separated.x=0,this.drag.pace.separated.y=0;this.normalized.previous.copy(this.normalized.current)}createEasedMovement(A){let Q=new kA;return{value:Q,update:(E)=>{Q.x=jB.damp(Q.x,this.default.x,A,E),Q.y=jB.damp(Q.y,this.default.y,A,E)}}}createEasedNormalized(A){let Q=new kA;return{value:Q,update:(E)=>{Q.x=jB.damp(Q.x,this.normalized.current.x,A,E),Q.y=jB.damp(Q.y,this.normalized.current.y,A,E)}}}createEasedDirection(A){let Q=new kA;return{value:Q,update:(E)=>{Q.x=jB.damp(Q.x,this.direction.x,A,E),Q.y=jB.damp(Q.y,this.direction.y,A,E)}}}createEasedPace(A){let Q={default:0,separated:new kA};return{value:Q,update:(E)=>{Q.default=jB.damp(Q.default,this.pace.default,A,E),Q.separated.x=jB.damp(Q.separated.x,this.pace.separated.x,A,E),Q.separated.y=jB.damp(Q.separated.y,this.pace.separated.y,A,E)}}}createEasedDrag(A){let Q={distance:0,pace:{default:0,separated:new kA}};return{value:Q,update:(E)=>{Q.distance=jB.damp(Q.distance,this.drag.distance,A,E),Q.pace.default=jB.damp(Q.pace.default,this.drag.pace.default,A,E),Q.pace.separated.x=jB.damp(Q.pace.separated.x,this.drag.pace.separated.x,A,E),Q.pace.separated.y=jB.damp(Q.pace.separated.y,this.drag.pace.separated.y,A,E)}}}}/* reference-core:e9:end */

class RQ {
    constructor() {
        return G$;
    }
}

var G$ = null;

var _B = () => {};

var nL = {};

QD(nL, {
    taxi: () => y_
});

var y_;

var BV = {};

QD(BV, {
    default: () => p_
});

var p_;

window.HeroInkReferenceRuntime = Object.freeze({
    create(width, height, fragment) {
        OO();
        MO();
        const host = G$ = {
            sizes: {
                width: width,
                height: height,
                pixelRatio: width > 768 ? Math.min(window.devicePixelRatio, 1.25) : Math.min(window.devicePixelRatio, 2)
            },
            world: {}
        };
        host.renderer = new $9;
        host.mouse = new e9(document);
        const idle = host.world.idleState = new c9;
        const cursor = new m9;
        const scene = new rB;
        const camera = new jI;
        const material = new _I({
            vertexShader: AI,
            fragmentShader: fragment,
            uniforms: {
                boundarySpace: {
                    value: new kA
                },
                tCursorEffect: {
                    value: cursor.sourceTarget.texture
                }
            }
        });
        scene.add(new OQ(new QB(2, 2), material));
        return {
            host: host,
            idle: idle,
            cursor: cursor,
            scene: scene,
            camera: camera,
            material: material,
            core: {
                zE: zE,
                b9: b9,
                wJ: wJ,
                h9: h9,
                v9: v9,
                g9: g9,
                u9: u9,
                d9: d9,
                p9: p9,
                m9: m9,
                c9: c9,
                e9: e9,
                $9: $9
            },
            shaders: {
                vertex: AI,
                boundaryVertex: AO,
                forceVertex: IO,
                advection: qY,
                force: KO,
                viscosity: GO,
                divergence: qO,
                poisson: DO,
                pressure: XO,
                output: tN
            }
        };
    }
});
})();
