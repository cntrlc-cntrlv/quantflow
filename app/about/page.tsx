'use client';

import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import { Target, Users, Lightbulb, Award, TrendingUp, Shield } from 'lucide-react';

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former Goldman Sachs quant with 15 years of experience in algorithmic trading',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'CTO & Co-Founder',
    bio: 'AI/ML expert from Google Brain, specialized in financial forecasting models',
  },
  {
    name: 'Emily Watson',
    role: 'Head of Product',
    bio: 'Previously led product at Robinhood, passionate about accessible investing',
  },
  {
    name: 'David Kim',
    role: 'Chief Data Scientist',
    bio: 'PhD in Financial Engineering, published researcher in quantitative finance',
  },
];

const values = [
  {
    icon: Target,
    title: 'Mission-Driven',
    description: 'Democratize access to institutional-grade financial intelligence',
  },
  {
    icon: Users,
    title: 'User-First',
    description: 'Build products that empower traders at every level',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Push boundaries with cutting-edge AI and data science',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Maintain the highest standards in everything we build',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    description: 'Help our users achieve their financial goals',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Earn trust through transparency and security',
  },
];

const milestones = [
  { year: '2020', event: 'QuantFlow AI Founded', description: 'Started with a vision to bring AI to retail traders' },
  { year: '2021', event: 'Series A Funding', description: 'Raised $15M led by Sequoia Capital' },
  { year: '2022', event: '100K Users', description: 'Reached six-figure user milestone' },
  { year: '2023', event: 'AI 2.0 Launch', description: 'Deployed next-gen prediction models' },
  { year: '2024', event: 'Global Expansion', description: 'Available in 50+ countries worldwide' },
];

const stats = [
  { value: '500K+', label: 'Active Users' },
  { value: '$50B+', label: 'Assets Tracked' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '150+', label: 'Team Members' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Democratizing <span className="text-gradient">Financial Intelligence</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            We believe everyone deserves access to institutional-grade trading tools and AI-powered insights.
            QuantFlow AI is making that vision a reality.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <GlassCard key={idx} className="text-center space-y-2">
              <div className="text-4xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Our Mission</h2>
          <GlassCard className="max-w-4xl mx-auto space-y-6">
            <p className="text-lg leading-relaxed">
              QuantFlow AI was born from a simple observation: while institutional investors had access to
              sophisticated AI-powered trading tools, retail traders were left behind. We set out to change that.
            </p>
            <p className="text-lg leading-relaxed">
              Our platform combines cutting-edge artificial intelligence, real-time market data, and intuitive
              design to level the playing field. Whether you're a beginner learning the basics or a seasoned
              trader executing complex strategies, QuantFlow AI provides the insights you need to make
              informed decisions.
            </p>
            <p className="text-lg leading-relaxed">
              We're not just building software – we're building a community of informed traders who understand
              that success in the markets comes from having the right information at the right time.
            </p>
          </GlassCard>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <GlassCard key={idx} hover className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {milestones.map((milestone, idx) => (
                <GlassCard key={idx} hover className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">{milestone.year}</span>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-bold mb-2">{milestone.event}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <GlassCard key={idx} hover className="text-center space-y-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary-foreground">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section>
          <GlassCard className="max-w-4xl mx-auto text-center space-y-6" glow>
            <h2 className="text-3xl md:text-4xl font-bold">Join Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              We're always looking for talented individuals who share our passion for democratizing
              financial intelligence. Check out our open positions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
                View Careers
              </button>
              <button className="px-8 py-3 rounded-lg border border-primary/30 hover:bg-primary/10 transition-all duration-300">
                Contact Us
              </button>
            </div>
          </GlassCard>
        </section>
      </main>

      <AnimatedTicker />
    </div>
  );
}
