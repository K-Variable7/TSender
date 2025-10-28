# Decentralized Token Transfer Application
This project is a decentralized application (dApp) that enables users to send and receive tokens on the Ethereum blockchain. It leverages smart contracts to ensure secure and transparent transactions.

# What are we building?
We are building a web-based application that allows users to connect their Ethereum wallets, send ERC-20 tokens to other users, and view their transaction history. The application will utilize smart contracts deployed on the Ethereum blockchain to facilitate token transfers.

# Outline
1. Create a user-friendly web interface using React.js.
2. **User Authentication**: Users can connect their Ethereum wallets (e.g., MetaMask) to the application.
3. **Token Transfer**: Implement functionality to send and receive ERC-20 tokens using smart contracts.
4. **Transaction History**: Display a history of token transfers made by the user.
5. **Real-time Updates**: Show real-time updates of token balances and transaction statuses.

# Features
- User authentication using Ethereum wallets (e.g., MetaMask)
- Send and receive ERC-20 tokens (airdrop functionality)
- View transaction history
- Real-time balance updates
- Responsive design for mobile and desktop

# Technologies Used
- Frontend: React.js, Web3.js
- Backend: Node.js, Express.js
- Smart Contracts: Solidity, Truffle
- Blockchain: Ethereum (Sepolia Testnet for development)

# E2E Testing
- E2E tests will be implemented using Synpress (based on Cypress.io framework for E2E testing) // (Playwright) to ensure the application functions correctly from the user's perspective. Tests will cover wallet connection, token transfer, and transaction history display.
- Tests will be run against a local Ethereum test network (Anvil) to simulate real-world scenarios.

# Deployment
- The application can be deployed on Fleek.
- Requirements include fleek account, GitHub repository, and environment variables for Infura API key and wallet private key.
- Ensure to configure the deployment settings on Fleek to point to the correct build directory and set up continuous deployment from the GitHub repository.

# Getting Started
To get started with the project, follow these steps:
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/your-repo.git
   cd your-repo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory and add your environment variables (e.g., Infura API key, wallet private key).

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000` to see the application in action.


# NOTES
- Complications with automated scripts / synpress due to manifest v3 requirements for extensions like Metamask. Manual testing may be required for certain features.
- May require users to implement MetaMask (excluding LavaMoat) in order to run E2E tests successfully.
   

