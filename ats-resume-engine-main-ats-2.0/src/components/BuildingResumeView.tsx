// src/components/BuildingResumeView.tsx
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, BrainCircuit, FileSearch, PenSquare, Target, Sparkles, Zap, Rocket, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { text: "Analyzing job requirements and keywords...", duration: 3000, icon: FileSearch, color: "from-blue-400 to-cyan-400", glowColor: "rgba(96, 165, 250, 0.7)" }, // blue-400
  { text: "Identifying optimization opportunities...", duration: 3500, icon: BrainCircuit, color: "from-purple-400 to-fuchsia-400", glowColor: "rgba(167, 139, 250, 0.7)" }, // violet-400
  { text: "Crafting compelling, ATS-friendly content...", duration: 4500, icon: PenSquare, color: "from-rose-400 to-pink-400", glowColor: "rgba(244, 114, 182, 0.7)" }, // pink-400
  { text: "Adding strategic achievements and metrics...", duration: 3500, icon: Target, color: "from-amber-400 to-orange-400", glowColor: "rgba(251, 191, 36, 0.7)" }, // amber-400
  { text: "Finalizing your perfect resume...", duration: 2500, icon: Sparkles, color: "from-emerald-400 to-teal-400", glowColor: "rgba(52, 211, 153, 0.7)" }, // emerald-400
];

// Simple BackButton Component
const BackButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-300 transition-all duration-300 shadow-md hover:shadow-lg text-sm font-semibold"
  >
    <ArrowLeft className="h-4 w-4 text-gray-700" />
    <span className="text-gray-700">Back</span>
  </button>
);

