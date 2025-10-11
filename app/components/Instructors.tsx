import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Star, Award } from 'lucide-react';
import { instructors } from '@/lib/data';

export function Instructors() {
  return (
    <section id="instructors" className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
              <Award className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Meet Your Instructors
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Learn from industry experts who teach AI automation through real-world projects and live coding sessions
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2">
          {instructors.map((instructor) => (
            <Card key={instructor.name} className="group border-border/40 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-2xl hover:card-glow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3 text-3xl font-bold text-white shadow-lg">
                      {instructor.initials}
                    </div>
                    <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg">
                      <Star className="h-4 w-4 fill-white text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 text-2xl font-bold">{instructor.name}</h3>
                    <Badge variant="secondary" className="mb-2">
                      Expert Instructor
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{instructor.role}</p>
                
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="sm" className="gap-2">
                    <Link
                      href={instructor.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="h-4 w-4" />
                      Twitter
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="gap-2">
                    <Link
                      href={instructor.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
