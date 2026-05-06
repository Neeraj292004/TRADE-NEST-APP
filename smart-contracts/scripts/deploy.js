import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // Deploy ERC20 Token (CryptoAsset)
  const tokenName = "Groww Crypto Coin";
  const tokenSymbol = "GCC";
  
  const CryptoAsset = await ethers.getContractFactory("CryptoAsset");
  const token = await CryptoAsset.deploy(tokenName, tokenSymbol, deployer.address);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("CryptoAsset deployed to:", tokenAddress);

  // Deploy Exchange
  const rate = 1000; // 1 ETH = 1000 GCC tokens
  const CryptoExchange = await ethers.getContractFactory("CryptoExchange");
  const exchange = await CryptoExchange.deploy(tokenAddress, rate);
  await exchange.waitForDeployment();
  const exchangeAddress = await exchange.getAddress();
  console.log("CryptoExchange deployed to:", exchangeAddress);

  // Fund Exchange with tokens (e.g., 500,000 tokens)
  const fundAmount = ethers.parseUnits("500000", 18);
  const fundTx = await token.transfer(exchangeAddress, fundAmount);
  await fundTx.wait();
  console.log("Exchange funded with 500000 GCC tokens");

  // Send some ETH to the exchange contract so it can pay sellers
  const ethFundTx = await deployer.sendTransaction({
    to: exchangeAddress,
    value: ethers.parseEther("10.0") // 10 ETH
  });
  await ethFundTx.wait();
  console.log("Exchange funded with 10 ETH");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
