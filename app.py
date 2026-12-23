"""DPDP self-assessment. Run: python -m streamlit run app.py"""
from datetime import date
import pandas as pd
import streamlit as st
from engine import QUESTIONS, CHOICES, assess, evaluate, load, priority, here
import report

DETAILS = load("details.json")
SCENARIOS = load("scenarios.json")
KINDS = ["Legal requirement", "Needs legal review", "Proposed safeguard (not law)"]

st.set_page_config(page_title="Public sector DPDP self-assessment", layout="wide")
st.markdown("""<style>


[data-testid="stMetric"]{background:#fff;border:1px solid #E4E0D6;border-radius:12px;padding:14px 18px}
.stTabs [data-baseweb="tab"]{font-size:1.02rem;padding:0 18px}
</style>""", unsafe_allow_html=True)

days = max((date(2027, 5, 13) - date.today()).days, 0)
st.markdown(f"""<div class="hero"><h1>Is this public data project ready for DPDP?</h1>
<p>A self-assessment for government data and AI projects · {days} days to 13 May 2027 · Learning tool, not legal advice</p></div>""",
            unsafe_allow_html=True)

def load_scenario():
    preset = SCENARIOS[st.session_state.scenario]
    for q in QUESTIONS:
        st.session_state[q["id"]] = preset.get(q["id"], [] if q.get("multi") else None)

overview, scoping, checks, results, law = st.tabs(
    ["Case study", "1 · Scope", "2 · Assess", "3 · Results and report", "Legal findings"])

with overview:
    st.markdown((here / "case_study.md").read_text(encoding="utf-8"))
    st.divider()
    st.markdown((here / "learnings.md").read_text(encoding="utf-8"))

answers = {}
with scoping:
    a, b = st.columns(2)
    project = a.text_input("Project name", placeholder="e.g. Pension eligibility screening")
    assessor = b.text_input("Assessed by")
    st.selectbox("Start from a hypothetical scenario", list(SCENARIOS), key="scenario", on_change=load_scenario)
    cols = st.columns(2)
    for i, q in enumerate(QUESTIONS):
        keys = list(q["options"])
        with cols[i % 2].container(border=True):
            if q.get("multi"):
                answers[q["id"]] = st.multiselect(q["label"], keys, format_func=q["options"].get, key=q["id"])
            else:
                answers[q["id"]] = st.radio(q["label"], keys, format_func=q["options"].get, key=q["id"], index=None)

missing = [q["label"] for q in QUESTIONS if not answers[q["id"]]]
# read replies from session state so scores include answers given further down the page
replies = {k[2:]: v for k, v in st.session_state.items() if k.startswith("a:") and v}
notes = {k[2:]: v for k, v in st.session_state.items() if k.startswith("n:") and v}
result = evaluate(answers, replies)

# keep answers when a check is hidden by a scope change
for k in list(st.session_state):
    if k.startswith(("a:", "n:")):
        st.session_state[k] = st.session_state[k]

with checks:
    if missing:
        st.info(f"Answer all the scope questions first. {len(missing)} left.")
    elif not result["controls"]:
        st.success("On your answers this isn't personal data, so there are no checks to run. Test that claim under Legal findings.")
    else:
        total = len(result["controls"])
        st.progress(result["done"] / total, text=f"{result['done']} of {total} checks answered")
        for domain in result["domains"]:
            group = [c for c in result["controls"] if c["domain"] == domain]
            done = sum(c["id"] in replies for c in group)
            # the label must not change between reruns, or the section snaps shut
            with st.expander(f"{domain} ({len(group)} checks)"):
                st.caption(f"{done} answered")
                for c in group:
                    tag = ":red-badge[Critical] " if c["critical"] else ""
                    tag += ":blue-badge[Law]" if c["law"] else ":gray-badge[Good practice]"
                    st.markdown(f"{tag}\n\n**{c['question']}**")
                    if c["cite"]:
                        st.caption(c["cite"])
                    st.radio(c["question"], CHOICES, index=None, horizontal=True,
                             key="a:" + c["id"], label_visibility="collapsed")
                    st.text_input("Evidence or note", key="n:" + c["id"])
                    st.divider()

with results:
    if missing or not result["controls"]:
        st.info("Complete the scope and assessment to see results.")
    elif not result["done"]:
        st.info("Answer some checks under 2 · Assess.")
    else:
        show = lambda v: "n/a" if v is None else f"{v}%"
        st.subheader(result["verdict"])
        m = st.columns(4)
        m[0].metric("Overall readiness", show(result["overall"]))
        m[1].metric("Legal requirements", show(result["law"]))
        m[2].metric("Good practice", show(result["practice"]))
        m[3].metric("Critical gaps", len(result["critical"]))
        st.caption("Based only on your answers. Unanswered checks score zero. This isn't a certificate of compliance.")
        st.markdown("#### By area")
        for domain, value in result["domains"].items():
            st.progress((value or 0) / 100, text=f"{domain} · {show(value)}")
        st.markdown("#### Action plan")
        if result["gaps"]:
            st.dataframe(pd.DataFrame(
                [{"Priority": priority(c), "Area": c["domain"], "Action": c["fix"], "Source": c["cite"] or "Good practice"}
                 for c in result["gaps"]]), hide_index=True, width="stretch")
        scope = [(q["label"], ", ".join(q["options"][v] for v in (answers[q["id"]] if q.get("multi") else [answers[q["id"]]])))
                 for q in QUESTIONS]
        st.download_button("Download full report", report.build(project, assessor, scope, result, replies, notes),
                           "dpdp_readiness_report.html", "text/html", type="primary")
        st.caption("Open the file in your browser, press Ctrl+P and choose Save as PDF.")

with law:
    hits = assess(answers)
    for col, kind in zip(st.columns(3), KINDS):
        col.metric(kind, sum(r["kind"] == kind for r in hits))
    share = answers.get("sharing")
    label = {"department": "Another department", "vendor": "Vendor (processor)",
             "fiduciary": "Other body (own purposes)", "abroad": "Outside India"}
    dot = 'digraph { rankdir=LR; bgcolor="transparent"; node [shape=box, style="rounded,filled", fillcolor=white]; Citizen -> "Source" -> "Department" -> "Processing";'
    if answers.get("decisions") == "yes":
        dot += ' "Processing" -> "Decision" -> Citizen;'
    if share in label:
        dot += f' "Department" -> "{label[share]}";'
    st.graphviz_chart(dot + " }")
    for r in hits:
        info = DETAILS[r["title"]]
        with st.expander(f"{r['title']}  ·  {r['kind']}"):
            st.write(r["text"])
            if r["cite"]:
                st.caption(r["cite"])
            st.markdown("**Ask the department**\n" + "".join(f"\n- {x}" for x in info["ask"]))
            st.markdown("**Evidence to keep:** " + ", ".join(info["evidence"]))
            if info["penalty"]:
                st.markdown(f"**Maximum penalty under the Schedule:** {info['penalty']}")
