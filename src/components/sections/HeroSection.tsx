"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flower2 } from "lucide-react"; // Using this as a placeholder for a rose

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Floating petals animation configuration
  const petals = Array.from({ length: 8 });

  return (
    <section
      ref={ref}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-purple-800)_0%,_transparent_50%)] opacity-20 blur-3xl" />
        
        {/* Floating elements representing soft petals/roses */}
        {petals.map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-purple-400/30"
            initial={{
              x: Math.random() * 100 - 50 + "vw",
              y: Math.random() * 100 + "vh",
              rotate: Math.random() * 360,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: "-10vh",
              rotate: "+=180",
              x: `+=${Math.random() * 20 - 10}vw`,
            }}
            transition={{
              duration: Math.random() * 10 + 15,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Flower2 size={64} strokeWidth={1} />
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 text-glow-strong"
        >
          Happy 22nd Birthday <br />
          <span className="text-purple-300 font-serif italic">Shahdoda</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          className="text-lg md:text-2xl text-purple-200/80 font-sans font-light tracking-wide leading-relaxed max-w-2xl mx-auto"
        >
          &quot;Some people enter your life quietly... <br className="hidden md:block" />
          and become your whole world.&quot;
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-purple-500/0 via-purple-400/50 to-purple-500/0"
        />
      </motion.div>
    </section>
  );
}
