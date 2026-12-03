# PROPOSED UNIFIED CONTENT ARCHITECTURE

## Target Multi-Academy JSON Model (`site/data/`)
- `academies.json` — Metadata for 4 independent academies (`virtual-assistant`, `data-analyst`, `ai-ml-engineer`, `cybersecurity`).
- `va-curriculum.json`, `da-curriculum.json`, `aiml-curriculum.json`, `cyber-curriculum.json` — Independent module, project, and interview schemas per academy.
- **Independent `localStorage` Keys:** `cslh_progress_v1` storing `{ activeAcademy, academies: { va: {...}, da: {...}, aiml: {...}, cyber: {...} } }` so completing one academy never marks another complete.
