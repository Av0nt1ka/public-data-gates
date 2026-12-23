from engine import assess, evaluate
titles = lambda a: {r["title"] for r in assess(a)}
assert "Children's data" in titles({"personal": "yes", "data": ["children"]})
assert "Children's data" not in titles({"personal": "no", "data": ["children"]})
assert "Processor contract" in titles({"personal": "yes", "sharing": "vendor"})
assert "Research claim conflicts with individual decisions" in titles({"purpose": "research", "decisions": "yes"})

scope = {"personal": "yes", "basis": "s7b"}
live = evaluate(scope, {})["controls"]
all_yes = {c["id"]: "Yes" for c in live}
assert evaluate(scope, all_yes)["overall"] == 100
assert evaluate(scope, all_yes)["verdict"] == "Largely in place"
one_no = {**all_yes, next(c["id"] for c in live if c["critical"]): "No"}
assert evaluate(scope, one_no)["verdict"].startswith("Not ready")
assert evaluate(scope, {})["verdict"] == "Incomplete assessment"
assert evaluate({"personal": "no"}, {})["controls"] == []
print("all tests passed")
