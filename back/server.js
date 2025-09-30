import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mysql from 'mysql2/promise';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configuration de sécurité
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limite chaque IP à 100 requêtes par windowMs
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Configuration base de données
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'dimouzika_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

// Initialiser la connexion DB
async function initDatabase() {
  try {
    pool = mysql.createPool(dbConfig);
    
    // Tester la connexion
    const connection = await pool.getConnection();
    console.log('✅ Connexion à la base de données MySQL réussie');
    connection.release();
    
    // Créer les tables si elles n'existent pas
    await createTables();
    
  } catch (error) {
    console.error('❌ Erreur de connexion à la base de données:', error.message);
    
    // Utiliser des données en mémoire si la DB n'est pas disponible
    console.log('🔄 Basculement vers les données de test en mémoire...');
    pool = null;
  }
}

// Créer les tables
async function createTables() {
  if (!pool) return;
  
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        firstName VARCHAR(100) NOT NULL,
        lastName VARCHAR(100) NOT NULL,
        userType ENUM('student', 'teacher', 'admin') DEFAULT 'student',
        emailVerified BOOLEAN DEFAULT FALSE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        instrument VARCHAR(100),
        level VARCHAR(50),
        duration INT DEFAULT 60,
        teacherId INT,
        isActive BOOLEAN DEFAULT TRUE,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (teacherId) REFERENCES users(id)
      )
    `);

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS enrollments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        studentId INT,
        courseId INT,
        enrolledAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status ENUM('active', 'completed', 'cancelled') DEFAULT 'active',
        FOREIGN KEY (studentId) REFERENCES users(id),
        FOREIGN KEY (courseId) REFERENCES users(id)
      )
    `);

    console.log('✅ Tables créées/vérifiées avec succès');
  } catch (error) {
    console.error('❌ Erreur lors de la création des tables:', error.message);
  }
}

// Données de test en mémoire (fallback)
const testUsers = [
  {
    id: 1,
    email: 'test@dimouzika.tn',
    password: '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', // test123
    firstName: 'Ahmed',
    lastName: 'Ben Salem',
    userType: 'student',
    emailVerified: true
  },
  {
    id: 2,
    email: 'sarah@dimouzika.tn',
    password: '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', // demo123 (même hash pour la démo)
    firstName: 'Sarah',
    lastName: 'Mansouri',
    userType: 'teacher',
    emailVerified: true
  },
  {
    id: 3,
    email: 'admin@dimouzika.tn',
    password: '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', // admin123 (même hash pour la démo)
    firstName: 'Mohamed',
    lastName: 'Trabelsi',
    userType: 'admin',
    emailVerified: true
  }
];

const testCourses = [
  {
    id: 1,
    title: 'Piano Débutant',
    description: 'Cours de piano pour débutants complets',
    instrument: 'Piano',
    level: 'Débutant',
    duration: 60,
    teacherId: 2,
    isActive: true
  },
  {
    id: 2,
    title: 'Guitare Classique',
    description: 'Apprentissage de la guitare classique',
    instrument: 'Guitare',
    level: 'Intermédiaire',
    duration: 60,
    teacherId: 2,
    isActive: true
  },
  {
    id: 3,
    title: 'Chant Lyrique',
    description: 'Techniques de chant lyrique et projection vocale',
    instrument: 'Chant',
    level: 'Avancé',
    duration: 45,
    teacherId: 2,
    isActive: true
  }
];

// Middleware d'authentification JWT
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token d\'accès requis' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'dimouzika-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token invalide' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'API Dimouzika opérationnelle',
    timestamp: new Date().toISOString(),
    database: pool ? 'Connected' : 'Fallback mode'
  });
});

