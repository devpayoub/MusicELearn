import React from 'react';
import { motion } from 'framer-motion';

export const AnimatedBackground: React.FC = () => {
  const musicNotes = ['🎵', '🎶', '🎼', '🎹', '🎸', '🎤', '🎧', '🎺'];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Particules musicales flottantes */}
      {Array.from({ length: 12 }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl text-turquoise/20"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 50,
            rotate: 0,
          }}
          animate={{
            y: -50,
            rotate: 360,
            x: Math.random() * window.innerWidth,
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        >
          {musicNotes[Math.floor(Math.random() * musicNotes.length)]}
        </motion.div>
      ))}

      {/* Bulles flottantes */}
      {Array.from({ length: 8 }).map((_, index) => (
        <motion.div
          key={`bubble-${index}`}
          className="absolute rounded-full bg-gradient-to-br from-turquoise/10 to-orange/10"
          style={{
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            left: Math.random() * window.innerWidth,
            top: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 50 - 25, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Vagues de fond */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-turquoise/5 to-transparent"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};