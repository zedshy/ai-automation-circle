import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Users, Zap, BookOpen, Rocket, Lightbulb } from 'lucide-react';

const missions = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'Democratize AI automation by teaching practical skills that transform careers and businesses. We believe everyone should have access to cutting-edge AI tools and the knowledge to use them effectively.',
    highlight: 'Transform careers with AI'
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'Join 2,000+ builders, creators, and entrepreneurs learning together. Our community-driven approach ensures you get support, feedback, and inspiration from like-minded individuals.',
    highlight: '2,000+ active learners'
  },
  {
    icon: Zap,
    title: 'Hands-On Learning',
    description: 'No theory-only courses. We build real projects live, solve actual problems, and create working automation workflows you can implement immediately.',
    highlight: 'Real projects, real results'
  }
];

const values = [
  {
    icon: BookOpen,
    title: 'Practical Education',
    description: 'Learn by doing. Every session focuses on building something you can use today.'
  },
  {
    icon: Rocket,
    title: 'Innovation Focus',
    description: 'Stay ahead of the curve with the latest AI tools, techniques, and industry trends.'
  },
  {
    icon: Lightbulb,
    title: 'Creative Problem Solving',
    description: 'Develop the mindset to tackle complex challenges with AI-powered solutions.'
  }
];

export function MissionSection() {
  return (
    <section className="w-full bg-gradient-to-b from-card/20 to-background py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Mission Statements */}
        <div className="mb-16 text-center">
          <Badge variant="secondary" className="mb-4 gap-1 px-4 py-2">
            <Target className="h-4 w-4" />
            Our Mission
          </Badge>
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Empowering the Next Generation of AI Builders
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            We&apos;re not just teaching tools – we&apos;re building a community of innovators who use AI to solve real-world problems and create meaningful impact.
          </p>
        </div>

        {/* Mission Cards */}
        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {missions.map((mission, index) => {
            const Icon = mission.icon;
            return (
              <Card key={index} className="border-border/40 bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:card-glow">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{mission.title}</h3>
                <p className="mb-4 text-muted-foreground">{mission.description}</p>
                <Badge variant="outline" className="border-primary/50 text-primary">
                  {mission.highlight}
                </Badge>
              </Card>
            );
          })}
        </div>

        {/* Values Section */}
        <div className="mb-12 text-center">
          <h3 className="mb-4 text-3xl font-bold tracking-tight">Our Core Values</h3>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            These principles guide everything we do and teach
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="border-border/40 bg-card/30 p-6 backdrop-blur-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-chart-3">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="mb-2 text-lg font-semibold">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

