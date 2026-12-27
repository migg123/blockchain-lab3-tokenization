# Blockchain Lab 3 | Challenge 0 - Tokenization

[SpeedRun Ethereum](https://speedrunethereum.com/challenge/tokenization) | Scaffold-ETH 2 | Hardhat

## Local setup

Use Node.js >= 22.13.0. Run `corepack yarn install` and open three terminals in this directory.

1. `corepack yarn chain`
2. `corepack yarn deploy`
3. `corepack yarn start`

Open [My NFTs](http://localhost:3000/myNFTs), fund the local wallet from the faucet, mint an NFT and transfer it to another wallet. Inspect ownerOf in Debug Contracts and the Transfer event in Transfers.

Run `corepack yarn test` to test the contract. Development uses Hardhat. Production uses Sepolia and requires `corepack yarn deploy --network sepolia` before building the frontend.
