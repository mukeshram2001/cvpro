// src/components/BuildingResumeView.tsx
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, Zap, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/theme/motion';
import { steps } from '@/components/building/steps';
import { useProgress } from '@/components/building/useProgress';
import { Particles, type Particle } from '@/components/building/Particles';
import { ProgressBar } from '@/components/building/ProgressBar';
import { StepCards } from '@/components/building/StepCards';
import { HeroBadge } from '@/components/building/HeroBadge';
import { CompletionSparkles } from '@/components/building/CompletionSparkles';
import { CurrentStepText } from '@/components/building/CurrentStepText';
import { ParallaxDecor } from '@/components/building/ParallaxDecor';
import { CreatingHero } from '@/components/building/CreatingHero';
import { TypewriterTitle } from '@/components/building/TypewriterTitle';
import { HorizontalTimeline } from '@/components/building/HorizontalTimeline';
import { PremiumCard } from '@/components/building/PremiumCard';
import { useGsapMount } from '@/components/building/useGsapMount';

interface BuildingResumeViewProps { onBack?: () => void }

const BuildingResumeView: React.FC<BuildingResumeViewProps> = ({ onBack }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const { currentStepIndex, progress, isComplete, etaSeconds } = useProgress(steps);
  useGsapMount(containerRef as any, [currentStepIndex]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: 10 + Math.random() * 8,
      hue: [210, 270, 330, 40, 150][Math.floor(Math.random() * 5)],
    }));
    setParticles(newParticles);
  }, []);

  const currentStep = steps[currentStepIndex] || steps[steps.length - 1];
  const CurrentIcon = isComplete ? CheckCircle : (currentStep?.icon || Rocket);
  const currentColor = isComplete ? "from-emerald-400 to-teal-400" : (currentStep?.color || "from-blue-400 to-cyan-400");
  const currentGlowColor = isComplete ? "rgba(52, 211, 153, 0.7)" : (currentStep?.glowColor || "rgba(96, 165, 250, 0.7)");

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setPointer({ x, y });
      }}
      className="relative min-h-screen w-full overflow-hidden bg-white flex flex-col items-center justify-center px-3 sm:px-5 py-8"
    >
      <Particles particles={particles} />
      <ParallaxDecor pointer={pointer} glowColor={currentGlowColor} />


      <motion.div className="relative z-10 w-full">
        <PremiumCard glowColor={currentGlowColor} tiltX={pointer.x} tiltY={pointer.y} ref={containerRef as any}>
          {/* Header */}
          <div className="text-center mb-6 md:mb-8" data-gsap="hero">
          <div className="flex items-center justify-center mb-6 md:mb-7 gap-4">
              <HeroBadge isComplete={isComplete} currentColor={currentColor} glowColor={currentGlowColor} Icon={CurrentIcon} />
          </div>

            {isComplete ? (
              <CreatingHero title="Resume Ready!" subtitle="Your optimized resume is complete." />
            ) : (
              <div className="mb-2">
                <TypewriterTitle
                  text="Creating Your Perfect Resume"
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
                />
                <p className="mt-3 text-base md:text-lg text-gray-600 font-medium">AI is crafting your ATS-optimized resume...</p>
              </div>
            )}

            {!isComplete && (
              <motion.div className="flex items-center justify-center gap-3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <span className="inline-flex items-center rounded-full border border-gray-200 bg-white text-gray-700 text-xs font-semibold px-3 py-1">
                  ETA: ~{etaSeconds}s
              </span>
              </motion.div>
            )}
        </div>

          <div data-gsap="progress">
            <ProgressBar progress={progress} currentColor={currentColor} glowColor={currentGlowColor} />
          </div>

          <CurrentStepText text={currentStep?.text || "completed"} isComplete={isComplete} />

          <div data-gsap="timeline">
            <HorizontalTimeline steps={steps} currentStepIndex={currentStepIndex} />
                </div>

          {/* Footer */}
          <motion.div className="text-center pt-4 md:pt-5 border-t border-gray-200" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
          <p className="text-gray-600 font-medium flex items-center justify-center text-sm">
            <span className="mr-2">
                <motion.span animate={{ rotate: [0, 30, 0] }} transition={{ duration: 1.7, repeat: Infinity }} style={{ display: 'inline-block' }}>
                <Zap className="h-4 w-4 text-amber-500" />
              </motion.span>
            </span>
            Powered by advanced AI • Typically takes 20-30 seconds
          </p>
        </motion.div>

          <CompletionSparkles isComplete={isComplete} />
        </PremiumCard>
      </motion.div>
    </div>
  );
};

export default BuildingResumeView;