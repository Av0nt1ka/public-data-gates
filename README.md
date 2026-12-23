# Public Data Gates

A learning tool that walks through questions a government department should ask before using citizen data for AI, under India's Digital Personal Data Protection Act, 2023 and Rules, 2025.

It is not legal advice or a compliance assessment. The scenario is hypothetical. It uses no data or documents from any organisation, and it represents my own views only.

Each result is marked as a legal requirement, a point needing legal review, or a proposed safeguard that the law does not require.

## Run it
    pip install -r requirements.txt
    streamlit run main.py

The front page sends a dataset through eight gates and shows where it stops. The other pages hold the full assessment, a dataset scanner, an archive gateway and the case study (case_study.md, learnings.md).

To check the logic: `python test_engine.py`
