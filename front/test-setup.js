#!/usr/bin/env node

// 🧪 Script de test pour vérifier la configuration Frontend Dimouzika

const fs = require('fs');
const path = require('path');

console.log('🧪 Vérification de la configuration Frontend Dimouzika');
console.log('=====================================================');

const checks = [];

// Vérifier les fichiers essentiels
const requiredFiles = [
  'package.json',
  'vite.config.ts',
  'tsconfig.json',
  'tailwind.config.js',
  'postcss.config.js',
  'App.tsx',
  'main.tsx',
  'index.html',
  'styles/globals.css'
];

console.log('\n📁 Vérification des fichiers...');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
    checks.push(true);
  } else {
    console.log(`❌ ${file} - MANQUANT`);
    checks.push(false);
  }
});

// Vérifier package.json
console.log('\n📦 Vérification des dépendances...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  const requiredDeps = [
    'react',
    'react-dom',
    'framer-motion',
    'tailwindcss',
    'vite'
  ];
  
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies?.[dep] || packageJson.devDependencies?.[dep]) {
      console.log(`✅ ${dep}`);
      checks.push(true);
    } else {
      console.log(`❌ ${dep} - MANQUANT`);
      checks.push(false);
    }
  });
  
  // Vérifier qu'on n'utilise plus l'ancien package motion
  if (packageJson.dependencies?.motion) {
    console.log('⚠️  Ancien package "motion" détecté - à supprimer');
    checks.push(false);
  } else {
    console.log('✅ Ancien package "motion" supprimé');
    checks.push(true);
  }
  
} catch (error) {
  console.log('❌ Erreur lors de la lecture de package.json');
  checks.push(false);
}

// Vérifier les imports Framer Motion
console.log('\n🎬 Vérification des imports Framer Motion...');
try {
  const appContent = fs.readFileSync('App.tsx', 'utf8');
  
  if (appContent.includes('from "framer-motion"')) {
    console.log('✅ Import Framer Motion correct dans App.tsx');
    checks.push(true);
  } else if (appContent.includes('from "motion/react"')) {
    console.log('❌ Ancien import motion/react détecté dans App.tsx');
    checks.push(false);
  } else {
    console.log('⚠️  Aucun import motion détecté dans App.tsx');
    checks.push(true);
  }
} catch (error) {
  console.log('❌ Impossible de vérifier App.tsx');
  checks.push(false);
}

// Vérifier Tailwind config
console.log('\n🎨 Vérification de Tailwind CSS...');
try {
  const tailwindConfig = fs.readFileSync('tailwind.config.js', 'utf8');
  
  if (tailwindConfig.includes('turquoise')) {
    console.log('✅ Couleurs Dimouzika configurées');
    checks.push(true);
  } else {
    console.log('⚠️  Couleurs Dimouzika manquantes dans Tailwind');
    checks.push(false);
  }
} catch (error) {
  console.log('❌ Impossible de vérifier tailwind.config.js');
  checks.push(false);
}

// Résultats
console.log('\n📊 Résultats:');
const passed = checks.filter(Boolean).length;
const total = checks.length;
const percentage = Math.round((passed / total) * 100);

console.log(`✅ Tests réussis: ${passed}/${total} (${percentage}%)`);

if (percentage === 100) {
  console.log('\n🎉 Configuration parfaite ! Le frontend est prêt.');
  console.log('\n🚀 Pour démarrer:');
  console.log('   npm install');
  console.log('   npm run dev');
} else if (percentage >= 80) {
  console.log('\n⚠️  Configuration presque complète. Quelques ajustements requis.');
} else {
  console.log('\n❌ Configuration incomplète. Plusieurs fichiers manquants.');
}

console.log('\n📚 Documentation:');
console.log('   • README.md - Guide complet');
console.log('   • QUICK-START.md - Démarrage rapide');
console.log('   • /utils/animations.ts - Animations Framer Motion');

process.exit(percentage === 100 ? 0 : 1);