'use client';

import { Home, BookOpen, LayoutDashboard, Map, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/images/LogoPLAi.png';
import LogoMin from '../../../public/images/LogoPlaiMin.png';

type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  isCollapsed?: boolean;
}

export default function Sidebar({ currentView, setCurrentView, isCollapsed = false }: SidebarProps) {
  const menuItems = [
    { id: 'campus', label: 'Campus', icon: <Home size={20} /> },
    { id: 'courses', label: 'Mis cursos', icon: <BookOpen size={20} /> },
    { id: 'control', label: 'Control escolar', icon: <LayoutDashboard size={20} /> },
    { id: 'spaces', label: 'Espacios físicos', icon: <Map size={20} /> },
    { id: 'help', label: 'Ayuda', icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="w-full h-screen bg-gray-900 text-white flex flex-col overflow-hidden">
      {/* Logo */}
      <div className={`border-b border-gray-700 flex items-center justify-center transition-all duration-300 overflow-hidden ${
        isCollapsed ? 'p-2 lg:p-3' : 'p-4 lg:p-6'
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
      <nav className="flex-1 py-4 lg:py-6 overflow-y-auto overflow-x-hidden">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`group flex items-center w-full text-left transition-all duration-300 rounded-none relative overflow-hidden ${
                  currentView === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                } ${
                  isCollapsed 
                    ? 'px-2 lg:px-3 py-3 lg:py-4 justify-center' 
                    : 'px-4 lg:px-6 py-3 lg:py-4'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                {/* Indicador activo para estado colapsado */}
                {currentView === item.id && isCollapsed && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-300"></div>
                )}
                
                {/* Indicador activo para estado expandido */}
                {currentView === item.id && !isCollapsed && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-300"></div>
                )}
                
                <span className={`flex-shrink-0 transition-all duration-300 ${
                  isCollapsed ? 'mr-0' : 'mr-3 lg:mr-4'
                }`}>
                  {item.icon}
                </span>
                
                <span className={`text-sm lg:text-base font-medium transition-all duration-300 ${
                  isCollapsed ? 'lg:hidden' : ''
                }`}>
                  {item.label}
                </span>

                {/* Tooltip para estado colapsado */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 hidden lg:block">
                    {item.label}
                  </div>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}