import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Target, CheckCircle2, Circle } from 'lucide-react';

export default function Goals() {
  const { userData, setUserData } = useOutletContext();
  
  // Extract user text goals or provide demo fallback
  const userMainGoal = userData?.goals || "Win the regional championship and drop my sprint time by 0.5s.";
  const sport = userData?.sport || "track";
  
  // Hardcoded sub-goals based on their sport context
  const getSubGoals = () => {
    switch(sport) {
      case 'basketball': return ["Improve free-throw accuracy to 85%", "Add 2 inches to vertical leap", "Complete 20 tactical reviews"];
      case 'swimming': return ["Master flip-turns", "Reduce 100m split by 2s", "Attend 5 early morning sessions"];
      case 'football': return ["Increase sprint acceleration out of breaks", "Memorize 3 new offensive packages", "Hit 200lb power clean"];
      case 'track':
      default:
        return ["Complete 10 high-intensity interval sessions", "Acheive full hamstring flexibility", "Perfect start-block reaction time"];
    }
  };

  // State to manage checkboxes
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('nexsport_tasks');
    if (savedTasks) return JSON.parse(savedTasks);
    
    return [
      { id: 0, text: userMainGoal, completed: false, isPrimary: true },
      ...getSubGoals().map((text, i) => ({ id: i + 1, text, completed: false, isPrimary: false }))
    ];
  });

  // Calculate Progress
  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const toggleTask = (id) => {
    const newTasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(newTasks);
    localStorage.setItem('nexsport_tasks', JSON.stringify(newTasks));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-4xl mx-auto space-y-8 pb-10">
      
      <div>
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Milestones & Goals</h1>
        <p className="text-text-muted">Track your progress and stay locked in on your targets.</p>
      </div>

      {/* Progress Bar Widget */}
      <motion.div variants={itemVariants} className="glass-card p-6">
        <div className="flex justify-between items-end mb-4">
          <div className="flex items-center gap-3">
             <Target className="w-6 h-6 text-primary" />
             <h2 className="text-xl font-heading font-bold text-white">Objective Progress</h2>
          </div>
          <span className="text-3xl font-mono text-secondary">{progressPercent}%</span>
        </div>
        
        <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary"
          />
        </div>
      </motion.div>

      {/* Checklist */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <motion.div 
            variants={itemVariants}
            key={task.id} 
            onClick={() => toggleTask(task.id)}
            className={`glass-card p-5 flex items-center gap-4 cursor-pointer transition-all ${task.completed ? 'opacity-60 bg-white/5' : 'hover:bg-white/10'}`}
          >
            <div className="flex-shrink-0">
              {task.completed ? (
                <CheckCircle2 className="w-6 h-6 text-primary" />
              ) : (
                <Circle className="w-6 h-6 text-text-muted transition-colors hover:text-white" />
              )}
            </div>
            <div className={`flex-1 ${task.completed ? 'line-through text-text-muted' : 'text-white'}`}>
               <span className={`${task.isPrimary ? 'text-lg font-bold' : ''}`}>{task.text}</span>
               {task.isPrimary && !task.completed && <div className="text-xs text-primary mt-1 uppercase tracking-wider font-bold">Primary Goal</div>}
            </div>
          </motion.div>
        ))}
      </div>

    </motion.div>
  );
}
