# DATA ANALYTICS COMPLETE LEARNING ROADMAP

> [!NOTE]
> **Modular & Flexible Design:** No fixed daily hours or deadlines. Complete one module at a time at your own pace alongside your other two learning tracks. Modules are strictly ordered by dependency.

---

### Module 01: Computer, Data & File Fundamentals `[SUPPLEMENTAL + SCREENSHOT: JSON/CSV/Excel]`
- **Learning Objectives:** Understand how data is stored, structured, and moved across business systems without silent corruption.
- **Prerequisites:** None.
- **Detailed Subtopics:** Data types (int, float, string, boolean, date/time); Structured vs. unstructured data; File formats (CSV, XLSX, JSON); Encoding (UTF-8); Data lifecycle (collection → storage → cleaning → analysis → reporting).
- **Concepts to Understand:** Why CSV strips leading zeros (e.g., `00123` → `123`); why dates break across regional formats (`DD/MM/YYYY` vs `MM/DD/YYYY`).
- **Tools Required:** Text editor, Microsoft Excel.
- **Practical Exercises:** Open a raw CSV in Notepad vs. Excel; identify delimiter, encoding, and data type issues.
- **Real-World Business Applications:** Importing bank statements, ERP exports, and vendor lists without losing account numbers or dates.
- **Common Mistakes:** Double-clicking CSVs directly in Excel and saving over them, corrupting IDs and dates.
- **Interview Questions:** What is the difference between CSV and XLSX? What is structured vs. unstructured data?
- **Practical Assessment:** Import a messy CSV with leading zeros and dates into Excel cleanly using Power Query / Text Import.
- **Completion Criteria:** Can explain data types and safely import CSV/JSON/Excel files without data loss.

### Module 02: Business Arithmetic & Descriptive Statistics `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Master business math and descriptive statistics to summarize datasets accurately.
- **Prerequisites:** Module 01.
- **Detailed Subtopics:** Percentages, ratios, % change (MoM, YoY), weighted averages; Mean, Median, Mode; Range, Variance, Standard Deviation; Percentiles and Quartiles.
- **Concepts to Understand:** When Mean misleads (skewed data/outliers) vs. Median; what Standard Deviation tells you about operational consistency.
- **Tools Required:** Calculator, Excel.
- **Practical Exercises:** Calculate MoM revenue growth, weighted average unit cost, and Mean vs. Median order value on a skewed dataset.
- **Real-World Business Applications:** Comparing vendor delivery times (average vs. consistency), salary/order value analysis.
- **Common Mistakes:** Averaging percentages directly instead of using weighted averages.
- **Interview Questions:** When would you use Median instead of Mean? What does a high standard deviation indicate?
- **Practical Assessment:** Summarize a 50-row sales/operations dataset with central tendency and spread metrics and write a 3-sentence interpretation.
- **Completion Criteria:** Can compute and interpret Mean, Median, Std Dev, and % growth without formula errors.

### Module 03: Excel Foundations, Cleaning & Formulas `[SCREENSHOT]`
- **Learning Objectives:** Build fast, reliable Excel workflows for cleaning and summarizing business data.
- **Prerequisites:** Module 01, Module 02.
- **Detailed Subtopics:** Shortcuts & navigation; Tables & structured references; Sorting & filtering; Conditional formatting; Data validation; Text functions (`LEFT`, `RIGHT`, `MID`, `LEN`, `TRIM`, `CONCAT`); Date functions (`TODAY`, `DATEDIF`, `EOMONTH`); Logical (`IF`, `IFS`, `AND`, `OR`).
- **Concepts to Understand:** Relative (`A1`) vs. Absolute (`$A$1`) references; why Excel Tables (`Ctrl+T`) prevent broken ranges.
- **Tools Required:** Microsoft Excel.
- **Practical Exercises:** Clean a messy customer/vendor sheet (trim spaces, split codes, standardize dates, flag overdue invoices with `IF`).
- **Real-World Business Applications:** MIS reporting, invoice aging, procurement tracking.
- **Common Mistakes:** Hardcoding numbers inside formulas; forgetting `$` when dragging formulas.
- **Interview Questions:** How do you clean extra spaces and inconsistent text in Excel? Difference between `IF` and `IFS`?
- **Practical Assessment:** Clean a 200-row messy dataset and add dynamic status flags.
- **Completion Criteria:** Completed cleaning exercise with zero formula errors (`#VALUE!`, `#REF!`).

