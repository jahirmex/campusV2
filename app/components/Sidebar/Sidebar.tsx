'use client';

import { Home, BookOpen, LayoutDashboard, Map, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/images/LogoPLAi.png';

type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'help';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

export default function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const menuItems = [
    { id: 'campus', label: 'Campus', icon: <Home size={20} /> },
    { id: 'courses', label: 'Mis cursos', icon: <BookOpen size={20} /> },
    { id: 'control', label: 'Control escolar', icon: <LayoutDashboard size={20} /> },
    { id: 'spaces', label: 'Espacios físicos', icon: <Map size={20} /> },
    { id: 'help', label: 'Ayuda', icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="w-full h-full bg-gray-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-700">
        <Link href="https://plai.mx">
          <Image
            src={Logo}
            alt="PLAi Logo"
            width={120}
            height={40}
            className="mx-auto"
            priority
          />
        </Link>
      </div>

      {/* Menú de navegación */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="mb-1">
              <button
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`flex items-center w-full px-4 py-3 text-left transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );

}
