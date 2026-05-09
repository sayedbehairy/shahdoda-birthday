"use client";

import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";

export default function FinalScene() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05010a]">
      {/* Deep starry background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-purple-900)_0%,_transparent_70%)] opacity-30 blur-2xl" />
        
        {/* Soft floating stars/petals */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-purple-400/20"
            initial={{
              x: Math.random() * 100 + "vw",
              y: Math.random() * 100 + "vh",
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: "-20vh",
              x: `+=${Math.random() * 10 - 5}vw`,
              rotate: 360,
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {i % 3 === 0 ? <Flower2 size={24} /> : <div className="w-1.5 h-1.5 bg-purple-200 rounded-full blur-[1px]" />}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        >
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-serif text-white mb-8 text-glow-strong tracking-tight">
            I love you, <br className="md:hidden" />
            <span className="text-purple-400 italic">Shahdoda.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
        >
          <p className="text-xl md:text-3xl font-serif text-purple-200/80 font-light tracking-wide max-w-2xl leading-relaxed">
            Happy Birthday to the girl I want beside me for the rest of my life.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 3 }}
          className="mt-24 w-px h-24 bg-gradient-to-t from-transparent via-purple-500/50 to-transparent"
        />
      </div>
    </section>
  );
}
