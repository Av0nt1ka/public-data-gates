"""Full assessment: every kind of data that needs a harder look, plus the core DPDP checks."""
import json
from datetime import date
from html import escape
import streamlit as st
from engine import CHOICES, CONTROLS, POINTS, matches
from report import CSS

# Each block: ## group | name | law | checked (yes = section confirmed by search when written)
# Lines below are questions. "!" marks a critical one.
CATEGORIES = """
## Children and capacity | Children under 18 | DPDP Act s.9; Rules 10, 12 | yes
!Is verifiable parental consent in place, or an exemption documented with its conditions met?
!How is age established before the data is processed?
!Is tracking, behavioural monitoring and targeted advertising switched off unless exempt?
Have you assessed whether the use could harm a child's wellbeing?
What happens to the data and consent when the child turns 18?
## Children and capacity | Persons with disability who have a lawful guardian | DPDP Act s.9(1) as clarified in 2026; Rule 11 | yes
!Is the guardian's appointment by a court or competent authority verified?
!Is verifiable guardian consent obtained where consent is the basis?
Can the person with disability still be heard and complain directly?
## Children and capacity | Child victims, witnesses or children in conflict with law | JJ Act s.74; POCSO s.23 | yes
!Is every detail that could identify the child (name, address, school, family) removed from anything published?
!Is access limited to officials who need it for the case?
!Are small-area or small-count tables suppressed?
## Health | HIV or AIDS status | HIV and AIDS (Prevention and Control) Act 2017, ss.5, 8, 11 | yes
!Is informed consent recorded for any disclosure, or a statutory exception identified?
!Are the data protection measures for HIV records in place?
!Is HIV status kept out of general-purpose extracts, IDs and file names?
Can staff tell a lawful disclosure from an unlawful one?
## Health | Mental health | Mental Healthcare Act 2017, s.23 | yes
!Is every disclosure within consent or a listed exception?
!Are mental health fields separated from general health records?
Is linkage with employment, police or welfare data blocked unless lawful?
## Health | Pregnancy, abortion and reproductive health | MTP Act s.5A; PC&PNDT law | no
!Is a woman's identity protected from anyone not authorised by law?
!Are facility-level and village-level figures safe from singling people out?
Is access by family members or employers prevented?
## Health | Other health records, disease and insurance | DPDP Act; sector health rules | no
Is clinical access separated from administrative and analytics access?
!Are identifiers removed or tokenised before research or analytics use?
Is sharing with insurers or private providers covered by a clear basis?
## Health | Genetic data | No single statute listed; high harm by our judgement | no
!Is the effect on relatives, who never agreed, assessed?
!Is raw genetic data kept apart from identity?
## Identity and biometrics | Aadhaar numbers or Aadhaar authentication | Aadhaar Act s.29; Sharing of Information Regulations | yes
!Are Aadhaar numbers never published, displayed or posted?
!Is use limited to the purpose the person was told about?
!Are numbers masked or replaced by tokens or a reference vault?
Is there an alternative for people who can't authenticate?
## Identity and biometrics | Biometrics (fingerprint, iris, face, voice) | Aadhaar Act s.29 for core biometrics; DPDP Act | yes
!Is Aadhaar core biometric information never shared or reused?
!Is there a non-biometric route when matching fails?
Are templates encrypted and deleted on schedule?
## Identity and biometrics | Other government IDs (PAN, voter, passport, ration, licence) | DPDP Act; issuing statute | no
!Are IDs masked in exports and screens?
Is each ID actually necessary, or just collected out of habit?
## Social identity and belief | Caste, Scheduled Caste or Tribe status | High harm by our judgement; check scheme and state rules | no
!Is collection tied to a legal entitlement or mandate?
!Are results checked so they can't be used to exclude or target?
Are small groups suppressed in published tables?
## Social identity and belief | Religion, belief or political opinion | High harm by our judgement | no
!Is there a clear legal need to collect this at all?
!Is profiling or voter targeting with it blocked?
## Social identity and belief | Sexual orientation or gender identity | Transgender Persons Act 2019; DPDP Act | no
!Is disclosure optional and controlled by the person?
!Is previous name or gender protected from casual access?
Is it excluded from linkage by default?
## Social identity and belief | Indigenous and tribal communities | Forest rights and local laws; group harm is our judgement | no
Has harm to the community, not only individuals, been assessed?
Were community institutions consulted where required?
## Safety and justice | Survivors of sexual offences | BNS s.72; BNSS and court directions | yes
!Is anything that could reveal identity barred from publication?
!Are location and time details generalised?
!Is every access logged and reviewed?
## Safety and justice | Trafficking, domestic violence or workplace harassment complaints | PWDVA; POSH Act s.16; other laws | no
!Is the person's address hidden from the alleged abuser, including through family records?
!Is complainant identity restricted to the handling committee or officers?
Is there a safe way to contact the person?
## Safety and justice | Criminal records, police, prisoners | Criminal procedure and prison rules; DPDP s.17(1)(c) | no
!Are accused, convicted and acquitted people clearly distinguished?
!Are outdated or overturned records corrected?
Is predictive use on individuals reviewed for bias?
## Safety and justice | Witnesses and whistleblowers | Whistle Blowers Protection Act 2014; witness protection scheme | no
!Is identity held separately from the complaint content?
!Could metadata or document properties reveal who reported?
## Money and livelihood | Income, poverty status and welfare beneficiaries | DPDP s.7(b); Rules Second Schedule | yes
!Do published beneficiary lists show only what the scheme law requires?
!Can a wrongly excluded person get it fixed quickly?
Are bank details and phone numbers kept out of public lists?
## Money and livelihood | Bank, credit and tax | Credit information and tax confidentiality law; RBI rules | no
!Is sector law checked for limits on disclosure?
!Are account details tokenised outside payment systems?
## Money and livelihood | Employment, wages and migrant workers | Labour laws; DPDP Act | no
Can an employer see data that could be used against the worker?
Are inter-state transfers covered by a stated purpose?
## Money and livelihood | Land, property and assets | State land record laws | no
!Is it clear which fields are public by law and which only look public?
Are mutation errors correctable with a trail?
## Life records and movement | Birth, death and marriage records | Registration of Births and Deaths Act 1969 | no
!Are cause of death and parentage restricted?
Are adoption and name changes protected?
## Life records and movement | Location, mobility and CCTV | DPDP Act | no
!Is location coarsened to what the purpose needs?
!Is continuous tracking justified and time limited?
## Life records and movement | Phone numbers, call and internet records | Telecom and IT law | no
!Is there lawful authority for any traffic or content data?
Are phone numbers barred from being used as a silent linking key?
## Life records and movement | Education records | DPDP Act; education rules | no
Are marks and disciplinary records hidden from public lists?
!Are students' identifiers protected in published results?
## Statistics | Census or official statistics returns | Census Act 1948 s.15; Collection of Statistics Act 2008 s.9 | no
!Are individual returns kept from any non-statistical or enforcement use?
!Is disclosure control applied before any table or microdata release?
Are linking keys held by a separate custodian?
"""

