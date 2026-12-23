"""The whole logic: a rule or control applies when every condition in its "when" matches."""
import json
from pathlib import Path

here = Path(__file__).parent
load = lambda name: json.loads((here / name).read_text(encoding="utf-8"))
RULES = load("rules.json")
QUESTIONS = load("questions.json")
CONTROLS = load("controls.json")

def matches(when, answers):
    for field, allowed in when.items():
        given = answers.get(field) or []
        given = given if isinstance(given, list) else [given]
        if not set(given) & set(allowed):
            return False
    return True

def assess(answers):
    return [r for r in RULES if matches(r["when"], answers)]

# Scoring. Change these numbers to change the method.
POINTS = {"Yes": 1, "Partly": 0.5, "No": 0, "Don't know": 0}
CHOICES = list(POINTS) + ["Not applicable"]
CRITICAL_WEIGHT = 3

def score(controls, replies):
    """Percentage of weighted points earned. Unanswered counts as zero."""
    got = total = 0
    for c in controls:
        reply = replies.get(c["id"])
        if reply == "Not applicable":
            continue
        weight = CRITICAL_WEIGHT if c["critical"] else 1
        total += weight
        got += weight * POINTS.get(reply, 0)
    return round(100 * got / total) if total else None

def evaluate(answers, replies):
    live = [c for c in CONTROLS if matches(c["when"], answers)]
    gaps = [c for c in live if replies.get(c["id"]) not in ("Yes", "Not applicable")]
    gaps.sort(key=lambda c: (not c["critical"], not c["law"]))
    critical = [c for c in gaps if c["critical"]]
    overall = score(live, replies)
    done = sum(c["id"] in replies for c in live)
    if overall is None:
        verdict = "Nothing to score"
    elif done < len(live):
        verdict = "Incomplete assessment"
    elif critical:
        verdict = "Not ready: critical gaps"
    elif overall >= 85:
        verdict = "Largely in place"
    elif overall >= 60:
        verdict = "Partly in place"
    else:
        verdict = "Early stage"
    domains = {}
    for c in live:
        domains.setdefault(c["domain"], []).append(c)
    return dict(controls=live, gaps=gaps, critical=critical, done=done, verdict=verdict,
                overall=overall,
                law=score([c for c in live if c["law"]], replies),
                practice=score([c for c in live if not c["law"]], replies),
                domains={d: score(cs, replies) for d, cs in domains.items()})

def priority(control):
    if control["critical"]:
        return "1. Fix now"
    return "2. Before 13 May 2027" if control["law"] else "3. Improve"
