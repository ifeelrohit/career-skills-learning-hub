# DATA ANALYST INTERVIEW BANK

> [!NOTE]
> Preserves all existing questions (`IQ-01`–`IQ-12`) from `content/INTERVIEW_QUESTION_BANK.md` and adds expanded coverage (`DA-IQ-13`–`DA-IQ-18`).

- **Preserved Core (`IQ-01`–`IQ-12`):** CSV vs. XLSX, Median vs. Mean, `WHERE` vs. `ORDER BY`, `VLOOKUP` vs. `XLOOKUP`, `INNER` vs. `LEFT JOIN`, `ROW_NUMBER`/`RANK`/`DENSE_RANK`, Calculated Column vs. Measure, `CALCULATE()`, p-value, Revenue up / Profit down, Loan TAT tail delays, Unfamiliar dataset approach.
- **`DA-IQ-13` (Intermediate | `MOD-07` | SQL):** Write a query to find the top 2 products by revenue in each category.  
  *Expected Answer:* Use a CTE with `DENSE_RANK() OVER (PARTITION BY category ORDER BY SUM(revenue) DESC) AS rnk` and filter `WHERE rnk <= 2`.
- **`DA-IQ-14` (Intermediate | `MOD-09` | Pandas):** Difference between `loc` and `iloc`?  
  *Expected Answer:* `loc` is label-based (inclusive slicing); `iloc` is integer-position-based (exclusive end).
- **`DA-IQ-15` (Advanced | `MOD-13` | Experimentation):** An A/B test has `p = 0.01` but only a +0.1% lift. Should we ship?  
  *Expected Answer:* Statistical significance (`p < 0.05`) does not equal practical business significance; compare expected revenue gain against engineering/operational cost.
