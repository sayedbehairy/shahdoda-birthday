"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function LoveLetterSection() {
  const paragraphs = [
    "Happy Birthday to my beautiful Shahdoda ❤️",
    "I still can’t believe this is your 9th birthday with me. 9 birthdays, 10 years together… and somehow I still get the same feeling every time your birthday comes. The same excitement, the same happiness, the same feeling that I’m the luckiest person alive because I get to spend another year with you.",
    "And honestly? One of my favorite things in this life is watching you grow up in front of me. Seeing the girl I fell in love with become even more beautiful, stronger, softer, smarter, and more amazing year after year.",
    "We literally grew up together.",
    "Through every phase, every fight, every hard time, every good moment… you were always there beside me. And I know it wasn’t easy. I know you handled things that most people would’ve walked away from, but you stayed. You kept choosing us even in the hardest moments, and I swear I’ll never stop appreciating that.",
    "I notice everything, even the small things you think I don’t. Your patience with me. The way you always try for us. The way you stayed beside me during my worst days. The way you made life feel lighter without even trying.",
    "After all these years, you still feel like my safe place. My peace. My favorite person. And after everything we’ve been through together, I don’t just love you because you’re my girlfriend anymore… you genuinely feel like home to me.",
    "I know life wasn’t always easy for us, and I know you carried a lot with me, but I promise you I’ll spend the rest of my life trying to give you the happiness and love you deserve. I really want to make up for every hard moment and every time things felt heavy on your heart.",
    "Thank you for staying. Thank you for loving me. Thank you for growing up with me.",
    "Happy 22nd birthday, my baby ❤️",
    "And no matter how much time passes… I’ll still choose you every single time.",
  ];

  return (
    <section className="relative min-h-screen py-24 flex items-center justify-center px-4 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className={cn(
          "relative max-w-3xl mx-auto p-8 md:p-14 rounded-3xl",
          "glass-strong border border-purple-500/20",
          "box-glow"
        )}
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative z-10 space-y-6 md:space-y-8">
          {paragraphs.map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: i * 0.2, ease: "easeOut" }}
              className={cn(
                "font-serif text-lg md:text-2xl leading-relaxed text-purple-50",
                i === 0 ? "text-2xl md:text-3xl text-purple-300 font-semibold mb-8" : "",
                i === paragraphs.length - 1 ? "text-xl md:text-3xl text-purple-200 mt-8 font-medium italic" : "font-light opacity-90"
              )}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
