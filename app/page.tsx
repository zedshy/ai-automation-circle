import { Hero } from './components/Hero';
import { StatsStrip } from './components/StatsStrip';
import { MissionSection } from './components/MissionSection';
import { AboutSection } from './components/AboutSection';
import { Schedule } from './components/Schedule';
import { MarketingSection } from './components/MarketingSection';
import { Instructors } from './components/Instructors';
import { Newsletter } from './components/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <MissionSection />
      <AboutSection />
      <Schedule />
      <MarketingSection />
      <Instructors />
      <Newsletter />
    </>
  );
}
