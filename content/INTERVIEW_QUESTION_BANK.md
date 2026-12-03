# DATA ANALYTICS INTERVIEW QUESTION BANK

> [!NOTE]
> No memorized definitions without understanding. Every question below includes the underlying concept, a practical example, common traps, and follow-up questions.

---

## LEVEL 1 — FUNDAMENTAL QUESTIONS

### Q1.1: What is the difference between a CSV file and an Excel (.xlsx) file?
- **Difficulty:** Fundamental | **Topic Tested:** Data & File Fundamentals
- **Expected Answer:** CSV is a plain-text, comma-separated format storing raw values only; XLSX is a binary/XML workbook supporting multiple sheets, formatting, formulas, and charts.
- **Detailed Explanation:** CSVs are universal and lightweight for data pipelines, but they do not store data types or formatting—opening them in Excel can strip leading zeros or alter dates.
- **Practical Example:** Exporting 500,000 bank transactions as `.csv` for Python vs. delivering a formatted `.xlsx` MIS report to management.
- **Common Incorrect Answer:** "CSV is just an older version of Excel."
- **Follow-up:** How do you prevent Excel from stripping leading zeros when opening a CSV?

### Q1.2: When should you use Median instead of Mean?
- **Difficulty:** Fundamental | **Topic Tested:** Descriptive Statistics
- **Expected Answer:** Use Median when the data is skewed or contains extreme outliers.
- **Detailed Explanation:** The Mean adds all values and divides by count, so one extreme value pulls it up or down. The Median is the middle value, making it resistant to outliers.
- **Practical Example:** If 9 customers spend \$50 and 1 corporate client spends \$10,000, the Mean is \$1,045 (misleading), while the Median is \$50 (accurate typical order).
- **Common Incorrect Answer:** "Always use Mean because it uses all the data."
- **Follow-up:** What does it mean if Mean > Median? (Right-skewed distribution).

### Q1.3: What is the difference between `WHERE` and `ORDER BY` in SQL?
- **Difficulty:** Fundamental | **Topic Tested:** SQL Fundamentals
- **Expected Answer:** `WHERE` filters which rows are included; `ORDER BY` sorts the resulting rows.
- **Detailed Explanation:** `WHERE` runs before `SELECT` and reduces the dataset; `ORDER BY` runs near the end to control display order (`ASC` or `DESC`).
- **Practical Example:** `SELECT * FROM orders WHERE status = 'Completed' ORDER BY order_date DESC;`
- **Common Incorrect Answer:** "WHERE sorts the data."
- **Follow-up:** Can you use a column alias created in `SELECT` inside `WHERE`? (No, because `WHERE` executes before `SELECT`).

---

## LEVEL 2 — INTERMEDIATE QUESTIONS

### Q2.1: What is the difference between `VLOOKUP`, `XLOOKUP`, and `INDEX + MATCH`?
- **Difficulty:** Intermediate | **Topic Tested:** Excel Lookups
- **Expected Answer:** `VLOOKUP` only searches the leftmost column and breaks if columns are inserted; `INDEX + MATCH` and `XLOOKUP` can look in any direction and are resilient to column insertions.
- **Detailed Explanation:** `VLOOKUP` uses a hardcoded column index number (`3`). `XLOOKUP` (modern Excel) replaces both with cleaner syntax and built-in `if_not_found` handling.
- **Practical Example:** Looking up a Vendor Name by Vendor ID when Vendor Name is to the left of Vendor ID.
- **Common Incorrect Answer:** "VLOOKUP is always better because it's simpler."
- **Follow-up:** What happens if `VLOOKUP` has `TRUE` (or omitted) as the 4th argument on an unsorted list?

### Q2.2: Explain `INNER JOIN` vs `LEFT JOIN` with an example.
- **Difficulty:** Intermediate | **Topic Tested:** SQL Joins
- **Expected Answer:** `INNER JOIN` returns only matching rows from both tables; `LEFT JOIN` returns all rows from the left table and matching rows from the right (with `NULL` where no match exists).
- **Detailed Explanation:** Choosing the wrong join silently drops data. If you want to find customers who *never* placed an order, you must use `LEFT JOIN` and filter `WHERE orders.id IS NULL`.
- **Practical Example:** `Customers LEFT JOIN Orders` keeps all customers, even those with 0 orders.
- **Common Incorrect Answer:** "LEFT JOIN only returns rows from the left table."
- **Follow-up:** What happens if the right table has multiple matching rows for one left row? (Row multiplication / fan-out).

### Q2.3: Explain `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()`.
- **Difficulty:** Intermediate | **Topic Tested:** SQL Window Functions
- **Expected Answer:** All three assign rankings within a partition, but differ on ties: `ROW_NUMBER()` gives unique sequential numbers (1,2,3,4); `RANK()` gives ties the same rank and skips numbers (1,2,2,4); `DENSE_RANK()` gives ties the same rank without gaps (1,2,2,3).
- **Practical Example:** Finding the top 3 highest-selling products per category when two products tie for 2nd place.
- **Common Incorrect Answer:** "They all do the same thing."
- **Follow-up:** Why can't you filter `WHERE ROW_NUMBER() OVER (...) = 1` directly?

