import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import LandingPage from './pages/LandingPage';
import Registration from './pages/Registration';
import DemoDashboard from './pages/DemoDashboard';
import DashboardLayout from './layouts/DashboardLayout';
import Performance from './pages/Performance';
import Goals from './pages/Goals';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Registration />} />
        
        {/* Abstracted Dashboard Wrapper containing Sidebar and Header */}
        <Route element={<DashboardLayout />}>
          <Route path="/demo" element={<DemoDashboard />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="w-screen min-h-screen bg-base text-text-main font-sans selection:bg-primary selection:text-base relative overflow-x-hidden cursor-auto">
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
