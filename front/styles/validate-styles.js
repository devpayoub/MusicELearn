#!/usr/bin/env node

// 🎨 Script de validation du système de styles Dimouzika

const fs = require('fs');
const path = require('path');

console.log('🎨 Validation du système de styles Dimouzika');
console.log('============================================');

const checks = [];

// Vérifier les fichiers CSS
const cssFiles = [
  'index.css',
  'globals.css',
  'animations.css',
  'components.css',
  'utilities.css'
];

console.log('\n📁 Vérification des fichiers CSS...');
cssFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
    checks.push(true);
  } else {
    console.log(`❌ ${file} - MANQUANT`);
    checks.push(false);
  }
});

// Vérifier les variables Dimouzika
console.log('\n🎨 Vérification des variables Dimouzika...');
try {
  const globalsContent = fs.readFileSync('globals.css', 'utf8');
  
  const dimouzikaVars = [
    '--dimouzika-turquoise',
    '--dimouzika-orange',
    '--dimouzika-terre-cuite',
    '--dimouzika-bleu-ciel'
  ];
  
  dimouzikaVars.forEach(varName => {
    if (globalsContent.includes(varName)) {
      console.log(`✅ ${varName}`);
      checks.push(true);
    } else {
      console.log(`❌ ${varName} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Impossible de lire globals.css');
  checks.push(false);
}

// Vérifier les animations
console.log('\n🎬 Vérification des animations...');
try {
  const animationsContent = fs.readFileSync('animations.css', 'utf8');
  
  const keyframes = [
    '@keyframes fadeInUp',
    '@keyframes slideInLeft',
    '@keyframes float',
    '@keyframes musicNote'
  ];
  
  keyframes.forEach(keyframe => {
    if (animationsContent.includes(keyframe)) {
      console.log(`✅ ${keyframe}`);
      checks.push(true);
    } else {
      console.log(`❌ ${keyframe} - MANQUANT`);
      checks.push(false);
    }
  });
  
  const animationClasses = [
    '.animate-fade-in-up',
    '.animate-float',
    '.hover-lift',
    '.music-bar'
  ];
  
  animationClasses.forEach(className => {
    if (animationsContent.includes(className)) {
      console.log(`✅ ${className}`);
      checks.push(true);
    } else {
      console.log(`❌ ${className} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Impossible de lire animations.css');
  checks.push(false);
}

// Vérifier les composants
console.log('\n🧩 Vérification des composants...');
try {
  const componentsContent = fs.readFileSync('components.css', 'utf8');
  
  const componentClasses = [
    '.btn-dimouzika',
    '.card-dimouzika',
    '.badge-dimouzika',
    '.nav-dimouzika',
    '.form-input'
  ];
  
  componentClasses.forEach(className => {
    if (componentsContent.includes(className)) {
      console.log(`✅ ${className}`);
      checks.push(true);
    } else {
      console.log(`❌ ${className} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Impossible de lire components.css');
  checks.push(false);
}

// Vérifier les utilitaires
console.log('\n🛠️ Vérification des utilitaires...');
try {
  const utilitiesContent = fs.readFileSync('utilities.css', 'utf8');
  
  const utilityClasses = [
    '.gradient-turquoise',
    '.shadow-dimouzika',
    '.glass',
    '.line-clamp-2',
    '.center'
  ];
  
  utilityClasses.forEach(className => {
    if (utilitiesContent.includes(className)) {
      console.log(`✅ ${className}`);
      checks.push(true);
    } else {
      console.log(`❌ ${className} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Impossible de lire utilities.css');
  checks.push(false);
}

// Vérifier l'accessibilité
console.log('\n♿ Vérification de l\'accessibilité...');
try {
  const allCSS = cssFiles.map(file => {
    try {
      return fs.readFileSync(file, 'utf8');
    } catch {
      return '';
    }
  }).join('\n');
  
  const a11yFeatures = [
    'prefers-reduced-motion',
    'prefers-contrast',
    '.sr-only',
    'focus-visible',
    'skip-to-content'
  ];
  
  a11yFeatures.forEach(feature => {
    if (allCSS.includes(feature)) {
      console.log(`✅ ${feature}`);
      checks.push(true);
    } else {
      console.log(`❌ ${feature} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Erreur lors de la vérification d\'accessibilité');
  checks.push(false);
}

// Vérifier les optimisations performance
console.log('\n⚡ Vérification des optimisations performance...');
try {
  const allCSS = cssFiles.map(file => {
    try {
      return fs.readFileSync(file, 'utf8');
    } catch {
      return '';
    }
  }).join('\n');
  
  const performanceFeatures = [
    'will-change',
    'contain:',
    'backface-visibility',
    'transform: translateZ(0)',
    'gpu-accelerated'
  ];
  
  performanceFeatures.forEach(feature => {
    if (allCSS.includes(feature)) {
      console.log(`✅ ${feature}`);
      checks.push(true);
    } else {
      console.log(`❌ ${feature} - MANQUANT`);
      checks.push(false);
    }
  });
} catch (error) {
  console.log('❌ Erreur lors de la vérification de performance');
  checks.push(false);
}

// Vérifier la cohérence des couleurs
console.log('\n🎨 Vérification de la cohérence des couleurs...');
try {
  const allCSS = cssFiles.map(file => {
    try {
      return fs.readFileSync(file, 'utf8');
    } catch {
      return '';
    }
  }).join('\n');
  
  // Rechercher les couleurs hardcodées qui devraient utiliser des variables
  const hardcodedColors = allCSS.match(/#[0-9a-fA-F]{6}/g) || [];
  const expectedColors = ['#00B7C7', '#F7941D', '#D97B2B', '#5DADE2'];
  
  const unexpectedHardcoded = hardcodedColors.filter(color => 
    !expectedColors.includes(color.toUpperCase())
  );
  
  if (unexpectedHardcoded.length === 0) {
    console.log('✅ Pas de couleurs hardcodées inattendues');
    checks.push(true);
  } else {
    console.log(`⚠️  Couleurs hardcodées trouvées: ${unexpectedHardcoded.join(', ')}`);
    console.log('   Conseil: Utiliser les variables CSS --dimouzika-*');
    checks.push(false);
  }
} catch (error) {
  console.log('❌ Erreur lors de la vérification des couleurs');
  checks.push(false);
}

// Analyser la taille des fichiers
console.log('\n📊 Analyse de la taille des fichiers...');
cssFiles.forEach(file => {
  try {
    const stats = fs.statSync(file);
    const sizeKB = (stats.size / 1024).toFixed(2);
    console.log(`📄 ${file}: ${sizeKB} KB`);
    
    if (stats.size > 100000) { // > 100KB
      console.log(`⚠️  ${file} est assez volumineux (${sizeKB} KB)`);
    }
  } catch (error) {
    console.log(`❌ Impossible de lire la taille de ${file}`);
  }
});

// Vérifier la documentation
console.log('\n📚 Vérification de la documentation...');
const docFiles = ['README.md', 'examples.html'];
docFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
    checks.push(true);
  } else {
    console.log(`❌ ${file} - MANQUANT`);
    checks.push(false);
  }
});

// Résultats finaux
console.log('\n📊 Résultats de la validation:');
const passed = checks.filter(Boolean).length;
const total = checks.length;
const percentage = Math.round((passed / total) * 100);

console.log(`✅ Tests réussis: ${passed}/${total} (${percentage}%)`);

if (percentage === 100) {
  console.log('\n🎉 Système de styles parfait ! Tout est configuré correctement.');
  console.log('\n🚀 Prêt pour la production !');
  console.log('\n📚 Ressources disponibles:');
  console.log('   • README.md - Documentation complète');
  console.log('   • examples.html - Exemples visuels');
  console.log('   • index.css - Point d\'entrée');
  console.log('\n🎨 Classes principales:');
  console.log('   • .btn-dimouzika - Boutons');
  console.log('   • .card-dimouzika - Cartes');
  console.log('   • .animate-* - Animations');
  console.log('   • .gradient-* - Gradients');
  console.log('   • .hover-* - Interactions');
} else if (percentage >= 80) {
  console.log('\n⚠️  Système de styles presque complet. Quelques ajustements requis.');
  console.log('\n🔧 Actions recommandées:');
  console.log('   1. Corriger les éléments manquants');
  console.log('   2. Vérifier la documentation');
  console.log('   3. Tester les exemples');
} else {
  console.log('\n❌ Système de styles incomplet. Plusieurs éléments manquants.');
  console.log('\n🛠️  Actions requises:');
  console.log('   1. Créer les fichiers CSS manquants');
  console.log('   2. Ajouter les variables Dimouzika');
  console.log('   3. Implémenter les composants de base');
}

console.log('\n🎵 Dimouzika Club - House of Music');
console.log('Système de design CSS moderne et accessible');

// Générer un rapport détaillé
const report = {
  timestamp: new Date().toISOString(),
  score: percentage,
  total_checks: total,
  passed_checks: passed,
  files_checked: cssFiles.length,
  status: percentage === 100 ? 'perfect' : percentage >= 80 ? 'good' : 'needs_work'
};

try {
  fs.writeFileSync('validation-report.json', JSON.stringify(report, null, 2));
  console.log('\n📄 Rapport sauvegardé dans validation-report.json');
} catch (error) {
  console.log('\n⚠️  Impossible de sauvegarder le rapport');
}

process.exit(percentage === 100 ? 0 : 1);