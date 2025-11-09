'use client';

import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  Brain,
  Shield,
  Zap,
  BarChart3,
  LineChart,
  PieChart,
  Activity,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 pointer-events-none" />

      <Navigation />

      <main className="relative z-10 pt-24 pb-32">
        <section ref={heroRef} className="container mx-auto px-6 py-20">
          <div className="max-w-6xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Financial Intelligence</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold leading-tight fade-in">
              The Future of{' '}
              <span className="text-gradient">Stock Market</span>
              <br />
              Analytics is Here
            </h1>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto fade-in">
              QuantFlow AI combines cutting-edge artificial intelligence with real-time market data
              to deliver actionable insights and predictive analytics for smarter trading decisions.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 fade-in">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
                  Launch Dashboard <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/quant-assistant">
                <Button size="lg" variant="outline" className="gap-2 border-primary/30 hover:bg-primary/10">
                  Try AI Assistant <Brain className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 fade-in">
              <GlassCard className="text-center space-y-2">
                <TrendingUp className="w-8 h-8 mx-auto text-primary" />
                <div className="text-3xl font-bold text-gradient">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </GlassCard>
              <GlassCard className="text-center space-y-2">
                <Activity className="w-8 h-8 mx-auto text-primary" />
                <div className="text-3xl font-bold text-gradient">1M+</div>
                <div className="text-sm text-muted-foreground">Data Points</div>
              </GlassCard>
              <GlassCard className="text-center space-y-2">
                <Brain className="w-8 h-8 mx-auto text-primary" />
                <div className="text-3xl font-bold text-gradient">AI-First</div>
                <div className="text-sm text-muted-foreground">Predictions</div>
              </GlassCard>
              <GlassCard className="text-center space-y-2">
                <Shield className="w-8 h-8 mx-auto text-primary" />
                <div className="text-3xl font-bold text-gradient">Bank-Grade</div>
                <div className="text-sm text-muted-foreground">Security</div>
              </GlassCard>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Powerful Features for <span className="text-gradient">Every Trader</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Everything you need to make informed trading decisions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Real-Time Analytics</h3>
                <p className="text-muted-foreground">
                  Monitor market movements with millisecond precision and advanced charting tools.
                </p>
              </GlassCard>

              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">AI Predictions</h3>
                <p className="text-muted-foreground">
                  Leverage machine learning models trained on billions of data points.
                </p>
              </GlassCard>

              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <LineChart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Technical Analysis</h3>
                <p className="text-muted-foreground">
                  Access 100+ technical indicators and custom chart patterns.
                </p>
              </GlassCard>

              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <PieChart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Portfolio Management</h3>
                <p className="text-muted-foreground">
                  Track and optimize your portfolio with AI-powered rebalancing suggestions.
                </p>
              </GlassCard>

              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Instant Alerts</h3>
                <p className="text-muted-foreground">
                  Get notified of critical market movements and trading opportunities.
                </p>
              </GlassCard>

              <GlassCard hover className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Risk Management</h3>
                <p className="text-muted-foreground">
                  Comprehensive risk assessment and mitigation strategies powered by AI.
                </p>
              </GlassCard>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-20">
          <GlassCard className="max-w-4xl mx-auto text-center space-y-8" glow>
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of traders using AI to gain a competitive edge in the markets.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-primary/30">
                  Learn More
                </Button>
              </Link>
            </div>
          </GlassCard>
        </section>
      </main>

      <AnimatedTicker />
    </div>
  );
}
