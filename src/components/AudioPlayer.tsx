"use client";

import { useEffect, useRef } from "react";

interface AudioPlayerProps {
  isPlaying: boolean;
  src: string;
}

export default function AudioPlayer({ isPlaying, src }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.error("Audio playback failed:", err);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <audio ref={audioRef} src={src} loop className="hidden" />
  );
}
