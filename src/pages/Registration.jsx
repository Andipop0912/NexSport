import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import { useForm } from 'react-hook-form';

export default function Registration() {
  const navigate = useNavigate();
  const { register, watch, handleSubmit } = useForm();
  
  const height = watch('height');
  const weight = watch('weight');
  let bmi = 0;
  if (height && weight) {
    const heightInMeters = parseFloat(height) / 100;
    bmi = parseFloat(weight) / (heightInMeters * heightInMeters);
  }

  const onSubmit = (data) => {
    // Save to local storage for the dashboard
    localStorage.setItem('nexsport_user_data', JSON.stringify({
      ...data,
      bmi: bmi.toFixed(1)
    }));
    navigate('/demo');
  };

  const inputStyles = "w-full bg-surface-hover border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all duration-300";
  const labelStyles = "block text-sm font-medium text-text-muted mb-1 ml-1";

  return (
    <PageTransition variantKey="fadeSlide" className="flex items-center justify-center p-6 relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-base to-base pointer-events-none" />
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="glass-card w-full max-w-3xl p-8 relative z-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-heading font-bold text-white mb-2">Join NexSport</h1>
          <p className="text-text-muted">Enter your athletic profile to begin.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className={labelStyles}>Full Name</label>
                <input autoFocus required {...register('name')} className={inputStyles} placeholder="John Doe" />
              </div>
              <div>
                <label className={labelStyles}>Email</label>
                <input required type="email" {...register('email')} className={inputStyles} placeholder="athlete@example.com" />
              </div>
              <div>
                <label className={labelStyles}>Mobile Number</label>
                <input required type="tel" {...register('mobile')} className={inputStyles} placeholder="+1 ..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelStyles}>Age</label>
                  <input required type="number" {...register('age')} className={inputStyles} placeholder="25" />
                </div>
                <div>
                  <label className={labelStyles}>Gender</label>
                  <select required {...register('gender')} className={inputStyles}>
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className={labelStyles}>Primary Sport</label>
                <select required {...register('sport')} className={inputStyles}>
                  <option value="">Select Sport...</option>
                  <option value="track">Track & Field</option>
                  <option value="basketball">Basketball</option>
                  <option value="football">Football</option>
                  <option value="swimming">Swimming</option>
                </select>
              </div>
              <div>
                <label className={labelStyles}>Years of Experience</label>
                <input required type="number" {...register('experience')} className={inputStyles} placeholder="e.g. 5" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelStyles}>Height (cm)</label>
                  <input required type="number" {...register('height')} className={inputStyles} placeholder="180" />
                </div>
                <div>
                  <label className={labelStyles}>Weight (kg)</label>
                  <input required type="number" {...register('weight')} className={inputStyles} placeholder="75" />
                </div>
              </div>
              <div className="h-12 flex flex-col justify-end">
                 {bmi > 0 && <p className="text-primary text-sm ml-1 font-medium">Estimated BMI: {bmi.toFixed(1)}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelStyles}>Key Achievements</label>
              <textarea {...register('achievements')} className={`${inputStyles} h-20 resize-none`} placeholder="Medals, records, or personal bests..." />
            </div>
            <div>
              <label className={labelStyles}>Future Goals</label>
              <textarea required {...register('goals')} className={`${inputStyles} h-20 resize-none`} placeholder="What do you want to achieve with NexSport?" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/10 gap-4">
            <button type="button" onClick={() => navigate('/')} className="text-text-muted hover:text-white transition-colors">
              ← Back to Home
            </button>
            <MagneticButton type="submit" className="w-full sm:w-auto bg-primary text-black">
              Register Now
            </MagneticButton>
          </div>
        </form>
      </motion.div>
    </PageTransition>
  );
}
