'use client';

import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  TrendingUp,
  TrendingDown,
  Search,
  Star,
  Plus,
  Calendar,
  Newspaper,
  Eye
} from 'lucide-react';
import { useState } from 'react';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  marketCap: string;
  sector: string;
}

const topGainers: Stock[] = [
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 495.23, change: 12.45, changePercent: 2.58, volume: '45.2M', marketCap: '1.22T', sector: 'Technology' },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 489.34, change: 8.90, changePercent: 1.85, volume: '18.7M', marketCap: '1.24T', sector: 'Technology' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.89, change: 4.32, changePercent: 1.81, volume: '102.3M', marketCap: '771B', sector: 'Automotive' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.45, change: 2.34, changePercent: 1.33, volume: '52.1M', marketCap: '2.78T', sector: 'Technology' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 156.78, change: 2.11, changePercent: 1.36, volume: '38.9M', marketCap: '1.62T', sector: 'Consumer' },
];

const topLosers: Stock[] = [
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 428.56, change: -8.23, changePercent: -1.88, volume: '8.4M', marketCap: '185B', sector: 'Media' },
  { symbol: 'DIS', name: 'Walt Disney Co.', price: 91.45, change: -1.67, changePercent: -1.79, volume: '12.3M', marketCap: '167B', sector: 'Media' },
  { symbol: 'PYPL', name: 'PayPal Holdings', price: 62.34, change: -1.12, changePercent: -1.76, volume: '15.6M', marketCap: '67B', sector: 'Financial' },
  { symbol: 'SQ', name: 'Block Inc.', price: 78.90, change: -1.34, changePercent: -1.67, volume: '9.8M', marketCap: '46B', sector: 'Financial' },
  { symbol: 'SNAP', name: 'Snap Inc.', price: 14.23, change: -0.23, changePercent: -1.59, volume: '28.7M', marketCap: '22B', sector: 'Technology' },
];

const sectors = [
  { name: 'Technology', change: 2.3, color: 'from-blue-500 to-cyan-500' },
  { name: 'Healthcare', change: 0.8, color: 'from-green-500 to-emerald-500' },
  { name: 'Financial', change: -0.5, color: 'from-amber-500 to-orange-500' },
  { name: 'Energy', change: -1.2, color: 'from-red-500 to-rose-500' },
  { name: 'Consumer', change: 1.1, color: 'from-purple-500 to-pink-500' },
  { name: 'Industrial', change: 0.3, color: 'from-slate-500 to-gray-500' },
];

const news = [
  { title: 'Maharashtra to surpass last year’s Rs 16 lakh crore MoUs at WEF, says CM Fadnavis', source: 'The Times of India', time: '2h ago' },
  { title: 'India’s healthcare deals top Rs 10,000 crore in Q2FY26 as hospitals, diagnostics lead expansion: EY', source: 'The Times of India', time: '4h ago' },
  { title: 'Malabar Gold and Diamonds sells 0.8% stake in Tribhovandas Bhimji Zaveri', source: 'The Times of India', time: '6h ago' },
  { title: 'Lenskart shares decline 2% even as Antique Stockbroking initiates coverage', source: 'The Times of India', time: '8h ago' },
];

const earningsCalendar = [
  { date: 'Today', companies: ['AAPL', 'MSFT', 'GOOGL'] },
  { date: 'Tomorrow', companies: ['TSLA', 'AMZN', 'META'] },
  { date: 'This Week', companies: ['NFLX', 'NVDA', 'AMD'] },
];

export default function MarketsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [watchlist] = useState(['AAPL', 'MSFT', 'GOOGL', 'TSLA']);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 py-24">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Markets</h1>
            <p className="text-muted-foreground">Real-time market data and analysis</p>
          </div>
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stocks, ETFs, crypto..."
              className="pl-10 bg-white/5 border-white/10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  Top Gainers
                </h2>
              </div>
              <div className="space-y-2">
                {topGainers.map((stock) => (
                  <div
                    key={stock.symbol}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div>
                        <div className="font-mono font-bold text-primary">{stock.symbol}</div>
                        <div className="text-sm text-muted-foreground">{stock.name}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <div className="font-mono font-bold">${stock.price.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">{stock.volume} vol</div>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <div className="text-green-400 font-semibold">
                          +${stock.change.toFixed(2)}
                        </div>
                        <div className="text-sm text-green-400">
                          +{stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-primary/30">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-primary/30">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <TrendingDown className="w-6 h-6 text-red-400" />
                  Top Losers
                </h2>
              </div>
              <div className="space-y-2">
                {topLosers.map((stock) => (
                  <div
                    key={stock.symbol}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div>
                        <div className="font-mono font-bold text-primary">{stock.symbol}</div>
                        <div className="text-sm text-muted-foreground">{stock.name}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <div className="font-mono font-bold">${stock.price.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">{stock.volume} vol</div>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <div className="text-red-400 font-semibold">
                          ${stock.change.toFixed(2)}
                        </div>
                        <div className="text-sm text-red-400">
                          {stock.changePercent.toFixed(2)}%
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="border-primary/30">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="border-primary/30">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="space-y-4">
              <h2 className="text-2xl font-bold">Sector Performance</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sectors.map((sector) => (
                  <div
                    key={sector.name}
                    className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <div className="text-sm text-muted-foreground mb-2">{sector.name}</div>
                    <div className={`text-2xl font-bold ${sector.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {sector.change >= 0 ? '+' : ''}{sector.change.toFixed(1)}%
                    </div>
                    <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${sector.color}`}
                        style={{ width: `${Math.abs(sector.change) * 20}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="space-y-6">
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary" />
                  Watchlist
                </h3>
                <Button size="sm" variant="outline" className="border-primary/30">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {watchlist.map((symbol) => {
                  const stock = topGainers.find((s) => s.symbol === symbol) || topGainers[0];
                  return (
                    <div
                      key={symbol}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="font-mono font-bold">{symbol}</div>
                        <div className="text-xs text-muted-foreground">${stock.price.toFixed(2)}</div>
                      </div>
                      <div className={`text-sm font-semibold ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Earnings Calendar
              </h3>
              <div className="space-y-3">
                {earningsCalendar.map((item, idx) => (
                  <div key={idx}>
                    <div className="text-sm font-semibold text-muted-foreground mb-2">
                      {item.date}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.companies.map((company) => (
                        <span
                          key={company}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-mono"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="space-y-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-primary" />
                Market News
              </h3>
              <div className="space-y-3">
                {news.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  >
                    <div className="font-semibold text-sm mb-1">{item.title}</div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{item.source}</span>
                      <span>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </main>

      <AnimatedTicker />
    </div>
  );
}
