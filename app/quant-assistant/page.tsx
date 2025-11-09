'use client';

import { Navigation } from '@/components/navigation';
import { AnimatedTicker } from '@/components/ui/animated-ticker';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Brain, Send, Sparkles, TrendingUp, AlertCircle, PieChart, BarChart3 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const quickPrompts = [
  { icon: TrendingUp, text: 'Analyze my portfolio risk' },
  { icon: AlertCircle, text: 'Explain AAPL performance' },
  { icon: PieChart, text: 'Suggest diversification strategies' },
  { icon: BarChart3, text: 'Market trends this week' },
];

const mockResponses: Record<string, string> = {
  'analyze my portfolio risk': `Based on your current portfolio analysis:

**Risk Level: Moderate**

Your portfolio shows:
- 65% allocation in tech stocks (AAPL, MSFT, GOOGL, NVDA)
- High correlation risk due to sector concentration
- Beta of 1.3 indicates 30% more volatility than market
- Sharpe ratio of 1.8 shows good risk-adjusted returns

**Recommendations:**
1. Consider reducing tech exposure by 15-20%
2. Add defensive sectors (healthcare, consumer staples)
3. Increase bond allocation for stability
4. Set stop-losses at 8% below current prices`,

  'explain aapl performance': `**AAPL Performance Analysis:**

Recent performance drivers:
- Strong iPhone 15 sales exceeding expectations
- Services revenue growing at 15% YoY
- AI integration announcements boosting sentiment
- Buyback program supporting stock price

**Technical Analysis:**
- Price: $178.45 (+2.3% today)
- RSI: 62 (neutral territory)
- MACD: Bullish crossover
- Support: $172, Resistance: $185

**AI Prediction:**
85% probability of reaching $185 in next 2 weeks based on momentum and volume patterns.`,

  'suggest diversification strategies': `**Portfolio Diversification Strategy:**

Current allocation appears tech-heavy. Here's a balanced approach:

**Recommended Allocation:**
1. **Technology** (40%): Maintain core positions but reduce concentration
2. **Healthcare** (15%): Add UNH, JNJ for defensive stability
3. **Financial** (15%): Consider JPM, V for economic exposure
4. **Consumer Goods** (10%): Add PG, KO for stability
5. **International** (10%): VXUS for global diversification
6. **Bonds/Fixed Income** (10%): BND or TLT for ballast

**Implementation:**
- Trim 20% from largest tech positions
- Dollar-cost average into new sectors over 4 weeks
- Maintain 10% cash for opportunities`,

  'market trends this week': `**Weekly Market Trends Analysis:**

**Overall Market:**
- S&P 500: +1.5% (bullish momentum)
- Nasdaq: +2.1% (tech leading)
- Dow: +0.8% (lagging)

**Sector Performance:**
🔥 Technology: +2.8%
🔥 Communications: +2.1%
📊 Healthcare: +0.5%
📉 Energy: -1.2%
📉 Utilities: -0.8%

**Key Events:**
- Fed minutes showed dovish tone
- Tech earnings exceeded expectations
- Employment data stronger than forecast

**AI Outlook:**
78% probability of continued uptrend. Watch for resistance at S&P 4,850.`,
};

export default function QuantAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI Quant Assistant. I can help you analyze your portfolio, explain market trends, suggest trading strategies, and answer any financial questions. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerText = messageText.toLowerCase();
      let responseContent = mockResponses[lowerText] ||
        `I understand you're asking about "${messageText}". As an AI financial analyst, I can help with:

- Portfolio analysis and optimization
- Stock performance evaluation
- Risk assessment and management
- Market trend analysis
- Technical indicator interpretation
- Diversification strategies

Please ask me a specific question about your portfolio or the markets, and I'll provide detailed insights backed by data and AI analysis.`;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickPrompt = (promptText: string) => {
    handleSend(promptText);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="container mx-auto px-6 py-24 flex-1 flex flex-col">
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-gradient">Quant Assistant</h1>
          </div>
          <p className="text-muted-foreground">Your AI-powered financial advisor</p>
        </div>

        {messages.length === 1 && (
          <div className="mb-6">
            <p className="text-center text-sm text-muted-foreground mb-4">Quick prompts to get started:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {quickPrompts.map((prompt, idx) => {
                const Icon = prompt.icon;
                return (
                  <Button
                    key={idx}
                    variant="outline"
                    className="justify-start gap-2 h-auto py-3 border-primary/30 hover:bg-primary/10"
                    onClick={() => handleQuickPrompt(prompt.text)}
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-sm">{prompt.text}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        <GlassCard className="flex-1 flex flex-col max-h-[600px]">
          <div className="flex-1 overflow-y-auto space-y-4 p-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-4 h-4 text-primary" />
                      <span className="text-xs font-semibold text-primary">AI Assistant</span>
                    </div>
                  )}
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-primary" />
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about portfolios, stocks, market trends..."
                className="flex-1 bg-white/5 border-white/10"
              />
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="bg-gradient-to-r from-primary to-accent"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              AI-powered responses. Always verify important financial decisions.
            </p>
          </div>
        </GlassCard>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <GlassCard className="text-center space-y-2">
            <Sparkles className="w-6 h-6 mx-auto text-primary" />
            <div className="text-2xl font-bold">10K+</div>
            <div className="text-sm text-muted-foreground">Queries Answered</div>
          </GlassCard>
          <GlassCard className="text-center space-y-2">
            <Brain className="w-6 h-6 mx-auto text-primary" />
            <div className="text-2xl font-bold">95%</div>
            <div className="text-sm text-muted-foreground">Accuracy Rate</div>
          </GlassCard>
          <GlassCard className="text-center space-y-2">
            <TrendingUp className="w-6 h-6 mx-auto text-primary" />
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-sm text-muted-foreground">Always Available</div>
          </GlassCard>
        </div>
      </main>

      <AnimatedTicker />
    </div>
  );
}
