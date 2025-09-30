# 🎨 Guide des Styles Dimouzika

Documentation complète du système de design et des styles CSS du frontend Dimouzika Club.

## 📁 Structure des fichiers

```
styles/
├── index.css           # Point d'entrée principal
├── globals.css         # Variables CSS et base Tailwind
├── animations.css      # Animations CSS et keyframes
├── components.css      # Styles des composants
├── utilities.css       # Classes utilitaires
└── README.md          # Ce guide
```

## 🎯 Organisation des styles

### 1. **index.css** - Point d'entrée
- Importe tous les autres fichiers CSS
- Styles globaux et optimisations
- Configuration de base pour l'application

### 2. **globals.css** - Base et variables
- Variables CSS Dimouzika
- Configuration Tailwind v4
- Thème sombre et clair
- Couleurs personnalisées

### 3. **animations.css** - Animations
- Keyframes personnalisées
- Classes d'animation
- Effets d'interaction
- Optimisations performance

### 4. **components.css** - Composants
- Styles des boutons
- Cartes et badges
- Navigation et formulaires
- Modales et tooltips

### 5. **utilities.css** - Utilitaires
- Classes helper
- Gradients et patterns
- Ombres personnalisées
- États et interactions

## 🎨 Couleurs Dimouzika

### Palette principale
```css
--dimouzika-turquoise: #00B7C7   /* Couleur principale */
--dimouzika-orange: #F7941D      /* Couleur secondaire */
--dimouzika-terre-cuite: #D97B2B /* Couleur accent */
--dimouzika-bleu-ciel: #5DADE2   /* Couleur support */
```

### Utilisation avec Tailwind
```html
<!-- Classes de couleur -->
<div class="bg-turquoise text-white">Bouton principal</div>
<div class="bg-orange text-white">Bouton secondaire</div>
<div class="text-turquoise border-turquoise">Texte turquoise</div>

<!-- Gradients -->
<div class="gradient-turquoise">Gradient turquoise → bleu ciel</div>
<div class="gradient-orange">Gradient orange → terre cuite</div>
```

### Variables CSS
```css
/* Dans votre CSS */
.mon-composant {
  background-color: var(--dimouzika-turquoise);
  border-color: var(--dimouzika-orange);
}
```

## 🎬 Système d'animations

### Animations d'entrée
```html
<div class="animate-fade-in-up">Apparition depuis le bas</div>
<div class="animate-slide-in-left">Glissement depuis la gauche</div>
<div class="animate-scale-in">Zoom d'entrée</div>
<div class="animate-bounce-in">Entrée avec rebond</div>
```

### Animations continues
```html
<div class="animate-float">Élément flottant</div>
<div class="animate-pulse-glow">Pulsation lumineuse</div>
<div class="animate-music-note">Note musicale flottante</div>
```

### Interactions
```html
<button class="hover-lift">Soulèvement au survol</button>
<div class="hover-scale">Agrandissement au survol</div>
<div class="hover-rotate">Rotation au survol</div>
<button class="active-press">Compression au clic</button>
```

### Delays et durées
```html
<div class="animate-fade-in-up animate-delay-200">Délai 0.2s</div>
<div class="animate-scale-in animate-duration-slow">Animation lente</div>
```

## 🧩 Composants pré-stylés

### Boutons
```html
<!-- Bouton principal -->
<button class="btn-dimouzika btn-primary">
  S'inscrire maintenant
</button>

<!-- Bouton secondaire -->
<button class="btn-dimouzika btn-secondary">
  En savoir plus
</button>

<!-- Bouton outline -->
<button class="btn-dimouzika btn-outline">
  Découvrir
</button>

<!-- Bouton fantôme -->
<button class="btn-dimouzika btn-ghost">
  Annuler
</button>

<!-- Tailles -->
<button class="btn-dimouzika btn-primary btn-sm">Petit</button>
<button class="btn-dimouzika btn-primary btn-lg">Grand</button>

<!-- Bouton icône -->
<button class="btn-dimouzika btn-primary btn-icon">
  <i>❤️</i>
</button>

<!-- État de chargement -->
<button class="btn-dimouzika btn-primary btn-loading">
  Chargement...
</button>
```

### Cartes
```html
<!-- Carte simple -->
<div class="card-dimouzika">
  <h3>Titre de la carte</h3>
  <p>Contenu de la carte</p>
</div>

<!-- Carte cours -->
<div class="card-course">
  <div class="card-course-image">
    <img src="image.jpg" alt="Cours">
    <div class="card-course-badge">Nouveau</div>
  </div>
  <div class="card-course-content">
    <h3>Cours de Piano</h3>
    <p>Description du cours</p>
  </div>
</div>

<!-- Carte témoignage -->
<div class="card-testimonial">
  <p>Ce conservatoire a changé ma vie musicale!</p>
  <footer>— Marie Dupont</footer>
</div>
```

### Badges
```html
<span class="badge-dimouzika badge-turquoise">Débutant</span>
<span class="badge-dimouzika badge-orange">Populaire</span>
<span class="badge-dimouzika badge-success">Terminé</span>
<span class="badge-dimouzika badge-warning">En cours</span>
```

### Formulaires
```html
<div class="form-group">
  <label class="form-label">Nom complet</label>
  <input type="text" class="form-input" placeholder="Votre nom">
  <div class="form-error">Ce champ est requis</div>
</div>

<div class="form-group">
  <label class="form-label">Message</label>
  <textarea class="form-input form-textarea" rows="4"></textarea>
</div>

<div class="form-group">
  <label class="form-label">
    <input type="checkbox" class="form-checkbox">
    J'accepte les conditions
  </label>
</div>
```

## 🛠️ Classes utilitaires

