import React from 'react';
import { Activity, Cpu, Wifi, ShieldCheck } from 'lucide-react';

interface StatusPanelProps {
  connected: boolean;
  balance: number;
  activePositions: number;
  aiStatus: any;
  marketStatus?: any;
}

export function StatusPanel({ connected, balance, activePositions, aiStatus, marketStatus }: StatusPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 flex items-center space-x-4">
        <div className={`p-3 rounded-full ${connected ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
          <Wifi size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs font-mono">SYSTEM STATUS</p>
          <div className="flex items-center space-x-2">
            <p className={`text-lg font-bold ${connected ? 'text-emerald-400' : 'text-red-400'}`}>
              {connected ? 'ONLINE' : 'OFFLINE'}
            </p>
            {marketStatus?.mode === 'SIMULATION' && (
              <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded font-mono">SIM</span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 flex items-center space-x-4">
        <div className="p-3 rounded-full bg-blue-500/20 text-blue-500">
          <ShieldCheck size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs font-mono">AVAILABLE BALANCE</p>
          <p className="text-lg font-bold text-white">${balance.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 flex items-center space-x-4">
        <div className="p-3 rounded-full bg-purple-500/20 text-purple-500">
          <Activity size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs font-mono">ACTIVE POSITIONS</p>
          <p className="text-lg font-bold text-white">{activePositions}</p>
        </div>
      </div>

      <div className="bg-gray-900/50 p-4 rounded-xl border border-white/10 flex items-center space-x-4">
        <div className="p-3 rounded-full bg-orange-500/20 text-orange-500">
          <Cpu size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs font-mono">AI MODEL</p>
          <p className="text-lg font-bold text-white truncate max-w-[120px]" title={aiStatus?.model}>
            {aiStatus?.model || 'Initializing...'}
          </p>
        </div>
      </div>
    </div>
  );
}
