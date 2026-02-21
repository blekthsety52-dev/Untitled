# Diamond Proxy Contracts

This directory contains the Solidity smart contracts for the Diamond AI Trader.

## Structure

- `Diamond.sol`: The main proxy contract.
- `facets/`: Contains the logic facets.
  - `DiamondCutFacet.sol`: Standard EIP-2535 cut functionality.
  - `DiamondLoupeFacet.sol`: Standard EIP-2535 loupe functionality.
  - `TradingFacet.sol`: Custom trading logic.
- `interfaces/`: Solidity interfaces.
- `libraries/`: Shared libraries (LibDiamond).

## Deployment

1. Deploy `DiamondCutFacet`.
2. Deploy `Diamond`.
3. Deploy `DiamondLoupeFacet` and `TradingFacet`.
4. Call `diamondCut` on `Diamond` to register the functions from the facets.