ACTIVITIES = """
## Train or fine-tune an AI model
!Can the model reproduce anyone's personal data?
Is every training source documented with its lawful basis?
Can a person's data be removed or suppressed from future versions?
Is the model barred from uses outside the stated purpose?
## Automated eligibility, scoring or profiling
!Does a person with authority review adverse outcomes before they take effect?
!Can the affected person learn why and appeal?
Are error rates compared across groups?
Is there a tested way to switch it off?
## Link or merge datasets
!Is linkage justified for this purpose, not merely possible?
!Is the combined dataset re-classified? It is usually more sensitive than its parts.
Are linking keys protected and separately held?
## Publish as open data
!Is direct identification removed?
!Is re-identification tested, including against other public data?
!Are small counts suppressed?
Is there a way to withdraw or correct a release?
## Share with a private party or researcher
!Is there a signed agreement naming purpose, fields, duration and deletion?
!Is re-identification and onward sharing banned?
Can you audit the recipient?
## Move to an archive
!Does the privacy label travel with the dataset?
!Are access rules at the archive at least as strict as at the source?
Is there a review date instead of "keep forever"?
Are legacy and scanned files checked for identifiers?
## Surveillance, enforcement or tracking people
!Is there a law authorising it, not just an office order?
!Is it necessary and proportionate to a named aim?
Is there independent oversight?
## Store or process outside India
!Are transfer restrictions under DPDP and sector law checked?
Do you know where backups and support access sit?
"""

