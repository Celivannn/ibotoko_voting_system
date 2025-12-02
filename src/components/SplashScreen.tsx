import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Vote, Flag, Award, CheckCircle2 } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const steps = [
    {
      icon: Shield,
      text: "SecureVote Platform",
      description: "Commission on Elections",
      gradient: "bg-gradient-to-r from-cyan-500 to-blue-500"
    },
    {
      icon: Vote,
      text: "Digital Democracy", 
      description: "Secure Online Voting",
      gradient: "bg-gradient-to-r from-emerald-500 to-green-500"
    },
    {
      icon: Flag,
      text: "Republic of the Philippines",
      description: "Official Election System",
      gradient: "bg-gradient-to-r from-red-500 to-yellow-500"
    },
    {
      icon: Award,
      text: "Ready to Vote",
      description: "Loading Complete", 
      gradient: "bg-gradient-to-r from-purple-500 to-pink-500"
    }
  ];

  useEffect(() => {
    console.log('🚀 SplashScreen: Component mounted');
    
    let stepInterval: NodeJS.Timeout;
    let finishTimer: NodeJS.Timeout;

    // Only run if visible
    if (isVisible) {
      // Step transitions every 0.7 seconds
      stepInterval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(stepInterval);
            return prev;
          }
        });
      }, 700);

      // Complete after 3 seconds total
      finishTimer = setTimeout(() => {
        console.log('✅ SplashScreen: Animation complete, starting exit');
        setIsVisible(false);
        
        // Call onComplete after exit animation
        setTimeout(() => {
          console.log('🎯 SplashScreen: Calling onComplete');
          onComplete();
        }, 300);
      }, 3000);
    }

    return () => {
      console.log('🧹 SplashScreen: Cleanup');
      if (stepInterval) clearInterval(stepInterval);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onComplete, steps.length, isVisible]);

  const CurrentStep = steps[currentStep];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl"></div>
          </div>

          <div className="relative z-10 text-center space-y-6">
            {/* Main Icon */}
            <motion.div
              key={currentStep}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center"
            >
              <div className={`w-20 h-20 ${CurrentStep.gradient} rounded-xl flex items-center justify-center shadow-lg border border-white/20`}>
                <CurrentStep.icon className="w-10 h-10 text-white" />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              key={`text-${currentStep}`}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-2"
            >
              <h1 className="text-3xl font-bold text-cyan-50">
                {CurrentStep.text}
              </h1>
              <p className="text-lg text-cyan-200 font-medium">
                {CurrentStep.description}
              </p>
            </motion.div>

            {/* Progress Indicators */}
            <div className="flex justify-center space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? 'bg-cyan-400 scale-125' 
                      : index < currentStep 
                      ? 'bg-cyan-500'
                      : 'bg-cyan-200/30'
                  }`}
                />
              ))}
            </div>

            {/* Loading Bar */}
            <div className="w-48 mx-auto bg-white/10 rounded-full h-1.5 overflow-hidden border border-white/20">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
                className={`h-full ${CurrentStep.gradient} rounded-full`}
              />
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center gap-2 text-cyan-300 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Secure • Encrypted • Official COMELEC System</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;