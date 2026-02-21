import { RSI, MACD, BollingerBands } from 'technicalindicators';

export class AIEngine {
  private latestPrediction: any = null;

  constructor() {}

  analyze(priceHistory: { time: number; price: number }[]) {
    if (priceHistory.length < 50) return null;

    const prices = priceHistory.map(p => p.price);

    // Calculate Indicators
    const rsi = RSI.calculate({ values: prices, period: 14 });
    const macd = MACD.calculate({
      values: prices,
      fastPeriod: 12,
      slowPeriod: 26,
      signalPeriod: 9,
      SimpleMAOscillator: false,
      SimpleMASignal: false
    });
    const bb = BollingerBands.calculate({ period: 20, values: prices, stdDev: 2 });

    const lastRSI = rsi[rsi.length - 1];
    const lastMACD = macd[macd.length - 1];
    const lastBB = bb[bb.length - 1];
    const currentPrice = prices[prices.length - 1];

    // Simple Logic for Demo (Replace with TensorFlow model in real implementation)
    let signal = 'HOLD';
    let confidence = 0.5;

    if (lastRSI < 30 && currentPrice < lastBB.lower) {
      signal = 'BUY';
      confidence = 0.8 + (30 - lastRSI) / 100;
    } else if (lastRSI > 70 && currentPrice > lastBB.upper) {
      signal = 'SELL';
      confidence = 0.8 + (lastRSI - 70) / 100;
    }

    this.latestPrediction = {
      signal,
      confidence: Math.min(confidence, 0.99),
      indicators: {
        rsi: lastRSI,
        macd: lastMACD,
        bb: lastBB
      },
      timestamp: Date.now()
    };

    return this.latestPrediction;
  }

  getLatestPrediction() {
    return this.latestPrediction;
  }

  getStatus() {
    return {
      model: 'Hybrid-LSTM-Transformer (Simulated)',
      status: 'Active',
      lastPrediction: this.latestPrediction
    };
  }
}
