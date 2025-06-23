// import { Home, BookOpen, LayoutDashboard, Map, Users, HelpCircle, BriefcaseBusiness, X } from 'lucide-react';
// import Link from 'next/link';
// import Image from 'next/image';
// import Logo from '../../../public/images/LogoPLAi.png';
// import LogoMin from '../../../public/images/LogoPlaiMin.png';

// export type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

// interface SidebarProps {
//   currentView: ViewType;
//   setCurrentView: (view: ViewType) => void;
//   isCollapsed?: boolean;
//   isMobileOpen?: boolean;
//   setIsMobileOpen?: (open: boolean) => void;
//   isMobile?: boolean;
// }

// export function Sidebar({
//   currentView,
//   setCurrentView,
//   isCollapsed = false,
//   isMobileOpen = false,
//   setIsMobileOpen,
//   isMobile = false
// }: SidebarProps) {
//   const menuItems = [
//     { id: 'campus', label: 'Campus', icon: <Home size={20} /> },
//     { id: 'courses', label: 'Mis cursos', icon: <BookOpen size={20} /> },
//     { id: 'control', label: 'Control escolar', icon: <LayoutDashboard size={20} /> },
//     { id: 'spaces', label: 'Espacios físicos', icon: <Map size={20} /> },
//     { id: 'profile', label: 'Perfil', icon: <Users size={20} /> },
//     // { id: 'talent', label: 'Red de Talento', icon: <BriefcaseBusiness size={20} /> },
//     { id: 'help', label: 'Ayuda', icon: <HelpCircle size={20} /> },
//   ];

//   const handleMenuClick = (viewId: ViewType) => {
//     setCurrentView(viewId);
//     // En móvil, cerrar el sidebar después de seleccionar
//     if (isMobile && setIsMobileOpen) {
//       setIsMobileOpen(false);
//     }
//   };

//   // Para móvil, mostrar como overlay
//   if (isMobile) {
//     return (
//       <>
//         {/* Overlay de fondo */}
//         {isMobileOpen && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//             onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
//           />
//         )}

//         {/* Sidebar móvil */}
//         <div className={`fixed top-0 left-0 h-full bg-gray-900 text-white flex flex-col transition-transform duration-300 z-50 w-64 lg:hidden ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
//           }`}>
//           {/* Header con botón cerrar */}
//           <div className="border-b border-gray-700 flex items-center justify-between p-4">
//             <Link href="https://plai.mx" className="flex-shrink-0">
//               <Image
//                 src={Logo}
//                 alt=""
//                 width={32}
//                 height={32}
//                 className="w-10 h-10"
//               />
//             </Link>

//             <button
//               onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
//               className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
//             >
//               <X size={20} />
//             </button>
//           </div>

//           {/* Menú de navegación */}
//           <nav className="flex-1 py-6 overflow-y-auto">
//             <ul className="space-y-1">
//               {menuItems.map((item) => (
//                 <li key={item.id}>
//                   <button
//                     onClick={() => handleMenuClick(item.id as ViewType)}
//                     className={`group flex items-center w-full text-left transition-all duration-200 px-6 py-4 ${currentView === item.id
//                       ? 'bg-blue-600 text-white border-r-4 border-blue-300'
//                       : 'text-gray-300 hover:bg-gray-800 hover:text-white'
//                       }`}
//                   >
//                     <span className="flex-shrink-0">
//                       {item.icon}
//                     </span>
//                     <span className="ml-4 text-base font-medium">
//                       {item.label}
//                     </span>
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>
//       </>
//     );
//   }

//   // Para desktop, comportamiento original
//   return (
//     <div className={`hidden lg:flex h-screen bg-gray-900 text-white flex-col transition-all duration-300 overflow-hidden ${isCollapsed ? 'w-20' : 'w-72'
//       }`}>
//       {/* Logo */}
//       <div className={`border-b border-gray-700 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${isCollapsed ? 'p-3' : 'p-6'
//         }`}>
//         {/* <div className="flex-shrink-0"> */}
//         <Link href="https://plai.mx" className="flex-shrink-0">
//           {isCollapsed ? (
//             <Image
//               src={LogoMin}
//               alt="Logo Mini"
//               width={32}
//               height={32}
//               className="w-8 h-8"
//             />

//           ) : (
//             <Image
//               src={Logo}
//               alt="PLAi Logo"
//               width={140}
//               height={45}
//               className="mx-auto transition-all duration-300 w-35 h-11"
//               priority
//             />

//           )}
//         </Link>
//       </div>

//       {/* Menú de navegación */}
//       <nav className="flex-1 py-6 overflow-y-auto overflow-x-hidden">
//         <ul className="space-y-1">
//           {menuItems.map((item) => (
//             <li key={item.id} className="relative">
//               <button
//                 onClick={() => setCurrentView(item.id as ViewType)}
//                 className={`group flex items-center w-full text-left transition-all duration-300 relative ${currentView === item.id
//                   ? 'bg-blue-600 text-white'
//                   : 'text-gray-300 hover:bg-gray-800 hover:text-white'
//                   } ${isCollapsed
//                     ? 'px-3 py-4 justify-center'
//                     : 'px-6 py-4'
//                   }`}
//               >
//                 {/* Indicador activo */}
//                 {currentView === item.id && (
//                   <div className={`absolute top-0 bottom-0 w-1 bg-blue-300 ${isCollapsed ? 'left-0' : 'right-0'
//                     }`}></div>
//                 )}

