"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Flower2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function InteractiveHeart() {
  const [isClicked, setIsClicked] = useState(false);

  // Generate explosion particles
  const particles = Array.from({ length: 24 });

  return (
    <section className="relative min-h-[60vh] py-20 flex items-center justify-center overflow-hidden">
      <div className="relative z-10 flex flex-col items-center justify-center">
        
        <AnimatePresence>
          {!isClicked ? (
            <motion.div
              key="heart-btn"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.5 } }}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => setIsClicked(true)}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="absolute inset-0 bg-purple-500 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity" />
                <Heart 
                  size={100} 
                  className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)] fill-purple-400/20 group-hover:fill-purple-400/40 transition-colors" 
                  strokeWidth={1.5}
                />
              </motion.div>
              <p className="mt-6 text-purple-300/60 tracking-widest text-sm uppercase font-sans font-medium">
                Click Me
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="text-center px-4 max-w-2xl"
            >
              <p className="text-3xl md:text-5xl font-serif text-purple-100 leading-tight text-glow-strong">
                &quot;10 years, a million memories, and one simple truth: <br className="hidden md:block" />
                <span className="italic text-purple-300">You are, and always will be, the best thing that ever happened to me.</span>&quot;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explosion Effects */}
        {isClicked && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {particles.map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 1, 
                  scale: 0,
                  x: 0,
                  y: 0,
                  rotate: 0 
                }}
                animate={{ 
                  opacity: [1, 1, 0],
                  scale: [0, Math.random() * 1 + 0.5],
                  x: (Math.random() - 0.5) * 800,
                  y: (Math.random() - 0.5) * 800,
                  rotate: Math.random() * 360
                }}
                transition={{ 
                  duration: Math.random() * 2 + 2,
                  ease: "easeOut"
                }}
                className="absolute text-purple-400"
              >
                {i % 2 === 0 ? (
                  <Flower2 size={32} strokeWidth={1.5} className="fill-purple-500/20" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-purple-300 blur-[1px]" />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
