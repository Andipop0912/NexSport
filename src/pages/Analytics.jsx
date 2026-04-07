import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { BrainCircuit } from 'lucide-react';

export default function Analytics() {
  const { userData } = useOutletContext();
  
  // Use BMI/Weight to construct an analytics curve
  const weight = parseFloat(userData?.weight || "76");
  
  // Mock Health Progression
  const healthData = [
    { date: 'Q1', weight: weight + 2, fatigue: 60 },
    { date: 'Q2', weight: weight + 1, fatigue: 55 },
    { date: 'Q3', weight: weight, fatigue: 40 },
    { date: 'Q4', weight: weight - 1, fatigue: 25 },
    { date: 'Current', weight: weight, fatigue: 20 },
  ];

  const distributionData = [
    { zone: 'Zone 1 (Rest)', hours: 14 },
    { zone: 'Zone 2 (Endurance)', hours: 26 },
    { zone: 'Zone 3 (Tempo)', hours: 10 },
    { zone: 'Zone 4 (Threshold)', hours: 5 },
    { zone: 'Zone 5 (Max)', hours: 2 },
  ];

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
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Deep Analytics</h1>
        <p className="text-text-muted">Physiological and training distribution models.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
        {/* Health Curve */}
        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col min-h-full">
          <div className="mb-4">
            <h3 className="text-white font-medium">Physiological Adaptation Curve</h3>
            <p className="text-sm text-text-muted">Weight vs Central Nervous Fatigue</p>
          </div>
          <div className="flex-1 w-full min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthData}>
                <defs>
                  <linearGradient id="colorFatigue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0FF0FC" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0FF0FC" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#ffffff40" fontSize={12} tickMargin={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="fatigue" stroke="#0FF0FC" fillOpacity={1} fill="url(#colorFatigue)" />
                <Area type="monotone" dataKey="weight" stroke="#ffffff" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Heart Rate Zones */}
        <motion.div variants={itemVariants} className="glass-card p-6 flex flex-col min-h-full">
          <div className="mb-4">
            <h3 className="text-white font-medium">Monthly Workload Distribution</h3>
            <p className="text-sm text-text-muted">Time spent in heart-rate training zones</p>
          </div>
          <div className="flex-1 w-full min-h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData} layout="vertical" margin={{ left: 40 }}>
                <XAxis type="number" stroke="#ffffff40" fontSize={12} />
                <YAxis dataKey="zone" type="category" stroke="#ffffff40" fontSize={12} width={120} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Bar dataKey="hours" fill="#39FF14" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}