//                 <span className="flex-shrink-0">
//                   {item.icon}
//                 </span>

//                 {!isCollapsed && (
//                   <span className="ml-4 text-base font-medium whitespace-nowrap">
//                     {item.label}
//                   </span>
//                 )}

//                 {/* Tooltip para estado colapsado */}
//                 {isCollapsed && (
//                   <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-3 px-3 py-2 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 shadow-lg border border-gray-700">
//                     {item.label}
//                     <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
//                   </div>
//                 )}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   );
// }

'use client';

import { Home, BookOpen, LayoutDashboard, Map, Users, HelpCircle, BriefcaseBusiness, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/images/LogoPLAi.png';
import LogoMin from '../../../public/images/LogoPlaiMin.png';
import LoginButton from '../LoginButton'; // Ajusta la ruta según tu estructura

export type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isCollapsed?: boolean;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
  isMobile?: boolean;
}

export function Sidebar({
  currentView,
  setCurrentView,
  isCollapsed = false,
  isMobileOpen = false,
  setIsMobileOpen,
  isMobile = false
}: SidebarProps) {
  const menuItems = [
    { id: 'campus', label: 'Campus', icon: <Home size={20} /> },
    { id: 'courses', label: 'Mis cursos', icon: <BookOpen size={20} /> },
    { id: 'control', label: 'Control escolar', icon: <LayoutDashboard size={20} /> },
    { id: 'spaces', label: 'Espacios físicos', icon: <Map size={20} /> },
    { id: 'profile', label: 'Perfil', icon: <Users size={20} /> },
    // { id: 'talent', label: 'Red de Talento', icon: <BriefcaseBusiness size={20} /> },
    { id: 'help', label: 'Ayuda', icon: <HelpCircle size={20} /> },
  ];

  const handleMenuClick = (viewId: ViewType) => {
    setCurrentView(viewId);
    // En móvil, cerrar el sidebar después de seleccionar
    if (isMobile && setIsMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  // Para móvil, mostrar como overlay
  if (isMobile) {
    return (
      <>
        {/* Overlay de fondo */}
        {isMobileOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
          />
        )}

        {/* Sidebar móvil */}
        <div className={`fixed top-0 left-0 h-full bg-gray-900 text-white flex flex-col transition-transform duration-300 z-50 w-64 lg:hidden ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}>
          {/* Header con botón cerrar */}
          <div className="border-b border-gray-700 flex items-center justify-between p-4">
            <Link href="https://plai.mx" className="flex-shrink-0">
              <Image
                src={Logo}
                alt=""
                width={32}
                height={32}
                className="w-10 h-10"
              />
            </Link>

            <button
              onClick={() => setIsMobileOpen && setIsMobileOpen(false)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menú de navegación */}
          <nav className="flex-1 py-6 overflow-y-auto">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleMenuClick(item.id as ViewType)}
                    className={`group flex items-center w-full text-left transition-all duration-200 px-6 py-4 ${currentView === item.id
                      ? 'bg-blue-600 text-white border-r-4 border-blue-300'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                      }`}
                  >
                    <span className="flex-shrink-0">
                      {item.icon}
                    </span>
                    <span className="ml-4 text-base font-medium">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* LoginButton para móvil */}
          <div className="border-t border-gray-700 p-4 flex-shrink-0">
            <LoginButton isMobile={true} />
          </div>
        </div>
      </>
    );
  }

  // Para desktop, comportamiento original
  return (
    <div className={`hidden lg:flex h-screen bg-gray-900 text-white flex-col transition-all duration-300 overflow-hidden ${isCollapsed ? 'w-20' : 'w-72'
      }`}>
      {/* Logo */}
      <div className={`border-b border-gray-700 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${isCollapsed ? 'p-3' : 'p-6'
        }`}>
        <Link href="https://plai.mx" className="flex-shrink-0">
          {isCollapsed ? (
            <Image
              src={LogoMin}
              alt="Logo Mini"
              width={32}
              height={32}
              className="w-8 h-8"
            />

          ) : (
            <Image
              src={Logo}
              alt="PLAi Logo"
              width={140}
              height={45}
              className="mx-auto transition-all duration-300 w-35 h-11"
              priority
            />

          )}
        </Link>
      </div>

      {/* Menú de navegación */}
      <nav className="flex-1 py-6 overflow-y-auto overflow-x-hidden">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id} className="relative">
              <button
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`group flex items-center w-full text-left transition-all duration-300 relative ${currentView === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  } ${isCollapsed
                    ? 'px-3 py-4 justify-center'
                    : 'px-6 py-4'
                  }`}
              >
                {/* Indicador activo */}
                {currentView === item.id && (
                  <div className={`absolute top-0 bottom-0 w-1 bg-blue-300 ${isCollapsed ? 'left-0' : 'right-0'
                    }`}></div>
                )}

                <span className="flex-shrink-0">
                  {item.icon}
                </span>

                {!isCollapsed && (
                  <span className="ml-4 text-base font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}

                {/* Tooltip para estado colapsado */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-3 px-3 py-2 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 shadow-lg border border-gray-700">
                    {item.label}
                    <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-800"></div>
                  </div>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* LoginButton para desktop */}
      <div className={`border-t border-gray-700 flex-shrink-0 ${isCollapsed ? 'p-3' : 'p-4'
        }`}>
        <LoginButton isMobile={false} />
      </div>
    </div>
  );
}