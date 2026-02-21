# Diamond AI Trader

An AI-powered cryptocurrency trading bot system utilizing the Diamond Proxy Pattern architecture (EIP-2535).

## Architecture

### Smart Contracts (Diamond Pattern)
The system uses the EIP-2535 Diamond Proxy pattern to ensure modularity and upgradeability.
- **Diamond.sol**: The central proxy contract.
- **DiamondCutFacet.sol**: Handles upgrades (adding/replacing/removing functions).
- **DiamondLoupeFacet.sol**: Introspection (viewing active facets and functions).
- **TradingFacet.sol**: The core trading logic (can be upgraded without moving assets).

### Backend (Node.js/Express)
- **MarketDataService**: Ingests real-time data from Binance WebSocket.
- **AIEngine**: Calculates technical indicators (RSI, MACD, Bollinger Bands) and generates trading signals.
- **TradingEngine**: Executes trades based on AI signals and manages positions.

### Frontend (React + Vite)
- Real-time Dashboard via WebSocket.
- Visualizes Price, AI Confidence, and Active Positions.

## Running the Project

The project is configured to run with `npm run dev`.
This starts the Express server which serves both the API and the Vite frontend.

## Docker Deployment

See `Dockerfile` for containerization details.
