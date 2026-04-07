import { motion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="glass-card p-8 group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 flex flex-col items-start gap-4">
        <div className="w-14 h-14 rounded-full bg-surface-hover flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-colors duration-300">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        
        <h3 className="text-xl font-heading font-semibold text-white mt-2 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-text-muted leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