def parse(text, fields):
    out = {}
    for line in filter(None, (l.strip() for l in text.splitlines())):
        if line.startswith("## "):
            head = dict(zip(fields, (p.strip() for p in line[3:].split("|"))))
            current = out[head["name"]] = dict(head, questions=[])
        else:
            current["questions"].append((line.lstrip("!"), line.startswith("!")))
    return out

CATS = parse(CATEGORIES, ["group", "name", "law", "checked"])
ACTS = parse(ACTIVITIES, ["name"])
GROUPS = list(dict.fromkeys(c["group"] for c in CATS.values()))
BASES = {"consent": "Consent", "s7a": "Voluntarily provided (s.7(a))", "s7b": "Benefit or service (s.7(b))",
         "s7c": "State function (s.7(c))", "unsure": "Not sure"}
TOTAL = sum(len(x["questions"]) for x in [*CATS.values(), *ACTS.values()]) + len(CONTROLS)

def restore():
    """Load a saved assessment, ignoring anything this page doesn't recognise."""
    file = st.session_state.upload
    if not file:
        return
    try:
        data = json.load(file)
        for key, value in data.items():
            ok = ((key.startswith("fq:") and value in CHOICES) or (key.startswith(("fn:", "fp:")) and isinstance(value, str))
                  or (key.startswith("cat:") and set(value) <= set(CATS)) or (key == "acts" and set(value) <= set(ACTS))
                  or (key == "fbasis" and set(value) <= set(BASES)))
            if ok:
                st.session_state[key] = value
    except (ValueError, TypeError, AttributeError):
        st.session_state.bad_file = True

PREFIXES = ("fq:", "fn:", "fp:", "cat:", "acts", "fbasis")
state = st.session_state
for k in list(state):
    if k.startswith(PREFIXES):
        state[k] = state[k]  # keep answers while their screen is hidden

st.markdown("""<style>


.head{border-top:5px solid #9E2B25;background:#fff;border-radius:0 0 12px 12px;padding:20px 26px;box-shadow:0 1px 8px rgba(20,30,50,.08);margin-bottom:14px}
.head h2{margin:0;padding:0;font-size:1.55rem}.head p{margin:6px 0 0;color:#6E5A50;font-size:.92rem}
[data-testid="stVerticalBlockBorderWrapper"]{background:#fff}
[data-testid="stMetric"]{background:#fff;border:1px solid #E4E0D6;border-radius:10px;padding:12px 16px}
.stButton button,.stDownloadButton button{border-radius:8px;font-weight:600}
</style>""", unsafe_allow_html=True)

# What applies, worked out from step 1, before anything is drawn.
picked = [n for g in GROUPS for n in state.get("cat:" + g, [])]
acts = state.get("acts", [])
sharing = [x for x, a in [("vendor", "Share with a private party or researcher"), ("department", "Share with a private party or researcher"),
                          ("fiduciary", "Share with a private party or researcher"), ("abroad", "Store or process outside India")] if a in acts]
