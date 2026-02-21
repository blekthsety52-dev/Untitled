import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

interface PriceChartProps {
  data: { time: number; price: number }[];
}

export function PriceChart({ data }: PriceChartProps) {
  if (!data || data.length === 0) return <div className="h-64 flex items-center justify-center text-gray-500">Waiting for market data...</div>;

  // Downsample for performance if needed, but Recharts handles ~100 points fine
  const chartData = data.slice(-100).map(d => ({
    ...d,
    formattedTime: format(new Date(d.time), 'HH:mm:ss')
  }));

  return (
    <div className="h-96 w-full bg-gray-900/50 p-4 rounded-xl border border-white/10">
      <h3 className="text-gray-400 mb-4 font-mono text-sm">BTC/USDT Real-time Price</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="formattedTime" 
            stroke="#666" 
            tick={{fontSize: 12}}
            interval={10}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#666" 
            tick={{fontSize: 12}}
            tickFormatter={(val) => `$${val.toLocaleString()}`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }}
            itemStyle={{ color: '#fff' }}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#10b981" 
            strokeWidth={2} 
            dot={false} 
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
