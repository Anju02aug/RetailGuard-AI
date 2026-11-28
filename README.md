# RetailGuard AI – Inventory Anomaly Detection & Investigation

**An explainable, rule-based retail inventory investigation-support prototype built using Excel, JavaScript and n8n.**

> Don't investigate everything. Investigate what matters first.

## Project Overview

RetailGuard AI helps retail operations teams identify unusual inventory differences, high discounts and customer return patterns across stores.

The prototype processes retail records, applies defined business rules, highlights records requiring review and generates summary KPIs to support investigation prioritisation.

**Important:** Alerts are investigation signals, not proof of fraud. Final decisions require human verification.

## Business Problem

Retail operations teams work with large volumes of inventory and sales data. Unusual stock differences, discounts and returns can be difficult to identify and prioritise manually.

RetailGuard AI demonstrates how data processing and workflow automation can help bring these exceptions to attention.

## Key Features

- Inventory variance analysis using a stock reconciliation formula.
- Rule-based discount anomaly identification.
- Customer returns alert identification.
- Data validation and duplicate Case ID checks.
- Review priority classification.
- Summary KPI aggregation to support operational review.

## Technology Stack

- **Excel:** Dataset preparation and analysis
- **JavaScript:** Business rules, calculations and validation
- **n8n:** Workflow automation and data processing
- **GitHub:** Version control and project documentation

## Workflow Architecture

The current five-node workflow:

1. Manual Trigger – starts the workflow.
2. HTTP Request – retrieves the Excel dataset.
3. Extract from File – converts the workbook into structured records.
4. Code in JavaScript – applies validation, calculations and alert rules.
5. Summary Node – aggregates key metrics.

## Dataset

The prototype uses a 750-record retail investigation dataset.

The dataset includes inventory, discount and customer returns indicators. Some stock movement fields are synthetic demonstration data used to test the reconciliation logic.

## Project Evidence

- [Workflow documentation](workflow-documentation.md)
- [750-record dataset](retailguard_cases.xlsx)
- [Workflow screenshot](assets/screenshots/n8nWorkflowRetailGuard_DataAnalyst_AnjuAbhilash.jpeg)
- [Project poster](assets/poster/Retailguard-AI_Poster.png)

## Business Rules Implementation

The JavaScript business rules engine processes retail records and applies:
- Inventory variance calculation
- Discount threshold alerts
- Customer returns alerts
- Data-quality validation
- Review-priority classification
- Recommended investigation checks

[View JavaScript Business Rules](assets/code/retailguard_business_rules.js)

## Guardrails

- **Explainable alerts:** Every flag is based on defined business rules.
- **No automatic fraud claims:** An alert is an investigation signal, not proof of fraud.
- **Human-in-the-loop:** Final investigation decisions require manager verification.
- **Data quality first:** Missing or duplicate inputs are flagged before relying on results.
- **Data transparency:** Synthetic stock-movement fields are clearly identified as demonstration data.

## Current Project Status

This is a working rule-based prototype demonstrating retail data processing, business-rule validation, anomaly flagging and KPI aggregation.

GenAI-based explanations, RAG, AI agents, live POS/ERP integration and production deployment are future enhancements, not part of the current five-node workflow.

## My Contribution – Data Analyst

My contribution focused on:

- Identifying the data inputs and business metrics required for retail investigation.
- Preparing and analysing the demonstration dataset.
- Defining inventory, discount and returns indicators.
- Developing JavaScript-based business rules and validation logic.
- Supporting stock reconciliation and review-priority calculations.
- Defining summary KPIs and documenting the workflow.

  ## Project Demonstration

Watch the two video for a better understanding of RetailGuard AI workflow demonstration:


Explore the RetailGuard AI workflow through the following video demonstrations:

1. [▶ Watch Demo 1 – RetailGuard AI](https://www.loom.com/share/45ca60ee3d58453b837751dfabfa7b2f)
2. [▶ Watch Demo 2 – RetailGuard AI](https://www.loom.com/share/5ebb583c051b45a38ef511aaeb817fb4)

*Both demonstrations are hosted on Loom.*

## Responsible Investigation

RetailGuard AI is designed to support human decision-making. It highlights unusual records for review and does not automatically declare fraud or assign blame.

---

**Project:** RetailGuard AI – Inventory Anomaly Detection & Investigation  
**Repository:** [GitHub – RetailGuard-AI](https://github.com/Anju02aug/RetailGuard-AI)
