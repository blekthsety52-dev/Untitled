import React, { useEffect, useRef } from 'react';

interface LogViewerProps {
  logs: string[];
}

export function LogViewer({ logs }: LogViewerProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black rounded-xl border border-white/10 h-64 flex flex-col font-mono text-xs">
      <div className="p-3 border-b border-white/10 bg-gray-900/50">
        <h3 className="text-gray-400">SYSTEM LOGS</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {logs.map((log, i) => (
          <div key={i} className="text-gray-300 border-b border-white/5 pb-1 last:border-0">
            <span className="text-gray-600 mr-2">{log.substring(0, 10)}</span>
            <span className={log.includes('BUY') ? 'text-emerald-400' : log.includes('SELL') ? 'text-red-400' : 'text-gray-300'}>
              {log.substring(11)}
            </span>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
}
