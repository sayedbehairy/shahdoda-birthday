"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function WhyYouAreSpecial() {
  const reasons = [
    "Your smile feels like home.",
    "You make life softer.",
    "You stayed when things were hard.",
    "You are my peace.",
    "You are the best thing that ever happened to me."
  ];

  return (
    <section className="relative py-24 sm:py-32 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-purple-900/10 to-transparent pointer-events-none" />
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-3xl md:text-5xl font-serif text-purple-200 mb-16 text-glow text-center px-4"
      >
        Why You Are Everything To Me
      </motion.h2>

      <div className="flex flex-col space-y-6 w-full max-w-2xl px-4 relative z-10">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, filter: "blur(5px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, delay: i * 0.2, type: "spring", stiffness: 50 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            className={cn(
              "p-6 md:p-8 rounded-2xl glass-strong border border-purple-500/20",
              "hover:border-purple-400/40 hover:bg-white/5 transition-all",
              i % 2 === 0 ? "self-start md:mr-12" : "self-end md:ml-12"
            )}
          >
            <p className="text-xl md:text-2xl font-serif text-purple-100 tracking-wide">
              {reason}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
