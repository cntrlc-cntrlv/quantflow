'use client';

import { useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';

const generateMockData = (timeframe: string) => {
  const points = timeframe === '1D' ? 24 : timeframe === '1W' ? 7 : timeframe === '1M' ? 30 : 365;
  const data = [];
  let price = 150 + Math.random() * 50;

  for (let i = 0; i < points; i++) {
    price = price + (Math.random() - 0.5) * 10;
    data.push({
      time: i,
      price: parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000,
    });
  }
  return data;
};

const timeframes = ['1D', '1W', '1M', '1Y'];

export function CandlestickChart() {
  const [timeframe, setTimeframe] = useState('1D');
  const [data] = useState(generateMockData(timeframe));

  const currentPrice = data[data.length - 1]?.price || 0;
  const previousPrice = data[data.length - 2]?.price || 0;
  const change = currentPrice - previousPrice;
  const changePercent = ((change / previousPrice) * 100).toFixed(2);

  return (
    <GlassCard className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">NIFTY 50</h2>
          <div className="flex items-baseline gap-4 mt-1">
            <span className="text-4xl tabular-nums font-bold">₹{currentPrice.toFixed(2)}</span>
            <span className={`text-lg font-medium ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change >= 0 ? '+' : ''}{change.toFixed(2)} ({changePercent}%)
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {timeframes.map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeframe(tf)}
              className={timeframe === tf ? 'bg-primary' : ''}
            >
              {tf}
            </Button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="time"
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.5)' }}
          />
          <YAxis
            stroke="rgba(255,255,255,0.5)"
            tick={{ fill: 'rgba(255,255,255,0.5)' }}
            domain={['auto', 'auto']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff'
            }}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            fill="url(#colorPrice)"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-4 gap-4 pt-4 border-t border-white/10">
        <div>
          <div className="text-sm text-muted-foreground">Open</div>
          <div className="text-lg tabular-nums font-semibold">₹{(currentPrice - 5).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-sm text-muted-foreground">High</div>
          <div className="text-lg tabular-nums font-semibold text-green-400">₹{(currentPrice + 8).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-sm text-muted-foreground">Low</div>
          <div className="text-lg tabular-nums font-semibold text-red-400">₹{(currentPrice - 12).toFixed(2)}</div>
        </div>
        <div>
          <div className="text-sm text-muted-foreground">Volume</div>
          <div className="text-lg tabular-nums font-semibold">2.4M</div>
        </div>
      </div>
    </GlassCard>
  );
}
