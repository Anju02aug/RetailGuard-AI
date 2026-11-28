
const items = $input.all();

// Track duplicate case IDs
const seenCaseIds = new Set();

return items.map((item) => {
  const row = item.json;

  // Helper to safely convert values to numbers
  const toNumber = (value) => {
    if (value === null || value === undefined || value === "") {
      return null;
    }

    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  };

  // Read source and synthetic stock movement fields
  const openingStock = toNumber(row["Synthetic Opening Stock"]);
  const purchasesReceived = toNumber(row["Synthetic Purchases Received"]);
  const customerReturns = toNumber(row["Synthetic Customer Returns Restocked"]);
  const unitsSold = toNumber(row["Source Units Sold"]);
  const supplierReturns = toNumber(row["Synthetic Supplier Returns"]);
  const actualClosingStock = toNumber(row["Synthetic Actual Closing Stock"]);
  const discount = toNumber(row["Source Discount (%)"]);

  // Validate case identity
  const caseId = row["Case ID"];
  const duplicateCaseId = caseId
    ? seenCaseIds.has(caseId)
    : false;

  if (caseId) {
    seenCaseIds.add(caseId);
  }

  const validationIssues = [];

  if (!caseId) validationIssues.push("Missing Case ID");
  if (!row["Date"]) validationIssues.push("Missing Date");
  if (!row["Store ID"]) validationIssues.push("Missing Store ID");
  if (!row["Product ID"]) validationIssues.push("Missing Product ID");
  if (duplicateCaseId) validationIssues.push("Duplicate Case ID");

  // Validate required stock movement inputs
  const stockInputs = [
    openingStock,
    purchasesReceived,
    customerReturns,
    unitsSold,
    supplierReturns,
    actualClosingStock
  ];

  if (stockInputs.some(value => value === null)) {
    validationIssues.push("Missing or invalid stock movement input");
  }

  // Calculate expected closing stock and variance
  let expectedClosingStock = null;
  let inventoryVariance = null;

  if (stockInputs.every(value => value !== null)) {
    expectedClosingStock =
      openingStock +
      purchasesReceived +
      customerReturns -
      unitsSold -
      supplierReturns;

    inventoryVariance =
      actualClosingStock - expectedClosingStock;
  }

  // Apply rule-based alert thresholds
  const inventoryAlert =
    inventoryVariance !== null &&
    Math.abs(inventoryVariance) >= 5;

  const discountAlert =
    discount !== null &&
    discount >= 20;

  const returnsAlert =
    customerReturns !== null &&
    customerReturns >= 4;

  // Identify triggered alerts
  const alertReasons = [];

  if (inventoryAlert) {
    alertReasons.push("Inventory variance alert");
  }

  if (discountAlert) {
    alertReasons.push("High discount alert");
  }

  if (returnsAlert) {
    alertReasons.push("Customer returns alert");
  }

  // Determine data quality status
  const dataQualityStatus =
    validationIssues.length > 0
      ? "REVIEW_DATA"
      : "VALIDATED_FOR_RULES";

  // Determine investigation priority
  const reviewPriority =
    alertReasons.length > 0
      ? "Review Required"
      : "No Rule Triggered";

  // Recommend the next investigation check
  let nextCheck = "No rule-based alert. Continue routine monitoring.";

  if (inventoryAlert) {
    nextCheck =
      "Verify stock count, goods receipts, stock transfers and returns records.";
  } else if (discountAlert) {
    nextCheck =
      "Review discount approvals, promotion records and pricing exceptions.";
  } else if (returnsAlert) {
    nextCheck =
      "Verify customer return records and restocking entries.";
  }

  if (validationIssues.length > 0) {
    nextCheck =
      "Resolve data-quality issues before relying on the alert results.";
  }

  return {
    json: {
      ...row,

      "Expected Closing Stock": expectedClosingStock,
      "Inventory Variance": inventoryVariance,

      "Inventory Alert": inventoryAlert,
      "Discount Alert": discountAlert,
      "Returns Alert": returnsAlert,

      "Alert Reasons": alertReasons,
      "Data Quality Status": dataQualityStatus,
      "Validation Issues": validationIssues,

      "Review Priority": reviewPriority,
      "Next Check Recommendation": nextCheck
    }
  };
});
