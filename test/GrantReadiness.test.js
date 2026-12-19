const { expect } = require("chai");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { ethers } = require("hardhat");
const thandi = require("../oracle/thandi");

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
const ROOT = path.resolve(__dirname, "..");

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

function readText(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

describe("Grant-readiness evidence", function () {
  it("keeps the grant packet explicitly marked as pre-launch and not ready", async function () {
    const grantSubmission = readText("GRANT_SUBMISSION.md");
    const readme = readText("README.md");

    expect(grantSubmission).to.include("ZarTATO is **not ready to submit**");
    expect(grantSubmission).to.include("not an application or an eligibility promise");
    expect(readme).to.include("repository is pre-launch");
  });

  it("records no deployed contract address", function () {
    const sepolia = readJson("deployments/base-sepolia.json");
    const mainnet = readJson("deployments/base-mainnet.json");

    expect(sepolia.status).to.equal("not-deployed");
    expect(sepolia.token.address).to.equal(ZERO_ADDRESS);
    expect(sepolia.token.verified).to.equal(false);
    expect(mainnet.status).to.equal("not-deployed");
    expect(mainnet.token.address).to.equal(ZERO_ADDRESS);
  });

  it("marks the market data integration as mock-only", function () {
    const oracle = readText("oracle/thandi.js");
    const readme = readText("README.md");
    const policy = readText("DATA_SOURCES.md");
    const contract = readText("contracts/ZarTATO.sol");
    const bot = readText("bot.js");

    expect(oracle).to.include("local informational mock only");
    expect(oracle).to.include("source: \"example-only\"");
    expect(oracle).to.include("24 * 60 * 60 * 1000");
    expect(readme).to.include("local mock only");
    expect(policy).to.include("Missing, invalid, or future timestamps are treated as stale");
    expect(contract).not.to.include("Price discovery via Aerodrome");
    expect(bot).to.include("no live price");
    expect(bot).not.to.include("Aerodrome DEX only");
  });

  it("handles fresh and stale mock timestamps", function () {
    const now = Date.UTC(2026, 11, 18, 21, 0, 0);
    const fresh = thandi.fetchReferencePrice(now, now);
    const staleTimestamp = now - thandi.EXAMPLE_STALE_AFTER_MS - 1;

    expect(fresh.source).to.equal("example-only");
    expect(fresh.stale).to.equal(false);
    expect(thandi.fetchReferencePrice(staleTimestamp, now).stale).to.equal(true);
    expect(thandi.fetchReferencePrice(now + 1, now).stale).to.equal(true);
    expect(thandi.isReferenceDataStale(staleTimestamp, now)).to.equal(true);
    expect(thandi.isReferenceDataStale(Number.NaN, now)).to.equal(true);
    expect(thandi.isReferenceDataStale(now + 1, now)).to.equal(true);
    expect(thandi.fetchReferencePrice(undefined, now).stale).to.equal(true);

    const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "zartato-thandi-"));
    const tilePath = thandi.writeDashboardTile(
      { timestamp: staleTimestamp },
      tempDirectory
    );
    const tile = JSON.parse(fs.readFileSync(tilePath, "utf8"));
    fs.rmSync(tempDirectory, { recursive: true, force: true });

    expect(tile.stale).to.equal(true);
  });

  it("keeps reference data fresh at the 24-hour limit and stale just beyond it", function () {
    const now = Date.UTC(2026, 11, 18, 21, 0, 0);
    const atLimit = now - thandi.EXAMPLE_STALE_AFTER_MS;
    const beyondLimit = atLimit - 1;

    expect(thandi.fetchReferencePrice(atLimit, now).stale).to.equal(false);
    expect(thandi.fetchReferencePrice(beyondLimit, now).stale).to.equal(true);
  });

  it("provides a pilot protocol without inventing participant results", function () {
    const protocol = readText("PILOT_PROTOCOL.md");
    const results = readText("PILOT_RESULTS_TEMPLATE.md");

    expect(protocol).to.include("No pilot, participant count, usage metrics, or consent records");
    expect(protocol).to.include("No participant should be asked to purchase ZRT");
    expect(results).to.include("**Status:** not conducted");
    expect(results).to.include("No pilot results are available");
    expect(results).to.include("| Consented participants | 0 | 0 | Placeholder only |");
    expect(results).to.include("| Successful sessions | 0 | 0 | Placeholder only |");
  });

  it("does not claim an audit or liquidity implementation", function () {
    const grantSubmission = readText("GRANT_SUBMISSION.md");

    expect(grantSubmission).to.include("Security review");
    expect(grantSubmission).to.include("Not completed");
    expect(grantSubmission).to.include("Liquidity, reserves, or vesting");
    expect(grantSubmission).to.include("Not implemented");
  });

  it("keeps contract supply consistent with grant documentation", async function () {
    const Token = await ethers.getContractFactory("ZarTATO");
    const token = await Token.deploy();
    await token.waitForDeployment();

    const fixedSupply = ethers.parseUnits("1000000000", 18);
    const grantSubmission = readText("GRANT_SUBMISSION.md");

    expect(await token.FIXED_SUPPLY()).to.equal(fixedSupply);
    expect(await token.totalSupply()).to.equal(fixedSupply);
    expect(grantSubmission).to.include("1,000,000,000 ZRT");
  });
});
