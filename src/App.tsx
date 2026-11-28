import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PrologueSection } from './components/PrologueSection';
import { ScrollTimelineSection } from './components/ScrollTimelineSection';
import { IsfahanLegacySection } from './components/IsfahanLegacySection';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07101F] text-[#F4F1EA]">
        <Navbar onStartExplore={() => scrollToSection('linimasa')} />
        <main>
          <HeroSection
            onStartExplore={() => scrollToSection('linimasa')}
            onJumpIsfahan={() => scrollToSection('isfahan')}
          />
          <PrologueSection />
          <ScrollTimelineSection />
          <IsfahanLegacySection />
          <QuizSection onReturnTimeline={() => scrollToSection('linimasa')} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
