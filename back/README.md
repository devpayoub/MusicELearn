# 🎵 Dimouzika API Backend

API Node.js pour Dimouzika Club - House of Music

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+ 
- MySQL 8.0+ (optionnel - fallback mode disponible)
- npm ou yarn

### Installation

1. **Installer les dépendances**
```bash
cd kaled/back
npm install
```

2. **Configuration**
```bash
# Copier le fichier d'environnement
cp .env.example .env

# Éditer les variables selon votre configuration
nano .env
```

3. **Base de données (optionnel)**
```bash
# Si vous avez MySQL installé
mysql -u root -p < database/schema.sql
```

4. **Démarrer le serveur**
```bash
# Mode développement
npm run dev

# Mode production
npm start
```

L'API sera disponible sur : `http://localhost:3001`

## 📊 Endpoints principaux

### Authentification
- `POST /api/auth/login` - Connexion utilisateur
- `POST /api/auth/register` - Inscription utilisateur  
- `GET /api/auth/profile` - Profil utilisateur (auth requis)

### Cours
- `GET /api/courses` - Liste des cours
- `GET /api/courses/:id` - Détails d'un cours

### Santé
- `GET /api/health` - Status de l'API

## 🧪 Comptes de test

L'API inclut des comptes de test prêts à utiliser :

| Email | Mot de passe | Type | Nom |
|-------|-------------|------|-----|
| `test@dimouzika.tn` | `test123` | Élève | Ahmed Ben Salem |
| `sarah@dimouzika.tn` | `demo123` | Professeur | Sarah Mansouri |
| `admin@dimouzika.tn` | `admin123` | Admin | Mohamed Trabelsi |

## 🔧 Configuration

### Variables d'environnement

```env
# Serveur
NODE_ENV=development
PORT=3001

# Base de données (optionnel)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=dimouzika_db

# Sécurité
JWT_SECRET=votre-secret-jwt-unique
```

### Mode Fallback

L'API fonctionne en mode "fallback" si MySQL n'est pas disponible :
- ✅ Authentification avec comptes de test
- ✅ Liste des cours de démonstration
- ✅ Toutes les fonctionnalités de base

## 🛡️ Sécurité

- 🔐 JWT pour l'authentification
- 🛡️ Helmet pour la sécurité des headers
- 🚦 Rate limiting (100 req/15min)
- 🔒 Validation des données d'entrée
- 🌐 CORS configuré

## 📁 Structure

```
kaled/back/
├── server.js          # Serveur principal
├── package.json       # Dépendances
├── .env.example       # Configuration exemple
├── database/
│   └── schema.sql     # Schéma de base de données
└── README.md          # Documentation
```

## 🔍 Développement

### Tests de l'API

```bash
# Tester les endpoints
curl http://localhost:3001/api/health

# Connexion avec un compte test
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@dimouzika.tn","password":"test123"}'
```

### Logs

L'API fournit des logs détaillés :
- ✅ Connexion base de données
- 🔐 Tentatives d'authentification
- ❌ Erreurs et exceptions
- 📊 Requêtes et réponses

## 🎯 Fonctionnalités

### Implémentées ✅
- Authentification JWT complète
- Gestion des utilisateurs (élèves, professeurs, admins)
- API des cours avec détails
- Sécurité et rate limiting
- Mode fallback sans base de données

### À venir 🚧
- Inscription aux cours
- Gestion des sessions Zoom
- Notifications push
- Upload de fichiers
- Dashboard analytics

## 💡 Support

Pour toute question :
1. Vérifiez les logs du serveur
2. Testez avec `GET /api/health`
3. Utilisez les comptes de test fournis

L'API est conçue pour être robuste et fonctionner même sans base de données configurée.