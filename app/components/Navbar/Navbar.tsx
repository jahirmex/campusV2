import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  // Efecto para manejar el scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar el menú cuando se navega (solo si el router está disponible)
  useEffect(() => {
    if (!router) return;

    const handleRouteChange = () => {
      setIsMenuOpen(false);
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]); // Dependencia del router

  return (
    <header className={`bg-white shadow px-6 py-4 sticky top-0 z-50 transition-all ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="flex justify-between items-center">
        {/* Espacio invisible */}
        <div className="invisible">
          <div className="w-32 h-8"></div>
        </div>

        {/* Menú para desktop */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            <li>
              <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Aprender
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Conectar
              </Link>
            </li>
            <li>
              <Link href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Innovar
              </Link>
            </li>
          </ul>
        </nav>

        {/* Botón de menú para mobile */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Menú mobile */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-4">
          <ul className="flex flex-col space-y-4">
            <li>
              <Link href="#" className="block text-gray-600 hover:text-blue-600 font-medium transition-colors py-2">
                Aprender
              </Link>
            </li>
            <li>
              <Link href="#" className="block text-gray-600 hover:text-blue-600 font-medium transition-colors py-2">
                Conectar
              </Link>
            </li>
            <li>
              <Link href="#" className="block text-gray-600 hover:text-blue-600 font-medium transition-colors py-2">
                Innovar
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;