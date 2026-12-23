"""The journey of a dataset. Python gathers the rules; assets/journey.html draws and runs it.

To change what a gate asks, edit controls.json. To change the gates, the worked examples
or the EU and Singapore notes, edit this file."""
import json
from engine import CONTROLS, QUESTIONS, RULES, here, load

DETAILS = load("details.json")
SCENARIOS = load("scenarios.json")

# gate name, the question it asks, the control areas it covers, rule titles, then how two other places handle it
GATES = [
    ("Identify", "What is this data, and who answers for it?", ["Governance", "Anonymisation claim"],
     ["Is this personal data at all?", "Anonymisation claim", "Publicly available data exclusion",
      "Do a data protection impact assessment anyway", "Publish a plain-language register entry",
      "Has the department been exempted or designated?", "Publish a contact person", "Sector rules for this data"],
     "GDPR Art. 4(1) covers any information about an identified or identifiable person. Recital 26 leaves truly anonymous data outside.",
     "The PDPA also turns on whether a person can be identified, on its own or with other information."),
    ("Basis", "Why are you allowed to use it?", ["Lawful basis and purpose"],
     ["A lawful basis is required", "No clear lawful basis", "State processing standards for benefits and services",
      "Check the s.7(b) conditions", "Identify the statutory function", "Purpose may have drifted",
      "Research or statistics exemption", "Research claim conflicts with individual decisions"],
     "Six lawful bases in Art. 6. Public bodies mostly rely on a task carried out in the public interest, and can't use legitimate interests for their official tasks.",
     "For private organisations: consent, deemed consent or a listed exception, including legitimate interests."),
    ("Notice", "Do people know, and could they say no?", ["Notice and consent", "Children"],
     ["Notice and valid consent", "Is consent really free?", "Withdrawal of consent", "You carry the burden of proof",
      "Consent collected before commencement", "Children's data", "Do children's exemptions apply?"],
     "Arts. 12 to 14 set out what people must be told. For online services, a child can consent from 16, and states may lower that to 13.",
     "Organisations must state their purposes. The Act sets no age of consent; regulator guidance treats 13 and over as generally able to consent."),
    ("Minimise", "Is it only what's needed, for only as long?", ["Data quality and minimisation", "Retention"],
     ["Accuracy and completeness", "Accuracy when disclosing", "Indefinite retention", "Minimise and pseudonymise"],
     "Art. 5(1) asks for data minimisation, accuracy and storage limitation.",
     "Organisations must stop keeping personal data once no legal or business purpose needs it (s.25)."),
    ("Protect", "What happens if something goes wrong?", ["Security", "Breach response"],
     ["Reasonable security safeguards", "Breach notification", "Keep logs for at least a year", "Broad access"],
     "Security under Art. 32. The regulator hears within 72 hours unless risk is unlikely. A move to 96 hours is proposed, not law.",
     "Reasonable security under s.24. A notifiable breach goes to the regulator within 3 calendar days of assessing it as notifiable."),
    ("Share", "Who else gets to touch it?", ["Vendors and sharing"],
     ["Processor contract", "Who decides purpose and means?", "Cross-border transfer"],
     "Processors need a contract meeting Art. 28. Transfers out of the EU need an adequacy decision or another safeguard.",
     "Transfers abroad need protection comparable to the PDPA's."),
    ("Redress", "Can the person push back?", ["Rights and grievances"],
     ["Grievance redressal", "Access, correction and erasure rights", "Statutory access and correction rights may not apply",
      "Offer access and correction anyway"],
     "Access, correction, erasure and objection, with conditions. Answers are normally due within one month.",
     "Rights of access and correction (ss.21 and 22)."),
    ("Decide", "Will a machine decide something about them?", ["AI and automated decisions"],
     ["Human review and appeal", "Test for unequal error rates"],
     "Art. 22 limits decisions based solely on automated processing that seriously affect people. Impact assessments apply to high-risk uses. The AI Act sits alongside.",
     "The PDPA has no matching right. The government's AI governance framework is voluntary guidance."),
]

# Invented answers for the worked examples: anything not listed counts as "Yes".
DEMOS = {
    "Pension eligibility screening": {
        "about": "A department wants a vendor's model to flag who still qualifies for a pension.",
        "replies": {"c05": "No", "c08": "Partly", "c22": "Partly", "c24": "No", "c25": "No", "c32": "No",
                    "c39": "No", "c42": "No", "c43": "Don't know"}},
    "School dropout early warning": {
        "about": "Attendance and address records are linked to predict which children may leave school.",
        "replies": {"c09": "Partly", "c11": "Don't know", "c18": "No", "c19": "Don't know", "c33": "Partly",
                    "c41": "Partly", "c43": "No"}},
    "Health research dataset": {
        "about": "A hospital hands an 'anonymised' dataset to an outside body for research.",
        "replies": {"an1": "No", "an2": "Don't know", "c07": "No", "c10": "Don't know", "c33": "No"}},
}


def payload():
    by_title = {r["title"]: r for r in RULES}
    gates = [{"name": n, "ask": q, "domains": d, "eu": eu, "sg": sg,
              "rules": [{**by_title[t], **DETAILS.get(t, {})} for t in titles]}
             for n, q, d, titles, eu, sg in GATES]
    examples = {name: {**DEMOS[name], "profile": SCENARIOS[name]} for name in DEMOS}
    return {"gates": gates, "controls": CONTROLS, "questions": QUESTIONS, "examples": examples}


def page():
    html = (here / "assets" / "journey.html").read_text(encoding="utf-8")
    return html.replace("/*DATA*/null", json.dumps(payload()).replace("</", "<\\/"))