scope = dict(personal="yes", basis=state.get("fbasis", []), sharing=sharing,
             data=["children"] if "Children under 18" in picked else [],
             decisions="yes" if "Automated eligibility, scoring or profiling" in acts else "no",
             purpose="ai_training" if "Train or fine-tune an AI model" in acts else "function")

sections = []  # one screen each: title, caption, questions as (id, question, critical, source)
for n in picked:
    c = CATS[n]
    status = "Source located" if c["checked"] == "yes" else "Citation still to be verified"
    sections.append((n, f"{c['law']} · {status}", [(f"c|{n}|{i}", q, x, c["law"]) for i, (q, x) in enumerate(c["questions"])]))
for n in acts:
    sections.append((n, "Good practice. Check the law for this use.",
                     [(f"a|{n}|{i}", q, x, "Good practice") for i, (q, x) in enumerate(ACTS[n]["questions"])]))
if picked:
    core = [c for c in CONTROLS if matches(c["when"], scope)]
    for d in dict.fromkeys(c["domain"] for c in core):
        sections.append((d, "Core DPDP checks", [(c["id"], c["question"], c["critical"], c["cite"] or "Good practice")
                                                 for c in core if c["domain"] == d]))

steps = ["Project profile"] + [t for t, _, _ in sections] + ["Report"]
step = state.step = min(state.get("step", 0), len(steps) - 1)

def go(n):
    state.step = n

def answered(questions):
    return sum(state.get("fq:" + q[0]) is not None for q in questions)

with st.sidebar:
    st.markdown("**Sections**")
    for i, title in enumerate(steps):
        done = 0 < i < len(steps) - 1 and answered(sections[i - 1][2]) == len(sections[i - 1][2])
        st.button(("✓ " if done else "") + title, key=f"nav{i}", on_click=go, args=(i,),
                  type="primary" if i == step else "tertiary")

everything = [q for _, _, qs in sections for q in qs]
st.markdown('<div class="head"><h2>Public Data Readiness Assessment</h2>'
            '<p>DPDP Act and related Indian law, for government data and AI projects · Draft for review, not legal advice</p></div>',
            unsafe_allow_html=True)
st.progress(step / (len(steps) - 1), text=f"Step {step + 1} of {len(steps)} · {answered(everything)} of {len(everything)} checks answered")

if step == 0:
    st.subheader("Tell us about the data")
    with st.expander("Resume a saved assessment"):
        st.file_uploader("Saved file", type="json", key="upload", on_change=restore, label_visibility="collapsed")
    if state.pop("bad_file", False):
        st.error("That file couldn't be read.")
    a, b = st.columns(2)
    a.text_input("Project or dataset", key="fp:project")
    b.text_input("Assessed by", key="fp:assessor")
    with st.container(border=True):
        st.markdown("**What's in the data?** Pick everything that applies.")
        for g in GROUPS:
            st.multiselect(g, [n for n, c in CATS.items() if c["group"] == g], key="cat:" + g, placeholder="None")
    with st.container(border=True):
        st.multiselect("What will you do with it?", list(ACTS), key="acts", placeholder="Choose uses")
        st.multiselect("Lawful basis relied on", list(BASES), format_func=BASES.get, key="fbasis", placeholder="Choose a basis")
elif step < len(steps) - 1:
    title, caption, questions = sections[step - 1]
    st.subheader(title)
    st.caption(caption)
    for number, (qid, question, critical, source) in enumerate(questions, 1):
        with st.container(border=True):
            st.markdown(f"**{number}. {question}**" + ("  :red-badge[Critical]" if critical else ""))
            st.caption(source)
            st.radio(question, CHOICES, index=None, horizontal=True, key="fq:" + qid, label_visibility="collapsed")
            with st.popover("Add evidence or note"):
                st.text_input("Evidence or note", key="fn:" + qid)
    left = len(questions) - answered(questions)
    if left:
        st.caption(f"{left} still unanswered in this section. You can come back.")
