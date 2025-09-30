#!/bin/bash

# 🎨 Script de démarrage Frontend Dimouzika
# Lance le serveur de développement Vite

echo "🎵 Démarrage du Frontend Dimouzika Club"
echo "======================================"

# Vérifier Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    echo "📥 Télécharger : https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version : $(node --version)"

# Vérifier npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé"
    exit 1
fi

echo "✅ npm version : $(npm --version)"

# Installation des dépendances
echo ""
echo "📦 Vérification des dépendances..."

if [ ! -d "node_modules" ]; then
    echo "🔄 Installation des dépendances..."
    npm install
    
    if [ $? -eq 0 ]; then
        echo "✅ Dépendances installées avec succès"
    else
        echo "❌ Erreur lors de l'installation"
        exit 1
    fi
else
    echo "✅ Dépendances déjà installées"
fi

# Vérifier Framer Motion
echo ""
echo "🎬 Vérification de Framer Motion..."
if npm list framer-motion &> /dev/null; then
    echo "✅ Framer Motion installé"
else
    echo "📦 Installation de Framer Motion..."
    npm install framer-motion@^11.11.7
    echo "✅ Framer Motion installé"
fi

# Supprimer l'ancien package motion s'il existe
if npm list motion &> /dev/null; then
    echo "🗑️  Suppression de l'ancien package motion..."
    npm uninstall motion
    echo "✅ Ancien package supprimé"
fi

# Nettoyage du cache si nécessaire
echo ""
echo "🧹 Nettoyage du cache..."
npm run build --if-present 2>/dev/null || true

# Démarrage du serveur
echo ""
echo "🚀 Démarrage du serveur de développement..."
echo ""
echo "📱 Frontend disponible sur :"
echo "   http://localhost:5173"
echo "   http://127.0.0.1:5173"
echo ""
echo "🎨 Fonctionnalités :"
echo "   • Hot Module Replacement (HMR)"
echo "   • TypeScript avec vérification en temps réel"
echo "   • Tailwind CSS avec purge automatique"
echo "   • Framer Motion pour les animations"
echo ""
echo "⏹️  Pour arrêter : Ctrl+C"
echo ""

# Démarrer Vite
npm run dev