# RetailGuard AI – n8n Workflow Documentation

## 1. Workflow Overview

**Workflow Name:** RetailGuardAI_Inventory Investigation_Anju

RetailGuard AI is a retail inventory investigation-support prototype designed to identify unusual inventory differences, discount patterns and customer return activity.

The n8n workflow automates data retrieval, Excel extraction, rule-based analysis and summary generation.

**Workflow approach:** Manual execution using n8n.

## 2. Node-wise Documentation

### Node 1 – Manual Trigger

**Purpose:** Starts the workflow when the user manually executes it.

**Use case:** Allows the analyst to control when the retail dataset is processed.

**Output:** Initiates the next node in the workflow.

### Node 2 – HTTP Request

**Purpose:** Retrieves the Excel dataset from a public GitHub raw file URL.

**Use case:** Automates dataset retrieval instead of manually downloading and uploading the file for every execution.

**Output:** Provides the Excel file to the extraction node.

### Node 3 – Extract from File

**Purpose:** Extracts structured records from the downloaded Excel workbook.

**Use case:** Converts spreadsheet data into records that can be processed by JavaScript.

**Output:** Structured data items for analysis.

### Node 4 – Code in JavaScript

**Purpose:** Applies data validation, inventory calculations and rule-based anomaly identification.

**Key activities:**
- Processes individual investigation records.
- Calculates expected closing stock using the available stock movement fields.
- Compares expected closing stock with actual closing stock.
- Identifies inventory variance alerts.
- Flags unusually high discounts using the demonstration threshold.
- Flags unusual customer return quantities using the demonstration threshold.
- Checks selected data quality conditions.
- Assigns review priority and suggests the next investigation check.

**Inventory reconciliation formula:**

Expected Closing Stock = Opening Stock + Purchases Received + Customer Returns Restocked − Units Sold − Supplier Returns

Inventory Variance = Actual Closing Stock − Expected Closing Stock

**Output:** Processed investigation records with calculated values, validation results and alert indicators.

### Node 5 – Summary Node

**Purpose:** Aggregates the processed investigation records into summary metrics.

**Use case:** Provides an overall view of the dataset and the identified alert categories.

**Demonstration output:**
- Total records processed: 750
- Inventory alerts: 80
- Discount alerts: 131
- Customer returns alerts: 245
- Unique records with at least one alert: 379

**Important:** Alert categories can overlap. Therefore, the category counts should not be added to calculate the number of unique alerted records.

## 3. Workflow Limitations and Data Notes

- This is a rule-based demonstration workflow, not an autonomous AI fraud detection system.
- The stock movement fields used for inventory reconciliation are synthetic demonstration fields.
- The demonstration thresholds require validation against real retail history before production use.
- An alert indicates a case for investigation; it does not prove fraud or misconduct.
- The workflow produces processed records and summary metrics. Dashboard development and QA were handled separately by other team members.

## 4. Project Principle

**Detect intelligently. Explain transparently. Decide responsibly.**
