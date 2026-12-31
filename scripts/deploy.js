const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

const RECORD_FILES = {
  baseSepolia: "deployments/base-sepolia.json",
  baseMainnet: "deployments/base-mainnet.json",
};

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  if (!deployer) {
    throw new Error(
      "No deployer is configured. Add a funded testnet wallet PRIVATE_KEY to your local .env (see .env.example and SECRETS_SETUP.md) before deploying."
    );
  }

  const deployerAddress = await deployer.getAddress();
  console.log("Deploying with:", deployerAddress);
  const balance = await hre.ethers.provider.getBalance(deployerAddress);
  console.log("Balance:", hre.ethers.formatEther(balance), "ETH on", hre.network.name);

  if (balance === 0n) {
    throw new Error(
      `Deployer ${deployerAddress} has 0 ETH on ${hre.network.name}. Fund it with Base Sepolia test ETH from a faucet, then rerun the deploy command.`
    );
  }

  console.log("\nDeploying ZarTATO fixed-supply ERC-20...");
  const Token = await hre.ethers.getContractFactory("ZarTATO");
  const token = await Token.deploy();
  await token.waitForDeployment();
  const tokenAddr = await token.getAddress();
  console.log("ZarTATO deployed to:", tokenAddr);

  const receipt = await token.deploymentTransaction().wait();
  const totalSupply = await token.totalSupply();
  const fixedSupply = await token.FIXED_SUPPLY();
  const deployerBalance = await token.balanceOf(deployerAddress);
  const network = await hre.ethers.provider.getNetwork();
  const code = await hre.ethers.provider.getCode(tokenAddr);

  if (!code || code === "0x") {
    throw new Error(`No contract bytecode found at ${tokenAddr} on ${hre.network.name}.`);
  }
  if (totalSupply !== fixedSupply) {
    throw new Error(
      `Unexpected total supply ${totalSupply.toString()}; expected ${fixedSupply.toString()}.`
    );
  }

  console.log("\nDeployment summary");
  console.log("Token address:", tokenAddr);
  console.log("Deployer:", deployerAddress);
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", network.chainId.toString());
  console.log("Transaction:", receipt.hash);
  console.log("Block:", receipt.blockNumber);
  console.log("Total supply:", hre.ethers.formatEther(totalSupply), "ZRT");
  console.log("Deployer balance:", hre.ethers.formatEther(deployerBalance), "ZRT");
  console.log("\nNext steps: verify the testnet contract on BaseScan and update the deployment record only after confirming the address.");
  console.log("This deployment does not create a liquidity pool, lock LP tokens, vest team tokens, or provide a market-price feed.");

  const out = {
    token: tokenAddr,
    deployer: deployerAddress,
    network: hre.network.name,
    chainId: Number(network.chainId),
    transactionHash: receipt.hash,
    blockNumber: receipt.blockNumber,
    totalSupply: totalSupply.toString(),
    timestamp: new Date().toISOString(),
  };

  fs.writeFileSync("deployment.json", JSON.stringify(out, null, 2));
  console.log("Local deployment.json written (ignored by git).");

  const recordPath = RECORD_FILES[hre.network.name];
  if (recordPath && fs.existsSync(recordPath)) {
    const record = JSON.parse(fs.readFileSync(recordPath, "utf8"));
    record.status = "deployed";
    record.token = {
      ...record.token,
      address: tokenAddr,
      verified: false,
    };
    record.deployment = {
      deployer: deployerAddress,
      transactionHash: receipt.hash,
      blockNumber: receipt.blockNumber,
      chainId: Number(network.chainId),
      totalSupply: totalSupply.toString(),
      timestamp: out.timestamp,
    };
    if (typeof record.note === "string") {
      record.note = "Deployed via scripts/deploy.js. Confirm the address and transaction on BaseScan before marking verified.";
    }
    fs.writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
    console.log(`Deployment record updated: ${recordPath}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
