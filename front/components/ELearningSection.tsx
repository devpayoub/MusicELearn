import React from 'react';

export const ELearningSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl text-gray-900 mb-6">
          Apprenez à <span className="text-turquoise">distance</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Nos cours en ligne et vidéos pédagogiques
        </p>
      </div>
    </section>
  );
};