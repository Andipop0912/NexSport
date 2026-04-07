import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, Activity, ShieldPlus } from 'lucide-react';

export default function Performance() {
  const { userData } = useOutletContext();
  
  // Base default metrics if none exist
  let exp = userData?.experience ? parseInt(userData.experience) : 2;
  
  // Calculate a mock performance progression based on their input experience
  // Generate 6 months of data
  const generatePerformanceData = () => {
    const data = [];
    let currentSpeed = 60 + (exp * 2);
    let currentStam = 50 + (exp * 3);
    
    for (let i = 1; i <= 6; i++) {
      data.push({
        month: `Month ${i}`,
        speed: currentSpeed,
        stamina: currentStam
      });
      // Slight progression month over month
      currentSpeed += Math.floor(Math.random() * 5);
      currentStam += Math.floor(Math.random() * 6);
    }
    return data;
  };

  const performanceData = generatePerformanceData();
  const latest = performanceData[performanceData.length - 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-6xl mx-auto space-y-8 pb-10">
      
      <div>
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Performance Metrics</h1>
        <p className="text-text-muted">Dynamic tracking synthesized from your {exp} years of athletic experience.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Max Speed", val: latest.speed, icon: Zap, color: "text-primary" },
          { label: "Stamina Output", val: latest.stamina, icon: Activity, color: "text-secondary" },
          { label: "Durability Index", val: 85 + exp, icon: ShieldPlus, color: "text-white" }
        ].map((stat, i) => (
          <motion.div variants={itemVariants} key={i} className="glass-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px] group-hover:bg-primary/10 transition-colors" />
            <stat.icon className={`w-8 h-8 ${stat.color} mb-4 opacity-70`} />
            <div className="text-sm text-text-muted mb-2">{stat.label}</div>
            <div className="text-4xl font-heading font-bold text-white mt-auto">
               {stat.val}<span className="text-lg text-text-muted ml-1">pts</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="glass-card p-8 min-h-[400px] flex flex-col">
        <h3 className="text-white font-medium mb-6">6-Month Trajectory Projection</h3>
        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <XAxis dataKey="month" stroke="#ffffff40" fontSize={12} tickMargin={10} />
              <YAxis stroke="#ffffff40" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} 
              />
              <Line type="monotone" dataKey="speed" stroke="#39FF14" strokeWidth={3} dot={{ r: 4, fill: '#39FF14' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="stamina" stroke="#0FF0FC" strokeWidth={3} dot={{ r: 4, fill: '#0FF0FC' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </motion.div>
  );
}
