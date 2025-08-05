
'use client';

import { useState, useEffect } from 'react';

export default function DemoForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !isMounted) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const formData = new FormData();
      formData.append('email', email);

      const response = await fetch('https://readdy.ai/api/form/d24dhgoehn5tpoi0h99g', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email: email
        }).toString()
      });

      if (response.ok) {
        if (isMounted) {
          setIsSubmitting(false);
          setIsSubmitted(true);
          setEmail('');
        }
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      if (isMounted) {
        setIsSubmitting(false);
        setSubmitError('Une erreur est survenue. Veuillez réessayer.');
      }
    }
  };

  if (!isMounted) {
    return (
      <div className="bg-white/95 backdrop-blur-sm rounded-full p-1.5 shadow-2xl border border-white/20 max-w-md mx-auto">
        <div className="flex items-center">
          <div className="flex items-center flex-1 px-3 sm:px-4 py-2">
            <i className="ri-mail-line text-gray-400 text-base sm:text-lg mr-2 sm:mr-3"></i>
            <input
              type="email"
              value=""
              disabled
              className="flex-1 bg-transparent text-gray-400 placeholder-gray-400 outline-none text-sm"
              placeholder="E-mail professionnel"
              readOnly
            />
          </div>
          <button
            type="button"
            disabled
            className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 text-white rounded-full font-medium text-xs sm:text-sm whitespace-nowrap opacity-50 cursor-not-allowed"
          >
            <span className="hidden sm:inline">Demander une démo</span>
            <span className="sm:hidden">Démo</span>
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="bg-green-50 rounded-2xl p-4 sm:p-6 shadow-xl border border-green-200 max-w-md mx-auto">
        <div className="text-center">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
            <i className="ri-check-line text-white text-lg sm:text-xl"></i>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-green-800 mb-2">
            Demande envoyée !
          </h3>
          <p className="text-green-700 text-xs sm:text-sm mb-3 sm:mb-4">
            Nous vous recontacterons dans les 2h pour organiser votre démonstration.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-xs sm:text-sm text-green-600 hover:text-green-800 font-medium cursor-pointer"
          >
            Faire une nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-full p-1.5 shadow-2xl border border-white/20 max-w-md mx-auto">
      <form 
        id="hero-demo-form" 
        data-readdy-form
        onSubmit={handleSubmit} 
        className="flex items-center"
      >
        <div className="flex items-center flex-1 px-3 sm:px-4 py-2">
          <i className="ri-mail-line text-gray-400 text-base sm:text-lg mr-2 sm:mr-3"></i>
          <input
            type="email"
            name="email"
            value={email || ''}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-transparent text-gray-700 placeholder-gray-400 outline-none text-sm"
            placeholder="E-mail professionnel"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting || !email}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-colors duration-200"
        >
          {isSubmitting ? (
            <span className="flex items-center">
              <i className="ri-loader-4-line animate-spin mr-1 sm:mr-2"></i>
              <span className="hidden sm:inline">Envoi...</span>
              <span className="sm:hidden">...</span>
            </span>
          ) : (
            <>
              <span className="hidden sm:inline">Demander une démo</span>
              <span className="sm:hidden">Démo</span>
            </>
          )}
        </button>
      </form>
      {submitError && (
        <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs sm:text-sm text-red-600">{submitError}</p>
        </div>
      )}
    </div>
  );
}
