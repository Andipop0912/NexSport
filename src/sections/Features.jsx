import { Activity, BrainCircuit, Target, Zap } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';

export default function Features() {
  const coreFeatures = [
    {
      title: "Real-time Performance",
      description: "Track speed, distance, and acceleration metrics with zero latency to analyze your form in real-time.",
      icon: Activity,
    },
    {
      title: "AI Coaching Insights",
      description: "Our neural network analyzes your motion data to provide instant corrective feedback tailored to your biomechanics.",
      icon: BrainCircuit,
    },
    {
      title: "Precision Goal Setting",
      description: "Define micro-targets and macro-objectives. Let our algorithms plot the fastest roadmap to your success.",
      icon: Target,
    },
    {
      title: "Energy Analytics",
      description: "Monitor fatigue levels and optimize your recovery windows to ensure you are peaking on game day.",
      icon: Zap,
    }
  ];

  return (
    <section className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Platform Features</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-bold text-white">Engineered for Excellence</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreFeatures.map((feature, idx) => (
            <FeatureCard
              key={idx}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              delay={idx * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
