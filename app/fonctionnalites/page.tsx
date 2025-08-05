
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';

export default function Fonctionnalites() {
  const [activeTab, setActiveTab] = useState('planning');
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const modules = [
    {
      id: 'planning',
      title: 'Planning',
      icon: 'ri-calendar-2-line',
      sections: [
        {
          title: 'Planification par glisser-déposer',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Planification par
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-1" style={{ backgroundColor: '#0066cc' }}>
                  glisser-déposer
                </span>
              </span>
            </h3>
          ),
          text: 'Organisez vos plannings en un éclair : déplacez vos blocs horaires d\'un simple glissement sur le calendrier. L\'outil calcule automatiquement la durée, contrôle les règles légales et rééquilibre vos équipes en temps réel. Dites adieu aux heures perdues sur Excel — votre planning prend forme comme un véritable puzzle interactif.',
          image: 'https://public.readdy.ai/ai/img_res/064c5a34-4bb2-4008-946e-b7710ee382a0.png'
        },
        {
          title: 'Planification en temps réel',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Planification en
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700 animate-pulse"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:-rotate-1" style={{ backgroundColor: '#0066cc' }}>
                  temps réel
                </span>
              </span>
            </h3>
          ),
          text: 'Visualisez vos horaires en direct, signalez les conflits et ajustez vos équipes en un éclair. Notifications intégrées et création de créneaux simplifiée pour un planning sans accrocs.',
          image: 'https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/8af2329d6d67298c52e539573810ea63.png'
        }
      ]
    },
    {
      id: 'absences',
      title: 'Gestion des absences',
      icon: 'ri-calendar-event-line',
      sections: [
        {
          title: 'Demandes simplifiées',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Demandes
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-2 animate-bounce" style={{ backgroundColor: '#0066cc' }}>
                simplifiées
              </span>
              </span>
            </h3>
          ),
          text: 'Vos employés adorent cette fonctionnalité ! 2 taps sur leur phone et hop, la demande de congé part. Vous recevez une notif, approuvez d\'un geste, et le planning se met à jour tout seul. Plus de paperasse, plus d\'oublis - que du bonheur digital.',
          image: 'https://readdy.ai/api/search-image?query=Ultra%20modern%20leave%20request%20interface%20with%20floating%20form%20elements%2C%20gradient%20backgrounds%2C%20glass%20morphism%20effects%2C%20contemporary%20mobile-first%20design%2C%20vibrant%20purple%20and%20blue%20color%20scheme%2C%20sleek%20UI%20components%2C%20modern%20typography%2C%20clean%20minimalist%20layout%20with%20smooth%20animations%2C%20stylish%20HR%20application%20interface%2C%20futuristic%20design%20aesthetics&width=600&height=400&seq=modern-absences-1&orientation=landscape'
        },
        {
          title: 'Suivi en temps réel',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Suivi en
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:-rotate-2" style={{ backgroundColor: '#0066cc' }}>
                  <span className="animate-pulse">temps réel</span>
                </span>
              </span>
            </h3>
          ),
          text: 'Anticipez comme un chef ! Notre dashboard magique vous montre qui part quand, qui revient, et qui pourrait craquer. L\'IA prédit même les périodes de rush d\'absences pour que vous puissiez recruter des intérimaires avant la galère.',
          image: 'https://readdy.ai/api/search-image?query=Modern%20real-time%20absence%20tracking%20dashboard%20with%20dynamic%20charts%2C%20floating%20widgets%2C%20gradient%20backgrounds%2C%20contemporary%20data%20visualization%2C%20vibrant%20color%20scheme%2C%20sleek%20interface%20design%2C%20futuristic%20HR%20analytics%2C%20glass%20morphism%20effects%2C%20modern%20typography%2C%20clean%20minimalist%20aesthetic%20with%20smooth%20animations%20and%20stylish%20components&width=600&height=400&seq=modern-absences-2&orientation=landscape'
        }
      ]
    },
    {
      id: 'badgeuse',
      title: 'Badgeuse',
      icon: 'ri-qr-code-line',
      sections: [
        {
          title: 'Pointage simple et rapide',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Pointage
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-1" style={{ backgroundColor: '#0066cc' }}>
                simple
              </span>
              </span>
              <span className="inline-block transform transition-all duration-700 hover:scale-105 ml-2">
                et
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:-rotate-1 animate-pulse" style={{ backgroundColor: '#0066cc' }}>
                  rapide
                </span>
              </span>
            </h3>
          ),
          text: 'Révolutionnez l\'arrivée au boulot ! Vos équipes scannent un QR code ou touchent leur badge NFC. 0,3 seconde chrono et c\'est fait. L\'app reconnaît même les visages pour les plus tech. Fini les queues devant la pointeuse vintage.',
          image: 'https://readdy.ai/api/search-image?query=Ultra%20modern%20time%20clock%20interface%20with%20holographic%20QR%20code%20scanner%2C%20futuristic%20mobile%20app%20design%2C%20vibrant%20gradient%20backgrounds%2C%20floating%20UI%20elements%2C%20contemporary%20digital%20clock%20display%2C%20sleek%20purple%20and%20blue%20color%20scheme%2C%20glass%20morphism%20effects%2C%20modern%20typography%2C%20stylish%20check-in%20system%20with%20smooth%20animations%2C%20futuristic%20mobile%20application%20aesthetics%2C%20clean%20minimalist%20design&width=600&height=400&seq=modern-badgeuse-1&orientation=landscape'
        },
        {
          title: 'Gestion des heures',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Gestion des
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-2" style={{ backgroundColor: '#0066cc' }}>
                  <span className="animate-bounce">heures</span>
                </span>
              </span>
            </h3>
          ),
          text: 'Laissez l\'IA faire le sale boulot ! Elle compte les heures, détecte les heures sup\', calcule les primes et prépare la paie. Même les arrondis bizarres de votre convention collective, elle gère. Vous, vous n\'avez plus qu\'à valider d\'un clic.',
          image: 'https://readdy.ai/api/search-image?query=Modern%20time%20tracking%20dashboard%20with%20elegant%20charts%20and%20graphs%2C%20floating%20data%20cards%2C%20gradient%20backgrounds%2C%20contemporary%20analytics%20interface%2C%20vibrant%20color%20palette%2C%20sleek%20UI%20design%2C%20futuristic%20HR%20timesheet%20visualization%2C%20glass%20morphism%20effects%2C%20modern%20typography%2C%20clean%20professional%20aesthetic%20with%20smooth%20animations%20and%20stylish%20components&width=600&height=400&seq=modern-badgeuse-2&orientation=landscape'
        }
      ]
    },
    {
      id: 'pilotage',
      title: 'Pilotage',
      icon: 'ri-dashboard-line',
      sections: [
        {
          title: 'Tableaux de bord personnalisés',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Tableaux de bord
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:-rotate-1 animate-pulse" style={{ backgroundColor: '#0066cc' }}>
                  personnalisés
                </span>
              </span>
            </h3>
          ),
          text: 'Votre cockpit de pilotage sur-mesure ! Glissez-déposez vos KPIs favoris, choisissez vos couleurs, vos graphiques. L\'écran s\'adapte à votre rythme : alertes le matin, synthèse le soir. C\'est vous le patron de vos données.',
          image: 'https://readdy.ai/api/search-image?query=Ultra%20modern%20customizable%20dashboard%20with%20floating%20KPI%20widgets%2C%20vibrant%20gradient%20backgrounds%2C%20contemporary%20data%20visualization%2C%20sleek%20charts%20and%20graphs%2C%20futuristic%20business%20intelligence%20interface%2C%20purple%20and%20blue%20color%20scheme%2C%20glass%20morphism%20effects%2C%20modern%20typography%2C%20clean%20minimalist%20design%20with%20smooth%20animations%20and%20premium%20aesthetics&width=600&height=400&seq=modern-pilotage-1&orientation=landscape'
        },
        {
          title: 'Rapports avancés',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Rapports
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-2" style={{ backgroundColor: '#0066cc' }}>
                  <span className="animate-bounce">avancés</span>
                </span>
              </span>
            </h3>
          ),
          text: 'Des rapports qui impressionnent ! L\'IA analyse vos données et génère des insights bluffants. "Attention, Marie risque un burn-out" ou "Votre productivité explose le jeudi". Export en 1 clic vers Excel ou PowerPoint. Vos présentations n\'auront jamais été aussi percutantes.',
          image: 'https://readdy.ai/api/search-image?query=Modern%20advanced%20reporting%20interface%20with%20elegant%20analytics%20charts%2C%20floating%20report%20cards%2C%20gradient%20backgrounds%2C%20contemporary%20data%20visualization%2C%20vibrant%20color%20palette%2C%20sleek%20UI%20design%2C%20futuristic%20business%20intelligence%20dashboard%2C%20glass%20morphism%20effects%2C%20modern%20typography%2C%20clean%20professional%20aesthetic%20with%20smooth%20animations%20and%20stylish%20components&width=600&height=400&seq=modern-pilotage-2&orientation=landscape'
        }
      ]
    },
    {
      id: 'mobile',
      title: 'App Mobile',
      icon: 'ri-smartphone-line',
      sections: [
        {
          title: 'Application native',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Application
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:-rotate-2 animate-pulse" style={{ backgroundColor: '#0066cc' }}>
                  native
                </span>
              </span>
            </h3>
          ),
          text: 'L\'app qui cartonne ! Interface fluide comme Instagram, rapide comme TikTok, utile comme WhatsApp. Vos équipes l\'adoptent instantanément. Notifications push intelligentes, mode sombre, widgets iOS... On a pensé à tout pour que ce soit un plaisir à utiliser.',
          image: 'https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/79bc32abca137e66cedcff2e4126314d.png'
        },
        {
          title: 'Fonctionnalités nomades',
          titleAnimated: (
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Fonctionnalités
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-1" style={{ backgroundColor: '#0066cc' }}>
                  <span className="animate-bounce">nomades</span>
                </span>
              </span>
            </h3>
          ),
          text: 'Partout, tout le temps, sans galère ! Pointage GPS pour les chantiers, photos de congés maladie, chat équipe avec emojis, planning en mode hors-ligne... L\'app suit vos équipes mobiles et synchronise tout automatiquement. La liberté totale !',
          image: 'https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/5ffde9d86d53214073a2c261ccd79435.png'
        }
      ]
    }
  ];

  const scrollToSection = (moduleId: string) => {
    setActiveTab(moduleId);
    const element = document.getElementById(moduleId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Mobile Responsive */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-8 sm:py-12 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center bg-blue-100 rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4">
              <i className="ri-sparkle-line text-blue-600 mr-2"></i>
              <span className="text-xs sm:text-sm font-semibold" style={{ color: '#0066cc' }}>
                5 modules révolutionnaires
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
              Nos modules
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-4xl mx-auto mb-4 sm:mb-6 leading-relaxed px-4">
              Gagnez en agilité : modules 100 % configurables, prise en main immédiate et tableaux de bord en temps réel. Tout l\'essentiel pour piloter vos RH simplement.
            </p>

            {/* Enhanced CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4 sm:mb-6 px-4">
              <div className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full border-2 border-blue-600">
                <span className="font-bold text-sm sm:text-base">
                  Essai gratuit de 14 jours - Aucune carte de crédit requise
                </span>
              </div>
            </div>

            {/* Interactive Preview - Mobile Responsive */}
            <div className="relative max-w-4xl mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-6 shadow-xl">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="flex space-x-1 sm:space-x-2">
                    <div className="w-2 sm:w-3 h-2 sm:h-3 bg-red-400 rounded-full"></div>
                    <div className="w-2 sm:w-3 h-2 sm:h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-2 sm:w-3 h-2 sm:h-3 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4">
                  {modules.map((module, index) => (
                    <div
                      key={module.id}
                      className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl sm:rounded-2xl p-2 sm:p-4 hover:from-blue-50 hover:to-blue-50 transition-all duration-300 cursor-pointer border hover:border-blue-200"
                      onClick={() => scrollToSection(module.id)}
                    >
                      <div className={`w-6 sm:w-10 h-6 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300`} style={{ background: `linear-gradient(135deg, #0066cc, #0066cc)` }}>
                        <i className={`${module.icon} text-white text-sm sm:text-lg`}></i>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-xs sm:text-sm leading-tight">{module.title}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Fixed Navigation - Mobile Responsive */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-2 sm:py-4">
            <div className="flex bg-gray-100/80 backdrop-blur-sm rounded-full p-1 space-x-1 shadow-lg border border-gray-200/50 overflow-x-auto">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => scrollToSection(module.id)}
                  className={`px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center space-x-1 sm:space-x-2 ${activeTab === module.id ? 'text-white shadow-lg transform scale-105' : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
                    }`}
                  style={activeTab === module.id ? { background: `linear-gradient(to right, #0066cc, #0066cc)` } : {}}
                >
                  <i className={`${module.icon} text-xs sm:text-sm`}></i>
                  <span className="hidden sm:inline">{module.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections - Mobile Responsive */}
      <div className="relative">
        {modules.map((module, moduleIndex) => (
          <div key={module.id}>
            <section
              id={module.id}
              className={`relative ${moduleIndex % 2 === 0 ? 'bg-white' : 'bg-gradient-to-br from-blue-50 to-blue-50'} py-8 sm:py-16`}
            >
              {/* Background Elements */}
              <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-20 ${moduleIndex % 2 === 0 ? 'right-10' : 'left-10'} w-32 sm:w-64 h-32 sm:h-64 bg-blue-400/5 rounded-full blur-3xl`}></div>
                <div className={`absolute bottom-20 ${moduleIndex % 2 === 0 ? 'left-10' : 'right-10'} w-48 sm:w-80 h-48 sm:h-80 bg-blue-400/5 rounded-full blur-3xl`}></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-8 sm:mb-12" data-animate id={`${module.id}-header`}>
                  <div className={`inline-flex items-center justify-center w-12 sm:w-16 h-12 sm:h-16 rounded-2xl sm:rounded-3xl mb-4 shadow-2xl transform transition-all duration-700 ${isVisible[`${module.id}-header`] ? 'scale-100 rotate-0' : 'scale-50 rotate-180'}`} style={{ background: `linear-gradient(135deg, #0066cc, #0066cc)` }}>
                    <i className={`${module.icon} text-lg sm:text-2xl text-white`}></i>
                  </div>
                  <h2 className={`text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 transform transition-all duration-700 delay-200 ${isVisible[`${module.id}-header`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    {module.title}
                  </h2>
                  <div className={`w-16 sm:w-24 h-1 rounded-full mx-auto transform transition-all duration-700 delay-400 ${isVisible[`${module.id}-header`] ? 'scale-x-100' : 'scale-x-0'}`} style={{ background: `linear-gradient(to right, #0066cc, #0066cc)` }}></div>
                </div>

                <div className="space-y-12 sm:space-y-20">
                  {module.sections.map((section, index) => (
                    <div
                      key={index}
                      className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-6 sm:gap-12`}
                      data-animate
                      id={`${module.id}-section-${index}`}
                    >
                      <div className={`flex-1 transform transition-all duration-700 ${isVisible[`${module.id}-section-${index}`] ? 'translate-x-0 opacity-100' : index % 2 === 0 ? '-translate-x-10 opacity-0' : 'translate-x-10 opacity-0'}`}>
                        <div className="p-3 sm:p-6">
                          {section.titleAnimated}
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            {section.text}
                          </p>
                        </div>
                      </div>
                      <div className={`flex-1 relative transform transition-all duration-700 delay-300 ${isVisible[`${module.id}-section-${index}`] ? 'translate-x-0 opacity-100' : index % 2 === 0 ? 'translate-x-10 opacity-0' : '-translate-x-10 opacity-0'}`}>
                        <div className="relative group">
                          <img
                            src={section.image}
                            alt={section.title}
                            className="relative w-full h-auto rounded-2xl object-cover transform group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ))}
      </div>

      {/* Enhanced CTA Section - Mobile Responsive */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-blue-900 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 sm:w-96 h-64 sm:h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 sm:w-80 h-48 sm:h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              <span className="inline-block transform transition-all duration-700 hover:scale-105">
                Prêt à révolutionner votre
              </span>
              <span className="relative inline-block ml-2 group">
                <span className="absolute -inset-2 bg-gradient-to-r from-white/20 to-white/40 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-700"></span>
                <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-lg shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-1 animate-pulse" style={{ backgroundColor: '#0066cc' }}>
                  RH ?
                </span>
              </span>
            </h2>
            <p className="text-base sm:text-lg mb-6 sm:mb-8 text-white/90 leading-relaxed px-4">
              Rejoignez les entreprises qui ont choisi la simplicité et l\'efficacité.
              Votre équipe va adorer cette transformation digitale !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
              <button className="px-6 sm:px-8 py-3 sm:py-4 text-white rounded-full font-semibold text-base sm:text-lg shadow-2xl transition-all duration-300 transform hover:scale-105 whitespace-nowrap cursor-pointer" style={{ background: `linear-gradient(to right, #0066cc, #0066cc)` }}>
                Démarrer mon essai gratuit
              </button>
              <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 text-white rounded-full hover:bg-white/10 font-semibold text-base sm:text-lg backdrop-blur-sm transition-all duration-300 hover:border-white/50 whitespace-nowrap cursor-pointer">
                Voir une démo live
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
