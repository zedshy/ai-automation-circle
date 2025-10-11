'use client';

import React from 'react';
import Link from 'next/link';
import { Brand } from './Brand';
import { Button } from '@/components/ui/button';
import { links } from '@/lib/data';
import { Home, Calendar, GraduationCap, Sparkles } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '#sessions', label: 'Sessions', icon: Calendar },
  { href: '#instructors', label: 'Instructors', icon: GraduationCap },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="transition-opacity hover:opacity-80" aria-label="AI Automation Circle Home">
            <Brand />
          </Link>
          
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          
          <Button asChild className="gradient-accent border-0 shadow-lg">
            <Link href={links.skool} target="_blank" rel="noopener noreferrer">
              <Sparkles className="mr-2 h-4 w-4" />
              Join
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
