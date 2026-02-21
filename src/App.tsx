import React, { useEffect, useState } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { StatusPanel } from './components/StatusPanel';
import { PriceChart } from './components/PriceChart';
import { AIConfidence } from './components/AIConfidence';
import { PositionsTable } from './components/PositionsTable';
import { LogViewer } from './components/LogViewer';
import { Layers } from 'lucide-react';

export default function App() {
  const { data, isConnected } = useWebSocket();
  const [history, setHistory] = useState<{ time: number; price: number }[]>([]);

  useEffect(() => {
    // Fetch initial history
    fetch('/api/history')
      .then(res => res.json())
      .then(setHistory)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (data?.price) {
      setHistory(prev => {
        const newHistory = [...prev, { time: Date.now(), price: data.price }];
        if (newHistory.length > 100) newHistory.shift();
        return newHistory;
      });
    }
  }, [data]);

  const balance = data?.positions ? 10000 + data.positions.reduce((acc: number, p: any) => acc + p.pnl, 0) : 10000;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 font-sans">
      <header className="max-w-7xl mx-auto mb-8 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Layers size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Diamond AI Trader</h1>
            <p className="text-gray-500 text-sm">EIP-2535 Proxy Architecture • Neural Network Powered</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-xs text-gray-500 font-mono">CONTRACT ADDRESS</p>
            <p className="text-sm font-mono text-indigo-400">0x71C...9A21</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-6">
        <StatusPanel 
          connected={isConnected} 
          balance={balance} 
          activePositions={data?.positions?.length || 0}
          aiStatus={{ model: 'Hybrid-LSTM-Transformer' }}
          marketStatus={{ mode: data?.price ? 'LIVE' : 'SIMULATION' }} // Simplified, ideally get from API
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PriceChart data={history} />
          </div>
          <div>
            <AIConfidence prediction={data?.aiPrediction} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <PositionsTable positions={data?.positions || []} />
          </div>
          <div>
            <LogViewer logs={data?.logs || []} />
          </div>
        </div>
      </main>
    </div>
  );
}
