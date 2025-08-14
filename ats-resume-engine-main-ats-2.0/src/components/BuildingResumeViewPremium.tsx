import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, FileSearch, BrainCircuit, PenSquare, Target, Sparkles, Zap } from "lucide-react";
import PremiumBackground from "@/components/building/PremiumBackground";


type Step = {
  text: string;
  duration: number; // ms
  icon: React.ElementType;
};

const BUILD_STEPS: Step[] = [
  { text: "Analyzing job requirements and keywords", duration: 2200, icon: FileSearch },
  { text: "Identifying optimization opportunities", duration: 2600, icon: BrainCircuit },
  { text: "Crafting ATS-friendly achievements", duration: 3200, icon: PenSquare },
  { text: "Aligning content to role objectives", duration: 2400, icon: Target },
  { text: "Polishing tone, clarity and impact", duration: 1800, icon: Sparkles },
];

export interface BuildingResumeViewProps {
  onBack?: () => void;
}

const BuildingResumeViewPremium: React.FC<BuildingResumeViewProps> = ({ onBack }) => {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const totalMs = useMemo(() => BUILD_STEPS.reduce((s, st) => s + st.duration, 0), []);
  const cumulative = useMemo(() => BUILD_STEPS.map((_, i) => BUILD_STEPS.slice(0, i + 1).reduce((s, st) => s + st.duration, 0)), []);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = (t: number) => {
      if (startRef.current == null) startRef.current = t;
      const elapsed = Math.min(totalMs, Math.max(0, t - startRef.current));
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setProgress(pct);

      // derive step index from elapsed time
      const idx = cumulative.findIndex((ms) => elapsed < ms);
      setStepIndex(idx === -1 ? BUILD_STEPS.length - 1 : idx);

      if (elapsed >= totalMs) {
        setComplete(true);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [totalMs, cumulative]);

  const etaSeconds = useMemo(() => Math.max(0, Math.round(((100 - progress) / 100) * (totalMs / 1000))), [progress, totalMs]);
  const current = BUILD_STEPS[Math.min(stepIndex, BUILD_STEPS.length - 1)];
  const CurrentIcon = complete ? CheckCircle : current.icon;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Advanced Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30" />
      
      {/* Animated Mesh Gradient */}
      <motion.div 
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
                       radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                       radial-gradient(circle at 40% 80%, rgba(120, 200, 255, 0.3) 0%, transparent 50%)`
        }}
        animate={{
          background: [
            `radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, rgba(120, 200, 255, 0.3) 0%, transparent 50%)`,
            `radial-gradient(circle at 80% 30%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 20% 70%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 60% 20%, rgba(120, 200, 255, 0.3) 0%, transparent 50%)`,
            `radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
             radial-gradient(circle at 40% 80%, rgba(120, 200, 255, 0.3) 0%, transparent 50%)`
          ]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating Geometric Shapes - Mobile Responsive */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 rounded-full bg-gradient-to-r from-blue-200/20 to-purple-200/20 blur-xl"
        animate={{ 
          y: [0, -30, 0], 
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-24 h-24 sm:w-36 sm:h-36 lg:w-48 lg:h-48 rounded-full bg-gradient-to-r from-pink-200/20 to-blue-200/20 blur-2xl"
        animate={{ 
          y: [0, 25, 0], 
          x: [0, -15, 0],
          scale: [1, 0.9, 1],
          rotate: [360, 180, 0] 
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-300/60 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Animated Grid Lines */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-300/40 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-300/40 to-transparent"
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-3 sm:px-6 py-8">
        <div className="w-full max-w-4xl">
          <motion.div 
            className="relative rounded-3xl border border-white/60 bg-white/80 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-6 sm:p-10 overflow-hidden"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Card Inner Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50" />
            
            {/* Animated Border Gradient */}
            <motion.div 
              className="absolute inset-0 rounded-3xl p-[2px] bg-gradient-to-r from-blue-200/40 via-purple-200/40 to-pink-200/40 opacity-60"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-3xl bg-white/80 backdrop-blur-2xl" />
            </motion.div>
            
            <div className="relative z-10">
            {/* Header */}
            <div className="flex flex-col items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
              <motion.span 
                className="inline-flex items-center gap-2 rounded-full border border-gray-200/60 bg-white/90 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm text-gray-700 shadow-sm"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <motion.span 
                  className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                /> 
                Building resume
              </motion.span>

              <div className="text-center">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
                  className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight"
                >
                  <motion.span 
                    className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent bg-[length:200%_auto]"
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  >
                    {complete ? "✨ Resume Ready!" : "🚀 Building Your Resume…"}
                  </motion.span>
                </motion.h1>
                <motion.p
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeInOut", delay: 0.05 }}
                  className="mt-2 text-sm sm:text-base text-gray-600"
                >
                  {complete ? "Your optimized resume is complete." : "AI is crafting your ATS-optimized resume…"}
                </motion.p>
              </div>
            </div>

            {/* Enhanced Progress Section */}
            <div className="mb-6 sm:mb-8 lg:mb-12 grid grid-cols-1 lg:grid-cols-[300px_1fr] items-center gap-6 sm:gap-8 lg:gap-10">
              <div className="relative flex items-center justify-center">
                {/* Multi-layer Pulsing Aura - Responsive */}
                <motion.div
                  className="absolute w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] lg:w-[280px] lg:h-[280px] rounded-full bg-gradient-to-br from-blue-300/25 to-purple-300/25 blur-3xl"
                  animate={{ 
                    opacity: [0.3, 0.7, 0.3], 
                    scale: [0.95, 1.1, 0.95] 
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] lg:w-[240px] lg:h-[240px] rounded-full bg-gradient-to-br from-pink-300/20 to-blue-300/20 blur-2xl"
                  animate={{ 
                    opacity: [0.4, 0.8, 0.4], 
                    scale: [1.05, 0.9, 1.05] 
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />

                {/* Advanced SVG Progress Ring - Responsive */}
                <svg 
                  width="180" 
                  height="180" 
                  viewBox="0 0 240 240" 
                  className="block relative drop-shadow-lg w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] lg:w-[240px] lg:h-[240px]"
                >
                  {/* Outer Decorative Ring */}
                  <motion.circle 
                    cx="120" cy="120" r="110" 
                    fill="none" 
                    stroke="url(#outerGrad)" 
                    strokeWidth="1" 
                    strokeDasharray="3 6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "120px 120px" }}
                  />
                  
                  {/* Base track with gradient */}
                  <circle cx="120" cy="120" r="80" fill="none" stroke="url(#baseGrad)" strokeWidth="12" opacity="0.3" />
                  
                  {/* Progress Circle with Enhanced Gradient */}
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="80"
                    fill="none"
                    stroke={complete ? "url(#successGrad)" : "url(#progressGrad)"}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 80}
                    strokeDashoffset={2 * Math.PI * 80 * (1 - progress / 100)}
                    transform="rotate(-90 120 120)"
                    initial={false}
                    animate={{ 
                      strokeDashoffset: 2 * Math.PI * 80 * (1 - progress / 100),
                      filter: complete ? "drop-shadow(0 0 20px rgba(34, 197, 94, 0.6))" : "drop-shadow(0 0 15px rgba(59, 130, 246, 0.4))"
                    }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />

                  {/* Multiple Orbiting Elements */}
                  {!complete && (
                    <>
                      <motion.g
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        style={{ transformOrigin: "120px 120px" }}
                      >
                        <circle cx="120" cy="40" r="3" fill="url(#orbGrad1)" />
                      </motion.g>
                      <motion.g
                        animate={{ rotate: -360 }}
                        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                        style={{ transformOrigin: "120px 120px" }}
                      >
                        <circle cx="200" cy="120" r="2" fill="url(#orbGrad2)" />
                      </motion.g>
                    </>
                  )}

                  <defs>
                    <linearGradient id="baseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                    <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                    <linearGradient id="successGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                    <linearGradient id="outerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ddd6fe" />
                      <stop offset="100%" stopColor="#fce7f3" />
                    </linearGradient>
                    <radialGradient id="orbGrad1">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </radialGradient>
                    <radialGradient id="orbGrad2">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#be185d" />
                    </radialGradient>
                  </defs>
                </svg>

                {/* Enhanced Center Display - Responsive */}
                <div className="absolute text-center">
                  <motion.div 
                    className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent"
                    key={Math.round(progress)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {Math.round(progress)}%
                  </motion.div>
                  {!complete && (
                    <motion.div 
                      className="text-xs sm:text-sm text-gray-500 mt-1"
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      ETA ~{etaSeconds}s
                    </motion.div>
                  )}
                  {complete && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                      className="mt-1 sm:mt-2 flex items-center justify-center gap-1 sm:gap-2 text-emerald-600 text-xs sm:text-sm font-semibold"
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                      >
                        <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                      </motion.div>
                      Complete!
                    </motion.div>
                  )}
                </div>
              </div>
              <div className="space-y-4 sm:space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={stepIndex} 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }} 
                    animate={{ opacity: 1, y: 0, scale: 1 }} 
                    exit={{ opacity: 0, y: -10, scale: 0.95 }} 
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <motion.div 
                      className="relative p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-50/50 via-white/80 to-purple-50/50 border border-blue-200/30 backdrop-blur-sm shadow-lg"
                      animate={{ 
                        boxShadow: [
                          "0 4px 20px rgba(59, 130, 246, 0.1)",
                          "0 8px 30px rgba(139, 92, 246, 0.15)",
                          "0 4px 20px rgba(59, 130, 246, 0.1)"
                        ] 
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Floating background accent */}
                      <motion.div
                        className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-100/30 to-purple-100/30"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      />
                      
                      <div className="relative flex items-center gap-3 sm:gap-4">
                        <motion.div 
                          className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg"
                          animate={{ 
                            rotate: complete ? [0, 360] : [0, 5, -5, 0],
                            scale: complete ? [1, 1.1, 1] : [1, 1.05, 1]
                          }}
                          transition={{ 
                            duration: complete ? 1 : 2, 
                            repeat: complete ? 1 : Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <CurrentIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <motion.h3 
                            className="font-semibold text-gray-900 text-sm sm:text-lg leading-tight"
                            animate={{ opacity: [0.8, 1, 0.8] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {complete ? "🎉 All Done!" : current.text}
                          </motion.h3>
                          <motion.p 
                            className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                          >
                            {complete ? "Your resume is optimized and ready!" : "AI is working its magic..."}
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Enhanced Feature Grid - Mobile Optimized */}
                <motion.div 
                  className="grid grid-cols-2 gap-2 sm:gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {[
                    { icon: "🎯", label: "ATS-optimized", color: "from-blue-500 to-blue-600" },
                    { icon: "🔑", label: "Role-aligned", color: "from-purple-500 to-purple-600" },
                    { icon: "📊", label: "Impact metrics", color: "from-pink-500 to-pink-600" },
                    { icon: "✨", label: "Clear phrasing", color: "from-indigo-500 to-indigo-600" }
                  ].map((feature, i) => (
                    <motion.div
                      key={feature.label}
                      className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg sm:rounded-xl bg-white/60 backdrop-blur-sm border border-gray-200/50 shadow-sm"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                    >
                      <motion.div 
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-xs sm:text-sm shadow-md`}
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <span className="text-xs sm:text-sm font-medium text-gray-700 leading-tight">{feature.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
            {/* Only active step shown above for a minimal premium feel */}

            {/* Footer - Mobile Optimized */}
            <div className="mt-4 sm:mt-6 lg:mt-8 border-t border-gray-200 pt-3 sm:pt-4 lg:pt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-600 flex items-center justify-center gap-1 sm:gap-2 px-2">
                <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-amber-500 flex-shrink-0" /> 
                <span className="leading-tight">Powered by advanced AI • Typically takes 20–30 seconds</span>
              </p>
            </div>

            {/* Enhanced Completion Effects */}
            <AnimatePresence>
              {complete && (
                <>
                  {/* Confetti Burst */}
                  <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {Array.from({ length: 30 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: `hsl(${Math.random() * 60 + 200}, 70%, 60%)`, // Blue to purple spectrum
                        }}
                        initial={{ 
                          x: '50%', 
                          y: '50%', 
                          scale: 0, 
                          opacity: 0,
                          rotate: 0
                        }}
                        animate={{
                          x: `${50 + (Math.random() * 200 - 100)}%`,
                          y: `${50 + (Math.random() * 200 - 100)}%`,
                          scale: [0, 1.5, 0],
                          opacity: [0, 1, 0],
                          rotate: [0, Math.random() * 720]
                        }}
                        transition={{ 
                          duration: 2 + Math.random() * 1, 
                          ease: 'easeOut', 
                          delay: Math.random() * 0.3 
                        }}
                      />
                    ))}
                  </motion.div>
                  
                  {/* Success Ripple Effect */}
                  <motion.div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute rounded-full border-2 border-emerald-400/30"
                        initial={{ scale: 0, opacity: 0.8 }}
                        animate={{ 
                          scale: [0, 4, 6], 
                          opacity: [0.8, 0.4, 0] 
                        }}
                        transition={{ 
                          duration: 2, 
                          delay: i * 0.2,
                          ease: "easeOut" 
                        }}
                        style={{ width: '50px', height: '50px' }}
                      />
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BuildingResumeViewPremium;




