-- Schéma de base de données pour Dimouzika Club - House of Music
-- Création de la base de données et des tables

CREATE DATABASE IF NOT EXISTS dimouzika_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dimouzika_db;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  firstName VARCHAR(100) NOT NULL,
  lastName VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NULL,
  birthDate DATE NULL,
  userType ENUM('student', 'teacher', 'admin') DEFAULT 'student',
  emailVerified BOOLEAN DEFAULT FALSE,
  profilePicture VARCHAR(500) NULL,
  bio TEXT NULL,
  experience ENUM('debutant', 'initie', 'intermediaire', 'avance') NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_userType (userType),
  INDEX idx_createdAt (createdAt)
);

-- Table des instruments
CREATE TABLE IF NOT EXISTS instruments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(50) NOT NULL,
  description TEXT NULL,
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_name (name)
);

-- Table des cours
CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  instrumentId INT NULL,
  level ENUM('debutant', 'initie', 'intermediaire', 'avance', 'tous') DEFAULT 'debutant',
  duration INT DEFAULT 60, -- en minutes
  maxStudents INT DEFAULT 10,
  teacherId INT NULL,
  price DECIMAL(10,2) DEFAULT 0.00, -- Prix en dinars tunisiens
  format ENUM('presentiel', 'visio', 'video', 'mixte') DEFAULT 'presentiel',
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (teacherId) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (instrumentId) REFERENCES instruments(id) ON DELETE SET NULL,
  
  INDEX idx_level (level),
  INDEX idx_format (format),
  INDEX idx_teacherId (teacherId),
  INDEX idx_isActive (isActive)
);

-- Table des sessions de cours
CREATE TABLE IF NOT EXISTS course_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  courseId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  sessionDate DATETIME NOT NULL,
  duration INT DEFAULT 60, -- en minutes
  maxAttendees INT DEFAULT 10,
  zoomUrl VARCHAR(500) NULL,
  meetingId VARCHAR(100) NULL,
  meetingPassword VARCHAR(100) NULL,
  status ENUM('scheduled', 'ongoing', 'completed', 'cancelled') DEFAULT 'scheduled',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE CASCADE,
  
  INDEX idx_courseId (courseId),
  INDEX idx_sessionDate (sessionDate),
  INDEX idx_status (status)
);

-- Table des inscriptions aux cours
CREATE TABLE IF NOT EXISTS enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  studentId INT NOT NULL,
  courseId INT NOT NULL,
  enrolledAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('active', 'completed', 'cancelled', 'suspended') DEFAULT 'active',
  completionPercentage DECIMAL(5,2) DEFAULT 0.00,
  lastActivityAt TIMESTAMP NULL,
  notes TEXT NULL,
  
  FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE CASCADE,
  
  UNIQUE KEY unique_enrollment (studentId, courseId),
  INDEX idx_studentId (studentId),
  INDEX idx_courseId (courseId),
  INDEX idx_status (status)
);

-- Table des participations aux sessions
CREATE TABLE IF NOT EXISTS session_attendances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sessionId INT NOT NULL,
  studentId INT NOT NULL,
  joinedAt TIMESTAMP NULL,
  leftAt TIMESTAMP NULL,
  duration INT DEFAULT 0, -- en minutes
  status ENUM('registered', 'attended', 'absent', 'late') DEFAULT 'registered',
  notes TEXT NULL,
  
  FOREIGN KEY (sessionId) REFERENCES course_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
  
  UNIQUE KEY unique_attendance (sessionId, studentId),
  INDEX idx_sessionId (sessionId),
  INDEX idx_studentId (studentId),
  INDEX idx_status (status)
);

-- Table des intérêts instruments par utilisateur
CREATE TABLE IF NOT EXISTS user_instruments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  instrumentId INT NOT NULL,
  level ENUM('debutant', 'initie', 'intermediaire', 'avance') DEFAULT 'debutant',
  isPrimary BOOLEAN DEFAULT FALSE,
  startedAt DATE NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (instrumentId) REFERENCES instruments(id) ON DELETE CASCADE,
  
  UNIQUE KEY unique_user_instrument (userId, instrumentId),
  INDEX idx_userId (userId),
  INDEX idx_instrumentId (instrumentId)
);

-- Table des disponibilités des professeurs
CREATE TABLE IF NOT EXISTS teacher_availabilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  teacherId INT NOT NULL,
  dayOfWeek TINYINT NOT NULL, -- 0=Dimanche, 1=Lundi, ..., 6=Samedi
  startTime TIME NOT NULL,
  endTime TIME NOT NULL,
  isActive BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (teacherId) REFERENCES users(id) ON DELETE CASCADE,
  
  INDEX idx_teacherId (teacherId),
  INDEX idx_dayOfWeek (dayOfWeek)
);

