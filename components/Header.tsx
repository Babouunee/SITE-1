
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                <img 
                  src="https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/a0d55d24d435be6df4d48a37d8c9cf89.jfif"
                  alt="SUITIME Logo"
                  className="h-8 sm:h-10 w-auto"
                />
              </div>
            </div>
            <div className="hidden md:flex space-x-6 lg:space-x-8">
              <span className="text-gray-700 font-medium text-sm lg:text-base">Fonctionnalités</span>
              <span className="text-gray-700 font-medium text-sm lg:text-base">Pour qui ?</span>
              <span className="text-gray-700 font-medium text-sm lg:text-base">Tarifs</span>
              <span className="text-gray-700 font-medium text-sm lg:text-base">Contact</span>
            </div>
            <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
              <button className="px-3 lg:px-4 py-2 text-blue-600 border border-blue-600 rounded-full font-medium text-sm lg:text-base">
                Se connecter
              </button>
              <button className="px-3 lg:px-4 py-2 bg-blue-600 text-white rounded-full font-medium text-sm lg:text-base">
                Demander une démo
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <img 
                src="https://static.readdy.ai/image/f1df24949da1f6bbc9e2889aa8186763/a0d55d24d435be6df4d48a37d8c9cf89.jfif"
                alt="SUITIME Logo"
                className="h-8 sm:h-10 w-auto hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <Link href="/fonctionnalites" className="text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap text-sm lg:text-base">
              Fonctionnalités
            </Link>
            <Link href="/pour-qui" className="text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap text-sm lg:text-base">
              Pour qui ?
            </Link>
            <Link href="/tarifs" className="text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap text-sm lg:text-base">
              Tarifs
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium whitespace-nowrap text-sm lg:text-base">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            <button className="px-3 lg:px-4 py-2 text-blue-600 border border-blue-600 rounded-full hover:bg-blue-50 font-medium whitespace-nowrap cursor-pointer text-sm lg:text-base">
              Se connecter
            </button>
            <Link 
              href="/contact"
              className="px-3 lg:px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium whitespace-nowrap text-center text-sm lg:text-base"
            >
              Demander une démo
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 cursor-pointer"
            >
              <i className="ri-menu-line text-xl"></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                href="/fonctionnalites" 
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Fonctionnalités
              </Link>
              <Link 
                href="/pour-qui" 
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Pour qui ?
              </Link>
              <Link 
                href="/tarifs" 
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Tarifs
              </Link>
              <Link 
                href="/contact" 
                className="block px-3 py-2 text-gray-700 hover:text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="pt-2 space-y-2 px-3">
                <button className="w-full px-3 py-2 text-blue-600 border border-blue-600 rounded-full hover:bg-blue-50 whitespace-nowrap cursor-pointer text-sm">
                  Se connecter
                </button>
                <Link 
                  href="/contact"
                  className="block w-full px-3 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 whitespace-nowrap text-center text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Demander une démo
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
