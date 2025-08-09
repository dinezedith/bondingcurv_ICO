import { run } from "hardhat";

async function main() {
  try {
const ADMIN = "0x0e200447E85e104d82E839D57Ce998740F0c1535";
const USDT = "0x561703805DDdB4aFe937B490150a13e31a59A35c";
const GORA = "0xd48C589b5cb0EF0de09e411499Ac6C2C93a6dF12";
const GORALP = "0xCfbE712C382931A98c776E7Ac1D8bF540CC4cCCB";
const Purchase = "0xA751fD4C06b5e09b38A03b9948992c700f7C658A";


    // USDT
    await run("verify:verify", {
      address: USDT,
      constructorArguments: [ADMIN],
    });

    // GORA
    await run("verify:verify", {
      address: GORA,
      constructorArguments: [ADMIN],
    });

    // GORA LP
    await run("verify:verify", {
      address: GORALP,
      constructorArguments: [USDT, GORA, ADMIN],
    });

    // GORA purchase
    await run("verify:verify", {
      address: Purchase,
      constructorArguments: [ADMIN, GORALP, USDT, GORA],
    });


    console.log("✅ Contract successfully verified on Etherscan!");
  } catch (error) {
    console.error("❌ Verification failed:", error);
    process.exit(1);
  }
}

main();
