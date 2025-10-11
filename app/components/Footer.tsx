import React from 'react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { links, site } from '@/lib/data';
import { Youtube, Twitter, Calendar, Zap } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* About */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold">About</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              We&apos;re a hands-on Skool community of 2,000+ builders creating the future with AI automation. We teach practical skills through live coding sessions, real projects, and peer learning. Join us every Tuesday & Thursday to master AI tools that transform careers.
            </p>
            <div className="mt-4">
              <Badge variant="secondary" className="gap-1">
                <Calendar className="h-3 w-3" />
                {site.streamDays.join(' & ')} · {site.streamTime}
              </Badge>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="#sessions" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  Sessions
                </Link>
              </li>
              <li>
                <Link href="#instructors" className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  Instructors
                </Link>
              </li>
              <li>
                <Link
                  href={links.skool}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  Join Community
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Socials */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Connect</h3>
            <div className="flex gap-3">
              <Link
                href={links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-white"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </Link>
              <Link
                href={links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/40 text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
        
        <Separator className="my-8" />
        
        <div className="text-center text-sm text-muted-foreground">
          © {currentYear} AI Automation Circle. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
