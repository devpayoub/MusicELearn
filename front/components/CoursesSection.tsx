import React from 'react';
import { motion } from 'framer-motion';

interface CoursesSectionProps {
  onNavigate: (page: any) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onNavigate }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 mb-6">
            Nos <span className="text-turquoise">Cours</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre large gamme d'instruments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { name: "Piano", icon: "🎹", color: "turquoise" },
            { name: "Guitare", icon: "🎸", color: "orange" },
            { name: "Violon", icon: "🎻", color: "bleu-ciel" },
            { name: "Chant", icon: "🎤", color: "terre-cuite" }
          ].map((course, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">{course.icon}</div>
              <h3 className="text-xl text-gray-900 mb-2">{course.name}</h3>
              <p className="text-gray-600 text-sm mb-4">Tous niveaux</p>
              <button 
                onClick={() => onNavigate("courses")}
                className={`bg-${course.color} text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all duration-300`}
              >
                Découvrir
              </button>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.button
            onClick={() => onNavigate("courses")}
            className="bg-turquoise text-white px-8 py-3 rounded-xl hover:bg-turquoise/90 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les cours
          </motion.button>
        </div>
      </div>
    </section>
  );
};