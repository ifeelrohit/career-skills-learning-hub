# AI / ML ENGINEER INTERVIEW BANK

- **`AI-IQ-01` (Foundation | `AI-01`):** Why use `python -m venv` and `os.environ.get()`?  
  *Expected Answer:* Isolates dependencies per project and keeps API keys out of source code.
- **`AI-IQ-02` (Beginner Practical | `AI-05`):** How do you prevent data leakage during preprocessing?  
  *Expected Answer:* Split train/test *first*, then `fit` scalers/imputers on `X_train` only and `transform` `X_test`.
- **`AI-IQ-03` (Intermediate | `AI-08`):** Why is accuracy misleading on imbalanced fraud datasets?  
  *Expected Answer:* Predicting all-negative on 99% non-fraud yields 99% accuracy but 0% recall; use Precision, Recall, F1, or PR-AUC.
- **`AI-IQ-04` (Advanced | `AI-12` | RAG):** How do you reduce hallucinations in a RAG system?  
  *Expected Answer:* Tune chunk size/overlap, use hybrid search, enforce strict citation prompts, and run automated grounding evaluations.
- **`AI-IQ-05` (Professional | `AI-14`–`AI-16` | MLOps):** How do you deploy and monitor an ML API safely?  
  *Expected Answer:* Wrap in FastAPI + Pydantic, containerize with slim Docker (non-root, no baked secrets), expose `/health`, and monitor latency and feature drift.
