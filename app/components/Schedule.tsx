import React from 'react';
import { SessionCard } from './SessionCard';
import { sessions } from '@/lib/data';
import { GraduationCap } from 'lucide-react';

export function Schedule() {
  return (
    <section id="sessions" className="w-full bg-card/20 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Learn AI Automation Live
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Join our weekly live sessions where we build real AI workflows, automation agents, and creative projects. Perfect for students and professionals learning AI tools.
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              title={session.title}
              subtitle={session.subtitle}
              day={session.day}
              time={session.time}
              instructor={session.instructor}
              img={session.img}
              ctaHref={session.ctaHref}
              ctaLabel={session.cta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
