// Dataset scanner. Everything happens in your browser; nothing is uploaded.
const VD = ["0123456789","1234067895","2340178956","3401289567","4012395678","5987604321","6598710432","7659821043","8765932104","9876543210"];
const VP = ["0123456789","1576283094","5803796142","8916043527","9453126870","4286573901","2793806415","7046913258"];
const verhoeff = n => [...n].reverse().reduce((c, d, i) => +VD[c][+VP[i % 8][+d]], 0) === 0;
const aadhaar = v => { v = v.replace(/[ -]/g, ""); return /^[2-9]\d{11}$/.test(v) && verhoeff(v); };
const VALUE_TESTS = {
  "Aadhaar number": aadhaar,
  "PAN": v => /^[A-Z]{3}[ABCFGHLJPT][A-Z]\d{4}[A-Z]$/.test(v),
  "Mobile number": v => /^(\+91[ -]?)?[6-9]\d{9}$/.test(v),
  "Email": v => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v),
};
// [category, tier, words to look for in the column name]
const NAME_TESTS = [
  ["Aadhaar number", "Direct identifier", "aadhaar aadhar uid"],
  ["Name", "Direct identifier", "name"],
  ["Address", "Direct identifier", "address"],
  ["Account or scheme ID", "Direct identifier", "account ifsc ration voter passport beneficiary"],
  ["Mobile number", "Direct identifier", "mobile phone"],
  ["Email", "Direct identifier", "email"],
  ["Age or birth date", "Quasi-identifier", "age dob birth"],
  ["Gender", "Quasi-identifier", "gender sex"],
  ["Location", "Quasi-identifier", "pincode pin village ward block district"],
  ["Caste or religion", "High harm", "caste religion tribe category"],
  ["Health", "High harm", "health disease disability diagnosis hiv pregnan"],
  ["Money", "High harm", "income salary bpl pension loan"],
];
const NEEDS = {
  "Direct identifier": "Mask or tokenise before this leaves the source. Restrict access to named roles.",
  "Quasi-identifier": "Band or generalise it. Combined with other fields it can single people out.",
  "High harm": "Justify why it's needed. Restrict access and check for discriminatory use.",
  "Not flagged": "A person still needs to confirm this.",
};
function classify(name, values) {
  const sample = values.filter(v => v !== "").slice(0, 500).map(v => v.trim());
  for (const [cat, test] of Object.entries(VALUE_TESTS))
    if (sample.length && sample.filter(test).length / sample.length > .6) return [cat, "Direct identifier", "values match the pattern"];
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase(), tokens = words.split(/[^a-z]+/);
  for (const [cat, tier, keys] of NAME_TESTS)
    if (keys.split(" ").some(k => tokens.includes(k) || (k.length > 4 && words.includes(k)))) return [cat, tier, "column name"];
  return ["Unclassified", "Not flagged", "nothing matched"];
}
function parseCSV(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); cell = ""; if (row.some(x => x !== "")) rows.push(row); row = []; }
    else cell += c;
  }
  row.push(cell); if (row.some(x => x !== "")) rows.push(row);
  return rows;
}
function sample() {
  let seed = 7; const r = n => (seed = seed * 16807 % 2147483647) % n;
  const aad = () => { for (;;) { let n = String(2 + r(8)); for (let i = 0; i < 11; i++) n += r(10); if (verhoeff(n)) return n; } };
  const rows = [["beneficiary_name", "id_no", "age", "gender", "pincode", "monthly_income", "scheme"]];
  for (let i = 0; i < 200; i++) rows.push([`Person ${i}`, aad(), String(60 + r(31)), "FM"[r(2)], ["560001", "560002", "560003"][r(3)], String(1000 + 500 * r(16)), "Pension"]);
  return rows;
}

