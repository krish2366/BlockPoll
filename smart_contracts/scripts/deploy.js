const { ethers } = require("hardhat")

async function main(){

  const [deployer] = await ethers.getSigners();

  console.log("Deploying BlockPoll Contract...");
  console.log("Deployer's Address:", deployer.address);

  const BlockPoll = await ethers.getContractFactory("BlockPoll");

  const blockPoll = await BlockPoll.deploy();

  await blockPoll.waitForDeployment();

  console.log("BlockPoll successfully deployed at address:", await blockPoll.getAddress());
  
}

main().catch((err) =>{
  console.error(err);
  process.exitCode = 1;
})