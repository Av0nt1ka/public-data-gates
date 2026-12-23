"""The look of the whole site. Change colours and fonts here."""
INK, ACCENT, MUTED = "#2E1C18", "#9E2B25", "#6E5A50"

CSS = f"""<style>
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;1,6..72,500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
.stApp p, .stApp li, .stApp label, .stApp input, .stApp textarea, .stApp button {{font-family:'IBM Plex Sans',system-ui,sans-serif}}
h1,h2,h3,h4 {{font-family:'Newsreader',Georgia,serif !important;font-weight:600 !important;color:{INK} !important;letter-spacing:-.008em}}
.block-container {{max-width:1120px;padding-top:4.4rem}}
header[data-testid="stHeader"] {{border-bottom:1px solid #E0D1BA}}
.masthead {{border-top:4px solid {INK};border-bottom:1px solid #E0D1BA;padding:22px 0 24px;margin-bottom:8px}}
.masthead h1 {{font-size:clamp(2.2rem,5vw,3.6rem) !important;line-height:1.08;margin:6px 0 0;padding:0}}
.masthead h1 em {{color:{ACCENT};font-weight:500}}
.masthead .dek {{font-size:1.1rem;color:{MUTED};max-width:660px;margin:14px 0 0}}
.kicker {{color:{ACCENT} !important;font-weight:700;font-size:.85rem !important;margin:0 !important}}
.hero {{border-top:4px solid {INK};border-bottom:1px solid #E0D1BA;padding:18px 0;margin-bottom:18px}}
.hero p {{color:{MUTED}}}
[data-testid="stVerticalBlockBorderWrapper"] {{background:#FFFBF4}}
.stButton button,.stDownloadButton button {{border-radius:8px;font-weight:600}}
@media (max-width:640px) {{.block-container {{padding-left:1rem;padding-right:1rem}}}}
</style>"""
