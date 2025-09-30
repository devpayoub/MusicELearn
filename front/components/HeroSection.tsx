import React from "react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onNavigate: (page: "register" | "courses" | "onlineCourses") => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-turquoise/10 via-white to-orange/10 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute top-0 left-0 w-full h-full bg-repeat opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300B7C7' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenu principal */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-turquoise/10 text-turquoise px-4 py-2 rounded-full text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span>🎵</span>
              Fondé en 2016 • Plus de 500 élèves formés
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Dimouzika{" "}
              <span className="text-turquoise">Club</span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl text-gray-600">
                House of Music
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Votre conservatoire musical en Tunisie.{" "}
              <strong className="text-turquoise">
                Cours 100% gratuits
              </strong>{" "}
              en présentiel, visioconférence et vidéos
              pédagogiques.
            </motion.p>

            {/* Call to action buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.button
                onClick={() => onNavigate("register")}
                className="bg-gradient-to-r from-turquoise to-bleu-ciel text-white px-8 py-4 rounded-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'inscrire gratuitement 🚀
              </motion.button>
              
              <motion.button
                onClick={() => onNavigate("courses")}
                className="border-2 border-turquoise text-turquoise px-8 py-4 rounded-xl hover:bg-turquoise hover:text-white transition-all duration-300 transform hover:scale-105 text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir les cours
              </motion.button>
            </motion.div>

            {/* Statistiques */}
            <motion.div
              className="grid grid-cols-3 gap-6 text-center lg:text-left"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div>
                <div className="text-2xl md:text-3xl text-turquoise mb-2">500+</div>
                <div className="text-sm text-gray-600">Élèves formés</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl text-orange mb-2">15</div>
                <div className="text-sm text-gray-600">Professeurs experts</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl text-bleu-ciel mb-2">8</div>
                <div className="text-sm text-gray-600">Années d'expérience</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image/Illustration */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10">
              <motion.div
                className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500"
                whileHover={{ rotate: 0, scale: 1.02 }}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">🎹</div>
                  <h3 className="text-xl text-gray-900 mb-2">
                    Cours de Piano
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Du débutant au niveau avancé
                  </p>
                  <div className="bg-turquoise/10 text-turquoise px-4 py-2 rounded-lg text-sm">
                    100% Gratuit
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-6 -bottom-6 bg-white rounded-2xl shadow-xl p-6 transform -rotate-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">🎸</div>
                  <h4 className="text-lg text-gray-900 mb-1">Guitare</h4>
                  <div className="bg-orange/10 text-orange px-3 py-1 rounded-lg text-xs">
                    Populaire
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-8 top-8 bg-white rounded-2xl shadow-xl p-4 transform rotate-12"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
              >
                <div className="text-center">
                  <div className="text-3xl mb-1">🎤</div>
                  <h4 className="text-sm text-gray-900">Chant</h4>
                </div>
              </motion.div>
            </div>

            {/* Éléments décoratifs */}
            <motion.div
              className="absolute top-1/4 -right-4 w-20 h-20 bg-turquoise/20 rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <motion.div
              className="absolute bottom-1/4 -left-8 w-16 h-16 bg-orange/20 rounded-full"
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.6, 0.3, 0.6]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-turquoise rounded-full flex justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div 
            className="w-1 h-3 bg-turquoise rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}