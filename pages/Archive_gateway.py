"""Archive gateway: a dataset must clear a gate before it moves to another archive."""
import hashlib
import json
from datetime import date, datetime
import streamlit as st

# Our own labels, lowest to highest. The DPDP Act does not define these tiers.
LEVELS = ["Public", "Internal", "Personal", "High risk personal", "Restricted"]
ANSWERS = ["Yes", "No", "Don't know"]

def check(d):
    """Return (decision, reasons). Anything unknown holds the move."""
    block, hold = [], []
    level = LEVELS.index(d["label"])
    personal = d["personal"] != "No"
    if LEVELS.index(d["accepts"]) < level:
        block.append(f"The destination accepts up to '{d['accepts']}' but this is '{d['label']}'.")
    if personal and level < LEVELS.index("Personal"):
        block.append("It holds or may hold personal data but is labelled below 'Personal'.")
    if personal:
        for key, name in [("protected", "encryption or masking"), ("access", "role-based access"), ("logs", "access logging")]:
            if d[key] == "No":
                block.append(f"The destination has no {name}.")
            elif d[key] != "Yes":
                hold.append(f"Confirm the destination has {name}.")
        if d["purpose_ok"] != "Yes":
            hold.append("Show that the move fits the recorded purpose and lawful basis.")
    if d["metadata"] != "Yes":
        hold.append("Check the metadata: file names, fields and logs can identify people too.")
    if not d["owner"].strip():
        hold.append("Name an owner who is accountable after the move.")
    if not d["dataset"].strip():
        hold.append("Name the dataset.")
    if d["review"] <= date.today():
        hold.append("Set a future date to review retention.")
    if level < LEVELS.index(d["previous"]) and not d["why_lower"].strip():
        hold.append("The label was lowered. Record who decided and why.")
    decision = "BLOCK" if block else "HOLD" if hold else "PASS"
    return decision, block + hold

def seal(entry, previous_hash):
    """Each log entry includes the last one's fingerprint, so later edits show up."""
    text = previous_hash + json.dumps(entry, sort_keys=True)
    return hashlib.sha256(text.encode()).hexdigest()[:16]

st.title("Archive gateway")
st.caption("No dataset moves until it clears the gate. A prototype using hypothetical data: don't enter real records.")
a, b = st.columns(2)
with a.container(border=True):
    st.subheader("The dataset")
    d = dict(dataset=st.text_input("Dataset name"),
             source=st.text_input("Moving from"),
             previous=st.selectbox("Label it has now", LEVELS, index=2),
             label=st.selectbox("Label it will carry", LEVELS, index=2),
             why_lower=st.text_input("If lowering the label: who decided, and why?"),
             personal=st.radio("Personal data in it?", ANSWERS, index=2, horizontal=True),
             metadata=st.radio("Metadata checked for identifiers?", ANSWERS, index=2, horizontal=True),
             purpose_ok=st.radio("Move fits the purpose and lawful basis?", ANSWERS, index=2, horizontal=True),
             review=st.date_input("Retention review date", date.today()))
with b.container(border=True):
    st.subheader("The destination")
    d.update(destination=st.text_input("Moving to"),
             owner=st.text_input("Accountable owner there"),
             accepts=st.selectbox("Highest label it accepts", LEVELS, index=1),
             protected=st.radio("Encryption or masking?", ANSWERS, index=2, horizontal=True),
             access=st.radio("Role-based access?", ANSWERS, index=2, horizontal=True),
             logs=st.radio("Access logged and reviewed?", ANSWERS, index=2, horizontal=True))

log = st.session_state.setdefault("log", [])
if st.button("Run the gate", type="primary"):
    decision, reasons = check(d)
    entry = dict(time=datetime.now().isoformat(timespec="seconds"), decision=decision, reasons=reasons, **d)
    entry["review"] = str(entry["review"])
    entry["seal"] = seal(entry, log[-1]["seal"] if log else "")
    log.append(entry)

if log:
    last = log[-1]
    show = {"PASS": st.success, "HOLD": st.warning, "BLOCK": st.error}[last["decision"]]
    show(f"{last['decision']}: {last['dataset'] or 'unnamed dataset'}")
    for reason in last["reasons"]:
        st.markdown(f"- {reason}")
    st.subheader("Gate log")
    st.dataframe([{k: e[k] for k in ("time", "dataset", "source", "destination", "decision", "seal")} for e in log],
                 hide_index=True)
    st.download_button("Download log", json.dumps(log, indent=1), "gate_log.json")
