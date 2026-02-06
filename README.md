# DappToken02 - ERC-20 Token & ICO Platform

A complete ERC-20 token implementation on the Ethereum blockchain with a crowdsale (ICO) website.

## Project Overview

This project includes:
- **DappToken02.sol** - ERC-20 Token Smart Contract
- **DappToken02Sale.sol** - Crowdsale Smart Contract
- **Web Interface** - Buy tokens through the dApp

## Prerequisites

Before deployment, ensure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Truffle** - ERC20 token and smart contract platform
- **Ganache CLI** or **Ganache GUI** - Local Ethereum blockchain
- **MetaMask** - Browser wallet for Ethereum interaction
- **Git** - Version control

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/DappToken02.git
cd DappToken02
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Truffle globally (if not already installed)
```bash
npm install -g truffle
```

### 4. Install Ganache CLI (optional - for local blockchain)
```bash
npm install -g ganache-cli
```

## Local Development & Testing

### Step 1: Start Local Blockchain
**Option A - Using Ganache GUI:**
- Download and install [Ganache](https://trufflesuite.com/ganache/)
- Click "Quickstart" to start a local blockchain on `http://127.0.0.1:7545`

**Option B - Using Ganache CLI:**
```bash
ganache-cli
```

### Step 2: Compile Smart Contracts
```bash
truffle compile
```

### Step 3: Deploy to Local Network
```bash
truffle migrate --network development
```

### Step 4: Run Tests
```bash
truffle test
```

### Step 5: Start Dev Server
```bash
npm run dev
```

The application will open at `http://localhost:3000` with live reload enabled.

## Deployment to Testnet (Sepolia)

### Step 1: Create Environment Configuration
Create a `.env` file in the root directory:
```
MNEMONIC=your_metamask_seed_phrase_here
INFURA_KEY=your_infura_project_id
```

Get these from:
- **MNEMONIC**: Your MetaMask seed phrase
- **INFURA_KEY**: [Infura.io](https://infura.io/) - Free API key

### Step 2: Update truffle-config.js
The configuration is already set up to support Sepolia. Just ensure your .env file is configured.

### Step 3: Deploy to Sepolia
```bash
truffle migrate --network sepolia
```

### Step 4: Verify Contract on Etherscan
After deployment, you'll get contract addresses. Verify them on [Etherscan Sepolia](https://sepolia.etherscan.io/):
```bash
truffle run verify YourContractName --network sepolia
```

## Deployment to Mainnet (Production)

### ⚠️ WARNING: Only do this with real funds you can afford to lose!

```bash
truffle migrate --network mainnet
```

## Configuration Files

- **truffle-config.js** - Network and compiler configuration
- **migrations/2_deploy_contracts.js** - Smart contract deployment script
- **contracts/** - Solidity smart contracts
- **src/js/app.js** - Frontend DApp logic

## Smart Contract Details

### Token Supply & Price
- **Total Supply**: 1,000,000 tokens
- **Available for Sale**: 750,000 tokens
- **Token Price**: 0.001 ETH (in wei: 1000000000000000)

### Contract Addresses
After deployment, contract addresses will be in:
- `build/contracts/DappToken02.json`
- `build/contracts/DappToken02Sale.json`

## Usage

1. **Connect MetaMask** to the appropriate network (Local/Sepolia/Mainnet)
2. **Visit the dApp** at `http://localhost:3000`
3. **View Token Info** - See current price and availability
4. **Buy Tokens** - Send ETH to receive tokens
5. **Check Balance** - View your token balance

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### MetaMask connection issues
- Ensure MetaMask is pointing to the correct network
- For local development: Add custom RPC `http://127.0.0.1:7545`
- Network ID: 5777 (Ganache)

### Contract deployment fails
- Ensure Ganache is running
- Check gas limits in migrations
- Verify sufficient balance in deployer account

## Security Notes

- Never commit `.env` file to Git
- Never share your MNEMONIC or private key
- Test thoroughly on testnet before mainnet deployment
- Consider contract audits before mainnet production

## Resources

- [Truffle Documentation](https://trufflesuite.com/docs/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Ethereum Development](https://ethereum.org/en/developers/)
