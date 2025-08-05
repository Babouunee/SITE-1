
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import Link from 'next/link';

export default function PourQui() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedSector, setSelectedSector] = useState<any>(null);

  const sectors = [
    {
      title: "Grande Distribution",
      subtitle: "Retail & Supermarchés",
      description: "Orchestrez vos équipes avec fluidité. Plannings optimisés, gestion des pics d'affluence et suivi des heures simplifié.",
      icon: "ri-store-3-line",
      gradient: "from-purple-500 to-pink-500",
      features: ["Plannings optimisés", "Gestion mobile", "Conformité 100%"],
      image: "https://readdy.ai/api/search-image?query=Ultra%20modern%20supermarket%20with%20holographic%20displays%2C%20futuristic%20retail%20technology%2C%20sleek%20minimalist%20design%2C%20advanced%20point%20of%20sale%20systems%2C%20clean%20white%20and%20blue%20lighting%2C%20professional%20staff%20with%20modern%20uniforms&width=400&height=250&seq=future-retail&orientation=landscape",
      solutions: [
        "Gestion des équipes caissiers/hôtesses",
        "Optimisation des horaires selon l'affluence",
        "Respect des conventions collectives",
        "Suivi des heures supplémentaires",
        "Gestion des remplacements urgents"
      ]
    },
    {
      title: "Industrie",
      subtitle: "Manufacturing & Production",
      description: "Optimisez vos lignes de production. Gestion des équipes, plannings 3x8 et coordination des compétences techniques.",
      icon: "ri-settings-3-line",
      gradient: "from-blue-500 to-cyan-500",
      features: ["Production 24/7", "Sécurité renforcée", "Gestion documents"],
      image: "https://readdy.ai/api/search-image?query=Modern%20industrial%20manufacturing%20facility%20with%20advanced%20automation%2C%20robotic%20assembly%20lines%2C%20professional%20workers%20in%20safety%20equipment%2C%20high-tech%20production%20environment%2C%20contemporary%20factory%20design&width=400&height=250&seq=industrial-manufacturing&orientation=landscape",
      solutions: [
        "Plannings 3x8 automatisés",
        "Gestion des compétences techniques",
        "Suivi des habilitations sécurité",
        "Coordination multi-équipes",
        "Gestion de documents"
      ]
    },
    {
      title: "Collectivités",
      subtitle: "Mairies & Services publics",
      description: "Coordonnez vos services publics efficacement. Gestion des équipes municipales, astreintes et services citoyens.",
      icon: "ri-government-line",
      gradient: "from-green-500 to-emerald-500",
      features: ["Service public", "Transparence", "Conformité légale"],
      image: "https://readdy.ai/api/search-image?query=Modern%20city%20hall%20building%20with%20contemporary%20architecture%2C%20municipal%20services%2C%20professional%20civil%20servants%2C%20clean%20government%20office%20environment%2C%20public%20administration%20workspace&width=400&height=250&seq=city-hall&orientation=landscape",
      solutions: [
        "Gestion des astreintes",
        "Planification des services publics",
        "Suivi des agents municipaux",
        "Respect du statut public",
        "Application mobile dédiée"
      ]
    },
    {
      title: "Construction",
      subtitle: "BTP & Ingénierie",
      description: "Synchronisez vos chantiers en temps réel. Habilitations, sécurité et coordination multi-sites simplifiées.",
      icon: "ri-building-line",
      gradient: "from-orange-500 to-red-500",
      features: ["Géolocalisation", "Sécurité renforcée", "Multi-chantiers"],
      image: "https://readdy.ai/api/search-image?query=Modern%20construction%20site%20with%20advanced%20building%20technology%2C%20workers%20wearing%20high-tech%20safety%20equipment%2C%20contemporary%20architecture%20project%2C%20sleek%20building%20design%2C%20professional%20construction%20management&width=400&height=250&seq=construction&orientation=landscape",
      solutions: [
        "Gestion multi-chantiers",
        "Suivi des habilitations",
        "Pointage géolocalisé",
        "Coordination équipes mobiles",
        "Badgeuse mobile"
      ]
    }
  ];

  const handleExploreClick = (sector: any) => {
    setSelectedSector(sector);
    setShowModal(true);
  };

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CPO • Carrefour Digital",
      content: "SUITIME a révolutionné notre gestion RH. La solution nous fait économiser 35% sur les coûts de personnel grâce à l'optimisation des plannings.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20Asian%20business%20woman%20portrait%2C%20modern%20executive%20appearance%2C%20confident%20smile%2C%20contemporary%20office%20background%2C%20tech%20industry%20leader&width=80&height=80&seq=testimonial-sarah&orientation=squarish",
      rating: 5
    },
    {
      name: "Marc Dubois",
      role: "CTO • Doctolib",
      content: "Interface intuitive, performances exceptionnelles. Nos équipes ont adopté la solution en 48h grâce à l'application mobile.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20French%20business%20man%20portrait%2C%20technology%20executive%20appearance%2C%20friendly%20expression%2C%20modern%20startup%20office%20background%2C%20innovation%20leader&width=80&height=80&seq=testimonial-marc&orientation=squarish",
      rating: 5
    },
    {
      name: "Elena Rodriguez",
      role: "HRD • Bouygues",
      content: "La gestion des chantiers n'a jamais été aussi fluide avec la badgeuse mobile et le suivi des heures. ROI positif dès le premier mois.",
      avatar: "https://readdy.ai/api/search-image?query=Professional%20Hispanic%20business%20woman%20portrait%2C%20construction%20industry%20executive%2C%20professional%20attire%2C%20confident%20leadership%20appearance%2C%20modern%20corporate%20background&width=80&height=80&seq=testimonial-elena&orientation=squarish",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Mobile Responsive */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Pour qui ?
              <span className="block text-blue-600">SUITIME</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              SUITIME s'adapte à votre secteur avec une technologie de pointe
              et une expérience utilisateur repensée pour 2024.
            </p>

            {/* Enhanced CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4 sm:mb-6 px-4">
              <div className="inline-flex items-center bg-blue-100 rounded-full px-4 sm:px-6 py-2 sm:py-3">
                <i className="ri-sparkle-line text-blue-600 mr-2"></i>
                <span className="text-xs sm:text-sm font-semibold" style={{ color: '#0066cc' }}>Essai gratuit de 14 jours - Aucune carte de crédit requise</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sectors - Mobile Grid */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              Secteurs d'expertise
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Une approche sur-mesure pour chaque industrie
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {sectors.map((sector, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl bg-white border border-gray-200 transition-all duration-500 hover:shadow-xl hover:scale-105 cursor-pointer ${
                  hoveredCard === index ? 'shadow-xl scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${sector.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative p-4 sm:p-6">
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className={`inline-flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br ${sector.gradient} text-white shadow-lg`}>
                      <i className={`${sector.icon} text-base sm:text-lg`}></i>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2 sm:mb-3 uppercase tracking-wide">
                    {sector.subtitle}
                  </p>
                  <p className="text-gray-600 mb-3 sm:mb-4 leading-relaxed text-sm">
                    {sector.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3 sm:mb-4">
                    {sector.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border"
                      >
                        <i className="ri-check-line mr-1 text-green-500 text-xs"></i>
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="aspect-video rounded-xl overflow-hidden mb-3 sm:mb-4">
                    <img
                      src={sector.image}
                      alt={sector.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <button
                    onClick={() => handleExploreClick(sector)}
                    className={`w-full py-2 sm:py-3 bg-gradient-to-r ${sector.gradient} text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap cursor-pointer text-sm`}
                  >
                    Explorer cette solution
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal - Mobile Responsive */}
      {showModal && selectedSector && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="flex items-center">
                  <div className={`inline-flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br ${selectedSector.gradient} text-white shadow-lg mr-3 sm:mr-4`}>
                    <i className={`${selectedSector.icon} text-lg sm:text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{selectedSector.title}</h3>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">{selectedSector.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden mb-4 sm:mb-6">
                <img
                  src={selectedSector.image}
                  alt={selectedSector.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                {selectedSector.description}
              </p>

              <div className="mb-6 sm:mb-8">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                  Solutions spécialisées pour votre secteur :
                </h4>
                <div className="space-y-2 sm:space-y-3">
                  {selectedSector.solutions.map((solution: string, index: number) => (
                    <div key={index} className="flex items-start">
                      <i className="ri-check-line text-green-500 mr-2 sm:mr-3 mt-0.5 flex-shrink-0"></i>
                      <span className="text-gray-700 text-sm sm:text-base">{solution}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="flex-1 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 shadow-lg whitespace-nowrap text-center text-sm sm:text-base"
                >
                  Demander une démo
                </Link>
                <Link
                  href="/fonctionnalites"
                  className="flex-1 py-2 sm:py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 whitespace-nowrap text-center text-sm sm:text-base"
                >
                  Voir les fonctionnalités
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Stats - Mobile Responsive */}
      <section className="py-12 sm:py-20 bg-white relative overflow-hidden -mb-1">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50"></div>

        <svg
          className="absolute inset-0 w-full h-full object-cover"
          viewBox="0 0 1200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" patternUnits="userSpaceOnUse" width="20" height="20">
              <circle cx="10" cy="10" r="1" fill="#0066cc" opacity="0.1" />
            </pattern>
          </defs>
          <rect width="1200" height="400" fill="url(#dots)" />

          <circle cx="200" cy="100" r="80" fill="#0066cc" opacity="0.05" />
          <circle cx="1000" cy="300" r="120" fill="#0066cc" opacity="0.03" />
          <path d="M0,200 Q300,150 600,200 T1200,200" stroke="#0066cc" strokeWidth="2" fill="none" opacity="0.1" />
        </svg>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-200">
            <div className="inline-flex items-center bg-blue-50 rounded-full px-3 sm:px-4 py-1 sm:py-2 mb-4 sm:mb-6">
              <i className="ri-question-line text-blue-600 mr-2"></i>
              <span className="text-xs sm:text-sm font-medium text-blue-800">Secteur spécifique</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              Votre secteur d'activité n'y est pas ?
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              SUITIME s'adapte à tous les secteurs. Contactez-nous pour découvrir
              comment nous pouvons personnaliser notre solution pour votre entreprise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link
                href="/contact"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg whitespace-nowrap text-center text-sm sm:text-base"
              >
                Contactez-nous
              </Link>
              <button className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 whitespace-nowrap cursor-pointer text-sm sm:text-base">
                Voir tous les secteurs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Testimonials - Mobile Grid */}
      <section className="py-16 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Ils nous font confiance
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Découvrez pourquoi les leaders choisissent SUITIME
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4 sm:mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 sm:w-16 h-12 sm:h-16 rounded-full mr-3 sm:mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed text-sm sm:text-base">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern CTA - Mobile Responsive */}
      <section className="py-16 sm:py-32 text-white relative overflow-hidden" style={{ backgroundColor: '#0066cc' }}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'%3E%3C/path%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Prêt à transformer votre gestion RH ?
          </h2>
          <p className="text-lg sm:text-xl mb-8 sm:mb-12 text-white/90 px-4">
            Rejoignez plus de 500 entreprises qui ont fait confiance à SUITIME
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg text-base sm:text-lg whitespace-nowrap cursor-pointer">
              Essai gratuit 14 jours
            </button>
            <Link
              href="/contact"
              className="px-6 sm:px-8 py-3 sm:py-4 border border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm text-base sm:text-lg whitespace-nowrap text-center"
            >
              Planifier une démo
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
