"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm py-4 px-4 sm:px-8">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="https://plai.mx/">
          <div className="flex items-center">
            <Image
              src="/images/LogoPLAi.png"
              alt="Logo Campus PLAi"
              width={150}
              height={75}
              className="w-32 sm:w-40 md:w-48 lg:w-52"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <div className="flex space-x-8">
            <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Aprender</Link>
            <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Conectar</Link>
            <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Innovar</Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-600 focus:outline-none" 
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-4">
          <nav className="flex flex-col space-y-4">
            <Link 
              href="#" 
              className="text-gray-600 hover:text-blue-600 font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Aprender
            </Link>
            <Link 
              href="#" 
              className="text-gray-600 hover:text-blue-600 font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              Conectar
            </Link>
            <Link 
              href="#" 
              className="text-gray-600 hover:text-blue-600 font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Innovar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};