-- Table des évaluations et commentaires
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  courseId INT NOT NULL,
  studentId INT NOT NULL,
  rating TINYINT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NULL,
  isPublic BOOLEAN DEFAULT TRUE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (courseId) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (studentId) REFERENCES users(id) ON DELETE CASCADE,
  
  UNIQUE KEY unique_review (courseId, studentId),
  INDEX idx_courseId (courseId),
  INDEX idx_studentId (studentId),
  INDEX idx_rating (rating)
);

-- Table des notifications
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  type ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
  isRead BOOLEAN DEFAULT FALSE,
  actionUrl VARCHAR(500) NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  readAt TIMESTAMP NULL,
  
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  
  INDEX idx_userId (userId),
  INDEX idx_isRead (isRead),
  INDEX idx_createdAt (createdAt)
);

-- Insertion des données de base

-- Instruments par défaut
INSERT INTO instruments (name, category, description) VALUES
('Piano', 'Clavier', 'Instrument à clavier avec cordes frappées'),
('Guitare Classique', 'Cordes', 'Guitare acoustique à cordes nylon'),
('Guitare Électrique', 'Cordes', 'Guitare amplifiée électroniquement'),
('Violon', 'Cordes', 'Instrument à cordes frottées avec archet'),
('Batterie', 'Percussion', 'Ensemble de percussions diverses'),
('Chant', 'Vocal', 'Technique vocale et interprétation'),
('Saxophone', 'Vent', 'Instrument à vent de la famille des bois'),
('Flûte', 'Vent', 'Instrument à vent de la famille des bois'),
('Oud', 'Cordes', 'Instrument traditionnel à cordes pincées'),
('Qanun', 'Cordes', 'Cithare sur table traditionnelle');

-- Utilisateur administrateur par défaut
INSERT INTO users (email, password, firstName, lastName, userType, emailVerified) VALUES
('admin@dimouzika.tn', '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', 'Admin', 'Dimouzika', 'admin', TRUE);

-- Professeurs de base
INSERT INTO users (email, password, firstName, lastName, userType, emailVerified, bio) VALUES
('sarah@dimouzika.tn', '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', 'Sarah', 'Mansouri', 'teacher', TRUE, 'Professeure de piano diplômée du Conservatoire de Tunis'),
('ahmed@dimouzika.tn', '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', 'Ahmed', 'Ben Salem', 'teacher', TRUE, 'Guitariste professionnel et pédagogue expérimenté');

-- Élève de test
INSERT INTO users (email, password, firstName, lastName, userType, emailVerified) VALUES
('test@dimouzika.tn', '$2a$10$rOzJqGQBZf7DWJ4.vZ8p/eDKQeQZG8u8LzGfHZhkLmNpGhE6.vNe.', 'Test', 'Élève', 'student', TRUE);

-- Cours de base
INSERT INTO courses (title, description, instrumentId, level, duration, teacherId, format) VALUES
('Piano Débutant', 'Cours de piano pour débutants complets. Apprentissage des bases, posture, lecture de notes.', 1, 'debutant', 60, 2, 'presentiel'),
('Guitare Classique Intermédiaire', 'Perfectionnement en guitare classique. Techniques avancées et répertoire varié.', 2, 'intermediaire', 60, 3, 'mixte'),
('Chant Lyrique', 'Techniques de chant lyrique, projection vocale et interprétation.', 6, 'intermediaire', 45, 2, 'presentiel');

-- Vues utiles pour les requêtes courantes
CREATE VIEW user_course_summary AS
SELECT 
  u.id as userId,
  u.firstName,
  u.lastName,
  u.userType,
  COUNT(DISTINCT e.courseId) as enrolledCourses,
  COUNT(DISTINCT c.id) as teachingCourses
FROM users u
LEFT JOIN enrollments e ON u.id = e.studentId AND e.status = 'active'
LEFT JOIN courses c ON u.id = c.teacherId AND c.isActive = TRUE
GROUP BY u.id, u.firstName, u.lastName, u.userType;

CREATE VIEW course_stats AS
SELECT 
  c.id as courseId,
  c.title,
  c.level,
  c.format,
  CONCAT(u.firstName, ' ', u.lastName) as teacherName,
  i.name as instrumentName,
  COUNT(DISTINCT e.studentId) as enrolledStudents,
  AVG(r.rating) as averageRating,
  COUNT(DISTINCT r.id) as totalReviews
FROM courses c
LEFT JOIN users u ON c.teacherId = u.id
LEFT JOIN instruments i ON c.instrumentId = i.id
LEFT JOIN enrollments e ON c.id = e.courseId AND e.status = 'active'
LEFT JOIN reviews r ON c.id = r.courseId AND r.isPublic = TRUE
WHERE c.isActive = TRUE
GROUP BY c.id, c.title, c.level, c.format, u.firstName, u.lastName, i.name;