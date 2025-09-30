import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  userType: 'student' | 'teacher' | 'admin';
  emailVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isLoading: boolean;
}

// Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hook pour utiliser le contexte
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Configuration API
const API_BASE_URL = 'http://localhost:3001/api';

// Provider
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Charger les données d'authentification au démarrage
  useEffect(() => {
    const savedToken = localStorage.getItem('dimouzika_token');
    const savedUser = localStorage.getItem('dimouzika_user');

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Erreur lors du chargement des données utilisateur:', error);
        localStorage.removeItem('dimouzika_token');
        localStorage.removeItem('dimouzika_user');
      }
    }
  }, []);

  // Fonction de connexion
  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    
    try {
      // Simulation d'utilisateurs de test pour la démo
      const testUsers = [
        {
          email: 'test@dimouzika.tn',
          password: 'test123',
          user: {
            id: 1,
            email: 'test@dimouzika.tn',
            firstName: 'Ahmed',
            lastName: 'Ben Salem',
            userType: 'student' as const,
            emailVerified: true
          }
        },
        {
          email: 'sarah@dimouzika.tn',
          password: 'demo123',
          user: {
            id: 2,
            email: 'sarah@dimouzika.tn',
            firstName: 'Sarah',
            lastName: 'Mansouri',
            userType: 'teacher' as const,
            emailVerified: true
          }
        },
        {
          email: 'admin@dimouzika.tn',
          password: 'admin123',
          user: {
            id: 3,
            email: 'admin@dimouzika.tn',
            firstName: 'Mohamed',
            lastName: 'Trabelsi',
            userType: 'admin' as const,
            emailVerified: true
          }
        }
      ];

      // Simulation d'un délai réseau
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Vérifier si l'email existe dans les comptes de test
      const existingUser = testUsers.find(u => u.email === email);
      
      if (existingUser) {
        // L'email existe, vérifier le mot de passe
        if (existingUser.password === password) {
          // Connexion réussie
          const userData: User = existingUser.user;
          const mockToken = `mock-jwt-token-${Date.now()}`;

          setUser(userData);
          setToken(mockToken);

          // Sauvegarder en localStorage
          localStorage.setItem('dimouzika_token', mockToken);
          localStorage.setItem('dimouzika_user', JSON.stringify(userData));

          return {
            success: true,
            message: `Bienvenue ${userData.firstName} ${userData.lastName} ! 🎵`
          };
        } else {
          // Mot de passe incorrect
          return {
            success: false,
            message: `❌ Mot de passe incorrect pour ${email}\n\nVeuillez vérifier votre mot de passe et réessayer.`
          };
        }
      }

      // Email non trouvé dans les comptes de test, essayer l'API réelle
      try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          // Connexion API réussie
          const userData: User = {
            id: data.user.id,
            email: data.user.email,
            firstName: data.user.firstName,
            lastName: data.user.lastName,
            userType: data.user.userType,
            emailVerified: data.user.emailVerified,
          };

          setUser(userData);
          setToken(data.token);

          // Sauvegarder en localStorage
          localStorage.setItem('dimouzika_token', data.token);
          localStorage.setItem('dimouzika_user', JSON.stringify(userData));

          return {
            success: true,
            message: `Bienvenue ${userData.firstName} ${userData.lastName} ! 🎵`
          };
        } else {
          // Erreur de l'API - analyser le type d'erreur
          if (response.status === 401) {
            return {
              success: false,
              message: `❌ Identifiants incorrects\n\nL'email ou le mot de passe que vous avez saisi ne correspond à aucun compte.`
            };
          } else if (response.status === 404) {
            return {
              success: false,
              message: `❌ Compte non trouvé\n\nAucun compte n'existe avec l'email : ${email}\n\nVoulez-vous créer un nouveau compte ?`
            };
          } else {
            return {
              success: false,
              message: data.message || 'Une erreur s\'est produite lors de la connexion'
            };
          }
        }
      } catch (apiError) {
        // L'API n'est pas disponible
        return {
          success: false,
          message: `❌ Email non reconnu : ${email}\n\nCet email ne correspond à aucun compte dans notre système.\n\n🧪 Comptes de test disponibles :\n• test@dimouzika.tn / test123 (Ahmed Ben Salem)\n• sarah@dimouzika.tn / demo123 (Sarah Mansouri)\n• admin@dimouzika.tn / admin123 (Mohamed Trabelsi)\n\n💡 Astuce : Vérifiez l'orthographe de votre email ou créez un nouveau compte.`
        };
      }
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      
      return {
        success: false,
        message: `⚠️ Erreur de connexion\n\nUne erreur technique s'est produite. Veuillez :\n• Vérifier votre connexion internet\n• Réessayer dans quelques instants\n• Contacter le support si le problème persiste`
      };
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('dimouzika_token');
    localStorage.removeItem('dimouzika_user');
  };

  // Valeur du contexte
  const value: AuthContextType = {
    user,
    token,
    login,
    logout,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};