### Q2.4: In Power BI, what is the difference between a Calculated Column and a Measure?
- **Difficulty:** Intermediate | **Topic Tested:** Power BI & DAX
- **Expected Answer:** A Calculated Column is computed row-by-row during data refresh and stored in memory; a Measure is computed dynamically at query time based on filter context.
- **Practical Example:** `Profit = Sales - Cost` per row can be a column, but `Profit Margin % = DIVIDE(SUM(Profit), SUM(Sales))` *must* be a Measure so it recalculates correctly when sliced by Region or Year.
- **Common Incorrect Answer:** "Measures are only for sums, columns are for everything else."
- **Follow-up:** What happens if you average a Calculated Column's percentage in a visual? (Wrong weighted average).

---

## LEVEL 3 — ADVANCED QUESTIONS

### Q3.1: How does `CALCULATE()` work in DAX, and why is it important?
- **Difficulty:** Advanced | **Topic Tested:** DAX Filter Context
- **Expected Answer:** `CALCULATE()` evaluates an expression in a modified filter context.
- **Detailed Explanation:** It can add, overwrite, or remove filters (e.g., using `ALL()` or `REMOVEFILTERS()`), making it essential for % of total, YoY comparisons, and conditional KPIs.
- **Practical Example:** `Total Sales East = CALCULATE(SUM(Sales[Amount]), Region[Name] = "East")`
- **Common Incorrect Answer:** "CALCULATE is just like Excel's SUM."
- **Follow-up:** What is the difference between Filter Context and Row Context?

### Q3.2: Explain a p-value to a non-technical business manager.
- **Difficulty:** Advanced | **Topic Tested:** Statistical Interpretation
- **Expected Answer:** A p-value measures how likely we are to see our observed result (or something more extreme) purely by random chance, assuming there is actually no real difference.
- **Detailed Explanation:** A small p-value (typically < 0.05) suggests the difference is unlikely to be random luck. However, statistical significance does not automatically mean *business* significance.
- **Practical Example:** An A/B test shows Button B has a 0.2% higher click rate with p = 0.01 (statistically significant due to huge traffic), but the revenue gain is too small to justify engineering cost.
- **Common Incorrect Answer:** "The p-value is the probability that the null hypothesis is true."
- **Follow-up:** What is a Type I vs. Type II error in a business context?

---

## LEVEL 4 — PRACTICAL & SCENARIO-BASED QUESTIONS

### Q4.1: Sales Performance — Revenue is up 15% YoY, but Profit is down 5%. How do you investigate?
- **Difficulty:** Scenario | **Topic Tested:** Business & Variance Analysis
- **Expected Answer:** Decompose Profit = Revenue − Costs. Check if discounting increased, product mix shifted toward lower-margin items, or COGS/logistics costs spiked.
- **Practical Example:** Segment margin % by product category and region, and compare average discount % this year vs. last year.
- **Common Incorrect Answer:** "Sales team is doing great, so it must be an accounting error."
- **Follow-up:** What metrics would you put on an executive slide to explain this?

### Q4.2: Inventory Management — You notice frequent stock-outs on fast-moving SKUs while warehouse holding costs are high. What do you analyze?
- **Difficulty:** Scenario | **Topic Tested:** Inventory & Procurement Analytics
- **Expected Answer:** Perform ABC-XYZ analysis (value vs. demand variability), check reorder points vs. vendor lead times, and identify slow-moving/obsolete stock tying up capital.
- **Practical Example:** Calculate Inventory Turnover, Days of Inventory on Hand (DOH), and Vendor On-Time In-Full (OTIF) rate.
- **Common Incorrect Answer:** "Just order more of everything."
- **Follow-up:** How do you calculate safety stock conceptually?

### Q4.3: Loan Operations — Average Loan Turnaround Time (TAT) looks normal (4 days), but customers are complaining. Why?
- **Difficulty:** Scenario | **Topic Tested:** Operations & Distribution Analysis
- **Expected Answer:** The Mean (4 days) may be hiding a skewed distribution or extreme tail delays. Check Median, 90th/95th percentile TAT, and break TAT down by process stage (intake, underwriting, disbursement).
- **Practical Example:** 80% of loans finish in 2 days, but 20% get stuck in underwriting for 12+ days.
- **Common Incorrect Answer:** "The data says 4 days, so customers are exaggerating."
- **Follow-up:** Which chart best shows this bottleneck? (Box plot or Histogram + stage-wise bar chart).

---

## LEVEL 5 — INTERVIEW COMMUNICATION

### Q5.1: How do you approach an unfamiliar dataset?
- **Expected Answer:** 1) Clarify the business question; 2) Inspect shape, columns, and data types; 3) Check missing values, duplicates, and outliers; 4) Run univariate/bivariate EDA; 5) Validate findings against domain logic.
- **Common Incorrect Answer:** "I immediately start building charts in Power BI."

### Q5.2: What would you do when stakeholders disagree with your analysis?
- **Expected Answer:** Listen without defensiveness, verify data definitions and filters together, check if they have domain context not captured in the data, and align on the shared business goal.
- **Common Incorrect Answer:** "Show them the SQL code to prove I'm right."
