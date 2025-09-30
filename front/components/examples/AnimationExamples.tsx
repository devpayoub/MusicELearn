// 🎬 Exemples d'animations Framer Motion pour Dimouzika

import React from 'react';
import { motion } from 'framer-motion';
import { 
  fadeInUp, 
  slideInLeft, 
  hoverLift, 
  cardVariants,
  staggerContainer,
  musicAnimations,
  complexAnimations
} from '../../utils/animations';

export const AnimationExamples: React.FC = () => {
  return (
    <div className="p-8 space-y-8 bg-gray-50 min-h-screen">
      <motion.h2 
        className="text-4xl text-gray-900 mb-6 text-center"
        {...fadeInUp}
      >
        🎵 Exemples d'animations Dimouzika
      </motion.h2>

      {/* Fade In Up */}
      <motion.div
        className="p-6 bg-white rounded-xl shadow-lg"
        {...fadeInUp}
      >
        <h3 className="text-xl text-turquoise mb-2">Animation Fade In Up</h3>
        <p className="text-gray-600">Parfait pour les titres et contenus principaux</p>
      </motion.div>

      {/* Slide In Left */}
      <motion.div
        className="p-6 bg-turquoise/10 rounded-xl"
        {...slideInLeft}
      >
        <h3 className="text-xl text-turquoise mb-2">Animation Slide In Left</h3>
        <p className="text-gray-600">Idéal pour les éléments venant de la gauche</p>
      </motion.div>

      {/* Hover Lift */}
      <motion.div
        className="p-6 bg-orange/10 rounded-xl cursor-pointer"
        {...hoverLift}
      >
        <h3 className="text-xl text-orange mb-2">Animation Hover Lift</h3>
        <p className="text-gray-600">Survolez pour voir l'effet de soulèvement</p>
      </motion.div>

      {/* Stagger Container */}
      <motion.div
        className="space-y-4"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xl text-gray-900">Animation en séquence (Stagger)</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              className="p-4 bg-bleu-ciel/10 rounded-lg"
              variants={cardVariants}
              whileHover="hover"
            >
              <h4 className="text-lg text-bleu-ciel mb-2">Carte {item}</h4>
              <p className="text-gray-600 text-sm">Animation en séquence</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Animations musicales */}
      <div className="space-y-4">
        <h3 className="text-xl text-gray-900">Animations musicales spéciales</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {/* Note flottante */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-lg text-center"
            {...musicAnimations.noteFloat}
          >
            <div className="text-4xl mb-2">🎵</div>
            <p className="text-sm text-gray-600">Note flottante</p>
          </motion.div>

          {/* Instrument qui tourne */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-lg text-center cursor-pointer"
            {...musicAnimations.instrumentSpin}
          >
            <div className="text-4xl mb-2">🎹</div>
            <p className="text-sm text-gray-600">Survol = rotation</p>
          </motion.div>

          {/* Volume pulsant */}
          <motion.div
            className="p-6 bg-white rounded-xl shadow-lg text-center"
            {...musicAnimations.volumePulse}
          >
            <div className="text-4xl mb-2">🔊</div>
            <p className="text-sm text-gray-600">Volume pulsant</p>
          </motion.div>

          {/* Effet lumineux */}
          <motion.div
            className="p-6 bg-white rounded-xl text-center"
            {...complexAnimations.glowEffect}
          >
            <div className="text-4xl mb-2">⭐</div>
            <p className="text-sm text-gray-600">Effet lumineux</p>
          </motion.div>
        </div>
      </div>

      {/* Barres d'ondes musicales */}
      <div className="space-y-4">
        <h3 className="text-xl text-gray-900">Visualiseur audio animé</h3>
        <div className="flex items-end justify-center gap-2 h-32 bg-white rounded-xl p-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-t from-turquoise to-bleu-ciel rounded-t-full"
              style={{ 
                width: '8px',
                height: '20px',
                minHeight: '20px'
              }}
              animate={{
                scaleY: [1, Math.random() * 3 + 1, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: index * 0.1,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>

      {/* Boutons avec animations */}
      <div className="space-y-4">
        <h3 className="text-xl text-gray-900">Boutons animés</h3>
        <div className="flex flex-wrap gap-4">
          <motion.button
            className="px-6 py-3 bg-turquoise text-white rounded-xl"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 183, 199, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            Bouton principal
          </motion.button>

          <motion.button
            className="px-6 py-3 border-2 border-orange text-orange rounded-xl"
            whileHover={{ 
              backgroundColor: "#F7941D", 
              color: "white",
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            Bouton secondaire
          </motion.button>

          <motion.button
            className="px-6 py-3 bg-gradient-to-r from-bleu-ciel to-turquoise text-white rounded-xl"
            whileHover={{ 
              scale: 1.05,
              backgroundPosition: "right center",
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
            style={{ backgroundSize: "200% 100%" }}
          >
            Bouton gradient
          </motion.button>
        </div>
      </div>

      {/* Guide d'utilisation */}
      <motion.div
        className="mt-12 p-6 bg-white rounded-xl shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <h3 className="text-xl text-gray-900 mb-4">📚 Comment utiliser ces animations</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p>• Importez les animations depuis <code className="bg-gray-100 px-2 py-1 rounded">utils/animations</code></p>
          <p>• Utilisez <code className="bg-gray-100 px-2 py-1 rounded">motion.div</code> au lieu de <code className="bg-gray-100 px-2 py-1 rounded">div</code></p>
          <p>• Appliquez les variants avec <code className="bg-gray-100 px-2 py-1 rounded">{`{...fadeInUp}`}</code></p>
          <p>• Personnalisez les couleurs avec <code className="bg-gray-100 px-2 py-1 rounded">dimouzikaColors</code></p>
        </div>
      </motion.div>
    </div>
  );
};