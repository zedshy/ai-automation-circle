'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Users, Video, BookOpen } from 'lucide-react';
import { stats } from '@/lib/data';

const icons = [Users, Video, BookOpen];

export function StatsStrip() {
  const shouldReduceMotion = useReducedMotion();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.5,
      },
    },
  };
  
  return (
    <section className="w-full py-16 md:py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => {
            const Icon = icons[index];
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="border-border/40 bg-card/50 p-8 text-center backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:card-glow">
                  <div className="mb-4 flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                  </div>
                  <div className="mb-2 text-5xl font-bold gradient-accent bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
