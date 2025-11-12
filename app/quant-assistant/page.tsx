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

export default function QuantAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI Quant Assistant. I can help you analyze your portfolio, explain market trends, suggest trading strategies, and answer any financial questions. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function to handle AI chat via Flask backend
  const handleSend = async (text?: string) => {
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

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMessage]);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      if (reader) {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          fullText += chunk;

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMessage.id
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          );
        }
      }

    } catch (error) {
      console.error(error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessage.id
            ? { ...msg, content: 'Error connecting to the AI service. Please try again later.' }
            : msg
        )
      );
    } finally {
      setIsTyping(false);
    }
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
                    {message.content || (isTyping && message.role === 'assistant' ? '...' : '')}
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
              Verify financial information before taking decisions.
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
