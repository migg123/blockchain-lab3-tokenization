"use client";

import Image from "next/image";
import Link from "next/link";
import { Address } from "@scaffold-ui/components";
import { useAccount } from "wagmi";
import { BugAntIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useTargetNetwork } from "~~/hooks/scaffold-eth";

const Home = () => {
  const { address: connectedAddress } = useAccount();
  const { targetNetwork } = useTargetNetwork();

  return (
    <div className="flex items-center flex-col grow pt-10">
      <div className="px-5">
        <h1 className="text-center text-4xl font-bold">Lab 3 | NFT Gallery</h1>
        <div className="mt-4 flex justify-center">
          <Address address={connectedAddress} chain={targetNetwork} />
        </div>
      </div>
      <Image className="mt-8 max-w-full" src="/hero.png" width={727} height={231} alt="Tokenization" />
      <div className="px-5 text-center">
        <p>Mint an ERC-721 collectible, send it to another wallet, then check who owns it.</p>
        <Link href="/myNFTs" className="btn btn-primary">
          My NFTs
        </Link>
        <Link href="/transfers" className="btn btn-outline ml-3">
          Transfers
        </Link>
      </div>
      <div className="flex justify-center items-center gap-12 flex-col md:flex-row">
        <div className="flex flex-col bg-base-100 border border-base-300 px-10 py-10 text-center items-center max-w-xs">
          <BugAntIcon className="h-8 w-8" />
          <p>
            Tinker with your smart contract using the{" "}
            <Link href="/debug" className="link">
              Debug Contracts
            </Link>{" "}
            tab.
          </p>
        </div>
        <div className="flex flex-col bg-base-100 border border-base-300 px-10 py-10 text-center items-center max-w-xs">
          <MagnifyingGlassIcon className="h-8 w-8" />
          <p>
            Explore your local transactions with the{" "}
            <Link href="/blockexplorer" className="link">
              Block Explorer
            </Link>{" "}
            tab.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
