import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface AIConfidenceProps {
  prediction: any;
}

export function AIConfidence({ prediction }: AIConfidenceProps) {
  if (!prediction) return null;

  const { signal, confidence, indicators } = prediction;
  
  let color = 'text-gray-400';
  let bg = 'bg-gray-500/20';
  let Icon = Minus;

  if (signal === 'BUY') {
    color = 'text-emerald-500';
    bg = 'bg-emerald-500/20';
    Icon = ArrowUp;
  } else if (signal === 'SELL') {
    color = 'text-red-500';
    bg = 'bg-red-500/20';
    Icon = ArrowDown;
  }

  return (
    <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 h-full">
      <h3 className="text-gray-400 mb-6 font-mono text-sm">AI PREDICTION ENGINE</h3>
      
      <div className="flex items-center justify-between mb-8">
        <div className="text-center">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-2 ${bg} ${color} border-4 border-current`}>
            <Icon size={48} />
          </div>
          <p className={`text-2xl font-bold ${color}`}>{signal}</p>
        </div>
        
        <div className="flex-1 ml-8">
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Confidence Score</span>
              <span className="text-white font-mono">{(confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${signal === 'BUY' ? 'bg-emerald-500' : signal === 'SELL' ? 'bg-red-500' : 'bg-gray-500'}`} 
                style={{ width: `${confidence * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs font-mono">
            <div className="bg-black/40 p-2 rounded">
              <span className="text-gray-500 block">RSI</span>
              <span className="text-white">{indicators.rsi.toFixed(2)}</span>
            </div>
            <div className="bg-black/40 p-2 rounded">
              <span className="text-gray-500 block">MACD</span>
              <span className="text-white">{indicators.macd.toFixed(2)}</span>
            </div>
            <div className="bg-black/40 p-2 rounded">
              <span className="text-gray-500 block">BB Width</span>
              <span className="text-white">{(indicators.bb.upper - indicators.bb.lower).toFixed(0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
