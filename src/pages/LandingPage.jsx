import PageTransition from '../components/PageTransition';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import Stats from '../sections/Stats';
import Showcase from '../sections/Showcase';
import CTA from '../sections/CTA';

export default function LandingPage() {
  return (
    <PageTransition variantKey="fadeSlide">
      <Hero />
      <Features />
      <Stats />
      <Showcase />
      <CTA />
      
      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-text-muted text-sm relative z-10 glass">
        <p>© 2026 NexSport Analytics. All rights reserved.</p>
      </footer>
    </PageTransition>
  );
}
