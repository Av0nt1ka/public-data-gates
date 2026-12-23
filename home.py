"""The front page. Edit the words here."""
import streamlit as st
import journey

st.markdown("""<div class="masthead">
<p class="kicker">Public Data Gates · by Avantika</p>
<h1>Before public data moves,<br><em>it should pass a gate.</em></h1>
<p class="dek">Send a dataset through eight gates of India's data protection law. See where it stops, why, and what would
get it through. Then compare the same question in the EU and Singapore.</p></div>""", unsafe_allow_html=True)

st.iframe(journey.page(), height=940)

st.markdown("## Go further")
CARDS = [
    ("Full assessment", "The long version: special kinds of data, each use, and a saved record.", "pages/Full_assessment.py"),
    ("Dataset scanner", "Drop in a file and see which columns could point to a person.", "pages/Dataset_scanner.py"),
    ("Archive gateway", "A dataset doesn't move to another archive until it clears the checks.", "pages/Archive_gateway.py"),
]
for column, (title, text, page) in zip(st.columns(3), CARDS):
    with column.container(border=True, height=190):
        st.subheader(title)
        st.write(text)
        st.page_link(page, label="Open", icon=":material/arrow_forward:")
st.caption("A draft for review, not legal advice. Not yet reviewed by a lawyer. Built with AI assistance.")
