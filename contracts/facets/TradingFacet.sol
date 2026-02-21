// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import { LibDiamond } from "../libraries/LibDiamond.sol";

contract TradingFacet {
    event OrderPlaced(uint256 indexed orderId, string symbol, uint256 amount, uint256 price, bool isBuy);
    event StrategyUpdated(string newStrategy);

    struct TradingStorage {
        uint256 totalOrders;
        mapping(uint256 => Order) orders;
        string activeStrategy;
    }

    struct Order {
        uint256 id;
        string symbol;
        uint256 amount;
        uint256 price;
        bool isBuy;
        uint256 timestamp;
    }

    bytes32 constant TRADING_STORAGE_POSITION = keccak256("diamond.storage.trading");

    function tradingStorage() internal pure returns (TradingStorage storage ts) {
        bytes32 position = TRADING_STORAGE_POSITION;
        assembly {
            ts.slot := position
        }
    }

    function placeOrder(string calldata _symbol, uint256 _amount, uint256 _price, bool _isBuy) external {
        LibDiamond.enforceIsContractOwner();
        TradingStorage storage ts = tradingStorage();
        ts.totalOrders++;
        ts.orders[ts.totalOrders] = Order(ts.totalOrders, _symbol, _amount, _price, _isBuy, block.timestamp);
        emit OrderPlaced(ts.totalOrders, _symbol, _amount, _price, _isBuy);
    }

    function updateStrategy(string calldata _newStrategy) external {
        LibDiamond.enforceIsContractOwner();
        TradingStorage storage ts = tradingStorage();
        ts.activeStrategy = _newStrategy;
        emit StrategyUpdated(_newStrategy);
    }

    function getActiveStrategy() external view returns (string memory) {
        return tradingStorage().activeStrategy;
    }

    function getOrder(uint256 _orderId) external view returns (Order memory) {
        return tradingStorage().orders[_orderId];
    }
}
