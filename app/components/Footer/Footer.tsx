// import Link from 'next/link';

// export const Footer = () => {
//   return (
//     <footer className="bg-blue-900 text-white py-6">
//       <div className="container mx-auto px-8">
//         <div className="flex flex-wrap justify-center items-center mb-6">
//           <div className="mr-8 mb-4 w-24 h-10 bg-blue-800 rounded"></div> 
//           <div className="mr-8 mb-4 w-16 h-10 bg-blue-800 rounded"></div>
//           <div className="mr-8 mb-4 w-16 h-10 bg-blue-800 rounded"></div>
//           <div className="mr-8 mb-4 w-16 h-10 bg-blue-800 rounded"></div>
//           <div className="mb-4 w-16 h-10 bg-blue-800 rounded"></div>
//         </div>
        
//         <div className="text-center text-sm">
//           <p className="mb-2">C. Independencia 55, Zona Centro, 44100 Guadalajara, Jal.</p>
//           <p>Plataforma Abierta de Innovación 2019. Todos los derechos Reservados ©</p>
//         </div>
        
//         <div className="flex justify-center mt-4 space-x-4">
//           <Link href="/privacidad" className="text-xs text-gray-300 hover:text-white">Aviso de Privacidad</Link>
//           <Link href="/noticias" className="text-xs text-gray-300 hover:text-white">Noticias</Link>
//         </div>
        
//         <div className="flex justify-center mt-4 space-x-4">
//           <Link href="#" aria-label="Facebook">
//             <span className="text-white hover:text-blue-300">FB</span>
//           </Link>
//           <Link href="#" aria-label="Twitter">
//             <span className="text-white hover:text-blue-300">TW</span>
//           </Link>
//           <Link href="#" aria-label="Instagram">
//             <span className="text-white hover:text-blue-300">IG</span>
//           </Link>
//           <Link href="#" aria-label="YouTube">
//             <span className="text-white hover:text-blue-300">YT</span>
//           </Link>
//           <Link href="#" aria-label="LinkedIn">
//             <span className="text-white hover:text-blue-300">LI</span>
//           </Link>
//         </div>
//       </div>
//     </footer>
//   );
// };

import Link from 'next/link';
import Image from 'next/image';

export const Footer = () => {
  // Array con la información de los logos
  const logos = [
    { src: "/images/LogoPLAi.png", alt: "Logo 1", width: 200, height: 80, className: "mr-8 mb-4" },
    { src: "/images/CCD.png", alt: "Logo 2", width: 200, height: 80, className: "mr-8 mb-4" },
    { src: "/images/ICT.png", alt: "Logo 3", width: 400, height: 160, className: "mr-8 mb-4" },
    { src: "/images/CordDE.png", alt: "Logo 4", width: 200, height: 80, className: "mr-8 mb-4" },
    { src: "/images/GobJal.png", alt: "Logo 5", width: 64, height: 40, className: "mr-8 mb-4" }
  ];

  // Iconos de redes sociales (mejorados con react-icons)
  const socialIcons = [
    { name: "Facebook", icon: "FB", href: "#" },
    { name: "Twitter", icon: "TW", href: "#" },
    { name: "Instagram", icon: "IG", href: "#" },
    { name: "YouTube", icon: "YT", href: "#" },
    { name: "LinkedIn", icon: "LI", href: "#" }
  ];

  return (
    <footer className="bg-blue-900 text-white py-6">
      <div className="container mx-auto px-8">
        {/* Sección de logos */}
        <div className="flex flex-wrap justify-center items-center mb-6">
          {logos.map((logo, index) => (
            <div key={index} className={logo.className}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="object-contain h-10" // Ajusta la altura a 40px (h-10)
                style={{
                  width: `${logo.width}px`,
                  height: `${logo.height}px`,
                  maxWidth: '100%'
                }}
              />
            </div>
          ))}
        </div>
        
        {/* Información de contacto */}
        <div className="text-center text-sm">
          <p className="mb-2">C. Independencia 55, Zona Centro, 44100 Guadalajara, Jal.</p>
          <p>Plataforma Abierta de Innovación 2019. Todos los derechos Reservados ©</p>
        </div>
        
        {/* Enlaces legales */}
        <div className="flex justify-center mt-4 space-x-4">
          <Link href="/privacidad" className="text-xs text-gray-300 hover:text-white">Aviso de Privacidad</Link>
          <Link href="/noticias" className="text-xs text-gray-300 hover:text-white">Noticias</Link>
        </div>
        
        {/* Redes sociales */}
        <div className="flex justify-center mt-4 space-x-4">
          {socialIcons.map((social, index) => (
            <Link 
              key={index}
              href={social.href}
              aria-label={social.name}
              className="text-white hover:text-blue-300 transition-colors"
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};