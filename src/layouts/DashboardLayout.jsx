import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link, useLocation, Outlet } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { Activity, Home } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/demo' },
  { label: 'Performance', path: '/performance' },
  { label: 'Goals', path: '/goals' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Settings', path: '/settings' }
];

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load data once for all dashboard routes
    const stored = localStorage.getItem('nexsport_user_data');
    if (stored) {
      try {
        setUserData(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
    
    // Smooth cinematic cinematic loading wrapper
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <PageTransition variantKey="cinematic" className="flex h-screen items-center justify-center bg-base relative overflow-hidden flex-col">
        <Activity className="w-16 h-16 text-primary animate-pulse mb-6" />
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 250 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-primary to-secondary rounded-full"
        />
        <p className="mt-4 text-text-muted text-sm font-mono tracking-widest animate-pulse">
          LOADING SECURE KERNEL...
        </p>
      </PageTransition>
    );
  }

  return (
    <PageTransition variantKey="cinematic" className="flex h-screen w-full overflow-hidden bg-base">
      {/* Universal Sidebar */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-64 min-w-[256px] border-r border-white/10 glass hidden md:flex flex-col p-6 h-full"
      >
        <div className="flex items-center gap-2 mb-12">
          <Activity className="text-secondary" />
          <span className="text-xl font-heading font-bold text-white tracking-widest text-shadow">NEXSPORT</span>
        </div>
        
        <nav className="flex-1 flex flex-col space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.label} to={item.path} className={`p-3 rounded-lg cursor-pointer transition-colors block ${isActive ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-text-muted hover:text-white mt-auto pt-6 border-t border-white/10">
          <Home className="w-4 h-4" /> Back to Home
        </button>
      </motion.div>

      {/* Main Content Area Wrapper */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative min-w-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/10 via-transparent to-transparent pointer-events-none" />
        
        {/* Universal Navbar */}
        <header className="h-20 shrink-0 border-b border-white/10 glass flex items-center justify-between px-8 z-10 w-full">
          <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-secondary tracking-widest">
            {userData ? '● LIVE MODE' : '● DEMO MODE'}
          </div>
          <button 
            onClick={() => navigate('/settings')}
            className="px-6 py-2 bg-text-main text-black text-sm font-semibold rounded-full hover:bg-primary transition-colors"
          >
            {userData ? 'Edit Profile' : 'Start Your Journey'}
          </button>
        </header>

        {/* Dynamic Outlet rendering the current child route Component */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-8 z-10 min-h-0 custom-scrollbar w-full relative">
            <Outlet context={{ userData, setUserData }} />
        </div>
      </div>
    </PageTransition>
  );
}