### Module 04: Advanced Excel — Lookups, PivotTables, Power Query & Dashboards `[SCREENSHOT]`
- **Learning Objectives:** Combine multiple tables, automate repeatable cleaning, and build interactive Excel dashboards.
- **Prerequisites:** Module 03.
- **Detailed Subtopics:** `SUMIFS`, `COUNTIFS`; `VLOOKUP`, `HLOOKUP`, `XLOOKUP`, `INDEX + MATCH`; PivotTables & PivotCharts; Slicers; Power Query basics; Dashboard layout.
- **Concepts to Understand:** Why `XLOOKUP` / `INDEX+MATCH` beat `VLOOKUP` (left-lookup, column-insert safety); how Power Query records repeatable steps.
- **Tools Required:** Microsoft Excel.
- **Practical Exercises:** Merge Orders and Customers tables using `XLOOKUP`; build a PivotTable summary + Slicers; automate a monthly CSV cleanup in Power Query.
- **Real-World Business Applications:** Monthly sales & inventory MIS dashboards, vendor reconciliation.
- **Common Mistakes:** Using `VLOOKUP` with `TRUE` (approximate match) unintentionally; not refreshing PivotTables after data updates.
- **Interview Questions:** `VLOOKUP` vs `XLOOKUP` vs `INDEX+MATCH`? How does `SUMIFS` work?
- **Practical Assessment:** Build a 1-page interactive Sales/Inventory Excel Dashboard from raw data.
- **Completion Criteria:** Dashboard updates cleanly when new rows are added.

### Module 05: SQL & Relational Database Fundamentals `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Understand relational databases and write core SQL queries to retrieve and filter data.
- **Prerequisites:** Module 01.
- **Detailed Subtopics:** Tables, rows, columns; Primary Keys & Foreign Keys; `SELECT`, `DISTINCT`, `WHERE`, `AND/OR/IN/BETWEEN/LIKE`, `ORDER BY`, `LIMIT`, Aliases.
- **Concepts to Understand:** Order of SQL execution (`FROM` → `WHERE` → `SELECT` → `ORDER BY` → `LIMIT`); `NULL` handling (`IS NULL` vs `= NULL`).
- **Tools Required:** PostgreSQL (or SQLite/DB Fiddle/SQLBolt).
- **Practical Exercises:** Write 15–20 basic queries filtering orders, customers, and products.
- **Real-World Business Applications:** Extracting specific transaction subsets from company databases.
- **Common Mistakes:** Using `= NULL` instead of `IS NULL`; forgetting quotes around text strings.
- **Interview Questions:** What is a Primary Key vs. Foreign Key? What is the difference between `WHERE` and `ORDER BY`?
- **Practical Assessment:** Solve 10 retrieval queries on a sample retail database.
- **Completion Criteria:** Can write clean `SELECT-WHERE-ORDER BY` queries from scratch.