### Gradients
```html
<div class="gradient-turquoise">Gradient turquoise</div>
<div class="gradient-orange">Gradient orange</div>
<div class="gradient-hero">Gradient hero</div>

<!-- Texte en gradient -->
<h1 class="text-gradient-turquoise">Titre en gradient</h1>
```

### Patterns de fond
```html
<div class="pattern-dots">Motif de points</div>
<div class="pattern-grid">Motif de grille</div>
<div class="pattern-music">Motif musical</div>
<div class="pattern-waves">Motif de vagues</div>
```

### Ombres personnalisées
```html
<div class="shadow-dimouzika">Ombre standard</div>
<div class="shadow-dimouzika-lg">Grande ombre</div>
<div class="shadow-turquoise">Ombre turquoise</div>
<div class="shadow-glow">Ombre lumineuse</div>
```

### Glassmorphism
```html
<div class="glass">Effet de verre</div>
<div class="glass-turquoise">Verre turquoise</div>
```

### États d'interaction
```html
<div class="interactive">Élément interactif</div>
<div class="clickable">Élément cliquable</div>
<div class="disabled">Élément désactivé</div>
<div class="loading">Élément en chargement</div>
```

### Truncate text
```html
<p class="line-clamp-2">Texte limité à 2 lignes...</p>
<p class="line-clamp-3">Texte limité à 3 lignes...</p>
<p class="truncate">Texte tronqué avec ellipse...</p>
```

### Centrage
```html
<div class="center">Centré horizontalement et verticalement</div>
<div class="center-x">Centré horizontalement</div>
<div class="center-y">Centré verticalement</div>
<div class="absolute-center">Centré absolument</div>
```

### Grilles responsives
```html
<div class="grid-auto-fit">Grille auto-fit</div>
<div class="grid-cards">Grille pour cartes</div>
```

## 📱 Responsive Design

### Classes responsive
```html
<!-- Visible seulement sur mobile -->
<div class="mobile-only">Contenu mobile</div>

<!-- Visible seulement sur desktop -->
<div class="desktop-only">Contenu desktop</div>

<!-- Visible seulement sur tablette -->
<div class="tablet-only">Contenu tablette</div>

<!-- Masqué sur mobile -->
<div class="sm-hidden">Masqué sur petit écran</div>

<!-- Centré sur mobile -->
<div class="sm-text-center">Centré sur mobile</div>

<!-- Empilé sur tablette -->
<div class="md-stack">Empilé sur tablette</div>
```

### Breakpoints
```css
/* Variables disponibles */
--breakpoint-sm: 640px
--breakpoint-md: 768px
--breakpoint-lg: 1024px
--breakpoint-xl: 1280px
--breakpoint-2xl: 1536px
```

## ♿ Accessibilité

### Classes d'accessibilité
```html
<!-- Contenu pour lecteurs d'écran seulement -->
<span class="sr-only">Texte pour lecteurs d'écran</span>

<!-- Lien de saut de contenu -->
<a href="#main" class="skip-to-content">Aller au contenu</a>

<!-- Focus visible -->
<button class="focus-ring">Bouton avec focus visible</button>
```

### Support des préférences utilisateur
```css
/* Les animations sont automatiquement désactivées pour */
/* les utilisateurs ayant activé "prefers-reduced-motion" */

/* Le contraste élevé est supporté avec */
/* "prefers-contrast: high" */
```

## 🎵 Animations musicales spéciales

### Visualiseur audio
```html
<div class="music-visualizer">
  <div class="music-bar"></div>
  <div class="music-bar"></div>
  <div class="music-bar"></div>
  <div class="music-bar"></div>
  <div class="music-bar"></div>
</div>
```

### Notes flottantes
```html
<div class="floating-notes">
  <span class="floating-note">🎵</span>
  <span class="floating-note">🎶</span>
  <span class="floating-note">🎼</span>
</div>
```

## ⚡ Optimisations performance

### Classes de performance
```html
<div class="will-change-transform">Optimisé pour transform</div>
<div class="gpu-accelerated">Accélération GPU</div>
<div class="contain-layout">Isolation layout</div>
```

### Chargement lazy
```html
<img class="lazy-load" data-src="image.jpg" alt="Image">
```

## 🌙 Mode sombre

Le système supporte automatiquement le mode sombre via les préférences système.

### Classes spécifiques
```html
<div class="dark:bg-gray-800">Arrière-plan sombre</div>
<div class="dark:text-white">Texte blanc en mode sombre</div>
```

## 🖨️ Styles d'impression

### Classes d'impression
```html
<div class="no-print">Masqué à l'impression</div>
<div class="print-only">Visible seulement à l'impression</div>
<div class="print-break-before">Saut de page avant</div>
```

## 💡 Conseils d'utilisation

### Bonnes pratiques
1. **Utilisez les classes Dimouzika** plutôt que du CSS custom
2. **Combinez les utilitaires** pour créer des designs uniques
3. **Respectez la hiérarchie** des couleurs Dimouzika
4. **Testez l'accessibilité** avec les lecteurs d'écran
5. **Optimisez les performances** avec les classes appropriées

### Exemple complet
```html
<section class="layout-section gradient-hero">
  <div class="layout-container">
    <div class="layout-grid">
      <div class="card-dimouzika animate-fade-in-up">
        <h2 class="text-gradient-turquoise">Cours de Piano</h2>
        <p class="line-clamp-3">Description du cours...</p>
        <button class="btn-dimouzika btn-primary hover-lift">
          S'inscrire
        </button>
      </div>
    </div>
  </div>
</section>
```

## 🔗 Ressources utiles

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Web Accessibility Guidelines](https://webaim.org/standards/wcag/)

---

<div align="center">
  <p>🎵 <strong>Dimouzika Club - House of Music</strong></p>
  <p>Système de design CSS moderne et accessible</p>
</div>