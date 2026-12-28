// Archive gateway. Our own labels, lowest to highest. The DPDP Act does not define these tiers.
const LEVELS = ["Public", "Internal", "Personal", "High risk personal", "Restricted"];
const ANSWERS = ["Yes", "No", "Don't know"];
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
// Returns [decision, reasons]. Anything unknown holds the move.
function check(d, now) {
  const block = [], hold = [], level = LEVELS.indexOf(d.label), personal = d.personal !== "No";
  if (LEVELS.indexOf(d.accepts) < level) block.push(`The destination accepts up to '${d.accepts}' but this is '${d.label}'.`);
  if (personal && level < LEVELS.indexOf("Personal")) block.push("It holds or may hold personal data but is labelled below 'Personal'.");
  if (personal) {
    for (const [k, n] of [["protected", "encryption or masking"], ["access", "role-based access"], ["logs", "access logging"]]) {
      if (d[k] === "No") block.push(`The destination has no ${n}.`);
      else if (d[k] !== "Yes") hold.push(`Confirm the destination has ${n}.`);
    }
    if (d.purpose_ok !== "Yes") hold.push("Show that the move fits the recorded purpose and lawful basis.");
  }
  if (d.metadata !== "Yes") hold.push("Check the metadata: file names, fields and logs can identify people too.");
  if (!d.owner.trim()) hold.push("Name an owner who is accountable after the move.");
  if (!d.dataset.trim()) hold.push("Name the dataset.");
  if (!(d.review > now)) hold.push("Set a future date to review retention.");
  if (level < LEVELS.indexOf(d.previous) && !d.why_lower.trim()) hold.push("The label was lowered. Record who decided and why.");
  return [block.length ? "BLOCK" : hold.length ? "HOLD" : "PASS", [...block, ...hold]];
}
// Each log entry includes the last one's fingerprint, so later edits show up.
async function seal(entry, previous) {
  const text = previous + JSON.stringify(entry, Object.keys(entry).sort());
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
}
const text = (k, label, type = "text", v = "") => `<label>${label}<input name="${k}" type="${type}" value="${v}"></label>`;
const pick = (k, label, list, v) => `<label>${label}<select name="${k}">${options(list, v)}</select></label>`;
$("app").innerHTML = `<form id="f"><div class="two"><div class="card"><h2>The dataset</h2>${text("dataset", "Dataset name")}${text("source", "Moving from")}${pick("previous", "Label it has now", LEVELS, "Personal")}${pick("label", "Label it will carry", LEVELS, "Personal")}${text("why_lower", "If lowering the label: who decided, and why?")}${pick("personal", "Personal data in it?", ANSWERS, "Don't know")}${pick("metadata", "Metadata checked for identifiers?", ANSWERS, "Don't know")}${pick("purpose_ok", "Move fits the purpose and lawful basis?", ANSWERS, "Don't know")}${text("review", "Retention review date", "date", today())}</div>
<div class="card"><h2>The destination</h2>${text("destination", "Moving to")}${text("owner", "Accountable owner there")}${pick("accepts", "Highest label it accepts", LEVELS, "Internal")}${pick("protected", "Encryption or masking?", ANSWERS, "Don't know")}${pick("access", "Role-based access?", ANSWERS, "Don't know")}${pick("logs", "Access logged and reviewed?", ANSWERS, "Don't know")}</div></div><button class="main">Run the gate</button></form><div id="out" aria-live="polite"></div>`;
const log = [];
$("f").addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const [decision, reasons] = check(d, today());
  const entry = { time: new Date().toISOString().slice(0, 19), decision, reasons, ...d };
  entry.seal = await seal(entry, log.length ? log[log.length - 1].seal : "");
  log.push(entry);
  $("out").innerHTML = `<p class="notice ${{ PASS: "good", HOLD: "wait", BLOCK: "bad" }[decision]}">${decision}: ${esc(d.dataset || "unnamed dataset")}</p><ul>${reasons.map(r => `<li>${esc(r)}</li>`).join("")}</ul><h2>Gate log</h2><div class="scroll"><table><tr><th>Time</th><th>Dataset</th><th>From</th><th>To</th><th>Decision</th><th>Seal</th></tr>${log.map(x => `<tr>${[x.time, x.dataset, x.source, x.destination, x.decision, x.seal].map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table></div><button type="button" id="dl">Download log</button>`;
  $("dl").onclick = () => save("gate_log.json", JSON.stringify(log, null, 1), "application/json");
});
