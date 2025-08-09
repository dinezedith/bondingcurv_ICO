// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";


const LockModule = buildModule("CURV", (m) => {

  const NAME = "CURVE";
  const SYMBOL = "CRV";
  const INITIAL_SUPPLY = 1*1e18;
  const INITIAL_PRICE = 0.001*1e18;
  const SLOPE = 0.00001*1e18;

  //USDT -TEST

    const token = m.contract("CURV", [NAME, SYMBOL, INITIAL_SUPPLY, INITIAL_PRICE, SLOPE]);


  return {token};
});

export default LockModule;
