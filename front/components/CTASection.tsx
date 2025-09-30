import React from 'react';
import { motion } from 'framer-motion';

interface CTASectionProps {
  onNavigate: (page: any) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-turquoise to-bleu-ciel">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-white mb-6">
            Prêt à commencer votre aventure musicale ?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Inscrivez-vous dès maintenant et commencez à apprendre gratuitement
          </p>
          
          <motion.button
            onClick={() => onNavigate("register")}
            className="bg-white text-turquoise px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            S'inscrire maintenant - C'est gratuit !
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};