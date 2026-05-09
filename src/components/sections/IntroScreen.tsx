"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface IntroScreenProps {
  onEnter: () => void;
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 3500); // Reveal "Happy Birthday Shahdoda"
    const timer2 = setTimeout(() => setStep(2), 6500); // Reveal button

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05010a] overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-purple-900)_0%,_transparent_60%)] opacity-30 blur-3xl"></div>
      
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <motion.p
          initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          animate={{ opacity: step >= 0 ? 1 : 0, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-purple-200/80 font-serif italic mb-6 tracking-wide"
        >
          For the most beautiful soul...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: step >= 1 ? 1 : 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.5, ease: "easeOut", delay: 0.5 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-semibold tracking-tight text-glow-strong mb-12"
        >
          Happy Birthday <br className="md:hidden" />
          <span className="text-purple-300">Shahdoda</span>
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 20 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          onClick={onEnter}
          disabled={step < 2}
          className={cn(
            "px-8 py-3 rounded-full glass-strong text-purple-100 hover:bg-purple-500/20",
            "transition-all duration-500 ease-out border border-purple-500/30",
            "hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]",
            "tracking-widest uppercase text-sm font-medium",
            step < 2 ? "pointer-events-none" : "cursor-pointer"
          )}
        >
          Enter
        </motion.button>
      </div>
    </div>
  );
}
