import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { WhySection } from "./components/WhySection";
import { CoursesSection } from "./components/CoursesSection";
import { ELearningSection } from "./components/ELearningSection";
import { EventsSection } from "./components/EventsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import {
  blogPosts,
  getAllCategories,
  getFeaturedPosts,
  getPostById,
  getRecentPosts,
} from "./data/blogPosts";
import { PageTransition } from "./components/PageTransition";
import { ScrollToTop } from "./components/ScrollToTop";
import { QuickActions } from "./components/QuickActions";
import { useNotifications, NotificationProvider, NotificationContainer } from "./components/NotificationToast";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { FloatingPlayer } from "./components/FloatingPlayer";
import {
  StatsCounter,
  dimouzikaStats,
} from "./components/StatsCounter";
import { InteractiveMap } from "./components/InteractiveMap";
import { PerformanceOptimizer } from "./components/PerformanceOptimizer";
import {
  ErrorBoundary,
  DimouzikaErrorFallback,
} from "./components/ErrorBoundary";
import { motion } from "framer-motion";
import { InnovativeFeaturesSection } from "./components/InnovativeFeaturesSection";

// Types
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

type ZoomCourse = {
  id: string;
  title: string;
  teacher: string;
  instrument: string;
  date: Date;
  duration: number; // en minutes
  status: "upcoming" | "live" | "completed" | "cancelled";
  zoomUrl?: string;
  meetingId?: string;
  description?: string;
};

// Composant principal avec AuthProvider
export default function App() {
  return (
    <ErrorBoundary fallback={<DimouzikaErrorFallback />}>
      <PerformanceOptimizer>
        <AuthProvider>
          <NotificationProvider>
            <AppContent />
          </NotificationProvider>
        </AuthProvider>
      </PerformanceOptimizer>
    </ErrorBoundary>
  );
}

