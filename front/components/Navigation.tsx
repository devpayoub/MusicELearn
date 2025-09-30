import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

type Page = 
  | "home"
  | "register"
  | "courses"
  | "about"
  | "contact"
  | "blog"
  | "blogPost"
  | "onlineCourses"
  | "teacherSignIn"
  | "connexion"
  | "dashboard";

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Accueil" },
    { id: "courses", label: "Nos Cours" },
    { id: "onlineCourses", label: "E-Learning" },
    { id: "about", label: "À Propos" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ] as const;

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white/90 backdrop-blur-sm"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-turquoise to-bleu-ciel rounded-xl flex items-center justify-center text-white text-xl group-hover:shadow-lg transition-shadow duration-300">
              🎵
            </div>
            <div className="text-left">
              <div className="text-xl text-gray-900 group-hover:text-turquoise transition-colors duration-300">
                Dimouzika
              </div>
              <div className="text-xs text-gray-600 -mt-1">
                House of Music
              </div>
            </div>
          </motion.button>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`nav-link relative py-2 transition-colors duration-300 ${
                  currentPage === item.id
                    ? "text-turquoise"
                    : "text-gray-700 hover:text-turquoise"
                }`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-turquoise"
                    layoutId="activeTab"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={() => handleNavClick("dashboard")}
                  className="flex items-center gap-2 px-4 py-2 text-turquoise hover:bg-turquoise/10 rounded-lg transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm">
                    {user.userType === 'student' && '👨‍🎓'}
                    {user.userType === 'teacher' && '👩‍🏫'}
                    {user.userType === 'admin' && '👨‍💼'}
                  </span>
                  <span className="text-sm">{user.firstName}</span>
                </motion.button>
              </div>
            ) : (
              <>
                <motion.button
                  onClick={() => handleNavClick("connexion")}
                  className="text-gray-700 hover:text-turquoise transition-colors duration-300 px-4 py-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Connexion
                </motion.button>
                <motion.button
                  onClick={() => handleNavClick("register")}
                  className="bg-gradient-to-r from-turquoise to-bleu-ciel text-white px-6 py-2 rounded-xl hover:opacity-90 transition-all duration-300 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  S'inscrire
                </motion.button>
              </>
            )}
          </div>

          {/* Menu Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-turquoise transition-colors duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        <motion.div
          className={`lg:hidden overflow-hidden ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
          initial={false}
          animate={{ height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 space-y-2 border-t border-gray-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? "bg-turquoise/10 text-turquoise"
                    : "text-gray-700 hover:bg-gray-100 hover:text-turquoise"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-gray-200 space-y-2">
              {user ? (
                <button
                  onClick={() => handleNavClick("dashboard")}
                  className="flex items-center gap-2 w-full px-4 py-3 text-turquoise hover:bg-turquoise/10 rounded-lg transition-all duration-300"
                >
                  <span>
                    {user.userType === 'student' && '👨‍🎓'}
                    {user.userType === 'teacher' && '👩‍🏫'}
                    {user.userType === 'admin' && '👨‍💼'}
                  </span>
                  <span>Mon Espace ({user.firstName})</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleNavClick("connexion")}
                    className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-turquoise rounded-lg transition-all duration-300"
                  >
                    Connexion
                  </button>
                  <button
                    onClick={() => handleNavClick("register")}
                    className="block w-full text-left px-4 py-3 bg-gradient-to-r from-turquoise to-bleu-ciel text-white rounded-lg hover:opacity-90 transition-all duration-300"
                  >
                    S'inscrire gratuitement
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}