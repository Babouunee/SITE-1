
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DemoForm from '@/components/ui/DemoForm';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Données des témoignages avec les vraies photos fournies
  const testimonials = [
    {
      name: "François-Xavier H.",
      role: "Adhérent Mr. Bricolage",
      content: "Depuis l'intégration de SUITIME, nous avons enfin pu structurer et optimiser l'organisation de notre magasin. L'outil s'est parfaitement adapté à notre mode de fonctionnement, offrant une prise en main rapide et un suivi en temps réel des plannings.",
      photo: "https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/c3e038467770b59cb442265ddd54b58a.jfif",
      company: "Mr. Bricolage",
      sector: "Retail"
    },
    {
      name: "Alexie T.",
      role: "Responsable RH, Mairie de Saint-Gence",
      content: "Voilà plusieurs mois que nous utilisons SUITIME, tant pour le service des écoles que pour le service technique. Grâce à sa flexibilité et son interface intuitive, nous planifions désormais les interventions et les remplacements en quelques clics.",
      photo: "https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/32c3ae002be556efe95a820870864ae1.jfif",
      company: "Mairie de Saint-Gence",
      sector: "Collectivité"
    },
    {
      name: "Anthony D.",
      role: "Responsable Production",
      content: "Adopter SUITIME dans notre service production a transformé notre manière de travailler. Les fonctionnalités de prévisionnel versus réalisé nous permettent d'anticiper les besoins en personnel et de piloter la charge de travail au plus juste.",
      photo: "https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/5f859d1f5ed73e33c95c0da541ed9b23.png",
      company: "Entreprise de Production",
      sector: "Industrie"
    }
  ];

  // Auto-rotation des témoignages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      {/* Hero Section - Mobile Optimized */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight px-2">
              L'outil
              <span className="relative inline-block group ml-2">
                <span className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl sm:rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></span>
                <span className="relative inline-block px-3 sm:px-6 py-2 sm:py-3 text-white rounded-2xl sm:rounded-3xl shadow-2xl transform transition-all duration-500 hover:scale-110 hover:rotate-1" style={{ backgroundColor: '#0066cc', color: 'white' }}>
                  tout-en-un
                </span>
              </span>
              <br />
              <span className="text-blue-600">pour planifier et piloter vos équipes</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Centralisez vos plannings, absences et heures et automatisez vos
              suivis et gardez l'esprit tranquille chaque jour.
            </p>

            <div className="max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
              <DemoForm />
            </div>

            {/* Preview Image - Mobile Responsive */}
            <div className="mt-8 sm:mt-16 flex justify-center px-4">
              <div className="relative max-w-3xl w-full">
                <img
                  src="https://public.readdy.ai/ai/img_res/d87cac6f-db1d-4ef0-bd37-2aaaaf31654f.png"
                  alt="Interface SUITIME"
                  className="w-full h-auto rounded-lg object-top"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section - Mobile Grid */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Tout ce dont vous avez besoin
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                Une solution complète pour la gestion de vos ressources humaines
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {/* Planning */}
                <Link href="/fonctionnalites#planning">
                  <div className="group bg-white rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-blue-200 cursor-pointer">
                    <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#0066cc' }}>
                      <i className="ri-calendar-2-line text-white text-lg sm:text-xl"></i>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Planning</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Organisez vos équipes avec des plannings visuels et intuitifs
                    </p>
                  </div>
                </Link>

                {/* Gestion des absences */}
                <Link href="/fonctionnalites#absences">
                  <div className="group bg-white rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-blue-200 cursor-pointer">
                    <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#0066cc' }}>
                      <i className="ri-calendar-event-line text-white text-lg sm:text-xl"></i>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Gestion des absences</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Suivez et validez les demandes d'absence en temps réel
                    </p>
                  </div>
                </Link>

                {/* Badgeuse */}
                <Link href="/fonctionnalites#badgeuse">
                  <div className="group bg-white rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-blue-200 cursor-pointer">
                    <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#0066cc' }}>
                      <i className="ri-qr-code-line text-white text-lg sm:text-xl"></i>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Badgeuse</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Pointage simple et sécurisé pour vos collaborateurs
                    </p>
                  </div>
                </Link>

                {/* Analyses */}
                <Link href="/fonctionnalites#pilotage">
                  <div className="group bg-white rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-blue-200 cursor-pointer">
                    <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" style={{ backgroundColor: '#0066cc' }}>
                      <i className="ri-bar-chart-box-line text-white text-lg sm:text-xl"></i>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Analyses</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Tableaux de bord et rapports détaillés pour piloter
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Carousel Section - Style amélioré */}
        <section className="py-8 sm:py-12 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Ils nous font confiance
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez comment nos clients optimisent leur gestion RH
              </p>
            </div>

            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Carrousel principal */}
              <div className="relative">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ease-in-out ${
                      index === currentTestimonial
                        ? 'opacity-100 translate-x-0'
                        : index < currentTestimonial
                        ? 'opacity-0 -translate-x-full absolute inset-0'
                        : 'opacity-0 translate-x-full absolute inset-0'
                    }`}
                  >
                    <div className="p-8 md:p-12">
                      <div className="flex flex-col lg:flex-row items-start gap-8">
                        {/* Colonne gauche - Photo et infos avec design amélioré */}
                        <div className="flex-shrink-0 lg:w-80">
                          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white relative overflow-hidden shadow-2xl">
                            {/* Motif décoratif */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>

                            {/* Quote icon redessinée */}
                            <div className="absolute top-6 left-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                              <i className="ri-double-quotes-l text-2xl text-white"></i>
                            </div>

                            {/* Badge secteur déplacé en haut à droite et plus petit */}
                            <div className="absolute top-6 right-6">
                              <span className="px-3 py-1 bg-white/25 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/20 text-white">
                                {testimonial.sector}
                              </span>
                            </div>

                            {/* Photo du client - Design amélioré */}
                            <div className="flex justify-center mb-8 relative">
                              <div className="relative">
                                <div className="absolute -inset-2 bg-white/20 rounded-full blur-md"></div>
                                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
                                  <img
                                    src={testimonial.photo}
                                    alt={testimonial.name}
                                    className="w-full h-full object-cover object-center"
                                  />
                                </div>
                                {/* Badge de vérification */}
                                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-3 border-white shadow-lg">
                                  <i className="ri-check-line text-white text-sm"></i>
                                </div>
                              </div>
                            </div>

                            {/* Infos client - Design amélioré */}
                            <div className="text-center relative z-10">
                              <h4 className="font-bold text-2xl mb-2 text-white">
                                {testimonial.name}
                              </h4>
                              <div className="bg-white/20 rounded-full px-4 py-2 mb-3 backdrop-blur-sm">
                                <p className="text-white/90 text-sm font-semibold">
                                  {testimonial.role.split(', ')[0]}
                                </p>
                              </div>
                              <p className="text-blue-100 text-sm font-medium">
                                {testimonial.company}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Colonne droite - Témoignage */}
                        <div className="flex-1">
                          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 lg:p-8 border border-gray-100">
                            {/* Étoiles avec animation */}
                            <div className="flex mb-6">
                              {[...Array(5)].map((_, i) => (
                                <i
                                  key={i}
                                  className="ri-star-fill text-yellow-400 text-xl animate-pulse"
                                  style={{ animationDelay: `${i * 0.1}s` }}
                                ></i>
                              ))}
                            </div>

                            {/* Témoignage */}
                            <blockquote className="text-gray-800 text-xl leading-relaxed italic mb-8 font-medium">
                              "{testimonial.content}"
                            </blockquote>

                            {/* Résultats clés - Design amélioré */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-blue-600 mb-2">+30%</div>
                                <div className="text-sm text-gray-600 font-medium">Efficacité</div>
                              </div>
                              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-green-600 mb-2">-2h</div>
                                <div className="text-sm text-gray-600 font-medium">Par semaine</div>
                              </div>
                              <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
                                <div className="text-sm text-gray-600 font-medium">Satisfaction</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation améliorée */}
              <div className="flex justify-between items-center px-8 pb-8">
                {/* Indicateurs améliorés */}
                <div className="flex space-x-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`transition-all duration-300 rounded-full ${
                        index === currentTestimonial
                          ? 'w-12 h-3 bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg'
                          : 'w-3 h-3 bg-gray-300 hover:bg-blue-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Boutons navigation améliorés */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                    className="w-12 h-12 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <i className="ri-arrow-left-line text-lg"></i>
                  </button>

                  <button
                    onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                    className="w-12 h-12 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:from-blue-500 hover:to-blue-600 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <i className="ri-arrow-right-line text-lg"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* CTA sous le carrousel */}
            <div className="text-center mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full hover:from-blue-700 hover:to-blue-800 font-semibold whitespace-nowrap transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                <i className="ri-calendar-check-line mr-2"></i>
                Rejoignez-les, demandez votre démo
              </Link>
            </div>
          </div>
        </section>

        {/* Video Presentation Section - Mobile Responsive */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Title */}
            <div className="mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Découvrez
                <span className="relative inline-block group ml-2">
                  <span className="absolute -inset-1 sm:-inset-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl sm:rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></span>
                  <span className="relative inline-block px-3 sm:px-4 py-1 sm:py-2 text-white rounded-xl sm:rounded-2xl shadow-lg" style={{ backgroundColor: '#0066cc', color: 'white' }}>
                    SUITIME
                  </span>
                </span>
                en vidéo
              </h2>
            </div>

            {/* Video Rectangle */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{ filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.15))' }}>
                <div className="aspect-video relative">
                  <img
                    src="https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/cf187193fa2d86d1d6d4b8e3778d2587.png"
                    alt="Logo SUITIME"
                    className="w-full h-full object-contain bg-gray-50"
                  />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                    <a
                      href="https://youtu.be/1ZG3ax1ukXo?si=dYYAesWGhc2Gtluf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-16 sm:w-20 h-16 sm:h-20 bg-white rounded-full flex items-center justify-center shadow-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 group"
                    >
                      <i className="ri-play-fill text-2xl sm:text-3xl text-gray-800 ml-1 group-hover:text-gray-900"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section - Mobile Grid */}
        <section className="py-12 sm:py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-2">1000+</div>
                <div className="text-blue-100 text-sm sm:text-base">Utilisateurs quotidiens</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-2">2h30</div>
                <div className="text-blue-100 text-sm sm:text-base">De temps gagnés par semaine</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold mb-2">98%</div>
                <div className="text-blue-100 text-sm sm:text-base">Satisfaction client</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Mobile Responsive */}
        <section className="py-12 sm:py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Prêt à simplifier votre gestion RH ?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 px-4">
              Découvrez comment SUITIME peut transformer votre organisation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
              <Link
                href="/contact"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-base sm:text-lg whitespace-nowrap text-center"
              >
                Demander une démo
              </Link>
              <Link
                href="/fonctionnalites"
                className="px-6 sm:px-8 py-3 sm:py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium text-base sm:text-lg whitespace-nowrap text-center"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </section>
    </div>
  );
}
