# CYBERSECURITY INTERVIEW BANK

## Core Questions
- **`CY-IQ-01` (Foundation | `CY-02`):** Explain the TCP 3-way handshake. (*SYN → SYN-ACK → ACK*).
- **`CY-IQ-02` (Beginner Practical | `CY-04`):** What are Windows Event IDs `4624` and `4625`? (*Successful vs. Failed Logon*).
- **`CY-IQ-03` (Intermediate | `CY-07`):** Difference between hashing and encryption? (*Hashing is one-way for integrity; encryption is reversible with a key for confidentiality*).

## Specialist Collections (A–F)
- **Path A (SOC / Blue Team):** How do you triage 500 failed SSH logins in Splunk/Sentinel? (*Filter by source IP, check if any `4624` success followed, check geo/user, escalate if compromised*).
- **Path B (PenTest / Red Team — Authorized Labs Only):** Why define scope and cleanup before testing? (*Prevents unauthorized access and leaves lab systems clean*).
- **Path C (AppSec):** How do parameterized queries prevent SQL Injection? (*Separates SQL code from user-supplied data*).
- **Path D (Cloud Security):** Explain the Shared Responsibility Model. (*Provider secures the cloud; customer secures IAM, data, and configs in the cloud*).
- **Path E (GRC):** Difference between SOC 2 Type I and Type II? (*Type I = design at a point in time; Type II = operating effectiveness over a period*).
- **Path F (AI Security):** How do you mitigate indirect prompt injection in RAG? (*Treat retrieved text as untrusted data, restrict tool permissions, validate outputs*).
