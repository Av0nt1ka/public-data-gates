
const D = window.PDG.journey;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const OWN = 'Build your own';
const CHOICES = ['Yes', 'Partly', 'No', "Don't know", 'Not applicable'];
const LABEL = {pass: 'Clear', hold: 'Open items', block: 'Stopped', skip: 'Not needed', wait: 'Waiting'};
const state = {name: Object.keys(D.examples)[0], profile: {}, replies: {}, gate: 0, at: -1, shown: -1, tab: 'law', timer: null};

const matches = (when, p) => Object.entries(when).every(([k, allowed]) => [].concat(p[k] || []).some(v => allowed.includes(v)));
const controlsFor = g => D.controls.filter(c => g.domains.includes(c.domain) && matches(c.when, state.profile));
const reply = c => state.replies[c.id];
function status(g) {
  const list = controlsFor(g);
  if (!list.length) return 'skip';
  if (list.some(c => c.critical && (reply(c) === 'No' || reply(c) === "Don't know" || !reply(c)))) return 'block';
  return list.every(c => reply(c) === 'Yes' || reply(c) === 'Not applicable') ? 'pass' : 'hold';
}
const stopAt = () => D.gates.findIndex(g => status(g) === 'block');

function load(name) {
  clearTimeout(state.timer);
  state.name = name; state.at = -1; state.shown = -1; state.gate = 0;
  const ex = D.examples[name];
  if (!ex) { state.profile = {personal: 'yes', data: ['contact']}; state.replies = {}; }
  else {
    state.profile = JSON.parse(JSON.stringify(ex.profile));
    state.replies = Object.fromEntries(D.controls.map(c => [c.id, ex.replies[c.id] || 'Yes']));
  }
  render();
}

const TRAVEL = 620, REST = 260;
function run() {
  clearTimeout(state.timer);
  const stop = stopAt(), end = stop < 0 ? D.gates.length - 1 : stop;
  const step = i => {
    state.at = i; render();
    state.timer = setTimeout(() => {
      state.shown = i; state.gate = i; render();
      if (i < end) state.timer = setTimeout(() => step(i + 1), REST);
    }, i ? TRAVEL : 250);
  };
  state.at = 0; state.shown = -1; state.gate = 0; render();
  step(0);
}

function top_() {
  $('top').innerHTML = '<span class="label">Send:</span>' +
    [...Object.keys(D.examples), OWN].map(n => `<button data-ex="${esc(n)}" class="${n === state.name ? 'on' : ''}">${esc(n)}</button>`).join('') +
    '<button class="run" data-run="1">&#9654; Run</button>';
  if (state.name !== OWN) {
    $('intro').innerHTML = `<p class="about">${esc(D.examples[state.name].about)} The answers are invented, so change any of them and run it again.</p>`;
    return;
  }
  $('intro').innerHTML = '<div class="builder">' + D.questions.map(q => `<div><b>${esc(q.label)}</b>` +
    Object.entries(q.options).map(([k, v]) => `<button data-q="${q.id}" data-v="${k}" class="${[].concat(state.profile[q.id] || []).includes(k) ? 'on' : ''}">${esc(v)}</button>`).join('') + '</div>').join('') + '</div>';
}

function track() {
  const n = D.gates.length, t = $('track');
  if (!t.children.length) t.innerHTML = '<div class="rail"><div class="fill" id="fill"></div></div>' +
    D.gates.map((g, i) => `<button class="gate wait" data-gate="${i}"><span class="dot">${i + 1}</span><b>${g.name}</b><small>Waiting</small></button>`).join('') +
    '<div class="parcel" id="parcel">Dataset</div>';
  // the gates stay on the page and only change class, so colours fade instead of blinking
  const stop = stopAt();
  t.querySelectorAll('.gate').forEach((el, i) => {
    const s = status(D.gates[i]), cls = i <= state.shown ? s : 'wait';
    const mark = cls === 'wait' ? i + 1 : {pass: '\u2713', block: '\u2715', hold: '!', skip: '\u2013'}[cls];
    el.className = `gate ${cls}` + (i === state.gate ? ' sel' : '');
    el.querySelector('.dot').textContent = mark;
    el.querySelector('small').textContent = LABEL[cls];
  });
  const at = Math.max(state.at, 0), parcel = $('parcel');
  parcel.style.left = `calc(20px + (100% - 40px) * ${(at + .5) / n})`;
  $('fill').style.transform = `scaleX(${at / (n - 1)})`;
  parcel.classList.toggle('stop', state.shown >= 0 && state.shown === stop);
  parcel.classList.toggle('done', stop < 0 && state.shown === n - 1);
  // on narrow screens, keep the parcel in view
  const sc = t.parentElement;
  if (state.at >= 0 && sc.scrollWidth > sc.clientWidth) sc.scrollTo({left: t.scrollWidth * (at + .5) / n - sc.clientWidth / 2, behavior: 'smooth'});
}

function verdict() {
  const v = $('verdict'), stop = stopAt();
  const finished = state.shown >= 0 && (state.shown === stop || (stop < 0 && state.shown === D.gates.length - 1));
  const gaps = D.gates.flatMap(controlsFor).filter(c => !['Yes', 'Not applicable'].includes(reply(c)));
  let cls = '', head = 'Ready when you are', text = 'Press Run and watch where the dataset gets through, and where it doesn\'t.';
  if (finished && stop >= 0) { cls = 'block'; head = `Stopped at ${D.gates[stop].name}`; text = `A critical check isn't met. ${gaps.length} item${gaps.length === 1 ? '' : 's'} open across the whole route. Fix the critical ones below and run it again.`; }
  else if (finished && gaps.length) { cls = 'hold'; head = 'Through, with open items'; text = `No critical stop, but ${gaps.length} item${gaps.length === 1 ? ' is' : 's are'} still open. Someone should own each one.`; }
  else if (finished) { cls = 'pass'; head = 'Cleared'; text = 'Every check that applies is answered yes. That rests on the answers being true.'; }
  v.className = 'verdict ' + cls;
  v.innerHTML = `<h2>${head}</h2><p>${text}</p>${finished ? '<button data-report="1">Download report</button>' : ''}`;
}

