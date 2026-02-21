import WebSocket from 'ws';

export class MarketDataService {
  private ws: WebSocket | null = null;
  private currentPrice: number = 0;
  private history: { time: number; price: number }[] = [];
  private isConnected: boolean = false;
  private readonly MAX_HISTORY = 1000;
  private simulationInterval: NodeJS.Timeout | null = null;

  constructor() {}

  start() {
    this.connect();
  }

  private connect() {
    try {
      // Connect to Binance WebSocket for BTCUSDT
      this.ws = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');

      this.ws.on('open', () => {
        console.log('Connected to Binance WebSocket');
        this.isConnected = true;
        if (this.simulationInterval) {
          clearInterval(this.simulationInterval);
          this.simulationInterval = null;
        }
      });

      this.ws.on('message', (data: WebSocket.Data) => {
        try {
          const trade = JSON.parse(data.toString());
          const price = parseFloat(trade.p);
          this.updatePrice(price);
        } catch (e) {
          console.error('Error parsing trade data', e);
        }
      });

      this.ws.on('close', () => {
        console.log('Binance WebSocket closed. Switching to simulation mode...');
        this.isConnected = false;
        this.startSimulation();
        setTimeout(() => this.connect(), 5000);
      });

      this.ws.on('error', (err) => {
        console.error('WebSocket error:', err);
        this.ws?.close();
      });
    } catch (e) {
      console.error('Failed to create WebSocket:', e);
      this.startSimulation();
    }
  }

  private startSimulation() {
    if (this.simulationInterval) return;
    
    console.log('Starting market data simulation...');
    this.currentPrice = 50000; // Start price
    
    this.simulationInterval = setInterval(() => {
      const change = (Math.random() - 0.5) * 100;
      this.updatePrice(this.currentPrice + change);
    }, 1000);
  }

  private updatePrice(price: number) {
    this.currentPrice = price;
    this.history.push({ time: Date.now(), price });
    
    if (this.history.length > this.MAX_HISTORY) {
      this.history.shift();
    }
  }

  getCurrentPrice() {
    return this.currentPrice;
  }

  getHistory() {
    return this.history;
  }

  getStatus() {
    return {
      connected: this.isConnected,
      mode: this.isConnected ? 'LIVE' : 'SIMULATION',
      symbol: 'BTCUSDT',
      lastPrice: this.currentPrice
    };
  }
}