// Authentification
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    let user = null;

    if (pool) {
      // Rechercher dans la base de données
      const [rows] = await pool.execute(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      user = rows[0];
    } else {
      // Rechercher dans les données de test
      user = testUsers.find(u => u.email === email);
    }

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email, 
        userType: user.userType 
      },
      process.env.JWT_SECRET || 'dimouzika-secret-key',
      { expiresIn: '24h' }
    );

    // Retourner les données utilisateur (sans le mot de passe)
    const { password: _, ...userData } = user;
    
    res.json({
      message: 'Connexion réussie',
      token,
      user: userData
    });

  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Inscription
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, userType = 'student' } = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ message: 'Tous les champs sont requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    let existingUser = null;
    
    if (pool) {
      const [rows] = await pool.execute(
        'SELECT id FROM users WHERE email = ?',
        [email]
      );
      existingUser = rows[0];
    } else {
      existingUser = testUsers.find(u => u.email === email);
    }

    if (existingUser) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    let newUser;
    
    if (pool) {
      // Insérer dans la base de données
      const [result] = await pool.execute(
        'INSERT INTO users (email, password, firstName, lastName, userType) VALUES (?, ?, ?, ?, ?)',
        [email, hashedPassword, firstName, lastName, userType]
      );
      
      newUser = {
        id: result.insertId,
        email,
        firstName,
        lastName,
        userType,
        emailVerified: false
      };
    } else {
      // Ajouter aux données de test
      newUser = {
        id: testUsers.length + 1,
        email,
        password: hashedPassword,
        firstName,
        lastName,
        userType,
        emailVerified: false
      };
      testUsers.push({ ...newUser, password: hashedPassword });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { 
        id: newUser.id, 
        email: newUser.email, 
        userType: newUser.userType 
      },
      process.env.JWT_SECRET || 'dimouzika-secret-key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Inscription réussie',
      token,
      user: newUser
    });

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Obtenir le profil utilisateur
app.get('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    let user = null;

    if (pool) {
      const [rows] = await pool.execute(
        'SELECT id, email, firstName, lastName, userType, emailVerified FROM users WHERE id = ?',
        [req.user.id]
      );
      user = rows[0];
    } else {
      user = testUsers.find(u => u.id === req.user.id);
      if (user) {
        const { password: _, ...userData } = user;
        user = userData;
      }
    }

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Obtenir la liste des cours
app.get('/api/courses', async (req, res) => {
  try {
    let courses = [];

    if (pool) {
      const [rows] = await pool.execute(`
        SELECT c.*, u.firstName as teacherFirstName, u.lastName as teacherLastName
        FROM courses c
        LEFT JOIN users u ON c.teacherId = u.id
        WHERE c.isActive = TRUE
        ORDER BY c.title
      `);
      courses = rows;
    } else {
      // Utiliser les données de test
      courses = testCourses.filter(c => c.isActive).map(course => {
        const teacher = testUsers.find(u => u.id === course.teacherId);
        return {
          ...course,
          teacherFirstName: teacher?.firstName || 'N/A',
          teacherLastName: teacher?.lastName || 'N/A'
        };
      });
    }

    res.json({ courses });
  } catch (error) {
    console.error('Erreur lors de la récupération des cours:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Obtenir un cours spécifique
app.get('/api/courses/:id', async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    let course = null;

    if (pool) {
      const [rows] = await pool.execute(`
        SELECT c.*, u.firstName as teacherFirstName, u.lastName as teacherLastName
        FROM courses c
        LEFT JOIN users u ON c.teacherId = u.id
        WHERE c.id = ? AND c.isActive = TRUE
      `, [courseId]);
      course = rows[0];
    } else {
      course = testCourses.find(c => c.id === courseId && c.isActive);
      if (course) {
        const teacher = testUsers.find(u => u.id === course.teacherId);
        course = {
          ...course,
          teacherFirstName: teacher?.firstName || 'N/A',
          teacherLastName: teacher?.lastName || 'N/A'
        };
      }
    }

    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }

    res.json({ course });
  } catch (error) {
    console.error('Erreur lors de la récupération du cours:', error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestionnaire d'erreurs global
app.use((error, req, res, next) => {
  console.error('Erreur globale:', error);
  res.status(500).json({ 
    message: 'Erreur interne du serveur',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Erreur interne'
  });
});

// Démarrer le serveur
async function startServer() {
  await initDatabase();
  
  app.listen(PORT, () => {
    console.log(`🚀 Serveur API Dimouzika démarré sur http://localhost:${PORT}`);
    console.log(`📚 Documentation API disponible sur http://localhost:${PORT}/api/health`);
    console.log(`🔧 Mode: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📊 Base de données: ${pool ? 'MySQL connectée' : 'Mode test en mémoire'}`);
  });
}

startServer().catch(console.error);

export default app;