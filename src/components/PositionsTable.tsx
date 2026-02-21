import React from 'react';

interface PositionsTableProps {
  positions: any[];
}

export function PositionsTable({ positions }: PositionsTableProps) {
  return (
    <div className="bg-gray-900/50 rounded-xl border border-white/10 overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h3 className="text-gray-400 font-mono text-sm">ACTIVE POSITIONS</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/20 text-gray-400 font-mono">
            <tr>
              <th className="p-4">Symbol</th>
              <th className="p-4">Side</th>
              <th className="p-4">Entry Price</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Unrealized PnL</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {positions.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">No active positions</td>
              </tr>
            ) : (
              positions.map((pos) => (
                <tr key={pos.id} className="hover:bg-white/5">
                  <td className="p-4 font-bold text-white">{pos.symbol}</td>
                  <td className={`p-4 font-mono ${pos.side === 'LONG' ? 'text-emerald-500' : 'text-red-500'}`}>
                    {pos.side}
                  </td>
                  <td className="p-4 text-gray-300">${pos.entryPrice.toLocaleString()}</td>
                  <td className="p-4 text-gray-300">{pos.amount}</td>
                  <td className={`p-4 font-mono font-bold ${pos.pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {pos.pnl >= 0 ? '+' : ''}{pos.pnl.toFixed(2)} USDT
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
