import React from 'react';
import { motion } from 'framer-motion';

export const WhySection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 mb-6">
            Pourquoi choisir <span className="text-turquoise">Dimouzika</span> ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une approche moderne de l'enseignement musical
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: "🆓",
              title: "100% Gratuit",
              description: "Tous nos cours sont entièrement gratuits"
            },
            {
              icon: "👨‍🏫",
              title: "Professeurs Experts",
              description: "15 professionnels diplômés à votre service"
            },
            {
              icon: "🏠",
              title: "Flexible",
              description: "Présentiel, visio ou vidéos selon vos préférences"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="text-center p-8 rounded-2xl hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};