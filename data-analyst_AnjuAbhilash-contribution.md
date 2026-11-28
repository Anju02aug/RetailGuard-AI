# My Contribution – Data Analyst - Anju Abhilash
## RetailGuard AI: Inventory Anomaly Detection and Investigation Dashboard

### My Role - Anju Abhilash

I contributed to RetailGuard AI as a Data Analyst, focusing on retail data preparation, investigation metrics, inventory reconciliation and rule-based anomaly identification.

### 1. Dataset Preparation and Understanding
- Studied the available retail dataset and its 16 source columns.
- Identified the data fields relevant to inventory, sales, discounts and demand analysis.
- Worked with a 750-record investigation dataset for the prototype.
- Identified the need for additional stock movement fields to demonstrate inventory reconciliation.
- Kept synthetic demonstration fields distinguishable from original source data.

### 2. Inventory Reconciliation
Defined and applied the inventory reconciliation logic:

Expected Closing Stock = Opening Stock + Purchases Received + Customer Returns Restocked − Units Sold − Supplier Returns

Inventory Variance = Actual Closing Stock − Expected Closing Stock

Used the variance to identify records that require further investigation.

### 3. Rule-Based Alert Identification
Worked on three investigation indicators:

- **Inventory alerts:** Identify unusual differences between expected and actual closing stock.
- **Discount alerts:** Flag discounts meeting the demonstration threshold of 20% or more.
- **Customer returns alerts:** Flag return quantities meeting the demonstration threshold of 4 units or more.

These are demonstration rules and require calibration using actual retailer data before production use.

### 4. Data Validation and JavaScript Processing
Contributed to the JavaScript processing logic to:
- Validate required data fields.
- Check duplicate case identifiers.
- Calculate expected stock and inventory variance.
- Generate rule-based alert indicators.
- Assign review priority and suggest the next investigation check.

### 5. Summary Metrics
The 750-record demonstration dataset produced:

| Metric | Result |
|---|---:|
| Total records | 750 |
| Inventory alerts | 80 |
| Discount alerts | 131 |
| Customer returns alerts | 245 |
| Unique records with at least one alert | 379 |

Alert categories overlap, so category totals are not the same as unique alerted records.

### 6. My Workflow Contribution
Worked on the five-node n8n data-processing workflow:
1. Manual Trigger
2. HTTP Request
3. Extract from File
4. Code in JavaScript
5. Summary Node

The workflow retrieves the dataset, extracts records, processes investigation rules and generates summary metrics.

### 7. Team Contributions
RetailGuard AI was a collaborative project.

- My contribution: Data analysis, dataset preparation, reconciliation logic, investigation indicators and data-processing workflow.
- Dashboard development: Handled by another team member.
- Quality assurance and testing: Handled by another team member.
- Other project activities: Coordinated across the project team.

### 8. Learning and Project Outcome
This project helped me apply data analysis concepts to a retail business problem using Excel, JavaScript and n8n.

It strengthened my understanding of data validation, inventory metrics, business rules, anomaly identification and communicating investigation findings.

### Important Project Limitation
RetailGuard AI is a rule-based investigation-support prototype. An alert is an indication for human review, not proof of fraud. Some inventory movement fields are synthetic demonstration data, and the rules need validation against real retail data before production use.
