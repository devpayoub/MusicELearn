// 🎬 Constantes d'animation Dimouzika avec Framer Motion

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, type: "spring", stiffness: 100 }
};

export const bounceIn = {
  initial: { opacity: 0, scale: 0.3 },
  animate: { opacity: 1, scale: 1 },
  transition: { 
    duration: 0.8, 
    type: "spring", 
    stiffness: 260, 
    damping: 20 
  }
};

export const rotateIn = {
  initial: { opacity: 0, rotate: -180 },
  animate: { opacity: 1, rotate: 0 },
  transition: { duration: 0.8, ease: "easeOut" }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const hoverLift = {
  whileHover: { 
    y: -5, 
    transition: { duration: 0.2 } 
  },
  whileTap: { 
    scale: 0.95 
  }
};

export const hoverScale = {
  whileHover: { 
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  whileTap: { 
    scale: 0.95 
  }
};

export const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export const musicNoteFloat = {
  animate: {
    y: [0, -15, 0],
    x: [0, 10, 0],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Couleurs Dimouzika pour les animations
export const dimouzikaColors = {
  turquoise: '#00B7C7',
  orange: '#F7941D',
  terreCuite: '#D97B2B',
  bleuCiel: '#5DADE2'
};

// Variants pour les éléments de navigation
export const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

// Variants pour les cartes
export const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.6, 
      type: "spring", 
      stiffness: 100 
    }
  },
  hover: {
    y: -8,
    scale: 1.02,
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
    transition: { duration: 0.3 }
  }
};

// Variants pour les boutons
export const buttonVariants = {
  idle: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  tap: { 
    scale: 0.95,
    transition: { duration: 0.1 }
  }
};

// Animation pour les statistiques
export const statsVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      type: "spring",
      stiffness: 100
    }
  })
};

// Animation pour les sections
export const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.8,
      staggerChildren: 0.2
    }
  }
};

// Animation pour les éléments musicaux
export const musicAnimations = {
  noteFloat: {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 10, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },
  instrumentSpin: {
    whileHover: {
      rotate: 360,
      transition: { duration: 0.6 }
    }
  },
  volumePulse: {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [1, 0.7, 1],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }
};

// Transitions personnalisées
export const springTransition = {
  type: "spring",
  stiffness: 260,
  damping: 20
};

export const smoothTransition = {
  duration: 0.3,
  ease: "easeInOut"
};

export const bouncyTransition = {
  type: "spring",
  stiffness: 400,
  damping: 10
};

// Keyframes pour animations complexes
export const complexAnimations = {
  musicWave: {
    animate: {
      scaleY: [1, 1.5, 0.5, 1.8, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  },
  glowEffect: {
    animate: {
      boxShadow: [
        "0 0 20px rgba(0, 183, 199, 0.3)",
        "0 0 40px rgba(0, 183, 199, 0.6)",
        "0 0 20px rgba(0, 183, 199, 0.3)"
      ],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }
};

// Utilitaires pour les delays
export const createStaggerDelay = (index: number, baseDelay = 0.1) => ({
  transition: { delay: index * baseDelay }
});

export const createRandomDelay = (min = 0, max = 1) => ({
  transition: { delay: Math.random() * (max - min) + min }
});