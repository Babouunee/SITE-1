
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="col-span-1 sm:col-span-2">
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="w-8 sm:w-10 h-8 sm:h-10 bg-blue-500 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                <i className="ri-check-line text-white text-lg sm:text-xl"></i>
              </div>
              <span className="text-lg sm:text-xl font-bold text-blue-600" style={{ fontFamily: 'Pacifico, serif' }}>
                SUITIME
              </span>
            </div>
            <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
              L'outil tout-en-un pour planifier et piloter vos équipes. 
              Centralisez vos plannings, absences et heures.
            </p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 cursor-pointer">
                <i className="ri-facebook-fill text-lg sm:text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 cursor-pointer">
                <i className="ri-twitter-fill text-lg sm:text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 cursor-pointer">
                <i className="ri-linkedin-fill text-lg sm:text-xl"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4">
              Produit
            </h3>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <Link href="/fonctionnalites" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  Tarifs
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4">
              Support
            </h3>
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 cursor-pointer text-sm sm:text-base">
                  Centre d'aide
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            © 2024 SUITIME. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
