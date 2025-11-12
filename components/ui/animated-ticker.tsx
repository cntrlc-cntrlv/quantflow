'use client';

import React, { useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

const mockTickers: TickerItem[] = [
  { symbol: 'INFY', price: 1531, change: 2.34, changePercent: 1.16 },
  { symbol: 'HDFC', price: 991, change: -1.23, changePercent: 0.63 },
  { symbol: 'NIFTY50', price: 25694, change: 5.67, changePercent: 0.47 },
  { symbol: 'JIOFIN', price: 305, change: -3.45, changePercent: 1.16 },
  { symbol: 'ITC', price: 407, change: 2.11, changePercent: 0.4 },
  { symbol: 'TITAN', price: 3809, change: 8.90, changePercent: 0.16 },
  { symbol: 'TMPV', price: 495.23, change: 12.45, changePercent: 2.58 },
  { symbol: 'SENSEX', price: 83871, change: 1234.56, changePercent: 2.94 },
];

export function AnimatedTicker() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const scrollContent = Array.from(scroller.children);
    scrollContent.forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      scroller.appendChild(duplicatedItem);
    });
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary/80 backdrop-blur-lg border-t border-white/10 py-3 z-50 overflow-hidden">
      <div
        ref={scrollerRef}
        className="flex gap-8 animate-scroll"
        style={{
          animation: 'scroll 60s linear infinite',
        }}
      >
        {mockTickers.map((ticker, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3 min-w-fit px-4"
          >
            <span className="font-mono text-sm font-semibold text-primary">
              {ticker.symbol}
            </span>
            <span className="font-mono text-sm text-foreground">
              ₹{ticker.price.toLocaleString('en-US', { minimumFractionDigits: 1 })}
            </span>
            <div
              className={`flex items-center gap-1 text-xs font-medium ${
                ticker.change >= 0 ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {ticker.change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>
                {ticker.change >= 0 ? '+' : ''}
                {ticker.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
