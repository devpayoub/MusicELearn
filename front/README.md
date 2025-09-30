# 🎵 Dimouzika Club - Frontend

Frontend React pour l'application Dimouzika Club - House of Music.

## 🚀 Démarrage rapide

```bash
# Installation des dépendances
npm install

# Démarrage en mode développement
npm run dev

# Build pour la production
npm run build

# Prévisualisation du build
npm run preview
```

## 🛠️ Stack technique

- **React 18** avec TypeScript
- **Vite** (build tool ultra-rapide)
- **Tailwind CSS v4** (styling moderne)
- **Framer Motion** (animations fluides)
- **Lucide React** (icônes)
- **Recharts** (graphiques)

## 📁 Structure

```
front/
├── components/          # Composants React
│   ├── examples/       # Exemples d'animations
│   └── *.tsx          # Composants principaux
├── contexts/           # Contexts React (AuthContext)
├── utils/             # Utilitaires et animations
├── data/              # Données statiques
├── styles/            # Styles globaux
├── public/            # Assets statiques
├── App.tsx            # Composant racine
├── main.tsx           # Point d'entrée
└── package.json       # Configuration
```

## 🎨 Système de design

### Couleurs Dimouzika
```tsx
// Variables CSS disponibles
--dimouzika-turquoise: #00B7C7
--dimouzika-orange: #F7941D
--dimouzika-terre-cuite: #D7B2B
--dimouzika-bleu-ciel: #5DADE2

// Classes Tailwind
bg-turquoise, text-turquoise
bg-orange, text-orange
bg-terre-cuite, text-terre-cuite
bg-bleu-ciel, text-bleu-ciel
```

### Typographie
- **Titres** : Inter (sans-serif moderne)
- **Textes** : Crimson Text (serif élégante)

## 🎬 Animations Framer Motion

### Import et utilisation
```tsx
import { motion } from 'framer-motion';
import { fadeInUp, hoverLift } from './utils/animations';

// Animation simple
<motion.div {...fadeInUp}>
  Contenu animé
</motion.div>

// Animation au survol
<motion.button {...hoverLift}>
  Bouton interactif
</motion.button>
```

### Constantes disponibles
```tsx
// Dans utils/animations.ts
fadeInUp          // Apparition depuis le bas
slideInLeft       // Glissement depuis la gauche
hoverLift         // Soulèvement au survol
cardVariants      // Animations pour cartes
staggerContainer  // Animation en cascade
musicNoteFloat    // Animation musicale
```

## 📱 Responsive Design

- **Mobile First** : Optimisé pour tous les écrans
- **Breakpoints Tailwind** : sm, md, lg, xl, 2xl
- **Design adaptatif** : Navigation, grilles, typographie

## 🔧 Configuration

### Variables d'environnement
```bash
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=Dimouzika Club
```

### Tailwind CSS
Configuration dans `tailwind.config.js` avec :
- Couleurs personnalisées Dimouzika
- Animations personnalisées
- Typographie optimisée

## 🎯 Fonctionnalités

### ✅ Implémentées
- 🏠 Landing page avec animations
- 🔐 Système d'authentification
- 📊 Dashboard utilisateur
- 📱 Design 100% responsive
- 🎬 Animations Framer Motion
- ⚡ Performance optimisée

### 🚧 En développement
- 📋 Gestion des cours
- 💬 Chat temps réel
- 📁 Upload de fichiers
- 🎥 Intégration vidéo
- 📧 Notifications

## 🧪 Tests et qualité

### Scripts disponibles
```bash
npm run lint          # ESLint
npm run type-check    # Vérification TypeScript
npm run test          # Tests (à configurer)
```

### Performance
- **Code splitting** automatique avec Vite
- **Tree shaking** pour optimiser la taille
- **Lazy loading** des composants
- **Optimisation images** avec lazy loading

## 📚 Guides

### Créer un nouveau composant
```tsx
// components/MonComposant.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';

interface MonComposantProps {
  title: string;
  children?: React.ReactNode;
}

export const MonComposant: React.FC<MonComposantProps> = ({ 
  title, 
  children 
}) => {
  return (
    <motion.div 
      className="p-6 bg-white rounded-xl shadow-lg"
      {...fadeInUp}
    >
      <h2 className="text-xl text-turquoise mb-4">{title}</h2>
      {children}
    </motion.div>
  );
};
```

### Ajouter une animation
```tsx
// Dans utils/animations.ts
export const nouvelleAnimation = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6, type: "spring" }
};

// Utilisation
<motion.div {...nouvelleAnimation}>
  Contenu avec nouvelle animation
</motion.div>
```

## 🔗 API Integration

### Context d'authentification
```tsx
import { useAuth } from './contexts/AuthContext';

function MonComposant() {
  const { user, login, logout, loading } = useAuth();
  
  return (
    <div>
      {user ? `Bonjour ${user.name}` : 'Non connecté'}
    </div>
  );
}
```

### Appels API
```tsx
// Exemple d'appel API
const fetchCourses = async () => {
  try {
    const response = await fetch('/api/courses');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur:', error);
  }
};
```

## 🚀 Déploiement

### Build de production
```bash
npm run build
# Fichiers générés dans ./dist/
```

### Variables de production
```bash
VITE_API_URL=https://api.dimouzika.tn
VITE_APP_ENV=production
```

## 📞 Support

- **Issues** : Utiliser GitHub Issues
- **Documentation** : Ce README + commentaires dans le code
- **Style Guide** : Voir `/utils/animations.ts` pour les patterns

---

<div align="center">
  <p>🎵 Dimouzika Club - House of Music</p>
  <p>Frontend React moderne avec Framer Motion</p>
</div>