### Module 06: SQL Aggregations & Joins `[SCREENSHOT]`
- **Learning Objectives:** Summarize data across groups and combine multiple relational tables accurately.
- **Prerequisites:** Module 05.
- **Detailed Subtopics:** `SUM`, `AVG`, `COUNT`, `MIN`, `MAX`; `GROUP BY`, `HAVING`; `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL JOIN`, `SELF JOIN`, `UNION` / `UNION ALL`.
- **Concepts to Understand:** `WHERE` (filters rows before grouping) vs. `HAVING` (filters groups after grouping); how `LEFT JOIN` preserves unmatched records; join cardinality (1-to-many) and avoiding duplicate inflation.
- **Tools Required:** PostgreSQL.
- **Practical Exercises:** Solve 25–30 SQL questions on grouping and multi-table joins (e.g., customers with zero orders, revenue by category).
- **Real-World Business Applications:** Combining Purchase Orders with Vendor Master and Invoice tables.
- **Common Mistakes:** Putting aggregate functions in `WHERE`; using `INNER JOIN` when `LEFT JOIN` is needed (silently dropping records).
- **Interview Questions:** `WHERE` vs `HAVING`? `INNER JOIN` vs `LEFT JOIN`? `UNION` vs `UNION ALL`?
- **Practical Assessment:** Write 5 multi-table aggregation queries and verify row counts.
- **Completion Criteria:** Can explain join outputs and solve 25+ SQL problems independently.

