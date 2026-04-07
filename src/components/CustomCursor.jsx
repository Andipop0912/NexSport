import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'BUTTON' ||
        e.target.tagName === 'A' ||
        e.target.closest('button') ||
        e.target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
    },
    hover: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      scale: 1,
      backgroundColor: 'rgba(57, 255, 20, 0.1)',
      border: '1px solid rgba(57, 255, 20, 0.5)',
      mixBlendMode: 'screen',
    },
  };

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 md:flex items-center justify-center rounded-full pointer-events-none z-50 hidden"
      style={{
        backgroundColor: 'rgba(57, 255, 20, 0)',
        border: '2px solid rgba(57, 255, 20, 0.8)',
        boxShadow: '0 0 15px rgba(57, 255, 20, 0.5)',
      }}
      variants={variants}
      animate={isHovering ? 'hover' : 'default'}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    >
      <div 
        className={`w-1 h-1 bg-primary rounded-full transition-transform duration-300 ${isHovering ? 'scale-0' : 'scale-100'}`}
      />
    </motion.div>
  );
}
