"""Start here: python -m streamlit run main.py"""
import streamlit as st
from brand import CSS

st.set_page_config(page_title="Public Data Gates", layout="wide")
st.markdown(CSS, unsafe_allow_html=True)
st.navigation([
    st.Page("home.py", title="Journey", default=True),
    st.Page("pages/Full_assessment.py", title="Full assessment"),
    st.Page("pages/Dataset_scanner.py", title="Dataset scanner"),
    st.Page("pages/Archive_gateway.py", title="Archive gateway"),
    st.Page("app.py", title="Case study"),
    st.Page("about.py", title="About"),
], position="top").run()
