Object.freeze({ status: "aborted" });
/* @__NO_SIDE_EFFECTS__ */
function e(e, t, n) {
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
var t = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, n = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
}, r = {};
function i(e) {
	return e && Object.assign(r, e), r;
}
// node_modules/zod/v4/core/util.js
function a(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function o(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
function s(e) {
	return { get value() {
		{
			let t = e();
			return Object.defineProperty(this, "value", { value: t }), t;
		}
	} };
}
function c(e) {
	return e == null;
}
function l(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function u(e, t) {
	let n = (e.toString().split(".")[1] || "").length, r = t.toString(), i = (r.split(".")[1] || "").length;
	if (i === 0 && /\d?e-\d?/.test(r)) {
		let e = r.match(/\d?e-(\d?)/);
		e?.[1] && (i = Number.parseInt(e[1]));
	}
	let a = n > i ? n : i;
	return Number.parseInt(e.toFixed(a).replace(".", "")) % Number.parseInt(t.toFixed(a).replace(".", "")) / 10 ** a;
}
var d = Symbol("evaluating");
function f(e, t, n) {
	let r;
	Object.defineProperty(e, t, {
		get() {
			if (r !== d) return r === void 0 && (r = d, r = n()), r;
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function p(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function m(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function h(e) {
	return JSON.stringify(e);
}
var g = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function ee(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var te = s(() => {
	if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function _(e) {
	if (ee(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0) return !0;
	let n = t.prototype;
	return ee(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function ne(e) {
	return _(e) ? { ...e } : Array.isArray(e) ? [...e] : e;
}
var re = /* @__PURE__ */ new Set([
	"string",
	"number",
	"symbol"
]);
function v(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function y(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function b(e) {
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
function ie(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
var ae = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-0x80000000, 0x7fffffff],
	uint32: [0, 0xffffffff],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function oe(e, t) {
	let n = e._zod.def;
	return y(e, m(e._zod.def, {
		get shape() {
			let e = {};
			for (let r in t) {
				if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
				t[r] && (e[r] = n.shape[r]);
			}
			return p(this, "shape", e), e;
		},
		checks: []
	}));
}
function se(e, t) {
	let n = e._zod.def;
	return y(e, m(e._zod.def, {
		get shape() {
			let r = { ...e._zod.def.shape };
			for (let e in t) {
				if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
				t[e] && delete r[e];
			}
			return p(this, "shape", r), r;
		},
		checks: []
	}));
}
function ce(e, t) {
	if (!_(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) throw Error("Object schemas containing refinements cannot be extended. Use `.safeExtend()` instead.");
	return y(e, m(e._zod.def, {
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t
			};
			return p(this, "shape", n), n;
		},
		checks: []
	}));
}
function le(e, t) {
	if (!_(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return y(e, {
		...e._zod.def,
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t
			};
			return p(this, "shape", n), n;
		},
		checks: e._zod.def.checks
	});
}
function ue(e, t) {
	return y(e, m(e._zod.def, {
		get shape() {
			let n = {
				...e._zod.def.shape,
				...t._zod.def.shape
			};
			return p(this, "shape", n), n;
		},
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: []
	}));
}
function de(e, t, n) {
	return y(t, m(t._zod.def, {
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
			return p(this, "shape", i), i;
		},
		checks: []
	}));
}
function fe(e, t, n) {
	return y(t, m(t._zod.def, {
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
			return p(this, "shape", i), i;
		},
		checks: []
	}));
}
function x(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function pe(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function me(e) {
	return typeof e == "string" ? e : e?.message;
}
function S(e, t, n) {
	let r = {
		...e,
		path: e.path ?? []
	};
	return e.message || (r.message = me(e.inst?._zod.def?.error?.(e)) ?? me(t?.error?.(e)) ?? me(n.customError?.(e)) ?? me(n.localeError?.(e)) ?? "Invalid input"), delete r.inst, delete r.continue, t?.reportInput || delete r.input, r;
}
function he(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function ge(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
// node_modules/zod/v4/core/errors.js
var _e = (e, t) => {
	e.name = "$ZodError", Object.defineProperty(e, "_zod", {
		value: e._zod,
		enumerable: !1
	}), Object.defineProperty(e, "issues", {
		value: t,
		enumerable: !1
	}), e.message = JSON.stringify(t, o, 2), Object.defineProperty(e, "toString", {
		value: () => e.message,
		enumerable: !1
	});
}, ve = /* @__PURE__ */ e("$ZodError", _e), ye = /* @__PURE__ */ e("$ZodError", _e, { Parent: Error });
function be(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function xe(e, t = (e) => e.message) {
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
var Se = (e) => (n, r, a, o) => {
	let s = a ? Object.assign(a, { async: !1 }) : { async: !1 }, c = n._zod.run({
		value: r,
		issues: []
	}, s);
	if (c instanceof Promise) throw new t();
	if (c.issues.length) {
		let t = new ((o?.Err) ?? e)(c.issues.map((e) => S(e, s, i())));
		throw g(t, o?.callee), t;
	}
	return c.value;
}, Ce = (e) => async (t, n, r, a) => {
	let o = r ? Object.assign(r, { async: !0 }) : { async: !0 }, s = t._zod.run({
		value: n,
		issues: []
	}, o);
	if (s instanceof Promise && (s = await s), s.issues.length) {
		let t = new ((a?.Err) ?? e)(s.issues.map((e) => S(e, o, i())));
		throw g(t, a?.callee), t;
	}
	return s.value;
}, we = (e) => (n, r, a) => {
	let o = a ? {
		...a,
		async: !1
	} : { async: !1 }, s = n._zod.run({
		value: r,
		issues: []
	}, o);
	if (s instanceof Promise) throw new t();
	return s.issues.length ? {
		success: !1,
		error: new (e ?? ve)(s.issues.map((e) => S(e, o, i())))
	} : {
		success: !0,
		data: s.value
	};
}, Te = /* @__PURE__*/ we(ye), Ee = (e) => async (t, n, r) => {
	let a = r ? Object.assign(r, { async: !0 }) : { async: !0 }, o = t._zod.run({
		value: n,
		issues: []
	}, a);
	return o instanceof Promise && (o = await o), o.issues.length ? {
		success: !1,
		error: new e(o.issues.map((e) => S(e, a, i())))
	} : {
		success: !0,
		data: o.value
	};
}, De = /* @__PURE__*/ Ee(ye), Oe = (e) => (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return Se(e)(t, n, i);
}, ke = (e) => (t, n, r) => Se(e)(t, n, r), Ae = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return Ce(e)(t, n, i);
}, je = (e) => async (t, n, r) => Ce(e)(t, n, r), Me = (e) => (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return we(e)(t, n, i);
}, Ne = (e) => (t, n, r) => we(e)(t, n, r), Pe = (e) => async (t, n, r) => {
	let i = r ? Object.assign(r, { direction: "backward" }) : { direction: "backward" };
	return Ee(e)(t, n, i);
}, Fe = (e) => async (t, n, r) => Ee(e)(t, n, r), Ie = /^[cC][^\s-]{8,}$/, Le = /^[0-9a-z]+$/, Re = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, ze = /^[0-9a-vA-V]{20}$/, Be = /^[A-Za-z0-9]{27}$/, Ve = /^[a-zA-Z0-9_-]{21}$/, He = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, Ue = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, We = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, Ge = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, Ke = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function qe() {
	return new RegExp(Ke, "u");
}
var Je = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ye = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, Xe = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, Ze = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Qe = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, $e = /^[A-Za-z0-9_-]*$/, et = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, tt = /^\+(?:[0-9]){6,14}[0-9]$/, nt = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", rt = /*@__PURE__*/ RegExp(`^${nt}$`);
function it(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function at(e) {
	return RegExp(`^${it(e)}$`);
}
function ot(e) {
	let t = it({ precision: e.precision }), n = ["Z"];
	e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let r = `${t}(?:${n.join("|")})`;
	return RegExp(`^${nt}T(?:${r})$`);
}
var st = (e) => {
	let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
	return RegExp(`^${t}$`);
}, ct = /^-?\d+$/, lt = /^-?\d+(?:\.\d+)?/, ut = /^(?:true|false)$/i, dt = /^[^A-Z]*$/, ft = /^[^a-z]*$/, C = /*@__PURE__*/ e("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), pt = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, mt = /*@__PURE__*/ e("$ZodCheckLessThan", (e, t) => {
	C.init(e, t);
	let n = pt[typeof t.value];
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
}), ht = /*@__PURE__*/ e("$ZodCheckGreaterThan", (e, t) => {
	C.init(e, t);
	let n = pt[typeof t.value];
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
}), gt = /*@__PURE__*/ e("$ZodCheckMultipleOf", (e, t) => {
	C.init(e, t), e._zod.onattach.push((e) => {
		var n;
		(n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
	}), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : u(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), _t = /*@__PURE__*/ e("$ZodCheckNumberFormat", (e, t) => {
	C.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = ae[t.format];
	e._zod.onattach.push((e) => {
		let r = e._zod.bag;
		r.format = t.format, r.minimum = i, r.maximum = a, n && (r.pattern = ct);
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
}), vt = /*@__PURE__*/ e("$ZodCheckMaxLength", (e, t) => {
	var n;
	C.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !c(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.maximum ?? 1e400;
		t.maximum < n && (e._zod.bag.maximum = t.maximum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length <= t.maximum) return;
		let i = he(r);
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
}), yt = /*@__PURE__*/ e("$ZodCheckMinLength", (e, t) => {
	var n;
	C.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !c(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag.minimum ?? -1e400;
		t.minimum > n && (e._zod.bag.minimum = t.minimum);
	}), e._zod.check = (n) => {
		let r = n.value;
		if (r.length >= t.minimum) return;
		let i = he(r);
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
}), bt = /*@__PURE__*/ e("$ZodCheckLengthEquals", (e, t) => {
	var n;
	C.init(e, t), (n = e._zod.def).when ?? (n.when = (e) => {
		let t = e.value;
		return !c(t) && t.length !== void 0;
	}), e._zod.onattach.push((e) => {
		let n = e._zod.bag;
		n.minimum = t.length, n.maximum = t.length, n.length = t.length;
	}), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if (i === t.length) return;
		let a = he(r), o = i > t.length;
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
}), xt = /*@__PURE__*/ e("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	C.init(e, t), e._zod.onattach.push((e) => {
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
}), St = /*@__PURE__*/ e("$ZodCheckRegex", (e, t) => {
	xt.init(e, t), e._zod.check = (n) => {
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
}), Ct = /*@__PURE__*/ e("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= dt, xt.init(e, t);
}), wt = /*@__PURE__*/ e("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= ft, xt.init(e, t);
}), Tt = /*@__PURE__*/ e("$ZodCheckIncludes", (e, t) => {
	C.init(e, t);
	let n = v(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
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
}), Et = /*@__PURE__*/ e("$ZodCheckStartsWith", (e, t) => {
	C.init(e, t);
	let n = RegExp(`^${v(t.prefix)}.*`);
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
}), Dt = /*@__PURE__*/ e("$ZodCheckEndsWith", (e, t) => {
	C.init(e, t);
	let n = RegExp(`.*${v(t.suffix)}$`);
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
}), Ot = /*@__PURE__*/ e("$ZodCheckOverwrite", (e, t) => {
	C.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), kt = class {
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
}, At = {
	major: 4,
	minor: 1,
	patch: 12
}, w = /*@__PURE__*/ e("$ZodType", (e, n) => {
	var r;
	e ??= {}, e._zod.def = n, e._zod.bag = e._zod.bag || {}, e._zod.version = At;
	let i = [...e._zod.def.checks ?? []];
	e._zod.traits.has("$ZodCheck") && i.unshift(e);
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let n = (e, n, r) => {
			let i = x(e), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (!o._zod.def.when(e)) continue;
				} else if (i) continue;
				let n = e.issues.length, s = o._zod.check(e);
				if (s instanceof Promise && r?.async === !1) throw new t();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, e.issues.length !== n && (i ||= x(e, n));
				});
				else {
					if (e.issues.length === n) continue;
					i ||= x(e, n);
				}
			}
			return a ? a.then(() => e) : e;
		}, r = (r, a, o) => {
			if (x(r)) return r.aborted = !0, r;
			let s = n(a, i, o);
			if (s instanceof Promise) {
				if (o.async === !1) throw new t();
				return s.then((t) => e._zod.parse(t, o));
			}
			return e._zod.parse(s, o);
		};
		e._zod.run = (a, o) => {
			if (o.skipChecks) return e._zod.parse(a, o);
			if (o.direction === "backward") {
				let t = e._zod.parse({
					value: a.value,
					issues: []
				}, {
					...o,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => r(e, a, o)) : r(t, a, o);
			}
			let s = e._zod.parse(a, o);
			if (s instanceof Promise) {
				if (o.async === !1) throw new t();
				return s.then((e) => n(e, i, o));
			}
			return n(s, i, o);
		};
	}
	e["~standard"] = {
		validate: (t) => {
			try {
				let n = Te(e, t);
				return n.success ? { value: n.data } : { issues: n.error?.issues };
			} catch {
				return De(e, t).then((e) => e.success ? { value: e.data } : { issues: e.error?.issues });
			}
		},
		vendor: "zod",
		version: 1
	};
}), jt = /*@__PURE__*/ e("$ZodString", (e, t) => {
	w.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? st(e._zod.bag), e._zod.parse = (n, r) => {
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
}), T = /*@__PURE__*/ e("$ZodStringFormat", (e, t) => {
	xt.init(e, t), jt.init(e, t);
}), Mt = /*@__PURE__*/ e("$ZodGUID", (e, t) => {
	t.pattern ??= Ue, T.init(e, t);
}), Nt = /*@__PURE__*/ e("$ZodUUID", (e, t) => {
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
		t.pattern ??= We(e);
	} else t.pattern ??= We();
	T.init(e, t);
}), Pt = /*@__PURE__*/ e("$ZodEmail", (e, t) => {
	t.pattern ??= Ge, T.init(e, t);
}), Ft = /*@__PURE__*/ e("$ZodURL", (e, t) => {
	T.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = new URL(r);
			t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: et.source,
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
}), It = /*@__PURE__*/ e("$ZodEmoji", (e, t) => {
	t.pattern ??= qe(), T.init(e, t);
}), Lt = /*@__PURE__*/ e("$ZodNanoID", (e, t) => {
	t.pattern ??= Ve, T.init(e, t);
}), Rt = /*@__PURE__*/ e("$ZodCUID", (e, t) => {
	t.pattern ??= Ie, T.init(e, t);
}), zt = /*@__PURE__*/ e("$ZodCUID2", (e, t) => {
	t.pattern ??= Le, T.init(e, t);
}), Bt = /*@__PURE__*/ e("$ZodULID", (e, t) => {
	t.pattern ??= Re, T.init(e, t);
}), Vt = /*@__PURE__*/ e("$ZodXID", (e, t) => {
	t.pattern ??= ze, T.init(e, t);
}), Ht = /*@__PURE__*/ e("$ZodKSUID", (e, t) => {
	t.pattern ??= Be, T.init(e, t);
}), Ut = /*@__PURE__*/ e("$ZodISODateTime", (e, t) => {
	t.pattern ??= ot(t), T.init(e, t);
}), Wt = /*@__PURE__*/ e("$ZodISODate", (e, t) => {
	t.pattern ??= rt, T.init(e, t);
}), Gt = /*@__PURE__*/ e("$ZodISOTime", (e, t) => {
	t.pattern ??= at(t), T.init(e, t);
}), Kt = /*@__PURE__*/ e("$ZodISODuration", (e, t) => {
	t.pattern ??= He, T.init(e, t);
}), qt = /*@__PURE__*/ e("$ZodIPv4", (e, t) => {
	t.pattern ??= Je, T.init(e, t), e._zod.onattach.push((e) => {
		let t = e._zod.bag;
		t.format = "ipv4";
	});
}), Jt = /*@__PURE__*/ e("$ZodIPv6", (e, t) => {
	t.pattern ??= Ye, T.init(e, t), e._zod.onattach.push((e) => {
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
}), Yt = /*@__PURE__*/ e("$ZodCIDRv4", (e, t) => {
	t.pattern ??= Xe, T.init(e, t);
}), Xt = /*@__PURE__*/ e("$ZodCIDRv6", (e, t) => {
	t.pattern ??= Ze, T.init(e, t), e._zod.check = (n) => {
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
function Zt(e) {
	if (e === "") return !0;
	if (e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var Qt = /*@__PURE__*/ e("$ZodBase64", (e, t) => {
	t.pattern ??= Qe, T.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64";
	}), e._zod.check = (n) => {
		Zt(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function $t(e) {
	if (!$e.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return Zt(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var en = /*@__PURE__*/ e("$ZodBase64URL", (e, t) => {
	t.pattern ??= $e, T.init(e, t), e._zod.onattach.push((e) => {
		e._zod.bag.contentEncoding = "base64url";
	}), e._zod.check = (n) => {
		$t(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), tn = /*@__PURE__*/ e("$ZodE164", (e, t) => {
	t.pattern ??= tt, T.init(e, t);
});
function nn(e, t = null) {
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
var rn = /*@__PURE__*/ e("$ZodJWT", (e, t) => {
	T.init(e, t), e._zod.check = (n) => {
		nn(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), an = /*@__PURE__*/ e("$ZodNumber", (e, t) => {
	w.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? lt, e._zod.parse = (n, r) => {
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
}), on = /*@__PURE__*/ e("$ZodNumber", (e, t) => {
	_t.init(e, t), an.init(e, t);
}), sn = /*@__PURE__*/ e("$ZodBoolean", (e, t) => {
	w.init(e, t), e._zod.pattern = ut, e._zod.parse = (n, r) => {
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
}), cn = /*@__PURE__*/ e("$ZodUnknown", (e, t) => {
	w.init(e, t), e._zod.parse = (e) => e;
}), ln = /*@__PURE__*/ e("$ZodNever", (e, t) => {
	w.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
});
function un(e, t, n) {
	e.issues.length && t.issues.push(...pe(n, e.issues)), t.value[n] = e.value;
}
var dn = /*@__PURE__*/ e("$ZodArray", (e, t) => {
	w.init(e, t), e._zod.parse = (n, r) => {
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
			s instanceof Promise ? a.push(s.then((t) => un(t, n, e))) : un(s, n, e);
		}
		return a.length ? Promise.all(a).then(() => n) : n;
	};
});
function fn(e, t, n, r) {
	e.issues.length && t.issues.push(...pe(n, e.issues)), e.value === void 0 ? n in r && (t.value[n] = void 0) : t.value[n] = e.value;
}
function pn(e) {
	let t = Object.keys(e.shape);
	for (let n of t) if (!e.shape?.[n]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${n}": expected a Zod schema`);
	let n = ie(e.shape);
	return {
		...e,
		keys: t,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(n)
	};
}
function mn(e, t, n, r, i, a) {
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
		a instanceof Promise ? e.push(a.then((e) => fn(e, n, i, t))) : fn(a, n, i, t);
	}
	return o.length && n.issues.push({
		code: "unrecognized_keys",
		keys: o,
		input: t,
		inst: a
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var hn = /*@__PURE__*/ e("$ZodObject", (e, t) => {
	if (w.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
		let e = t.shape;
		Object.defineProperty(t, "shape", { get: () => {
			let n = { ...e };
			return Object.defineProperty(t, "shape", { value: n }), n;
		} });
	}
	let n = s(() => pn(t));
	f(e._zod, "propValues", () => {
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
	let r = ee, i = t.catchall, a;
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
			n instanceof Promise ? c.push(n.then((n) => fn(n, t, e, s))) : fn(n, t, e, s);
		}
		return i ? mn(c, s, t, o, n.value, e) : c.length ? Promise.all(c).then(() => t) : t;
	};
}), gn = /*@__PURE__*/ e("$ZodObjectJIT", (e, t) => {
	hn.init(e, t);
	let n = e._zod.parse, i = s(() => pn(t)), a = (e) => {
		let t = new kt([
			"shape",
			"payload",
			"ctx"
		]), n = i.value, r = (e) => {
			let t = h(e);
			return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
		};
		t.write("const input = payload.value;");
		let a = Object.create(null), o = 0;
		for (let e of n.keys) a[e] = `key_${o++}`;
		t.write("const newResult = {};");
		for (let e of n.keys) {
			let n = a[e], i = h(e);
			t.write(`const ${n} = ${r(e)};`), t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${i}, ...iss.path] : [${i}]
          })));
        }
        
        
        if (${n}.value === undefined) {
          if (${i} in input) {
            newResult[${i}] = undefined;
          }
        } else {
          newResult[${i}] = ${n}.value;
        }
        
      `);
		}
		t.write("payload.value = newResult;"), t.write("return payload;");
		let s = t.compile();
		return (t, n) => s(e, t, n);
	}, o, c = ee, l = !r.jitless, u = l && te.value, d = t.catchall, f;
	e._zod.parse = (r, s) => {
		f ??= i.value;
		let p = r.value;
		return c(p) ? l && u && s?.async === !1 && s.jitless !== !0 ? (o ||= a(t.shape), r = o(r, s), d ? mn([], p, r, s, f, e) : r) : n(r, s) : (r.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), r);
	};
});
function _n(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let a = e.filter((e) => !x(e));
	return a.length === 1 ? (t.value = a[0].value, a[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => S(e, r, i())))
	}), t);
}
var vn = /*@__PURE__*/ e("$ZodUnion", (e, t) => {
	w.init(e, t), f(e._zod, "optin", () => t.options.some((e) => e._zod.optin === "optional") ? "optional" : void 0), f(e._zod, "optout", () => t.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), f(e._zod, "values", () => {
		if (t.options.every((e) => e._zod.values)) return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
	}), f(e._zod, "pattern", () => {
		if (t.options.every((e) => e._zod.pattern)) {
			let e = t.options.map((e) => e._zod.pattern);
			return RegExp(`^(${e.map((e) => l(e.source)).join("|")})$`);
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
		return o ? Promise.all(s).then((t) => _n(t, i, e, a)) : _n(s, i, e, a);
	};
}), yn = /*@__PURE__*/ e("$ZodIntersection", (e, t) => {
	w.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => xn(e, t, n)) : xn(e, i, a);
	};
});
function bn(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (_(e) && _(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		for (let n of r) {
			let r = bn(e[n], t[n]);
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
			let i = bn(e[r], t[r]);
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
function xn(e, t, n) {
	if (t.issues.length && e.issues.push(...t.issues), n.issues.length && e.issues.push(...n.issues), x(e)) return e;
	let r = bn(t.value, n.value);
	if (!r.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(r.mergeErrorPath)}`);
	return e.value = r.data, e;
}
var Sn = /*@__PURE__*/ e("$ZodTuple", (e, t) => {
	w.init(e, t);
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
			t instanceof Promise ? s.push(t.then((e) => Cn(e, i, c))) : Cn(t, i, c);
		}
		if (t.rest) {
			let e = o.slice(n.length);
			for (let n of e) {
				c++;
				let e = t.rest._zod.run({
					value: n,
					issues: []
				}, a);
				e instanceof Promise ? s.push(e.then((e) => Cn(e, i, c))) : Cn(e, i, c);
			}
		}
		return s.length ? Promise.all(s).then(() => i) : i;
	};
});
function Cn(e, t, n) {
	e.issues.length && t.issues.push(...pe(n, e.issues)), t.value[n] = e.value;
}
var wn = /*@__PURE__*/ e("$ZodEnum", (e, t) => {
	w.init(e, t);
	let n = a(t.entries), r = new Set(n);
	e._zod.values = r, e._zod.pattern = RegExp(`^(${n.filter((e) => re.has(typeof e)).map((e) => typeof e == "string" ? v(e) : e.toString()).join("|")})$`), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), Tn = /*@__PURE__*/ e("$ZodLiteral", (e, t) => {
	if (w.init(e, t), t.values.length === 0) throw Error("Cannot create literal schema with no valid values");
	e._zod.values = new Set(t.values), e._zod.pattern = RegExp(`^(${t.values.map((e) => typeof e == "string" ? v(e) : e ? v(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (n, r) => {
		let i = n.value;
		return e._zod.values.has(i) || n.issues.push({
			code: "invalid_value",
			values: t.values,
			input: i,
			inst: e
		}), n;
	};
}), En = /*@__PURE__*/ e("$ZodTransform", (e, r) => {
	w.init(e, r), e._zod.parse = (i, a) => {
		if (a.direction === "backward") throw new n(e.constructor.name);
		let o = r.transform(i.value, i);
		if (a.async) return (o instanceof Promise ? o : Promise.resolve(o)).then((e) => (i.value = e, i));
		if (o instanceof Promise) throw new t();
		return i.value = o, i;
	};
});
function Dn(e, t) {
	return e.issues.length && t === void 0 ? {
		issues: [],
		value: void 0
	} : e;
}
var On = /*@__PURE__*/ e("$ZodOptional", (e, t) => {
	w.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", f(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, void 0]) : void 0), f(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${l(e.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (t.innerType._zod.optin === "optional") {
			let r = t.innerType._zod.run(e, n);
			return r instanceof Promise ? r.then((t) => Dn(t, e.value)) : Dn(r, e.value);
		}
		return e.value === void 0 ? e : t.innerType._zod.run(e, n);
	};
}), kn = /*@__PURE__*/ e("$ZodNullable", (e, t) => {
	w.init(e, t), f(e._zod, "optin", () => t.innerType._zod.optin), f(e._zod, "optout", () => t.innerType._zod.optout), f(e._zod, "pattern", () => {
		let e = t.innerType._zod.pattern;
		return e ? RegExp(`^(${l(e.source)}|null)$`) : void 0;
	}), f(e._zod, "values", () => t.innerType._zod.values ? /* @__PURE__ */ new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), An = /*@__PURE__*/ e("$ZodDefault", (e, t) => {
	w.init(e, t), e._zod.optin = "optional", f(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => jn(e, t)) : jn(r, t);
	};
});
function jn(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Mn = /*@__PURE__*/ e("$ZodPrefault", (e, t) => {
	w.init(e, t), e._zod.optin = "optional", f(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), Nn = /*@__PURE__*/ e("$ZodNonOptional", (e, t) => {
	w.init(e, t), f(e._zod, "values", () => {
		let e = t.innerType._zod.values;
		return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => Pn(t, e)) : Pn(i, e);
	};
});
function Pn(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
var Fn = /*@__PURE__*/ e("$ZodCatch", (e, t) => {
	w.init(e, t), f(e._zod, "optin", () => t.innerType._zod.optin), f(e._zod, "optout", () => t.innerType._zod.optout), f(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((r) => (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => S(e, n, i())) },
			input: e.value
		}), e.issues = []), e)) : (e.value = r.value, r.issues.length && (e.value = t.catchValue({
			...e,
			error: { issues: r.issues.map((e) => S(e, n, i())) },
			input: e.value
		}), e.issues = []), e);
	};
}), In = /*@__PURE__*/ e("$ZodPipe", (e, t) => {
	w.init(e, t), f(e._zod, "values", () => t.in._zod.values), f(e._zod, "optin", () => t.in._zod.optin), f(e._zod, "optout", () => t.out._zod.optout), f(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => Ln(e, t.in, n)) : Ln(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => Ln(e, t.out, n)) : Ln(r, t.out, n);
	};
});
function Ln(e, t, n) {
	return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var Rn = /*@__PURE__*/ e("$ZodReadonly", (e, t) => {
	w.init(e, t), f(e._zod, "propValues", () => t.innerType._zod.propValues), f(e._zod, "values", () => t.innerType._zod.values), f(e._zod, "optin", () => t.innerType._zod.optin), f(e._zod, "optout", () => t.innerType._zod.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(zn) : zn(r);
	};
});
function zn(e) {
	return e.value = Object.freeze(e.value), e;
}
var Bn = /*@__PURE__*/ e("$ZodLazy", (e, t) => {
	w.init(e, t), f(e._zod, "innerType", () => t.getter()), f(e._zod, "pattern", () => e._zod.innerType._zod.pattern), f(e._zod, "propValues", () => e._zod.innerType._zod.propValues), f(e._zod, "optin", () => e._zod.innerType._zod.optin ?? void 0), f(e._zod, "optout", () => e._zod.innerType._zod.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), Vn = /*@__PURE__*/ e("$ZodCustom", (e, t) => {
	C.init(e, t), w.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => Hn(t, n, r, e));
		Hn(i, n, r, e);
	};
});
function Hn(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(ge(e));
	}
}
// node_modules/zod/v4/core/registries.js
var Un = class {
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
function Wn() {
	return new Un();
}
var Gn = /*@__PURE__*/ Wn();
// node_modules/zod/v4/core/api.js
function Kn(e, t) {
	return new e({
		type: "string",
		...b(t)
	});
}
function qn(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function Jn(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function Yn(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function Xn(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...b(t)
	});
}
function Zn(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...b(t)
	});
}
function Qn(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...b(t)
	});
}
function $n(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function er(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function tr(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function nr(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function rr(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function ir(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function ar(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function or(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function sr(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function cr(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function lr(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function ur(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function dr(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function fr(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function pr(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function mr(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...b(t)
	});
}
function hr(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...b(t)
	});
}
function gr(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...b(t)
	});
}
function _r(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...b(t)
	});
}
function vr(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...b(t)
	});
}
function yr(e, t) {
	return new e({
		type: "number",
		checks: [],
		...b(t)
	});
}
function br(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...b(t)
	});
}
function xr(e, t) {
	return new e({
		type: "boolean",
		...b(t)
	});
}
function Sr(e) {
	return new e({ type: "unknown" });
}
function Cr(e, t) {
	return new e({
		type: "never",
		...b(t)
	});
}
function wr(e, t) {
	return new mt({
		check: "less_than",
		...b(t),
		value: e,
		inclusive: !1
	});
}
function Tr(e, t) {
	return new mt({
		check: "less_than",
		...b(t),
		value: e,
		inclusive: !0
	});
}
function Er(e, t) {
	return new ht({
		check: "greater_than",
		...b(t),
		value: e,
		inclusive: !1
	});
}
function Dr(e, t) {
	return new ht({
		check: "greater_than",
		...b(t),
		value: e,
		inclusive: !0
	});
}
function Or(e, t) {
	return new gt({
		check: "multiple_of",
		...b(t),
		value: e
	});
}
function kr(e, t) {
	return new vt({
		check: "max_length",
		...b(t),
		maximum: e
	});
}
function Ar(e, t) {
	return new yt({
		check: "min_length",
		...b(t),
		minimum: e
	});
}
function jr(e, t) {
	return new bt({
		check: "length_equals",
		...b(t),
		length: e
	});
}
function Mr(e, t) {
	return new St({
		check: "string_format",
		format: "regex",
		...b(t),
		pattern: e
	});
}
function Nr(e) {
	return new Ct({
		check: "string_format",
		format: "lowercase",
		...b(e)
	});
}
function Pr(e) {
	return new wt({
		check: "string_format",
		format: "uppercase",
		...b(e)
	});
}
function Fr(e, t) {
	return new Tt({
		check: "string_format",
		format: "includes",
		...b(t),
		includes: e
	});
}
function Ir(e, t) {
	return new Et({
		check: "string_format",
		format: "starts_with",
		...b(t),
		prefix: e
	});
}
function Lr(e, t) {
	return new Dt({
		check: "string_format",
		format: "ends_with",
		...b(t),
		suffix: e
	});
}
function Rr(e) {
	return new Ot({
		check: "overwrite",
		tx: e
	});
}
function zr(e) {
	return Rr((t) => t.normalize(e));
}
function Br() {
	return Rr((e) => e.trim());
}
function Vr() {
	return Rr((e) => e.toLowerCase());
}
function Hr() {
	return Rr((e) => e.toUpperCase());
}
function Ur(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...b(n)
	});
}
function Wr(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...b(n)
	});
}
function Gr(e) {
	let t = Kr((n) => (n.addIssue = (e) => {
		if (typeof e == "string") n.issues.push(ge(e, n.value, t._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", r.input ??= n.value, r.inst ??= t, r.continue ??= !t._zod.def.abort, n.issues.push(ge(r));
		}
	}, e(n.value, n)));
	return t;
}
function Kr(e, t) {
	let n = new C({
		check: "custom",
		...b(t)
	});
	return n._zod.check = e, n;
}
// node_modules/zod/v4/classic/iso.js
var qr = /*@__PURE__*/ e("ZodISODateTime", (e, t) => {
	Ut.init(e, t), k.init(e, t);
});
function Jr(e) {
	return hr(qr, e);
}
var Yr = /*@__PURE__*/ e("ZodISODate", (e, t) => {
	Wt.init(e, t), k.init(e, t);
});
function Xr(e) {
	return gr(Yr, e);
}
var Zr = /*@__PURE__*/ e("ZodISOTime", (e, t) => {
	Gt.init(e, t), k.init(e, t);
});
function Qr(e) {
	return _r(Zr, e);
}
var $r = /*@__PURE__*/ e("ZodISODuration", (e, t) => {
	Kt.init(e, t), k.init(e, t);
});
function ei(e) {
	return vr($r, e);
}
var E = /* @__PURE__ */ e("ZodError", (e, t) => {
	ve.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
		format: { value: (t) => xe(e, t) },
		flatten: { value: (t) => be(e, t) },
		addIssue: { value: (t) => {
			e.issues.push(t), e.message = JSON.stringify(e.issues, o, 2);
		} },
		addIssues: { value: (t) => {
			e.issues.push(...t), e.message = JSON.stringify(e.issues, o, 2);
		} },
		isEmpty: { get() {
			return e.issues.length === 0;
		} }
	});
}, { Parent: Error }), ti = /* @__PURE__ */ Se(E), ni = /* @__PURE__ */ Ce(E), ri = /* @__PURE__ */ we(E), ii = /* @__PURE__ */ Ee(E), ai = /* @__PURE__ */ Oe(E), oi = /* @__PURE__ */ ke(E), si = /* @__PURE__ */ Ae(E), ci = /* @__PURE__ */ je(E), li = /* @__PURE__ */ Me(E), ui = /* @__PURE__ */ Ne(E), di = /* @__PURE__ */ Pe(E), fi = /* @__PURE__ */ Fe(E), D = /*@__PURE__*/ e("ZodType", (e, t) => (w.init(e, t), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", { value: t }), e.check = (...n) => e.clone(m(t, { checks: [...t.checks ?? [], ...n.map((e) => typeof e == "function" ? { _zod: {
	check: e,
	def: { check: "custom" },
	onattach: []
} } : e)] })), e.clone = (t, n) => y(e, t, n), e.brand = () => e, e.register = ((t, n) => (t.add(e, n), e)), e.parse = (t, n) => ti(e, t, n, { callee: e.parse }), e.safeParse = (t, n) => ri(e, t, n), e.parseAsync = async (t, n) => ni(e, t, n, { callee: e.parseAsync }), e.safeParseAsync = async (t, n) => ii(e, t, n), e.spa = e.safeParseAsync, e.encode = (t, n) => ai(e, t, n), e.decode = (t, n) => oi(e, t, n), e.encodeAsync = async (t, n) => si(e, t, n), e.decodeAsync = async (t, n) => ci(e, t, n), e.safeEncode = (t, n) => li(e, t, n), e.safeDecode = (t, n) => ui(e, t, n), e.safeEncodeAsync = async (t, n) => di(e, t, n), e.safeDecodeAsync = async (t, n) => fi(e, t, n), e.refine = (t, n) => e.check(ya(t, n)), e.superRefine = (t) => e.check(ba(t)), e.overwrite = (t) => e.check(Rr(t)), e.optional = () => ta(e), e.nullable = () => ra(e), e.nullish = () => ta(ra(e)), e.nonoptional = (t) => la(e, t), e.array = () => N(e), e.or = (t) => Wi([e, t]), e.and = (t) => Ki(e, t), e.transform = (t) => pa(e, $i(t)), e.default = (t) => aa(e, t), e.prefault = (t) => sa(e, t), e.catch = (t) => da(e, t), e.pipe = (t) => pa(e, t), e.readonly = () => ha(e), e.describe = (t) => {
	let n = e.clone();
	return Gn.add(n, { description: t }), n;
}, Object.defineProperty(e, "description", {
	get() {
		return Gn.get(e)?.description;
	},
	configurable: !0
}), e.meta = (...t) => {
	if (t.length === 0) return Gn.get(e);
	let n = e.clone();
	return Gn.add(n, t[0]), n;
}, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)), pi = /*@__PURE__*/ e("_ZodString", (e, t) => {
	jt.init(e, t), D.init(e, t);
	let n = e._zod.bag;
	e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...t) => e.check(Mr(...t)), e.includes = (...t) => e.check(Fr(...t)), e.startsWith = (...t) => e.check(Ir(...t)), e.endsWith = (...t) => e.check(Lr(...t)), e.min = (...t) => e.check(Ar(...t)), e.max = (...t) => e.check(kr(...t)), e.length = (...t) => e.check(jr(...t)), e.nonempty = (...t) => e.check(Ar(1, ...t)), e.lowercase = (t) => e.check(Nr(t)), e.uppercase = (t) => e.check(Pr(t)), e.trim = () => e.check(Br()), e.normalize = (...t) => e.check(zr(...t)), e.toLowerCase = () => e.check(Vr()), e.toUpperCase = () => e.check(Hr());
}), mi = /*@__PURE__*/ e("ZodString", (e, t) => {
	jt.init(e, t), pi.init(e, t), e.email = (t) => e.check(qn(hi, t)), e.url = (t) => e.check($n(vi, t)), e.jwt = (t) => e.check(mr(Ni, t)), e.emoji = (t) => e.check(er(yi, t)), e.guid = (t) => e.check(Jn(gi, t)), e.uuid = (t) => e.check(Yn(_i, t)), e.uuidv4 = (t) => e.check(Xn(_i, t)), e.uuidv6 = (t) => e.check(Zn(_i, t)), e.uuidv7 = (t) => e.check(Qn(_i, t)), e.nanoid = (t) => e.check(tr(bi, t)), e.guid = (t) => e.check(Jn(gi, t)), e.cuid = (t) => e.check(nr(xi, t)), e.cuid2 = (t) => e.check(rr(Si, t)), e.ulid = (t) => e.check(ir(Ci, t)), e.base64 = (t) => e.check(dr(Ai, t)), e.base64url = (t) => e.check(fr(ji, t)), e.xid = (t) => e.check(ar(wi, t)), e.ksuid = (t) => e.check(or(Ti, t)), e.ipv4 = (t) => e.check(sr(Ei, t)), e.ipv6 = (t) => e.check(cr(Di, t)), e.cidrv4 = (t) => e.check(lr(Oi, t)), e.cidrv6 = (t) => e.check(ur(ki, t)), e.e164 = (t) => e.check(pr(Mi, t)), e.datetime = (t) => e.check(Jr(t)), e.date = (t) => e.check(Xr(t)), e.time = (t) => e.check(Qr(t)), e.duration = (t) => e.check(ei(t));
});
function O(e) {
	return Kn(mi, e);
}
var k = /*@__PURE__*/ e("ZodStringFormat", (e, t) => {
	T.init(e, t), pi.init(e, t);
}), hi = /*@__PURE__*/ e("ZodEmail", (e, t) => {
	Pt.init(e, t), k.init(e, t);
}), gi = /*@__PURE__*/ e("ZodGUID", (e, t) => {
	Mt.init(e, t), k.init(e, t);
}), _i = /*@__PURE__*/ e("ZodUUID", (e, t) => {
	Nt.init(e, t), k.init(e, t);
}), vi = /*@__PURE__*/ e("ZodURL", (e, t) => {
	Ft.init(e, t), k.init(e, t);
}), yi = /*@__PURE__*/ e("ZodEmoji", (e, t) => {
	It.init(e, t), k.init(e, t);
}), bi = /*@__PURE__*/ e("ZodNanoID", (e, t) => {
	Lt.init(e, t), k.init(e, t);
}), xi = /*@__PURE__*/ e("ZodCUID", (e, t) => {
	Rt.init(e, t), k.init(e, t);
}), Si = /*@__PURE__*/ e("ZodCUID2", (e, t) => {
	zt.init(e, t), k.init(e, t);
}), Ci = /*@__PURE__*/ e("ZodULID", (e, t) => {
	Bt.init(e, t), k.init(e, t);
}), wi = /*@__PURE__*/ e("ZodXID", (e, t) => {
	Vt.init(e, t), k.init(e, t);
}), Ti = /*@__PURE__*/ e("ZodKSUID", (e, t) => {
	Ht.init(e, t), k.init(e, t);
}), Ei = /*@__PURE__*/ e("ZodIPv4", (e, t) => {
	qt.init(e, t), k.init(e, t);
}), Di = /*@__PURE__*/ e("ZodIPv6", (e, t) => {
	Jt.init(e, t), k.init(e, t);
}), Oi = /*@__PURE__*/ e("ZodCIDRv4", (e, t) => {
	Yt.init(e, t), k.init(e, t);
}), ki = /*@__PURE__*/ e("ZodCIDRv6", (e, t) => {
	Xt.init(e, t), k.init(e, t);
}), Ai = /*@__PURE__*/ e("ZodBase64", (e, t) => {
	Qt.init(e, t), k.init(e, t);
}), ji = /*@__PURE__*/ e("ZodBase64URL", (e, t) => {
	en.init(e, t), k.init(e, t);
}), Mi = /*@__PURE__*/ e("ZodE164", (e, t) => {
	tn.init(e, t), k.init(e, t);
}), Ni = /*@__PURE__*/ e("ZodJWT", (e, t) => {
	rn.init(e, t), k.init(e, t);
}), Pi = /*@__PURE__*/ e("ZodNumber", (e, t) => {
	an.init(e, t), D.init(e, t), e.gt = (t, n) => e.check(Er(t, n)), e.gte = (t, n) => e.check(Dr(t, n)), e.min = (t, n) => e.check(Dr(t, n)), e.lt = (t, n) => e.check(wr(t, n)), e.lte = (t, n) => e.check(Tr(t, n)), e.max = (t, n) => e.check(Tr(t, n)), e.int = (t) => e.check(j(t)), e.safe = (t) => e.check(j(t)), e.positive = (t) => e.check(Er(0, t)), e.nonnegative = (t) => e.check(Dr(0, t)), e.negative = (t) => e.check(wr(0, t)), e.nonpositive = (t) => e.check(Tr(0, t)), e.multipleOf = (t, n) => e.check(Or(t, n)), e.step = (t, n) => e.check(Or(t, n)), e.finite = () => e;
	let n = e._zod.bag;
	e.minValue = Math.max(n.minimum ?? -1e400, n.exclusiveMinimum ?? -1e400) ?? null, e.maxValue = Math.min(n.maximum ?? 1e400, n.exclusiveMaximum ?? 1e400) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), e.isFinite = !0, e.format = n.format ?? null;
});
function A(e) {
	return yr(Pi, e);
}
var Fi = /*@__PURE__*/ e("ZodNumberFormat", (e, t) => {
	on.init(e, t), Pi.init(e, t);
});
function j(e) {
	return br(Fi, e);
}
var Ii = /*@__PURE__*/ e("ZodBoolean", (e, t) => {
	sn.init(e, t), D.init(e, t);
});
function M(e) {
	return xr(Ii, e);
}
var Li = /*@__PURE__*/ e("ZodUnknown", (e, t) => {
	cn.init(e, t), D.init(e, t);
});
function Ri() {
	return Sr(Li);
}
var zi = /*@__PURE__*/ e("ZodNever", (e, t) => {
	ln.init(e, t), D.init(e, t);
});
function Bi(e) {
	return Cr(zi, e);
}
var Vi = /*@__PURE__*/ e("ZodArray", (e, t) => {
	dn.init(e, t), D.init(e, t), e.element = t.element, e.min = (t, n) => e.check(Ar(t, n)), e.nonempty = (t) => e.check(Ar(1, t)), e.max = (t, n) => e.check(kr(t, n)), e.length = (t, n) => e.check(jr(t, n)), e.unwrap = () => e.element;
});
function N(e, t) {
	return Ur(Vi, e, t);
}
var Hi = /*@__PURE__*/ e("ZodObject", (e, t) => {
	gn.init(e, t), D.init(e, t), f(e, "shape", () => t.shape), e.keyof = () => F(Object.keys(e._zod.def.shape)), e.catchall = (t) => e.clone({
		...e._zod.def,
		catchall: t
	}), e.passthrough = () => e.clone({
		...e._zod.def,
		catchall: Ri()
	}), e.loose = () => e.clone({
		...e._zod.def,
		catchall: Ri()
	}), e.strict = () => e.clone({
		...e._zod.def,
		catchall: Bi()
	}), e.strip = () => e.clone({
		...e._zod.def,
		catchall: void 0
	}), e.extend = (t) => ce(e, t), e.safeExtend = (t) => le(e, t), e.merge = (t) => ue(e, t), e.pick = (t) => oe(e, t), e.omit = (t) => se(e, t), e.partial = (...t) => de(ea, e, t[0]), e.required = (...t) => fe(ca, e, t[0]);
});
function P(e, t) {
	return new Hi({
		type: "object",
		shape: e,
		catchall: Bi(),
		...b(t)
	});
}
var Ui = /*@__PURE__*/ e("ZodUnion", (e, t) => {
	vn.init(e, t), D.init(e, t), e.options = t.options;
});
function Wi(e, t) {
	return new Ui({
		type: "union",
		options: e,
		...b(t)
	});
}
var Gi = /*@__PURE__*/ e("ZodIntersection", (e, t) => {
	yn.init(e, t), D.init(e, t);
});
function Ki(e, t) {
	return new Gi({
		type: "intersection",
		left: e,
		right: t
	});
}
var qi = /*@__PURE__*/ e("ZodTuple", (e, t) => {
	Sn.init(e, t), D.init(e, t), e.rest = (t) => e.clone({
		...e._zod.def,
		rest: t
	});
});
function Ji(e, t, n) {
	let r = t instanceof w;
	return new qi({
		type: "tuple",
		items: e,
		rest: r ? t : null,
		...b(r ? n : t)
	});
}
var Yi = /*@__PURE__*/ e("ZodEnum", (e, t) => {
	wn.init(e, t), D.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new Yi({
			...t,
			checks: [],
			...b(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new Yi({
			...t,
			checks: [],
			...b(r),
			entries: i
		});
	};
});
function F(e, t) {
	return new Yi({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...b(t)
	});
}
var Xi = /*@__PURE__*/ e("ZodLiteral", (e, t) => {
	Tn.init(e, t), D.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function Zi(e, t) {
	return new Xi({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...b(t)
	});
}
var Qi = /*@__PURE__*/ e("ZodTransform", (e, t) => {
	En.init(e, t), D.init(e, t), e._zod.parse = (r, i) => {
		if (i.direction === "backward") throw new n(e.constructor.name);
		r.addIssue = (n) => {
			if (typeof n == "string") r.issues.push(ge(n, r.value, t));
			else {
				let t = n;
				t.fatal && (t.continue = !1), t.code ??= "custom", t.input ??= r.value, t.inst ??= e, r.issues.push(ge(t));
			}
		};
		let a = t.transform(r.value, r);
		return a instanceof Promise ? a.then((e) => (r.value = e, r)) : (r.value = a, r);
	};
});
function $i(e) {
	return new Qi({
		type: "transform",
		transform: e
	});
}
var ea = /*@__PURE__*/ e("ZodOptional", (e, t) => {
	On.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ta(e) {
	return new ea({
		type: "optional",
		innerType: e
	});
}
var na = /*@__PURE__*/ e("ZodNullable", (e, t) => {
	kn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ra(e) {
	return new na({
		type: "nullable",
		innerType: e
	});
}
var ia = /*@__PURE__*/ e("ZodDefault", (e, t) => {
	An.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function aa(e, t) {
	return new ia({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ne(t);
		}
	});
}
var oa = /*@__PURE__*/ e("ZodPrefault", (e, t) => {
	Mn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function sa(e, t) {
	return new oa({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : ne(t);
		}
	});
}
var ca = /*@__PURE__*/ e("ZodNonOptional", (e, t) => {
	Nn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function la(e, t) {
	return new ca({
		type: "nonoptional",
		innerType: e,
		...b(t)
	});
}
var ua = /*@__PURE__*/ e("ZodCatch", (e, t) => {
	Fn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function da(e, t) {
	return new ua({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : () => t
	});
}
var fa = /*@__PURE__*/ e("ZodPipe", (e, t) => {
	In.init(e, t), D.init(e, t), e.in = t.in, e.out = t.out;
});
function pa(e, t) {
	return new fa({
		type: "pipe",
		in: e,
		out: t
	});
}
var ma = /*@__PURE__*/ e("ZodReadonly", (e, t) => {
	Rn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.innerType;
});
function ha(e) {
	return new ma({
		type: "readonly",
		innerType: e
	});
}
var ga = /*@__PURE__*/ e("ZodLazy", (e, t) => {
	Bn.init(e, t), D.init(e, t), e.unwrap = () => e._zod.def.getter();
});
function _a(e) {
	return new ga({
		type: "lazy",
		getter: e
	});
}
var va = /*@__PURE__*/ e("ZodCustom", (e, t) => {
	Vn.init(e, t), D.init(e, t);
});
function ya(e, t = {}) {
	return Wr(va, e, t);
}
function ba(e) {
	return Gr(e);
}
// src/editor/photo/settings.ts
var xa = [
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
], Sa = [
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
], Ca = [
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
], I = (e, t, n = 0) => A().min(e).max(t).default(n), L = (e = 0) => I(0, 100, e), wa = I(-100, 100), R = (e) => O().regex(/^#[0-9a-f]{6}$/i).default(e), Ta = M().default(!1), Ea = O().regex(/^img_[0-9a-f]{64}$/).optional(), Da = Ji([A().min(-10).max(10), A().min(-10).max(10)]), Oa = P({
	restore: M(),
	size: I(.1, 100, 5),
	points: N(Da).min(1).max(2048)
}), ka = {
	x: I(-500, 500),
	y: I(-500, 500),
	angle: I(-180, 180),
	flipX: Ta,
	flipY: Ta
}, Aa = P({
	brightness: wa,
	contrast: wa,
	saturation: wa,
	hue: I(-180, 180),
	temperature: wa,
	tint: wa,
	mono: L(),
	sepia: L(),
	duo: L(),
	dark: R("#132d51"),
	light: R("#ffe2ad"),
	invert: L(),
	blur: I(0, 48),
	partial: I(0, 48),
	sharpen: L(),
	soft: L(),
	vignette: L(),
	grain: L(),
	shadow: L(),
	shadowColor: R("#102330"),
	shadowX: I(-120, 120, 6),
	shadowY: I(-120, 120, 9),
	shadowBlur: I(0, 60, 12),
	stroke: I(0, 50),
	strokeColor: R("#ffffff"),
	glow: I(0, 70),
	glowColor: R("#72eeff"),
	reflection: L(),
	echo: L(),
	shift: I(0, 50),
	glitch: L(),
	silhouette: L(),
	silhouetteColor: R("#152336"),
	mosaic: I(0, 100),
	scratch: L(),
	local: L(),
	localColor: R("#ff7060"),
	cx: L(50),
	cy: L(50),
	radius: L(24),
	order: F([
		"色調 → 質感 → 特殊",
		"特殊 → 質感 → 色調",
		"質感 → 色調 → 特殊"
	]).default("色調 → 質感 → 特殊"),
	seed: I(1, 999999, 71)
}), ja = P({
	content: P({
		...ka,
		fit: F([
			"全体",
			"切り抜き",
			"伸縮"
		]).default("全体"),
		zoom: I(1, 2e3, 100),
		detail: M().optional()
	}).prefault({}),
	mask: P({
		...ka,
		kind: F(xa).default("長方形"),
		width: I(1, 500, 100),
		height: I(1, 500, 100),
		round: L(24),
		slant: I(-80, 80, 24),
		feather: I(0, 64),
		asset: Ea
	}).prefault({}),
	fade: P({
		direction: F(Sa).default("なし"),
		method: F(["透明度", "背景色"]).default("透明度"),
		start: L(),
		range: I(1, 100, 45),
		strength: L(100),
		curve: I(.2, 4, 1),
		protect: L(),
		x: L(50),
		y: L(50)
	}).prefault({}),
	cut: P({
		key: Ta,
		color: R("#ffffff"),
		tolerance: L(10),
		softness: L(4),
		strokes: N(Oa).max(500).default([]),
		polygon: N(Da).max(2048).default([])
	}).prefault({}),
	fx: Aa.prefault({}),
	double: P({
		asset: Ea,
		opacity: L(50),
		blend: F(Ca).default("screen")
	}).prefault({}),
	legacy: Ta
}), Ma = () => ja.parse({});
function Na(e, t, n, r, i, a) {
	let o = i.content, s = i.mask, c = i[a], l = (o.fit === "切り抜き" ? Math.max : Math.min)(e / n, t / r);
	return {
		x: c.x * e / 100,
		y: c.y * t / 100,
		angle: c.angle,
		w: a === "mask" ? e * s.width / 100 : (o.fit === "伸縮" ? e : l * n) * o.zoom / 100,
		h: a === "mask" ? t * s.height / 100 : (o.fit === "伸縮" ? t : l * r) * o.zoom / 100
	};
}
function Pa(e, t, n, r, i) {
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
// src/editor/model.ts
var Fa = () => crypto.randomUUID(), Ia = () => (/* @__PURE__ */ new Date()).toISOString(), La = O().regex(/^[A-Za-z0-9_-]{1,80}$/), Ra = O().datetime(), z = O().max(180), za = O().regex(/^#[a-fA-F0-9]{6}$/), B = {
	id: La,
	createdAt: Ra,
	updatedAt: Ra
}, V = () => ({
	id: Fa(),
	createdAt: Ia(),
	updatedAt: Ia()
}), Ba = A().min(1).max(32e3), Va = A().min(-1e5).max(1e5), Ha = j().min(64).max(8192), Ua = F(["fixed", "auto"]), Wa = P({
	x: Va,
	y: Va,
	w: Ba,
	h: Ba,
	angle: A().min(-360).max(360),
	opacity: A().min(0).max(1)
}).extend({
	fill: za,
	text: O().max(2e3),
	fontSize: A().min(4).max(600),
	font: F(["serif", "sans-serif"]),
	shape: F([
		"rect",
		"ellipse",
		"triangle",
		"line"
	]),
	blend: F(Ca),
	visible: M(),
	locked: M()
}), Ga = [
	"background",
	"image",
	"text",
	"effect",
	"shape",
	"decoration",
	"filter",
	"group"
], Ka = Wa.extend({
	...B,
	type: F(Ga),
	name: z,
	assetId: La.optional(),
	photo: ja.optional(),
	isolate: M().optional(),
	gradient: M().optional(),
	binding: F(["fixed", "linked"]),
	initial: Wa,
	template: Wa.optional()
}).extend({ children: _a(() => N(Ka).min(2).max(300)).optional() }), qa = P({
	...B,
	name: z,
	height: Ha,
	mode: Ua,
	layers: N(Ka).max(300)
}), Ja = P({
	...B,
	name: z,
	width: Ha,
	height: Ha,
	mode: Ua,
	background: za,
	linked: M(),
	blocks: N(qa).max(50),
	layers: N(Ka).max(300),
	order: N(La).max(350)
}), Ya = P({
	...B,
	name: z,
	hash: O().regex(/^[a-f0-9]{64}$/),
	bytes: j().positive().max(2e7),
	mime: F([
		"image/png",
		"image/jpeg",
		"image/webp",
		"image/gif"
	]),
	width: j().positive().max(16384),
	height: j().positive().max(16384)
});
P({
	...B,
	kind: Zi("story-showcase-studio"),
	schemaVersion: Zi(2),
	rendererVersion: Zi(2),
	name: z,
	pages: N(Ja).min(1).max(50),
	looks: N(P({
		name: z,
		fx: Aa
	})).max(50).default([]),
	assets: N(Ya).max(300),
	theme: P({
		...B,
		background: za,
		ink: za
	}),
	publication: P({
		...B,
		pages: N(La),
		profile: z
	})
}), P({
	zoom: A().min(.3).max(8),
	x: A(),
	y: A()
});
function Xa(e = "ページ 1", t = 800, n = 1120) {
	return {
		...V(),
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
function Za(e = "無題の作品") {
	let t = Xa();
	return {
		...V(),
		kind: "story-showcase-studio",
		schemaVersion: 2,
		rendererVersion: 2,
		name: e,
		theme: {
			...V(),
			background: "#ffffff",
			ink: "#16394c"
		},
		pages: [t],
		assets: [],
		looks: [],
		publication: {
			...V(),
			profile: "default",
			pages: [t.id]
		}
	};
}
function Qa(e, t, n = {}, r) {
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
		...V(),
		type: e,
		name: t,
		...i,
		initial: { ...i },
		...r ? { assetId: r } : {},
		binding: "fixed"
	};
}
var $a = (e, t) => e.blocks.find((e) => e.id === t), eo = (e, t, n) => {
	let r = n * Math.PI / 180;
	return {
		x: e * Math.cos(r) - t * Math.sin(r),
		y: e * Math.sin(r) + t * Math.cos(r)
	};
};
function to(e) {
	let t = e.flatMap((e) => [-1, 1].flatMap((t) => [-1, 1].map((n) => {
		let r = eo(e.w * t / 2, e.h * n / 2, e.angle);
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
var no = (e) => e.mode === "fixed" ? e.height : Math.max(e.height, Math.ceil(to(e.layers).bottom));
function ro(e) {
	let t = 0, n = /* @__PURE__ */ new Map();
	for (let r of e.blocks) n.set(r.id, t), t += no(r);
	return {
		entries: e.order.flatMap((t) => {
			let r = $a(e, t);
			return r ? r.layers.map((e) => ({
				l: e,
				dy: n.get(t)
			})) : [{
				l: e.layers.find((e) => e.id === t),
				dy: 0
			}];
		}),
		offsets: n,
		height: e.mode === "auto" ? Math.max(e.height, t, Math.ceil(to(e.layers).bottom)) : e.height
	};
}
// src/editor/photo/input.ts
function io(e, t) {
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
async function ao(e, t) {
	if (!e.size || e.size > 2e7) throw Error("画像は20MB以下にしてください");
	let n = await e.arrayBuffer(), r = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", n)), (e) => e.toString(16).padStart(2, "0")).join(""), i = new Uint8Array(n), a = String.fromCharCode(...i.slice(0, 12)), o = a.startsWith("PNG\r\n\n") ? "image/png" : a.startsWith("ÿØÿ") ? "image/jpeg" : a.startsWith("RIFF") && a.endsWith("WEBP") ? "image/webp" : /^GIF8[79]a/.test(a) ? "image/gif" : null;
	if (!o) throw Error("PNG・JPEG・WebP・GIFの画像を選んでください。HEICは未対応です");
	let s = io(i, o);
	if (!s[0] || !s[1] || s[0] * s[1] > 25e6 || Math.max(...s) > 16384) throw Error("元画像は2500万画素、長辺16384px以内にしてください");
	let c = e.type === o ? e : new Blob([n], { type: o }), l = new Image(), u = URL.createObjectURL(c);
	try {
		l.src = u, await l.decode();
	} catch {
		throw Error("画像を読み込めません");
	} finally {
		URL.revokeObjectURL(u);
	}
	let d = l.naturalWidth, f = l.naturalHeight;
	if (!d || !f || d * f > 25e6 || Math.max(d, f) > 16384) throw Error("画像の画素数が大きすぎます");
	return {
		blob: c,
		image: l,
		asset: {
			...V(),
			id: "img_" + r,
			hash: r,
			bytes: c.size,
			width: d,
			height: f,
			mime: o,
			name: t.slice(0, 150)
		},
		raw: s
	};
}
// src/editor/photo/kernels.ts
function oo(e, t) {
	if (e = Math.abs(e), t === "cubic") return e < 1 ? 1 + e * e * (1.5 * e - 2.5) : e < 2 ? 2 + e * (-4 + e * (2.5 - .5 * e)) : 0;
	let n = e * Math.PI;
	return e < 1e-9 ? 1 : e >= 3 ? 0 : 3 * Math.sin(n) * Math.sin(n / 3) / (n * n);
}
function so(e, t, n) {
	let r = e / t, i = Math.max(1, r), a = (n === "cubic" ? 2 : 3) * i;
	return Array.from({ length: t }, (t, o) => {
		let s = (o + .5) * r - .5, c = Math.max(0, Math.ceil(s - a)), l = Math.min(e, Math.floor(s + a) + 1), u = new Float64Array(l - c), d = 0;
		for (let e = c; e < l; e++) d += u[e - c] = oo((e - s) / i, n);
		for (let e = 0; e < u.length; e++) u[e] /= d;
		return {
			first: c,
			v: u
		};
	});
}
function co(e, t, n, r) {
	let { width: i, height: a } = e.asset, o = H(t, n, !0), s = H(i, Math.min(64, a), !0);
	try {
		let c = so(i, t, r), l = so(a, n, r), u = o.createImageData(t, 1), d = -1, f = /* @__PURE__ */ new Uint8ClampedArray(), p = [], m = /* @__PURE__ */ new Map(), h = Math.max(1, Math.floor(8388608 / (t * 16))), g = new Float64Array(4 * t), ee = new Float32Array(4 * t);
		for (let r = 0; r < n; r++) {
			let { first: n, v: te } = l[r];
			for (let [e, t] of m) e < n && (m.delete(e), p.push(t));
			g.fill(0);
			for (let o = 0; o < te.length; o++) {
				let u = n + o, _ = m.get(u);
				if (!_) {
					(d < 0 || u < d || u >= d + s.canvas.height) && (d = u, s.clearRect(0, 0, i, s.canvas.height), s.drawImage(e.image, 0, -d), f = s.getImageData(0, 0, i, s.canvas.height).data);
					let n = u >= (l[r + 1]?.first ?? a) && m.size < h;
					_ = n ? p.pop() ?? new Float32Array(t * 4) : ee, n && m.set(u, _);
					for (let e = 0; e < t; e++) {
						let t = c[e], n = 0, r = 0, a = 0, o = 0;
						for (let e = 0; e < t.v.length; e++) {
							let s = 4 * ((u - d) * i + t.first + e), c = t.v[e] * f[s + 3];
							n += c * f[s], r += c * f[s + 1], a += c * f[s + 2], o += c;
						}
						let s = e * 4;
						_[s] = n, _[s + 1] = r, _[s + 2] = a, _[s + 3] = o;
					}
				}
				for (let e = 0; e < t * 4; e++) g[e] += _[e] * te[o];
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
		throw U(o), e;
	} finally {
		U(s);
	}
}
// src/editor/photo/sampling.ts
function H(e, t, n = !1) {
	if (e * t > 16777216 || Math.max(e, t) > 16384) throw Error("加工用の画像が大きすぎます。倍率か出力サイズを下げてください");
	let r = document.createElement("canvas");
	r.width = e, r.height = t;
	let i = r.getContext("2d", { willReadFrequently: n });
	if (!i) throw Error("作業メモリ不足です。寸法を下げてください");
	return i;
}
function U(e) {
	e.canvas.width = e.canvas.height = 0;
}
function lo(e) {
	let t = e.getTransform();
	return [Math.hypot(t.a, t.b), Math.hypot(t.c, t.d)];
}
function uo(e, t, n) {
	let { width: r, height: i } = e.asset, a = H(r, Math.min(96, i), !0), o = H(t, n), s = new Float64Array(t * 4), c = o.createImageData(t, 1), l = r / t, u = i / n, d = l * u, f = -1, p = /* @__PURE__ */ new Uint8ClampedArray();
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
		throw U(o), e;
	} finally {
		U(a);
	}
}
function fo(e, t, n, r, i, a = !1, o = !1) {
	let [s, c] = lo(e), { width: l, height: u } = t.asset, d = (e) => Math.round(e + Math.max(1, e) * 1e-7), f = Math.min(l, Math.max(1, d(n * s))), p = Math.min(u, Math.max(1, d(r * c)));
	e.imageSmoothingEnabled = !0, "imageSmoothingQuality" in e && (e.imageSmoothingQuality = a || i === "draft" ? "low" : "high");
	let m;
	try {
		!a && i !== "draft" && (f / l < .85 || p / u < .85) && f * p <= 16777216 && (m = o ? co(t, f, p, "lanczos") : uo(t, f, p)), e.drawImage(m?.canvas ?? t.image, -n / 2, -r / 2, n, r);
	} finally {
		m && U(m);
	}
}
// src/editor/photo/mask.ts
function po(e, t, n, r) {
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
function mo(e, t, n) {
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
var ho = (e) => Math.max(0, Math.min(1, e));
function W(e) {
	return [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16));
}
function go(e, t, n) {
	let r = Math.imul(e, 374761393) + Math.imul(t, 668265263) + Math.imul(n, 0x5f356495);
	return r = Math.imul(r ^ r >>> 13, 0x4bf19f61), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function _o(e, t, n, r, i) {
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
function vo(e, t, n) {
	return ho((e.radius - Math.hypot(t * 100 - e.cx, n * 100 - e.cy)) / 4);
}
function yo(e, t) {
	let n = t.hue * Math.PI / 180, r = Math.cos(n), i = Math.sin(n), a = 1 + t.saturation / 100, o = 2 ** (t.contrast / 70), s = t.brightness * 2.55, c = W(t.dark), l = W(t.light);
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
function bo(e, t, n, r, i) {
	r.blur && _o(e, t, n, Math.max(1, i * r.blur), "blur");
	for (let a of [
		"partial",
		"soft",
		"sharpen"
	]) {
		if (!r[a]) continue;
		let o = e.slice();
		_o(o, t, n, Math.max(1, i * (a === "partial" ? r.partial : a === "soft" ? 6 : 1)), "blur");
		for (let i = 0; i < e.length; i += 4) {
			let s = a === "partial" ? vo(r, i / 4 % t / t, Math.floor(i / 4 / t) / n) : a === "soft" ? r.soft * .01 : -r.sharpen * .018;
			for (let t = 0; t < (a === "partial" ? 4 : 3); t++) e[i + t] += s * (o[i + t] - e[i + t]);
		}
	}
	if (r.vignette || r.grain) for (let a = 0; a < e.length; a += 4) {
		let o = a / 4 % t, s = Math.floor(a / 4 / t), c = 1 - r.vignette * .01 * ho(((o / t - .5) ** 2 + (s / n - .5) ** 2) * 3.4), l = r.grain * (go(Math.floor(o / i), Math.floor(s / i), r.seed) - .5);
		for (let t = 0; t < 3; t++) e[a + t] = e[a + t] * c + l;
	}
}
function xo(e, t, n, r, i) {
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
	let a = W(r.localColor), o = W(r.silhouetteColor), s = r.shift || r.glitch ? e.slice() : e;
	for (let c = 0; c < n; c++) {
		let l = go(Math.floor(c / (i * 8)), 4, r.seed), u = l < r.glitch * .006 ? Math.round((l - .3) * t * .18) : 0;
		for (let l = 0; l < t; l++) {
			let d = (c * t + l) * 4, f = (l + t + u) % t, p = r.local ? r.local * .01 * vo(r, l / t, c / n) : 0;
			u && (e[d + 3] = s[(c * t + f) * 4 + 3]);
			for (let n = 0; n < 3; n++) {
				let l = Math.min(t - 1, Math.max(0, f + (1 - n) * Math.round(i * r.shift))), u = s[(c * t + l) * 4 + n];
				u += (a[n] - u) * p, e[d + n] = u + (o[n] - u) * r.silhouette / 100;
			}
		}
	}
	if (r.scratch) for (let i = 0; i < Math.ceil(r.scratch * .6); i++) {
		let a = Math.floor(go(i, 8, r.seed) * t), o = Math.floor(go(i, 4, r.seed) * n * .85);
		for (let r = o; r < Math.min(n, o + n * .35); r++) {
			let n = (r * t + a) * 4;
			for (let t = 0; t < 3; t++) e[n + t] += 100;
		}
	}
}
function So(e, t) {
	return t.some((t) => !!e[t]);
}
function Co(e, t, n, r) {
	let i = t.fx, a = t.cut, o = t.fade, s = So(i, [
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
	]), c = So(i, [
		"blur",
		"partial",
		"soft",
		"sharpen",
		"vignette",
		"grain"
	]), l = So(i, [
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
		let [e, t, n] = W(a.color);
		for (let r = 0; r < p.length; r += 4) {
			let i = Math.hypot(p[r] - e, p[r + 1] - t, p[r + 2] - n) * 100 / 441.673;
			p[r + 3] *= ho((i - a.tolerance) / Math.max(1e-4, a.softness));
		}
	}
	for (let e of i.order.split(" → ")) e === "色調" && s && yo(p, i), e === "質感" && c && bo(p, u, d, i, r), e === "特殊" && l && xo(p, u, d, i, r);
	if (o.direction !== "なし") {
		let e = W(n);
		for (let t = 0; t < p.length; t += 4) {
			let n = mo(o, (t / 4 % u + .5) / u, (Math.floor(t / 4 / u) + .5) / d);
			if (o.method === "透明度") p[t + 3] *= 1 - n;
			else for (let r = 0; r < 3; r++) p[t + r] += (e[r] - p[t + r]) * n;
		}
	}
	e.putImageData(f, 0, 0);
}
// src/editor/photo/draw.ts
var wo = Ma();
function To(e, t, n, r, i, a = !1) {
	let o = n.get(a ? r.double.asset : t.assetId);
	if (!o) throw Error("参照している画像がありません");
	let s = r.content, c = Na(t.w, t.h, o.asset.width, o.asset.height, r, "content");
	e.save();
	try {
		e.translate(c.x, c.y), e.rotate(c.angle * Math.PI / 180), e.scale(s.flipX ? -1 : 1, s.flipY ? -1 : 1), a && (e.globalAlpha = r.double.opacity / 100, e.globalCompositeOperation = r.double.blend), fo(e, o, c.w, c.h, i, r.legacy, s.detail);
	} finally {
		e.restore();
	}
}
function Eo(e, t, n, r, i) {
	let a = r.mask, o = r.cut, s = e.canvas.width, c = e.canvas.height, l = (t) => {
		e.save(), e.resetTransform(), e.globalCompositeOperation = "destination-in", e.drawImage(t.canvas, 0, 0), e.restore();
	};
	if (a.kind !== "長方形" || a.angle || a.x || a.y || a.width !== 100 || a.height !== 100 || a.feather || a.asset) {
		let e = H(s, c, !0);
		try {
			e.translate(s / 2, c / 2), e.scale(s / t.w, c / t.h), e.translate(t.w * a.x / 100, t.h * a.y / 100), e.rotate(a.angle * Math.PI / 180), e.scale(a.flipX ? -1 : 1, a.flipY ? -1 : 1);
			let r = t.w * a.width / 100, o = t.h * a.height / 100;
			if (e.fillStyle = "white", po(e, a, r, o), e.fill(), a.asset && (e.globalCompositeOperation = "destination-in", e.drawImage(n.get(a.asset).image, -r / 2, -o / 2, r, o)), a.feather) {
				let t = e.getImageData(0, 0, s, c);
				_o(t.data, s, c, Math.max(1, i * a.feather), "alpha");
				let n = Math.max(1, i * a.feather);
				for (let e = 0; e < c; e++) for (let r = 0; r < s; r++) t.data[4 * (e * s + r) + 3] *= Math.min(1, (Math.min(r, e, s - 1 - r, c - 1 - e) + .5) / n);
				e.putImageData(t, 0, 0);
			}
			l(e);
		} finally {
			U(e);
		}
	}
	if (o.polygon.length >= 3 || o.strokes.length) {
		let e = H(s, c);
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
			U(e);
		}
	}
}
function Do(e, t, n, r, i) {
	let { w: a, h: o } = t, s = r.fx, c = n.canvas.width, l = n.canvas.height;
	function u(t, r, s, u = 0, d = 0, f = !1) {
		let p = Math.ceil(i * t), m = H(c + 2 * p, l + 2 * p, !0);
		try {
			let t = m.canvas.width, i = m.canvas.height, h = W(r);
			m.drawImage(n.canvas, p, p);
			let g = m.getImageData(0, 0, t, i);
			_o(g.data, t, i, p, f ? "expand" : "alpha");
			for (let e = 0; e < g.data.length; e += 4) for (let t = 0; t < 3; t++) g.data[e + t] = h[t];
			m.putImageData(g, 0, 0), e.save(), e.globalAlpha *= s / 100, e.drawImage(m.canvas, u - a / 2 - a * p / c, d - o / 2 - o * p / l, a * t / c, o * i / l), e.restore();
		} finally {
			U(m);
		}
	}
	if (s.shadow && u(s.shadowBlur, s.shadowColor, s.shadow, s.shadowX, s.shadowY), s.glow && u(s.glow, s.glowColor, 100), s.stroke && u(s.stroke, s.strokeColor, 100, 0, 0, !0), s.reflection) {
		let t = H(c, l);
		try {
			t.drawImage(n.canvas, 0, 0), t.globalCompositeOperation = "destination-in";
			let r = t.createLinearGradient(0, 0, 0, l);
			r.addColorStop(0, "transparent"), r.addColorStop(1, "#000"), t.fillStyle = r, t.fillRect(0, 0, c, l), e.save(), e.globalAlpha *= s.reflection / 100, e.translate(0, o), e.scale(1, -1), e.drawImage(t.canvas, -a / 2, -o / 2, a, o), e.restore();
		} finally {
			U(t);
		}
	}
	if (s.echo) for (let t = 3; t > 0; t--) e.save(), e.globalAlpha *= s.echo / 100 / (t + 1), e.drawImage(n.canvas, -a / 2 - t * a * .13, -o / 2, a, o), e.restore();
	e.drawImage(n.canvas, -a / 2, -o / 2, a, o);
}
function Oo(e, t, n, r, i) {
	let a = n.content;
	(a.x || a.y || a.zoom !== 100 || a.angle || a.fit === "切り抜き") && (e.beginPath(), e.rect(-t.w / 2, -t.h / 2, t.w, t.h), e.clip()), To(e, t, r, n, i);
}
function ko(e, t, n, r, i, a) {
	let o = e.getTransform(), s = (Math.abs(o.a) * t.w + Math.abs(o.c) * t.h) / 2, c = (Math.abs(o.b) * t.w + Math.abs(o.d) * t.h) / 2, l = Math.max(0, Math.floor(o.e - s) - 1), u = Math.max(0, Math.floor(o.f - c) - 1), d = Math.min(e.canvas.width, Math.ceil(o.e + s) + 1) - l, f = Math.min(e.canvas.height, Math.ceil(o.f + c) + 1) - u;
	if (d <= 0 || f <= 0) return;
	let p = H(d, f);
	try {
		p.setTransform(o.a, o.b, o.c, o.d, o.e - l, o.f - u), Oo(p, t, n, r, a), Co(p, n, i, 1), e.save();
		try {
			e.resetTransform(), e.drawImage(p.canvas, l, u);
		} finally {
			e.restore();
		}
	} finally {
		U(p);
	}
}
function Ao(e, t, n, r, i) {
	let a = t.photo ?? wo, o = a.fx;
	if (!a.double.asset && !a.cut.key && !a.cut.strokes.length && !a.cut.polygon.length && a.fade.direction === "なし" && JSON.stringify(a.mask) === JSON.stringify(wo.mask) && !(o.blur || o.partial || o.sharpen || o.soft || o.vignette || o.grain || o.shadow || o.stroke || o.glow || o.reflection || o.echo || o.shift || o.glitch || o.silhouette || o.mosaic || o.scratch || o.local)) {
		o.brightness || o.contrast || o.saturation || o.hue || o.temperature || o.tint || o.mono || o.sepia || o.duo || o.invert ? ko(e, t, a, n, r, i) : Oo(e, t, a, n, i);
		return;
	}
	let [s, c] = lo(e), l = Math.min(1, (i === "draft" ? 800 : i === "proof" ? 4096 : 1e400) / Math.max(s * t.w, c * t.h)), u = Math.max(1, Math.round(t.w * s * l)), d = Math.max(1, Math.round(t.h * c * l)), f = Math.min(u / t.w, d / t.h), p = H(u, d, !0);
	try {
		p.translate(u / 2, d / 2), p.scale(u / t.w, d / t.h), To(p, t, n, a, i), a.double.asset && To(p, t, n, a, i, !0), Co(p, a, r, f), Eo(p, t, n, a, f), Do(e, t, p, a, f);
	} finally {
		U(p);
	}
}
// src/editor/render.ts
function jo(e, t, n) {
	if (!(Number.isInteger(t) && Number.isInteger(n) && Math.min(t, n) > 0 && Math.max(t, n) <= 16384 && t * n <= 16777216)) throw Error("出力上限は1辺16,384px、合計16,777,216画素です");
	e.width !== t && (e.width = t), e.height !== n && (e.height = n);
	let r = e.getContext("2d");
	if (!r) throw Error("描画メモリ不足です。サイズを小さくしてください");
	return r;
}
function Mo(e, t, n, r, i, a) {
	if (t.visible && t.opacity) {
		e.save();
		try {
			e.translate(t.x, t.y), e.rotate(t.angle * Math.PI / 180), e.globalAlpha *= t.opacity, t.blend !== "source-over" && (e.globalCompositeOperation = t.blend), e.fillStyle = t.binding === "linked" ? r.theme.ink : t.fill;
			let { w: o, h: s } = t;
			switch (t.type) {
				case "group":
					if (e.scale(o / t.initial.w, s / t.initial.h), t.isolate) {
						let o = H(e.canvas.width, e.canvas.height);
						try {
							o.setTransform(e.getTransform());
							for (let e of t.children) Mo(o, e, n, r, i, a);
							e.resetTransform(), e.drawImage(o.canvas, 0, 0);
						} finally {
							U(o);
						}
					} else for (let o of t.children) Mo(e, o, n, r, i, a);
					break;
				case "image":
					Ao(e, t, n, i, a);
					break;
				case "shape":
					if (t.gradient) {
						let n = e.createLinearGradient(0, -s / 2, 0, s / 2);
						n.addColorStop(0, "transparent"), n.addColorStop(1, t.fill), e.fillStyle = n;
					}
					e.beginPath(), t.shape === "ellipse" ? e.ellipse(0, 0, o / 2, s / 2, 0, 0, 2 * Math.PI) : t.shape === "triangle" ? (e.moveTo(0, -s / 2), e.lineTo(-o / 2, s / 2), e.lineTo(o / 2, s / 2), e.closePath()) : e.rect(-o / 2, -s / 2, o, s), e.fill();
					break;
				case "text": {
					let n = t.text.split("\n"), r = Math.min(t.fontSize, s / ((n.length - 1) * 1.28 + 1));
					e.font = t.font === "serif" ? "500 " + r + "px \"Hiragino Mincho ProN\",\"Yu Mincho\",\"Noto Serif CJK JP\",serif" : "500 " + r + "px \"Hiragino Sans\",\"Noto Sans CJK JP\",sans-serif", e.textBaseline = "middle", e.textAlign = "center";
					for (let [t, i] of n.entries()) e.fillText(i, 0, (t - (n.length - 1) / 2) * r * 1.28, o);
					break;
				}
			}
		} finally {
			e.restore();
		}
	}
}
function No(e, t, n, r, i, a, o = !1, s = "伸縮", c = "proof", l) {
	let u = jo(e, i, a);
	u.save();
	try {
		u.resetTransform(), u.clearRect(0, 0, i, a), o || (u.fillStyle = n.linked ? t.theme.background : n.background, u.fillRect(0, 0, i, a));
		let e = ro(n), { sx: d, sy: f, dx: p, dy: m } = Pa(i, a, n.width, e.height, s);
		l ? (u.translate(-l.left, -l.top), u.scale(l.scale, l.scale)) : (u.translate(p, m), u.scale(d, f)), u.beginPath(), u.rect(0, 0, n.width, e.height), u.clip();
		for (let { l: i, dy: a } of e.entries) {
			u.save();
			try {
				u.translate(0, a), Mo(u, i, r, t, n.linked ? t.theme.background : n.background, c);
			} finally {
				u.restore();
			}
		}
	} finally {
		u.restore();
	}
}
var Po = (e) => new Promise((t, n) => e.toBlob((e) => e ? t(e) : n(Error("PNGを生成できません。サイズを下げてください")), "image/png"));
async function Fo(e, t, n, r, i, a, o = "比率を維持") {
	let s = document.createElement("canvas");
	try {
		let c = Pa(r, i, t.width, ro(t).height, o);
		r = c.width, i = c.height, No(s, e, t, n, r, i, a, o, "output");
		let l = await Po(s), u = new DataView(await l.slice(0, 24).arrayBuffer());
		if (u.getUint32(16) !== r || u.getUint32(20) !== i || l.type !== "image/png") throw Error("出力寸法が一致しません");
		let d = (e.name + "-" + t.name).replace(/[/\\:*?"<>|\u0000-\u001f]/g, "_").slice(0, 60);
		return new File([l], d + (a ? "-alpha" : "") + ".png", { type: "image/png" });
	} finally {
		s.width = s.height = 0;
	}
}
// quality/lab.ts
var G = (e) => document.getElementById(e), K = (e) => G(e), Io = G("output"), Lo = G("download"), Ro = [
	"原本",
	"無加工 PNG",
	"明るさ ＋8",
	"標準補間",
	"バイキュービック",
	"Lanczos3"
].map((e) => {
	let t = document.createElement("figure"), n = document.createElement("figcaption"), r = document.createElement("canvas");
	return n.textContent = e, t.append(r, n), G("tiles").append(t), r;
}), q, J, zo = "", Y = 1, X = 1, Bo = .5, Vo = .5, Z = !1, Ho = 0, Q = [], Uo = [], Wo = "";
function Go(e, t) {
	for (let n of G(e).querySelectorAll("button")) n.setAttribute("aria-pressed", String(Number(n.dataset.value) === t));
}
function Ko(e) {
	Z = e;
	for (let t of document.querySelectorAll("input,button,select")) t.disabled = e;
}
var qo = async (e) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", await e.arrayBuffer()))).map((e) => e.toString(16).padStart(2, "0")).join("");
async function Jo(e, t) {
	let n = new Image(), r = URL.createObjectURL(e);
	try {
		return n.src = r, await n.decode(), t(n);
	} finally {
		n.removeAttribute("src"), URL.revokeObjectURL(r);
	}
}
function Yo(e, t) {
	let n = e.naturalWidth, r = e.naturalHeight;
	if (n !== t.naturalWidth || r !== t.naturalHeight) return "寸法相違。画素比較対象外";
	let i = H(n, Math.min(r, 96), !0), a = 0, o = 0, s = 0, c = 0, l = 0;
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
		U(i);
	}
}
function Xo(e, t) {
	let n = Ro[e], r = Math.min(3, devicePixelRatio || 1);
	n.width = Math.round(n.clientWidth * r), n.height = Math.round(n.clientHeight * r);
	let i = n.getContext("2d"), a = q.asset.width * r * X, o = q.asset.height * r * X;
	i.imageSmoothingEnabled = !1;
	let s = a / t.naturalWidth, c = o / t.naturalHeight, l = Math.round(n.width / 2 - Bo * a), u = Math.round(n.height / 2 - Vo * o), d = Math.max(0, Math.floor(-l / s)), f = Math.max(0, Math.floor(-u / c)), p = Math.min(t.naturalWidth, Math.ceil((n.width - l) / s)) - d, m = Math.min(t.naturalHeight, Math.ceil((n.height - u) / c)) - f;
	p > 0 && m > 0 && i.drawImage(t, d, f, p, m, l + d * s, u + f * c, p * s, m * c);
}
var Zo = !1, Qo = !1;
async function $o() {
	if (Qo = !0, !Zo && !Z && J && q) {
		Zo = !0;
		try {
			for (; Qo && !Z && q && J;) {
				Qo = !1;
				let e = Ho;
				for (let t = 0; t < Ro.length && !Qo && !Z; t++) t === 0 ? Xo(t, q.image) : t === 1 || Q[t] === J ? Xo(t, Io) : await Jo(Q[t], (n) => {
					e === Ho && Xo(t, n);
				});
			}
		} catch {
			G("notice").textContent = "部分表示のメモリが不足しました。縮小をお試しください。";
		} finally {
			Zo = !1;
		}
	}
}
var $;
Ro.forEach((e) => {
	e.onpointerdown = (t) => {
		Z || (e.setPointerCapture(t.pointerId), $ = [
			Bo,
			Vo,
			t.clientX,
			t.clientY
		]);
	}, e.onpointermove = (e) => {
		q && $ && !Z && (Bo = Math.max(0, Math.min(1, $[0] + ($[2] - e.clientX) / (X * q.asset.width))), Vo = Math.max(0, Math.min(1, $[1] + ($[3] - e.clientY) / (X * q.asset.height))), $o());
	}, e.onlostpointercapture = e.onpointercancel = e.onpointerup = () => $ = void 0;
});
function es() {
	Ho++, J = void 0, Q = [], Uo = [], Wo = "", G("work").hidden = !0, G("summary").hidden = !0, G("results").textContent = G("notice").textContent = "", Io.removeAttribute("src"), Lo.removeAttribute("href"), zo && URL.revokeObjectURL(zo), zo = "";
}
async function ts(e, t = !1) {
	if (!Z) {
		Ko(!0), es(), G("status").textContent = "準備中…";
		try {
			if (e && (q = void 0, Bo = Vo = .5, X = 1, Y = 1, G("meta").textContent = "", q = await ao(e, e.name), t && (Bo = 321 / 1440, Vo = 372 / 1080)), !q) throw Error("画像を選んでください");
			let n = q.asset, r = n.width, i = n.height;
			e && r * i > 16777216 && (Y = .425);
			let a = Math.max(1, Math.round(r * Y)), o = Math.max(1, Math.round(i * Y));
			if (Go("size", Y), Go("zoom", X), G("meta").textContent = "原本 " + q.raw.join(" × ") + " px ｜ 復号・配置 " + r + " × " + i + " px\n出力 " + a + " × " + o + " px", Math.max(a, o) > 16384 || a * o > 16777216) throw Error("出力上限を超えます。縮小か、小さめの画像を選んでください。");
			let s = Za(), c = s.pages[0], l = Qa("image", "試験", {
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
			}), s.assets = [n], l.photo = Ma();
			let u = /* @__PURE__ */ new Map([[n.id, q]]), d = () => Fo(s, c, u, a, o, !0, "伸縮"), f = await d();
			Q[1] = f, l.photo.fx.brightness = 8, Q[2] = await d();
			for (let e of [
				3,
				4,
				5
			]) {
				if (G("status").textContent = Ro[e].nextElementSibling.textContent + " を比較中…", await new Promise((e) => setTimeout(e, 20)), Y === 1) {
					Q[e] = f;
					continue;
				}
				let t = e === 3 ? H(a, o) : co(q, a, o, e === 4 ? "cubic" : "lanczos");
				try {
					e === 3 && t.drawImage(q.image, 0, 0, a, o), Q[e] = await Po(t.canvas);
				} finally {
					U(t);
				}
			}
			J = new File([f], "studio-" + a + "x" + o + ".png", { type: "image/png" }), zo = URL.createObjectURL(J), Lo.href = zo, Lo.download = J.name, Io.src = zo, await Io.decode(), Wo = await qo(J), G("original").textContent = J.name + "　" + J.size.toLocaleString() + " B\n" + (Y === 1 ? "原本と出力　" + Yo(q.image, Io) : "原本と出力は寸法が異なります。"), Ro[1].nextElementSibling.textContent = Y < 1 ? "無加工・面積平均" : Y > 1 ? "無加工・工房の拡大" : "無加工 PNG", G("work").hidden = !1, G("status").textContent = "比較の準備ができました。";
		} catch (e) {
			es(), G("status").textContent = String(e);
		} finally {
			Ko(!1), $o();
		}
	}
}
K("source").onchange = () => {
	let e = K("source").files?.[0];
	K("source").value = "", e && ts(e);
}, G("sample").onclick = async () => {
	try {
		let e = await fetch("detail.png");
		await ts(new File([await e.blob()], "detail.png", { type: "image/png" }), !0);
	} catch {
		G("status").textContent = "試験画像を取得できません。";
	}
};
for (let e of G("size").querySelectorAll("button")) e.onclick = () => {
	Y = Number(e.dataset.value), ts();
};
for (let e of G("zoom").querySelectorAll("button")) e.onclick = () => {
	X = Number(e.dataset.value), Go("zoom", X), $o();
};
G("share").onclick = async () => {
	if (J) try {
		if (!navigator.canShare?.({ files: [J] })) throw Error();
		await navigator.share({ files: [J] });
	} catch {
		G("notice").textContent = "共有を中止したか、非対応の環境です。ダウンロードまたは長押しも使えます。";
	}
}, K("saved").onchange = async () => {
	let e = K("saved").files?.[0];
	if (K("saved").value = "", e && J) {
		Ko(!0);
		try {
			if (e.size > 4e7) throw Error("40 MB以内で比較してください");
			let t = await qo(e) === Wo, n = await Jo(e, (e) => e.naturalWidth + " × " + e.naturalHeight + " px　" + Yo(Io, e));
			Uo.push(G("route").value + "（自己申告） " + e.type + "　SHA-256 " + (t ? "一致" : "相違") + "　" + n), G("results").textContent = Uo.join("\n"), G("notice").textContent = "";
		} catch (e) {
			G("notice").textContent = String(e);
		} finally {
			Ko(!1), G("summary").hidden = !0;
		}
	}
}, G("copy").onclick = async () => {
	let e = [
		"作品紹介画像工房　画質試験",
		G("meta").textContent,
		G("original").textContent,
		"出力 SHA-256 " + Wo,
		"保存後の再読込（未記載の経路は未確認）",
		...Uo
	].join("\n");
	try {
		await navigator.clipboard.writeText(e), G("notice").textContent = "コピーしました";
	} catch {
		let t = G("summary");
		t.hidden = !1, t.value = e, t.select(), G("notice").textContent = "選択した文章をコピーしてください。";
	}
}, window.onresize = () => void $o(), window.onpagehide = (e) => {
	e.persisted || es();
};
