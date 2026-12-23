"""Dataset scanner: classify columns, measure re-identification risk, list what's required."""
import random
import re
import pandas as pd
import streamlit as st

# Verhoeff tables: a real Aadhaar number passes this checksum, a random 12-digit ID usually fails.
D = [[0,1,2,3,4,5,6,7,8,9],[1,2,3,4,0,6,7,8,9,5],[2,3,4,0,1,7,8,9,5,6],[3,4,0,1,2,8,9,5,6,7],[4,0,1,2,3,9,5,6,7,8],
     [5,9,8,7,6,0,4,3,2,1],[6,5,9,8,7,1,0,4,3,2],[7,6,5,9,8,2,1,0,4,3],[8,7,6,5,9,3,2,1,0,4],[9,8,7,6,5,4,3,2,1,0]]
P = [[0,1,2,3,4,5,6,7,8,9],[1,5,7,6,2,8,3,0,9,4],[5,8,0,3,7,9,6,1,4,2],[8,9,1,6,0,4,3,5,2,7],
     [9,4,5,3,1,2,6,8,7,0],[4,2,8,6,5,7,3,9,0,1],[2,7,9,3,8,0,6,4,1,5],[7,0,4,6,9,1,3,2,5,8]]

def verhoeff(number):
    c = 0
    for i, digit in enumerate(reversed(number)):
        c = D[c][P[i % 8][int(digit)]]
    return c == 0

def aadhaar(v):
    v = re.sub(r"[ -]", "", v)
    return bool(re.fullmatch(r"[2-9]\d{11}", v)) and verhoeff(v)

VALUE_TESTS = {
    "Aadhaar number": aadhaar,
    "PAN": lambda v: bool(re.fullmatch(r"[A-Z]{3}[ABCFGHLJPT][A-Z]\d{4}[A-Z]", v)),
    "Mobile number": lambda v: bool(re.fullmatch(r"(\+91[ -]?)?[6-9]\d{9}", v)),
    "Email": lambda v: bool(re.fullmatch(r"[^@\s]+@[^@\s]+\.[a-z]{2,}", v, re.I)),
}
# (category, tier, words to look for in the column name)
NAME_TESTS = [
    ("Aadhaar number", "Direct identifier", "aadhaar aadhar uid"),
    ("Name", "Direct identifier", "name"),
    ("Address", "Direct identifier", "address"),
    ("Account or scheme ID", "Direct identifier", "account ifsc ration voter passport beneficiary"),
    ("Mobile number", "Direct identifier", "mobile phone"),
    ("Email", "Direct identifier", "email"),
    ("Age or birth date", "Quasi-identifier", "age dob birth"),
    ("Gender", "Quasi-identifier", "gender sex"),
    ("Location", "Quasi-identifier", "pincode pin village ward block district"),
    ("Caste or religion", "High harm", "caste religion tribe category"),
    ("Health", "High harm", "health disease disability diagnosis hiv pregnan"),
    ("Money", "High harm", "income salary bpl pension loan"),
]
NEEDS = {
    "Direct identifier": "Mask or tokenise before this leaves the source. Restrict access to named roles.",
    "Quasi-identifier": "Band or generalise it. Combined with other fields it can single people out.",
    "High harm": "Justify why it's needed. Restrict access and check for discriminatory use.",
    "Not flagged": "A person still needs to confirm this.",
}

def classify(name, values):
    sample = values.dropna().astype(str).str.strip().head(500)
    for category, test in VALUE_TESTS.items():
        if len(sample) and sample.map(test).mean() > 0.6:
            return category, "Direct identifier", "values match the pattern"
    words = re.sub(r"([a-z])([A-Z])", r"\1 \2", name).lower()
    tokens = re.split(r"[^a-z]+", words)
    for category, tier, keys in NAME_TESTS:
        # short words must match exactly, so "village" isn't read as "age"
        if any(k in tokens or (len(k) > 4 and k in words) for k in keys.split()):
            return category, tier, "column name"
    return "Unclassified", "Not flagged", "nothing matched"

def sample_data():
    r = random.Random(7)
    def fake_aadhaar():
        while True:
            n = str(r.randint(2, 9)) + "".join(str(r.randint(0, 9)) for _ in range(11))
            if verhoeff(n):
                return n
    return pd.DataFrame([dict(beneficiary_name=f"Person {i}", id_no=fake_aadhaar(), age=r.randint(60, 90),
                              gender=r.choice("FM"), pincode=r.choice(["560001", "560002", "560003"]),
                              monthly_income=r.randrange(1000, 9000, 500), scheme="Pension") for i in range(200)])

st.title("Dataset scanner")
st.caption("Use public or made-up data only. Files you upload are processed on the app's server. Flags are suggestions, not legal findings.")
upload = st.file_uploader("Upload a CSV", type="csv")
if upload:
    df = pd.read_csv(upload, dtype=str)
elif st.toggle("Use a made-up pension dataset"):
    df = sample_data().astype(str)
else:
    st.stop()
if df.empty:
    st.warning("That file has no rows.")
    st.stop()

found = [classify(c, df[c]) for c in df.columns]
table = pd.DataFrame(dict(Column=df.columns, Category=[f[0] for f in found], Tier=[f[1] for f in found],
                          Why=[f[2] for f in found]))
st.subheader("1. Check the classification")
table = st.data_editor(table, hide_index=True, disabled=["Column", "Why"], key="t" + "|".join(df.columns),
                       column_config={"Tier": st.column_config.SelectboxColumn(options=list(NEEDS))})
table["Required"] = table["Tier"].map(NEEDS)

st.subheader("2. Could someone be picked out?")
quasi = table.loc[table["Tier"] == "Quasi-identifier", "Column"].tolist()
chosen = st.multiselect("Combine these fields", list(df.columns), default=quasi)
k = alone = None
if chosen:
    sizes = df.groupby(chosen, dropna=False).size()
    k = int(sizes.min())
    alone = int((sizes == 1).sum())
    a, b = st.columns(2)
    a.metric("Smallest group (k)", k)
    b.metric("People unique on these fields", f"{alone} of {len(df)}")
    st.caption("k is the size of the smallest group sharing the same values. k = 1 means someone stands alone. "
               "Assumes one row per person. A higher k lowers the risk but doesn't remove it.")

st.subheader("3. What's required")
st.dataframe(table[["Column", "Tier", "Required"]], hide_index=True)
direct = int((table["Tier"] == "Direct identifier").sum())
if direct:
    verdict = f"Don't share as it is: {direct} direct identifier column(s)."
elif k is not None and k < 5:
    verdict = f"Don't share as it is: smallest group is {k}. The threshold of 5 is our choice, not law."
else:
    verdict = "No obvious blocker. A person still has to review it."
st.info(verdict)

rows = "\n".join(f"| {r.Column} | {r.Category} | {r.Tier} | {r.Required} |" for r in table.itertuples())
risk = f"Fields combined: {', '.join(chosen)}. Smallest group: {k}. Unique rows: {alone}." if chosen else "Not measured."
memo = (f"# Dataset scan\n\n{verdict}\n\nRows: {len(df)}\n\n## Re-identification\n{risk}\n\n## Columns\n"
        f"| Column | Category | Tier | Required |\n|---|---|---|---|\n{rows}\n\n"
        "Automated suggestions from column names and patterns. Not legal advice.\n")
st.download_button("Download report", memo, "dataset_scan.md")

