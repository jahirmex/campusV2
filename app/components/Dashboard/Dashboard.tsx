'use client';

import { ImportIcon, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import { Footer } from "../Footer/Footer";
import CoursesView from "../../views/CoursesView";
import CampusView from "../../views/CampusView";
import ProfileView from "../../views/ProfileView";
import ControlView from '@/app/views/ControlView';
import SpacesGrid from '../SpaceGrid/SpaceGrid';
import type { ViewType } from '../../types/ActiveSections';

// Componente de contenido principal
function MainContent({ currentView }: { currentView: ViewType }) {
  const getContent = () => {
    switch (currentView) {
      case 'campus':
        return <CampusView />;
      case 'courses':
        return <CoursesView />;
      case 'control':
        return <ControlView />;
      case 'spaces':
        return <SpacesGrid />;
      case 'profile':
        return <ProfileView />;
      case 'help':
        return (
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">Centro de Ayuda</h1>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Preguntas Frecuentes</h3>
                <div className="space-y-4">
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="cursor-pointer font-medium text-gray-900 hover:text-blue-600">
                      ¿Cómo puedo cambiar mi contraseña?
                    </summary>
                    <p className="mt-2 text-gray-600 text-sm">
                      Puedes cambiar tu contraseña desde la configuración de tu perfil.
                    </p>
                  </details>
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="cursor-pointer font-medium text-gray-900 hover:text-blue-600">
                      ¿Cómo reservo un espacio físico?
                    </summary>
                    <p className="mt-2 text-gray-600 text-sm">
                      Ve a la sección "Espacios Físicos" y selecciona el espacio disponible.
                    </p>
                  </details>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Contacto</h3>
                <div className="space-y-2">
                  <p className="text-gray-600">📧 soporte@plai.edu</p>
                  <p className="text-gray-600">📞 +52 33 1234 5678</p>
                  <p className="text-gray-600">💬 Chat en vivo disponible</p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">Dashboard</h1>
            <div className="bg-white rounded-lg shadow-sm p-6">
              <p className="text-gray-600">Contenido principal del dashboard.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen p-4 lg:p-6">
      <div className="flex-1">
        {getContent()}
      </div>
    </div>
  );
}

// Hook para detectar el tamaño de pantalla
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    // Verificar al montar
    checkIsMobile();

    // Escuchar cambios de tamaño
    window.addEventListener('resize', checkIsMobile);

    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return isMobile;
}

// Función para obtener el título de la vista
function getViewTitle(view: ViewType): string {
  switch (view) {
    case 'courses':
      return 'Mis Cursos';
    case 'control':
      return 'Control Escolar';
    case 'spaces':
      return 'Espacios Físicos';
    case 'help':
      return 'Ayuda';
    case 'campus':
      return 'Inicio';
    default:
      return 'Campus';
  }
}

// Componente principal del dashboard
export default function DashboardLayout() {
  const [currentView, setCurrentView] = useState<ViewType>('campus');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Component */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        isMobile={isMobile}
      />

      {/* Área de contenido principal */}
      <div className="flex-1 flex flex-col h-screen min-h-0 min-w-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-4 lg:px-6 py-3 relative z-30 flex-shrink-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => {
                if (isMobile) {
                  setIsMobileOpen(!isMobileOpen);
                } else {
                  setIsCollapsed(!isCollapsed);
                }
              }}
              className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label={isMobile ? 'Abrir menú' : 'Colapsar sidebar'}
            >
              <Menu size={20} />
            </button>

            {/* Mostrar el título de la vista actual en móvil */}
            <div className="lg:hidden">
              <h2 className="text-lg font-semibold text-gray-900">
                {getViewTitle(currentView)}
              </h2>
            </div>
          </div>
        </header>

        {/* Contenido principal y footer al final del contenido */}
        <div className="flex-1 flex flex-col min-h-0">
          <main className="flex-1 bg-gray-50 overflow-y-auto min-h-0">
            <MainContent currentView={currentView} />
            <Footer/>
          </main>
        </div>
      </div>
    </div>
  );
}