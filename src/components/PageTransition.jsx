import { motion } from 'framer-motion';

export const pageVariants = {
  fadeSlide: {
    initial: { opacity: 0, y: 20, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -20, scale: 0.95, filter: "blur(8px)", transition: { duration: 0.4, ease: "easeIn" } }
  },
  cinematic: {
    initial: { opacity: 0, scale: 1.1 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.85, filter: "blur(10px)", transition: { duration: 0.5, ease: "easeInOut" } }
  }
};

export default function PageTransition({ children, variantKey = "fadeSlide", className = "" }) {
  const currentVariant = pageVariants[variantKey] || pageVariants.fadeSlide;

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={currentVariant}
      className={`min-h-screen ${className}`}
    >
      {children}
    </motion.div>
  );
}
