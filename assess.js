// Full assessment. Scoring: Yes 1, Partly 0.5, No and Don't know 0. Critical checks count three times.
const D = window.PDG;
const POINTS = { "Yes": 1, "Partly": .5, "No": 0, "Don't know": 0 };
const CHOICES = [...Object.keys(POINTS), "Not applicable"];
let S = { project: "", assessor: "", cats: [], acts: [], basis: [], reply: {}, note: {} }, step = 0;

const matches = (when, a) => Object.entries(when).every(([f, ok]) => [].concat(a[f] || []).some(v => ok.includes(v)));

function sections() {
  const out = [];
  for (const n of S.cats) {
    const c = D.cats[n], status = c.checked === "yes" ? "Source located" : "Citation still to be verified";
    out.push({ title: n, caption: `${c.law} · ${status}`, qs: c.questions.map(([q, x], i) => ({ id: `c|${n}|${i}`, q, x, src: c.law })) });
  }
  for (const n of S.acts)
    out.push({ title: n, caption: "Good practice. Check the law for this use.", qs: D.acts[n].questions.map(([q, x], i) => ({ id: `a|${n}|${i}`, q, x, src: "Good practice" })) });
  if (S.cats.length) {
    const sharing = [];
    if (S.acts.includes("Share with a private party or researcher")) sharing.push("vendor", "department", "fiduciary");
    if (S.acts.includes("Store or process outside India")) sharing.push("abroad");
    const scope = { personal: "yes", basis: S.basis, sharing,
      data: S.cats.includes("Children under 18") ? ["children"] : [],
      decisions: S.acts.includes("Automated eligibility, scoring or profiling") ? "yes" : "no",
      purpose: S.acts.includes("Train or fine-tune an AI model") ? "ai_training" : "function" };
    const core = D.controls.filter(c => matches(c.when, scope));
    for (const d of new Set(core.map(c => c.domain)))
      out.push({ title: d, caption: "Core DPDP checks", qs: core.filter(c => c.domain === d).map(c => ({ id: c.id, q: c.question, x: c.critical, src: c.cite || "Good practice" })) });
  }
  return out;
}

function results(secs) {
  const all = secs.flatMap(s => s.qs.map(q => ({ t: s.title, ...q })));
  const scored = all.filter(q => S.reply[q.id] !== "Not applicable");
  const w = q => q.x ? 3 : 1, total = scored.reduce((n, q) => n + w(q), 0);
  const score = total ? Math.round(100 * scored.reduce((n, q) => n + w(q) * (POINTS[S.reply[q.id]] || 0), 0) / total) : 0;
  const gaps = scored.filter(q => S.reply[q.id] !== "Yes").sort((a, b) => b.x - a.x);
  const critical = gaps.filter(q => q.x).length, done = all.filter(q => S.reply[q.id]).length;
  const verdict = done < all.length ? "Incomplete assessment" : critical ? "Not ready: critical gaps" : score >= 85 ? "Largely in place" : score >= 60 ? "Partly in place" : "Early stage";
  return { all, score, gaps, critical, done, verdict };
}

function reportHtml(r) {
  const rows = r.gaps.map(q => `<tr><td>${q.x ? "Fix now" : "Improve"}</td><td>${esc(q.t)}</td><td>${esc(q.q)}<br><small>${esc(q.src)}</small></td><td>${esc(S.reply[q.id] || "Not answered")}<br><small>${esc(S.note[q.id])}</small></td></tr>`).join("");
  const unverified = S.cats.filter(n => D.cats[n].checked !== "yes");
  return `<!doctype html><meta charset='utf-8'><title>Data readiness report</title><style>${D.reportCss}</style><h1>Public Data Readiness Report</h1><p>${esc(S.project || "Unnamed project")} · ${esc(S.assessor || "assessor not stated")} · ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p><div class='verdict'>${r.verdict}</div><p>Readiness ${r.score}% · ${r.done}/${r.all.length} answered · ${r.critical} critical gaps</p><p><b>Data:</b> ${esc(S.cats.join(", "))}<br><b>Uses:</b> ${esc(S.acts.join(", ") || "none stated")}</p><h2>Open items</h2><table><tr><th>Priority</th><th>Area</th><th>Check</th><th>Answer</th></tr>${rows}</table><h2>Review status</h2><p>Citations still to be verified: ${esc(unverified.join(", ") || "none flagged among selected data types")}. Not yet reviewed by a lawyer. Self-reported answers. Weights are the author's judgement. Not legal advice or certification.</p>`;
}

const tick = (group, value, label) => `<label class="tick"><input type="checkbox" data-g="${group}" value="${esc(value)}"${S[group].includes(value) ? " checked" : ""}> ${esc(label)}</label>`;

