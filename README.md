# BlockPoll

**BlockPoll** is a decentralized voting system built on Ethereum Testnet. Users can vote for candidates once, with votes stored securely on-chain. The frontend is a React/Vite application that interacts with the smart contract.

---

## Features

- Connect with MetaMask to participate in voting.  
- Only one vote per address.  
- View live vote counts for all candidates.  
- Admin can add candidates through the smart contract.  
- Frontend updates vote status and disables voting after a vote is cast.

---

## Technologies Used

- **Smart Contract:** Solidity, Hardhat  
- **Frontend:** React, Vite, Tailwind CSS  
- **Blockchain Interaction:** Ethers.js  
- **Deployment:** Vercel (frontend), Ethereum Testnet (smart contract)

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/krish2366/BlockPoll.git
cd BlockPoll/frontend
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open the app in your browser at ```http://localhost:5173``` .

