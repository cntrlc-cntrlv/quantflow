'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { type AllocationResult } from '@/lib/allocator';

interface Holding {
    symbol: string;
    name: string;
    shares: number;
    value: number;
    change: number;
}

interface PortfolioStats {
    totalValue: number;
    cashBalance: number;
    dayChange: number;
    dayChangePercent: number;
    totalGain: number;
    totalGainPercent: number;
}

interface PortfolioContextType {
    stats: PortfolioStats;
    holdings: Holding[];
    deposit: (amount: number) => void;
    buyStock: (symbol: string, price: number, quantity: number) => boolean;
    sellStock: (symbol: string, price: number, quantity: number) => void;
    incorporateAllocation: (results: AllocationResult[], principal: number) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

const INITIAL_CASH = 50000.00;
const INITIAL_HOLDINGS: Holding[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', shares: 150, value: 26775, change: 2.3 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 85, value: 32650, change: 1.8 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 200, value: 28534, change: 5.8 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 175, value: 27436, change: 3.1 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 95, value: 47047, change: 4.2 },
];

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
    const [cashBalance, setCashBalance] = useState(INITIAL_CASH);
    const [holdings, setHoldings] = useState<Holding[]>(INITIAL_HOLDINGS);

    // Derived stats
    const holdingsValue = holdings.reduce((acc, curr) => acc + curr.value, 0);
    const totalValue = cashBalance + holdingsValue;

    // Mocking gain calculations for demo purposes
    const stats: PortfolioStats = {
        totalValue,
        cashBalance,
        dayChange: 3245.67, // Dynamic in a real app
        dayChangePercent: 1.15,
        totalGain: 54532.00,
        totalGainPercent: 23.7
    };

    const deposit = (amount: number) => {
        setCashBalance(prev => prev + amount);
    };

    const buyStock = (symbol: string, price: number, quantity: number) => {
        const cost = price * quantity;
        if (cashBalance >= cost) {
            setCashBalance(prev => prev - cost);
            setHoldings(prev => {
                const existing = prev.find(h => h.symbol === symbol);
                if (existing) {
                    return prev.map(h => h.symbol === symbol
                        ? { ...h, shares: h.shares + quantity, value: h.value + cost }
                        : h
                    );
                } else {
                    return [...prev, {
                        symbol,
                        name: symbol, // In real app, fetch name
                        shares: quantity,
                        value: cost,
                        change: 0 // New holding
                    }];
                }
            });
            return true;
        }
        return false;
    };

    const sellStock = (symbol: string, price: number, quantity: number) => {
        const proceeds = price * quantity;
        setCashBalance(prev => prev + proceeds);
        setHoldings(prev => {
            return prev.map(h => {
                if (h.symbol === symbol) {
                    const newShares = h.shares - quantity;
                    return newShares > 0
                        ? { ...h, shares: newShares, value: h.value - proceeds }
                        : null;
                }
                return h;
            }).filter(Boolean) as Holding[];
        });
    };

    const incorporateAllocation = (results: AllocationResult[], principal: number) => {
        const totalAllocated = results.reduce((acc, curr) => acc + curr.alloc, 0);
        const unusedCash = principal - totalAllocated;

        // We assume the User is bringing in 'principal' amount as new capital
        // 1. Add stocks
        setHoldings(prev => {
            const newHoldings = [...prev];
            results.forEach(item => {
                if (item.qty > 0) {
                    const existingIdx = newHoldings.findIndex(h => h.symbol === item.symbol);
                    if (existingIdx >= 0) {
                        newHoldings[existingIdx] = {
                            ...newHoldings[existingIdx],
                            shares: newHoldings[existingIdx].shares + item.qty,
                            value: newHoldings[existingIdx].value + item.alloc
                        };
                    } else {
                        newHoldings.push({
                            symbol: item.symbol,
                            name: item.name,
                            shares: item.qty,
                            value: item.alloc,
                            change: 0 // New Start
                        });
                    }
                }
            });
            return newHoldings;
        });

        // 2. Add unused cash to balance
        // But wait, if they bought stocks worth X, and unused is Y. Total Principal = X+Y.
        // If we only add Y to cash, where did the money for X come from?
        // It should be: Cash Balance += Y. Holdings += X.
        // This assumes the Principal was "External Deposit".
        // Effectively comparable to: Deposit(Principal) -> Buy Stocks.
        // So we add 'unusedCash' to the cashBalance.
        setCashBalance(prev => prev + unusedCash);
    };

    return (
        <PortfolioContext.Provider value={{
            stats,
            holdings,
            deposit,
            buyStock,
            sellStock,
            incorporateAllocation
        }}>
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error('usePortfolio must be used within a PortfolioProvider');
    }
    return context;
}