let cols = [], data = [], found = [], chosen = [], memo = "";
function load(rows) {
  if (rows.length < 2) { $("app").innerHTML = '<p class="notice">That file has no rows.</p>'; return; }
  cols = rows[0]; data = rows.slice(1);
  found = cols.map((c, i) => classify(c, data.map(r => r[i] ?? "")));
  chosen = cols.map((_, i) => i).filter(i => found[i][1] === "Quasi-identifier");
  draw();
}
function draw() {
  let k = null, alone = null, risk = "";
  if (chosen.length) {
    const groups = new Map();
    for (const r of data) { const key = JSON.stringify(chosen.map(i => r[i] ?? "")); groups.set(key, (groups.get(key) || 0) + 1); }
    let min = Infinity; alone = 0;
    for (const n of groups.values()) { if (n < min) min = n; if (n === 1) alone++; }
    k = min;
    risk = `<div class="stats"><div><b>${k}</b>Smallest group (k)</div><div><b>${alone} of ${data.length}</b>People unique on these fields</div></div><p class="muted">k is the size of the smallest group sharing the same values. k = 1 means someone stands alone. Assumes one row per person. A higher k lowers the risk but doesn't remove it.</p>`;
  }
  const direct = found.filter(f => f[1] === "Direct identifier").length;
  const verdict = direct ? `Don't share as it is: ${direct} direct identifier column(s).` : k !== null && k < 5 ? `Don't share as it is: smallest group is ${k}. The threshold of 5 is our choice, not law.` : "No obvious blocker. A person still has to review it.";
  const md = s => String(s).replace(/\|/g, "\\|");
  memo = `# Dataset scan\n\n${verdict}\n\nRows: ${data.length}\n\n## Re-identification\n${chosen.length ? `Fields combined: ${chosen.map(i => cols[i]).join(", ")}. Smallest group: ${k}. Unique rows: ${alone}.` : "Not measured."}\n\n## Columns\n| Column | Category | Tier | Required |\n|---|---|---|---|\n${cols.map((c, i) => `| ${md(c)} | ${found[i][0]} | ${found[i][1]} | ${NEEDS[found[i][1]]} |`).join("\n")}\n\nAutomated suggestions from column names and patterns. Not legal advice.\n`;
  $("app").innerHTML = `<h2>1. Check the classification</h2><div class="scroll"><table><tr><th>Column</th><th>Category</th><th>Tier</th><th>Why</th></tr>${cols.map((c, i) => `<tr><td>${esc(c)}</td><td>${esc(found[i][0])}</td><td><select data-tier="${i}" aria-label="Tier for ${esc(c)}">${options(Object.keys(NEEDS), found[i][1])}</select></td><td>${found[i][2]}</td></tr>`).join("")}</table></div>
  <h2>2. Could someone be picked out?</h2><fieldset><legend>Combine these fields</legend>${cols.map((c, i) => `<label class="tick"><input type="checkbox" data-col="${i}"${chosen.includes(i) ? " checked" : ""}> ${esc(c)}</label>`).join("")}</fieldset>${risk}
  <h2>3. What's required</h2><div class="scroll"><table><tr><th>Column</th><th>Tier</th><th>Required</th></tr>${cols.map((c, i) => `<tr><td>${esc(c)}</td><td>${found[i][1]}</td><td>${NEEDS[found[i][1]]}</td></tr>`).join("")}</table></div>
  <p class="notice">${esc(verdict)}</p><button type="button" class="main" id="dl">Download report</button>`;
}
$("file").addEventListener("change", e => e.target.files[0]?.text().then(t => load(parseCSV(t))));
$("demo").addEventListener("click", () => load(sample()));
$("app").addEventListener("click", e => { if (e.target.id === "dl") save("dataset_scan.md", memo, "text/markdown"); });
$("app").addEventListener("change", e => {
  const d = e.target.dataset, y = scrollY;
  if (d.tier !== undefined) found[d.tier] = [found[d.tier][0], e.target.value, found[d.tier][2]];
  else if (d.col !== undefined) { const i = +d.col; chosen = e.target.checked ? [...chosen, i] : chosen.filter(x => x !== i); }
  else return;
  draw(); scrollTo(0, y);
});
