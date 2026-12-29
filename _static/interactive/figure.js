/* The same small engine for every interactive figure. A figure gives its controls and one function draw(values). */
const NAVY = "#1f3a6b", RED = "#c00000", GREEN = "#1b7a3d", GOLD = "#b36b00", GREY = "#6b7690";
const num = (v, d = 2) => { let [w, p = ""] = Math.abs(v).toFixed(d).split("."); p = p.replace(/0+$/, ""); const s = w.replace(/\B(?=(\d{3})+$)/g, ",") + (p ? "." + p : ""); return (v < 0 && +(w + "." + (p || 0)) !== 0 ? "\u2212" : "") + s; };
const curve = (f, a, b, o = {}) => { const n = o.n || 240, x = [], y = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; x.push(t); y.push(f(t)); }
  return Object.assign({ x, y, mode: "lines", line: { color: o.color || NAVY, width: o.width || 3, dash: o.dash || "solid" }, name: o.name || "", showlegend: !!o.name, hovertemplate: "x = %{x:.2f}<br>height = %{y:.2f}<extra></extra>" }, o.more || {}); };
const line = (x, y, o = {}) => ({ x, y, mode: "lines", line: { color: o.color || GREY, width: o.width || 2, dash: o.dash || "solid" }, name: o.name || "", showlegend: !!o.name, hoverinfo: "skip", ...(o.more || {}) });
const dot = (x, y, o = {}) => ({ x: [].concat(x), y: [].concat(y), mode: "markers", marker: { size: o.size || 13, color: o.open ? "#ffffff" : (o.color || RED), line: { color: o.color || RED, width: 2.5 } }, name: o.name || "", showlegend: !!o.name, hovertemplate: "(%{x:.3f}, %{y:.3f})<extra></extra>", ...(o.more || {}) });
const fill = (x, y, color, o = {}) => ({ x, y, mode: "lines", fill: "toself", fillcolor: color, line: { width: o.width || 0, color: o.edge || color }, name: o.name || "", showlegend: !!o.name, hoverinfo: "skip", ...(o.more || {}) });
const between = (f, g, a, b, color, o = {}) => { const x = [], y = [], n = 120; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; x.push(t); y.push(f(t)); } for (let i = n; i >= 0; i--) { const t = a + (b - a) * i / n; x.push(t); y.push(g(t)); } return fill(x, y, color, o); };
const axis = (title, lo, hi, o = {}) => ({ title: { text: title, standoff: 6 }, range: [lo, hi], zeroline: true, zerolinecolor: "#333", zerolinewidth: 1.5, gridcolor: "#dfe3ea", ...o });
const second = (o = {}) => ({ xaxis: "x2", yaxis: "y2", ...o });
function figure(spec) {
  document.title = "Section " + spec.section + ": " + spec.title;
  const el = (t, a = {}, h) => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]); if (h !== undefined) e.innerHTML = h; return e; };
  document.body.append(el("h1", {}, spec.title)); const box = el("div", { class: "controls" }); document.body.append(box);
  const get = {}, show = {};
  for (const c of spec.controls) {
    const w = el("div", { class: "control" }); let e;
    if (c.options) { w.append(el("label", { for: c.id }, c.label)); e = el("select", { id: c.id }); c.options.forEach((t, i) => e.append(el("option", { value: i }, t))); w.append(e); get[c.id] = () => +e.value; e.addEventListener("change", () => { if (c.reset) c.reset(+e.value); draw(); }); }
    else if (c.check) { w.className = "control check"; const l = el("label", {}); e = el("input", { type: "checkbox", id: c.id }); l.append(e, " " + c.label); w.append(l); get[c.id] = () => e.checked; e.addEventListener("change", draw); }
    else { const L = c.list, l = el("label", { for: c.id }, c.label + ": "), o = el("output", { for: c.id }); l.append(o);
      e = el("input", { type: "range", id: c.id, min: L ? 0 : c.min, max: L ? L.length - 1 : c.max, step: L ? 1 : c.step }); e.value = L ? L.indexOf(c.value) : c.value; w.append(l, e);
      get[c.id] = () => L ? L[+e.value] : +e.value; show[c.id] = () => { const t = (c.format || (v => num(v, 3)))(get[c.id]()); o.textContent = t; e.setAttribute("aria-valuetext", t); }; e.addEventListener("input", draw); }
    box.append(w); }
  const plot = el("div", { id: "plot", role: "img", "aria-label": spec.about }), read = el("div", { id: "read", "aria-live": "polite" }); if (spec.height) plot.style.height = spec.height + "px";
  document.body.append(plot, read, el("p", { class: "about" }, spec.about + " Move a slider with the mouse, with a finger, or with the arrow keys."));
  function draw() {
    const v = {}; for (const k in get) v[k] = get[k](); for (const k in show) show[k]();
    const r = spec.draw(v); window.STATE = r.read; r.traces.forEach(t => { if (t.name) t.name += "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0"; });
    Plotly.react(plot, r.traces, { margin: { l: 58, r: 14, t: 30, b: innerWidth < 600 ? 100 : 78 }, font: { family: "Source Sans 3, Segoe UI, Arial, sans-serif", size: 15, color: "#1b2233" }, paper_bgcolor: "#fff", plot_bgcolor: "#fff", dragmode: false, hovermode: "closest", uirevision: "keep" + (v.f || 0), showlegend: true, legend: { orientation: "h", x: 0, yref: "container", y: 0, yanchor: "bottom", font: { size: 14 } }, ...r.layout },
      { responsive: true, displaylogo: false, displayModeBar: true, modeBarButtons: [["zoomIn2d", "zoomOut2d", "resetScale2d"]] });
    read.innerHTML = r.read.map(t => "<p>" + t + "</p>").join("");
    try { const F = window.frameElement, h = document.body.scrollHeight + 6; if (F && h > (F.offsetHeight || 0)) F.style.height = h + "px"; } catch (e) { }
  }
  window.SET = (o) => { for (const k in o) { const c = spec.controls.find(x => x.id === k), e = document.getElementById(k); if (c.check) e.checked = o[k]; else e.value = c.list ? c.list.indexOf(o[k]) : o[k]; if (!c.check && Math.abs((c.options ? +e.value : get[k]()) - o[k]) > 1e-9) throw k + " cannot be " + o[k]; } draw(); return window.STATE.join(" | ").replace(/<[^>]+>/g, ""); };
  draw();
}
