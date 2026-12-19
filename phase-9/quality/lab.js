// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, s = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), c = (e, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n & 1 || t(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, l = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, u = (n, r, o) => (o = n == null ? {} : e(i(n)), l(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n));
Object.freeze({ status: "aborted" });
/* @__NO_SIDE_EFFECTS__ */
function d(e, t, n) {
	function r(n, r) {
		var i;
		Object.defineProperty(n, "_zod", {
			value: n._zod ?? {},
			enumerable: !1
		}), (i = n._zod).traits ?? (i.traits = /* @__PURE__ */ new Set()), n._zod.traits.add(e), t(n, r);
		for (let e in o.prototype) e in n || Object.defineProperty(n, e, { value: o.prototype[e].bind(n) });
		n._zod.constr = o, n._zod.def = r;
	}
	let i = n?.Parent ?? Object;
	class a extends i {}
	Object.defineProperty(a, "name", { value: e });
	function o(e) {
		var t;
		let i = n?.Parent ? new a() : this;
		r(i, e), (t = i._zod).deferred ?? (t.deferred = []);
		for (let e of i._zod.deferred) e();
		return i;
	}
	return Object.defineProperty(o, "init", { value: r }), Object.defineProperty(o, Symbol.hasInstance, { value: (t) => n?.Parent && t instanceof n.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(o, "name", { value: e }), o;
}
var f = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, p = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
}, m = {};
function h(e) {
	return e && Object.assign(m, e), m;
}
// node_modules/zod/v4/core/util.js
function g(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function _(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
function v(e) {
	return { get value() {
		{
			let t = e();
			return Object.defineProperty(this, "value", { value: t }), t;
		}
	} };
}
function y(e) {
	return e == null;
}
function b(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function x(e, t) {
	let n = (e.toString().split(".")[1] || "").length, r = t.toString(), i = (r.split(".")[1] || "").length;
	if (i === 0 && /\d?e-\d?/.test(r)) {
		let e = r.match(/\d?e-(\d?)/);
		e?.[1] && (i = Number.parseInt(e[1]));
	}
	let a = n > i ? n : i;
	return Number.parseInt(e.toFixed(a).replace(".", "")) % Number.parseInt(t.toFixed(a).replace(".", "")) / 10 ** a;
}
var S = Symbol("evaluating");
function C(e, t, n) {
	let r;
	Object.defineProperty(e, t, {
		get() {
			if (r !== S) return r === void 0 && (r = S, r = n()), r;
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function ee(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function te(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function ne(e) {
	return JSON.stringify(e);
}
var re = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function w(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var T = v(() => {
	if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function E(e) {
	if (w(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0) return !0;
	let n = t.prototype;
	return w(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function D(e) {
	return E(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
var O = /* @__PURE__ */ new Set([
	"string",
	"number",
	"symbol"
]);
function ie(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function ae(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function k(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function oe(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
var se = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function ce(e, t) {
	let n = e._zod.def;
	return ae(e, te(e._zod.def, {
		get shape() {
			let e = {};
			for (let r in t) {
				if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
				t[r] && (e[r] = n.shape[r]);
			}
			return ee(this, "shape", e), e;
		},
		checks: []
	}));
}
function le(e, t) {
	let n = e._zod.def;
	return ae(e, te(e._zod.def, {
		get shape() {
			let r = { ...e._zod.def.shape };
			for (let e in t) {
				if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
				t[e] && delete r[e];
			}
			return ee(this, "shape", r), r;
		},
		checks: []
	}));
}
function ue(e, t) {
	if (!E(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) throw Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.");
	return ae(e, te(e._zod.def, {
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t
			};
			return ee(this, "shape", n), n;
		},
		checks: []
	}));
}
function de(e, t) {
	if (!E(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return ae(e, {
		...e._zod.def,
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t
			};
			return ee(this, "shape", n), n;
		},
		checks: e._zod.def.checks
	});
}
function fe(e, t) {
	return ae(e, te(e._zod.def, {
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t._zod.def.shape
			};
			return ee(this, "shape", n), n;
		},
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: []
	}));
}
function pe(e, t, n) {
	return ae(t, te(t._zod.def, {
		get shape() {
			let r = t._zod.def.shape, i = { ...r };
			if (n) for (let t in n) {
				if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
				n[t] && (i[t] = e ? new e({
					type: "optional",
					innerType: r[t]
				}) : r[t]);
			}
			else for (let t in r) i[t] = e ? new e({
				type: "optional",
				innerType: r[t]
			}) : r[t];
			return ee(this, "shape", i), i;
		},
		checks: []
	}));
}
function A(e, t, n) {
	return ae(t, te(t._zod.def, {
		get shape() {
			let r = t._zod.def.shape, i = { ...r };
			if (n) for (let t in n) {
				if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
				n[t] && (i[t] = new e({
					type: "nonoptional",
					innerType: r[t]
				}));
			}
			else for (let t in r) i[t] = new e({
				type: "nonoptional",
				innerType: r[t]
			});
			return ee(this, "shape", i), i;
		},
		checks: []
	}));
}
function me(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function he(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function ge(e) {
	return typeof e == "string" ? e : e?.message;
}
function _e(e, t, n) {
	let r = {
		...e,
		path: e.path ?? []
	};
	return e.message || (r.message = ge(e.inst?._zod.def?.error?.(e)) ?? ge(t?.error?.(e)) ?? ge(n.customError?.(e)) ?? ge(n.localeError?.(e)) ?? "Invalid input"), delete r.inst, delete r.continue, t?.reportInput || delete r.input, r;
}
function ve(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ye(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
// node_modules/zod/v4/core/errors.js
var be = (e, t) => {
	e.name = "$ZodError", Object.defineProperty(e, "_zod", {
		value: e._zod,
		enumerable: !1
	}), Object.defineProperty(e, "issues", {
		value: t,
		enumerable: !1
	}), e.message = JSON.stringify(t, _, 2), Object.defineProperty(e, "toString", {
		value: () => e.message,
		enumerable: !1
	});
}, xe = /* @__PURE__ */ d("$ZodError", be), Se = /* @__PURE__ */ d("$ZodError", be, { Parent: Error });
function Ce(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function we(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e) => {
		for (let i of e.issues) if (i.code === "invalid_union" && i.errors.length) i.errors.map((e) => r({ issues: e }));
		else if (i.code === "invalid_key") r({ issues: i.issues });
		else if (i.code === "invalid_element") r({ issues: i.issues });
		else if (i.path.length === 0) n._errors.push(t(i));
		else {
			let e = n, r = 0;
			for (; r < i.path.length;) {
				let n = i.path[r];
				r === i.path.length - 1 ? (e[n] = e[n] || { _errors: [] }, e[n]._errors.push(t(i))) : e[n] = e[n] || { _errors: [] }, e = e[n], r++;
			}
		}
	};
	return r(e), n;
}
// node_modules/zod/v4/core/parse.js
var Te = (e) => (t, n, r, i) => {
	let a = r ? Object.assign(r, { async: !1 }) : { async: !1 }, o = t._zod.run({
		value: n,
		issues: []
	}, a);
	if (o instanceof Promise) throw new f();
	if (o.issues.length) {
		let t = new ((i?.Err) ?? e)(o.issues.map((e) => _e(e, a, h())));
		throw re(t, i?.callee), t;
	}
	return o.value;
}, Ee = (e) => async (t, n, r, i) => {
	let a = r ? Object.assign(r, { async: !0 }) : { async: !0 }, o = t._zod.run({
		value: n,
		issues: []
	}, a);
	if (o instanceof Promise && (o = await o), o.issues.length) {
		let t = new ((i?.Err) ?? e)(o.issues.map((e) => _e(e, a, h())));
		throw re(t, i?.callee), t;
	}
	return o.value;
}, De = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new f();
	return a.issues.length ? {
		success: !1,
		error: new (e ?? xe)(a.issues.map((e) => _e(e, i, h())))
	} : {
		success: !0,
		data: a.value
	};
}, Oe = /* @__PURE__*/ De(Se), ke = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { async: !0 }) : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? {
		success: !1,
		error: new e(a.issues.map((e) => _e(e, i, h())))
	} : {
		success: !0,
		data: a.value
	};
}, Ae = /* @__PURE__*/ ke(Se), je = (e) => (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return Te(e)(t, n, i);
}, Me = (e) => (t, n, r) => Te(e)(t, n, r), Ne = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return Ee(e)(t, n, i);
}, Pe = (e) => async (t, n, r) => Ee(e)(t, n, r), Fe = (e) => (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return De(e)(t, n, i);
}, Ie = (e) => (t, n, r) => De(e)(t, n, r), Le = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return ke(e)(t, n, i);
}, Re = (e) => async (t, n, r) => ke(e)(t, n, r), ze = /^[cC][^\s-]{8,}$/, Be = /^[0-9a-z]+$/, Ve = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, He = /^[0-9a-vA-V]{20}$/, Ue = /^[A-Za-z0-9]{27}$/, We = /^[a-zA-Z0-9_-]{21}$/, Ge = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ke = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, qe = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Je = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ye = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Xe() {
	return new RegExp(Ye, "u");
}
var Ze = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Qe = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, $e = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, et = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, tt = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, nt = /^[A-Za-z0-9_-]*$/, rt = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, it = /^\+(?:[0-9]){6,14}[0-9]$/, at = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", ot = /*@__PURE__*/ RegExp(`^${at}$`);
function st(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ct(e) {
	return RegExp(`^${st(e)}$`);
}
function lt(e) {
	let t = st({ precision: e.precision }), n = ["Z"];
	e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let r = `${t}(?:${n.join("|")})`;
	return RegExp(`^${at}T(?:${r})$`);
}
var ut = (e) => {
	let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
	return RegExp(`^${t}$`);
}, dt = /^-?\d+$/, ft = /^-?\d+(?:\.\d+)?/, pt = /^(?:true|false)$/i, mt = /^[^A-Z]*$/, ht = /^[^a-z]*$/, gt = /*@__PURE__*/ d("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), _t = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, vt = /*@__PURE__*/ d("$ZodCheckLessThan", (e, t) => {
	gt.init(e, t);
	let n = _t[typeof t.value];
	e._zod.onattach.push((e) => {
		let n = e._zod.bag, r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1e400;
		t.value < r && (t.inclusive ? n.maximum = t.value : n.exclusiveMaximum = t.value);
	}), e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: n,
			code: "too_big",
			maximum: t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), yt = /*@__PURE__*/ d("$ZodCheckGreaterThan", (e, t) => {
	gt.init(e, t);
	let n = _t[typeof t.value];
	e._zod.onattach.push((e) => {
		let n = e._zod.bag, r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1e400;
		t.value > r && (t.inclusive ? n.minimum = t.value : n.exclusiveMinimum = t.value);
	}), e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: n,
			code: "too_small",
			minimum: t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), bt = /*@__PURE__*/ d("$ZodCheckMultipleOf", (e, t) => {
	gt.init(e, t), e._zod.onattach.push((e) => {
		var n;
		(n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
	}), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : x(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), xt = /*@__PURE__*/ d("$ZodCheckNumberFormat", (e, t) => {
	gt.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = se[t.format];
	e._zod.onattach.push((e) => {
		let r = e._zod.bag;
		r.format = t.format, r.minimum = i, r.maximum = a, n && (r.pattern = dt);
	}), e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inst: e
		});
	};
}), St = /*@__PURE__*/ d("$ZodCheckMaxLength", (e, t) => {
	var n;
	gt.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !y(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.maximum ?? 1e400;
		t.maximum < n && (e._zod.bag.maximum = t.maximum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length <= t.maximum) return;
		let i = ve(r);
		n.issues.push({
			origin: i,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), Ct = /*@__PURE__*/ d("$ZodCheckMinLength", (e, t) => {
	var n;
	gt.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !y(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.minimum ?? -1e400;
		t.minimum > n && (e._zod.bag.minimum = t.minimum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length >= t.minimum) return;
		let i = ve(r);
		n.issues.push({
			origin: i,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), wt = /*@__PURE__*/ d("$ZodCheckLengthEquals", (e, t) => {
	var n;
	gt.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !y(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag;
		n.minimum = t.length, n.maximum = t.length, n.length = t.length;
	}), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if (i === t.length) return;
		let a = ve(r), o = i > t.length;
		n.issues.push({
			origin: a,
			...o ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Tt = /*@__PURE__*/ d("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	gt.init(e, t), e._zod.onattach.push((e) => {
		let n = e._zod.bag;
		n.format = t.format, t.pattern && (n.patterns ??= /* @__PURE__ */ new Set(), n.patterns.add(t.pattern));
	}), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), Et = /*@__PURE__*/ d("$ZodCheckRegex", (e, t) => {
	Tt.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), Dt = /*@__PURE__*/ d("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= mt, Tt.init(e, t);
}), Ot = /*@__PURE__*/ d("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= ht, Tt.init(e, t);
}), kt = /*@__PURE__*/ d("$ZodCheckIncludes", (e, t) => {
	gt.init(e, t);
	let n = ie(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
	t.pattern = r, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(r);
	}), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), At = /*@__PURE__*/ d("$ZodCheckStartsWith", (e, t) => {
	gt.init(e, t);
	let n = RegExp(`^${ie(t.prefix)}.*`);
	t.pattern ??= n, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(n);
	}), e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), jt = /*@__PURE__*/ d("$ZodCheckEndsWith", (e, t) => {
	gt.init(e, t);
	let n = RegExp(`.*${ie(t.suffix)}$`);
	t.pattern ??= n, e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.patterns ??= /* @__PURE__ */ new Set(), t.patterns.add(n);
	}), e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Mt = /*@__PURE__*/ d("$ZodCheckOverwrite", (e, t) => {
	gt.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), Nt = class {
	constructor(e = []) {
		this.content = [], this.indent = 0, this && (this.args = e);
	}
	indented(e) {
		this.indent += 1, e(this), --this.indent;
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.args, n = [...(this?.content ?? [""]).map((e) => `  ${e}`)];
		return new e(...t, n.join("\n"));
	}
}, Pt = {
	major: 4,
	minor: 1,
	patch: 12
}, Ft = /*@__PURE__*/ d("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Pt;
	let r = [...e._zod.def.checks ?? []];
	e._zod.traits.has("$ZodCheck") && r.unshift(e);
	for (let t of r) for (let n of t._zod.onattach) n(e);
	if (r.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (e, t, n) => {
			let r = me(e), i;
			for (let a of t) {
				if (a._zod.def.when) {
					if (!a._zod.def.when(e)) continue;
				} else if (r) continue;
				let t = e.issues.length, o = a._zod.check(e);
				if (o instanceof Promise && n?.async === !1) throw new f();
				if (i || o instanceof Promise) i = (i ?? Promise.resolve()).then(async () => {
					await o, e.issues.length !== t && (r ||= me(e, t));
				});
				else {
					if (e.issues.length === t) continue;
					r ||= me(e, t);
				}
			}
			return i ? i.then(() => e) : e;
		}, n = (n, i, a) => {
			if (me(n)) return n.aborted = !0, n;
			let o = t(i, r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new f();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (i, a) => {
			if (a.skipChecks) return e._zod.parse(i, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: i.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, i, a)) : n(t, i, a);
			}
			let o = e._zod.parse(i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new f();
				return o.then((e) => t(e, r, a));
			}
			return t(o, r, a);
		};
	}
	e["~standard"] = {
		validate: (t) => {
			try {
				let n = Oe(e, t);
				return n.success ? { value: n.data } : { issues: n.error?.issues };
			} catch {
				return Ae(e, t).then((e) => e.success ? { value: e.data } : { issues: e.error?.issues });
			}
		},
		vendor: "zod",
		version: 1
	};
}), It = /*@__PURE__*/ d("$ZodString", (e, t) => {
	Ft.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? ut(e._zod.bag), e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), Lt = /*@__PURE__*/ d("$ZodStringFormat", (e, t) => {
	Tt.init(e, t), It.init(e, t);
}), Rt = /*@__PURE__*/ d("$ZodGUID", (e, t) => {
	t.pattern ??= Ke, Lt.init(e, t);
}), zt = /*@__PURE__*/ d("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= qe(e);
	} else t.pattern ??= qe();
	Lt.init(e, t);
}), Bt = /*@__PURE__*/ d("$ZodEmail", (e, t) => {
	t.pattern ??= Je, Lt.init(e, t);
}), Vt = /*@__PURE__*/ d("$ZodURL", (e, t) => {
	Lt.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = new URL(r);
			t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: rt.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			})), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(i.protocol.endsWith(":") ? i.protocol.slice(0, -1) : i.protocol) || n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			})), n.value = t.normalize ? i.href : r;
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), Ht = /*@__PURE__*/ d("$ZodEmoji", (e, t) => {
	t.pattern ??= Xe(), Lt.init(e, t);
}), Ut = /*@__PURE__*/ d("$ZodNanoID", (e, t) => {
	t.pattern ??= We, Lt.init(e, t);
}), Wt = /*@__PURE__*/ d("$ZodCUID", (e, t) => {
	t.pattern ??= ze, Lt.init(e, t);
}), Gt = /*@__PURE__*/ d("$ZodCUID2", (e, t) => {
	t.pattern ??= Be, Lt.init(e, t);
}), Kt = /*@__PURE__*/ d("$ZodULID", (e, t) => {
	t.pattern ??= Ve, Lt.init(e, t);
}), qt = /*@__PURE__*/ d("$ZodXID", (e, t) => {
	t.pattern ??= He, Lt.init(e, t);
}), Jt = /*@__PURE__*/ d("$ZodKSUID", (e, t) => {
	t.pattern ??= Ue, Lt.init(e, t);
}), Yt = /*@__PURE__*/ d("$ZodISODateTime", (e, t) => {
	t.pattern ??= lt(t), Lt.init(e, t);
}), Xt = /*@__PURE__*/ d("$ZodISODate", (e, t) => {
	t.pattern ??= ot, Lt.init(e, t);
}), Zt = /*@__PURE__*/ d("$ZodISOTime", (e, t) => {
	t.pattern ??= ct(t), Lt.init(e, t);
}), Qt = /*@__PURE__*/ d("$ZodISODuration", (e, t) => {
	t.pattern ??= Ge, Lt.init(e, t);
}), $t = /*@__PURE__*/ d("$ZodIPv4", (e, t) => {
	t.pattern ??= Ze, Lt.init(e, t), e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.format = "ipv4";
	});
}), en = /*@__PURE__*/ d("$ZodIPv6", (e, t) => {
	t.pattern ??= Qe, Lt.init(e, t), e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.format = "ipv6";
	}), e._zod.check = (n) => {
		try {
			new URL(`http://[${n.value}]`);
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "ipv6",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), tn = /*@__PURE__*/ d("$ZodCIDRv4", (e, t) => {
	t.pattern ??= $e, Lt.init(e, t);
}), nn = /*@__PURE__*/ d("$ZodCIDRv6", (e, t) => {
	t.pattern ??= et, Lt.init(e, t), e._zod.check = (n) => {
		let r = n.value.split("/");
		try {
			if (r.length !== 2) throw Error();
			let [e, t] = r;
			if (!t) throw Error();
			let n = Number(t);
			if (`${n}` !== t || n < 0 || n > 128) throw Error();
			new URL(`http://[${e}]`);
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "cidrv6",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
});
function rn(e) {
	if (e === "") return !0;
	if (e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var an = /*@__PURE__*/ d("$ZodBase64", (e, t) => {
	t.pattern ??= tt, Lt.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64";
	}), e._zod.check = (n) => {
		rn(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function on(e) {
	if (!nt.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return rn(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var sn = /*@__PURE__*/ d("$ZodBase64URL", (e, t) => {
	t.pattern ??= nt, Lt.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64url";
	}), e._zod.check = (n) => {
		on(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), cn = /*@__PURE__*/ d("$ZodE164", (e, t) => {
	t.pattern ??= it, Lt.init(e, t);
});
function ln(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var un = /*@__PURE__*/ d("$ZodJWT", (e, t) => {
	Lt.init(e, t), e._zod.check = (n) => {
		ln(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), dn = /*@__PURE__*/ d("$ZodNumber", (e, t) => {
	Ft.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? ft, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : "Infinity" : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), fn = /*@__PURE__*/ d("$ZodNumber", (e, t) => {
	xt.init(e, t), dn.init(e, t);
}), pn = /*@__PURE__*/ d("$ZodBoolean", (e, t) => {
	Ft.init(e, t), e._zod.pattern = pt, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), mn = /*@__PURE__*/ d("$ZodUnknown", (e, t) => {
	Ft.init(e, t), e._zod.parse = (e) => e;
}), hn = /*@__PURE__*/ d("$ZodNever", (e, t) => {
	Ft.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function gn(e, t, n) {
	e.issues.length && t.issues.push(...he(n, e.issues)), t.value[n] = e.value;
}
var _n = /*@__PURE__*/ d("$ZodArray", (e, t) => {
	Ft.init(e, t), e._zod.parse = (n, r) => {
		let i = n.value;
		if (!Array.isArray(i)) return n.issues.push({
			expected: "array",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
		n.value = Array(i.length);
		let a = [];
		for (let e = 0; e < i.length; e++) {
			let o = i[e], s = t.element._zod.run({
				value: o,
				issues: []
			}, r);
			s instanceof Promise ? a.push(s.then((t) => gn(t, n, e))) : gn(s, n, e);
		}
		return a.length ? Promise.all(a).then(() => n) : n;
	};
});
function vn(e, t, n, r) {
	e.issues.length && t.issues.push(...he(n, e.issues)), e.value === void 0 ? n in r && (t.value[n] = void 0) : t.value[n] = e.value;
}
function yn(e) {
	let t = Object.keys(e.shape);
	for (let n of t) if (!e.shape?.[n]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${n}": expected a Zod schema`);
	let n = oe(e.shape);
	return {
		...e,
		keys: t,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(n)
	};
}
function bn(e, t, n, r, i, a) {
	let o = [], s = i.keySet, c = i.catchall._zod, l = c.def.type;
	for (let i of Object.keys(t)) {
		if (s.has(i)) continue;
		if (l === "never") {
			o.push(i);
			continue;
		}
		let a = c.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => vn(e, n, i, t))) : vn(a, n, i, t);
	}
	return o.length && n.issues.push({
		code: "unrecognized_keys",
		keys: o,
		input: t,
		inst: a
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var xn = /*@__PURE__*/ d("$ZodObject", (e, t) => {
	if (Ft.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
		let e = t.shape;
		Object.defineProperty(t, "shape", { get: () => {
			let n = { ...e };
			return Object.defineProperty(t, "shape", { value: n }), n;
		} });
	}
	let n = v(() => yn(t));
	C(e._zod, "propValues", () => {
		let e = t.shape, n = {};
		for (let t in e) {
			let r = e[t]._zod;
			if (r.values) {
				n[t] ?? (n[t] = /* @__PURE__ */ new Set());
				for (let e of r.values) n[t].add(e);
			}
		}
		return n;
	});
	let r = w, i = t.catchall, a;
	e._zod.parse = (t, o) => {
		a ??= n.value;
		let s = t.value;
		if (!r(s)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: s,
			inst: e
		}), t;
		t.value = {};
		let c = [], l = a.shape;
		for (let e of a.keys) {
			let n = l[e]._zod.run({
				value: s[e],
				issues: []
			}, o);
			n instanceof Promise ? c.push(n.then((n) => vn(n, t, e, s))) : vn(n, t, e, s);
		}
		return i ? bn(c, s, t, o, n.value, e) : c.length ? Promise.all(c).then(() => t) : t;
	};
}), Sn = /*@__PURE__*/ d("$ZodObjectJIT", (e, t) => {
	xn.init(e, t);
	let n = e._zod.parse, r = v(() => yn(t)), i = (e) => {
		let t = new Nt([
			"shape",
			"payload",
			"ctx"
		]), n = r.value, i = (e) => {
			let t = ne(e);
			return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
		};
		t.write("const input = payload.value;");
		let a = Object.create(null), o = 0;
		for (let e of n.keys) a[e] = `key_${o++}`;
		t.write("const newResult = {};");
		for (let e of n.keys) {
			let n = a[e], r = ne(e);
			t.write(`const ${n} = ${i(e)};`), t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${r}, ...iss.path] : [${r}]
          })));
        }
        
        
        if (${n}.value === undefined) {
          if (${r} in input) {
            newResult[${r}] = undefined;
          }
        } else {
          newResult[${r}] = ${n}.value;
        }
        
      `);
		}
		t.write("payload.value = newResult;"), t.write("return payload;");
		let s = t.compile();
		return (t, n) => s(e, t, n);
	}, a, o = w, s = !m.jitless, c = s && T.value, l = t.catchall, u;
	e._zod.parse = (d, f) => {
		u ??= r.value;
		let p = d.value;
		return o(p) ? s && c && f?.async === !1 && f.jitless !== !0 ? (a ||= i(t.shape), d = a(d, f), l ? bn([], p, d, f, u, e) : d) : n(d, f) : (d.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), d);
	};
});
function Cn(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !me(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => _e(e, r, h())))
	}), t);
}
var wn = /*@__PURE__*/ d("$ZodUnion", (e, t) => {
	Ft.init(e, t), C(e._zod, "optin", () => t.options.some((e) => e._zod.optin === "optional") ? "optional" : void 0), C(e._zod, "optout", () => t.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), C(e._zod, "values", () => {
		if (t.options.every((e) => e._zod.values)) return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
	}), C(e._zod, "pattern", () => {
		if (t.options.every((e) => e._zod.pattern)) {
			let e = t.options.map((e) => e._zod.pattern);
			return RegExp(`^(${e.map((e) => b(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1, r = t.options[0]._zod.run;
	e._zod.parse = (i, a) => {
		if (n) return r(i, a);
		let o = !1, s = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: i.value,
				issues: []
			}, a);
			if (t instanceof Promise) s.push(t), o = !0;
			else {
				if (t.issues.length === 0) return t;
				s.push(t);
			}
		}
		return o ? Promise.all(s).then((t) => Cn(t, i, e, a)) : Cn(s, i, e, a);
	};
}), Tn = /*@__PURE__*/ d("$ZodIntersection", (e, t) => {
	Ft.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => Dn(e, t, n)) : Dn(e, i, a);
	};
});
function En(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (E(e) && E(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		for (let n of r) {
			let r = En(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = En(e[r], t[r]);
			if (!i.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...i.mergeErrorPath]
			};
			n.push(i.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function Dn(e, t, n) {
	if (t.issues.length && e.issues.push(...t.issues), n.issues.length && e.issues.push(...n.issues), me(e)) return e;
	let r = En(t.value, n.value);
	if (!r.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
	return e.value = r.data, e;
}
var On = /*@__PURE__*/ d("$ZodTuple", (e, t) => {
	Ft.init(e, t);
	let n = t.items, r = n.length - [...n].reverse().findIndex((e) => e._zod.optin !== "optional");
	e._zod.parse = (i, a) => {
		let o = i.value;
		if (!Array.isArray(o)) return i.issues.push({
			input: o,
			inst: e,
			expected: "tuple",
			code: "invalid_type"
		}), i;
		i.value = [];
		let s = [];
		if (!t.rest) {
			let t = o.length > n.length, a = o.length < r - 1;
			if (t || a) return i.issues.push({
				...t ? {
					code: "too_big",
					maximum: n.length
				} : {
					code: "too_small",
					minimum: n.length
				},
				input: o,
				inst: e,
				origin: "array"
			}), i;
		}
		let c = -1;
		for (let e of n) {
			if (c++, c >= o.length && c >= r) continue;
			let t = e._zod.run({
				value: o[c],
				issues: []
			}, a);
			t instanceof Promise ? s.push(t.then((e) => kn(e, i, c))) : kn(t, i, c);
		}
		if (t.rest) {
			let e = o.slice(n.length);
			for (let n of e) {
				c++;
				let e = t.rest._zod.run({
					value: n,
					issues: []
				}, a);
				e instanceof Promise ? s.push(e.then((e) => kn(e, i, c))) : kn(e, i, c);
			}
		}
		return s.length ? Promise.all(s).then(() => i) : i;
	};
});
function kn(e, t, n) {
	e.issues.length && t.issues.push(...he(n, e.issues)), t.value[n] = e.value;
}
var An = /*@__PURE__*/ d("$ZodEnum", (e, t) => {
	Ft.init(e, t);
	let n = g(t.entries), r = new Set(n);
	e._zod.values = r, e._zod.pattern = RegExp(`^(${n.filter((e) => O.has(typeof e)).map((e) => typeof e == "string" ? ie(e) : e.toString()).join("|")})$`), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), jn = /*@__PURE__*/ d("$ZodLiteral", (e, t) => {
	if (Ft.init(e, t), t.values.length === 0) throw Error("Cannot create literal schema with no valid values");
	e._zod.values = new Set(t.values), e._zod.pattern = RegExp(`^(${t.values.map((e) => typeof e == "string" ? ie(e) : e ? ie(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (n, r) => {
		let i = n.value;
		return e._zod.values.has(i) || n.issues.push({
			code: "invalid_value",
			values: t.values,
			input: i,
			inst: e
		}), n;
	};
}), Mn = /*@__PURE__*/ d("$ZodTransform", (e, t) => {
	Ft.init(e, t), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new p(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new f();
		return n.value = i, n;
	};
});
function Nn(e, t) {
	return e.issues.length && t === void 0 ? {
		issues: [],
		value: void 0
	} : e;
}
var Pn = /*@__PURE__*/ d("$ZodOptional", (e, t) => {
	Ft.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", C(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), C(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${b(e.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (t.innerType._zod.optin === "optional") {
			let r = t.innerType._zod.run(e, n);
			return r instanceof Promise ? r.then((t) => Nn(t, e.value)) : Nn(r, e.value);
		}
		return e.value === void 0 ? e : t.innerType._zod.run(e, n);
	};
}), Fn = /*@__PURE__*/ d("$ZodNullable", (e, t) => {
	Ft.init(e, t), C(e._zod, "optin", () => t.innerType._zod.optin), C(e._zod, "optout", () => t.innerType._zod.optout), C(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${b(e.source)}|null)$`) : void 0;
	}), C(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), In = /*@__PURE__*/ d("$ZodDefault", (e, t) => {
	Ft.init(e, t), e._zod.optin = "optional", C(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Ln(e, t)) : Ln(r, t);
	};
});
function Ln(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Rn = /*@__PURE__*/ d("$ZodPrefault", (e, t) => {
	Ft.init(e, t), e._zod.optin = "optional", C(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), zn = /*@__PURE__*/ d("$ZodNonOptional", (e, t) => {
	Ft.init(e, t), C(e._zod, "values", () => {
		let e = t.innerType._zod.values;
		return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => Bn(t, e)) : Bn(i, e);
	};
});
function Bn(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
var Vn = /*@__PURE__*/ d("$ZodCatch", (e, t) => {
	Ft.init(e, t), C(e._zod, "optin", () => t.innerType._zod.optin), C(e._zod, "optout", () => t.innerType._zod.optout), C(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((r) => (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => _e(e, n, h())) },
			input: e.value
		}), e.issues = []), e)) : (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => _e(e, n, h())) },
			input: e.value
		}), e.issues = []), e);
	};
}), Hn = /*@__PURE__*/ d("$ZodPipe", (e, t) => {
	Ft.init(e, t), C(e._zod, "values", () => t.in._zod.values), C(e._zod, "optin", () => t.in._zod.optin), C(e._zod, "optout", () => t.out._zod.optout), C(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => Un(e, t.in, n)) : Un(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Un(e, t.out, n)) : Un(r, t.out, n);
	};
});
function Un(e, t, n) {
	return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Wn = /*@__PURE__*/ d("$ZodReadonly", (e, t) => {
	Ft.init(e, t), C(e._zod, "propValues", () => t.innerType._zod.propValues), C(e._zod, "values", () => t.innerType._zod.values), C(e._zod, "optin", () => t.innerType._zod.optin), C(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(Gn) : Gn(r);
	};
});
function Gn(e) {
	return e.value = Object.freeze(e.value), e;
}
var Kn = /*@__PURE__*/ d("$ZodLazy", (e, t) => {
	Ft.init(e, t), C(e._zod, "innerType", () => t.getter()), C(e._zod, "pattern", () => e._zod.innerType._zod.pattern), C(e._zod, "propValues", () => e._zod.innerType._zod.propValues), C(e._zod, "optin", () => e._zod.innerType._zod.optin ?? void 0), C(e._zod, "optout", () => e._zod.innerType._zod.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), qn = /*@__PURE__*/ d("$ZodCustom", (e, t) => {
	gt.init(e, t), Ft.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Jn(t, n, r, e));
		Jn(i, n, r, e);
	};
});
function Jn(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(ye(e));
	}
}
// node_modules/zod/v4/core/registries.js
var Yn = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		if (this._map.set(e, n), n && typeof n == "object" && "id" in n) {
			if (this._idmap.has(n.id)) throw Error(`ID ${n.id} already exists in the registry`);
			this._idmap.set(n.id, e);
		}
		return this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function Xn() {
	return new Yn();
}
var Zn = /*@__PURE__*/ Xn();
// node_modules/zod/v4/core/api.js
function Qn(e, t) {
	return new e({
		type: "string",
		...k(t)
	});
}
function $n(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function er(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function tr(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function nr(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...k(t)
	});
}
function rr(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...k(t)
	});
}
function ir(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...k(t)
	});
}
function ar(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function or(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function sr(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function cr(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function lr(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function ur(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function dr(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function fr(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function pr(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function mr(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function hr(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function gr(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function _r(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function vr(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function yr(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function br(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...k(t)
	});
}
function xr(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...k(t)
	});
}
function Sr(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...k(t)
	});
}
function Cr(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...k(t)
	});
}
function wr(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...k(t)
	});
}
function Tr(e, t) {
	return new e({
		type: "number",
		checks: [],
		...k(t)
	});
}
function Er(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...k(t)
	});
}
function Dr(e, t) {
	return new e({
		type: "boolean",
		...k(t)
	});
}
function Or(e) {
	return new e({ type: "unknown" });
}
function kr(e, t) {
	return new e({
		type: "never",
		...k(t)
	});
}
function Ar(e, t) {
	return new vt({
		check: "less_than",
		...k(t),
		value: e,
		inclusive: !1
	});
}
function jr(e, t) {
	return new vt({
		check: "less_than",
		...k(t),
		value: e,
		inclusive: !0
	});
}
function Mr(e, t) {
	return new yt({
		check: "greater_than",
		...k(t),
		value: e,
		inclusive: !1
	});
}
function Nr(e, t) {
	return new yt({
		check: "greater_than",
		...k(t),
		value: e,
		inclusive: !0
	});
}
function Pr(e, t) {
	return new bt({
		check: "multiple_of",
		...k(t),
		value: e
	});
}
function Fr(e, t) {
	return new St({
		check: "max_length",
		...k(t),
		maximum: e
	});
}
function Ir(e, t) {
	return new Ct({
		check: "min_length",
		...k(t),
		minimum: e
	});
}
function Lr(e, t) {
	return new wt({
		check: "length_equals",
		...k(t),
		length: e
	});
}
function Rr(e, t) {
	return new Et({
		check: "string_format",
		format: "regex",
		...k(t),
		pattern: e
	});
}
function zr(e) {
	return new Dt({
		check: "string_format",
		format: "lowercase",
		...k(e)
	});
}
function Br(e) {
	return new Ot({
		check: "string_format",
		format: "uppercase",
		...k(e)
	});
}
function Vr(e, t) {
	return new kt({
		check: "string_format",
		format: "includes",
		...k(t),
		includes: e
	});
}
function Hr(e, t) {
	return new At({
		check: "string_format",
		format: "starts_with",
		...k(t),
		prefix: e
	});
}
function Ur(e, t) {
	return new jt({
		check: "string_format",
		format: "ends_with",
		...k(t),
		suffix: e
	});
}
function Wr(e) {
	return new Mt({
		check: "overwrite",
		tx: e
	});
}
function Gr(e) {
	return Wr((t) => t.normalize(e));
}
function Kr() {
	return Wr((e) => e.trim());
}
function qr() {
	return Wr((e) => e.toLowerCase());
}
function Jr() {
	return Wr((e) => e.toUpperCase());
}
function Yr(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...k(n)
	});
}
function Xr(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...k(n)
	});
}
function Zr(e) {
	let t = Qr((n) => (n.addIssue = (e) => {
		if (typeof e == "string") n.issues.push(ye(e, n.value, t._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", r.input ??= n.value, r.inst ??= t, r.continue ??= !t._zod.def.abort, n.issues.push(ye(r));
		}
	}, e(n.value, n)));
	return t;
}
function Qr(e, t) {
	let n = new gt({
		check: "custom",
		...k(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/classic/iso.js
var $r = /*@__PURE__*/ d("ZodISODateTime", (e, t) => {
	Yt.init(e, t), Ci.init(e, t);
});
function ei(e) {
	return xr($r, e);
}
var ti = /*@__PURE__*/ d("ZodISODate", (e, t) => {
	Xt.init(e, t), Ci.init(e, t);
});
function ni(e) {
	return Sr(ti, e);
}
var ri = /*@__PURE__*/ d("ZodISOTime", (e, t) => {
	Zt.init(e, t), Ci.init(e, t);
});
function ii(e) {
	return Cr(ri, e);
}
var ai = /*@__PURE__*/ d("ZodISODuration", (e, t) => {
	Qt.init(e, t), Ci.init(e, t);
});
function oi(e) {
	return wr(ai, e);
}
var si = /* @__PURE__ */ d("ZodError", (e, t) => {
	xe.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
		format: { value: (t) => we(e, t) },
		flatten: { value: (t) => Ce(e, t) },
		addIssue: { value: (t) => {
			e.issues.push(t), e.message = JSON.stringify(e.issues, _, 2);
		} },
		addIssues: { value: (t) => {
			e.issues.push(...t), e.message = JSON.stringify(e.issues, _, 2);
		} },
		isEmpty: { get() {
			return e.issues.length === 0;
		} }
	});
}, { Parent: Error }), ci = /* @__PURE__ */ Te(si), li = /* @__PURE__ */ Ee(si), ui = /* @__PURE__ */ De(si), di = /* @__PURE__ */ ke(si), fi = /* @__PURE__ */ je(si), pi = /* @__PURE__ */ Me(si), mi = /* @__PURE__ */ Ne(si), hi = /* @__PURE__ */ Pe(si), gi = /* @__PURE__ */ Fe(si), _i = /* @__PURE__ */ Ie(si), vi = /* @__PURE__ */ Le(si), yi = /* @__PURE__ */ Re(si), bi = /*@__PURE__*/ d("ZodType", (e, t) => (Ft.init(e, t), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.check = (...n) => e.clone(te(t, { checks: [...t.checks ?? [], ...n.map((e) => typeof e == "function" ? { _zod: {
	check: e,
	def: { check: "custom" },
	onattach: []
} } : e)] })), e.clone = (t, n) => ae(e, t, n), e.brand = () => e, e.register = ((t, n) => (t.add(e, n), e)), e.parse = (t, n) => ci(e, t, n, { callee: e.parse }), e.safeParse = (t, n) => ui(e, t, n), e.parseAsync = async (t, n) => li(e, t, n, { callee: e.parseAsync }), e.safeParseAsync = async (t, n) => di(e, t, n), e.spa = e.safeParseAsync, e.encode = (t, n) => fi(e, t, n), e.decode = (t, n) => pi(e, t, n), e.encodeAsync = async (t, n) => mi(e, t, n), e.decodeAsync = async (t, n) => hi(e, t, n), e.safeEncode = (t, n) => gi(e, t, n), e.safeDecode = (t, n) => _i(e, t, n), e.safeEncodeAsync = async (t, n) => vi(e, t, n), e.safeDecodeAsync = async (t, n) => yi(e, t, n), e.refine = (t, n) => e.check(ja(t, n)), e.superRefine = (t) => e.check(Ma(t)), e.overwrite = (t) => e.check(Wr(t)), e.optional = () => pa(e), e.nullable = () => ha(e), e.nullish = () => pa(ha(e)), e.nonoptional = (t) => xa(e, t), e.array = () => M(e), e.or = (t) => na([e, t]), e.and = (t) => ia(e, t), e.transform = (t) => Ta(e, da(t)), e.default = (t) => _a(e, t), e.prefault = (t) => ya(e, t), e.catch = (t) => Ca(e, t), e.pipe = (t) => Ta(e, t), e.readonly = () => Da(e), e.describe = (t) => {
	let n = e.clone();
	return Zn.add(n, { description: t }), n;
}, Object.defineProperty(e, "description", {
	get() {
		return Zn.get(e)?.description;
	},
	configurable: !0
}), e.meta = (...t) => {
	if (t.length === 0) return Zn.get(e);
	let n = e.clone();
	return Zn.add(n, t[0]), n;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), xi = /*@__PURE__*/ d("_ZodString", (e, t) => {
	It.init(e, t), bi.init(e, t);
	let n = e._zod.bag;
	e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...t) => e.check(Rr(...t)), e.includes = (...t) => e.check(Vr(...t)), e.startsWith = (...t) => e.check(Hr(...t)), e.endsWith = (...t) => e.check(Ur(...t)), e.min = (...t) => e.check(Ir(...t)), e.max = (...t) => e.check(Fr(...t)), e.length = (...t) => e.check(Lr(...t)), e.nonempty = (...t) => e.check(Ir(1, ...t)), e.lowercase = (t) => e.check(zr(t)), e.uppercase = (t) => e.check(Br(t)), e.trim = () => e.check(Kr()), e.normalize = (...t) => e.check(Gr(...t)), e.toLowerCase = () => e.check(qr()), e.toUpperCase = () => e.check(Jr());
}), Si = /*@__PURE__*/ d("ZodString", (e, t) => {
	It.init(e, t), xi.init(e, t), e.email = (t) => e.check($n(wi, t)), e.url = (t) => e.check(ar(Di, t)), e.jwt = (t) => e.check(br(Hi, t)), e.emoji = (t) => e.check(or(Oi, t)), e.guid = (t) => e.check(er(Ti, t)), e.uuid = (t) => e.check(tr(Ei, t)), e.uuidv4 = (t) => e.check(nr(Ei, t)), e.uuidv6 = (t) => e.check(rr(Ei, t)), e.uuidv7 = (t) => e.check(ir(Ei, t)), e.nanoid = (t) => e.check(sr(ki, t)), e.guid = (t) => e.check(er(Ti, t)), e.cuid = (t) => e.check(cr(Ai, t)), e.cuid2 = (t) => e.check(lr(ji, t)), e.ulid = (t) => e.check(ur(Mi, t)), e.base64 = (t) => e.check(_r(zi, t)), e.base64url = (t) => e.check(vr(Bi, t)), e.xid = (t) => e.check(dr(Ni, t)), e.ksuid = (t) => e.check(fr(Pi, t)), e.ipv4 = (t) => e.check(pr(Fi, t)), e.ipv6 = (t) => e.check(mr(Ii, t)), e.cidrv4 = (t) => e.check(hr(Li, t)), e.cidrv6 = (t) => e.check(gr(Ri, t)), e.e164 = (t) => e.check(yr(Vi, t)), e.datetime = (t) => e.check(ei(t)), e.date = (t) => e.check(ni(t)), e.time = (t) => e.check(ii(t)), e.duration = (t) => e.check(oi(t));
});
function j(e) {
	return Qn(Si, e);
}
var Ci = /*@__PURE__*/ d("ZodStringFormat", (e, t) => {
	Lt.init(e, t), xi.init(e, t);
}), wi = /*@__PURE__*/ d("ZodEmail", (e, t) => {
	Bt.init(e, t), Ci.init(e, t);
}), Ti = /*@__PURE__*/ d("ZodGUID", (e, t) => {
	Rt.init(e, t), Ci.init(e, t);
}), Ei = /*@__PURE__*/ d("ZodUUID", (e, t) => {
	zt.init(e, t), Ci.init(e, t);
}), Di = /*@__PURE__*/ d("ZodURL", (e, t) => {
	Vt.init(e, t), Ci.init(e, t);
}), Oi = /*@__PURE__*/ d("ZodEmoji", (e, t) => {
	Ht.init(e, t), Ci.init(e, t);
}), ki = /*@__PURE__*/ d("ZodNanoID", (e, t) => {
	Ut.init(e, t), Ci.init(e, t);
}), Ai = /*@__PURE__*/ d("ZodCUID", (e, t) => {
	Wt.init(e, t), Ci.init(e, t);
}), ji = /*@__PURE__*/ d("ZodCUID2", (e, t) => {
	Gt.init(e, t), Ci.init(e, t);
}), Mi = /*@__PURE__*/ d("ZodULID", (e, t) => {
	Kt.init(e, t), Ci.init(e, t);
}), Ni = /*@__PURE__*/ d("ZodXID", (e, t) => {
	qt.init(e, t), Ci.init(e, t);
}), Pi = /*@__PURE__*/ d("ZodKSUID", (e, t) => {
	Jt.init(e, t), Ci.init(e, t);
}), Fi = /*@__PURE__*/ d("ZodIPv4", (e, t) => {
	$t.init(e, t), Ci.init(e, t);
}), Ii = /*@__PURE__*/ d("ZodIPv6", (e, t) => {
	en.init(e, t), Ci.init(e, t);
}), Li = /*@__PURE__*/ d("ZodCIDRv4", (e, t) => {
	tn.init(e, t), Ci.init(e, t);
}), Ri = /*@__PURE__*/ d("ZodCIDRv6", (e, t) => {
	nn.init(e, t), Ci.init(e, t);
}), zi = /*@__PURE__*/ d("ZodBase64", (e, t) => {
	an.init(e, t), Ci.init(e, t);
}), Bi = /*@__PURE__*/ d("ZodBase64URL", (e, t) => {
	sn.init(e, t), Ci.init(e, t);
}), Vi = /*@__PURE__*/ d("ZodE164", (e, t) => {
	cn.init(e, t), Ci.init(e, t);
}), Hi = /*@__PURE__*/ d("ZodJWT", (e, t) => {
	un.init(e, t), Ci.init(e, t);
}), Ui = /*@__PURE__*/ d("ZodNumber", (e, t) => {
	dn.init(e, t), bi.init(e, t), e.gt = (t, n) => e.check(Mr(t, n)), e.gte = (t, n) => e.check(Nr(t, n)), e.min = (t, n) => e.check(Nr(t, n)), e.lt = (t, n) => e.check(Ar(t, n)), e.lte = (t, n) => e.check(jr(t, n)), e.max = (t, n) => e.check(jr(t, n)), e.int = (t) => e.check(Ki(t)), e.safe = (t) => e.check(Ki(t)), e.positive = (t) => e.check(Mr(0, t)), e.nonnegative = (t) => e.check(Nr(0, t)), e.negative = (t) => e.check(Ar(0, t)), e.nonpositive = (t) => e.check(jr(0, t)), e.multipleOf = (t, n) => e.check(Pr(t, n)), e.step = (t, n) => e.check(Pr(t, n)), e.finite = () => e;
	let n = e._zod.bag;
	e.minValue = Math.max(n.minimum ?? -1e400, n.exclusiveMinimum ?? -1e400) ?? null, e.maxValue = Math.min(n.maximum ?? 1e400, n.exclusiveMaximum ?? 1e400) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), e.isFinite = !0, e.format = n.format ?? null;
});
function Wi(e) {
	return Tr(Ui, e);
}
var Gi = /*@__PURE__*/ d("ZodNumberFormat", (e, t) => {
	fn.init(e, t), Ui.init(e, t);
});
function Ki(e) {
	return Er(Gi, e);
}
var qi = /*@__PURE__*/ d("ZodBoolean", (e, t) => {
	pn.init(e, t), bi.init(e, t);
});
function Ji(e) {
	return Dr(qi, e);
}
var Yi = /*@__PURE__*/ d("ZodUnknown", (e, t) => {
	mn.init(e, t), bi.init(e, t);
});
function Xi() {
	return Or(Yi);
}
var Zi = /*@__PURE__*/ d("ZodNever", (e, t) => {
	hn.init(e, t), bi.init(e, t);
});
function Qi(e) {
	return kr(Zi, e);
}
var $i = /*@__PURE__*/ d("ZodArray", (e, t) => {
	_n.init(e, t), bi.init(e, t), e.element = t.element, e.min = (t, n) => e.check(Ir(t, n)), e.nonempty = (t) => e.check(Ir(1, t)), e.max = (t, n) => e.check(Fr(t, n)), e.length = (t, n) => e.check(Lr(t, n)), e.unwrap = () => e.element;
});
function M(e, t) {
	return Yr($i, e, t);
}
var ea = /*@__PURE__*/ d("ZodObject", (e, t) => {
	Sn.init(e, t), bi.init(e, t), C(e, "shape", () => t.shape), e.keyof = () => P(Object.keys(e._zod.def.shape)), e.catchall = (t) => e.clone({
		...e._zod.def,
		catchall: t
	}), e.passthrough = () => e.clone({
		...e._zod.def,
		catchall: Xi()
	}), e.loose = () => e.clone({
		...e._zod.def,
		catchall: Xi()
	}), e.strict = () => e.clone({
		...e._zod.def,
		catchall: Qi()
	}), e.strip = () => e.clone({
		...e._zod.def,
		catchall: void 0
	}), e.extend = (t) => ue(e, t), e.safeExtend = (t) => de(e, t), e.merge = (t) => fe(e, t), e.pick = (t) => ce(e, t), e.omit = (t) => le(e, t), e.partial = (...t) => pe(fa, e, t[0]), e.required = (...t) => A(ba, e, t[0]);
});
function N(e, t) {
	return new ea({
		type: "object",
		shape: e,
		catchall: Qi(),
		...k(t)
	});
}
var ta = /*@__PURE__*/ d("ZodUnion", (e, t) => {
	wn.init(e, t), bi.init(e, t), e.options = t.options;
});
function na(e, t) {
	return new ta({
		type: "union",
		options: e,
		...k(t)
	});
}
var ra = /*@__PURE__*/ d("ZodIntersection", (e, t) => {
	Tn.init(e, t), bi.init(e, t);
});
function ia(e, t) {
	return new ra({
		type: "intersection",
		left: e,
		right: t
	});
}
var aa = /*@__PURE__*/ d("ZodTuple", (e, t) => {
	On.init(e, t), bi.init(e, t), e.rest = (t) => e.clone({
		...e._zod.def,
		rest: t
	});
});
function oa(e, t, n) {
	let r = t instanceof Ft;
	return new aa({
		type: "tuple",
		items: e,
		rest: r ? t : null,
		...k(r ? n : t)
	});
}
var sa = /*@__PURE__*/ d("ZodEnum", (e, t) => {
	An.init(e, t), bi.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new sa({
			...t,
			checks: [],
			...k(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new sa({
			...t,
			checks: [],
			...k(r),
			entries: i
		});
	};
});
function P(e, t) {
	return new sa({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...k(t)
	});
}
var ca = /*@__PURE__*/ d("ZodLiteral", (e, t) => {
	jn.init(e, t), bi.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function la(e, t) {
	return new ca({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...k(t)
	});
}
var ua = /*@__PURE__*/ d("ZodTransform", (e, t) => {
	Mn.init(e, t), bi.init(e, t), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new p(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(ye(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", t.input ??= n.value, t.inst ??= e, n.issues.push(ye(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function da(e) {
	return new ua({
		type: "transform",
		transform: e
	});
}
var fa = /*@__PURE__*/ d("ZodOptional", (e, t) => {
	Pn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function pa(e) {
	return new fa({
		type: "optional",
		innerType: e
	});
}
var ma = /*@__PURE__*/ d("ZodNullable", (e, t) => {
	Fn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ha(e) {
	return new ma({
		type: "nullable",
		innerType: e
	});
}
var ga = /*@__PURE__*/ d("ZodDefault", (e, t) => {
	In.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function _a(e, t) {
	return new ga({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : D(t);
		}
	});
}
var va = /*@__PURE__*/ d("ZodPrefault", (e, t) => {
	Rn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ya(e, t) {
	return new va({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : D(t);
		}
	});
}
var ba = /*@__PURE__*/ d("ZodNonOptional", (e, t) => {
	zn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function xa(e, t) {
	return new ba({
		type: "nonoptional",
		innerType: e,
		...k(t)
	});
}
var Sa = /*@__PURE__*/ d("ZodCatch", (e, t) => {
	Vn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Ca(e, t) {
	return new Sa({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : () => t
	});
}
var wa = /*@__PURE__*/ d("ZodPipe", (e, t) => {
	Hn.init(e, t), bi.init(e, t), e.in = t.in, e.out = t.out;
});
function Ta(e, t) {
	return new wa({
		type: "pipe",
		in: e,
		out: t
	});
}
var Ea = /*@__PURE__*/ d("ZodReadonly", (e, t) => {
	Wn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function Da(e) {
	return new Ea({
		type: "readonly",
		innerType: e
	});
}
var Oa = /*@__PURE__*/ d("ZodLazy", (e, t) => {
	Kn.init(e, t), bi.init(e, t), e.unwrap = () => e._zod.def.getter();
});
function ka(e) {
	return new Oa({
		type: "lazy",
		getter: e
	});
}
var Aa = /*@__PURE__*/ d("ZodCustom", (e, t) => {
	qn.init(e, t), bi.init(e, t);
});
function ja(e, t = {}) {
	return Xr(Aa, e, t);
}
function Ma(e) {
	return Zr(e);
}
// src/editor/type/faces.ts
var Na = [
	{
		id: "ShipporiMincho",
		name: "Shippori Mincho",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "769b5269f0f9bc6534b352c0e6bd856a566e03ff788f107191c2d835863570b2"
	},
	{
		id: "ZenKakuGothicNew",
		name: "Zen Kaku Gothic New",
		category: "ゴシック",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "b840cd07a67d89cacca44249ae49aa99ee7640eb5ce623be8d8983d6aabac801"
	},
	{
		id: "ZenMaruGothic",
		name: "Zen Maru Gothic",
		category: "丸文字",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "a0c0b53543e0993ae2225e629c833f3d51495ad31720694ff112ce4ce11111ef"
	},
	{
		id: "YujiSyuku",
		name: "Yuji Syuku",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "82728ebafc8c97391e2dab633414a806f344b8e4e2227d307179f07b548fca61"
	},
	{
		id: "Lora",
		name: "Lora",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 700,
		hash: "822a6621ccbe8d97d20ac88c1c41f5615c9c2c202eaa75f272cd452aac6475a7"
	},
	{
		id: "Montserrat",
		name: "Montserrat",
		category: "モダン",
		lang: "en",
		min: 100,
		max: 900,
		hash: "0f7b311b2f3279e4eef9b2f968bcdbab6e28f4daeb1f049f4f278a902bcd82f7"
	},
	{
		id: "GreatVibes",
		name: "Great Vibes",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 400,
		hash: "8d509802186f1b51572531ecf313e8098f9a5bfdfaca93f0c9b34467f9982d15"
	},
	{
		id: "Orbitron",
		name: "Orbitron",
		category: "SF・レトロ",
		lang: "en",
		min: 400,
		max: 900,
		hash: "f42db2dd16e642258e35782916eceb1dcdbea06fb958d77ad71dc5963587e8fd"
	},
	{
		id: "ZenOldMincho",
		name: "Zen Old Mincho",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "4c051a78a21c4e8e9dccf1c754776d33f356b8cc6ef95d9b64761b9bae814b84"
	},
	{
		id: "HinaMincho",
		name: "Hina Mincho",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "8395fafa0c2721b4b5c274031e1336fea0f703d908b175ee21f8ba2f1ad566a0"
	},
	{
		id: "ShipporiMinchoB1",
		name: "Shippori Mincho B1",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "89403e4b2a9ca0db9f832b893cfbfd90506c7c674cd640ba8a0ee128c34de7a4"
	},
	{
		id: "SawarabiMincho",
		name: "Sawarabi Mincho",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "1f27e6b0c2543a311c31d2ba3e895e50028069bd24b5e0d20a5b6e0a0b03e9c4"
	},
	{
		id: "KaiseiDecol",
		name: "Kaisei Decol",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "fb9202b97944fa00b5f145ad4701def5c306bcd0d26407917baef9e01b042056"
	},
	{
		id: "KaiseiOpti",
		name: "Kaisei Opti",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "990cfb1fb00f311c8975c2c5f4778b2fe5462fd5eabf0884828a323dad3f18c0"
	},
	{
		id: "KaiseiTokumin",
		name: "Kaisei Tokumin",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "3fbdbec539369aed11bb1fa0cdda1d19ea246e795107357383dfa561848a427d"
	},
	{
		id: "KaiseiHarunoUmi",
		name: "Kaisei HarunoUmi",
		category: "明朝",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "176e2dac3ffb1659dd85c90666a3ee19d2bb4fce8a8a2315fe630625ac5ab6a7"
	},
	{
		id: "ZenKakuGothicAntique",
		name: "Zen Kaku Gothic Antique",
		category: "ゴシック",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "e79b874ef1ae0cfe5b9d750f5990d408874300b17c7a02cb6e86e73a14a33005"
	},
	{
		id: "MPLUS1p",
		name: "M PLUS 1p",
		category: "ゴシック",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "2f294ad496432b1608f070d310e3aa2adcf1de4af429f4901df97ec4bd361ed1"
	},
	{
		id: "MPLUS2",
		name: "M PLUS 2",
		category: "ゴシック",
		lang: "ja",
		min: 100,
		max: 900,
		hash: "2e4f45c2391355fb03195da4854ffbe85fea49bfdff5cc51020238083af6b75c"
	},
	{
		id: "SawarabiGothic",
		name: "Sawarabi Gothic",
		category: "ゴシック",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "04f2f9111bb69cb8d3706c27b44879c2c0fac593a11edf5cfe8cec1efc92c789"
	},
	{
		id: "BIZUDPGothic",
		name: "BIZ UDPGothic",
		category: "ゴシック",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "258d7156c165f2ff774b6efee637c22c3b950de0d8a10e501137061bc8085d01"
	},
	{
		id: "MPLUSRounded1c",
		name: "M PLUS Rounded 1c",
		category: "丸文字",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "fd003ca21668b7f1ab5665accd1a785587b75e18b8edff65c663fa6facefd882"
	},
	{
		id: "YujiBoku",
		name: "Yuji Boku",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "94fda16384f3bdac24376a000c57e99abfa314961bd89ef27badfb7410322003"
	},
	{
		id: "YujiMai",
		name: "Yuji Mai",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "05d83b65204a5de6fc34c222057fc082f8c6e2e44c05a0d28f4189b3e54c54c2"
	},
	{
		id: "KleeOne",
		name: "Klee One",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "bf4063f030cc2ae6adf0a11424a1888e5c0eb4438f1f6d02f52294af868e9b3a"
	},
	{
		id: "Yomogi",
		name: "Yomogi",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "ec280f473a03187292905618f24fdb08a6dcbf8620b52637e3b589fe745259b9"
	},
	{
		id: "HachiMaruPop",
		name: "Hachi Maru Pop",
		category: "筆・手書き",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "78408910c8f1a2f174a279cbc1484b48b71780039eba3fe1be2bfcc5d4df3f98"
	},
	{
		id: "DelaGothicOne",
		name: "Dela Gothic One",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "4ff87a0965f1b0505e5a2c58424bc6ad3cff27e56a82f21c2fc9d6b0e3857ee2"
	},
	{
		id: "RampartOne",
		name: "Rampart One",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "a4c60ee835175fa147eb483fac0dd8ff9007c37884ef77af86b0a868fa554d49"
	},
	{
		id: "RocknRollOne",
		name: "RocknRoll One",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "dc0f5ff975851827f63f2c6bfed128ffbca14b6399a10fb5e1711215c0108526"
	},
	{
		id: "ReggaeOne",
		name: "Reggae One",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "aebe62598732d76036f30ec11bb0ec5f68938e373a06d1b4ceb6b9cf1abf3db2"
	},
	{
		id: "DotGothic16",
		name: "DotGothic16",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "3ad9af88726d42b40f7f365f0dcac785af73cf20ea6f1d5b44e57cc21150b8f1"
	},
	{
		id: "Stick",
		name: "Stick",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "0e582d72b5125c7847d1c46b658333194f7a3f70bfa210d2f8cae1a596a17857"
	},
	{
		id: "TrainOne",
		name: "Train One",
		category: "装飾・レトロ",
		lang: "ja",
		min: 400,
		max: 400,
		hash: "07d67ad14231a4a41f0ee501b14bd6f9c7a9beada5ee6af2924114863a034623"
	},
	{
		id: "Cinzel",
		name: "Cinzel",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 900,
		hash: "f4d83d34d1f6c741193e4acf4b3dff9531e5a67b6aa65228d00a7db72a4e0f34"
	},
	{
		id: "CormorantGaramond",
		name: "Cormorant Garamond",
		category: "クラシカル",
		lang: "en",
		min: 300,
		max: 700,
		hash: "b20b7d9626dd956b2c5e558692ad328b1f19e3275e2782db4fa07670d83f35e0"
	},
	{
		id: "PlayfairDisplay",
		name: "Playfair Display",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 900,
		hash: "c40f2293766a503bc70cce9e512ef844a4ccb7cbcde792fe2ea31d191917d8d6"
	},
	{
		id: "BodoniModa",
		name: "Bodoni Moda",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 900,
		hash: "550f5e34ee0a828d7941b1fe9bc58b34e5260d3f33a61532e6d0a0114e79a5cf"
	},
	{
		id: "LibreBaskerville",
		name: "Libre Baskerville",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 700,
		hash: "05a95421961341c5b2556285e8415df9db27dab4f4abe22b446b3c6a8b916c5d"
	},
	{
		id: "EBGaramond",
		name: "EB Garamond",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 800,
		hash: "ef9512f92f6d579e5dc75af59a5a4b1b8b47d2eda89e00b954d44520e5369027"
	},
	{
		id: "CrimsonText",
		name: "Crimson Text",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 400,
		hash: "48e6c5d5ad1d01599d374ecb817e15890d1feb3b8a3a88e527d44c90389e1f06"
	},
	{
		id: "Spectral",
		name: "Spectral",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 400,
		hash: "c89021dc20720c8d0dcf40b0b2f6e00c13665fa8041717f581396f51b8c78f5d"
	},
	{
		id: "DMSerifDisplay",
		name: "DM Serif Display",
		category: "クラシカル",
		lang: "en",
		min: 400,
		max: 400,
		hash: "8cc3643535edf039aa5d95440a8542735e9197e4f4b8d9303e980fefbf5ab616"
	},
	{
		id: "Allura",
		name: "Allura",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 400,
		hash: "9c142b2e515832c0dfc4ff8b8ea18f40314943bf937b72e2b23c4661bac14cc6"
	},
	{
		id: "DancingScript",
		name: "Dancing Script",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 700,
		hash: "21808625578fe8d8cd10cb684be546dca077b27cd03a53a2f1ec11dc743c924c"
	},
	{
		id: "Parisienne",
		name: "Parisienne",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 400,
		hash: "bc9ee17f022e20bc700797e5f557d14bfa43af0c98d9e6c9c5c1ca4ec7aacd57"
	},
	{
		id: "Sacramento",
		name: "Sacramento",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 400,
		hash: "9341fda10adbfeb7efc94302b34507a3e227d7e7f5c432df3f5ac8753ff73d24"
	},
	{
		id: "PinyonScript",
		name: "Pinyon Script",
		category: "筆記体",
		lang: "en",
		min: 400,
		max: 400,
		hash: "4aab130a6ed27f8b8117738c84a5602edf9300cdcc0651a9a65bf96f451ac29a"
	},
	{
		id: "UnifrakturMaguntia",
		name: "UnifrakturMaguntia",
		category: "ゴシック",
		lang: "en",
		min: 400,
		max: 400,
		hash: "d64afc0547059dd2e4a78da48bda0aba0a9901be58c7f8c201a8b2b6b4492cc8"
	},
	{
		id: "PirataOne",
		name: "Pirata One",
		category: "ゴシック",
		lang: "en",
		min: 400,
		max: 400,
		hash: "5347a2e155589ecf667d4b766613c8ee003edde9f83717fd24c09599a4b1ecc0"
	},
	{
		id: "MedievalSharp",
		name: "MedievalSharp",
		category: "ゴシック",
		lang: "en",
		min: 500,
		max: 500,
		hash: "74cb2e6738bd7703adf120802f68fba0c9ddb9147a08e6847f1005b1e55df5a5"
	},
	{
		id: "BebasNeue",
		name: "Bebas Neue",
		category: "モダン",
		lang: "en",
		min: 400,
		max: 400,
		hash: "08e4623805102d819f58601e46e345648846075e363b2ceb23313c2d1c83ec73"
	},
	{
		id: "Oswald",
		name: "Oswald",
		category: "モダン",
		lang: "en",
		min: 200,
		max: 700,
		hash: "5b38c246e255a12f5712d640d56bcced0472466fc68983d2d0410ec0457c2817"
	},
	{
		id: "Inter",
		name: "Inter",
		category: "モダン",
		lang: "en",
		min: 100,
		max: 900,
		hash: "29160a80ff49ddcab2c97711247e08b1fab27a484a329ce8b813d820dc559031"
	},
	{
		id: "Raleway",
		name: "Raleway",
		category: "モダン",
		lang: "en",
		min: 100,
		max: 900,
		hash: "8bbcc3eb8275c388f4bcd998832f8a4b943eadbaf6a595205312774b5951aefb"
	},
	{
		id: "Poppins",
		name: "Poppins",
		category: "モダン",
		lang: "en",
		min: 400,
		max: 400,
		hash: "7e65201e9b79159e2300267cc885e16c8dcef2424cdfa09a29bfb0980a94a7ba"
	},
	{
		id: "Rajdhani",
		name: "Rajdhani",
		category: "SF・レトロ",
		lang: "en",
		min: 400,
		max: 400,
		hash: "6e1fc228a8318251a6e569502ec57bac1e4656c582f92f59ccecc4688e039b98"
	},
	{
		id: "Audiowide",
		name: "Audiowide",
		category: "SF・レトロ",
		lang: "en",
		min: 400,
		max: 400,
		hash: "c7c0f2b0f6fad8c623e31772ce79f94a4edb9321ffce9fce978ea892d20ae730"
	},
	{
		id: "SpaceMono",
		name: "Space Mono",
		category: "SF・レトロ",
		lang: "en",
		min: 400,
		max: 400,
		hash: "95837e182baeeada83368f7748db28357f0a1b75c6b84ff7065b5edf933c8e18"
	},
	{
		id: "PressStart2P",
		name: "Press Start 2P",
		category: "SF・レトロ",
		lang: "en",
		min: 400,
		max: 400,
		hash: "034c77f1f05ec89421e4a63f0e3a4ca1ecf852cc6d2bf611f126f275728e017d"
	}
], Pa = j().regex(/^#[a-fA-F0-9]{6}$/), Fa = (e, t = 0) => Ki().min(t).max(e), Ia = (e) => j().refine((t) => Na.some((n) => n.id === t && n.lang === e)), La = N({
	bg: Pa,
	main: Pa,
	sub: Pa,
	accent: Pa,
	body: Pa,
	title: Ia("ja"),
	heading: Ia("ja"),
	copy: Ia("ja"),
	latin: Ia("en"),
	style: Fa(30),
	frame: Fa(20),
	rule: Fa(55, 36),
	fx: Fa(100),
	pattern: Fa(180, 161).or(la(0)),
	tone: Fa(6),
	space: Fa(15),
	gap: Fa(8)
}), Ra = [
	"配色",
	"書体",
	"文字装飾",
	"画像加工",
	"効果",
	"飾り枠・罫線",
	"背景模様",
	"余白・間隔"
], za = P([
	"題",
	"見",
	"文",
	"名",
	"人",
	"台",
	"画",
	"問",
	"答",
	"線",
	"帯",
	"関",
	"欄"
]), Ba = N({
	slots: M(N({
		r: za,
		x: Wi().min(-100).max(200),
		y: Wi().min(-100).max(200),
		w: Wi().positive().max(300),
		h: Wi().positive().max(300),
		a: Wi().min(-360).max(360),
		mode: P([
			"",
			"縦",
			"弧",
			"円",
			"斜",
			"門",
			"角",
			"吹",
			"紙",
			"全",
			"流",
			"花",
			"菱",
			"波"
		])
	})).max(150),
	auto: Ji()
}), Va = N({
	title: j().max(180),
	heading: j().max(180).optional(),
	questions: j().max(2e3).optional(),
	answers: j().max(2e3).optional(),
	relations: j().max(2e3).optional(),
	intro: j().max(2e3),
	cast: M(N({
		portrait: j().regex(/^img_[a-f0-9]{64}$/).optional(),
		name: j().max(180),
		fields: M(j().max(500)).max(50),
		quote: j().max(2e3)
	})).max(50)
}), Ha = N({
	role: za.optional(),
	index: Fa(299).optional(),
	owner: P([
		"frame",
		"fx",
		"pattern",
		"rule",
		"structure"
	]).optional(),
	fixed: Ji().optional(),
	private: Ji().optional(),
	parked: Ji().optional(),
	prior: Ji().optional()
}), Ua = [
	"四角形",
	"角丸四角形",
	"円",
	"楕円",
	"三角形",
	"菱形",
	"五角形",
	"六角形",
	"八角形",
	"星",
	"ハート",
	"直線",
	"矢印",
	"曲線",
	"波線",
	"十字",
	"三日月",
	"リング",
	"扇形",
	"多角形",
	"自由形状"
], Wa = [
	"なし",
	"単色",
	"グラデーション",
	"金属光沢",
	"市松",
	"星柄"
], Ga = [
	"左上",
	"上",
	"右上",
	"左",
	"中央",
	"右",
	"左下",
	"下",
	"右下"
], Ka = (e, t) => Wi().min(e).max(t), qa = Ka(0, 100), Ja = Ji(), Ya = j().regex(/^#[a-fA-F0-9]{6}$/), Xa = N({
	shape: P(Ua),
	sides: Ki().min(3).max(32),
	radius: Ka(0, 500),
	sweep: Ka(1, 359),
	bend: Ka(-100, 100),
	depth: Ka(5, 95),
	points: M(oa([qa, qa])).min(3).max(150)
}), Za = [
	"なし",
	"丸",
	"菱形",
	"星",
	"月"
], Qa = Xa.extend({
	id: j().max(32),
	version: la(1),
	source: j().max(80),
	paint: P(Wa),
	edge: P([
		"なし",
		"単色",
		"グラデーション",
		"金属光沢"
	]),
	color: Ya,
	second: Ya,
	ink: Ya,
	accent: Ya,
	fillOpacity: qa,
	width: Ka(.25, 90),
	line: P([
		"実線",
		"点線",
		"破線",
		"二重線"
	]),
	cap: P([
		"butt",
		"round",
		"square"
	]),
	pad: Ka(0, 500),
	part: Ka(2, 800),
	gap: Ka(0, 500),
	direction: Ka(-180, 180),
	ox: Ka(-500, 500),
	oy: Ka(-500, 500),
	flipX: Ja,
	flipY: Ja,
	shade: Ka(0, 80),
	glow: Ka(0, 80),
	blur: Ka(0, 32),
	dark: Ya,
	light: Ya,
	corners: oa([
		Ja,
		Ja,
		Ja,
		Ja
	]),
	repeat: Ja,
	start: P(Za),
	end: P(Za),
	mid: P(Za),
	symbol: P([
		"なし",
		"星",
		"月",
		"王冠",
		"花"
	]),
	rim: Ja,
	band: Ja,
	around: j().max(48),
	txt: Ya,
	tail: P([
		"下",
		"上",
		"左",
		"右",
		"なし"
	]),
	at: qa,
	target: j().max(80),
	anchor: P(Ga),
	dx: Ka(-32e3, 32e3),
	dy: Ka(-32e3, 32e3),
	margin: Ka(-1e3, 1e3),
	follow: P([
		"移動とサイズ",
		"移動のみ",
		"サイズのみ"
	])
}), $a = (e) => [
	"直線",
	"曲線",
	"波線"
].includes(e), eo = {
	id: "",
	version: 1,
	shape: "四角形",
	sides: 7,
	radius: 24,
	sweep: 120,
	bend: 65,
	depth: 46,
	points: [
		[4, 22],
		[53, 2],
		[92, 31],
		[72, 50],
		[98, 94],
		[24, 88],
		[34, 53]
	],
	source: "",
	paint: "単色",
	edge: "単色",
	color: "#15344c",
	second: "#72b1b2",
	ink: "#ffe4a3",
	accent: "#b77a37",
	fillOpacity: 100,
	width: 3,
	line: "実線",
	cap: "round",
	pad: 6,
	part: 72,
	gap: 36,
	direction: 65,
	ox: 0,
	oy: 0,
	flipX: !1,
	flipY: !1,
	shade: 0,
	glow: 0,
	blur: 0,
	dark: "#100a1c",
	light: "#fff1a8",
	corners: [
		!0,
		!0,
		!0,
		!0
	],
	repeat: !0,
	start: "菱形",
	end: "菱形",
	mid: "星",
	symbol: "なし",
	rim: !0,
	band: !1,
	around: "STELLA   •   NOCTIS",
	txt: "#fff3cf",
	tail: "下",
	at: 28,
	target: "",
	anchor: "中央",
	dx: 0,
	dy: 0,
	margin: 0,
	follow: "移動とサイズ"
}, to = (e) => e.startsWith("DC") && [
	63,
	64,
	65,
	68,
	90,
	114,
	121,
	137,
	138,
	139,
	140,
	141,
	142,
	144,
	149,
	150
].includes(Number(e.slice(2)));
function F(e, t, n, r, i, a, o, s = {}, c = "") {
	let l = Qa.parse({
		...eo,
		around: r === "badge" ? eo.around : "",
		...s,
		id: e
	}), u = [
		t,
		n,
		...o.split(" ")
	];
	return {
		id: e,
		category: t,
		name: n,
		kind: r,
		w: i,
		h: a,
		parts: o.split(" "),
		tags: u,
		parameters: [
			"flipX",
			"flipY",
			"shade",
			"glow",
			"blur",
			"target",
			"anchor",
			"dx",
			"dy",
			"follow",
			"margin",
			...["pattern", "asset"].includes(r) ? [] : [
				"edge",
				"width",
				"ink",
				"accent",
				"direction"
			],
			...![
				"corner",
				"rule",
				"pattern",
				"asset"
			].includes(r) && !$a(l.shape) && !to(e) ? [
				"paint",
				"color",
				"second",
				"fillOpacity"
			] : [],
			...{
				shape: [
					"line",
					...$a(l.shape) ? ["cap"] : [
						"part",
						"gap",
						"ox",
						"oy"
					],
					...{
						角丸四角形: ["radius"],
						星: ["sides", "depth"],
						自由形状: ["points"],
						扇形: ["sweep"],
						多角形: ["sides"],
						波線: ["sides", "bend"],
						曲線: ["bend"],
						矢印: ["depth"],
						十字: ["depth"],
						リング: ["depth"],
						三日月: ["depth"]
					}[l.shape] ?? []
				],
				rule: [
					"line",
					"part",
					"gap",
					"mid",
					"start",
					"end",
					"repeat"
				],
				frame: [
					"radius",
					"pad",
					...e === "DC013" ? [] : [
						"corners",
						"part",
						"repeat",
						"gap"
					]
				],
				corner: [
					"pad",
					"corners",
					"part"
				],
				badge: [
					"symbol",
					"around",
					"txt",
					"rim",
					"band"
				],
				card: [
					"pad",
					"txt",
					"tail",
					"at",
					"part",
					...e === "DC154" ? [] : ["radius"]
				],
				pattern: [
					"part",
					"gap",
					"direction",
					"ox",
					"oy",
					"color",
					"second"
				],
				ribbon: e === "DC072" ? ["part"] : e === "DC079" ? ["radius"] : [],
				gear: ["sides"],
				asset: ["source"],
				gem: [],
				vine: [],
				fan: []
			}[r]
		],
		initial: l,
		text: c,
		version: 1,
		thumbnail: "canvas:" + e,
		license: r === "asset" ? "利用者管理" : "工房オリジナル",
		schema: Qa
	};
}
var no = {
	edge: "金属光沢",
	paint: "なし"
}, ro = (e, t, n, r = "下", i = {}) => F("DC" + e, "吹き出し", t, "card", 480, 132, "会話 セリフ 自動伸縮 AIチャット", {
	ink: "#345571",
	color: "#f9f5ea",
	txt: "#14324b",
	pad: 26,
	part: 38,
	tail: r,
	...i
}, n), io = [
	...Ua.map((e, t) => F("SH" + String(t + 1).padStart(3, "0"), "基本図形", e, "shape", 300, $a(e) ? 90 : 240, "ベクター マスク", {
		shape: e,
		sides: e === "星" ? 5 : 7,
		paint: $a(e) ? "なし" : "グラデーション",
		color: "#16867e",
		second: "#254972",
		ink: $a(e) ? "#d19c52" : "#ffdea1",
		width: $a(e) ? 7 : 3
	})),
	F("DC001", "飾り枠", "アンティーク", "frame", 688, 888, "唐草 二重線 金 縁", no),
	F("DC002", "飾り枠", "ゴシック", "frame", 668, 880, "尖塔 百合 紋様", {
		...no,
		ink: "#e2d5f4",
		accent: "#766093",
		part: 98
	}),
	F("DC013", "飾り枠", "二重枠", "frame", 690, 930, "二重線 ミニマル", {
		...no,
		repeat: !1
	}),
	F("DC021", "コーナー装飾", "唐草", "corner", 640, 640, "植物 渦巻 四隅", {
		...no,
		part: 124
	}),
	F("DC036", "装飾罫線", "直線罫", "rule", 580, 54, "直線 見出し", {
		...no,
		start: "なし",
		end: "なし",
		mid: "なし",
		repeat: !1,
		part: 26
	}),
	F("DC041", "装飾罫線", "宝石罫", "rule", 600, 76, "ダイヤ 反復", {
		...no,
		mid: "菱形",
		start: "丸",
		end: "丸",
		part: 50
	}),
	F("DC042", "装飾罫線", "月星罫", "rule", 620, 80, "三日月 星 夜空", {
		...no,
		mid: "月",
		start: "星",
		end: "星",
		part: 55
	}),
	F("DC057", "紋章・エンブレム", "盾", "badge", 300, 336, "王冠 イニシャル リボン", {
		edge: "金属光沢",
		symbol: "王冠",
		band: !0,
		paint: "グラデーション",
		second: "#36132d"
	}, "A"),
	F("DC070", "紋章・エンブレム", "円形メダリオン", "badge", 300, 300, "紋章 星 周囲文字", {
		edge: "金属光沢",
		symbol: "星"
	}, "S"),
	F("DC072", "リボン・ラベル", "折り返し帯", "ribbon", 480, 102, "帯 見出し 折り", {
		paint: "グラデーション",
		color: "#7f1d39",
		second: "#c85b54",
		part: 52
	}),
	F("DC079", "リボン・ラベル", "角丸ラベル", "ribbon", 380, 94, "ラベル 見出し ミニマル"),
	F("DC087", "封蝋・スタンプ", "不規則封蝋", "badge", 260, 260, "蝋 滴 手紙 刻印", {
		paint: "グラデーション",
		color: "#ad283f",
		second: "#460822",
		ink: "#fd947c",
		accent: "#891a22",
		around: "CORRESPONDANCE"
	}, "R"),
	F("DC091", "封蝋・スタンプ", "機密印", "badge", 320, 190, "印 スタンプ 極秘", {
		paint: "なし",
		ink: "#ad2432",
		txt: "#ad2432",
		around: "CLASSIFIED",
		width: 5
	}, "機密"),
	F("DC100", "植物装飾", "月桂樹", "vine", 300, 380, "葉 枝 月桂冠", {
		paint: "グラデーション",
		color: "#8cae83",
		second: "#30594f",
		width: 2
	}),
	F("DC111", "宝石・アクセサリー", "ダイヤ", "gem", 280, 220, "カット 結晶 光沢", {
		paint: "グラデーション",
		color: "#41e8de",
		second: "#25296e",
		width: 2
	}),
	F("DC124", "和風装飾", "扇", "fan", 360, 230, "和柄 日の出 扇子", {
		paint: "グラデーション",
		color: "#8a1924",
		second: "#e98659",
		width: 2
	}),
	F("DC136", "機械・SF装飾", "歯車", "gear", 260, 260, "金属 機関 ギア", {
		paint: "金属光沢",
		color: "#9eaeb8",
		second: "#304055",
		ink: "#142c41",
		sides: 14
	}),
	ro(151, "丸型", "この物語を、あなたに。", "下", { radius: 60 }),
	ro(153, "思考", "もしも、あの日に戻れたら…"),
	ro(154, "叫び", "待って！", "下", {
		ink: "#75232c",
		color: "#fff0a9",
		pad: 38
	}),
	ro(157, "チャット左", "今夜、星を見に行こう。", "左", { at: 54 }),
	ro(158, "チャット右", "うん、いつもの場所で。", "右", {
		color: "#bde7dc",
		at: 54
	}),
	ro(159, "セリフ引用カード", "「君にだけ、話したいことがある」", "なし", {
		color: "#173650",
		ink: "#d4ac67",
		txt: "#fff3db",
		pad: 38
	}),
	ro(160, "一問一答", "Q. どこへ行くの？\nA. 湖の向こう側へ。", "なし", {
		color: "#eff5f8",
		ink: "#31787b",
		pad: 30
	}),
	F("DC163", "背景模様", "市松", "pattern", 620, 740, "格子 和柄 タイル", {
		part: 44,
		gap: 0
	}),
	F("DC170", "背景模様", "星柄", "pattern", 620, 740, "星 夜空 タイル", {
		part: 22,
		gap: 32,
		second: "#edbe72"
	}),
	F("DC003", "飾り枠", "バロック", "frame", 680, 880, "飾り枠 バロック アンティーク", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC004", "飾り枠", "ロココ", "frame", 680, 880, "飾り枠 ロココ アンティーク", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC005", "飾り枠", "アールヌーヴォー", "frame", 680, 880, "飾り枠 アールヌーヴォー アンティーク", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC006", "飾り枠", "アールデコ", "frame", 680, 880, "飾り枠 アールデコ アンティーク", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC007", "飾り枠", "レース", "frame", 680, 880, "飾り枠 レース 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7,
		ink: "#fff6e5",
		accent: "#b8a794"
	}, ""),
	F("DC008", "飾り枠", "薔薇", "frame", 680, 880, "飾り枠 薔薇 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7,
		ink: "#ffc4cf",
		accent: "#d35072"
	}, ""),
	F("DC009", "飾り枠", "蔦", "frame", 680, 880, "飾り枠 蔦 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC010", "飾り枠", "桜", "frame", 680, 880, "飾り枠 桜 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7,
		ink: "#ffc4cf",
		accent: "#d35072"
	}, ""),
	F("DC011", "飾り枠", "月星", "frame", 680, 880, "飾り枠 月星 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC012", "飾り枠", "宝石", "frame", 680, 880, "飾り枠 宝石 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC014", "飾り枠", "アーチ", "frame", 680, 880, "飾り枠 アーチ 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC015", "飾り枠", "和風", "frame", 680, 880, "飾り枠 和風 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC016", "飾り枠", "組紐", "frame", 680, 880, "飾り枠 組紐 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC017", "飾り枠", "金属", "frame", 680, 880, "飾り枠 金属 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7,
		ink: "#97faff",
		accent: "#427185"
	}, ""),
	F("DC018", "飾り枠", "SF", "frame", 680, 880, "飾り枠 SF 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7,
		ink: "#97faff",
		accent: "#427185"
	}, ""),
	F("DC019", "飾り枠", "フィルム", "frame", 680, 880, "飾り枠 フィルム 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC020", "飾り枠", "手書き", "frame", 680, 880, "飾り枠 手書き 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 116,
		gap: 23,
		radius: 7
	}, ""),
	F("DC022", "コーナー装飾", "薔薇", "corner", 680, 880, "コーナー装飾 薔薇 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7,
		ink: "#ffc4cf",
		accent: "#d35072"
	}, ""),
	F("DC023", "コーナー装飾", "百合", "corner", 680, 880, "コーナー装飾 百合 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC024", "コーナー装飾", "桜", "corner", 680, 880, "コーナー装飾 桜 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7,
		ink: "#ffc4cf",
		accent: "#d35072"
	}, ""),
	F("DC025", "コーナー装飾", "蔦", "corner", 680, 880, "コーナー装飾 蔦 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC026", "コーナー装飾", "月桂樹", "corner", 680, 880, "コーナー装飾 月桂樹 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC027", "コーナー装飾", "羽根", "corner", 680, 880, "コーナー装飾 羽根 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC028", "コーナー装飾", "レース", "corner", 680, 880, "コーナー装飾 レース 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7,
		ink: "#fff6e5",
		accent: "#b8a794"
	}, ""),
	F("DC029", "コーナー装飾", "宝石", "corner", 680, 880, "コーナー装飾 宝石 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC030", "コーナー装飾", "幾何学", "corner", 680, 880, "コーナー装飾 幾何学 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC031", "コーナー装飾", "アールデコ", "corner", 680, 880, "コーナー装飾 アールデコ 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC032", "コーナー装飾", "雲", "corner", 680, 880, "コーナー装飾 雲 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC033", "コーナー装飾", "水引", "corner", 680, 880, "コーナー装飾 水引 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC034", "コーナー装飾", "金属", "corner", 680, 880, "コーナー装飾 金属 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7
	}, ""),
	F("DC035", "コーナー装飾", "回路", "corner", 680, 880, "コーナー装飾 回路 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 158,
		gap: 23,
		radius: 7,
		ink: "#97faff",
		accent: "#427185"
	}, ""),
	F("DC037", "装飾罫線", "二重線", "rule", 606, 90, "装飾罫線 二重線 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし",
		line: "二重線",
		repeat: !1
	}, ""),
	F("DC038", "装飾罫線", "点線", "rule", 606, 90, "装飾罫線 点線 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし",
		line: "点線",
		repeat: !1
	}, ""),
	F("DC039", "装飾罫線", "波線", "rule", 606, 90, "装飾罫線 波線 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC040", "装飾罫線", "クラシカル曲線", "rule", 606, 90, "装飾罫線 クラシカル曲線 アンティーク", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC043", "装飾罫線", "桜", "rule", 606, 90, "装飾罫線 桜 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC044", "装飾罫線", "薔薇", "rule", 606, 90, "装飾罫線 薔薇 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC045", "装飾罫線", "蔦", "rule", 606, 90, "装飾罫線 蔦 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC046", "装飾罫線", "レース", "rule", 606, 90, "装飾罫線 レース 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC047", "装飾罫線", "水引", "rule", 606, 90, "装飾罫線 水引 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC048", "装飾罫線", "組紐", "rule", 606, 90, "装飾罫線 組紐 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC049", "装飾罫線", "魔法陣", "rule", 606, 90, "装飾罫線 魔法陣 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC050", "装飾罫線", "回路", "rule", 606, 90, "装飾罫線 回路 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC051", "装飾罫線", "フィルム", "rule", 606, 90, "装飾罫線 フィルム 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC052", "装飾罫線", "ハート", "rule", 606, 90, "装飾罫線 ハート 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC053", "装飾罫線", "羽根", "rule", 606, 90, "装飾罫線 羽根 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC054", "装飾罫線", "鍵", "rule", 606, 90, "装飾罫線 鍵 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC055", "装飾罫線", "真珠", "rule", 606, 90, "装飾罫線 真珠 意匠", {
		width: 3,
		paint: "なし",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		part: 60,
		gap: 35,
		mid: "なし"
	}, ""),
	F("DC056", "紋章・エンブレム", "王冠", "badge", 320, 320, "紋章・エンブレム 王冠 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC058", "紋章・エンブレム", "月桂冠", "badge", 320, 320, "紋章・エンブレム 月桂冠 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC059", "紋章・エンブレム", "翼", "badge", 320, 320, "紋章・エンブレム 翼 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC060", "紋章・エンブレム", "剣", "badge", 320, 320, "紋章・エンブレム 剣 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC061", "紋章・エンブレム", "獅子風", "badge", 320, 320, "紋章・エンブレム 獅子風 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC062", "紋章・エンブレム", "鷲風", "badge", 320, 320, "紋章・エンブレム 鷲風 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC063", "紋章・エンブレム", "星", "badge", 320, 320, "紋章・エンブレム 星 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC064", "紋章・エンブレム", "月", "badge", 320, 320, "紋章・エンブレム 月 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC065", "紋章・エンブレム", "太陽", "badge", 320, 320, "紋章・エンブレム 太陽 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC066", "紋章・エンブレム", "花", "badge", 320, 320, "紋章・エンブレム 花 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC067", "紋章・エンブレム", "鍵", "badge", 320, 320, "紋章・エンブレム 鍵 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC068", "紋章・エンブレム", "百合紋風", "badge", 320, 320, "紋章・エンブレム 百合紋風 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC069", "紋章・エンブレム", "双翼盾", "badge", 320, 320, "紋章・エンブレム 双翼盾 王宮", {
		width: 4,
		paint: "グラデーション",
		color: "#254a60",
		second: "#142637",
		edge: "金属光沢",
		around: ""
	}, ""),
	F("DC071", "リボン・ラベル", "直線帯", "ribbon", 530, 140, "リボン・ラベル 直線帯 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC073", "リボン・ラベル", "曲線リボン", "ribbon", 530, 140, "リボン・ラベル 曲線リボン 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC074", "リボン・ラベル", "斜め帯", "ribbon", 530, 140, "リボン・ラベル 斜め帯 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC075", "リボン・ラベル", "二股帯", "ribbon", 530, 140, "リボン・ラベル 二股帯 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC076", "リボン・ラベル", "タグ", "ribbon", 530, 140, "リボン・ラベル タグ 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC077", "リボン・ラベル", "付箋", "ribbon", 530, 270, "リボン・ラベル 付箋 意匠", {
		width: 1,
		paint: "グラデーション",
		color: "#fff6bf",
		second: "#e8b689",
		edge: "金属光沢",
		ink: "#b38243"
	}, ""),
	F("DC078", "リボン・ラベル", "見出しラベル", "ribbon", 530, 140, "リボン・ラベル 見出しラベル 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC080", "リボン・ラベル", "旗", "ribbon", 530, 140, "リボン・ラベル 旗 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC081", "リボン・ラベル", "下げ札", "ribbon", 530, 140, "リボン・ラベル 下げ札 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC082", "リボン・ラベル", "マスキングテープ", "ribbon", 530, 86, "リボン・ラベル マスキングテープ 意匠", {
		width: 1,
		paint: "グラデーション",
		color: "#fff6bf",
		second: "#e8b689",
		edge: "金属光沢",
		ink: "#b38243"
	}, ""),
	F("DC083", "リボン・ラベル", "フィルムラベル", "ribbon", 530, 140, "リボン・ラベル フィルムラベル 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC084", "リボン・ラベル", "章番号札", "ribbon", 530, 140, "リボン・ラベル 章番号札 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC085", "リボン・ラベル", "吹き出しタグ", "ribbon", 530, 140, "リボン・ラベル 吹き出しタグ 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#af485d",
		second: "#572037",
		edge: "金属光沢"
	}, ""),
	F("DC086", "封蝋・スタンプ", "円形封蝋", "badge", 320, 320, "封蝋・スタンプ 円形封蝋 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, ""),
	F("DC088", "封蝋・スタンプ", "楕円封蝋", "badge", 416, 320, "封蝋・スタンプ 楕円封蝋 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, ""),
	F("DC089", "封蝋・スタンプ", "花形封蝋", "badge", 320, 320, "封蝋・スタンプ 花形封蝋 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, ""),
	F("DC090", "封蝋・スタンプ", "消印", "badge", 416, 320, "封蝋・スタンプ 消印 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, "POST"),
	F("DC092", "封蝋・スタンプ", "警告印", "badge", 416, 320, "封蝋・スタンプ 警告印 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, "警告"),
	F("DC093", "封蝋・スタンプ", "承認印", "badge", 416, 320, "封蝋・スタンプ 承認印 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, "承認"),
	F("DC094", "封蝋・スタンプ", "角印", "badge", 320, 320, "封蝋・スタンプ 角印 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, "秘"),
	F("DC095", "封蝋・スタンプ", "丸印", "badge", 320, 320, "封蝋・スタンプ 丸印 意匠", {
		width: 4,
		paint: "グラデーション",
		color: "#ad3141",
		second: "#581627",
		edge: "金属光沢",
		around: "",
		ink: "#ffd5ad",
		accent: "#cf797b"
	}, "印"),
	F("DC096", "植物装飾", "薔薇", "vine", 280, 280, "植物装飾 薔薇 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#f6a8ab",
		second: "#991535",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC097", "植物装飾", "桜", "vine", 280, 280, "植物装飾 桜 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#f6a8ab",
		second: "#991535",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC098", "植物装飾", "蔦", "vine", 280, 280, "植物装飾 蔦 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#86bc8b",
		second: "#16473b",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC099", "植物装飾", "百合", "vine", 280, 280, "植物装飾 百合 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#fffcee",
		second: "#dda668",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC101", "植物装飾", "藤", "vine", 280, 280, "植物装飾 藤 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#e6c6ff",
		second: "#6e4ca0",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC102", "植物装飾", "彼岸花", "vine", 280, 280, "植物装飾 彼岸花 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#fc513b",
		second: "#a00522",
		edge: "金属光沢",
		ink: "#f76548",
		accent: "#de2e21"
	}, ""),
	F("DC103", "植物装飾", "椿", "vine", 280, 280, "植物装飾 椿 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#f6a8ab",
		second: "#991535",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC104", "植物装飾", "紫陽花", "vine", 280, 280, "植物装飾 紫陽花 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#e6c6ff",
		second: "#6e4ca0",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC105", "植物装飾", "紅葉", "vine", 280, 280, "植物装飾 紅葉 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#fbc944",
		second: "#c63422",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC106", "植物装飾", "銀杏", "vine", 280, 280, "植物装飾 銀杏 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#fbc944",
		second: "#c63422",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC107", "植物装飾", "オリーブ", "vine", 280, 280, "植物装飾 オリーブ ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#86bc8b",
		second: "#16473b",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC108", "植物装飾", "麦穂", "vine", 280, 280, "植物装飾 麦穂 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#86bc8b",
		second: "#16473b",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC109", "植物装飾", "シダ", "vine", 280, 280, "植物装飾 シダ ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#86bc8b",
		second: "#16473b",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC110", "植物装飾", "花束", "vine", 280, 280, "植物装飾 花束 ボタニカル", {
		width: 3,
		paint: "グラデーション",
		color: "#f6a8ab",
		second: "#991535",
		edge: "金属光沢",
		ink: "#ffebc6",
		accent: "#bc8751"
	}, ""),
	F("DC112", "宝石・アクセサリー", "涙滴宝石", "gem", 280, 280, "宝石・アクセサリー 涙滴宝石 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC113", "宝石・アクセサリー", "楕円宝石", "gem", 280, 280, "宝石・アクセサリー 楕円宝石 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC114", "宝石・アクセサリー", "結晶", "gem", 280, 280, "宝石・アクセサリー 結晶 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC115", "宝石・アクセサリー", "真珠", "gem", 280, 280, "宝石・アクセサリー 真珠 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC116", "宝石・アクセサリー", "真珠連", "gem", 530, 165, "宝石・アクセサリー 真珠連 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC117", "宝石・アクセサリー", "鎖", "gem", 530, 165, "宝石・アクセサリー 鎖 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC118", "宝石・アクセサリー", "ペンダント", "gem", 280, 280, "宝石・アクセサリー ペンダント 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC119", "宝石・アクセサリー", "指輪風", "gem", 280, 280, "宝石・アクセサリー 指輪風 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC120", "宝石・アクセサリー", "ブローチ", "gem", 280, 280, "宝石・アクセサリー ブローチ 意匠", {
		width: 3,
		paint: "グラデーション",
		color: "#70ffff",
		second: "#232777",
		edge: "金属光沢"
	}, ""),
	F("DC121", "和風装飾", "水引梅結び", "fan", 280, 280, "和風装飾 水引梅結び 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC122", "和風装飾", "水引あわじ結び", "fan", 280, 280, "和風装飾 水引あわじ結び 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC123", "和風装飾", "組紐", "fan", 490, 210, "和風装飾 組紐 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC125", "和風装飾", "折鶴", "fan", 280, 280, "和風装飾 折鶴 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC126", "和風装飾", "和傘", "fan", 280, 280, "和風装飾 和傘 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC127", "和風装飾", "雲", "fan", 490, 210, "和風装飾 雲 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC128", "和風装飾", "家紋風桜", "fan", 280, 280, "和風装飾 家紋風桜 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC129", "和風装飾", "家紋風桐", "fan", 280, 280, "和風装飾 家紋風桐 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC130", "和風装飾", "家紋風藤", "fan", 280, 280, "和風装飾 家紋風藤 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC131", "和風装飾", "家紋風月", "fan", 280, 280, "和風装飾 家紋風月 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC132", "和風装飾", "短冊", "fan", 155, 390, "和風装飾 短冊 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC133", "和風装飾", "巻物", "fan", 490, 210, "和風装飾 巻物 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC134", "和風装飾", "鈴", "fan", 280, 280, "和風装飾 鈴 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC135", "和風装飾", "御札風", "fan", 155, 390, "和風装飾 御札風 和柄", {
		width: 3,
		paint: "グラデーション",
		color: "#cb4641",
		second: "#702121",
		edge: "金属光沢"
	}, ""),
	F("DC137", "機械・SF装飾", "二重歯車", "gem", 280, 280, "機械・SF装飾 二重歯車 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC138", "機械・SF装飾", "回路", "gem", 480, 175, "機械・SF装飾 回路 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC139", "機械・SF装飾", "HUD枠", "gem", 280, 280, "機械・SF装飾 HUD枠 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC140", "機械・SF装飾", "照準風図形", "gem", 280, 280, "機械・SF装飾 照準風図形 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC141", "機械・SF装飾", "計器", "gem", 280, 280, "機械・SF装飾 計器 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC142", "機械・SF装飾", "バーコード風", "gem", 480, 175, "機械・SF装飾 バーコード風 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC143", "機械・SF装飾", "データラベル", "gem", 480, 175, "機械・SF装飾 データラベル 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC144", "機械・SF装飾", "六角セル", "gem", 280, 280, "機械・SF装飾 六角セル 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC145", "機械・SF装飾", "端子", "gem", 280, 280, "機械・SF装飾 端子 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC146", "機械・SF装飾", "金属板", "gem", 480, 175, "機械・SF装飾 金属板 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC147", "機械・SF装飾", "リベット", "gem", 280, 280, "機械・SF装飾 リベット 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC148", "機械・SF装飾", "警告帯", "gem", 480, 175, "機械・SF装飾 警告帯 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#ffce51",
		accent: "#f6a64d"
	}, ""),
	F("DC149", "機械・SF装飾", "軌道線", "gem", 280, 280, "機械・SF装飾 軌道線 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	F("DC150", "機械・SF装飾", "電波", "gem", 280, 280, "機械・SF装飾 電波 電脳", {
		width: 3,
		paint: "グラデーション",
		color: "#285b76",
		second: "#102b3f",
		edge: "金属光沢",
		ink: "#9dfaff",
		accent: "#438bb6"
	}, ""),
	ro(152, "角型", "これは、始まりの物語。", "下", { radius: 3 }),
	ro(155, "手書き", "ねえ、聞いて！", "下", { radius: 22 }),
	ro(156, "雲型", "夢の中で、また会おう。", "下", { radius: 36 }),
	F("DC161", "背景模様", "ダマスク", "pattern", 680, 840, "背景模様 ダマスク 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC162", "背景模様", "アーガイル", "pattern", 680, 840, "背景模様 アーガイル 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC164", "背景模様", "青海波", "pattern", 680, 840, "背景模様 青海波 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC165", "背景模様", "麻の葉", "pattern", 680, 840, "背景模様 麻の葉 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC166", "背景模様", "格子", "pattern", 680, 840, "背景模様 格子 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC167", "背景模様", "ドット", "pattern", 680, 840, "背景模様 ドット 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC168", "背景模様", "ストライプ", "pattern", 680, 840, "背景模様 ストライプ 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC169", "背景模様", "六角形", "pattern", 680, 840, "背景模様 六角形 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC171", "背景模様", "レース", "pattern", 680, 840, "背景模様 レース 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC172", "背景模様", "回路", "pattern", 680, 840, "背景模様 回路 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC173", "背景模様", "唐草", "pattern", 680, 840, "背景模様 唐草 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC174", "背景模様", "千鳥格子", "pattern", 680, 840, "背景模様 千鳥格子 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC175", "背景模様", "菱格子", "pattern", 680, 840, "背景模様 菱格子 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC176", "背景模様", "花柄", "pattern", 680, 840, "背景模様 花柄 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC177", "背景模様", "波紋", "pattern", 680, 840, "背景模様 波紋 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC178", "背景模様", "フィルム孔", "pattern", 680, 840, "背景模様 フィルム孔 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC179", "背景模様", "幾何学タイル", "pattern", 680, 840, "背景模様 幾何学タイル 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("DC180", "背景模様", "アラベスク", "pattern", 680, 840, "背景模様 アラベスク 意匠", {
		part: 85,
		gap: 0,
		direction: 0,
		color: "#e6bb81",
		second: "#8f5a56"
	}, ""),
	F("USER", "持ち込み", "自作素材", "asset", 300, 300, "SVG PNG WebP")
].sort((e, t) => e.id.localeCompare(t.id)), ao = (e) => io.find((t) => t.id === e), oo = Qa.refine((e) => {
	let t = ao(e.id);
	return !!t && t.initial.shape === e.shape && !!e.source == (e.id === "USER");
});
// src/editor/decor/svg.ts
function so() {
	throw Error("SVGを読み込めません。viewBox付きの基本図形・パスと16進色のみ対応。外部参照・CSS・変換・スクリプトは禁止です");
}
function co(e) {
	return (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e) || Math.abs(+e) > 1e5) && so(), +e;
}
function lo(e) {
	return e.trim().split(/[ ,\t\r\n]+/).map(co);
}
function uo(e) {
	let t = e.match(/[a-z]|[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi);
	t && /^\s*[Mm]/.test(e) && t.join("") === e.replace(/[ ,\t\r\n]/g, "") || so();
	let n = {
		M: 2,
		L: 2,
		H: 1,
		V: 1,
		C: 6,
		S: 4,
		Q: 4,
		T: 2,
		A: 7,
		Z: 0
	};
	for (let e = 0; e < t.length;) {
		let r = t[e++].toUpperCase(), i = n[r];
		if (i === void 0 && so(), i) do
			for (let n = 0; n < i; n++) {
				let i = co(t[e++]);
				r === "A" && (n === 3 || n === 4) && i !== 0 && i !== 1 && so();
			}
		while (e < t.length && !/^[a-z]$/i.test(t[e]));
	}
	return t.join(" ");
}
function fo(e) {
	(e.length > 16e4 || /[&!]/.test(e)) && so();
	let t = e.trim().replace(/^<\?xml\s+version=["']1\.0["'](?:\s+encoding=["']UTF-8["'])?\s*\?>/i, "").trim(), n = [], r = [], i = 0, a, o = 0, s = /<(\/?)([a-z]+)((?:\s+[a-zA-Z-]+\s*=\s*(?:"[^"<>]*"|'[^'<>]*'))*)\s*(\/?)>\s*/gy;
	for (; i < t.length;) {
		s.lastIndex = i;
		let e = s.exec(t);
		(!e || ++o > 1e3 || n.length > 12) && so(), i = s.lastIndex;
		let [, c, l, u, d] = e;
		if (c) {
			(d || u.trim() || n.pop()?.tag !== l) && so();
			continue;
		}
		let f = n.at(-1);
		(f ? !["svg", "g"].includes(f.tag) || l === "svg" : l !== "svg" || a) && so();
		let p = /* @__PURE__ */ new Map();
		for (let e of u.matchAll(/([a-zA-Z-]+)\s*=\s*(".*?"|'.*?')/gs)) p.has(e[1]) && so(), p.set(e[1], e[2].slice(1, -1).trim());
		function m(e, t) {
			let n = p.get(e) ?? t;
			return n ?? so(), p.delete(e), n;
		}
		let h = (e, t) => co(m(e, t)), g = { ...f?.style ?? {
			fill: "#000",
			stroke: "none",
			width: 1,
			opacity: 1
		} };
		for (let e of ["fill", "stroke"]) {
			let t = m(e, g[e]);
			/^(?:none|#[0-9a-f]{3}|#[0-9a-f]{6})$/i.test(t) || so(), g[e] = t;
		}
		g.width = h("stroke-width", String(g.width)), g.opacity *= h("opacity", "1"), (g.width < 0 || g.width > 1e3 || g.opacity < 0 || g.opacity > 1) && so();
		let _ = "";
		switch (l) {
			case "svg": {
				let e = "http://www.w3.org/2000/svg";
				m("xmlns", e) !== e && so(), a = lo(m("viewBox")), (a.length !== 4 || Math.min(a[2], a[3]) < 1) && so(), h("width", "1"), h("height", "1");
				break;
			}
			case "g": break;
			case "path":
				_ = uo(m("d"));
				break;
			case "polygon":
			case "polyline": {
				let e = lo(m("points"));
				(e.length < 4 || e.length % 2) && so(), _ = "M" + e.join(" ") + (l === "polygon" ? "Z" : "");
				break;
			}
			case "rect": {
				let e = h("x", "0"), t = h("y", "0"), n = h("width"), r = h("height");
				(n <= 0 || r <= 0) && so(), _ = "M" + e + " " + t + "h" + n + "v" + r + "h" + -n + "Z";
				break;
			}
			case "line":
				_ = "M" + h("x1", "0") + " " + h("y1", "0") + "L" + h("x2", "0") + " " + h("y2", "0");
				break;
			case "circle":
			case "ellipse": {
				let e = h("cx", "0"), t = h("cy", "0"), n = h(l === "circle" ? "r" : "rx"), r = l === "circle" ? n : h("ry");
				(n <= 0 || r <= 0) && so();
				let i = "a" + n + " " + r + " 0 1 0 ";
				_ = "M" + (e - n) + " " + t + i + 2 * n + " 0" + i + -2 * n + " 0Z";
				break;
			}
			default: so();
		}
		p.size && so(), _ && r.push({
			...g,
			path: _
		}), d || n.push({
			tag: l,
			style: g
		});
	}
	return (!a || n.length || !r.length || r.length > 400) && so(), {
		view: a,
		items: r
	};
}
function po(e, t, n, r) {
	let { items: i, view: [a, o, s, c] } = fo(t);
	e.save(), e.translate(-n / 2, -r / 2), e.beginPath(), e.rect(0, 0, n, r), e.clip(), e.scale(n / s, r / c), e.translate(-a, -o);
	for (let t of i) {
		let n = new Path2D(t.path);
		e.save(), e.globalAlpha *= t.opacity, t.fill !== "none" && (e.fillStyle = t.fill, e.fill(n)), t.stroke !== "none" && t.width && (e.strokeStyle = t.stroke, e.lineWidth = t.width, e.stroke(n)), e.restore();
	}
	e.restore();
}
// src/editor/type/settings.ts
var mo = (e, t) => Wi().min(e).max(t), ho = j().regex(/^#[0-9a-fA-F]{6}$/), go = j().regex(/^[A-Za-z0-9_-]{1,80}$/), _o = [
	"グラデーション",
	"金属光沢",
	"縁取り",
	"二重縁取り",
	"影",
	"外側発光",
	"内側発光",
	"ネオン",
	"立体",
	"中抜き",
	"かすれ",
	"グリッチ",
	"下線",
	"上線",
	"半透明",
	"虹色",
	"背景付き",
	"打ち消し"
], vo = [
	"なし",
	"半透明帯",
	"グラデーション帯",
	"すりガラス",
	"リボン",
	"古紙",
	"吹き出し",
	"筆跡",
	"見出しラベル",
	"マーカー",
	"装飾枠"
], yo = [
	"標準",
	"円弧",
	"逆円弧",
	"円形",
	"波形",
	"斜め",
	"階段状"
], bo = N({
	kind: P(_o),
	color: ho,
	second: ho,
	angle: mo(-360, 360),
	width: mo(.1, 60),
	distance: mo(0, 100),
	blur: mo(0, 100),
	strength: mo(0, 1),
	stops: M(N({
		at: mo(0, 1),
		color: ho
	})).min(2).max(12)
}), xo = {
	start: Ki().nonnegative(),
	end: Ki().positive()
}, So = Ki().min(1).max(1e3), Co = N({
	...xo,
	color: ho.optional(),
	size: mo(.2, 5).optional(),
	weight: So.optional(),
	italic: Ji().optional(),
	opacity: mo(0, 1).optional(),
	font: go.optional(),
	mark: P([
		"なし",
		"●",
		"﹅",
		"○",
		"・"
	]).optional(),
	fx: M(bo).max(12).optional()
}), wo = N(xo), To = wo.extend({
	reading: j().min(1).max(200).regex(/^[^\n\r]+$/),
	color: ho,
	font: go,
	size: mo(.15, 1),
	gap: mo(0, 80)
}), Eo = N({
	ja: go.default("serif"),
	latin: go.default("sans-serif"),
	weight: So.default(400),
	tracking: mo(-10, 100).default(0),
	leading: mo(1, 4).default(1.3),
	paragraph: mo(0, 400).default(0),
	indent: mo(0, 500).default(0),
	align: P([
		"先頭",
		"中央",
		"末尾",
		"両端"
	]).default("中央"),
	cross: P([
		"先頭",
		"中央",
		"末尾"
	]).default("中央"),
	vertical: Ji().default(!1),
	scaleX: mo(.2, 3).default(1),
	scaleY: mo(.2, 3).default(1),
	slant: mo(-60, 60).default(0),
	rotation: mo(-180, 180).default(0),
	fit: P([
		"固定",
		"自動拡張",
		"自動縮小"
	]).default("固定"),
	min: mo(4, 600).default(10),
	wrap: Ji().default(!0),
	fx: M(bo).max(16).default([]),
	plate: P(vo).default("なし"),
	paper: ho.default("#fff1ca"),
	edge: ho.default("#754e38"),
	pad: mo(0, 300).default(14),
	radius: mo(0, 200).default(10),
	border: mo(0, 60).default(0),
	alpha: mo(0, 1).default(.7),
	frost: mo(1, 50).default(8),
	path: P(yo).default("標準"),
	curve: mo(1, 360).default(95),
	startAngle: mo(-360, 360).default(0),
	tangent: Ji().default(!0)
}), Do = Eo.extend({
	runs: M(Co).max(500).default([]),
	rubies: M(To).max(300).default([]),
	tcy: M(wo).max(300).default([])
}), Oo = N({
	name: j().min(1).max(80),
	style: Eo,
	fill: ho,
	fontSize: mo(4, 600)
}), ko = typeof Intl.Segmenter == "function" ? new Intl.Segmenter("ja", { granularity: "grapheme" }) : null, Ao = (e) => {
	if (!ko) throw Error("文字組版にはIntl.Segmenter対応ブラウザーが必要です");
	return Array.from(ko.segment(e), ({ index: e, segment: t }) => ({
		start: e,
		end: e + t.length,
		text: t
	}));
}, jo, Mo, No = o((() => {
	jo = {
		utf16le: "utf-16le",
		ucs2: "utf-16le",
		utf16be: "utf-16be"
	}, Mo = class {
		constructor(e) {
			this.buffer = e, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.pos = 0, this.length = this.buffer.length;
		}
		readString(e, t = "ascii") {
			t = jo[t] || t;
			let n = this.readBuffer(e);
			try {
				return new TextDecoder(t).decode(n);
			} catch {
				return n;
			}
		}
		readBuffer(e) {
			return this.buffer.slice(this.pos, this.pos += e);
		}
		readUInt24BE() {
			return (this.readUInt16BE() << 8) + this.readUInt8();
		}
		readUInt24LE() {
			return this.readUInt16LE() + (this.readUInt8() << 16);
		}
		readInt24BE() {
			return (this.readInt16BE() << 8) + this.readUInt8();
		}
		readInt24LE() {
			return this.readUInt16LE() + (this.readInt8() << 16);
		}
	}, Mo.TYPES = {
		UInt8: 1,
		UInt16: 2,
		UInt24: 3,
		UInt32: 4,
		Int8: 1,
		Int16: 2,
		Int24: 3,
		Int32: 4,
		Float: 4,
		Double: 8
	};
	for (let e of Object.getOwnPropertyNames(DataView.prototype)) if (e.slice(0, 3) === "get") {
		let t = e.slice(3).replace("Ui", "UI");
		t === "Float32" ? t = "Float" : t === "Float64" && (t = "Double");
		let n = Mo.TYPES[t];
		Mo.prototype["read" + t + (n === 1 ? "" : "BE")] = function() {
			let t = this.view[e](this.pos, !1);
			return this.pos += n, t;
		}, n !== 1 && (Mo.prototype["read" + t + "LE"] = function() {
			let t = this.view[e](this.pos, !0);
			return this.pos += n, t;
		});
	}
}));
// node_modules/restructure/src/EncodeStream.js
function Po(e, t) {
	let n = new Uint16Array(e.length);
	for (let r = 0; r < e.length; r++) {
		let i = e.charCodeAt(r);
		t && (i = i >> 8 | (i & 255) << 8), n[r] = i;
	}
	return new Uint8Array(n.buffer);
}
function Fo(e) {
	let t = new Uint8Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
	return t;
}
var Io, Lo, Ro, zo = o((() => {
	No(), Io = new TextEncoder(), Lo = new Uint8Array(new Uint16Array([4660]).buffer)[0] == 18, Ro = class {
		constructor(e) {
			this.buffer = e, this.view = new DataView(this.buffer.buffer, this.buffer.byteOffset, this.buffer.byteLength), this.pos = 0;
		}
		writeBuffer(e) {
			this.buffer.set(e, this.pos), this.pos += e.length;
		}
		writeString(e, t = "ascii") {
			let n;
			switch (t) {
				case "utf16le":
				case "utf16-le":
				case "ucs2":
					n = Po(e, Lo);
					break;
				case "utf16be":
				case "utf16-be":
					n = Po(e, !Lo);
					break;
				case "utf8":
					n = Io.encode(e);
					break;
				case "ascii":
					n = Fo(e);
					break;
				default: throw Error(`Unsupported encoding: ${t}`);
			}
			this.writeBuffer(n);
		}
		writeUInt24BE(e) {
			this.buffer[this.pos++] = e >>> 16 & 255, this.buffer[this.pos++] = e >>> 8 & 255, this.buffer[this.pos++] = e & 255;
		}
		writeUInt24LE(e) {
			this.buffer[this.pos++] = e & 255, this.buffer[this.pos++] = e >>> 8 & 255, this.buffer[this.pos++] = e >>> 16 & 255;
		}
		writeInt24BE(e) {
			e >= 0 ? this.writeUInt24BE(e) : this.writeUInt24BE(e + 0xffffff + 1);
		}
		writeInt24LE(e) {
			e >= 0 ? this.writeUInt24LE(e) : this.writeUInt24LE(e + 0xffffff + 1);
		}
		fill(e, t) {
			if (t < this.buffer.length) this.buffer.fill(e, this.pos, this.pos + t), this.pos += t;
			else {
				let n = new Uint8Array(t);
				n.fill(e), this.writeBuffer(n);
			}
		}
	};
	for (let e of Object.getOwnPropertyNames(DataView.prototype)) if (e.slice(0, 3) === "set") {
		let t = e.slice(3).replace("Ui", "UI");
		t === "Float32" ? t = "Float" : t === "Float64" && (t = "Double");
		let n = Mo.TYPES[t];
		Ro.prototype["write" + t + (n === 1 ? "" : "BE")] = function(t) {
			this.view[e](this.pos, t, !1), this.pos += n;
		}, n !== 1 && (Ro.prototype["write" + t + "LE"] = function(t) {
			this.view[e](this.pos, t, !0), this.pos += n;
		});
	}
})), Bo, Vo = o((() => {
	No(), zo(), Bo = class {
		fromBuffer(e) {
			let t = new Mo(e);
			return this.decode(t);
		}
		toBuffer(e) {
			let t = this.size(e), n = new Uint8Array(t), r = new Ro(n);
			return this.encode(r, e), n;
		}
	};
})), I, L, Ho, R, Uo, Wo, Go, z, Ko, qo, B, Jo, Yo, Xo, Zo, Qo, $o, es, ts = o((() => {
	No(), Vo(), I = class extends Bo {
		constructor(e, t = "BE") {
			super(), this.type = e, this.endian = t, this.fn = this.type, this.type[this.type.length - 1] !== "8" && (this.fn += this.endian);
		}
		size() {
			return Mo.TYPES[this.type];
		}
		decode(e) {
			return e[`read${this.fn}`]();
		}
		encode(e, t) {
			return e[`write${this.fn}`](t);
		}
	}, L = new I("UInt8"), Ho = new I("UInt16", "BE"), R = Ho, new I("UInt16", "LE"), Uo = new I("UInt24", "BE"), Wo = Uo, new I("UInt24", "LE"), Go = new I("UInt32", "BE"), z = Go, new I("UInt32", "LE"), Ko = new I("Int8"), qo = new I("Int16", "BE"), B = qo, new I("Int16", "LE"), new I("Int24", "BE"), new I("Int24", "LE"), Jo = new I("Int32", "BE"), Yo = Jo, new I("Int32", "LE"), new I("Float", "BE"), new I("Float", "LE"), new I("Double", "BE"), new I("Double", "LE"), Xo = class extends I {
		constructor(e, t, n = e >> 1) {
			super(`Int${e}`, t), this._point = 1 << n;
		}
		decode(e) {
			return super.decode(e) / this._point;
		}
		encode(e, t) {
			return super.encode(e, t * this._point | 0);
		}
	}, Zo = new Xo(16, "BE"), Qo = Zo, new Xo(16, "LE"), $o = new Xo(32, "BE"), es = $o, new Xo(32, "LE");
}));
// node_modules/restructure/src/utils.js
function ns(e, t, n) {
	let r;
	if (typeof e == "number" ? r = e : typeof e == "function" ? r = e.call(n, n) : n && typeof e == "string" ? r = n[e] : t && e instanceof I && (r = e.decode(t)), isNaN(r)) throw Error("Not a fixed size");
	return r;
}
var rs, is = o((() => {
	ts(), rs = class {
		constructor(e = {}) {
			this.enumerable = !0, this.configurable = !0;
			for (let t in e) {
				let n = e[t];
				this[t] = n;
			}
		}
	};
})), V, as = o((() => {
	Vo(), ts(), is(), V = class extends Bo {
		constructor(e, t, n = "count") {
			super(), this.type = e, this.length = t, this.lengthType = n;
		}
		decode(e, t) {
			let n, { pos: r } = e, i = [], a = t;
			if (this.length != null && (n = ns(this.length, e, t)), this.length instanceof I && (Object.defineProperties(i, {
				parent: { value: t },
				_startOffset: { value: r },
				_currentOffset: {
					value: 0,
					writable: !0
				},
				_length: { value: n }
			}), a = i), n == null || this.lengthType === "bytes") {
				let r = n == null ? t?._length ? t._startOffset + t._length : e.length : e.pos + n;
				for (; e.pos < r;) i.push(this.type.decode(e, a));
			} else for (let t = 0, r = n; t < r; t++) i.push(this.type.decode(e, a));
			return i;
		}
		size(e, t, n = !0) {
			if (!e) return this.type.size(null, t) * ns(this.length, null, t);
			let r = 0;
			this.length instanceof I && (r += this.length.size(), t = {
				parent: t,
				pointerSize: 0
			});
			for (let n of e) r += this.type.size(n, t);
			return t && n && this.length instanceof I && (r += t.pointerSize), r;
		}
		encode(e, t, n) {
			let r = n;
			this.length instanceof I && (r = {
				pointers: [],
				startOffset: e.pos,
				parent: n
			}, r.pointerOffset = e.pos + this.size(t, r, !1), this.length.encode(e, t.length));
			for (let n of t) this.type.encode(e, n, r);
			if (this.length instanceof I) {
				let t = 0;
				for (; t < r.pointers.length;) {
					let n = r.pointers[t++];
					n.type.encode(e, n.val, n.parent);
				}
			}
		}
	};
})), os, ss, cs = o((() => {
	as(), ts(), is(), os = class extends V {
		decode(e, t) {
			let { pos: n } = e, r = ns(this.length, e, t);
			this.length instanceof I && (t = {
				parent: t,
				_startOffset: n,
				_currentOffset: 0,
				_length: r
			});
			let i = new ss(this.type, r, e, t);
			return e.pos += r * this.type.size(null, t), i;
		}
		size(e, t) {
			return e instanceof ss && (e = e.toArray()), super.size(e, t);
		}
		encode(e, t, n) {
			return t instanceof ss && (t = t.toArray()), super.encode(e, t, n);
		}
	}, ss = class {
		constructor(e, t, n, r) {
			this.type = e, this.length = t, this.stream = n, this.ctx = r, this.base = this.stream.pos, this.items = [];
		}
		get(e) {
			if (!(e < 0 || e >= this.length)) {
				if (this.items[e] == null) {
					let { pos: t } = this.stream;
					this.stream.pos = this.base + this.type.size(null, this.ctx) * e, this.items[e] = this.type.decode(this.stream, this.ctx), this.stream.pos = t;
				}
				return this.items[e];
			}
		}
		toArray() {
			let e = [];
			for (let t = 0, n = this.length; t < n; t++) e.push(this.get(t));
			return e;
		}
	};
})), ls, us = o((() => {
	Vo(), ls = class extends Bo {
		constructor(e, t = []) {
			super(), this.type = e, this.flags = t;
		}
		decode(e) {
			let t = this.type.decode(e), n = {};
			for (let e = 0; e < this.flags.length; e++) {
				let r = this.flags[e];
				r != null && (n[r] = !!(t & 1 << e));
			}
			return n;
		}
		size() {
			return this.type.size();
		}
		encode(e, t) {
			let n = 0;
			for (let e = 0; e < this.flags.length; e++) {
				let r = this.flags[e];
				r != null && t[r] && (n |= 1 << e);
			}
			return this.type.encode(e, n);
		}
	};
})), ds = o((() => {
	Vo();
})), fs, ps = o((() => {
	Vo(), ts(), is(), fs = class extends Bo {
		constructor(e) {
			super(), this.length = e;
		}
		decode(e, t) {
			let n = ns(this.length, e, t);
			return e.readBuffer(n);
		}
		size(e, t) {
			if (!e) return ns(this.length, null, t);
			let n = e.length;
			return this.length instanceof I && (n += this.length.size()), n;
		}
		encode(e, t, n) {
			return this.length instanceof I && this.length.encode(e, t.length), e.writeBuffer(t);
		}
	};
})), ms = o((() => {
	Vo();
})), hs, gs = o((() => {
	Vo(), hs = class extends Bo {
		constructor(e, t = !0) {
			super(), this.type = e, this.condition = t;
		}
		decode(e, t) {
			let { condition: n } = this;
			if (typeof n == "function" && (n = n.call(t, t)), n) return this.type.decode(e, t);
		}
		size(e, t) {
			let { condition: n } = this;
			return typeof n == "function" && (n = n.call(t, t)), n ? this.type.size(e, t) : 0;
		}
		encode(e, t, n) {
			let { condition: r } = this;
			if (typeof r == "function" && (r = r.call(n, n)), r) return this.type.encode(e, t, n);
		}
	};
})), _s, vs = o((() => {
	Vo(), is(), _s = class extends Bo {
		constructor(e, t = 1) {
			super(), this.type = e, this.count = t;
		}
		decode(e, t) {
			e.pos += this.size(null, t);
		}
		size(e, t) {
			let n = ns(this.count, null, t);
			return this.type.size() * n;
		}
		encode(e, t, n) {
			return e.fill(0, this.size(t, n));
		}
	};
}));
// node_modules/restructure/src/String.js
function ys(e) {
	switch (e) {
		case "ascii":
		case "utf8": return 1;
		case "utf16le":
		case "utf16-le":
		case "utf-16be":
		case "utf-16le":
		case "utf16be":
		case "utf16-be":
		case "ucs2": return 2;
		default: return 1;
	}
}
function bs(e, t) {
	switch (t) {
		case "ascii": return e.length;
		case "utf8":
			let n = 0;
			for (let t = 0; t < e.length; t++) {
				let r = e.charCodeAt(t);
				if (r >= 55296 && r <= 56319 && t < e.length - 1) {
					let n = e.charCodeAt(++t);
					(n & 64512) == 56320 ? r = ((r & 1023) << 10) + (n & 1023) + 65536 : t--;
				}
				r & 0xffffff80 ? r & 0xfffff800 ? r & 0xffff0000 ? r & 0xffe00000 || (n += 4) : n += 3 : n += 2 : n++;
			}
			return n;
		case "utf16le":
		case "utf16-le":
		case "utf16be":
		case "utf16-be":
		case "ucs2": return e.length * 2;
		default: throw Error("Unknown encoding " + t);
	}
}
var H, xs = o((() => {
	Vo(), ts(), is(), H = class extends Bo {
		constructor(e, t = "ascii") {
			super(), this.length = e, this.encoding = t;
		}
		decode(e, t) {
			let n, r, { encoding: i } = this;
			typeof i == "function" && (i = i.call(t, t) || "ascii");
			let a = ys(i);
			if (this.length != null) n = ns(this.length, e, t);
			else {
				let t;
				for ({buffer: t, length: n, pos: r} = e; r < n - a + 1 && (t[r] !== 0 || a === 2 && t[r + 1] !== 0);) r += a;
				n = r - e.pos;
			}
			let o = e.readString(n, i);
			return this.length == null && e.pos < e.length && (e.pos += a), o;
		}
		size(e, t) {
			if (e == null) return ns(this.length, null, t);
			let { encoding: n } = this;
			typeof n == "function" && (n = n.call(t?.val, t?.val) || "ascii"), n === "utf16be" && (n = "utf16le");
			let r = bs(e, n);
			return this.length instanceof I && (r += this.length.size()), this.length ?? (r += ys(n)), r;
		}
		encode(e, t, n) {
			let { encoding: r } = this;
			if (typeof r == "function" && (r = r.call(n?.val, n?.val) || "ascii"), this.length instanceof I && this.length.encode(e, bs(t, r)), e.writeString(t, r), this.length == null) return ys(r) == 2 ? e.writeUInt16LE(0) : e.writeUInt8(0);
		}
	};
})), U, Ss = o((() => {
	Vo(), is(), U = class extends Bo {
		constructor(e = {}) {
			super(), this.fields = e;
		}
		decode(e, t, n = 0) {
			let r = this._setup(e, t, n);
			return this._parseFields(e, r, this.fields), this.process != null && this.process.call(r, e), r;
		}
		_setup(e, t, n) {
			let r = {};
			return Object.defineProperties(r, {
				parent: { value: t },
				_startOffset: { value: e.pos },
				_currentOffset: {
					value: 0,
					writable: !0
				},
				_length: { value: n }
			}), r;
		}
		_parseFields(e, t, n) {
			for (let i in n) {
				var r;
				let a = n[i];
				r = typeof a == "function" ? a.call(t, t) : a.decode(e, t), r !== void 0 && (r instanceof rs ? Object.defineProperty(t, i, r) : t[i] = r), t._currentOffset = e.pos - t._startOffset;
			}
		}
		size(e, t, n = !0) {
			e ??= {};
			let r = {
				parent: t,
				val: e,
				pointerSize: 0
			};
			this.preEncode != null && this.preEncode.call(e);
			let i = 0;
			for (let t in this.fields) {
				let n = this.fields[t];
				n.size != null && (i += n.size(e[t], r));
			}
			return n && (i += r.pointerSize), i;
		}
		encode(e, t, n) {
			let r;
			this.preEncode != null && this.preEncode.call(t, e);
			let i = {
				pointers: [],
				startOffset: e.pos,
				parent: n,
				val: t,
				pointerSize: 0
			};
			i.pointerOffset = e.pos + this.size(t, i, !1);
			for (let n in this.fields) r = this.fields[n], r.encode != null && r.encode(e, t[n], i);
			let a = 0;
			for (; a < i.pointers.length;) {
				let t = i.pointers[a++];
				t.type.encode(e, t.val, t.parent);
			}
		}
	};
})), Cs, W, ws = o((() => {
	Ss(), Cs = (e, t) => t.reduce((e, t) => e && e[t], e), W = class e extends U {
		constructor(e, t = {}) {
			super(), this.type = e, this.versions = t, typeof e == "string" && (this.versionPath = e.split("."));
		}
		decode(t, n, r = 0) {
			let i = this._setup(t, n, r);
			i.version = typeof this.type == "string" ? Cs(n, this.versionPath) : this.type.decode(t), this.versions.header && this._parseFields(t, i, this.versions.header);
			let a = this.versions[i.version];
			if (a == null) throw Error(`Unknown version ${i.version}`);
			return a instanceof e ? a.decode(t, n) : (this._parseFields(t, i, a), this.process != null && this.process.call(i, t), i);
		}
		size(e, t, n = !0) {
			let r, i;
			if (!e) throw Error("Not a fixed size");
			this.preEncode != null && this.preEncode.call(e);
			let a = {
				parent: t,
				val: e,
				pointerSize: 0
			}, o = 0;
			if (typeof this.type != "string" && (o += this.type.size(e.version, a)), this.versions.header) for (r in this.versions.header) i = this.versions.header[r], i.size != null && (o += i.size(e[r], a));
			let s = this.versions[e.version];
			if (s == null) throw Error(`Unknown version ${e.version}`);
			for (r in s) i = s[r], i.size != null && (o += i.size(e[r], a));
			return n && (o += a.pointerSize), o;
		}
		encode(e, t, n) {
			let r, i;
			this.preEncode != null && this.preEncode.call(t, e);
			let a = {
				pointers: [],
				startOffset: e.pos,
				parent: n,
				val: t,
				pointerSize: 0
			};
			if (a.pointerOffset = e.pos + this.size(t, a, !1), typeof this.type != "string" && this.type.encode(e, t.version), this.versions.header) for (r in this.versions.header) i = this.versions.header[r], i.encode != null && i.encode(e, t[r], a);
			let o = this.versions[t.version];
			for (r in o) i = o[r], i.encode != null && i.encode(e, t[r], a);
			let s = 0;
			for (; s < a.pointers.length;) {
				let t = a.pointers[s++];
				t.type.encode(e, t.val, t.parent);
			}
		}
	};
})), G, Ts, Es = o((() => {
	is(), Vo(), G = class extends Bo {
		constructor(e, t, n = {}) {
			if (super(), this.offsetType = e, this.type = t, this.options = n, this.type === "void" && (this.type = null), this.options.type ?? (this.options.type = "local"), this.options.allowNull ?? (this.options.allowNull = !0), this.options.nullValue ?? (this.options.nullValue = 0), this.options.lazy ?? (this.options.lazy = !1), this.options.relativeTo) {
				if (typeof this.options.relativeTo != "function") throw Error("relativeTo option must be a function");
				this.relativeToGetter = n.relativeTo;
			}
		}
		decode(e, t) {
			let n = this.offsetType.decode(e, t);
			if (n === this.options.nullValue && this.options.allowNull) return null;
			let r;
			switch (this.options.type) {
				case "local":
					r = t._startOffset;
					break;
				case "immediate":
					r = e.pos - this.offsetType.size();
					break;
				case "parent":
					r = t.parent._startOffset;
					break;
				default:
					for (var i = t; i.parent;) i = i.parent;
					r = i._startOffset || 0;
			}
			this.options.relativeTo && (r += this.relativeToGetter(t));
			let a = n + r;
			if (this.type != null) {
				let n = null, r = () => {
					if (n != null) return n;
					let { pos: r } = e;
					return e.pos = a, n = this.type.decode(e, t), e.pos = r, n;
				};
				return this.options.lazy ? new rs({ get: r }) : r();
			}
			return a;
		}
		size(e, t) {
			let n = t;
			switch (this.options.type) {
				case "local":
				case "immediate": break;
				case "parent":
					t = t.parent;
					break;
				default: for (; t.parent;) t = t.parent;
			}
			let { type: r } = this;
			if (r == null) {
				if (!(e instanceof Ts)) throw Error("Must be a VoidPointer");
				({type: r} = e), e = e.value;
			}
			if (e && t) {
				let i = r.size(e, n);
				t.pointerSize += i;
			}
			return this.offsetType.size();
		}
		encode(e, t, n) {
			let r, i = n;
			if (t == null) {
				this.offsetType.encode(e, this.options.nullValue);
				return;
			}
			switch (this.options.type) {
				case "local":
					r = n.startOffset;
					break;
				case "immediate":
					r = e.pos + this.offsetType.size(t, i);
					break;
				case "parent":
					n = n.parent, r = n.startOffset;
					break;
				default: for (r = 0; n.parent;) n = n.parent;
			}
			this.options.relativeTo && (r += this.relativeToGetter(i.val)), this.offsetType.encode(e, n.pointerOffset - r);
			let { type: a } = this;
			if (a == null) {
				if (!(t instanceof Ts)) throw Error("Must be a VoidPointer");
				({type: a} = t), t = t.value;
			}
			return n.pointers.push({
				type: a,
				val: t,
				parent: i
			}), n.pointerOffset += a.size(t, i);
		}
	}, Ts = class {
		constructor(e, t) {
			this.type = e, this.value = t;
		}
	};
})), Ds = o((() => {
	zo(), No(), as(), cs(), us(), ds(), ps(), ms(), gs(), vs(), xs(), Ss(), ws(), is(), ts(), Es();
}));
// node_modules/@swc/helpers/esm/_define_property.js
function Os(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// node_modules/@swc/helpers/esm/_ts_decorate.js
function ks(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
var As = /* @__PURE__ */ s(((e, t) => {
	t.exports = function e(t, n) {
		if (t === n) return !0;
		if (t && n && typeof t == "object" && typeof n == "object") {
			if (t.constructor !== n.constructor) return !1;
			var r, i, a;
			if (Array.isArray(t)) {
				if (r = t.length, r != n.length) return !1;
				for (i = r; i-- !== 0;) if (!e(t[i], n[i])) return !1;
				return !0;
			}
			if (t.constructor === RegExp) return t.source === n.source && t.flags === n.flags;
			if (t.valueOf !== Object.prototype.valueOf) return t.valueOf() === n.valueOf();
			if (t.toString !== Object.prototype.toString) return t.toString() === n.toString();
			if (a = Object.keys(t), r = a.length, r !== Object.keys(n).length) return !1;
			for (i = r; i-- !== 0;) if (!Object.prototype.hasOwnProperty.call(n, a[i])) return !1;
			for (i = r; i-- !== 0;) {
				var o = a[i];
				if (!e(t[o], n[o])) return !1;
			}
			return !0;
		}
		return t !== t && n !== n;
	};
})), js = /* @__PURE__ */ s(((e) => {
	e.byteLength = c, e.toByteArray = u, e.fromByteArray = p;
	for (var t = [], n = [], r = typeof Uint8Array < "u" ? Uint8Array : Array, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, o = i.length; a < o; ++a) t[a] = i[a], n[i.charCodeAt(a)] = a;
	n[45] = 62, n[95] = 63;
	function s(e) {
		var t = e.length;
		if (t % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
		var n = e.indexOf("=");
		n === -1 && (n = t);
		var r = n === t ? 0 : 4 - n % 4;
		return [n, r];
	}
	function c(e) {
		var t = s(e), n = t[0], r = t[1];
		return (n + r) * 3 / 4 - r;
	}
	function l(e, t, n) {
		return (t + n) * 3 / 4 - n;
	}
	function u(e) {
		for (var t, i = s(e), a = i[0], o = i[1], c = new r(l(e, a, o)), u = 0, d = o > 0 ? a - 4 : a, f = 0; f < d; f += 4) t = n[e.charCodeAt(f)] << 18 | n[e.charCodeAt(f + 1)] << 12 | n[e.charCodeAt(f + 2)] << 6 | n[e.charCodeAt(f + 3)], c[u++] = t >> 16 & 255, c[u++] = t >> 8 & 255, c[u++] = t & 255;
		return o === 2 && (t = n[e.charCodeAt(f)] << 2 | n[e.charCodeAt(f + 1)] >> 4, c[u++] = t & 255), o === 1 && (t = n[e.charCodeAt(f)] << 10 | n[e.charCodeAt(f + 1)] << 4 | n[e.charCodeAt(f + 2)] >> 2, c[u++] = t >> 8 & 255, c[u++] = t & 255), c;
	}
	function d(e) {
		return t[e >> 18 & 63] + t[e >> 12 & 63] + t[e >> 6 & 63] + t[e & 63];
	}
	function f(e, t, n) {
		for (var r, i = [], a = t; a < n; a += 3) r = (e[a] << 16 & 0xff0000) + (e[a + 1] << 8 & 65280) + (e[a + 2] & 255), i.push(d(r));
		return i.join("");
	}
	function p(e) {
		for (var n, r = e.length, i = r % 3, a = [], o = 16383, s = 0, c = r - i; s < c; s += o) a.push(f(e, s, s + o > c ? c : s + o));
		return i === 1 ? (n = e[r - 1], a.push(t[n >> 2] + t[n << 4 & 63] + "==")) : i === 2 && (n = (e[r - 2] << 8) + e[r - 1], a.push(t[n >> 10] + t[n >> 4 & 63] + t[n << 2 & 63] + "=")), a.join("");
	}
})), Ms = /* @__PURE__ */ s(((e, t) => {
	function n() {
		this.table = /* @__PURE__ */ new Uint16Array(16), this.trans = /* @__PURE__ */ new Uint16Array(288);
	}
	function r(e, t) {
		this.source = e, this.sourceIndex = 0, this.tag = 0, this.bitcount = 0, this.dest = t, this.destLen = 0, this.ltree = new n(), this.dtree = new n();
	}
	var i = new n(), a = new n(), o = /* @__PURE__ */ new Uint8Array(30), s = /* @__PURE__ */ new Uint16Array(30), c = /* @__PURE__ */ new Uint8Array(30), l = /* @__PURE__ */ new Uint16Array(30), u = new Uint8Array([
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	]), d = new n(), f = /* @__PURE__ */ new Uint8Array(320);
	function p(e, t, n, r) {
		for (var i = 0, a; i < n; ++i) e[i] = 0;
		for (i = 0; i < 30 - n; ++i) e[i + n] = i / n | 0;
		for (a = r, i = 0; i < 30; ++i) t[i] = a, a += 1 << e[i];
	}
	function m(e, t) {
		for (var n = 0; n < 7; ++n) e.table[n] = 0;
		for (e.table[7] = 24, e.table[8] = 152, e.table[9] = 112, n = 0; n < 24; ++n) e.trans[n] = 256 + n;
		for (n = 0; n < 144; ++n) e.trans[24 + n] = n;
		for (n = 0; n < 8; ++n) e.trans[168 + n] = 280 + n;
		for (n = 0; n < 112; ++n) e.trans[176 + n] = 144 + n;
		for (n = 0; n < 5; ++n) t.table[n] = 0;
		for (t.table[5] = 32, n = 0; n < 32; ++n) t.trans[n] = n;
	}
	var h = /* @__PURE__ */ new Uint16Array(16);
	function g(e, t, n, r) {
		for (var i = 0, a; i < 16; ++i) e.table[i] = 0;
		for (i = 0; i < r; ++i) e.table[t[n + i]]++;
		for (e.table[0] = 0, a = 0, i = 0; i < 16; ++i) h[i] = a, a += e.table[i];
		for (i = 0; i < r; ++i) t[n + i] && (e.trans[h[t[n + i]]++] = i);
	}
	function _(e) {
		e.bitcount-- || (e.tag = e.source[e.sourceIndex++], e.bitcount = 7);
		var t = e.tag & 1;
		return e.tag >>>= 1, t;
	}
	function v(e, t, n) {
		if (!t) return n;
		for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
		var r = e.tag & 65535 >>> 16 - t;
		return e.tag >>>= t, e.bitcount -= t, r + n;
	}
	function y(e, t) {
		for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
		var n = 0, r = 0, i = 0, a = e.tag;
		do
			r = 2 * r + (a & 1), a >>>= 1, ++i, n += t.table[i], r -= t.table[i];
		while (r >= 0);
		return e.tag = a, e.bitcount -= i, t.trans[n + r];
	}
	function b(e, t, n) {
		for (var r = v(e, 5, 257), i = v(e, 5, 1), a = v(e, 4, 4), o = 0, s, c; o < 19; ++o) f[o] = 0;
		for (o = 0; o < a; ++o) {
			var l = v(e, 3, 0);
			f[u[o]] = l;
		}
		for (g(d, f, 0, 19), s = 0; s < r + i;) {
			var p = y(e, d);
			switch (p) {
				case 16:
					var m = f[s - 1];
					for (c = v(e, 2, 3); c; --c) f[s++] = m;
					break;
				case 17:
					for (c = v(e, 3, 3); c; --c) f[s++] = 0;
					break;
				case 18:
					for (c = v(e, 7, 11); c; --c) f[s++] = 0;
					break;
				default: f[s++] = p;
			}
		}
		g(t, f, 0, r), g(n, f, r, i);
	}
	function x(e, t, n) {
		for (;;) {
			var r = y(e, t);
			if (r === 256) return 0;
			if (r < 256) e.dest[e.destLen++] = r;
			else {
				var i, a, u, d;
				for (r -= 257, i = v(e, o[r], s[r]), a = y(e, n), u = e.destLen - v(e, c[a], l[a]), d = u; d < u + i; ++d) e.dest[e.destLen++] = e.dest[d];
			}
		}
	}
	function S(e) {
		for (var t, n, r; e.bitcount > 8;) e.sourceIndex--, e.bitcount -= 8;
		if (t = e.source[e.sourceIndex + 1], t = 256 * t + e.source[e.sourceIndex], n = e.source[e.sourceIndex + 3], n = 256 * n + e.source[e.sourceIndex + 2], t !== (~n & 65535)) return -3;
		for (e.sourceIndex += 4, r = t; r; --r) e.dest[e.destLen++] = e.source[e.sourceIndex++];
		return e.bitcount = 0, 0;
	}
	m(i, a), p(o, s, 4, 3), p(c, l, 2, 1), o[28] = 0, s[28] = 258, t.exports = function(e, t) {
		var n = new r(e, t), o, s;
		do {
			switch (o = _(n), v(n, 2, 0)) {
				case 0:
					s = S(n);
					break;
				case 1:
					s = x(n, i, a);
					break;
				case 2:
					b(n, n.ltree, n.dtree), s = x(n, n.ltree, n.dtree);
					break;
				default: s = -3;
			}
			if (s !== 0) throw Error("Data error");
		} while (!o);
		return n.destLen < n.dest.length ? typeof n.dest.slice == "function" ? n.dest.slice(0, n.destLen) : n.dest.subarray(0, n.destLen) : n.dest;
	};
})), Ns = /* @__PURE__ */ s(((e, t) => {
	var n = new Uint8Array(new Uint32Array([305419896]).buffer)[0] === 18, r = (e, t, n) => {
		let r = e[t];
		e[t] = e[n], e[n] = r;
	}, i = (e) => {
		let t = e.length;
		for (let n = 0; n < t; n += 4) r(e, n, n + 3), r(e, n + 1, n + 2);
	};
	t.exports = { swap32LE: (e) => {
		n && i(e);
	} };
})), Ps = /* @__PURE__ */ s(((e, t) => {
	var n = Ms(), { swap32LE: r } = Ns(), i = 11, a = 5, o = 63, s = 2, c = 31, l = 2048, u = 4;
	t.exports = class {
		constructor(e) {
			let t = typeof e.readUInt32BE == "function" && typeof e.slice == "function";
			if (t || e instanceof Uint8Array) {
				let i;
				if (t) this.highStart = e.readUInt32LE(0), this.errorValue = e.readUInt32LE(4), i = e.readUInt32LE(8), e = e.slice(12);
				else {
					let t = new DataView(e.buffer);
					this.highStart = t.getUint32(0, !0), this.errorValue = t.getUint32(4, !0), i = t.getUint32(8, !0), e = e.subarray(12);
				}
				e = n(e, new Uint8Array(i)), e = n(e, new Uint8Array(i)), r(e), this.data = new Uint32Array(e.buffer);
			} else ({data: this.data, highStart: this.highStart, errorValue: this.errorValue} = e);
		}
		get(e) {
			let t;
			return e < 0 || e > 1114111 ? this.errorValue : e < 55296 || e > 56319 && e <= 65535 ? (t = (this.data[e >> a] << s) + (e & c), this.data[t]) : e <= 65535 ? (t = (this.data[l + (e - 55296 >> a)] << s) + (e & c), this.data[t]) : e < this.highStart ? (t = this.data[2080 + (e >> i)], t = this.data[t + (e >> a & o)], t = (t << s) + (e & c), this.data[t]) : this.data[this.data.length - u];
		}
	};
}));
// node_modules/unicode-properties/dist/module.mjs
function Fs(e) {
	return e && e.__esModule ? e.default : e;
}
function Is(e) {
	let t = Ws.get(e);
	return (/*@__PURE__*/ Fs(Us)).categories[t >> Qs & tc];
}
function Ls(e) {
	let t = Ws.get(e);
	return (/*@__PURE__*/ Fs(Us)).combiningClasses[t >> $s & nc];
}
function Rs(e) {
	let t = Ws.get(e);
	return (/*@__PURE__*/ Fs(Us)).scripts[t >> ec & rc];
}
function zs(e) {
	return Is(e) === "Nd";
}
function Bs(e) {
	let t = Is(e);
	return t === "Mn" || t === "Me" || t === "Mc";
}
var Vs, Hs, Us, Ws, Gs, Ks, qs, Js, Ys, Xs, Zs, Qs, $s, ec, tc, nc, rc, ic = o((() => {
	Vs = /* @__PURE__ */ u(js(), 1), Hs = /* @__PURE__ */ u(Ps(), 1), Us = {}, Us = JSON.parse("{\"categories\":[\"Cc\",\"Zs\",\"Po\",\"Sc\",\"Ps\",\"Pe\",\"Sm\",\"Pd\",\"Nd\",\"Lu\",\"Sk\",\"Pc\",\"Ll\",\"So\",\"Lo\",\"Pi\",\"Cf\",\"No\",\"Pf\",\"Lt\",\"Lm\",\"Mn\",\"Me\",\"Mc\",\"Nl\",\"Zl\",\"Zp\",\"Cs\",\"Co\"],\"combiningClasses\":[\"Not_Reordered\",\"Above\",\"Above_Right\",\"Below\",\"Attached_Above_Right\",\"Attached_Below\",\"Overlay\",\"Iota_Subscript\",\"Double_Below\",\"Double_Above\",\"Below_Right\",\"Above_Left\",\"CCC10\",\"CCC11\",\"CCC12\",\"CCC13\",\"CCC14\",\"CCC15\",\"CCC16\",\"CCC17\",\"CCC18\",\"CCC19\",\"CCC20\",\"CCC21\",\"CCC22\",\"CCC23\",\"CCC24\",\"CCC25\",\"CCC30\",\"CCC31\",\"CCC32\",\"CCC27\",\"CCC28\",\"CCC29\",\"CCC33\",\"CCC34\",\"CCC35\",\"CCC36\",\"Nukta\",\"Virama\",\"CCC84\",\"CCC91\",\"CCC103\",\"CCC107\",\"CCC118\",\"CCC122\",\"CCC129\",\"CCC130\",\"CCC132\",\"Attached_Above\",\"Below_Left\",\"Left\",\"Kana_Voicing\",\"CCC26\",\"Right\"],\"scripts\":[\"Common\",\"Latin\",\"Bopomofo\",\"Inherited\",\"Greek\",\"Coptic\",\"Cyrillic\",\"Armenian\",\"Hebrew\",\"Arabic\",\"Syriac\",\"Thaana\",\"Nko\",\"Samaritan\",\"Mandaic\",\"Devanagari\",\"Bengali\",\"Gurmukhi\",\"Gujarati\",\"Oriya\",\"Tamil\",\"Telugu\",\"Kannada\",\"Malayalam\",\"Sinhala\",\"Thai\",\"Lao\",\"Tibetan\",\"Myanmar\",\"Georgian\",\"Hangul\",\"Ethiopic\",\"Cherokee\",\"Canadian_Aboriginal\",\"Ogham\",\"Runic\",\"Tagalog\",\"Hanunoo\",\"Buhid\",\"Tagbanwa\",\"Khmer\",\"Mongolian\",\"Limbu\",\"Tai_Le\",\"New_Tai_Lue\",\"Buginese\",\"Tai_Tham\",\"Balinese\",\"Sundanese\",\"Batak\",\"Lepcha\",\"Ol_Chiki\",\"Braille\",\"Glagolitic\",\"Tifinagh\",\"Han\",\"Hiragana\",\"Katakana\",\"Yi\",\"Lisu\",\"Vai\",\"Bamum\",\"Syloti_Nagri\",\"Phags_Pa\",\"Saurashtra\",\"Kayah_Li\",\"Rejang\",\"Javanese\",\"Cham\",\"Tai_Viet\",\"Meetei_Mayek\",\"null\",\"Linear_B\",\"Lycian\",\"Carian\",\"Old_Italic\",\"Gothic\",\"Old_Permic\",\"Ugaritic\",\"Old_Persian\",\"Deseret\",\"Shavian\",\"Osmanya\",\"Osage\",\"Elbasan\",\"Caucasian_Albanian\",\"Linear_A\",\"Cypriot\",\"Imperial_Aramaic\",\"Palmyrene\",\"Nabataean\",\"Hatran\",\"Phoenician\",\"Lydian\",\"Meroitic_Hieroglyphs\",\"Meroitic_Cursive\",\"Kharoshthi\",\"Old_South_Arabian\",\"Old_North_Arabian\",\"Manichaean\",\"Avestan\",\"Inscriptional_Parthian\",\"Inscriptional_Pahlavi\",\"Psalter_Pahlavi\",\"Old_Turkic\",\"Old_Hungarian\",\"Hanifi_Rohingya\",\"Old_Sogdian\",\"Sogdian\",\"Elymaic\",\"Brahmi\",\"Kaithi\",\"Sora_Sompeng\",\"Chakma\",\"Mahajani\",\"Sharada\",\"Khojki\",\"Multani\",\"Khudawadi\",\"Grantha\",\"Newa\",\"Tirhuta\",\"Siddham\",\"Modi\",\"Takri\",\"Ahom\",\"Dogra\",\"Warang_Citi\",\"Nandinagari\",\"Zanabazar_Square\",\"Soyombo\",\"Pau_Cin_Hau\",\"Bhaiksuki\",\"Marchen\",\"Masaram_Gondi\",\"Gunjala_Gondi\",\"Makasar\",\"Cuneiform\",\"Egyptian_Hieroglyphs\",\"Anatolian_Hieroglyphs\",\"Mro\",\"Bassa_Vah\",\"Pahawh_Hmong\",\"Medefaidrin\",\"Miao\",\"Tangut\",\"Nushu\",\"Duployan\",\"SignWriting\",\"Nyiakeng_Puachue_Hmong\",\"Wancho\",\"Mende_Kikakui\",\"Adlam\"],\"eaw\":[\"N\",\"Na\",\"A\",\"W\",\"H\",\"F\"]}"), Ws = new Hs.default(Vs.toByteArray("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")), Gs = Math.log2 || ((e) => Math.log(e) / Math.LN2), Ks = (e) => Gs(e) + 1 | 0, qs = Ks((/*@__PURE__*/ Fs(Us)).categories.length - 1), Js = Ks((/*@__PURE__*/ Fs(Us)).combiningClasses.length - 1), Ys = Ks((/*@__PURE__*/ Fs(Us)).scripts.length - 1), Xs = Ks((/*@__PURE__*/ Fs(Us)).eaw.length - 1), Zs = 10, Qs = Js + Ys + Xs + Zs, $s = Ys + Xs + Zs, ec = Xs + Zs, tc = (1 << qs) - 1, nc = (1 << Js) - 1, rc = (1 << Ys) - 1, (1 << Xs) - 1;
})), ac = /* @__PURE__ */ s(((e, t) => {
	t.exports = class {
		constructor(e) {
			this.stateTable = e.stateTable, this.accepting = e.accepting, this.tags = e.tags;
		}
		match(e) {
			var t = this;
			return { *[Symbol.iterator]() {
				for (var n = 1, r = null, i = null, a = null, o = 0; o < e.length; o++) {
					var s = e[o];
					a = n, n = t.stateTable[n][s], n === 0 && (r != null && i != null && i >= r && (yield [
						r,
						i,
						t.tags[a]
					]), n = t.stateTable[1][s], r = null), n !== 0 && r == null && (r = o), t.accepting[n] && (i = o), n === 0 && (n = 1);
				}
				r != null && i != null && i >= r && (yield [
					r,
					i,
					t.tags[n]
				]);
			} };
		}
		apply(e, t) {
			for (var [n, r, i] of this.match(e)) for (var a of i) typeof t[a] == "function" && t[a](n, r, e.slice(n, r + 1));
		}
	};
})), oc = /* @__PURE__ */ s(((e, t) => {
	var n = (function() {
		function e(e, t) {
			return t != null && e instanceof t;
		}
		var t;
		try {
			t = Map;
		} catch {
			t = function() {};
		}
		var n;
		try {
			n = Set;
		} catch {
			n = function() {};
		}
		var r;
		try {
			r = Promise;
		} catch {
			r = function() {};
		}
		function i(a, s, c, l, u) {
			typeof s == "object" && (c = s.depth, l = s.prototype, u = s.includeNonEnumerable, s = s.circular);
			var d = [], f = [], p = typeof Buffer < "u";
			s === void 0 && (s = !0), c === void 0 && (c = 1e400);
			function m(a, c) {
				if (a === null) return null;
				if (c === 0) return a;
				var h, g;
				if (typeof a != "object") return a;
				if (e(a, t)) h = new t();
				else if (e(a, n)) h = new n();
				else if (e(a, r)) h = new r(function(e, t) {
					a.then(function(t) {
						e(m(t, c - 1));
					}, function(e) {
						t(m(e, c - 1));
					});
				});
				else if (i.__isArray(a)) h = [];
				else if (i.__isRegExp(a)) h = new RegExp(a.source, o(a)), a.lastIndex && (h.lastIndex = a.lastIndex);
				else if (i.__isDate(a)) h = new Date(a.getTime());
				else if (p && Buffer.isBuffer(a)) return h = Buffer.allocUnsafe ? Buffer.allocUnsafe(a.length) : new Buffer(a.length), a.copy(h), h;
				else e(a, Error) ? h = Object.create(a) : l === void 0 ? (g = Object.getPrototypeOf(a), h = Object.create(g)) : (h = Object.create(l), g = l);
				if (s) {
					var _ = d.indexOf(a);
					if (_ != -1) return f[_];
					d.push(a), f.push(h);
				}
				for (var v in e(a, t) && a.forEach(function(e, t) {
					var n = m(t, c - 1), r = m(e, c - 1);
					h.set(n, r);
				}), e(a, n) && a.forEach(function(e) {
					var t = m(e, c - 1);
					h.add(t);
				}), a) {
					var y;
					g && (y = Object.getOwnPropertyDescriptor(g, v)), y && y.set == null || (h[v] = m(a[v], c - 1));
				}
				if (Object.getOwnPropertySymbols) for (var b = Object.getOwnPropertySymbols(a), v = 0; v < b.length; v++) {
					var x = b[v], S = Object.getOwnPropertyDescriptor(a, x);
					(!S || S.enumerable || u) && (h[x] = m(a[x], c - 1), S.enumerable || Object.defineProperty(h, x, { enumerable: !1 }));
				}
				if (u) for (var C = Object.getOwnPropertyNames(a), v = 0; v < C.length; v++) {
					var ee = C[v], S = Object.getOwnPropertyDescriptor(a, ee);
					S && S.enumerable || (h[ee] = m(a[ee], c - 1), Object.defineProperty(h, ee, { enumerable: !1 }));
				}
				return h;
			}
			return m(a, c);
		}
		i.clonePrototype = function(e) {
			if (e === null) return null;
			var t = function() {};
			return t.prototype = e, new t();
		};
		function a(e) {
			return Object.prototype.toString.call(e);
		}
		i.__objToStr = a, i.__isDate = function(e) {
			return typeof e == "object" && a(e) === "[object Date]";
		}, i.__isArray = function(e) {
			return typeof e == "object" && a(e) === "[object Array]";
		}, i.__isRegExp = function(e) {
			return typeof e == "object" && a(e) === "[object RegExp]";
		};
		function o(e) {
			var t = "";
			return e.global && (t += "g"), e.ignoreCase && (t += "i"), e.multiline && (t += "m"), t;
		}
		return i.__getRegExpFlags = o, i;
	})();
	typeof t == "object" && t.exports && (t.exports = n);
})), sc = /* @__PURE__ */ s(((e) => {
	function t(e) {
		this.buffer = e, this.pos = 0;
	}
	t.prototype.read = function(e, t, n) {
		this.pos + n > this.buffer.length && (n = this.buffer.length - this.pos);
		for (var r = 0; r < n; r++) e[t + r] = this.buffer[this.pos + r];
		return this.pos += n, n;
	}, e.BrotliInput = t;
	function n(e) {
		this.buffer = e, this.pos = 0;
	}
	n.prototype.write = function(e, t) {
		if (this.pos + t > this.buffer.length) throw Error("Output buffer is not large enough");
		return this.buffer.set(e.subarray(0, t), this.pos), this.pos += t, t;
	}, e.BrotliOutput = n;
})), cc = /* @__PURE__ */ s(((e, t) => {
	var n = 4096, r = 2 * n + 32, i = 2 * n - 1, a = new Uint32Array([
		0,
		1,
		3,
		7,
		15,
		31,
		63,
		127,
		255,
		511,
		1023,
		2047,
		4095,
		8191,
		16383,
		32767,
		65535,
		131071,
		262143,
		524287,
		0xfffff,
		2097151,
		4194303,
		8388607,
		0xffffff
	]);
	function o(e) {
		this.buf_ = new Uint8Array(r), this.input_ = e, this.reset();
	}
	o.READ_SIZE = n, o.IBUF_MASK = i, o.prototype.reset = function() {
		this.buf_ptr_ = 0, this.val_ = 0, this.pos_ = 0, this.bit_pos_ = 0, this.bit_end_pos_ = 0, this.eos_ = 0, this.readMoreInput();
		for (var e = 0; e < 4; e++) this.val_ |= this.buf_[this.pos_] << 8 * e, ++this.pos_;
		return this.bit_end_pos_ > 0;
	}, o.prototype.readMoreInput = function() {
		if (!(this.bit_end_pos_ > 256)) {
			if (this.eos_) {
				if (this.bit_pos_ > this.bit_end_pos_) throw Error("Unexpected end of input " + this.bit_pos_ + " " + this.bit_end_pos_);
			} else {
				var e = this.buf_ptr_, t = this.input_.read(this.buf_, e, n);
				if (t < 0) throw Error("Unexpected end of input");
				if (t < n) {
					this.eos_ = 1;
					for (var r = 0; r < 32; r++) this.buf_[e + t + r] = 0;
				}
				if (e === 0) {
					for (var r = 0; r < 32; r++) this.buf_[(n << 1) + r] = this.buf_[r];
					this.buf_ptr_ = n;
				} else this.buf_ptr_ = 0;
				this.bit_end_pos_ += t << 3;
			}
		}
	}, o.prototype.fillBitWindow = function() {
		for (; this.bit_pos_ >= 8;) this.val_ >>>= 8, this.val_ |= this.buf_[this.pos_ & i] << 24, ++this.pos_, this.bit_pos_ = this.bit_pos_ - 8 >>> 0, this.bit_end_pos_ = this.bit_end_pos_ - 8 >>> 0;
	}, o.prototype.readBits = function(e) {
		32 - this.bit_pos_ < e && this.fillBitWindow();
		var t = this.val_ >>> this.bit_pos_ & a[e];
		return this.bit_pos_ += e, t;
	}, t.exports = o;
})), lc = /* @__PURE__ */ s(((e, t) => {
	t.exports = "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";
})), uc = /* @__PURE__ */ s(((e) => {
	var t = js();
	e.init = function() {
		return (0, gc().BrotliDecompressBuffer)(t.toByteArray(lc()));
	};
})), dc = /* @__PURE__ */ s(((e) => {
	var t = uc();
	e.init = function() {
		e.dictionary = t.init();
	}, e.offsetsByLength = new Uint32Array([
		0,
		0,
		0,
		0,
		0,
		4096,
		9216,
		21504,
		35840,
		44032,
		53248,
		63488,
		74752,
		87040,
		93696,
		100864,
		104704,
		106752,
		108928,
		113536,
		115968,
		118528,
		119872,
		121280,
		122016
	]), e.sizeBitsByLength = new Uint8Array([
		0,
		0,
		0,
		0,
		10,
		10,
		11,
		11,
		10,
		10,
		10,
		10,
		10,
		9,
		9,
		8,
		7,
		7,
		8,
		7,
		7,
		6,
		6,
		5,
		5
	]), e.minDictionaryWordLength = 4, e.maxDictionaryWordLength = 24;
})), fc = /* @__PURE__ */ s(((e) => {
	function t(e, t) {
		this.bits = e, this.value = t;
	}
	e.HuffmanCode = t;
	var n = 15;
	function r(e, t) {
		for (var n = 1 << t - 1; e & n;) n >>= 1;
		return (e & n - 1) + n;
	}
	function i(e, n, r, i, a) {
		do
			i -= r, e[n + i] = new t(a.bits, a.value);
		while (i > 0);
	}
	function a(e, t, r) {
		for (var i = 1 << t - r; t < n && (i -= e[t], !(i <= 0));) ++t, i <<= 1;
		return t - r;
	}
	e.BrotliBuildHuffmanTable = function(e, o, s, c, l) {
		var u = o, d, f, p, m, h, g, _, v, y, b, x, S = new Int32Array(n + 1), C = new Int32Array(n + 1);
		for (x = new Int32Array(l), p = 0; p < l; p++) S[c[p]]++;
		for (C[1] = 0, f = 1; f < n; f++) C[f + 1] = C[f] + S[f];
		for (p = 0; p < l; p++) c[p] !== 0 && (x[C[c[p]]++] = p);
		if (v = s, y = 1 << v, b = y, C[n] === 1) {
			for (m = 0; m < b; ++m) e[o + m] = new t(0, x[0] & 65535);
			return b;
		}
		for (m = 0, p = 0, f = 1, h = 2; f <= s; ++f, h <<= 1) for (; S[f] > 0; --S[f]) d = new t(f & 255, x[p++] & 65535), i(e, o + m, h, y, d), m = r(m, f);
		for (_ = b - 1, g = -1, f = s + 1, h = 2; f <= n; ++f, h <<= 1) for (; S[f] > 0; --S[f]) (m & _) !== g && (o += y, v = a(S, f, s), y = 1 << v, b += y, g = m & _, e[u + g] = new t(v + s & 255, o - u - g & 65535)), d = new t(f - s & 255, x[p++] & 65535), i(e, o + (m >> s), h, y, d), m = r(m, f);
		return b;
	};
})), pc = /* @__PURE__ */ s(((e) => {
	e.lookup = new Uint8Array([
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		4,
		4,
		0,
		0,
		4,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		8,
		12,
		16,
		12,
		12,
		20,
		12,
		16,
		24,
		28,
		12,
		12,
		32,
		12,
		36,
		12,
		44,
		44,
		44,
		44,
		44,
		44,
		44,
		44,
		44,
		44,
		32,
		32,
		24,
		40,
		28,
		12,
		12,
		48,
		52,
		52,
		52,
		48,
		52,
		52,
		52,
		48,
		52,
		52,
		52,
		52,
		52,
		48,
		52,
		52,
		52,
		52,
		52,
		48,
		52,
		52,
		52,
		52,
		52,
		24,
		12,
		28,
		12,
		12,
		12,
		56,
		60,
		60,
		60,
		56,
		60,
		60,
		60,
		56,
		60,
		60,
		60,
		60,
		60,
		56,
		60,
		60,
		60,
		60,
		60,
		56,
		60,
		60,
		60,
		60,
		60,
		24,
		12,
		28,
		12,
		0,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		0,
		1,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		2,
		3,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		1,
		1,
		1,
		1,
		1,
		1,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		1,
		1,
		1,
		1,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		0,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		5,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		6,
		7,
		0,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		8,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		24,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		32,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		40,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		48,
		56,
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		22,
		23,
		24,
		25,
		26,
		27,
		28,
		29,
		30,
		31,
		32,
		33,
		34,
		35,
		36,
		37,
		38,
		39,
		40,
		41,
		42,
		43,
		44,
		45,
		46,
		47,
		48,
		49,
		50,
		51,
		52,
		53,
		54,
		55,
		56,
		57,
		58,
		59,
		60,
		61,
		62,
		63,
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		22,
		23,
		24,
		25,
		26,
		27,
		28,
		29,
		30,
		31,
		32,
		33,
		34,
		35,
		36,
		37,
		38,
		39,
		40,
		41,
		42,
		43,
		44,
		45,
		46,
		47,
		48,
		49,
		50,
		51,
		52,
		53,
		54,
		55,
		56,
		57,
		58,
		59,
		60,
		61,
		62,
		63,
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		22,
		23,
		24,
		25,
		26,
		27,
		28,
		29,
		30,
		31,
		32,
		33,
		34,
		35,
		36,
		37,
		38,
		39,
		40,
		41,
		42,
		43,
		44,
		45,
		46,
		47,
		48,
		49,
		50,
		51,
		52,
		53,
		54,
		55,
		56,
		57,
		58,
		59,
		60,
		61,
		62,
		63,
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		22,
		23,
		24,
		25,
		26,
		27,
		28,
		29,
		30,
		31,
		32,
		33,
		34,
		35,
		36,
		37,
		38,
		39,
		40,
		41,
		42,
		43,
		44,
		45,
		46,
		47,
		48,
		49,
		50,
		51,
		52,
		53,
		54,
		55,
		56,
		57,
		58,
		59,
		60,
		61,
		62,
		63,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		6,
		6,
		6,
		6,
		7,
		7,
		7,
		7,
		8,
		8,
		8,
		8,
		9,
		9,
		9,
		9,
		10,
		10,
		10,
		10,
		11,
		11,
		11,
		11,
		12,
		12,
		12,
		12,
		13,
		13,
		13,
		13,
		14,
		14,
		14,
		14,
		15,
		15,
		15,
		15,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		22,
		22,
		22,
		22,
		23,
		23,
		23,
		23,
		24,
		24,
		24,
		24,
		25,
		25,
		25,
		25,
		26,
		26,
		26,
		26,
		27,
		27,
		27,
		27,
		28,
		28,
		28,
		28,
		29,
		29,
		29,
		29,
		30,
		30,
		30,
		30,
		31,
		31,
		31,
		31,
		32,
		32,
		32,
		32,
		33,
		33,
		33,
		33,
		34,
		34,
		34,
		34,
		35,
		35,
		35,
		35,
		36,
		36,
		36,
		36,
		37,
		37,
		37,
		37,
		38,
		38,
		38,
		38,
		39,
		39,
		39,
		39,
		40,
		40,
		40,
		40,
		41,
		41,
		41,
		41,
		42,
		42,
		42,
		42,
		43,
		43,
		43,
		43,
		44,
		44,
		44,
		44,
		45,
		45,
		45,
		45,
		46,
		46,
		46,
		46,
		47,
		47,
		47,
		47,
		48,
		48,
		48,
		48,
		49,
		49,
		49,
		49,
		50,
		50,
		50,
		50,
		51,
		51,
		51,
		51,
		52,
		52,
		52,
		52,
		53,
		53,
		53,
		53,
		54,
		54,
		54,
		54,
		55,
		55,
		55,
		55,
		56,
		56,
		56,
		56,
		57,
		57,
		57,
		57,
		58,
		58,
		58,
		58,
		59,
		59,
		59,
		59,
		60,
		60,
		60,
		60,
		61,
		61,
		61,
		61,
		62,
		62,
		62,
		62,
		63,
		63,
		63,
		63,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0
	]), e.lookupOffsets = new Uint16Array([
		1024,
		1536,
		1280,
		1536,
		0,
		256,
		768,
		512
	]);
})), mc = /* @__PURE__ */ s(((e) => {
	function t(e, t) {
		this.offset = e, this.nbits = t;
	}
	e.kBlockLengthPrefixCode = [
		new t(1, 2),
		new t(5, 2),
		new t(9, 2),
		new t(13, 2),
		new t(17, 3),
		new t(25, 3),
		new t(33, 3),
		new t(41, 3),
		new t(49, 4),
		new t(65, 4),
		new t(81, 4),
		new t(97, 4),
		new t(113, 5),
		new t(145, 5),
		new t(177, 5),
		new t(209, 5),
		new t(241, 6),
		new t(305, 6),
		new t(369, 7),
		new t(497, 8),
		new t(753, 9),
		new t(1265, 10),
		new t(2289, 11),
		new t(4337, 12),
		new t(8433, 13),
		new t(16625, 24)
	], e.kInsertLengthPrefixCode = [
		new t(0, 0),
		new t(1, 0),
		new t(2, 0),
		new t(3, 0),
		new t(4, 0),
		new t(5, 0),
		new t(6, 1),
		new t(8, 1),
		new t(10, 2),
		new t(14, 2),
		new t(18, 3),
		new t(26, 3),
		new t(34, 4),
		new t(50, 4),
		new t(66, 5),
		new t(98, 5),
		new t(130, 6),
		new t(194, 7),
		new t(322, 8),
		new t(578, 9),
		new t(1090, 10),
		new t(2114, 12),
		new t(6210, 14),
		new t(22594, 24)
	], e.kCopyLengthPrefixCode = [
		new t(2, 0),
		new t(3, 0),
		new t(4, 0),
		new t(5, 0),
		new t(6, 0),
		new t(7, 0),
		new t(8, 0),
		new t(9, 0),
		new t(10, 1),
		new t(12, 1),
		new t(14, 2),
		new t(18, 2),
		new t(22, 3),
		new t(30, 3),
		new t(38, 4),
		new t(54, 4),
		new t(70, 5),
		new t(102, 5),
		new t(134, 6),
		new t(198, 7),
		new t(326, 8),
		new t(582, 9),
		new t(1094, 10),
		new t(2118, 24)
	], e.kInsertRangeLut = [
		0,
		0,
		8,
		8,
		0,
		16,
		8,
		16,
		16
	], e.kCopyRangeLut = [
		0,
		8,
		0,
		8,
		16,
		0,
		16,
		8,
		16
	];
})), hc = /* @__PURE__ */ s(((e) => {
	var t = dc(), n = 0, r = 1, i = 2, a = 3, o = 4, s = 5, c = 6, l = 7, u = 8, d = 9, f = 10, p = 11, m = 12, h = 13, g = 14, _ = 15, v = 16, y = 17, b = 18, x = 20;
	function S(e, t, n) {
		this.prefix = new Uint8Array(e.length), this.transform = t, this.suffix = new Uint8Array(n.length);
		for (var r = 0; r < e.length; r++) this.prefix[r] = e.charCodeAt(r);
		for (var r = 0; r < n.length; r++) this.suffix[r] = n.charCodeAt(r);
	}
	var C = [
		new S("", n, ""),
		new S("", n, " "),
		new S(" ", n, " "),
		new S("", m, ""),
		new S("", f, " "),
		new S("", n, " the "),
		new S(" ", n, ""),
		new S("s ", n, " "),
		new S("", n, " of "),
		new S("", f, ""),
		new S("", n, " and "),
		new S("", h, ""),
		new S("", r, ""),
		new S(", ", n, " "),
		new S("", n, ", "),
		new S(" ", f, " "),
		new S("", n, " in "),
		new S("", n, " to "),
		new S("e ", n, " "),
		new S("", n, "\""),
		new S("", n, "."),
		new S("", n, "\">"),
		new S("", n, "\n"),
		new S("", a, ""),
		new S("", n, "]"),
		new S("", n, " for "),
		new S("", g, ""),
		new S("", i, ""),
		new S("", n, " a "),
		new S("", n, " that "),
		new S(" ", f, ""),
		new S("", n, ". "),
		new S(".", n, ""),
		new S(" ", n, ", "),
		new S("", _, ""),
		new S("", n, " with "),
		new S("", n, "'"),
		new S("", n, " from "),
		new S("", n, " by "),
		new S("", v, ""),
		new S("", y, ""),
		new S(" the ", n, ""),
		new S("", o, ""),
		new S("", n, ". The "),
		new S("", p, ""),
		new S("", n, " on "),
		new S("", n, " as "),
		new S("", n, " is "),
		new S("", l, ""),
		new S("", r, "ing "),
		new S("", n, "\n	"),
		new S("", n, ":"),
		new S(" ", n, ". "),
		new S("", n, "ed "),
		new S("", x, ""),
		new S("", b, ""),
		new S("", c, ""),
		new S("", n, "("),
		new S("", f, ", "),
		new S("", u, ""),
		new S("", n, " at "),
		new S("", n, "ly "),
		new S(" the ", n, " of "),
		new S("", s, ""),
		new S("", d, ""),
		new S(" ", f, ", "),
		new S("", f, "\""),
		new S(".", n, "("),
		new S("", p, " "),
		new S("", f, "\">"),
		new S("", n, "=\""),
		new S(" ", n, "."),
		new S(".com/", n, ""),
		new S(" the ", n, " of the "),
		new S("", f, "'"),
		new S("", n, ". This "),
		new S("", n, ","),
		new S(".", n, " "),
		new S("", f, "("),
		new S("", f, "."),
		new S("", n, " not "),
		new S(" ", n, "=\""),
		new S("", n, "er "),
		new S(" ", p, " "),
		new S("", n, "al "),
		new S(" ", p, ""),
		new S("", n, "='"),
		new S("", p, "\""),
		new S("", f, ". "),
		new S(" ", n, "("),
		new S("", n, "ful "),
		new S(" ", f, ". "),
		new S("", n, "ive "),
		new S("", n, "less "),
		new S("", p, "'"),
		new S("", n, "est "),
		new S(" ", f, "."),
		new S("", p, "\">"),
		new S(" ", n, "='"),
		new S("", f, ","),
		new S("", n, "ize "),
		new S("", p, "."),
		new S("Â\xA0", n, ""),
		new S(" ", n, ","),
		new S("", f, "=\""),
		new S("", p, "=\""),
		new S("", n, "ous "),
		new S("", p, ", "),
		new S("", f, "='"),
		new S(" ", f, ","),
		new S(" ", p, "=\""),
		new S(" ", p, ", "),
		new S("", p, ","),
		new S("", p, "("),
		new S("", p, ". "),
		new S(" ", p, "."),
		new S("", p, "='"),
		new S(" ", p, ". "),
		new S(" ", f, "=\""),
		new S(" ", p, "='"),
		new S(" ", f, "='")
	];
	e.kTransforms = C, e.kNumTransforms = C.length;
	function ee(e, t) {
		return e[t] < 192 ? (e[t] >= 97 && e[t] <= 122 && (e[t] ^= 32), 1) : e[t] < 224 ? (e[t + 1] ^= 32, 2) : (e[t + 2] ^= 5, 3);
	}
	e.transformDictionaryWord = function(e, n, r, i, a) {
		var o = C[a].prefix, s = C[a].suffix, c = C[a].transform, l = c < m ? 0 : c - (m - 1), u = 0, h = n, g;
		l > i && (l = i);
		for (var _ = 0; _ < o.length;) e[n++] = o[_++];
		for (r += l, i -= l, c <= d && (i -= c), u = 0; u < i; u++) e[n++] = t.dictionary[r + u];
		if (g = n - i, c === f) ee(e, g);
		else if (c === p) for (; i > 0;) {
			var v = ee(e, g);
			g += v, i -= v;
		}
		for (var y = 0; y < s.length;) e[n++] = s[y++];
		return n - h;
	};
})), gc = /* @__PURE__ */ s(((e) => {
	var t = sc().BrotliInput, n = sc().BrotliOutput, r = cc(), i = dc(), a = fc().HuffmanCode, o = fc().BrotliBuildHuffmanTable, s = pc(), c = mc(), l = hc(), u = 8, d = 16, f = 256, p = 704, m = 26, h = 6, g = 2, _ = 8, v = 255, y = 1080, b = 18, x = new Uint8Array([
		1,
		2,
		3,
		4,
		0,
		5,
		17,
		6,
		16,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15
	]), S = 16, C = new Uint8Array([
		3,
		2,
		1,
		0,
		3,
		3,
		3,
		3,
		3,
		3,
		2,
		2,
		2,
		2,
		2,
		2
	]), ee = new Int8Array([
		0,
		0,
		0,
		0,
		-1,
		1,
		-2,
		2,
		-3,
		3,
		-1,
		1,
		-2,
		2,
		-3,
		3
	]), te = new Uint16Array([
		256,
		402,
		436,
		468,
		500,
		534,
		566,
		598,
		630,
		662,
		694,
		726,
		758,
		790,
		822,
		854,
		886,
		920,
		952,
		984,
		1016,
		1048,
		1080
	]);
	function ne(e) {
		var t;
		return e.readBits(1) === 0 ? 16 : (t = e.readBits(3), t > 0 ? 17 + t : (t = e.readBits(3), t > 0 ? 8 + t : 17));
	}
	function re(e) {
		if (e.readBits(1)) {
			var t = e.readBits(3);
			return t === 0 ? 1 : e.readBits(t) + (1 << t);
		}
		return 0;
	}
	function w() {
		this.meta_block_length = 0, this.input_end = 0, this.is_uncompressed = 0, this.is_metadata = !1;
	}
	function T(e) {
		var t = new w(), n, r, i;
		if (t.input_end = e.readBits(1), t.input_end && e.readBits(1)) return t;
		if (n = e.readBits(2) + 4, n === 7) {
			if (t.is_metadata = !0, e.readBits(1) !== 0) throw Error("Invalid reserved bit");
			if (r = e.readBits(2), r === 0) return t;
			for (i = 0; i < r; i++) {
				var a = e.readBits(8);
				if (i + 1 === r && r > 1 && a === 0) throw Error("Invalid size byte");
				t.meta_block_length |= a << i * 8;
			}
		} else for (i = 0; i < n; ++i) {
			var o = e.readBits(4);
			if (i + 1 === n && n > 4 && o === 0) throw Error("Invalid size nibble");
			t.meta_block_length |= o << i * 4;
		}
		return ++t.meta_block_length, !t.input_end && !t.is_metadata && (t.is_uncompressed = e.readBits(1)), t;
	}
	function E(e, t, n) {
		var r;
		return n.fillBitWindow(), t += n.val_ >>> n.bit_pos_ & v, r = e[t].bits - _, r > 0 && (n.bit_pos_ += _, t += e[t].value, t += n.val_ >>> n.bit_pos_ & (1 << r) - 1), n.bit_pos_ += e[t].bits, e[t].value;
	}
	function D(e, t, n, r) {
		for (var i = 0, s = u, c = 0, l = 0, f = 32768, p = [], m = 0; m < 32; m++) p.push(new a(0, 0));
		for (o(p, 0, 5, e, b); i < t && f > 0;) {
			var h = 0, g;
			if (r.readMoreInput(), r.fillBitWindow(), h += r.val_ >>> r.bit_pos_ & 31, r.bit_pos_ += p[h].bits, g = p[h].value & 255, g < d) c = 0, n[i++] = g, g !== 0 && (s = g, f -= 32768 >> g);
			else {
				var _ = g - 14, v, y, x = 0;
				if (g === d && (x = s), l !== x && (c = 0, l = x), v = c, c > 0 && (c -= 2, c <<= _), c += r.readBits(_) + 3, y = c - v, i + y > t) throw Error("[ReadHuffmanCodeLengths] symbol + repeat_delta > num_symbols");
				for (var S = 0; S < y; S++) n[i + S] = l;
				i += y, l !== 0 && (f -= y << 15 - l);
			}
		}
		if (f !== 0) throw Error("[ReadHuffmanCodeLengths] space = " + f);
		for (; i < t; i++) n[i] = 0;
	}
	function O(e, t, n, r) {
		var i = 0, s, c = new Uint8Array(e);
		if (r.readMoreInput(), s = r.readBits(2), s === 1) {
			for (var l, u = e - 1, d = 0, f = /* @__PURE__ */ new Int32Array(4), p = r.readBits(2) + 1; u;) u >>= 1, ++d;
			for (l = 0; l < p; ++l) f[l] = r.readBits(d) % e, c[f[l]] = 2;
			switch (c[f[0]] = 1, p) {
				case 1: break;
				case 3:
					if (f[0] === f[1] || f[0] === f[2] || f[1] === f[2]) throw Error("[ReadHuffmanCode] invalid symbols");
					break;
				case 2:
					if (f[0] === f[1]) throw Error("[ReadHuffmanCode] invalid symbols");
					c[f[1]] = 1;
					break;
				case 4:
					if (f[0] === f[1] || f[0] === f[2] || f[0] === f[3] || f[1] === f[2] || f[1] === f[3] || f[2] === f[3]) throw Error("[ReadHuffmanCode] invalid symbols");
					r.readBits(1) ? (c[f[2]] = 3, c[f[3]] = 3) : c[f[0]] = 2;
			}
		} else {
			var l, m = new Uint8Array(b), h = 32, g = 0, v = [
				new a(2, 0),
				new a(2, 4),
				new a(2, 3),
				new a(3, 2),
				new a(2, 0),
				new a(2, 4),
				new a(2, 3),
				new a(4, 1),
				new a(2, 0),
				new a(2, 4),
				new a(2, 3),
				new a(3, 2),
				new a(2, 0),
				new a(2, 4),
				new a(2, 3),
				new a(4, 5)
			];
			for (l = s; l < b && h > 0; ++l) {
				var y = x[l], S = 0, C;
				r.fillBitWindow(), S += r.val_ >>> r.bit_pos_ & 15, r.bit_pos_ += v[S].bits, C = v[S].value, m[y] = C, C !== 0 && (h -= 32 >> C, ++g);
			}
			if (g !== 1 && h !== 0) throw Error("[ReadHuffmanCode] invalid num_codes or space");
			D(m, e, c, r);
		}
		if (i = o(t, n, _, c, e), i === 0) throw Error("[ReadHuffmanCode] BuildHuffmanTable failed: ");
		return i;
	}
	function ie(e, t, n) {
		var r = E(e, t, n), i = c.kBlockLengthPrefixCode[r].nbits;
		return c.kBlockLengthPrefixCode[r].offset + n.readBits(i);
	}
	function ae(e, t, n) {
		var r;
		return e < S ? (n += C[e], n &= 3, r = t[n] + ee[e]) : r = e - S + 1, r;
	}
	function k(e, t) {
		for (var n = e[t], r = t; r; --r) e[r] = e[r - 1];
		e[0] = n;
	}
	function oe(e, t) {
		for (var n = /* @__PURE__ */ new Uint8Array(256), r = 0; r < 256; ++r) n[r] = r;
		for (r = 0; r < t; ++r) {
			var i = e[r];
			e[r] = n[i], i && k(n, i);
		}
	}
	function se(e, t) {
		this.alphabet_size = e, this.num_htrees = t, this.codes = Array(t + t * te[e + 31 >>> 5]), this.htrees = new Uint32Array(t);
	}
	se.prototype.decode = function(e) {
		var t, n, r = 0;
		for (t = 0; t < this.num_htrees; ++t) this.htrees[t] = r, n = O(this.alphabet_size, this.codes, r, e), r += n;
	};
	function ce(e, t) {
		var n = {
			num_htrees: null,
			context_map: null
		}, r, i = 0, o, s;
		t.readMoreInput();
		var c = n.num_htrees = re(t) + 1, l = n.context_map = new Uint8Array(e);
		if (c <= 1) return n;
		for (r = t.readBits(1), r && (i = t.readBits(4) + 1), o = [], s = 0; s < y; s++) o[s] = new a(0, 0);
		for (O(c + i, o, 0, t), s = 0; s < e;) {
			var u;
			if (t.readMoreInput(), u = E(o, 0, t), u === 0) l[s] = 0, ++s;
			else if (u <= i) for (var d = 1 + (1 << u) + t.readBits(u); --d;) {
				if (s >= e) throw Error("[DecodeContextMap] i >= context_map_size");
				l[s] = 0, ++s;
			}
			else l[s] = u - i, ++s;
		}
		return t.readBits(1) && oe(l, e), n;
	}
	function le(e, t, n, r, i, a, o) {
		var s = n * 2, c = n, l = E(t, n * y, o), u = l === 0 ? i[s + (a[c] & 1)] : l === 1 ? i[s + (a[c] - 1 & 1)] + 1 : l - 2;
		u >= e && (u -= e), r[n] = u, i[s + (a[c] & 1)] = u, ++a[c];
	}
	function ue(e, t, n, i, a, o) {
		var s = a + 1, c = n & a, l = o.pos_ & r.IBUF_MASK, u;
		if (t < 8 || o.bit_pos_ + (t << 3) < o.bit_end_pos_) for (; t-- > 0;) o.readMoreInput(), i[c++] = o.readBits(8), c === s && (e.write(i, s), c = 0);
		else {
			if (o.bit_end_pos_ < 32) throw Error("[CopyUncompressedBlockToOutput] br.bit_end_pos_ < 32");
			for (; o.bit_pos_ < 32;) i[c] = o.val_ >>> o.bit_pos_, o.bit_pos_ += 8, ++c, --t;
			if (u = o.bit_end_pos_ - o.bit_pos_ >> 3, l + u > r.IBUF_MASK) {
				for (var d = r.IBUF_MASK + 1 - l, f = 0; f < d; f++) i[c + f] = o.buf_[l + f];
				u -= d, c += d, t -= d, l = 0;
			}
			for (var f = 0; f < u; f++) i[c + f] = o.buf_[l + f];
			if (c += u, t -= u, c >= s) {
				e.write(i, s), c -= s;
				for (var f = 0; f < c; f++) i[f] = i[s + f];
			}
			for (; c + t >= s;) {
				if (u = s - c, o.input_.read(i, c, u) < u) throw Error("[CopyUncompressedBlockToOutput] not enough bytes");
				e.write(i, s), t -= u, c = 0;
			}
			if (o.input_.read(i, c, t) < t) throw Error("[CopyUncompressedBlockToOutput] not enough bytes");
			o.reset();
		}
	}
	function de(e) {
		var t = e.bit_pos_ + 7 & -8;
		return e.readBits(t - e.bit_pos_) == 0;
	}
	function fe(e) {
		var n = new r(new t(e));
		return ne(n), T(n).meta_block_length;
	}
	e.BrotliDecompressedSize = fe, e.BrotliDecompressBuffer = function(e, r) {
		var i = new t(e);
		r ??= fe(e);
		var a = new n(new Uint8Array(r));
		return pe(i, a), a.pos < a.buffer.length && (a.buffer = a.buffer.subarray(0, a.pos)), a.buffer;
	};
	function pe(e, t) {
		var n, o = 0, u = 0, d = 0, _, v = 0, b, x, C, ee, te = [
			16,
			15,
			11,
			4
		], w = 0, D = 0, k = 0, oe = [
			new se(0, 0),
			new se(0, 0),
			new se(0, 0)
		], fe, pe, A, me = 128 + r.READ_SIZE;
		A = new r(e), d = ne(A), _ = (1 << d) - 16, b = 1 << d, x = b - 1, C = new Uint8Array(b + me + i.maxDictionaryWordLength), ee = b, fe = [], pe = [];
		for (var he = 0; he < 3 * y; he++) fe[he] = new a(0, 0), pe[he] = new a(0, 0);
		for (; !u;) {
			var ge = 0, _e, ve = [
				1 << 28,
				1 << 28,
				1 << 28
			], ye = [0], be = [
				1,
				1,
				1
			], xe = [
				0,
				1,
				0,
				1,
				0,
				1
			], Se = [0], Ce, we, Te, Ee, De = null, Oe = null, ke, Ae = null, je, Me = 0, Ne = null, Pe = 0, Fe = 0, Ie = null, Le = 0, Re = 0, ze = 0, Be, Ve;
			for (n = 0; n < 3; ++n) oe[n].codes = null, oe[n].htrees = null;
			A.readMoreInput();
			var He = T(A);
			if (ge = He.meta_block_length, o + ge > t.buffer.length) {
				var Ue = new Uint8Array(o + ge);
				Ue.set(t.buffer), t.buffer = Ue;
			}
			if (u = He.input_end, _e = He.is_uncompressed, He.is_metadata) for (de(A); ge > 0; --ge) A.readMoreInput(), A.readBits(8);
			else if (ge !== 0) {
				if (_e) A.bit_pos_ = A.bit_pos_ + 7 & -8, ue(t, ge, o, C, x, A), o += ge;
				else {
					for (n = 0; n < 3; ++n) be[n] = re(A) + 1, be[n] >= 2 && (O(be[n] + 2, fe, n * y, A), O(m, pe, n * y, A), ve[n] = ie(pe, n * y, A), Se[n] = 1);
					for (A.readMoreInput(), Ce = A.readBits(2), we = S + (A.readBits(4) << Ce), Te = (1 << Ce) - 1, Ee = we + (48 << Ce), Oe = new Uint8Array(be[0]), n = 0; n < be[0]; ++n) A.readMoreInput(), Oe[n] = A.readBits(2) << 1;
					var We = ce(be[0] << h, A);
					ke = We.num_htrees, De = We.context_map;
					var Ge = ce(be[2] << g, A);
					for (je = Ge.num_htrees, Ae = Ge.context_map, oe[0] = new se(f, ke), oe[1] = new se(p, be[1]), oe[2] = new se(Ee, je), n = 0; n < 3; ++n) oe[n].decode(A);
					for (Ne = 0, Ie = 0, Be = Oe[ye[0]], Re = s.lookupOffsets[Be], ze = s.lookupOffsets[Be + 1], Ve = oe[1].htrees[0]; ge > 0;) {
						var Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt;
						for (A.readMoreInput(), ve[1] === 0 && (le(be[1], fe, 1, ye, xe, Se, A), ve[1] = ie(pe, y, A), Ve = oe[1].htrees[ye[1]]), --ve[1], Ke = E(oe[1].codes, Ve, A), qe = Ke >> 6, qe >= 2 ? (qe -= 2, Qe = -1) : Qe = 0, Je = c.kInsertRangeLut[qe] + (Ke >> 3 & 7), Ye = c.kCopyRangeLut[qe] + (Ke & 7), Xe = c.kInsertLengthPrefixCode[Je].offset + A.readBits(c.kInsertLengthPrefixCode[Je].nbits), Ze = c.kCopyLengthPrefixCode[Ye].offset + A.readBits(c.kCopyLengthPrefixCode[Ye].nbits), D = C[o - 1 & x], k = C[o - 2 & x], tt = 0; tt < Xe; ++tt) A.readMoreInput(), ve[0] === 0 && (le(be[0], fe, 0, ye, xe, Se, A), ve[0] = ie(pe, 0, A), Me = ye[0] << h, Ne = Me, Be = Oe[ye[0]], Re = s.lookupOffsets[Be], ze = s.lookupOffsets[Be + 1]), et = s.lookup[Re + D] | s.lookup[ze + k], Pe = De[Ne + et], --ve[0], k = D, D = E(oe[0].codes, oe[0].htrees[Pe], A), C[o & x] = D, (o & x) === x && t.write(C, b), ++o;
						if (ge -= Xe, ge <= 0) break;
						if (Qe < 0) {
							var et;
							if (A.readMoreInput(), ve[2] === 0 && (le(be[2], fe, 2, ye, xe, Se, A), ve[2] = ie(pe, 2 * y, A), Fe = ye[2] << g, Ie = Fe), --ve[2], et = (Ze > 4 ? 3 : Ze - 2) & 255, Le = Ae[Ie + et], Qe = E(oe[2].codes, oe[2].htrees[Le], A), Qe >= we) {
								var rt, it, at;
								Qe -= we, it = Qe & Te, Qe >>= Ce, rt = (Qe >> 1) + 1, at = (2 + (Qe & 1) << rt) - 4, Qe = we + (at + A.readBits(rt) << Ce) + it;
							}
						}
						if ($e = ae(Qe, te, w), $e < 0) throw Error("[BrotliDecompress] invalid distance");
						if (v = o < _ && v !== _ ? o : _, nt = o & x, $e > v) {
							if (Ze >= i.minDictionaryWordLength && Ze <= i.maxDictionaryWordLength) {
								var at = i.offsetsByLength[Ze], ot = $e - v - 1, st = i.sizeBitsByLength[Ze], ct = ot & (1 << st) - 1, lt = ot >> st;
								if (at += ct * Ze, lt < l.kNumTransforms) {
									var ut = l.transformDictionaryWord(C, nt, at, Ze, lt);
									if (nt += ut, o += ut, ge -= ut, nt >= ee) {
										t.write(C, b);
										for (var dt = 0; dt < nt - ee; dt++) C[dt] = C[ee + dt];
									}
								} else throw Error("Invalid backward reference. pos: " + o + " distance: " + $e + " len: " + Ze + " bytes left: " + ge);
							} else throw Error("Invalid backward reference. pos: " + o + " distance: " + $e + " len: " + Ze + " bytes left: " + ge);
						} else {
							if (Qe > 0 && (te[w & 3] = $e, ++w), Ze > ge) throw Error("Invalid backward reference. pos: " + o + " distance: " + $e + " len: " + Ze + " bytes left: " + ge);
							for (tt = 0; tt < Ze; ++tt) C[o & x] = C[o - $e & x], (o & x) === x && t.write(C, b), ++o, --ge;
						}
						D = C[o - 1 & x], k = C[o - 2 & x];
					}
					o &= 0x3fffffff;
				}
			}
		}
		t.write(C, o & x);
	}
	e.BrotliDecompress = pe, i.init();
})), _c = /* @__PURE__ */ s(((e, t) => {
	t.exports = gc().BrotliDecompressBuffer;
})), vc = /* @__PURE__ */ c({
	create: () => Sc,
	defaultLanguage: () => Ol,
	logErrors: () => !1,
	registerFormat: () => xc,
	setDefaultLanguage: () => Cc
});
function yc(e, t, n, r) {
	Object.defineProperty(e, t, {
		get: n,
		set: r,
		enumerable: !0,
		configurable: !0
	});
}
function bc(e) {
	return e && e.__esModule ? e.default : e;
}
function xc(e) {
	Dl.push(e);
}
function Sc(e, t) {
	for (let n = 0; n < Dl.length; n++) {
		let r = Dl[n];
		if (r.probe(e)) {
			let n = new r(new Mo(e));
			return t ? n.getFont(t) : n;
		}
	}
	throw Error("Unknown font format");
}
function Cc(e = "en") {
	Ol = e;
}
function wc(e, t, n) {
	if (n.get) {
		let e = n.get;
		n.get = function() {
			let n = e.call(this);
			return Object.defineProperty(this, t, { value: n }), n;
		};
	} else if (typeof n.value == "function") {
		let e = n.value;
		return { get() {
			let n = /* @__PURE__ */ new Map();
			function r(...t) {
				let r = t.length > 0 ? t[0] : "value";
				if (n.has(r)) return n.get(r);
				let i = e.apply(this, t);
				return n.set(r, i), i;
			}
			return Object.defineProperty(this, t, { value: r }), r;
		} };
	}
}
function Tc(e, t, n = 0) {
	return e === 1 && Jl[n] ? Jl[n] : ql[e][t];
}
function Ec(e) {
	let t = Kl.get(e);
	if (t) return t;
	let n = Gl[e];
	if (n) {
		let t = /* @__PURE__ */ new Map();
		for (let e = 0; e < n.length; e++) t.set(n.charCodeAt(e), 128 + e);
		return Kl.set(e, t), t;
	}
	if (Wl.has(e)) {
		let t = new TextDecoder(e), n = /* @__PURE__ */ new Uint8Array(128);
		for (let e = 0; e < 128; e++) n[e] = 128 + e;
		let r = /* @__PURE__ */ new Map(), i = t.decode(n);
		for (let e = 0; e < 128; e++) r.set(i.charCodeAt(e), 128 + e);
		return Kl.set(e, r), r;
	}
}
function Dc(e) {
	let t = new U({
		lookupType: R,
		flags: Iu,
		subTableCount: R,
		subTables: new V(new G(R, e), "subTableCount"),
		markFilteringSet: new hs(R, (e) => e.flags.flags.useMarkFilteringSet)
	});
	return new os(new G(R, t), R);
}
function Oc(e = {}, t = R) {
	let n = Object.assign({
		newState: R,
		flags: R
	}, e), r = new U(n), i = new Sp(new V(R, (e) => e.nClasses));
	return new U({
		nClasses: z,
		classTable: new G(z, new Cp(t)),
		stateArray: new G(z, i),
		entryTable: new G(z, new Sp(r))
	});
}
function kc(e = {}, t = R) {
	let n = new U({
		version() {
			return 8;
		},
		firstGlyph: R,
		values: new V(L, R)
	}), r = Object.assign({
		newStateOffset: R,
		newState: (e) => (e.newStateOffset - (e.parent.stateArray.base - e.parent._startOffset)) / e.parent.nClasses,
		flags: R
	}, e), i = new U(r), a = new Sp(new V(L, (e) => e.nClasses));
	return new U({
		nClasses: R,
		classTable: new G(R, n),
		stateArray: new G(R, a),
		entryTable: new G(R, new Sp(i))
	});
}
function Ac(e, t) {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = n + r >> 1, a = t(e[i]);
		if (a < 0) r = i - 1;
		else if (a > 0) n = i + 1;
		else return i;
	}
	return -1;
}
function jc(e, t) {
	let n = [];
	for (; e < t;) n.push(e++);
	return n;
}
function Mc(e) {
	let t = e.length * .75;
	e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
	let n = new Uint8Array(t), r = 0;
	for (let t = 0, i = e.length; t < i; t += 4) {
		let i = sm[e.charCodeAt(t)], a = sm[e.charCodeAt(t + 1)], o = sm[e.charCodeAt(t + 2)], s = sm[e.charCodeAt(t + 3)];
		n[r++] = i << 2 | a >> 4, n[r++] = (a & 15) << 4 | o >> 2, n[r++] = (o & 3) << 6 | s & 63;
	}
	return n;
}
function Nc(e) {
	return pm[e];
}
function Pc(e) {
	let t = e.length, n = 0;
	for (; n < t;) {
		let r = e.charCodeAt(n++);
		if (55296 <= r && r <= 56319 && n < t) {
			let t = e.charCodeAt(n);
			56320 <= t && t <= 57343 && (n++, r = ((r & 1023) << 10) + (t & 1023) + 65536);
		}
		let i = Rs(r);
		if (i !== "Common" && i !== "Inherited" && i !== "Unknown") return fm[i];
	}
	return fm.Unknown;
}
function Fc(e) {
	for (let t = 0; t < e.length; t++) {
		let n = Rs(e[t]);
		if (n !== "Common" && n !== "Inherited" && n !== "Unknown") return fm[n];
	}
	return fm.Unknown;
}
function Ic(e) {
	return mm[e] ? "rtl" : "ltr";
}
function Lc(e) {
	let t = {};
	for (let n in e) {
		let r;
		(r = vm[n]) && (t[r[0]] ?? (t[r[0]] = {}), t[r[0]][r[1]] = e[n]);
	}
	return t;
}
function Rc(e) {
	let [t, n] = e;
	if (isNaN(t)) var r = _m[t] && _m[t].code;
	else var r = t;
	if (isNaN(n)) var i = _m[t] && _m[t][n];
	else var i = n;
	return [r, i];
}
function zc(e) {
	let t = {};
	if (Array.isArray(e)) for (let n = 0; n < e.length; n++) {
		let r, i = Rc(e[n]);
		(r = ym[i[0]] && ym[i[0]][i[1]]) && (t[r] = !0);
	}
	else if (typeof e == "object") for (let n in e) {
		let r = e[n];
		for (let e in r) {
			let i, a = Rc([n, e]);
			r[e] && (i = ym[a[0]] && ym[a[0]][a[1]]) && (t[i] = !0);
		}
	}
	return Object.keys(t);
}
function Bc(e, t, n, r = !1, i = !1) {
	let a = e.splice(n[0] - (n[1] - 1), n[1]);
	i && a.reverse();
	let o = e.splice(t[0], t[1], ...a);
	return r && o.reverse(), e.splice(n[0] - (t[1] - 1), 0, ...o), e;
}
function Vc(e, t, n, r) {
	switch (r - n + 1, t) {
		case 0: return e;
		case 1: return Bc(e, [n, 1], [r, 0]);
		case 2: return Bc(e, [n, 0], [r, 1]);
		case 3: return Bc(e, [n, 1], [r, 1]);
		case 4: return Bc(e, [n, 2], [r, 0]);
		case 5: return Bc(e, [n, 2], [r, 0], !0, !1);
		case 6: return Bc(e, [n, 0], [r, 2]);
		case 7: return Bc(e, [n, 0], [r, 2], !1, !0);
		case 8: return Bc(e, [n, 1], [r, 2]);
		case 9: return Bc(e, [n, 1], [r, 2], !1, !0);
		case 10: return Bc(e, [n, 2], [r, 1]);
		case 11: return Bc(e, [n, 2], [r, 1], !0, !1);
		case 12: return Bc(e, [n, 2], [r, 2]);
		case 13: return Bc(e, [n, 2], [r, 2], !0, !1);
		case 14: return Bc(e, [n, 2], [r, 2], !1, !0);
		case 15: return Bc(e, [n, 2], [r, 2], !0, !0);
		default: throw Error(`Unknown verb: ${t}`);
	}
}
function Hc(e) {
	let t = Xm.get(e);
	if (t) return t - 1;
	let n = Is(e);
	return n === "Mn" || n === "Me" || n === "Cf" ? Qm.Transparent : Qm.Non_Joining;
}
function Uc(e) {
	return Th(e) ? Fh : Eh(e) ? Ih : Dh(e) ? Lh : Ah(e) ? Rh : kh(e) ? zh : Oh(e) ? Bh : Ph;
}
function Wc(e, t, n) {
	return new dh(e, e.glyphForCodePoint(t).id, [t], n);
}
function Gc(e, t, n) {
	let r = e[t], i = r.codePoints[0] - ph, a = vh + i % bh;
	i = i / bh | 0;
	let o = gh + i / yh | 0, s = _h + i % yh;
	if (!n.hasGlyphForCodePoint(o) || !n.hasGlyphForCodePoint(s) || a !== vh && !n.hasGlyphForCodePoint(a)) return t;
	let c = Wc(n, o, r.features);
	c.features.ljmo = !0;
	let l = Wc(n, s, r.features);
	l.features.vjmo = !0;
	let u = [c, l];
	if (a > vh) {
		let e = Wc(n, a, r.features);
		e.features.tjmo = !0, u.push(e);
	}
	return e.splice(t, 1, ...u), t + u.length - 1;
}
function Kc(e, t, n) {
	let r = e[t], i = Uc(e[t].codePoints[0]), a = e[t - 1].codePoints[0], o = Uc(a), s, c, l, u;
	if (o === Rh && i === Lh) s = a, u = r;
	else {
		i === Ih ? (c = e[t - 1], l = r) : (c = e[t - 2], l = e[t - 1], u = r);
		let n = c.codePoints[0], a = l.codePoints[0];
		jh(n) && Mh(a) && (s = ph + ((n - gh) * yh + (a - _h)) * bh);
	}
	let d = u && u.codePoints[0] || vh;
	if (s != null && (d === vh || Nh(d))) {
		let i = s + (d - vh);
		if (n.hasGlyphForCodePoint(i)) {
			let a = o === Ih ? 3 : 2;
			return e.splice(t - a + 1, a, Wc(n, i, r.features)), t - a + 1;
		}
	}
	return c && (c.features.ljmo = !0), l && (l.features.vjmo = !0), u && (u.features.tjmo = !0), o === Rh ? (Gc(e, t - 1, n), t + 1) : t;
}
function qc(e) {
	switch (Uc(e)) {
		case Rh:
		case zh: return 1;
		case Ih: return 2;
		case Lh: return 3;
	}
}
function Jc(e, t, n) {
	let r = e[t], i = e[t].codePoints[0];
	if (n.glyphForCodePoint(i).advanceWidth === 0) return;
	let a = qc(e[t - 1].codePoints[0]);
	return e.splice(t, 1), e.splice(t - a, 0, r);
}
function Yc(e, t, n) {
	let r = e[t], i = e[t].codePoints[0];
	if (n.hasGlyphForCodePoint(wh)) {
		let a = Wc(n, wh, r.features), o = n.glyphForCodePoint(i).advanceWidth === 0 ? t : t + 1;
		e.splice(o, 0, a), t++;
	}
	return t;
}
function Xc(e) {
	return tg.get(e.codePoints[0]) >> 8;
}
function Zc(e) {
	return 1 << (tg.get(e.codePoints[0]) & 255);
}
function Qc(e, t) {
	let n = 0, r = 0;
	for (let [e, i, a] of ng.match(t.map(Xc))) {
		if (e > r) {
			++n;
			for (let i = r; i < e; i++) t[i].shaperInfo = new ig(Y.X, X.End, "non_indic_cluster", n);
		}
		++n;
		for (let r = e; r <= i; r++) t[r].shaperInfo = new ig(1 << Xc(t[r]), Zc(t[r]), a[0], n);
		r = i + 1;
	}
	if (r < t.length) {
		++n;
		for (let e = r; e < t.length; e++) t[e].shaperInfo = new ig(Y.X, X.End, "non_indic_cluster", n);
	}
}
function $c(e) {
	return e.shaperInfo.category & Yh;
}
function el(e) {
	return e.shaperInfo.category & Xh;
}
function tl(e) {
	return e.shaperInfo.category & Zh;
}
function nl(e, t) {
	for (let n of e) n.features = { [t]: !0 };
	return e[0]._font._layoutEngine.engine.GSUBProcessor.applyFeatures([t], e), e.length === 1;
}
function rl(e, t, n) {
	let r = [
		n,
		t,
		n
	];
	return nl(r.slice(0, 2), "blwf") || nl(r.slice(1, 3), "blwf") ? X.Below_C : nl(r.slice(0, 2), "pstf") || nl(r.slice(1, 3), "pstf") || nl(r.slice(0, 2), "pref") || nl(r.slice(1, 3), "pref") ? X.Post_C : X.Base_C;
}
function il(e, t, n) {
	let r = n.indicConfig, i = e._layoutEngine.engine.GSUBProcessor.features, a = e.glyphForCodePoint(9676).id, o = e.glyphForCodePoint(r.virama).id;
	if (o) {
		let n = new dh(e, o, [r.virama]);
		for (let r = 0; r < t.length; r++) t[r].shaperInfo.position === X.Base_C && (t[r].shaperInfo.position = rl(e, t[r].copy(), n));
	}
	for (let o = 0, s = ol(t, 0); o < t.length; o = s, s = ol(t, o)) {
		let { category: c, syllableType: l } = t[o].shaperInfo;
		if (l === "symbol_cluster" || l === "non_indic_cluster") continue;
		if (l === "broken_cluster" && a) {
			let n = new dh(e, a, [9676]);
			n.shaperInfo = new ig(1 << Xc(n), Zc(n), t[o].shaperInfo.syllableType, t[o].shaperInfo.syllable);
			let r = o;
			for (; r < s && t[r].shaperInfo.category === Y.Repha;) r++;
			t.splice(r++, 0, n), s++;
		}
		let u = s, d = o, f = !1;
		if (r.rephPos !== X.Ra_To_Become_Reph && i.rphf && o + 3 <= s && (r.rephMode === "Implicit" && !el(t[o + 2]) || r.rephMode === "Explicit" && t[o + 2].shaperInfo.category === Y.ZWJ)) {
			let e = [
				t[o].copy(),
				t[o + 1].copy(),
				t[o + 2].copy()
			];
			if (nl(e.slice(0, 2), "rphf") || r.rephMode === "Explicit" && nl(e, "rphf")) {
				for (d += 2; d < s && el(t[d]);) d++;
				u = o, f = !0;
			}
		} else if (r.rephMode === "Log_Repha" && t[o].shaperInfo.category === Y.Repha) {
			for (d++; d < s && el(t[d]);) d++;
			u = o, f = !0;
		}
		switch (r.basePos) {
			case "Last": {
				let e = s, n = !1;
				do {
					let r = t[--e].shaperInfo;
					if ($c(t[e])) {
						if (r.position !== X.Below_C && (r.position !== X.Post_C || n)) {
							u = e;
							break;
						}
						r.position === X.Below_C && (n = !0), u = e;
					} else if (o < e && r.category === Y.ZWJ && t[e - 1].shaperInfo.category === Y.H) break;
				} while (e > d);
				break;
			}
			case "First":
				u = o;
				for (let e = u + 1; e < s; e++) $c(t[e]) && (t[e].shaperInfo.position = X.Below_C);
		}
		f && u === o && d - u <= 2 && (f = !1);
		for (let e = o; e < u; e++) {
			let n = t[e].shaperInfo;
			n.position = Math.min(X.Pre_C, n.position);
		}
		u < s && (t[u].shaperInfo.position = X.Base_C);
		for (let e = u + 1; e < s; e++) if (t[e].shaperInfo.category === Y.M) {
			for (let n = e + 1; n < s; n++) if ($c(t[n])) {
				t[n].shaperInfo.position = X.Final_C;
				break;
			}
			break;
		}
		if (f && (t[o].shaperInfo.position = X.Ra_To_Become_Reph), n.isOldSpec) {
			let e = n.unicodeScript !== "Malayalam";
			for (let n = u + 1; n < s; n++) if (t[n].shaperInfo.category === Y.H) {
				let r;
				for (r = s - 1; r > n && !($c(t[r]) || e && t[r].shaperInfo.category === Y.H); r--);
				if (t[r].shaperInfo.category !== Y.H && r > n) {
					let e = t[n];
					t.splice(n, 0, ...t.splice(n + 1, r - n)), t[r] = e;
				}
				break;
			}
		}
		let p = X.Start;
		for (let e = o; e < s; e++) {
			let n = t[e].shaperInfo;
			if (n.category & (Xh | Y.N | Y.RS | Y.CM | Zh & n.category)) {
				if (n.position = p, n.category === Y.H && n.position === X.Pre_M) {
					for (let r = e; r > o; r--) if (t[r - 1].shaperInfo.position !== X.Pre_M) {
						n.position = t[r - 1].shaperInfo.position;
						break;
					}
				}
			} else n.position !== X.SMVD && (p = n.position);
		}
		let m = u;
		for (let e = u + 1; e < s; e++) if ($c(t[e])) {
			for (let n = m + 1; n < e; n++) t[n].shaperInfo.position < X.SMVD && (t[n].shaperInfo.position = t[e].shaperInfo.position);
			m = e;
		} else t[e].shaperInfo.category === Y.M && (m = e);
		let h = t.slice(o, s);
		h.sort((e, t) => e.shaperInfo.position - t.shaperInfo.position), t.splice(o, h.length, ...h);
		for (let e = o; e < s; e++) if (t[e].shaperInfo.position === X.Base_C) {
			u = e;
			break;
		}
		for (let e = o; e < s && t[e].shaperInfo.position === X.Ra_To_Become_Reph; e++) t[e].features.rphf = !0;
		let g = !n.isOldSpec && r.blwfMode === "Pre_And_Post";
		for (let e = o; e < u; e++) t[e].features.half = !0, g && (t[e].features.blwf = !0);
		for (let e = u + 1; e < s; e++) t[e].features.abvf = !0, t[e].features.pstf = !0, t[e].features.blwf = !0;
		if (n.isOldSpec && n.unicodeScript === "Devanagari") for (let e = o; e + 1 < u; e++) t[e].shaperInfo.category === Y.Ra && t[e + 1].shaperInfo.category === Y.H && (e + 1 === u || t[e + 2].shaperInfo.category === Y.ZWJ) && (t[e].features.blwf = !0, t[e + 1].features.blwf = !0);
		if (i.pref && u + 2 < s) {
			for (let e = u + 1; e + 2 - 1 < s; e++) if (nl([t[e].copy(), t[e + 1].copy()], "pref")) {
				for (let n = 0; n < 2; n++) t[e++].features.pref = !0;
				if (i.cfar) for (; e < s; e++) t[e].features.cfar = !0;
				break;
			}
		}
		for (let e = o + 1; e < s; e++) if (el(t[e])) {
			let n = t[e].shaperInfo.category === Y.ZWNJ, r = e;
			do
				r--, n && delete t[r].features.half;
			while (r > o && !$c(t[r]));
		}
	}
}
function al(e, t, n) {
	let r = n.indicConfig, i = e._layoutEngine.engine.GSUBProcessor.features;
	for (let e = 0, a = ol(t, 0); e < t.length; e = a, a = ol(t, e)) {
		let o = !!i.pref, s = e;
		for (; s < a; s++) if (t[s].shaperInfo.position >= X.Base_C) {
			if (o && s + 1 < a) {
				for (let e = s + 1; e < a; e++) if (t[e].features.pref) {
					if (!(t[e].substituted && t[e].isLigated && !t[e].isMultiplied)) {
						for (s = e; s < a && tl(t[s]);) s++;
						t[s].shaperInfo.position = X.BASE_C, o = !1;
					}
					break;
				}
			}
			if (n.unicodeScript === "Malayalam") for (let e = s + 1; e < a; e++) {
				for (; e < a && el(t[e]);) e++;
				if (e === a || !tl(t[e])) break;
				for (e++; e < a && el(t[e]);) e++;
				e < a && $c(t[e]) && t[e].shaperInfo.position === X.Below_C && (s = e, t[s].shaperInfo.position = X.Base_C);
			}
			e < s && t[s].shaperInfo.position > X.Base_C && s--;
			break;
		}
		if (s === a && e < s && t[s - 1].shaperInfo.category === Y.ZWJ && s--, s < a) for (; e < s && t[s].shaperInfo.category & (Y.N | Zh);) s--;
		if (e + 1 < a && e < s) {
			let r = s === a ? s - 2 : s - 1;
			if (n.unicodeScript !== "Malayalam" && n.unicodeScript !== "Tamil") {
				for (; r > e && !(t[r].shaperInfo.category & (Y.M | Zh));) r--;
				tl(t[r]) && t[r].shaperInfo.position !== X.Pre_M ? r + 1 < a && el(t[r + 1]) && r++ : r = e;
			}
			if (e < r && t[r].shaperInfo.position !== X.Pre_M) {
				for (let n = r; n > e; n--) if (t[n - 1].shaperInfo.position === X.Pre_M) {
					let e = n - 1;
					e < s && s <= r && s--;
					let i = t[e];
					t.splice(e, 0, ...t.splice(e + 1, r - e)), t[r] = i, r--;
				}
			}
		}
		if (e + 1 < a && t[e].shaperInfo.position === X.Ra_To_Become_Reph && t[e].shaperInfo.category === Y.Repha !== (t[e].isLigated && !t[e].isMultiplied)) {
			let n, i = r.rephPos, o = !1;
			if (i !== X.After_Post) {
				for (n = e + 1; n < s && !tl(t[n]);) n++;
				if (n < s && tl(t[n]) && (n + 1 < s && el(t[n + 1]) && n++, o = !0), !o && i === X.After_Main) {
					for (n = s; n + 1 < a && t[n + 1].shaperInfo.position <= X.After_Main;) n++;
					o = n < a;
				}
				if (!o && i === X.After_Sub) {
					for (n = s; n + 1 < a && !(t[n + 1].shaperInfo.position & (X.Post_C | X.After_Post | X.SMVD));) n++;
					o = n < a;
				}
			}
			if (!o) {
				for (n = e + 1; n < s && !tl(t[n]);) n++;
				n < s && tl(t[n]) && (n + 1 < s && el(t[n + 1]) && n++, o = !0);
			}
			if (!o) {
				for (n = a - 1; n > e && t[n].shaperInfo.position === X.SMVD;) n--;
				if (tl(t[n])) for (let e = s + 1; e < n; e++) t[e].shaperInfo.category === Y.M && n--;
			}
			let c = t[e];
			t.splice(e, 0, ...t.splice(e + 1, n - e)), t[n] = c, e < s && s <= n && s--;
		}
		if (o && s + 1 < a) {
			for (let r = s + 1; r < a; r++) if (t[r].features.pref) {
				if (t[r].isLigated && !t[r].isMultiplied) {
					let i = s;
					if (n.unicodeScript !== "Malayalam" && n.unicodeScript !== "Tamil") {
						for (; i > e && !(t[i - 1].shaperInfo.category & (Y.M | Zh));) i--;
						if (i > e && t[i - 1].shaperInfo.category === Y.M) {
							let e = r;
							for (let n = s + 1; n < e; n++) if (t[n].shaperInfo.category === Y.M) {
								i--;
								break;
							}
						}
					}
					i > e && tl(t[i - 1]) && i < a && el(t[i]) && i++;
					let o = r, c = t[o];
					t.splice(i + 1, 0, ...t.splice(i, o - i)), t[i] = c, i <= s && s < o && s++;
				}
				break;
			}
		}
		t[e].shaperInfo.position !== X.Pre_M || e && /Cf|Mn/.test(Is(t[e - 1].codePoints[0])) || (t[e].features.init = !0);
	}
}
function ol(e, t) {
	if (t >= e.length) return t;
	let n = e[t].shaperInfo.syllable;
	for (; ++t < e.length && e[t].shaperInfo.syllable === n;);
	return t;
}
function sl(e) {
	return sg.get(e.codePoints[0]);
}
function cl(e, t) {
	let n = 0;
	for (let [e, r, i] of cg.match(t.map(sl))) {
		++n;
		for (let a = e; a <= r; a++) t[a].shaperInfo = new lg(ag[sl(t[a])], i[0], n);
		let a = t[e].shaperInfo.category === "R" ? 1 : Math.min(3, r - e);
		for (let n = e; n < e + a; n++) t[n].features.rphf = !0;
	}
}
function ll(e, t) {
	for (let e of t) e.substituted = !1;
}
function ul(e, t) {
	for (let e of t) e.substituted && e.features.rphf && (e.shaperInfo.category = "R");
}
function dl(e, t) {
	for (let e of t) e.substituted && (e.shaperInfo.category = "VPre");
}
function fl(e, t) {
	let n = e.glyphForCodePoint(9676).id;
	for (let r = 0, i = pl(t, 0); r < t.length; r = i, i = pl(t, r)) {
		let a, o, s = t[r].shaperInfo, c = s.syllableType;
		if (c === "virama_terminated_cluster" || c === "standard_cluster" || c === "broken_cluster") {
			if (c === "broken_cluster" && n) {
				let o = new dh(e, n, [9676]);
				for (o.shaperInfo = s, a = r; a < i && t[a].shaperInfo.category === "R"; a++);
				t.splice(++a, 0, o), i++;
			}
			if (s.category === "R" && i - r > 1) {
				for (a = r + 1; a < i; a++) if (s = t[a].shaperInfo, hl(s) || ml(t[a])) {
					ml(t[a]) && a--, t.splice(r, 0, ...t.splice(r + 1, a - r), t[a]);
					break;
				}
			}
			for (a = r, o = i; a < i; a++) s = t[a].shaperInfo, hl(s) || ml(t[a]) ? o = ml(t[a]) ? a + 1 : a : (s.category === "VPre" || s.category === "VMPre") && o < a && t.splice(o, 1, t[a], ...t.splice(o, a - o));
		}
	}
}
function pl(e, t) {
	if (t >= e.length) return t;
	let n = e[t].shaperInfo.syllable;
	for (; ++t < e.length && e[t].shaperInfo.syllable === n;);
	return t;
}
function ml(e) {
	return e.shaperInfo.category === "H" && !e.isLigated;
}
function hl(e) {
	return e.category === "B" || e.category === "GB";
}
function gl(e) {
	Array.isArray(e) || (e = [e]);
	for (let t of e) {
		let e = ug[t];
		if (e) return e;
	}
	return Ym;
}
function _l(e) {
	let t = e.readUInt8();
	return t === w_ ? e.readUInt16BE() : t === E_ ? e.readUInt8() + D_ : t === T_ ? e.readUInt8() + 506 : t;
}
function vl(e, t) {
	return e & 1 ? t : -t;
}
function yl(e, t, n) {
	let r, i = r = 0, a = [];
	for (let c = 0; c < n; c++) {
		let n = 0, c = 0, l = e.readUInt8(), u = !(l >> 7);
		if (l &= 127, l < 10) n = 0, c = vl(l, ((l & 14) << 7) + t.readUInt8());
		else if (l < 20) n = vl(l, ((l - 10 & 14) << 7) + t.readUInt8()), c = 0;
		else if (l < 84) {
			var o = l - 20, s = t.readUInt8();
			n = vl(l, 1 + (o & 48) + (s >> 4)), c = vl(l >> 1, 1 + ((o & 12) << 2) + (s & 15));
		} else if (l < 120) {
			var o = l - 84;
			n = vl(l, 1 + (o / 12 << 8) + t.readUInt8()), c = vl(l >> 1, 1 + (o % 12 >> 2 << 8) + t.readUInt8());
		} else if (l < 124) {
			var s = t.readUInt8();
			let e = t.readUInt8();
			n = vl(l, (s << 4) + (e >> 4)), c = vl(l >> 1, ((e & 15) << 8) + t.readUInt8());
		} else n = vl(l, t.readUInt16BE()), c = vl(l >> 1, t.readUInt16BE());
		i += n, r += c, a.push(new Mg(u, !1, i, r));
	}
	return a;
}
var bl, xl, Sl, Cl, wl, Tl, El, Dl, Ol, kl, Al, jl, Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Vl, Hl, Ul, Wl, Gl, Kl, ql, Jl, Yl, Xl, Zl, Ql, $l, eu, tu, nu, ru, iu, au, ou, su, cu, lu, uu, du, fu, pu, mu, hu, gu, _u, vu, yu, bu, xu, Su, Cu, wu, Tu, Eu, Du, Ou, ku, Au, ju, Mu, Nu, Pu, Fu, Iu, Lu, Ru, zu, Bu, Vu, Hu, Uu, Wu, Gu, Ku, qu, Ju, Yu, Xu, Zu, Qu, $u, ed, td, nd, rd, id, ad, od, sd, cd, ld, ud, dd, fd, pd, md, hd, gd, _d, vd, yd, bd, xd, Sd, Cd, wd, Td, Ed, Dd, Od, kd, Ad, jd, Md, Nd, Pd, Fd, Id, Ld, Rd, zd, Bd, Vd, Hd, Ud, Wd, Gd, Kd, qd, Jd, Yd, Xd, Zd, Qd, $d, ef, tf, nf, rf, af, of, sf, cf, lf, uf, df, ff, pf, mf, hf, gf, _f, vf, yf, bf, xf, Sf, Cf, wf, Tf, Ef, Df, Of, kf, Af, jf, Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf, Wf, Gf, Kf, qf, Jf, Yf, Xf, Zf, Qf, $f, ep, tp, np, rp, ip, ap, op, sp, cp, lp, up, dp, fp, pp, mp, hp, gp, _p, vp, yp, bp, xp, Sp, Cp, wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp, Np, Pp, Fp, Ip, Lp, Rp, zp, Bp, Vp, Hp, Up, Wp, Gp, Kp, qp, Jp, Yp, Xp, Zp, Qp, $p, em, K, tm, nm, rm, im, am, om, sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, q, vm, ym, bm, xm, Sm, Cm, wm, Tm, Em, Dm, Om, km, Am, jm, Mm, Nm, Pm, Fm, Im, Lm, Rm, zm, Bm, Vm, Hm, Um, Wm, Gm, Km, qm, Jm, Ym, Xm, Zm, Qm, $m, eh, th, nh, rh, ih, ah, J, oh, sh, ch, lh, uh, dh, fh, ph, mh, hh, gh, _h, vh, yh, bh, xh, Sh, Ch, wh, Th, Eh, Dh, Oh, kh, Ah, jh, Mh, Nh, Ph, Fh, Ih, Lh, Rh, zh, Bh, Vh, Hh, Uh, Wh, Gh, Kh, qh, Jh, Y, X, Yh, Xh, Zh, Qh, $h, eg, tg, ng, rg, ig, ag, og, sg, cg, Z, lg, ug, dg, fg, pg, mg, hg, gg, _g, vg, yg, bg, xg, Sg, Cg, wg, Tg, Eg, Dg, Og, kg, Ag, jg, Mg, Ng, Pg, Fg, Ig, Lg, Rg, zg, Bg, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg, Zg, Qg, $g, e_, t_, n_, r_, i_, a_, o_, s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __, v_, y_, b_, x_, S_, C_, w_, T_, E_, D_, O_, k_, A_, j_, M_, N_, P_, F_, I_, L_ = o((() => {
	Ds(), bl = /* @__PURE__ */ u(As(), 1), ic(), xl = /* @__PURE__ */ u(Ps(), 1), Sl = /* @__PURE__ */ u(ac(), 1), Cl = /* @__PURE__ */ u(oc(), 1), wl = /* @__PURE__ */ u(Ms(), 1), Tl = /* @__PURE__ */ u(_c(), 1), El = {}, yc(El, "logErrors", () => !1), yc(El, "registerFormat", () => xc), yc(El, "create", () => Sc), yc(El, "defaultLanguage", () => Ol), yc(El, "setDefaultLanguage", () => Cc), Dl = [], Ol = "en", kl = new U({
		firstCode: R,
		entryCount: R,
		idDelta: B,
		idRangeOffset: R
	}), Al = new U({
		startCharCode: z,
		endCharCode: z,
		glyphID: z
	}), jl = new U({
		startUnicodeValue: Wo,
		additionalCount: L
	}), Ml = new U({
		unicodeValue: Wo,
		glyphID: R
	}), Nl = new V(jl, z), Pl = new V(Ml, z), Fl = new U({
		varSelector: Wo,
		defaultUVS: new G(z, Nl, { type: "parent" }),
		nonDefaultUVS: new G(z, Pl, { type: "parent" })
	}), Il = new W(R, {
		0: {
			length: R,
			language: R,
			codeMap: new os(L, 256)
		},
		2: {
			length: R,
			language: R,
			subHeaderKeys: new V(R, 256),
			subHeaderCount: (e) => Math.max.apply(Math, e.subHeaderKeys),
			subHeaders: new os(kl, "subHeaderCount"),
			glyphIndexArray: new os(R, "subHeaderCount")
		},
		4: {
			length: R,
			language: R,
			segCountX2: R,
			segCount: (e) => e.segCountX2 >> 1,
			searchRange: R,
			entrySelector: R,
			rangeShift: R,
			endCode: new os(R, "segCount"),
			reservedPad: new _s(R),
			startCode: new os(R, "segCount"),
			idDelta: new os(B, "segCount"),
			idRangeOffset: new os(R, "segCount"),
			glyphIndexArray: new os(R, (e) => (e.length - e._currentOffset) / 2)
		},
		6: {
			length: R,
			language: R,
			firstCode: R,
			entryCount: R,
			glyphIndices: new os(R, "entryCount")
		},
		8: {
			reserved: new _s(R),
			length: z,
			language: R,
			is32: new os(L, 8192),
			nGroups: z,
			groups: new os(Al, "nGroups")
		},
		10: {
			reserved: new _s(R),
			length: z,
			language: z,
			firstCode: z,
			entryCount: z,
			glyphIndices: new os(R, "numChars")
		},
		12: {
			reserved: new _s(R),
			length: z,
			language: z,
			nGroups: z,
			groups: new os(Al, "nGroups")
		},
		13: {
			reserved: new _s(R),
			length: z,
			language: z,
			nGroups: z,
			groups: new os(Al, "nGroups")
		},
		14: {
			length: z,
			numRecords: z,
			varSelectors: new os(Fl, "numRecords")
		}
	}), Ll = new U({
		platformID: R,
		encodingID: R,
		table: new G(z, Il, {
			type: "parent",
			lazy: !0
		})
	}), Rl = new U({
		version: R,
		numSubtables: R,
		tables: new V(Ll, "numSubtables")
	}), zl = new U({
		version: Yo,
		revision: Yo,
		checkSumAdjustment: z,
		magicNumber: z,
		flags: R,
		unitsPerEm: R,
		created: new V(Yo, 2),
		modified: new V(Yo, 2),
		xMin: B,
		yMin: B,
		xMax: B,
		yMax: B,
		macStyle: new ls(R, [
			"bold",
			"italic",
			"underline",
			"outline",
			"shadow",
			"condensed",
			"extended"
		]),
		lowestRecPPEM: R,
		fontDirectionHint: B,
		indexToLocFormat: B,
		glyphDataFormat: B
	}), Bl = new U({
		version: Yo,
		ascent: B,
		descent: B,
		lineGap: B,
		advanceWidthMax: R,
		minLeftSideBearing: B,
		minRightSideBearing: B,
		xMaxExtent: B,
		caretSlopeRise: B,
		caretSlopeRun: B,
		caretOffset: B,
		reserved: new _s(B, 4),
		metricDataFormat: B,
		numberOfMetrics: R
	}), Vl = new U({
		advance: R,
		bearing: B
	}), Hl = new U({
		metrics: new os(Vl, (e) => e.parent.hhea.numberOfMetrics),
		bearings: new os(B, (e) => e.parent.maxp.numGlyphs - e.parent.hhea.numberOfMetrics)
	}), Ul = new U({
		version: Yo,
		numGlyphs: R,
		maxPoints: R,
		maxContours: R,
		maxComponentPoints: R,
		maxComponentContours: R,
		maxZones: R,
		maxTwilightPoints: R,
		maxStorage: R,
		maxFunctionDefs: R,
		maxInstructionDefs: R,
		maxStackElements: R,
		maxSizeOfInstructions: R,
		maxComponentElements: R,
		maxComponentDepth: R
	}), Wl = /* @__PURE__ */ new Set([
		"x-mac-roman",
		"x-mac-cyrillic",
		"iso-8859-6",
		"iso-8859-8"
	]), Gl = {
		"x-mac-croatian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®Š™´¨≠ŽØ∞±≤≥∆µ∂∑∏š∫ªºΩžø¿¡¬√ƒ≈Ć«Č… ÀÃÕŒœĐ—“”‘’÷◊©⁄€‹›Æ»–·‚„‰ÂćÁčÈÍÎÏÌÓÔđÒÚÛÙıˆ˜¯πË˚¸Êæˇ",
		"x-mac-gaelic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØḂ±≤≥ḃĊċḊḋḞḟĠġṀæøṁṖṗɼƒſṠ«»… ÀÃÕŒœ–—“”‘’ṡẛÿŸṪ€‹›Ŷŷṫ·Ỳỳ⁊ÂÊÁËÈÍÎÏÌÓÔ♣ÒÚÛÙıÝýŴŵẄẅẀẁẂẃ",
		"x-mac-greek": "Ä¹²É³ÖÜ΅àâä΄¨çéèêë£™îï•½‰ôö¦€ùûü†ΓΔΘΛΞΠß®©ΣΪ§≠°·Α±≤≥¥ΒΕΖΗΙΚΜΦΫΨΩάΝ¬ΟΡ≈Τ«»… ΥΧΆΈœ–―“”‘’÷ΉΊΌΎέήίόΏύαβψδεφγηιξκλμνοπώρστθωςχυζϊϋΐΰ­",
		"x-mac-icelandic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûüÝ°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€ÐðÞþý·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
		"x-mac-inuit": "ᐃᐄᐅᐆᐊᐋᐱᐲᐳᐴᐸᐹᑉᑎᑏᑐᑑᑕᑖᑦᑭᑮᑯᑰᑲᑳᒃᒋᒌᒍᒎᒐᒑ°ᒡᒥᒦ•¶ᒧ®©™ᒨᒪᒫᒻᓂᓃᓄᓅᓇᓈᓐᓯᓰᓱᓲᓴᓵᔅᓕᓖᓗᓘᓚᓛᓪᔨᔩᔪᔫᔭ… ᔮᔾᕕᕖᕗ–—“”‘’ᕘᕙᕚᕝᕆᕇᕈᕉᕋᕌᕐᕿᖀᖁᖂᖃᖄᖅᖏᖐᖑᖒᖓᖔᖕᙱᙲᙳᙴᙵᙶᖖᖠᖡᖢᖣᖤᖥᖦᕼŁł",
		"x-mac-ce": "ÄĀāÉĄÖÜáąČäčĆćéŹźĎíďĒēĖóėôöõúĚěü†°Ę£§•¶ß®©™ę¨≠ģĮįĪ≤≥īĶ∂∑łĻļĽľĹĺŅņŃ¬√ńŇ∆«»… ňŐÕőŌ–—“”‘’÷◊ōŔŕŘ‹›řŖŗŠ‚„šŚśÁŤťÍŽžŪÓÔūŮÚůŰűŲųÝýķŻŁżĢˇ",
		"x-mac-romanian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ĂȘ∞±≤≥¥µ∂∑∏π∫ªºΩăș¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›Țț‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
		"x-mac-turkish": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸĞğİıŞş‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙˆ˜¯˘˙˚¸˝˛ˇ"
	}, Kl = /* @__PURE__ */ new Map(), ql = [
		[
			"utf-16be",
			"utf-16be",
			"utf-16be",
			"utf-16be",
			"utf-16be",
			"utf-16be",
			"utf-16be"
		],
		/* @__PURE__ */ "x-mac-roman.shift-jis.big5.euc-kr.iso-8859-6.iso-8859-8.x-mac-greek.x-mac-cyrillic.x-mac-symbol.x-mac-devanagari.x-mac-gurmukhi.x-mac-gujarati.Oriya.Bengali.Tamil.Telugu.Kannada.Malayalam.Sinhalese.Burmese.Khmer.iso-8859-11.Laotian.Georgian.Armenian.gbk.Tibetan.Mongolian.Geez.x-mac-ce.Vietnamese.Sindhi".split("."),
		[
			"ascii",
			null,
			"iso-8859-1"
		],
		[
			"symbol",
			"utf-16be",
			"shift-jis",
			"gb18030",
			"big5",
			"euc-kr",
			"johab",
			null,
			null,
			null,
			"utf-16be"
		]
	], Jl = {
		15: "x-mac-icelandic",
		17: "x-mac-turkish",
		18: "x-mac-croatian",
		24: "x-mac-ce",
		25: "x-mac-ce",
		26: "x-mac-ce",
		27: "x-mac-ce",
		28: "x-mac-ce",
		30: "x-mac-icelandic",
		37: "x-mac-romanian",
		38: "x-mac-ce",
		39: "x-mac-ce",
		40: "x-mac-ce",
		143: "x-mac-inuit",
		146: "x-mac-gaelic"
	}, Yl = [
		[],
		{
			0: "en",
			30: "fo",
			60: "ks",
			90: "rw",
			1: "fr",
			31: "fa",
			61: "ku",
			91: "rn",
			2: "de",
			32: "ru",
			62: "sd",
			92: "ny",
			3: "it",
			33: "zh",
			63: "bo",
			93: "mg",
			4: "nl",
			34: "nl-BE",
			64: "ne",
			94: "eo",
			5: "sv",
			35: "ga",
			65: "sa",
			128: "cy",
			6: "es",
			36: "sq",
			66: "mr",
			129: "eu",
			7: "da",
			37: "ro",
			67: "bn",
			130: "ca",
			8: "pt",
			38: "cz",
			68: "as",
			131: "la",
			9: "no",
			39: "sk",
			69: "gu",
			132: "qu",
			10: "he",
			40: "si",
			70: "pa",
			133: "gn",
			11: "ja",
			41: "yi",
			71: "or",
			134: "ay",
			12: "ar",
			42: "sr",
			72: "ml",
			135: "tt",
			13: "fi",
			43: "mk",
			73: "kn",
			136: "ug",
			14: "el",
			44: "bg",
			74: "ta",
			137: "dz",
			15: "is",
			45: "uk",
			75: "te",
			138: "jv",
			16: "mt",
			46: "be",
			76: "si",
			139: "su",
			17: "tr",
			47: "uz",
			77: "my",
			140: "gl",
			18: "hr",
			48: "kk",
			78: "km",
			141: "af",
			19: "zh-Hant",
			49: "az-Cyrl",
			79: "lo",
			142: "br",
			20: "ur",
			50: "az-Arab",
			80: "vi",
			143: "iu",
			21: "hi",
			51: "hy",
			81: "id",
			144: "gd",
			22: "th",
			52: "ka",
			82: "tl",
			145: "gv",
			23: "ko",
			53: "mo",
			83: "ms",
			146: "ga",
			24: "lt",
			54: "ky",
			84: "ms-Arab",
			147: "to",
			25: "pl",
			55: "tg",
			85: "am",
			148: "el-polyton",
			26: "hu",
			56: "tk",
			86: "ti",
			149: "kl",
			27: "es",
			57: "mn-CN",
			87: "om",
			150: "az",
			28: "lv",
			58: "mn",
			88: "so",
			151: "nn",
			29: "se",
			59: "ps",
			89: "sw"
		},
		[],
		{
			1078: "af",
			16393: "en-IN",
			1159: "rw",
			1074: "tn",
			1052: "sq",
			6153: "en-IE",
			1089: "sw",
			1115: "si",
			1156: "gsw",
			8201: "en-JM",
			1111: "kok",
			1051: "sk",
			1118: "am",
			17417: "en-MY",
			1042: "ko",
			1060: "sl",
			5121: "ar-DZ",
			5129: "en-NZ",
			1088: "ky",
			11274: "es-AR",
			15361: "ar-BH",
			13321: "en-PH",
			1108: "lo",
			16394: "es-BO",
			3073: "ar",
			18441: "en-SG",
			1062: "lv",
			13322: "es-CL",
			2049: "ar-IQ",
			7177: "en-ZA",
			1063: "lt",
			9226: "es-CO",
			11265: "ar-JO",
			11273: "en-TT",
			2094: "dsb",
			5130: "es-CR",
			13313: "ar-KW",
			2057: "en-GB",
			1134: "lb",
			7178: "es-DO",
			12289: "ar-LB",
			1033: "en",
			1071: "mk",
			12298: "es-EC",
			4097: "ar-LY",
			12297: "en-ZW",
			2110: "ms-BN",
			17418: "es-SV",
			6145: "ary",
			1061: "et",
			1086: "ms",
			4106: "es-GT",
			8193: "ar-OM",
			1080: "fo",
			1100: "ml",
			18442: "es-HN",
			16385: "ar-QA",
			1124: "fil",
			1082: "mt",
			2058: "es-MX",
			1025: "ar-SA",
			1035: "fi",
			1153: "mi",
			19466: "es-NI",
			10241: "ar-SY",
			2060: "fr-BE",
			1146: "arn",
			6154: "es-PA",
			7169: "aeb",
			3084: "fr-CA",
			1102: "mr",
			15370: "es-PY",
			14337: "ar-AE",
			1036: "fr",
			1148: "moh",
			10250: "es-PE",
			9217: "ar-YE",
			5132: "fr-LU",
			1104: "mn",
			20490: "es-PR",
			1067: "hy",
			6156: "fr-MC",
			2128: "mn-CN",
			3082: "es",
			1101: "as",
			4108: "fr-CH",
			1121: "ne",
			1034: "es",
			2092: "az-Cyrl",
			1122: "fy",
			1044: "nb",
			21514: "es-US",
			1068: "az",
			1110: "gl",
			2068: "nn",
			14346: "es-UY",
			1133: "ba",
			1079: "ka",
			1154: "oc",
			8202: "es-VE",
			1069: "eu",
			3079: "de-AT",
			1096: "or",
			2077: "sv-FI",
			1059: "be",
			1031: "de",
			1123: "ps",
			1053: "sv",
			2117: "bn",
			5127: "de-LI",
			1045: "pl",
			1114: "syr",
			1093: "bn-IN",
			4103: "de-LU",
			1046: "pt",
			1064: "tg",
			8218: "bs-Cyrl",
			2055: "de-CH",
			2070: "pt-PT",
			2143: "tzm",
			5146: "bs",
			1032: "el",
			1094: "pa",
			1097: "ta",
			1150: "br",
			1135: "kl",
			1131: "qu-BO",
			1092: "tt",
			1026: "bg",
			1095: "gu",
			2155: "qu-EC",
			1098: "te",
			1027: "ca",
			1128: "ha",
			3179: "qu",
			1054: "th",
			3076: "zh-HK",
			1037: "he",
			1048: "ro",
			1105: "bo",
			5124: "zh-MO",
			1081: "hi",
			1047: "rm",
			1055: "tr",
			2052: "zh",
			1038: "hu",
			1049: "ru",
			1090: "tk",
			4100: "zh-SG",
			1039: "is",
			9275: "smn",
			1152: "ug",
			1028: "zh-TW",
			1136: "ig",
			4155: "smj-NO",
			1058: "uk",
			1155: "co",
			1057: "id",
			5179: "smj",
			1070: "hsb",
			1050: "hr",
			1117: "iu",
			3131: "se-FI",
			1056: "ur",
			4122: "hr-BA",
			2141: "iu-Latn",
			1083: "se",
			2115: "uz-Cyrl",
			1029: "cs",
			2108: "ga",
			2107: "se-SE",
			1091: "uz",
			1030: "da",
			1076: "xh",
			8251: "sms",
			1066: "vi",
			1164: "prs",
			1077: "zu",
			6203: "sma-NO",
			1106: "cy",
			1125: "dv",
			1040: "it",
			7227: "sms",
			1160: "wo",
			2067: "nl-BE",
			2064: "it-CH",
			1103: "sa",
			1157: "sah",
			1043: "nl",
			1041: "ja",
			7194: "sr-Cyrl-BA",
			1144: "ii",
			3081: "en-AU",
			1099: "kn",
			3098: "sr",
			1130: "yo",
			10249: "en-BZ",
			1087: "kk",
			6170: "sr-Latn-BA",
			4105: "en-CA",
			1107: "km",
			2074: "sr-Latn",
			9225: "en-029",
			1158: "quc",
			1132: "nso"
		}
	], Xl = new U({
		platformID: R,
		encodingID: R,
		languageID: R,
		nameID: R,
		length: R,
		string: new G(R, new H("length", (e) => Tc(e.platformID, e.encodingID, e.languageID)), {
			type: "parent",
			relativeTo: (e) => e.parent.stringOffset,
			allowNull: !1
		})
	}), Zl = new U({
		length: R,
		tag: new G(R, new H("length", "utf16be"), {
			type: "parent",
			relativeTo: (e) => e.stringOffset
		})
	}), Ql = new W(R, {
		0: {
			count: R,
			stringOffset: R,
			records: new V(Xl, "count")
		},
		1: {
			count: R,
			stringOffset: R,
			records: new V(Xl, "count"),
			langTagCount: R,
			langTags: new V(Zl, "langTagCount")
		}
	}), $l = Ql, eu = [
		"copyright",
		"fontFamily",
		"fontSubfamily",
		"uniqueSubfamily",
		"fullName",
		"version",
		"postscriptName",
		"trademark",
		"manufacturer",
		"designer",
		"description",
		"vendorURL",
		"designerURL",
		"license",
		"licenseURL",
		null,
		"preferredFamily",
		"preferredSubfamily",
		"compatibleFull",
		"sampleText",
		"postscriptCIDFontName",
		"wwsFamilyName",
		"wwsSubfamilyName"
	], Ql.process = function(e) {
		var t = {};
		for (let e of this.records) {
			let n = Yl[e.platformID][e.languageID];
			n == null && this.langTags != null && e.languageID >= 32768 && (n = this.langTags[e.languageID - 32768].tag), n ??= e.platformID + "-" + e.languageID;
			let r = e.nameID >= 256 ? "fontFeatures" : eu[e.nameID] || e.nameID;
			t[r] ?? (t[r] = {});
			let i = t[r];
			e.nameID >= 256 && (i = i[e.nameID] || (i[e.nameID] = {})), (typeof e.string == "string" || typeof i[n] != "string") && (i[n] = e.string);
		}
		this.records = t;
	}, Ql.preEncode = function() {
		if (Array.isArray(this.records)) return;
		this.version = 0;
		let e = [];
		for (let t in this.records) {
			let n = this.records[t];
			t !== "fontFeatures" && (e.push({
				platformID: 3,
				encodingID: 1,
				languageID: 1033,
				nameID: eu.indexOf(t),
				length: n.en.length * 2,
				string: n.en
			}), t === "postscriptName" && e.push({
				platformID: 1,
				encodingID: 0,
				languageID: 0,
				nameID: eu.indexOf(t),
				length: n.en.length,
				string: n.en
			}));
		}
		this.records = e, this.count = e.length, this.stringOffset = Ql.size(this, null, !1);
	}, tu = new W(R, {
		header: {
			xAvgCharWidth: B,
			usWeightClass: R,
			usWidthClass: R,
			fsType: new ls(R, [
				null,
				"noEmbedding",
				"viewOnly",
				"editable",
				null,
				null,
				null,
				null,
				"noSubsetting",
				"bitmapOnly"
			]),
			ySubscriptXSize: B,
			ySubscriptYSize: B,
			ySubscriptXOffset: B,
			ySubscriptYOffset: B,
			ySuperscriptXSize: B,
			ySuperscriptYSize: B,
			ySuperscriptXOffset: B,
			ySuperscriptYOffset: B,
			yStrikeoutSize: B,
			yStrikeoutPosition: B,
			sFamilyClass: B,
			panose: new V(L, 10),
			ulCharRange: new V(z, 4),
			vendorID: new H(4),
			fsSelection: new ls(R, [
				"italic",
				"underscore",
				"negative",
				"outlined",
				"strikeout",
				"bold",
				"regular",
				"useTypoMetrics",
				"wws",
				"oblique"
			]),
			usFirstCharIndex: R,
			usLastCharIndex: R
		},
		0: {},
		1: {
			typoAscender: B,
			typoDescender: B,
			typoLineGap: B,
			winAscent: R,
			winDescent: R,
			codePageRange: new V(z, 2)
		},
		2: {
			typoAscender: B,
			typoDescender: B,
			typoLineGap: B,
			winAscent: R,
			winDescent: R,
			codePageRange: new V(z, 2),
			xHeight: B,
			capHeight: B,
			defaultChar: R,
			breakChar: R,
			maxContent: R
		},
		5: {
			typoAscender: B,
			typoDescender: B,
			typoLineGap: B,
			winAscent: R,
			winDescent: R,
			codePageRange: new V(z, 2),
			xHeight: B,
			capHeight: B,
			defaultChar: R,
			breakChar: R,
			maxContent: R,
			usLowerOpticalPointSize: R,
			usUpperOpticalPointSize: R
		}
	}), nu = tu.versions, nu[3] = nu[4] = nu[2], ru = tu, iu = new W(es, {
		header: {
			italicAngle: es,
			underlinePosition: B,
			underlineThickness: B,
			isFixedPitch: z,
			minMemType42: z,
			maxMemType42: z,
			minMemType1: z,
			maxMemType1: z
		},
		1: {},
		2: {
			numberOfGlyphs: R,
			glyphNameIndex: new V(R, "numberOfGlyphs"),
			names: new V(new H(L))
		},
		2.5: {
			numberOfGlyphs: R,
			offsets: new V(L, "numberOfGlyphs")
		},
		3: {},
		4: { map: new V(z, (e) => e.parent.maxp.numGlyphs) }
	}), au = new U({ controlValues: new V(B) }), ou = new U({ instructions: new V(L) }), su = new W("head.indexToLocFormat", {
		0: { offsets: new V(R) },
		1: { offsets: new V(z) }
	}), su.process = function() {
		if (this.version === 0 && !this._processed) {
			for (let e = 0; e < this.offsets.length; e++) this.offsets[e] <<= 1;
			this._processed = !0;
		}
	}, su.preEncode = function() {
		if (this.version === 0 && this._processed !== !1) {
			for (let e = 0; e < this.offsets.length; e++) this.offsets[e] >>>= 1;
			this._processed = !1;
		}
	}, cu = su, lu = new U({ controlValueProgram: new V(L) }), uu = new V(new fs()), du = class {
		getCFFVersion(e) {
			for (; e && !e.hdrSize;) e = e.parent;
			return e ? e.version : -1;
		}
		decode(e, t) {
			let n = this.getCFFVersion(t) >= 2 ? e.readUInt32BE() : e.readUInt16BE();
			if (n === 0) return [];
			let r = e.readUInt8(), i;
			if (r === 1) i = L;
			else if (r === 2) i = R;
			else if (r === 3) i = Wo;
			else if (r === 4) i = z;
			else throw Error(`Bad offset size in CFFIndex: ${r} ${e.pos}`);
			let a = [], o = e.pos + (n + 1) * r - 1, s = i.decode(e);
			for (let r = 0; r < n; r++) {
				let n = i.decode(e);
				if (this.type != null) {
					let r = e.pos;
					e.pos = o + s, t.length = n - s, a.push(this.type.decode(e, t)), e.pos = r;
				} else a.push({
					offset: o + s,
					length: n - s
				});
				s = n;
			}
			return e.pos = o + s, a;
		}
		size(e, t) {
			let n = 2;
			if (e.length === 0) return n;
			let r = this.type || new fs(), i = 1;
			for (let n = 0; n < e.length; n++) {
				let a = e[n];
				i += r.size(a, t);
			}
			let a;
			if (i <= 255) a = L;
			else if (i <= 65535) a = R;
			else if (i <= 0xffffff) a = Wo;
			else if (i <= 0xffffffff) a = z;
			else throw Error("Bad offset in CFFIndex");
			return n += 1 + a.size() * (e.length + 1), n += i - 1;
		}
		encode(e, t, n) {
			if (e.writeUInt16BE(t.length), t.length === 0) return;
			let r = this.type || new fs(), i = [], a = 1;
			for (let e of t) {
				let t = r.size(e, n);
				i.push(t), a += t;
			}
			let o;
			if (a <= 255) o = L;
			else if (a <= 65535) o = R;
			else if (a <= 0xffffff) o = Wo;
			else if (a <= 0xffffffff) o = z;
			else throw Error("Bad offset in CFFIndex");
			e.writeUInt8(o.size()), a = 1, o.encode(e, a);
			for (let t of i) a += t, o.encode(e, a);
			for (let i of t) r.encode(e, i, n);
		}
		constructor(e) {
			this.type = e;
		}
	}, fu = 15, pu = [
		"0",
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		".",
		"E",
		"E-",
		null,
		"-"
	], mu = {
		".": 10,
		E: 11,
		"E-": 12,
		"-": 14
	}, hu = class {
		static decode(e, t) {
			if (32 <= t && t <= 246) return t - 139;
			if (247 <= t && t <= 250) return (t - 247) * 256 + e.readUInt8() + 108;
			if (251 <= t && t <= 254) return -(t - 251) * 256 - e.readUInt8() - 108;
			if (t === 28) return e.readInt16BE();
			if (t === 29) return e.readInt32BE();
			if (t === 30) {
				let t = "";
				for (;;) {
					let n = e.readUInt8(), r = n >> 4;
					if (r === fu) break;
					t += pu[r];
					let i = n & 15;
					if (i === fu) break;
					t += pu[i];
				}
				return parseFloat(t);
			}
			return null;
		}
		static size(e) {
			if (e.forceLarge && (e = 32768), (e | 0) !== e) {
				let t = "" + e;
				return 1 + Math.ceil((t.length + 1) / 2);
			}
			return -107 <= e && e <= 107 ? 1 : 108 <= e && e <= 1131 || -1131 <= e && e <= -108 ? 2 : -32768 <= e && e <= 32767 ? 3 : 5;
		}
		static encode(e, t) {
			let n = Number(t);
			if (t.forceLarge) return e.writeUInt8(29), e.writeInt32BE(n);
			if ((n | 0) !== n) {
				e.writeUInt8(30);
				let t = "" + n;
				for (let n = 0; n < t.length; n += 2) {
					let i = t[n], a = mu[i] || +i;
					if (n === t.length - 1) var r = fu;
					else {
						let e = t[n + 1];
						var r = mu[e] || +e;
					}
					e.writeUInt8(a << 4 | r & 15);
				}
				if (r !== fu) return e.writeUInt8(240);
			} else if (-107 <= n && n <= 107) return e.writeUInt8(n + 139);
			else if (108 <= n && n <= 1131) return n -= 108, e.writeUInt8((n >> 8) + 247), e.writeUInt8(n & 255);
			else if (-1131 <= n && n <= -108) return n = -n - 108, e.writeUInt8((n >> 8) + 251), e.writeUInt8(n & 255);
			else if (-32768 <= n && n <= 32767) return e.writeUInt8(28), e.writeInt16BE(n);
			else return e.writeUInt8(29), e.writeInt32BE(n);
		}
	}, gu = class {
		decodeOperands(e, t, n, r) {
			if (Array.isArray(e)) return r.map((r, i) => this.decodeOperands(e[i], t, n, [r]));
			if (e.decode != null) return e.decode(t, n, r);
			switch (e) {
				case "number":
				case "offset":
				case "sid": return r[0];
				case "boolean": return !!r[0];
				default: return r;
			}
		}
		encodeOperands(e, t, n, r) {
			return Array.isArray(e) ? r.map((r, i) => this.encodeOperands(e[i], t, n, r)[0]) : e.encode == null ? typeof r == "number" ? [r] : typeof r == "boolean" ? [+r] : Array.isArray(r) ? r : [r] : e.encode(t, r, n);
		}
		decode(e, t) {
			let n = e.pos + t.length, r = {}, i = [];
			Object.defineProperties(r, {
				parent: { value: t },
				_startOffset: { value: e.pos }
			});
			for (let e in this.fields) {
				let t = this.fields[e];
				r[t[1]] = t[3];
			}
			for (; e.pos < n;) {
				let t = e.readUInt8();
				if (t < 28) {
					t === 12 && (t = t << 8 | e.readUInt8());
					let n = this.fields[t];
					if (!n) throw Error(`Unknown operator ${t}`);
					let a = this.decodeOperands(n[2], e, r, i);
					a != null && (a instanceof rs ? Object.defineProperty(r, n[1], a) : r[n[1]] = a), i = [];
				} else i.push(hu.decode(e, t));
			}
			return r;
		}
		size(e, t, n = !0) {
			let r = {
				parent: t,
				val: e,
				pointerSize: 0,
				startOffset: t.startOffset || 0
			}, i = 0;
			for (let t in this.fields) {
				let n = this.fields[t], a = e[n[1]];
				if (a == null || (0, bl.default)(a, n[3])) continue;
				let o = this.encodeOperands(n[2], null, r, a);
				for (let e of o) i += hu.size(e);
				let s = Array.isArray(n[0]) ? n[0] : [n[0]];
				i += s.length;
			}
			return n && (i += r.pointerSize), i;
		}
		encode(e, t, n) {
			let r = {
				pointers: [],
				startOffset: e.pos,
				parent: n,
				val: t,
				pointerSize: 0
			};
			r.pointerOffset = e.pos + this.size(t, r, !1);
			for (let n of this.ops) {
				let i = t[n[1]];
				if (i == null || (0, bl.default)(i, n[3])) continue;
				let a = this.encodeOperands(n[2], e, r, i);
				for (let t of a) hu.encode(e, t);
				let o = Array.isArray(n[0]) ? n[0] : [n[0]];
				for (let t of o) e.writeUInt8(t);
			}
			let i = 0;
			for (; i < r.pointers.length;) {
				let t = r.pointers[i++];
				t.type.encode(e, t.val, t.parent);
			}
		}
		constructor(e = []) {
			this.ops = e, this.fields = {};
			for (let t of e) {
				let e = Array.isArray(t[0]) ? t[0][0] << 8 | t[0][1] : t[0];
				this.fields[e] = t;
			}
		}
	}, _u = class extends G {
		decode(e, t, n) {
			return this.offsetType = { decode: () => n[0] }, super.decode(e, t, n);
		}
		encode(e, t, n) {
			if (!e) return this.offsetType = { size: () => 0 }, this.size(t, n), [new vu(0)];
			let r = null;
			return this.offsetType = { encode: (e, t) => r = t }, super.encode(e, t, n), [new vu(r)];
		}
		constructor(e, t = {}) {
			t.type ??= "global", super(null, e, t);
		}
	}, vu = class {
		valueOf() {
			return this.val;
		}
		constructor(e) {
			this.val = e, this.forceLarge = !0;
		}
	}, yu = class {
		static decode(e, t, n) {
			let r = n.pop();
			for (; n.length > r;) n.pop();
		}
	}, bu = new gu([
		[
			6,
			"BlueValues",
			"delta",
			null
		],
		[
			7,
			"OtherBlues",
			"delta",
			null
		],
		[
			8,
			"FamilyBlues",
			"delta",
			null
		],
		[
			9,
			"FamilyOtherBlues",
			"delta",
			null
		],
		[
			[12, 9],
			"BlueScale",
			"number",
			.039625
		],
		[
			[12, 10],
			"BlueShift",
			"number",
			7
		],
		[
			[12, 11],
			"BlueFuzz",
			"number",
			1
		],
		[
			10,
			"StdHW",
			"number",
			null
		],
		[
			11,
			"StdVW",
			"number",
			null
		],
		[
			[12, 12],
			"StemSnapH",
			"delta",
			null
		],
		[
			[12, 13],
			"StemSnapV",
			"delta",
			null
		],
		[
			[12, 14],
			"ForceBold",
			"boolean",
			!1
		],
		[
			[12, 17],
			"LanguageGroup",
			"number",
			0
		],
		[
			[12, 18],
			"ExpansionFactor",
			"number",
			.06
		],
		[
			[12, 19],
			"initialRandomSeed",
			"number",
			0
		],
		[
			20,
			"defaultWidthX",
			"number",
			0
		],
		[
			21,
			"nominalWidthX",
			"number",
			0
		],
		[
			22,
			"vsindex",
			"number",
			0
		],
		[
			23,
			"blend",
			yu,
			null
		],
		[
			19,
			"Subrs",
			new _u(new du(), { type: "local" }),
			null
		]
	]), xu = /* @__PURE__ */ ".notdef,space,exclam,quotedbl,numbersign,dollar,percent,ampersand,quoteright,parenleft,parenright,asterisk,plus,comma,hyphen,period,slash,zero,one,two,three,four,five,six,seven,eight,nine,colon,semicolon,less,equal,greater,question,at,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,bracketleft,backslash,bracketright,asciicircum,underscore,quoteleft,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,braceleft,bar,braceright,asciitilde,exclamdown,cent,sterling,fraction,yen,florin,section,currency,quotesingle,quotedblleft,guillemotleft,guilsinglleft,guilsinglright,fi,fl,endash,dagger,daggerdbl,periodcentered,paragraph,bullet,quotesinglbase,quotedblbase,quotedblright,guillemotright,ellipsis,perthousand,questiondown,grave,acute,circumflex,tilde,macron,breve,dotaccent,dieresis,ring,cedilla,hungarumlaut,ogonek,caron,emdash,AE,ordfeminine,Lslash,Oslash,OE,ordmasculine,ae,dotlessi,lslash,oslash,oe,germandbls,onesuperior,logicalnot,mu,trademark,Eth,onehalf,plusminus,Thorn,onequarter,divide,brokenbar,degree,thorn,threequarters,twosuperior,registered,minus,eth,multiply,threesuperior,copyright,Aacute,Acircumflex,Adieresis,Agrave,Aring,Atilde,Ccedilla,Eacute,Ecircumflex,Edieresis,Egrave,Iacute,Icircumflex,Idieresis,Igrave,Ntilde,Oacute,Ocircumflex,Odieresis,Ograve,Otilde,Scaron,Uacute,Ucircumflex,Udieresis,Ugrave,Yacute,Ydieresis,Zcaron,aacute,acircumflex,adieresis,agrave,aring,atilde,ccedilla,eacute,ecircumflex,edieresis,egrave,iacute,icircumflex,idieresis,igrave,ntilde,oacute,ocircumflex,odieresis,ograve,otilde,scaron,uacute,ucircumflex,udieresis,ugrave,yacute,ydieresis,zcaron,exclamsmall,Hungarumlautsmall,dollaroldstyle,dollarsuperior,ampersandsmall,Acutesmall,parenleftsuperior,parenrightsuperior,twodotenleader,onedotenleader,zerooldstyle,oneoldstyle,twooldstyle,threeoldstyle,fouroldstyle,fiveoldstyle,sixoldstyle,sevenoldstyle,eightoldstyle,nineoldstyle,commasuperior,threequartersemdash,periodsuperior,questionsmall,asuperior,bsuperior,centsuperior,dsuperior,esuperior,isuperior,lsuperior,msuperior,nsuperior,osuperior,rsuperior,ssuperior,tsuperior,ff,ffi,ffl,parenleftinferior,parenrightinferior,Circumflexsmall,hyphensuperior,Gravesmall,Asmall,Bsmall,Csmall,Dsmall,Esmall,Fsmall,Gsmall,Hsmall,Ismall,Jsmall,Ksmall,Lsmall,Msmall,Nsmall,Osmall,Psmall,Qsmall,Rsmall,Ssmall,Tsmall,Usmall,Vsmall,Wsmall,Xsmall,Ysmall,Zsmall,colonmonetary,onefitted,rupiah,Tildesmall,exclamdownsmall,centoldstyle,Lslashsmall,Scaronsmall,Zcaronsmall,Dieresissmall,Brevesmall,Caronsmall,Dotaccentsmall,Macronsmall,figuredash,hypheninferior,Ogoneksmall,Ringsmall,Cedillasmall,questiondownsmall,oneeighth,threeeighths,fiveeighths,seveneighths,onethird,twothirds,zerosuperior,foursuperior,fivesuperior,sixsuperior,sevensuperior,eightsuperior,ninesuperior,zeroinferior,oneinferior,twoinferior,threeinferior,fourinferior,fiveinferior,sixinferior,seveninferior,eightinferior,nineinferior,centinferior,dollarinferior,periodinferior,commainferior,Agravesmall,Aacutesmall,Acircumflexsmall,Atildesmall,Adieresissmall,Aringsmall,AEsmall,Ccedillasmall,Egravesmall,Eacutesmall,Ecircumflexsmall,Edieresissmall,Igravesmall,Iacutesmall,Icircumflexsmall,Idieresissmall,Ethsmall,Ntildesmall,Ogravesmall,Oacutesmall,Ocircumflexsmall,Otildesmall,Odieresissmall,OEsmall,Oslashsmall,Ugravesmall,Uacutesmall,Ucircumflexsmall,Udieresissmall,Yacutesmall,Thornsmall,Ydieresissmall,001.000,001.001,001.002,001.003,Black,Bold,Book,Light,Medium,Regular,Roman,Semibold".split(","), Su = /* @__PURE__ */ "................................space.exclam.quotedbl.numbersign.dollar.percent.ampersand.quoteright.parenleft.parenright.asterisk.plus.comma.hyphen.period.slash.zero.one.two.three.four.five.six.seven.eight.nine.colon.semicolon.less.equal.greater.question.at.A.B.C.D.E.F.G.H.I.J.K.L.M.N.O.P.Q.R.S.T.U.V.W.X.Y.Z.bracketleft.backslash.bracketright.asciicircum.underscore.quoteleft.a.b.c.d.e.f.g.h.i.j.k.l.m.n.o.p.q.r.s.t.u.v.w.x.y.z.braceleft.bar.braceright.asciitilde...................................exclamdown.cent.sterling.fraction.yen.florin.section.currency.quotesingle.quotedblleft.guillemotleft.guilsinglleft.guilsinglright.fi.fl..endash.dagger.daggerdbl.periodcentered..paragraph.bullet.quotesinglbase.quotedblbase.quotedblright.guillemotright.ellipsis.perthousand..questiondown..grave.acute.circumflex.tilde.macron.breve.dotaccent.dieresis..ring.cedilla..hungarumlaut.ogonek.caron.emdash.................AE..ordfeminine.....Lslash.Oslash.OE.ordmasculine......ae....dotlessi...lslash.oslash.oe.germandbls".split("."), Cu = /* @__PURE__ */ "................................space.exclamsmall.Hungarumlautsmall..dollaroldstyle.dollarsuperior.ampersandsmall.Acutesmall.parenleftsuperior.parenrightsuperior.twodotenleader.onedotenleader.comma.hyphen.period.fraction.zerooldstyle.oneoldstyle.twooldstyle.threeoldstyle.fouroldstyle.fiveoldstyle.sixoldstyle.sevenoldstyle.eightoldstyle.nineoldstyle.colon.semicolon.commasuperior.threequartersemdash.periodsuperior.questionsmall..asuperior.bsuperior.centsuperior.dsuperior.esuperior...isuperior...lsuperior.msuperior.nsuperior.osuperior...rsuperior.ssuperior.tsuperior..ff.fi.fl.ffi.ffl.parenleftinferior..parenrightinferior.Circumflexsmall.hyphensuperior.Gravesmall.Asmall.Bsmall.Csmall.Dsmall.Esmall.Fsmall.Gsmall.Hsmall.Ismall.Jsmall.Ksmall.Lsmall.Msmall.Nsmall.Osmall.Psmall.Qsmall.Rsmall.Ssmall.Tsmall.Usmall.Vsmall.Wsmall.Xsmall.Ysmall.Zsmall.colonmonetary.onefitted.rupiah.Tildesmall...................................exclamdownsmall.centoldstyle.Lslashsmall...Scaronsmall.Zcaronsmall.Dieresissmall.Brevesmall.Caronsmall..Dotaccentsmall...Macronsmall...figuredash.hypheninferior...Ogoneksmall.Ringsmall.Cedillasmall....onequarter.onehalf.threequarters.questiondownsmall.oneeighth.threeeighths.fiveeighths.seveneighths.onethird.twothirds...zerosuperior.onesuperior.twosuperior.threesuperior.foursuperior.fivesuperior.sixsuperior.sevensuperior.eightsuperior.ninesuperior.zeroinferior.oneinferior.twoinferior.threeinferior.fourinferior.fiveinferior.sixinferior.seveninferior.eightinferior.nineinferior.centinferior.dollarinferior.periodinferior.commainferior.Agravesmall.Aacutesmall.Acircumflexsmall.Atildesmall.Adieresissmall.Aringsmall.AEsmall.Ccedillasmall.Egravesmall.Eacutesmall.Ecircumflexsmall.Edieresissmall.Igravesmall.Iacutesmall.Icircumflexsmall.Idieresissmall.Ethsmall.Ntildesmall.Ogravesmall.Oacutesmall.Ocircumflexsmall.Otildesmall.Odieresissmall.OEsmall.Oslashsmall.Ugravesmall.Uacutesmall.Ucircumflexsmall.Udieresissmall.Yacutesmall.Thornsmall.Ydieresissmall".split("."), wu = /* @__PURE__ */ ".notdef,space,exclam,quotedbl,numbersign,dollar,percent,ampersand,quoteright,parenleft,parenright,asterisk,plus,comma,hyphen,period,slash,zero,one,two,three,four,five,six,seven,eight,nine,colon,semicolon,less,equal,greater,question,at,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,bracketleft,backslash,bracketright,asciicircum,underscore,quoteleft,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,braceleft,bar,braceright,asciitilde,exclamdown,cent,sterling,fraction,yen,florin,section,currency,quotesingle,quotedblleft,guillemotleft,guilsinglleft,guilsinglright,fi,fl,endash,dagger,daggerdbl,periodcentered,paragraph,bullet,quotesinglbase,quotedblbase,quotedblright,guillemotright,ellipsis,perthousand,questiondown,grave,acute,circumflex,tilde,macron,breve,dotaccent,dieresis,ring,cedilla,hungarumlaut,ogonek,caron,emdash,AE,ordfeminine,Lslash,Oslash,OE,ordmasculine,ae,dotlessi,lslash,oslash,oe,germandbls,onesuperior,logicalnot,mu,trademark,Eth,onehalf,plusminus,Thorn,onequarter,divide,brokenbar,degree,thorn,threequarters,twosuperior,registered,minus,eth,multiply,threesuperior,copyright,Aacute,Acircumflex,Adieresis,Agrave,Aring,Atilde,Ccedilla,Eacute,Ecircumflex,Edieresis,Egrave,Iacute,Icircumflex,Idieresis,Igrave,Ntilde,Oacute,Ocircumflex,Odieresis,Ograve,Otilde,Scaron,Uacute,Ucircumflex,Udieresis,Ugrave,Yacute,Ydieresis,Zcaron,aacute,acircumflex,adieresis,agrave,aring,atilde,ccedilla,eacute,ecircumflex,edieresis,egrave,iacute,icircumflex,idieresis,igrave,ntilde,oacute,ocircumflex,odieresis,ograve,otilde,scaron,uacute,ucircumflex,udieresis,ugrave,yacute,ydieresis,zcaron".split(","), Tu = /* @__PURE__ */ ".notdef,space,exclamsmall,Hungarumlautsmall,dollaroldstyle,dollarsuperior,ampersandsmall,Acutesmall,parenleftsuperior,parenrightsuperior,twodotenleader,onedotenleader,comma,hyphen,period,fraction,zerooldstyle,oneoldstyle,twooldstyle,threeoldstyle,fouroldstyle,fiveoldstyle,sixoldstyle,sevenoldstyle,eightoldstyle,nineoldstyle,colon,semicolon,commasuperior,threequartersemdash,periodsuperior,questionsmall,asuperior,bsuperior,centsuperior,dsuperior,esuperior,isuperior,lsuperior,msuperior,nsuperior,osuperior,rsuperior,ssuperior,tsuperior,ff,fi,fl,ffi,ffl,parenleftinferior,parenrightinferior,Circumflexsmall,hyphensuperior,Gravesmall,Asmall,Bsmall,Csmall,Dsmall,Esmall,Fsmall,Gsmall,Hsmall,Ismall,Jsmall,Ksmall,Lsmall,Msmall,Nsmall,Osmall,Psmall,Qsmall,Rsmall,Ssmall,Tsmall,Usmall,Vsmall,Wsmall,Xsmall,Ysmall,Zsmall,colonmonetary,onefitted,rupiah,Tildesmall,exclamdownsmall,centoldstyle,Lslashsmall,Scaronsmall,Zcaronsmall,Dieresissmall,Brevesmall,Caronsmall,Dotaccentsmall,Macronsmall,figuredash,hypheninferior,Ogoneksmall,Ringsmall,Cedillasmall,onequarter,onehalf,threequarters,questiondownsmall,oneeighth,threeeighths,fiveeighths,seveneighths,onethird,twothirds,zerosuperior,onesuperior,twosuperior,threesuperior,foursuperior,fivesuperior,sixsuperior,sevensuperior,eightsuperior,ninesuperior,zeroinferior,oneinferior,twoinferior,threeinferior,fourinferior,fiveinferior,sixinferior,seveninferior,eightinferior,nineinferior,centinferior,dollarinferior,periodinferior,commainferior,Agravesmall,Aacutesmall,Acircumflexsmall,Atildesmall,Adieresissmall,Aringsmall,AEsmall,Ccedillasmall,Egravesmall,Eacutesmall,Ecircumflexsmall,Edieresissmall,Igravesmall,Iacutesmall,Icircumflexsmall,Idieresissmall,Ethsmall,Ntildesmall,Ogravesmall,Oacutesmall,Ocircumflexsmall,Otildesmall,Odieresissmall,OEsmall,Oslashsmall,Ugravesmall,Uacutesmall,Ucircumflexsmall,Udieresissmall,Yacutesmall,Thornsmall,Ydieresissmall".split(","), Eu = /* @__PURE__ */ ".notdef,space,dollaroldstyle,dollarsuperior,parenleftsuperior,parenrightsuperior,twodotenleader,onedotenleader,comma,hyphen,period,fraction,zerooldstyle,oneoldstyle,twooldstyle,threeoldstyle,fouroldstyle,fiveoldstyle,sixoldstyle,sevenoldstyle,eightoldstyle,nineoldstyle,colon,semicolon,commasuperior,threequartersemdash,periodsuperior,asuperior,bsuperior,centsuperior,dsuperior,esuperior,isuperior,lsuperior,msuperior,nsuperior,osuperior,rsuperior,ssuperior,tsuperior,ff,fi,fl,ffi,ffl,parenleftinferior,parenrightinferior,hyphensuperior,colonmonetary,onefitted,rupiah,centoldstyle,figuredash,hypheninferior,onequarter,onehalf,threequarters,oneeighth,threeeighths,fiveeighths,seveneighths,onethird,twothirds,zerosuperior,onesuperior,twosuperior,threesuperior,foursuperior,fivesuperior,sixsuperior,sevensuperior,eightsuperior,ninesuperior,zeroinferior,oneinferior,twoinferior,threeinferior,fourinferior,fiveinferior,sixinferior,seveninferior,eightinferior,nineinferior,centinferior,dollarinferior,periodinferior,commainferior".split(","), Du = new U({
		reserved: new _s(R),
		reqFeatureIndex: R,
		featureCount: R,
		featureIndexes: new V(R, "featureCount")
	}), Ou = new U({
		tag: new H(4),
		langSys: new G(R, Du, { type: "parent" })
	}), ku = new U({
		defaultLangSys: new G(R, Du),
		count: R,
		langSysRecords: new V(Ou, "count")
	}), Au = new U({
		tag: new H(4),
		script: new G(R, ku, { type: "parent" })
	}), ju = new V(Au, R), Mu = new U({
		version: R,
		nameID: R
	}), Nu = new U({
		featureParams: new G(R, Mu),
		lookupCount: R,
		lookupListIndexes: new V(R, "lookupCount")
	}), Pu = new U({
		tag: new H(4),
		feature: new G(R, Nu, { type: "parent" })
	}), Fu = new V(Pu, R), Iu = new U({
		markAttachmentType: L,
		flags: new ls(L, [
			"rightToLeft",
			"ignoreBaseGlyphs",
			"ignoreLigatures",
			"ignoreMarks",
			"useMarkFilteringSet"
		])
	}), Lu = new U({
		start: R,
		end: R,
		startCoverageIndex: R
	}), Ru = new W(R, {
		1: {
			glyphCount: R,
			glyphs: new V(R, "glyphCount")
		},
		2: {
			rangeCount: R,
			rangeRecords: new V(Lu, "rangeCount")
		}
	}), zu = new U({
		start: R,
		end: R,
		class: R
	}), Bu = new W(R, {
		1: {
			startGlyph: R,
			glyphCount: R,
			classValueArray: new V(R, "glyphCount")
		},
		2: {
			classRangeCount: R,
			classRangeRecord: new V(zu, "classRangeCount")
		}
	}), Vu = new U({
		a: R,
		b: R,
		deltaFormat: R
	}), Hu = new U({
		sequenceIndex: R,
		lookupListIndex: R
	}), Uu = new U({
		glyphCount: R,
		lookupCount: R,
		input: new V(R, (e) => e.glyphCount - 1),
		lookupRecords: new V(Hu, "lookupCount")
	}), Wu = new V(new G(R, Uu), R), Gu = new U({
		glyphCount: R,
		lookupCount: R,
		classes: new V(R, (e) => e.glyphCount - 1),
		lookupRecords: new V(Hu, "lookupCount")
	}), Ku = new V(new G(R, Gu), R), qu = new W(R, {
		1: {
			coverage: new G(R, Ru),
			ruleSetCount: R,
			ruleSets: new V(new G(R, Wu), "ruleSetCount")
		},
		2: {
			coverage: new G(R, Ru),
			classDef: new G(R, Bu),
			classSetCnt: R,
			classSet: new V(new G(R, Ku), "classSetCnt")
		},
		3: {
			glyphCount: R,
			lookupCount: R,
			coverages: new V(new G(R, Ru), "glyphCount"),
			lookupRecords: new V(Hu, "lookupCount")
		}
	}), Ju = new U({
		backtrackGlyphCount: R,
		backtrack: new V(R, "backtrackGlyphCount"),
		inputGlyphCount: R,
		input: new V(R, (e) => e.inputGlyphCount - 1),
		lookaheadGlyphCount: R,
		lookahead: new V(R, "lookaheadGlyphCount"),
		lookupCount: R,
		lookupRecords: new V(Hu, "lookupCount")
	}), Yu = new V(new G(R, Ju), R), Xu = new W(R, {
		1: {
			coverage: new G(R, Ru),
			chainCount: R,
			chainRuleSets: new V(new G(R, Yu), "chainCount")
		},
		2: {
			coverage: new G(R, Ru),
			backtrackClassDef: new G(R, Bu),
			inputClassDef: new G(R, Bu),
			lookaheadClassDef: new G(R, Bu),
			chainCount: R,
			chainClassSet: new V(new G(R, Yu), "chainCount")
		},
		3: {
			backtrackGlyphCount: R,
			backtrackCoverage: new V(new G(R, Ru), "backtrackGlyphCount"),
			inputGlyphCount: R,
			inputCoverage: new V(new G(R, Ru), "inputGlyphCount"),
			lookaheadGlyphCount: R,
			lookaheadCoverage: new V(new G(R, Ru), "lookaheadGlyphCount"),
			lookupCount: R,
			lookupRecords: new V(Hu, "lookupCount")
		}
	}), Zu = new Xo(16, "BE", 14), Qu = new U({
		startCoord: Zu,
		peakCoord: Zu,
		endCoord: Zu
	}), $u = new U({
		axisCount: R,
		regionCount: R,
		variationRegions: new V(new V(Qu, "axisCount"), "regionCount")
	}), ed = new U({
		shortDeltas: new V(B, (e) => e.parent.shortDeltaCount),
		regionDeltas: new V(Ko, (e) => e.parent.regionIndexCount - e.parent.shortDeltaCount),
		deltas: (e) => e.shortDeltas.concat(e.regionDeltas)
	}), td = new U({
		itemCount: R,
		shortDeltaCount: R,
		regionIndexCount: R,
		regionIndexes: new V(R, "regionIndexCount"),
		deltaSets: new V(ed, "itemCount")
	}), nd = new U({
		format: R,
		variationRegionList: new G(z, $u),
		variationDataCount: R,
		itemVariationData: new V(new G(z, td), "variationDataCount")
	}), rd = new W(R, { 1: {
		axisIndex: R,
		axisIndex: R,
		filterRangeMinValue: Zu,
		filterRangeMaxValue: Zu
	} }), id = new U({
		conditionCount: R,
		conditionTable: new V(new G(z, rd), "conditionCount")
	}), ad = new U({
		featureIndex: R,
		alternateFeatureTable: new G(z, Nu, { type: "parent" })
	}), od = new U({
		version: es,
		substitutionCount: R,
		substitutions: new V(ad, "substitutionCount")
	}), sd = new U({
		conditionSet: new G(z, id, { type: "parent" }),
		featureTableSubstitution: new G(z, od, { type: "parent" })
	}), cd = new U({
		majorVersion: R,
		minorVersion: R,
		featureVariationRecordCount: z,
		featureVariationRecords: new V(sd, "featureVariationRecordCount")
	}), ld = class {
		decode(e, t, n) {
			return this.predefinedOps[n[0]] ? this.predefinedOps[n[0]] : this.type.decode(e, t, n);
		}
		size(e, t) {
			return this.type.size(e, t);
		}
		encode(e, t, n) {
			let r = this.predefinedOps.indexOf(t);
			return r === -1 ? this.type.encode(e, t, n) : r;
		}
		constructor(e, t) {
			this.predefinedOps = e, this.type = t;
		}
	}, ud = class extends I {
		decode(e) {
			return L.decode(e) & 127;
		}
		constructor() {
			super("UInt8");
		}
	}, dd = new U({
		first: R,
		nLeft: L
	}), fd = new U({
		first: R,
		nLeft: R
	}), pd = new W(new ud(), {
		0: {
			nCodes: L,
			codes: new V(L, "nCodes")
		},
		1: {
			nRanges: L,
			ranges: new V(dd, "nRanges")
		}
	}), md = new ld([Su, Cu], new _u(pd, { lazy: !0 })), hd = class extends V {
		decode(e, t) {
			let n = ns(this.length, e, t), r = 0, i = [];
			for (; r < n;) {
				let n = this.type.decode(e, t);
				n.offset = r, r += n.nLeft + 1, i.push(n);
			}
			return i;
		}
	}, gd = new W(L, {
		0: { glyphs: new V(R, (e) => e.parent.CharStrings.length - 1) },
		1: { ranges: new hd(dd, (e) => e.parent.CharStrings.length - 1) },
		2: { ranges: new hd(fd, (e) => e.parent.CharStrings.length - 1) }
	}), _d = new ld([
		wu,
		Tu,
		Eu
	], new _u(gd, { lazy: !0 })), vd = new U({
		first: R,
		fd: L
	}), yd = new U({
		first: z,
		fd: R
	}), bd = new W(L, {
		0: { fds: new V(L, (e) => e.parent.CharStrings.length) },
		3: {
			nRanges: R,
			ranges: new V(vd, "nRanges"),
			sentinel: R
		},
		4: {
			nRanges: z,
			ranges: new V(yd, "nRanges"),
			sentinel: z
		}
	}), xd = new _u(bu), Sd = class {
		decode(e, t, n) {
			return t.length = n[0], xd.decode(e, t, [n[1]]);
		}
		size(e, t) {
			return [bu.size(e, t, !1), xd.size(e, t)[0]];
		}
		encode(e, t, n) {
			return [bu.size(t, n, !1), xd.encode(e, t, n)[0]];
		}
	}, Cd = new gu([
		[
			18,
			"Private",
			new Sd(),
			null
		],
		[
			[12, 38],
			"FontName",
			"sid",
			null
		],
		[
			[12, 7],
			"FontMatrix",
			"array",
			[
				.001,
				0,
				0,
				.001,
				0,
				0
			]
		],
		[
			[12, 5],
			"PaintType",
			"number",
			0
		]
	]), wd = new gu([
		[
			[12, 30],
			"ROS",
			[
				"sid",
				"sid",
				"number"
			],
			null
		],
		[
			0,
			"version",
			"sid",
			null
		],
		[
			1,
			"Notice",
			"sid",
			null
		],
		[
			[12, 0],
			"Copyright",
			"sid",
			null
		],
		[
			2,
			"FullName",
			"sid",
			null
		],
		[
			3,
			"FamilyName",
			"sid",
			null
		],
		[
			4,
			"Weight",
			"sid",
			null
		],
		[
			[12, 1],
			"isFixedPitch",
			"boolean",
			!1
		],
		[
			[12, 2],
			"ItalicAngle",
			"number",
			0
		],
		[
			[12, 3],
			"UnderlinePosition",
			"number",
			-100
		],
		[
			[12, 4],
			"UnderlineThickness",
			"number",
			50
		],
		[
			[12, 5],
			"PaintType",
			"number",
			0
		],
		[
			[12, 6],
			"CharstringType",
			"number",
			2
		],
		[
			[12, 7],
			"FontMatrix",
			"array",
			[
				.001,
				0,
				0,
				.001,
				0,
				0
			]
		],
		[
			13,
			"UniqueID",
			"number",
			null
		],
		[
			5,
			"FontBBox",
			"array",
			[
				0,
				0,
				0,
				0
			]
		],
		[
			[12, 8],
			"StrokeWidth",
			"number",
			0
		],
		[
			14,
			"XUID",
			"array",
			null
		],
		[
			15,
			"charset",
			_d,
			wu
		],
		[
			16,
			"Encoding",
			md,
			Su
		],
		[
			17,
			"CharStrings",
			new _u(new du()),
			null
		],
		[
			18,
			"Private",
			new Sd(),
			null
		],
		[
			[12, 20],
			"SyntheticBase",
			"number",
			null
		],
		[
			[12, 21],
			"PostScript",
			"sid",
			null
		],
		[
			[12, 22],
			"BaseFontName",
			"sid",
			null
		],
		[
			[12, 23],
			"BaseFontBlend",
			"delta",
			null
		],
		[
			[12, 31],
			"CIDFontVersion",
			"number",
			0
		],
		[
			[12, 32],
			"CIDFontRevision",
			"number",
			0
		],
		[
			[12, 33],
			"CIDFontType",
			"number",
			0
		],
		[
			[12, 34],
			"CIDCount",
			"number",
			8720
		],
		[
			[12, 35],
			"UIDBase",
			"number",
			null
		],
		[
			[12, 37],
			"FDSelect",
			new _u(bd),
			null
		],
		[
			[12, 36],
			"FDArray",
			new _u(new du(Cd)),
			null
		],
		[
			[12, 38],
			"FontName",
			"sid",
			null
		]
	]), Td = new U({
		length: R,
		itemVariationStore: nd
	}), Ed = new gu([
		[
			[12, 7],
			"FontMatrix",
			"array",
			[
				.001,
				0,
				0,
				.001,
				0,
				0
			]
		],
		[
			17,
			"CharStrings",
			new _u(new du()),
			null
		],
		[
			[12, 37],
			"FDSelect",
			new _u(bd),
			null
		],
		[
			[12, 36],
			"FDArray",
			new _u(new du(Cd)),
			null
		],
		[
			24,
			"vstore",
			new _u(Td),
			null
		],
		[
			25,
			"maxstack",
			"number",
			193
		]
	]), Dd = new W(Qo, {
		1: {
			hdrSize: L,
			offSize: L,
			nameIndex: new du(new H("length")),
			topDictIndex: new du(wd),
			stringIndex: new du(new H("length")),
			globalSubrIndex: new du()
		},
		2: {
			hdrSize: L,
			length: R,
			topDict: Ed,
			globalSubrIndex: new du()
		}
	}), Od = class e {
		static decode(t) {
			return new e(t);
		}
		decode() {
			this.stream.pos;
			let e = Dd.decode(this.stream);
			for (let t in e) {
				let n = e[t];
				this[t] = n;
			}
			if (this.version < 2) {
				if (this.topDictIndex.length !== 1) throw Error("Only a single font is allowed in CFF");
				this.topDict = this.topDictIndex[0];
			}
			return this.isCIDFont = this.topDict.ROS != null, this;
		}
		string(e) {
			return this.version >= 2 ? null : e < xu.length ? xu[e] : this.stringIndex[e - xu.length];
		}
		get postscriptName() {
			return this.version < 2 ? this.nameIndex[0] : null;
		}
		get fullName() {
			return this.string(this.topDict.FullName);
		}
		get familyName() {
			return this.string(this.topDict.FamilyName);
		}
		getCharString(e) {
			return this.stream.pos = this.topDict.CharStrings[e].offset, this.stream.readBuffer(this.topDict.CharStrings[e].length);
		}
		getGlyphName(e) {
			if (this.version >= 2 || this.isCIDFont) return null;
			let { charset: t } = this.topDict;
			if (Array.isArray(t)) return t[e];
			if (e === 0) return ".notdef";
			switch (--e, t.version) {
				case 0: return this.string(t.glyphs[e]);
				case 1:
				case 2: for (let n = 0; n < t.ranges.length; n++) {
					let r = t.ranges[n];
					if (r.offset <= e && e <= r.offset + r.nLeft) return this.string(r.first + (e - r.offset));
				}
			}
			return null;
		}
		fdForGlyph(e) {
			if (!this.topDict.FDSelect) return null;
			switch (this.topDict.FDSelect.version) {
				case 0: return this.topDict.FDSelect.fds[e];
				case 3:
				case 4:
					let { ranges: t } = this.topDict.FDSelect, n = 0, r = t.length - 1;
					for (; n <= r;) {
						let i = n + r >> 1;
						if (e < t[i].first) r = i - 1;
						else if (i < r && e >= t[i + 1].first) n = i + 1;
						else return t[i].fd;
					}
				default: throw Error(`Unknown FDSelect version: ${this.topDict.FDSelect.version}`);
			}
		}
		privateDictForGlyph(e) {
			if (this.topDict.FDSelect) {
				let t = this.fdForGlyph(e);
				return this.topDict.FDArray[t] ? this.topDict.FDArray[t].Private : null;
			}
			return this.version < 2 ? this.topDict.Private : this.topDict.FDArray[0].Private;
		}
		constructor(e) {
			this.stream = e, this.decode();
		}
	}, kd = Od, Ad = new U({
		glyphIndex: R,
		vertOriginY: B
	}), jd = new U({
		majorVersion: R,
		minorVersion: R,
		defaultVertOriginY: B,
		numVertOriginYMetrics: R,
		metrics: new V(Ad, "numVertOriginYMetrics")
	}), Md = new U({
		height: L,
		width: L,
		horiBearingX: Ko,
		horiBearingY: Ko,
		horiAdvance: L,
		vertBearingX: Ko,
		vertBearingY: Ko,
		vertAdvance: L
	}), Nd = new U({
		height: L,
		width: L,
		bearingX: Ko,
		bearingY: Ko,
		advance: L
	}), Pd = new U({
		glyph: R,
		xOffset: Ko,
		yOffset: Ko
	}), Fd = class {}, Id = class {}, new W("version", {
		1: {
			metrics: Nd,
			data: Fd
		},
		2: {
			metrics: Nd,
			data: Id
		},
		5: { data: Id },
		6: {
			metrics: Md,
			data: Fd
		},
		7: {
			metrics: Md,
			data: Id
		},
		8: {
			metrics: Nd,
			pad: new _s(L),
			numComponents: R,
			components: new V(Pd, "numComponents")
		},
		9: {
			metrics: Md,
			pad: new _s(L),
			numComponents: R,
			components: new V(Pd, "numComponents")
		},
		17: {
			metrics: Nd,
			dataLen: z,
			data: new fs("dataLen")
		},
		18: {
			metrics: Md,
			dataLen: z,
			data: new fs("dataLen")
		},
		19: {
			dataLen: z,
			data: new fs("dataLen")
		}
	}), Ld = new U({
		ascender: Ko,
		descender: Ko,
		widthMax: L,
		caretSlopeNumerator: Ko,
		caretSlopeDenominator: Ko,
		caretOffset: Ko,
		minOriginSB: Ko,
		minAdvanceSB: Ko,
		maxBeforeBL: Ko,
		minAfterBL: Ko,
		pad: new _s(Ko, 2)
	}), Rd = new U({
		glyphCode: R,
		offset: R
	}), zd = new W(R, {
		header: {
			imageFormat: R,
			imageDataOffset: z
		},
		1: { offsetArray: new V(z, (e) => e.parent.lastGlyphIndex - e.parent.firstGlyphIndex + 1) },
		2: {
			imageSize: z,
			bigMetrics: Md
		},
		3: { offsetArray: new V(R, (e) => e.parent.lastGlyphIndex - e.parent.firstGlyphIndex + 1) },
		4: {
			numGlyphs: z,
			glyphArray: new V(Rd, (e) => e.numGlyphs + 1)
		},
		5: {
			imageSize: z,
			bigMetrics: Md,
			numGlyphs: z,
			glyphCodeArray: new V(R, "numGlyphs")
		}
	}), Bd = new U({
		firstGlyphIndex: R,
		lastGlyphIndex: R,
		subtable: new G(z, zd)
	}), Vd = new U({
		indexSubTableArray: new G(z, new V(Bd, 1), { type: "parent" }),
		indexTablesSize: z,
		numberOfIndexSubTables: z,
		colorRef: z,
		hori: Ld,
		vert: Ld,
		startGlyphIndex: R,
		endGlyphIndex: R,
		ppemX: L,
		ppemY: L,
		bitDepth: L,
		flags: new ls(L, ["horizontal", "vertical"])
	}), Hd = new U({
		version: z,
		numSizes: z,
		sizes: new V(Vd, "numSizes")
	}), Ud = new U({
		ppem: R,
		resolution: R,
		imageOffsets: new V(new G(z, "void"), (e) => e.parent.parent.maxp.numGlyphs + 1)
	}), Wd = new U({
		version: R,
		flags: new ls(R, ["renderOutlines"]),
		numImgTables: z,
		imageTables: new V(new G(z, Ud), "numImgTables")
	}), Gd = new U({
		gid: R,
		paletteIndex: R
	}), Kd = new U({
		gid: R,
		firstLayerIndex: R,
		numLayers: R
	}), qd = new U({
		version: R,
		numBaseGlyphRecords: R,
		baseGlyphRecord: new G(z, new V(Kd, "numBaseGlyphRecords")),
		layerRecords: new G(z, new V(Gd, "numLayerRecords"), { lazy: !0 }),
		numLayerRecords: R
	}), Jd = new U({
		blue: L,
		green: L,
		red: L,
		alpha: L
	}), Yd = new W(R, {
		header: {
			numPaletteEntries: R,
			numPalettes: R,
			numColorRecords: R,
			colorRecords: new G(z, new V(Jd, "numColorRecords")),
			colorRecordIndices: new V(R, "numPalettes")
		},
		0: {},
		1: {
			offsetPaletteTypeArray: new G(z, new V(z, "numPalettes")),
			offsetPaletteLabelArray: new G(z, new V(R, "numPalettes")),
			offsetPaletteEntryLabelArray: new G(z, new V(R, "numPaletteEntries"))
		}
	}), Xd = new W(R, {
		1: { coordinate: B },
		2: {
			coordinate: B,
			referenceGlyph: R,
			baseCoordPoint: R
		},
		3: {
			coordinate: B,
			deviceTable: new G(R, Vu)
		}
	}), Zd = new U({
		defaultIndex: R,
		baseCoordCount: R,
		baseCoords: new V(new G(R, Xd), "baseCoordCount")
	}), Qd = new U({
		tag: new H(4),
		minCoord: new G(R, Xd, { type: "parent" }),
		maxCoord: new G(R, Xd, { type: "parent" })
	}), $d = new U({
		minCoord: new G(R, Xd),
		maxCoord: new G(R, Xd),
		featMinMaxCount: R,
		featMinMaxRecords: new V(Qd, "featMinMaxCount")
	}), ef = new U({
		tag: new H(4),
		minMax: new G(R, $d, { type: "parent" })
	}), tf = new U({
		baseValues: new G(R, Zd),
		defaultMinMax: new G(R, $d),
		baseLangSysCount: R,
		baseLangSysRecords: new V(ef, "baseLangSysCount")
	}), nf = new U({
		tag: new H(4),
		script: new G(R, tf, { type: "parent" })
	}), rf = new V(nf, R), af = new V(new H(4), R), of = new U({
		baseTagList: new G(R, af),
		baseScriptList: new G(R, rf)
	}), sf = new W(z, {
		header: {
			horizAxis: new G(R, of),
			vertAxis: new G(R, of)
		},
		65536: {},
		65537: { itemVariationStore: new G(z, nd) }
	}), cf = new V(R, R), lf = new U({
		coverage: new G(R, Ru),
		glyphCount: R,
		attachPoints: new V(new G(R, cf), "glyphCount")
	}), uf = new W(R, {
		1: { coordinate: B },
		2: { caretValuePoint: R },
		3: {
			coordinate: B,
			deviceTable: new G(R, Vu)
		}
	}), df = new V(new G(R, uf), R), ff = new U({
		coverage: new G(R, Ru),
		ligGlyphCount: R,
		ligGlyphs: new V(new G(R, df), "ligGlyphCount")
	}), pf = new U({
		markSetTableFormat: R,
		markSetCount: R,
		coverage: new V(new G(z, Ru), "markSetCount")
	}), mf = new W(z, {
		header: {
			glyphClassDef: new G(R, Bu),
			attachList: new G(R, lf),
			ligCaretList: new G(R, ff),
			markAttachClassDef: new G(R, Bu)
		},
		65536: {},
		65538: { markGlyphSetsDef: new G(R, pf) },
		65539: {
			markGlyphSetsDef: new G(R, pf),
			itemVariationStore: new G(z, nd)
		}
	}), hf = new ls(R, [
		"xPlacement",
		"yPlacement",
		"xAdvance",
		"yAdvance",
		"xPlaDevice",
		"yPlaDevice",
		"xAdvDevice",
		"yAdvDevice"
	]), gf = {
		xPlacement: B,
		yPlacement: B,
		xAdvance: B,
		yAdvance: B,
		xPlaDevice: new G(R, Vu, {
			type: "global",
			relativeTo: (e) => e.rel
		}),
		yPlaDevice: new G(R, Vu, {
			type: "global",
			relativeTo: (e) => e.rel
		}),
		xAdvDevice: new G(R, Vu, {
			type: "global",
			relativeTo: (e) => e.rel
		}),
		yAdvDevice: new G(R, Vu, {
			type: "global",
			relativeTo: (e) => e.rel
		})
	}, _f = class {
		buildStruct(e) {
			let t = e;
			for (; !t[this.key] && t.parent;) t = t.parent;
			if (!t[this.key]) return;
			let n = {};
			n.rel = () => t._startOffset;
			let r = t[this.key];
			for (let e in r) r[e] && (n[e] = gf[e]);
			return new U(n);
		}
		size(e, t) {
			return this.buildStruct(t).size(e, t);
		}
		decode(e, t) {
			let n = this.buildStruct(t).decode(e, t);
			return delete n.rel, n;
		}
		constructor(e = "valueFormat") {
			this.key = e;
		}
	}, vf = new U({
		secondGlyph: R,
		value1: new _f("valueFormat1"),
		value2: new _f("valueFormat2")
	}), yf = new V(vf, R), bf = new U({
		value1: new _f("valueFormat1"),
		value2: new _f("valueFormat2")
	}), xf = new W(R, {
		1: {
			xCoordinate: B,
			yCoordinate: B
		},
		2: {
			xCoordinate: B,
			yCoordinate: B,
			anchorPoint: R
		},
		3: {
			xCoordinate: B,
			yCoordinate: B,
			xDeviceTable: new G(R, Vu),
			yDeviceTable: new G(R, Vu)
		}
	}), Sf = new U({
		entryAnchor: new G(R, xf, { type: "parent" }),
		exitAnchor: new G(R, xf, { type: "parent" })
	}), Cf = new U({
		class: R,
		markAnchor: new G(R, xf, { type: "parent" })
	}), wf = new V(Cf, R), Tf = new V(new G(R, xf), (e) => e.parent.classCount), Ef = new V(Tf, R), Df = new V(new G(R, xf), (e) => e.parent.parent.classCount), Of = new V(Df, R), kf = new V(new G(R, Of), R), Af = new W("lookupType", {
		1: new W(R, {
			1: {
				coverage: new G(R, Ru),
				valueFormat: hf,
				value: new _f()
			},
			2: {
				coverage: new G(R, Ru),
				valueFormat: hf,
				valueCount: R,
				values: new os(new _f(), "valueCount")
			}
		}),
		2: new W(R, {
			1: {
				coverage: new G(R, Ru),
				valueFormat1: hf,
				valueFormat2: hf,
				pairSetCount: R,
				pairSets: new os(new G(R, yf), "pairSetCount")
			},
			2: {
				coverage: new G(R, Ru),
				valueFormat1: hf,
				valueFormat2: hf,
				classDef1: new G(R, Bu),
				classDef2: new G(R, Bu),
				class1Count: R,
				class2Count: R,
				classRecords: new os(new os(bf, "class2Count"), "class1Count")
			}
		}),
		3: {
			format: R,
			coverage: new G(R, Ru),
			entryExitCount: R,
			entryExitRecords: new V(Sf, "entryExitCount")
		},
		4: {
			format: R,
			markCoverage: new G(R, Ru),
			baseCoverage: new G(R, Ru),
			classCount: R,
			markArray: new G(R, wf),
			baseArray: new G(R, Ef)
		},
		5: {
			format: R,
			markCoverage: new G(R, Ru),
			ligatureCoverage: new G(R, Ru),
			classCount: R,
			markArray: new G(R, wf),
			ligatureArray: new G(R, kf)
		},
		6: {
			format: R,
			mark1Coverage: new G(R, Ru),
			mark2Coverage: new G(R, Ru),
			classCount: R,
			mark1Array: new G(R, wf),
			mark2Array: new G(R, Ef)
		},
		7: qu,
		8: Xu,
		9: {
			posFormat: R,
			lookupType: R,
			extension: new G(z, null)
		}
	}), Af.versions[9].extension.type = Af, jf = new W(z, {
		header: {
			scriptList: new G(R, ju),
			featureList: new G(R, Fu),
			lookupList: new G(R, new Dc(Af))
		},
		65536: {},
		65537: { featureVariations: new G(z, cd) }
	}), Mf = new V(R, R), Nf = Mf, Pf = new U({
		glyph: R,
		compCount: R,
		components: new V(R, (e) => e.compCount - 1)
	}), Ff = new V(new G(R, Pf), R), If = new W("lookupType", {
		1: new W(R, {
			1: {
				coverage: new G(R, Ru),
				deltaGlyphID: B
			},
			2: {
				coverage: new G(R, Ru),
				glyphCount: R,
				substitute: new os(R, "glyphCount")
			}
		}),
		2: {
			substFormat: R,
			coverage: new G(R, Ru),
			count: R,
			sequences: new os(new G(R, Mf), "count")
		},
		3: {
			substFormat: R,
			coverage: new G(R, Ru),
			count: R,
			alternateSet: new os(new G(R, Nf), "count")
		},
		4: {
			substFormat: R,
			coverage: new G(R, Ru),
			count: R,
			ligatureSets: new os(new G(R, Ff), "count")
		},
		5: qu,
		6: Xu,
		7: {
			substFormat: R,
			lookupType: R,
			extension: new G(z, null)
		},
		8: {
			substFormat: R,
			coverage: new G(R, Ru),
			backtrackCoverage: new V(new G(R, Ru), "backtrackGlyphCount"),
			lookaheadGlyphCount: R,
			lookaheadCoverage: new V(new G(R, Ru), "lookaheadGlyphCount"),
			glyphCount: R,
			substitutes: new V(R, "glyphCount")
		}
	}), If.versions[7].extension.type = If, Lf = new W(z, {
		header: {
			scriptList: new G(R, ju),
			featureList: new G(R, Fu),
			lookupList: new G(R, new Dc(If))
		},
		65536: {},
		65537: { featureVariations: new G(z, cd) }
	}), Rf = new V(R, R), zf = new U({
		shrinkageEnableGSUB: new G(R, Rf),
		shrinkageDisableGSUB: new G(R, Rf),
		shrinkageEnableGPOS: new G(R, Rf),
		shrinkageDisableGPOS: new G(R, Rf),
		shrinkageJstfMax: new G(R, new Dc(Af)),
		extensionEnableGSUB: new G(R, Rf),
		extensionDisableGSUB: new G(R, Rf),
		extensionEnableGPOS: new G(R, Rf),
		extensionDisableGPOS: new G(R, Rf),
		extensionJstfMax: new G(R, new Dc(Af))
	}), Bf = new V(new G(R, zf), R), Vf = new U({
		tag: new H(4),
		jstfLangSys: new G(R, Bf)
	}), Hf = new U({
		extenderGlyphs: new G(R, new V(R, R)),
		defaultLangSys: new G(R, Bf),
		langSysCount: R,
		langSysRecords: new V(Vf, "langSysCount")
	}), Uf = new U({
		tag: new H(4),
		script: new G(R, Hf, { type: "parent" })
	}), Wf = new U({
		version: z,
		scriptCount: R,
		scriptList: new V(Uf, "scriptCount")
	}), Gf = class {
		decode(e, t) {
			switch (this.size(0, t)) {
				case 1: return e.readUInt8();
				case 2: return e.readUInt16BE();
				case 3: return e.readUInt24BE();
				case 4: return e.readUInt32BE();
			}
		}
		size(e, t) {
			return ns(this._size, null, t);
		}
		constructor(e) {
			this._size = e;
		}
	}, Kf = new U({
		entry: new Gf((e) => ((e.parent.entryFormat & 48) >> 4) + 1),
		outerIndex: (e) => e.entry >> (e.parent.entryFormat & 15) + 1,
		innerIndex: (e) => e.entry & (1 << (e.parent.entryFormat & 15) + 1) - 1
	}), qf = new U({
		entryFormat: R,
		mapCount: R,
		mapData: new V(Kf, "mapCount")
	}), Jf = new U({
		majorVersion: R,
		minorVersion: R,
		itemVariationStore: new G(z, nd),
		advanceWidthMapping: new G(z, qf),
		LSBMapping: new G(z, qf),
		RSBMapping: new G(z, qf)
	}), Yf = new U({
		format: z,
		length: z,
		offset: z
	}), Xf = new U({
		reserved: new _s(R, 2),
		cbSignature: z,
		signature: new fs("cbSignature")
	}), Zf = new U({
		ulVersion: z,
		usNumSigs: R,
		usFlag: R,
		signatures: new V(Yf, "usNumSigs"),
		signatureBlocks: new V(Xf, "usNumSigs")
	}), Qf = new U({
		rangeMaxPPEM: R,
		rangeGaspBehavior: new ls(R, [
			"grayscale",
			"gridfit",
			"symmetricSmoothing",
			"symmetricGridfit"
		])
	}), $f = new U({
		version: R,
		numRanges: R,
		gaspRanges: new V(Qf, "numRanges")
	}), ep = new U({
		pixelSize: L,
		maximumWidth: L,
		widths: new V(L, (e) => e.parent.parent.maxp.numGlyphs)
	}), tp = new U({
		version: R,
		numRecords: B,
		sizeDeviceRecord: Yo,
		records: new V(ep, "numRecords")
	}), np = new U({
		left: R,
		right: R,
		value: B
	}), rp = new U({
		firstGlyph: R,
		nGlyphs: R,
		offsets: new V(R, "nGlyphs"),
		max: (e) => e.offsets.length && Math.max.apply(Math, e.offsets)
	}), ip = new U({
		off: (e) => e._startOffset - e.parent.parent._startOffset,
		len: (e) => ((e.parent.leftTable.max - e.off) / e.parent.rowWidth + 1) * (e.parent.rowWidth / 2),
		values: new os(B, "len")
	}), ap = new W("format", {
		0: {
			nPairs: R,
			searchRange: R,
			entrySelector: R,
			rangeShift: R,
			pairs: new V(np, "nPairs")
		},
		2: {
			rowWidth: R,
			leftTable: new G(R, rp, { type: "parent" }),
			rightTable: new G(R, rp, { type: "parent" }),
			array: new G(R, ip, { type: "parent" })
		},
		3: {
			glyphCount: R,
			kernValueCount: L,
			leftClassCount: L,
			rightClassCount: L,
			flags: L,
			kernValue: new V(B, "kernValueCount"),
			leftClass: new V(L, "glyphCount"),
			rightClass: new V(L, "glyphCount"),
			kernIndex: new V(L, (e) => e.leftClassCount * e.rightClassCount)
		}
	}), op = new W("version", {
		0: {
			subVersion: R,
			length: R,
			format: L,
			coverage: new ls(L, [
				"horizontal",
				"minimum",
				"crossStream",
				"override"
			]),
			subtable: ap,
			padding: new _s(L, (e) => e.length - e._currentOffset)
		},
		1: {
			length: z,
			coverage: new ls(L, [
				null,
				null,
				null,
				null,
				null,
				"variation",
				"crossStream",
				"vertical"
			]),
			format: L,
			tupleIndex: R,
			subtable: ap,
			padding: new _s(L, (e) => e.length - e._currentOffset)
		}
	}), sp = new W(R, {
		0: {
			nTables: R,
			tables: new V(op, "nTables")
		},
		1: {
			reserved: new _s(R),
			nTables: z,
			tables: new V(op, "nTables")
		}
	}), cp = new U({
		version: R,
		numGlyphs: R,
		yPels: new V(L, "numGlyphs")
	}), lp = new U({
		version: R,
		fontNumber: z,
		pitch: R,
		xHeight: R,
		style: R,
		typeFamily: R,
		capHeight: R,
		symbolSet: R,
		typeface: new H(16),
		characterComplement: new H(8),
		fileName: new H(6),
		strokeWeight: new H(1),
		widthType: new H(1),
		serifStyle: L,
		reserved: new _s(L)
	}), up = new U({
		bCharSet: L,
		xRatio: L,
		yStartRatio: L,
		yEndRatio: L
	}), dp = new U({
		yPelHeight: R,
		yMax: B,
		yMin: B
	}), fp = new U({
		recs: R,
		startsz: L,
		endsz: L,
		entries: new V(dp, "recs")
	}), pp = new U({
		version: R,
		numRecs: R,
		numRatios: R,
		ratioRanges: new V(up, "numRatios"),
		offsets: new V(R, "numRatios"),
		groups: new V(fp, "numRecs")
	}), mp = new U({
		version: R,
		ascent: B,
		descent: B,
		lineGap: B,
		advanceHeightMax: B,
		minTopSideBearing: B,
		minBottomSideBearing: B,
		yMaxExtent: B,
		caretSlopeRise: B,
		caretSlopeRun: B,
		caretOffset: B,
		reserved: new _s(B, 4),
		metricDataFormat: B,
		numberOfMetrics: R
	}), hp = new U({
		advance: R,
		bearing: B
	}), gp = new U({
		metrics: new os(hp, (e) => e.parent.vhea.numberOfMetrics),
		bearings: new os(B, (e) => e.parent.maxp.numGlyphs - e.parent.vhea.numberOfMetrics)
	}), _p = new Xo(16, "BE", 14), vp = new U({
		fromCoord: _p,
		toCoord: _p
	}), yp = new U({
		pairCount: R,
		correspondence: new V(vp, "pairCount")
	}), bp = new U({
		version: es,
		axisCount: z,
		segment: new V(yp, "axisCount")
	}), xp = class {
		getItem(e) {
			if (this._items[e] == null) {
				let t = this.stream.pos;
				this.stream.pos = this.base + this.type.size(null, this.parent) * e, this._items[e] = this.type.decode(this.stream, this.parent), this.stream.pos = t;
			}
			return this._items[e];
		}
		inspect() {
			return `[UnboundedArray ${this.type.constructor.name}]`;
		}
		constructor(e, t, n) {
			this.type = e, this.stream = t, this.parent = n, this.base = this.stream.pos, this._items = [];
		}
	}, Sp = class extends V {
		decode(e, t) {
			return new xp(this.type, e, t);
		}
		constructor(e) {
			super(e, 0);
		}
	}, Cp = function(e = R) {
		class t {
			decode(e, t) {
				return t = t.parent.parent, this.type.decode(e, t);
			}
			size(e, t) {
				return t = t.parent.parent, this.type.size(e, t);
			}
			encode(e, t, n) {
				return n = n.parent.parent, this.type.encode(e, t, n);
			}
			constructor(e) {
				this.type = e;
			}
		}
		e = new t(e);
		let n = new U({
			unitSize: R,
			nUnits: R,
			searchRange: R,
			entrySelector: R,
			rangeShift: R
		}), r = new U({
			lastGlyph: R,
			firstGlyph: R,
			value: e
		}), i = new U({
			lastGlyph: R,
			firstGlyph: R,
			values: new G(R, new V(e, (e) => e.lastGlyph - e.firstGlyph + 1), { type: "parent" })
		}), a = new U({
			glyph: R,
			value: e
		});
		return new W(R, {
			0: { values: new Sp(e) },
			2: {
				binarySearchHeader: n,
				segments: new V(r, (e) => e.binarySearchHeader.nUnits)
			},
			4: {
				binarySearchHeader: n,
				segments: new V(i, (e) => e.binarySearchHeader.nUnits)
			},
			6: {
				binarySearchHeader: n,
				segments: new V(a, (e) => e.binarySearchHeader.nUnits)
			},
			8: {
				firstGlyph: R,
				count: R,
				values: new V(e, "count")
			}
		});
	}, wp = new W("format", {
		0: { deltas: new V(B, 32) },
		1: {
			deltas: new V(B, 32),
			mappingData: new Cp(R)
		},
		2: {
			standardGlyph: R,
			controlPoints: new V(R, 32)
		},
		3: {
			standardGlyph: R,
			controlPoints: new V(R, 32),
			mappingData: new Cp(R)
		}
	}), Tp = new U({
		version: es,
		format: R,
		defaultBaseline: R,
		subtable: wp
	}), Ep = new U({
		setting: R,
		nameIndex: B,
		name: (e) => e.parent.parent.parent.name.records.fontFeatures[e.nameIndex]
	}), Dp = new U({
		feature: R,
		nSettings: R,
		settingTable: new G(z, new V(Ep, "nSettings"), { type: "parent" }),
		featureFlags: new ls(L, [
			null,
			null,
			null,
			null,
			null,
			null,
			"hasDefault",
			"exclusive"
		]),
		defaultSetting: L,
		nameIndex: B,
		name: (e) => e.parent.parent.name.records.fontFeatures[e.nameIndex]
	}), Op = new U({
		version: es,
		featureNameCount: R,
		reserved1: new _s(R),
		reserved2: new _s(z),
		featureNames: new V(Dp, "featureNameCount")
	}), kp = new U({
		axisTag: new H(4),
		minValue: es,
		defaultValue: es,
		maxValue: es,
		flags: R,
		nameID: R,
		name: (e) => e.parent.parent.name.records.fontFeatures[e.nameID]
	}), Ap = new U({
		nameID: R,
		name: (e) => e.parent.parent.name.records.fontFeatures[e.nameID],
		flags: R,
		coord: new V(es, (e) => e.parent.axisCount),
		postscriptNameID: new hs(R, (e) => e.parent.instanceSize - e._currentOffset > 0)
	}), jp = new U({
		version: es,
		offsetToData: R,
		countSizePairs: R,
		axisCount: R,
		axisSize: R,
		instanceCount: R,
		instanceSize: R,
		axis: new V(kp, "axisCount"),
		instance: new V(Ap, "instanceCount")
	}), Mp = new Xo(16, "BE", 14), Np = class {
		static decode(e, t) {
			return t.flags ? e.readUInt32BE() : e.readUInt16BE() * 2;
		}
	}, Pp = new U({
		version: R,
		reserved: new _s(R),
		axisCount: R,
		globalCoordCount: R,
		globalCoords: new G(z, new V(new V(Mp, "axisCount"), "globalCoordCount")),
		glyphCount: R,
		flags: R,
		offsetToData: z,
		offsets: new V(new G(Np, "void", {
			relativeTo: (e) => e.offsetToData,
			allowNull: !1
		}), (e) => e.glyphCount + 1)
	}), Fp = new U({
		length: R,
		coverage: R,
		subFeatureFlags: z,
		stateTable: new kc()
	}), Ip = new U({
		justClass: z,
		beforeGrowLimit: es,
		beforeShrinkLimit: es,
		afterGrowLimit: es,
		afterShrinkLimit: es,
		growFlags: R,
		shrinkFlags: R
	}), Lp = new V(Ip, z), Rp = new W("actionType", {
		0: {
			lowerLimit: es,
			upperLimit: es,
			order: R,
			glyphs: new V(R, R)
		},
		1: { addGlyph: R },
		2: {
			substThreshold: es,
			addGlyph: R,
			substGlyph: R
		},
		3: {},
		4: {
			variationAxis: z,
			minimumLimit: es,
			noStretchValue: es,
			maximumLimit: es
		},
		5: {
			flags: R,
			glyph: R
		}
	}), zp = new U({
		actionClass: R,
		actionType: R,
		actionLength: z,
		actionData: Rp,
		padding: new _s(L, (e) => e.actionLength - e._currentOffset)
	}), Bp = new V(zp, z), Vp = new U({ lookupTable: new Cp(new G(R, Bp)) }), Hp = new U({
		classTable: new G(R, Fp, { type: "parent" }),
		wdcOffset: R,
		postCompensationTable: new G(R, Vp, { type: "parent" }),
		widthDeltaClusters: new Cp(new G(R, Lp, {
			type: "parent",
			relativeTo: (e) => e.wdcOffset
		}))
	}), Up = new U({
		version: z,
		format: R,
		horizontal: new G(R, Hp),
		vertical: new G(R, Hp)
	}), Wp = { action: R }, Gp = {
		markIndex: R,
		currentIndex: R
	}, Kp = {
		currentInsertIndex: R,
		markedInsertIndex: R
	}, qp = new U({ items: new Sp(new G(z, new Cp())) }), Jp = new W("type", {
		0: { stateTable: new Oc() },
		1: {
			stateTable: new Oc(Gp),
			substitutionTable: new G(z, qp)
		},
		2: {
			stateTable: new Oc(Wp),
			ligatureActions: new G(z, new Sp(z)),
			components: new G(z, new Sp(R)),
			ligatureList: new G(z, new Sp(R))
		},
		4: { lookupTable: new Cp() },
		5: {
			stateTable: new Oc(Kp),
			insertionActions: new G(z, new Sp(R))
		}
	}), Yp = new U({
		length: z,
		coverage: Wo,
		type: L,
		subFeatureFlags: z,
		table: Jp,
		padding: new _s(L, (e) => e.length - e._currentOffset)
	}), Xp = new U({
		featureType: R,
		featureSetting: R,
		enableFlags: z,
		disableFlags: z
	}), Zp = new U({
		defaultFlags: z,
		chainLength: z,
		nFeatureEntries: z,
		nSubtables: z,
		features: new V(Xp, "nFeatureEntries"),
		subtables: new V(Yp, "nSubtables")
	}), Qp = new U({
		version: R,
		unused: new _s(R),
		nChains: z,
		chains: new V(Zp, "nChains")
	}), $p = new U({
		left: B,
		top: B,
		right: B,
		bottom: B
	}), em = new U({
		version: es,
		format: R,
		lookupTable: new Cp($p)
	}), K = {}, tm = K, K.cmap = Rl, K.head = zl, K.hhea = Bl, K.hmtx = Hl, K.maxp = Ul, K.name = $l, K["OS/2"] = ru, K.post = iu, K.fpgm = ou, K.loca = cu, K.prep = lu, K["cvt "] = au, K.glyf = uu, K["CFF "] = kd, K.CFF2 = kd, K.VORG = jd, K.EBLC = Hd, K.CBLC = K.EBLC, K.sbix = Wd, K.COLR = qd, K.CPAL = Yd, K.BASE = sf, K.GDEF = mf, K.GPOS = jf, K.GSUB = Lf, K.JSTF = Wf, K.HVAR = Jf, K.DSIG = Zf, K.gasp = $f, K.hdmx = tp, K.kern = sp, K.LTSH = cp, K.PCLT = lp, K.VDMX = pp, K.vhea = mp, K.vmtx = gp, K.avar = bp, K.bsln = Tp, K.feat = Op, K.fvar = jp, K.gvar = Pp, K.just = Up, K.morx = Qp, K.opbd = em, nm = new U({
		tag: new H(4),
		checkSum: z,
		offset: new G(z, "void", { type: "global" }),
		length: z
	}), rm = new U({
		tag: new H(4),
		numTables: R,
		searchRange: R,
		entrySelector: R,
		rangeShift: R,
		tables: new V(nm, "numTables")
	}), rm.process = function() {
		let e = {};
		for (let t of this.tables) e[t.tag] = t;
		this.tables = e;
	}, rm.preEncode = function() {
		if (!Array.isArray(this.tables)) {
			let e = [];
			for (let t in this.tables) {
				let n = this.tables[t];
				n && e.push({
					tag: t,
					checkSum: 0,
					offset: new Ts(tm[t], n),
					length: tm[t].size(n)
				});
			}
			this.tables = e;
		}
		this.tag = "true", this.numTables = this.tables.length;
		let e = 2 ** Math.floor(Math.log(this.numTables) / Math.LN2);
		this.searchRange = e * 16, this.entrySelector = Math.log(e) / Math.LN2, this.rangeShift = this.numTables * 16 - this.searchRange;
	}, im = rm, am = new TextDecoder("ascii"), om = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", sm = /* @__PURE__ */ new Uint8Array(256);
	for (let e = 0; e < 64; e++) sm[om.charCodeAt(e)] = e;
	cm = class {
		findSubtable(e, t) {
			for (let [n, r] of t) for (let t of e.tables) if (t.platformID === n && t.encodingID === r) return t.table;
			return null;
		}
		lookup(e, t) {
			if (this.encoding) e = this.encoding.get(e) || e;
			else if (t) {
				let n = this.getVariationSelector(e, t);
				if (n) return n;
			}
			let n = this.cmap;
			switch (n.version) {
				case 0: return n.codeMap.get(e) || 0;
				case 4: {
					let t = 0, r = n.segCount - 1;
					for (; t <= r;) {
						let i = t + r >> 1;
						if (e < n.startCode.get(i)) r = i - 1;
						else if (e > n.endCode.get(i)) t = i + 1;
						else {
							let t = n.idRangeOffset.get(i), r;
							if (t === 0) r = e + n.idDelta.get(i);
							else {
								let a = t / 2 + (e - n.startCode.get(i)) - (n.segCount - i);
								r = n.glyphIndexArray.get(a) || 0, r !== 0 && (r += n.idDelta.get(i));
							}
							return r & 65535;
						}
					}
					return 0;
				}
				case 8: throw Error("TODO: cmap format 8");
				case 6:
				case 10: return n.glyphIndices.get(e - n.firstCode) || 0;
				case 12:
				case 13: {
					let t = 0, r = n.nGroups - 1;
					for (; t <= r;) {
						let i = t + r >> 1, a = n.groups.get(i);
						if (e < a.startCharCode) r = i - 1;
						else if (e > a.endCharCode) t = i + 1;
						else if (n.version === 12) return a.glyphID + (e - a.startCharCode);
						else return a.glyphID;
					}
					return 0;
				}
				case 14: throw Error("TODO: cmap format 14");
				default: throw Error(`Unknown cmap format ${n.version}`);
			}
		}
		getVariationSelector(e, t) {
			if (!this.uvs) return 0;
			let n = this.uvs.varSelectors.toArray(), r = Ac(n, (e) => t - e.varSelector), i = n[r];
			return r !== -1 && i.defaultUVS && (r = Ac(i.defaultUVS, (t) => e < t.startUnicodeValue ? -1 : +(e > t.startUnicodeValue + t.additionalCount))), r !== -1 && i.nonDefaultUVS && (r = Ac(i.nonDefaultUVS, (t) => e - t.unicodeValue), r !== -1) ? i.nonDefaultUVS[r].glyphID : 0;
		}
		getCharacterSet() {
			let e = this.cmap;
			switch (e.version) {
				case 0: return jc(0, e.codeMap.length);
				case 4: {
					let t = [], n = e.endCode.toArray();
					for (let r = 0; r < n.length; r++) {
						let i = n[r] + 1, a = e.startCode.get(r);
						t.push(...jc(a, i));
					}
					return t;
				}
				case 8: throw Error("TODO: cmap format 8");
				case 6:
				case 10: return jc(e.firstCode, e.firstCode + e.glyphIndices.length);
				case 12:
				case 13: {
					let t = [];
					for (let n of e.groups.toArray()) t.push(...jc(n.startCharCode, n.endCharCode + 1));
					return t;
				}
				case 14: throw Error("TODO: cmap format 14");
				default: throw Error(`Unknown cmap format ${e.version}`);
			}
		}
		codePointsForGlyph(e) {
			let t = this.cmap;
			switch (t.version) {
				case 0: {
					let n = [];
					for (let r = 0; r < 256; r++) t.codeMap.get(r) === e && n.push(r);
					return n;
				}
				case 4: {
					let r = [];
					for (let i = 0; i < t.segCount; i++) {
						let a = t.endCode.get(i), o = t.startCode.get(i), s = t.idRangeOffset.get(i), c = t.idDelta.get(i);
						for (var n = o; n <= a; n++) {
							let a = 0;
							if (s === 0) a = n + c;
							else {
								let e = s / 2 + (n - o) - (t.segCount - i);
								a = t.glyphIndexArray.get(e) || 0, a !== 0 && (a += c);
							}
							a === e && r.push(n);
						}
					}
					return r;
				}
				case 12: {
					let n = [];
					for (let r of t.groups.toArray()) e >= r.glyphID && e <= r.glyphID + (r.endCharCode - r.startCharCode) && n.push(r.startCharCode + (e - r.glyphID));
					return n;
				}
				case 13: {
					let n = [];
					for (let r of t.groups.toArray()) e === r.glyphID && n.push(...jc(r.startCharCode, r.endCharCode + 1));
					return n;
				}
				default: throw Error(`Unknown cmap format ${t.version}`);
			}
		}
		constructor(e) {
			if (this.encoding = null, this.cmap = this.findSubtable(e, [
				[3, 10],
				[0, 6],
				[0, 4],
				[3, 1],
				[0, 3],
				[0, 2],
				[0, 1],
				[0, 0]
			]), !this.cmap) for (let t of e.tables) {
				let e = Ec(Tc(t.platformID, t.encodingID, t.table.language - 1));
				e && (this.cmap = t.table, this.encoding = e);
			}
			if (!this.cmap) throw Error("Could not find a supported cmap table");
			this.uvs = this.findSubtable(e, [[0, 5]]), this.uvs && this.uvs.version !== 14 && (this.uvs = null);
		}
	}, ks([wc], cm.prototype, "getCharacterSet", null), ks([wc], cm.prototype, "codePointsForGlyph", null), lm = class {
		process(e, t) {
			for (let n = 0; n < e.length - 1; n++) {
				let r = e[n].id, i = e[n + 1].id;
				t[n].xAdvance += this.getKerning(r, i);
			}
		}
		getKerning(e, t) {
			let n = 0;
			for (let r of this.kern.tables) {
				if (r.coverage.crossStream) continue;
				switch (r.version) {
					case 0:
						if (!r.coverage.horizontal) continue;
						break;
					case 1:
						if (r.coverage.vertical || r.coverage.variation) continue;
						break;
					default: throw Error(`Unsupported kerning table version ${r.version}`);
				}
				let i = 0, a = r.subtable;
				switch (r.format) {
					case 0:
						let n = Ac(a.pairs, function(n) {
							return e - n.left || t - n.right;
						});
						n >= 0 && (i = a.pairs[n].value);
						break;
					case 2:
						let o = 0, s = 0;
						o = e >= a.leftTable.firstGlyph && e < a.leftTable.firstGlyph + a.leftTable.nGlyphs ? a.leftTable.offsets[e - a.leftTable.firstGlyph] : a.array.off, t >= a.rightTable.firstGlyph && t < a.rightTable.firstGlyph + a.rightTable.nGlyphs && (s = a.rightTable.offsets[t - a.rightTable.firstGlyph]);
						let c = (o + s - a.array.off) / 2;
						i = a.array.values.get(c);
						break;
					case 3:
						if (e >= a.glyphCount || t >= a.glyphCount) return 0;
						i = a.kernValue[a.kernIndex[a.leftClass[e] * a.rightClassCount + a.rightClass[t]]];
						break;
					default: throw Error(`Unsupported kerning sub-table format ${r.format}`);
				}
				r.coverage.override ? n = i : n += i;
			}
			return n;
		}
		constructor(e) {
			this.kern = e.kern;
		}
	}, um = class {
		positionGlyphs(e, t) {
			let n = 0, r = 0;
			for (let i = 0; i < e.length; i++) e[i].isMark ? r = i : (n !== r && this.positionCluster(e, t, n, r), n = r = i);
			return n !== r && this.positionCluster(e, t, n, r), t;
		}
		positionCluster(e, t, n, r) {
			let i = e[n], a = i.cbox.copy();
			i.codePoints.length > 1 && (a.minX += (i.codePoints.length - 1) * a.width / i.codePoints.length);
			let o = -t[n].xAdvance, s = 0, c = this.font.unitsPerEm / 16;
			for (let i = n + 1; i <= r; i++) {
				let n = e[i], r = n.cbox, l = t[i], u = this.getCombiningClass(n.codePoints[0]);
				if (u !== "Not_Reordered") {
					switch (l.xOffset = l.yOffset = 0, u) {
						case "Double_Above":
						case "Double_Below":
							l.xOffset += a.minX - r.width / 2 - r.minX;
							break;
						case "Attached_Below_Left":
						case "Below_Left":
						case "Above_Left":
							l.xOffset += a.minX - r.minX;
							break;
						case "Attached_Above_Right":
						case "Below_Right":
						case "Above_Right":
							l.xOffset += a.maxX - r.width - r.minX;
							break;
						default: l.xOffset += a.minX + (a.width - r.width) / 2 - r.minX;
					}
					switch (u) {
						case "Double_Below":
						case "Below_Left":
						case "Below":
						case "Below_Right":
						case "Attached_Below_Left":
						case "Attached_Below":
							(u === "Attached_Below_Left" || u === "Attached_Below") && (a.minY += c), l.yOffset = -a.minY - r.maxY, a.minY += r.height;
							break;
						case "Double_Above":
						case "Above_Left":
						case "Above":
						case "Above_Right":
						case "Attached_Above":
						case "Attached_Above_Right": (u === "Attached_Above" || u === "Attached_Above_Right") && (a.maxY += c), l.yOffset = a.maxY - r.minY, a.maxY += r.height;
					}
					l.xAdvance = l.yAdvance = 0, l.xOffset += o, l.yOffset += s;
				} else o -= l.xAdvance, s -= l.yAdvance;
			}
		}
		getCombiningClass(e) {
			let t = Ls(e);
			if ((e & -256) == 3584) {
				if (t === "Not_Reordered") switch (e) {
					case 3633:
					case 3636:
					case 3637:
					case 3638:
					case 3639:
					case 3655:
					case 3660:
					case 3645:
					case 3662: return "Above_Right";
					case 3761:
					case 3764:
					case 3765:
					case 3766:
					case 3767:
					case 3771:
					case 3788:
					case 3789: return "Above";
					case 3772: return "Below";
				}
				else if (e === 3642) return "Below_Right";
			}
			switch (t) {
				case "CCC10":
				case "CCC11":
				case "CCC12":
				case "CCC13":
				case "CCC14":
				case "CCC15":
				case "CCC16":
				case "CCC17":
				case "CCC18":
				case "CCC20":
				case "CCC22": return "Below";
				case "CCC23": return "Attached_Above";
				case "CCC24": return "Above_Right";
				case "CCC25":
				case "CCC19": return "Above_Left";
				case "CCC26": return "Above";
				case "CCC21": break;
				case "CCC27":
				case "CCC28":
				case "CCC30":
				case "CCC31":
				case "CCC33":
				case "CCC34":
				case "CCC35":
				case "CCC36": return "Above";
				case "CCC29":
				case "CCC32": return "Below";
				case "CCC103": return "Below_Right";
				case "CCC107": return "Above_Right";
				case "CCC118": return "Below";
				case "CCC122": return "Above";
				case "CCC129":
				case "CCC132": return "Below";
				case "CCC130": return "Above";
			}
			return t;
		}
		constructor(e) {
			this.font = e;
		}
	}, dm = class e {
		get width() {
			return this.maxX - this.minX;
		}
		get height() {
			return this.maxY - this.minY;
		}
		addPoint(e, t) {
			Math.abs(e) !== 1e400 && (e < this.minX && (this.minX = e), e > this.maxX && (this.maxX = e)), Math.abs(t) !== 1e400 && (t < this.minY && (this.minY = t), t > this.maxY && (this.maxY = t));
		}
		copy() {
			return new e(this.minX, this.minY, this.maxX, this.maxY);
		}
		constructor(e = 1e400, t = 1e400, n = -1e400, r = -1e400) {
			this.minX = e, this.minY = t, this.maxX = n, this.maxY = r;
		}
	}, fm = {
		Caucasian_Albanian: "aghb",
		Arabic: "arab",
		Imperial_Aramaic: "armi",
		Armenian: "armn",
		Avestan: "avst",
		Balinese: "bali",
		Bamum: "bamu",
		Bassa_Vah: "bass",
		Batak: "batk",
		Bengali: ["bng2", "beng"],
		Bopomofo: "bopo",
		Brahmi: "brah",
		Braille: "brai",
		Buginese: "bugi",
		Buhid: "buhd",
		Chakma: "cakm",
		Canadian_Aboriginal: "cans",
		Carian: "cari",
		Cham: "cham",
		Cherokee: "cher",
		Coptic: "copt",
		Cypriot: "cprt",
		Cyrillic: "cyrl",
		Devanagari: ["dev2", "deva"],
		Deseret: "dsrt",
		Duployan: "dupl",
		Egyptian_Hieroglyphs: "egyp",
		Elbasan: "elba",
		Ethiopic: "ethi",
		Georgian: "geor",
		Glagolitic: "glag",
		Gothic: "goth",
		Grantha: "gran",
		Greek: "grek",
		Gujarati: ["gjr2", "gujr"],
		Gurmukhi: ["gur2", "guru"],
		Hangul: "hang",
		Han: "hani",
		Hanunoo: "hano",
		Hebrew: "hebr",
		Hiragana: "hira",
		Pahawh_Hmong: "hmng",
		Katakana_Or_Hiragana: "hrkt",
		Old_Italic: "ital",
		Javanese: "java",
		Kayah_Li: "kali",
		Katakana: "kana",
		Kharoshthi: "khar",
		Khmer: "khmr",
		Khojki: "khoj",
		Kannada: ["knd2", "knda"],
		Kaithi: "kthi",
		Tai_Tham: "lana",
		Lao: "lao ",
		Latin: "latn",
		Lepcha: "lepc",
		Limbu: "limb",
		Linear_A: "lina",
		Linear_B: "linb",
		Lisu: "lisu",
		Lycian: "lyci",
		Lydian: "lydi",
		Mahajani: "mahj",
		Mandaic: "mand",
		Manichaean: "mani",
		Mende_Kikakui: "mend",
		Meroitic_Cursive: "merc",
		Meroitic_Hieroglyphs: "mero",
		Malayalam: ["mlm2", "mlym"],
		Modi: "modi",
		Mongolian: "mong",
		Mro: "mroo",
		Meetei_Mayek: "mtei",
		Myanmar: ["mym2", "mymr"],
		Old_North_Arabian: "narb",
		Nabataean: "nbat",
		Nko: "nko ",
		Ogham: "ogam",
		Ol_Chiki: "olck",
		Old_Turkic: "orkh",
		Oriya: ["ory2", "orya"],
		Osmanya: "osma",
		Palmyrene: "palm",
		Pau_Cin_Hau: "pauc",
		Old_Permic: "perm",
		Phags_Pa: "phag",
		Inscriptional_Pahlavi: "phli",
		Psalter_Pahlavi: "phlp",
		Phoenician: "phnx",
		Miao: "plrd",
		Inscriptional_Parthian: "prti",
		Rejang: "rjng",
		Runic: "runr",
		Samaritan: "samr",
		Old_South_Arabian: "sarb",
		Saurashtra: "saur",
		Shavian: "shaw",
		Sharada: "shrd",
		Siddham: "sidd",
		Khudawadi: "sind",
		Sinhala: "sinh",
		Sora_Sompeng: "sora",
		Sundanese: "sund",
		Syloti_Nagri: "sylo",
		Syriac: "syrc",
		Tagbanwa: "tagb",
		Takri: "takr",
		Tai_Le: "tale",
		New_Tai_Lue: "talu",
		Tamil: ["tml2", "taml"],
		Tai_Viet: "tavt",
		Telugu: ["tel2", "telu"],
		Tifinagh: "tfng",
		Tagalog: "tglg",
		Thaana: "thaa",
		Thai: "thai",
		Tibetan: "tibt",
		Tirhuta: "tirh",
		Ugaritic: "ugar",
		Vai: "vai ",
		Warang_Citi: "wara",
		Old_Persian: "xpeo",
		Cuneiform: "xsux",
		Yi: "yi  ",
		Inherited: "zinh",
		Common: "zyyy",
		Unknown: "zzzz"
	}, pm = {};
	for (let e in fm) {
		let t = fm[e];
		if (Array.isArray(t)) for (let n of t) pm[n] = e;
		else pm[t] = e;
	}
	mm = {
		arab: !0,
		hebr: !0,
		syrc: !0,
		thaa: !0,
		cprt: !0,
		khar: !0,
		phnx: !0,
		"nko ": !0,
		lydi: !0,
		avst: !0,
		armi: !0,
		phli: !0,
		prti: !0,
		sarb: !0,
		orkh: !0,
		samr: !0,
		mand: !0,
		merc: !0,
		mero: !0,
		mani: !0,
		mend: !0,
		nbat: !0,
		narb: !0,
		palm: !0,
		phlp: !0
	}, hm = class {
		get advanceWidth() {
			let e = 0;
			for (let t of this.positions) e += t.xAdvance;
			return e;
		}
		get advanceHeight() {
			let e = 0;
			for (let t of this.positions) e += t.yAdvance;
			return e;
		}
		get bbox() {
			let e = new dm(), t = 0, n = 0;
			for (let r = 0; r < this.glyphs.length; r++) {
				let i = this.glyphs[r], a = this.positions[r], o = i.bbox;
				e.addPoint(o.minX + t + a.xOffset, o.minY + n + a.yOffset), e.addPoint(o.maxX + t + a.xOffset, o.maxY + n + a.yOffset), t += a.xAdvance, n += a.yAdvance;
			}
			return e;
		}
		constructor(e, t, n, r, i) {
			if (this.glyphs = e, this.positions = null, this.script = n, this.language = r || null, this.direction = i || Ic(n), this.features = {}, Array.isArray(t)) for (let e of t) this.features[e] = !0;
			else typeof t == "object" && (this.features = t);
		}
	}, gm = class {
		constructor(e = 0, t = 0, n = 0, r = 0) {
			this.xAdvance = e, this.yAdvance = t, this.xOffset = n, this.yOffset = r;
		}
	}, _m = {
		allTypographicFeatures: {
			code: 0,
			exclusive: !1,
			allTypeFeatures: 0
		},
		ligatures: {
			code: 1,
			exclusive: !1,
			requiredLigatures: 0,
			commonLigatures: 2,
			rareLigatures: 4,
			rebusPictures: 8,
			diphthongLigatures: 10,
			squaredLigatures: 12,
			abbrevSquaredLigatures: 14,
			symbolLigatures: 16,
			contextualLigatures: 18,
			historicalLigatures: 20
		},
		cursiveConnection: {
			code: 2,
			exclusive: !0,
			unconnected: 0,
			partiallyConnected: 1,
			cursive: 2
		},
		letterCase: {
			code: 3,
			exclusive: !0
		},
		verticalSubstitution: {
			code: 4,
			exclusive: !1,
			substituteVerticalForms: 0
		},
		linguisticRearrangement: {
			code: 5,
			exclusive: !1,
			linguisticRearrangement: 0
		},
		numberSpacing: {
			code: 6,
			exclusive: !0,
			monospacedNumbers: 0,
			proportionalNumbers: 1,
			thirdWidthNumbers: 2,
			quarterWidthNumbers: 3
		},
		smartSwash: {
			code: 8,
			exclusive: !1,
			wordInitialSwashes: 0,
			wordFinalSwashes: 2,
			nonFinalSwashes: 8
		},
		diacritics: {
			code: 9,
			exclusive: !0,
			showDiacritics: 0,
			hideDiacritics: 1,
			decomposeDiacritics: 2
		},
		verticalPosition: {
			code: 10,
			exclusive: !0,
			normalPosition: 0,
			superiors: 1,
			inferiors: 2,
			ordinals: 3,
			scientificInferiors: 4
		},
		fractions: {
			code: 11,
			exclusive: !0,
			noFractions: 0,
			verticalFractions: 1,
			diagonalFractions: 2
		},
		overlappingCharacters: {
			code: 13,
			exclusive: !1,
			preventOverlap: 0
		},
		typographicExtras: {
			code: 14,
			exclusive: !1,
			slashedZero: 4
		},
		mathematicalExtras: {
			code: 15,
			exclusive: !1,
			mathematicalGreek: 10
		},
		ornamentSets: {
			code: 16,
			exclusive: !0,
			noOrnaments: 0,
			dingbats: 1,
			piCharacters: 2,
			fleurons: 3,
			decorativeBorders: 4,
			internationalSymbols: 5,
			mathSymbols: 6
		},
		characterAlternatives: {
			code: 17,
			exclusive: !0,
			noAlternates: 0
		},
		designComplexity: {
			code: 18,
			exclusive: !0,
			designLevel1: 0,
			designLevel2: 1,
			designLevel3: 2,
			designLevel4: 3,
			designLevel5: 4
		},
		styleOptions: {
			code: 19,
			exclusive: !0,
			noStyleOptions: 0,
			displayText: 1,
			engravedText: 2,
			illuminatedCaps: 3,
			titlingCaps: 4,
			tallCaps: 5
		},
		characterShape: {
			code: 20,
			exclusive: !0,
			traditionalCharacters: 0,
			simplifiedCharacters: 1,
			JIS1978Characters: 2,
			JIS1983Characters: 3,
			JIS1990Characters: 4,
			traditionalAltOne: 5,
			traditionalAltTwo: 6,
			traditionalAltThree: 7,
			traditionalAltFour: 8,
			traditionalAltFive: 9,
			expertCharacters: 10,
			JIS2004Characters: 11,
			hojoCharacters: 12,
			NLCCharacters: 13,
			traditionalNamesCharacters: 14
		},
		numberCase: {
			code: 21,
			exclusive: !0,
			lowerCaseNumbers: 0,
			upperCaseNumbers: 1
		},
		textSpacing: {
			code: 22,
			exclusive: !0,
			proportionalText: 0,
			monospacedText: 1,
			halfWidthText: 2,
			thirdWidthText: 3,
			quarterWidthText: 4,
			altProportionalText: 5,
			altHalfWidthText: 6
		},
		transliteration: {
			code: 23,
			exclusive: !0,
			noTransliteration: 0
		},
		annotation: {
			code: 24,
			exclusive: !0,
			noAnnotation: 0,
			boxAnnotation: 1,
			roundedBoxAnnotation: 2,
			circleAnnotation: 3,
			invertedCircleAnnotation: 4,
			parenthesisAnnotation: 5,
			periodAnnotation: 6,
			romanNumeralAnnotation: 7,
			diamondAnnotation: 8,
			invertedBoxAnnotation: 9,
			invertedRoundedBoxAnnotation: 10
		},
		kanaSpacing: {
			code: 25,
			exclusive: !0,
			fullWidthKana: 0,
			proportionalKana: 1
		},
		ideographicSpacing: {
			code: 26,
			exclusive: !0,
			fullWidthIdeographs: 0,
			proportionalIdeographs: 1,
			halfWidthIdeographs: 2
		},
		unicodeDecomposition: {
			code: 27,
			exclusive: !1,
			canonicalComposition: 0,
			compatibilityComposition: 2,
			transcodingComposition: 4
		},
		rubyKana: {
			code: 28,
			exclusive: !1,
			rubyKana: 2
		},
		CJKSymbolAlternatives: {
			code: 29,
			exclusive: !0,
			noCJKSymbolAlternatives: 0,
			CJKSymbolAltOne: 1,
			CJKSymbolAltTwo: 2,
			CJKSymbolAltThree: 3,
			CJKSymbolAltFour: 4,
			CJKSymbolAltFive: 5
		},
		ideographicAlternatives: {
			code: 30,
			exclusive: !0,
			noIdeographicAlternatives: 0,
			ideographicAltOne: 1,
			ideographicAltTwo: 2,
			ideographicAltThree: 3,
			ideographicAltFour: 4,
			ideographicAltFive: 5
		},
		CJKVerticalRomanPlacement: {
			code: 31,
			exclusive: !0,
			CJKVerticalRomanCentered: 0,
			CJKVerticalRomanHBaseline: 1
		},
		italicCJKRoman: {
			code: 32,
			exclusive: !1,
			CJKItalicRoman: 2
		},
		caseSensitiveLayout: {
			code: 33,
			exclusive: !1,
			caseSensitiveLayout: 0,
			caseSensitiveSpacing: 2
		},
		alternateKana: {
			code: 34,
			exclusive: !1,
			alternateHorizKana: 0,
			alternateVertKana: 2
		},
		stylisticAlternatives: {
			code: 35,
			exclusive: !1,
			noStylisticAlternates: 0,
			stylisticAltOne: 2,
			stylisticAltTwo: 4,
			stylisticAltThree: 6,
			stylisticAltFour: 8,
			stylisticAltFive: 10,
			stylisticAltSix: 12,
			stylisticAltSeven: 14,
			stylisticAltEight: 16,
			stylisticAltNine: 18,
			stylisticAltTen: 20,
			stylisticAltEleven: 22,
			stylisticAltTwelve: 24,
			stylisticAltThirteen: 26,
			stylisticAltFourteen: 28,
			stylisticAltFifteen: 30,
			stylisticAltSixteen: 32,
			stylisticAltSeventeen: 34,
			stylisticAltEighteen: 36,
			stylisticAltNineteen: 38,
			stylisticAltTwenty: 40
		},
		contextualAlternates: {
			code: 36,
			exclusive: !1,
			contextualAlternates: 0,
			swashAlternates: 2,
			contextualSwashAlternates: 4
		},
		lowerCase: {
			code: 37,
			exclusive: !0,
			defaultLowerCase: 0,
			lowerCaseSmallCaps: 1,
			lowerCasePetiteCaps: 2
		},
		upperCase: {
			code: 38,
			exclusive: !0,
			defaultUpperCase: 0,
			upperCaseSmallCaps: 1,
			upperCasePetiteCaps: 2
		},
		languageTag: {
			code: 39,
			exclusive: !0
		},
		CJKRomanSpacing: {
			code: 103,
			exclusive: !0,
			halfWidthCJKRoman: 0,
			proportionalCJKRoman: 1,
			defaultCJKRoman: 2,
			fullWidthCJKRoman: 3
		}
	}, q = (e, t) => [_m[e].code, _m[e][t]], vm = {
		rlig: q("ligatures", "requiredLigatures"),
		clig: q("ligatures", "contextualLigatures"),
		dlig: q("ligatures", "rareLigatures"),
		hlig: q("ligatures", "historicalLigatures"),
		liga: q("ligatures", "commonLigatures"),
		hist: q("ligatures", "historicalLigatures"),
		smcp: q("lowerCase", "lowerCaseSmallCaps"),
		pcap: q("lowerCase", "lowerCasePetiteCaps"),
		frac: q("fractions", "diagonalFractions"),
		dnom: q("fractions", "diagonalFractions"),
		numr: q("fractions", "diagonalFractions"),
		afrc: q("fractions", "verticalFractions"),
		case: q("caseSensitiveLayout", "caseSensitiveLayout"),
		ccmp: q("unicodeDecomposition", "canonicalComposition"),
		cpct: q("CJKVerticalRomanPlacement", "CJKVerticalRomanCentered"),
		valt: q("CJKVerticalRomanPlacement", "CJKVerticalRomanCentered"),
		swsh: q("contextualAlternates", "swashAlternates"),
		cswh: q("contextualAlternates", "contextualSwashAlternates"),
		curs: q("cursiveConnection", "cursive"),
		c2pc: q("upperCase", "upperCasePetiteCaps"),
		c2sc: q("upperCase", "upperCaseSmallCaps"),
		init: q("smartSwash", "wordInitialSwashes"),
		fin2: q("smartSwash", "wordFinalSwashes"),
		medi: q("smartSwash", "nonFinalSwashes"),
		med2: q("smartSwash", "nonFinalSwashes"),
		fin3: q("smartSwash", "wordFinalSwashes"),
		fina: q("smartSwash", "wordFinalSwashes"),
		pkna: q("kanaSpacing", "proportionalKana"),
		half: q("textSpacing", "halfWidthText"),
		halt: q("textSpacing", "altHalfWidthText"),
		hkna: q("alternateKana", "alternateHorizKana"),
		vkna: q("alternateKana", "alternateVertKana"),
		ital: q("italicCJKRoman", "CJKItalicRoman"),
		lnum: q("numberCase", "upperCaseNumbers"),
		onum: q("numberCase", "lowerCaseNumbers"),
		mgrk: q("mathematicalExtras", "mathematicalGreek"),
		calt: q("contextualAlternates", "contextualAlternates"),
		vrt2: q("verticalSubstitution", "substituteVerticalForms"),
		vert: q("verticalSubstitution", "substituteVerticalForms"),
		tnum: q("numberSpacing", "monospacedNumbers"),
		pnum: q("numberSpacing", "proportionalNumbers"),
		sups: q("verticalPosition", "superiors"),
		subs: q("verticalPosition", "inferiors"),
		ordn: q("verticalPosition", "ordinals"),
		pwid: q("textSpacing", "proportionalText"),
		hwid: q("textSpacing", "halfWidthText"),
		qwid: q("textSpacing", "quarterWidthText"),
		twid: q("textSpacing", "thirdWidthText"),
		fwid: q("textSpacing", "proportionalText"),
		palt: q("textSpacing", "altProportionalText"),
		trad: q("characterShape", "traditionalCharacters"),
		smpl: q("characterShape", "simplifiedCharacters"),
		jp78: q("characterShape", "JIS1978Characters"),
		jp83: q("characterShape", "JIS1983Characters"),
		jp90: q("characterShape", "JIS1990Characters"),
		jp04: q("characterShape", "JIS2004Characters"),
		expt: q("characterShape", "expertCharacters"),
		hojo: q("characterShape", "hojoCharacters"),
		nlck: q("characterShape", "NLCCharacters"),
		tnam: q("characterShape", "traditionalNamesCharacters"),
		ruby: q("rubyKana", "rubyKana"),
		titl: q("styleOptions", "titlingCaps"),
		zero: q("typographicExtras", "slashedZero"),
		ss01: q("stylisticAlternatives", "stylisticAltOne"),
		ss02: q("stylisticAlternatives", "stylisticAltTwo"),
		ss03: q("stylisticAlternatives", "stylisticAltThree"),
		ss04: q("stylisticAlternatives", "stylisticAltFour"),
		ss05: q("stylisticAlternatives", "stylisticAltFive"),
		ss06: q("stylisticAlternatives", "stylisticAltSix"),
		ss07: q("stylisticAlternatives", "stylisticAltSeven"),
		ss08: q("stylisticAlternatives", "stylisticAltEight"),
		ss09: q("stylisticAlternatives", "stylisticAltNine"),
		ss10: q("stylisticAlternatives", "stylisticAltTen"),
		ss11: q("stylisticAlternatives", "stylisticAltEleven"),
		ss12: q("stylisticAlternatives", "stylisticAltTwelve"),
		ss13: q("stylisticAlternatives", "stylisticAltThirteen"),
		ss14: q("stylisticAlternatives", "stylisticAltFourteen"),
		ss15: q("stylisticAlternatives", "stylisticAltFifteen"),
		ss16: q("stylisticAlternatives", "stylisticAltSixteen"),
		ss17: q("stylisticAlternatives", "stylisticAltSeventeen"),
		ss18: q("stylisticAlternatives", "stylisticAltEighteen"),
		ss19: q("stylisticAlternatives", "stylisticAltNineteen"),
		ss20: q("stylisticAlternatives", "stylisticAltTwenty")
	};
	for (let e = 1; e <= 99; e++) vm[`cv${`00${e}`.slice(-2)}`] = [_m.characterAlternatives.code, e];
	ym = {};
	for (let e in vm) {
		let t = vm[e];
		ym[t[0]] ?? (ym[t[0]] = {}), ym[t[0]][t[1]] = e;
	}
	bm = class {
		lookup(e) {
			switch (this.table.version) {
				case 0: return this.table.values.getItem(e);
				case 2:
				case 4: {
					let r = 0, i = this.table.binarySearchHeader.nUnits - 1;
					for (; r <= i;) {
						var t = r + i >> 1, n = this.table.segments[t];
						if (n.firstGlyph === 65535) return null;
						if (e < n.firstGlyph) i = t - 1;
						else if (e > n.lastGlyph) r = t + 1;
						else if (this.table.version === 2) return n.value;
						else return n.values[e - n.firstGlyph];
					}
					return null;
				}
				case 6: {
					let r = 0, i = this.table.binarySearchHeader.nUnits - 1;
					for (; r <= i;) {
						var t = r + i >> 1, n = this.table.segments[t];
						if (n.glyph === 65535) return null;
						if (e < n.glyph) i = t - 1;
						else if (e > n.glyph) r = t + 1;
						else return n.value;
					}
					return null;
				}
				case 8: return this.table.values[e - this.table.firstGlyph];
				default: throw Error(`Unknown lookup table format: ${this.table.version}`);
			}
		}
		glyphsForValue(e) {
			let t = [];
			switch (this.table.version) {
				case 2:
				case 4:
					for (let n of this.table.segments) if (this.table.version === 2 && n.value === e) t.push(...jc(n.firstGlyph, n.lastGlyph + 1));
					else for (let r = 0; r < n.values.length; r++) n.values[r] === e && t.push(n.firstGlyph + r);
					break;
				case 6:
					for (let n of this.table.segments) n.value === e && t.push(n.glyph);
					break;
				case 8:
					for (let n = 0; n < this.table.values.length; n++) this.table.values[n] === e && t.push(this.table.firstGlyph + n);
					break;
				default: throw Error(`Unknown lookup table format: ${this.table.version}`);
			}
			return t;
		}
		constructor(e) {
			this.table = e;
		}
	}, ks([wc], bm.prototype, "glyphsForValue", null), xm = 0, Sm = 0, Cm = 1, wm = 2, Tm = 16384, Em = class {
		process(e, t, n) {
			let r = xm, i = t ? e.length - 1 : 0, a = t ? -1 : 1;
			for (; a === 1 && i <= e.length || a === -1 && i >= -1;) {
				let t = null, o = Cm, s = !0;
				i === e.length || i === -1 ? o = Sm : (t = e[i], t.id === 65535 ? o = wm : (o = this.lookupTable.lookup(t.id), o ??= Cm));
				let c = this.stateTable.stateArray.getItem(r)[o], l = this.stateTable.entryTable.getItem(c);
				o !== Sm && o !== wm && (n(t, l, i), s = !(l.flags & Tm)), r = l.newState, s && (i += a);
			}
			return e;
		}
		traverse(e, t = 0, n = /* @__PURE__ */ new Set()) {
			if (n.has(t)) return;
			n.add(t);
			let { nClasses: r, stateArray: i, entryTable: a } = this.stateTable, o = i.getItem(t);
			for (let t = 4; t < r; t++) {
				let r = o[t], i = a.getItem(r);
				for (let r of this.lookupTable.glyphsForValue(t)) e.enter && e.enter(r, i), i.newState !== 0 && this.traverse(e, i.newState, n), e.exit && e.exit(r, i);
			}
		}
		constructor(e) {
			this.stateTable = e, this.lookupTable = new bm(e.classTable);
		}
	}, Dm = 32768, Om = 8192, km = 15, Am = 32768, jm = 32768, Mm = 8192, Nm = 0x80000000, Pm = 0x40000000, Fm = 0x3fffffff, Im = 4194304, Lm = 2048, Rm = 1024, zm = 992, Bm = 31, Vm = class {
		process(e, t = {}) {
			for (let n of this.morx.chains) {
				let r = n.defaultFlags;
				for (let e of n.features) {
					let n;
					(n = t[e.featureType]) && (n[e.featureSetting] ? (r &= e.disableFlags, r |= e.enableFlags) : n[e.featureSetting] === !1 && (r |= ~e.disableFlags, r &= ~e.enableFlags));
				}
				for (let t of n.subtables) t.subFeatureFlags & r && this.processSubtable(t, e);
			}
			let n = e.length - 1;
			for (; n >= 0;) e[n].id === 65535 && e.splice(n, 1), n--;
			return e;
		}
		processSubtable(e, t) {
			if (this.subtable = e, this.glyphs = t, this.subtable.type === 4) {
				this.processNoncontextualSubstitutions(this.subtable, this.glyphs);
				return;
			}
			this.ligatureStack = [], this.markedGlyph = null, this.firstGlyph = null, this.lastGlyph = null, this.markedIndex = null;
			let n = this.getStateMachine(e), r = this.getProcessor(), i = !!(this.subtable.coverage & Im);
			return n.process(this.glyphs, i, r);
		}
		getStateMachine(e) {
			return new Em(e.table.stateTable);
		}
		getProcessor() {
			switch (this.subtable.type) {
				case 0: return this.processIndicRearragement;
				case 1: return this.processContextualSubstitution;
				case 2: return this.processLigature;
				case 4: return this.processNoncontextualSubstitutions;
				case 5: return this.processGlyphInsertion;
				default: throw Error(`Invalid morx subtable type: ${this.subtable.type}`);
			}
		}
		processIndicRearragement(e, t, n) {
			t.flags & Dm && (this.firstGlyph = n), t.flags & Om && (this.lastGlyph = n), Vc(this.glyphs, t.flags & km, this.firstGlyph, this.lastGlyph);
		}
		processContextualSubstitution(e, t, n) {
			let r = this.subtable.table.substitutionTable.items;
			if (t.markIndex !== 65535) {
				let n = r.getItem(t.markIndex), a = new bm(n);
				e = this.glyphs[this.markedGlyph];
				var i = a.lookup(e.id);
				i && (this.glyphs[this.markedGlyph] = this.font.getGlyph(i, e.codePoints));
			}
			if (t.currentIndex !== 65535) {
				let a = r.getItem(t.currentIndex), o = new bm(a);
				e = this.glyphs[n];
				var i = o.lookup(e.id);
				i && (this.glyphs[n] = this.font.getGlyph(i, e.codePoints));
			}
			t.flags & Am && (this.markedGlyph = n);
		}
		processLigature(e, t, n) {
			if (t.flags & jm && this.ligatureStack.push(n), t.flags & Mm) {
				let e = this.subtable.table.ligatureActions, n = this.subtable.table.components, r = this.subtable.table.ligatureList, i = t.action, a = !1, o = 0, s = [], c = [];
				for (; !a;) {
					let t = this.ligatureStack.pop();
					s.unshift(...this.glyphs[t].codePoints);
					let l = e.getItem(i++);
					a = !!(l & Nm);
					let u = !!(l & Pm), d = (l & Fm) << 2 >> 2;
					d += this.glyphs[t].id;
					let f = n.getItem(d);
					if (o += f, a || u) {
						let e = r.getItem(o);
						this.glyphs[t] = this.font.getGlyph(e, s), c.push(t), o = 0, s = [];
					} else this.glyphs[t] = this.font.getGlyph(65535);
				}
				this.ligatureStack.push(...c);
			}
		}
		processNoncontextualSubstitutions(e, t, n) {
			let r = new bm(e.table.lookupTable);
			for (n = 0; n < t.length; n++) {
				let e = t[n];
				if (e.id !== 65535) {
					let i = r.lookup(e.id);
					i && (t[n] = this.font.getGlyph(i, e.codePoints));
				}
			}
		}
		_insertGlyphs(e, t, n, r) {
			let i = [];
			for (; n--;) {
				let e = this.subtable.table.insertionActions.getItem(t++);
				i.push(this.font.getGlyph(e));
			}
			r || e++, this.glyphs.splice(e, 0, ...i);
		}
		processGlyphInsertion(e, t, n) {
			if (t.flags & Am && (this.markedIndex = n), t.markedInsertIndex !== 65535) {
				let e = (t.flags & Bm) >>> 5, n = !!(t.flags & Rm);
				this._insertGlyphs(this.markedIndex, t.markedInsertIndex, e, n);
			}
			if (t.currentInsertIndex !== 65535) {
				let e = (t.flags & zm) >>> 5, r = !!(t.flags & Lm);
				this._insertGlyphs(n, t.currentInsertIndex, e, r);
			}
		}
		getSupportedFeatures() {
			let e = [];
			for (let t of this.morx.chains) for (let n of t.features) e.push([n.featureType, n.featureSetting]);
			return e;
		}
		generateInputs(e) {
			return this.inputCache || this.generateInputCache(), this.inputCache[e] || [];
		}
		generateInputCache() {
			this.inputCache = {};
			for (let e of this.morx.chains) {
				let t = e.defaultFlags;
				for (let n of e.subtables) n.subFeatureFlags & t && this.generateInputsForSubtable(n);
			}
		}
		generateInputsForSubtable(e) {
			if (e.type !== 2) return;
			if (e.coverage & Im) throw Error("Reverse subtable, not supported.");
			this.subtable = e, this.ligatureStack = [];
			let t = this.getStateMachine(e), n = this.getProcessor(), r = [], i = [];
			this.glyphs = [], t.traverse({
				enter: (e, t) => {
					let a = this.glyphs;
					i.push({
						glyphs: a.slice(),
						ligatureStack: this.ligatureStack.slice()
					});
					let o = this.font.getGlyph(e);
					r.push(o), a.push(r[r.length - 1]), n(a[a.length - 1], t, a.length - 1);
					let s = 0, c = 0;
					for (let e = 0; e < a.length && s <= 1; e++) a[e].id !== 65535 && (s++, c = a[e].id);
					if (s === 1) {
						let e = r.map((e) => e.id), t = this.inputCache[c];
						t ? t.push(e) : this.inputCache[c] = [e];
					}
				},
				exit: () => {
					({glyphs: this.glyphs, ligatureStack: this.ligatureStack} = i.pop()), r.pop();
				}
			});
		}
		constructor(e) {
			this.processIndicRearragement = this.processIndicRearragement.bind(this), this.processContextualSubstitution = this.processContextualSubstitution.bind(this), this.processLigature = this.processLigature.bind(this), this.processNoncontextualSubstitutions = this.processNoncontextualSubstitutions.bind(this), this.processGlyphInsertion = this.processGlyphInsertion.bind(this), this.font = e, this.morx = e.morx, this.inputCache = null;
		}
	}, ks([wc], Vm.prototype, "getStateMachine", null), Hm = class {
		substitute(e) {
			e.direction === "rtl" && e.glyphs.reverse(), this.morxProcessor.process(e.glyphs, Lc(e.features));
		}
		getAvailableFeatures(e, t) {
			return zc(this.morxProcessor.getSupportedFeatures());
		}
		stringsForGlyph(e) {
			let t = this.morxProcessor.generateInputs(e), n = /* @__PURE__ */ new Set();
			for (let e of t) this._addStrings(e, 0, n, "");
			return n;
		}
		_addStrings(e, t, n, r) {
			let i = this.font._cmapProcessor.codePointsForGlyph(e[t]);
			for (let a of i) {
				let i = r + String.fromCodePoint(a);
				t < e.length - 1 ? this._addStrings(e, t + 1, n, i) : n.add(i);
			}
		}
		constructor(e) {
			this.font = e, this.morxProcessor = new Vm(e), this.fallbackPosition = !1;
		}
	}, Um = class {
		_addFeatures(e, t) {
			let n = this.stages.length - 1, r = this.stages[n];
			for (let i of e) this.allFeatures[i] ?? (r.push(i), this.allFeatures[i] = n, t && (this.globalFeatures[i] = !0));
		}
		add(e, t = !0) {
			if (this.stages.length === 0 && this.stages.push([]), typeof e == "string" && (e = [e]), Array.isArray(e)) this._addFeatures(e, t);
			else if (typeof e == "object") this._addFeatures(e.global || [], !0), this._addFeatures(e.local || [], !1);
			else throw Error("Unsupported argument to ShapingPlan#add");
		}
		addStage(e, t) {
			typeof e == "function" ? this.stages.push(e, []) : (this.stages.push([]), this.add(e, t));
		}
		setFeatureOverrides(e) {
			if (Array.isArray(e)) this.add(e);
			else if (typeof e == "object") {
				for (let t in e) if (e[t]) this.add(t);
				else if (this.allFeatures[t] != null) {
					let e = this.stages[this.allFeatures[t]];
					e.splice(e.indexOf(t), 1), delete this.allFeatures[t], delete this.globalFeatures[t];
				}
			}
		}
		assignGlobalFeatures(e) {
			for (let t of e) for (let e in this.globalFeatures) t.features[e] = !0;
		}
		process(e, t, n) {
			for (let r of this.stages) typeof r == "function" ? n || r(this.font, t, this) : r.length > 0 && e.applyFeatures(r, t, n);
		}
		constructor(e, t, n) {
			this.font = e, this.script = t, this.direction = n, this.stages = [], this.globalFeatures = {}, this.allFeatures = {};
		}
	}, Wm = ["rvrn"], Gm = [
		"ccmp",
		"locl",
		"rlig",
		"mark",
		"mkmk"
	], Km = [
		"frac",
		"numr",
		"dnom"
	], qm = [
		"calt",
		"clig",
		"liga",
		"rclt",
		"curs",
		"kern"
	], Jm = {
		ltr: ["ltra", "ltrm"],
		rtl: ["rtla", "rtlm"]
	}, Ym = class {
		static plan(e, t, n) {
			this.planPreprocessing(e), this.planFeatures(e), this.planPostprocessing(e, n), e.assignGlobalFeatures(t), this.assignFeatures(e, t);
		}
		static planPreprocessing(e) {
			e.add({
				global: [...Wm, ...Jm[e.direction]],
				local: Km
			});
		}
		static planFeatures(e) {}
		static planPostprocessing(e, t) {
			e.add([...Gm, ...qm]), e.setFeatureOverrides(t);
		}
		static assignFeatures(e, t) {
			for (let e = 0; e < t.length; e++) {
				let n = t[e];
				if (n.codePoints[0] === 8260) {
					let r = e, i = e + 1;
					for (; r > 0 && zs(t[r - 1].codePoints[0]);) t[r - 1].features.numr = !0, t[r - 1].features.frac = !0, r--;
					for (; i < t.length && zs(t[i].codePoints[0]);) t[i].features.dnom = !0, t[i].features.frac = !0, i++;
					n.features.frac = !0, e = i - 1;
				}
			}
		}
	}, Os(Ym, "zeroMarkWidths", "AFTER_GPOS"), Xm = new xl.default(Mc("APABAAAAAAAAOAAAAf0BAv7tmi1MxDAUx7vtvjhAgcDgkEgEAnmXEBIMCYaEcygEiqBQ4FAkCE4ikUgMiiBJSAgSiUQSDMn9L9eSl6bddddug9t7yS/trevre+3r27pcNxZiG+yCfdCVv/9LeQxOwRm4AJegD27ALbgD9+ABPJF+z+BN/h7yDj5k/VOWX6SdmU5+wLWknggxDxaS8u0qiiX4uiz9XamQ3wzDMAzDMAzDMAzDVI/h959V/v7BMAzDMAzDMLlyNTNiMSdewVxbiA44B4/guz1qW58VYlMI0WsJ0W+N6kXw0spvPtdwhtkwnGM6uLaV4Xyzg3v3PM9DPfQ/sOg4xPWjipy31P8LTqbU304c/cLCUmWJLNB2Uz2U1KTeRKNmKHVMfbJC+/0loTZRH/W5cvEvBJPMbREkWt3FD1NcqXZBSpuE2Ad0PBehPtNrPtIEdYP+hiRt/V1jIiE69X4NT/uVZI3PUHE9bm5M7ePGdZWy951v7Nn6j8v1WWKP3mt6ttnsigx6VN7Vc0VomSSGqW2mGNP1muZPl7LfjNUaKNFtDGVf2fvE9O7VlBS5j333c5p/eeoOqcs1R/hIqDWLJ7TTlksirVT1SI7l8k4Yp+g3jafGcrU1RM6l9th80XOpnlN97bDNY4i4s61B0Si/ipa0uHMl6zqEjlFfCZm/TM8KmzQDjmuTAQ==")), Zm = [
		"isol",
		"fina",
		"fin2",
		"fin3",
		"medi",
		"med2",
		"init"
	], Qm = {
		Non_Joining: 0,
		Left_Joining: 1,
		Right_Joining: 2,
		Dual_Joining: 3,
		Join_Causing: 3,
		ALAPH: 4,
		"DALATH RISH": 5,
		Transparent: 6
	}, $m = "isol", eh = "fina", th = "fin2", nh = "fin3", rh = "medi", ih = "med2", ah = "init", J = null, oh = [
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				$m,
				1
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				$m,
				1
			],
			[
				J,
				$m,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				$m,
				1
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				th,
				5
			],
			[
				J,
				$m,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				ah,
				eh,
				1
			],
			[
				ah,
				eh,
				3
			],
			[
				ah,
				eh,
				4
			],
			[
				ah,
				eh,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				rh,
				eh,
				1
			],
			[
				rh,
				eh,
				3
			],
			[
				rh,
				eh,
				4
			],
			[
				rh,
				eh,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				ih,
				$m,
				1
			],
			[
				ih,
				$m,
				2
			],
			[
				ih,
				th,
				5
			],
			[
				ih,
				$m,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				$m,
				$m,
				1
			],
			[
				$m,
				$m,
				2
			],
			[
				$m,
				th,
				5
			],
			[
				$m,
				$m,
				6
			]
		],
		[
			[
				J,
				J,
				0
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				$m,
				1
			],
			[
				J,
				$m,
				2
			],
			[
				J,
				nh,
				5
			],
			[
				J,
				$m,
				6
			]
		]
	], sh = class extends Ym {
		static planFeatures(e) {
			e.add(["ccmp", "locl"]);
			for (let t = 0; t < Zm.length; t++) {
				let n = Zm[t];
				e.addStage(n, !1);
			}
			e.addStage("mset");
		}
		static assignFeatures(e, t) {
			super.assignFeatures(e, t);
			let n = -1, r = 0, i = [];
			for (let e = 0; e < t.length; e++) {
				let o, s;
				var a = t[e];
				let c = Hc(a.codePoints[0]);
				c === Qm.Transparent ? i[e] = J : ([s, o, r] = oh[r][c], s !== J && n !== -1 && (i[n] = s), i[e] = o, n = e);
			}
			for (let e = 0; e < t.length; e++) {
				let n;
				var a = t[e];
				(n = i[e]) && (a.features[n] = !0);
			}
		}
	}, ch = class {
		reset(e = {}, t = 0) {
			this.options = e, this.flags = e.flags || {}, this.markAttachmentType = e.markAttachmentType || 0, this.index = t;
		}
		get cur() {
			return this.glyphs[this.index] || null;
		}
		shouldIgnore(e) {
			return this.flags.ignoreMarks && e.isMark || this.flags.ignoreBaseGlyphs && e.isBase || this.flags.ignoreLigatures && e.isLigature || this.markAttachmentType && e.isMark && e.markAttachmentType !== this.markAttachmentType;
		}
		move(e) {
			for (this.index += e; 0 <= this.index && this.index < this.glyphs.length && this.shouldIgnore(this.glyphs[this.index]);) this.index += e;
			return 0 > this.index || this.index >= this.glyphs.length ? null : this.glyphs[this.index];
		}
		next() {
			return this.move(1);
		}
		prev() {
			return this.move(-1);
		}
		peek(e = 1) {
			let t = this.index, n = this.increment(e);
			return this.index = t, n;
		}
		peekIndex(e = 1) {
			let t = this.index;
			this.increment(e);
			let n = this.index;
			return this.index = t, n;
		}
		increment(e = 1) {
			let t = e < 0 ? -1 : 1;
			for (e = Math.abs(e); e--;) this.move(t);
			return this.glyphs[this.index];
		}
		constructor(e, t) {
			this.glyphs = e, this.reset(t);
		}
	}, lh = [
		"DFLT",
		"dflt",
		"latn"
	], uh = class {
		findScript(e) {
			if (this.table.scriptList == null) return null;
			Array.isArray(e) || (e = [e]);
			for (let t of e) for (let e of this.table.scriptList) if (e.tag === t) return e;
			return null;
		}
		selectScript(e, t, n) {
			let r = !1, i;
			if (!this.script || e !== this.scriptTag) {
				if (i = this.findScript(e), i ||= this.findScript(lh), !i) return this.scriptTag;
				this.scriptTag = i.tag, this.script = i.script, this.language = null, this.languageTag = null, r = !0;
			}
			if (n && n === this.direction || (this.direction = n || Ic(e)), t && t.length < 4 && (t += " ".repeat(4 - t.length)), !t || t !== this.languageTag) {
				this.language = null;
				for (let e of this.script.langSysRecords) if (e.tag === t) {
					this.language = e.langSys, this.languageTag = e.tag;
					break;
				}
				this.language || (this.language = this.script.defaultLangSys, this.languageTag = null), r = !0;
			}
			if (r && (this.features = {}, this.language)) for (let e of this.language.featureIndexes) {
				let t = this.table.featureList[e], n = this.substituteFeatureForVariations(e);
				this.features[t.tag] = n || t.feature;
			}
			return this.scriptTag;
		}
		lookupsForFeatures(e = [], t) {
			let n = [];
			for (let r of e) {
				let e = this.features[r];
				if (e) for (let i of e.lookupListIndexes) t && t.indexOf(i) !== -1 || n.push({
					feature: r,
					index: i,
					lookup: this.table.lookupList.get(i)
				});
			}
			return n.sort((e, t) => e.index - t.index), n;
		}
		substituteFeatureForVariations(e) {
			if (this.variationsIndex === -1) return null;
			let t = this.table.featureVariations.featureVariationRecords[this.variationsIndex].featureTableSubstitution.substitutions;
			for (let n of t) if (n.featureIndex === e) return n.alternateFeatureTable;
			return null;
		}
		findVariationsIndex(e) {
			let t = this.table.featureVariations;
			if (!t) return -1;
			let n = t.featureVariationRecords;
			for (let t = 0; t < n.length; t++) {
				let r = n[t].conditionSet.conditionTable;
				if (this.variationConditionsMatch(r, e)) return t;
			}
			return -1;
		}
		variationConditionsMatch(e, t) {
			return e.every((e) => {
				let n = e.axisIndex < t.length ? t[e.axisIndex] : 0;
				return e.filterRangeMinValue <= n && n <= e.filterRangeMaxValue;
			});
		}
		applyFeatures(e, t, n) {
			let r = this.lookupsForFeatures(e);
			this.applyLookups(r, t, n);
		}
		applyLookups(e, t, n) {
			this.glyphs = t, this.positions = n, this.glyphIterator = new ch(t);
			for (let { feature: n, lookup: r } of e) for (this.currentFeature = n, this.glyphIterator.reset(r.flags); this.glyphIterator.index < t.length;) if (!(n in this.glyphIterator.cur.features)) this.glyphIterator.next();
			else {
				for (let e of r.subTables) if (this.applyLookup(r.lookupType, e)) break;
				this.glyphIterator.next();
			}
		}
		applyLookup(e, t) {
			throw Error("applyLookup must be implemented by subclasses");
		}
		applyLookupList(e) {
			let t = this.glyphIterator.options, n = this.glyphIterator.index;
			for (let r of e) {
				this.glyphIterator.reset(t, n), this.glyphIterator.increment(r.sequenceIndex);
				let e = this.table.lookupList.get(r.lookupListIndex);
				this.glyphIterator.reset(e.flags, this.glyphIterator.index);
				for (let t of e.subTables) if (this.applyLookup(e.lookupType, t)) break;
			}
			return this.glyphIterator.reset(t, n), !0;
		}
		coverageIndex(e, t) {
			switch (t ??= this.glyphIterator.cur.id, e.version) {
				case 1: return e.glyphs.indexOf(t);
				case 2: for (let n of e.rangeRecords) if (n.start <= t && t <= n.end) return n.startCoverageIndex + t - n.start;
			}
			return -1;
		}
		match(e, t, n, r) {
			let i = this.glyphIterator.index, a = this.glyphIterator.increment(e), o = 0;
			for (; o < t.length && a && n(t[o], a);) r && r.push(this.glyphIterator.index), o++, a = this.glyphIterator.next();
			return this.glyphIterator.index = i, o < t.length ? !1 : r || !0;
		}
		sequenceMatches(e, t) {
			return this.match(e, t, (e, t) => e === t.id);
		}
		sequenceMatchIndices(e, t) {
			return this.match(e, t, (e, t) => this.currentFeature in t.features && e === t.id, []);
		}
		coverageSequenceMatches(e, t) {
			return this.match(e, t, (e, t) => this.coverageIndex(e, t.id) >= 0);
		}
		getClassID(e, t) {
			switch (t.version) {
				case 1:
					let n = e - t.startGlyph;
					if (n >= 0 && n < t.classValueArray.length) return t.classValueArray[n];
					break;
				case 2: for (let n of t.classRangeRecord) if (n.start <= e && e <= n.end) return n.class;
			}
			return 0;
		}
		classSequenceMatches(e, t, n) {
			return this.match(e, t, (e, t) => e === this.getClassID(t.id, n));
		}
		applyContext(e) {
			let t, n;
			switch (e.version) {
				case 1:
					if (t = this.coverageIndex(e.coverage), t === -1) return !1;
					n = e.ruleSets[t];
					for (let e of n) if (this.sequenceMatches(1, e.input)) return this.applyLookupList(e.lookupRecords);
					break;
				case 2:
					if (this.coverageIndex(e.coverage) === -1 || (t = this.getClassID(this.glyphIterator.cur.id, e.classDef), t === -1)) return !1;
					n = e.classSet[t];
					for (let t of n) if (this.classSequenceMatches(1, t.classes, e.classDef)) return this.applyLookupList(t.lookupRecords);
					break;
				case 3: if (this.coverageSequenceMatches(0, e.coverages)) return this.applyLookupList(e.lookupRecords);
			}
			return !1;
		}
		applyChainingContext(e) {
			let t;
			switch (e.version) {
				case 1:
					if (t = this.coverageIndex(e.coverage), t === -1) return !1;
					let n = e.chainRuleSets[t];
					for (let e of n) if (this.sequenceMatches(-e.backtrack.length, e.backtrack) && this.sequenceMatches(1, e.input) && this.sequenceMatches(1 + e.input.length, e.lookahead)) return this.applyLookupList(e.lookupRecords);
					break;
				case 2:
					if (this.coverageIndex(e.coverage) === -1) return !1;
					t = this.getClassID(this.glyphIterator.cur.id, e.inputClassDef);
					let r = e.chainClassSet[t];
					if (!r) return !1;
					for (let t of r) if (this.classSequenceMatches(-t.backtrack.length, t.backtrack, e.backtrackClassDef) && this.classSequenceMatches(1, t.input, e.inputClassDef) && this.classSequenceMatches(1 + t.input.length, t.lookahead, e.lookaheadClassDef)) return this.applyLookupList(t.lookupRecords);
					break;
				case 3: if (this.coverageSequenceMatches(-e.backtrackGlyphCount, e.backtrackCoverage) && this.coverageSequenceMatches(0, e.inputCoverage) && this.coverageSequenceMatches(e.inputGlyphCount, e.lookaheadCoverage)) return this.applyLookupList(e.lookupRecords);
			}
			return !1;
		}
		constructor(e, t) {
			this.font = e, this.table = t, this.script = null, this.scriptTag = null, this.language = null, this.languageTag = null, this.features = {}, this.lookups = {}, this.variationsIndex = e._variationProcessor ? this.findVariationsIndex(e._variationProcessor.normalizedCoords) : -1, this.selectScript(), this.glyphs = [], this.positions = [], this.ligatureID = 1, this.currentFeature = null;
		}
	}, dh = class e {
		get id() {
			return this._id;
		}
		set id(e) {
			this._id = e, this.substituted = !0;
			let t = this._font.GDEF;
			if (t && t.glyphClassDef) {
				let n = uh.prototype.getClassID(e, t.glyphClassDef);
				this.isBase = n === 1, this.isLigature = n === 2, this.isMark = n === 3, this.markAttachmentType = t.markAttachClassDef ? uh.prototype.getClassID(e, t.markAttachClassDef) : 0;
			} else this.isMark = this.codePoints.length > 0 && this.codePoints.every(Bs), this.isBase = !this.isMark, this.isLigature = this.codePoints.length > 1, this.markAttachmentType = 0;
		}
		copy() {
			return new e(this._font, this.id, this.codePoints, this.features);
		}
		constructor(e, t, n = [], r) {
			if (this._font = e, this.codePoints = n, this.id = t, this.features = {}, Array.isArray(r)) for (let e = 0; e < r.length; e++) {
				let t = r[e];
				this.features[t] = !0;
			}
			else typeof r == "object" && Object.assign(this.features, r);
			this.ligatureID = null, this.ligatureComponent = null, this.isLigated = !1, this.cursiveAttachment = null, this.markAttachment = null, this.shaperInfo = null, this.substituted = !1, this.isMultiplied = !1;
		}
	}, fh = class extends Ym {
		static planFeatures(e) {
			e.add([
				"ljmo",
				"vjmo",
				"tjmo"
			], !1);
		}
		static assignFeatures(e, t) {
			let n = 0, r = 0;
			for (; r < t.length;) {
				let i, a = t[r].codePoints[0], o = Uc(a);
				switch ([i, n] = Kh[n][o], i) {
					case Hh:
						e.font.hasGlyphForCodePoint(a) || (r = Gc(t, r, e.font));
						break;
					case Uh:
						r = Kc(t, r, e.font);
						break;
					case Wh:
						Jc(t, r, e.font);
						break;
					case Gh: r = Yc(t, r, e.font);
				}
				r++;
			}
		}
	}, Os(fh, "zeroMarkWidths", "NONE"), ph = 44032, mh = 55204, hh = 11173, gh = 4352, _h = 4449, vh = 4519, yh = 21, bh = 28, xh = 4370, Sh = 4469, Ch = 4546, wh = 9676, Th = (e) => 4352 <= e && e <= 4447 || 43360 <= e && e <= 43388, Eh = (e) => 4448 <= e && e <= 4519 || 55216 <= e && e <= 55238, Dh = (e) => 4520 <= e && e <= 4607 || 55243 <= e && e <= 55291, Oh = (e) => 12334 <= e && e <= 12335, kh = (e) => ph <= e && e <= mh, Ah = (e) => e - ph < hh && (e - ph) % bh === 0, jh = (e) => gh <= e && e <= xh, Mh = (e) => _h <= e && e <= Sh, Nh = (e) => 1 <= e && e <= Ch, Ph = 0, Fh = 1, Ih = 2, Lh = 3, Rh = 4, zh = 5, Bh = 6, Vh = 0, Hh = 1, Uh = 2, Wh = 4, Gh = 5, Kh = [
		[
			[Vh, 0],
			[Vh, 1],
			[Vh, 0],
			[Vh, 0],
			[Hh, 2],
			[Hh, 3],
			[Gh, 0]
		],
		[
			[Vh, 0],
			[Vh, 1],
			[Uh, 2],
			[Vh, 0],
			[Hh, 2],
			[Hh, 3],
			[Gh, 0]
		],
		[
			[Vh, 0],
			[Vh, 1],
			[Vh, 0],
			[Uh, 3],
			[Hh, 2],
			[Hh, 3],
			[Wh, 0]
		],
		[
			[Vh, 0],
			[Vh, 1],
			[Vh, 0],
			[Vh, 0],
			[Hh, 2],
			[Hh, 3],
			[Wh, 0]
		]
	], qh = {}, qh = JSON.parse("{\"stateTable\":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,3,4,5,6,7,8,9,0,10,11,11,12,13,14,15,16,17],[0,0,0,18,19,20,21,22,23,0,24,0,0,25,26,0,0,27,0],[0,0,0,28,29,30,31,32,33,0,34,0,0,35,36,0,0,37,0],[0,0,0,38,5,7,7,8,9,0,10,0,0,0,13,0,0,16,0],[0,39,0,0,0,40,41,0,9,0,10,0,0,0,42,0,39,0,0],[0,0,0,0,43,44,44,8,9,0,0,0,0,12,43,0,0,0,0],[0,0,0,0,43,44,44,8,9,0,0,0,0,0,43,0,0,0,0],[0,0,0,45,46,47,48,49,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,50,0,0,51,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,52,0,0,0,0,0,0,0,0],[0,0,0,53,54,55,56,57,58,0,59,0,0,60,61,0,0,62,0],[0,0,0,4,5,7,7,8,9,0,10,0,0,0,13,0,0,16,0],[0,63,64,0,0,40,41,0,9,0,10,0,0,0,42,0,63,0,0],[0,2,3,4,5,6,7,8,9,0,10,11,11,12,13,0,2,16,0],[0,0,0,18,65,20,21,22,23,0,24,0,0,25,26,0,0,27,0],[0,0,0,0,66,67,67,8,9,0,10,0,0,0,68,0,0,0,0],[0,0,0,69,0,70,70,0,71,0,72,0,0,0,0,0,0,0,0],[0,0,0,73,19,74,74,22,23,0,24,0,0,0,26,0,0,27,0],[0,75,0,0,0,76,77,0,23,0,24,0,0,0,78,0,75,0,0],[0,0,0,0,79,80,80,22,23,0,0,0,0,25,79,0,0,0,0],[0,0,0,18,19,20,74,22,23,0,24,0,0,25,26,0,0,27,0],[0,0,0,81,82,83,84,85,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,86,0,0,87,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,88,0,0,0,0,0,0,0,0],[0,0,0,18,19,74,74,22,23,0,24,0,0,0,26,0,0,27,0],[0,89,90,0,0,76,77,0,23,0,24,0,0,0,78,0,89,0,0],[0,0,0,0,91,92,92,22,23,0,24,0,0,0,93,0,0,0,0],[0,0,0,94,29,95,31,32,33,0,34,0,0,0,36,0,0,37,0],[0,96,0,0,0,97,98,0,33,0,34,0,0,0,99,0,96,0,0],[0,0,0,0,100,101,101,32,33,0,0,0,0,35,100,0,0,0,0],[0,0,0,0,100,101,101,32,33,0,0,0,0,0,100,0,0,0,0],[0,0,0,102,103,104,105,106,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,107,0,0,108,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,109,0,0,0,0,0,0,0,0],[0,0,0,28,29,95,31,32,33,0,34,0,0,0,36,0,0,37,0],[0,110,111,0,0,97,98,0,33,0,34,0,0,0,99,0,110,0,0],[0,0,0,0,112,113,113,32,33,0,34,0,0,0,114,0,0,0,0],[0,0,0,0,5,7,7,8,9,0,10,0,0,0,13,0,0,16,0],[0,0,0,115,116,117,118,8,9,0,10,0,0,119,120,0,0,16,0],[0,0,0,0,0,121,121,0,9,0,10,0,0,0,42,0,0,0,0],[0,39,0,122,0,123,123,8,9,0,10,0,0,0,42,0,39,0,0],[0,124,64,0,0,0,0,0,0,0,0,0,0,0,0,0,124,0,0],[0,39,0,0,0,121,125,0,9,0,10,0,0,0,42,0,39,0,0],[0,0,0,0,0,126,126,8,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,46,47,48,49,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,47,47,49,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,127,127,49,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,128,127,127,49,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,129,130,131,132,133,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,50,0,0,0,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,134,0,0,0,0,0,0,0,0],[0,0,0,135,54,56,56,57,58,0,59,0,0,0,61,0,0,62,0],[0,136,0,0,0,137,138,0,58,0,59,0,0,0,139,0,136,0,0],[0,0,0,0,140,141,141,57,58,0,0,0,0,60,140,0,0,0,0],[0,0,0,0,140,141,141,57,58,0,0,0,0,0,140,0,0,0,0],[0,0,0,142,143,144,145,146,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,147,0,0,148,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,149,0,0,0,0,0,0,0,0],[0,0,0,53,54,56,56,57,58,0,59,0,0,0,61,0,0,62,0],[0,150,151,0,0,137,138,0,58,0,59,0,0,0,139,0,150,0,0],[0,0,0,0,152,153,153,57,58,0,59,0,0,0,154,0,0,0,0],[0,0,0,155,116,156,157,8,9,0,10,0,0,158,120,0,0,16,0],[0,0,0,0,0,121,121,0,9,0,10,0,0,0,0,0,0,0,0],[0,75,3,4,5,159,160,8,161,0,162,0,11,12,163,0,75,16,0],[0,0,0,0,0,40,164,0,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,165,44,44,8,9,0,0,0,0,0,165,0,0,0,0],[0,124,64,0,0,40,164,0,9,0,10,0,0,0,42,0,124,0,0],[0,0,0,0,0,70,70,0,71,0,72,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,71,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,166,0,0,167,0,72,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,168,0,0,0,0,0,0,0,0],[0,0,0,0,19,74,74,22,23,0,24,0,0,0,26,0,0,27,0],[0,0,0,0,79,80,80,22,23,0,0,0,0,0,79,0,0,0,0],[0,0,0,169,170,171,172,22,23,0,24,0,0,173,174,0,0,27,0],[0,0,0,0,0,175,175,0,23,0,24,0,0,0,78,0,0,0,0],[0,75,0,176,0,177,177,22,23,0,24,0,0,0,78,0,75,0,0],[0,178,90,0,0,0,0,0,0,0,0,0,0,0,0,0,178,0,0],[0,75,0,0,0,175,179,0,23,0,24,0,0,0,78,0,75,0,0],[0,0,0,0,0,180,180,22,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,82,83,84,85,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,83,83,85,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,181,181,85,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,182,181,181,85,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,183,184,185,186,187,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,86,0,0,0,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,188,0,0,0,0,0,0,0,0],[0,0,0,189,170,190,191,22,23,0,24,0,0,192,174,0,0,27,0],[0,0,0,0,0,175,175,0,23,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,76,193,0,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,194,80,80,22,23,0,0,0,0,0,194,0,0,0,0],[0,178,90,0,0,76,193,0,23,0,24,0,0,0,78,0,178,0,0],[0,0,0,0,29,95,31,32,33,0,34,0,0,0,36,0,0,37,0],[0,0,0,0,100,101,101,32,33,0,0,0,0,0,100,0,0,0,0],[0,0,0,195,196,197,198,32,33,0,34,0,0,199,200,0,0,37,0],[0,0,0,0,0,201,201,0,33,0,34,0,0,0,99,0,0,0,0],[0,96,0,202,0,203,203,32,33,0,34,0,0,0,99,0,96,0,0],[0,204,111,0,0,0,0,0,0,0,0,0,0,0,0,0,204,0,0],[0,96,0,0,0,201,205,0,33,0,34,0,0,0,99,0,96,0,0],[0,0,0,0,0,206,206,32,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,103,104,105,106,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,104,104,106,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,207,207,106,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,208,207,207,106,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,209,210,211,212,213,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,107,0,0,0,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,214,0,0,0,0,0,0,0,0],[0,0,0,215,196,216,217,32,33,0,34,0,0,218,200,0,0,37,0],[0,0,0,0,0,201,201,0,33,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,97,219,0,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,220,101,101,32,33,0,0,0,0,0,220,0,0,0,0],[0,204,111,0,0,97,219,0,33,0,34,0,0,0,99,0,204,0,0],[0,0,0,221,116,222,222,8,9,0,10,0,0,0,120,0,0,16,0],[0,223,0,0,0,40,224,0,9,0,10,0,0,0,42,0,223,0,0],[0,0,0,0,225,44,44,8,9,0,0,0,0,119,225,0,0,0,0],[0,0,0,115,116,117,222,8,9,0,10,0,0,119,120,0,0,16,0],[0,0,0,115,116,222,222,8,9,0,10,0,0,0,120,0,0,16,0],[0,226,64,0,0,40,224,0,9,0,10,0,0,0,42,0,226,0,0],[0,0,0,0,0,0,0,0,9,0,0,0,0,0,0,0,0,0,0],[0,39,0,0,0,121,121,0,9,0,10,0,0,0,42,0,39,0,0],[0,0,0,0,0,44,44,8,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,227,0,228,229,0,9,0,10,0,0,230,0,0,0,0,0],[0,39,0,122,0,121,121,0,9,0,10,0,0,0,42,0,39,0,0],[0,0,0,0,0,0,0,8,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,231,231,49,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,232,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,130,131,132,133,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,131,131,133,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,233,233,133,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,234,233,233,133,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,235,236,237,238,239,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,54,56,56,57,58,0,59,0,0,0,61,0,0,62,0],[0,0,0,240,241,242,243,57,58,0,59,0,0,244,245,0,0,62,0],[0,0,0,0,0,246,246,0,58,0,59,0,0,0,139,0,0,0,0],[0,136,0,247,0,248,248,57,58,0,59,0,0,0,139,0,136,0,0],[0,249,151,0,0,0,0,0,0,0,0,0,0,0,0,0,249,0,0],[0,136,0,0,0,246,250,0,58,0,59,0,0,0,139,0,136,0,0],[0,0,0,0,0,251,251,57,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,143,144,145,146,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,144,144,146,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,252,252,146,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,253,252,252,146,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,254,255,256,257,258,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,147,0,0,0,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,259,0,0,0,0,0,0,0,0],[0,0,0,260,241,261,262,57,58,0,59,0,0,263,245,0,0,62,0],[0,0,0,0,0,246,246,0,58,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,137,264,0,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,265,141,141,57,58,0,0,0,0,0,265,0,0,0,0],[0,249,151,0,0,137,264,0,58,0,59,0,0,0,139,0,249,0,0],[0,0,0,221,116,222,222,8,9,0,10,0,0,0,120,0,0,16,0],[0,0,0,0,225,44,44,8,9,0,0,0,0,158,225,0,0,0,0],[0,0,0,155,116,156,222,8,9,0,10,0,0,158,120,0,0,16,0],[0,0,0,155,116,222,222,8,9,0,10,0,0,0,120,0,0,16,0],[0,0,0,0,43,266,266,8,161,0,24,0,0,12,267,0,0,0,0],[0,75,0,176,43,268,268,269,161,0,24,0,0,0,267,0,75,0,0],[0,0,0,0,0,270,0,0,271,0,162,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,272,0,0,0,0,0,0,0,0],[0,273,274,0,0,40,41,0,9,0,10,0,0,0,42,0,273,0,0],[0,0,0,40,0,123,123,8,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,121,275,0,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,72,0,0,0,0,0,0,0,0],[0,0,0,0,0,166,0,0,0,0,72,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,276,0,0,0,0,0,0,0,0],[0,0,0,277,170,278,278,22,23,0,24,0,0,0,174,0,0,27,0],[0,279,0,0,0,76,280,0,23,0,24,0,0,0,78,0,279,0,0],[0,0,0,0,281,80,80,22,23,0,0,0,0,173,281,0,0,0,0],[0,0,0,169,170,171,278,22,23,0,24,0,0,173,174,0,0,27,0],[0,0,0,169,170,278,278,22,23,0,24,0,0,0,174,0,0,27,0],[0,282,90,0,0,76,280,0,23,0,24,0,0,0,78,0,282,0,0],[0,0,0,0,0,0,0,0,23,0,0,0,0,0,0,0,0,0,0],[0,75,0,0,0,175,175,0,23,0,24,0,0,0,78,0,75,0,0],[0,0,0,0,0,80,80,22,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,283,0,284,285,0,23,0,24,0,0,286,0,0,0,0,0],[0,75,0,176,0,175,175,0,23,0,24,0,0,0,78,0,75,0,0],[0,0,0,0,0,0,0,22,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,287,287,85,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,288,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,184,185,186,187,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,185,185,187,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,289,289,187,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,290,289,289,187,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,291,292,293,294,295,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,277,170,278,278,22,23,0,24,0,0,0,174,0,0,27,0],[0,0,0,0,281,80,80,22,23,0,0,0,0,192,281,0,0,0,0],[0,0,0,189,170,190,278,22,23,0,24,0,0,192,174,0,0,27,0],[0,0,0,189,170,278,278,22,23,0,24,0,0,0,174,0,0,27,0],[0,0,0,76,0,177,177,22,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,175,296,0,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,297,196,298,298,32,33,0,34,0,0,0,200,0,0,37,0],[0,299,0,0,0,97,300,0,33,0,34,0,0,0,99,0,299,0,0],[0,0,0,0,301,101,101,32,33,0,0,0,0,199,301,0,0,0,0],[0,0,0,195,196,197,298,32,33,0,34,0,0,199,200,0,0,37,0],[0,0,0,195,196,298,298,32,33,0,34,0,0,0,200,0,0,37,0],[0,302,111,0,0,97,300,0,33,0,34,0,0,0,99,0,302,0,0],[0,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0,0,0,0],[0,96,0,0,0,201,201,0,33,0,34,0,0,0,99,0,96,0,0],[0,0,0,0,0,101,101,32,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,303,0,304,305,0,33,0,34,0,0,306,0,0,0,0,0],[0,96,0,202,0,201,201,0,33,0,34,0,0,0,99,0,96,0,0],[0,0,0,0,0,0,0,32,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,307,307,106,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,308,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,210,211,212,213,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,211,211,213,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,309,309,213,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,310,309,309,213,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,311,312,313,314,315,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,297,196,298,298,32,33,0,34,0,0,0,200,0,0,37,0],[0,0,0,0,301,101,101,32,33,0,0,0,0,218,301,0,0,0,0],[0,0,0,215,196,216,298,32,33,0,34,0,0,218,200,0,0,37,0],[0,0,0,215,196,298,298,32,33,0,34,0,0,0,200,0,0,37,0],[0,0,0,97,0,203,203,32,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,201,316,0,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,116,222,222,8,9,0,10,0,0,0,120,0,0,16,0],[0,0,0,0,225,44,44,8,9,0,0,0,0,0,225,0,0,0,0],[0,0,0,317,318,319,320,8,9,0,10,0,0,321,322,0,0,16,0],[0,223,0,323,0,123,123,8,9,0,10,0,0,0,42,0,223,0,0],[0,223,0,0,0,121,324,0,9,0,10,0,0,0,42,0,223,0,0],[0,0,0,325,318,326,327,8,9,0,10,0,0,328,322,0,0,16,0],[0,0,0,64,0,121,121,0,9,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,9,0,0,0,0,230,0,0,0,0,0],[0,0,0,227,0,228,121,0,9,0,10,0,0,230,0,0,0,0,0],[0,0,0,227,0,121,121,0,9,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,49,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,0,0],[0,0,0,0,0,329,329,133,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,330,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,236,237,238,239,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,237,237,239,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,331,331,239,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,332,331,331,239,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,333,40,121,334,0,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,335,241,336,336,57,58,0,59,0,0,0,245,0,0,62,0],[0,337,0,0,0,137,338,0,58,0,59,0,0,0,139,0,337,0,0],[0,0,0,0,339,141,141,57,58,0,0,0,0,244,339,0,0,0,0],[0,0,0,240,241,242,336,57,58,0,59,0,0,244,245,0,0,62,0],[0,0,0,240,241,336,336,57,58,0,59,0,0,0,245,0,0,62,0],[0,340,151,0,0,137,338,0,58,0,59,0,0,0,139,0,340,0,0],[0,0,0,0,0,0,0,0,58,0,0,0,0,0,0,0,0,0,0],[0,136,0,0,0,246,246,0,58,0,59,0,0,0,139,0,136,0,0],[0,0,0,0,0,141,141,57,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,341,0,342,343,0,58,0,59,0,0,344,0,0,0,0,0],[0,136,0,247,0,246,246,0,58,0,59,0,0,0,139,0,136,0,0],[0,0,0,0,0,0,0,57,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,345,345,146,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,346,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,255,256,257,258,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,256,256,258,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,347,347,258,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,348,347,347,258,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,349,350,351,352,353,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,335,241,336,336,57,58,0,59,0,0,0,245,0,0,62,0],[0,0,0,0,339,141,141,57,58,0,0,0,0,263,339,0,0,0,0],[0,0,0,260,241,261,336,57,58,0,59,0,0,263,245,0,0,62,0],[0,0,0,260,241,336,336,57,58,0,59,0,0,0,245,0,0,62,0],[0,0,0,137,0,248,248,57,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,246,354,0,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,126,126,8,23,0,0,0,0,0,0,0,0,0,0],[0,355,90,0,0,121,125,0,9,0,10,0,0,0,42,0,355,0,0],[0,0,0,0,0,356,356,269,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,357,358,359,360,361,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,162,0,0,0,0,0,0,0,0],[0,0,0,0,0,270,0,0,0,0,162,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,363,0,0,0,0,0,0,0,0],[0,0,0,364,116,365,366,8,161,0,162,0,0,367,120,0,0,16,0],[0,0,0,0,0,368,368,0,161,0,162,0,0,0,0,0,0,0,0],[0,0,0,40,0,121,121,0,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,170,278,278,22,23,0,24,0,0,0,174,0,0,27,0],[0,0,0,0,281,80,80,22,23,0,0,0,0,0,281,0,0,0,0],[0,0,0,369,370,371,372,22,23,0,24,0,0,373,374,0,0,27,0],[0,279,0,375,0,177,177,22,23,0,24,0,0,0,78,0,279,0,0],[0,279,0,0,0,175,376,0,23,0,24,0,0,0,78,0,279,0,0],[0,0,0,377,370,378,379,22,23,0,24,0,0,380,374,0,0,27,0],[0,0,0,90,0,175,175,0,23,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,23,0,0,0,0,286,0,0,0,0,0],[0,0,0,283,0,284,175,0,23,0,24,0,0,286,0,0,0,0,0],[0,0,0,283,0,175,175,0,23,0,24,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,85,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,82,0,0],[0,0,0,0,0,381,381,187,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,382,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,292,293,294,295,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,293,293,295,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,0,383,383,295,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,384,383,383,295,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,385,76,175,386,0,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,76,0,175,175,0,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,196,298,298,32,33,0,34,0,0,0,200,0,0,37,0],[0,0,0,0,301,101,101,32,33,0,0,0,0,0,301,0,0,0,0],[0,0,0,387,388,389,390,32,33,0,34,0,0,391,392,0,0,37,0],[0,299,0,393,0,203,203,32,33,0,34,0,0,0,99,0,299,0,0],[0,299,0,0,0,201,394,0,33,0,34,0,0,0,99,0,299,0,0],[0,0,0,395,388,396,397,32,33,0,34,0,0,398,392,0,0,37,0],[0,0,0,111,0,201,201,0,33,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,33,0,0,0,0,306,0,0,0,0,0],[0,0,0,303,0,304,201,0,33,0,34,0,0,306,0,0,0,0,0],[0,0,0,303,0,201,201,0,33,0,34,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,106,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,103,0,0],[0,0,0,0,0,399,399,213,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,400,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,312,313,314,315,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,313,313,315,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,0,401,401,315,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,402,401,401,315,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,403,97,201,404,0,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,97,0,201,201,0,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,405,318,406,406,8,9,0,10,0,0,0,322,0,0,16,0],[0,407,0,0,0,40,408,0,9,0,10,0,0,0,42,0,407,0,0],[0,0,0,0,409,44,44,8,9,0,0,0,0,321,409,0,0,0,0],[0,0,0,317,318,319,406,8,9,0,10,0,0,321,322,0,0,16,0],[0,0,0,317,318,406,406,8,9,0,10,0,0,0,322,0,0,16,0],[0,410,64,0,0,40,408,0,9,0,10,0,0,0,42,0,410,0,0],[0,223,0,0,0,121,121,0,9,0,10,0,0,0,42,0,223,0,0],[0,223,0,323,0,121,121,0,9,0,10,0,0,0,42,0,223,0,0],[0,0,0,405,318,406,406,8,9,0,10,0,0,0,322,0,0,16,0],[0,0,0,0,409,44,44,8,9,0,0,0,0,328,409,0,0,0,0],[0,0,0,325,318,326,406,8,9,0,10,0,0,328,322,0,0,16,0],[0,0,0,325,318,406,406,8,9,0,10,0,0,0,322,0,0,16,0],[0,0,0,0,0,0,0,133,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,130,0,0],[0,0,0,0,0,411,411,239,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,412,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,40,121,334,0,9,0,10,0,0,0,42,0,0,0,0],[0,0,0,0,413,0,0,0,9,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,241,336,336,57,58,0,59,0,0,0,245,0,0,62,0],[0,0,0,0,339,141,141,57,58,0,0,0,0,0,339,0,0,0,0],[0,0,0,414,415,416,417,57,58,0,59,0,0,418,419,0,0,62,0],[0,337,0,420,0,248,248,57,58,0,59,0,0,0,139,0,337,0,0],[0,337,0,0,0,246,421,0,58,0,59,0,0,0,139,0,337,0,0],[0,0,0,422,415,423,424,57,58,0,59,0,0,425,419,0,0,62,0],[0,0,0,151,0,246,246,0,58,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,58,0,0,0,0,344,0,0,0,0,0],[0,0,0,341,0,342,246,0,58,0,59,0,0,344,0,0,0,0,0],[0,0,0,341,0,246,246,0,58,0,59,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,146,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,143,0,0],[0,0,0,0,0,426,426,258,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,427,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,350,351,352,353,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,351,351,353,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,0,428,428,353,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,429,428,428,353,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,430,137,246,431,0,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,137,0,246,246,0,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,432,116,433,434,8,161,0,162,0,0,435,120,0,0,16,0],[0,0,0,0,0,180,180,269,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,358,359,360,361,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,359,359,361,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,436,436,361,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,437,436,436,361,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,438,439,440,441,442,161,0,162,0,0,0,362,0,0,0,0],[0,443,274,0,0,0,0,0,0,0,0,0,0,0,0,0,443,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,444,116,445,445,8,161,0,162,0,0,0,120,0,0,16,0],[0,0,0,0,225,44,44,8,161,0,0,0,0,367,225,0,0,0,0],[0,0,0,364,116,365,445,8,161,0,162,0,0,367,120,0,0,16,0],[0,0,0,364,116,445,445,8,161,0,162,0,0,0,120,0,0,16,0],[0,0,0,0,0,0,0,0,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,446,370,447,447,22,23,0,24,0,0,0,374,0,0,27,0],[0,448,0,0,0,76,449,0,23,0,24,0,0,0,78,0,448,0,0],[0,0,0,0,450,80,80,22,23,0,0,0,0,373,450,0,0,0,0],[0,0,0,369,370,371,447,22,23,0,24,0,0,373,374,0,0,27,0],[0,0,0,369,370,447,447,22,23,0,24,0,0,0,374,0,0,27,0],[0,451,90,0,0,76,449,0,23,0,24,0,0,0,78,0,451,0,0],[0,279,0,0,0,175,175,0,23,0,24,0,0,0,78,0,279,0,0],[0,279,0,375,0,175,175,0,23,0,24,0,0,0,78,0,279,0,0],[0,0,0,446,370,447,447,22,23,0,24,0,0,0,374,0,0,27,0],[0,0,0,0,450,80,80,22,23,0,0,0,0,380,450,0,0,0,0],[0,0,0,377,370,378,447,22,23,0,24,0,0,380,374,0,0,27,0],[0,0,0,377,370,447,447,22,23,0,24,0,0,0,374,0,0,27,0],[0,0,0,0,0,0,0,187,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,184,0,0],[0,0,0,0,0,452,452,295,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,453,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,76,175,386,0,23,0,24,0,0,0,78,0,0,0,0],[0,0,0,0,454,0,0,0,23,0,0,0,0,0,0,0,0,0,0],[0,0,0,455,388,456,456,32,33,0,34,0,0,0,392,0,0,37,0],[0,457,0,0,0,97,458,0,33,0,34,0,0,0,99,0,457,0,0],[0,0,0,0,459,101,101,32,33,0,0,0,0,391,459,0,0,0,0],[0,0,0,387,388,389,456,32,33,0,34,0,0,391,392,0,0,37,0],[0,0,0,387,388,456,456,32,33,0,34,0,0,0,392,0,0,37,0],[0,460,111,0,0,97,458,0,33,0,34,0,0,0,99,0,460,0,0],[0,299,0,0,0,201,201,0,33,0,34,0,0,0,99,0,299,0,0],[0,299,0,393,0,201,201,0,33,0,34,0,0,0,99,0,299,0,0],[0,0,0,455,388,456,456,32,33,0,34,0,0,0,392,0,0,37,0],[0,0,0,0,459,101,101,32,33,0,0,0,0,398,459,0,0,0,0],[0,0,0,395,388,396,456,32,33,0,34,0,0,398,392,0,0,37,0],[0,0,0,395,388,456,456,32,33,0,34,0,0,0,392,0,0,37,0],[0,0,0,0,0,0,0,213,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,210,0,0],[0,0,0,0,0,461,461,315,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,462,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,97,201,404,0,33,0,34,0,0,0,99,0,0,0,0],[0,0,0,0,463,0,0,0,33,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,318,406,406,8,9,0,10,0,0,0,322,0,0,16,0],[0,0,0,0,409,44,44,8,9,0,0,0,0,0,409,0,0,0,0],[0,0,0,464,465,466,467,8,9,0,10,0,0,468,469,0,0,16,0],[0,407,0,470,0,123,123,8,9,0,10,0,0,0,42,0,407,0,0],[0,407,0,0,0,121,471,0,9,0,10,0,0,0,42,0,407,0,0],[0,0,0,472,465,473,474,8,9,0,10,0,0,475,469,0,0,16,0],[0,0,0,0,0,0,0,239,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,236,0,0],[0,0,0,0,0,0,476,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,477,415,478,478,57,58,0,59,0,0,0,419,0,0,62,0],[0,479,0,0,0,137,480,0,58,0,59,0,0,0,139,0,479,0,0],[0,0,0,0,481,141,141,57,58,0,0,0,0,418,481,0,0,0,0],[0,0,0,414,415,416,478,57,58,0,59,0,0,418,419,0,0,62,0],[0,0,0,414,415,478,478,57,58,0,59,0,0,0,419,0,0,62,0],[0,482,151,0,0,137,480,0,58,0,59,0,0,0,139,0,482,0,0],[0,337,0,0,0,246,246,0,58,0,59,0,0,0,139,0,337,0,0],[0,337,0,420,0,246,246,0,58,0,59,0,0,0,139,0,337,0,0],[0,0,0,477,415,478,478,57,58,0,59,0,0,0,419,0,0,62,0],[0,0,0,0,481,141,141,57,58,0,0,0,0,425,481,0,0,0,0],[0,0,0,422,415,423,478,57,58,0,59,0,0,425,419,0,0,62,0],[0,0,0,422,415,478,478,57,58,0,59,0,0,0,419,0,0,62,0],[0,0,0,0,0,0,0,258,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,255,0,0],[0,0,0,0,0,483,483,353,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,484,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,137,246,431,0,58,0,59,0,0,0,139,0,0,0,0],[0,0,0,0,485,0,0,0,58,0,0,0,0,0,0,0,0,0,0],[0,0,0,444,116,445,445,8,161,0,162,0,0,0,120,0,0,16,0],[0,0,0,0,225,44,44,8,161,0,0,0,0,435,225,0,0,0,0],[0,0,0,432,116,433,445,8,161,0,162,0,0,435,120,0,0,16,0],[0,0,0,432,116,445,445,8,161,0,162,0,0,0,120,0,0,16,0],[0,0,0,0,0,486,486,361,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,487,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,439,440,441,442,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,440,440,442,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,488,488,442,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,489,488,488,442,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,490,491,492,493,494,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,495,0,496,497,0,161,0,162,0,0,498,0,0,0,0,0],[0,0,0,0,116,445,445,8,161,0,162,0,0,0,120,0,0,16,0],[0,0,0,0,225,44,44,8,161,0,0,0,0,0,225,0,0,0,0],[0,0,0,0,370,447,447,22,23,0,24,0,0,0,374,0,0,27,0],[0,0,0,0,450,80,80,22,23,0,0,0,0,0,450,0,0,0,0],[0,0,0,499,500,501,502,22,23,0,24,0,0,503,504,0,0,27,0],[0,448,0,505,0,177,177,22,23,0,24,0,0,0,78,0,448,0,0],[0,448,0,0,0,175,506,0,23,0,24,0,0,0,78,0,448,0,0],[0,0,0,507,500,508,509,22,23,0,24,0,0,510,504,0,0,27,0],[0,0,0,0,0,0,0,295,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,292,0,0],[0,0,0,0,0,0,511,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,388,456,456,32,33,0,34,0,0,0,392,0,0,37,0],[0,0,0,0,459,101,101,32,33,0,0,0,0,0,459,0,0,0,0],[0,0,0,512,513,514,515,32,33,0,34,0,0,516,517,0,0,37,0],[0,457,0,518,0,203,203,32,33,0,34,0,0,0,99,0,457,0,0],[0,457,0,0,0,201,519,0,33,0,34,0,0,0,99,0,457,0,0],[0,0,0,520,513,521,522,32,33,0,34,0,0,523,517,0,0,37,0],[0,0,0,0,0,0,0,315,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,312,0,0],[0,0,0,0,0,0,524,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,525,465,526,526,8,9,0,10,0,0,0,469,0,0,16,0],[0,527,0,0,0,40,528,0,9,0,10,0,0,0,42,0,527,0,0],[0,0,0,0,529,44,44,8,9,0,0,0,0,468,529,0,0,0,0],[0,0,0,464,465,466,526,8,9,0,10,0,0,468,469,0,0,16,0],[0,0,0,464,465,526,526,8,9,0,10,0,0,0,469,0,0,16,0],[0,530,64,0,0,40,528,0,9,0,10,0,0,0,42,0,530,0,0],[0,407,0,0,0,121,121,0,9,0,10,0,0,0,42,0,407,0,0],[0,407,0,470,0,121,121,0,9,0,10,0,0,0,42,0,407,0,0],[0,0,0,525,465,526,526,8,9,0,10,0,0,0,469,0,0,16,0],[0,0,0,0,529,44,44,8,9,0,0,0,0,475,529,0,0,0,0],[0,0,0,472,465,473,526,8,9,0,10,0,0,475,469,0,0,16,0],[0,0,0,472,465,526,526,8,9,0,10,0,0,0,469,0,0,16,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,40,0,0],[0,0,0,0,415,478,478,57,58,0,59,0,0,0,419,0,0,62,0],[0,0,0,0,481,141,141,57,58,0,0,0,0,0,481,0,0,0,0],[0,0,0,531,532,533,534,57,58,0,59,0,0,535,536,0,0,62,0],[0,479,0,537,0,248,248,57,58,0,59,0,0,0,139,0,479,0,0],[0,479,0,0,0,246,538,0,58,0,59,0,0,0,139,0,479,0,0],[0,0,0,539,532,540,541,57,58,0,59,0,0,542,536,0,0,62,0],[0,0,0,0,0,0,0,353,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,350,0,0],[0,0,0,0,0,0,543,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,361,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,358,0,0],[0,0,0,0,0,544,544,442,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,545,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,491,492,493,494,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,492,492,494,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,546,546,494,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,547,546,546,494,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,548,549,368,550,0,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,274,0,368,368,0,161,0,162,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,161,0,0,0,0,498,0,0,0,0,0],[0,0,0,495,0,496,368,0,161,0,162,0,0,498,0,0,0,0,0],[0,0,0,495,0,368,368,0,161,0,162,0,0,0,0,0,0,0,0],[0,0,0,551,500,552,552,22,23,0,24,0,0,0,504,0,0,27,0],[0,553,0,0,0,76,554,0,23,0,24,0,0,0,78,0,553,0,0],[0,0,0,0,555,80,80,22,23,0,0,0,0,503,555,0,0,0,0],[0,0,0,499,500,501,552,22,23,0,24,0,0,503,504,0,0,27,0],[0,0,0,499,500,552,552,22,23,0,24,0,0,0,504,0,0,27,0],[0,556,90,0,0,76,554,0,23,0,24,0,0,0,78,0,556,0,0],[0,448,0,0,0,175,175,0,23,0,24,0,0,0,78,0,448,0,0],[0,448,0,505,0,175,175,0,23,0,24,0,0,0,78,0,448,0,0],[0,0,0,551,500,552,552,22,23,0,24,0,0,0,504,0,0,27,0],[0,0,0,0,555,80,80,22,23,0,0,0,0,510,555,0,0,0,0],[0,0,0,507,500,508,552,22,23,0,24,0,0,510,504,0,0,27,0],[0,0,0,507,500,552,552,22,23,0,24,0,0,0,504,0,0,27,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,76,0,0],[0,0,0,557,513,558,558,32,33,0,34,0,0,0,517,0,0,37,0],[0,559,0,0,0,97,560,0,33,0,34,0,0,0,99,0,559,0,0],[0,0,0,0,561,101,101,32,33,0,0,0,0,516,561,0,0,0,0],[0,0,0,512,513,514,558,32,33,0,34,0,0,516,517,0,0,37,0],[0,0,0,512,513,558,558,32,33,0,34,0,0,0,517,0,0,37,0],[0,562,111,0,0,97,560,0,33,0,34,0,0,0,99,0,562,0,0],[0,457,0,0,0,201,201,0,33,0,34,0,0,0,99,0,457,0,0],[0,457,0,518,0,201,201,0,33,0,34,0,0,0,99,0,457,0,0],[0,0,0,557,513,558,558,32,33,0,34,0,0,0,517,0,0,37,0],[0,0,0,0,561,101,101,32,33,0,0,0,0,523,561,0,0,0,0],[0,0,0,520,513,521,558,32,33,0,34,0,0,523,517,0,0,37,0],[0,0,0,520,513,558,558,32,33,0,34,0,0,0,517,0,0,37,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,97,0,0],[0,0,0,0,465,526,526,8,9,0,10,0,0,0,469,0,0,16,0],[0,0,0,0,529,44,44,8,9,0,0,0,0,0,529,0,0,0,0],[0,0,0,563,66,564,565,8,9,0,10,0,0,566,68,0,0,16,0],[0,527,0,567,0,123,123,8,9,0,10,0,0,0,42,0,527,0,0],[0,527,0,0,0,121,568,0,9,0,10,0,0,0,42,0,527,0,0],[0,0,0,569,66,570,571,8,9,0,10,0,0,572,68,0,0,16,0],[0,0,0,573,532,574,574,57,58,0,59,0,0,0,536,0,0,62,0],[0,575,0,0,0,137,576,0,58,0,59,0,0,0,139,0,575,0,0],[0,0,0,0,577,141,141,57,58,0,0,0,0,535,577,0,0,0,0],[0,0,0,531,532,533,574,57,58,0,59,0,0,535,536,0,0,62,0],[0,0,0,531,532,574,574,57,58,0,59,0,0,0,536,0,0,62,0],[0,578,151,0,0,137,576,0,58,0,59,0,0,0,139,0,578,0,0],[0,479,0,0,0,246,246,0,58,0,59,0,0,0,139,0,479,0,0],[0,479,0,537,0,246,246,0,58,0,59,0,0,0,139,0,479,0,0],[0,0,0,573,532,574,574,57,58,0,59,0,0,0,536,0,0,62,0],[0,0,0,0,577,141,141,57,58,0,0,0,0,542,577,0,0,0,0],[0,0,0,539,532,540,574,57,58,0,59,0,0,542,536,0,0,62,0],[0,0,0,539,532,574,574,57,58,0,59,0,0,0,536,0,0,62,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,137,0,0],[0,0,0,0,0,0,0,442,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,439,0,0],[0,0,0,0,0,579,579,494,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,580,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,549,368,550,0,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,0,368,368,0,161,0,162,0,0,0,362,0,0,0,0],[0,0,0,0,581,0,0,0,161,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,500,552,552,22,23,0,24,0,0,0,504,0,0,27,0],[0,0,0,0,555,80,80,22,23,0,0,0,0,0,555,0,0,0,0],[0,0,0,582,91,583,584,22,23,0,24,0,0,585,93,0,0,27,0],[0,553,0,586,0,177,177,22,23,0,24,0,0,0,78,0,553,0,0],[0,553,0,0,0,175,587,0,23,0,24,0,0,0,78,0,553,0,0],[0,0,0,588,91,589,590,22,23,0,24,0,0,591,93,0,0,27,0],[0,0,0,0,513,558,558,32,33,0,34,0,0,0,517,0,0,37,0],[0,0,0,0,561,101,101,32,33,0,0,0,0,0,561,0,0,0,0],[0,0,0,592,112,593,594,32,33,0,34,0,0,595,114,0,0,37,0],[0,559,0,596,0,203,203,32,33,0,34,0,0,0,99,0,559,0,0],[0,559,0,0,0,201,597,0,33,0,34,0,0,0,99,0,559,0,0],[0,0,0,598,112,599,600,32,33,0,34,0,0,601,114,0,0,37,0],[0,0,0,602,66,67,67,8,9,0,10,0,0,0,68,0,0,16,0],[0,0,0,0,165,44,44,8,9,0,0,0,0,566,165,0,0,0,0],[0,0,0,563,66,564,67,8,9,0,10,0,0,566,68,0,0,16,0],[0,0,0,563,66,67,67,8,9,0,10,0,0,0,68,0,0,16,0],[0,527,0,0,0,121,121,0,9,0,10,0,0,0,42,0,527,0,0],[0,527,0,567,0,121,121,0,9,0,10,0,0,0,42,0,527,0,0],[0,0,0,602,66,67,67,8,9,0,10,0,0,0,68,0,0,16,0],[0,0,0,0,165,44,44,8,9,0,0,0,0,572,165,0,0,0,0],[0,0,0,569,66,570,67,8,9,0,10,0,0,572,68,0,0,16,0],[0,0,0,569,66,67,67,8,9,0,10,0,0,0,68,0,0,16,0],[0,0,0,0,532,574,574,57,58,0,59,0,0,0,536,0,0,62,0],[0,0,0,0,577,141,141,57,58,0,0,0,0,0,577,0,0,0,0],[0,0,0,603,152,604,605,57,58,0,59,0,0,606,154,0,0,62,0],[0,575,0,607,0,248,248,57,58,0,59,0,0,0,139,0,575,0,0],[0,575,0,0,0,246,608,0,58,0,59,0,0,0,139,0,575,0,0],[0,0,0,609,152,610,611,57,58,0,59,0,0,612,154,0,0,62,0],[0,0,0,0,0,0,0,494,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,491,0,0],[0,0,0,0,0,0,613,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,614,91,92,92,22,23,0,24,0,0,0,93,0,0,27,0],[0,0,0,0,194,80,80,22,23,0,0,0,0,585,194,0,0,0,0],[0,0,0,582,91,583,92,22,23,0,24,0,0,585,93,0,0,27,0],[0,0,0,582,91,92,92,22,23,0,24,0,0,0,93,0,0,27,0],[0,553,0,0,0,175,175,0,23,0,24,0,0,0,78,0,553,0,0],[0,553,0,586,0,175,175,0,23,0,24,0,0,0,78,0,553,0,0],[0,0,0,614,91,92,92,22,23,0,24,0,0,0,93,0,0,27,0],[0,0,0,0,194,80,80,22,23,0,0,0,0,591,194,0,0,0,0],[0,0,0,588,91,589,92,22,23,0,24,0,0,591,93,0,0,27,0],[0,0,0,588,91,92,92,22,23,0,24,0,0,0,93,0,0,27,0],[0,0,0,615,112,113,113,32,33,0,34,0,0,0,114,0,0,37,0],[0,0,0,0,220,101,101,32,33,0,0,0,0,595,220,0,0,0,0],[0,0,0,592,112,593,113,32,33,0,34,0,0,595,114,0,0,37,0],[0,0,0,592,112,113,113,32,33,0,34,0,0,0,114,0,0,37,0],[0,559,0,0,0,201,201,0,33,0,34,0,0,0,99,0,559,0,0],[0,559,0,596,0,201,201,0,33,0,34,0,0,0,99,0,559,0,0],[0,0,0,615,112,113,113,32,33,0,34,0,0,0,114,0,0,37,0],[0,0,0,0,220,101,101,32,33,0,0,0,0,601,220,0,0,0,0],[0,0,0,598,112,599,113,32,33,0,34,0,0,601,114,0,0,37,0],[0,0,0,598,112,113,113,32,33,0,34,0,0,0,114,0,0,37,0],[0,0,0,0,66,67,67,8,9,0,10,0,0,0,68,0,0,16,0],[0,0,0,616,152,153,153,57,58,0,59,0,0,0,154,0,0,62,0],[0,0,0,0,265,141,141,57,58,0,0,0,0,606,265,0,0,0,0],[0,0,0,603,152,604,153,57,58,0,59,0,0,606,154,0,0,62,0],[0,0,0,603,152,153,153,57,58,0,59,0,0,0,154,0,0,62,0],[0,575,0,0,0,246,246,0,58,0,59,0,0,0,139,0,575,0,0],[0,575,0,607,0,246,246,0,58,0,59,0,0,0,139,0,575,0,0],[0,0,0,616,152,153,153,57,58,0,59,0,0,0,154,0,0,62,0],[0,0,0,0,265,141,141,57,58,0,0,0,0,612,265,0,0,0,0],[0,0,0,609,152,610,153,57,58,0,59,0,0,612,154,0,0,62,0],[0,0,0,609,152,153,153,57,58,0,59,0,0,0,154,0,0,62,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,549,0,0],[0,0,0,0,91,92,92,22,23,0,24,0,0,0,93,0,0,27,0],[0,0,0,0,112,113,113,32,33,0,34,0,0,0,114,0,0,37,0],[0,0,0,0,152,153,153,57,58,0,59,0,0,0,154,0,0,62,0]],\"accepting\":[false,true,true,true,true,true,false,false,true,true,true,true,true,true,true,true,true,true,true,true,false,true,true,true,true,true,true,true,true,true,false,true,true,true,true,true,true,true,true,true,true,true,false,true,false,true,true,false,false,true,true,true,true,true,true,false,false,true,true,true,true,true,true,true,true,true,true,false,true,true,false,true,true,true,false,true,true,true,false,true,false,true,true,false,false,true,true,true,true,true,true,true,false,true,true,false,true,true,true,false,true,false,true,true,false,false,true,true,true,true,true,true,true,false,true,true,true,false,true,true,true,false,true,false,true,true,false,false,false,true,true,false,false,true,true,true,true,true,true,false,true,false,true,true,false,false,true,true,true,true,true,true,true,false,true,true,false,true,true,true,true,true,true,true,true,true,true,true,true,true,true,false,true,true,true,false,true,false,true,true,false,false,false,true,true,false,false,true,true,true,false,true,true,true,true,true,true,false,true,true,true,false,true,false,true,true,false,false,false,true,true,false,false,true,true,true,false,true,true,true,true,true,false,true,true,true,true,true,false,true,true,false,false,false,false,true,true,false,false,true,true,true,false,true,true,true,false,true,false,true,true,false,false,false,true,true,false,false,true,true,true,false,true,true,true,true,false,true,false,true,true,true,true,true,true,true,true,true,false,true,true,true,true,true,false,true,true,false,false,false,false,true,true,false,false,true,true,true,false,true,true,true,true,true,false,true,true,false,false,false,false,true,true,false,false,true,true,true,true,false,true,true,true,true,true,true,false,true,true,false,false,false,false,true,false,true,false,true,true,true,true,true,false,true,true,false,false,false,false,true,true,false,false,true,true,true,false,true,true,false,false,true,false,true,true,false,true,true,false,true,true,false,true,true,true,true,true,true,false,true,true,false,false,false,false,true,false,true,true,false,true,true,true,true,true,true,false,true,true,false,false,false,false,true,false,true,false,true,true,true,true,false,false,false,true,true,false,true,true,true,true,true,true,false,true,true,false,false,false,false,true,false,true,false,true,true,false,false,true,true,false,false,true,true,true,false,true,false,true,true,true,true,false,false,false,true,false,true,true,true,true,false,false,false,true,true,false,true,true,true,true,true,true,false,true,true,false,true,false,true,true,true,true,false,false,false,false,false,false,false,true,true,false,false,true,true,false,true,true,true,true,false,true,true,true,true,true,true,false,true,true,false,true,true,false,true,true,true,true,true,true,false,true,true,false,true,false,true,true,true,true,true,true,false,true,true,true,true,true,true,false,true,true,false,false,false,false,false,true,true,false,true,false,true,true,true,true,true,false,true,true,true,true,true,false,true,true,true,true,true,false,true,true,true,false,true,true,true,true,false,false,false,true,false,true,true,true,true,true,false,true,true,true,false,true,true,true,true,true,false,true,true,true,true,false,true,true,true,true,true,false,true,true,false,true,true,true],\"tags\":[[],[\"broken_cluster\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"standalone_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"consonant_syllable\"],[\"broken_cluster\"],[\"symbol_cluster\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"symbol_cluster\"],[],[\"symbol_cluster\"],[\"symbol_cluster\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"symbol_cluster\"],[\"symbol_cluster\"],[\"symbol_cluster\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[\"broken_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"broken_cluster\"],[\"symbol_cluster\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[],[],[\"broken_cluster\"],[],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[],[],[\"consonant_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[],[],[\"vowel_syllable\"],[],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[],[\"standalone_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[],[],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[],[],[],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[],[],[\"consonant_syllable\",\"broken_cluster\"],[\"consonant_syllable\",\"broken_cluster\"],[],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[],[],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"consonant_syllable\"],[],[\"consonant_syllable\"],[\"consonant_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"vowel_syllable\"],[],[\"vowel_syllable\"],[\"vowel_syllable\"],[\"broken_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"standalone_cluster\"],[\"standalone_cluster\"],[],[\"consonant_syllable\"],[\"vowel_syllable\"],[\"standalone_cluster\"]]}"), Jh = {}, Jh = JSON.parse("{\"categories\":[\"O\",\"IND\",\"S\",\"GB\",\"B\",\"FM\",\"CGJ\",\"VMAbv\",\"VMPst\",\"VAbv\",\"VPst\",\"CMBlw\",\"VPre\",\"VBlw\",\"H\",\"VMBlw\",\"CMAbv\",\"MBlw\",\"CS\",\"R\",\"SUB\",\"MPst\",\"MPre\",\"FAbv\",\"FPst\",\"FBlw\",\"null\",\"SMAbv\",\"SMBlw\",\"VMPre\",\"ZWNJ\",\"ZWJ\",\"WJ\",\"M\",\"VS\",\"N\",\"HN\",\"MAbv\"],\"decompositions\":{\"2507\":[2503,2494],\"2508\":[2503,2519],\"2888\":[2887,2902],\"2891\":[2887,2878],\"2892\":[2887,2903],\"3018\":[3014,3006],\"3019\":[3015,3006],\"3020\":[3014,3031],\"3144\":[3142,3158],\"3264\":[3263,3285],\"3271\":[3270,3285],\"3272\":[3270,3286],\"3274\":[3270,3266],\"3275\":[3270,3266,3285],\"3402\":[3398,3390],\"3403\":[3399,3390],\"3404\":[3398,3415],\"3546\":[3545,3530],\"3548\":[3545,3535],\"3549\":[3545,3535,3530],\"3550\":[3545,3551],\"3635\":[3661,3634],\"3763\":[3789,3762],\"3955\":[3953,3954],\"3957\":[3953,3956],\"3958\":[4018,3968],\"3959\":[4018,3953,3968],\"3960\":[4019,3968],\"3961\":[4019,3953,3968],\"3969\":[3953,3968],\"6971\":[6970,6965],\"6973\":[6972,6965],\"6976\":[6974,6965],\"6977\":[6975,6965],\"6979\":[6978,6965],\"69934\":[69937,69927],\"69935\":[69938,69927],\"70475\":[70471,70462],\"70476\":[70471,70487],\"70843\":[70841,70842],\"70844\":[70841,70832],\"70846\":[70841,70845],\"71098\":[71096,71087],\"71099\":[71097,71087]},\"stateTable\":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,2,3,4,4,5,0,6,7,8,9,10,11,12,13,14,15,16,0,17,18,11,19,20,21,22,0,0,0,23,0,0,2,0,0,24,0,25],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,0,0,0,0,0,27,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,34,35,36,37,38,39,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,39,0,0,47],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,0,0,0,0,0,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,21,22,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,8,9,0,0,12,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,0,9,0,0,0,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,8,9,10,11,12,13,14,0,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,5,0,6,7,8,9,0,11,12,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,0,9,0,0,12,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,18,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,7,0,0,0,0,0,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,8,9,10,11,12,13,14,15,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,5,0,6,7,8,9,0,11,12,0,14,0,0,0,0,0,11,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,4,4,5,0,6,7,8,9,10,11,12,13,14,15,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,5,0,6,7,8,9,48,11,12,13,14,48,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,49,0,0,25],[0,0,0,0,0,5,0,6,7,8,9,0,11,12,0,14,0,16,0,0,0,11,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,20,21,22,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,22,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,0,0,0,0,0,0,14,0,0,0,0,0,0,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,0,51,0],[0,0,0,0,0,5,0,6,7,8,9,0,11,12,0,14,0,16,0,0,0,11,0,20,21,22,0,0,0,23,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,0,0,0,0,0,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,0,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,44,45,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,0,0,36,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,0,33,0,0,0,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,34,35,36,37,38,0,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,0,0,0,47],[0,0,0,0,0,29,0,30,31,32,33,0,35,36,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,0,33,0,0,36,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,41,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,0,31,0,0,0,0,0,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,34,35,36,37,38,39,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,0,0,0,47],[0,0,0,0,0,29,0,30,31,32,33,0,35,36,0,38,0,0,0,0,0,35,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,52,35,36,37,38,52,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,53,0,0,47],[0,0,0,0,0,29,0,30,31,32,33,0,35,36,0,38,0,40,0,0,0,35,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,47],[0,0,0,0,0,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,44,45,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,44,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,44,45,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,0,0,0,0,0,0,38,0,0,0,0,0,0,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,0,30,31,32,33,0,35,36,0,38,0,40,0,0,0,35,0,43,44,45,0,0,0,46,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,6,7,8,9,48,11,12,13,14,0,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,5,0,6,7,8,9,48,11,12,13,14,48,16,0,0,18,11,19,20,21,22,0,0,0,23,0,0,0,0,0,0,0,25],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,51,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,0,0],[0,0,0,0,0,29,0,30,31,32,33,52,35,36,37,38,0,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,0,0,0,47],[0,0,0,0,0,29,0,30,31,32,33,52,35,36,37,38,52,40,0,0,41,35,42,43,44,45,0,0,0,46,0,0,0,0,0,0,0,47],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,0,51,0]],\"accepting\":[false,true,true,true,true,true,true,true,true,true,true,true,true,false,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true],\"tags\":[[],[\"broken_cluster\"],[\"independent_cluster\"],[\"symbol_cluster\"],[\"standard_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"numeral_cluster\"],[\"broken_cluster\"],[\"independent_cluster\"],[\"symbol_cluster\"],[\"symbol_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"virama_terminated_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"broken_cluster\"],[\"broken_cluster\"],[\"numeral_cluster\"],[\"number_joiner_terminated_cluster\"],[\"standard_cluster\"],[\"standard_cluster\"],[\"numeral_cluster\"]]}"), Y = {
		X: 1,
		C: 2,
		V: 4,
		N: 8,
		H: 16,
		ZWNJ: 32,
		ZWJ: 64,
		M: 128,
		SM: 256,
		VD: 512,
		A: 1024,
		Placeholder: 2048,
		Dotted_Circle: 4096,
		RS: 8192,
		Coeng: 16384,
		Repha: 32768,
		Ra: 65536,
		CM: 131072,
		Symbol: 262144
	}, X = {
		Start: 1,
		Ra_To_Become_Reph: 2,
		Pre_M: 4,
		Pre_C: 8,
		Base_C: 16,
		After_Main: 32,
		Above_C: 64,
		Before_Sub: 128,
		Below_C: 256,
		After_Sub: 512,
		Before_Post: 1024,
		Post_C: 2048,
		After_Post: 4096,
		Final_C: 8192,
		SMVD: 16384,
		End: 32768
	}, Yh = Y.C | Y.Ra | Y.CM | Y.V | Y.Placeholder | Y.Dotted_Circle, Xh = Y.ZWJ | Y.ZWNJ, Zh = Y.H | Y.Coeng, Qh = {
		Default: {
			hasOldSpec: !1,
			virama: 0,
			basePos: "Last",
			rephPos: X.Before_Post,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Devanagari: {
			hasOldSpec: !0,
			virama: 2381,
			basePos: "Last",
			rephPos: X.Before_Post,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Bengali: {
			hasOldSpec: !0,
			virama: 2509,
			basePos: "Last",
			rephPos: X.After_Sub,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Gurmukhi: {
			hasOldSpec: !0,
			virama: 2637,
			basePos: "Last",
			rephPos: X.Before_Sub,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Gujarati: {
			hasOldSpec: !0,
			virama: 2765,
			basePos: "Last",
			rephPos: X.Before_Post,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Oriya: {
			hasOldSpec: !0,
			virama: 2893,
			basePos: "Last",
			rephPos: X.After_Main,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Tamil: {
			hasOldSpec: !0,
			virama: 3021,
			basePos: "Last",
			rephPos: X.After_Post,
			rephMode: "Implicit",
			blwfMode: "Pre_And_Post"
		},
		Telugu: {
			hasOldSpec: !0,
			virama: 3149,
			basePos: "Last",
			rephPos: X.After_Post,
			rephMode: "Explicit",
			blwfMode: "Post_Only"
		},
		Kannada: {
			hasOldSpec: !0,
			virama: 3277,
			basePos: "Last",
			rephPos: X.After_Post,
			rephMode: "Implicit",
			blwfMode: "Post_Only"
		},
		Malayalam: {
			hasOldSpec: !0,
			virama: 3405,
			basePos: "Last",
			rephPos: X.After_Main,
			rephMode: "Log_Repha",
			blwfMode: "Pre_And_Post"
		},
		Khmer: {
			hasOldSpec: !1,
			virama: 6098,
			basePos: "First",
			rephPos: X.Ra_To_Become_Reph,
			rephMode: "Vis_Repha",
			blwfMode: "Pre_And_Post"
		}
	}, $h = {
		6078: [6081, 6078],
		6079: [6081, 6079],
		6080: [6081, 6080],
		6084: [6081, 6084],
		6085: [6081, 6085]
	}, {decompositions: eg} = /*@__PURE__*/ bc(Jh), tg = new xl.default(Mc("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")), ng = new Sl.default(/*@__PURE__*/ bc(qh)), rg = class extends Ym {
		static planFeatures(e) {
			e.addStage(Qc), e.addStage(["locl", "ccmp"]), e.addStage(il), e.addStage("nukt"), e.addStage("akhn"), e.addStage("rphf", !1), e.addStage("rkrf"), e.addStage("pref", !1), e.addStage("blwf", !1), e.addStage("abvf", !1), e.addStage("half", !1), e.addStage("pstf", !1), e.addStage("vatu"), e.addStage("cjct"), e.addStage("cfar", !1), e.addStage(al), e.addStage({
				local: ["init"],
				global: [
					"pres",
					"abvs",
					"blws",
					"psts",
					"haln",
					"dist",
					"abvm",
					"blwm",
					"calt",
					"clig"
				]
			}), e.unicodeScript = Nc(e.script), e.indicConfig = Qh[e.unicodeScript] || Qh.Default, e.isOldSpec = e.indicConfig.hasOldSpec && e.script[e.script.length - 1] !== "2";
		}
		static assignFeatures(e, t) {
			for (let n = t.length - 1; n >= 0; n--) {
				let r = t[n].codePoints[0], i = $h[r] || eg[r];
				if (i) {
					let r = i.map((r) => {
						let i = e.font.glyphForCodePoint(r);
						return new dh(e.font, i.id, [r], t[n].features);
					});
					t.splice(n, 1, ...r);
				}
			}
		}
	}, Os(rg, "zeroMarkWidths", "NONE"), ig = class {
		constructor(e, t, n, r) {
			this.category = e, this.position = t, this.syllableType = n, this.syllable = r;
		}
	}, {categories: ag, decompositions: og} = /*@__PURE__*/ bc(Jh), sg = new xl.default(Mc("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")), cg = new Sl.default(/*@__PURE__*/ bc(Jh)), Z = class extends Ym {
		static planFeatures(e) {
			e.addStage(cl), e.addStage([
				"locl",
				"ccmp",
				"nukt",
				"akhn"
			]), e.addStage(ll), e.addStage(["rphf"], !1), e.addStage(ul), e.addStage(ll), e.addStage(["pref"]), e.addStage(dl), e.addStage([
				"rkrf",
				"abvf",
				"blwf",
				"half",
				"pstf",
				"vatu",
				"cjct"
			]), e.addStage(fl), e.addStage([
				"abvs",
				"blws",
				"pres",
				"psts",
				"dist",
				"abvm",
				"blwm"
			]);
		}
		static assignFeatures(e, t) {
			for (let n = t.length - 1; n >= 0; n--) {
				let r = t[n].codePoints[0];
				if (og[r]) {
					let i = og[r].map((r) => {
						let i = e.font.glyphForCodePoint(r);
						return new dh(e.font, i.id, [r], t[n].features);
					});
					t.splice(n, 1, ...i);
				}
			}
		}
	}, Os(Z, "zeroMarkWidths", "BEFORE_GPOS"), lg = class {
		constructor(e, t, n) {
			this.category = e, this.syllableType = t, this.syllable = n;
		}
	}, ug = {
		arab: sh,
		mong: sh,
		syrc: sh,
		"nko ": sh,
		phag: sh,
		mand: sh,
		mani: sh,
		phlp: sh,
		hang: fh,
		bng2: rg,
		beng: rg,
		dev2: rg,
		deva: rg,
		gjr2: rg,
		gujr: rg,
		guru: rg,
		gur2: rg,
		knda: rg,
		knd2: rg,
		mlm2: rg,
		mlym: rg,
		ory2: rg,
		orya: rg,
		taml: rg,
		tml2: rg,
		telu: rg,
		tel2: rg,
		khmr: rg,
		bali: Z,
		batk: Z,
		brah: Z,
		bugi: Z,
		buhd: Z,
		cakm: Z,
		cham: Z,
		dupl: Z,
		egyp: Z,
		gran: Z,
		hano: Z,
		java: Z,
		kthi: Z,
		kali: Z,
		khar: Z,
		khoj: Z,
		sind: Z,
		lepc: Z,
		limb: Z,
		mahj: Z,
		mtei: Z,
		modi: Z,
		hmng: Z,
		rjng: Z,
		saur: Z,
		shrd: Z,
		sidd: Z,
		sinh: rg,
		sund: Z,
		sylo: Z,
		tglg: Z,
		tagb: Z,
		tale: Z,
		lana: Z,
		tavt: Z,
		takr: Z,
		tibt: Z,
		tfng: Z,
		tirh: Z,
		latn: Ym,
		DFLT: Ym
	}, dg = class extends uh {
		applyLookup(e, t) {
			switch (e) {
				case 1: {
					let e = this.coverageIndex(t.coverage);
					if (e === -1) return !1;
					let n = this.glyphIterator.cur;
					switch (t.version) {
						case 1:
							n.id = n.id + t.deltaGlyphID & 65535;
							break;
						case 2: n.id = t.substitute.get(e);
					}
					return !0;
				}
				case 2: {
					let e = this.coverageIndex(t.coverage);
					if (e !== -1) {
						let n = t.sequences.get(e);
						if (n.length === 0) return this.glyphs.splice(this.glyphIterator.index, 1), !0;
						this.glyphIterator.cur.id = n[0], this.glyphIterator.cur.ligatureComponent = 0;
						let r = this.glyphIterator.cur.features, i = this.glyphIterator.cur, a = n.slice(1).map((e, t) => {
							let n = new dh(this.font, e, void 0, r);
							return n.shaperInfo = i.shaperInfo, n.isLigated = i.isLigated, n.ligatureComponent = t + 1, n.substituted = !0, n.isMultiplied = !0, n;
						});
						return this.glyphs.splice(this.glyphIterator.index + 1, 0, ...a), !0;
					}
					return !1;
				}
				case 3: {
					let e = this.coverageIndex(t.coverage);
					return e !== -1 && (this.glyphIterator.cur.id = t.alternateSet.get(e)[0], !0);
				}
				case 4: {
					let e = this.coverageIndex(t.coverage);
					if (e === -1) return !1;
					for (let r of t.ligatureSets.get(e)) {
						let e = this.sequenceMatchIndices(1, r.components);
						if (!e) continue;
						let t = this.glyphIterator.cur, i = t.codePoints.slice();
						for (let t of e) i.push(...this.glyphs[t].codePoints);
						let a = new dh(this.font, r.glyph, i, t.features);
						a.shaperInfo = t.shaperInfo, a.isLigated = !0, a.substituted = !0;
						let o = t.isMark;
						for (let t = 0; t < e.length && o; t++) o = this.glyphs[e[t]].isMark;
						a.ligatureID = o ? null : this.ligatureID++;
						let s = t.ligatureID, c = t.codePoints.length, l = c, u = this.glyphIterator.index + 1;
						for (let t of e) {
							if (o) u = t;
							else for (; u < t;) {
								var n = l - c + Math.min(this.glyphs[u].ligatureComponent || 1, c);
								this.glyphs[u].ligatureID = a.ligatureID, this.glyphs[u].ligatureComponent = n, u++;
							}
							s = this.glyphs[u].ligatureID, c = this.glyphs[u].codePoints.length, l += c, u++;
						}
						if (s && !o) for (let e = u; e < this.glyphs.length && this.glyphs[e].ligatureID === s; e++) {
							var n = l - c + Math.min(this.glyphs[e].ligatureComponent || 1, c);
							this.glyphs[e].ligatureComponent = n;
						}
						for (let t = e.length - 1; t >= 0; t--) this.glyphs.splice(e[t], 1);
						return this.glyphs[this.glyphIterator.index] = a, !0;
					}
					return !1;
				}
				case 5: return this.applyContext(t);
				case 6: return this.applyChainingContext(t);
				case 7: return this.applyLookup(t.lookupType, t.extension);
				default: throw Error(`GSUB lookupType ${e} is not supported`);
			}
		}
	}, fg = class extends uh {
		applyPositionValue(e, t) {
			let n = this.positions[this.glyphIterator.peekIndex(e)];
			t.xAdvance != null && (n.xAdvance += t.xAdvance), t.yAdvance != null && (n.yAdvance += t.yAdvance), t.xPlacement != null && (n.xOffset += t.xPlacement), t.yPlacement != null && (n.yOffset += t.yPlacement);
			let r = this.font._variationProcessor, i = this.font.GDEF && this.font.GDEF.itemVariationStore;
			r && i && (t.xPlaDevice && (n.xOffset += r.getDelta(i, t.xPlaDevice.a, t.xPlaDevice.b)), t.yPlaDevice && (n.yOffset += r.getDelta(i, t.yPlaDevice.a, t.yPlaDevice.b)), t.xAdvDevice && (n.xAdvance += r.getDelta(i, t.xAdvDevice.a, t.xAdvDevice.b)), t.yAdvDevice && (n.yAdvance += r.getDelta(i, t.yAdvDevice.a, t.yAdvDevice.b)));
		}
		applyLookup(e, t) {
			switch (e) {
				case 1: {
					let e = this.coverageIndex(t.coverage);
					if (e === -1) return !1;
					switch (t.version) {
						case 1:
							this.applyPositionValue(0, t.value);
							break;
						case 2: this.applyPositionValue(0, t.values.get(e));
					}
					return !0;
				}
				case 2: {
					let e = this.glyphIterator.peek();
					if (!e) return !1;
					let r = this.coverageIndex(t.coverage);
					if (r === -1) return !1;
					switch (t.version) {
						case 1:
							let i = t.pairSets.get(r);
							for (let t of i) if (t.secondGlyph === e.id) return this.applyPositionValue(0, t.value1), this.applyPositionValue(1, t.value2), !0;
							return !1;
						case 2:
							let a = this.getClassID(this.glyphIterator.cur.id, t.classDef1), o = this.getClassID(e.id, t.classDef2);
							if (a === -1 || o === -1) return !1;
							var n = t.classRecords.get(a).get(o);
							return this.applyPositionValue(0, n.value1), this.applyPositionValue(1, n.value2), !0;
					}
				}
				case 3: {
					let e = this.glyphIterator.peekIndex(), n = this.glyphs[e];
					if (!n) return !1;
					let r = t.entryExitRecords[this.coverageIndex(t.coverage)];
					if (!r || !r.exitAnchor) return !1;
					let i = t.entryExitRecords[this.coverageIndex(t.coverage, n.id)];
					if (!i || !i.entryAnchor) return !1;
					let a = this.getAnchor(i.entryAnchor), o = this.getAnchor(r.exitAnchor), s = this.positions[this.glyphIterator.index], c = this.positions[e], l;
					switch (this.direction) {
						case "ltr":
							s.xAdvance = o.x + s.xOffset, l = a.x + c.xOffset, c.xAdvance -= l, c.xOffset -= l;
							break;
						case "rtl": l = o.x + s.xOffset, s.xAdvance -= l, s.xOffset -= l, c.xAdvance = a.x + c.xOffset;
					}
					return this.glyphIterator.flags.rightToLeft ? (this.glyphIterator.cur.cursiveAttachment = e, s.yOffset = a.y - o.y) : (n.cursiveAttachment = this.glyphIterator.index, s.yOffset = o.y - a.y), !0;
				}
				case 4: {
					let e = this.coverageIndex(t.markCoverage);
					if (e === -1) return !1;
					let n = this.glyphIterator.index;
					for (; --n >= 0 && (this.glyphs[n].isMark || this.glyphs[n].ligatureComponent > 0););
					if (n < 0) return !1;
					let r = this.coverageIndex(t.baseCoverage, this.glyphs[n].id);
					if (r === -1) return !1;
					let i = t.markArray[e], a = t.baseArray[r][i.class];
					return this.applyAnchor(i, a, n), !0;
				}
				case 5: {
					let e = this.coverageIndex(t.markCoverage);
					if (e === -1) return !1;
					let n = this.glyphIterator.index;
					for (; --n >= 0 && this.glyphs[n].isMark;);
					if (n < 0) return !1;
					let r = this.coverageIndex(t.ligatureCoverage, this.glyphs[n].id);
					if (r === -1) return !1;
					let i = t.ligatureArray[r], a = this.glyphIterator.cur, o = this.glyphs[n], s = o.ligatureID && o.ligatureID === a.ligatureID && a.ligatureComponent > 0 ? Math.min(a.ligatureComponent, o.codePoints.length) - 1 : o.codePoints.length - 1, c = t.markArray[e], l = i[s][c.class];
					return this.applyAnchor(c, l, n), !0;
				}
				case 6: {
					let e = this.coverageIndex(t.mark1Coverage);
					if (e === -1) return !1;
					let n = this.glyphIterator.peekIndex(-1), r = this.glyphs[n];
					if (!r || !r.isMark) return !1;
					let i = this.glyphIterator.cur, a = !1;
					if (i.ligatureID === r.ligatureID ? i.ligatureID ? i.ligatureComponent === r.ligatureComponent && (a = !0) : a = !0 : (i.ligatureID && !i.ligatureComponent || r.ligatureID && !r.ligatureComponent) && (a = !0), !a) return !1;
					let o = this.coverageIndex(t.mark2Coverage, r.id);
					if (o === -1) return !1;
					let s = t.mark1Array[e], c = t.mark2Array[o][s.class];
					return this.applyAnchor(s, c, n), !0;
				}
				case 7: return this.applyContext(t);
				case 8: return this.applyChainingContext(t);
				case 9: return this.applyLookup(t.lookupType, t.extension);
				default: throw Error(`Unsupported GPOS table: ${e}`);
			}
		}
		applyAnchor(e, t, n) {
			let r = this.getAnchor(t), i = this.getAnchor(e.markAnchor);
			this.positions[n];
			let a = this.positions[this.glyphIterator.index];
			a.xOffset = r.x - i.x, a.yOffset = r.y - i.y, this.glyphIterator.cur.markAttachment = n;
		}
		getAnchor(e) {
			let t = e.xCoordinate, n = e.yCoordinate, r = this.font._variationProcessor, i = this.font.GDEF && this.font.GDEF.itemVariationStore;
			return r && i && (e.xDeviceTable && (t += r.getDelta(i, e.xDeviceTable.a, e.xDeviceTable.b)), e.yDeviceTable && (n += r.getDelta(i, e.yDeviceTable.a, e.yDeviceTable.b))), {
				x: t,
				y: n
			};
		}
		applyFeatures(e, t, n) {
			super.applyFeatures(e, t, n);
			for (var r = 0; r < this.glyphs.length; r++) this.fixCursiveAttachment(r);
			this.fixMarkAttachment();
		}
		fixCursiveAttachment(e) {
			let t = this.glyphs[e];
			if (t.cursiveAttachment != null) {
				let n = t.cursiveAttachment;
				t.cursiveAttachment = null, this.fixCursiveAttachment(n), this.positions[e].yOffset += this.positions[n].yOffset;
			}
		}
		fixMarkAttachment() {
			for (let e = 0; e < this.glyphs.length; e++) {
				let t = this.glyphs[e];
				if (t.markAttachment != null) {
					let n = t.markAttachment;
					if (this.positions[e].xOffset += this.positions[n].xOffset, this.positions[e].yOffset += this.positions[n].yOffset, this.direction === "ltr") for (let t = n; t < e; t++) this.positions[e].xOffset -= this.positions[t].xAdvance, this.positions[e].yOffset -= this.positions[t].yAdvance;
					else for (let t = n + 1; t < e + 1; t++) this.positions[e].xOffset += this.positions[t].xAdvance, this.positions[e].yOffset += this.positions[t].yAdvance;
				}
			}
		}
	}, pg = class {
		setup(e) {
			this.glyphInfos = e.glyphs.map((e) => new dh(this.font, e.id, [...e.codePoints]));
			let t = null;
			this.GPOSProcessor && (t = this.GPOSProcessor.selectScript(e.script, e.language, e.direction)), this.GSUBProcessor && (t = this.GSUBProcessor.selectScript(e.script, e.language, e.direction)), this.shaper = gl(t), this.plan = new Um(this.font, t, e.direction), this.shaper.plan(this.plan, this.glyphInfos, e.features);
			for (let t in this.plan.allFeatures) e.features[t] = !0;
		}
		substitute(e) {
			this.GSUBProcessor && (this.plan.process(this.GSUBProcessor, this.glyphInfos), e.glyphs = this.glyphInfos.map((e) => this.font.getGlyph(e.id, e.codePoints)));
		}
		position(e) {
			return this.shaper.zeroMarkWidths === "BEFORE_GPOS" && this.zeroMarkAdvances(e.positions), this.GPOSProcessor && this.plan.process(this.GPOSProcessor, this.glyphInfos, e.positions), this.shaper.zeroMarkWidths === "AFTER_GPOS" && this.zeroMarkAdvances(e.positions), e.direction === "rtl" && (e.glyphs.reverse(), e.positions.reverse()), this.GPOSProcessor && this.GPOSProcessor.features;
		}
		zeroMarkAdvances(e) {
			for (let t = 0; t < this.glyphInfos.length; t++) this.glyphInfos[t].isMark && (e[t].xAdvance = 0, e[t].yAdvance = 0);
		}
		cleanup() {
			this.glyphInfos = null, this.plan = null, this.shaper = null;
		}
		getAvailableFeatures(e, t) {
			let n = [];
			return this.GSUBProcessor && (this.GSUBProcessor.selectScript(e, t), n.push(...Object.keys(this.GSUBProcessor.features))), this.GPOSProcessor && (this.GPOSProcessor.selectScript(e, t), n.push(...Object.keys(this.GPOSProcessor.features))), n;
		}
		constructor(e) {
			this.font = e, this.glyphInfos = null, this.plan = null, this.GSUBProcessor = null, this.GPOSProcessor = null, this.fallbackPosition = !0, e.GSUB && (this.GSUBProcessor = new dg(e, e.GSUB)), e.GPOS && (this.GPOSProcessor = new fg(e, e.GPOS));
		}
	}, mg = class {
		layout(e, t, n, r, i) {
			if (typeof t == "string" && (i = r, r = n, n = t, t = []), typeof e == "string") {
				n ??= Pc(e);
				var a = this.font.glyphsForString(e);
			} else {
				if (n == null) {
					let t = [];
					for (let n of e) t.push(...n.codePoints);
					n = Fc(t);
				}
				var a = e;
			}
			let o = new hm(a, t, n, r, i);
			return a.length === 0 ? (o.positions = [], o) : (this.engine && this.engine.setup && this.engine.setup(o), this.substitute(o), this.position(o), this.hideDefaultIgnorables(o.glyphs, o.positions), this.engine && this.engine.cleanup && this.engine.cleanup(), o);
		}
		substitute(e) {
			this.engine && this.engine.substitute && this.engine.substitute(e);
		}
		position(e) {
			e.positions = e.glyphs.map((e) => new gm(e.advanceWidth));
			let t = null;
			this.engine && this.engine.position && (t = this.engine.position(e)), t || this.engine && !this.engine.fallbackPosition || (this.unicodeLayoutEngine ||= new um(this.font), this.unicodeLayoutEngine.positionGlyphs(e.glyphs, e.positions)), t && t.kern || e.features.kern === !1 || !this.font.kern || (this.kernProcessor ||= new lm(this.font), this.kernProcessor.process(e.glyphs, e.positions), e.features.kern = !0);
		}
		hideDefaultIgnorables(e, t) {
			let n = this.font.glyphForCodePoint(32);
			for (let r = 0; r < e.length; r++) this.isDefaultIgnorable(e[r].codePoints[0]) && (e[r] = n, t[r].xAdvance = 0, t[r].yAdvance = 0);
		}
		isDefaultIgnorable(e) {
			let t = e >> 16;
			if (t === 0) switch (e >> 8) {
				case 0: return e === 173;
				case 3: return e === 847;
				case 6: return e === 1564;
				case 23: return 6068 <= e && e <= 6069;
				case 24: return 6155 <= e && e <= 6158;
				case 32: return 8203 <= e && e <= 8207 || 8234 <= e && e <= 8238 || 8288 <= e && e <= 8303;
				case 254: return 65024 <= e && e <= 65039 || e === 65279;
				case 255: return 65520 <= e && e <= 65528;
				default: return !1;
			}
			else switch (t) {
				case 1: return 113824 <= e && e <= 113827 || 119155 <= e && e <= 119162;
				case 14: return 917504 <= e && e <= 921599;
				default: return !1;
			}
		}
		getAvailableFeatures(e, t) {
			let n = [];
			return this.engine && n.push(...this.engine.getAvailableFeatures(e, t)), this.font.kern && n.indexOf("kern") === -1 && n.push("kern"), n;
		}
		stringsForGlyph(e) {
			let t = /* @__PURE__ */ new Set(), n = this.font._cmapProcessor.codePointsForGlyph(e);
			for (let e of n) t.add(String.fromCodePoint(e));
			if (this.engine && this.engine.stringsForGlyph) for (let n of this.engine.stringsForGlyph(e)) t.add(n);
			return Array.from(t);
		}
		constructor(e) {
			this.font = e, this.unicodeLayoutEngine = null, this.kernProcessor = null, this.font.morx ? this.engine = new Hm(this.font) : (this.font.GSUB || this.font.GPOS) && (this.engine = new pg(this.font));
		}
	}, hg = {
		moveTo: "M",
		lineTo: "L",
		quadraticCurveTo: "Q",
		bezierCurveTo: "C",
		closePath: "Z"
	}, gg = class e {
		toFunction() {
			return (e) => {
				this.commands.forEach((t) => e[t.command].apply(e, t.args));
			};
		}
		toSVG() {
			return this.commands.map((e) => {
				let t = e.args.map((e) => Math.round(e * 100) / 100);
				return `${hg[e.command]}${t.join(" ")}`;
			}).join("");
		}
		get cbox() {
			if (!this._cbox) {
				let e = new dm();
				for (let t of this.commands) for (let n = 0; n < t.args.length; n += 2) e.addPoint(t.args[n], t.args[n + 1]);
				this._cbox = Object.freeze(e);
			}
			return this._cbox;
		}
		get bbox() {
			if (this._bbox) return this._bbox;
			let e = new dm(), t = 0, n = 0, r = (e) => (1 - e) ** 3 * f[g] + 3 * (1 - e) ** 2 * e * p[g] + 3 * (1 - e) * e ** 2 * m[g] + e ** 3 * h[g];
			for (let _ of this.commands) switch (_.command) {
				case "moveTo":
				case "lineTo":
					let [v, y] = _.args;
					e.addPoint(v, y), t = v, n = y;
					break;
				case "quadraticCurveTo":
				case "bezierCurveTo":
					if (_.command === "quadraticCurveTo") var [i, a, o, s] = _.args, c = t + 2 / 3 * (i - t), l = n + 2 / 3 * (a - n), u = o + 2 / 3 * (i - o), d = s + 2 / 3 * (a - s);
					else var [c, l, u, d, o, s] = _.args;
					e.addPoint(o, s);
					for (var f = [t, n], p = [c, l], m = [u, d], h = [o, s], g = 0; g <= 1; g++) {
						let t = 6 * f[g] - 12 * p[g] + 6 * m[g], n = -3 * f[g] + 9 * p[g] - 9 * m[g] + 3 * h[g];
						if (_ = 3 * p[g] - 3 * f[g], n === 0) {
							if (t === 0) continue;
							let n = -_ / t;
							0 < n && n < 1 && (g === 0 ? e.addPoint(r(n), e.maxY) : g === 1 && e.addPoint(e.maxX, r(n)));
							continue;
						}
						let i = t ** 2 - 4 * _ * n;
						if (i < 0) continue;
						let a = (-t + Math.sqrt(i)) / (2 * n);
						0 < a && a < 1 && (g === 0 ? e.addPoint(r(a), e.maxY) : g === 1 && e.addPoint(e.maxX, r(a)));
						let o = (-t - Math.sqrt(i)) / (2 * n);
						0 < o && o < 1 && (g === 0 ? e.addPoint(r(o), e.maxY) : g === 1 && e.addPoint(e.maxX, r(o)));
					}
					t = o, n = s;
			}
			return this._bbox = Object.freeze(e);
		}
		mapPoints(t) {
			let n = new e();
			for (let e of this.commands) {
				let r = [];
				for (let n = 0; n < e.args.length; n += 2) {
					let [i, a] = t(e.args[n], e.args[n + 1]);
					r.push(i, a);
				}
				n[e.command](...r);
			}
			return n;
		}
		transform(e, t, n, r, i, a) {
			return this.mapPoints((o, s) => [e * o + n * s + i, t * o + r * s + a]);
		}
		translate(e, t) {
			return this.transform(1, 0, 0, 1, e, t);
		}
		rotate(e) {
			let t = Math.cos(e), n = Math.sin(e);
			return this.transform(t, n, -n, t, 0, 0);
		}
		scale(e, t = e) {
			return this.transform(e, 0, 0, t, 0, 0);
		}
		constructor() {
			this.commands = [], this._bbox = null, this._cbox = null;
		}
	};
	for (let e of [
		"moveTo",
		"lineTo",
		"quadraticCurveTo",
		"bezierCurveTo",
		"closePath"
	]) gg.prototype[e] = function(...t) {
		return this._bbox = this._cbox = null, this.commands.push({
			command: e,
			args: t
		}), this;
	};
	_g = /* @__PURE__ */ ".notdef,.null,nonmarkingreturn,space,exclam,quotedbl,numbersign,dollar,percent,ampersand,quotesingle,parenleft,parenright,asterisk,plus,comma,hyphen,period,slash,zero,one,two,three,four,five,six,seven,eight,nine,colon,semicolon,less,equal,greater,question,at,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,bracketleft,backslash,bracketright,asciicircum,underscore,grave,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,braceleft,bar,braceright,asciitilde,Adieresis,Aring,Ccedilla,Eacute,Ntilde,Odieresis,Udieresis,aacute,agrave,acircumflex,adieresis,atilde,aring,ccedilla,eacute,egrave,ecircumflex,edieresis,iacute,igrave,icircumflex,idieresis,ntilde,oacute,ograve,ocircumflex,odieresis,otilde,uacute,ugrave,ucircumflex,udieresis,dagger,degree,cent,sterling,section,bullet,paragraph,germandbls,registered,copyright,trademark,acute,dieresis,notequal,AE,Oslash,infinity,plusminus,lessequal,greaterequal,yen,mu,partialdiff,summation,product,pi,integral,ordfeminine,ordmasculine,Omega,ae,oslash,questiondown,exclamdown,logicalnot,radical,florin,approxequal,Delta,guillemotleft,guillemotright,ellipsis,nonbreakingspace,Agrave,Atilde,Otilde,OE,oe,endash,emdash,quotedblleft,quotedblright,quoteleft,quoteright,divide,lozenge,ydieresis,Ydieresis,fraction,currency,guilsinglleft,guilsinglright,fi,fl,daggerdbl,periodcentered,quotesinglbase,quotedblbase,perthousand,Acircumflex,Ecircumflex,Aacute,Edieresis,Egrave,Iacute,Icircumflex,Idieresis,Igrave,Oacute,Ocircumflex,apple,Ograve,Uacute,Ucircumflex,Ugrave,dotlessi,circumflex,tilde,macron,breve,dotaccent,ring,cedilla,hungarumlaut,ogonek,caron,Lslash,lslash,Scaron,scaron,Zcaron,zcaron,brokenbar,Eth,eth,Yacute,yacute,Thorn,thorn,minus,multiply,onesuperior,twosuperior,threesuperior,onehalf,onequarter,threequarters,franc,Gbreve,gbreve,Idotaccent,Scedilla,scedilla,Cacute,cacute,Ccaron,ccaron,dcroat".split(","), vg = class {
		_getPath() {
			return new gg();
		}
		_getCBox() {
			return this.path.cbox;
		}
		_getBBox() {
			return this.path.bbox;
		}
		_getTableMetrics(e) {
			if (this.id < e.metrics.length) return e.metrics.get(this.id);
			let t = e.metrics.get(e.metrics.length - 1);
			return {
				advance: t ? t.advance : 0,
				bearing: e.bearings.get(this.id - e.metrics.length) || 0
			};
		}
		_getMetrics(e) {
			if (this._metrics) return this._metrics;
			let { advance: t, bearing: n } = this._getTableMetrics(this._font.hmtx);
			if (this._font.vmtx) var { advance: r, bearing: i } = this._getTableMetrics(this._font.vmtx);
			else {
				let t;
				if (e ?? ({cbox: e} = this), (t = this._font["OS/2"]) && t.version > 0) var r = Math.abs(t.typoAscender - t.typoDescender), i = t.typoAscender - e.maxY;
				else {
					let { hhea: t } = this._font;
					var r = Math.abs(t.ascent - t.descent), i = t.ascent - e.maxY;
				}
			}
			return this._font._variationProcessor && this._font.HVAR && (t += this._font._variationProcessor.getAdvanceAdjustment(this.id, this._font.HVAR)), this._metrics = {
				advanceWidth: t,
				advanceHeight: r,
				leftBearing: n,
				topBearing: i
			};
		}
		get cbox() {
			return this._getCBox();
		}
		get bbox() {
			return this._getBBox();
		}
		get path() {
			return this._getPath();
		}
		getScaledPath(e) {
			let t = 1 / this._font.unitsPerEm * e;
			return this.path.scale(t);
		}
		get advanceWidth() {
			return this._getMetrics().advanceWidth;
		}
		get advanceHeight() {
			return this._getMetrics().advanceHeight;
		}
		get ligatureCaretPositions() {}
		_getName() {
			let { post: e } = this._font;
			if (!e) return null;
			switch (e.version) {
				case 1: return _g[this.id];
				case 2:
					let t = e.glyphNameIndex[this.id];
					return t < _g.length ? _g[t] : e.names[t - _g.length];
				case 2.5: return _g[this.id + e.offsets[this.id]];
				case 4: return String.fromCharCode(e.map[this.id]);
			}
		}
		get name() {
			return this._getName();
		}
		render(e, t) {
			e.save();
			let n = 1 / this._font.head.unitsPerEm * t;
			e.scale(n, n), this.path.toFunction()(e), e.fill(), e.restore();
		}
		constructor(e, t, n) {
			this.id = e, this.codePoints = t, this._font = n, this.isMark = this.codePoints.length > 0 && this.codePoints.every(Bs), this.isLigature = this.codePoints.length > 1;
		}
	}, ks([wc], vg.prototype, "cbox", null), ks([wc], vg.prototype, "bbox", null), ks([wc], vg.prototype, "path", null), ks([wc], vg.prototype, "advanceWidth", null), ks([wc], vg.prototype, "advanceHeight", null), ks([wc], vg.prototype, "name", null), yg = new U({
		numberOfContours: B,
		xMin: B,
		yMin: B,
		xMax: B,
		yMax: B
	}), bg = 1, xg = 2, Sg = 4, Cg = 8, wg = 16, Tg = 32, Eg = 1, Dg = 8, Og = 32, kg = 64, Ag = 128, jg = 256, Mg = class e {
		copy() {
			return new e(this.onCurve, this.endContour, this.x, this.y);
		}
		constructor(e, t, n = 0, r = 0) {
			this.onCurve = e, this.endContour = t, this.x = n, this.y = r;
		}
	}, Ng = class {
		constructor(e, t, n) {
			this.glyphID = e, this.dx = t, this.dy = n, this.pos = 0, this.scaleX = this.scaleY = 1, this.scale01 = this.scale10 = 0;
		}
	}, Pg = class extends vg {
		_getCBox(e) {
			if (this._font._variationProcessor && !e) return this.path.cbox;
			let t = this._font._getTableStream("glyf");
			t.pos += this._font.loca.offsets[this.id];
			let n = yg.decode(t), r = new dm(n.xMin, n.yMin, n.xMax, n.yMax);
			return Object.freeze(r);
		}
		_parseGlyphCoord(e, t, n, r) {
			if (n) {
				var i = e.readUInt8();
				r || (i = -i), i += t;
			} else if (r) var i = t;
			else var i = t + e.readInt16BE();
			return i;
		}
		_decode() {
			let e = this._font.loca.offsets[this.id];
			if (e === this._font.loca.offsets[this.id + 1]) return null;
			let t = this._font._getTableStream("glyf");
			t.pos += e;
			let n = t.pos, r = yg.decode(t);
			return r.numberOfContours > 0 ? this._decodeSimple(r, t) : r.numberOfContours < 0 && this._decodeComposite(r, t, n), r;
		}
		_decodeSimple(e, t) {
			e.points = [];
			let n = new V(R, e.numberOfContours).decode(t);
			e.instructions = new V(L, R).decode(t);
			let r = [], i = n[n.length - 1] + 1;
			for (; r.length < i;) {
				var a = t.readUInt8();
				if (r.push(a), a & Cg) {
					let e = t.readUInt8();
					for (let t = 0; t < e; t++) r.push(a);
				}
			}
			for (var o = 0; o < r.length; o++) {
				var a = r[o];
				let t = new Mg(!!(a & bg), n.indexOf(o) >= 0, 0, 0);
				e.points.push(t);
			}
			let s = 0;
			for (var o = 0; o < r.length; o++) {
				var a = r[o];
				e.points[o].x = s = this._parseGlyphCoord(t, s, a & xg, a & wg);
			}
			let c = 0;
			for (var o = 0; o < r.length; o++) {
				var a = r[o];
				e.points[o].y = c = this._parseGlyphCoord(t, c, a & Sg, a & Tg);
			}
			if (this._font._variationProcessor) {
				let t = e.points.slice();
				t.push(...this._getPhantomPoints(e)), this._font._variationProcessor.transformPoints(this.id, t), e.phantomPoints = t.slice(-4);
			}
		}
		_decodeComposite(e, t, n = 0) {
			e.components = [];
			let r = !1, i = Og;
			for (; i & Og;) {
				i = t.readUInt16BE();
				let c = t.pos - n, l = t.readUInt16BE();
				if (r ||= (i & jg) !== 0, i & Eg) var a = t.readInt16BE(), o = t.readInt16BE();
				else var a = t.readInt8(), o = t.readInt8();
				var s = new Ng(l, a, o);
				s.pos = c, i & Dg ? s.scaleX = s.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000 : i & kg ? (s.scaleX = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000, s.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000) : i & Ag && (s.scaleX = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000, s.scale01 = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000, s.scale10 = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000, s.scaleY = (t.readUInt8() << 24 | t.readUInt8() << 16) / 0x40000000), e.components.push(s);
			}
			if (this._font._variationProcessor) {
				let t = [];
				for (let n = 0; n < e.components.length; n++) {
					var s = e.components[n];
					t.push(new Mg(!0, !0, s.dx, s.dy));
				}
				t.push(...this._getPhantomPoints(e)), this._font._variationProcessor.transformPoints(this.id, t), e.phantomPoints = t.splice(-4, 4);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e.components[n].dx = r.x, e.components[n].dy = r.y;
				}
			}
			return r;
		}
		_getPhantomPoints(e) {
			let t = this._getCBox(!0);
			this._metrics ??= vg.prototype._getMetrics.call(this, t);
			let { advanceWidth: n, advanceHeight: r, leftBearing: i, topBearing: a } = this._metrics;
			return [
				new Mg(!1, !0, e.xMin - i, 0),
				new Mg(!1, !0, e.xMin - i + n, 0),
				new Mg(!1, !0, 0, e.yMax + a),
				new Mg(!1, !0, 0, e.yMax + a + r)
			];
		}
		_getContours() {
			let e = this._decode();
			if (!e) return [];
			let t = [];
			if (e.numberOfContours < 0) for (let n of e.components) {
				let e = this._font.getGlyph(n.glyphID)._getContours();
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					for (let e = 0; e < i.length; e++) {
						let r = i[e], a = r.x * n.scaleX + r.y * n.scale01 + n.dx, o = r.y * n.scaleY + r.x * n.scale10 + n.dy;
						t.push(new Mg(r.onCurve, r.endContour, a, o));
					}
				}
			}
			else t = e.points || [];
			e.phantomPoints && !this._font.directory.tables.HVAR && (this._metrics.advanceWidth = e.phantomPoints[1].x - e.phantomPoints[0].x, this._metrics.advanceHeight = e.phantomPoints[3].y - e.phantomPoints[2].y, this._metrics.leftBearing = e.xMin - e.phantomPoints[0].x, this._metrics.topBearing = e.phantomPoints[2].y - e.yMax);
			let n = [], r = [];
			for (let e = 0; e < t.length; e++) {
				var i = t[e];
				r.push(i), i.endContour && (n.push(r), r = []);
			}
			return n;
		}
		_getMetrics() {
			if (this._metrics) return this._metrics;
			let e = this._getCBox(!0);
			return super._getMetrics(e), this._font._variationProcessor && !this._font.HVAR && this.path, this._metrics;
		}
		_getPath() {
			let e = this._getContours(), t = new gg();
			for (let r = 0; r < e.length; r++) {
				let i = e[r], a = i[0], o = i[i.length - 1], s = 0;
				if (a.onCurve) {
					var n = null;
					s = 1;
				} else {
					a = o.onCurve ? o : new Mg(!1, !1, (a.x + o.x) / 2, (a.y + o.y) / 2);
					var n = a;
				}
				t.moveTo(a.x, a.y);
				for (let e = s; e < i.length; e++) {
					let r = i[e], o = e === 0 ? a : i[e - 1];
					if (o.onCurve && r.onCurve) t.lineTo(r.x, r.y);
					else if (o.onCurve && !r.onCurve) var n = r;
					else if (!o.onCurve && !r.onCurve) {
						let e = (o.x + r.x) / 2, i = (o.y + r.y) / 2;
						t.quadraticCurveTo(o.x, o.y, e, i);
						var n = r;
					} else if (!o.onCurve && r.onCurve) {
						t.quadraticCurveTo(n.x, n.y, r.x, r.y);
						var n = null;
					} else throw Error("Unknown TTF path state");
				}
				n && t.quadraticCurveTo(n.x, n.y, a.x, a.y), t.closePath();
			}
			return t;
		}
		constructor(...e) {
			super(...e), Os(this, "type", "TTF");
		}
	}, Fg = class extends vg {
		_getName() {
			return this._font.CFF2 ? super._getName() : this._font["CFF "].getGlyphName(this.id);
		}
		bias(e) {
			return e.length < 1240 ? 107 : e.length < 33900 ? 1131 : 32768;
		}
		_getPath() {
			let e = this._font.CFF2 || this._font["CFF "], { stream: t } = e, n = e.topDict.CharStrings[this.id], r = n.offset + n.length;
			t.pos = n.offset;
			let i = new gg(), a = [], o = [], s = null, c = 0, l = 0, u = 0, d, f, p = !1;
			this._usedGsubrs = d = {}, this._usedSubrs = f = {};
			let m = e.globalSubrIndex || [], h = this.bias(m), g = e.privateDictForGlyph(this.id) || {}, _ = g.Subrs || [], v = this.bias(_), y = e.topDict.vstore && e.topDict.vstore.itemVariationStore, b = g.vsindex, x = this._font._variationProcessor;
			function S() {
				s ??= a.shift() + g.nominalWidthX;
			}
			function C() {
				return a.length % 2 != 0 && S(), c += a.length >> 1, a.length = 0;
			}
			function ee(e, t) {
				p && i.closePath(), i.moveTo(e, t), p = !0;
			}
			let te = function() {
				for (; t.pos < r;) {
					let g = t.readUInt8();
					if (g < 32) {
						let s, ne, re, w, T, E, D, O, ie, ae, k, oe, se, ce, le, ue;
						switch (g) {
							case 1:
							case 3:
							case 18:
							case 23:
								C();
								break;
							case 4:
								a.length > 1 && S(), u += a.shift(), ee(l, u);
								break;
							case 5:
								for (; a.length >= 2;) l += a.shift(), u += a.shift(), i.lineTo(l, u);
								break;
							case 6:
							case 7:
								for (re = g === 6; a.length >= 1;) re ? l += a.shift() : u += a.shift(), i.lineTo(l, u), re = !re;
								break;
							case 8:
								for (; a.length > 0;) w = l + a.shift(), T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), l = E + a.shift(), u = D + a.shift(), i.bezierCurveTo(w, T, E, D, l, u);
								break;
							case 10:
								if (s = a.pop() + v, ne = _[s]) {
									f[s] = !0;
									let e = t.pos, n = r;
									t.pos = ne.offset, r = ne.offset + ne.length, te(), t.pos = e, r = n;
								}
								break;
							case 11:
								if (e.version >= 2) break;
								return;
							case 14:
								if (e.version >= 2) break;
								a.length > 0 && S(), p &&= (i.closePath(), !1);
								break;
							case 15:
								if (e.version < 2) throw Error("vsindex operator not supported in CFF v1");
								b = a.pop();
								break;
							case 16: {
								if (e.version < 2) throw Error("blend operator not supported in CFF v1");
								if (!x) throw Error("blend operator in non-variation font");
								let t = x.getBlendVector(y, b), n = a.pop(), r = n * t.length, i = a.length - r, o = i - n;
								for (let e = 0; e < n; e++) {
									let n = a[o + e];
									for (let e = 0; e < t.length; e++) n += t[e] * a[i++];
									a[o + e] = n;
								}
								for (; r--;) a.pop();
								break;
							}
							case 19:
							case 20:
								C(), t.pos += c + 7 >> 3;
								break;
							case 21:
								a.length > 2 && S(), l += a.shift(), u += a.shift(), ee(l, u);
								break;
							case 22:
								a.length > 1 && S(), l += a.shift(), ee(l, u);
								break;
							case 24:
								for (; a.length >= 8;) w = l + a.shift(), T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), l = E + a.shift(), u = D + a.shift(), i.bezierCurveTo(w, T, E, D, l, u);
								l += a.shift(), u += a.shift(), i.lineTo(l, u);
								break;
							case 25:
								for (; a.length >= 8;) l += a.shift(), u += a.shift(), i.lineTo(l, u);
								w = l + a.shift(), T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), l = E + a.shift(), u = D + a.shift(), i.bezierCurveTo(w, T, E, D, l, u);
								break;
							case 26:
								for (a.length % 2 && (l += a.shift()); a.length >= 4;) w = l, T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), l = E, u = D + a.shift(), i.bezierCurveTo(w, T, E, D, l, u);
								break;
							case 27:
								for (a.length % 2 && (u += a.shift()); a.length >= 4;) w = l + a.shift(), T = u, E = w + a.shift(), D = T + a.shift(), l = E + a.shift(), u = D, i.bezierCurveTo(w, T, E, D, l, u);
								break;
							case 28:
								a.push(t.readInt16BE());
								break;
							case 29:
								if (s = a.pop() + h, ne = m[s]) {
									d[s] = !0;
									let e = t.pos, n = r;
									t.pos = ne.offset, r = ne.offset + ne.length, te(), t.pos = e, r = n;
								}
								break;
							case 30:
							case 31:
								for (re = g === 31; a.length >= 4;) re ? (w = l + a.shift(), T = u, E = w + a.shift(), D = T + a.shift(), u = D + a.shift(), l = E + (a.length === 1 ? a.shift() : 0)) : (w = l, T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), l = E + a.shift(), u = D + (a.length === 1 ? a.shift() : 0)), i.bezierCurveTo(w, T, E, D, l, u), re = !re;
								break;
							case 12:
								switch (g = t.readUInt8()) {
									case 3:
										let e = a.pop(), t = a.pop();
										a.push(e && t ? 1 : 0);
										break;
									case 4:
										e = a.pop(), t = a.pop(), a.push(e || t ? 1 : 0);
										break;
									case 5:
										e = a.pop(), a.push(+!e);
										break;
									case 9:
										e = a.pop(), a.push(Math.abs(e));
										break;
									case 10:
										e = a.pop(), t = a.pop(), a.push(e + t);
										break;
									case 11:
										e = a.pop(), t = a.pop(), a.push(e - t);
										break;
									case 12:
										e = a.pop(), t = a.pop(), a.push(e / t);
										break;
									case 14:
										e = a.pop(), a.push(-e);
										break;
									case 15:
										e = a.pop(), t = a.pop(), a.push(+(e === t));
										break;
									case 18:
										a.pop();
										break;
									case 20:
										let r = a.pop(), s = a.pop();
										o[s] = r;
										break;
									case 21:
										s = a.pop(), a.push(o[s] || 0);
										break;
									case 22:
										let c = a.pop(), d = a.pop(), f = a.pop(), p = a.pop();
										a.push(f <= p ? c : d);
										break;
									case 23:
										a.push(Math.random());
										break;
									case 24:
										e = a.pop(), t = a.pop(), a.push(e * t);
										break;
									case 26:
										e = a.pop(), a.push(Math.sqrt(e));
										break;
									case 27:
										e = a.pop(), a.push(e, e);
										break;
									case 28:
										e = a.pop(), t = a.pop(), a.push(t, e);
										break;
									case 29:
										s = a.pop(), s < 0 ? s = 0 : s > a.length - 1 && (s = a.length - 1), a.push(a[s]);
										break;
									case 30:
										let m = a.pop(), h = a.pop();
										if (h >= 0) for (; h > 0;) {
											var n = a[m - 1];
											for (let e = m - 2; e >= 0; e--) a[e + 1] = a[e];
											a[0] = n, h--;
										}
										else for (; h < 0;) {
											var n = a[0];
											for (let e = 0; e <= m; e++) a[e] = a[e + 1];
											a[m - 1] = n, h++;
										}
										break;
									case 34:
										w = l + a.shift(), T = u, E = w + a.shift(), D = T + a.shift(), O = E + a.shift(), ie = D, ae = O + a.shift(), k = ie, oe = ae + a.shift(), se = k, ce = oe + a.shift(), le = se, l = ce, u = le, i.bezierCurveTo(w, T, E, D, O, ie), i.bezierCurveTo(ae, k, oe, se, ce, le);
										break;
									case 35:
										ue = [];
										for (let e = 0; e <= 5; e++) l += a.shift(), u += a.shift(), ue.push(l, u);
										i.bezierCurveTo(...ue.slice(0, 6)), i.bezierCurveTo(...ue.slice(6)), a.shift();
										break;
									case 36:
										w = l + a.shift(), T = u + a.shift(), E = w + a.shift(), D = T + a.shift(), O = E + a.shift(), ie = D, ae = O + a.shift(), k = ie, oe = ae + a.shift(), se = k + a.shift(), ce = oe + a.shift(), le = se, l = ce, u = le, i.bezierCurveTo(w, T, E, D, O, ie), i.bezierCurveTo(ae, k, oe, se, ce, le);
										break;
									case 37:
										let _ = l, v = u;
										ue = [];
										for (let e = 0; e <= 4; e++) l += a.shift(), u += a.shift(), ue.push(l, u);
										Math.abs(l - _) > Math.abs(u - v) ? (l += a.shift(), u = v) : (l = _, u += a.shift()), ue.push(l, u), i.bezierCurveTo(...ue.slice(0, 6)), i.bezierCurveTo(...ue.slice(6));
										break;
									default: throw Error(`Unknown op: 12 ${g}`);
								}
								break;
							default: throw Error(`Unknown op: ${g}`);
						}
					} else if (g < 247) a.push(g - 139);
					else if (g < 251) {
						var s = t.readUInt8();
						a.push((g - 247) * 256 + s + 108);
					} else if (g < 255) {
						var s = t.readUInt8();
						a.push(-(g - 251) * 256 - s - 108);
					} else a.push(t.readInt32BE() / 65536);
				}
			};
			return te(), p && i.closePath(), i;
		}
		constructor(...e) {
			super(...e), Os(this, "type", "CFF");
		}
	}, Ig = new U({
		originX: R,
		originY: R,
		type: new H(4),
		data: new fs((e) => e.parent.buflen - e._currentOffset)
	}), Lg = class extends Pg {
		getImageForSize(e) {
			for (let n = 0; n < this._font.sbix.imageTables.length; n++) {
				var t = this._font.sbix.imageTables[n];
				if (t.ppem >= e) break;
			}
			let n = t.imageOffsets, r = n[this.id], i = n[this.id + 1];
			return r === i ? null : (this._font.stream.pos = r, Ig.decode(this._font.stream, { buflen: i - r }));
		}
		render(e, t) {
			let n = this.getImageForSize(t);
			if (n != null) {
				let r = t / this._font.unitsPerEm;
				e.image(n.data, {
					height: t,
					x: n.originX,
					y: (this.bbox.minY - n.originY) * r
				});
			}
			this._font.sbix.flags.renderOutlines && super.render(e, t);
		}
		constructor(...e) {
			super(...e), Os(this, "type", "SBIX");
		}
	}, Rg = class {
		constructor(e, t) {
			this.glyph = e, this.color = t;
		}
	}, zg = class extends vg {
		_getBBox() {
			let e = new dm();
			for (let t = 0; t < this.layers.length; t++) {
				let n = this.layers[t].glyph.bbox;
				e.addPoint(n.minX, n.minY), e.addPoint(n.maxX, n.maxY);
			}
			return e;
		}
		get layers() {
			let e = this._font.CPAL, t = this._font.COLR, n = 0, r = t.baseGlyphRecord.length - 1;
			for (; n <= r;) {
				let e = n + r >> 1;
				var i = t.baseGlyphRecord[e];
				if (this.id < i.gid) r = e - 1;
				else if (this.id > i.gid) n = e + 1;
				else {
					var a = i;
					break;
				}
			}
			if (a == null) {
				var o = this._font._getBaseGlyph(this.id), s = {
					red: 0,
					green: 0,
					blue: 0,
					alpha: 255
				};
				return [new Rg(o, s)];
			}
			let c = [];
			for (let n = a.firstLayerIndex; n < a.firstLayerIndex + a.numLayers; n++) {
				var i = t.layerRecords[n], s = e.colorRecords[i.paletteIndex], o = this._font._getBaseGlyph(i.gid);
				c.push(new Rg(o, s));
			}
			return c;
		}
		render(e, t) {
			for (let { glyph: n, color: r } of this.layers) e.fillColor([
				r.red,
				r.green,
				r.blue
			], r.alpha / 255 * 100), n.render(e, t);
		}
		constructor(...e) {
			super(...e), Os(this, "type", "COLR");
		}
	}, Bg = 32768, Vg = 4095, Hg = 32768, Ug = 16384, Wg = 8192, Gg = 4095, Kg = 128, qg = 127, Jg = 128, Yg = 64, Xg = 63, Zg = class {
		normalizeCoords(e) {
			let t = [];
			for (var n = 0; n < this.font.fvar.axis.length; n++) {
				let r = this.font.fvar.axis[n];
				e[n] < r.defaultValue ? t.push((e[n] - r.defaultValue + 2 ** -52) / (r.defaultValue - r.minValue + 2 ** -52)) : t.push((e[n] - r.defaultValue + 2 ** -52) / (r.maxValue - r.defaultValue + 2 ** -52));
			}
			if (this.font.avar) for (var n = 0; n < this.font.avar.segment.length; n++) {
				let e = this.font.avar.segment[n];
				for (let r = 0; r < e.correspondence.length; r++) {
					let i = e.correspondence[r];
					if (r >= 1 && t[n] < i.fromCoord) {
						let a = e.correspondence[r - 1];
						t[n] = ((t[n] - a.fromCoord) * (i.toCoord - a.toCoord) + 2 ** -52) / (i.fromCoord - a.fromCoord + 2 ** -52) + a.toCoord;
						break;
					}
				}
			}
			return t;
		}
		transformPoints(e, t) {
			if (!this.font.fvar || !this.font.gvar) return;
			let { gvar: n } = this.font;
			if (e >= n.glyphCount) return;
			let r = n.offsets[e];
			if (r === n.offsets[e + 1]) return;
			let { stream: i } = this.font;
			if (i.pos = r, i.pos >= i.length) return;
			let a = i.readUInt16BE(), o = r + i.readUInt16BE();
			if (a & Bg) {
				var s = i.pos;
				i.pos = o;
				var c = this.decodePoints();
				o = i.pos, i.pos = s;
			}
			let l = t.map((e) => e.copy());
			a &= Vg;
			for (let e = 0; e < a; e++) {
				let e = i.readUInt16BE(), r = i.readUInt16BE();
				if (r & Hg) {
					var u = [];
					for (let e = 0; e < n.axisCount; e++) u.push(i.readInt16BE() / 16384);
				} else {
					if ((r & Gg) >= n.globalCoordCount) throw Error("Invalid gvar table");
					var u = n.globalCoords[r & Gg];
				}
				if (r & Ug) {
					var d = [];
					for (let e = 0; e < n.axisCount; e++) d.push(i.readInt16BE() / 16384);
					var f = [];
					for (let e = 0; e < n.axisCount; e++) f.push(i.readInt16BE() / 16384);
				}
				let a = this.tupleFactor(r, u, d, f);
				if (a === 0) {
					o += e;
					continue;
				}
				var s = i.pos;
				if (i.pos = o, r & Wg) var p = this.decodePoints();
				else var p = c;
				let h = p.length === 0 ? t.length : p.length, g = this.decodeDeltas(h), _ = this.decodeDeltas(h);
				if (p.length === 0) for (let e = 0; e < t.length; e++) {
					var m = t[e];
					m.x += Math.round(g[e] * a), m.y += Math.round(_[e] * a);
				}
				else {
					let e = l.map((e) => e.copy()), n = t.map(() => !1);
					for (let r = 0; r < p.length; r++) {
						let i = p[r];
						if (i < t.length) {
							let t = e[i];
							n[i] = !0, t.x += g[r] * a, t.y += _[r] * a;
						}
					}
					this.interpolateMissingDeltas(e, l, n);
					for (let n = 0; n < t.length; n++) {
						let r = e[n].x - l[n].x, i = e[n].y - l[n].y;
						t[n].x = Math.round(t[n].x + r), t[n].y = Math.round(t[n].y + i);
					}
				}
				o += e, i.pos = s;
			}
		}
		decodePoints() {
			let e = this.font.stream, t = e.readUInt8();
			t & Kg && (t = (t & qg) << 8 | e.readUInt8());
			let n = new Uint16Array(t), r = 0, i = 0;
			for (; r < t;) {
				let a = e.readUInt8(), o = (a & qg) + 1, s = a & Kg ? e.readUInt16 : e.readUInt8;
				for (let a = 0; a < o && r < t; a++) i += s.call(e), n[r++] = i;
			}
			return n;
		}
		decodeDeltas(e) {
			let t = this.font.stream, n = 0, r = new Int16Array(e);
			for (; n < e;) {
				let i = t.readUInt8(), a = (i & Xg) + 1;
				if (i & Jg) n += a;
				else {
					let o = i & Yg ? t.readInt16BE : t.readInt8;
					for (let i = 0; i < a && n < e; i++) r[n++] = o.call(t);
				}
			}
			return r;
		}
		tupleFactor(e, t, n, r) {
			let i = this.normalizedCoords, { gvar: a } = this.font, o = 1;
			for (let s = 0; s < a.axisCount; s++) if (t[s] !== 0) {
				if (i[s] === 0) return 0;
				if ((e & Ug) === 0) {
					if (i[s] < Math.min(0, t[s]) || i[s] > Math.max(0, t[s])) return 0;
					o = (o * i[s] + 2 ** -52) / (t[s] + 2 ** -52);
				} else if (i[s] < n[s] || i[s] > r[s]) return 0;
				else o = i[s] < t[s] ? o * (i[s] - n[s] + 2 ** -52) / (t[s] - n[s] + 2 ** -52) : o * (r[s] - i[s] + 2 ** -52) / (r[s] - t[s] + 2 ** -52);
			}
			return o;
		}
		interpolateMissingDeltas(e, t, n) {
			if (e.length === 0) return;
			let r = 0;
			for (; r < e.length;) {
				let i = r, a = r, o = e[a];
				for (; !o.endContour;) o = e[++a];
				for (; r <= a && !n[r];) r++;
				if (r > a) continue;
				let s = r, c = r;
				for (r++; r <= a;) n[r] && (this.deltaInterpolate(c + 1, r - 1, c, r, t, e), c = r), r++;
				c === s ? this.deltaShift(i, a, c, t, e) : (this.deltaInterpolate(c + 1, a, c, s, t, e), s > 0 && this.deltaInterpolate(i, s - 1, c, s, t, e)), r = a + 1;
			}
		}
		deltaInterpolate(e, t, n, r, i, a) {
			if (e > t) return;
			let o = ["x", "y"];
			for (let c = 0; c < o.length; c++) {
				let l = o[c];
				if (i[n][l] > i[r][l]) {
					var s = n;
					n = r, r = s;
				}
				let u = i[n][l], d = i[r][l], f = a[n][l], p = a[r][l];
				if (u !== d || f === p) {
					let n = u === d ? 0 : (p - f) / (d - u);
					for (let r = e; r <= t; r++) {
						let e = i[r][l];
						e <= u ? e += f - u : e >= d ? e += p - d : e = f + (e - u) * n, a[r][l] = e;
					}
				}
			}
		}
		deltaShift(e, t, n, r, i) {
			let a = i[n].x - r[n].x, o = i[n].y - r[n].y;
			if (a !== 0 || o !== 0) for (let r = e; r <= t; r++) r !== n && (i[r].x += a, i[r].y += o);
		}
		getAdvanceAdjustment(e, t) {
			let n, r;
			if (t.advanceWidthMapping) {
				let i = e;
				i >= t.advanceWidthMapping.mapCount && (i = t.advanceWidthMapping.mapCount - 1), t.advanceWidthMapping.entryFormat, {outerIndex: n, innerIndex: r} = t.advanceWidthMapping.mapData[i];
			} else n = 0, r = e;
			return this.getDelta(t.itemVariationStore, n, r);
		}
		getDelta(e, t, n) {
			if (t >= e.itemVariationData.length) return 0;
			let r = e.itemVariationData[t];
			if (n >= r.deltaSets.length) return 0;
			let i = r.deltaSets[n], a = this.getBlendVector(e, t), o = 0;
			for (let e = 0; e < r.regionIndexCount; e++) o += i.deltas[e] * a[e];
			return o;
		}
		getBlendVector(e, t) {
			let n = e.itemVariationData[t];
			if (this.blendVectors.has(n)) return this.blendVectors.get(n);
			let r = this.normalizedCoords, i = [];
			for (let t = 0; t < n.regionIndexCount; t++) {
				let a = 1, o = n.regionIndexes[t], s = e.variationRegionList.variationRegions[o];
				for (let e = 0; e < s.length; e++) {
					let t = s[e], n;
					n = t.startCoord > t.peakCoord || t.peakCoord > t.endCoord || t.startCoord < 0 && t.endCoord > 0 && t.peakCoord !== 0 || t.peakCoord === 0 ? 1 : r[e] < t.startCoord || r[e] > t.endCoord ? 0 : r[e] === t.peakCoord ? 1 : r[e] < t.peakCoord ? (r[e] - t.startCoord + 2 ** -52) / (t.peakCoord - t.startCoord + 2 ** -52) : (t.endCoord - r[e] + 2 ** -52) / (t.endCoord - t.peakCoord + 2 ** -52), a *= n;
				}
				i[t] = a;
			}
			return this.blendVectors.set(n, i), i;
		}
		constructor(e, t) {
			this.font = e, this.normalizedCoords = this.normalizeCoords(t), this.blendVectors = /* @__PURE__ */ new Map();
		}
	}, Promise.resolve(), Qg = class {
		includeGlyph(e) {
			return typeof e == "object" && (e = e.id), this.mapping[e] ?? (this.glyphs.push(e), this.mapping[e] = this.glyphs.length - 1), this.mapping[e];
		}
		constructor(e) {
			this.font = e, this.glyphs = [], this.mapping = {}, this.includeGlyph(0);
		}
	}, $g = 1, e_ = 2, t_ = 4, n_ = 8, r_ = 16, i_ = 32, a_ = class {
		static size(e) {
			return e >= 0 && e <= 255 ? 1 : 2;
		}
		static encode(e, t) {
			t >= 0 && t <= 255 ? e.writeUInt8(t) : e.writeInt16BE(t);
		}
	}, o_ = new U({
		numberOfContours: B,
		xMin: B,
		yMin: B,
		xMax: B,
		yMax: B,
		endPtsOfContours: new V(R, "numberOfContours"),
		instructions: new V(L, R),
		flags: new V(L, 0),
		xPoints: new V(a_, 0),
		yPoints: new V(a_, 0)
	}), s_ = class {
		encodeSimple(e, t = []) {
			let n = [], r = [], i = [], a = [], o = 0, s = 0, c = 0, l = 0, u = 0;
			for (let t = 0; t < e.commands.length; t++) {
				let d = e.commands[t];
				for (let n = 0; n < d.args.length; n += 2) {
					let f = d.args[n], p = d.args[n + 1], m = 0;
					if (d.command === "quadraticCurveTo" && n === 2) {
						let n = e.commands[t + 1];
						if (n && n.command === "quadraticCurveTo") {
							let e = (s + n.args[0]) / 2, t = (c + n.args[1]) / 2;
							if (f === e && p === t) continue;
						}
					}
					(d.command !== "quadraticCurveTo" || n !== 0) && (m |= $g), m = this._encodePoint(f, s, r, m, e_, r_), m = this._encodePoint(p, c, i, m, t_, i_), m === l && o < 255 ? (a[a.length - 1] |= n_, o++) : (o > 0 && (a.push(o), o = 0), a.push(m), l = m), s = f, c = p, u++;
				}
				d.command === "closePath" && n.push(u - 1);
			}
			e.commands.length > 1 && e.commands[e.commands.length - 1].command !== "closePath" && n.push(u - 1);
			let d = e.bbox, f = {
				numberOfContours: n.length,
				xMin: d.minX,
				yMin: d.minY,
				xMax: d.maxX,
				yMax: d.maxY,
				endPtsOfContours: n,
				instructions: t,
				flags: a,
				xPoints: r,
				yPoints: i
			}, p = o_.size(f), m = 4 - p % 4, h = new Ro(p + m);
			return o_.encode(h, f), m !== 0 && h.fill(0, m), h.buffer;
		}
		_encodePoint(e, t, n, r, i, a) {
			let o = e - t;
			return e === t ? r |= a : (-255 <= o && o <= 255 && (r |= i, o < 0 ? o = -o : r |= a), n.push(o)), r;
		}
	}, c_ = class extends Qg {
		_addGlyph(e) {
			let t = this.font.getGlyph(e), n = t._decode(), r = this.font.loca.offsets[e], i = this.font.loca.offsets[e + 1], a = this.font._getTableStream("glyf");
			a.pos += r;
			let o = a.readBuffer(i - r);
			if (n && n.numberOfContours < 0) {
				o = new Uint8Array(o);
				let t = new DataView(o.buffer);
				for (let r of n.components) e = this.includeGlyph(r.glyphID), t.setUint16(r.pos, e);
			} else n && this.font._variationProcessor && (o = this.glyphEncoder.encodeSimple(t.path, n.instructions));
			return this.glyf.push(o), this.loca.offsets.push(this.offset), this.hmtx.metrics.push({
				advance: t.advanceWidth,
				bearing: t._getMetrics().leftBearing
			}), this.offset += o.length, this.glyf.length - 1;
		}
		encode() {
			this.glyf = [], this.offset = 0, this.loca = {
				offsets: [],
				version: this.font.loca.version
			}, this.hmtx = {
				metrics: [],
				bearings: []
			};
			let e = 0;
			for (; e < this.glyphs.length;) this._addGlyph(this.glyphs[e++]);
			let t = (0, Cl.default)(this.font.maxp);
			t.numGlyphs = this.glyf.length, this.loca.offsets.push(this.offset);
			let n = (0, Cl.default)(this.font.head);
			n.indexToLocFormat = this.loca.version;
			let r = (0, Cl.default)(this.font.hhea);
			return r.numberOfMetrics = this.hmtx.metrics.length, im.toBuffer({ tables: {
				head: n,
				hhea: r,
				loca: this.loca,
				maxp: t,
				"cvt ": this.font["cvt "],
				prep: this.font.prep,
				glyf: this.glyf,
				hmtx: this.hmtx,
				fpgm: this.font.fpgm
			} });
		}
		constructor(e) {
			super(e), this.glyphEncoder = new s_();
		}
	}, l_ = class extends Qg {
		subsetCharstrings() {
			this.charstrings = [];
			let e = {};
			for (let t of this.glyphs) {
				this.charstrings.push(this.cff.getCharString(t));
				let n = this.font.getGlyph(t);
				n.path;
				for (let t in n._usedGsubrs) e[t] = !0;
			}
			this.gsubrs = this.subsetSubrs(this.cff.globalSubrIndex, e);
		}
		subsetSubrs(e, t) {
			let n = [];
			for (let r = 0; r < e.length; r++) {
				let i = e[r];
				t[r] ? (this.cff.stream.pos = i.offset, n.push(this.cff.stream.readBuffer(i.length))) : n.push(new Uint8Array([11]));
			}
			return n;
		}
		subsetFontdict(e) {
			e.FDArray = [], e.FDSelect = {
				version: 0,
				fds: []
			};
			let t = {}, n = [], r = {};
			for (let i of this.glyphs) {
				let a = this.cff.fdForGlyph(i);
				if (a == null) continue;
				t[a] || (e.FDArray.push(Object.assign({}, this.cff.topDict.FDArray[a])), n.push({}), r[a] = e.FDArray.length - 1), t[a] = !0, e.FDSelect.fds.push(r[a]);
				let o = this.font.getGlyph(i);
				o.path;
				for (let e in o._usedSubrs) n[r[a]][e] = !0;
			}
			for (let t = 0; t < e.FDArray.length; t++) {
				let r = e.FDArray[t];
				delete r.FontName, r.Private && r.Private.Subrs && (r.Private = Object.assign({}, r.Private), r.Private.Subrs = this.subsetSubrs(r.Private.Subrs, n[t]));
			}
		}
		createCIDFontdict(e) {
			let t = {};
			for (let e of this.glyphs) {
				let n = this.font.getGlyph(e);
				n.path;
				for (let e in n._usedSubrs) t[e] = !0;
			}
			let n = Object.assign({}, this.cff.topDict.Private);
			return this.cff.topDict.Private && this.cff.topDict.Private.Subrs && (n.Subrs = this.subsetSubrs(this.cff.topDict.Private.Subrs, t)), e.FDArray = [{ Private: n }], e.FDSelect = {
				version: 3,
				nRanges: 1,
				ranges: [{
					first: 0,
					fd: 0
				}],
				sentinel: this.charstrings.length
			};
		}
		addString(e) {
			return e ? (this.strings ||= [], this.strings.push(e), xu.length + this.strings.length - 1) : null;
		}
		encode() {
			this.subsetCharstrings();
			let e = {
				version: this.charstrings.length > 255 ? 2 : 1,
				ranges: [{
					first: 1,
					nLeft: this.charstrings.length - 2
				}]
			}, t = Object.assign({}, this.cff.topDict);
			t.Private = null, t.charset = e, t.Encoding = null, t.CharStrings = this.charstrings;
			for (let e of [
				"version",
				"Notice",
				"Copyright",
				"FullName",
				"FamilyName",
				"Weight",
				"PostScript",
				"BaseFontName",
				"FontName"
			]) t[e] = this.addString(this.cff.string(t[e]));
			t.ROS = [
				this.addString("Adobe"),
				this.addString("Identity"),
				0
			], t.CIDCount = this.charstrings.length, this.cff.isCIDFont ? this.subsetFontdict(t) : this.createCIDFontdict(t);
			let n = {
				version: 1,
				hdrSize: this.cff.hdrSize,
				offSize: 4,
				header: this.cff.header,
				nameIndex: [this.cff.postscriptName],
				topDictIndex: [t],
				stringIndex: this.strings,
				globalSubrIndex: this.gsubrs
			};
			return Dd.toBuffer(n);
		}
		constructor(e) {
			if (super(e), this.cff = this.font["CFF "], !this.cff) throw Error("Not a CFF Font");
		}
	}, u_ = class e {
		static probe(e) {
			let t = am.decode(e.slice(0, 4));
			return t === "true" || t === "OTTO" || t === "\0\0\0";
		}
		setDefaultLanguage(e = null) {
			this.defaultLanguage = e;
		}
		_getTable(e) {
			if (!(e.tag in this._tables)) try {
				this._tables[e.tag] = this._decodeTable(e);
			} catch {}
			return this._tables[e.tag];
		}
		_getTableStream(e) {
			let t = this.directory.tables[e];
			return t ? (this.stream.pos = t.offset, this.stream) : null;
		}
		_decodeDirectory() {
			return this.directory = im.decode(this.stream, { _startOffset: 0 });
		}
		_decodeTable(e) {
			let t = this.stream.pos, n = this._getTableStream(e.tag), r = tm[e.tag].decode(n, this, e.length);
			return this.stream.pos = t, r;
		}
		getName(e, t = this.defaultLanguage || Ol) {
			let n = this.name && this.name.records[e];
			return n && (n[t] || n[this.defaultLanguage] || n[Ol] || n.en || n[Object.keys(n)[0]]) || null;
		}
		get postscriptName() {
			return this.getName("postscriptName");
		}
		get fullName() {
			return this.getName("fullName");
		}
		get familyName() {
			return this.getName("fontFamily");
		}
		get subfamilyName() {
			return this.getName("fontSubfamily");
		}
		get copyright() {
			return this.getName("copyright");
		}
		get version() {
			return this.getName("version");
		}
		get ascent() {
			return this.hhea.ascent;
		}
		get descent() {
			return this.hhea.descent;
		}
		get lineGap() {
			return this.hhea.lineGap;
		}
		get underlinePosition() {
			return this.post.underlinePosition;
		}
		get underlineThickness() {
			return this.post.underlineThickness;
		}
		get italicAngle() {
			return this.post.italicAngle;
		}
		get capHeight() {
			let e = this["OS/2"];
			return e ? e.capHeight : this.ascent;
		}
		get xHeight() {
			let e = this["OS/2"];
			return e ? e.xHeight : 0;
		}
		get numGlyphs() {
			return this.maxp.numGlyphs;
		}
		get unitsPerEm() {
			return this.head.unitsPerEm;
		}
		get bbox() {
			return Object.freeze(new dm(this.head.xMin, this.head.yMin, this.head.xMax, this.head.yMax));
		}
		get _cmapProcessor() {
			return new cm(this.cmap);
		}
		get characterSet() {
			return this._cmapProcessor.getCharacterSet();
		}
		hasGlyphForCodePoint(e) {
			return !!this._cmapProcessor.lookup(e);
		}
		glyphForCodePoint(e) {
			return this.getGlyph(this._cmapProcessor.lookup(e), [e]);
		}
		glyphsForString(e) {
			let t = [], n = e.length, r = 0, i = -1, a = -1;
			for (; r <= n;) {
				let o = 0, s = 0;
				if (r < n) {
					if (o = e.charCodeAt(r++), 55296 <= o && o <= 56319 && r < n) {
						let t = e.charCodeAt(r);
						56320 <= t && t <= 57343 && (r++, o = ((o & 1023) << 10) + (t & 1023) + 65536);
					}
					s = +(65024 <= o && o <= 65039 || 917760 <= o && o <= 917999);
				} else r++;
				a === 0 && s === 1 ? t.push(this.getGlyph(this._cmapProcessor.lookup(i, o), [i, o])) : a === 0 && s === 0 && t.push(this.glyphForCodePoint(i)), i = o, a = s;
			}
			return t;
		}
		get _layoutEngine() {
			return new mg(this);
		}
		layout(e, t, n, r, i) {
			return this._layoutEngine.layout(e, t, n, r, i);
		}
		stringsForGlyph(e) {
			return this._layoutEngine.stringsForGlyph(e);
		}
		get availableFeatures() {
			return this._layoutEngine.getAvailableFeatures();
		}
		getAvailableFeatures(e, t) {
			return this._layoutEngine.getAvailableFeatures(e, t);
		}
		_getBaseGlyph(e, t = []) {
			return this._glyphs[e] || (this.directory.tables.glyf ? this._glyphs[e] = new Pg(e, t, this) : (this.directory.tables["CFF "] || this.directory.tables.CFF2) && (this._glyphs[e] = new Fg(e, t, this))), this._glyphs[e] || null;
		}
		getGlyph(e, t = []) {
			return this._glyphs[e] || (this.directory.tables.sbix ? this._glyphs[e] = new Lg(e, t, this) : this.directory.tables.COLR && this.directory.tables.CPAL ? this._glyphs[e] = new zg(e, t, this) : this._getBaseGlyph(e, t)), this._glyphs[e] || null;
		}
		createSubset() {
			return this.directory.tables["CFF "] ? new l_(this) : new c_(this);
		}
		get variationAxes() {
			let e = {};
			if (!this.fvar) return e;
			for (let t of this.fvar.axis) e[t.axisTag.trim()] = {
				name: t.name.en,
				min: t.minValue,
				default: t.defaultValue,
				max: t.maxValue
			};
			return e;
		}
		get namedVariations() {
			let e = {};
			if (!this.fvar) return e;
			for (let t of this.fvar.instance) {
				let n = {};
				for (let e = 0; e < this.fvar.axis.length; e++) {
					let r = this.fvar.axis[e];
					n[r.axisTag.trim()] = t.coord[e];
				}
				e[t.name.en] = n;
			}
			return e;
		}
		getVariation(t) {
			if (!(this.directory.tables.fvar && (this.directory.tables.gvar && this.directory.tables.glyf || this.directory.tables.CFF2))) throw Error("Variations require a font with the fvar, gvar and glyf, or CFF2 tables.");
			if (typeof t == "string" && (t = this.namedVariations[t]), typeof t != "object") throw Error("Variation settings must be either a variation name or settings object.");
			let n = this.fvar.axis.map((e, n) => {
				let r = e.axisTag.trim();
				return r in t ? Math.max(e.minValue, Math.min(e.maxValue, t[r])) : e.defaultValue;
			}), r = new Mo(this.stream.buffer);
			r.pos = this._directoryPos;
			let i = new e(r, n);
			return i._tables = this._tables, i;
		}
		get _variationProcessor() {
			if (!this.fvar) return null;
			let e = this.variationCoords;
			return !e && !this.CFF2 ? null : (e ||= this.fvar.axis.map((e) => e.defaultValue), new Zg(this, e));
		}
		getFont(e) {
			return this.getVariation(e);
		}
		constructor(e, t = null) {
			Os(this, "type", "TTF"), this.defaultLanguage = null, this.stream = e, this.variationCoords = t, this._directoryPos = this.stream.pos, this._tables = {}, this._glyphs = {}, this._decodeDirectory();
			for (let e in this.directory.tables) {
				let t = this.directory.tables[e];
				tm[e] && t.length > 0 && Object.defineProperty(this, e, { get: this._getTable.bind(this, t) });
			}
		}
	}, ks([wc], u_.prototype, "bbox", null), ks([wc], u_.prototype, "_cmapProcessor", null), ks([wc], u_.prototype, "characterSet", null), ks([wc], u_.prototype, "_layoutEngine", null), ks([wc], u_.prototype, "variationAxes", null), ks([wc], u_.prototype, "namedVariations", null), ks([wc], u_.prototype, "_variationProcessor", null), d_ = new U({
		tag: new H(4),
		offset: new G(z, "void", { type: "global" }),
		compLength: z,
		length: z,
		origChecksum: z
	}), f_ = new U({
		tag: new H(4),
		flavor: z,
		length: z,
		numTables: R,
		reserved: new _s(R),
		totalSfntSize: z,
		majorVersion: R,
		minorVersion: R,
		metaOffset: z,
		metaLength: z,
		metaOrigLength: z,
		privOffset: z,
		privLength: z,
		tables: new V(d_, "numTables")
	}), f_.process = function() {
		let e = {};
		for (let t of this.tables) e[t.tag] = t;
		this.tables = e;
	}, p_ = f_, m_ = class extends u_ {
		static probe(e) {
			return am.decode(e.slice(0, 4)) === "wOFF";
		}
		_decodeDirectory() {
			this.directory = p_.decode(this.stream, { _startOffset: 0 });
		}
		_getTableStream(e) {
			let t = this.directory.tables[e];
			if (t) {
				if (this.stream.pos = t.offset, t.compLength < t.length) {
					this.stream.pos += 2;
					let e = new Uint8Array(t.length), n = (0, wl.default)(this.stream.readBuffer(t.compLength - 2), e);
					return new Mo(n);
				}
				return this.stream;
			}
			return null;
		}
		constructor(...e) {
			super(...e), Os(this, "type", "WOFF");
		}
	}, h_ = class extends Pg {
		_decode() {
			return this._font._transformedGlyphs[this.id];
		}
		_getCBox() {
			return this.path.bbox;
		}
		constructor(...e) {
			super(...e), Os(this, "type", "WOFF2");
		}
	}, g_ = { decode(e) {
		let t = 0, n = [
			0,
			1,
			2,
			3,
			4
		];
		for (let r = 0; r < n.length; r++) {
			n[r];
			let i = e.readUInt8();
			if (t & 0xe0000000) throw Error("Overflow");
			if (t = t << 7 | i & 127, !(i & 128)) return t;
		}
		throw Error("Bad base 128 number");
	} }, __ = /* @__PURE__ */ "cmap.head.hhea.hmtx.maxp.name.OS/2.post.cvt .fpgm.glyf.loca.prep.CFF .VORG.EBDT.EBLC.gasp.hdmx.kern.LTSH.PCLT.VDMX.vhea.vmtx.BASE.GDEF.GPOS.GSUB.EBSC.JSTF.MATH.CBDT.CBLC.COLR.CPAL.SVG .sbix.acnt.avar.bdat.bloc.bsln.cvar.fdsc.feat.fmtx.fvar.gvar.hsty.just.lcar.mort.morx.opbd.prop.trak.Zapf.Silf.Glat.Gloc.Feat.Sill".split("."), v_ = new U({
		flags: L,
		customTag: new hs(new H(4), (e) => (e.flags & 63) == 63),
		tag: (e) => e.customTag || __[e.flags & 63],
		length: g_,
		transformVersion: (e) => e.flags >>> 6 & 3,
		transformed: (e) => e.tag === "glyf" || e.tag === "loca" ? e.transformVersion === 0 : e.transformVersion !== 0,
		transformLength: new hs(g_, (e) => e.transformed)
	}), y_ = new U({
		tag: new H(4),
		flavor: z,
		length: z,
		numTables: R,
		reserved: new _s(R),
		totalSfntSize: z,
		totalCompressedSize: z,
		majorVersion: R,
		minorVersion: R,
		metaOffset: z,
		metaLength: z,
		metaOrigLength: z,
		privOffset: z,
		privLength: z,
		tables: new V(v_, "numTables")
	}), y_.process = function() {
		let e = {};
		for (let t = 0; t < this.tables.length; t++) {
			let n = this.tables[t];
			e[n.tag] = n;
		}
		return this.tables = e;
	}, b_ = y_, x_ = class extends u_ {
		static probe(e) {
			return am.decode(e.slice(0, 4)) === "wOF2";
		}
		_decodeDirectory() {
			this.directory = b_.decode(this.stream), this._dataPos = this.stream.pos;
		}
		_decompress() {
			if (!this._decompressed) {
				this.stream.pos = this._dataPos;
				let e = this.stream.readBuffer(this.directory.totalCompressedSize), t = 0;
				for (let e in this.directory.tables) {
					let n = this.directory.tables[e];
					n.offset = t, t += n.transformLength == null ? n.length : n.transformLength;
				}
				let n = (0, Tl.default)(e, t);
				if (!n) throw Error("Error decoding compressed data in WOFF2");
				this.stream = new Mo(n), this._decompressed = !0;
			}
		}
		_decodeTable(e) {
			return this._decompress(), super._decodeTable(e);
		}
		_getBaseGlyph(e, t = []) {
			if (!this._glyphs[e]) return this.directory.tables.glyf && this.directory.tables.glyf.transformed ? (this._transformedGlyphs || this._transformGlyfTable(), this._glyphs[e] = new h_(e, t, this)) : super._getBaseGlyph(e, t);
		}
		_transformGlyfTable() {
			this._decompress(), this.stream.pos = this.directory.tables.glyf.offset;
			let e = C_.decode(this.stream), t = [];
			for (let r = 0; r < e.numGlyphs; r++) {
				let r = {}, i = e.nContours.readInt16BE();
				if (r.numberOfContours = i, i > 0) {
					let t = [], n = 0;
					for (let r = 0; r < i; r++) {
						let r = _l(e.nPoints);
						n += r, t.push(n);
					}
					r.points = yl(e.flags, e.glyphs, n);
					for (let e = 0; e < i; e++) r.points[t[e] - 1].endContour = !0;
					_l(e.glyphs);
				} else if (i < 0 && Pg.prototype._decodeComposite.call({ _font: this }, r, e.composites)) var n = _l(e.glyphs);
				t.push(r);
			}
			this._transformedGlyphs = t;
		}
		constructor(...e) {
			super(...e), Os(this, "type", "WOFF2");
		}
	}, S_ = class {
		decode(e, t) {
			return new Mo(this._buf.decode(e, t));
		}
		constructor(e) {
			this.length = e, this._buf = new fs(e);
		}
	}, C_ = new U({
		version: z,
		numGlyphs: R,
		indexFormat: R,
		nContourStreamSize: z,
		nPointsStreamSize: z,
		flagStreamSize: z,
		glyphStreamSize: z,
		compositeStreamSize: z,
		bboxStreamSize: z,
		instructionStreamSize: z,
		nContours: new S_("nContourStreamSize"),
		nPoints: new S_("nPointsStreamSize"),
		flags: new S_("flagStreamSize"),
		glyphs: new S_("glyphStreamSize"),
		composites: new S_("compositeStreamSize"),
		bboxes: new S_("bboxStreamSize"),
		instructions: new S_("instructionStreamSize")
	}), w_ = 253, T_ = 254, E_ = 255, D_ = 253, O_ = new W(z, {
		65536: {
			numFonts: z,
			offsets: new V(z, "numFonts")
		},
		131072: {
			numFonts: z,
			offsets: new V(z, "numFonts"),
			dsigTag: z,
			dsigLength: z,
			dsigOffset: z
		}
	}), k_ = class {
		static probe(e) {
			return am.decode(e.slice(0, 4)) === "ttcf";
		}
		getFont(e) {
			for (let t of this.header.offsets) {
				let n = new Mo(this.stream.buffer);
				n.pos = t;
				let r = new u_(n);
				if (r.postscriptName === e || r.postscriptName instanceof Uint8Array && e instanceof Uint8Array && r.postscriptName.every((t, n) => e[n] === t)) return r;
			}
			return null;
		}
		get fonts() {
			let e = [];
			for (let t of this.header.offsets) {
				let n = new Mo(this.stream.buffer);
				n.pos = t, e.push(new u_(n));
			}
			return e;
		}
		constructor(e) {
			if (Os(this, "type", "TTC"), this.stream = e, e.readString(4) !== "ttcf") throw Error("Not a TrueType collection");
			this.header = O_.decode(e);
		}
	}, A_ = new H(L), new U({
		len: z,
		buf: new fs("len")
	}), j_ = new U({
		id: R,
		nameOffset: B,
		attr: L,
		dataOffset: Wo,
		handle: z
	}), M_ = new U({
		name: new H(4),
		maxTypeIndex: R,
		refList: new G(R, new V(j_, (e) => e.maxTypeIndex + 1), { type: "parent" })
	}), N_ = new U({
		length: R,
		types: new V(M_, (e) => e.length + 1)
	}), P_ = new U({
		reserved: new _s(L, 24),
		typeList: new G(R, N_),
		nameListOffset: new G(R, "void")
	}), F_ = new U({
		dataOffset: z,
		map: new G(z, P_),
		dataLength: z,
		mapLength: z
	}), I_ = class {
		static probe(e) {
			let t = new Mo(e);
			try {
				var n = F_.decode(t);
			} catch {
				return !1;
			}
			for (let e of n.map.typeList.types) if (e.name === "sfnt") return !0;
			return !1;
		}
		getFont(e) {
			if (!this.sfnt) return null;
			for (let t of this.sfnt.refList) {
				let n = this.header.dataOffset + t.dataOffset + 4, r = new Mo(this.stream.buffer.slice(n)), i = new u_(r);
				if (i.postscriptName === e || i.postscriptName instanceof Uint8Array && e instanceof Uint8Array && i.postscriptName.every((t, n) => e[n] === t)) return i;
			}
			return null;
		}
		get fonts() {
			let e = [];
			for (let t of this.sfnt.refList) {
				let n = this.header.dataOffset + t.dataOffset + 4, r = new Mo(this.stream.buffer.slice(n));
				e.push(new u_(r));
			}
			return e;
		}
		constructor(e) {
			Os(this, "type", "DFont"), this.stream = e, this.header = F_.decode(this.stream);
			for (let e of this.header.map.typeList.types) {
				for (let t of e.refList) t.nameOffset >= 0 ? (this.stream.pos = t.nameOffset + this.header.map.nameListOffset, t.name = A_.decode(this.stream)) : t.name = null;
				e.name === "sfnt" && (this.sfnt = e);
			}
		}
	}, xc(u_), xc(m_), xc(x_), xc(k_), xc(I_);
})), R_ = [
	{
		id: "serif",
		name: "端末の明朝 / Serif",
		category: "端末",
		min: 100,
		max: 900
	},
	{
		id: "sans-serif",
		name: "端末のゴシック / Sans",
		category: "端末",
		min: 100,
		max: 900
	},
	...Na
], z_ = new Map(Na.map((e) => [e.id, e.hash])), B_ = new Set(R_.slice(2).map((e) => e.id)), V_ = (e) => e === "serif" || e === "sans-serif", H_ = (e) => V_(e) ? e : "\"sss_" + e + "\", serif", U_ = (e) => /^[\p{Script=Latin}\x20-\x7e]/u.test(e);
function W_(e, t) {
	return U_(t) ? e.latin : e.ja;
}
var G_ = /* @__PURE__ */ new Map(), K_ = /* @__PURE__ */ new Map(), q_ = /* @__PURE__ */ new Map(), J_ = /* @__PURE__ */ new Map();
function Y_(e) {
	return V_(e) || K_.has(e);
}
function X_(e, t = []) {
	let n = /* @__PURE__ */ new Set([...t, ...e.flatMap((e) => s1(e).map((e) => e.id))]);
	for (let e of n) J_.set(e, (J_.get(e) ?? 0) + 1);
	return () => {
		for (let e of n) {
			let t = J_.get(e) ?? 0;
			t <= 1 ? J_.delete(e) : J_.set(e, t - 1);
		}
	};
}
function Z_() {
	let e = 0, t = 0;
	for (let [n, r] of [...q_].reverse()) J_.has(n) || (e += r.size, (++t > 8 || e > 41943040) && (document.fonts.delete(r.face), q_.delete(n), K_.delete(n), G_.delete(n)));
}
var Q_ = /* @__PURE__ */ new Map(), $_ = 0, e1 = () => {
	$_++, window.dispatchEvent(new Event("sss-fonts"));
}, t1;
async function n1(e, t, n = !1) {
	let r = await (t1 ??= new Promise((e, t) => {
		let n = indexedDB.open("story-showcase-studio:fonts:staging:v9", 1);
		n.onupgradeneeded = () => {
			n.result.createObjectStore("bytes"), n.result.createObjectStore("faces");
		}, n.onsuccess = () => e(n.result), n.onerror = () => t(n.error);
	}));
	return new Promise((i, a) => {
		let o = r.transaction(e, n ? "readwrite" : "readonly"), s = t(o.objectStore(e));
		o.oncomplete = () => i(s.result), o.onabort = () => a(o.error);
	});
}
var r1 = async (e) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", e)), (e) => e.toString(16).padStart(2, "0")).join("");
async function i1(e, t) {
	let { create: n } = await Promise.resolve().then(() => (L_(), vc)), r = n(new Uint8Array(t)), i = r.variationAxes.wght, a = i?.min ?? r["OS/2"].usWeightClass, o = i?.max ?? a, s = new FontFace("sss_" + e, t, { weight: a === o ? String(a) : a + " " + o });
	await s.load(), r.hasGlyphForCodePoint(32);
	let c = q_.get(e);
	return c && document.fonts.delete(c.face), document.fonts.add(s), q_.delete(e), q_.set(e, {
		face: s,
		size: t.byteLength
	}), Z_(), K_.set(e, (e) => {
		try {
			return r.hasGlyphForCodePoint(e);
		} catch {
			return !1;
		}
	}), {
		id: e,
		name: r.familyName || e,
		category: "持ち込み",
		min: a,
		max: o,
		rights: r.copyright || "権利者・利用条件は原本を確認"
	};
}
function a1(e, t = !1) {
	if (Y_(e)) {
		let t = q_.get(e);
		return t && (q_.delete(e), q_.set(e, t)), Promise.resolve();
	}
	if (Q_.has(e)) return Q_.get(e);
	if (G_.has(e) && !t) return Promise.resolve();
	G_.set(e, "書体を読み込み中…");
	let n = (async () => {
		try {
			let n;
			try {
				n = await n1("bytes", (t) => t.get(e));
			} catch {
				if (!B_.has(e)) throw Error("端末の書体を読み出せません");
			}
			let r = z_.get(e);
			n && r && await r1(n) !== r && (n = void 0);
			let i = !n && B_.has(e);
			if (i) {
				if (!navigator.onLine) throw Error("オフラインで未取得の書体です。接続後に再試行してください");
				let i = await fetch("/fonts/" + e + ".ttf", {
					cache: t ? "reload" : "default",
					signal: AbortSignal.timeout(3e4),
					redirect: "error"
				});
				if (!i.ok) throw Error("書体を取得できません");
				if (n = await i.arrayBuffer(), !r || await r1(n) !== r) throw Error("書体データの照合に失敗しました");
			}
			if (!n || !B_.has(e) && e !== "local_" + await r1(n)) throw Error("書体がありません。同じファイルを再導入してください");
			if (await i1(e, n), i) try {
				await n1("bytes", (t) => t.put(n, e), !0);
			} catch {
				G_.set(e, "端末にキャッシュできません");
			}
			G_.get(e)?.includes("読み込み中") && G_.delete(e);
		} catch (t) {
			G_.set(e, "読み込み失敗・代替表示 " + String(t));
		} finally {
			Q_.delete(e), e1();
		}
	})();
	return Q_.set(e, n), n;
}
var o1 = (e, t) => Array.from(t).every((t) => /[\s\u200d\ufe0e\ufe0f]/u.test(t) || K_.get(e)?.(t.codePointAt(0)) !== !1);
function s1(e) {
	let t = e.rich;
	if (!t) return [];
	let n = Ao(e.text + (e.decor?.around ?? "")).filter((e) => !/[\r\n]/.test(e.text)).map((e) => {
		let n = W_(t, e.text), r = t.weight;
		for (let i of t.runs) e.start >= i.start && e.end <= i.end && (n = i.font ?? n, r = i.weight ?? r);
		return {
			id: n,
			text: e.text,
			weight: r
		};
	});
	for (let e of t.rubies) n.push({
		id: e.font,
		text: e.reading,
		weight: 400
	});
	return n;
}
function c1(e) {
	let t = /* @__PURE__ */ new Set();
	for (let { id: n, text: r, weight: i } of s1(e)) {
		let e = R_.find((e) => e.id === n), a = e?.name ?? n;
		G_.has(n) && t.add(a + " " + G_.get(n)), e && (i < e.min || i > e.max) && t.add(a + " はウェイト " + i + " 非対応（近似または合成）"), o1(n, r) || t.add(a + " 未収録・代替候補「" + r + "」"), /[\u{E0100}-\u{E01EF}\uFE0F\u200D]|\p{Extended_Pictographic}/u.test(r) && t.add("異体字・絵文字は端末の代替字形を確認してください");
	}
	return [...t];
}
async function l1(e, t = !1) {
	let n = new Set(e.flatMap((e) => s1(e).map((e) => e.id))), r = X_(e);
	try {
		for (let e of n) await a1(e, t);
		return await document.fonts.ready, [...new Set(e.flatMap(c1))];
	} finally {
		r();
	}
}
// src/editor/type/layout.ts
var u1 = /^[、。，．,.:;!?！？：；・ー〜…‥）］｝〉》」』】〕〗〙〛’”ぁぃぅぇぉっゃゅょァィゥェォッャュョヵヶゝゞ々)\]}]/, d1 = /[（［｛〈《「『【〔〖〘〚‘“(\[{]$/, f1 = Object.fromEntries(Array.from("、。，．：；！？…‥（）｛｝〔〕【】《》〈〉「」『』［］", (e, t) => [e, "︑︒︐︒︓︔︕︖︙︰︵︶︷︸︹︺︻︼︽︾︿﹀﹁﹂﹃﹄﹇﹈"[t]])), p1;
function m1(e, t) {
	e.canvas.lang !== "ja" && (e.canvas.lang = "ja"), e.font = t.font, e.fontKerning = "normal", "letterSpacing" in e && (e.letterSpacing = t.spacing + "px");
}
function h1(e) {
	return p1 ??= document.createElement("canvas").getContext("2d"), m1(p1, e), p1.measureText(e.text).width;
}
var g1 = (e) => Math.PI * e / 180;
function _1(e, t, n) {
	let r = t.vertical, i = t.path !== "標準" && !r && !t.rubies.length && !e.text.includes("\n"), a = e.textScale ?? 1, o = e.w / a, s = e.h / a, c = r ? s : o, l = t.tracking, u = [], d = Ao(e.text), f = [], p = new Map(t.tcy.map((e) => [e.start, e.end])), m = new Map(t.rubies.map((e) => [e.start, e])), h = new Set(t.rubies.flatMap((e) => [e.start, e.end]));
	for (let e = 0; e < d.length; e++) {
		let a = d[e], o = t.runs.filter((e) => e.start <= a.start && e.end > a.start), s = Object.assign({}, ...o), u = a.text, m = a.end, g = !1, _ = !1, v = 0, y = s.font ?? W_(t, u), b = n * (s.size ?? 1);
		if (r) {
			let n = p.get(a.start);
			if (n) for (g = !0; m < n;) u += d[++e].text, m = d[e].end;
			else /^\d$/.test(u) && /^\d$/.test(d[e + 1]?.text) && !/^\d$/.test(d[e - 1]?.text) && !/^\d$/.test(d[e + 2]?.text) && !h.has(m) && !p.has(m) && !t.runs.some((e) => e.start === m || e.end === m) ? (g = !0, u += d[++e].text, m = d[e].end) : f1[u] && o1(y, f1[u]) ? u = f1[u] : (U_(u) || /[ー〜～―—]/.test(u) || f1[u]) && (v = 90, _ = !0);
		}
		let x = {
			text: u,
			start: a.start,
			end: m,
			x: 0,
			y: 0,
			size: b,
			font: (s.italic ? "italic " : "") + (s.weight ?? t.weight) + " " + b + "px " + H_(y),
			angle: v,
			spacing: r || i ? 0 : l,
			sx: t.scaleX,
			sy: t.scaleY,
			ink: s.color,
			alpha: s.opacity ?? 1,
			mark: s.mark === "なし" || /^[、。！？「『」』\s]/.test(a.text) ? void 0 : s.mark,
			fx: s.fx ?? [],
			role: "body",
			width: 0,
			advance: 0,
			sideways: _,
			tcy: g
		};
		x.width = h1(x), g && x.width > b && (x.sx *= b / x.width);
		let S = f.at(-1);
		if (S && !i && (!r || _ && S.sideways) && !x.mark && !S.mark && U_(a.text) && U_(S.text) && !/[\s]/.test(u + S.text) && S.font === x.font && S.ink === x.ink && S.alpha === x.alpha && S.angle === v && !h.has(x.start) && !t.runs.some((e) => e.start === x.start || e.end === x.start) && !S.tcy && !g) {
			let e = {
				...S,
				text: S.text + x.text,
				end: m
			};
			if (e.width = h1(e), e.width * e.sx <= c || !t.wrap) {
				f[f.length - 1] = e;
				continue;
			}
		}
		f.push(x);
	}
	let g = [], _ = 0, v = !0;
	function y(e) {
		let i = Math.max(n * (r ? t.scaleX : t.scaleY), ...g.map((e) => e.thick)), a = Math.max(0, ...g.map((e) => e.extra));
		u.push({
			units: g,
			len: _,
			thick: i,
			extra: a,
			first: v,
			last: e
		}), g = [], _ = 0, v = e;
	}
	let b = (e) => {
		g.push(e), _ += e.len;
	};
	for (let a = 0; a < f.length; a++) {
		let o = f[a];
		if (/[\r\n]/.test(o.text)) {
			y(!0);
			continue;
		}
		let s = m.get(o.start), u = [o];
		if (s) for (; u.at(-1).end < s.end;) u.push(f[++a]);
		let d = 0, p = 0, h = 0;
		for (let e of u) e.advance = Math.max(1, r ? (e.sideways ? e.width * e.sx : e.size * e.sy) + l : e.width * e.sx + (i ? l : 0)), h += e.advance, d = Math.max(d, e.size * (r ? e.sx : e.sy)), e.mark && (p = Math.max(p, e.size * .38));
		let x = {
			text: e.text.slice(o.start, u.at(-1).end),
			parts: u,
			len: h,
			thick: d,
			extra: p,
			ruby: s
		};
		if (s) {
			let e = n * s.size;
			x.extra = e + s.gap, x.len = Math.max(h, r ? Ao(s.reading).length * e : h1({
				...o,
				text: s.reading,
				font: "400 " + e + "px " + H_(s.font),
				spacing: 0
			}));
		}
		if (!i && t.wrap && g.length && _ + x.len + (v ? t.indent : 0) > c) {
			let e = g.length;
			for (; e && (d1.test(g[e - 1].text) || u1.test(g[e]?.text ?? x.text));) e--;
			if (e) {
				let t = g.splice(e);
				_ -= t.reduce((e, t) => e + t.len, 0), y(!1), t.forEach(b);
			}
		}
		b(x);
	}
	y(!0);
	let x = u.reduce((e, n, r) => e + n.thick + n.extra + (r ? (n.first ? t.paragraph : 0) + u[r - 1].thick * (t.leading - 1) : 0), 0), S = t.fit === "自動拡張", C = r && S ? Math.max(o, x) : o, ee = !r && S ? Math.max(s, x) : s, te = r ? C : ee, ne = (e, t) => t === "中央" ? e / 2 : t === "末尾" ? e : 0, re = ne(te - x, t.cross), w = [], T = x > te + .01;
	for (let [e, a] of u.entries()) {
		e && (re += u[e - 1].thick * (t.leading - 1) + (a.first ? t.paragraph : 0));
		let o = re + a.extra + a.thick / 2, s = c - a.len - (a.first ? t.indent : 0);
		s < -.01 && (T = !0);
		let l = !a.last && t.align === "両端" && a.units.length > 1 ? Math.max(0, s) / (a.units.length - 1) : 0, d = ne(s, t.align) + (a.first ? t.indent : 0), f = (e, t) => r ? {
			x: C / 2 - t,
			y: e - ee / 2
		} : {
			x: e - C / 2,
			y: t - ee / 2
		};
		for (let e of a.units) {
			let s = (e.len - e.parts.reduce((e, t) => e + t.advance, 0)) / 2, c = d + s, u = o - a.thick / 2;
			for (let n of e.parts) {
				let a = c + n.advance / 2, s = {
					...n,
					...f(a, o)
				}, d = w.at(-1);
				if (!r && !i && !l && !e.ruby && !n.mark && d && d.role === "body" && d.y === s.y && d.end === n.start && d.font === n.font && d.ink === n.ink && d.alpha === n.alpha && !t.runs.some((e) => e.start === n.start || e.end === n.start) && !h.has(n.start) && !h.has(d.start)) {
					let e = d.x - d.width * d.sx / 2;
					d.text += n.text, d.end = n.end, d.width = h1(d), d.x = e + d.width * d.sx / 2;
				} else w.push(s);
				if (n.mark && !e.ruby) {
					let e = n.size * .3;
					w.push({
						...s,
						...f(a, u - e * .6),
						role: "mark",
						text: n.mark,
						size: e,
						font: e + "px serif",
						spacing: 0,
						width: e,
						angle: 0,
						sx: 1,
						sy: 1,
						fx: []
					});
				}
				c += n.advance;
			}
			if (e.ruby) {
				let t = e.ruby, i = n * t.size, a = r ? Ao(t.reading).map((e) => e.text) : [t.reading];
				a.forEach((n, o) => {
					let s = {
						...e.parts[0],
						...f(d + e.len / 2 + (o - (a.length - 1) / 2) * i, u - t.gap - i / 2),
						start: t.start,
						end: t.end,
						role: "ruby",
						text: n,
						font: "400 " + i + "px " + H_(t.font),
						size: i,
						spacing: 0,
						alpha: 1,
						ink: t.color,
						fx: [],
						angle: r && /[ー〜～―—]/.test(n) ? 90 : 0,
						sx: 1,
						sy: 1
					};
					s.width = h1(s), w.push(s);
				});
			}
			d += e.len + l;
		}
		re += a.extra + a.thick;
	}
	if (i) {
		let e = w.filter((e) => e.role === "body"), r = Math.max(1, u[0].len), i = g1(t.curve), a = g1(t.startAngle), o = (e[0]?.x ?? 0) - (e[0]?.width ?? 0) * (e[0]?.sx ?? 1) / 2 + r / 2, s = new Map(e.map((e) => [e.start, (e.x - o) / r]));
		for (let e of w) {
			let o = s.get(e.start) ?? 0, c = e.role === "mark" ? -n * .68 : 0, l = 0;
			if ([
				"円形",
				"円弧",
				"逆円弧"
			].includes(t.path)) {
				let s = t.path === "円形", u = s ? Math.PI * 2 : i, d = t.path === "逆円弧" ? -1 : 1, f = s ? Math.max(n * 1.5, r / u + n * .65) * t.curve / 95 : r / u + n * .48;
				l = a + (s ? o + .5 : o) * u * d, e.x = (f * d - c) * Math.sin(l), e.y = (s ? 0 : f * d * Math.cos(u / 2)) - (f * d - c) * Math.cos(l);
			} else {
				let n = o * Math.PI * 2 + a;
				t.path === "波形" && (e.y += Math.sin(n) * t.curve / 3, l = Math.atan(2 / 3 * Math.PI * t.curve * Math.cos(n) / r)), t.path === "階段状" && (e.y += Math.floor(o * 6 + a) * t.curve / 6, e.x *= 1.15), t.path === "斜め" && (l = a - g1(t.curve / 4), e.y += Math.sin(l) * e.x * 1.15, e.x *= Math.cos(l) * 1.15);
			}
			t.tangent && (e.angle += l * 180 / Math.PI);
		}
	}
	let E = 1e400, D = -1e400, O = 1e400, ie = -1e400;
	for (let e of w) {
		let n = g1(e.angle), r = (e.width * e.sx + Math.abs(Math.tan(g1(t.slant))) * e.size * e.sy) / 2, i = e.size * e.sy / 2, a = Math.abs(r * Math.cos(n)) + Math.abs(i * Math.sin(n)), o = Math.abs(r * Math.sin(n)) + Math.abs(i * Math.cos(n));
		E = Math.min(E, e.x - a), D = Math.max(D, e.x + a), O = Math.min(O, e.y - o), ie = Math.max(ie, e.y + o);
	}
	if (w.length || (E = D = O = ie = 0), (E < -C / 2 - .5 || D > C / 2 + .5 || O < -ee / 2 - .5 || ie > ee / 2 + .5) && (T = !0), t.rotation) {
		let e = g1(t.rotation);
		for (let t of [E, D]) for (let n of [O, ie]) (Math.abs(t * Math.cos(e) - n * Math.sin(e)) > C / 2 + .5 || Math.abs(n * Math.cos(e) + t * Math.sin(e)) > ee / 2 + .5) && (T = !0);
	}
	return {
		w: C,
		h: ee,
		pieces: w,
		lines: u.map((e) => e.units.map((e) => e.text).join("")),
		left: E,
		right: D,
		top: O,
		bottom: ie,
		over: T,
		size: n,
		path: i
	};
}
var v1 = /* @__PURE__ */ new WeakMap();
function y1(e) {
	let t = e.rich, n = JSON.stringify([
		$_,
		e.text,
		e.fontSize,
		e.w,
		e.h,
		e.textScale,
		t
	]), r = v1.get(e);
	if (r?.key === n) return r.result;
	let i = _1(e, t, e.fontSize);
	if (t.fit === "自動縮小" && i.over && t.min < e.fontSize) {
		let n = t.min, r = e.fontSize;
		if (i = _1(e, t, n), !i.over) for (let a = 0; a < 10; a++) {
			let a = (r + n) / 2, o = _1(e, t, a);
			o.over ? r = a : (n = a, i = o);
		}
	}
	return v1.set(e, {
		key: n,
		result: i
	}), i;
}
function b1(e) {
	if (e.decor && e.rich && e.rich.fit === "自動拡張" && typeof document < "u") {
		let t = e.decor, n = t.pad + (t.id === "DC154" ? 18 : t.id === "DC160" ? 10 : 0), r = y1({
			...e,
			w: Math.max(e.fontSize * 2, e.w - n * 2),
			h: Math.max(1, e.h - n * 2)
		}), i = Math.max(r.w, r.right - r.left) + n * 2, a = Math.max(r.h, r.bottom - r.top) + n * 2, o = g1(e.angle), s = (a - e.h) / 2;
		return {
			...e,
			w: i,
			h: a,
			x: e.x - s * Math.sin(o),
			y: e.y + s * Math.cos(o)
		};
	}
	if (e.decor || !e.rich || e.rich.fit !== "自動拡張" || typeof document > "u") return e;
	let t = y1(e), n = e.textScale ?? 1, r = t.w * n, i = t.h * n, a = g1(e.angle), o = (e.w - r) / 2, s = (i - e.h) / 2;
	return {
		...e,
		w: r,
		h: i,
		x: e.x + o * Math.cos(a) - s * Math.sin(a),
		y: e.y + o * Math.sin(a) + s * Math.cos(a)
	};
}
// src/editor/decor/link.ts
var x1 = {
	x: 0,
	y: 0,
	angle: 0,
	k: 1
};
function S1(e, t) {
	let n = P0(t.x * e.k, t.y * e.k, e.angle);
	return {
		x: e.x + n.x,
		y: e.y + n.y,
		w: t.w * e.k,
		h: t.h * e.k,
		angle: F0(t.angle + e.angle)
	};
}
var C1 = (e) => e.type === "text" || e.type === "image" || e.type === "shape" && !e.decor?.target;
function w1(e) {
	let t = /* @__PURE__ */ new Map();
	if (!B0(j0(e)).some((e) => e.decor?.target)) return t;
	let n = z0(e), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e, t) {
		let n = S1(t, b1(e));
		C1(e) && r.set(e.id, n), e.decor?.target && i.set(e, t);
		for (let t of e.children ?? []) a(t, {
			...n,
			k: n.w / e.initial.w
		});
	}
	for (let { l: e, dy: t } of n.entries) a(e, {
		...x1,
		y: t
	});
	function o(t, n, i = 0) {
		r.set(t, {
			x: e.width / 2,
			y: i + n / 2,
			w: e.width,
			h: n,
			angle: 0
		});
	}
	o("page", n.height);
	for (let t of e.blocks) o(t.id, R0(t), n.offsets.get(t.id));
	for (let [e, n] of i) {
		let i = e.decor, a = r.get(i.target);
		if (!a) continue;
		let o = i.follow !== "移動のみ", s = i.follow !== "サイズのみ", c = o ? Math.max(1, a.w / n.k + 2 * i.margin) : e.w, l = o ? Math.max(1, a.h / n.k + 2 * i.margin) : e.h, u = Ga.indexOf(i.anchor), d = P0((a.w - c * n.k) * (u % 3 - 1) / 2 + i.dx * n.k, (a.h - l * n.k) * (Math.floor(u / 3) - 1) / 2 + i.dy * n.k, a.angle), f = P0(a.x + d.x - n.x, a.y + d.y - n.y, -n.angle);
		t.set(e.id, {
			w: c,
			h: l,
			x: s ? f.x / n.k : e.x,
			y: s ? f.y / n.k : e.y,
			angle: s ? F0(a.angle - n.angle) : e.angle
		});
	}
	return t;
}
// src/editor/fx/catalog.ts
var T1 = [
	"全面",
	"左",
	"右",
	"上",
	"下",
	"両端",
	"四隅",
	"斜め",
	"中央集中",
	"円形",
	"外周",
	"自由範囲"
], E1 = (e = 0, t = 100) => Wi().min(e).max(t), D1 = E1(), O1 = j().regex(/^#[a-fA-F0-9]{6}$/), k1 = N({
	x: D1,
	y: D1,
	w: E1(1),
	h: E1(1)
}).refine((e) => e.x + e.w <= 100 && e.y + e.h <= 100), A1 = M(N({
	asset: j().regex(/^img_[a-f0-9]{64}$/),
	weight: E1(1)
})).max(12), j1 = N({
	id: j(),
	version: na([la(1), la(2)]),
	masks: M(N({
		mode: P([
			"適用",
			"中心",
			"描画",
			"両方"
		]),
		points: M(oa([D1, D1])).min(3).max(160)
	})).max(16).optional(),
	feather: E1(0, 15).optional(),
	seed: Ki().min(0).max(0xffffffff),
	target: j().min(1).max(80),
	placement: P(T1),
	x: D1,
	y: D1,
	width: E1(1),
	focus: D1,
	region: k1,
	hole: k1,
	exclude: P([
		"なし",
		"中心を置かない",
		"描画を抜く",
		"両方"
	]),
	fade: oa([
		D1,
		D1,
		D1,
		D1
	]),
	strength: D1,
	edge: P(["透明", "背景色"]),
	count: Ki().min(1).max(500),
	min: E1(1, 400),
	max: E1(1, 800),
	variation: D1,
	spin: E1(0, 180),
	scatter: D1,
	angle: E1(-180, 180),
	blur: E1(0, 32),
	glow: E1(0, 60),
	colors: M(O1).length(3),
	palette: P([
		"単色",
		"順番",
		"ランダム"
	]),
	intensity: E1(1),
	soft: E1(1),
	detail: Ki().min(1).max(32),
	spread: E1(1, 180),
	stroke: E1(1, 20),
	dash: Ji(),
	tint: Ji(),
	mix: A1
});
function Q(e, t, n, r, i, a, o, s = 1) {
	let c = {
		id: e,
		version: 1,
		seed: i === "illustration" || i === "tile" ? 74031 + Number(e.slice(2)) * 173 : 74031,
		target: "page",
		placement: "全面",
		x: 50,
		y: 50,
		width: 30,
		focus: 45,
		region: {
			x: 20,
			y: 20,
			w: 60,
			h: 60
		},
		hole: {
			x: 35,
			y: 30,
			w: 30,
			h: 40
		},
		exclude: "なし",
		fade: [
			5,
			5,
			5,
			5
		],
		strength: 100,
		edge: "透明",
		count: 50,
		max: 50,
		variation: 90,
		spin: 180,
		scatter: 45,
		angle: 0,
		blur: 0,
		glow: 0,
		colors: a,
		palette: "ランダム",
		intensity: 75,
		soft: 68,
		detail: 8,
		spread: 60,
		stroke: 2,
		dash: !1,
		tint: !1,
		mix: [],
		...o,
		min: Math.min(o.min ?? 12, o.max ?? 50)
	};
	return {
		id: e,
		name: t,
		category: n,
		rendererKind: r,
		source: i,
		version: c.version,
		license: i === "user" ? "利用者管理" : "工房オリジナル・コード生成",
		tags: [
			n,
			r,
			t
		],
		thumbnail: "canvas:" + e,
		schema: j1,
		initial: c,
		opacity: s
	};
}
var M1 = [
	"#fffef1",
	"#ffe1a1",
	"#fcbb53"
], N1 = [
	"#ffffff",
	"#b4e7ff",
	"#d8e0ff"
], P1 = [
	Q("FX001", "桜", "花・植物", "粒子", "petal", [
		"#ff9dbd",
		"#ffc8d9",
		"#ffe7ef"
	], {
		placement: "斜め",
		width: 62,
		count: 66,
		angle: 25
	}),
	Q("FX009", "木の葉", "花・植物", "粒子", "leaf", [
		"#96bc69",
		"#3f9179",
		"#edd874"
	], {
		placement: "両端",
		count: 32,
		min: 22,
		max: 77
	}),
	Q("FX012", "粉雪", "天候・季節", "粒子", "powder", N1, {
		count: 300,
		min: 2,
		max: 13,
		glow: 2
	}),
	Q("FX020", "金粉", "光・輝き", "粒子", "gold", M1, {
		count: 260,
		min: 2,
		max: 14,
		placement: "外周",
		width: 38
	}),
	Q("FX024", "ボケ光", "光・輝き", "光源", "bokeh", N1, {
		version: 2,
		count: 27,
		min: 44,
		max: 185,
		soft: 45,
		scatter: 74
	}, .65),
	Q("FX025", "光芒", "光・輝き", "光源", "rays", M1, {
		count: 1,
		min: 380,
		max: 740,
		variation: 0,
		spin: 0,
		scatter: 0,
		placement: "中央集中",
		x: 40,
		y: 28,
		width: 6,
		detail: 14,
		palette: "単色",
		angle: 42
	}),
	Q("FX042", "薄霧", "霧・煙・闇", "霧・煙", "mist", [
		"#c5dfff",
		"#ffe7ed",
		"#b8c7e4"
	], {
		version: 2,
		count: 48,
		fade: [
			16,
			17,
			21,
			17
		],
		placement: "下",
		min: 140,
		max: 560,
		spin: 10,
		spread: 75,
		width: 65
	}, .66),
	Q("FX049", "魔法陣", "魔法・幻想", "図形", "seal", [
		"#87f1ff",
		"#c4b6ff",
		"#fff6ca"
	], {
		count: 1,
		placement: "中央集中",
		width: 2,
		min: 300,
		max: 540,
		variation: 0,
		spin: 0,
		scatter: 0,
		glow: 7,
		palette: "単色",
		detail: 6
	}),
	Q("FX060", "白い羽根", "生き物・羽根", "粒子", "feather", N1, {
		count: 15,
		min: 62,
		max: 155,
		placement: "両端",
		width: 43
	}),
	Q("FX069", "青海波", "和風", "模様", "wave", [
		"#8ac9de",
		"#eae7cd",
		"#81b3ca"
	], {
		max: 92,
		spread: 12,
		detail: 5,
		palette: "単色"
	}, .7),
	Q("FX072", "グリッチ", "SF・デジタル", "歪み", "glitch", N1, {
		count: 44,
		min: 25,
		max: 310,
		spin: 0,
		detail: 8,
		intensity: 42
	}),
	Q("FX081", "フィルムノイズ", "レトロ・質感", "質感", "grain", [
		"#19191b",
		"#ffffff",
		"#ac978a"
	], {
		max: 2,
		count: 205,
		intensity: 88
	}, .42),
	Q("FX083", "古紙", "レトロ・質感", "質感", "paper", [
		"#8f5826",
		"#fdd891",
		"#bf8543"
	], {
		version: 2,
		max: 1,
		count: 190,
		intensity: 70
	}, .62),
	Q("FX096", "血飛沫", "ダーク・ホラー", "粒子", "splash", [
		"#751329",
		"#a21022",
		"#62162a"
	], {
		count: 7,
		placement: "右",
		min: 12,
		max: 48,
		spin: 14,
		angle: -48,
		spread: 70,
		width: 28
	}, .76),
	{
		...Q("FX002", "薔薇", "花・植物", "粒子", "illustration", [
			"#e64065",
			"#ff8b86",
			"#af1748"
		], {
			placement: "全面",
			count: 14,
			min: 51,
			max: 125,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"薔薇",
			"ローズ"
		]
	},
	{
		...Q("FX003", "藤", "花・植物", "粒子", "illustration", [
			"#ae8bfe",
			"#e0ceff",
			"#9473e1"
		], {
			placement: "上",
			count: 8,
			min: 80,
			max: 196,
			spin: 12
		}, .95),
		tags: [
			"花・植物",
			"藤",
			"春"
		]
	},
	{
		...Q("FX004", "彼岸花", "花・植物", "粒子", "illustration", [
			"#fb352b",
			"#d91831",
			"#ff7240"
		], {
			placement: "両端",
			width: 60,
			focus: 4,
			count: 14,
			min: 78,
			max: 151,
			spin: 28
		}, .95),
		tags: [
			"花・植物",
			"彼岸花",
			"曼珠沙華"
		]
	},
	{
		...Q("FX005", "椿", "花・植物", "粒子", "illustration", [
			"#e64065",
			"#ff8b86",
			"#af1748"
		], {
			placement: "全面",
			count: 10,
			min: 41,
			max: 102,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"椿",
			"冬"
		]
	},
	{
		...Q("FX006", "紫陽花", "花・植物", "粒子", "illustration", [
			"#ae8bfe",
			"#e0ceff",
			"#9473e1"
		], {
			placement: "全面",
			count: 11,
			min: 46,
			max: 114,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"紫陽花",
			"あじさい"
		]
	},
	{
		...Q("FX007", "紅葉", "花・植物", "粒子", "illustration", [
			"#fb352b",
			"#d91831",
			"#ff7240"
		], {
			placement: "全面",
			count: 28,
			min: 35,
			max: 87,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"紅葉",
			"秋"
		]
	},
	{
		...Q("FX008", "銀杏", "花・植物", "粒子", "illustration", [
			"#f1ce69",
			"#fffff0",
			"#b97b34"
		], {
			placement: "全面",
			count: 32,
			min: 32,
			max: 79,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"銀杏",
			"秋"
		]
	},
	{
		...Q("FX010", "花びらミックス", "花・植物", "粒子", "illustration", [
			"#ff789b",
			"#ffc868",
			"#99eeed"
		], {
			placement: "全面",
			count: 95,
			min: 18,
			max: 44,
			spin: 180
		}, .95),
		tags: [
			"花・植物",
			"花びらミックス",
			"春"
		]
	},
	{
		...Q("FX011", "雪", "天候・季節", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 120,
			min: 10,
			max: 26,
			spin: 180
		}, .95),
		tags: [
			"天候・季節",
			"雪",
			"冬"
		]
	},
	{
		...Q("FX013", "吹雪", "天候・季節", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 230,
			min: 45,
			max: 112,
			spin: 9,
			angle: 55
		}, .95),
		tags: [
			"天候・季節",
			"吹雪",
			"冬"
		]
	},
	{
		...Q("FX014", "雪の結晶", "天候・季節", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 32,
			min: 34,
			max: 83,
			spin: 180
		}, .95),
		tags: [
			"天候・季節",
			"雪の結晶",
			"冬"
		]
	},
	{
		...Q("FX015", "雨", "天候・季節", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 180,
			min: 45,
			max: 110,
			spin: 3,
			angle: 12
		}, .95),
		tags: [
			"天候・季節",
			"雨",
			"梅雨"
		]
	},
	{
		...Q("FX016", "霧雨", "天候・季節", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 415,
			min: 13,
			max: 33,
			spin: 9,
			angle: 12
		}, .95),
		tags: [
			"天候・季節",
			"霧雨",
			"梅雨"
		]
	},
	{
		...Q("FX017", "雷光", "天候・季節", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 3,
			min: 245,
			max: 598,
			spin: 16
		}, .95),
		tags: [
			"天候・季節",
			"雷光",
			"雷"
		]
	},
	{
		...Q("FX018", "霜", "天候・季節", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "両端",
			count: 45,
			min: 44,
			max: 108,
			spin: 180
		}, .95),
		tags: [
			"天候・季節",
			"霜",
			"冬"
		]
	},
	{
		...Q("FX019", "氷の結晶", "天候・季節", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 21,
			min: 43,
			max: 105,
			spin: 180
		}, .95),
		tags: [
			"天候・季節",
			"氷の結晶",
			"冬"
		]
	},
	{
		...Q("FX021", "銀粉", "光・輝き", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 232,
			min: 7,
			max: 19,
			spin: 180
		}, .95),
		tags: [
			"光・輝き",
			"銀粉",
			"銀"
		]
	},
	{
		...Q("FX022", "星屑", "光・輝き", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 110,
			min: 17,
			max: 43,
			spin: 180
		}, .95),
		tags: [
			"光・輝き",
			"星屑",
			"星空"
		]
	},
	{
		...Q("FX023", "蛍", "光・輝き", "粒子", "illustration", [
			"#fff9ac",
			"#ffd271",
			"#fffdf4"
		], {
			placement: "全面",
			count: 36,
			min: 22,
			max: 55,
			spin: 180
		}, .95),
		tags: [
			"光・輝き",
			"蛍",
			"夏"
		]
	},
	{
		...Q("FX026", "レンズフレア", "光・輝き", "粒子", "illustration", [
			"#fff9ac",
			"#ffd271",
			"#fffdf4"
		], {
			placement: "全面",
			count: 2,
			min: 241,
			max: 590,
			spin: 24
		}, .95),
		tags: [
			"光・輝き",
			"レンズフレア",
			"太陽"
		]
	},
	{
		...Q("FX027", "十字光", "光・輝き", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 33,
			min: 35,
			max: 87,
			spin: 10
		}, .95),
		tags: [
			"光・輝き",
			"十字光",
			"星"
		]
	},
	{
		...Q("FX028", "虹色光", "光・輝き", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			blur: 5,
			count: 3,
			min: 229,
			max: 560,
			spin: 42
		}, .95),
		tags: [
			"光・輝き",
			"虹色光",
			"虹"
		]
	},
	{
		...Q("FX029", "宝石の輝き", "光・輝き", "粒子", "illustration", [
			"#fff9ac",
			"#ffd271",
			"#fffdf4"
		], {
			placement: "全面",
			count: 17,
			min: 45,
			max: 111,
			spin: 180
		}, .95),
		tags: [
			"光・輝き",
			"宝石の輝き",
			"王宮"
		]
	},
	{
		...Q("FX030", "泡", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 56,
			min: 30,
			max: 75,
			spin: 15
		}, .95),
		tags: [
			"水・海",
			"泡",
			"海"
		]
	},
	{
		...Q("FX031", "水滴", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 35,
			min: 24,
			max: 59,
			spin: 18
		}, .95),
		tags: [
			"水・海",
			"水滴",
			"雫"
		]
	},
	{
		...Q("FX032", "水しぶき", "水・海", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 12,
			min: 71,
			max: 175,
			spin: 50
		}, .95),
		tags: [
			"水・海",
			"水しぶき",
			"海"
		]
	},
	{
		...Q("FX033", "波紋", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 9,
			min: 90,
			max: 220,
			spin: 4
		}, .95),
		tags: [
			"水・海",
			"波紋",
			"海"
		]
	},
	{
		...Q("FX034", "水面の揺らめき", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 52,
			min: 58,
			max: 143,
			spin: 6
		}, .95),
		tags: [
			"水・海",
			"水面の揺らめき",
			"海"
		]
	},
	{
		...Q("FX035", "水中の光", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "上",
			count: 8,
			min: 236,
			max: 578,
			spin: 14
		}, .62),
		tags: [
			"水・海",
			"水中の光",
			"深海"
		]
	},
	{
		...Q("FX036", "波", "水・海", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "下",
			count: 7,
			min: 138,
			max: 338,
			spin: 7
		}, .95),
		tags: [
			"水・海",
			"波",
			"海"
		]
	},
	{
		...Q("FX037", "火の粉", "炎・熱", "粒子", "illustration", [
			"#ff5027",
			"#ffc539",
			"#ff8121"
		], {
			placement: "全面",
			count: 163,
			min: 17,
			max: 42,
			spin: 32
		}, .95),
		tags: [
			"炎・熱",
			"火の粉",
			"戦闘"
		]
	},
	{
		...Q("FX038", "炎", "炎・熱", "粒子", "illustration", [
			"#ff5027",
			"#ffc539",
			"#ff8121"
		], {
			placement: "下",
			count: 21,
			min: 89,
			max: 219,
			spin: 15
		}, .95),
		tags: [
			"炎・熱",
			"炎",
			"戦闘"
		]
	},
	{
		...Q("FX039", "灰", "炎・熱", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 105,
			min: 8,
			max: 20,
			spin: 180
		}, .95),
		tags: [
			"炎・熱",
			"灰",
			"灰燼"
		]
	},
	{
		...Q("FX040", "燐火", "炎・熱", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 13,
			min: 45,
			max: 112,
			spin: 18
		}, .95),
		tags: [
			"炎・熱",
			"燐火",
			"鬼火"
		]
	},
	{
		...Q("FX041", "溶岩の輝き", "炎・熱", "粒子", "illustration", [
			"#ff5027",
			"#ffc539",
			"#ff8121"
		], {
			placement: "下",
			count: 14,
			min: 89,
			max: 219,
			spin: 180
		}, .95),
		tags: [
			"炎・熱",
			"溶岩の輝き",
			"火山"
		]
	},
	{
		...Q("FX043", "濃霧", "霧・煙・闇", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 36,
			min: 168,
			max: 411,
			spin: 22
		}, .62),
		tags: [
			"霧・煙・闇",
			"濃霧",
			"雲"
		]
	},
	{
		...Q("FX044", "煙", "霧・煙・闇", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 11,
			min: 138,
			max: 339,
			spin: 24
		}, .95),
		tags: [
			"霧・煙・闇",
			"煙",
			"蒸気"
		]
	},
	{
		...Q("FX045", "黒煙", "霧・煙・闇", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "下",
			count: 14,
			min: 136,
			max: 332,
			spin: 25
		}, .95),
		tags: [
			"霧・煙・闇",
			"黒煙",
			"戦闘"
		]
	},
	{
		...Q("FX046", "暗雲", "霧・煙・闇", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "上",
			count: 27,
			min: 154,
			max: 378,
			spin: 10
		}, .62),
		tags: [
			"霧・煙・闇",
			"暗雲",
			"嵐"
		]
	},
	{
		...Q("FX047", "黒い靄", "霧・煙・闇", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "全面",
			count: 24,
			min: 157,
			max: 385,
			spin: 180
		}, .62),
		tags: [
			"霧・煙・闇",
			"黒い靄",
			"闇"
		]
	},
	{
		...Q("FX048", "影の触手", "霧・煙・闇", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "下",
			count: 8,
			min: 147,
			max: 360,
			spin: 50
		}, .95),
		tags: [
			"霧・煙・闇",
			"影の触手",
			"闇"
		]
	},
	{
		...Q("FX050", "ルーン文字", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 27,
			min: 29,
			max: 73,
			spin: 26
		}, .95),
		tags: [
			"魔法・幻想",
			"ルーン文字",
			"魔術"
		]
	},
	{
		...Q("FX051", "魔力の粒子", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 72,
			min: 18,
			max: 46,
			spin: 180
		}, .95),
		tags: [
			"魔法・幻想",
			"魔力の粒子",
			"魔法"
		]
	},
	{
		...Q("FX052", "光の軌跡", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 6,
			min: 132,
			max: 322,
			spin: 50
		}, .95),
		tags: [
			"魔法・幻想",
			"光の軌跡",
			"流星"
		]
	},
	{
		...Q("FX053", "魔力の渦", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "中央集中",
			count: 2,
			min: 195,
			max: 478,
			spin: 180,
			width: 1,
			variation: 0,
			scatter: 0
		}, .95),
		tags: [
			"魔法・幻想",
			"魔力の渦",
			"魔術"
		]
	},
	{
		...Q("FX054", "星座", "魔法・幻想", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 6,
			min: 100,
			max: 244,
			spin: 180
		}, .95),
		tags: [
			"魔法・幻想",
			"星座",
			"星空"
		]
	},
	{
		...Q("FX055", "月相", "魔法・幻想", "粒子", "illustration", [
			"#fff9ac",
			"#ffd271",
			"#fffdf4"
		], {
			placement: "中央集中",
			count: 1,
			min: 225,
			max: 550,
			spin: 0,
			width: 1,
			variation: 0,
			scatter: 0
		}, .95),
		tags: [
			"魔法・幻想",
			"月相",
			"月夜"
		]
	},
	{
		...Q("FX056", "浮遊クリスタル", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 12,
			min: 46,
			max: 114,
			spin: 35
		}, .95),
		tags: [
			"魔法・幻想",
			"浮遊クリスタル",
			"宝石"
		]
	},
	{
		...Q("FX057", "オーロラ", "魔法・幻想", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "上",
			count: 4,
			min: 218,
			max: 533,
			spin: 15
		}, .95),
		tags: [
			"魔法・幻想",
			"オーロラ",
			"夜空"
		]
	},
	{
		...Q("FX058", "蝶", "生き物・羽根", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 16,
			min: 36,
			max: 90,
			spin: 55
		}, .95),
		tags: [
			"生き物・羽根",
			"蝶",
			"妖精"
		]
	},
	{
		...Q("FX059", "蛾", "生き物・羽根", "粒子", "illustration", [
			"#bd966a",
			"#f6dbae",
			"#855332"
		], {
			placement: "全面",
			count: 14,
			min: 41,
			max: 100,
			spin: 55
		}, .95),
		tags: [
			"生き物・羽根",
			"蛾",
			"夜"
		]
	},
	{
		...Q("FX061", "黒い羽根", "生き物・羽根", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "両端",
			count: 15,
			min: 59,
			max: 145,
			spin: 180
		}, .95),
		tags: [
			"生き物・羽根",
			"黒い羽根",
			"鴉"
		]
	},
	{
		...Q("FX062", "鳥のシルエット", "生き物・羽根", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "全面",
			count: 13,
			min: 38,
			max: 93,
			spin: 21
		}, .95),
		tags: [
			"生き物・羽根",
			"鳥のシルエット",
			"空"
		]
	},
	{
		...Q("FX063", "魚のシルエット", "生き物・羽根", "粒子", "illustration", [
			"#52cfee",
			"#c7fffc",
			"#83bfff"
		], {
			placement: "全面",
			count: 16,
			min: 36,
			max: 88,
			spin: 26
		}, .95),
		tags: [
			"生き物・羽根",
			"魚のシルエット",
			"海"
		]
	},
	{
		...Q("FX064", "金箔", "和風", "粒子", "illustration", [
			"#f1ce69",
			"#fffff0",
			"#b97b34"
		], {
			placement: "全面",
			count: 82,
			min: 13,
			max: 34,
			spin: 180
		}, .95),
		tags: [
			"和風",
			"金箔",
			"王宮"
		]
	},
	{
		...Q("FX065", "銀箔", "和風", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 85,
			min: 16,
			max: 41,
			spin: 180
		}, .95),
		tags: [
			"和風",
			"銀箔",
			"銀"
		]
	},
	{
		...Q("FX066", "墨飛沫", "和風", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "全面",
			count: 8,
			min: 63,
			max: 155,
			spin: 180
		}, .95),
		tags: [
			"和風",
			"墨飛沫",
			"墨"
		]
	},
	{
		...Q("FX067", "霞", "和風", "粒子", "illustration", [
			"#f1ce69",
			"#fffff0",
			"#b97b34"
		], {
			placement: "全面",
			count: 8,
			min: 100,
			max: 246,
			spin: 0
		}, .95),
		tags: [
			"和風",
			"霞",
			"雲"
		]
	},
	{
		...Q("FX068", "流水紋", "和風", "粒子", "illustration", [
			"#f1ce69",
			"#fffff0",
			"#b97b34"
		], {
			placement: "全面",
			count: 7,
			min: 115,
			max: 281,
			spin: 0
		}, .95),
		tags: [
			"和風",
			"流水紋",
			"水"
		]
	},
	{
		...Q("FX070", "麻の葉", "和風", "模様", "tile", [
			"#f1ce69",
			"#fffff0",
			"#b97b34"
		], {
			max: 104,
			min: 1,
			stroke: 1
		}, .95),
		tags: [
			"和風",
			"麻の葉",
			"和柄"
		]
	},
	{
		...Q("FX071", "和紙の繊維", "和風", "粒子", "illustration", [
			"#bd966a",
			"#f6dbae",
			"#855332"
		], {
			placement: "全面",
			count: 360,
			min: 25,
			max: 62,
			spin: 180
		}, .95),
		tags: [
			"和風",
			"和紙の繊維",
			"紙"
		]
	},
	{
		...Q("FX073", "走査線", "SF・デジタル", "模様", "tile", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			max: 21,
			min: 1,
			stroke: 1
		}, .62),
		tags: [
			"SF・デジタル",
			"走査線",
			"映像"
		]
	},
	{
		...Q("FX074", "電子粒子", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 87,
			min: 17,
			max: 42,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"電子粒子",
			"電脳"
		]
	},
	{
		...Q("FX075", "回路", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 17,
			min: 93,
			max: 229,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"回路",
			"機械"
		]
	},
	{
		...Q("FX076", "六角形", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 22,
			min: 43,
			max: 107,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"六角形",
			"蜂の巣"
		]
	},
	{
		...Q("FX077", "バイナリ文字", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 24,
			min: 57,
			max: 141,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"バイナリ文字",
			"電脳"
		]
	},
	{
		...Q("FX078", "ホログラム", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 5,
			min: 129,
			max: 315,
			spin: 12
		}, .95),
		tags: [
			"SF・デジタル",
			"ホログラム",
			"映像"
		]
	},
	{
		...Q("FX079", "ピクセル崩壊", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 26,
			min: 42,
			max: 104,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"ピクセル崩壊",
			"電脳"
		]
	},
	{
		...Q("FX080", "デジタルノイズ", "SF・デジタル", "粒子", "illustration", [
			"#65fff0",
			"#679aff",
			"#e1fcff"
		], {
			placement: "全面",
			count: 90,
			min: 38,
			max: 95,
			spin: 0
		}, .95),
		tags: [
			"SF・デジタル",
			"デジタルノイズ",
			"映像"
		]
	},
	{
		...Q("FX082", "フィルム傷", "レトロ・質感", "粒子", "illustration", [
			"#bd966a",
			"#f6dbae",
			"#855332"
		], {
			placement: "全面",
			count: 24,
			min: 156,
			max: 382,
			spin: 3
		}, .95),
		tags: [
			"レトロ・質感",
			"フィルム傷",
			"映画"
		]
	},
	{
		...Q("FX084", "インク染み", "レトロ・質感", "粒子", "illustration", [
			"#bd966a",
			"#f6dbae",
			"#855332"
		], {
			placement: "全面",
			count: 10,
			min: 61,
			max: 151,
			spin: 180
		}, .95),
		tags: [
			"レトロ・質感",
			"インク染み",
			"古書"
		]
	},
	{
		...Q("FX085", "キャンバス地", "レトロ・質感", "模様", "tile", [
			"#bd966a",
			"#f6dbae",
			"#855332"
		], {
			max: 18,
			min: 1,
			stroke: 1
		}, .62),
		tags: [
			"レトロ・質感",
			"キャンバス地",
			"絵画"
		]
	},
	{
		...Q("FX086", "布地", "レトロ・質感", "模様", "tile", [
			"#ae8bfe",
			"#e0ceff",
			"#9473e1"
		], {
			max: 24,
			min: 1,
			stroke: 1
		}, .62),
		tags: [
			"レトロ・質感",
			"布地",
			"織物"
		]
	},
	{
		...Q("FX087", "ひび割れ", "レトロ・質感", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "全面",
			count: 12,
			min: 88,
			max: 216,
			spin: 180
		}, .95),
		tags: [
			"レトロ・質感",
			"ひび割れ",
			"石"
		]
	},
	{
		...Q("FX088", "ハート", "ポップ・キュート", "粒子", "illustration", [
			"#e64065",
			"#ff8b86",
			"#af1748"
		], {
			placement: "全面",
			count: 32,
			min: 32,
			max: 79,
			spin: 32
		}, .95),
		tags: [
			"ポップ・キュート",
			"ハート",
			"恋"
		]
	},
	{
		...Q("FX089", "星", "ポップ・キュート", "粒子", "illustration", [
			"#fff9ac",
			"#ffd271",
			"#fffdf4"
		], {
			placement: "全面",
			count: 35,
			min: 29,
			max: 73,
			spin: 180
		}, .95),
		tags: [
			"ポップ・キュート",
			"星",
			"夜空"
		]
	},
	{
		...Q("FX090", "リボン", "ポップ・キュート", "粒子", "illustration", [
			"#ff789b",
			"#ffc868",
			"#99eeed"
		], {
			placement: "全面",
			count: 18,
			min: 41,
			max: 100,
			spin: 32
		}, .95),
		tags: [
			"ポップ・キュート",
			"リボン",
			"贈り物"
		]
	},
	{
		...Q("FX091", "紙吹雪", "ポップ・キュート", "粒子", "illustration", [
			"#ff789b",
			"#ffc868",
			"#99eeed"
		], {
			placement: "全面",
			count: 98,
			min: 19,
			max: 48,
			spin: 180
		}, .95),
		tags: [
			"ポップ・キュート",
			"紙吹雪",
			"祝い"
		]
	},
	{
		...Q("FX092", "ドット", "ポップ・キュート", "粒子", "illustration", [
			"#ff789b",
			"#ffc868",
			"#99eeed"
		], {
			placement: "全面",
			count: 83,
			min: 17,
			max: 42,
			spin: 0
		}, .95),
		tags: [
			"ポップ・キュート",
			"ドット",
			"水玉"
		]
	},
	{
		...Q("FX093", "シャボン玉", "ポップ・キュート", "粒子", "illustration", [
			"#ab80ff",
			"#8bffff",
			"#ffd8fa"
		], {
			placement: "全面",
			count: 30,
			min: 45,
			max: 111,
			spin: 18
		}, .95),
		tags: [
			"ポップ・キュート",
			"シャボン玉",
			"虹"
		]
	},
	{
		...Q("FX094", "音符", "ポップ・キュート", "粒子", "illustration", [
			"#ff789b",
			"#ffc868",
			"#99eeed"
		], {
			placement: "全面",
			count: 27,
			min: 30,
			max: 74,
			spin: 25
		}, .95),
		tags: [
			"ポップ・キュート",
			"音符",
			"音楽"
		]
	},
	{
		...Q("FX095", "割れたガラス", "ダーク・ホラー", "粒子", "illustration", [
			"#b6dfff",
			"#ffffff",
			"#d5faff"
		], {
			placement: "全面",
			count: 4,
			min: 167,
			max: 409,
			spin: 180
		}, .95),
		tags: [
			"ダーク・ホラー",
			"割れたガラス",
			"破片"
		]
	},
	{
		...Q("FX097", "鎖", "ダーク・ホラー", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 5,
			min: 171,
			max: 419,
			spin: 62
		}, .95),
		tags: [
			"ダーク・ホラー",
			"鎖",
			"牢獄"
		]
	},
	{
		...Q("FX098", "蜘蛛の巣", "ダーク・ホラー", "粒子", "illustration", [
			"#bbbbcf",
			"#ffffff",
			"#8088ab"
		], {
			placement: "全面",
			count: 3,
			min: 152,
			max: 373,
			spin: 180
		}, .95),
		tags: [
			"ダーク・ホラー",
			"蜘蛛の巣",
			"蜘蛛"
		]
	},
	{
		...Q("FX099", "黒い茨", "ダーク・ホラー", "粒子", "illustration", [
			"#271833",
			"#131429",
			"#49345c"
		], {
			placement: "両端",
			width: 54,
			focus: 10,
			count: 11,
			min: 196,
			max: 348,
			spin: 32
		}, .95),
		tags: [
			"ダーク・ホラー",
			"黒い茨",
			"棘"
		]
	},
	{
		...Q("FX100", "赤い靄", "ダーク・ホラー", "粒子", "illustration", [
			"#fb352b",
			"#d91831",
			"#ff7240"
		], {
			placement: "下",
			count: 22,
			min: 129,
			max: 317,
			spin: 25
		}, .62),
		tags: [
			"ダーク・ホラー",
			"赤い靄",
			"闇"
		]
	},
	Q("user", "持ち込み粒子", "ライブラリ", "粒子", "user", N1, {
		count: 36,
		min: 30,
		max: 112
	})
].sort((e, t) => e.id.localeCompare(t.id)), F1 = (e) => P1.find((t) => t.id === e), I1 = j1.refine((e) => !!F1(e.id) && e.version <= F1(e.id).version && e.max >= e.min && e.id === "user" == e.mix.length > 0 && new Set(e.mix.map((e) => e.asset)).size === e.mix.length), L1 = [
	"長方形",
	"角丸",
	"円",
	"楕円",
	"菱形",
	"六角形",
	"八角形",
	"アーチ",
	"逆アーチ",
	"斜めカット",
	"平行四辺形",
	"台形",
	"三角形",
	"ハート",
	"星",
	"花形",
	"破れた紙",
	"筆跡"
], R1 = [
	"なし",
	"上",
	"下",
	"左",
	"右",
	"左上",
	"右上",
	"左下",
	"右下",
	"円形",
	"全周"
], z1 = [
	"source-over",
	"multiply",
	"screen",
	"overlay",
	"soft-light",
	"hard-light",
	"color-dodge",
	"color-burn",
	"difference",
	"color",
	"darken",
	"lighten",
	"exclusion",
	"hue",
	"saturation",
	"luminosity"
], B1 = (e, t, n = 0) => Wi().min(e).max(t).default(n), V1 = (e = 0) => B1(0, 100, e), H1 = B1(-100, 100), U1 = (e) => j().regex(/^#[0-9a-f]{6}$/i).default(e), W1 = Ji().default(!1), G1 = j().regex(/^img_[0-9a-f]{64}$/).optional(), K1 = oa([Wi().min(-10).max(10), Wi().min(-10).max(10)]), q1 = N({
	restore: Ji(),
	size: B1(.1, 100, 5),
	points: M(K1).min(1).max(2048)
}), J1 = {
	x: B1(-500, 500),
	y: B1(-500, 500),
	angle: B1(-180, 180),
	flipX: W1,
	flipY: W1
}, Y1 = N({
	brightness: H1,
	contrast: H1,
	saturation: H1,
	hue: B1(-180, 180),
	temperature: H1,
	tint: H1,
	mono: V1(),
	sepia: V1(),
	duo: V1(),
	dark: U1("#132d51"),
	light: U1("#ffe2ad"),
	invert: V1(),
	blur: B1(0, 48),
	partial: B1(0, 48),
	sharpen: V1(),
	soft: V1(),
	vignette: V1(),
	grain: V1(),
	shadow: V1(),
	shadowColor: U1("#102330"),
	shadowX: B1(-120, 120, 6),
	shadowY: B1(-120, 120, 9),
	shadowBlur: B1(0, 60, 12),
	stroke: B1(0, 50),
	strokeColor: U1("#ffffff"),
	glow: B1(0, 70),
	glowColor: U1("#72eeff"),
	reflection: V1(),
	echo: V1(),
	shift: B1(0, 50),
	glitch: V1(),
	silhouette: V1(),
	silhouetteColor: U1("#152336"),
	mosaic: B1(0, 100),
	scratch: V1(),
	local: V1(),
	localColor: U1("#ff7060"),
	cx: V1(50),
	cy: V1(50),
	radius: V1(24),
	order: P([
		"色調 → 質感 → 特殊",
		"特殊 → 質感 → 色調",
		"質感 → 色調 → 特殊"
	]).default("色調 → 質感 → 特殊"),
	seed: B1(1, 999999, 71)
}), X1 = N({
	content: N({
		...J1,
		fit: P([
			"全体",
			"切り抜き",
			"伸縮"
		]).default("全体"),
		zoom: B1(1, 2e3, 100),
		detail: Ji().optional()
	}).prefault({}),
	mask: N({
		...J1,
		vector: Xa.extend({ stroke: Wi().min(.25).max(90) }).optional(),
		kind: P(L1).default("長方形"),
		width: B1(1, 500, 100),
		height: B1(1, 500, 100),
		round: V1(24),
		slant: B1(-80, 80, 24),
		feather: B1(0, 64),
		asset: G1
	}).prefault({}),
	fade: N({
		direction: P(R1).default("なし"),
		method: P(["透明度", "背景色"]).default("透明度"),
		start: V1(),
		range: B1(1, 100, 45),
		strength: V1(100),
		curve: B1(.2, 4, 1),
		protect: V1(),
		x: V1(50),
		y: V1(50)
	}).prefault({}),
	cut: N({
		key: W1,
		color: U1("#ffffff"),
		tolerance: V1(10),
		softness: V1(4),
		strokes: M(q1).max(500).default([]),
		polygon: M(K1).max(2048).default([])
	}).prefault({}),
	fx: Y1.prefault({}),
	double: N({
		asset: G1,
		opacity: V1(50),
		blend: P(z1).default("screen")
	}).prefault({}),
	legacy: W1
}), Z1 = () => X1.parse({});
function Q1(e, t, n, r, i, a) {
	let o = i.content, s = i.mask, c = i[a], l = (o.fit === "切り抜き" ? Math.max : Math.min)(e / n, t / r);
	return {
		x: c.x * e / 100,
		y: c.y * t / 100,
		angle: c.angle,
		w: a === "mask" ? e * s.width / 100 : (o.fit === "伸縮" ? e : l * n) * o.zoom / 100,
		h: a === "mask" ? t * s.height / 100 : (o.fit === "伸縮" ? t : l * r) * o.zoom / 100
	};
}
function $1(e, t, n, r, i) {
	let a = (i === "切り抜き" ? Math.max : Math.min)(e / n, t / r), o = i === "比率を維持" ? Math.max(1, Math.round(n * a)) : e, s = i === "比率を維持" ? Math.max(1, Math.round(r * a)) : t, c = i === "伸縮" || i === "比率を維持" ? o / n : a, l = i === "伸縮" || i === "比率を維持" ? s / r : a;
	return {
		width: o,
		height: s,
		sx: c,
		sy: l,
		dx: (o - n * c) / 2,
		dy: (s - r * l) / 2
	};
}
// src/editor/publication.ts
var e0 = j().regex(/^#[a-fA-F0-9]{6}$/), t0 = j().max(500), n0 = Ki().min(0).max(16384), r0 = j().refine((e) => Na.some((t) => t.id === e && t.lang === "ja")), i0 = N({
	name: t0,
	typography: N({
		bodyFace: r0,
		titleFace: r0,
		bodySize: Wi().min(4).max(600),
		titleSize: Wi().min(4).max(600),
		bodyLine: Wi().min(1).max(4),
		titleLine: Wi().min(1).max(4)
	}).optional(),
	bg: e0,
	ink: e0,
	title: e0,
	accent: e0,
	width: n0.nullable(),
	margin: n0,
	gap: n0,
	count: n0.nullable(),
	bytes: Ki().positive().nullable(),
	formats: t0.nullable(),
	alpha: Ji().nullable(),
	date: t0,
	source: t0
}), a0 = {
	name: "ZETA（背景のみ利用者実測例）",
	bg: "#151516",
	ink: "#B8B8B8",
	title: "#E5E7EB",
	accent: "#6728FF",
	width: null,
	margin: 12,
	gap: 8,
	count: null,
	bytes: null,
	formats: null,
	alpha: null,
	date: "",
	source: ""
}, o0 = N({
	profiles: M(i0).min(1).max(100),
	active: n0,
	colors: M(e0).max(100),
	stream: M(na([N({ page: t0 }), N({ md: j().max(3e4) })])).max(500),
	history: M(N({
		date: t0,
		status: t0,
		note: t0
	})),
	prints: M(N({
		id: t0,
		hash: t0,
		date: t0
	})),
	mode: P([
		"なし",
		"連続配置",
		"境界同化"
	]),
	line: Ji(),
	numbers: Ji(),
	light: Ji(),
	color: e0
}), s0 = (e) => e.publication.station ?? {
	profiles: [a0],
	active: 0,
	colors: [],
	stream: [...e.publication.pages.map((e) => ({ page: e })), ...(e.publication.markdown ?? []).map((e) => ({ md: e }))],
	history: [],
	prints: [],
	mode: "なし",
	line: !1,
	numbers: !1,
	light: !1,
	color: "#be92ff"
};
function c0(e) {
	return s0(e).stream.flatMap((t) => "page" in t ? e.pages.filter((e) => e.id === t.page) : []).filter((e) => !e.hidden && !e.skip);
}
function l0(e, t, n, r) {
	let i = t.publication.station;
	if (!i) return;
	let a = c0(t), o = a.findIndex((e) => e.id === n.id);
	if (o < 0) return;
	let s = n.width / 1080, c = z0(n).height / s, l = a.slice(0, o).reduce((e, t) => e + z0(t).height * 1080 / t.width, 0);
	if (e.save(), e.scale(s, s), !r && i.mode !== "なし" && i.light) for (let t = Math.floor((l - 500) / 640); t * 640 < l + c + 500; t++) {
		let n = 540 + 390 * Math.sin(t * 5), r = t * 640 - l, a = e.createRadialGradient(n, r, 0, n, r, 500);
		a.addColorStop(0, i.color + "66"), a.addColorStop(1, i.color + "00"), e.fillStyle = a, e.fillRect(0, r - 500, 1080, 1e3);
	}
	if (r) {
		if (i.line && i.mode !== "なし") {
			e.strokeStyle = i.color, e.lineWidth = 4, e.setLineDash([48, 12]), e.lineDashOffset = l;
			for (let t of [24, 1056]) e.beginPath(), e.moveTo(t, 0), e.lineTo(t, c), e.stroke();
		}
		for (let t of [1, -1]) {
			let r = (t === 1 ? n.fadeTop : n.fadeBottom) ?? (i.mode === "境界同化" ? 100 : 0);
			if (!r) continue;
			let a = t === 1 ? 0 : c, o = e.createLinearGradient(0, a, 0, a + t * r);
			o.addColorStop(0, "black"), o.addColorStop(1, "transparent"), e.globalCompositeOperation = "destination-out", e.fillStyle = o, e.fillRect(0, a, 1080, t * r);
		}
		e.globalCompositeOperation = "source-over", i.numbers && (e.fillStyle = i.color, e.font = "32px sans-serif", e.textAlign = "center", e.fillText(o + 1 + " / " + a.length, 540, c - 40));
	}
	e.restore();
}
// src/editor/model.ts
var u0 = () => crypto.randomUUID(), d0 = () => (/* @__PURE__ */ new Date()).toISOString(), f0 = j().regex(/^[A-Za-z0-9_-]{1,80}$/), p0 = j().datetime(), m0 = j().max(180), h0 = j().regex(/^#[a-fA-F0-9]{6}$/), g0 = {
	id: f0,
	createdAt: p0,
	updatedAt: p0
}, _0 = () => ({
	id: u0(),
	createdAt: d0(),
	updatedAt: d0()
}), v0 = Wi().min(1).max(32e3), y0 = Wi().min(-1e5).max(1e5), b0 = Ki().min(64).max(8192), x0 = P(["fixed", "auto"]), S0 = N({
	x: y0,
	y: y0,
	w: v0,
	h: v0,
	angle: Wi().min(-360).max(360),
	opacity: Wi().min(0).max(1)
}).extend({
	decor: oo.optional(),
	effect: I1.optional(),
	fill: h0,
	rich: Do.optional(),
	textScale: Wi().min(.01).max(100).optional(),
	text: j().max(2e3),
	fontSize: Wi().min(4).max(600),
	font: P(["serif", "sans-serif"]),
	shape: P([
		"rect",
		"ellipse",
		"triangle",
		"line"
	]),
	blend: P(z1),
	visible: Ji(),
	locked: Ji()
}), C0 = [
	"background",
	"image",
	"text",
	"effect",
	"shape",
	"decoration",
	"filter",
	"group"
], w0 = S0.extend({
	mark: Ha.optional(),
	slot: Ki().min(0).max(149).optional(),
	...g0,
	type: P(C0),
	filterMode: la("grayscale").optional(),
	name: m0,
	assetId: f0.optional(),
	photo: X1.optional(),
	isolate: Ji().optional(),
	gradient: Ji().optional(),
	binding: P(["fixed", "linked"]),
	initial: S0,
	template: S0.optional()
}).extend({ children: ka(() => M(w0).min(1).max(300)).optional() }), T0 = N({
	...g0,
	name: m0,
	height: b0,
	mode: x0,
	layers: M(w0).max(300)
}), E0 = N({
	hidden: Ji().optional(),
	skip: Ji().optional(),
	fadeTop: Ki().min(0).max(8192).optional(),
	fadeBottom: Ki().min(0).max(8192).optional(),
	fixBackground: Ji().optional(),
	transparent: Ji().optional(),
	design: La.optional(),
	grid: Ba.optional(),
	pins: M(P(Ra)).max(8).optional(),
	person: Ki().min(0).max(49).optional(),
	...g0,
	name: m0,
	width: b0,
	height: b0,
	mode: x0,
	background: h0,
	linked: Ji(),
	blocks: M(T0).max(50),
	layers: M(w0).max(300),
	order: M(f0).max(350)
}), D0 = N({
	...g0,
	name: m0,
	hash: j().regex(/^[a-f0-9]{64}$/),
	bytes: Ki().positive().max(2e7),
	mime: P([
		"image/png",
		"image/jpeg",
		"image/webp",
		"image/gif"
	]),
	width: Ki().positive().max(16384),
	height: Ki().positive().max(16384)
});
N({
	brief: Va.optional(),
	...g0,
	kind: la("story-showcase-studio"),
	schemaVersion: la(6),
	rendererVersion: la(6),
	name: m0,
	pages: M(E0).min(1).max(50),
	art: M(N({
		id: f0,
		name: m0,
		raw: j().max(16e4).optional()
	})).max(80).optional(),
	decorSets: M(N({
		name: m0,
		layers: M(S0.extend({
			name: m0,
			decor: oo
		})).min(1).max(40)
	})).max(30).optional(),
	particles: M(f0).max(100).optional(),
	sets: M(N({
		name: m0,
		layers: M(S0.extend({
			name: m0,
			effect: I1
		})).min(1).max(24)
	})).max(30).optional(),
	looks: M(N({
		name: m0,
		fx: Y1
	})).max(50).default([]),
	assets: M(D0).max(300),
	theme: N({
		...g0,
		background: h0,
		ink: h0
	}),
	fonts: M(N({
		id: j().regex(/^local_[a-f0-9]{64}$/),
		name: m0
	})).max(300).optional(),
	styles: M(Oo).max(50).optional(),
	publication: N({
		station: o0.optional(),
		...g0,
		markdown: M(j().max(3e4)).max(50).optional(),
		pages: M(f0),
		profile: m0
	})
}), N({
	zoom: Wi().min(.3).max(8),
	x: Wi(),
	y: Wi()
});
function O0(e = "ページ 1", t = 800, n = 1120) {
	return {
		..._0(),
		name: e,
		width: t,
		height: n,
		mode: "fixed",
		linked: !0,
		background: "#ffffff",
		layers: [],
		blocks: [],
		order: []
	};
}
function k0(e = "無題の作品") {
	let t = O0();
	return {
		..._0(),
		kind: "story-showcase-studio",
		schemaVersion: 6,
		rendererVersion: 6,
		name: e,
		theme: {
			..._0(),
			background: "#ffffff",
			ink: "#16394c"
		},
		pages: [t],
		assets: [],
		looks: [],
		publication: {
			..._0(),
			profile: "default",
			pages: [t.id]
		}
	};
}
function A0(e, t, n = {}, r) {
	let i = {
		x: 400,
		y: 560,
		w: 360,
		h: 200,
		angle: 0,
		opacity: 1,
		fill: "#158777",
		text: "テキスト",
		fontSize: 54,
		font: "serif",
		shape: "rect",
		blend: "source-over",
		visible: !0,
		locked: !1,
		...n
	};
	return {
		..._0(),
		type: e,
		name: t,
		...i,
		...e === "filter" ? { filterMode: "grayscale" } : {},
		initial: { ...i },
		...r ? { assetId: r } : {},
		binding: "fixed"
	};
}
var j0 = (e) => [...e.layers, ...e.blocks.flatMap((e) => e.layers)], M0 = (e, t) => e.blocks.find((e) => e.layers.includes(t)), N0 = (e, t) => e.blocks.find((e) => e.id === t), P0 = (e, t, n) => {
	let r = n * Math.PI / 180;
	return {
		x: e * Math.cos(r) - t * Math.sin(r),
		y: e * Math.sin(r) + t * Math.cos(r)
	};
}, F0 = (e) => (e % 360 + 540) % 360 - 180;
function I0(e) {
	let t = e.flatMap((e) => [-1, 1].flatMap((t) => [-1, 1].map((n) => {
		let r = P0(e.w * t / 2, e.h * n / 2, e.angle);
		return {
			x: e.x + r.x,
			y: e.y + r.y
		};
	}))), n = t.map((e) => e.x), r = t.map((e) => e.y), i = Math.min(...n), a = Math.max(...n), o = Math.min(...r), s = Math.max(...r);
	return {
		x: (i + a) / 2,
		y: (o + s) / 2,
		w: a - i,
		h: s - o,
		left: i,
		right: a,
		top: o,
		bottom: s
	};
}
var L0 = (e) => !e.decor?.target && (!e.effect || e.effect.target === "free"), R0 = (e) => e.mode === "fixed" ? e.height : Math.max(e.height, Math.ceil(I0(e.layers.filter((e) => !e.mark?.parked && L0(e)).map(b1)).bottom));
function z0(e) {
	let t = 0, n = /* @__PURE__ */ new Map();
	for (let r of e.blocks) n.set(r.id, t), t += R0(r);
	return {
		entries: e.order.flatMap((t) => {
			let r = N0(e, t);
			return r ? r.layers.map((e) => ({
				l: e,
				dy: n.get(t)
			})) : [{
				l: e.layers.find((e) => e.id === t),
				dy: 0
			}];
		}),
		offsets: n,
		height: e.mode === "auto" ? Math.max(e.height, t, Math.ceil(I0(e.layers.filter((e) => !e.mark?.parked && L0(e)).map(b1)).bottom)) : e.height
	};
}
function B0(e) {
	return e.flatMap((e) => [e, ...B0(e.children || [])]);
}
function V0(e, t, n = z0(e)) {
	let r = t.effect?.target;
	if (!r || r === "free") return t;
	let i = n.offsets.get(M0(e, t)?.id ?? "") ?? 0, a = n.entries.find((e) => e.l.id === r && e.l.type === "image");
	if (a) {
		let { x: e, y: n, w: r, h: o, angle: s } = a.l;
		return {
			...t,
			x: e,
			y: n + a.dy - i,
			w: r,
			h: o,
			angle: s
		};
	}
	let o = N0(e, r);
	if (r !== "page" && !o) return t;
	let s = o ? R0(o) : n.height;
	return {
		...t,
		w: e.width,
		h: s,
		x: e.width / 2,
		y: (n.offsets.get(r) ?? 0) + s / 2 - i,
		angle: 0
	};
}
// src/editor/photo/input.ts
function H0(e, t) {
	let n = new DataView(e.buffer, e.byteOffset, e.byteLength), r = (e) => n.getUint16(e, !0), i = (t) => String.fromCharCode(...e.slice(t, t + 4));
	if (t === "image/png") return [n.getUint32(16), n.getUint32(20)];
	if (t === "image/gif") return [r(6), r(8)];
	if (t === "image/jpeg") {
		let t = 2;
		for (; t + 9 < e.length && e[t] === 255;) if (e[t + 1] === 255) t++;
		else {
			if ([
				192,
				193,
				194,
				195,
				197,
				198,
				199,
				201,
				202,
				203,
				205,
				206,
				207
			].includes(e[t + 1])) return [n.getUint16(t + 7), n.getUint16(t + 5)];
			t += 2 + n.getUint16(t + 2);
		}
	}
	if (t === "image/webp") {
		let t = i(12);
		if (t === "VP8X") return [1 + r(24) + 65536 * e[26], 1 + r(27) + 65536 * e[29]];
		if (t === "VP8 ") return [r(26) & 16383, r(28) & 16383];
		if (t === "VP8L") return [1 + (r(21) & 16383), 1 + (n.getUint32(21, !0) >>> 14 & 16383)];
	}
	throw Error("画像の寸法を確認できません");
}
// src/editor/storage.ts
function U0(e, t) {
	if (t === "image/gif") return !0;
	if (t === "image/webp") return String.fromCharCode(...e.slice(12, 16)) === "VP8X" && !!(e[20] & 2);
	if (t === "image/png") {
		let t = new DataView(e.buffer, e.byteOffset, e.length);
		for (let n = 8; n + 12 <= e.length; n += 12 + t.getUint32(n)) {
			let e = t.getUint32(n + 4);
			if (e === 0x6163544c) return !0;
			if (e === 0x49444154) break;
		}
	}
	return !1;
}
async function W0(e, t, n = !1) {
	if (!e.size || e.size > 2e7) throw Error("画像は20MB以下にしてください");
	let r = await e.arrayBuffer(), i = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", r)), (e) => e.toString(16).padStart(2, "0")).join(""), a = new Uint8Array(r), o = String.fromCharCode(...a.slice(0, 12)), s = o.startsWith("PNG\r\n\n") ? "image/png" : o.startsWith("ÿØÿ") ? "image/jpeg" : o.startsWith("RIFF") && o.endsWith("WEBP") ? "image/webp" : /^GIF8[79]a/.test(o) ? "image/gif" : null;
	if (!s) throw Error("PNG・JPEG・WebP・GIFの画像を選んでください。HEICは未対応です");
	if (n && U0(a, s)) throw Error("粒子には静止PNG・JPEG・WebPを使用してください");
	let c = H0(a, s);
	if (!c[0] || !c[1] || c[0] * c[1] > 25e6 || Math.max(...c) > 16384) throw Error("元画像は2500万画素、長辺16384px以内にしてください");
	let l = e.type === s ? e : new Blob([r], { type: s }), u = new Image(), d = URL.createObjectURL(l);
	try {
		u.src = d, await u.decode();
	} catch {
		throw Error("画像を読み込めません");
	} finally {
		URL.revokeObjectURL(d);
	}
	let f = u.naturalWidth, p = u.naturalHeight;
	if (!f || !p || f * p > 25e6 || Math.max(f, p) > 16384) throw Error("画像の画素数が大きすぎます");
	return {
		blob: l,
		image: u,
		asset: {
			..._0(),
			id: "img_" + i,
			hash: i,
			bytes: l.size,
			width: f,
			height: p,
			mime: s,
			name: t.slice(0, 150)
		},
		raw: c
	};
}
// src/editor/decor/geometry.ts
var G0 = 2 * Math.PI;
function K0(e, t, n, r = 1, i = -Math.PI / 2) {
	let a = new Path2D(), o = r === 1 ? e : e * 2;
	for (let e = 0; e < o; e++) {
		let s = i + G0 * e / o, c = e % 2 ? r : 1;
		a.lineTo(Math.cos(s) * t * c / 2, Math.sin(s) * n * c / 2);
	}
	return a.closePath(), a;
}
function q0(e, t, n) {
	let r = new Path2D(), i = t / 2, a = n / 2, o = Math.min(i, a), s = e.bend / 100;
	switch (e.shape) {
		case "四角形":
			r.rect(-i, -a, t, n);
			break;
		case "角丸四角形":
			r.roundRect(-i, -a, t, n, Math.min(o, e.radius));
			break;
		case "円":
			r.arc(0, 0, o, 0, G0);
			break;
		case "楕円":
			r.ellipse(0, 0, i, a, 0, 0, G0);
			break;
		case "三角形":
			r.moveTo(0, -a), r.lineTo(i, a), r.lineTo(-i, a), r.closePath();
			break;
		case "菱形": return K0(4, t, n);
		case "五角形": return K0(5, t, n);
		case "六角形": return K0(6, t, n);
		case "八角形": return K0(8, t, n, 1, Math.PI / 8);
		case "星": return K0(e.sides, t, n, e.depth / 100);
		case "多角形": return K0(e.sides, t, n);
		case "ハート":
			r.moveTo(0, a), r.bezierCurveTo(-1.94 * i, -.18 * a, -.63 * i, -1.61 * a, 0, -.66 * a), r.bezierCurveTo(.63 * i, -1.61 * a, 1.94 * i, -.18 * a, 0, a), r.closePath();
			break;
		case "直線":
			r.moveTo(-i, 0), r.lineTo(i, 0);
			break;
		case "矢印": {
			let t = i * (1 - 2 * e.depth / 100);
			r.moveTo(-i, -a * .32), r.lineTo(t, -a * .32), r.lineTo(t, -a), r.lineTo(i, 0), r.lineTo(t, a), r.lineTo(t, a * .32), r.lineTo(-i, a * .32), r.closePath();
			break;
		}
		case "曲線":
			r.moveTo(-i, s * a * .6), r.quadraticCurveTo(0, -s * a * 2.5, i, s * a * .6);
			break;
		case "波線":
			for (let n = 0; n <= e.sides * 24; n++) {
				let i = n / (e.sides * 24);
				r.lineTo((i - .5) * t, Math.sin(i * G0 * e.sides) * a * s);
			}
			break;
		case "十字": {
			let t = e.depth / 100;
			r.moveTo(-t * i, -a);
			for (let e = 0; e < 4; e++) {
				let n = e * G0 / 4, o = Math.cos(n), s = Math.sin(n);
				for (let [e, n] of [
					[t, -1],
					[t, -t],
					[1, -t]
				]) r.lineTo(i * (e * o - n * s), a * (e * s + n * o));
			}
			r.closePath();
			break;
		}
		case "三日月":
			r.arc(0, 0, o, -Math.PI / 2, Math.PI / 2, !0), r.bezierCurveTo(-o * e.depth / 80, o * .48, -o * e.depth / 80, -o * .48, 0, -o), r.closePath();
			break;
		case "リング":
			r.arc(0, 0, o, 0, G0), r.moveTo(o * e.depth / 100, 0), r.arc(0, 0, o * e.depth / 100, 0, G0, !0);
			break;
		case "扇形":
			r.moveTo(0, 0), r.arc(0, 0, o, (-90 - e.sweep / 2) * G0 / 360, (-90 + e.sweep / 2) * G0 / 360), r.closePath();
			break;
		case "自由形状":
			for (let [i, a] of e.points) r.lineTo((i / 100 - .5) * t, (a / 100 - .5) * n);
			r.closePath();
	}
	return r;
}
function J0(e, t, n) {
	n.edge !== "なし" && (e.save(), e.lineWidth = n.width, e.lineJoin = "round", e.lineCap = n.line === "点線" ? "round" : n.cap, n.line === "点線" && e.setLineDash([.01, n.width * 2.3]), n.line === "破線" && e.setLineDash([n.width * 3, n.width * 1.8]), n.line === "二重線" && (e.lineWidth = n.width * 3, e.stroke(t), e.globalCompositeOperation = "destination-out", e.lineWidth = n.width), e.stroke(t), e.restore());
}
function Y0(e, t, n, r, i) {
	let a = t.part + t.gap, o = Math.hypot(n, r) / 2, s = Math.ceil(o / a) + 3;
	if (s * s > 12500) throw Error("模様が細かすぎます。間隔を広げてください");
	e.save(), e.rotate(t.direction * G0 / 360), e.translate(t.ox % (a * 2), t.oy % (a * 2));
	let c = K0(5, t.part, t.part, .42);
	!t.gap && !i && (e.fillStyle = t.color, e.fillRect(-o - a * 2, -o - a * 2, 2 * o + 4 * a, 2 * o + 4 * a));
	for (let n = -s; n <= s; n++) for (let r = -s; r <= s; r++) {
		let o = (r + n) % 2;
		e.fillStyle = o ? t.second : t.color, i ? (e.save(), e.translate(r * a + Math.abs(n % 2) * a / 2, n * a), e.rotate(o ? .38 : 0), e.fill(c), e.restore()) : (t.gap || o) && e.fillRect(r * a, n * a, t.part, t.part);
	}
	e.restore();
}
function X0(e, t, n, r, i, a, o, s = 100) {
	let c = s === 100 ? "" : Math.round(255 * s / 100).toString(16).padStart(2, "0");
	if (t === "単色" || t === "なし") return n + c;
	let l = o * G0 / 360, u = Math.cos(l), d = Math.sin(l), f = (Math.abs(u * i) + Math.abs(d * a)) / 2, p = e.createLinearGradient(-f * u, -f * d, f * u, f * d), m = t === "金属光沢" ? [
		r,
		n,
		"#fffdf1",
		n,
		r,
		n,
		"#fff8d6",
		r,
		n
	] : [n, r];
	return m.forEach((e, t) => p.addColorStop(t / (m.length - 1), e + c)), p;
}
function Z0(e, t, n, r, i) {
	n.paint !== "なし" && (e.save(), e.globalAlpha *= n.fillOpacity / 100, ["市松", "星柄"].includes(n.paint) ? (e.clip(t), Y0(e, n, r, i, n.paint === "星柄")) : e.fill(t), e.restore());
}
function Q0(e, t, n, r) {
	let i = q0(t, n, r);
	J0(e, i, t), $a(t.shape) || (e.save(), e.globalCompositeOperation = "destination-over", Z0(e, i, t, n, r), e.restore());
}
// src/editor/decor/ornaments.ts
var $0 = (e, t) => e.stroke(new Path2D(t)), ev = (e, t) => e.fill(new Path2D(t));
function tv(e, t, n) {
	let r = new Path2D();
	return r.arc(e, t, n, 0, G0), r;
}
function nv(e, t, n, r, i) {
	if (!(t === "なし" || i <= 0)) {
		switch (e.save(), e.translate(n, r), e.scale(i, i), t) {
			case "丸":
				e.fill(tv(0, 0, 1));
				break;
			case "王冠":
				ev(e, "M-1 -.54 L-.44 -.2 0 -.92 .44 -.2 1 -.54 .77 .44 -.77 .44 Z M-.79 .56 H.79 V.75 H-.79Z");
				break;
			case "花":
				for (let t = 0; t < 5; t++) e.rotate(G0 / 5), ev(e, "M0 0 Q-.6 -.66 -.1 -1 L0 -.85 .1 -1 Q.6 -.66 0 0");
				break;
			case "月":
				ev(e, "M.6 -.9 A1 1 0 1 0 .6 .9 Q-.72 0 .6 -.9");
				break;
			case "菱形":
				e.fill(K0(4, 1.5, 2));
				break;
			default: e.fill(K0(5, 2, 2, .44));
		}
		e.restore();
	}
}
function rv(e, t, n) {
	return Math.max(0, Math.min(e.part, (Math.min(t, n) - 2 * e.pad) / 2));
}
function iv(e, t, n, r) {
	if (!(n < 1)) {
		if (e.save(), e.scale(n / 100, n / 100), e.fillStyle = e.strokeStyle, e.lineWidth = r * 100 / n, ![
			"DC001",
			"DC002",
			"DC021"
		].includes(t)) e.fillStyle = "#18324c", fv(e, +t.slice(2));
		else if (t === "DC002") $0(e, "M0 96 L0 32 Q24 35 24 5 L0 0 L5 24 Q35 24 32 0 H96 M8 90 Q8 46 38 38 Q46 8 90 8 M14 62 Q30 52 33 33 Q52 30 62 14"), ev(e, "M0 0 L18 10 11 11 10 18Z M26 26 L47 38 39 39 38 47Z M20 2 L45 6 58 0 45 -6Z M2 20 L6 45 0 58 -6 45Z"), nv(e, "菱形", 23, 23, 6);
		else {
			$0(e, "M2 97 Q-1 50 10 24 C17 3 41 6 38 21 C34 35 16 26 24 18 M97 2 Q50 -1 24 10 C3 17 6 41 21 38 C35 34 26 16 18 24 M7 7 Q37 3 63 17 T96 12 M7 7 Q3 37 17 63 T12 96");
			for (let t = 0; t < 2; t++) e.save(), t && e.transform(0, 1, 1, 0, 0, 0), ev(e, "M27 37 C38 31 55 29 56 17 Q64 33 27 37 M44 10 Q72 -8 90 7 C68 2 61 21 44 10 M54 14 Q73 24 80 14 Q75 32 54 14 M6 7 Q6 -2 18 2 Q13 11 6 7"), e.fill(tv(49, 22, 2.2)), e.fill(tv(87, 13, 1.7)), e.restore();
			nv(e, "菱形", 36, 36, 4.2);
		}
		e.restore();
	}
}
function av(e, t, n, r, i) {
	let a = n - 2 * t.pad, o = r - 2 * t.pad, s = rv(t, n, r), c = a / 2, l = o / 2;
	if (!(a <= 0 || o <= 0)) {
		if (!i) {
			let n = new Path2D();
			if (n.roundRect(-c, -l, a, o, Math.min(c, l, t.radius)), Z0(e, n, t, a, o), t.edge === "なし") return;
			J0(e, n, t);
			let r = Math.min(c * .35, l * .35, 6 + t.width), i = new Path2D();
			if (i.roundRect(-c + r, -l + r, a - r * 2, o - r * 2, Math.max(0, t.radius - r)), e.save(), e.lineWidth = Math.max(.5, t.width * .42), e.stroke(i), e.restore(), t.id === "DC013") return;
			if (t.repeat) for (let n = 0; n < 4; n++) {
				e.save(), e.rotate(n * G0 / 4);
				let i = n % 2 ? o : a, c = n % 2 ? a : o, l = Math.max(0, i / 2 - s), u = Math.min(150, Math.floor(l / (t.gap + 10)));
				e.fillStyle = e.strokeStyle;
				let d = +t.id.slice(2);
				if (d >= 3 && d <= 20 && d !== 13) {
					let n = Math.min(38, s * .38);
					if (n > 2 && l > n) {
						let i = Math.min(90, Math.floor(2 * l / (n + t.gap)));
						for (let a = 0; a < Math.max(1, i); a++) {
							if (e.save(), e.translate((a - (i - 1) * .5) * 2 * l / Math.max(1, i), -c / 2 + r), d === 19) e.fillRect(-n * .29, -n * .14, n * .58, n * .28);
							else if (d === 14) e.beginPath(), e.arc(0, 0, n * .5, 0, Math.PI), e.stroke();
							else {
								e.scale(n / 100, n / 100), e.lineWidth = Math.min(6, t.width * 100 / n);
								let r = {
									3: 40,
									4: 46,
									5: 45,
									6: 37,
									7: 46,
									8: 44,
									9: 45,
									10: 43,
									11: 49,
									12: 55,
									15: 47,
									16: 48,
									17: 38,
									18: 50,
									20: 39
								}[d];
								e.fillStyle = "#173449", pv(e, r);
							}
							e.restore();
						}
					}
					e.restore();
				} else {
					l > 12 && nv(e, "菱形", 0, -c / 2 + r, 6);
					for (let n = 1; n <= u; n++) for (let i of [-1, 1]) nv(e, n % 3 ? "丸" : "菱形", i * n * l / (u + 1), -c / 2 + r, 1.65 + t.width * .25);
					e.restore();
				}
			}
		}
		for (let [n, [r, i]] of [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		].entries()) t.corners[n] && (e.save(), e.translate(r * c, i * l), e.scale(-r, -i), iv(e, t.id, s, t.width), e.restore());
	}
}
function ov(e, t, n) {
	let r = Math.min(n / 7, t.part / 2), i = n / 2 - r;
	e.save(), e.fillStyle = e.strokeStyle;
	let a = +t.id.slice(2), o = a >= 39 && a <= 55 && a !== 41 && a !== 42, s = new Path2D();
	if (o) {
		let n = r * 2, o = t.repeat ? Math.min(80, Math.floor((i - r) / (n + t.gap))) : 0;
		for (let r = -o; r <= o; r++) (r || t.mid === "なし") && (e.save(), e.translate(r * i / (o + 1), 0), e.scale(n / 100, n / 100), e.lineWidth = Math.min(7, t.width * 65 / n), e.fillStyle = t.color, pv(e, a), e.restore());
	}
	s.moveTo(-i, 0), s.lineTo(!o && t.mid === "なし" ? 0 : -1.18 * r, 0), s.moveTo(!o && t.mid === "なし" ? 0 : r * 1.18, 0), s.lineTo(i, 0), J0(e, s, t), nv(e, t.start, -i, 0, r * .68), nv(e, t.end, i, 0, r * .68), nv(e, t.mid, 0, 0, r);
	for (let n of [-1, 1]) {
		let a = Math.min(200, Math.floor((i - r * 2) / (t.gap + r * .5)));
		if (t.repeat && !o) for (let t = 1; t <= a; t++) nv(e, "菱形", n * (r * 1.4 + t * (i - 2 * r) / (a + 1)), 0, r * .16);
		t.mid !== "なし" && (e.save(), e.scale(n * r, r), e.lineWidth = t.width / r * .46, $0(e, "M.96 -.45 Q1.4 -.08 2.7 -.4 M.96 .45 Q1.4 .08 2.7 .4"), e.restore());
	}
	e.restore();
}
function sv(e, t, n, r) {
	let i = n / 2, a = r / 2, o = Math.min(t.part, i / 2), s = new Path2D();
	if (t.id === "DC079") s.roundRect(-i, -a, n, r, t.radius);
	else {
		for (let s of [-1, 1]) {
			e.save(), e.scale(s, 1);
			let c = new Path2D();
			c.moveTo(i - 1.6 * o, -a * .55), c.lineTo(i, -a * .55), c.lineTo(i - .4 * o, a * .18), c.lineTo(i, a), c.lineTo(i - 1.6 * o, a), c.closePath(), Z0(e, c, t, n, r), J0(e, c, t), e.beginPath(), e.moveTo(i - o, a * .55), e.lineTo(i - 1.6 * o, a), e.lineTo(i - 1.6 * o, a * .55), e.closePath(), e.fillStyle = "#11072485", e.fill(), e.restore();
		}
		s.rect(-i + o, -a, n - o * 2, r * .77);
	}
	Z0(e, s, t, n, r), J0(e, s, t);
}
function cv(e, t, n, r) {
	let i = Math.min(n, r) * .47;
	e.save(), e.scale(i, i), e.fillStyle = X0(e, t.paint, t.color, t.second, 2, 2, t.direction), e.strokeStyle = X0(e, t.edge, t.ink, t.accent, 2, 2, t.direction);
	let a = t.width / i;
	e.lineWidth = a;
	let o = new Path2D();
	if (t.id === "DC057") o = new Path2D("M0 -1 Q.57 -.71 .94 -.78 Q1 .58 0 1.08 Q-1 .58 -.94 -.78 Q-.57 -.71 0 -1Z");
	else if (t.id === "DC087") {
		let t = Array.from({ length: 48 }, (e, t) => {
			let n = t * G0 / 48, r = .98 + .048 * Math.sin(7 * n) + .037 * Math.sin(5 * n + 2) + .013 * Math.cos(17 * n);
			return {
				x: r * Math.cos(n),
				y: r * Math.sin(n)
			};
		});
		o.moveTo(t[0].x, t[0].y);
		for (let e = 0; e < t.length; e++) {
			let n = (e) => t[(e + t.length) % t.length], r = n(e - 1), i = n(e), a = n(e + 1), s = n(e + 2);
			o.bezierCurveTo(i.x + (a.x - r.x) / 6, i.y + (a.y - r.y) / 6, a.x - (s.x - i.x) / 6, a.y - (s.y - i.y) / 6, a.x, a.y);
		}
		o.closePath();
		for (let [t, n, r] of [
			[
				.8,
				.75,
				.06
			],
			[
				-.83,
				-.7,
				.08
			],
			[
				.93,
				-.65,
				.033
			]
		]) e.fill(tv(t, n, r));
	} else t.id === "DC091" ? o.roundRect(-n / (2 * i), -.86, n / i, 1.72, .08) : o = tv(0, 0, 1);
	if (Z0(e, o, t, 2, 2), t.rim) {
		if (e.stroke(o), e.save(), e.scale(.915, .915), e.lineWidth *= .5, e.stroke(o), e.restore(), t.id !== "DC091") {
			if (t.id === "DC087") {
				let t = e.createRadialGradient(0, 0, .71, 0, 0, .97);
				t.addColorStop(0, "#24071566"), t.addColorStop(.45, "#ffd5b24f"), t.addColorStop(1, "#340b257a"), e.fillStyle = t, e.fill(o);
			}
			e.stroke(tv(0, 0, .72)), e.fillStyle = e.strokeStyle;
			for (let n = 0; n < 52; n++) e.rotate(G0 / 52), (!t.around || Math.abs(n + 1 - 26) > 11) && e.fill(tv(0, .81, n % 4 ? .012 : .023));
		} else for (let t = 0; t < 32; t++) e.fillStyle = e.strokeStyle, e.fillRect((t / 32 - .5) * n / i * .86, .64, .025, .045);
	}
	e.fillStyle = e.strokeStyle, nv(e, t.symbol, 0, t.id === "DC091" ? -.35 : -.4, .185), t.band && (e.save(), e.translate(0, .64), sv(e, {
		...t,
		id: "DC072",
		part: .27,
		width: a
	}, 2.18, .26), e.restore()), e.restore();
}
function lv(e, t, n, r) {
	let i = Math.min(n, r) / 100;
	e.save(), e.scale(i, i), e.fillStyle = X0(e, t.paint, t.color, t.second, 100, 100, t.direction), e.strokeStyle = X0(e, t.edge, t.ink, t.accent, 100, 100, t.direction), e.lineWidth = t.width / i;
	let a = (n) => {
		Z0(e, n, t, 100, 100), J0(e, n, {
			...t,
			width: t.width / i
		});
	};
	switch (t.id) {
		case "DC100":
			$0(e, "M23 49 Q-51 14 6 -49");
			for (let t = 0; t < 10; t++) {
				let n = t / 10, r = (1 - n) ** 2 * 23 - 102 * n * (1 - n) + 6 * n * n, i = (1 - n) ** 2 * 49 + 28 * n * (1 - n) - 49 * n * n;
				for (let t of [-1, 1]) e.save(), e.translate(r, i), e.rotate(Math.atan2(-70 - 56 * n, -148 + 262 * n) + t * .82), a(new Path2D("M0 0 Q12 -10 24 0 Q12 8 0 0")), e.strokeStyle = "#fffad88c", e.lineWidth = .45, $0(e, "M0 0 L21 0"), e.restore();
			}
			break;
		case "DC111":
			a(new Path2D("M-48 -9 L-29 -36 29 -36 48 -9 0 39Z")), [
				"M-48 -9 L-23 -9 -29 -36Z",
				"M-29 -36 L0 -9 -23 -9Z",
				"M-23 -9 L0 39 -48 -9Z",
				"M0 39 L0 -9 23 -9Z",
				"M0 -9 L29 -36 23 -9Z",
				"M23 -9 L48 -9 0 39Z"
			].forEach((t, n) => {
				e.fillStyle = [
					"#ffffff9a",
					"#04043a22",
					"#21134d66",
					"#ffffff46",
					"#ffffffaa",
					"#05194f4e"
				][n], ev(e, t);
			}), e.lineWidth *= .56, $0(e, "M-48 -9 H48 M-29 -36 L-23 -9 0 39 23 -9 29 -36 M-23 -9 L0 -36 23 -9"), e.fillStyle = "#fff", nv(e, "菱形", 23, -9, 7);
			break;
		case "DC124": {
			e.translate(0, 37), e.scale(Math.min(1.4, n / (i * 136)), 1);
			let t = new Path2D();
			t.arc(0, 0, 69, -2.87, -.27), t.arc(0, 0, 29, -.27, -2.87, !0), t.closePath(), a(t);
			for (let t = 0; t <= 16; t++) e.save(), e.rotate(-1.3 + 2.6 * t / 16), e.lineWidth = .7, $0(e, "M0 0 L0 -69"), t % 2 && (e.fillStyle = "#ffffff42", ev(e, "M0 -29 L0 -68 11 -67 4.6 -28Z")), t % 3 == 2 && (e.fillStyle = e.strokeStyle, nv(e, "花", 0, -52, 4.5)), e.restore();
			e.fillStyle = e.strokeStyle, e.fill(tv(0, 0, 3));
			break;
		}
		case "DC136": {
			let n = new Path2D();
			for (let e = 0; e < t.sides; e++) for (let [r, i] of [
				[0, 40],
				[.18, 49],
				[.56, 49],
				[.74, 40]
			]) {
				let a = (e + r) * G0 / t.sides;
				n.lineTo(Math.cos(a) * i, Math.sin(a) * i);
			}
			n.closePath(), n.moveTo(14, 0), n.arc(0, 0, 14, 0, G0, !0), a(n), e.stroke(tv(0, 0, 21)), e.stroke(tv(0, 0, 34)), e.fillStyle = e.strokeStyle;
			for (let t = 0; t < 8; t++) e.rotate(G0 / 8), e.fill(tv(0, 27, 3));
			break;
		}
	}
	e.restore();
}
// src/editor/decor/engraving.ts
var uv = Math.PI * 2;
function dv(e) {
	let t = e.strokeStyle, n = e.fillStyle, r = e.lineWidth, i = (n, i = 1) => {
		e.lineWidth = r * i, e.strokeStyle = t, e.stroke(new Path2D(n));
	}, a = (n, r = t) => {
		e.fillStyle = r, e.fill(new Path2D(n), "evenodd");
	}, o = (e) => {
		a(e, n), i(e);
	}, s = (n, i, a, o = !1) => {
		e.beginPath(), e.arc(n, i, a, 0, uv), o ? (e.strokeStyle = t, e.lineWidth = r, e.stroke()) : (e.fillStyle = t, e.fill());
	}, c = (t, n, r = 0) => {
		for (let i = 0; i < t; i++) e.save(), e.rotate(r * i), n(i), e.restore();
	}, l = (e, t) => c(e, t, uv / e), u = (t) => c(2, (n) => {
		n && e.scale(-1, 1), t();
	}), d = (t, n, r, i, a = 0) => {
		e.save(), e.translate(t, n), e.rotate(a), e.scale(r, r), i(), e.restore();
	}, f = (e, t, n) => d(e, t, n / 50, () => a("M0 -50Q4 -3 38 0Q4 3 0 50Q-4 3 -38 0Q-4 -3 0 -50"));
	return {
		line: i,
		cut: a,
		face: o,
		dot: s,
		repeat: c,
		radial: l,
		mirror: u,
		at: d,
		sparkle: f,
		leaf: () => {
			o("M0 0Q-17 -23 1 -42Q18 -23 0 0Z"), i("M0 0V-37 M0 -12L-6 -22M0 -19L7 -29", .56);
		},
		flower: (e) => {
			l(e, (t) => {
				o(e === 5 ? "M0 0Q-27 -26 -7 -43L0 -36 7 -43Q27 -26 0 0Z" : "M0 0C-32 -27 0 -62 13 -34Q22 -17 0 0Z"), i("M0 -6L-3 -24", .6);
			}), s(0, 0, 7), l(10, () => s(0, -11, 1.6));
		},
		rose: () => {
			c(13, (t) => {
				let n = 1 - t * .067;
				e.scale(n, n), o("M-32 13C-56 -12 -31 -45 -4 -40Q30 -52 43 -7Q2 -35 -32 13Z"), i("M-31 7Q-17 -40 25 -21", .58);
			}, 2.38), s(0, 0, 3);
		},
		lily: () => {
			l(6, (t) => {
				t % 2 && e.scale(.81, .81), o("M0 2C-21 -32 -2 -32 4 -49Q29 -23 0 2Z"), i("M0 0L6 -32", .6), s(0, -16, 1.6);
			}), l(7, () => {
				i("M0 0Q3 -9 -5 -18"), s(-5, -18, 2);
			});
		},
		feather: () => {
			o("M-42 8Q-28 -19 -6 -15L-17 -5 -1 -15Q33 -17 50 3Q28 17 10 16L19 6 5 16 -15 15 -8 8 -21 15Z"), i("M-51 13Q-9 -4 44 2", 1.3), c(13, (t) => {
				e.translate(t * 5 - 28, 0), i("M0 4L10 -10M0 4L8 13", .39);
			});
		},
		jewel: () => {
			o("M0 -47L31 -14 21 28 0 46 -24 25 -31 -14Z"), a("M0 -47L-8 -9 31 -14ZM-8 -9L0 46 21 28Z"), i("M-31 -14L-8 -9 -24 25M-8 -9L31 -14");
		},
		plume: () => u(() => {
			a("M2 43Q-13 -16 45 -21Q31 -2 14 2Q28 3 35 15Q14 11 2 43"), i("M3 38C0 13 26 -22 39 -2C45 8 32 13 31 3");
		}),
		chain: (i) => c(i, (a) => {
			e.translate((a - (i - 1) / 2) * 13, 0), a % 2 && e.scale(1, .42), e.beginPath(), e.ellipse(0, 0, 10, 6, 0, 0, uv), e.lineWidth = r * 2.8, e.strokeStyle = n, e.stroke(), e.strokeStyle = t, e.lineWidth = r * 1.5, e.stroke();
		}),
		knot: (t) => c(t, (t) => {
			e.translate(0, t * 3 - 4), i("M-49 6C-3 5 20 -31 32 -16C47 5 -16 30 -14 3S-43 -26 -32 -4S15 2 49 -4", .96);
		}),
		wing: () => {
			c(7, (t) => {
				e.translate(t * 3, t * 4);
				let n = 1 - t * .087;
				e.scale(n, n), o("M0 0Q24 -28 79 -40Q63 -17 0 7Z"), i("M4 2Q33 -12 64 -30", .62);
			});
		},
		scroll: () => i("M-50 0C-4 25 39 -32 46 -4C54 19 12 23 23 0Q31 -10 35 -1 M-39 3Q-15 -20 5 -3"),
		cloud: () => {
			o("M-47 6Q-52 -12 -26 -11Q-22 -32 7 -17Q21 -24 26 -6Q51 -7 46 9Q41 15 30 15H-38Z"), i("M-40 3H10M-16 9H38M-13 -8H11");
		},
		circuit: () => {
			i("M-45 22H-21L15 -14H41M-45 14H-24L-6 -4V-33M-30 31H-17L16 -2H35"), s(41, -14, 4, !0), s(-6, -33, 4, !0), s(35, -2, 4);
		},
		magic: () => {
			s(0, 0, 45, !0), s(0, 0, 40, !0), l(3, () => i("M0 -40L34 20H-34Z")), l(12, (e) => s(0, -35, e % 3 ? 1.7 : 3)), s(0, 0, 18, !0), f(0, 0, 15);
		},
		ink: t,
		body: n
	};
}
function fv(e, t) {
	let { line: n, cut: r, dot: i, repeat: a, mirror: o, at: s, sparkle: c, leaf: l, flower: u, rose: d, lily: f, feather: p, jewel: m, plume: h, knot: g, cloud: _ } = dv(e), v = (t) => a(2, (n) => {
		n && e.transform(0, 1, 1, 0, 0, 0), t();
	}), y = () => v(() => {
		n("M5 5Q32 38 98 7", .7), a(4, (e) => s(43 + e * 13, 20 - e * 2, .37, l, e % 2 ? .68 : 2.5));
	});
	switch (t) {
		case 3:
			v(() => {
				n("M1 97C51 51 -13 66 24 22S86 16 79 28Q68 42 57 25"), s(61, 18, .47, h, 1.3);
			}), s(16, 16, .39, () => u(8));
			break;
		case 4:
			v(() => {
				n("M0 9C49 -18 22 51 50 32C79 6 48 0 46 13Q43 25 99 5"), r("M6 6Q66 40 34 47Q44 28 6 6");
			}), s(13, 13, .28, d);
			break;
		case 5:
			v(() => {
				a(3, (t) => {
					e.translate(0, t * 4), n("M0 0Q21 66 96 2", .65);
				}), s(71, 17, .69, l, 1.06);
			});
			break;
		case 6:
			v(() => {
				n("M0 98V0H93M10 73V10H76M20 43V20H43"), r("M0 8V54L7 38Z M18 18L50 20 33 33Z");
			});
			break;
		case 7:
		case 28:
			v(() => a(t === 7 ? 5 : 4, (r) => {
				e.translate(11 + r * 20, t === 7 ? 0 : 11), n("M-10 0Q0 39 10 0M-8 0Q0 28 8 0", .65), i(0, 21, 2.6);
			})), t === 28 && s(29, 29, .48, () => u(7));
			break;
		case 8:
		case 22:
			y(), s(21, 21, .54, d), t === 22 && v(() => s(56, 23, .3, d));
			break;
		case 9:
		case 25:
			y(), v(() => n("M7 0C-8 28 58 59 65 32Q66 16 54 30", .7)), t === 25 && s(32, 32, .76, l, 2.3);
			break;
		case 10:
		case 24:
			v(() => {
				n("M4 5L65 19L93 4 M45 14L72 35"), s(66, 19, .36, () => u(5));
			}), s(17, 17, t === 10 ? .34 : .57, () => u(5));
			break;
		case 11:
		case 29:
			v(() => {
				n("M2 5Q29 2 94 12"), a(4, (e) => c(45 + e * 14, 10, e % 2 ? 5 : 9));
			}), t === 11 ? r("M36 3A24 24 0 1 0 43 43Q8 46 36 3") : s(27, 27, .6, m, .78);
			break;
		case 12:
			v(() => {
				n("M0 77L22 49V21L90 1"), i(45, 14, 4);
			}), s(21, 21, .45, m, .78);
			break;
		case 14:
			v(() => n("M0 100A100 100 0 0 1 100 0 M0 86Q13 13 86 0")), r("M4 4L34 6 6 34Z");
			break;
		case 15:
			v(() => {
				n("M0 97V31H41V5H13V53H53V14H91"), i(27, 17, 6, !0);
			});
			break;
		case 16:
		case 33:
			v(() => s(48, 12, .98, () => g(t === 16 ? 2 : 4))), t === 33 && s(20, 20, .45, () => u(5));
			break;
		case 17:
		case 34:
			v(() => {
				r("M0 0H92L67 16H0Z"), i(17, 24, 5, !0), n("M0 45L45 0M37 22H65");
			}), t === 34 && a(4, (e) => n("M" + (24 + e * 6) + " 31l8 -8"));
			break;
		case 18:
		case 35:
			v(() => {
				n("M0 96V37L37 0H98M7 98V41L41 7H87M19 80V44L49 14H64"), i(64, 14, 3);
			}), t === 18 ? r("M0 0H25L0 25Z") : v(() => i(19, 80, 5, !0));
			break;
		case 19:
			e.fillStyle = e.strokeStyle, v(() => a(5, (t) => e.fillRect(2 + t * 20, 2, 12, 9))), n("M3 84V20H87");
			break;
		case 20:
			v(() => n("M-3 91Q7 55 1 3Q12 1 91 -3M6 77L11 10 80 5", .8)), c(19, 21, 15);
			break;
		case 23:
			y(), s(31, 31, .71, f);
			break;
		case 26:
			v(() => {
				n("M11 9Q41 28 99 3"), a(7, (e) => s(e * 11 + 16, 12, .54, l, e % 2 ? 1 : 2.18));
			});
			break;
		case 27:
			v(() => s(49, 21, 1, p, .32));
			break;
		case 30:
			v(() => {
				n("M0 0L64 0 0 64ZM10 10L38 10 10 38Z"), i(78, 1, 5, !0);
			});
			break;
		case 31:
			v(() => {
				n("M2 91V2H91M17 9L17 58 44 9Z"), a(5, (e) => n("M6 6L" + (21 + e * 13) + " " + (72 - e * 12), .56));
			});
			break;
		case 32:
			v(() => s(47, 18, .87, _));
			break;
		default: throw Error("未定義の角 " + t);
	}
}
function pv(e, t) {
	let { line: n, cut: r, dot: i, repeat: a, at: o, leaf: s, flower: c, rose: l, feather: u, knot: d, chain: f, scroll: p, circuit: m, magic: h } = dv(e);
	switch (t) {
		case 37:
			n("M-49 -6H49M-49 6H49", .6);
			break;
		case 38:
			a(7, (e) => i(e * 14 - 42, 0, 3));
			break;
		case 39:
			n("M-50 0Q-25 -29 0 0T50 0M-50 8Q-25 -21 0 8T50 8");
			break;
		case 40:
			p();
			break;
		case 43:
			c(5);
			break;
		case 44:
			l();
			break;
		case 45:
			p(), o(-10, 0, .8, s, -.81), o(-10, 0, .8, s, 2.25);
			break;
		case 46:
			a(4, (t) => {
				e.translate(t * 25 - 37, 0), i(0, 0, 12, !0), i(0, 0, 7, !0), i(0, 16, 2);
			});
			break;
		case 47:
			d(3);
			break;
		case 48:
			a(3, (t) => {
				e.translate(0, t * 5 - 5), n("M-50 0Q-25 -23 0 0T50 0 M-50 0Q-25 23 0 0T50 0", .65);
			});
			break;
		case 49:
			h();
			break;
		case 50:
			m();
			break;
		case 51:
			n("M-50 -14H50M-50 14H50M-48 -13V13M48 -13V13"), a(5, (t) => {
				e.fillRect(t * 19 - 44, -23, 9, 5), e.fillRect(t * 19 - 44, 18, 9, 5);
			});
			break;
		case 52:
			r("M0 39C-85 -18 -20 -61 0 -26C20 -61 85 -18 0 39");
			break;
		case 53:
			u();
			break;
		case 54:
			i(-26, 0, 18, !0), i(-26, 0, 9, !0), n("M-8 0H48V14H40V7H26V14H20V0");
			break;
		case 55:
			a(5, (e) => {
				i(e * 20 - 40, 0, 9, !0), i(e * 20 - 43, -3, 2.5);
			});
			break;
		default: f(6);
	}
}
function mv(e, t, n, r) {
	let i = +t.id.slice(2), a = {
		71: "M-49 -40H49V40H-49Z",
		73: "M-50 -8Q-23 -60 0 -31T50 -8L46 41Q29 10 0 25T-50 41Z",
		74: "M-38 -48H50L38 48H-50Z",
		75: "M-50 -40H50L40 0 50 40H-50L-40 0Z",
		76: "M-50 0L-38 -43H48V43H-38Z",
		77: "M-48 -47H48V18L32 47H-48Z",
		78: "M-47 -25Q-41 -24 -40 -46H40Q41 -24 47 -25V25Q41 25 40 46H-40Q-41 25 -47 25Z",
		80: "M-46 -43C-8 -64 7 -13 49 -37L38 8 48 46C14 57 -10 13 -46 38Z",
		81: "M-35 -48H35L43 -11V48H-43V-11Z",
		82: "M-48 -47H48L46 -22 49 4 46 22 48 47H-49L-47 26 -50 0 -47 -23Z",
		83: "M-50 -49H50V49H-50Z",
		84: "M-49 0L-36 -46H36L49 0 36 46H-36Z",
		85: "M-49 -42H49V25H-15L-31 49 -28 25H-49Z"
	}, o = new Path2D();
	if (o.addPath(new Path2D(a[i]), new DOMMatrix().scale(n / 100, r / 100)), Z0(e, o, t, n, r), J0(e, o, t), t.edge === "なし") return;
	e.fillStyle = e.strokeStyle;
	let { dot: s, line: c, repeat: l } = dv(e);
	i === 76 && s(-.39 * n, 0, r * .087, !0), i === 81 && s(0, -r * .32, r * .065, !0), i === 77 && (e.scale(n / 100, r / 100), e.fill(new Path2D("M32 47V18H48Z"))), i === 83 && l(14, (t) => {
		for (let i of [-1, 1]) e.fillRect((t / 14 - .48) * n, i * r * .36 - r * .06, n * .035, r * .12);
	}), (i === 78 || i === 84 || i === 71) && (e.scale(.93, .78), e.stroke(o)), i === 80 && c("M" + -.46 * n + " " + -r * .5 + "v" + r, 2), i === 84 && (e.scale(n / 100, r / 100), e.fill(new Path2D("M-35 0L-31 -17 -27 0 -31 17ZM35 0L31 -17 27 0 31 17Z")));
}
function hv(e, t, n, r) {
	let i = +t.id.slice(2), a = Math.min(n, r) / 100, o = [
		88,
		90,
		92,
		93,
		116,
		117,
		123,
		127,
		132,
		133,
		135,
		138,
		142,
		143,
		146,
		148
	].includes(i);
	e.scale(o ? n / 100 : a, o ? r / 100 : a), e.lineWidth = Math.min(12, t.width / a), e.fillStyle = X0(e, t.paint, t.color, t.second, 100, 100, t.direction, t.paint === "なし" ? 0 : t.fillOpacity), e.strokeStyle = X0(e, t.edge, t.ink, t.accent, 100, 100, t.direction);
	let { line: s, cut: c, face: l, dot: u, repeat: d, radial: f, mirror: p, at: m, leaf: h, flower: g, rose: _, lily: v, feather: y, jewel: b, plume: x, chain: S, knot: C, wing: ee, scroll: te, cloud: ne, circuit: re, magic: w, ink: T, body: E, sparkle: D } = dv(e), O = (e) => u(0, 0, e, !0), ie = () => {
		let n = e.createRadialGradient(-15, -18, 1, 0, 0, 46);
		[
			t.ink,
			"#fff",
			t.color,
			t.second,
			t.ink
		].forEach((e, t) => n.addColorStop(t / 4, e)), e.save(), e.globalAlpha *= t.fillOpacity / 100, e.fillStyle = n, e.beginPath(), e.arc(0, 0, 45, 0, uv), e.fill(), e.restore(), O(45), u(-17, -20, 5);
	}, ae = () => p(() => {
		s("M-4 42Q49 29 29 -26"), d(10, (t) => {
			e.rotate(-t * .255), e.translate(0, 41), e.rotate(t % 2 ? 1 : 2), e.scale(.35, .5), h();
		});
	}), k = (e) => {
		l(e), t.rim && m(0, 0, .86, () => s(e, .69));
	};
	i >= 56 && i <= 69 && t.rim && (O(42), O(45), f(20, (e) => u(0, 43.5, e % 5 ? .65 : 1.7)));
	let oe = () => s("M-14 48Q-17 24 2 -8");
	switch (i) {
		case 56:
			l("M-34 -17L-18 -6 -11 -21 0 -6 11 -21 18 -6 34 -17 25 15H-25Z"), s("M-24 21H24M-29 8H29", 2), d(3, (e) => u(e * 13 - 13, 1, 2));
			break;
		case 58:
			ae(), m(0, 34, .38, () => C(3));
			break;
		case 59:
			p(() => m(0, 0, .6, ee));
			break;
		case 60:
			l("M0 -39L7 -25 4 15H-4L-7 -25Z"), s("M0 -30V37M-19 11Q0 20 19 11", 2), u(0, 34, 4);
			break;
		case 61:
			f(13, () => c("M-7 -20Q-16 -32 0 -37L9 -18Z")), l("M-19 -16L-22 -25 -6 -21 6 -21 22 -25 19 -16 15 11 0 26 -15 11Z"), p(() => {
				c("M3 -6L17 -10 8 -2Z"), s("M0 10Q7 17 11 8");
			}), c("M-7 2H7L0 11Z");
			break;
		case 62:
			p(() => {
				m(0, 0, .49, ee), c("M0 -4L12 26 0 21Z");
			}), l("M-5 13L-6 -19Q0 -30 13 -19L1 -16 6 13Z");
			break;
		case 63:
			f(8, (e) => c(e % 2 ? "M0 -26L6 -7 0 0 -6 -7Z" : "M0 -39L6 -7 0 0 -6 -7Z")), O(13);
			break;
		case 64:
			c("M10 -31A32 32 0 1 0 27 17Q-15 23 10 -31"), D(17, -12, 11);
			break;
		case 65:
			O(19), O(16), f(18, (e) => c(e % 2 ? "M-2 -22L0 -38 3 -22Z" : "M-3 -21Q-5 -28 2 -35Q0 -27 4 -21Z"));
			break;
		case 66:
			m(0, 0, .78, () => g(9));
			break;
		case 67:
			m(0, 0, .8, () => pv(e, 54), -.82);
			break;
		case 68:
			m(0, 0, .79, x), c("M0 -36Q-21 -14 0 17Q21 -14 0 -36"), s("M-13 12H13", 3);
			break;
		case 69:
			p(() => m(2, -4, .58, ee)), l("M0 -23L21 -17Q24 16 0 31Q-24 16 -21 -17Z"), D(0, 0, 15);
			break;
		case 86:
		case 88:
		case 89: {
			let n = new Path2D();
			for (let e = 0; e < 100; e++) {
				let t = e * uv / 100, r = i === 89 ? 42 + 5 * Math.cos(10 * t) : 46;
				n.lineTo(r * Math.cos(t), r * Math.sin(t));
			}
			n.closePath(), e.fillStyle = E, e.fill(n), t.rim && (e.stroke(n), O(35), O(38), f(i === 89 ? 10 : 28, () => u(0, 41, 1.2))), m(0, 0, .47, () => g(i === 89 ? 8 : 5));
			break;
		}
		case 90:
			m(-18, 0, .64, () => {
				O(46), t.rim && O(40), f(19, () => u(0, 34, 1.3));
			}), d(4, (e) => m(19, e * 9 - 15, .6, te));
			break;
		case 92:
			k("M0 -47L47 39H-47Z"), u(0, -23, 3);
			break;
		case 93:
			k("M-42 -32H42V32H-42Z"), s("M-39 -40H39M-39 40H39", 1.8);
			break;
		case 94:
			k("M-43 -42L42 -45 44 42 -41 44Z");
			break;
		case 95:
			u(0, 0, 42), e.fillStyle = E, e.beginPath(), e.arc(0, 0, 37, 0, uv), e.fill(), t.rim && O(31);
			break;
		case 96:
			p(() => m(14, 14, .78, h, 2.23)), m(0, -5, .9, _);
			break;
		case 97:
			g(5);
			break;
		case 98:
			s("M-32 48C42 7 -37 1 37 -47 M-2 2C-59 14 -46 -33 -23 -14Q-20 -7 -28 -6"), d(5, (e) => m(e * 10 - 21, 35 - e * 17, .65, h, e % 2 ? -1.1 : 1.2));
			break;
		case 99:
			v();
			break;
		case 101:
			s("M-43 -39Q-22 -22 45 -41"), d(3, (e) => {
				let t = e * 26 - 24;
				m(t, -33, .61, h, e === 0 ? -1.8 : 1.3), d(e === 1 ? 13 : 9, (e) => m(t + (e % 2 ? 5 : -5), -25 + e * 5, .26 - e * .011, () => g(4)));
			});
			break;
		case 102:
			oe(), m(0, -6, .78, () => f(6, () => {
				l("M0 0C-32 -31 23 -48 14 -19Q6 -34 1 -8Z"), d(4, (t) => {
					e.rotate(t * .22), s("M0 0Q-4 -52 29 -44", .65), u(29, -44, 1.45);
				});
			}));
			break;
		case 103:
			d(3, (e) => m(0, 0, .98 - e * .24, () => g(6), e * .48)), f(14, () => u(0, 9, 2.3));
			break;
		case 104:
			d(26, (e) => m(0, Math.sqrt(e) * 7, .26, () => g(4)), 2.4);
			break;
		case 105:
			d(7, (e) => m(0, 0, 1 - Math.abs(3 - e) * .17, () => {
				l("M0 6L-11 -23 -5 -21 -6 -32 0 -49 6 -32 5 -21 11 -23Z"), s("M0 5V-40");
			}, (e - 3) * .71)), s("M0 0V48");
			break;
		case 106:
			p(() => {
				l("M0 31Q-17 5 -46 -14Q-31 -43 -6 -41Z"), d(8, (e) => s("M0 29L-" + (6 + e * 5) + " " + (-40 + e * 3), .48));
			}), s("M0 31V49");
			break;
		case 107:
		case 108:
		case 109:
			s("M-17 48Q-4 -2 14 -44", 1.4), d(i === 109 ? 20 : 11, (e) => {
				let t = e / (i === 109 ? 20 : 11), n = -13 + t * 24, r = 33 - t * 71;
				m(n, r, (i === 109 ? .91 : i === 107 ? .68 : .45) * (1 - t * .57), () => {
					i === 108 ? (h(), s("M0 -34V-66")) : h();
				}, (e % 2 ? 1 : -1) * (i === 108 ? .55 : 1.1)), i === 107 && e % 3 == 0 && u(n - 7, r, 5, !0);
			});
			break;
		case 110:
			d(5, (e) => {
				s("M0 45L" + (e * 15 - 30) + " -12"), m(e * 15 - 30, -13 - e % 2 * 19, .39, e % 2 ? _ : () => g(7));
			}), m(0, 21, .59, () => C(3));
			break;
		case 112:
			l("M0 -49C-94 66 94 66 0 -49Z"), c("M0 -42L-17 14 0 38 -7 10Z"), s("M0 -44L21 17 0 39 -23 19Z");
			break;
		case 113:
			l("M0 -46A31 46 0 1 0 0 46A31 46 0 1 0 0 -46Z"), d(10, (t) => {
				e.scale(.7, 1), s("M0 -46L13 -28 -13 -28Z");
			}, uv / 10), m(0, 0, .58, b);
			break;
		case 114:
			f(6, () => {
				s("M0 0V-48 M-14 -39L0 -25 14 -39M-9 -26L0 -17 9 -26", 1.4), u(0, -47, 2);
			}), O(15);
			break;
		case 115:
			ie();
			break;
		case 116:
			d(13, (t) => {
				e.scale(1, 3.1), m(t * 7.5 - 45, 9 - (t - 6) ** 2 * .5, .081, ie);
			});
			break;
		case 117:
			e.scale(1, 2.3), S(7);
			break;
		case 118:
			s("M-49 -43L0 -4 49 -43"), u(0, -4, 5, !0), m(0, 23, .47, b);
			break;
		case 119:
			m(0, 12, .78, () => {
				O(43), O(36);
			}), l("M-23 -32L-14 -44H14L23 -32 0 -10Z"), s("M-23 -32H23M-7 -44L0 -10 8 -44");
			break;
		case 120:
			f(10, () => m(0, -32, .32, b)), O(22), m(0, 0, .44, ie);
			break;
		case 121:
			f(5, () => {
				u(0, -23, 21, !0), u(0, -23, 17, !0), u(0, -23, 13, !0);
			}), u(0, 0, 8);
			break;
		case 122:
			p(() => d(3, (t) => {
				e.translate(-t * 3, 0), s("M41 -33C35 -8 -35 -23 -34 14C-33 36 -4 35 1 12C9 -31 -23 -31 -21 2Q-17 27 17 26", .86);
			})), m(0, 6, .25, () => g(5));
			break;
		case 123:
			d(7, (t) => {
				e.translate(t * 13 - 40, 0), d(2, (n) => {
					n && e.scale(1, -1), (n + t) % 2 && e.scale(-1, 1), l("M-6 -25Q-7 -32 0 -32L6 -32Q7 -15 12 0L6 22H0Q6 5 -6 -25Z"), s("M-3 -27L6 1", .65);
				});
			});
			break;
		case 125:
			l("M-47 -36L0 -6 46 -35 23 11 8 16 -14 37 -17 13 -37 8 -42 -6 -50 -5 -42 -15 -29 1Z"), s("M-29 1L8 16 46 -35 0 -6 -14 37 M-47 -36L-17 13");
			break;
		case 126:
			f(16, () => {
				l("M0 0V-47L18 -43Z"), s("M0 -36L14 -33");
			}), O(13), u(0, 0, 6);
			break;
		case 127:
			ne(), m(18, -19, .63, ne), m(-17, 22, .55, ne);
			break;
		case 128:
		case 129:
		case 130:
		case 131:
			O(47), O(43), i === 128 && m(0, 0, .9, () => g(5)), i === 129 && (d(3, (e) => {
				let t = e * 18 - 18;
				s("M0 29L" + t + " -27"), d(e === 1 ? 5 : 3, (e) => u(t, -9 - e * 6, 2.5));
			}), p(() => m(0, 28, .9, h, 1.04)), m(0, 31, .85, h)), i === 130 && p(() => {
				s("M0 -32Q51 -17 9 35"), d(8, (e) => m(9 + Math.sin(e * .36) * 14, -24 + 7 * e, .34 - e * .025, h, 2.23));
			}), i === 131 && (c("M18 -31A34 34 0 1 0 27 21Q-12 24 18 -31"), m(6, 6, .48, ne));
			break;
		case 132:
			l("M-42 -30H42V47H-42Z"), s("M0 -49V-18M-34 -24H34V44H-34Z"), u(0, -24, 4);
			break;
		case 133:
			l("M-39 -34H39V34H-39Z"), p(() => {
				l("M36 -45H45V45H36Z"), s("M34 -29H0M34 29H0");
			});
			break;
		case 134:
			l("M0 -27Q42 -26 37 9Q28 47 0 44Q-42 43 -36 2Q-31 -25 0 -27Z"), u(0, -35, 10, !0), s("M-36 0H37M-36 6H36M0 8V40", 2), u(0, 25, 7);
			break;
		case 135:
			l("M-42 -48H42V48H-42Z"), s("M-35 -42H35V42H-35ZM0 -30V29M-17 -19H17M-15 -8L13 16M-19 14L18 -5", 2), u(0, 30, 7, !0);
			break;
		case 137:
			d(2, (e) => m(e ? 23 : -17, e ? 17 : -10, e ? .55 : .72, () => {
				f(12, () => c("M-6 -42V-30H6V-42Z")), O(31), O(24), O(9), f(6, () => s("M0 8V24", 4));
			}));
			break;
		case 138:
			re(), m(2, 2, .93, re, Math.PI);
			break;
		case 139:
			d(4, () => {
				s("M-46 -12V-37L-37 -46H-7 M-38 -21V-34L-34 -38H-18"), c("M-48 -39V-49H-38Z"), d(5, (e) => u(-32 + e * 4, -42, 1));
			}, uv / 4), O(24), f(24, (e) => s(e % 3 ? "M0 -26V-28" : "M0 -26V-33"));
			break;
		case 140:
			O(39), O(31), O(8), f(4, () => s("M0 -47V-18")), u(0, 0, 2);
			break;
		case 141:
			O(45), d(25, (t) => {
				e.rotate((t - 12) * .19), s(t % 4 ? "M0 -39V-34" : "M0 -39V-28");
			}), c("M-4 1L28 -26 2 5Z"), u(0, 0, 6), s("M-14 23H14");
			break;
		case 142:
			d(38, (t) => {
				e.fillStyle = T, e.fillRect(t * 2.45 - 46, -34, t % 3 ? 1 : 2, t % 7 ? 61 : 73);
			});
			break;
		case 143:
			l("M-49 -33H34L48 -5V33H-49Z"), s("M-40 -16H22M-40 -4H1M-40 9H31", 2), c("M30 -17H39V-8H30Z");
			break;
		case 144:
			f(6, () => m(0, -29, .32, () => f(6, () => s("M0 -50L43.301 -25", 2))));
			break;
		case 145:
			l("M-29 -39H29V3L12 19H-12L-29 3Z"), d(5, (t) => {
				e.translate(t * 10 - 20, 0), s("M0 -47V-27M0 -7V7", 2);
			}), s("M-7 19V47M7 19V47", 3);
			break;
		case 146:
			l("M-46 -40H46V40H-46Z"), s("M-42 -34H42V34H-42Z"), p(() => {
				u(37, -26, 3), u(37, 26, 3);
			});
			break;
		case 147:
			f(6, () => {
				l("M0 -45L39 -22 0 0Z");
			}), u(0, 0, 25), c("M-15 6L9 -16 15 -9 -8 14Z", E);
			break;
		case 148:
			l("M-49 -29H49V29H-49Z"), d(8, (t) => {
				e.translate(-48 + t * 11, 0), c("M0 24L9 -24H15L6 24Z");
			});
			break;
		case 149:
			d(3, (t) => {
				e.rotate(t * 1.04), e.scale(1, .35), O(47);
			}), u(0, 0, 7), u(36, -10, 4);
			break;
		case 150:
			u(0, 31, 6), d(4, (t) => {
				e.beginPath(), e.arc(0, 32, 16 + t * 10, -2.4, -.74), e.lineWidth = 4, e.stroke();
			}), s("M0 -14V-38");
			break;
		default: throw Error("図案がありません " + i);
	}
	(i >= 56 && i <= 69 || i >= 86 && i <= 95) && (e.fillStyle = T, nv(e, t.symbol, 0, -24, 8), t.band && (e.fillStyle = E, e.fillRect(-43, 17, 86, 14), s("M-43 17H43V31H-43Z")));
}
function gv(e, t, n, r) {
	let i = t.part + t.gap, a = Math.hypot(n, r) / 2, o = Math.ceil(a / i) + 3;
	if (o * o > 5400) throw Error("模様を大きくするか間隔を広げてください");
	let s = +t.id.slice(2);
	e.save(), e.rotate(t.direction * uv / 360), e.translate(t.ox % (i * 2), t.oy % (i * 2)), e.scale(t.part / 100, t.part / 100);
	for (let n = -o; n <= o; n++) for (let r = -o; r <= o; r++) {
		e.save(), e.translate((r + ([
			164,
			169,
			176,
			177
		].includes(s) ? n % 2 * .5 : 0)) * i * 100 / t.part, n * i * 100 / t.part), e.strokeStyle = e.fillStyle = (r + n) % 2 ? t.color : t.second, e.lineWidth = 2.6;
		let { cut: a, line: o, dot: c, radial: l, repeat: u, plume: d, mirror: f, at: p, scroll: m, flower: h } = dv(e);
		switch (s) {
			case 161:
				d(), a("M0 -49Q-22 -21 0 13Q22 -21 0 -49"), f(() => o("M6 28C39 46 52 -8 22 -28Q4 -44 25 -48"));
				break;
			case 162:
				a("M0 -50L50 0 0 50 -50 0Z"), e.setLineDash([4, 4]), o("M-50 -50L50 50M50 -50L-50 50");
				break;
			case 164:
				u(2, (t) => {
					e.translate(0, t * 50), u(5, (t) => {
						e.beginPath(), e.arc(0, 0, 50 - t * 9, Math.PI, uv), e.stroke();
					});
				});
				break;
			case 165:
				l(6, () => o("M0 0V-50L43.3 -25Z M0 -50L14.43 -25H43.3M14.43 -25L0 0"));
				break;
			case 166:
				o("M-50 0H50M0 -50V50M-50 9H50M9 -50V50");
				break;
			case 167:
				c(0, 0, 27);
				break;
			case 168:
				a("M-33 -50H-9V50H-33Z M-2 -50H6V50H-2Z");
				break;
			case 169:
				l(6, () => o("M0 -48L41.57 -24"));
				break;
			case 171:
				u(5, (t) => {
					e.translate(t * 20 - 40, 0), o("M-10 0Q0 54 10 0Q0 -54 -10 0Z"), c(0, 0, 4), c(0, 32, 2);
				}), o("M-50 -32H50M-50 -38H50");
				break;
			case 172:
				o("M-50 0H-22L0 -22V-50M50 0H22L0 22V50M-50 15H-21L8 -14H37"), c(37, -14, 4, !0);
				break;
			case 173:
				m(), p(0, 16, .82, m, Math.PI), a("M0 0Q-2 -31 -31 -30Q-2 -22 0 0");
				break;
			case 174:
				a("M-50 -5L-14 -41V-17H17L46 -46V-12L18 16H46L16 46H-17V18L-50 49V13L-32 -5Z");
				break;
			case 175:
				o("M-50 0L0 -50 50 0 0 50Z M-37 0L0 -37 37 0 0 37Z");
				break;
			case 176:
				p(0, 0, .91, () => h(6));
				break;
			case 177:
				u(5, (t) => {
					e.beginPath(), e.ellipse(0, 0, 10 + t * 9, 4 + t * 4, 0, 0, uv), e.stroke();
				});
				break;
			case 178:
				u(2, (t) => {
					e.fillRect(t * 88 - 49, -33, 10, 24), e.fillRect(t * 88 - 49, 9, 10, 24);
				}), o("M-32 -50V50M32 -50V50M-32 0H32");
				break;
			case 179:
				l(4, () => {
					a("M0 0L-48 -48H0Z"), o("M7 -7V-42H42Z");
				});
				break;
			case 180: l(4, () => o("M0 0Q38 -36 0 -50Q-38 -36 0 0M0 0Q40 -7 50 -50Q7 -40 0 0"));
		}
		e.restore();
	}
	e.restore();
}
// src/editor/photo/kernels.ts
function _v(e, t) {
	if (e = Math.abs(e), t === "cubic") return e < 1 ? 1 + e * e * (1.5 * e - 2.5) : e < 2 ? 2 + e * (-4 + e * (2.5 - .5 * e)) : 0;
	let n = e * Math.PI;
	return e < 1e-9 ? 1 : e >= 3 ? 0 : 3 * Math.sin(n) * Math.sin(n / 3) / (n * n);
}
function vv(e, t, n) {
	let r = e / t, i = Math.max(1, r), a = (n === "cubic" ? 2 : 3) * i;
	return Array.from({ length: t }, (t, o) => {
		let s = (o + .5) * r - .5, c = Math.max(0, Math.ceil(s - a)), l = Math.min(e, Math.floor(s + a) + 1), u = new Float64Array(l - c), d = 0;
		for (let e = c; e < l; e++) d += u[e - c] = _v((e - s) / i, n);
		for (let e = 0; e < u.length; e++) u[e] /= d;
		return {
			first: c,
			v: u
		};
	});
}
function yv(e, t, n, r) {
	let { width: i, height: a } = e.asset, o = bv(t, n, !0), s = bv(i, Math.min(64, a), !0);
	try {
		let c = vv(i, t, r), l = vv(a, n, r), u = o.createImageData(t, 1), d = -1, f = /* @__PURE__ */ new Uint8ClampedArray(), p = [], m = /* @__PURE__ */ new Map(), h = Math.max(1, Math.floor(8388608 / (t * 16))), g = new Float64Array(4 * t), _ = new Float32Array(4 * t);
		for (let r = 0; r < n; r++) {
			let { first: n, v } = l[r];
			for (let [e, t] of m) e < n && (m.delete(e), p.push(t));
			g.fill(0);
			for (let o = 0; o < v.length; o++) {
				let u = n + o, y = m.get(u);
				if (!y) {
					(d < 0 || u < d || u >= d + s.canvas.height) && (d = u, s.clearRect(0, 0, i, s.canvas.height), s.drawImage(e.image, 0, -d), f = s.getImageData(0, 0, i, s.canvas.height).data);
					let n = u >= (l[r + 1]?.first ?? a) && m.size < h;
					y = n ? p.pop() ?? new Float32Array(t * 4) : _, n && m.set(u, y);
					for (let e = 0; e < t; e++) {
						let t = c[e], n = 0, r = 0, a = 0, o = 0;
						for (let e = 0; e < t.v.length; e++) {
							let s = 4 * ((u - d) * i + t.first + e), c = t.v[e] * f[s + 3];
							n += c * f[s], r += c * f[s + 1], a += c * f[s + 2], o += c;
						}
						let s = e * 4;
						y[s] = n, y[s + 1] = r, y[s + 2] = a, y[s + 3] = o;
					}
				}
				for (let e = 0; e < t * 4; e++) g[e] += y[e] * v[o];
			}
			for (let e = 0; e < t * 4; e += 4) {
				let t = g[e + 3];
				for (let n = 0; n < 3; n++) u.data[e + n] = t > 0 ? g[e + n] / t : 0;
				u.data[e + 3] = t;
			}
			o.putImageData(u, 0, r);
		}
		return o;
	} catch (e) {
		throw xv(o), e;
	} finally {
		xv(s);
	}
}
// src/editor/photo/sampling.ts
function bv(e, t, n = !1) {
	if (e * t > 16777216 || Math.max(e, t) > 16384) throw Error("加工用の画像が大きすぎます。倍率か出力サイズを下げてください");
	let r = document.createElement("canvas");
	r.width = e, r.height = t;
	let i = r.getContext("2d", { willReadFrequently: n });
	if (!i) throw Error("作業メモリ不足です。寸法を下げてください");
	return i;
}
function xv(e) {
	e.canvas.width = e.canvas.height = 0;
}
function Sv(e) {
	let t = e.getTransform();
	return [Math.hypot(t.a, t.b), Math.hypot(t.c, t.d)];
}
function Cv(e, t, n) {
	let { width: r, height: i } = e.asset, a = bv(r, Math.min(96, i), !0), o = bv(t, n), s = new Float64Array(t * 4), c = o.createImageData(t, 1), l = r / t, u = i / n, d = l * u, f = -1, p = /* @__PURE__ */ new Uint8ClampedArray();
	try {
		for (let m = 0; m < n; m++) {
			s.fill(0);
			let n = Math.min(i, (m + 1) * u);
			for (let i = Math.floor(m * u); i < n; i++) {
				(f < 0 || i >= f + a.canvas.height) && (f = i, a.clearRect(0, 0, r, a.canvas.height), a.drawImage(e.image, 0, -f), p = a.getImageData(0, 0, r, a.canvas.height).data);
				let o = Math.min(i + 1, n) - Math.max(i, m * u);
				for (let e = 0; e < t; e++) {
					let t = Math.min(r, (e + 1) * l), n = e * 4;
					for (let a = Math.floor(e * l); a < t; a++) {
						let c = ((i - f) * r + a) * 4, u = p[c + 3] * o * (Math.min(t, a + 1) - Math.max(a, e * l));
						s[n] += p[c] * u, s[n + 1] += p[c + 1] * u, s[n + 2] += p[c + 2] * u, s[n + 3] += u;
					}
				}
			}
			for (let e = 0; e < s.length; e += 4) {
				let t = s[e + 3], n = c.data;
				for (let r = 0; r < 3; r++) n[e + r] = t ? s[e + r] / t : 0;
				n[e + 3] = t / d;
			}
			o.putImageData(c, 0, m);
		}
		return o;
	} catch (e) {
		throw xv(o), e;
	} finally {
		xv(a);
	}
}
function wv(e, t, n, r, i, a = !1, o = !1) {
	let [s, c] = Sv(e), { width: l, height: u } = t.asset, d = (e) => Math.round(e + Math.max(1, e) * 1e-7), f = Math.min(l, Math.max(1, d(n * s))), p = Math.min(u, Math.max(1, d(r * c)));
	e.imageSmoothingEnabled = !0, "imageSmoothingQuality" in e && (e.imageSmoothingQuality = a || i === "draft" ? "low" : "high");
	let m;
	try {
		!a && i !== "draft" && (f / l < .85 || p / u < .85) && f * p <= 16777216 && (m = o ? yv(t, f, p, "lanczos") : Cv(t, f, p)), e.drawImage(m?.canvas ?? t.image, -n / 2, -r / 2, n, r);
	} finally {
		m && xv(m);
	}
}
// src/editor/photo/mask.ts
function Tv(e, t, n, r) {
	let i = Math.min(n, r) * .5, a = t.slant / 100;
	e.beginPath();
	function o(t) {
		t.forEach(([t, i], a) => a ? e.lineTo(t * n, i * r) : e.moveTo(t * n, i * r)), e.closePath();
	}
	switch (t.kind) {
		case "長方形":
			e.rect(-n / 2, -r / 2, n, r);
			break;
		case "角丸":
			e.roundRect(-n / 2, -r / 2, n, r, t.round * i / 100);
			break;
		case "円":
			e.arc(0, 0, i, 0, Math.PI * 2);
			break;
		case "楕円":
			e.ellipse(0, 0, n / 2, r / 2, 0, 0, Math.PI * 2);
			break;
		case "アーチ":
		case "逆アーチ": {
			let i = t.kind === "アーチ" ? 1 : -1;
			e.save(), e.scale(1, i), e.moveTo(-n / 2, r / 2), e.lineTo(-n / 2, 0), e.ellipse(0, 0, n / 2, r / 2, 0, Math.PI, 2 * Math.PI), e.lineTo(n / 2, r / 2), e.closePath(), e.restore();
			break;
		}
		case "三角形":
			o([
				[0, -.5],
				[.5, .5],
				[-.5, .5]
			]);
			break;
		case "台形": {
			let e = Math.max(-.47, Math.min(.47, a)), t = .5 - Math.max(e, 0), n = .5 + Math.min(e, 0);
			o([
				[-t, -.5],
				[t, -.5],
				[n, .5],
				[-n, .5]
			]);
			break;
		}
		case "斜めカット":
			o([
				[-.5, -.5 + Math.max(a, 0)],
				[.5, -.5 - Math.min(a, 0)],
				[.5, .5],
				[-.5, .5]
			]);
			break;
		case "平行四辺形":
			o([
				[-.5 + Math.max(a, 0), -.5],
				[.5 + Math.min(a, 0), -.5],
				[.5 - Math.max(a, 0), .5],
				[-.5 - Math.min(a, 0), .5]
			]);
			break;
		case "ハート":
			e.save(), e.scale(n, r), e.moveTo(0, .48), e.bezierCurveTo(-1, -.2, -.24, -.81, 0, -.32), e.bezierCurveTo(.24, -.81, 1, -.2, 0, .48), e.closePath(), e.restore();
			break;
		case "破れた紙":
		case "筆跡": {
			let e = t.kind === "筆跡", n = [];
			for (let t = 0; t < 4; t++) for (let r = 0; r < 100; r++) {
				let i = r / 100 - .5, a = Math.abs(Math.sin(r * 341.817 + t) * Math.cos(r * 52.2)), o = .5 - (e ? t % 2 ? .27 * a : .08 * a + .045 * Math.sin(i * 6) : a * .075);
				n.push(t === 0 ? [i, -o] : t === 1 ? [o, i] : t === 2 ? [-i, o] : [-o, -i]);
			}
			o(n);
			break;
		}
		default: {
			let e = {
				菱形: 4,
				六角形: 6,
				八角形: 8,
				星: 10,
				花形: 192
			}[t.kind];
			o(Array.from({ length: e }, (t, n) => {
				let r = n * Math.PI * 2 / e, i = r - Math.PI / 2 + (e === 8 ? Math.PI / 8 : 0), a = e === 10 && n % 2 ? .223 : e === 192 ? .42 + .08 * Math.cos(r * 8) : .5;
				return [a * Math.cos(i), a * Math.sin(i)];
			}));
		}
	}
}
function Ev(e, t, n) {
	let r = 0;
	switch (e.direction) {
		case "上":
			r = n;
			break;
		case "下":
			r = 1 - n;
			break;
		case "左":
			r = t;
			break;
		case "右":
			r = 1 - t;
			break;
		case "左上":
			r = (t + n) / 2;
			break;
		case "左下":
			r = (t + 1 - n) / 2;
			break;
		case "右上":
			r = (1 - t + n) / 2;
			break;
		case "右下":
			r = (2 - t - n) / 2;
			break;
		case "円形":
			r = 1 - Math.hypot(t - .5, n - .5) * 2;
			break;
		case "全周":
			r = 2 * Math.min(t, 1 - t, n, 1 - n);
			break;
		default: return 0;
	}
	return e.protect && Math.hypot(t * 100 - e.x, n * 100 - e.y) < e.protect ? 0 : e.strength * .01 * Math.min(1, Math.max(0, 1 - (r * 100 - e.start) / e.range)) ** +e.curve;
}
// src/editor/photo/filters.ts
var Dv = (e) => Math.max(0, Math.min(1, e));
function Ov(e) {
	return [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16));
}
function kv(e, t, n) {
	let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 0x5f356495);
	return r = Math.imul(r ^ r >>> 13, 0x4bf19f61), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function Av(e, t, n, r, i) {
	let a = Math.round(r);
	if (!a) return;
	let o = new Uint8ClampedArray(Math.max(t, n)), s = new Int32Array(o.length), c = i === "blur" ? 0 : 3;
	if (!c) for (let t = 0; t < e.length; t += 4) {
		let n = e[t + 3] / 255;
		for (let r = 0; r < 3; r++) e[t + r] *= n;
	}
	for (let r = 0; r < 2; r++) {
		let l = r ? n : t, u = r ? 4 * t : 4;
		for (let d = 0; d < (r ? t : n); d++) for (let n = c; n < 4; n++) {
			let c = (r ? d : d * t) * 4 + n;
			for (let t = 0; t < l; t++) o[t] = e[c + t * u];
			let f = 0, p = 0, m = 0, h = 0;
			for (let t = 0; t < l; t++) {
				let n = Math.min(t + a + 1, l), r = Math.max(0, t - a);
				if (i === "expand") {
					for (; f < n;) {
						for (; h > m && o[s[h - 1]] <= o[f];) h--;
						s[h++] = f++;
					}
					m < h && s[m] < r && m++, e[c + t * u] = o[s[m]];
				} else {
					for (; f < n;) p += o[f++];
					t > a && (p -= o[r - 1]), e[c + t * u] = p / (n - r);
				}
			}
		}
	}
	if (!c) {
		for (let t = 0; t < e.length; t += 4) if (e[t + 3]) {
			let n = 255 / e[t + 3];
			for (let r = 0; r < 3; r++) e[t + r] *= n;
		}
	}
}
function jv(e, t, n) {
	return Dv((e.radius - Math.hypot(t * 100 - e.cx, n * 100 - e.cy)) / 4);
}
function Mv(e, t) {
	let n = t.hue * Math.PI / 180, r = Math.cos(n), i = Math.sin(n), a = 1 + t.saturation / 100, o = 2 ** (t.contrast / 70), s = t.brightness * 2.55, c = Ov(t.dark), l = Ov(t.light);
	for (let n = 0; n < e.length; n += 4) {
		if (!e[n + 3]) continue;
		let u = (e[n] - 128) * o + 128 + s + t.temperature * .95 + t.tint * .32, d = (e[n + 1] - 128) * o + 128 + s - t.tint * .8, f = (e[n + 2] - 128) * o + 128 + s - t.temperature * .95 + t.tint * .32, p = .299 * u + .587 * d + .114 * f, m = (f - p) * .564, h = (u - p) * .713;
		u = p + (m * i + h * r) * a / .713, f = p + (m * r - h * i) * a / .564, d = (p - .299 * u - .114 * f) / .587;
		for (let r = 0; r < 3; r++) {
			let i = r === 0 ? u : r === 1 ? d : f;
			i += (p - i) * t.mono / 100, i += (p * (r === 0 ? 1.3 : r === 1 ? 1.12 : .86) - i) * t.sepia / 100, i += (c[r] + (l[r] - c[r]) * p / 255 - i) * t.duo / 100, e[n + r] = i + (255 - 2 * i) * t.invert / 100;
		}
	}
}
function Nv(e, t, n, r, i) {
	r.blur && Av(e, t, n, Math.max(1, i * r.blur), "blur");
	for (let a of [
		"partial",
		"soft",
		"sharpen"
	]) {
		if (!r[a]) continue;
		let o = e.slice();
		Av(o, t, n, Math.max(1, i * (a === "partial" ? r.partial : a === "soft" ? 6 : 1)), "blur");
		for (let i = 0; i < e.length; i += 4) {
			let s = a === "partial" ? jv(r, i / 4 % t / t, Math.floor(i / 4 / t) / n) : a === "soft" ? r.soft * .01 : -r.sharpen * .018;
			for (let t = 0; t < (a === "partial" ? 4 : 3); t++) e[i + t] += s * (o[i + t] - e[i + t]);
		}
	}
	if (r.vignette || r.grain) for (let a = 0; a < e.length; a += 4) {
		let o = a / 4 % t, s = Math.floor(a / 4 / t), c = 1 - r.vignette * .01 * Dv(((o / t - .5) ** 2 + (s / n - .5) ** 2) * 3.4), l = r.grain * (kv(Math.floor(o / i), Math.floor(s / i), r.seed) - .5);
		for (let t = 0; t < 3; t++) e[a + t] = e[a + t] * c + l;
	}
}
function Pv(e, t, n, r, i) {
	if (r.mosaic) {
		let a = Math.max(1, Math.round(i * r.mosaic));
		for (let r = 0; r < n; r += a) for (let i = 0; i < t; i += a) {
			let o = Math.min(n - 1, r + Math.floor(a / 2)), s = Math.min(t - 1, i + Math.floor(a / 2)), c = 4 * (o * t + s);
			for (let o = r; o < Math.min(r + a, n); o++) for (let n = i; n < Math.min(i + a, t); n++) {
				let r = 4 * (o * t + n);
				for (let t = 0; t < 4; t++) e[r + t] = e[c + t];
			}
		}
	}
	let a = Ov(r.localColor), o = Ov(r.silhouetteColor), s = r.shift || r.glitch ? e.slice() : e;
	for (let c = 0; c < n; c++) {
		let l = kv(Math.floor(c / (i * 8)), 4, r.seed), u = l < r.glitch * .006 ? Math.round((l - .3) * t * .18) : 0;
		for (let l = 0; l < t; l++) {
			let d = (c * t + l) * 4, f = (l + t + u) % t, p = r.local ? r.local * .01 * jv(r, l / t, c / n) : 0;
			u && (e[d + 3] = s[(c * t + f) * 4 + 3]);
			for (let n = 0; n < 3; n++) {
				let l = Math.min(t - 1, Math.max(0, f + (1 - n) * Math.round(i * r.shift))), u = s[(c * t + l) * 4 + n];
				u += (a[n] - u) * p, e[d + n] = u + (o[n] - u) * r.silhouette / 100;
			}
		}
	}
	if (r.scratch) for (let i = 0; i < Math.ceil(r.scratch * .6); i++) {
		let a = Math.floor(kv(i, 8, r.seed) * t), o = Math.floor(kv(i, 4, r.seed) * n * .85);
		for (let r = o; r < Math.min(n, o + n * .35); r++) {
			let n = (r * t + a) * 4;
			for (let t = 0; t < 3; t++) e[n + t] += 100;
		}
	}
}
function Fv(e, t) {
	return t.some((t) => !!e[t]);
}
function Iv(e, t, n, r) {
	let i = t.fx, a = t.cut, o = t.fade, s = Fv(i, [
		"brightness",
		"contrast",
		"saturation",
		"hue",
		"temperature",
		"tint",
		"mono",
		"sepia",
		"duo",
		"invert"
	]), c = Fv(i, [
		"blur",
		"partial",
		"soft",
		"sharpen",
		"vignette",
		"grain"
	]), l = Fv(i, [
		"shift",
		"glitch",
		"mosaic",
		"silhouette",
		"local",
		"scratch"
	]);
	if (!s && !c && !l && !a.key && o.direction === "なし") return;
	let u = e.canvas.width, d = e.canvas.height, f = e.getImageData(0, 0, u, d), p = f.data;
	if (a.key) {
		let [e, t, n] = Ov(a.color);
		for (let r = 0; r < p.length; r += 4) {
			let i = Math.hypot(p[r] - e, p[r + 1] - t, p[r + 2] - n) * 100 / 441.673;
			p[r + 3] *= Dv((i - a.tolerance) / Math.max(1e-4, a.softness));
		}
	}
	for (let e of i.order.split(" → ")) e === "色調" && s && Mv(p, i), e === "質感" && c && Nv(p, u, d, i, r), e === "特殊" && l && Pv(p, u, d, i, r);
	if (o.direction !== "なし") {
		let e = Ov(n);
		for (let t = 0; t < p.length; t += 4) {
			let n = Ev(o, (t / 4 % u + .5) / u, (Math.floor(t / 4 / u) + .5) / d);
			if (o.method === "透明度") p[t + 3] *= 1 - n;
			else for (let r = 0; r < 3; r++) p[t + r] += (e[r] - p[t + r]) * n;
		}
	}
	e.putImageData(f, 0, 0);
}
// src/editor/type/draw.ts
var Lv = (e) => e * Math.PI / 180;
function Rv(e, t, n, r, i, a) {
	let o = e.getTransform(), s = Math.max(1, Math.round(a * Math.max(...Sv(e)))), c = [t, t + r].flatMap((e) => [n, n + i].map((t) => o.transformPoint({
		x: e,
		y: t
	}))), l = Math.max(0, Math.floor(Math.min(...c.map((e) => e.x))) - s), u = Math.max(0, Math.floor(Math.min(...c.map((e) => e.y))) - s), d = Math.min(e.canvas.width, Math.ceil(Math.max(...c.map((e) => e.x))) + s) - l, f = Math.min(e.canvas.height, Math.ceil(Math.max(...c.map((e) => e.y))) + s) - u;
	if (d <= 0 || f <= 0) return;
	let p = bv(d, f, !0);
	try {
		let t = e.getImageData(l, u, d, f);
		Av(t.data, d, f, s, "blur"), p.putImageData(t, 0, 0), e.save(), e.clip(), e.resetTransform(), e.drawImage(p.canvas, l, u), e.restore();
	} finally {
		xv(p);
	}
}
function zv(e, t, n) {
	if (t.plate === "なし" || !n.pieces.length) return;
	let r = n.left - t.pad, i = n.top - t.pad, a = n.right - n.left + 2 * t.pad, o = n.bottom - n.top + 2 * t.pad;
	switch (e.save(), e.globalAlpha *= t.alpha, e.translate(r, i), e.fillStyle = t.paper, e.strokeStyle = t.edge, e.lineWidth = t.border || 2, e.beginPath(), t.plate) {
		case "リボン":
			e.moveTo(-o * .22, 0), e.lineTo(a + o * .22, 0), e.lineTo(a, o * .5), e.lineTo(a + o * .22, o), e.lineTo(-o * .22, o), e.lineTo(0, o * .5), e.closePath();
			break;
		case "マーカー":
			e.rotate(-.025), e.rect(0, o * .56, a, o * .38);
			break;
		case "筆跡":
			for (let t = 0; t < 36; t++) {
				let n = t * o / 36;
				e.fillRect(-Math.sin(t * 4) * 15, n, a + Math.sin(t * 9) * 22, o / 34);
			}
			break;
		case "古紙":
			for (let t = 0; t <= 60; t++) e.lineTo(t * a / 60, Math.sin(t * 41) * 3);
			for (let t = 60; t >= 0; t--) e.lineTo(t * a / 60, o + Math.cos(t * 32) * 3);
			e.closePath();
			break;
		case "吹き出し":
			e.roundRect(0, 0, a, o, t.radius), e.moveTo(a * .27, o), e.lineTo(a * .21, o + 18), e.lineTo(a * .16, o);
			break;
		case "見出しラベル":
			e.roundRect(0, 0, a, o, t.radius), e.fillStyle = t.edge, e.fillRect(-9, 0, 9, o), e.fillStyle = t.paper;
			break;
		default: e.roundRect(0, 0, a, o, t.radius);
	}
	if (t.plate === "グラデーション帯") {
		let n = e.createLinearGradient(0, 0, a, 0);
		n.addColorStop(0, t.paper), n.addColorStop(1, t.edge), e.fillStyle = n;
	}
	if (t.plate === "すりガラス" && (Rv(e, 0, 0, a, o, t.frost), e.globalAlpha *= .25), t.plate === "装飾枠" ? (e.strokeRect(-5, -5, a + 10, o + 10), e.stroke()) : e.fill(), t.border && e.stroke(), t.plate === "古紙") {
		e.clip(), e.fillStyle = t.edge, e.globalAlpha *= .24;
		for (let t = 1; t < 600; t++) e.fillRect(a * (.5 + .5 * Math.sin(21 * t)), o * (.5 + .5 * Math.cos(t * 4)), 1 + t % 4, 1);
	}
	e.restore();
}
function Bv(e, t, n, r) {
	let i = Lv(t.angle), a = (Math.abs(n * Math.cos(i)) + Math.abs(r * Math.sin(i))) / 2 || 1, o = a * Math.cos(i), s = a * Math.sin(i), c = e.createLinearGradient(-o, -s, o, s);
	if (t.kind === "虹色") [
		"#ec3055",
		"#ff842c",
		"#ffd343",
		"#30b67b",
		"#298afa",
		"#913dd7"
	].forEach((e, t) => c.addColorStop(t / 5, e));
	else {
		for (let e of t.stops) c.addColorStop(e.at, e.color);
		if (t.kind === "金属光沢") for (let [e, n] of [
			t.second,
			"#ffffff",
			t.color,
			t.second,
			t.color
		].entries()) c.addColorStop([
			.23,
			.43,
			.47,
			.76,
			.95
		][e], n);
	}
	return c;
}
function Vv(e, t, n, r) {
	let i = Math.max(...Sv(e)), a = t.size * .8, o = Math.ceil((t.width + 2 * a) * i), s = Math.ceil((t.size + 2 * a) * i), c = bv(o, s, !0);
	try {
		c.translate(o / 2, s / 2), c.scale(i, i), m1(c, t), c.textAlign = "center", c.textBaseline = "middle", c.fillStyle = r, c.fillText(t.text, 0, 0);
		let a = c.getImageData(0, 0, o, s), l = a.data;
		for (let e of n) if (e.kind === "内側発光") {
			let n = l.slice(), r = Ov(e.color);
			Av(n, o, s, Math.max(1, i * e.blur * t.size / 300), "alpha");
			for (let t = 3; t < l.length; t += 4) if (l[t]) {
				let i = Math.min(1, (255 - n[t]) / 208 * e.strength);
				for (let e = 0; e < 3; e++) l[t - 3 + e] += (r[e] - l[t - 3 + e]) * i;
			}
		} else if (e.kind === "かすれ") for (let t = 0; t < s; t++) for (let n = 0; n < o; n++) {
			let r = Math.sin(Math.floor(n / i / Math.max(1, e.width)) * 12.98 + Math.floor(t / i) * 78.23) * 43758;
			r - Math.floor(r) < e.strength && (l[(t * o + n) * 4 + 3] = 0);
		}
		c.putImageData(a, 0, 0), e.drawImage(c.canvas, -o / i / 2, -s / i / 2, o / i, s / i);
	} finally {
		xv(c);
	}
}
function Hv(e, t, n, r) {
	e.save(), e.translate(t.x, t.y), e.rotate(Lv(t.angle)), e.transform(t.sx, 0, -Math.tan(Lv(n.slant)), t.sy, 0, 0), m1(e, t), e.textAlign = "center", e.textBaseline = "middle", e.lineJoin = "round";
	let i = t.role === "body" ? [...n.fx, ...t.fx] : [], a = Math.max(...Sv(e)), o = t.width, s = t.size, c = t.ink ?? r, l = !1;
	e.globalAlpha *= t.alpha;
	for (let t of i) t.kind === "半透明" && (e.globalAlpha *= t.strength);
	let u = (n, r) => {
		e.strokeStyle = n, e.lineWidth = r, e.strokeText(t.text, 0, 0);
	};
	for (let r of i) {
		e.save(), e.globalAlpha *= r.strength;
		let i = r.distance * Math.cos(Lv(r.angle)), d = r.distance * Math.sin(Lv(r.angle));
		switch (e.fillStyle = r.color, r.kind) {
			case "グラデーション":
			case "金属光沢":
			case "虹色":
				c = Bv(e, r, o, s);
				break;
			case "二重縁取り":
				u(r.second, r.width * 4), u(r.color, r.width * 2);
				break;
			case "縁取り":
				u(r.color, r.width * 2);
				break;
			case "中抜き":
				l = !0, u(r.color, r.width);
				break;
			case "影":
			case "外側発光":
			case "ネオン": {
				let n = r.kind === "ネオン", o = r.kind === "影";
				e.shadowColor = r.color, e.shadowBlur = r.blur * a, e.shadowOffsetX = o ? i * a : 0, e.shadowOffsetY = o ? d * a : 0, e.fillText(t.text, 0, 0), n && (u(r.color, r.width), e.shadowBlur *= 2, u(r.second, r.width / 2));
				break;
			}
			case "立体":
				for (let n = Math.ceil(r.distance); n > 0; n--) e.fillText(t.text, i * n / r.distance, d * n / r.distance);
				break;
			case "グリッチ":
				for (let n = 0; n < 6; n++) e.save(), e.beginPath(), e.rect(-o / 2 - r.distance, (n - 3) * s / 6, o + 2 * r.distance, s / 9), e.clip(), e.fillStyle = n % 2 ? r.second : r.color, e.fillText(t.text, (n % 2 ? 1 : -1) * r.distance, 0), e.restore();
				break;
			case "背景付き":
				e.fillRect(-o / 2 - r.width, -s / 2 - r.width, o + 2 * r.width, s + 2 * r.width);
				break;
			case "下線":
			case "上線":
			case "打ち消し": {
				let i = r.kind === "打ち消し" ? 0 : (r.kind === "上線" ? -1 : 1) * (s / 2 + r.distance);
				n.vertical && !t.sideways ? e.fillRect(-i, -s / 2, r.width, s) : e.fillRect(-o / 2, i, o, r.width);
			}
		}
		e.restore();
	}
	l || (i.some((e) => e.kind === "内側発光" || e.kind === "かすれ") ? Vv(e, t, i, c) : (e.fillStyle = c, e.fillText(t.text, 0, 0))), e.restore();
}
function Uv(e, t) {
	let n = y1(t), r = t.rich, i = String(e.fillStyle), a = t.textScale ?? 1;
	e.translate((t.w / a - n.w) / 2, (n.h - t.h / a) / 2), e.rotate(Lv(r.rotation)), zv(e, r, n);
	for (let t of n.pieces) Hv(e, t, r, i);
}
// src/editor/decor/draw.ts
function Wv(e) {
	return e.pad + (e.id === "DC154" ? 18 : e.id === "DC160" ? 10 : 0);
}
function Gv(e, t, n, r) {
	let i = n / 2, a = r / 2, o = Math.min(t.radius, i, a), s = t.id === "DC154", c = t.id === "DC153", l = new Path2D();
	if (s) {
		let e = Math.min(120, Math.max(10, Math.floor((n + r) / 24)));
		for (let t = 0; t < e * 2; t++) {
			let o = t / (e * 2) * 2 * (n + r), s = t % 2 ? 0 : 10 + Math.sin(t * 8) * 6;
			o < n ? l.lineTo(-i + o, -a - s) : o < n + r ? l.lineTo(i + s, -a + o - n) : o < 2 * n + r ? l.lineTo(i - (o - n - r), a + s) : l.lineTo(-i - s, a - (o - 2 * n - r));
		}
		l.closePath();
	} else if (t.id === "DC155" || t.id === "DC156") {
		let e = t.id === "DC156", s = Math.min(50, Math.max(5, Math.round(n / (e ? 54 : 30))));
		l.moveTo(-i, -a + o);
		for (let t = 0; t < 4; t++) {
			let c = (e, n) => [
				[-i + e, -a - n],
				[i + n, -a + e],
				[i - e, a + n],
				[-i - n, a - e]
			][t], u = t % 2 ? r : n, d = t % 2 ? Math.max(3, Math.floor(s * r / n)) : s, f = (u - 2 * o) / Math.min(50, d);
			l.quadraticCurveTo(...c(0, 0), ...c(o, 0));
			for (let n = 0; n < Math.min(50, d); n++) l.quadraticCurveTo(...c(o + f * (n + .5), e ? 18 : Math.sin(n * 5 + t) * 6), ...c(o + f * (n + 1), 0));
		}
		l.closePath();
	} else l.roundRect(-i, -a, n, r, o);
	let u = t.tail === "上" || t.tail === "下", d = u ? i : a, f = u ? a : i, p = t.tail === "左" || t.tail === "上" ? -1 : 1, m = Math.min(t.part * .39, d * .25), h = (t.at / 50 - 1) * Math.max(0, d - o - m), g = new Path2D();
	if (t.tail !== "なし") {
		let e = (e, t) => u ? [e, p * t] : [p * t, e];
		if (c) for (let [n, r] of [
			[.32, .21],
			[.83, .12],
			[1.12, .06]
		]) {
			let [i, a] = e(h + n * t.part * .33, f + t.part * n);
			g.addPath(tv(i, a, t.part * r));
		}
		else {
			let n = f - Math.min(f / 2, Math.max(2, t.width));
			g.moveTo(...e(h - m, n)), g.quadraticCurveTo(...e(h, f + t.part * .26), ...e(h + m, f + t.part)), g.quadraticCurveTo(...e(h + m * .6, f + t.part * .32), ...e(h + m, n));
		}
	}
	J0(e, g, t), Z0(e, g, t, n, r), Z0(e, l, t, n, r), J0(e, l, t), !c && t.tail !== "なし" && Z0(e, g, t, n, r), e.save(), e.fillStyle = t.ink, t.id === "DC159" && (e.fillRect(-i + 12, -a + 17, 5, r - 34), e.fillStyle = t.accent, e.fill(tv(i - 21, a - 18, 5))), t.id === "DC160" && (e.fillRect(-i + 9, -a + 17, 6, (r - 34) / 2), e.fillStyle = t.accent, e.fillRect(-i + 9, 0, 6, (r - 34) / 2)), e.restore();
}
function Kv(e, t) {
	let n = t.decor, r = ao(n.id).kind === "card", i = r ? Wv(n) : 0, a = Math.min(t.w, t.h) * .47, o = {
		...t.rich,
		fit: r ? "固定" : "自動縮小",
		min: 4
	}, s = {
		...t,
		w: r ? t.w - 2 * i : a * 1.32,
		h: r ? t.h - 2 * i : a * .43,
		rich: o
	};
	if (e.save(), e.fillStyle = n.txt, e.translate(0, r ? 0 : a * .04), Uv(e, s), e.restore(), !r && n.around) {
		let r = n.id === "DC091", i = {
			...t,
			text: n.around,
			w: a * 1.8,
			h: r ? a * .22 : 2 * a,
			fontSize: a * .128,
			rich: {
				...o,
				tracking: a * .008,
				wrap: !1,
				runs: [],
				rubies: [],
				tcy: []
			}
		};
		if (e.save(), e.fillStyle = n.txt, r) e.translate(0, -a * .63), Uv(e, i);
		else {
			let t = {
				...i,
				rich: {
					...i.rich,
					path: "円弧",
					curve: 122,
					fit: "固定"
				}
			}, n = y1(t), r = Math.max(1, n.right - n.left);
			t.rich.curve = Math.max(12, Math.min(139, 122 * r / (a * 1.56)));
			let o = y1(t), s = Math.min(1, a * 1.64 / Math.max(1, o.right - o.left));
			e.translate(0, -a * .885 - o.top * s), e.scale(s, s), Uv(e, t);
		}
		e.restore();
	}
}
function qv(e, t, n, r) {
	let i = t.decor, { w: a, h: o } = t, s = ao(i.id).kind;
	e.save(), e.scale(i.flipX ? -1 : 1, i.flipY ? -1 : 1), e.lineJoin = "round", e.lineCap = "round", e.lineWidth = i.width, e.fillStyle = X0(e, i.paint, i.color, i.second, a, o, i.direction), e.strokeStyle = X0(e, i.edge, i.ink, i.accent, a, o, i.direction);
	let c = +i.id.slice(2);
	if (c >= 56 && c <= 150 && ![
		57,
		70,
		72,
		79,
		87,
		91,
		100,
		111,
		124,
		136
	].includes(c)) s === "ribbon" ? mv(e, i, a, o) : hv(e, i, a, o);
	else switch (s) {
		case "shape":
			Q0(e, i, a, o);
			break;
		case "frame":
		case "corner":
			av(e, i, a, o, s === "corner");
			break;
		case "rule":
			ov(e, i, a);
			break;
		case "ribbon":
			sv(e, i, a, o);
			break;
		case "badge":
			cv(e, i, a, o);
			break;
		case "card":
			Gv(e, i, a, o);
			break;
		case "pattern": {
			let t = new Path2D();
			t.rect(-a / 2, -o / 2, a, o), e.clip(t), c === 163 || c === 170 ? Y0(e, i, a, o, c === 170) : gv(e, i, a, o);
			break;
		}
		case "asset": {
			let t = n.art?.find((e) => e.id === i.source);
			if (!t) throw Error("装飾の原本が見つかりません");
			t.raw ? po(e, t.raw, a, o) : (e.imageSmoothingQuality = "high", e.drawImage(r.get(i.source).image, -a / 2, -o / 2, a, o));
			break;
		}
		default: lv(e, i, a, o);
	}
	e.restore(), t.rich && Kv(e, t);
}
function Jv(e, t, n, r) {
	let i = t.decor, { w: a, h: o } = t, [s, c] = Sv(e), l = Math.max(s, c), u = 4 + i.width * 2 + i.blur * 2 + (ao(i.id).kind === "card" ? i.part * 1.6 + 20 : ao(i.id).kind === "rule" ? i.part : Math.min(120, Math.max(a, o) * .16)), d = Math.ceil((a + 2 * u) * s), f = Math.ceil((o + 2 * u) * c);
	if (d * f > 16777216) throw Error("装飾の描画面が大きすぎます。サイズか出力倍率を下げてください");
	let p = bv(d, f, !!i.blur || i.id === "DC087");
	try {
		if (p.canvas.lang = "ja", p.translate(d / 2, f / 2), p.scale(s, c), qv(p, t, n, r), i.blur) {
			let e = p.getImageData(0, 0, d, f);
			Av(e.data, d, f, Math.max(1, l * i.blur), "blur"), p.putImageData(e, 0, 0);
		}
		let a = () => e.drawImage(p.canvas, -d / s / 2, -f / c / 2, d / s, f / c);
		if (i.shade && i.glow) {
			let t = Math.ceil(l * Math.max(i.shade * 2.6, i.glow * 2)), n = bv(d + 2 * t, f + 2 * t);
			try {
				let r = n.canvas.width + t + d;
				n.shadowOffsetX = r + i.shade * l * .45, n.shadowOffsetY = i.shade * l * .7, n.shadowBlur = i.shade * l, n.shadowColor = i.dark + "cc", n.drawImage(p.canvas, t - r, t), n.shadowOffsetX = n.shadowOffsetY = 0, n.shadowColor = i.light, n.shadowBlur = i.glow * l, n.drawImage(p.canvas, t, t), e.drawImage(n.canvas, -n.canvas.width / s / 2, -n.canvas.height / c / 2, n.canvas.width / s, n.canvas.height / c);
			} finally {
				xv(n);
			}
		} else i.shade || i.glow ? (e.save(), i.shade && (e.shadowOffsetX = i.shade * l * .45, e.shadowOffsetY = i.shade * l * .7, e.shadowBlur = i.shade * l, e.shadowColor = i.dark + "cc", a()), i.glow && (e.shadowOffsetX = e.shadowOffsetY = 0, e.shadowColor = i.light, e.shadowBlur = i.glow * l, a()), e.restore()) : a();
	} finally {
		xv(p);
	}
}
// src/editor/fx/layout.ts
function Yv(e) {
	let t = e;
	return () => {
		t = t + 0x6d2b79f5 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e ^= e + Math.imul(e ^ e >>> 7, 61 | e), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
var Xv = (e) => e.exclude === "中心を置かない" || e.exclude === "両方", Zv = (e) => e.exclude === "描画を抜く" || e.exclude === "両方";
function Qv({ x: e, y: t, w: n, h: r }, i, a) {
	return i * 100 >= e && a * 100 >= t && i * 100 <= e + n && a * 100 <= t + r;
}
var $v = /* @__PURE__ */ new Map();
function ey(e, t, n) {
	let r = JSON.stringify([
		t,
		n,
		e
	]), i = $v.get(r);
	if (i) return i;
	let a = [], o = Yv(e.seed), s = e.width / 100, c = () => o() ** (1 + e.focus / 35), l = () => o() < .5 ? -1 : 1, u = () => l() > 0 ? s * c() / 2 : 1 - s * c() / 2, d = e.mix.reduce((e, t) => e + t.weight, 0);
	for (let r = 0; r < e.count; r++) {
		let i = o(), f = o();
		switch (e.placement) {
			case "左":
				i = c() * s;
				break;
			case "右":
				i = 1 - c() * s;
				break;
			case "上":
				f = c() * s;
				break;
			case "下":
				f = 1 - c() * s;
				break;
			case "両端":
				i = u();
				break;
			case "四隅":
				i = u(), f = u();
				break;
			case "斜め":
				f = i + l() * c() * s;
				break;
			case "中央集中":
			case "円形": {
				let r = e.placement === "円形" ? s * (1 - c() * .4) : s * c(), a = o() * Math.PI * 2;
				i = .5 + r * Math.cos(a) * Math.min(t, n) / t, f = .5 + r * Math.sin(a) * Math.min(t, n) / n;
				break;
			}
			case "外周":
				o() < .5 ? i = u() : f = u();
				break;
			case "自由範囲": i = (e.region.x + i * e.region.w) / 100, f = (e.region.y + f * e.region.h) / 100;
		}
		e.placement !== "自由範囲" && (i += e.x / 100 - .5, f += e.y / 100 - .5);
		let p = e.max - (e.max - e.min) * o() * e.variation / 100, m = (e.angle + (o() * 2 - 1) * e.spin) * Math.PI / 180, h = 1 - o() * e.scatter / 100, g = o(), _ = e.colors[e.palette === "単色" ? 0 : e.palette === "順番" ? r % 3 : Math.floor(g * 3)], v = o() * d, y = e.mix.find((e) => (v -= e.weight) < 0)?.asset, b = Math.floor(o() * 4294967296);
		i < 0 || i > 1 || f < 0 || f > 1 || Xv(e) && Qv(e.hole, i, f) || (!e.masks?.length || ty(e.masks, i * 100, f * 100)) && a.push({
			x: i * t,
			y: f * n,
			size: p,
			rotation: m,
			alpha: h,
			color: _,
			asset: y,
			seed: b
		});
	}
	return $v.size >= 48 && $v.delete($v.keys().next().value), $v.set(r, a), a;
}
function ty(e, t, n) {
	let r = !e.some((e) => e.mode === "適用");
	for (let { points: i, mode: a } of e) {
		if (a === "描画") continue;
		let e = !1;
		for (let r = 0, a = i.length - 1; r < i.length; a = r++) {
			let [o, s] = i[r], [c, l] = i[a];
			s > n != l > n && t < o + (n - s) * (c - o) / (l - s) && (e = !e);
		}
		if (e) {
			if (a !== "適用") return !1;
			r = !0;
		}
	}
	return r;
}
// src/editor/fx/fields.ts
var ny = (e) => Math.min(1, Math.max(0, e));
function ry(e, t, n, r, i) {
	if (e.placement === "自由範囲") return +!!Qv(e.region, t, n);
	let a = t - e.x / 100 + .5, o = n - e.y / 100 + .5, s = Math.min(a, 1 - a), c = Math.min(o, 1 - o), l = e.width / 100, u = Math.hypot((a - .5) * r, (o - .5) * i) / Math.min(r, i), d = 0;
	switch (e.placement) {
		case "全面": return 1;
		case "左":
			d = a;
			break;
		case "右":
			d = 1 - a;
			break;
		case "上":
			d = o;
			break;
		case "下":
			d = 1 - o;
			break;
		case "両端":
			d = s * 2;
			break;
		case "四隅":
			d = Math.max(s, c) * 2;
			break;
		case "外周":
			d = Math.min(s, c) * 2;
			break;
		case "中央集中":
			d = u;
			break;
		case "円形":
			d = Math.abs(u - l) * 3;
			break;
		case "斜め": d = Math.abs(a - o);
	}
	return ny((l - d) / l) ** (.3 + e.focus / 30);
}
function iy(e, t, n, r) {
	let i = Yv(t.seed), a = t.max, o = a * (1 + t.spread / 360), s = Math.hypot(n, r) / 2;
	if ((2 * s / o + 4) ** 2 * t.detail > 2e5) throw Error("模様が細かすぎます。サイズを上げてください");
	e.save(), e.translate(n / 2, r / 2), e.rotate(t.angle * Math.PI / 180), e.translate(i() * o, i() * o / 2), e.lineWidth = t.stroke;
	let c = Math.ceil(s / o) + 2;
	for (let n = -4 * c; n <= 4 * c; n++) for (let r = -c; r <= c; r++) {
		let s = (r + n % 2 * .5) * o, l = n * o * .28;
		e.save(), e.beginPath(), e.rect(s - a / 2 - 1, l - a / 2 - 2, a + 2, a / 2 + 3), e.clip(), e.globalCompositeOperation = "destination-out", e.fillStyle = "#000", e.beginPath(), e.arc(s, l, a / 2, Math.PI, 2 * Math.PI), e.fill(), e.globalCompositeOperation = "source-over", e.strokeStyle = t.colors[t.palette === "単色" ? 0 : t.palette === "順番" ? (n + r + 5 * c) % 3 : Math.floor(i() * 3)], e.beginPath();
		for (let n = 1; n <= t.detail; n++) {
			let r = a * n / (t.detail * 2);
			e.moveTo(s - r, l), e.arc(s, l, r, Math.PI, Math.PI * 2);
		}
		e.stroke(), e.restore();
	}
	e.restore();
}
function ay(e, t, n) {
	let r = Math.imul(e, 0x6d73e55f) ^ Math.imul(t, 0xb11924e1) ^ n;
	return r = Math.imul(r ^ r >>> 16, 0x7feb352d), r = Math.imul(r ^ r >>> 15, 0x846ca68b), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function oy(e, t, n, r) {
	let i = F1(t.id).source === "paper", a = F1(t.id).rendererKind === "模様", o = t.colors.map(Ov);
	if (a && (F1(t.id).source === "wave" ? iy : sy)(e, t, n, r), a && t.placement === "全面") return;
	let s = e.canvas.width, c = e.canvas.height, l = e.getImageData(0, 0, s, c), u = l.data;
	for (let e = 0; e < c; e++) for (let l = 0; l < s; l++) {
		let d = (l + .5) / s, f = (e + .5) / c, p = 4 * (e * s + l), m = ry(t, d, f, n, r);
		if (a) {
			u[p + 3] *= m;
			continue;
		}
		let h = Math.floor(d * n / t.max), g = Math.floor(f * r / t.max), _ = ay(h, g, t.seed), v = ay(h, g, t.seed ^ 0x71330721), y = o[t.palette === "順番" ? (h + g) % 3 : t.palette === "単色" ? 0 : Math.floor(ay(h, g, t.seed ^ 23515) * 3)], b = i && t.version === 2 ? .12 + (Math.hypot(d - .5, f - .5) * 1.4) ** 3 * .56 + ay(h >> 4, g, t.seed) * .11 + .17 * ay(h >> 2, g >> 2, t.seed) + .07 * Math.sin(d * 21 + Math.sin(f * 19) * 3) : i ? (Math.max(Math.abs(d - .5), Math.abs(f - .5)) * 2) ** 4 * .56 + ay(h >> 3, g, t.seed) * .15 + (.5 + .5 * Math.sin(d * 33 + Math.sin(f * 45) * .8) * Math.sin(f * 23 + Math.cos(d * 42))) * .17 : 0;
		if (!i && v > t.count / 500) continue;
		let x = (_ - .5) * t.intensity / 100;
		for (let e = 0; e < 3; e++) u[p + e] = i ? o[t.palette === "単色" ? 0 : 1][e] * (1 - b) + y[e] * b + x * 56 : y[e] + x * 88;
		u[p + 3] = 255 * m * ny(i ? (b + .32 + x * .3) * t.count / 270 : .5 + x);
	}
	e.putImageData(l, 0, 0);
}
function sy(e, t, n, r) {
	let i = Yv(t.seed), a = Math.hypot(n, r) / 2, o = t.id === "FX070", s = t.id === "FX073", c = t.max / (o ? 1 : 3);
	if (c < 3 || !s && (a / c) ** 2 > 6e4) throw Error("模様径を大きくしてください");
	e.save(), e.translate(n / 2, r / 2), e.rotate(t.angle * Math.PI / 180), e.translate(i() * c, i() * c);
	let l = (e) => t.colors[t.palette === "単色" ? 0 : t.palette === "順番" ? Math.abs(e) % 3 : Math.floor(i() * 3)], u = Math.ceil(a / c) + 3;
	if (o) {
		let n = new Path2D();
		for (let e = 0; e < 6; e++) {
			let t = e * Math.PI / 3;
			n.addPath(new Path2D("M0 0L0 -0.5 0.433013 -0.25 M0 -0.5L0.144338 -0.25 0.433013 -0.25M0.144338 -0.25L0 0"), new DOMMatrix().rotate(t * 180 / Math.PI));
		}
		e.scale(c, c), e.lineWidth = t.stroke / c;
		for (let t = -2 * u; t <= 2 * u; t++) for (let r = -2 * u; r <= 2 * u; r++) e.save(), e.translate((r + t % 2 * .5) * Math.sqrt(3) / 2, t * .75), e.strokeStyle = l(t + r), e.stroke(n), e.restore();
	} else for (let n = -u; n <= u; n++) if (e.fillStyle = l(n), s) e.fillRect(-a - c, n * c, 2 * (a + c), t.stroke);
	else {
		e.globalAlpha = .52, e.fillRect(n * c, -a - c, c * .68, 2 * (a + c)), e.fillRect(-a - c, n * c, 2 * (a + c), c * .58), e.globalAlpha = .86, e.beginPath();
		for (let r = -u; r <= u; r++) {
			let i = n * c, a = r * c;
			t.id === "FX085" ? (n + r) % 2 == 0 && e.rect(i, a, c * .68, c * .58) : (e.moveTo(i, a + c), e.lineTo(i + c * .86, a - c * .19), e.lineTo(i + c, a), e.lineTo(i + c * .18, a + c * 1.15), e.closePath());
		}
		e.fill();
	}
	e.restore();
}
// src/editor/fx/art.ts
function cy(e, t, n) {
	let r = Number(t.slice(2)), i = Yv(n.seed), a = n.color, o = "#ffffff", s = "#211735", c = Math.PI * 2;
	e.scale(.01, .01), e.lineCap = "round", e.lineJoin = "round";
	let l = (t, n = a, r = 0) => {
		let i = new Path2D(t);
		r ? (e.strokeStyle = n, e.lineWidth = r, e.stroke(i)) : (e.fillStyle = n, e.fill(i));
	}, u = (t, n, r, i = r, o = a, s = 0) => {
		e.beginPath(), e.ellipse(t, n, r, i, 0, 0, c), s ? (e.strokeStyle = o, e.lineWidth = s, e.stroke()) : (e.fillStyle = o, e.fill());
	};
	function d(t, n, r, i = r, o = a, s = 1) {
		e.save(), e.globalAlpha *= s, e.translate(t, n), e.scale(r, i);
		let c = e.createRadialGradient(0, 0, 0, 0, 0, 1);
		c.addColorStop(0, o), c.addColorStop(.42, o + "70"), c.addColorStop(1, o + "00"), u(0, 0, 1, 1, c), e.restore();
	}
	function f(...t) {
		let n = e.createLinearGradient(-28, -32, 24, 39);
		return t.forEach((e, r) => n.addColorStop(r / (t.length - 1), e)), n;
	}
	let p = f(o, a, a, a + "55"), m = f(s, o, a, o, s);
	function h(t, n, r = 0) {
		for (let i = 0; i < t; i++) e.save(), e.rotate(i * r), n(i), e.restore();
	}
	let g = (e, t) => h(e, t, c / e), _ = (t) => h(2, (n) => {
		n && e.scale(-1, 1), t();
	}), v = () => l("M0 -49 Q3 -4 31 0 Q4 3 0 49 Q-4 3 -31 0 Q-3 -4 0 -49", p);
	function y(e, t) {
		let n = 0, o = -49;
		h(e, (s) => {
			let c = n + (i() - .5) * 28, u = o + 98 / e, d = "M" + n + " " + o + "L" + c + " " + u;
			(r === 17 || r === 41) && l(d, a + "49", t * 4), l(d, a, t * (1 - s / e * .75)), i() < .5 && l("M" + c + " " + u + "l" + (i() - .5) * 49 + " 8 4 9", a, t * .38), n = c, o = u;
		});
	}
	switch (r) {
		case 2:
			u(0, 0, 40, 40, f(a, s)), h(18, (t) => {
				let n = 1 - t * .047;
				e.scale(n, n), l("M-34 12 C-60 -17 -21 -58 13 -42 Q44 -39 42 -9 Q18 -33 -12 -17 Q-27 -11 -34 12", f(o, a, "#780e36")), l("M-34 12 Q-9 -39 42 -9", "#ffdbcf99", 1);
			}, 2.4);
			break;
		case 3:
			l("M0 -50 Q-11 0 4 47", "#779854", 1.4), h(24, (t) => {
				e.translate((t % 2 ? 1 : -1) * (17 - t * .68) * i(), 39 - t * 3.8), e.rotate(t % 2 ? -.6 : .6), e.scale(.33 + t * .029, .33 + t * .029), l("M0 0 C-28 -7 -19 21 -1 21 C17 20 22 -9 0 0", f(o, a, "#67349c")), u(0, 5, 2, 4, o);
			});
			break;
		case 4:
			g(7, () => {
				l("M0 0 C-31 -28 20 -44 17 -23 Q9 -38 1 -20 Q-5 -13 0 0", p), h(4, () => {
					e.rotate(i() * .8), l("M0 0 Q-8 -50 26 -43", a, 1), u(26, -43, 2, 1, "#ffda74");
				});
			});
			break;
		case 5:
			h(10, (t) => {
				t > 4 && e.scale(.7, .7), l("M0 10 C-38 -5 -36 -48 -9 -43 C19 -55 41 -22 0 10", f("#ffb490", a, "#84092c"));
			}, 2.6), g(16, () => {
				l("M0 0L0 -13", "#fff3af", 2), u(0, -13, 2, 2, "#ffbe42");
			});
			break;
		case 6:
			h(26, (t) => {
				e.translate(0, Math.sqrt(t) * 7), e.globalAlpha *= .6 + .4 * i(), g(4, () => l("M0 0 Q-12 -10 0 -14 Q12 -12 0 0", p)), u(0, 0, 2, 2, o);
			}, 2.4);
			break;
		case 7:
			l("M0 0L0 46", a, 2), h(7, (t) => {
				e.rotate((t - 3) * .65), e.scale(1, 1 - Math.abs(t - 3) * .15), l("M0 5 L-11 -21 -6 -19 -8 -32 -4 -29 0 -49 6 -26 9 -29 6 -18 11 -20Z", p), l("M0 0V-39", "#fff0bdab", 1);
			});
			break;
		case 8:
			l("M0 49L0 10", a, 2), _(() => {
				l("M0 15 Q-15 6 -48 -10 Q-45 -32 -23 -37 L-19 -34 Q-9 -40 -4 -39Z", p), h(8, (e) => l("M0 14Q-8 0 " + (-5 - e * 5) + " " + (-34 + e * 2), "#fffdc39c", .8));
			});
			break;
		case 10:
			l([
				"M-44 3Q-9 -42 45 -25Q34 32 -44 3",
				"M0 40C-62 -30 -1 -55 6 -32Q55 -45 0 40",
				"M-37 30Q-31 -50 43 -32Q46 10 -37 30"
			][n.seed % 3], p);
			break;
		case 11:
			d(0, 0, 56), u(0, 0, 22, 18, p);
			break;
		case 13:
			d(0, 0, 6, 55), u(0, 17, 3, 19, o);
			break;
		case 14:
		case 18:
			g(r === 14 ? 6 : 3, () => {
				l("M0 0V-48", a, 2), h(r === 14 ? 3 : 12, (t) => {
					e.translate(0, -6 - t * (r === 14 ? 12 : 3));
					let n = r === 14 ? 11 : i() * 18;
					l("M-" + n + " -10L0 0 " + n + " -10", a, 1.7);
				});
			});
			break;
		case 15:
			l("M0 -50L2 44Q0 53 -2 44Z", f(a + "00", a, o));
			break;
		case 16:
			d(0, 0, 5, 42, a, .54);
			break;
		case 17:
			y(16, 1);
			break;
		case 19:
		case 56:
			r === 19 ? h(3, (t) => {
				e.rotate((t - 1) * .52), e.translate(0, 9), l("M0 -54L12 -32 7 21 -12 24 -15 -33Z", p), l("M0 -54L-5 -31 7 21 12 -32Z", "#ffffff96");
			}) : (l("M0 -50L23 -18 14 29 -5 49 -23 11 -18 -31Z", f(o, a, s)), l("M0 -50L-8 -15 23 -18Z M-8 -15L14 29 -5 49Z", "#ffffff98"), l("M-18 -31L-8 -15 -23 11 M23 -18L14 29 -8 -15", o, 1));
			break;
		case 21:
			l("M0 -47L28 0 0 33 -25 0Z", m), d(0, 0, 46);
			break;
		case 22:
			v(), h(7, () => u(i() * 100 - 50, i() * 100 - 50, i() * 4));
			break;
		case 23:
			d(0, 0, 50), d(0, 0, 22, 20, "#ebff5c"), u(0, 0, 8, 9, o);
			break;
		case 26:
			d(-24, 0, 27), d(-24, 0, 74, 1, o), h(7, (e) => {
				let t = i() * 9 + 1;
				u(e * 11 - 17, 0, t, t, a + "55", .6), d(e * 11 - 17, 0, t, t, a, .36);
			});
			break;
		case 27:
			v(), d(0, 0, 19, 19, o);
			break;
		case 28:
			h(7, (t) => {
				e.translate(0, t * 2), l("M-55 21Q-3 -61 55 14", [
					"#ff7777",
					"#ffac58",
					"#fff580",
					"#93ffbd",
					a,
					"#85b5ff",
					"#dd84ff"
				][t] + "84", 3);
			});
			break;
		case 29:
			d(0, 0, 43), g(8, (e) => d(0, 0, 1, e % 2 ? 42 : 21, o)), u(0, 0, 7, 7, o);
			break;
		case 30:
		case 93:
			u(0, 0, 41, 41, r === 30 ? f(o, a, a + "00", a) : f("#ffafdb", "#95fff7", a, "#fff997"), 2), u(0, 0, 40, 40, f(a + "60", a + "00", a + "37")), l("M-33 -11 Q-27 -30 -7 -34", o, 4), u(-29, -24, 3, 3, o), l("M14 33Q30 27 32 15", a, 3), r === 93 && l("M-31 17 Q-1 46 27 18", f("#ff98ed", a, "#ffd26f"), 5);
			break;
		case 31:
			l("M0 -48C-10 -20 -48 14 -18 35C16 57 42 20 19 -10Z", f(a + "19", a + "73", o)), u(-12, 12, 5, 10, o), l("M-6 33Q14 36 21 17", a, 3);
			break;
		case 32:
			h(24, () => {
				e.rotate(i() * 2 - 1), u(0, -i() * 50, 1 + i() * 2, 2 + i() * 5, p);
			}), l("M-32 -14Q-4 11 19 -27Q15 20 -32 -14", p);
			break;
		case 33:
			h(4, (t) => {
				e.globalAlpha *= 1 - .21 * t, u(0, 0, 12 + t * 12, 3 + t * 3, a, 1.6);
			});
			break;
		case 34:
			h(7, () => {
				e.translate(i() * 61 - 30, i() * 19), d(0, 0, i() * 30, 2);
			});
			break;
		case 35:
			l("M-9 -50 L5 -50 26 52 -29 52Z", f(a + "80", a + "19", a + "00")), d(0, -41, 31, 7);
			break;
		case 36:
			l("M-58 0Q-23 22 -6 -4T35 -4Q22 -9 19 0Q22 21 57 7Q23 40 -58 0", p), l("M-44 9Q-12 23 3 -1T34 -5", o, 1), h(15, () => u(i() * 26 + 9, -i() * 18, 1));
			break;
		case 37:
			d(0, 0, 12, 49), u(0, 0, 4, 19, "#ffffb6");
			break;
		case 38:
		case 40:
			d(0, 9, 46, 50, a, .6), h(r === 38 ? 5 : 2, (t) => {
				e.translate(i() * 22 - 11, t * 5), e.scale(1 - t * .12, 1 - t * .13), l(r === 38 ? "M0 40Q-33 31 -21 -10Q-19 4 -12 4C-21 -22 9 -21 1 -52Q24 -26 13 -8L23 -18Q35 24 0 40" : "M0 34C-56 21 18 -18 -15 -50C36 -25 -13 -12 15 -5Q38 17 0 34", f(a + "22", a, r === 38 ? "#fff884" : o));
			});
			break;
		case 39:
			l("M-37 4 L-15 -21 31 -7 13 25Z", f(s, a, s));
			break;
		case 41:
			g(3, () => y(10, 1.5)), d(0, 0, 24);
			break;
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 100:
			h(18, (e) => {
				let t = e / 18, n = i() - .5, o = i() - .5;
				r === 44 || r === 45 ? d(Math.sin(t * 8) * 11 + n * 16, 42 - t * 84, 6 + t * 25, r === 44 ? 14 : 29, a, r === 44 ? .3 : .64) : r === 46 ? d(n * 86, o * 19, 26, 12 + i() * 15, o < 0 ? a : s, .67) : r === 47 ? d(Math.cos(e) * 31 * i(), Math.sin(e) * 29, 20 + i() * 21, 13 + i() * 19, a, .44) : r === 100 ? d(n * 82, Math.sin(t * 7) * 13, 31, 6 + i() * 11, a, .29) : d(n * 66, o * 48, 42, 29, a, .49);
			});
			break;
		case 48:
			l("M-20 50C36 3 -55 -9 22 -51C-25 -13 42 -1 5 50", f(a + "55", a, s));
			break;
		case 50:
			l([
				"M-14 42V-41L19 -15 -14 6 21 41",
				"M0 44V-43 M-26 -25L0 4 25 -25",
				"M-19 41V-40L21 38V-41",
				"M0 44V-42 M-24 1L0 -42 24 1 M-17 15H17",
				"M-24 38L19 -36 -19 -12 24 32"
			][n.seed % 5], p, 5);
			break;
		case 51:
			d(0, 0, 49), l("M0 -33L14 0 0 33 -14 0Z", o, 3), u(0, 0, 6, 6, o);
			break;
		case 52:
			h(5, (e) => l("M-49 31Q-19 " + (-40 + e * 6) + " 42 1", f(a + "00", a, o), .7)), d(42, 1, 8);
			break;
		case 53:
			g(7, () => {
				l("M0 0C-13 -22 31 -40 49 0Q19 -32 0 0", f(a + "00", a, o)), h(16, () => u(i() * 45, i() * 30 - 30, i(), void 0, o));
			}), d(0, 0, 22);
			break;
		case 54: {
			let e = "";
			h(7, (t) => {
				let n = t * 15 - 45, r = i() * 52 - 26;
				e += (t ? "L" : "M") + n + " " + r, d(n, r, 6), u(n, r, 1.2, 1.2, o);
			}), l(e, a, .58);
			break;
		}
		case 55:
			h(7, (t) => {
				if (e.translate((t - 3) * 14, 0), t === 3) {
					u(0, 0, 6, 6, p);
					return;
				}
				t > 3 && e.scale(-1, 1);
				let n = 2 - Math.min(t, 6 - t);
				l("M0 -6 A6 6 0 0 1 0 6 Q" + (n - 1) * 9 + " 0 0 -6", p), u(0, 0, 6, 6, a + "66", .19);
			});
			break;
		case 57:
			h(92, (t) => {
				let n = t / 92, r = Math.sin(n * 9) * 9 + Math.sin(n * 21) * 3;
				e.translate(t - 46, r), e.globalAlpha *= Math.sin(n * Math.PI) * (.28 + i() * .48), l("M0 1L8 -42", f(a + "00", a, "#62ffdf"), 1.6), d(0, 0, 4, 6, "#8bffcc");
			});
			break;
		case 58:
		case 59:
			_(() => {
				let e = r === 59;
				l(e ? "M0 -11Q22 -18 47 13L36 11 41 18 22 18 10 32 0 19Z" : "M0 6 Q12 -33 47 -36Q46 -7 24 1 C56 22 18 48 9 18Z", e ? f(s, a, s) : f(a, o, a, s)), l("M0 -11 Q7 -32 15 -26 M1 6L33 -4 M1 6L15 22", s, 1), u(24, e ? 3 : -12, 5, 5, s), u(24, e ? 3 : -12, 3, 3, a), h(4, (e) => u(12 + e * 4, 11 + e, 1.4, 1.4, o));
			}), u(0, 2, 3, 19, s);
			break;
		case 61:
			l("M-38 1Q-33 -26 5 -21L-4 -9 11 -21 47 -8Q31 12 10 14L3 8 5 15Q-25 19 -38 1", f(a, "#07091a", a)), l("M-52 4Q-19 -3 40 -7", "#9999bb", 1), h(18, (e) => l("M" + (e * 3 - 28) + " -2l10 -12 m-10 12l12 12", "#adb1cf55", .65));
			break;
		case 62:
			l("M0 5Q-28 -26 -50 -9Q-24 -11 -1 15L5 21 5 13Q25 -15 49 -22Q17 -21 0 5");
			break;
		case 63:
			l("M-46 0 Q-31 -17 -9 -12L3 -22 2 -10 23 -2 45 -16 39 0 45 15 22 3 Q-18 25 -46 0", p), u(-31, -2, 2, 2, s);
			break;
		case 64:
			l("M-37 -31 L17 -45 39 -19 31 31 -23 41 -41 11 -31 9Z", f("#9c6519", a, o, a, "#9c6519"));
			break;
		case 65:
			l("M-44 -9L22 -35 38 22 -30 24Z M-41 32L14 29 -23 42Z", m), l("M-44 -9L22 -35 0 0Z", o + "88");
			break;
		case 66:
			h(45, (e) => {
				let t = 1 + i() ** 5 * 12;
				u((i() - .5) * e * 2, (i() - .5) * e, t, t * .8);
			}), l("M-40 0Q1 -20 51 6Q-6 3 -40 13");
			break;
		case 67:
			l("M-46 0H31M-13 -6H48M-27 6H14", p, 4);
			break;
		case 68:
			h(5, (t) => {
				e.translate(0, t * 3), l("M-51 0C-23 1 -19 -29 0 -7S32 3 51 0", a, 1);
			}), u(22, 13, 11, 6, a, 1), u(22, 13, 7, 3, a, 1);
			break;
		case 71:
			l("M-47 2Q-12 -8 43 2", f(a + "00", a, a + "00"), 1 + i() * 3);
			break;
		case 74:
			l("M-20 -20H20V20H-20Z", a, 5), d(0, 0, 48), l("M0 0H-48", a, 3);
			break;
		case 75:
			h(3, (t) => {
				e.translate(0, t * 4), l("M-50 15H-27L4 -16H36", a, 1), u(38, -16, 2, 2, a, 1);
			});
			break;
		case 76:
			g(6, () => l("M0 -46L39.84 -23", a, 2));
			break;
		case 77:
			h(8, (t) => {
				e.translate(0, t * 12 - 44), i() < .5 ? u(0, 0, 3, 4, a, 1.4) : l("M-2 -2L0 -4V4H2", a, 1.4);
			});
			break;
		case 78:
			h(25, (t) => {
				e.translate(0, t * 3 - 36), l("M-37 0H37", f(a + "00", a, a + "00"), 1);
			}), l("M-41 -22V-39H-22 M41 22V39H22", a, 1.4), l("M-34 8L0 -25 34 8 0 30Z M0 -25V30 M-34 8H34", p, .8);
			break;
		case 79:
			h(24, (t) => {
				let n = 13 - t * .45;
				e.fillStyle = a, e.fillRect(Math.floor(i() * t / 3) * 10 - 28, Math.floor(i() * 7) * 10 - 30, n, n);
			});
			break;
		case 80:
			h(11, (t) => {
				e.fillStyle = [
					a,
					"#ff227d",
					"#00ffff"
				][t % 3], e.fillRect(i() * 60 - 37, i() * 20 - 10, i() * 33, i() * 3);
			});
			break;
		case 82:
			l("M0 -49Q1 0 0 49", f(a + "00", a, a + "00"), .52), h(6, () => u(i() * 3, i() * 100 - 50, .24, i() * 2));
			break;
		case 84:
			h(28, () => {
				e.globalAlpha *= .28, u(i() * 46 - 23, i() * 46 - 23, 8 + i() * 15);
			}), u(0, 0, 31, 28, a + "66", 1);
			break;
		case 87:
			y(13, 1.4);
			break;
		case 88:
			l("M0 41C-89 -19 -28 -59 0 -26C34 -59 78 -15 0 41", p), u(-23, -20, 6, 4, o);
			break;
		case 89:
			l("M0 -49L13 -15 48 -14 21 9 29 42 0 23 -29 42 -21 9 -48 -14 -13 -15Z", p);
			break;
		case 90:
			_(() => {
				l("M0 0L19 43 26 31 39 34 8 -7Z", f(a, s, a)), l("M0 -5C65 -66 49 55 0 7Z", p), l("M5 3Q47 -17 35 6Q28 13 5 3", a);
			}), u(0, 0, 10, 11, p);
			break;
		case 91:
			l("M-18 -45Q10 -21 -13 36L16 45Q38 -21 7 -45Z", f(a, o, a));
			break;
		case 92:
			u(0, 0, 43);
			break;
		case 94:
			l("M-21 26V-27L28 -39V14 M-21 -17L28 -29", a, 7), u(-31, 27, 14, 10), u(18, 15, 14, 10);
			break;
		case 95:
			g(10, () => {
				e.rotate(i() * .38), l("M0 0L4 -16 -4 -29 1 -51", p, .6), l("M4 -16L15 -26 -4 -29Z", a + "41"), l("M4 -16L15 -26", o, .32);
			});
			break;
		case 97:
			h(9, (t) => {
				e.translate(t * 11 - 44, 0), u(0, 0, 8, t % 2 ? 2 : 5, s, 3.6), u(0, 0, 8, t % 2 ? 2 : 5, m, 2);
			});
			break;
		case 98:
			g(10, () => {
				l("M0 0V-53", a, .48), h(7, (t) => {
					let n = t * 6 + 6;
					e.scale(n, n), l("M0 -1Q.28 -.78 .588 -.809", a, .38 / n);
				});
			});
			break;
		case 99:
			l("M0 -50C-42 -22 28 11 0 50C18 11 -43 -22 0 -50"), h(8, (t) => {
				let n = t / 8;
				e.translate(3 * (-42 * (1 - n) + 23 * n) * n * (1 - n), n * 100 - 49), t % 2 && e.scale(-1, 1), l("M0 0Q6 3 17 -7Q9 6 0 7Z");
			});
			break;
		default: throw Error("未定義の素材 " + t);
	}
}
// src/editor/fx/motifs.ts
var ly = Math.PI * 2, uy = new Path2D("M -.47 .04 C -.3 -.29 .15 -.42 .5 -.12 L .4 -.025 L .5 .048 Q .38 .43 -.47 .04"), dy = new Path2D("M -.5 0 Q -.26 -.47 .51 -.04 Q .15 .35 -.5 0"), fy = new Path2D("M -.37 .032 Q -.32 -.04 -.25 -.08 L -.295 -.01 L -.23 -.094 Q -.12 -.14 .02 -.15 L -.04 -.085 L .04 -.15 Q .28 -.18 .53 .05 Q .34 .16 .13 .115 L .19 .045 L .105 .11 Q -.12 .083 -.2 .09 L -.16 .04 L -.24 .085 Q -.33 .095 -.37 .032");
function py(e, t, n = 0, r = 0) {
	e.beginPath(), e.arc(n, r, t, 0, ly), e.fill();
}
function my(e, t, n, r) {
	let i = e.createRadialGradient(0, 0, 0, 0, 0, .5);
	i.addColorStop(0, t), i.addColorStop(r, t + "a0"), i.addColorStop(n, t + "44"), i.addColorStop(1, t + "00"), e.fillStyle = i, py(e, .5);
}
function hy(e, t, n, r) {
	e.scale(1, .45 + r() * .74);
	let i = e.createLinearGradient(-.3, -.2, .32, .22);
	if (i.addColorStop(0, t), i.addColorStop(.42, t + "cb"), i.addColorStop(.55, n === dy ? "#e9f3ab" : "#fffafa"), i.addColorStop(1, t), e.fillStyle = i, e.fill(n), e.strokeStyle = "#ffffffaf", e.lineWidth = n === fy ? .018 : .009, e.beginPath(), e.moveTo(-.53, .055), e.quadraticCurveTo(0, -.055, .44, .01), e.stroke(), n === dy || n === fy) {
		e.clip(n), e.lineWidth = n === dy ? .009 : .005;
		for (let t = -.43; t < .43; t += n === dy ? .09 : .017) e.beginPath(), e.moveTo(t, 0), e.lineTo(t + .18, -.21), e.moveTo(t, 0), e.lineTo(t + .19, .18), e.stroke();
	}
}
function gy(e, t, n) {
	e.beginPath();
	for (let n = 0; n < 51; n++) {
		let r = n * ly / 51, i = .27 + t() * .12 + t() ** 6 * .26;
		e.lineTo(Math.cos(r) * i, Math.sin(r) * i * .79);
	}
	e.closePath(), e.fill();
	for (let r = 0; r < 32; r++) {
		let r = (t() - .5) * n, i = .28 + t() ** 2 * 3.3, a = .018 + t() ** 3 * .088;
		e.save(), e.rotate(r), e.translate(i, 0), e.beginPath(), e.moveTo(-a * 3.6, 0), e.bezierCurveTo(a, -a * 1.6, a * 2, a * 1.6, -a * 3.6, 0), e.fill(), e.restore();
	}
}
function _y(e, t, n) {
	e.lineWidth = t.stroke / n, t.dash && e.setLineDash([.021, .01]);
	for (let t of [
		.493,
		.46,
		.377,
		.18
	]) e.beginPath(), e.arc(0, 0, t, 0, ly), e.stroke();
	let r = t.detail + 2;
	for (let t = 0; t < r; t++) e.rotate(ly / r), e.beginPath(), e.moveTo(0, -.376), e.lineTo(.33, .18), e.lineTo(-.33, .18), e.closePath(), e.stroke(), e.save(), e.translate(0, -.42), e.rotate(Math.PI / 4), e.strokeRect(-.019, -.019, .038, .038), e.restore();
	for (let t = 0; t < 90; t++) e.rotate(ly / 90), e.fillRect(0, .462, .004, t % 5 ? .012 : .025);
	py(e, .025);
}
function vy(e, t, n) {
	let r = n.color, i = Yv(n.seed), a = F1(t.id).source;
	switch (e.fillStyle = e.strokeStyle = r, a) {
		case "illustration":
			cy(e, t.id, n);
			break;
		case "petal":
			hy(e, r, uy, i);
			break;
		case "leaf":
			hy(e, r, dy, i);
			break;
		case "feather":
			hy(e, r, fy, i);
			break;
		case "splash":
			gy(e, i, t.spread * Math.PI / 90);
			break;
		case "gold": {
			let t = e.createLinearGradient(-.3, -.18, .5, .28);
			t.addColorStop(0, "#fffdf2"), t.addColorStop(.48, r), t.addColorStop(1, "#ac6224"), e.fillStyle = t, e.beginPath();
			for (let t = 0; t < 6; t++) e.rotate(ly / 6), e.lineTo(.18 + i() * .32, 0);
			e.closePath(), e.fill();
			break;
		}
		case "powder":
			my(e, r, .84, .32);
			break;
		case "bokeh":
			if (t.version === 2) {
				e.globalAlpha *= t.intensity / 130, my(e, r, .94, .82 - .007 * t.soft), e.scale(.65, .65), e.globalAlpha *= .42, my(e, r, .8, .4);
				break;
			}
			e.globalAlpha *= t.intensity / 100, my(e, r, .98, .93 - .009 * t.soft), e.strokeStyle = r + "55", e.lineWidth = .008, e.beginPath(), e.arc(0, 0, .46, 0, ly), e.stroke();
			break;
		case "rays":
			e.globalAlpha *= t.intensity / 100, my(e, r, .4 + t.soft * .005, .06);
			for (let n = 0; n < t.detail; n++) e.rotate(ly / t.detail), e.save(), e.scale(.52 + i() * .52, .01 + i() * .06), my(e, r, .85, .02), e.restore();
			e.scale(.21, .21), my(e, "#ffffff", .6, .17);
			break;
		case "mist":
			if (t.version === 2) {
				e.scale(1.25, t.spread / 210), e.globalAlpha *= t.intensity / 340;
				for (let n = 0; n < 12; n++) e.save(), e.translate((i() - .5) * .7, (i() - .5) * .42), e.scale(.56 + i() * .45, .35 + i() * .7), my(e, r, .72, .33 - t.soft * .003), e.restore();
				break;
			}
			e.scale(1, t.spread / 240), e.globalAlpha *= t.intensity / 220;
			for (let n = 0; n < 9; n++) e.save(), e.translate((i() - .5) * .86, (i() - .5) * .58), e.scale(.42 + i() * .55, .3 + i() * .6), my(e, r, .68, .61 - t.soft * .006), e.restore();
			break;
		case "seal": _y(e, t, n.size);
	}
}
// src/editor/fx/draw.ts
function yy(e, t) {
	if (!t) return;
	let { width: n, height: r } = e.canvas, i = e.getImageData(0, 0, n, r);
	Av(i.data, n, r, Math.max(1, t), "blur"), e.putImageData(i, 0, 0);
}
function by(e, t, n, r, i, a) {
	e.save();
	let o = !a && t.edge === "背景色";
	for (let [a, s] of t.fade.entries()) {
		if (!s || !t.strength) continue;
		let c = a === 1 ? n : 0, l = a === 2 ? r : 0, u = e.createLinearGradient(c, l, c + [
			0,
			-n,
			0,
			n
		][a] * s / 100, l + [
			r,
			0,
			-r,
			0
		][a] * s / 100), d = o ? i : "#000000";
		u.addColorStop(0, d + Math.round(255 * t.strength / 100).toString(16).padStart(2, "0")), u.addColorStop(1, d + "00"), e.globalCompositeOperation = o ? "source-atop" : "destination-out", e.fillStyle = u, e.fillRect(0, 0, n, r);
	}
	if (Zv(t)) {
		let i = t.hole;
		e.clearRect(i.x * n / 100, i.y * r / 100, i.w * n / 100, i.h * r / 100);
	}
	e.restore();
}
function xy(e, t, n, r, i, a) {
	let o = t.getTransform().inverse(), s = bv(e.canvas.width, e.canvas.height);
	try {
		s.setTransform(e.getTransform()), s.translate(n / 2, r / 2), s.transform(o.a, o.b, o.c, o.d, o.e, o.f), s.drawImage(t.canvas, 0, 0);
		for (let t of a) {
			let a = Math.cos(t.rotation) * i.intensity * (t.seed % 2 ? 1 : -1), o = Math.sin(t.rotation) * i.intensity * (t.seed % 2 ? 1 : -1);
			e.save(), e.globalAlpha = t.alpha, e.beginPath(), e.rect(t.x - t.size / 2, t.y - i.detail / 2, t.size, i.detail), e.clip(), e.drawImage(s.canvas, a, o, n, r), e.restore();
		}
	} finally {
		xv(s);
	}
}
function Sy(e, t, n, r) {
	let i = 0, a = /* @__PURE__ */ new Map();
	try {
		for (let o of r) {
			if (e.save(), e.globalAlpha = o.alpha, e.translate(o.x, o.y), e.rotate(o.rotation), e.scale(o.size, o.size), o.asset) {
				let r = n.get(o.asset)?.image;
				if (!r) throw Error("粒子素材が見つかりません");
				let s = Math.max(r.naturalWidth, r.naturalHeight), c = r.naturalWidth / s, l = r.naturalHeight / s, u = r;
				if (t.tint) {
					let n = o.asset + o.color, d = a.get(n);
					if (!d) {
						let u = Math.min(s, Math.ceil(t.max * Math.max(...Sv(e)) / o.size)), f = Math.ceil(c * u), p = Math.ceil(l * u);
						if (i += f * p, i > 5e6) throw Error("着色用の素材が大きすぎます。粒子サイズを下げてください");
						d = bv(f, p), a.set(n, d), d.drawImage(r, 0, 0, f, p), d.globalCompositeOperation = "source-in", d.fillStyle = o.color, d.fillRect(0, 0, f, p);
					}
					u = d.canvas;
				}
				e.drawImage(u, -c / 2, -l / 2, c, l);
			} else vy(e, t, o);
			e.restore();
		}
	} finally {
		for (let e of a.values()) xv(e);
	}
}
var Cy = /* @__PURE__ */ new Map(), wy = 0, Ty;
function Ey() {
	let e = Cy.keys().next().value, t = Cy.get(e);
	Cy.delete(e), wy -= t.canvas.width * t.canvas.height, xv(t);
}
function Dy(e, t, n, r, i, a) {
	let { w: o, h: s } = t, c = t.effect, l = F1(c.id).rendererKind, [u, d] = Sv(e), f = a === "draft" ? Math.min(1, 720 / Math.max(o * u, s * d)) : 1, p = Math.ceil(o * u * f), m = Math.ceil(s * d * f);
	if (p * m > 12e6) throw Error("効果面は1200万画素以内にしてください。倍率・範囲を下げてください");
	let h = a !== "output" && l !== "歪み" && !c.mix.length && p * m < 15e5 ? JSON.stringify([
		o,
		s,
		p,
		m,
		c,
		r,
		i,
		a
	]) : null, g = h && Cy.get(h);
	if (g) {
		e.drawImage(g.canvas, -o / 2, -s / 2, o, s);
		return;
	}
	let _ = !1, v = bv(p, m, !!c.blur || l === "質感");
	try {
		v.scale(p / o, m / s);
		let t = Math.max(p / o, m / s);
		if (l === "模様" || l === "質感") oy(v, c, o, s);
		else {
			let r = ey(c, o, s);
			if (l === "歪み") xy(v, e, o, s, c, r);
			else {
				if (r.reduce((e, t) => e + t.size * t.size, 0) * t * t > 18e7) throw Error("粒子の密度かサイズを下げてください");
				Sy(v, c, n, r);
			}
		}
		if (yy(v, c.blur * t), c.glow) {
			let e = bv(p, m, !0);
			try {
				e.drawImage(v.canvas, 0, 0), yy(e, c.glow * t), v.save(), v.resetTransform(), v.globalCompositeOperation = "destination-over";
				for (let t = 0; t < 3; t++) v.drawImage(e.canvas, 0, 0);
				v.restore();
			} finally {
				xv(e);
			}
		}
		if (by(v, c, o, s, r, i), Oy(v, c), e.drawImage(v.canvas, -o / 2, -s / 2, o, s), h) {
			for (; wy + p * m > 3e6 || Cy.size >= 12;) Ey();
			Cy.set(h, v), _ = !0, wy += p * m, window.clearTimeout(Ty), Ty = window.setTimeout(() => {
				for (; Cy.size;) Ey();
			}, 15e3);
		}
	} finally {
		_ || xv(v);
	}
}
function Oy(e, t) {
	let n = t.masks?.filter((e) => e.mode !== "中心");
	if (!n?.length) return;
	let { width: r, height: i } = e.canvas, a = bv(r, i, !0);
	e.save();
	try {
		e.resetTransform(), n.some((e) => e.mode === "適用") || a.fillRect(0, 0, r, i);
		for (let e of [!0, !1]) {
			a.globalCompositeOperation = e ? "source-over" : "destination-out";
			for (let t of n) if (t.mode === "適用" === e) {
				a.beginPath();
				for (let [e, n] of t.points) a.lineTo(e * r / 100, n * i / 100);
				a.closePath(), a.fill("evenodd");
			}
		}
		if (e.globalCompositeOperation = "destination-in", e.drawImage(a.canvas, 0, 0), t.feather) {
			let n = a.getImageData(0, 0, r, i);
			Av(n.data, r, i, Math.max(1, Math.min(r, i) * t.feather / 100), "alpha");
			for (let e = 3; e < n.data.length; e += 4) n.data[e] = Math.max(0, n.data[e] * 2 - 255);
			a.putImageData(n, 0, 0), e.drawImage(a.canvas, 0, 0);
		}
	} finally {
		e.restore(), xv(a);
	}
}
// src/editor/photo/draw.ts
var ky = Z1();
function Ay(e, t, n, r, i, a = !1) {
	let o = n.get(a ? r.double.asset : t.assetId);
	if (!o) throw Error("参照している画像がありません");
	let s = r.content, c = Q1(t.w, t.h, o.asset.width, o.asset.height, r, "content");
	e.save();
	try {
		e.translate(c.x, c.y), e.rotate(c.angle * Math.PI / 180), e.scale(s.flipX ? -1 : 1, s.flipY ? -1 : 1), a && (e.globalAlpha = r.double.opacity / 100, e.globalCompositeOperation = r.double.blend), wv(e, o, c.w, c.h, i, r.legacy, s.detail);
	} finally {
		e.restore();
	}
}
function jy(e, t, n, r, i) {
	let a = r.mask, o = r.cut, s = e.canvas.width, c = e.canvas.height, l = (t) => {
		e.save(), e.resetTransform(), e.globalCompositeOperation = "destination-in", e.drawImage(t.canvas, 0, 0), e.restore();
	};
	if (a.vector || a.kind !== "長方形" || a.angle || a.x || a.y || a.width !== 100 || a.height !== 100 || a.feather || a.asset) {
		let e = bv(s, c, !0);
		try {
			e.translate(s / 2, c / 2), e.scale(s / t.w, c / t.h), e.translate(t.w * a.x / 100, t.h * a.y / 100), e.rotate(a.angle * Math.PI / 180), e.scale(a.flipX ? -1 : 1, a.flipY ? -1 : 1);
			let r = t.w * a.width / 100, o = t.h * a.height / 100;
			if (e.fillStyle = "white", a.vector) {
				let t = q0(a.vector, r, o);
				$a(a.vector.shape) ? (e.lineWidth = a.vector.stroke, e.lineCap = "round", e.stroke(t)) : e.fill(t);
			} else Tv(e, a, r, o), e.fill();
			if (a.asset && (e.globalCompositeOperation = "destination-in", e.drawImage(n.get(a.asset).image, -r / 2, -o / 2, r, o)), a.feather) {
				let t = e.getImageData(0, 0, s, c);
				Av(t.data, s, c, Math.max(1, i * a.feather), "alpha");
				let n = Math.max(1, i * a.feather);
				for (let e = 0; e < c; e++) for (let r = 0; r < s; r++) t.data[4 * (e * s + r) + 3] *= Math.min(1, (Math.min(r, e, s - 1 - r, c - 1 - e) + .5) / n);
				e.putImageData(t, 0, 0);
			}
			l(e);
		} finally {
			xv(e);
		}
	}
	if (o.polygon.length >= 3 || o.strokes.length) {
		let e = bv(s, c);
		try {
			e.fillStyle = "#fff", e.fillRect(0, 0, s, c), e.lineCap = e.lineJoin = "round", e.strokeStyle = "white";
			for (let t of o.strokes) {
				e.globalCompositeOperation = t.restore ? "source-over" : "destination-out", e.lineWidth = t.size * .01 * Math.min(s, c), e.beginPath();
				let [n, r] = t.points[0];
				e.moveTo(n * s, r * c);
				for (let n of t.points) e.lineTo(n[0] * s, n[1] * c);
				e.lineTo(t.points.at(-1)[0] * s + .001, t.points.at(-1)[1] * c), e.stroke();
			}
			if (l(e), o.polygon.length >= 3) {
				e.globalCompositeOperation = "source-over", e.clearRect(0, 0, s, c), e.beginPath();
				for (let [t, n] of o.polygon) e.lineTo(t * s, n * c);
				e.closePath(), e.fill(), l(e);
			}
		} finally {
			xv(e);
		}
	}
}
function My(e, t, n, r, i) {
	let { w: a, h: o } = t, s = r.fx, c = n.canvas.width, l = n.canvas.height;
	function u(t, r, s, u = 0, d = 0, f = !1) {
		let p = Math.ceil(i * t), m = bv(c + 2 * p, l + 2 * p, !0);
		try {
			let t = m.canvas.width, i = m.canvas.height, h = Ov(r);
			m.drawImage(n.canvas, p, p);
			let g = m.getImageData(0, 0, t, i);
			Av(g.data, t, i, p, f ? "expand" : "alpha");
			for (let e = 0; e < g.data.length; e += 4) for (let t = 0; t < 3; t++) g.data[e + t] = h[t];
			m.putImageData(g, 0, 0), e.save(), e.globalAlpha *= s / 100, e.drawImage(m.canvas, u - a / 2 - a * p / c, d - o / 2 - o * p / l, a * t / c, o * i / l), e.restore();
		} finally {
			xv(m);
		}
	}
	if (s.shadow && u(s.shadowBlur, s.shadowColor, s.shadow, s.shadowX, s.shadowY), s.glow && u(s.glow, s.glowColor, 100), s.stroke && u(s.stroke, s.strokeColor, 100, 0, 0, !0), s.reflection) {
		let t = bv(c, l);
		try {
			t.drawImage(n.canvas, 0, 0), t.globalCompositeOperation = "destination-in";
			let r = t.createLinearGradient(0, 0, 0, l);
			r.addColorStop(0, "transparent"), r.addColorStop(1, "#000"), t.fillStyle = r, t.fillRect(0, 0, c, l), e.save(), e.globalAlpha *= s.reflection / 100, e.translate(0, o), e.scale(1, -1), e.drawImage(t.canvas, -a / 2, -o / 2, a, o), e.restore();
		} finally {
			xv(t);
		}
	}
	if (s.echo) for (let t = 3; t > 0; t--) e.save(), e.globalAlpha *= s.echo / 100 / (t + 1), e.drawImage(n.canvas, -a / 2 - t * a * .13, -o / 2, a, o), e.restore();
	e.drawImage(n.canvas, -a / 2, -o / 2, a, o);
}
function Ny(e, t, n, r, i) {
	let a = n.content;
	(a.x || a.y || a.zoom !== 100 || a.angle || a.fit === "切り抜き") && (e.beginPath(), e.rect(-t.w / 2, -t.h / 2, t.w, t.h), e.clip()), Ay(e, t, r, n, i);
}
function Py(e, t, n, r, i, a) {
	let o = e.getTransform(), s = (Math.abs(o.a) * t.w + Math.abs(o.c) * t.h) / 2, c = (Math.abs(o.b) * t.w + Math.abs(o.d) * t.h) / 2, l = Math.max(0, Math.floor(o.e - s) - 1), u = Math.max(0, Math.floor(o.f - c) - 1), d = Math.min(e.canvas.width, Math.ceil(o.e + s) + 1) - l, f = Math.min(e.canvas.height, Math.ceil(o.f + c) + 1) - u;
	if (d <= 0 || f <= 0) return;
	let p = bv(d, f);
	try {
		p.setTransform(o.a, o.b, o.c, o.d, o.e - l, o.f - u), Ny(p, t, n, r, a), Iv(p, n, i, 1), e.save();
		try {
			e.resetTransform(), e.drawImage(p.canvas, l, u);
		} finally {
			e.restore();
		}
	} finally {
		xv(p);
	}
}
function Fy(e, t, n, r, i) {
	let a = t.photo ?? ky, o = a.fx;
	if (!a.double.asset && !a.cut.key && !a.cut.strokes.length && !a.cut.polygon.length && a.fade.direction === "なし" && JSON.stringify(a.mask) === JSON.stringify(ky.mask) && !(o.blur || o.partial || o.sharpen || o.soft || o.vignette || o.grain || o.shadow || o.stroke || o.glow || o.reflection || o.echo || o.shift || o.glitch || o.silhouette || o.mosaic || o.scratch || o.local)) {
		o.brightness || o.contrast || o.saturation || o.hue || o.temperature || o.tint || o.mono || o.sepia || o.duo || o.invert ? Py(e, t, a, n, r, i) : Ny(e, t, a, n, i);
		return;
	}
	let [s, c] = Sv(e), l = Math.min(1, (i === "draft" ? 800 : i === "proof" ? 4096 : 1e400) / Math.max(s * t.w, c * t.h)), u = Math.max(1, Math.round(t.w * s * l)), d = Math.max(1, Math.round(t.h * c * l)), f = Math.min(u / t.w, d / t.h), p = bv(u, d, !0);
	try {
		p.translate(u / 2, d / 2), p.scale(u / t.w, d / t.h), Ay(p, t, n, a, i), a.double.asset && Ay(p, t, n, a, i, !0), Iv(p, a, r, f), jy(p, t, n, a, f), My(e, t, p, a, f);
	} finally {
		xv(p);
	}
}
// src/editor/render.ts
function Iy(e, t, n) {
	if (!(Number.isInteger(t) && Number.isInteger(n) && Math.min(t, n) > 0 && Math.max(t, n) <= 16384 && t * n <= 16777216)) throw Error("出力上限は1辺16,384px、合計16,777,216画素です");
	e.width !== t && (e.width = t), e.height !== n && (e.height = n);
	let r = e.getContext("2d");
	if (!r) throw Error("描画メモリ不足です。サイズを小さくしてください");
	return r;
}
function Ly(e, t, n) {
	let r = e.getTransform(), i = r.inverse(), a = [-t / 2, t / 2].flatMap((e) => [-n / 2, n / 2].map((t) => r.transformPoint({
		x: e,
		y: t
	}))), o = a.map((e) => e.x), s = a.map((e) => e.y), c = Math.max(0, Math.floor(Math.min(...o))), l = Math.min(e.canvas.width, Math.ceil(Math.max(...o))), u = Math.min(e.canvas.height, Math.ceil(Math.max(...s)));
	if (!(l <= c)) for (let r = Math.max(0, Math.floor(Math.min(...s))); r < u; r += 64) {
		let a = e.getImageData(c, r, l - c, Math.min(64, u - r)), o = a.data;
		for (let s = 0; s < a.height; s++) for (let l = 0; l < a.width; l++) {
			let u = c + l + .5, d = r + s + .5, f = (s * a.width + l) * 4;
			if (!o[f + 3] || Math.abs(i.a * u + i.c * d + i.e) > t / 2 || Math.abs(i.b * u + i.d * d + i.f) > n / 2) continue;
			let p = .2126 * o[f] + .7152 * o[f + 1] + .0722 * o[f + 2];
			for (let t = f; t < f + 3; t++) o[t] += (p - o[t]) * e.globalAlpha;
		}
		e.putImageData(a, c, r);
	}
}
function Ry(e, t, n, r, i, a, o, s) {
	if (t.visible && t.opacity) {
		t.decor && (t = b1({
			...t,
			...s.get(t.id)
		})), e.save();
		try {
			e.translate(t.x, t.y), e.rotate(t.angle * Math.PI / 180), e.globalAlpha *= t.opacity, t.blend !== "source-over" && (e.globalCompositeOperation = t.blend), e.fillStyle = t.binding === "linked" ? r.theme.ink : t.fill;
			let { w: c, h: l } = t;
			if (t.decor) {
				Jv(e, t, r, n);
				return;
			}
			switch (t.type) {
				case "group":
					if (e.scale(c / t.initial.w, l / t.initial.h), t.isolate) {
						let c = bv(e.canvas.width, e.canvas.height);
						try {
							c.setTransform(e.getTransform());
							for (let e of t.children) Ry(c, e, n, r, i, a, o, s);
							e.resetTransform(), e.drawImage(c.canvas, 0, 0);
						} finally {
							xv(c);
						}
					} else for (let c of t.children) Ry(e, c, n, r, i, a, o, s);
					break;
				case "effect":
					Dy(e, t, n, i, o, a);
					break;
				case "image":
					Fy(e, t, n, i, a);
					break;
				case "filter":
					Ly(e, c, l);
					break;
				case "background":
				case "shape":
					if (t.gradient) {
						let n = e.createLinearGradient(0, -l / 2, 0, l / 2);
						n.addColorStop(0, "transparent"), n.addColorStop(1, t.type === "background" && t.binding === "linked" ? r.theme.ink : t.fill), e.fillStyle = n;
					}
					e.beginPath(), t.shape === "ellipse" ? e.ellipse(0, 0, c / 2, l / 2, 0, 0, 2 * Math.PI) : t.shape === "triangle" ? (e.moveTo(0, -l / 2), e.lineTo(-c / 2, l / 2), e.lineTo(c / 2, l / 2), e.closePath()) : e.rect(-c / 2, -l / 2, c, l), e.fill();
					break;
				case "text": {
					e.canvas.lang !== "ja" && (e.canvas.lang = "ja");
					let n = t.textScale ?? 1;
					if (e.scale(n, n), t.rich) {
						Uv(e, t);
						break;
					}
					let r = t.text.split("\n"), i = Math.min(t.fontSize, l / n / ((r.length - 1) * 1.28 + 1));
					e.font = t.font === "serif" ? "500 " + i + "px \"Hiragino Mincho ProN\",\"Yu Mincho\",\"Noto Serif CJK JP\",serif" : "500 " + i + "px \"Hiragino Sans\",\"Noto Sans CJK JP\",sans-serif", e.textBaseline = "middle", e.textAlign = "center";
					for (let [t, a] of r.entries()) e.fillText(a, 0, (t - (r.length - 1) / 2) * i * 1.28, c / n);
					break;
				}
			}
		} finally {
			e.restore();
		}
	}
}
function zy(e, t, n, r, i, a, o = !1, s = "伸縮", c = "proof", l) {
	e.lang !== "ja" && (e.lang = "ja"), o ||= !!n.transparent;
	let u = Iy(e, i, a);
	u.save();
	try {
		u.resetTransform(), u.clearRect(0, 0, i, a), o || (u.fillStyle = n.linked ? t.theme.background : n.background, u.fillRect(0, 0, i, a));
		let e = z0(n), { sx: d, sy: f, dx: p, dy: m } = $1(i, a, n.width, e.height, s);
		l ? (u.translate(-l.left, -l.top), u.scale(l.scale, l.scale)) : (u.translate(p, m), u.scale(d, f)), u.beginPath(), u.rect(0, 0, n.width, e.height), u.clip(), l0(u, t, n, !1);
		let h = w1(n);
		for (let { l: i, dy: a } of e.entries) {
			u.save();
			try {
				u.translate(0, a), Ry(u, V0(n, i, e), r, t, n.linked ? t.theme.background : n.background, c, o, h);
			} finally {
				u.restore();
			}
		}
		l0(u, t, n, !0);
	} finally {
		u.restore();
	}
}
var By = (e) => new Promise((t, n) => e.toBlob((e) => e ? t(e) : n(Error("PNGを生成できません。サイズを下げてください")), "image/png"));
async function Vy(e, t, n, r, i, a, o = "比率を維持", s) {
	a ||= !!t.transparent;
	let c = B0(j0(t)).filter((e) => e.visible && e.rich), l = await l1(c, !0);
	if (l.some((e) => e.includes("読み込み失敗"))) throw Error("書体の読み込みに失敗しました。再取得するか別の書体を選択してください。");
	for (let e of c) !e.decor && y1(e).over && l.push(e.name + " が文字枠を超えています");
	let u = z0(t);
	for (let { l: e, dy: n } of u.entries) if (e.rich && e.visible) {
		let r = I0([b1(e)]);
		(r.left < -.01 || r.right > t.width + .01 || r.top + n < -.01 || r.bottom + n > u.height + .01) && l.push(e.name + " の文字枠がページ外です。ページの外は出力されません"), e.rich.path !== "標準" && !y1(e).path && l.push("特殊配置は横書き1行・ルビなしで有効です。標準配置を使用します");
	}
	if (l.length && !s?.(l)) throw Error("書き出しを中止しました。" + l.slice(0, 5).join(" / "));
	let d = document.createElement("canvas");
	try {
		let s = $1(r, i, t.width, z0(t).height, o);
		r = s.width, i = s.height, zy(d, e, t, n, r, i, a, o, "output");
		let c = await By(d), l = new DataView(await c.slice(0, 24).arrayBuffer());
		if (l.getUint32(16) !== r || l.getUint32(20) !== i || c.type !== "image/png") throw Error("出力寸法が一致しません");
		let u = (e.name + "-" + t.name).replace(/[/\\:*?"<>|\u0000-\u001f]/g, "_").slice(0, 60);
		return new File([c], u + (a ? "-alpha" : "") + ".png", { type: "image/png" });
	} finally {
		d.width = d.height = 0;
	}
}
// quality/lab.ts
var $ = (e) => document.getElementById(e), Hy = (e) => $(e), Uy = $("output"), Wy = $("download"), Gy = [
	"原本",
	"無加工 PNG",
	"明るさ ＋17",
	"標準補間",
	"バイキュービック",
	"Lanczos3",
	"編集（軽量）",
	"完成プレビュー"
].map((e) => {
	let t = document.createElement("figure"), n = document.createElement("figcaption"), r = document.createElement("canvas");
	return n.textContent = e, t.append(r, n), $("tiles").append(t), r;
}), Ky, qy, Jy = "", Yy = 1, Xy = 1, Zy = .5, Qy = .5, $y = !1, e2 = 0, t2 = [], n2 = [], r2 = "";
function i2(e, t) {
	for (let n of $(e).querySelectorAll("button")) n.setAttribute("aria-pressed", String(Number(n.dataset.value) === t));
}
function a2(e) {
	$y = e;
	for (let t of document.querySelectorAll("input,button,select")) t.disabled = e;
}
var o2 = async (e) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", await e.arrayBuffer()))).map((e) => e.toString(16).padStart(2, "0")).join("");
async function s2(e, t) {
	let n = new Image(), r = URL.createObjectURL(e);
	try {
		return n.src = r, await n.decode(), t(n);
	} finally {
		n.removeAttribute("src"), URL.revokeObjectURL(r);
	}
}
function c2(e, t) {
	let n = e.naturalWidth, r = e.naturalHeight;
	if (n !== t.naturalWidth || r !== t.naturalHeight) return "寸法相違。画素比較対象外";
	let i = bv(n, Math.min(r, 96), !0), a = 0, o = 0, s = 0, c = 0, l = 0;
	try {
		for (let u = 0; u < r; u += 96) {
			let [d, f] = [e, t].map((e) => (i.clearRect(0, 0, n, 96), i.drawImage(e, 0, -u), i.getImageData(0, 0, n, Math.min(96, r - u)).data));
			for (let e = 0; e < d.length; e++) {
				let t = Math.abs(d[e] - f[e]);
				a += Number(t !== 0), o += t, s = Math.max(t, s), e % 4 == 3 ? c = Math.max(c, t) : l = Math.max(l, Math.abs(d[e] * d[e | 3] - f[e] * f[e | 3]) / 255);
			}
		}
		return (a ? "RGBA相違 " + a + "成分" : "全画素一致") + "　最大差 " + s + "　平均差 " + (o / (4 * n * r)).toFixed(5) + "　α最大差 " + c + "　乗算済みRGB最大差 " + l.toFixed(3);
	} finally {
		xv(i);
	}
}
function l2(e, t) {
	let n = Gy[e], r = Math.min(3, devicePixelRatio || 1);
	n.width = Math.round(n.clientWidth * r), n.height = Math.round(n.clientHeight * r);
	let i = n.getContext("2d"), a = Ky.asset.width * r * Xy, o = Ky.asset.height * r * Xy;
	i.imageSmoothingEnabled = !1;
	let s = a / t.naturalWidth, c = o / t.naturalHeight, l = Math.round(n.width / 2 - Zy * a), u = Math.round(n.height / 2 - Qy * o), d = Math.max(0, Math.floor(-l / s)), f = Math.max(0, Math.floor(-u / c)), p = Math.min(t.naturalWidth, Math.ceil((n.width - l) / s)) - d, m = Math.min(t.naturalHeight, Math.ceil((n.height - u) / c)) - f;
	p > 0 && m > 0 && i.drawImage(t, d, f, p, m, l + d * s, u + f * c, p * s, m * c);
}
var u2 = !1, d2 = !1;
async function f2() {
	if (d2 = !0, !u2 && !$y && qy && Ky) {
		u2 = !0;
		try {
			for (; d2 && !$y && Ky && qy;) {
				d2 = !1;
				let e = e2;
				for (let t = 0; t < Gy.length && !d2 && !$y; t++) t === 0 ? l2(t, Ky.image) : t === 1 + $("tone").selectedIndex ? l2(t, Uy) : await s2(t2[t], (n) => {
					e === e2 && l2(t, n);
				});
			}
		} catch {
			$("notice").textContent = "部分表示のメモリが不足しました。縮小をお試しください。";
		} finally {
			u2 = !1;
		}
	}
}
var p2;
Gy.forEach((e) => {
	e.onpointerdown = (t) => {
		$y || (e.setPointerCapture(t.pointerId), p2 = [
			Zy,
			Qy,
			t.clientX,
			t.clientY
		]);
	}, e.onpointermove = (e) => {
		Ky && p2 && !$y && (Zy = Math.max(0, Math.min(1, p2[0] + (p2[2] - e.clientX) / (Xy * Ky.asset.width))), Qy = Math.max(0, Math.min(1, p2[1] + (p2[3] - e.clientY) / (Xy * Ky.asset.height))), f2());
	}, e.onlostpointercapture = e.onpointercancel = e.onpointerup = () => p2 = void 0;
});
function m2() {
	e2++, qy = void 0, t2 = [], n2 = [], r2 = "", $("work").hidden = !0, $("summary").hidden = !0, $("results").textContent = $("notice").textContent = "", Uy.removeAttribute("src"), Wy.removeAttribute("href"), Jy && URL.revokeObjectURL(Jy), Jy = "";
}
async function h2(e, t = !1) {
	if (!$y) {
		a2(!0), m2(), $("status").textContent = "準備中…";
		try {
			if (e && (Ky = void 0, Zy = Qy = .5, Xy = 1, Yy = 1, $("meta").textContent = "", Ky = await W0(e, e.name), t && (Zy = 321 / 1440, Qy = 372 / 1080)), !Ky) throw Error("画像を選んでください");
			let n = Ky.asset, r = n.width, i = n.height;
			e && r * i > 16777216 && (Yy = .425);
			let a = Math.max(1, Math.round(r * Yy)), o = Math.max(1, Math.round(i * Yy));
			if (i2("size", Yy), i2("zoom", Xy), $("meta").textContent = "原本 " + Ky.raw.join(" × ") + " px ｜ 復号・配置 " + r + " × " + i + " px\n出力 " + a + " × " + o + " px", Math.max(a, o) > 16384 || a * o > 16777216) throw Error("出力上限を超えます。縮小か、小さめの画像を選んでください。");
			let s = k0(), c = s.pages[0], l = A0("image", "試験", {
				w: r,
				h: i,
				x: r / 2,
				y: i / 2
			}, n.id);
			Object.assign(c, {
				width: r,
				height: i,
				layers: [l],
				order: [l.id]
			}), s.assets = [n], l.photo = Z1();
			let u = /* @__PURE__ */ new Map([[n.id, Ky]]), d = () => Vy(s, c, u, a, o, !0, "伸縮"), f = await d();
			t2[1] = f, l.photo.fx.brightness = 17, t2[2] = await d();
			for (let e of [
				3,
				4,
				5
			]) {
				if ($("status").textContent = Gy[e].nextElementSibling.textContent + " を比較中…", await new Promise((e) => setTimeout(e, 20)), Yy === 1) {
					t2[e] = f;
					continue;
				}
				let t = e === 3 ? bv(a, o) : yv(Ky, a, o, e === 4 ? "cubic" : "lanczos");
				try {
					e === 3 && t.drawImage(Ky.image, 0, 0, a, o), t2[e] = await By(t.canvas);
				} finally {
					xv(t);
				}
			}
			let p = $("tone").selectedIndex;
			l.photo.fx.brightness = p ? 17 : 0;
			for (let e of [6, 7]) {
				let t = document.createElement("canvas");
				try {
					zy(t, s, c, u, a, o, !0, "伸縮", e === 6 ? "draft" : "proof"), t2[e] = await By(t);
				} finally {
					t.width = t.height = 0;
				}
			}
			qy = new File([t2[1 + p]], (p ? "bright17-" : "studio-") + a + "x" + o + ".png", { type: "image/png" }), Jy = URL.createObjectURL(qy), Wy.href = Jy, Wy.download = qy.name, Uy.src = Jy, await Uy.decode(), r2 = await o2(qy), $("original").textContent = qy.name + "　" + qy.size.toLocaleString() + " B\n" + (Yy === 1 && !p ? "原本と出力　" + c2(Ky.image, Uy) : "寸法または明るさを変更しました。"), Gy[1].nextElementSibling.textContent = Yy < 1 ? "無加工・面積平均" : Yy > 1 ? "無加工・工房の拡大" : "無加工 PNG", $("work").hidden = !1, $("status").textContent = "比較の準備ができました。";
		} catch (e) {
			m2(), $("status").textContent = String(e);
		} finally {
			a2(!1), f2();
		}
	}
}
$("tone").onchange = () => {
	Ky && h2();
}, Hy("source").onchange = () => {
	let e = Hy("source").files?.[0];
	Hy("source").value = "", e && h2(e);
}, $("sample").onclick = async () => {
	if (!$y) {
		a2(!0), $("status").textContent = "試験画像を取得中…";
		try {
			let e = await fetch("detail.png");
			if (!e.ok) throw Error();
			let t = await e.blob();
			a2(!1), await h2(new File([t], "detail.png", { type: "image/png" }), !0);
		} catch {
			a2(!1), $("status").textContent = "試験画像を取得できません。";
		}
	}
};
for (let e of $("size").querySelectorAll("button")) e.onclick = () => {
	Yy = Number(e.dataset.value), h2();
};
for (let e of $("zoom").querySelectorAll("button")) e.onclick = () => {
	Xy = Number(e.dataset.value), i2("zoom", Xy), f2();
};
$("share").onclick = async () => {
	if (qy) try {
		if (!navigator.canShare?.({ files: [qy] })) throw Error();
		await navigator.share({ files: [qy] });
	} catch {
		$("notice").textContent = "共有を中止したか、非対応の環境です。ダウンロードまたは長押しも使えます。";
	}
}, Hy("saved").onchange = async () => {
	let e = Hy("saved").files?.[0];
	if (Hy("saved").value = "", e && qy) {
		a2(!0);
		try {
			if (e.size > 4e7) throw Error("40 MB以内で比較してください");
			let t = await o2(e), n = t === r2, r = await s2(e, (e) => e.naturalWidth + " × " + e.naturalHeight + " px　" + c2(Uy, e));
			n2.push($("route").value + "（自己申告） " + e.type + "　SHA-256 " + (n ? "一致" : "相違") + "　" + r + " / " + t), $("results").textContent = n2.join("\n"), $("notice").textContent = "";
		} catch (e) {
			$("notice").textContent = String(e);
		} finally {
			a2(!1), $("summary").hidden = !0;
		}
	}
}, $("copy").onclick = async () => {
	let e = [
		"作品紹介画像工房　画質試験",
		$("meta").textContent,
		$("original").textContent,
		"出力 SHA-256 " + r2,
		"保存後の再読込（未記載の経路は未確認）",
		...n2
	].join("\n");
	try {
		await navigator.clipboard.writeText(e), $("notice").textContent = "コピーしました";
	} catch {
		let t = $("summary");
		t.hidden = !1, t.value = e, t.select(), $("notice").textContent = "選択した文章をコピーしてください。";
	}
}, window.onresize = () => void f2(), window.onpagehide = (e) => {
	e.persisted || m2();
};
