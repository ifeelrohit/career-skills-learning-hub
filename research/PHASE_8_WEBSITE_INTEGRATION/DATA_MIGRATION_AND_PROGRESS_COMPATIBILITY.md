# DATA MIGRATION AND PROGRESS COMPATIBILITY

- **Storage Key:** Upgraded from `dalh_progress_v1` to `cslh_progress_v1` (schema v2) with independent `academies: { da, va, aiml, cyber }`.
- **Automatic Migration:** On load, if `cslh_progress_v1` is absent and `dalh_progress_v1` exists, existing Data Analyst progress is automatically migrated into `academies.da`.
- **Safety:** `importProgress` validates JSON structure and types, and all dynamic rendering uses `escapeHtml()`.
