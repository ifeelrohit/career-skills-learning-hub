# DATA ANALYTICS PRACTICAL PROJECT ROADMAP

> [!NOTE]
> These 8 progressive projects are tailored to your business background (operations, finance, procurement, inventory, MIS). No metrics or results are fabricated—you will compute actuals when you execute each project.

---

### Project 1: Sales Performance Analysis (Beginner)
- **Tools:** Excel (Tables, `XLOOKUP`, `SUMIFS`, PivotTables, Charts)
- **Business Problem:** Management needs a monthly view of revenue, discount impact, and regional sales performance.
- **Dataset Requirements & Data Dictionary:** `Orders` (`order_id`, `order_date`, `customer_id`, `product_id`, `qty`, `unit_price`, `discount_pct`), `Products` (`product_id`, `category`, `unit_cost`).
- **Analytical Questions:** Which categories drive the most revenue vs. profit? How do discounts affect margin?
- **Cleaning Requirements:** Standardize dates, trim product names, remove duplicate `order_id`s.
- **Visualizations:** Monthly revenue trend (Line), Category margin comparison (Bar), Interactive Slicers.
- **Deliverables & GitHub:** Cleaned `.xlsx` workbook + 1-page dashboard + `README.md` with screenshots.
- **Interview Explanation:** Focus on how you separated revenue from margin to spot unprofitable discounting.

### Project 2: Financial Transaction Analysis (Beginner–Intermediate)
- **Tools:** Excel + SQL (PostgreSQL)
- **Business Problem:** Reconcile ledger transactions, flag anomalies, and track expense categories against budget.
- **Dataset Requirements & Data Dictionary:** `Transactions` (`txn_id`, `txn_date`, `account_id`, `category`, `amount`, `txn_type`), `Budget` (`category`, `month`, `budget_amt`).
- **Analytical Questions:** Where are actual expenses exceeding budget? Are there duplicate or weekend/unusual transactions?
- **Cleaning Requirements:** Handle negative/credit signs consistently, parse date formats.
- **SQL Tasks:** `GROUP BY` category/month, `JOIN` actuals to budget, `CASE WHEN` to flag over-budget categories.
- **Visualizations:** Budget vs. Actual Variance bar chart.
- **Deliverables & GitHub:** `.sql` scripts + variance summary + `README.md`.
- **Interview Explanation:** Highlight your accounting/MIS rigor in reconciling actuals vs. budget.

### Project 3: Loan Operations & Turnaround Time (TAT) Analysis (Intermediate)
- **Tools:** SQL (PostgreSQL) + Excel/Power BI
- **Business Problem:** Customers complain about slow loan approvals despite a seemingly normal average TAT.
- **Dataset Requirements & Data Dictionary:** `Loan_Applications` (`app_id`, `submitted_at`, `underwriting_start`, `approved_at`, `disbursed_at`, `branch`, `loan_type`, `status`).
- **Analytical Questions:** Which stage causes the biggest delay? What is the Median and 90th percentile TAT by branch?
- **Cleaning Requirements:** Filter out incomplete/cancelled applications, handle null timestamps.
- **SQL Tasks:** Date-diff calculations per stage, `PERCENTILE_CONT`, `RANK()` branches by SLA compliance.
- **Visualizations:** Stage-wise bottleneck bar chart, TAT distribution histogram/box plot.
- **Deliverables & GitHub:** SQL queries + SLA dashboard + `README.md`.
- **Interview Explanation:** Explain why Mean TAT hid tail delays and how stage-level analysis pinpointed the bottleneck.

### Project 4: Inventory & Stock Movement Analysis (Intermediate)
- **Tools:** Python (Pandas) + Power BI
- **Business Problem:** Balance stock-out risk on fast-moving items against high holding costs on slow-moving stock.
- **Dataset Requirements & Data Dictionary:** `Inventory_Movements` (`sku_id`, `date`, `opening_stock`, `received_qty`, `issued_qty`, `closing_stock`, `unit_cost`).
- **Analytical Questions:** Which SKUs are A/B/C by value? What is the Inventory Turnover and Days of Inventory on Hand (DOH)?
- **Cleaning Requirements:** Fix negative stock glitches, align SKU codes.
- **Python Tasks:** Compute rolling 30-day demand, turnover ratio, and ABC classification in Pandas.
- **Visualizations:** ABC Pareto chart, Stock-out risk matrix.
- **Deliverables & GitHub:** Jupyter Notebook + Power BI report + `README.md`.
- **Interview Explanation:** Connect inventory metrics directly to working capital optimization.

