import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, UserRound, ArrowRight } from 'lucide-react';

interface SessionCardProps {
  title: string;
  subtitle: string;
  day: string;
  time: string;
  instructor: string;
  img: string;
  ctaHref: string;
  ctaLabel: string;
}

export function SessionCard({
  title,
  subtitle,
  day,
  time,
  instructor,
  img,
  ctaHref,
  ctaLabel,
}: SessionCardProps) {
  return (
    <Card className={`group overflow-hidden border-border/40 bg-card backdrop-blur-sm transition-all hover:scale-[1.02] hover:border-primary/50 hover:shadow-2xl hover:card-glow ${
      title === 'VibeCoding 101' ? 'h-full' : ''
    }`}>
      {/* Image */}
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={img}
          alt={`${title} session`}
          fill
          className={`transition-transform duration-500 group-hover:scale-105 ${
            title === 'VibeCoding 101' 
              ? 'object-cover object-center object-top' 
              : 'object-cover'
          }`}
          style={{
            objectPosition: title === 'VibeCoding 101' ? 'center top' : 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </div>
      
      <CardHeader className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="font-semibold">
            {day}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" />
            {time}
          </Badge>
        </div>
        <h3 className="text-2xl font-bold leading-tight">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent">
            <UserRound className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="font-medium text-foreground">{instructor}</p>
            <p className="text-xs text-muted-foreground">Instructor</p>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button asChild className="w-full gradient-accent border-0 text-base shadow-lg transition-all group-hover:shadow-xl">
          <Link href={ctaHref} target="_blank" rel="noopener noreferrer">
            {ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
