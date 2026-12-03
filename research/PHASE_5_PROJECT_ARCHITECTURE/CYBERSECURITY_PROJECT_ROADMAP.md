# CYBERSECURITY PROJECT ROADMAP (8 AUTHORIZED-LAB PROJECTS)

> [!CAUTION]
> **Strict Lab Scope:** All projects must run strictly on **owned local VMs, isolated virtual networks, synthetic logs, or intentionally vulnerable local apps** (e.g., OWASP Juice Shop). Never target public IPs or unauthorized systems.

1. **`CY-PRJ-01`: Local Lab Network Inventory & Security Baseline** *(Beginner | `CY-01, CY-02`)* — Map local VM ports/services and document baseline.
2. **`CY-PRJ-02`: Linux & Windows Security-Hardening Assessment** *(Beginner | `CY-03, CY-04, CY-09`)* — Apply 10-point CIS-style hardening checklist on local VMs.
3. **`CY-PRJ-03`: Security Log Collection & Python Parser** *(Intermediate | `CY-05, CY-10`)* — Parse synthetic auth/web logs to flag brute-force patterns.
4. **`CY-PRJ-04`: SIEM Alert Investigation & Triage (Splunk/Sentinel)** *(Intermediate | `CY-11`)* — Write SPL/KQL queries on synthetic logs and document L1 triage.
5. **`CY-PRJ-05`: Incident-Response Simulation & Report** *(Intermediate | `CY-12, CY-13`)* — Tabletop ransomware/phishing PICERL report + Sigma rule.
6. **`CY-PRJ-06`: Vulnerability-Management Assessment (Authorized VM)** *(Advanced | `CY-14`)* — Scan isolated local VM, prioritize 5 CVEs by CVSS, verify patch.
7. **`CY-PRJ-07`: Web & API Security Assessment (Local Vulnerable App)** *(Advanced | `CY-15`)* — Test local OWASP Juice Shop for OWASP Top 10 flaws + cleanup.
8. **`CY-PRJ-08`: Cloud IAM, Posture & Integrated SOC Capstone** *(Professional Capstone | `CY-01`–`CY-17`)* — Harden sample IAM policy + end-to-end SOC investigation report.
