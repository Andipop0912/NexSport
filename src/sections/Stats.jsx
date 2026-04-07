import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function Counter({ target, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    // Calculate increment step based on 60fps
    const increment = target / (duration * 60);
    const stepTime = Math.abs(Math.floor(1000 / 60));
    
    let timer = setInterval(() => {
      start += increment;
      if (start > target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [target, duration, isInView]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-heading font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
      {count}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-surface border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="pt-8 md:pt-0">
            <Counter target={100} duration={2.5} suffix="K+" />
            <div className="mt-4 text-text-muted font-medium uppercase tracking-wider text-sm">Active Athletes</div>
          </div>
          <div className="pt-8 md:pt-0">
            <Counter target={35} duration={1.5} suffix="%" />
            <div className="mt-4 text-text-muted font-medium uppercase tracking-wider text-sm">Avg. Performance Gain</div>
          </div>
          <div className="pt-8 md:pt-0">
            <Counter target={12} duration={2} suffix="M+" />
            <div className="mt-4 text-text-muted font-medium uppercase tracking-wider text-sm">Data Points Analyzed</div>
          </div>
        </div>
      </div>
    </section>
  );
}
