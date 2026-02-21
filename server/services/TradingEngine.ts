import { MarketDataService } from "./MarketDataService";
import { AIEngine } from "./AIEngine";

interface Position {
  id: string;
  symbol: string;
  side: 'LONG' | 'SHORT';
  entryPrice: number;
  amount: number;
  pnl: number;
  timestamp: number;
}

export class TradingEngine {
  private marketData: MarketDataService;
  private aiEngine: AIEngine;
  private positions: Position[] = [];
  private logs: string[] = [];
  private balance: number = 10000; // USDT
  private isRunning: boolean = false;

  constructor(marketData: MarketDataService, aiEngine: AIEngine) {
    this.marketData = marketData;
    this.aiEngine = aiEngine;
  }

  start() {
    this.isRunning = true;
    this.log('Trading Engine Started');
    
    setInterval(() => this.tick(), 2000);
  }

  private tick() {
    if (!this.isRunning) return;

    const history = this.marketData.getHistory();
    const currentPrice = this.marketData.getCurrentPrice();

    if (history.length < 50 || currentPrice === 0) return;

    const prediction = this.aiEngine.analyze(history);

    if (prediction) {
      this.executeStrategy(prediction, currentPrice);
      this.updatePositions(currentPrice);
    }
  }

  private executeStrategy(prediction: any, price: number) {
    // Simple strategy execution
    if (prediction.confidence > 0.7 && this.positions.length === 0) {
      if (prediction.signal === 'BUY') {
        this.openPosition('LONG', price);
      } else if (prediction.signal === 'SELL') {
        this.openPosition('SHORT', price);
      }
    }
  }

  private openPosition(side: 'LONG' | 'SHORT', price: number) {
    const amount = 0.1; // Fixed amount for demo
    const cost = amount * price;

    if (this.balance >= cost) { // Simplified margin check
      const position: Position = {
        id: Math.random().toString(36).substring(7),
        symbol: 'BTCUSDT',
        side,
        entryPrice: price,
        amount,
        pnl: 0,
        timestamp: Date.now()
      };
      this.positions.push(position);
      this.log(`Opened ${side} position at ${price}`);
    }
  }

  private updatePositions(currentPrice: number) {
    this.positions.forEach(pos => {
      if (pos.side === 'LONG') {
        pos.pnl = (currentPrice - pos.entryPrice) * pos.amount;
      } else {
        pos.pnl = (pos.entryPrice - currentPrice) * pos.amount;
      }

      // Take Profit / Stop Loss Simulation
      if (pos.pnl > 50 || pos.pnl < -20) {
        this.closePosition(pos, currentPrice);
      }
    });
  }

  private closePosition(pos: Position, price: number) {
    this.balance += pos.pnl;
    this.positions = this.positions.filter(p => p.id !== pos.id);
    this.log(`Closed ${pos.side} position at ${price}. PnL: ${pos.pnl.toFixed(2)}`);
  }

  private log(message: string) {
    const timestamp = new Date().toISOString().split('T')[1].split('.')[0];
    this.logs.unshift(`[${timestamp}] ${message}`);
    if (this.logs.length > 50) this.logs.pop();
  }

  getPositions() {
    return this.positions;
  }

  getLogs() {
    return this.logs;
  }

  getStatus() {
    return {
      running: this.isRunning,
      balance: this.balance,
      activePositions: this.positions.length
    };
  }
}
