'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import Link from 'next/link';
import { ChevronDown, User, ExternalLink, LogOut } from 'lucide-react';

interface LoginButtonProps {
  isMobile?: boolean;
  logoutOnly?: boolean; // Nuevo prop para mostrar solo el botón de logout
  isCollapsed?: boolean; // Nuevo prop para saber si el sidebar está colapsado
}

/**
 * Componente de botón de inicio/cierre de sesión con menú de usuario
 */
const LoginButton: React.FC<LoginButtonProps> = ({ isMobile = false, logoutOnly = false, isCollapsed = false }) => {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogin = () => {
    signIn('keycloak');
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // --- NUEVO: Solo botón de logout para sidebar ---
  if (session && logoutOnly) {
    if (isCollapsed) {
      // Solo icono con tooltip
      return (
        <button
          onClick={handleLogout}
          className="flex items-center w-full bg-red-500 text-white px-0 py-2 rounded hover:bg-red-600 justify-center relative"
          title="Cerrar sesión"
        >
          <LogOut size={22} />
        </button>
      );
    }
    // Botón normal con texto
    return (
      <button
        onClick={handleLogout}
        className="flex items-center w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 justify-center"
      >
        <LogOut size={16} className="mr-2" />
        Cerrar sesión
      </button>
    );
  }

  // Renderizado para móvil cuando hay sesión
  if (session && isMobile) {
    return (
      <div className="space-y-2 w-full">
        <Link 
          href="/Perfil" 
          className="flex items-center w-full bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
        >
          <User size={16} className="mr-2" />
          Mi Perfil
        </Link>
        <a 
          href="https://campus.plai.mx" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center w-full bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200"
        >
          <ExternalLink size={16} className="mr-2" />
          Campus PLAI
        </a>
        <button
          onClick={handleLogout}
          className="flex items-center w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          <LogOut size={16} className="mr-2" />
          Cerrar sesión
        </button>
      </div>
    );
  }

  // Renderizado para desktop cuando hay sesión
  if (session) {
    return (
      <div className="relative" ref={menuRef}>
        <button
          onClick={toggleMenu}
          className="flex items-center bg-[#00589f] text-white px-4 py-2 rounded hover:bg-[#004a87] transition-colors"
        >
          <User size={16} className="mr-2" />
          <span className="mr-1">Mi Cuenta</span>
          <ChevronDown 
            size={16} 
            className={`transform transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} 
          />
        </button>
        {isMenuOpen && (
          <div className="absolute top-full right-0 mt-2 z-20">
            <div className="bg-white shadow-lg rounded-lg py-2 min-w-[180px] border">
              <Link 
                href="/Perfil" 
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <User size={16} className="mr-3" />
                Mi Perfil
              </Link>
              <a 
                href="https://campus.plai.mx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <ExternalLink size={16} className="mr-3" />
                Campus PLAI
              </a>
              <hr className="my-1" />
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} className="mr-3" />
                Cerrar sesión
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Botón de login cuando no hay sesión
  return (
    <button
      onClick={handleLogin}
      className={`bg-[#00589f] text-white px-4 py-2 rounded hover:bg-[#004a87] transition-colors ${isMobile ? 'w-full' : 'btn-md'}`}
    >
      Iniciar Sesión
    </button>
  );
};

export default LoginButton;