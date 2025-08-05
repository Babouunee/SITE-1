
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function Tarifs() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  const plans = [
    {
      name: "Pack Basique",
      description: "Par utilisateur / HT",
      price: billingCycle === 'monthly' ? 2 : 20,
      originalPrice: billingCycle === 'yearly' ? 24 : null,
      period: billingCycle === 'monthly' ? 'mois' : 'année',
      features: [
        "Gestion des plannings",
        "Gestion des absences",
        "Template planning (1)"
      ],
      unavailableFeatures: [
        "Badgeuse",
        "Stockage de documents",
        "Pilotage - Planning Caisse",
        "Tâches connectées",
        "Espace RH"
      ],
      recommended: false,
      color: "gray"
    },
    {
      name: "Pack Premium",
      description: "Par utilisateur / HT",
      price: billingCycle === 'monthly' ? 3 : 30,
      originalPrice: billingCycle === 'yearly' ? 36 : null,
      period: billingCycle === 'monthly' ? 'mois' : 'année',
      features: [
        "Gestion des plannings",
        "Gestion des absences",
        "Template planning (1)",
        "Badgeuse",
        "Stockage de documents"
      ],
      unavailableFeatures: [
        "Pilotage - Planning Caisse",
        "Tâches connectées",
        "Espace RH"
      ],
      recommended: false,
      color: "blue"
    },
    {
      name: "Pack Platine",
      description: "Par utilisateur / HT",
      price: billingCycle === 'monthly' ? 5 : 50,
      originalPrice: billingCycle === 'yearly' ? 60 : null,
      period: billingCycle === 'monthly' ? 'mois' : 'année',
      features: [
        "Gestion des plannings",
        "Gestion des absences",
        "Template planning (1)",
        "Badgeuse",
        "Stockage de documents",
        "Pilotage - Planning Caisse"
      ],
      unavailableFeatures: [
        "Tâches connectées",
        "Espace RH"
      ],
      recommended: true,
      color: "purple"
    },
    {
      name: "Pack Gold",
      description: "Par utilisateur / HT",
      price: billingCycle === 'monthly' ? 8 : 80,
      originalPrice: billingCycle === 'yearly' ? 96 : null,
      period: billingCycle === 'monthly' ? 'mois' : 'année',
      features: [
        "Gestion des plannings",
        "Gestion des absences",
        "Template planning (1)",
        "Badgeuse",
        "Stockage de documents",
        "Pilotage - Planning Caisse",
        "Tâches connectées",
        "Espace RH"
      ],
      unavailableFeatures: [],
      recommended: false,
      color: "yellow"
    }
  ];

  const additionalServices = [
    {
      name: "Formation sur site",
      description: "Formation personnalisée dans vos locaux",
      price: "800€ HT",
      icon: "ri-presentation-line"
    },
    {
      name: "Migration de données",
      description: "Import de vos données existantes",
      price: "500€ HT",
      icon: "ri-database-line"
    },
    {
      name: "Badgeuse physique",
      description: "Appareillage clé en main",
      price: "Sur devis",
      icon: "ri-fingerprint-line"
    }
  ];

  const getCardClasses = (color: string, recommended: boolean) => {
    if (recommended) {
      return "bg-blue-50 border-2 border-blue-500 relative";
    }
    return "bg-white border border-gray-200 relative";
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Mobile Responsive */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Nos offres
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Choisissez le plan qui correspond à vos besoins. 
              Pas de frais cachés, annulation possible à tout moment.
            </p>

            {/* Billing Toggle - Mobile Friendly */}
            <div className="flex items-center justify-center space-x-4 mb-4 sm:mb-6 px-4">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
                Mensuel
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  billingCycle === 'yearly' ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
                Annuel
              </span>
              {billingCycle === 'yearly' && (
                <span className="bg-green-100 text-green-800 text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full font-medium">
                  Économisez 17%
                </span>
              )}
            </div>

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

      {/* Pricing Plans - Mobile Grid */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {plans.map((plan, index) => (
              <div key={index} className={`${getCardClasses(plan.color, plan.recommended)} rounded-lg p-4 sm:p-6 shadow-sm`}>
                {plan.recommended && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-blue-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-medium">
                      Recommandé
                    </span>
                  </div>
                )}

                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">{plan.description}</p>

                  <div className="mb-3 sm:mb-4">
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                      {plan.price}€
                    </span>
                    {plan.originalPrice && (
                      <div className="text-xs sm:text-sm text-gray-400 line-through">
                        {plan.originalPrice}€
                      </div>
                    )}
                    <div className="text-gray-600 text-xs sm:text-sm">/{plan.period}</div>
                  </div>

                  <button className="w-full py-2 sm:py-3 px-3 sm:px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer">
                    Demander une démo
                  </button>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <i className="ri-check-line text-green-600 mr-2 sm:mr-3 mt-0.5 flex-shrink-0 text-sm"></i>
                      <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.unavailableFeatures.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <i className="ri-close-line text-red-600 mr-2 sm:mr-3 mt-0.5 flex-shrink-0 text-sm"></i>
                      <span className="text-gray-400 text-xs sm:text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services - Mobile Grid */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Services additionnels
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Optimisez votre déploiement avec nos services d'accompagnement
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
                <div className="text-center">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-300">
                    <i className={`${service.icon} text-white text-lg sm:text-2xl`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </p>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">
                    {service.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Mobile Responsive */}
      <section className="py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div className="border-b border-gray-200 pb-4 sm:pb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                Puis-je changer de plan à tout moment ?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Oui, vous pouvez passer à un plan supérieur ou inférieur à tout moment. 
                Les changements prennent effet immédiatement.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4 sm:pb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                Y a-t-il une période d'essai gratuite ?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Tous nos plans incluent une période d'essai gratuite de 14 jours, 
                sans engagement ni carte de crédit requise.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4 sm:pb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                Que se passe-t-il si je dépasse le nombre d'utilisateurs ?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Vous recevrez une notification et pourrez soit passer au plan supérieur, 
                soit payer un supplément de 5€ par utilisateur supplémentaire.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-4 sm:pb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                Proposez-vous des tarifs pour les associations ?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Oui, nous proposons des tarifs préférentiels pour les associations 
                et les organisations à but non lucratif. Contactez-nous pour plus d'informations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Mobile Responsive */}
      <section className="py-12 sm:py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-blue-100 px-4">
            Essayez SUITIME gratuitement pendant 14 jours, sans engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-50 font-medium text-base sm:text-lg whitespace-nowrap cursor-pointer">
              Commencer l'essai gratuit
            </button>
            <button className="px-6 sm:px-8 py-3 sm:py-4 border border-white text-white rounded-lg hover:bg-white hover:text-blue-600 font-medium text-base sm:text-lg whitespace-nowrap cursor-pointer">
              Demander une démo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
