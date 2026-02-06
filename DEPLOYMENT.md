# DappToken02 Deployment Checklist

## Phase 1: GitHub Setup (5 minutes)

- [ ] Create new repository on GitHub
- [ ] Run in project directory:
  ```bash
  git init
  git add .
  git commit -m "Initial commit"
  git branch -M main
  git remote add origin https://github.com/yourusername/DappToken02.git
  git push -u origin main
  ```

## Phase 2: Local Testing (10 minutes)

- [ ] Open Ganache (GUI or CLI)
  ```bash
  ganache-cli
  ```
- [ ] Install dependencies:
  ```bash
  npm install
  ```
- [ ] Compile contracts:
  ```bash
  truffle compile
  ```
- [ ] Deploy to local network:
  ```bash
  truffle migrate --network development
  ```
- [ ] Run tests:
  ```bash
  truffle test
  ```
- [ ] Start dev server:
  ```bash
  npm run dev
  ```

## Phase 3: Testnet Deployment (Sepolia) (15-20 minutes)

### Prerequisites:
- [ ] Have MetaMask installed
- [ ] Have test ETH on Sepolia ([Faucet](https://www.alchemy.com/faucets/ethereum-sepolia))
- [ ] Create Infura account at [infura.io](https://infura.io/)

### Steps:
1. [ ] Create `.env` file:
   ```
   MNEMONIC=your_metamask_12_seed_words_separated_by_spaces
   INFURA_KEY=your_infura_project_id
   ```

2. [ ] Deploy to Sepolia:
   ```bash
   truffle migrate --network sepolia
   ```

3. [ ] Copy deployed contract addresses from output

4. [ ] Update `src/js/app.js` with new contract addresses if needed

5. [ ] Test on Sepolia:
   - Switch MetaMask to Sepolia network
   - Run `npm run dev`
   - Test buying tokens on the dApp

## Phase 4: Mainnet Deployment (Production) ⚠️

**Only proceed if:**
- [ ] Contract fully tested on testnet
- [ ] Security audit completed (if applicable)
- [ ] You have sufficient ETH for gas fees
- [ ] You understand the risks

```bash
truffle migrate --network ethereum
```

## Phase 5: Verification & Documentation

- [ ] Verify contracts on Etherscan:
  ```bash
  truffle run verify DappToken02 DappToken02Sale --network sepolia
  ```

- [ ] Update README with deployed addresses

- [ ] Create `DEPLOYMENT.md` with:
  - [x] Contract addresses
  - [x] Deployment date
  - [x] Network deployed to
  - [x] Gas costs

- [ ] Push changes to GitHub:
  ```bash
  git add .
  git commit -m "Mainnet deployment"
  git push origin main
  ```

## Important Reminders

⚠️ **DO NOT commit these to GitHub:**
- `.env` file (should be in `.gitignore`)
- Private keys or mnemonics
- Sensitive API keys

✅ **DO commit these:**
- Source code
- Migration files
- Documentation
- `.env.example` (without real values)

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` |
| Ganache not connecting | Verify port 7545 in truffle-config.js |
| Gas estimation failure | Increase gas limit in migrations |
| MetaMask connection fails | Clear MetaMask cache, reconnect |
| Testnet deployment fails | Ensure you have test ETH |

## Next Steps After Deployment

1. Monitor contract on Etherscan
2. Update dApp UI with live contract addresses
3. Setup error handling for network changes
4. Test all transaction flows
5. Set up analytics/monitoring
