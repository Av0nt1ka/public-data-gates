import streamlit as st

st.title("Hi, I'm Avantika")
ABOUT = [
    "I'm in my final year of a BA Economics (Honours) at Mount Carmel College Autonomous, Bengaluru, and I hope to study for a Masters in Public Policy at NLSIU.",
    "Much of my past year has been spent where economics, law and public policy meet: data governance, the Digital Personal Data Protection Act, 2023, and AI-enabled digital public infrastructure.",
    "Last summer I was a research intern with People+AI, an initiative of EkStep Foundation, which Nandan Nilekani co-founded. I worked on cross-departmental data frameworks and compared data protection in India, the EU and Singapore, including legal and privacy work for government projects.",
    "I've also written for the newsletter of the Artha Association, our economics department's society, served as a Head on the Student Council, founded two Rotary-affiliated Interact Clubs, taken part in commerce fests and contributed to projects alongside Shapers Hub under the World Economic Forum.",
    "I'm still learning. I try to look at policy as a lens, and also remember the person on the other side of it.",
    "Outside all this, I read non-fiction, draw, and am working through Bengaluru's best restaurants one weekend at a time.",
]
for paragraph in ABOUT:
    st.write(paragraph)
