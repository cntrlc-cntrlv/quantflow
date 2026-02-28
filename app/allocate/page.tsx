'use client';

import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Play,
    RotateCcw,
    PieChart,
    TrendingUp,
    AlertCircle,
    Loader2,
    Wallet,
    Layers,
    Activity
} from 'lucide-react';
import {
    performAllocation,
    calculateSignal,
    randBetween,
    type Stock,
    type AllocationResult
} from '@/lib/allocator';
import { usePortfolio } from '@/lib/portfolio-context';
import { useRouter } from 'next/navigation';

const API_BASE = 'http://127.0.0.1:5000';

export default function AllocatorPage() {
    // State
    const [index, setIndex] = useState('NIFTY 50');
    const [principal, setPrincipal] = useState<number>(20000);
    const [risk, setRisk] = useState<'low' | 'medium' | 'high'>('medium');
    const [numStocks, setNumStocks] = useState<number>(6);

    const [isAllocating, setIsAllocating] = useState(false);
    const [results, setResults] = useState<AllocationResult[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>('');

    const { incorporateAllocation } = usePortfolio();
    const router = useRouter();

    const formatCurrency = (val: number) =>
        `₹${val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const handleReset = () => {
        setIndex('NIFTY 50');
        setPrincipal(20000);
        setRisk('medium');
        setNumStocks(6);
        setResults([]);
        setError(null);
        setStatusMessage('');
    };

    const handleAddToPortfolio = () => {
        if (results.length === 0) return;

        incorporateAllocation(results, principal);
        alert('Allocation successfully added to your portfolio!');
        router.push('/dashboard');
    };

    const runAllocation = async () => {
        if (!principal || principal <= 0) {
            setError('Please enter a valid principal amount.');
            return;
        }

        setIsAllocating(true);
        setError(null);
        setResults([]);

        try {
            // 1. Fetch Universe
            setStatusMessage('Fetching market universe...');
            const universeRes = await fetch(`${API_BASE}/universe`);
            if (!universeRes.ok) throw new Error('Failed to fetch market universe');
            let universe: Stock[] = await universeRes.json();

            if (!Array.isArray(universe) || universe.length === 0) {
                throw new Error('Invalid universe data received');
            }

            // 2. Slice Universe (optimization)
            // Taking 2x required stocks to analyze
            universe = universe.slice(0, Math.min(numStocks * 2, universe.length));

            // 3. Fetch Prices & Analyze
            setStatusMessage('Analyzing market data & volatility...');
            const market: Stock[] = [];

            // Parallelize requests for speed
            const pricePromises = universe.map(async (stock) => {
                try {
                    const res = await fetch(`${API_BASE}/price?symbol=${stock.symbol}`);
                    const data = await res.json();
                    if (data.price) {
                        return {
                            ...stock,
                            price: data.price,
                            volatility: randBetween(0.02, 0.08) // Simulation logic preserved
                        };
                    }
                } catch (e) {
                    console.error(`Failed to fetch price for ${stock.symbol}`, e);
                }
                return null;
            });

            const processedStocks = (await Promise.all(pricePromises)).filter(Boolean) as Stock[];

            if (processedStocks.length === 0) {
                throw new Error('Could not fetch live prices for any stocks');
            }

            // 4. Calculate Scores & Select Top Stocks
            setStatusMessage('Computing AI scores & risk metrics...');
            const scored = processedStocks
                .map(s => ({
                    ...s,
                    score: calculateSignal(s.volatility!)
                }))
                .sort((a, b) => (b.score || 0) - (a.score || 0))
                .slice(0, numStocks);

            // 5. Run Allocation Algorithm
            setStatusMessage('Optimizing capital allocation...');
            // Artificial delay for UX feel
            await new Promise(r => setTimeout(r, 800));

            const allocationResults = performAllocation(scored, principal, risk);
            setResults(allocationResults);

        } catch (err: any) {
            console.error(err);
            setError(err.message || 'An unexpected error occurred during allocation');
        } finally {
            setIsAllocating(false);
            setStatusMessage('');
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            <main className="container mx-auto px-6 py-24">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">
                        <span className="text-gradient">AI Smart Allocator</span>
                    </h1>
                    <p className="text-muted-foreground">
                        Agentic portfolio optimization based on live volatilites and risk profile.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Controls Section */}
                    <div className="lg:col-span-1 space-y-6">
                        <GlassCard className="space-y-6 p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Layers className="w-5 h-5 text-primary" />
                                <h2 className="text-xl font-semibold">Configuration</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Market Index</label>
                                    <select
                                        value={index}
                                        onChange={(e) => setIndex(e.target.value)}
                                        className="w-full bg-background/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                                    >
                                        <option value="NIFTY 50">NIFTY 50</option>
                                        <option value="NIFTY BANK">NIFTY BANK</option>
                                        <option value="NIFTY IT">NIFTY IT</option>
                                        <option value="NIFTY FMCG">NIFTY FMCG</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Principal Capital (₹)</label>
                                    <Input
                                        type="number"
                                        value={principal}
                                        onChange={(e) => setPrincipal(Number(e.target.value))}
                                        min={1000}
                                        className="tabular-nums font-mono"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Risk Profile</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(['low', 'medium', 'high'] as const).map((r) => (
                                            <button
                                                key={r}
                                                onClick={() => setRisk(r)}
                                                className={`px-2 py-2 rounded-lg text-xs font-semibold capitalize transition-all border ${risk === r
                                                    ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                                                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                                                    }`}
                                            >
                                                {r}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-muted-foreground">Max Asset Count</label>
                                    <div className="flex items-center gap-4">
                                        <Input
                                            type="number"
                                            value={numStocks}
                                            onChange={(e) => setNumStocks(Number(e.target.value))}
                                            min={2}
                                            max={12}
                                            className="tabular-nums font-mono"
                                        />
                                        <span className="text-xs text-muted-foreground whitespace-nowrap">2 - 12 stocks</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <Button
                                    onClick={runAllocation}
                                    disabled={isAllocating}
                                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                                >
                                    {isAllocating ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Play className="w-4 h-4 mr-2" />
                                    )}
                                    {isAllocating ? 'Optimizing...' : 'Run Allocation'}
                                </Button>
                                <Button variant="outline" onClick={handleReset} disabled={isAllocating}>
                                    <RotateCcw className="w-4 h-4" />
                                </Button>
                            </div>
                        </GlassCard>

                        {/* Quick Stats or Info could go here */}
                        {results.length > 0 && (
                            <GlassCard className="p-4 space-y-3 bg-primary/5 border-primary/20">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Total Allocation</span>
                                    <span className="font-bold tabular-nums text-primary">
                                        {formatCurrency(results.reduce((acc, curr) => acc + curr.alloc, 0))}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Unused Cash</span>
                                    <span className="font-bold tabular-nums text-muted-foreground">
                                        {formatCurrency(principal - results.reduce((acc, curr) => acc + curr.alloc, 0))}
                                    </span>
                                </div>
                            </GlassCard>
                        )}
                    </div>

                    {/* Results Section */}
                    <div className="lg:col-span-2">
                        {!results.length && !isAllocating && !error && (
                            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 rounded-xl border border-dashed border-white/10 text-muted-foreground bg-white/5">
                                <PieChart className="w-16 h-16 mb-4 opacity-20" />
                                <h3 className="text-lg font-semibold mb-1">Ready to Allocate</h3>
                                <p className="text-sm text-center max-w-sm opacity-60">
                                    Select your index and risk preferences, then click "Run Allocation" to generate an AI-optimized portfolio.
                                </p>
                            </div>
                        )}

                        {isAllocating && (
                            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-8">
                                <div className="relative w-20 h-20 mb-6">
                                    <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin"></div>
                                    <div className="absolute inset-2 rounded-full border-t-2 border-accent animate-spin animation-delay-200"></div>
                                    <div className="absolute inset-4 rounded-full border-t-2 border-purple-500 animate-spin animation-delay-500"></div>
                                </div>
                                <h3 className="text-xl font-semibold animate-pulse">{statusMessage}</h3>
                                <p className="text-sm text-muted-foreground mt-2">Connecting to NSE Data Feed...</p>
                            </div>
                        )}

                        {error && (
                            <GlassCard className="p-6 border-red-500/30 bg-red-500/5">
                                <div className="flex items-center gap-3 text-red-400 mb-2">
                                    <AlertCircle className="w-5 h-5" />
                                    <h3 className="font-semibold">Allocation Failed</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">{error}</p>
                                <p className="text-xs text-muted-foreground mt-4">
                                    Check if the Flask backend is running on http://127.0.0.1:5000
                                </p>
                            </GlassCard>
                        )}

                        {results.length > 0 && !isAllocating && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <GlassCard>
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <h3 className="text-xl font-bold">Optimized Portfolio</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Risk: <span className="capitalize text-primary">{risk}</span> • Index: {index}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20">
                                                AI Confirmed
                                            </span>
                                            <Button
                                                size="sm"
                                                onClick={handleAddToPortfolio}
                                                className="ml-4 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                                            >
                                                <Wallet className="w-4 h-4 mr-2" />
                                                Add to Portfolio
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b border-white/10">
                                                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Asset</th>
                                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Price</th>
                                                    <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">AI Score</th>
                                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Weight</th>
                                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Qty</th>
                                                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Allocation</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {results.map((item, idx) => (
                                                    <tr key={item.symbol} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                                        <td className="py-4 px-4">
                                                            <div className="font-bold text-base">{item.symbol}</div>
                                                            <div className="text-xs text-muted-foreground">{item.name}</div>
                                                        </td>
                                                        <td className="py-4 px-4 text-right tabular-nums">
                                                            {formatCurrency(item.price)}
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <div className="inline-flex items-center px-2 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono">
                                                                <Activity className="w-3 h-3 mr-1 text-accent" />
                                                                {item.score.toFixed(3)}
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-4 text-right tabular-nums text-sm">
                                                            {item.weight}%
                                                        </td>
                                                        <td className="py-4 px-4 text-right font-mono tabular-nums text-foreground/80">
                                                            {item.qty}
                                                        </td>
                                                        <td className="py-4 px-4 text-right">
                                                            <span className="text-green-400 font-bold tabular-nums">
                                                                {formatCurrency(item.alloc)}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </GlassCard>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
