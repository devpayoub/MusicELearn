import React from 'react';

export const EventsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl text-gray-900 mb-6">
          Nos <span className="text-orange">Événements</span>
        </h2>
        <p className="text-xl text-gray-600">
          Concerts, masterclasses et récitals
        </p>
      </div>
    </section>
  );
};