function detail() {
  const g = D.gates[state.gate], list = controlsFor(g);
  $('checks').innerHTML = `<h3>Gate ${state.gate + 1}. ${g.ask}</h3>` + (list.length ? list.map(c => {
    const r = reply(c), open = r && r !== 'Yes' && r !== 'Not applicable';
    return `<div class="check"><p>${esc(c.question)}</p><div class="meta">${c.critical ? '<span class="tag">Critical</span>' : ''}${esc(c.law ? c.cite : 'Good practice, not a legal duty')}</div>` +
      `<div class="seg">${CHOICES.map(v => `<button data-c="${c.id}" data-v="${v}" class="${r === v ? 'on' : ''}">${v}</button>`).join('')}</div>` +
      (open ? `<div class="fix ${c.critical && r !== 'Partly' ? 'bad' : ''}">${esc(c.fix)}</div>` : '') + '</div>';
  }).join('') : '<p class="note">Nothing at this gate applies to this dataset.</p>');

  const rules = g.rules.filter(r => matches(r.when, state.profile));
  const tabs = `<div class="tabs"><button data-tab="law" class="${state.tab === 'law' ? 'on' : ''}">India</button><button data-tab="world" class="${state.tab === 'world' ? 'on' : ''}">EU and Singapore</button></div>`;
  const body = state.tab === 'law'
    ? (rules.map(r => `<div class="card"><div class="kind">${esc(r.kind)}${r.cite ? ' · ' + esc(r.cite) : ''}</div><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p>` +
        (r.ask ? `<div class="sub">Ask</div><ul>${r.ask.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : '') +
        (r.evidence ? `<div class="sub">Keep as evidence</div><ul>${r.evidence.map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : '') +
        (r.penalty ? `<div class="sub">${esc(r.penalty)}</div>` : '') + '</div>').join('') || '<p class="note">No specific note for this dataset here.</p>') +
      '<p class="note">Most of these duties apply from 13 May 2027. A draft, not legal advice.</p>'
    : `<div class="card"><div class="kind">European Union · GDPR</div><p>${esc(g.eu)}</p></div>` +
      `<div class="card"><div class="kind">Singapore · PDPA</div><p>${esc(g.sg)}</p></div>` +
      '<p class="note"><b>Read this first:</b> the PDPA does not apply to Singapore\'s public agencies. They follow the Public Sector (Governance) Act 2018 and government rules. The notes above show the private sector standard. These are short summaries, so check the text before citing.</p>';
  $('side').innerHTML = tabs + body;
}

function report() {
  const rows = D.gates.map((g, i) => `<h2>${i + 1}. ${g.name}: ${LABEL[status(g)]}</h2><table>` + controlsFor(g).map(c =>
    `<tr><td>${esc(c.question)}<br><small>${esc(c.cite || 'Good practice')}</small></td><td>${esc(reply(c) || 'Not answered')}</td><td>${['Yes', 'Not applicable'].includes(reply(c)) ? '' : esc(c.fix)}</td></tr>`).join('') + '</table>').join('');
  const html = `<!doctype html><meta charset="utf-8"><title>Dataset journey report</title><style>body{font:14px/1.5 system-ui,sans-serif;max-width:860px;margin:36px auto;padding:0 20px;color:#2E1C18}h1,h2{font-family:Georgia,serif}h2{margin-top:28px;border-bottom:2px solid #2E1C18}table{width:100%;border-collapse:collapse}td{border-bottom:1px solid #ddd;padding:7px;vertical-align:top;width:40%}td+td{width:15%}td+td+td{width:45%}small{color:#6E5A50}</style>
<h1>Dataset journey report</h1><p>${esc(state.name)} · ${new Date().toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'})}</p><p><b>${$('verdict').querySelector('h2').textContent}</b></p>${rows}<p><small>Self-reported answers. A learning tool, not legal advice or certification. Built with AI assistance.</small></p>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], {type: 'text/html'})); a.download = 'dataset_journey_report.html';
  document.body.appendChild(a); a.click(); a.remove();
}

function fade(el) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }
function render() {
  const key = state.name + state.gate, tabKey = key + state.tab;
  const scroll = $('checks').scrollTop, moved = render.key !== key, swapped = render.tabKey !== tabKey;
  top_(); track(); verdict(); detail();
  $('checks').scrollTop = moved ? 0 : scroll;
  if (moved) fade($('checks'));
  if (swapped) fade($('side'));
  render.key = key; render.tabKey = tabKey;
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.ex) load(d.ex);
  else if (d.run) run();
  else if (d.gate) { clearTimeout(state.timer); state.shown = state.at; state.gate = +d.gate; render(); }
  else if (d.c) { state.replies[d.c] = d.v; render(); }
  else if (d.tab) { state.tab = d.tab; render(); }
  else if (d.report) report();
  else if (d.q) {
    const q = D.questions.find(x => x.id === d.q);
    if (q.multi) { const cur = [].concat(state.profile[d.q] || []); state.profile[d.q] = cur.includes(d.v) ? cur.filter(v => v !== d.v) : [...cur, d.v]; }
    else state.profile[d.q] = d.v;
    state.at = -1; state.shown = -1; render();
  }
});
load(state.name);
