import React from 'react';

interface InnovativeFeaturesSectionProps {
  className?: string;
}

export const InnovativeFeaturesSection: React.FC<InnovativeFeaturesSectionProps> = ({ className }) => {
  return (
    <section className={`py-20 ${className}`}>
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl text-gray-900 mb-6">
          Fonctionnalités <span className="text-orange">Innovantes</span>
        </h2>
        <p className="text-xl text-gray-600">
          Une approche moderne de l'apprentissage musical
        </p>
      </div>
    </section>
  );
};