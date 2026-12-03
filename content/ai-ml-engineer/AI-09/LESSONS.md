# AI-09 — Detailed Lessons

1. **Training Loop:** Forward pass → Compute loss → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`.
2. **Hardware Note:** Small MLPs train in seconds on CPU; GPU is only needed for large CNNs/Transformers.
