import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { links, site } from '@/lib/data';
import { Play, Users, Calendar, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full">
      {/* Large Video Banner */}
      <div className="relative w-full">
        {/* Video Container */}
        <div className="relative aspect-[21/9] w-full overflow-hidden md:aspect-[21/7]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            playsInline
            autoPlay
            muted
            loop
            poster="/hero-video-poster.png"
            aria-label="AI Automation Circle live tutorials showcase"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          
          {/* Gradient Overlay for blend */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
          
          {/* Content Over Video */}
          <div className="absolute inset-0 flex items-center">
            <div className="container relative z-10 mx-auto max-w-7xl px-4">
              <div className="mx-auto max-w-3xl">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Badge variant="secondary" className="gap-1 px-3 py-1">
                    <Play className="h-3 w-3" />
                    Live Sessions
                  </Badge>
                  <Badge variant="secondary" className="gap-1 px-3 py-1">
                    <Users className="h-3 w-3" />
                    {site.memberCount.toLocaleString()}+ Members
                  </Badge>
                </div>
                
                <h1 className="mb-4 text-center text-4xl font-bold tracking-tight neon-glow md:text-6xl lg:text-7xl">
                  AI Automation Circle
                </h1>
                
                <p className="mb-6 text-center text-lg text-foreground/90 md:text-xl">
                  Master AI tools through live coding sessions. Learn Make.com, n8n, Cursor, Midjourney, and more with hands-on projects.
                </p>
                
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button asChild size="lg" className="gradient-accent border-0 text-lg shadow-lg">
                    <Link href={links.skool} target="_blank" rel="noopener noreferrer">
                      <Sparkles className="mr-2 h-5 w-5" />
                      Join the Community
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-2 text-lg backdrop-blur-sm">
                    <Link href="#sessions">
                      <Calendar className="mr-2 h-5 w-5" />
                      View Schedule
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Info Strip Below Video */}
      <div className="border-y border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto max-w-7xl px-4 py-6">
          <div className="flex flex-col items-center justify-center gap-4 text-sm sm:flex-row sm:divide-x sm:divide-border">
            <div className="flex items-center gap-2 sm:px-6">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-semibold text-foreground">Tuesdays 7:00-8:30 PM UK</span>
              <span className="text-muted-foreground">— Automation Workflows</span>
            </div>
            <div className="flex items-center gap-2 sm:px-6">
              <Calendar className="h-4 w-4 text-accent" />
              <span className="font-semibold text-foreground">Thursdays 7:00-8:30 PM UK</span>
              <span className="text-muted-foreground">— VibeCoding 101</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
