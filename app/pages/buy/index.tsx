'useClient'
import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import {Card, CardHeader, CardBody, CardFooter} from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Link } from "@heroui/link";
import {Image} from "@heroui/image";
import { Spacer } from "@heroui/spacer";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import {readContract, waitForTransactionReceipt, writeContract } from "@wagmi/core";
import { abi, token } from "@/config/abi";
import { parseEther } from "viem";
import { config } from "@/config/wagmi";
import {useState, useEffect} from "react";
import { addToast } from "@heroui/toast";
import {Alert} from "@heroui/alert";


export default function buy() {

  const [amount, setAmount] = useState("");
  const [tAmount, setTAmount] = useState(0);
  const [price, setPrice] = useState(" ");
  const [tokenSupply, settokenSupply] = useState(" ");


  const name:string = "CURVE";
  const symbol: string = "CRV";

useEffect(() => {
  const fetchTokenAmount = async () => {
    try {
      const tokenAmount: any = await readContract(config, {
        abi: abi,
        address: token,
        functionName: "currentPrice",
      });
      setPrice(parseInt(tokenAmount)/1e18);

      const supply: any = await readContract(config, {
        abi: abi,
        address: token,
        functionName: "totalSupply",
      });
      settokenSupply(parseInt(supply)/1e18);
      console.log(parseInt(supply)/1e18);
    } catch (err) {
      console.error("Error fetching token amount:", err);
    }
  };

  fetchTokenAmount();
}, [amount]);

  const returnAmount:any = () => {
    return tAmount;
  }

  const handlegetTokenPrice = async(event:any) => {
    try{
      setAmount(event.target.value);
      const tokenAmount:any = await readContract(config, {
        abi:abi,
        address:token,
        functionName:"estimateTokensForEth",
        args: [
          parseEther(amount)
        ]
      });
      console.log((parseInt(tokenAmount))/1e18);
      setTAmount(parseInt(tokenAmount)/1e18)

    }catch(error){
        console.log(error)
    }
  }

  const handleBuy = async () => {
    try {
     console.log(amount);
     const hash = await writeContract(config, {
      abi: abi,
      address: token,
      functionName : "buy",
      value: parseEther(amount)
    });

    await waitForTransactionReceipt(config, {
      hash: hash
    })
    console.log(hash);
    addToast({
        title: "Success",
        description: "https://testnet.bsccsan.com/tx/"+ `${hash}`,
        color: "success"
      })
    window.location.reload()
    } catch (error) {
      console.log(error)
      addToast({
        title: "Error",
        description: `${error}`,
        color: "danger"
      })
    }


  }

  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl text-center justify-center">
          <span className={title()}> Bonding Curve token&nbsp;</span>
          <span className={title({ color: "violet" })}> Buy using ETH &nbsp;</span>
          <br />
        </div>
      </section>
        <div className = "flex">
          <Card className="max-w-[600px]">
          <CardHeader className="flex gap-3">
            <Image
              alt="logo"
              height={40}
              radius="sm"
              src="https://img.icons8.com/?size=100&id=NU48HGBGk0Do&format=png&color=000000"
              width={40}
            />
            <div className="flex flex-col">
              <p className="text-md color-violet">Buy - curve bonding tokens</p>
              <p className="text-small text-default-500"></p>
            </div>
          </CardHeader>
          <Divider />
          <CardBody>
          <Input
            isRequired
            className="max-w-xs"
            label="Enter ETH value"
            type="number"
            onChange = {handlegetTokenPrice}/>
          <Spacer y= {5}/>
          <p className="text-default-500 text-small">Return value in CURV: {returnAmount}</p>
          <Spacer y= {5} />
      <Textarea
      isDisabled
      className="max-w-xs"
      defaultValue="* by clicking proceed the browser wallet will popup"
      labelPlacement="outside"
    /> 
      </CardBody>
          <Divider />
          <CardFooter>
          <Button color="primary" onPress={handleBuy}>proceed to Buy</Button>
          </CardFooter>
        </Card>
         <Spacer x = {500}/>
          <Card className="max-w-[400px]">
          <CardHeader className="flex gap-3">
            <div className="flex flex-col">
              <p className="text-md">Token MetaData</p>
              <p className="text-small text-default-500">bonding curv</p>
            </div>
          </CardHeader>
          <Divider />
          <CardBody>
            <p>Name: {name}</p>
            <p>Symbol: {symbol}</p>
            <p>supply: {tokenSupply}</p>
            <p>price: {price}</p>
          </CardBody>
          <Divider />
          <CardFooter>
            <Link isExternal showAnchorIcon href="https://github.com/dinezedith">
              Visit source code on GitHub.
            </Link>
          </CardFooter>
        </Card>
        </div>
    
    <Spacer x = {1}/>
     
    </DefaultLayout>
  );
}
