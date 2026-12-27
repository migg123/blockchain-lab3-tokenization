//
// This script executes when you run 'yarn test'
//

import { network } from "hardhat";
import { expect } from "chai";
import type { YourCollectible } from "../types/ethers-contracts/index.js";

describe("🚩 Challenge: 🎟 Tokenization 🤓", function () {
  let myContract: YourCollectible;
  let ethers: Awaited<ReturnType<typeof network.create>>["ethers"];

  before(async function () {
    ({ ethers } = await network.create());
  });

  describe("YourCollectible", function () {
    const contractAddress = process.env.CONTRACT_ADDRESS;

    let contractArtifact: string;
    if (contractAddress) {
      // For the autograder
      contractArtifact = `contracts/download-${contractAddress}.sol:YourCollectible`;
    } else {
      contractArtifact = "contracts/YourCollectible.sol:YourCollectible";
    }

    it("Should deploy the contract", async function () {
      const YourCollectibleFactory = await ethers.getContractFactory(contractArtifact);
      myContract = (await YourCollectibleFactory.deploy()) as YourCollectible;
      console.log("\t", " 🛰  Contract deployed on", await myContract.getAddress());
    });

    it("Transfers ownership without changing metadata and prevents an unauthorized transfer", async function () {
      const [sender, recipient, outsider] = await ethers.getSigners();
      const factory = await ethers.getContractFactory(contractArtifact);
      const nft = (await factory.deploy()) as YourCollectible;
      const cid = "QmYwAPJzv5CZsnAzt8auVZRnGiRAz9gLJ7WZf3fZqJwM3C";
      await (await nft.mintItem(sender.address, cid)).wait();
      const id = await nft.tokenOfOwnerByIndex(sender.address, 0n);
      expect(await nft.ownerOf(id)).to.equal(sender.address);
      expect(await nft.tokenURI(id)).to.equal("https://ipfs.io/ipfs/" + cid);

      await expect(
        nft.connect(outsider).transferFrom(sender.address, outsider.address, id),
      ).to.be.revertedWithCustomError(nft, "ERC721InsufficientApproval");
      await expect(nft.connect(sender).transferFrom(sender.address, recipient.address, id))
        .to.emit(nft, "Transfer")
        .withArgs(sender.address, recipient.address, id);
      expect(await nft.ownerOf(id)).to.equal(recipient.address);
      expect(await nft.balanceOf(sender.address)).to.equal(0n);
      expect(await nft.balanceOf(recipient.address)).to.equal(1n);
      expect(await nft.tokenURI(id)).to.equal("https://ipfs.io/ipfs/" + cid);
    });

    describe("mintItem()", function () {
      it("Should be able to mint an NFT", async function () {
        const [owner] = await ethers.getSigners();

        console.log("\t", " 🧑‍🏫 Tester Address: ", owner.address);

        const startingBalance = await myContract.balanceOf(owner.address);
        console.log("\t", " ⚖️ Starting balance: ", Number(startingBalance));

        console.log("\t", " 🔨 Minting...");
        const mintResult = await myContract.mintItem(owner.address, "QmfVMAmNM1kDEBYrC2TPzQDoCRFH6F5tE1e9Mr4FkkR5Xr");
        console.log("\t", " 🏷  mint tx: ", mintResult.hash);

        console.log("\t", " ⏳ Waiting for confirmation...");
        const txResult = await mintResult.wait();
        expect(txResult?.status).to.equal(1);

        console.log("\t", " 🔎 Checking new balance: ", Number(startingBalance));
        expect(await myContract.balanceOf(owner.address)).to.equal(startingBalance + 1n);
      });

      it("Should track tokens of owner by index", async function () {
        const [owner] = await ethers.getSigners();
        const startingBalance = await myContract.balanceOf(owner.address);
        const token = await myContract.tokenOfOwnerByIndex(owner.address, startingBalance - 1n);
        expect(token).to.greaterThan(0);
      });
    });
  });
});
