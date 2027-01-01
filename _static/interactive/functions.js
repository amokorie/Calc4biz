/* Reads a function that a person types, such as x^2 - 3x or sqrt(x). Nothing typed is ever run as code: the text becomes a small tree, and only this file evaluates the tree. */
const FN = { sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan };
const pow = (b, e) => { if (b < 0 && !Number.isInteger(e)) for (const q of [3, 5, 7, 9]) { const p = Math.round(e * q); if (Math.abs(e * q - p) < 1e-12) return (p % 2 ? -1 : 1) * Math.pow(-b, e); } return Math.pow(b, e); };
function parse(text) {
  const s = text.replace(/[\u2212\u2013]/g, "-").replace(/[\u00d7\u00b7]/g, "*").replace(/\u00f7/g, "/").replace(/\u00b2/g, "^2").replace(/\u00b3/g, "^3").replace(/\u221a/g, "sqrt").replace(/\u03c0/g, "pi").replace(/\*\*/g, "^").replace(/\[/g, "(").replace(/\]/g, ")").replace(/^\s*(?:y|[a-z]\s*\(\s*[a-z]\s*\))\s*=/i, "");
  const T = [], re = /\s*(?:(\d+\.?\d*|\.\d+)|(sqrt|cbrt|exp|ln|log|abs|sin|cos|tan|pi|e|[xtupq])|([-+*\/^()]))/giy; let i = 0, letter = null, m;
  if (!s.trim()) throw "Type a function, for example x^2 - 3x.";
  while (i < s.trimEnd().length) { re.lastIndex = i; m = re.exec(s); if (!m) { const c = s.slice(i).trim()[0]; throw c === "|" ? "Write abs(x) for the absolute value." : c === "," ? "Write numbers without a comma, for example 1000." : "I cannot read \u201c" + c + "\u201d. Use x, numbers, + - * / ^ and parentheses."; } i = re.lastIndex;
    if (m[1]) T.push({ n: +m[1] }); else if (m[3]) T.push({ o: m[3] }); else { const w = m[2].toLowerCase(); if (w === "pi") T.push({ n: Math.PI, c: "\u03c0" }); else if (w === "e") T.push({ n: Math.E, c: "e" }); else if (FN[w]) T.push({ f: w }); else { if (letter && letter !== w) throw "Use only one letter for the variable."; letter = w; T.push({ x: 1 }); } } }
  let k = 0; const is = o => k < T.length && T[k].o === o;
  const sum = () => { let a = prod(); while (is("+") || is("-")) { const o = T[k++].o; a = [o, a, prod()]; } return a; };
  const prod = () => { let a = sign(); for (;;) { if (is("*") || is("/")) { const o = T[k++].o; a = [o, a, sign()]; } else if (k < T.length && !is("+") && !is("-") && !is(")") && !is("^")) a = ["*", a, power()]; else return a; } };
  const sign = () => is("-") ? (k++, ["neg", sign()]) : is("+") ? (k++, sign()) : power();
  const power = () => { const a = atom(); if (is("^")) { k++; return ["^", a, sign()]; } return a; };
  const atom = () => { if (k >= T.length) throw "The function is not complete."; const t = T[k++]; if (t.n !== undefined || t.x) return t;
    if (t.f) { if (!is("(")) throw "Write parentheses after " + t.f + ", for example " + t.f + "(x)."; k++; const a = sum(); if (!is(")")) throw "A closing parenthesis is missing."; k++; return ["fn", t.f, a]; }
    if (t.o === "(") { const a = sum(); if (!is(")")) throw "A closing parenthesis is missing."; k++; return a; } throw t.o === ")" ? "There is an extra closing parenthesis." : "Something is missing before \u201c" + t.o + "\u201d."; };
  const a = sum(); if (k < T.length) throw is(")") ? "There is an extra closing parenthesis." : "I cannot read this function."; return a;
}
const N0 = n => ({ n }), isn = (a, v) => a.n === v && v !== undefined, konst = a => Array.isArray(a) ? a.slice(1).every(b => typeof b === "string" || konst(b)) : !a.x;
const add = (a, b) => isn(a, 0) ? b : isn(b, 0) ? a : ["+", a, b], sub = (a, b) => isn(b, 0) ? a : isn(a, 0) ? ["neg", b] : ["-", a, b], mul = (a, b) => isn(a, 0) || isn(b, 0) ? N0(0) : isn(a, 1) ? b : isn(b, 1) ? a : ["*", a, b], div = (a, b) => isn(a, 0) ? N0(0) : ["/", a, b];
function derive(a) {            // the rules of Sections 11.5 to 11.8
  if (konst(a)) return N0(0); if (a.x) return N0(1); const [o, u, w] = a;
  if (o === "neg") return sub(N0(0), derive(u)); if (o === "+") return add(derive(u), derive(w)); if (o === "-") return sub(derive(u), derive(w)); if (o === "*") return add(mul(derive(u), w), mul(u, derive(w)));
  if (o === "/") return konst(w) ? div(derive(u), w) : div(sub(mul(derive(u), w), mul(u, derive(w))), ["^", w, N0(2)]);
  if (o === "^") return konst(w) ? mul(mul(w, ["^", u, N0(calc(w)(0) - 1)]), derive(u)) : konst(u) ? mul(mul(["fn", "ln", u], a), derive(w)) : mul(a, add(mul(derive(w), ["fn", "ln", u]), div(mul(w, derive(u)), u)));
  const d = derive(w); return { sqrt: () => div(d, mul(N0(2), a)), cbrt: () => div(d, mul(N0(3), ["^", a, N0(2)])), ln: () => div(d, w), log: () => div(d, mul(w, N0(Math.LN10))), exp: () => mul(a, d), abs: () => mul(div(w, a), d), sin: () => mul(["fn", "cos", w], d), cos: () => mul(["neg", ["fn", "sin", w]], d), tan: () => div(d, ["^", ["fn", "cos", w], N0(2)]) }[u]();
}
function calc(a) { if (a.x) return x => x; if (!Array.isArray(a)) return () => a.n; if (a[0] === "fn") { const g = FN[a[1]], u = calc(a[2]); return x => g(u(x)); } const u = calc(a[1]); if (a[0] === "neg") return x => -u(x); const w = calc(a[2]);
  return { "+": x => u(x) + w(x), "-": x => u(x) - w(x), "*": x => u(x) * w(x), "/": x => u(x) / w(x), "^": x => pow(u(x), w(x)) }[a[0]]; }
