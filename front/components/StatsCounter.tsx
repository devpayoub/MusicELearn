import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface StatItem {
  id: string;
  value: number;
  label: string;
  icon: string;
  color: string;
  suffix?: string;
  prefix?: string;
}

interface StatsCounterProps {
  stats: StatItem[];
  triggerAnimation?: boolean;
}

function useCountUp(target: number, duration: number = 2000, triggerAnimation: boolean = true) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggerAnimation) return;

    let startTime: number;
    let animationId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Fonction d'easing pour un effet plus naturel
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(target * easeOutQuart));

      if (progress < 1) {
        animationId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [target, duration, triggerAnimation]);

  return count;
}

function StatCounter({ stat, delay = 0, triggerAnimation = true }: { stat: StatItem; delay?: number; triggerAnimation?: boolean }) {
  const count = useCountUp(stat.value, 2000 + delay * 200, triggerAnimation);

  return (
    <motion.div
      className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: delay * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5, scale: 1.05 }}
    >
      <motion.div
        className={`w-16 h-16 ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-white text-2xl">{stat.icon}</span>
      </motion.div>
      
      <motion.div className="text-3xl text-gray-900 mb-2">
        {stat.prefix}
        <motion.span
          key={count}
          initial={{ opacity: 0.7, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {count.toLocaleString()}
        </motion.span>
        {stat.suffix}
      </motion.div>
      
      <p className="text-gray-600">{stat.label}</p>
      
      {/* Barre de progression décorative */}
      <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${stat.color.replace('bg-', 'bg-').replace('/10', '')}`}
          initial={{ width: 0 }}
          animate={{ width: triggerAnimation ? '100%' : 0 }}
          transition={{ delay: delay * 0.2 + 0.5, duration: 1.5, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

export function StatsCounter({ stats, triggerAnimation = true }: StatsCounterProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCounter
          key={stat.id}
          stat={stat}
          delay={index}
          triggerAnimation={isVisible && triggerAnimation}
        />
      ))}
    </div>
  );
}

// Stats par défaut pour Dimouzika
export const dimouzikaStats: StatItem[] = [
  {
    id: 'students',
    value: 2500,
    label: 'Élèves inscrits',
    icon: '🎓',
    color: 'bg-turquoise',
    suffix: '+'
  },
  {
    id: 'courses',
    value: 1200,
    label: 'Cours donnés',
    icon: '🎼',
    color: 'bg-orange'
  },
  {
    id: 'instruments',
    value: 15,
    label: 'Instruments enseignés',
    icon: '🎹',
    color: 'bg-bleu-ciel'
  },
  {
    id: 'satisfaction',
    value: 98,
    label: 'Taux de satisfaction',
    icon: '⭐',
    color: 'bg-terre-cuite',
    suffix: '%'
  }
];