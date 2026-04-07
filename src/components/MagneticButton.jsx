import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function MagneticButton({ children, className, onClick }) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = buttonRef.current.getBoundingClientRect();
    
    // Calculate distance from center of button
    const x = (clientX - (left + width / 2)) * 0.4; // Magnetic strength X
    const y = (clientY - (top + height / 2)) * 0.4; // Magnetic strength Y

    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      className={cn(
        "relative overflow-hidden group py-3 px-8 rounded-full font-heading font-semibold text-base transition-colors duration-300",
        className || "bg-primary text-black hover:bg-white"
      )}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
    </motion.button>
  );
}
