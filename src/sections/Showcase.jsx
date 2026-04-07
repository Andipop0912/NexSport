import { motion } from 'framer-motion';

export default function Showcase() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 w-full">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Insights that drive <span className="text-primary italic">victory.</span>
            </h2>
            <p className="text-text-muted text-lg mb-8 leading-relaxed">
              Visualize your progress with stunning clarity. Our dashboards render complex biometric data into actionable insights instantly, giving you the edge you need to outpace the competition.
            </p>
            
            <ul className="space-y-4">
              {[
                "Customizable widget layouts",
                "Historical trend analysis",
                "Team and individual comparisons",
                "Exportable PDF reports"
              ].map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex items-center gap-3 text-white"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="flex-1 w-full relative">
            {/* Abstract UI representation */}
            <motion.div 
              initial={{ opacity: 0, rotateY: 15, x: 50 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="glass p-4 rounded-2xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 rounded-2xl" />
              
              {/* Mock Dashboard Layout */}
              <div className="flex gap-4 mb-4">
                <div className="w-1/3 h-24 rounded-xl bg-surface border border-white/5 animate-pulse" />
                <div className="w-1/3 h-24 rounded-xl bg-surface border border-white/5 animate-[pulse_2s_ease-in-out_infinite]" />
                <div className="w-1/3 h-24 rounded-xl bg-surface border border-white/5 animate-[pulse_3s_ease-in-out_infinite]" />
              </div>
              <div className="w-full h-64 rounded-xl bg-surface border border-white/5 overflow-hidden relative">
                {/* Simulated Chart */}
                <svg className="absolute bottom-0 left-0 w-full h-1/2 opacity-30" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <path d="M0,50 L0,30 L20,10 L40,40 L60,20 L80,30 L100,0 L100,50 Z" fill="var(--color-primary)" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
