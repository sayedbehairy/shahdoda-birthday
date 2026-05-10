"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/sections/IntroScreen";
import HeroSection from "@/components/sections/HeroSection";
import LoveLetterSection from "@/components/sections/LoveLetterSection";
import MemoriesGallery from "@/components/sections/MemoriesGallery";
import WhyYouAreSpecial from "@/components/sections/WhyYouAreSpecial";
import InteractiveHeart from "@/components/sections/InteractiveHeart";
import FinalScene from "@/components/sections/FinalScene";
import Particles from "@/components/Particles";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="relative bg-background text-foreground selection:bg-purple-500/30">
      {/* 
        The AudioPlayer component requires an audio file in the public folder.
        Make sure to add "aty.mp3" (CHAAMA X ELJOEE - ATY) to your /public folder before running.
      */}
      <AudioPlayer isPlaying={entered} src="/aty.mp3" />

      <AnimatePresence>
        {!entered && (
          <motion.div
            key="intro"
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
            className="fixed inset-0 z-50"
          >
            <IntroScreen onEnter={() => setEntered(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="relative z-10"
        >
          <Particles />
          <HeroSection />
          <LoveLetterSection />
          <MemoriesGallery />
          <WhyYouAreSpecial />
          <InteractiveHeart />
          <FinalScene />
        </motion.div>
      )}
    </main>
  );
}
