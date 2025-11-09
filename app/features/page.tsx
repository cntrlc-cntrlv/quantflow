'use client';

import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import {
  BarChart3,
  Brain,
  LineChart,
  PieChart,
  Zap,
  Shield,
  Globe,
  Code,
  Bell,
  TrendingUp,
  Lock,
  Smartphone
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Monitor market movements with millisecond precision. Advanced charting tools with 100+ technical indicators and custom overlays.',
    benefits: [
      'Live price updates',
      'Advanced charting',
      'Custom indicators',
      'Historical data access'
    ],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Brain,
    title: 'AI Predictions',
    description: 'Leverage machine learning models trained on billions of data points to predict market movements and identify opportunities.',
    benefits: [
      'Pattern recognition',
      'Sentiment analysis',
      'Price forecasting',
      'Risk assessment'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: LineChart,
    title: 'Technical Analysis',
    description: 'Professional-grade technical analysis tools including candlestick patterns, trend lines, and Fibonacci retracements.',
    benefits: [
      'Pattern detection',
      'Trend analysis',
      'Support & resistance',
      'Volume analysis'
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: PieChart,
    title: 'Portfolio Management',
    description: 'Track and optimize your portfolio with AI-powered rebalancing suggestions and risk analysis.',
    benefits: [
      'Asset allocation',
      'Performance tracking',
      'Rebalancing alerts',
      'Tax optimization'
    ],
    color: 'from-amber-500 to-orange-500'
  },
  {
    icon: Zap,
    title: 'Instant Alerts',
    description: 'Get notified of critical market movements and trading opportunities in real-time across all your devices.',
    benefits: [
      'Price alerts',
      'Volume spikes',
      'News notifications',
      'Custom triggers'
    ],
    color: 'from-yellow-500 to-amber-500'
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Comprehensive risk assessment and mitigation strategies powered by advanced AI algorithms.',
    benefits: [
      'Portfolio risk score',
      'Volatility analysis',
      'Correlation matrix',
      'Stress testing'
    ],
    color: 'from-red-500 to-rose-500'
  },
  {
    icon: Globe,
    title: 'Multi-Exchange Support',
    description: 'Access stocks, ETFs, crypto, and forex from major exchanges worldwide in a single unified platform.',
    benefits: [
      'Global markets',
      'Crypto trading',
      'Forex pairs',
      'Commodities'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Code,
    title: 'API Access',
    description: 'Integrate QuantFlow AI into your own applications with our powerful REST and WebSocket APIs.',
    benefits: [
      'REST API',
      'WebSocket feeds',
      'Historical data',
      'Extensive docs'
    ],
    color: 'from-slate-500 to-gray-500'
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'AI-powered notification system that learns your preferences and filters out noise.',
    benefits: [
      'Personalized alerts',
      'Priority filtering',
      'Multi-channel delivery',
      'Digest summaries'
    ],
    color: 'from-indigo-500 to-purple-500'
  },
  {
    icon: TrendingUp,
    title: 'Market Screeners',
    description: 'Advanced stock screeners with custom filters to find opportunities that match your strategy.',
    benefits: [
      'Custom filters',
      'Pre-built scans',
      'Real-time results',
      'Saved searches'
    ],
    color: 'from-teal-500 to-cyan-500'
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    description: 'Your data is protected with enterprise-grade encryption and security measures.',
    benefits: [
      '256-bit encryption',
      'Two-factor auth',
      'SOC 2 compliant',
      'Regular audits'
    ],
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Full-featured iOS and Android apps to trade and monitor markets on the go.',
    benefits: [
      'Native apps',
      'Offline mode',
      'Biometric login',
      'Widget support'
    ],
    color: 'from-pink-500 to-rose-500'
  }
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Everything You Need to <span className="text-gradient">Trade Smarter</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive suite of professional trading tools powered by artificial intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={idx} hover className="space-y-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
                <div className="space-y-2 pt-2">
                  {feature.benefits.map((benefit, bidx) => (
                    <div key={bidx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>

        <GlassCard className="max-w-4xl mx-auto text-center space-y-6" glow>
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Experience the Power of AI Trading?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of traders who are already using QuantFlow AI to make better investment decisions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
              Start Free Trial
            </button>
            <button className="px-8 py-3 rounded-lg border border-primary/30 hover:bg-primary/10 transition-all duration-300">
              Schedule Demo
            </button>
          </div>
        </GlassCard>
      </main>

      <AnimatedTicker />
    </div>
  );
}
