import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Heart, Globe, Code, Users2, Brain, Zap } from 'lucide-react';

const story = {
  title: 'Our Story',
  content: 'Founded by AI practitioners who saw the gap between theoretical knowledge and practical application, AI Automation Circle was born from a simple belief: everyone deserves access to cutting-edge AI tools and the skills to use them effectively. We started as a small group of developers sharing automation tips and have grown into a thriving community of 2,000+ builders, creators, and entrepreneurs.',
  mission: 'Our mission is to democratize AI automation by making it accessible, practical, and immediately applicable. We believe that with the right guidance, anyone can master AI tools and transform their career or business.',
  vision: 'We envision a future where AI automation skills are as fundamental as computer literacy, empowering individuals and organizations to solve complex problems efficiently and creatively.'
};

const principles = [
  {
    icon: Heart,
    title: 'Student-First Approach',
    description: 'Every decision we make is guided by what serves our students best. Your success is our success.'
  },
  {
    icon: Code,
    title: 'Practical Learning',
    description: 'We focus on hands-on projects and real-world applications, not just theory. You learn by building.'
  },
  {
    icon: Users2,
    title: 'Community-Driven',
    description: 'Learning happens best in community. Our peer-to-peer support system accelerates everyone\'s growth.'
  },
  {
    icon: Brain,
    title: 'Innovation Focus',
    description: 'We stay at the forefront of AI developments, ensuring you learn the most current and relevant skills.'
  },
  {
    icon: Zap,
    title: 'Immediate Impact',
    description: 'Every session delivers actionable insights you can implement immediately to improve your workflows.'
  },
  {
    icon: Globe,
    title: 'Inclusive Environment',
    description: 'We welcome learners of all backgrounds and skill levels. Diversity strengthens our community.'
  }
];

export function AboutSection() {
  return (
    <section className="w-full bg-gradient-to-b from-card/20 to-background py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 gap-1 px-4 py-2">
            <Heart className="h-4 w-4" />
            About AI Automation Circle
          </Badge>
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Building the Future, One Automation at a Time
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            We&apos;re more than a learning platform – we&apos;re a movement empowering individuals and organizations to harness the power of AI automation for real-world impact.
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-16">
          <Card className="border-border/40 bg-card/50 p-8 backdrop-blur-sm">
            <CardHeader>
              <h3 className="text-2xl font-bold">{story.title}</h3>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                {story.content}
              </p>
              
              <Separator className="my-6" />
              
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-lg font-semibold">Our Mission</h4>
                  <p className="text-muted-foreground">{story.mission}</p>
                </div>
                <div>
                  <h4 className="mb-2 text-lg font-semibold">Our Vision</h4>
                  <p className="text-muted-foreground">{story.vision}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Core Principles */}
        <div className="mb-12 text-center">
          <h3 className="mb-4 text-3xl font-bold tracking-tight">Our Core Principles</h3>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            These values guide everything we do and shape how we teach AI automation
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <Card key={index} className="group border-border/40 bg-card/30 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="mb-2 text-lg font-semibold">{principle.title}</h4>
                <p className="text-sm text-muted-foreground">{principle.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Impact Statement */}
        <div className="mt-16">
          <Card className="border-2 border-primary/20 bg-card/80 p-8 backdrop-blur-md">
            <div className="text-center">
              <h3 className="mb-4 text-2xl font-bold">Join the AI Revolution</h3>
              <p className="mx-auto max-w-3xl text-muted-foreground">
                The future belongs to those who can work alongside AI. Whether you&apos;re a student, professional, or entrepreneur, 
                mastering AI automation is no longer optional – it&apos;s essential. Join our community and be part of shaping 
                how AI transforms industries and creates new opportunities.
              </p>
              <Badge variant="outline" className="mt-4 border-primary/50 text-primary">
                <Zap className="mr-1 h-3 w-3" />
                Be part of the future
              </Badge>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

