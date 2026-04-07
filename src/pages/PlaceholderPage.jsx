import { useNavigate, useLocation } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { Activity, ArrowLeft } from 'lucide-react';

export default function PlaceholderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const titleName = location.pathname.split('/')[1]?.toUpperCase() || "PAGE";

  return (
    <PageTransition variantKey="fadeSlide" className="flex flex-col h-screen items-center justify-center bg-base relative overflow-hidden">
        <Activity className="w-16 h-16 text-primary mb-6 opacity-30" />
        <h1 className="text-4xl font-heading font-bold text-white mb-2">{titleName} DASHBOARD</h1>
        <p className="text-text-muted mb-8 tracking-widest text-sm font-mono">UNDER CONSTRUCTION</p>
        
        <button 
          onClick={() => navigate('/demo')} 
          className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded-lg text-text-muted hover:text-white hover:bg-white/5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Main Dashboard
        </button>
    </PageTransition>
  );
}
