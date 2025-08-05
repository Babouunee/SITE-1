
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    requestType: 'demo'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isMounted) return;

    setIsSubmitting(true);

    setTimeout(() => {
      if (isMounted) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          company: '',
          phone: '',
          subject: '',
          message: '',
          requestType: 'demo'
        });
      }
    }, 1000);
  };

  const handleInputChange = (field, value) => {
    if (!isMounted) return;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isMounted) {
    return null;
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
          <div className="max-w-2xl mx-auto text-center p-8">
            <div className="bg-white rounded-3xl p-12 shadow-2xl border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-check-line text-white text-3xl"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Merci pour votre demande !
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Votre message a été envoyé avec succès. Notre équipe vous recontactera dans les plus brefs délais pour planifier votre démonstration personnalisée.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                <h3 className="font-semibold text-blue-900 mb-2">Et maintenant ?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>✓ Vérification de votre demande</li>
                  <li>✓ Préparation de votre démo personnalisée</li>
                  <li>✓ Contact sous 2h maximum</li>
                </ul>
              </div>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full hover:from-blue-700 hover:to-blue-800 font-medium transition-all duration-300 shadow-lg whitespace-nowrap cursor-pointer"
              >
                Nouvelle demande
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Demandez votre
              <span className="block text-blue-600">démo personnalisée</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Découvrez comment SUITIME peut transformer votre gestion RH en 30 minutes. 
              Démonstration gratuite et sans engagement.
            </p>

            {/* Free Trial Banner */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <div className="inline-flex items-center bg-blue-100 rounded-full px-6 py-3 mb-4">
                <i className="ri-sparkle-line text-blue-600 mr-2"></i>
                <span className="text-sm font-semibold" style={{ color: '#0066cc' }}>Essai gratuit de 14 jours - Aucune carte de crédit requise</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form Section */}
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Planifiez votre démo
                </h2>
                <p className="text-gray-600 mb-8">
                  Remplissez le formulaire ci-dessous et nous vous recontacterons rapidement pour organiser votre démonstration personnalisée.
                </p>

                <form id="demo-request-form" onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de demande
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => handleInputChange('requestType', 'demo')}
                        className={`px-4 py-3 rounded-xl border-2 transition-all duration-200 whitespace-nowrap cursor-pointer ${
                          formData.requestType === 'demo'
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <i className="ri-play-circle-line mr-2"></i>
                        Demander une démo
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInputChange('requestType', 'support')}
                        className={`px-4 py-3 rounded-xl border-2 transition-all duration-200 whitespace-nowrap cursor-pointer ${
                          formData.requestType === 'support'
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <i className="ri-question-line mr-2"></i>
                        Support / Questions
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName || ''}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName || ''}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email professionnel *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="votre.email@entreprise.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                        Entreprise *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company || ''}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="Nom de votre entreprise"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone || ''}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        placeholder="06 XX XX XX XX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Sujet *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject || ''}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Objet de votre demande"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message || ''}
                      onChange={(e) => {
                        if (e.target.value.length <= 500) {
                          handleInputChange('message', e.target.value);
                        }
                      }}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                      placeholder="Décrivez votre projet, vos besoins, le nombre d'employés à gérer..."
                    />
                    <div className="text-sm text-gray-500 mt-2">
                      {(formData.message || '').length}/500 caractères
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 font-medium text-lg transition-all duration-300 shadow-lg whitespace-nowrap cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <i className="ri-loader-4-line animate-spin mr-2"></i>
                        Envoi en cours...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <i className="ri-send-plane-line mr-2"></i>
                        Demander ma démo gratuite
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Info Section */}
            <div className="order-1 lg:order-2">
              <div className="sticky top-8">
                <div className="mb-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Comment se déroule votre démonstration ?
                  </h3>
                  <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 mt-1 text-white text-sm font-bold">
                          1
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Contact personnalisé</h4>
                          <p className="text-gray-600 text-sm">Un expert SUITIME vous contactera dans les 24h pour comprendre vos besoins spécifiques</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 mt-1 text-white text-sm font-bold">
                          2
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Démonstration sur-mesure</h4>
                          <p className="text-gray-600 text-sm">30 minutes de présentation adaptée à votre secteur et à vos enjeux RH</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 mt-1 text-white text-sm font-bold">
                          3
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Questions & réponses</h4>
                          <p className="text-gray-600 text-sm">Échanges libres sur vos questions et découverte des possibilités de personnalisation</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                    <div className="flex items-center mb-3">
                      <i className="ri-shield-check-line text-green-600 mr-2"></i>
                      <h4 className="font-semibold text-green-800">Aucun engagement</h4>
                    </div>
                    <p className="text-green-700 text-sm">
                      Cette démonstration est totalement gratuite et sans engagement. 
                      Vous pourrez poser toutes vos questions en toute sérénité.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-6">Nos statistiques</h4>
                  <div className="space-y-4">
                    {[ 
                      { value: "98%", label: "Satisfaction client", icon: "ri-heart-line" }, 
                      { value: "< 24h", label: "Temps de réponse", icon: "ri-timer-line" }, 
                      { value: "1000+", label: "Utilisateurs actifs", icon: "ri-building-line" }
                    ].map((stat, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                            <i className={`${stat.icon} text-white text-sm`}></i>
                          </div>
                          <span className="text-gray-700">{stat.label}</span>
                        </div>
                        <span className="text-2xl font-bold text-blue-600">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
