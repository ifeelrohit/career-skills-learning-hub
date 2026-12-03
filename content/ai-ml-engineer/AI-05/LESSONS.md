# AI-05 — Detailed Lessons

1. **Leakage Prevention:** Always `fit` scalers/imputers on **training data only**, then `transform` test data.
2. **Encoding:** One-hot encoding for nominal categories; `StandardScaler` for numeric features.
