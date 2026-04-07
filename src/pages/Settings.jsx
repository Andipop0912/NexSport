import { useState } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import MagneticButton from '../components/MagneticButton';
import { Save } from 'lucide-react';

export default function Settings() {
  const { userData, setUserData } = useOutletContext();
  
  // Default values
  const defaultState = userData || {
    name: "Alex Mercer",
    sport: "track",
    height: "182",
    weight: "76",
    experience: "5"
  };

  const [formData, setFormData] = useState(defaultState);
  const [saveStatus, setSaveStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    // Explicitly update BMI based on new weight/height
    let bmi = "0.0";
    if (formData.height && formData.weight) {
      const hM = parseFloat(formData.height) / 100;
      bmi = (parseFloat(formData.weight) / (hM * hM)).toFixed(1);
    }
    
    const finalizedData = { ...formData, bmi };
    
    // Globally update Dashboard Layout Context instantly
    setUserData(finalizedData);
    
    // Update local storage
    localStorage.setItem('nexsport_user_data', JSON.stringify(finalizedData));
    
    setSaveStatus("Profile Updated Successfully!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const inputStyles = "w-full bg-surface-hover border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 transition-all duration-300";

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl mx-auto space-y-8 pb-10">
      
      <div>
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Settings & Profile</h1>
        <p className="text-text-muted">Manage your athletic profile and system settings.</p>
      </div>

      <motion.div variants={{hidden: {opacity:0, y:20}, show: {opacity:1, y:0}}} className="glass-card p-8">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1 ml-1">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputStyles} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1 ml-1">Primary Sport</label>
              <select name="sport" value={formData.sport} onChange={handleChange} required className={inputStyles}>
                <option value="track">Track & Field</option>
                <option value="basketball">Basketball</option>
                <option value="football">Football</option>
                <option value="swimming">Swimming</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1 ml-1">Height (cm)</label>
              <input type="number" name="height" value={formData.height} onChange={handleChange} required className={inputStyles} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-1 ml-1">Weight (kg)</label>
              <input type="number" name="weight" value={formData.weight} onChange={handleChange} required className={inputStyles} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text-muted mb-1 ml-1">Years of Experience</label>
              <input type="number" name="experience" value={formData.experience} onChange={handleChange} required className={inputStyles} />
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <span className="text-primary font-medium text-sm">{saveStatus}</span>
            <MagneticButton type="submit" className="bg-primary text-black">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </MagneticButton>
          </div>
        </form>
      </motion.div>

    </motion.div>
  );
}