### Project 5: Procurement & Vendor Performance (Intermediate–Advanced)
- **Tools:** SQL + Power BI
- **Business Problem:** Evaluate vendor reliability (On-Time In-Full), price variance, and lead-time consistency.
- **Dataset Requirements & Data Dictionary:** `Purchase_Orders` (`po_id`, `vendor_id`, `po_date`, `expected_date`, `delivered_date`, `ordered_qty`, `received_qty`, `po_price`, `std_price`).
- **Analytical Questions:** Which vendors have the lowest OTIF %? Which vendors have high lead-time variance?
- **Cleaning Requirements:** Standardize vendor names, handle partial deliveries.
- **SQL Tasks:** Compute OTIF flags, price variance %, and vendor scorecards using CTEs.
- **Visualizations:** Vendor Scorecard (OTIF % vs. Spend scatter plot).
- **Deliverables & GitHub:** SQL pipeline + Power BI Vendor Scorecard + `README.md`.
- **Interview Explanation:** Explain how vendor segmentation supports procurement negotiation.

### Project 6: Employee Operations & Productivity (Intermediate)
- **Tools:** Python (Pandas, Matplotlib/Seaborn)
- **Business Problem:** Understand workload distribution, overtime trends, and task completion efficiency across teams.
- **Dataset Requirements & Data Dictionary:** `Tasks_Log` (`emp_id`, `team`, `task_date`, `hours_logged`, `tasks_completed`, `error_count`).
- **Analytical Questions:** Does higher overtime correlate with higher error rates? Which teams are overloaded?
- **Cleaning Requirements:** Remove test entries, cap impossible daily hours (>24h).
- **Python Tasks:** EDA, correlation analysis, team-level aggregations.
- **Visualizations:** Scatter plot (Hours vs. Error Rate), Team workload box plots.
- **Deliverables & GitHub:** EDA Notebook + insights summary + `README.md`.
- **Interview Explanation:** Emphasize data ethics (analyzing process bottlenecks, not unfairly penalizing individuals).

### Project 7: Executive Business KPI Dashboard (Advanced)
- **Tools:** Power BI (Star Schema, DAX, Time Intelligence)
- **Business Problem:** Consolidate Sales, Inventory, and Finance KPIs into one self-service executive dashboard.
- **Dataset Requirements & Data Dictionary:** Fact tables (`Fact_Sales`, `Fact_Inventory`) + Dimension tables (`Dim_Date`, `Dim_Product`, `Dim_Customer`, `Dim_Region`).
- **Analytical Questions:** YoY growth, MoM trends, Margin %, Inventory Turnover, Top/Bottom performers.
- **Cleaning Requirements:** Power Query transformations, proper `Dim_Date` table.
- **DAX Tasks:** `CALCULATE`, `TOTALYTD`, `SAMEPERIODLASTYEAR`, dynamic KPI cards.
- **Visualizations:** 3-page interactive Power BI report with drill-through and slicers.
- **Deliverables & GitHub:** `.pbix` file + screenshots + `README.md`.
- **Interview Explanation:** Walk through your Star Schema design and DAX filter context choices.

### Project 8: End-to-End Data Analytics Capstone (Industry-Ready)
- **Tools:** SQL (PostgreSQL) + Python (Pandas) + Power BI + Git/GitHub
- **Business Problem:** Full-lifecycle business case (e.g., Retail/Supply Chain profitability & customer retention).
- **Workflow:** Raw CSVs → PostgreSQL (schema & cleaning) → Python (EDA, outlier/hypothesis testing) → Power BI (Star Schema & executive dashboard) → GitHub + Notion portfolio.
- **Deliverables & GitHub:** Complete repository with `/sql`, `/notebooks`, `/powerbi`, and executive `README.md`.
- **Interview Explanation:** 3-minute structured walkthrough: Business Problem → Data & Cleaning → Key Insights → Business Recommendation.