else:
    st.subheader("Your report")
    reply = {q[0]: state.get("fq:" + q[0]) for q in everything}
    scored = [(title, q) for title, _, qs in sections for q in qs if reply[q[0]] != "Not applicable"]
    weight = lambda q: 3 if q[2] else 1
    total = sum(weight(q) for _, q in scored)
    score = round(100 * sum(weight(q) * POINTS.get(reply[q[0]], 0) for _, q in scored) / total) if total else 0
    gaps = sorted(((t, q) for t, q in scored if reply[q[0]] != "Yes"), key=lambda x: not x[1][2])
    critical = sum(q[2] for _, q in gaps)
    done = answered(everything)
    if not picked:
        st.info("Choose at least one kind of data in Project profile.")
    else:
        verdict = ("Incomplete assessment" if done < len(everything) else "Not ready: critical gaps" if critical
                   else "Largely in place" if score >= 85 else "Partly in place" if score >= 60 else "Early stage")
        (st.error if critical else st.success)(verdict)
        for col, (label, value) in zip(st.columns(3), [("Readiness", f"{score}%"), ("Answered", f"{done}/{len(everything)}"), ("Critical gaps", critical)]):
            col.metric(label, value)
        st.markdown("**By section**")
        for title, _, qs in sections:
            st.progress(answered(qs) / len(qs), text=f"{title}: {sum(state.get('fq:' + q[0]) == 'Yes' for q in qs)} of {len(qs)} fully in place")
        note = lambda q: state.get("fn:" + q[0], "")
        rows = "".join(f"<tr><td>{'Fix now' if q[2] else 'Improve'}</td><td>{escape(t)}</td><td>{escape(q[1])}<br><small>{escape(q[3])}</small></td>"
                       f"<td>{escape(reply[q[0]] or 'Not answered')}<br><small>{escape(note(q))}</small></td></tr>" for t, q in gaps)
        project, assessor = state.get("fp:project") or "Unnamed project", state.get("fp:assessor") or "assessor not stated"
        unverified = [n for n in picked if CATS[n]["checked"] != "yes"]
        html = (f"<!doctype html><meta charset='utf-8'><title>Data readiness report</title><style>{CSS}</style>"
                f"<h1>Public Data Readiness Report</h1><p>{escape(project)} · {escape(assessor)} · {date.today():%d %B %Y}</p>"
                f"<div class='verdict'>{verdict}</div><p>Readiness {score}% · {done}/{len(everything)} answered · {critical} critical gaps</p>"
                f"<p><b>Data:</b> {escape(', '.join(picked))}<br><b>Uses:</b> {escape(', '.join(acts) or 'none stated')}</p>"
                f"<h2>Open items</h2><table><tr><th>Priority</th><th>Area</th><th>Check</th><th>Answer</th></tr>{rows}</table>"
                f"<h2>Review status</h2><p>Citations still to be verified: {escape(', '.join(unverified) or 'none flagged among selected data types')}. "
                "Not yet reviewed by a lawyer. Self-reported answers. Weights are the author's judgement. Not legal advice or certification.</p>")
        st.download_button("Download report", html, "readiness_report.html", "text/html", type="primary")
        saved = {k: v for k, v in state.items() if k.startswith(PREFIXES) and v}
        st.download_button("Save progress", json.dumps(saved, indent=1), "assessment.json")

st.divider()
back, _, forward = st.columns([1, 2, 1])
if step:
    back.button("Back", on_click=go, args=(step - 1,), width="stretch")
if step < len(steps) - 1:
    forward.button("Save and continue", type="primary", on_click=go, args=(step + 1,), disabled=not picked, width="stretch")

# Start each new screen at the top.
if state.get("shown") != step:
    state.shown = step
    state.moves = state.get("moves", 0) + 1
st.html(f"<script>/* {state.get('moves', 0)} */ document.querySelector('[data-testid=\"stMain\"]')?.scrollTo(0, 0)</script>",
        unsafe_allow_javascript=True)
