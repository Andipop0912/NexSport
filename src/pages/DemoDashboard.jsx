import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Zap, TrendingUp, BrainCircuit } from 'lucide-react';

const mockProgressData = [
  { name: 'Mon', speed: 80, strength: 60 },
  { name: 'Tue', speed: 85, strength: 65 },
  { name: 'Wed', speed: 82, strength: 70 },
  { name: 'Thu', speed: 90, strength: 72 },
  { name: 'Fri', speed: 88, strength: 80 },
  { name: 'Sat', speed: 95, strength: 85 },
  { name: 'Sun', speed: 92, strength: 90 },
];

const mockActivityData = [
  { name: 'Week 1', hours: 14 },
  { name: 'Week 2', hours: 18 },
  { name: 'Week 3', hours: 16 },
  { name: 'Week 4', hours: 22 },
];

export default function DemoDashboard() {
  // Consuming the globally cached state from DashboardLayout
  const { userData } = useOutletContext();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  // User Profile data or fallback to demo
  const user = userData || {
    name: "Alex Mercer",
    sport: "track",
    height: "182",
    weight: "76"
  };

  const calculatedBmi = user.weight && user.height 
    ? (parseFloat(user.weight) / Math.pow(parseFloat(user.height)/100, 2)).toFixed(1)
    : "0.0";

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8 pb-10">
      
      {/* Top Row: Athlete Card & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] group-hover:bg-primary/20 transition-colors" />
          <div className="relative z-10">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-1">
              {userData ? `Welcome back, ${user.name.split(' ')[0]}!` : "Athlete Profile"}
            </h3>
            <h2 className="text-3xl font-heading font-bold text-white mb-2 line-clamp-1">{user.name}</h2>
            <p className="text-primary font-medium">{capitalize(user.sport)} Athlete</p>
          </div>
          <div className="flex gap-6 mt-6 pt-6 border-t border-white/10 relative z-10">
            <div>
              <div className="text-xs text-text-muted mb-1">HEIGHT</div>
              <div className="font-mono text-white">{user.height}cm</div>
            </div>
            <div>
              <div className="text-xs text-text-muted mb-1">WEIGHT</div>
              <div className="font-mono text-white">{user.weight}kg</div>
            </div>
            <div>
              <div className="text-xs text-text-muted mb-1">BMI</div>
              <div className="font-mono text-secondary">{calculatedBmi}</div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Top Speed", val: "34.2", unit: "km/h", icon: Zap, color: "text-primary" },
            { label: "Endurance Rate", val: "89", unit: "/100", icon: Activity, color: "text-secondary" },
            { label: "Overall Progress", val: "+14", unit: "%", icon: TrendingUp, color: "text-white" }
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 flex flex-col relative overflow-hidden group hover:-translate-y-1 transition-transform">
               <stat.icon className={`w-8 h-8 ${stat.color} mb-4 opacity-70 group-hover:opacity-100 transition-opacity`} />
               <div className="text-sm text-text-muted mb-2">{stat.label}</div>
               <div className="text-4xl font-heading font-bold text-white mt-auto">
                  {stat.val}<span className="text-lg text-text-muted ml-1">{stat.unit}</span>
               </div>
            </div>
          ))}
        </motion.div>

      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[320px]">
        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col min-h-full">
          <h3 className="text-white font-medium mb-4">Performance Progress</h3>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockProgressData}>
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="speed" stroke="#39FF14" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="strength" stroke="#0FF0FC" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col min-h-full">
           <h3 className="text-white font-medium mb-4">Weekly Activity (Hours)</h3>
           <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockActivityData}>
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Bar dataKey="hours" fill="#0FF0FC" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div variants={itemVariants} className="glass-card p-6 bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-white font-bold mb-2">AI Suggestion</h3>
            <p className="text-text-muted text-sm leading-relaxed max-w-3xl">
              Based on your last 3 sessions, your sprint deceleration phase indicates left hamstring fatigue. We recommend incorporating dynamic stretching and isolated resistance work in your next recovery window.
            </p>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}