function draw(toTop) {
  const secs = sections(), steps = ["Project profile", ...secs.map(s => s.title), "Report"];
  step = Math.min(step, steps.length - 1);
  const r = results(secs);
  let h = `<div class="layout"><aside>${steps.map((t, i) => {
    const done = i > 0 && i <= secs.length && secs[i - 1].qs.every(q => S.reply[q.id]);
    return `<button type="button" data-step="${i}"${i === step ? ' aria-current="step"' : ""}>${done ? "✓ " : ""}${esc(t)}</button>`; }).join("")}</aside><section>
  <p class="muted">Step ${step + 1} of ${steps.length} · ${r.done} of ${r.all.length} checks answered</p><progress max="${steps.length - 1 || 1}" value="${step}"></progress>`;
  if (step === 0) {
    const groups = [...new Set(Object.values(D.cats).map(c => c.group))];
    h += `<h2>Tell us about the data</h2><label>Resume a saved assessment<input type="file" id="resume" accept=".json"></label>
    <div class="two"><label>Project or dataset<input data-f="project" value="${esc(S.project)}"></label><label>Assessed by<input data-f="assessor" value="${esc(S.assessor)}"></label></div>
    <div class="card"><b>What's in the data?</b> Pick everything that applies.${groups.map(g => `<fieldset><legend>${esc(g)}</legend>${Object.values(D.cats).filter(c => c.group === g).map(c => tick("cats", c.name, c.name)).join("")}</fieldset>`).join("")}</div>
    <div class="card"><fieldset><legend>What will you do with it?</legend>${Object.keys(D.acts).map(n => tick("acts", n, n)).join("")}</fieldset><fieldset><legend>Lawful basis relied on</legend>${Object.entries(D.bases).map(([k, v]) => tick("basis", k, v)).join("")}</fieldset></div>`;
  } else if (step <= secs.length) {
    const s = secs[step - 1];
    h += `<h2>${esc(s.title)}</h2><p class="muted">${esc(s.caption)}</p>` + s.qs.map((q, n) => `<fieldset class="card"><legend class="sr">${esc(q.q)}</legend><p><b>${n + 1}. ${esc(q.q)}</b>${q.x ? ' <span class="tag bad">Critical</span>' : ""}<br><span class="muted">${esc(q.src)}</span></p><div class="choices">${CHOICES.map(c => `<label><input type="radio" name="${esc(q.id)}" value="${esc(c)}"${S.reply[q.id] === c ? " checked" : ""}> ${c}</label>`).join("")}</div><input data-note="${esc(q.id)}" placeholder="Evidence or note" aria-label="Evidence or note" value="${esc(S.note[q.id])}"></fieldset>`).join("");
  } else if (!S.cats.length) h += `<p class="notice">Choose at least one kind of data in Project profile.</p>`;
  else h += `<h2>Your report</h2><p class="notice ${r.critical ? "bad" : "good"}">${r.verdict}</p>
    <div class="stats"><div><b>${r.score}%</b>Readiness</div><div><b>${r.done}/${r.all.length}</b>Answered</div><div><b>${r.critical}</b>Critical gaps</div></div>
    ${secs.map(s => `<p>${esc(s.title)}: ${s.qs.filter(q => S.reply[q.id] === "Yes").length} of ${s.qs.length} fully in place</p><progress max="${s.qs.length}" value="${s.qs.filter(q => S.reply[q.id]).length}"></progress>`).join("")}
    <div class="row"><button type="button" class="main" id="dl">Download report</button><button type="button" id="keep">Save progress</button></div>`;
  h += `<div class="row between">${step ? `<button type="button" data-step="${step - 1}">Back</button>` : "<span></span>"}${step < steps.length - 1 ? `<button type="button" class="main" data-step="${step + 1}"${S.cats.length ? "" : " disabled"}>Save and continue</button>` : ""}</div></section></div>`;
  const y = scrollY; $("app").innerHTML = h; if (toTop) scrollTo(0, 0); else scrollTo(0, y);
}

// A saved file is only trusted for the fields this page knows.
function restore(data) {
  for (const [k, v] of Object.entries(data)) {
    if (k.startsWith("fq:") && CHOICES.includes(v)) S.reply[k.slice(3)] = v;
    else if (k.startsWith("fn:") && typeof v === "string") S.note[k.slice(3)] = v;
    else if (k === "fp:project") S.project = String(v);
    else if (k === "fp:assessor") S.assessor = String(v);
    else if (k.startsWith("cat:") && Array.isArray(v)) S.cats.push(...v.filter(n => D.cats[n] && !S.cats.includes(n)));
    else if (k === "acts" && Array.isArray(v)) S.acts = v.filter(n => D.acts[n]);
    else if (k === "fbasis" && Array.isArray(v)) S.basis = v.filter(n => D.bases[n]);
  }
}
function saved() {
  const o = { "fp:project": S.project, "fp:assessor": S.assessor, acts: S.acts, fbasis: S.basis };
  for (const n of S.cats) (o["cat:" + D.cats[n].group] ||= []).push(n);
  for (const [k, v] of Object.entries(S.reply)) o["fq:" + k] = v;
  for (const [k, v] of Object.entries(S.note)) if (v) o["fn:" + k] = v;
  return JSON.stringify(o, null, 1);
}

$("app").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.step !== undefined) { step = +b.dataset.step; draw(true); }
  if (b.id === "dl") save("readiness_report.html", reportHtml(results(sections())), "text/html");
  if (b.id === "keep") save("assessment.json", saved(), "application/json");
});
$("app").addEventListener("input", e => {
  if (e.target.dataset.f) S[e.target.dataset.f] = e.target.value;
  if (e.target.dataset.note) S.note[e.target.dataset.note] = e.target.value;
});
$("app").addEventListener("change", e => {
  const t = e.target;
  if (t.id === "resume") { t.files[0]?.text().then(x => { try { restore(JSON.parse(x)); draw(); } catch { alert("That file couldn't be read."); } }); return; }
  if (t.dataset.g) { const g = t.dataset.g; S[g] = t.checked ? [...S[g], t.value] : S[g].filter(v => v !== t.value); draw(); }
  else if (t.type === "radio") { S.reply[t.name] = t.value; const v = t.value, n = t.name; draw(); [...document.getElementsByName(n)].find(x => x.value === v)?.focus({ preventScroll: true }); }
});
draw();
