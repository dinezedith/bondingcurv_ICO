import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";
import DefaultLayout from "@/layouts/default";

export default function IndexPage() {
  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-xl text-center justify-center">
          <span className={title()}>Buy and sell tokens instantly&nbsp;</span>
          <span className={title({ color: "violet" })}> price set on-chain by a transparent bonding curve.&nbsp;</span>
          <br />
          <span className={title()}>
          with regardless experience.
          </span>
          <div className={subtitle({ class: "mt-4" })}>
          Connect your wallet to see live pricing, mint new tokens with ETH, or burn tokens for ETH — no order book, guaranteed liquidity.
          </div>
        </div>


        <div className="mt-8">
          <Snippet hideCopyButton hideSymbol variant="bordered">
            <span>
              Get token{" "}
              <Code color="primary">Buy</Code>
            </span>
          </Snippet>
        </div>
      </section>
    </DefaultLayout>
  );
}
