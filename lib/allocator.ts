export interface Stock {
    symbol: string;
    name: string;
    price?: number;
    volatility?: number;
    score?: number;
    rawWeight?: number;
    weight?: number;
    alloc?: number;
    qty?: number;
}

export interface AllocationResult {
    symbol: string;
    name: string;
    price: number;
    score: number;
    weight: number;
    alloc: number;
    qty: number;
}

export const RISK_MULTIPLIERS = {
    low: 0.75,
    medium: 1.0,
    high: 1.3,
};

// Helper: Random number between a and b
export function randBetween(a: number, b: number): number {
    return a + Math.random() * (b - a);
}

// Logic: Calculate signal score based on volatility
export function calculateSignal(volatility: number): number {
    const signal = (1 - volatility) * 0.6 + randBetween(-0.1, 0.1);
    return parseFloat(signal.toFixed(3));
}

// Logic: Core allocation algorithm
export function performAllocation(
    scoredStocks: Stock[],
    principal: number,
    risk: 'low' | 'medium' | 'high'
): AllocationResult[] {
    const riskMult = RISK_MULTIPLIERS[risk];

    // Calculate scores adjusted by a bias
    const scores = scoredStocks.map((s) => Math.max(0, (s.score || 0) + 0.2));
    const totalScore = scores.reduce((a, b) => a + b, 0) || 1;

    // Calculate raw weights based on score share and risk multiplier
    const rawWeights = scoredStocks.map((s, i) => {
        return (scores[i] / totalScore) * riskMult;
    });

    const totalRawWeight = rawWeights.reduce((a, b) => a + b, 0) || 1;

    // Normalize weights and calculate allocation
    return scoredStocks.map((s, i) => {
        const w = rawWeights[i] / totalRawWeight;
        const inr = Math.floor(w * principal);
        const qty = s.price ? Math.floor(inr / s.price) : 0;

        return {
            symbol: s.symbol,
            name: s.name,
            price: s.price || 0,
            score: s.score || 0,
            weight: parseFloat((w * 100).toFixed(2)),
            alloc: inr,
            qty: qty,
        };
    });
}