### Module 07: Advanced SQL — CTEs, Subqueries, Window Functions & Optimization `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Solve complex analytical business problems using modular SQL and window functions.
- **Prerequisites:** Module 06.
- **Detailed Subtopics:** `CASE WHEN`; Subqueries; Common Table Expressions (`CTEs`); Window Functions (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG()`, `LEAD()`, running totals); Date/text functions; Views & Indexes basics.
- **Concepts to Understand:** Window functions keep row-level detail while computing across a window (`PARTITION BY`, `ORDER BY`), unlike `GROUP BY` which collapses rows.
- **Tools Required:** PostgreSQL.
- **Practical Exercises:** Calculate top 3 products per category, MoM revenue growth using `LAG()`, and customer retention cohorts.
- **Real-World Business Applications:** Ranking top vendors, tracking loan TAT stages, running cash-flow balances.
- **Common Mistakes:** Confusing `RANK()` (skips numbers on ties) with `DENSE_RANK()` (no gaps); filtering window functions directly in `WHERE` instead of wrapping in a CTE.
- **Interview Questions:** `ROW_NUMBER` vs `RANK` vs `DENSE_RANK`? Why use a CTE over a subquery?
- **Practical Assessment:** Solve 5 interview-level SQL case problems (top-N per group, MoM growth, retention).
- **Completion Criteria:** Can write CTE + Window Function queries without syntax errors.

### Module 08: Python Programming Fundamentals `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Write clean Python scripts using core data structures and control flow.
- **Prerequisites:** Module 01.
- **Detailed Subtopics:** Variables, data types; Conditions (`if/elif/else`) & Loops (`for`, `while`); Functions; Lists, Tuples, Dictionaries, Sets; File handling & `try/except`; Modules, packages, virtual environments; APIs & JSON basics.
- **Concepts to Understand:** Mutable (lists, dicts) vs. immutable (tuples, strings); when to use a dictionary (key-value lookup) vs. a list.
- **Tools Required:** Python 3, VS Code / Jupyter Notebook.
- **Practical Exercises:** Write a script to parse a JSON/CSV file, categorize transactions, and handle missing keys safely.
- **Real-World Business Applications:** Automating repetitive file processing and API data pulls.
- **Common Mistakes:** Modifying a list while iterating over it; indentation errors; not using `try/except` for bad inputs.
- **Interview Questions:** List vs. Tuple vs. Set vs. Dictionary? What is a virtual environment?
- **Practical Assessment:** Build a small Python script that reads a CSV, computes summary stats, and writes a clean output.
- **Completion Criteria:** Can write functions, loops, and dictionary/list operations confidently.

### Module 09: NumPy & Pandas for Data Manipulation `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Load, clean, transform, group, and merge datasets efficiently in Python.
- **Prerequisites:** Module 08.
- **Detailed Subtopics:** NumPy arrays, indexing, reshaping, vectorized math; Pandas Series & DataFrames; `read_csv` / `read_excel`; Selection (`loc`, `iloc`), filtering; Missing values (`isna`, `fillna`, `dropna`); Duplicates; `groupby`, `merge`, `apply`; DateTime (`pd.to_datetime`); Exporting data.
- **Concepts to Understand:** Why vectorization is faster than Python `for` loops; `loc` (label-based) vs. `iloc` (integer-position-based).
- **Tools Required:** Python, NumPy, Pandas, Jupyter Notebook.
- **Practical Exercises:** Load a messy retail/loan dataset, clean nulls and dates, merge with a lookup table, and compute group aggregations.
- **Real-World Business Applications:** Processing datasets too large for Excel (>1M rows).
- **Common Mistakes:** `SettingWithCopyWarning` when slicing without `.copy()`; using `inplace=True` blindly.
- **Interview Questions:** `loc` vs `iloc`? How do you handle missing values in Pandas? `merge` vs `concat`?
- **Practical Assessment:** Complete an end-to-end Pandas data cleaning & aggregation notebook.
- **Completion Criteria:** Can manipulate DataFrames without relying on manual Excel edits.

### Module 10: Data Cleaning & Exploratory Data Analysis (EDA) `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Systematically audit data quality and uncover patterns, anomalies, and relationships.
- **Prerequisites:** Module 02, Module 09.
- **Detailed Subtopics:** Data quality dimensions (completeness, accuracy, consistency, timeliness); Missing value strategies; Duplicate detection; Outlier detection (IQR, Z-score); Univariate, Bivariate, Multivariate analysis; Correlation analysis.
- **Concepts to Understand:** Correlation does not imply causation; never drop outliers or nulls without understanding *why* they exist.
- **Tools Required:** Python (Pandas, Matplotlib/Seaborn) or Excel.
- **Practical Exercises:** Perform a full EDA on an unfamiliar dataset and write a 1-page findings summary.
- **Real-World Business Applications:** Auditing financial transactions for anomalies; investigating sudden drops in sales.
- **Common Mistakes:** Jumping to charts before checking duplicates, nulls, and data types.
- **Interview Questions:** How do you approach an unfamiliar dataset? How do you handle outliers?
- **Practical Assessment:** Deliver a documented EDA notebook with 5+ data-backed observations.
- **Completion Criteria:** Follows a repeatable EDA checklist and explains findings clearly.

### Module 11: Data Visualization & Storytelling `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Choose the right chart for the question and design clear, honest visuals.
- **Prerequisites:** Module 02, Module 10.
- **Detailed Subtopics:** Chart selection (Bar, Line, Histogram, Box plot, Scatter plot); Matplotlib & Seaborn basics; Visual perception & hierarchy; Data storytelling; Avoiding misleading charts (truncated axes, 3D pie charts).
- **Concepts to Understand:** Line = trend over time; Bar = category comparison; Histogram/Box = distribution; Scatter = relationship between two numeric variables.
- **Tools Required:** Matplotlib, Seaborn, Excel, Power BI.
- **Practical Exercises:** Create 4 distinct chart types for a dataset and write a clear headline takeaway for each.
- **Real-World Business Applications:** Executive presentations, monthly business reviews (MBR).
- **Common Mistakes:** Using pie charts with 10+ categories; cluttering charts with gridlines and unnecessary colors.
- **Interview Questions:** When do you use a histogram vs. a bar chart? How do you spot a misleading chart?
- **Practical Assessment:** Redesign a cluttered/misleading chart into a clean, executive-ready visual.
- **Completion Criteria:** Every chart has a clear title, labeled axes, and a business takeaway.

### Module 12: Power BI, Data Modeling & DAX `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Build star-schema data models, write DAX measures, and create interactive Power BI dashboards.
- **Prerequisites:** Module 04, Module 06, Module 11.
- **Detailed Subtopics:** Power BI Desktop & Power Query; Star Schema (Fact vs. Dimension tables); Relationships (1-to-many, single-direction); DAX fundamentals; Measures vs. Calculated Columns; `CALCULATE`; Filter Context vs. Row Context; Time Intelligence (`TOTALYTD`, `SAMEPERIODLASTYEAR`); KPIs, Slicers, Drill-through; Publishing.
- **Concepts to Understand:** Why Star Schema beats flat tables; why Measures are dynamic (evaluated at query time) while Calculated Columns are static (stored in memory).
- **Tools Required:** Power BI Desktop.
- **Practical Exercises:** Model a Sales/Inventory dataset into a Star Schema, write 5 DAX measures (Total Sales, YoY %, Margin %), and build a 2-page interactive report.
- **Real-World Business Applications:** Self-service BI dashboards for management and operations teams.
- **Common Mistakes:** Creating bi-directional relationships unnecessarily; using Calculated Columns when a Measure is needed.
- **Interview Questions:** Measure vs. Calculated Column? What is Star Schema? How does `CALCULATE` work?
- **Practical Assessment:** Build and present a working Power BI `.pbix` dashboard.
- **Completion Criteria:** Model has clean 1-to-many relationships and dynamic DAX measures.

### Module 13: Probability, Hypothesis Testing & Business Analytics `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Apply statistical reasoning and domain KPIs to drive business decisions.
- **Prerequisites:** Module 02, Module 10.
- **Detailed Subtopics:** Probability basics; Sampling & Confidence Intervals; Hypothesis Testing (Null/Alternative, p-value, Type I/II errors); A/B Testing; Regression fundamentals; Business KPIs (Sales, Customer Churn, Inventory Turnover, Procurement Vendor OTIF, Financial Variance, Loan TAT).
- **Concepts to Understand:** What a p-value actually means; statistical significance vs. practical business significance; Root-Cause Analysis (RCA).
- **Tools Required:** Excel, Python (SciPy/Statsmodels), Power BI.
- **Practical Exercises:** Analyze an A/B test result; perform a budget-vs-actual variance analysis; calculate inventory turnover and stock-out risk.
- **Real-World Business Applications:** Testing pricing/marketing changes, optimizing procurement and inventory levels.
- **Common Mistakes:** Stopping an A/B test early; confusing statistical significance with business impact.
- **Interview Questions:** Explain p-value to a non-technical manager. How do you design an A/B test?
- **Practical Assessment:** Complete a business case study with KPIs, statistical check, and actionable recommendations.
- **Completion Criteria:** Can translate statistical outputs into plain-English business recommendations.

### Module 14: Professional Practice, Git/GitHub & Portfolio `[SCREENSHOT + SUPPLEMENTAL]`
- **Learning Objectives:** Package your work professionally, collaborate reproducibly, and communicate with stakeholders.
- **Prerequisites:** Modules 01–13.
- **Detailed Subtopics:** Problem definition & data requirements; Stakeholder communication; Documentation (`README.md`); Data ethics & privacy (PII handling); Reproducibility; Git & GitHub basics; Portfolio presentation (GitHub + Notion).
- **Concepts to Understand:** Framing analysis around business decisions, not just tools; protecting sensitive customer/financial data.
- **Tools Required:** Git, GitHub, Notion, Markdown.
- **Practical Exercises:** Push 2–3 completed projects to GitHub with clean `README.md` files (Problem, Approach, Key Insights, Screenshots).
- **Real-World Business Applications:** Job applications, technical interviews, stakeholder sign-off.
- **Common Mistakes:** Uploading raw datasets with PII; writing `README`s that only list tools instead of business impact.
- **Interview Questions:** How do you handle stakeholders who disagree with your data? Walk me through your portfolio project.
- **Practical Assessment:** Complete GitHub portfolio with at least 3 documented projects.
- **Completion Criteria:** Ready to apply and interview for Data Analyst roles.
