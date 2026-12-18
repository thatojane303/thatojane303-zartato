/**
 * Thandi is a local informational mock only.
 * It does not fetch a live market feed, call a contract, or set a token price.
 */
const fs = require("node:fs");
const path = require("node:path");

const EXAMPLE_STALE_AFTER_MS = 24 * 60 * 60 * 1000;

function isReferenceDataStale(timestamp, now = Date.now(), staleAfterMs = EXAMPLE_STALE_AFTER_MS) {
  if (!Number.isFinite(timestamp) || !Number.isFinite(now) || timestamp > now) {
    return true;
  }

  return now - timestamp > staleAfterMs;
}

function fetchReferencePrice(timestamp, observedAt = Date.now()) {
  return {
    source: "example-only",
    price: 45.5,
    currency: "ZAR",
    commodity: "A-Grade 10kg potato bag (example)",
    timestamp,
    stale: isReferenceDataStale(timestamp, observedAt),
    note: "Mock data for display testing only. ZRT has no peg or redemption value.",
  };
}

function writeDashboardTile(data, outputDirectory = path.join(process.cwd(), "dashboard", "tiles")) {
  fs.mkdirSync(outputDirectory, { recursive: true });
  const outputPath = path.join(outputDirectory, "thandi-info.json");
  const stale = isReferenceDataStale(data?.timestamp);
  const tile = {
    service: "thandi-mock",
    status: "example-only",
    stalePolicy: "Example data older than 24 hours is stale",
    ...data,
    stale,
  };

  fs.writeFileSync(outputPath, JSON.stringify(tile, null, 2));
  return outputPath;
}

if (require.main === module) {
  const data = fetchReferencePrice(Date.now());
  const outputPath = writeDashboardTile(data);
  console.log("Mock Thandi tile written:", outputPath);
}

module.exports = {
  EXAMPLE_STALE_AFTER_MS,
  fetchReferencePrice,
  isReferenceDataStale,
  writeDashboardTile,
};
