'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      
      if (response.ok) {
        setStatus('success');
        setMessage("Thanks! You're on the list. Check your email for confirmation.");
        setEmail('');
      } else {
        setStatus('error');
        setMessage('Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };
  
  return (
    <section className="w-full bg-gradient-to-b from-background to-card/30 py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <Card className="border-2 border-primary/20 bg-card/80 backdrop-blur-md shadow-2xl card-glow">
          <CardHeader className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
                  <Mail className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                <div className="absolute -right-1 -top-1">
                  <Sparkles className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
            </div>
            
            <Badge variant="secondary" className="mb-4 mx-auto">
              Free Resources
            </Badge>
            
            <h2 className="mb-2 text-3xl font-bold md:text-4xl">Join 2,000+ AI Learners</h2>
            <p className="text-lg text-muted-foreground">
              Get exclusive tutorials, live stream notifications, and AI automation tips delivered to your inbox
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 pl-10 text-base"
                    aria-label="Email address"
                    disabled={status === 'loading'}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="gradient-accent h-12 border-0 px-8 text-base shadow-lg"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    'Subscribing...'
                  ) : (
                    <>
                      Subscribe
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
              
              {message && (
                <div
                  className={`flex items-center gap-2 rounded-lg border p-4 ${
                    status === 'success'
                      ? 'border-green-500/50 bg-green-500/10 text-green-500'
                      : 'border-red-500/50 bg-red-500/10 text-red-500'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <AlertCircle className="h-5 w-5" />
                  )}
                  <p className="text-sm font-medium">{message}</p>
                </div>
              )}
            </form>
            
            <p className="mt-4 text-center text-xs text-muted-foreground">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
