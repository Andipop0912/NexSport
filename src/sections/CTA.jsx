import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MagneticButton from '../components/MagneticButton';
import { Target } from 'lucide-react';

export default function CTA() {
  const navigate = useNavigate();
  return (
    <section className="py-32 relative overflow-hidden flex items-center justify-center">
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary/20 blur-[150px] mix-blend-screen rounded-full animate-pulse" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center glass-card p-12 md:p-20 border border-primary/20"
      >
        <Target className="w-16 h-16 text-primary mx-auto mb-8 animate-bounce" />
        <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">
          Ready to break your records?
        </h2>
        <p className="text-xl text-text-muted mb-10 max-w-2xl mx-auto">
          Join 100,000+ athletes who have revolutionized their training regimen with NexSport analytics.
        </p>

        <MagneticButton onClick={() => navigate('/register')} className="bg-primary text-black hover:bg-white text-lg px-10 py-4 shadow-[0_0_40px_rgba(57,255,20,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.6)]">
          Start Your Free Trial
        </MagneticButton>
      </motion.div>
    </section>
  );
}