// Contenu principal de l'app
function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedPostId, setSelectedPostId] = useState<
    string | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { addNotification } = useNotifications();

  const handleNavigation = (page: Page, postId?: string) => {
    setIsLoading(true);

    // Animation de transition fluide
    setTimeout(() => {
      setCurrentPage(page);
      if (postId) {
        setSelectedPostId(postId);
      }
      setIsLoading(false);

      // Scroll fluide vers le haut avec une petite animation
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      // Notification subtile de changement de page
      if (page !== "home") {
        addNotification({
          type: "info",
          message: `Navigation vers ${page}`,
          duration: 1500,
        });
      }
    }, 300);
  };

  const renderLayout = (
    content: React.ReactNode,
    options: {
      sectionVariant?: "hero" | "content" | "cta";
      showBreadcrumb?: boolean;
      showFloatingElements?: boolean;
    } = {},
  ) => {
    if (isLoading) {
      return (
        <motion.div
          className="min-h-screen bg-gradient-to-br from-turquoise/5 to-orange/5 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <LoadingSpinner size="lg" text="Chargement..." />
          </motion.div>
        </motion.div>
      );
    }

    return (
      <motion.div
        className="min-h-screen bg-white relative overflow-x-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Navigation
          currentPage={currentPage}
          onNavigate={handleNavigation}
        />
        <main className="pt-20">
          <PageTransition key={currentPage}>
            {content}
          </PageTransition>
        </main>
        <Footer onNavigate={handleNavigation} />

        {/* Éléments flottants avec animations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="floating-elements"
        >
          <ScrollToTop />
          <QuickActions onNavigate={handleNavigation} />
          <FloatingPlayer />
          <NotificationContainer />
        </motion.div>

        {/* Background animé sophistiqué */}
        <AnimatedBackground />
      </motion.div>
    );
  };

  // Routing
  const renderPage = () => {
    switch (currentPage) {
      case "register":
        return <RegistrationFlow onNavigate={handleNavigation} />;
      case "courses":
        return <CoursesPage onNavigate={handleNavigation} />;
      case "onlineCourses":
        return <OnlineCoursesPage onNavigate={handleNavigation} />;
      case "teacherSignIn":
        return <TeacherSignInPage onNavigate={handleNavigation} />;
      case "connexion":
        return <ConnexionPage onNavigate={handleNavigation} />;
      case "contact":
        return <ContactPage onNavigate={handleNavigation} />;
      case "about":
        return <AboutPage onNavigate={handleNavigation} />;
      case "blog":
        return <BlogPage onNavigate={handleNavigation} />;
      case "blogPost":
        return (
          <BlogPostPage
            postId={selectedPostId}
            onNavigate={handleNavigation}
          />
        );
      case "dashboard":
        return <DashboardPage onNavigate={handleNavigation} />;
      case "home":
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

    return renderLayout(renderPage());
  }


// Components with Dimouzika Design System

export function HomePage({
  onNavigate,
}: {
  onNavigate: (page: Page, postId?: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <HeroSection onNavigate={onNavigate} />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <WhySection />
      </motion.div>

      {/* Section statistiques */}
      <motion.section
        className="py-20 bg-gradient-to-br from-turquoise/5 to-orange/5"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-4xl text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Dimouzika en{" "}
              <span className="text-turquoise">Chiffres</span>
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Une communauté grandissante de passionnés de
              musique
            </motion.p>
          </div>

          <StatsCounter stats={dimouzikaStats} />
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <CoursesSection onNavigate={onNavigate} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <ELearningSection />
      </motion.div>

      {/* Section Fonctionnalités Innovantes */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.45 }}
      >
        <InnovativeFeaturesSection className="bg-gradient-to-br from-orange/5 to-bleu-ciel/5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <EventsSection />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <TestimonialsSection />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <CTASection onNavigate={onNavigate} />
      </motion.div>
    </motion.div>
  );
}

// Placeholder pour les autres composants (ils seront implémentés selon les besoins)
export function RegistrationFlow({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    experience: "",
    instruments: [] as string[],
    goals: "",
    availability: "",
    format: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleInstrumentToggle = (instrument: string) => {
    const newInstruments = formData.instruments.includes(
      instrument,
    )
      ? formData.instruments.filter((i) => i !== instrument)
      : [...formData.instruments, instrument];

    setFormData({
      ...formData,
      instruments: newInstruments,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulation d'inscription
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsComplete(true);
  };

  const nextStep = () => {
    if (step < 2) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-gradient-to-br from-turquoise/10 to-orange/10 flex items-center justify-center py-20"
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-2xl mx-auto text-center bg-white p-12 rounded-2xl shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-8xl mb-6">🎉</div>
            <h1 className="text-4xl text-gray-900 mb-6">
              Bienvenue chez{" "}
              <span className="text-turquoise">Dimouzika</span>{" "}
              !
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Votre inscription a été confirmée avec succès !
              Vous pouvez maintenant accéder à tous nos cours et
              commencer votre parcours musical.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-turquoise/10 p-4 rounded-xl">
                <div className="text-2xl mb-2">🎵</div>
                <div className="text-turquoise">
                  Cours Illimités
                </div>
                <div className="text-sm text-gray-600">
                  Accès à tous nos cours
                </div>
              </div>
              <div className="bg-orange/10 p-4 rounded-xl">
                <div className="text-2xl mb-2">👨‍🏫</div>
                <div className="text-orange">
                  Professeurs Experts
                </div>
                <div className="text-sm text-gray-600">
                  15 professionnels à votre service
                </div>
              </div>
              <div className="bg-bleu-ciel/10 p-4 rounded-xl">
                <div className="text-2xl mb-2">💻</div>
                <div className="text-bleu-ciel">
                  Multi-Format
                </div>
                <div className="text-sm text-gray-600">
                  Présentiel, visio, vidéos
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate("dashboard")}
                className="bg-gradient-to-r from-turquoise to-bleu-ciel text-white px-8 py-3 rounded-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105"
              >
                Accéder à mon espace
              </button>
              <button
                onClick={() => onNavigate("courses")}
                className="border-2 border-turquoise text-turquoise px-8 py-3 rounded-xl hover:bg-turquoise hover:text-white transition-all duration-300"
              >
                Découvrir les cours
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-turquoise/5 to-orange/5 py-20"
    >
      <div className="container mx-auto px-4">
        {/* Le reste du code de RegistrationFlow reste identique */}
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-6">
            Rejoignez{" "}
            <span className="text-turquoise">Dimouzika</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Inscription 100% gratuite - Accès immédiat à tous
            nos cours
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between mb-2">
              <span
                className={`text-sm ${step >= 1 ? "text-turquoise" : "text-gray-400"}`}
              >
                Informations
              </span>
              <span
                className={`text-sm ${step >= 2 ? "text-turquoise" : "text-gray-400"}`}
              >
                Confirmation
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-turquoise to-bleu-ciel h-2 rounded-full transition-all duration-500"
                style={{ width: `${(step / 2) * 100}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <h2 className="text-2xl text-gray-900 mb-6">
                  Vos informations personnelles
                </h2>

                {/* Nom et Prénom */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                {/* Email et Téléphone */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                      placeholder="+216 XX XXX XXX"
                    />
                  </div>
                </div>

                {/* Date de naissance et Expérience */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Date de naissance
                    </label>
                    <input
                      type="date"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">
                      Niveau d'expérience
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                    >
                      <option value="">Sélectionner</option>
                      <option value="debutant">
                        Débutant complet
                      </option>
                      <option value="initie">
                        Quelques notions
                      </option>
                      <option value="intermediaire">
                        Niveau intermédiaire
                      </option>
                      <option value="avance">
                        Niveau avancé
                      </option>
                    </select>
                  </div>
                </div>

                {/* Instruments d'intérêt */}
                <div>
                  <label className="block text-gray-700 mb-4">
                    Instruments qui vous intéressent
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      "Piano",
                      "Guitare",
                      "Violon",
                      "Batterie",
                      "Chant",
                      "Saxophone",
                      "Flûte",
                      "Autre",
                    ].map((instrument) => (
                      <button
                        key={instrument}
                        type="button"
                        onClick={() =>
                          handleInstrumentToggle(instrument)
                        }
                        className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                          formData.instruments.includes(
                            instrument,
                          )
                            ? "border-turquoise bg-turquoise/10 text-turquoise"
                            : "border-gray-300 hover:border-turquoise hover:bg-turquoise/5"
                        }`}
                      >
                        {instrument}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="bg-turquoise text-white px-8 py-3 rounded-xl hover:bg-turquoise/90 transition-all duration-300"
                  >
                    Suivant →
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <h2 className="text-2xl text-gray-900 mb-6">
                  Préférences de cours
                </h2>

                {/* Objectifs */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Vos objectifs musicaux
                  </label>
                  <textarea
                    name="goals"
                    value={formData.goals}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent resize-none"
                    placeholder="Qu'aimeriez-vous accomplir avec la musique ?"
                  />
                </div>

                {/* Format préféré */}
                <div>
                  <label className="block text-gray-700 mb-4">
                    Format de cours préféré
                  </label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      {
                        id: "presentiel",
                        label: "Présentiel",
                        icon: "🏢",
                        desc: "Dans nos locaux",
                      },
                      {
                        id: "visio",
                        label: "Visioconférence",
                        icon: "💻",
                        desc: "En ligne via Zoom",
                      },
                      {
                        id: "mixte",
                        label: "Mixte",
                        icon: "🔄",
                        desc: "Combinaison des deux",
                      },
                    ].map((format) => (
                      <button
                        key={format.id}
                        type="button"
                        onClick={() =>
                          setFormData({
                            ...formData,
                            format: format.id,
                          })
                        }
                        className={`p-4 rounded-xl border-2 transition-all duration-300 text-center ${
                          formData.format === format.id
                            ? "border-turquoise bg-turquoise/10 text-turquoise"
                            : "border-gray-300 hover:border-turquoise hover:bg-turquoise/5"
                        }`}
                      >
                        <div className="text-3xl mb-2">
                          {format.icon}
                        </div>
                        <div className="text-lg mb-1">
                          {format.label}
                        </div>
                        <div className="text-sm text-gray-600">
                          {format.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Disponibilités */}
                <div>
                  <label className="block text-gray-700 mb-2">
                    Créneaux préférés
                  </label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent"
                  >
                    <option value="">Sélectionner</option>
                    <option value="matin">
                      Matin (9h-12h)
                    </option>
                    <option value="apres-midi">
                      Après-midi (14h-17h)
                    </option>
                    <option value="soir">Soir (18h-20h)</option>
                    <option value="weekend">Weekend</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                {/* Résumé */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg text-gray-900 mb-4">
                    Récapitulatif
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">
                        Nom complet
                      </div>
                      <div className="text-turquoise">
                        {formData.firstName} {formData.lastName}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">Email</div>
                      <div className="text-turquoise">
                        {formData.email}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">
                        Expérience
                      </div>
                      <div className="text-turquoise">
                        {formData.experience || "Non spécifié"}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">
                        Format
                      </div>
                      <div className="text-turquoise">
                        {formData.format || "Non spécifié"}
                      </div>
                    </div>
                    {formData.instruments.length > 0 && (
                      <div className="md:col-span-2">
                        <div className="text-gray-600 mb-1">
                          Instruments
                        </div>
                        <div className="text-turquoise">
                          {formData.instruments.join(", ")}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="border-2 border-gray-300 text-gray-600 px-8 py-3 rounded-xl hover:border-turquoise hover:text-turquoise transition-all duration-300"
                  >
                    ← Retour
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-turquoise to-bleu-ciel text-white px-10 py-3 rounded-xl hover:opacity-90 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Inscription...
                      </>
                    ) : (
                      <>
                        Confirmer l'inscription
                        <span>🎉</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Avantages */}
        <motion.div
          className="mt-16 grid md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            {
              icon: "🆓",
              title: "100% Gratuit",
              desc: "Aucun frais d'inscription",
            },
            {
              icon: "⚡",
              title: "Accès Immédiat",
              desc: "Commencez tout de suite",
            },
            {
              icon: "🎯",
              title: "Personnalisé",
              desc: "Cours adaptés à votre niveau",
            },
            {
              icon: "🌟",
              title: "Qualité Premium",
              desc: "Professeurs certifiés",
            },
          ].map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg text-center"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl mb-3">
                {benefit.icon}
              </div>
              <h3 className="text-lg text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

// Placeholder pour les autres composants
export function CoursesPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Nos Cours
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Page des cours en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function OnlineCoursesPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Cours en Ligne
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Plateforme e-learning en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function TeacherSignInPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Espace Enseignant
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Page de connexion enseignant en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function ConnexionPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [showResetPassword, setShowResetPassword] =
    useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState<string | null>(null);

  const { login, isLoading } = useAuth();
  const { addNotification } = useNotifications();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Reset des messages d'erreur lors de la saisie
    if (loginError) setLoginError(null);
    if (loginSuccess) setLoginSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSuccess(null);

    if (!formData.email || !formData.password) {
      setLoginError("Veuillez remplir tous les champs.");
      return;
    }

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        setLoginSuccess(result.message);
        addNotification({
          type: "success",
          message: "Connexion réussie !",
          duration: 3000,
        });
        
        // Redirection vers le dashboard après un court délai
        setTimeout(() => {
          onNavigate("dashboard");
        }, 1500);
      } else {
        setLoginError(result.message);
        addNotification({
          type: "error",
          message: "Échec de la connexion",
          duration: 3000,
        });
      }
    } catch (error) {
      setLoginError("Une erreur technique s'est produite. Veuillez réessayer.");
      addNotification({
        type: "error",
        message: "Erreur technique",
        duration: 3000,
      });
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email) {
      setLoginError("Veuillez saisir votre adresse email.");
      return;
    }

    // Simulation d'envoi d'email de réinitialisation
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setShowResetPassword(false);
    setLoginSuccess("Un email de réinitialisation a été envoyé à votre adresse.");
    addNotification({
      type: "info",
      message: "Email de réinitialisation envoyé",
      duration: 4000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-turquoise/5 to-orange/5 py-20"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl text-gray-900 mb-4">
              Connexion à{" "}
              <span className="text-turquoise">Dimouzika</span>
            </h1>
            <p className="text-gray-600">
              Accédez à votre espace personnel et continuez
              votre apprentissage
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {!showResetPassword ? (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Messages d'état */}
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl"
                  >
                    <div className="whitespace-pre-line text-sm">
                      {loginError}
                    </div>
                  </motion.div>
                )}

                {loginSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-green-500">✅</span>
                      <span className="text-sm">{loginSuccess}</span>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 mb-2"
                  >
                    Adresse email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent transition-all duration-300 ${
                      loginError ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="votre@email.com"
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-gray-700 mb-2"
                  >
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent transition-all duration-300 ${
                      loginError ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Votre mot de passe"
                    disabled={isLoading}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="mr-2 rounded text-turquoise focus:ring-turquoise"
                      disabled={isLoading}
                    />
                    <span className="text-sm text-gray-600">
                      Se souvenir de moi
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowResetPassword(true)}
                    className="text-sm text-turquoise hover:text-turquoise/80 transition-colors duration-300"
                    disabled={isLoading}
                  >
                    Mot de passe oublié ?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || loginSuccess !== null}
                  className="w-full bg-gradient-to-r from-turquoise to-bleu-ciel text-white py-3 px-6 rounded-xl hover:opacity-90 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Connexion en cours...
                    </>
                  ) : loginSuccess ? (
                    <>
                      <span className="text-green-200">✅</span>
                      Connexion réussie
                    </>
                  ) : (
                    <>
                      Se connecter
                      <span>→</span>
                    </>
                  )}
                </button>

                {/* Comptes de test */}
                <div className="bg-gray-50 p-4 rounded-xl border">
                  <h4 className="text-sm text-gray-700 mb-3 flex items-center gap-2">
                    <span>🧪</span>
                    Comptes de test disponibles :
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">👨‍🎓 Étudiant :</span>
                      <code className="bg-white px-2 py-1 rounded text-turquoise">test@dimouzika.tn / test123</code>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">👩‍🏫 Professeur :</span>
                      <code className="bg-white px-2 py-1 rounded text-orange">sarah@dimouzika.tn / demo123</code>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">👨‍💼 Admin :</span>
                      <code className="bg-white px-2 py-1 rounded text-bleu-ciel">admin@dimouzika.tn / admin123</code>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-gray-600 mb-4">
                    Vous n'avez pas encore de compte ?
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate("register")}
                    className="text-turquoise hover:text-turquoise/80 transition-colors duration-300"
                    disabled={isLoading}
                  >
                    S'inscrire gratuitement
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">🔑</div>
                  <h2 className="text-2xl text-gray-900 mb-2">
                    Mot de passe oublié
                  </h2>
                  <p className="text-gray-600">
                    Saisissez votre email pour recevoir un lien
                    de réinitialisation
                  </p>
                </div>

                <form
                  onSubmit={handleResetPassword}
                  className="space-y-6"
                >
                  <div>
                    <label
                      htmlFor="resetEmail"
                      className="block text-gray-700 mb-2"
                    >
                      Adresse email
                    </label>
                    <input
                      type="email"
                      id="resetEmail"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-turquoise focus:border-transparent transition-all duration-300"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setShowResetPassword(false)
                      }
                      className="flex-1 border-2 border-gray-300 text-gray-600 py-3 px-6 rounded-xl hover:border-turquoise hover:text-turquoise transition-all duration-300"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 bg-turquoise text-white py-3 px-6 rounded-xl hover:bg-turquoise/90 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                          Envoi...
                        </>
                      ) : (
                        "Envoyer"
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function ContactPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Contact
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Page de contact en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          À Propos
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Page à propos en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function BlogPage({
  onNavigate,
}: {
  onNavigate: (page: Page, postId?: string) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Blog
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Blog en cours de développement
        </p>
        <button
          onClick={() => onNavigate("home")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour à l'accueil
        </button>
      </div>
    </section>
  );
}

export function BlogPostPage({
  postId,
  onNavigate,
}: {
  postId: string | null;
  onNavigate: (page: Page, postId?: string) => void;
}) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl text-gray-900 mb-8">
          Article de Blog
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Article {postId} en cours de développement
        </p>
        <button
          onClick={() => onNavigate("blog")}
          className="bg-turquoise text-white px-8 py-3 rounded-lg"
        >
          Retour au blog
        </button>
      </div>
    </section>
  );
}

export function DashboardPage({
  onNavigate,
}: {
  onNavigate: (page: Page) => void;
}) {
  const { user, logout } = useAuth();
  const { addNotification } = useNotifications();

  const handleLogout = () => {
    logout();
    addNotification({
      type: "info",
      message: "Vous avez été déconnecté avec succès",
      duration: 3000,
    });
    onNavigate("home");
  };

  if (!user) {
    return (
      <motion.section
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🔒</div>
          <h1 className="text-4xl text-gray-900 mb-8">
            Accès restreint
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Vous devez être connecté pour accéder à cette page.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => onNavigate("connexion")}
              className="bg-turquoise text-white px-8 py-3 rounded-xl hover:bg-turquoise/90 transition-all duration-300"
            >
              Se connecter
            </button>
            <button
              onClick={() => onNavigate("home")}
              className="border-2 border-turquoise text-turquoise px-8 py-3 rounded-xl hover:bg-turquoise hover:text-white transition-all duration-300"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-turquoise/5 to-orange/5"
    >
      {/* Header Dashboard */}
      <section className="bg-white shadow-sm py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl text-gray-900 mb-2">
                Bienvenue, <span className="text-turquoise">{user.firstName}</span> ! 🎵
              </h1>
              <p className="text-gray-600">
                Tableau de bord - {user.userType === 'student' ? 'Élève' : user.userType === 'teacher' ? 'Professeur' : 'Administrateur'}
              </p>
            </motion.div>

            <motion.button
              onClick={handleLogout}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🚪</span>
              Déconnexion
            </motion.button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl text-gray-900 mb-4">
              Dashboard utilisateur connecté
            </h2>
            <p className="text-gray-600 mb-8">
              Bonjour {user.firstName} {user.lastName} ({user.email})
            </p>
            <p className="text-gray-600 mb-8">
              Type de compte: {user.userType === 'student' ? 'Élève' : user.userType === 'teacher' ? 'Professeur' : 'Administrateur'}
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <button
                onClick={() => onNavigate("courses")}
                className="bg-turquoise text-white p-6 rounded-xl hover:bg-turquoise/90 transition-all duration-300"
              >
                <div className="text-3xl mb-2">📚</div>
                <h3 className="text-lg mb-2">Mes Cours</h3>
                <p className="text-sm opacity-90">Explorer le catalogue</p>
              </button>
              
              <button
                onClick={() => onNavigate("onlineCourses")}
                className="bg-orange text-white p-6 rounded-xl hover:bg-orange/90 transition-all duration-300"
              >
                <div className="text-3xl mb-2">💻</div>
                <h3 className="text-lg mb-2">Cours en ligne</h3>
                <p className="text-sm opacity-90">Apprendre à distance</p>
              </button>

              <button
                onClick={() => onNavigate("contact")}
                className="bg-bleu-ciel text-white p-6 rounded-xl hover:bg-bleu-ciel/90 transition-all duration-300"
              >
                <div className="text-3xl mb-2">📞</div>
                <h3 className="text-lg mb-2">Support</h3>
                <p className="text-sm opacity-90">Besoin d'aide ?</p>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}