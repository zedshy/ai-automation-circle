'use client';

import React from 'react';

export function VideoHero() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-6 text-center">
          <p className="text-sm text-muted-foreground">Clips from our streams</p>
        </div>
        
        <div className="relative overflow-hidden rounded-lg border border-border/40 bg-card shadow-lg card-glow">
          <div className="relative aspect-video w-full">
            <video
              className="h-full w-full object-cover"
              playsInline
              autoPlay
              muted
              loop
              poster="/hero-video-poster.png"
              aria-label="Preview clips from our live streams"
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
              <div className="flex h-full items-center justify-center bg-muted p-8 text-center">
                <p className="text-muted-foreground">
                  Your browser doesn&apos;t support video playback. Join our live streams to see us in action!
                </p>
              </div>
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

