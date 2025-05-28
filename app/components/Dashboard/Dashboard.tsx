'use client';

import { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import ProfileView from '../../views/ProfileView';
import CoursesView from '../../views/CoursesView';
import ControlView from '../../views/ControlView';
import SpacesView from '../../views/SpacesView';
import HelpView from '../../views/HelpView';
import { Footer } from '../Footer';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewType>('control');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true); // Colapsado por defecto en escritorio

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    // Cerrar sidebar solo en móviles
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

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
    <div className="flex min-h-screen bg-gray-100">
      {/* Overlay para móviles */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 transition-opacity duration-300 lg:hidden ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar - responsive width con collapse en escritorio */}
      <div 
        className={`fixed z-30 h-screen transition-all duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          // Móvil: ancho fijo y toggle show/hide
          sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64 lg:translate-x-0'
        } ${
          // Escritorio: ancho variable según collapsed state
          sidebarCollapsed ? 'lg:w-16' : 'lg:w-80'
        }`}
        onMouseEnter={() => {
          if (window.innerWidth >= 1024) {
            setSidebarCollapsed(false);
          }
        }}
        onMouseLeave={() => {
          if (window.innerWidth >= 1024) {
            setSidebarCollapsed(true);
          }
        }}
      >
        <Sidebar 
          currentView={currentView} 
          setCurrentView={handleViewChange}
          isCollapsed={sidebarCollapsed}
        />
      </div>
      
      {/* Contenedor principal - ajusta su ancho según el estado del sidebar */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-0' : 'lg:ml-0'
      }`}>
        {/* Header con botón hamburguesa */}
        <header className="bg-white shadow px-4 py-4 sticky top-0 z-10">
          <div className="flex items-center">
            <button 
              className="lg:hidden mr-4 p-1 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
            <nav className="hidden lg:block">
              <ul className="flex space-x-6">
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Aprender</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Conectar</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-blue-600 font-medium">Innovar</Link></li>
              </ul>
            </nav>
          </div>
        </header>
        
        {/* Contenido principal */}
        <main className="flex-1 overflow-auto p-4 sm:p-6">
          {renderContent()}
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}