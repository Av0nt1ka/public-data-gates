"""Builds the downloadable HTML report. Open it in a browser and print to save a PDF."""
from datetime import date
from html import escape
from engine import priority

CSS = """body{font:15px/1.55 Georgia,serif;color:#2E1C18;max-width:860px;margin:40px auto;padding:0 24px}
h1,h2{font-family:system-ui,sans-serif;color:#2E1C18}h2{margin-top:36px;border-bottom:2px solid #2E1C18}
table{width:100%;border-collapse:collapse;font:13px system-ui,sans-serif}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:left;vertical-align:top}
.verdict{font:600 24px system-ui;background:#EDE2D0;border-left:6px solid #2E1C18;padding:16px 20px}
.bar{background:#e8e4da;height:10px;width:220px}.bar i{display:block;height:10px;background:#2E1C18}
small{color:#6E5A50}@media print{body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}tr{break-inside:avoid}}"""

pct = lambda v: "n/a" if v is None else f"{v}%"

def table(head, rows):
    cells = lambda tag, row: "".join(f"<{tag}>{x}</{tag}>" for x in row)
    return f"<table><tr>{cells('th', head)}</tr>" + "".join(f"<tr>{cells('td', r)}</tr>" for r in rows) + "</table>"

def build(project, assessor, scope, result, replies, notes):
    bars = [(escape(d), f'<div class="bar"><i style="width:{v or 0}%"></i></div>', pct(v))
            for d, v in result["domains"].items()]
    plan = [(priority(c), escape(c["domain"]), escape(c["fix"]), escape(c["cite"] or "Good practice"),
             escape(replies.get(c["id"], "Not answered"))) for c in result["gaps"]]
    full = [(escape(c["question"]) + f"<br><small>{escape(c['cite'] or 'Good practice')}</small>",
             escape(replies.get(c["id"], "Not answered")), escape(notes.get(c["id"], "")))
            for c in result["controls"]]
    return f"""<!doctype html><meta charset="utf-8"><title>DPDP readiness report</title><style>{CSS}</style>
<h1>DPDP readiness report</h1>
<p>{escape(project or "Unnamed project")}<br>Assessed by {escape(assessor or "not stated")} on {date.today():%d %B %Y}</p>
<div class="verdict">{result["verdict"]}</div>
<p>Overall <b>{pct(result["overall"])}</b> · Legal requirements <b>{pct(result["law"])}</b> · Good practice <b>{pct(result["practice"])}</b><br>
{result["done"]} of {len(result["controls"])} checks answered · {len(result["critical"])} critical gaps</p>
<p><small>Self-reported and unverified. A learning tool, not legal advice or a certificate of compliance.</small></p>
<h2>Scope</h2>{table(("Question", "Answer"), [(escape(q), escape(a)) for q, a in scope])}
<h2>By area</h2>{table(("Area", "", "Score"), bars)}
<h2>Action plan</h2>{table(("Priority", "Area", "Action", "Source", "Your answer"), plan) if plan else "<p>No gaps reported.</p>"}
<h2>Full record</h2>{table(("Check", "Answer", "Evidence or note"), full)}
<h2>Method</h2><p>Yes scores 1, Partly 0.5, No and Don't know 0. Critical checks count three times. Not applicable is left out.
Any open critical gap means "Not ready", whatever the percentage. Weights are the author's judgement, not the law's.</p>"""