const rank = a => !Array.isArray(a) ? 9 : { "+": 1, "-": 1, neg: 2, "*": 3, "/": 3, "^": 5, fn: 9 }[a[0]];
function show(a, v = "x") { const p = (b, r) => rank(b) < r ? "(" + show(b, v) + ")" : show(b, v); if (a.x) return v; if (!Array.isArray(a)) return a.c || String(a.n);
  const [o, u, w] = a; if (o === "fn") return (u === "sqrt" ? "\u221a" : u === "cbrt" ? "\u221b" : u) + "(" + show(w, v) + ")"; if (o === "neg") return "\u2212" + p(u, 3); if (o === "+") return show(u, v) + " + " + p(w, 2); if (o === "-") return show(u, v) + " \u2212 " + p(w, 2);
  if (o === "^") return p(u, 9) + "<sup>" + show(w, v) + "</sup>"; if (o === "/") return p(u, 3) + " / " + p(w, 4); const first = b => Array.isArray(b) && b[0] === "^" ? b[1] : b, tight = (u.n !== undefined && !u.c && first(w).n === undefined) || (rank(u) < 3 && rank(w) < 3); return p(u, 3) + (tight ? (Array.isArray(w) && w[0] === "fn" && w[1].length > 1 && w[1] !== "sqrt" && w[1] !== "cbrt" ? "\u00a0" : "") : " \u00b7 ") + p(w, 4); }
/* A typed function with its derivatives. Where the function has no value, f, d and dd give NaN. */
function makeF(text, v) { const a = parse(text), g = calc(a), ok = f => x => { const y = f(x); return Number.isFinite(y) ? y : NaN; }, f = ok(g), on = h => x => Number.isNaN(f(x)) ? NaN : h(x), A = derive(a), d = on(ok(calc(A))); let B = null; return { f, d, get dd() { const h = B || (B = ok(calc(derive(A)))); return x => Number.isNaN(d(x)) ? NaN : h(x); }, s: show(a, v) }; }
const integral = (f, a, b, n = 2000) => { if (a === b) return 0; const h = (b - a) / n, Y = []; for (let i = 0; i <= n; i++) Y.push(f(a + i * h)); if (Y.some(y => !Number.isFinite(y))) return NaN; const m = Y.map(Math.abs).sort((p, q) => p - q); if (m[n] > 1e4 * (m[n >> 1] + 1e-9) && m[n] > 1e3) return NaN; let S = Y[0] + Y[n]; for (let i = 1; i < n; i++) S += (i % 2 ? 4 : 2) * Y[i]; return S * h / 3; };
