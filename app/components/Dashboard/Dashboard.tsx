// 'use client';

// import { useState } from 'react';
// import Sidebar from '../Sidebar/Sidebar';
// import ProfileView from '../../views/ProfileView';
// import CoursesView from '../../views/CoursesView';
// import ControlView from '../../views/ControlView';
// import SpacesView from '../../views/SpacesView';
// import HelpView from '../../views/HelpView';

// type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

// export default function Dashboard() {
//   const [currentView, setCurrentView] = useState<ViewType>('control');

//   // Renderizar el contenido según la vista seleccionada
//   const renderContent = () => {
//     switch (currentView) {
//       case 'campus':
//         return <ProfileView />;
//       case 'courses':
//         return <CoursesView />;
//       case 'control':
//         return <ControlView />;
//       case 'spaces':
//         return <SpacesView />;
//       case 'help':
//         return <HelpView />;
//       default:
//         return <ControlView />;
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
//       {/* Contenido principal */}
//       <div className="flex-1 overflow-auto">
//         {renderContent()}
//       </div>
//     </div>
//   );
// }

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Sidebar from '../Sidebar/Sidebar';
import ProfileView from '../../views/ProfileView';
import CoursesView from '../../views/CoursesView';
import ControlView from '../../views/ControlView';
import SpacesView from '../../views/SpacesView';
import HelpView from '../../views/HelpView';
type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewType>('control');

  // Renderizar el contenido según la vista seleccionada
  const renderContent = () => {
    switch (currentView) {
      case 'campus':
        return <ProfileView />;
      case 'courses':
        return <CoursesView />;
      case 'control':
        return <ControlView />;
      case 'spaces':
        return <SpacesView />;
      case 'help':
        return <HelpView />;
      default:
        return <ControlView />;
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar - ahora ocupa toda la altura incluyendo header y footer */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* Contenedor de la sección derecha (incluye header, contenido y footer) */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="invisible">
              {/* Espacio que ocupa el logo, pero invisible */}
              <div className="w-32 h-8"></div>
            </div>
            <nav>
              <ul className="flex space-x-8">
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Aprender</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Conectar</a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600">Innovar</a></li>
              </ul>
            </nav>
          </div>
        </header>
        
        {/* Contenido principal - ocupa el espacio entre header y footer */}
        <div className="flex-1 overflow-auto bg-gray-100">
          {renderContent()}
        </div>
        
        {/* Footer */}
        <footer className="bg-blue-900 text-white py-4">
          <div className="px-6">
            <div className="flex flex-wrap items-center justify-between">
              {/* Logos del footer */}
              <div className="flex space-x-6 mb-4 md:mb-0">
                <Image 
                  src="/placeholder-logo-white.png" 
                  alt="PLAi Logo" 
                  width={100} 
                  height={30} 
                />
                <Image 
                  src="/placeholder-logo2.png" 
                  alt="Logo 2" 
                  width={100} 
                  height={30} 
                />
              </div>
              
              {/* Dirección y copyright */}
              <div className="text-xs text-gray-300">
                <p>C. Independencia 55, Zona Centro, 44100 Guadalajara, Jal.</p>
                <p>Plataforma Abierta de Innovación 2019. Todos los derechos Reservados ©</p>
              </div>
              
              {/* Links y redes sociales */}
              <div className="mt-4 md:mt-0">
                <div className="flex space-x-4 text-xs mb-2">
                  <a href="#" className="text-gray-300 hover:text-white">Aviso de Privacidad</a>
                  <a href="#" className="text-gray-300 hover:text-white">Noticias</a>
                </div>
                <div className="flex space-x-3">
                  <a href="#" className="text-white hover:text-blue-200">FB</a>
                  <a href="#" className="text-white hover:text-blue-200">TW</a>
                  <a href="#" className="text-white hover:text-blue-200">IG</a>
                  <a href="#" className="text-white hover:text-blue-200">YT</a>
                  <a href="#" className="text-white hover:text-blue-200">LI</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}