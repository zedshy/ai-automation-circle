import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, TrendingUp, Clock, Award, Users } from 'lucide-react';
import { links } from '@/lib/data';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Career Acceleration',
    description: 'Master in-demand AI skills that employers are actively seeking. Our students report 40% faster career growth.',
    highlight: '+40% career growth'
  },
  {
    icon: Clock,
    title: 'Time Efficiency',
    description: 'Learn what takes others months in just weeks. Our focused approach cuts learning time by 60%.',
    highlight: '60% faster learning'
  },
  {
    icon: Award,
    title: 'Industry Recognition',
    description: 'Build a portfolio of real AI projects that demonstrate your capabilities to employers and clients.',
    highlight: 'Real portfolio projects'
  },
  {
    icon: Users,
    title: 'Network Building',
    description: 'Connect with 2,000+ professionals, founders, and creators building the future with AI.',
    highlight: '2,000+ connections'
  }
];

const stats = [
  { number: '95%', label: 'Student Satisfaction Rate', icon: CheckCircle },
  { number: '40%', label: 'Average Salary Increase', icon: TrendingUp },
  { number: '2,000+', label: 'Active Community Members', icon: Users },
  { number: '100+', label: 'Projects Built Live', icon: Award }
];

export function MarketingSection() {
  return (
    <section className="w-full bg-gradient-to-b from-background to-card/20 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Why Choose Us */}
        <div className="mb-16 text-center">
          <Badge variant="secondary" className="mb-4 gap-1 px-4 py-2">
            <CheckCircle className="h-4 w-4" />
            Why Choose Us
          </Badge>
          <h2 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            The Fastest Path to AI Mastery
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Join thousands of students who&apos;ve transformed their careers by learning AI automation the right way – through hands-on projects and real-world applications.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="group border-border/40 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-xl hover:card-glow">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary via-accent to-chart-3 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-3 text-lg font-bold">{benefit.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{benefit.description}</p>
                <Badge variant="outline" className="border-primary/50 text-primary">
                  {benefit.highlight}
                </Badge>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <Card className="border-border/40 bg-card/50 p-8 backdrop-blur-sm">
            <div className="text-center mb-8">
              <h3 className="mb-2 text-2xl font-bold">Proven Results</h3>
              <p className="text-muted-foreground">Real outcomes from our community</p>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="mb-2 flex justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-chart-3">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="mb-1 text-3xl font-bold gradient-accent bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="mx-auto max-w-4xl border-2 border-primary/20 bg-card/80 p-8 backdrop-blur-md">
            <h3 className="mb-4 text-2xl font-bold md:text-3xl">
              Ready to Transform Your Career with AI?
            </h3>
            <p className="mb-6 text-muted-foreground">
              Join our next live session and start building AI automation workflows that will set you apart in the job market.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" className="gradient-accent border-0 text-lg shadow-lg">
                <Link href={links.skool} target="_blank" rel="noopener noreferrer">
                  Start Learning Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 text-lg">
                <Link href="#sessions">
                  View Schedule
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