const BuildingResumeView: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, duration: number, hue: number}>>([]);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate dynamic floating particles with varied properties and colors
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 5 + 1, // Size between 1px and 6px
      duration: 8 + Math.random() * 18, // Duration between 8s and 26s
      hue: [210, 270, 330, 40, 150][Math.floor(Math.random() * 5)] // Blue, Purple, Pink, Amber, Green hues
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    let stepTimeout: ReturnType<typeof setTimeout> | null = null;
    let progressInterval: ReturnType<typeof setInterval> | null = null;

    if (currentStepIndex < steps.length) {
      const currentStep = steps[currentStepIndex];

      progressInterval = setInterval(() => {
        setProgress(prev => {
          const targetProgress = ((currentStepIndex + 1) / steps.length) * 100;
          const increment = 100 / (steps.length * (currentStep.duration / 100)); // Adjusted for smoother progress
          const newValue = prev + increment;
          if (newValue >= targetProgress) {
            if (progressInterval) clearInterval(progressInterval);
            return targetProgress;
          }
          return newValue;
        });
      }, 50);

      stepTimeout = setTimeout(() => {
        setCurrentStepIndex(prev => prev + 1);
      }, currentStep.duration);

    } else if (currentStepIndex === steps.length && !isComplete) {
      setProgress(100);
      setTimeout(() => setIsComplete(true), 500);
    }

    return () => {
      if (stepTimeout) clearTimeout(stepTimeout);
      if (progressInterval) clearInterval(progressInterval);
    };
  }, [currentStepIndex, isComplete]);

  const currentStep = steps[currentStepIndex] || steps[steps.length - 1];
  const CurrentIcon = isComplete ? CheckCircle : (currentStep?.icon || Rocket);
  const currentColor = isComplete ? "from-emerald-400 to-teal-400" : (currentStep?.color || "from-blue-400 to-cyan-400");
  const currentGlowColor = isComplete ? "rgba(52, 211, 153, 0.7)" : (currentStep?.glowColor || "rgba(96, 165, 250, 0.7)");

  return (
    <div ref={containerRef} className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Enhanced Animated background particles for light mode */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              backgroundColor: `hsla(${particle.hue}, 80%, 70%, 0.5)`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: `0 0 ${particle.size * 2}px hsla(${particle.hue}, 80%, 70%, 0.4)`
            }}
            initial={{
              opacity: 0,
              y: 0,
              x: 0,
            }}
            animate={{
              y: [0, -(25 + particle.size * 5), 0],
              x: [0, (Math.random() - 0.5) * 50, 0],
              opacity: [0, Math.min(0.7, particle.size / 5), 0],
              scale: [1, particle.size / 3, 1],
              rotate: [0, 360]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* Enhanced Dynamic Central glow effect for light mode - Slightly smaller */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] max-w-none"
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, 5, 0],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(219,234,254,0.8)_0%,rgba(255,255,255,0)_70%)]"
          style={{ filter: `drop-shadow(0 0 50px ${currentGlowColor})` }}
        ></div>
      </motion.div>

      {/* Floating accent shapes - Adjusted sizes and positions */}
      <motion.div
        className="absolute top-10 right-10 w-24 h-24 rounded-full bg-gradient-to-br from-blue-200 to-cyan-200 opacity-20 blur-2xl"
        animate={{ y: [0, -20, 0], x: [0, 15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 opacity-20 blur-2xl"
        animate={{ y: [0, 15, 0], x: [0, -15, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-20 h-20 rounded-full bg-gradient-to-br from-amber-200 to-orange-200 opacity-20 blur-2xl"
        animate={{ y: [0, -10, 0], x: [0, 10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      <motion.div
        className="relative z-10 w-full max-w-5xl bg-white/80 backdrop-blur-lg rounded-3xl p-6 sm:p-7 md:p-8 shadow-2xl border border-white overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-blue-300 rounded-tl-md"></div>
        <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-purple-300 rounded-tr-md"></div>
        <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-300 rounded-bl-md"></div>
        <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-pink-300 rounded-br-md"></div>

        {/* Header - Adjusted margins */}
        <div className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center mb-6 md:mb-7 gap-4">
            <BackButton onClick={() => window.history.back()} />
            <motion.div
              className="relative w-28 h-28 md:w-32 md:h-32"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 250, damping: 20 }}
            >
              {/* Animated Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-blue-200"
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 0.2, 0.7] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              {/* Main Icon Circle with enhanced glow */}
              <motion.div
                className={`absolute inset-2 bg-gradient-to-br ${currentColor} rounded-full flex items-center justify-center shadow-xl`}
                style={{ boxShadow: `0 0 40px ${currentGlowColor}` }}
                animate={{
                  scale: [1, 1.07, 1],
                  rotate: [0, 8, -8, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                {/* Inner highlight */}
                <div className="absolute inset-0 rounded-full bg-white/20"></div>
                <div className="relative w-full h-full flex items-center justify-center">
                  <motion.div
                    animate={isComplete ? { rotate: [0, 360] } : { scale: [1, 1.15, 1] }}
                    transition={{
                      rotate: { duration: 1, repeat: isComplete ? Infinity : 0, ease: "linear" },
                      scale: { duration: 2.2, repeat: isComplete ? 0 : Infinity, repeatType: "reverse" }
                    }}
                  >
                    <CurrentIcon className="h-12 w-12 md:h-14 md:w-14 text-white drop-shadow-lg" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <motion.h2
            className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold mb-3 md:mb-4 tracking-tight text-gray-800"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            {isComplete ? (
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600 animate-gradient-x">
                Resume Ready!
              </span>
            ) : (
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 animate-gradient-x">
                Creating Your Perfect Resume
              </span>
            )}
          </motion.h2>

          <motion.p
            className="text-base md:text-lg text-gray-600 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {isComplete ? "Your optimized resume is complete." : "AI is crafting your ATS-optimized resume..."}
          </motion.p>
        </div>

        {/* Progress Bar - Adjusted margins */}
        <motion.div
          className="mb-6 md:mb-7 px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-base md:text-lg font-bold text-gray-700">Progress</span>
            <motion.span
              className="text-xl md:text-2xl font-black text-gray-800"
              style={{ color: currentGlowColor.split('(')[0] + '(' + currentGlowColor.split('(')[1].replace('0.7', '1') }}
              key={Math.round(progress)}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
            >
              {Math.round(progress)}%
            </motion.span>
          </div>
          <div className="relative h-4 md:h-5 bg-gray-200 rounded-full overflow-hidden shadow-inner">
            <motion.div
              className={`h-full bg-gradient-to-r ${currentColor} rounded-full relative shadow-md`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              {/* Enhanced shimmer effect */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent)] animate-shimmer-fast"></div>

              {/* Animated glow ball */}
              <motion.div
                className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-xl border-2 border-white"
                style={{ boxShadow: `0 0 20px 5px ${currentGlowColor}` }}
                animate={{
                  scale: [1, 1.4, 1],
                  y: [-6, 6, -6] // Bobbing motion
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Current Step Description - Adjusted margins and height */}
        <motion.div
          className="text-center min-h-[50px] md:min-h-[60px] mb-6 md:mb-7 px-4"
          key={currentStepIndex}
          initial={{ opacity: 0, y: 15, z: -20 }}
          animate={{ opacity: 1, y: 0, z: 0 }}
          exit={{ opacity: 0, y: -15, z: -20 }}
          transition={{ duration: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              className="text-base md:text-lg font-semibold text-gray-800"
              key={currentStep?.text || "completed"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {isComplete ? "Your resume is ready!" : currentStep?.text}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Steps List - Enhanced Modern Card Style - Adjusted grid and card sizes */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 mb-6 md:mb-7 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;

            return (
              <motion.div
                key={index}
                className={`relative rounded-2xl p-4 transition-all duration-500 overflow-hidden group ${
                  isCompleted ? 'bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200 shadow-md' :
                  isCurrent ? 'border-2 border-blue-300 shadow-lg' :
                  'bg-gray-50 border border-gray-200'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Hover glow effect */}
                {isCurrent && (
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-300"
                    style={{ background: `radial-gradient(circle at center, ${step.glowColor}, transparent 70%)` }}
                  ></div>
                )}

                <div className="relative z-10 flex flex-col items-center text-center">
                  <motion.div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-md ${
                      isCompleted ? 'bg-gradient-to-br from-emerald-400 to-green-500 text-white' :
                      isCurrent ? `bg-gradient-to-br ${step.color} text-white` :
                      'bg-gray-200 text-gray-500'
                    }`}
                    animate={isCurrent ? {
                      scale: [1, 1.15, 1],
                      rotate: [0, 10, -10, 0],
                      boxShadow: [
                        `0 0 0px 0px ${step.glowColor}`,
                        `0 0 0px 12px ${step.glowColor}00`,
                        `0 0 0px 0px ${step.glowColor}`,
                      ]
                    } : (isCompleted ? { rotate: [0, 360] } : {})}
                    transition={{
                      scale: { duration: 1.8, repeat: isCurrent ? Infinity : 0 },
                      rotate: {
                        duration: isCompleted ? 0.8 : (isCurrent ? 2 : 0),
                        repeat: isCompleted ? 0 : (isCurrent ? Infinity : 0)
                      },
                      boxShadow: { duration: 2, repeat: isCurrent ? Infinity : 0 }
                    }}
                    whileHover={{ y: -2, scale: 1.08 }}
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-7 w-7" />
                    ) : (
                      <Icon className="h-7 w-7" />
                    )}
                  </motion.div>

                  <motion.span
                    className={`text-xs font-semibold ${
                      isCompleted ? 'text-emerald-700' :
                      isCurrent ? 'text-blue-700' :
                      'text-gray-600'
                    }`}
                    animate={isCurrent ? {
                      x: [0, 4, 0]
                    } : {}}
                    transition={{
                      duration: 1.7,
                      repeat: isCurrent ? Infinity : 0
                    }}
                  >
                    {step.text}
                  </motion.span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer - Adjusted padding and text size */}
        <motion.div
          className="text-center pt-4 md:pt-5 border-t border-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
        >
          <p className="text-gray-600 font-medium flex items-center justify-center text-sm">
            <span className="mr-2">
              <motion.span
                animate={{ rotate: [0, 30, 0] }}
                transition={{ duration: 1.7, repeat: Infinity }}
                style={{ display: 'inline-block' }}
              >
                <Zap className="h-4 w-4 text-amber-500" />
              </motion.span>
            </span>
            Powered by advanced AI • Typically takes 20-30 seconds
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BuildingResumeView;