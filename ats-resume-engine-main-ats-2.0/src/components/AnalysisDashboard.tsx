// src/components/EnhancedMindBlowingAnalysisDashboard.tsx
import React, { useState, useEffect } from 'react';
import { AnalysisResult } from '@/types/analysis'; // Adjust path as needed
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Target, Shield, Star, Zap, Search, User, CheckCircle, AlertTriangle, TrendingUp, Award, Brain, BarChart3 } from 'lucide-react';

// --- Self-contained EnhancedModernCard Component ---
interface EnhancedModernCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'floating' | 'accent';
  accentColor?: string; // e.g., 'from-blue-500 to-cyan-500'
}

const EnhancedModernCard: React.FC<EnhancedModernCardProps> = ({ 
  children, 
  className = '', 
  variant = 'default',
  accentColor = 'from-gray-300 to-gray-400'
}) => {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, size: number, duration: number, delay: number, hue: number}>>([]);

  useEffect(() => {
    if (variant === 'accent') {
      const newParticles = Array.from({ length: 35 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 5 + 1.5,
        duration: 4 + Math.random() * 12,
        delay: Math.random() * 6,
        hue: accentColor.includes('blue') ? 220 : 
             accentColor.includes('purple') ? 270 : 
             accentColor.includes('pink') ? 330 : 
             accentColor.includes('red') ? 0 : 
             accentColor.includes('green') ? 120 : 
             accentColor.includes('cyan') ? 180 : 
             Math.random() * 360
      }));
      setParticles(newParticles);
    }
  }, [variant, accentColor]);

  const baseClasses = "relative bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl border border-white overflow-hidden transition-all duration-500";
  const variantClasses = variant === 'floating' 
    ? "hover:shadow-2xl hover:-translate-y-3 group" 
    : variant === 'accent' 
      ? "" 
      : "";

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileHover={variant === 'floating' ? { y: -8 } : {}}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {/* Enhanced Accent Glow for 'accent' variant */}
      {variant === 'accent' && (
        <>
          <motion.div 
            className="absolute inset-0 rounded-3xl opacity-20 blur-3xl"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.35, 0.2]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut"
            }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${accentColor}`}></div>
          </motion.div>
          
          {/* Enhanced Floating Particles */}
          <div className="absolute inset-4 overflow-hidden rounded-3xl pointer-events-none">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full"
                style={{
                  backgroundColor: `hsla(${particle.hue}, 85%, 70%, ${0.2 + Math.random() * 0.3})`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  boxShadow: `0 0 ${particle.size * 2}px hsla(${particle.hue}, 85%, 70%, 0.5)`
                }}
                initial={{ opacity: 0 }}
                animate={{ 
                  y: [0, -(25 + particle.size * 5), 0],
                  x: [0, (Math.random() - 0.5) * 50, 0],
                  opacity: [0, Math.min(0.6, particle.size / 5), 0],
                  scale: [1, particle.size / 3, 1],
                  rotate: [0, 360]
                }}
                transition={{ 
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: particle.delay
                }}
              />
            ))}
          </div>
        </>
      )}
      
      {/* Enhanced Shine Effect for 'floating' variant */}
      {variant === 'floating' && (
        <>
          <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-15 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-100 to-gray-200"></div>
          </div>
          <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-0 group-hover:opacity-10 transition-opacity duration-500">
            <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.9),transparent)] translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
          </div>
        </>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
// --- End EnhancedModernCard Component ---

// --- Self-contained EnhancedAnimatedCircularScore Component ---
interface EnhancedAnimatedCircularScoreProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

const EnhancedAnimatedCircularScore: React.FC<EnhancedAnimatedCircularScoreProps> = ({ 
  score, 
  size = 190, 
  strokeWidth = 14 
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const [rings, setRings] = useState<Array<{id: number, size: number, duration: number, delay: number, color: string}>>([]);
  const [particles, setParticles] = useState<Array<{id: number, angle: number, distance: number, size: number, duration: number, hue: number}>>([]);

  useEffect(() => {
    // Create concentric rings
    const newRings = Array.from({ length: 4 }, (_, i) => ({
      id: i,
      size: size + i * 40,
      duration: 12 + i * 3,
      delay: i * 0.7,
      color: i % 2 === 0 ? '#3b82f6' : '#8b5cf6' // Alternate blue and purple
    }));
    setRings(newRings);

    // Create orbiting particles
    const newParticles = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      angle: Math.random() * 360,
      distance: radius + 35 + Math.random() * 45,
      size: Math.random() * 7 + 2,
      duration: 2 + Math.random() * 6,
      hue: (i * 15) % 360 // Spread hues
    }));
    setParticles(newParticles);
  }, [size, radius]);

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Hyperspace Rings */}
      {rings.map((ring) => (
        <motion.div
          key={`ring-${ring.id}`}
          className="absolute rounded-full border"
          style={{
            width: `${ring.size}px`,
            height: `${ring.size}px`,
            borderColor: ring.color,
            opacity: 0.2
          }}
          animate={{ 
            rotate: 360,
            scale: [1, 1.03, 1],
            opacity: [0.15, 0.3, 0.15]
          }}
          transition={{ 
            rotate: { duration: ring.duration, repeat: Infinity, ease: "linear" },
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      ))}

      {/* Orbiting Particles */}
      {particles.map((particle) => {
        const radian = (particle.angle * Math.PI) / 180;
        const x = Math.cos(radian) * particle.distance;
        const y = Math.sin(radian) * particle.distance;
        return (
          <motion.div
            key={`particle-${particle.id}`}
            className="absolute rounded-full"
            style={{
              backgroundColor: `hsl(${particle.hue}, 90%, 65%)`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `calc(50% + ${x}px - ${particle.size/2}px)`,
              top: `calc(50% + ${y}px - ${particle.size/2}px)`,
              boxShadow: `0 0 ${particle.size * 1.5}px hsl(${particle.hue}, 90%, 65%)`
            }}
            animate={{ 
              rotate: [particle.angle, particle.angle + 360],
              scale: [1, 1.6, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{ 
              rotate: { duration: particle.duration, repeat: Infinity, ease: "linear" },
              scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        );
      })}

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.7}
          fill="none"
          className="text-gray-200"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#enhancedScoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="enhancedScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
            <stop offset="25%" stopColor="#8b5cf6" /> {/* violet-500 */}
            <stop offset="50%" stopColor="#ec4899" /> {/* pink-500 */}
            <stop offset="75%" stopColor="#06b6d4" /> {/* cyan-500 */}
            <stop offset="100%" stopColor="#10b981" /> {/* emerald-500 */}
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]"
          style={{ textShadow: '0 0 12px rgba(139, 92, 246, 0.4)' }}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 220, damping: 18 }}
          whileHover={{ scale: 1.1 }}
        >
          {score}
        </motion.span>
        <span className="text-base md:text-lg font-bold text-gray-500 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">/100</span>
      </div>
    </div>
  );
};
// --- End EnhancedAnimatedCircularScore Component ---

// --- Enhanced ScoreCard Component ---
interface EnhancedScoreCardProps { 
  icon: React.ElementType; 
  label: string; 
  score: number; 
  max: number; 
  color: string; // Tailwind gradient classes e.g., 'from-blue-500 to-blue-600'
  description: string;
}

const EnhancedScoreCard: React.FC<EnhancedScoreCardProps> = ({ icon: Icon, label, score, max, color, description }) => {
  const percentage = (score / max) * 100;
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      className="group relative bg-white rounded-2xl p-5 md:p-6 shadow-xl border border-gray-100 overflow-hidden"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -7 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Enhanced Hover Glow Effect */}
      <motion.div 
        className="absolute inset-0 rounded-2xl opacity-0"
        style={{ 
          background: `radial-gradient(circle at center, ${color.split(' ')[0].replace('from-', '')}40, transparent 70%)` 
        }}
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.div 
            className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center shadow-lg`}
            animate={isHovered ? { 
              scale: 1.2,
              rotate: [0, 15, -15, 0],
              boxShadow: [
                `0 0 0px 0px ${color.split(' ')[0].replace('from-', '')}80`,
                `0 0 0px 15px ${color.split(' ')[0].replace('from-', '')}00`,
                `0 0 0px 0px ${color.split(' ')[0].replace('from-', '')}80`,
              ]
            } : { scale: 1 }}
            transition={{ 
              scale: { type: "spring", stiffness: 350 },
              rotate: { duration: 0.7 },
              boxShadow: { duration: 1.2 }
            }}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>
          <div className="text-right">
            <motion.div 
              className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-900"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 220 }}
            >
              {score}
            </motion.div>
            <div className="text-xs font-medium text-gray-500">/{max}</div>
          </div>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{label}</h3>
        <p className="text-xs text-gray-600 mb-4">{description}</p>
        <div className="relative pt-1">
          <div className="flex justify-between mb-1">
            <span className="text-xs font-semibold text-gray-700">0</span>
            <motion.span 
              className="text-xs font-bold text-gray-900"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {percentage.toFixed(0)}%
            </motion.span>
            <span className="text-xs font-semibold text-gray-700">{max}</span>
          </div>
          <div className="overflow-hidden h-3.5 text-xs flex rounded-full bg-gray-200 shadow-inner">
            <motion.div 
              className={`shadow-md rounded-full relative ${color}`}
              style={{ width: '0%' }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1.6, ease: "easeOut", delay: 0.4 }}
            >
              {/* Enhanced Animated highlight */}
              <motion.div
                className="absolute inset-0 rounded-full opacity-40"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)',
                }}
                animate={{ x: ['-100%', '250%'] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
// --- End Enhanced ScoreCard Component ---

interface EnhancedMindBlowingAnalysisDashboardProps {
  results: AnalysisResult;
  onBack: () => void;
  onBuildResume?: () => void;
  optimizationLevel: 'STANDARD' | 'MAXIMUM';
  setOptimizationLevel: (level: 'STANDARD' | 'MAXIMUM') => void;
}

const EnhancedMindBlowingAnalysisDashboard: React.FC<EnhancedMindBlowingAnalysisDashboardProps> = ({ results, onBack, onBuildResume, optimizationLevel, setOptimizationLevel }) => {
  
  const handleBuildResume = () => {
    if (onBuildResume) {
      onBuildResume();
    }
  };

  // Determine ATS status badge style
  const atsStatus = results.atsVerdict.willAutoReject 
    ? { text: "AUTO-REJECT", colorClass: "from-red-500 to-pink-500", bgColor: "bg-red-100", textColor: "text-red-800", icon: "❌" } 
    : { text: "APPROVED", colorClass: "from-green-500 to-emerald-500", bgColor: "bg-green-100", textColor: "text-green-800", icon: "✅" };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Enhanced Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full mix-blend-soft-light filter blur-3xl opacity-15"
          style={{ backgroundColor: '#3b82f6' }}
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full mix-blend-soft-light filter blur-3xl opacity-15"
          style={{ backgroundColor: '#8b5cf6' }}
          animate={{
            x: [0, -40, 0],
            y: [0, 20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full mix-blend-soft-light filter blur-3xl opacity-15"
          style={{ backgroundColor: '#ec4899' }}
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10,
          }}
        />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8 z-10">
        
        {/* Header - Enhanced Futuristic Style */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 md:mb-10 gap-4">
          <div className="w-16 sm:w-24"></div> {/* Spacer for alignment */}
          
          <div className="text-center flex-1 px-4">
            <motion.h1
              className="text-2xl md:text-3xl lg:text-4xl font-extrabold"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600">
                Resume Analysis Dashboard
              </span>
            </motion.h1>
            <motion.p
              className="text-sm md:text-base text-gray-600 font-medium mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Comprehensive Performance Breakdown
            </motion.p>
          </div>
          
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-300 transition-all duration-300 shadow-md hover:shadow-lg text-sm font-semibold group relative overflow-hidden"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Button Shine Effect */}
            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="absolute w-0 h-full bg-white rounded-xl transform -skew-x-12 group-hover:w-full transition-all duration-500 ease-out"></span>
            </span>
            <motion.div
              className="relative z-10"
              animate={{ x: [0, -3, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              <ArrowLeft className="h-4 w-4 text-gray-700" />
            </motion.div>
            <span className="text-gray-700 relative z-10">Back</span>
          </motion.button>
        </div>

        {/* Hero Score Section - Enhanced with Animation */}
        <EnhancedModernCard variant="floating" className="mb-10 md:mb-12 text-center">
          {/* Decorative Elements with animation */}
          <motion.div 
            className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-blue-300 rounded-tl-lg"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.div 
            className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-purple-300 rounded-tr-lg"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 0.5 }}
          />
          <motion.div 
            className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-300 rounded-bl-lg"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          />
          <motion.div 
            className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-blue-300 rounded-br-lg"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1.5 }}
          />

          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6 border border-blue-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <Award className="h-4 w-4 text-blue-600" />
            <span className="font-bold text-blue-900 text-sm">Overall Performance Score</span>
          </motion.div>
          
          <div className="flex justify-center mb-5">
            <EnhancedAnimatedCircularScore score={results.matchScore.total} size={170} strokeWidth={14} />
          </div>
          
          <motion.h2 
            className="text-xl md:text-2xl font-extrabold text-gray-900 mb-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Resume-Job Compatibility Analysis
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Your resume has been analyzed against the job requirements using advanced AI algorithms
          </motion.p>
        </EnhancedModernCard>

        {/* Score Breakdown Grid - Enhanced with Animation */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <EnhancedScoreCard 
            icon={Target} 
            label="Technical Skills" 
            score={results.matchScore.hardSkills} 
            max={25} 
            color="bg-gradient-to-br from-blue-500 to-blue-600" 
            description="Technical competencies alignment"
          />
          <EnhancedScoreCard 
            icon={Star} 
            label="Soft Skills" 
            score={results.matchScore.softSkills} 
            max={25} 
            color="bg-gradient-to-br from-purple-500 to-purple-600" 
            description="Interpersonal abilities match"
          />
          <EnhancedScoreCard 
            icon={Zap} 
            label="Role Alignment" 
            score={results.matchScore.roleAlignment} 
            max={25} 
            color="bg-gradient-to-br from-pink-500 to-rose-500" 
            description="Position requirements fit"
          />
          <EnhancedScoreCard 
            icon={Shield} 
            label="ATS Compatibility" 
            score={results.matchScore.atsCompatibility} 
            max={25} 
            color="bg-gradient-to-br from-cyan-500 to-teal-500" 
            description="Automated system readiness"
          />
        </motion.div>

        {/* Detailed Analysis Section - Enhanced Creative Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
          
          {/* Missing Keywords */}
          <EnhancedModernCard variant="accent" accentColor="from-red-500 to-pink-500">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md border border-red-300">
                <Search className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900">Missing Keywords</h3>
                <p className="text-xs md:text-sm text-gray-600">Critical terms to include</p>
              </div>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar pr-2">
              <AnimatePresence>
                {results.missingKeywords.slice(0, 15).map((keyword, i) => (
                  <motion.div 
                    key={i} 
                    className="flex items-center gap-2 p-3 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg border border-red-100 hover:shadow-md transition-all duration-300"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ delay: 0.8 + i * 0.06 }}
                    whileHover={{ x: 12, backgroundColor: 'from-red-100 to-pink-100' }}
                  >
                    <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0 animate-pulse" />
                    <span className="font-medium text-red-700 text-sm">{keyword}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </EnhancedModernCard>

          {/* Recruiter Perspective */}
          <EnhancedModernCard variant="accent" accentColor="from-blue-500 to-cyan-500">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md border border-blue-300">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900">Recruiter View</h3>
                <p className="text-xs md:text-sm text-gray-600">Professional assessment</p>
              </div>
            </div>
            <div className="text-center mb-5">
              <motion.div 
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl border border-blue-200"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 220 }}
                whileHover={{ scale: 1.06 }}
              >
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <div>
                  <motion.div 
                    className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600"
                    initial={{ scale: 0.85 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.1, type: "spring", stiffness: 320 }}
                  >
                    {results.recruiterLens.shortlistProbability}%
                  </motion.div>
                  <div className="text-xs font-semibold text-blue-800">Shortlist Probability</div>
                </div>
              </motion.div>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-100">
              <p className="text-gray-700 leading-relaxed text-sm">{results.recruiterLens.verdict}</p>
            </div>
          </EnhancedModernCard>

          {/* ATS Verdict */}
          <EnhancedModernCard variant="accent" accentColor={atsStatus.colorClass}>
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-12 h-12 bg-gradient-to-br ${atsStatus.colorClass} rounded-xl flex items-center justify-center shadow-md border ${atsStatus.colorClass.replace('from-', 'border-').replace('-500', '-300')}`}>
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900">ATS Decision</h3>
                <p className="text-xs md:text-sm text-gray-600">System evaluation</p>
              </div>
            </div>
            <div className="text-center mb-5">
              <motion.div 
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-lg font-black text-white shadow-lg ${atsStatus.colorClass} border ${atsStatus.colorClass.replace('from-', 'border-').replace('-500', '-300')}`}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.0, type: "spring", stiffness: 220 }}
                whileHover={{ scale: 1.06 }}
              >
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  {atsStatus.icon}
                </motion.span>
                <span>{atsStatus.text}</span>
              </motion.div>
            </div>
            <div className={`p-4 bg-gradient-to-br ${atsStatus.bgColor} rounded-lg border ${atsStatus.bgColor.replace('bg-', 'border-').replace('-100', '-200')}`}>
              <p className={`text-${atsStatus.textColor.replace('text-', '')} leading-relaxed text-sm`}>{results.atsVerdict.reason}</p>
            </div>
          </EnhancedModernCard>
        </div>

        {/* Resume Builder CTA Placeholder - Enhanced */}
        {onBuildResume && (
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <div className="flex justify-center space-x-4 mb-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="optimizationLevel"
                  value="STANDARD"
                  checked={optimizationLevel === 'STANDARD'}
                  onChange={() => setOptimizationLevel('STANDARD')}
                  className="form-radio h-4 w-4 text-blue-600"
                />
                <span className="text-gray-700">Standard Optimization</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="optimizationLevel"
                  value="MAXIMUM"
                  checked={optimizationLevel === 'MAXIMUM'}
                  onChange={() => setOptimizationLevel('MAXIMUM')}
                  className="form-radio h-4 w-4 text-purple-600"
                />
                <span className="text-gray-700">Fully Optimized Resume</span>
              </label>
            </div>
            <button
              onClick={handleBuildResume}
              className="relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-extrabold text-lg rounded-2xl shadow-2xl hover:shadow-blue-500/40 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-blue-500/50 overflow-hidden group"
            >
              {/* Enhanced Button Shine Effect */}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="absolute w-0 h-full bg-white/30 rounded-2xl transform -skew-x-12 group-hover:w-full transition-all duration-1000 ease-out"></span>
              </span>
              {/* Enhanced Pulsing Border Effect */}
              <motion.span 
                className="absolute inset-0 rounded-2xl border-2 border-blue-400"
                animate={{ 
                  boxShadow: [
                    '0 0 0 0 rgba(59, 130, 246, 0.5)',
                    '0 0 0 12px rgba(59, 130, 246, 0)',
                    '0 0 0 0 rgba(59, 130, 246, 0.5)',
                  ],
                }}
                transition={{ duration: 2.8, repeat: Infinity }}
              />
              <span className="relative z-10 flex items-center justify-center">
                <BarChart3 className="mr-3 h-6 w-6" />
                Build Optimized Resume
              </span>
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default EnhancedMindBlowingAnalysisDashboard;
