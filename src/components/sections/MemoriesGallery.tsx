"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Make sure the user adds these images to the /public folder
const memories = [
  { id: 1, src: "/photo1.jpg", caption: "Cinema dates & big smiles 🍿💜", rotate: -4 },
  { id: 2, src: "/photo2.jpg", caption: "Endless laughter 💜", rotate: 3 },
  { id: 3, src: "/photo3.png", caption: "My safe place 🏠💜", rotate: -2 },
  { id: 4, src: "/photo4.jpg", caption: "Lost in your eyes ✨", rotate: 5 },
  { id: 5, src: "/photo5.jpg", caption: "Forever feels too short 💍", rotate: -3 },
];

export default function MemoriesGallery() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-purple-200 mb-4 text-glow">
            Our Beautiful Moments
          </h2>
          <p className="text-purple-300/80 font-light text-lg">Every second with you is a memory I treasure.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 relative z-10">
          {memories.map((mem, i) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, scale: 0.8, y: 50, rotate: mem.rotate * 2 }}
              whileInView={{ opacity: 1, scale: 1, y: 0, rotate: mem.rotate }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, type: "spring", bounce: 0.4 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0, 
                zIndex: 40,
                transition: { duration: 0.3 }
              }}
              className={cn(
                "relative bg-white/90 p-4 pb-12 rounded-sm shadow-xl transition-shadow duration-300",
                "hover:shadow-[0_20px_50px_rgba(168,85,247,0.3)]",
                "border border-white/20 w-64 md:w-72"
              )}
            >
              {/* Photo placeholder / image container */}
              <div className="w-full h-72 md:h-80 bg-purple-900/10 rounded overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center text-purple-900/30 text-sm italic font-medium z-0">
                  Photo {mem.id}
                </div>
                {/* 
                  When real images are added, this img tag will show them.
                  Using a standard img tag here instead of Next/Image to avoid build errors if files don't exist yet,
                  but in production with real images, Next/Image would be better.
                */}
                <img 
                  src={mem.src} 
                  alt={mem.caption}
                  className="w-full h-full object-cover relative z-10 opacity-0 transition-opacity duration-500 hover:opacity-100" 
                  onError={(e) => {
                    // Hide broken image icon if image not found
                    (e.target as HTMLImageElement).style.opacity = '0';
                  }}
                  onLoad={(e) => {
                    (e.target as HTMLImageElement).style.opacity = '1';
                  }}
                />
              </div>
              
              {/* Caption */}
              <div className="absolute bottom-4 left-0 w-full text-center">
                <p className="font-sans text-purple-950 font-medium text-lg writing-hand">
                  {mem.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
