"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

interface AudioPlayerProps {
  isPlaying: boolean;
  src: string;
}

export default function AudioPlayer({ isPlaying, src }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying && !hasStarted) {
        audioRef.current.volume = 0; // Start at 0 for fade in
        audioRef.current.play().then(() => {
          setHasStarted(true);
          // Fade in effect
          let vol = 0;
          const fadeInterval = setInterval(() => {
            if (vol < 0.5) { // Max volume 0.5 for background music
              vol += 0.05;
              if (audioRef.current) audioRef.current.volume = Math.min(vol, 0.5);
            } else {
              clearInterval(fadeInterval);
            }
          }, 200);
        }).catch((err) => {
          console.error("Audio playback failed:", err);
        });
      } else if (!isPlaying) {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, hasStarted]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <>
      <audio ref={audioRef} src={src} loop className="hidden" />
      
      <AnimatePresence>
        {hasStarted && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => setIsMuted(!isMuted)}
            className={cn(
              "fixed bottom-6 right-6 z-50 p-3 rounded-full glass-strong",
              "border border-purple-500/30 text-purple-200 shadow-lg",
              "hover:bg-purple-500/20 hover:border-purple-400 hover:text-white transition-all duration-300",
              "flex items-center justify-center gap-2 group"
            )}
            aria-label={isMuted ? "Unmute Music" : "Mute Music"}
          >
            {isMuted ? (
              <VolumeX size={20} className="opacity-80" />
            ) : (
              <div className="relative flex items-center justify-center w-5 h-5">
                <Volume2 size={20} className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-end justify-center gap-[2px] h-3 w-4 group-hover:opacity-0 transition-opacity">
                  <span className="w-[2px] bg-purple-300 rounded-full animate-music-bar-1 h-full" />
                  <span className="w-[2px] bg-purple-300 rounded-full animate-music-bar-2 h-2/3" />
                  <span className="w-[2px] bg-purple-300 rounded-full animate-music-bar-3 h-1/2" />
                  <span className="w-[2px] bg-purple-300 rounded-full animate-music-bar-4 h-3/4" />
                </div>
              </div>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
