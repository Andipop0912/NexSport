import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MagneticButton from '../components/MagneticButton';
import { ArrowRight, Activity } from 'lucide-react';

export default function Hero() {
  const navigate = useNavigate();
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.1,
        duration: 0.8,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    }),
  };

  return (
    <section className="relative w-full h-[100svh] flex items-center justify-center overflow-hidden pt-20 bg-[url('/hero-bg.png')] bg-cover bg-center bg-no-repeat">
      
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px] z-0" />

      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-primary/20 blur-[120px] rounded-full mix-blend-screen opacity-50 animate-pulse pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[30vw] h-[30vw] max-w-[500px] max-h-[500px] bg-secondary/20 blur-[100px] rounded-full mix-blend-screen opacity-50 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-sm tracking-wide text-text-muted">NEXT-GEN ANALYTICS PLATFORM</span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-text-main to-text-muted leading-tight tracking-tight mb-6">
           <motion.span custom={1} initial="hidden" animate="visible" variants={textVariants} className="block">Train Smarter.</motion.span>
           <motion.span custom={2} initial="hidden" animate="visible" variants={textVariants} className="block text-primary drop-shadow-[0_0_25px_rgba(57,255,20,0.4)]">Perform Better.</motion.span>
        </h1>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="max-w-2xl text-lg md:text-xl text-text-muted mb-12"
        >
          Unlock your ultimate potential with AI-driven insights, real-time performance tracking, and elite goal management.
        </motion.p>
        
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <MagneticButton onClick={() => navigate('/register')} className="bg-primary text-black hover:bg-primary-hover shadow-[0_0_30px_rgba(57,255,20,0.3)]">
            <span>Get Started Free</span>
            <ArrowRight className="w-5 h-5 ml-1" />
          </MagneticButton>
          <MagneticButton onClick={() => navigate('/demo')} className="bg-white/10 text-white hover:bg-white/20 backdrop-blur-md border border-white/10">
            <span>Watch Demo</span>
          </MagneticButton>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs tracking-widest uppercase text-text-muted">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-text-muted to-transparent" />
      </motion.div>
    </section>
  );
}
