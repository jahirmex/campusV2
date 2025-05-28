// import Link from 'next/link';
// import Image from 'next/image';

// export const Footer = () => {
//   // Array con la información de los logos
//   const logos = [
//     { src: "/images/LogoPLAi.png", alt: "Logo 1", width: 200, height: 80, className: "mr-8 mb-4" },
//     { src: "/images/CCD.png", alt: "Logo 2", width: 200, height: 80, className: "mr-8 mb-4" },
//     { src: "/images/ICT.png", alt: "Logo 3", width: 400, height: 160, className: "mr-8 mb-4" },
//     { src: "/images/CordDE.png", alt: "Logo 4", width: 200, height: 80, className: "mr-8 mb-4" },
//     { src: "/images/GobJal.png", alt: "Logo 5", width: 64, height: 40, className: "mr-8 mb-4" }
//   ];

//   // Iconos de redes sociales (mejorados con react-icons)
//   const socialIcons = [
//     { name: "Facebook", icon: "FB", href: "#" },
//     { name: "Twitter", icon: "TW", href: "#" },
//     { name: "Instagram", icon: "IG", href: "#" },
//     { name: "YouTube", icon: "YT", href: "#" },
//     { name: "LinkedIn", icon: "LI", href: "#" }
//   ];

//   return (
//     <footer className="bg-blue-900 text-white py-6">
//       <div className="container mx-auto px-8">
//         {/* Sección de logos */}
//         <div className="flex flex-wrap justify-center items-center mb-6">
//           {logos.map((logo, index) => (
//             <div key={index} className={logo.className}>
//               <Image
//                 src={logo.src}
//                 alt={logo.alt}
//                 width={logo.width}
//                 height={logo.height}
//                 className="object-contain h-10" // Ajusta la altura a 40px (h-10)
//                 style={{
//                   width: `${logo.width}px`,
//                   height: `${logo.height}px`,
//                   maxWidth: '100%'
//                 }}
//               />
//             </div>
//           ))}
//         </div>
        
//         {/* Información de contacto */}
//         <div className="text-center text-sm">
//           <p className="mb-2">C. Independencia 55, Zona Centro, 44100 Guadalajara, Jal.</p>
//           <p>Plataforma Abierta de Innovación 2019. Todos los derechos Reservados ©</p>
//         </div>
        
//         {/* Enlaces legales */}
//         <div className="flex justify-center mt-4 space-x-4">
//           <Link href="/privacidad" className="text-xs text-gray-300 hover:text-white">Aviso de Privacidad</Link>
//           <Link href="/noticias" className="text-xs text-gray-300 hover:text-white">Noticias</Link>
//         </div>
        
//         {/* Redes sociales */}
//         <div className="flex justify-center mt-4 space-x-4">
//           {socialIcons.map((social, index) => (
//             <Link 
//               key={index}
//               href={social.href}
//               aria-label={social.name}
//               className="text-white hover:text-blue-300 transition-colors"
//             >
//               {social.icon}
//             </Link>
//           ))}
//         </div>
//       </div>
//     </footer>
//   );
// };

import Link from 'next/link';
import Image from 'next/image';

export const Footer = () => {
  // Array con la información de los logos - ajustado para responsive
  const logos = [
    { 
      src: "/images/LogoPLAi.png", 
      alt: "Logo PLAi", 
      width: 200, 
      height: 80, 
      mobileWidth: 120,
      mobileHeight: 48
    },
    { 
      src: "/images/CCD.png", 
      alt: "Logo CCD", 
      width: 200, 
      height: 80,
      mobileWidth: 120,
      mobileHeight: 48
    },
    { 
      src: "/images/ICT.png", 
      alt: "Logo ICT", 
      width: 400, 
      height: 160,
      mobileWidth: 200,
      mobileHeight: 80
    },
    { 
      src: "/images/CordDE.png", 
      alt: "Logo CordDE", 
      width: 200, 
      height: 80,
      mobileWidth: 120,
      mobileHeight: 48
    },
    { 
      src: "/images/GobJal.png", 
      alt: "Logo Gobierno Jalisco", 
      width: 64, 
      height: 40,
      mobileWidth: 48,
      mobileHeight: 30
    }
  ];

  // Iconos de redes sociales con mejores iconos
  const socialIcons = [
    { 
      name: "Facebook", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "Twitter", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "Instagram", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-2.297 0-4.163-1.866-4.163-4.163 0-2.297 1.866-4.163 4.163-4.163 2.297 0 4.163 1.866 4.163 4.163 0 2.297-1.866 4.163-4.163 4.163zm7.718 0c-2.297 0-4.163-1.866-4.163-4.163 0-2.297 1.866-4.163 4.163-4.163 2.297 0 4.163 1.866 4.163 4.163 0 2.297-1.866 4.163-4.163 4.163z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "YouTube", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ), 
      href: "#" 
    },
    { 
      name: "LinkedIn", 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ), 
      href: "#" 
    }
  ];

  return (
    <footer className="bg-blue-900 text-white py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sección de logos - Completamente responsivo */}
        <div className="mb-8 md:mb-12">
          {/* En móvil: grid de 2 columnas, en tablet: 3 columnas, en desktop: flex horizontal */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center lg:items-center lg:gap-6 xl:gap-8">
            {logos.map((logo, index) => (
              <div key={index} className="flex justify-center items-center">
                <div className="relative">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className="object-contain w-auto h-8 sm:h-10 md:h-12 lg:h-14 xl:h-16 max-w-full"
                    style={{
                      maxWidth: '120px',
                      height: 'auto'
                    }}
                    priority={index < 3} // Cargar los primeros 3 logos con prioridad
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Contenido principal del footer */}
        <div className="space-y-6 md:space-y-8">
          {/* Información de contacto */}
          <div className="text-center">
            <p className="text-sm sm:text-base mb-2 px-4">
              C. Independencia 55, Zona Centro, 44100 Guadalajara, Jal.
            </p>
            <p className="text-xs sm:text-sm text-gray-300 px-4">
              Plataforma Abierta de Innovación 2019. Todos los derechos Reservados ©
            </p>
          </div>
          
          {/* Enlaces legales */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 md:space-x-8">
            <Link 
              href="/privacidad" 
              className="text-sm text-gray-300 hover:text-white transition-colors duration-200 hover:underline"
            >
              Aviso de Privacidad
            </Link>
            <div className="hidden sm:block text-gray-500">|</div>
            <Link 
              href="/noticias" 
              className="text-sm text-gray-300 hover:text-white transition-colors duration-200 hover:underline"
            >
              Noticias
            </Link>
          </div>
          
          {/* Redes sociales */}
          <div className="flex justify-center items-center space-x-4 md:space-x-6">
            {socialIcons.map((social, index) => (
              <Link 
                key={index}
                href={social.href}
                aria-label={`Visitar ${social.name}`}
                className="text-white hover:text-blue-300 transition-all duration-200 transform hover:scale-110 p-2 rounded-full hover:bg-blue-800"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};