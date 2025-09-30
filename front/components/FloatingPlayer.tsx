import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Track {
  title: string;
  artist: string;
  duration: string;
  isPlaying?: boolean;
}

const sampleTracks: Track[] = [
  { title: "Démonstration Piano", artist: "Prof. Ahmed", duration: "3:45" },
  { title: "Exercice Guitare", artist: "Prof. Sarah", duration: "2:30" },
  { title: "Technique Vocale", artist: "Prof. Amina", duration: "4:15" },
];

export const FloatingPlayer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayer = () => setIsVisible(!isVisible);
  const togglePlayPause = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % sampleTracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + sampleTracks.length) % sampleTracks.length);
  };

  return (
    <>
      {/* Bouton flottant pour ouvrir le player */}
      <motion.button
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-turquoise to-bleu-ciel text-white rounded-full shadow-lg z-50 flex items-center justify-center"
        onClick={togglePlayer}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ 
          rotate: isPlaying ? 360 : 0,
        }}
        transition={{ 
          rotate: { duration: 2, repeat: isPlaying ? Infinity : 0, ease: "linear" }
        }}
      >
        🎵
      </motion.button>

      {/* Player complet */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-turquoise to-bleu-ciel p-4 text-white">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">🎧 Exemples de cours</h3>
                <button
                  onClick={togglePlayer}
                  className="text-white hover:text-gray-200 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Track info */}
            <div className="p-4">
              <motion.div
                key={currentTrack}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-lg text-gray-900 mb-1">
                  {sampleTracks[currentTrack].title}
                </h4>
                <p className="text-gray-600 text-sm mb-3">
                  {sampleTracks[currentTrack].artist}
                </p>
              </motion.div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-turquoise to-bleu-ciel h-2 rounded-full"
                    animate={{ width: isPlaying ? "60%" : "30%" }}
                    transition={{ duration: 2, repeat: isPlaying ? Infinity : 0 }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1:23</span>
                  <span>{sampleTracks[currentTrack].duration}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <motion.button
                  onClick={prevTrack}
                  className="text-gray-600 hover:text-turquoise transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ⏮️
                </motion.button>

                <motion.button
                  onClick={togglePlayPause}
                  className="w-12 h-12 bg-gradient-to-r from-turquoise to-bleu-ciel text-white rounded-full flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: isPlaying 
                      ? "0 0 20px rgba(0, 183, 199, 0.4)" 
                      : "0 4px 6px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </motion.button>

                <motion.button
                  onClick={nextTrack}
                  className="text-gray-600 hover:text-turquoise transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ⏭️
                </motion.button>
              </div>

              {/* Note pédagogique */}
              <div className="mt-4 p-3 bg-turquoise/10 rounded-lg">
                <p className="text-xs text-gray-600">
                  💡 Ces extraits audio montrent la qualité de nos cours
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};