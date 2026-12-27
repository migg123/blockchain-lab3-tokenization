# Blockchain Lab 3 | Challenge 0 - Tokenization

[SpeedRun Ethereum](https://speedrunethereum.com/challenge/tokenization) | Scaffold-ETH 2 | Hardhat

## Sepolia

[DApp](https://lab3-tokenization-migg123.vercel.app/myNFTs) | [YourCollectible](https://sepolia.etherscan.io/address/0x7AB4DE2006c4608865fB9D7bA7a8719129dCDEDd#code) | [Deployment](https://sepolia.etherscan.io/tx/0x93c51ff9a75f751a113c1145cb035433e721e2e2b9893c7ceebb93a7ccbfc9b9) | [Sourcify](https://repo.sourcify.dev/contracts/full_match/11155111/0x7AB4DE2006c4608865fB9D7bA7a8719129dCDEDd/)

## Local setup

Use Node.js >= 22.13.0. Run `corepack yarn install` and open three terminals in this directory.

1. `corepack yarn chain`
2. `corepack yarn deploy`
3. `corepack yarn start`

Open [My NFTs](http://localhost:3000/myNFTs), fund the local wallet from the faucet, mint an NFT and transfer it to another wallet. Inspect ownerOf in Debug Contracts and the Transfer event in Transfers.

Run `corepack yarn test` to test the contract. Development uses Hardhat. Production uses Sepolia and requires `corepack yarn deploy --network sepolia` before building the frontend.
