'use client';

import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import { CandlestickChart } from '@/components/charts/candlestick-chart';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Percent,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Wallet,
  Plus,
  Minus
} from 'lucide-react';

// Initial portfolio value
const INITIAL_PORTFOLIO_VALUE = 50000.00;
const INITIAL_CASH_BALANCE = 50000.00;

import { usePortfolio } from '@/lib/portfolio-context';

const aiInsights = [
  {
    type: 'bullish',
    title: 'Strong Buy Signal',
    stock: 'NVDA',
    confidence: 92,
    reason: 'AI model detects bullish momentum with high volume confirmation',
  },
  {
    type: 'warning',
    title: 'Overbought Alert',
    stock: 'TSLA',
    confidence: 78,
    reason: 'RSI above 70, potential correction incoming',
  },
  {
    type: 'bullish',
    title: 'Breakout Pattern',
    stock: 'AAPL',
    confidence: 85,
    reason: 'Price breaking above resistance with strong volume',
  },
  {
    type: 'neutral',
    title: 'Consolidation Phase',
    stock: 'MSFT',
    confidence: 65,
    reason: 'Price action suggests accumulation before next move',
  },
];

export default function DashboardPage() {
  const { stats, holdings, deposit, buyStock, sellStock } = usePortfolio();

  // Local UI state
  const [depositAmount, setDepositAmount] = useState('');
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false);

  // Derive stats from context
  const { totalValue, cashBalance } = stats;

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (amount > 0 && !isNaN(amount)) {
      deposit(amount);
      setDepositAmount('');
      setIsDepositDialogOpen(false);
    }
  };

  const handleBuy = (symbol: string, price: number) => {
    // Buy 1 share
    const success = buyStock(symbol, price, 1);
    if (success) {
      alert(`Bought ₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);
    } else {
      alert('Insufficient funds! Please deposit more money.');
    }
  };

  const handleSell = (symbol: string, price: number) => {
    sellStock(symbol, price, 1);
    alert(`Sold 1 share of ${symbol} for ₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);
  };

  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const portfolioStats = [
    {
      label: 'Total Value',
      value: formatCurrency(totalValue),
      change: '+12.5%',
      positive: true,
      icon: IndianRupee
    },
    {
      label: 'Day Change',
      value: '+₹3,245.67',
      change: '+1.15%',
      positive: true,
      icon: TrendingUp
    },
    {
      label: 'Total Gain',
      value: '+₹54,532.00',
      change: '+23.7%',
      positive: true,
      icon: Percent
    },
    {
      label: 'Gain %',
      value: '28.4%',
      change: '+2.3%',
      positive: true,
      icon: Activity
    },
  ];

  const topHoldings = holdings;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 py-24">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Portfolio Dashboard</h1>
            <p className="text-muted-foreground">Real-time analytics and AI-powered insights</p>
          </div>
          <Dialog open={isDepositDialogOpen} onOpenChange={setIsDepositDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Wallet className="w-4 h-4" />
                Deposit Money
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Deposit Money</DialogTitle>
                <DialogDescription>
                  Add funds to your account. The amount will be added to your total portfolio value.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label htmlFor="amount" className="text-sm font-medium">
                    Amount (₹)
                  </label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <div className="text-sm text-muted-foreground">Current Balance</div>
                  <div className="text-lg font-semibold">{formatCurrency(cashBalance)}</div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDepositDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleDeposit} disabled={!depositAmount || parseFloat(depositAmount) <= 0}>
                  <Plus className="w-4 h-4 mr-2" />
                  Deposit
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {portfolioStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={idx} hover className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="text-2xl font-bold tabular-nums">{stat.value}</div>
                <div className={`text-sm font-medium ${stat.positive ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change}
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <CandlestickChart />
          </div>

          <div className="space-y-4">
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">AI Insights</h3>
                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">
                  Live
                </span>
              </div>

              <div className="space-y-3">
                {aiInsights.map((insight, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {insight.type === 'bullish' ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : insight.type === 'warning' ? (
                          <AlertCircle className="w-4 h-4 text-amber-400" />
                        ) : (
                          <Clock className="w-4 h-4 text-blue-400" />
                        )}
                        <span className="font-semibold text-sm">{insight.title}</span>
                      </div>
                      <span className="text-xs font-mono text-primary">{insight.stock}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{insight.reason}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-white/10 rounded-full h-1.5">
                        <div
                          className="bg-primary h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${insight.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-primary">{insight.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="space-y-4">
              <h3 className="text-xl font-bold">Risk Assessment</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Portfolio Risk</span>
                    <span className="text-sm font-semibold text-green-400">Low</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-green-400 to-amber-400 w-1/3" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Diversification</span>
                    <span className="text-sm font-semibold text-primary">Good</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent w-3/4" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Volatility</span>
                    <span className="text-sm font-semibold text-amber-400">Medium</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-400 to-red-400 w-1/2" />
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Recommended Stocks</h3>
            <div className="text-sm text-muted-foreground">
              Cash: <span className="font-semibold text-foreground">{formatCurrency(cashBalance)}</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Symbol</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Shares</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Value</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Change</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topHoldings.map((holding, idx) => {
                  // Calculate approximate price per share
                  const pricePerShare = holding.value / holding.shares;
                  return (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-mono font-semibold text-primary">{holding.symbol}</td>
                      <td className="py-3 px-4 text-sm">{holding.name}</td>
                      <td className="py-3 px-4 text-right font-mono">{holding.shares}</td>
                      <td className="py-3 px-4 text-right tabular-nums">₹{holding.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                      <td className={`py-3 px-4 text-right font-mono ${holding.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {holding.change >= 0 ? '+' : ''}{holding.change}%
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            size="sm"
                            variant="default"
                            onClick={() => handleBuy(holding.symbol, pricePerShare)}
                            className="h-8 px-3 text-xs"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Buy
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleSell(holding.symbol, pricePerShare)}
                            className="h-8 px-3 text-xs"
                          >
                            <Minus className="w-3 h-3 mr-1" />
                            Sell
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </main>

      <AnimatedTicker />
    </div>
  );
}
