import React from 'react';
import {  Home, BookOpen, LayoutDashboard, Map, Users, HelpCircle } from 'lucide-react';

type ViewType = 'campus' | 'courses' | 'control' | 'spaces' | 'profile' | 'help';

interface NavigationMenuProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

const menuItems: { icon: React.ReactNode; label: string; view: ViewType }[] = [
  { icon: <Home className="w-5 h-5" />, label: 'Campus', view: 'campus' },
  { icon: <BookOpen className="w-5 h-5" />, label: 'Mis cursos', view: 'courses' },
  { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Control escolar', view: 'control' },
  { icon: <Map className="w-5 h-5" />, label: 'Espacios físicos', view: 'spaces' },
  { icon: <Users className="w-5 h-5" />, label: 'Perfil', view: 'profile' },
  // { icon: <BriefcaseBusiness className="w-5 h-5" />, label: 'Red de Talento', view: 'help' },
  { icon: <HelpCircle className="w-5 h-5" />, label: 'Ayuda', view: 'help' }
];

const NavigationMenu: React.FC<NavigationMenuProps> = ({ currentView, setCurrentView }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <ul className="space-y-3">
        {menuItems.map((item, index) => (
          <li
            key={index}
            className={"flex items-center space-x-3 p-2 rounded cursor-pointer hover:bg-gray-50 text-gray-600"}
            onClick={() => setCurrentView(item.view)}
          >
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationMenu;