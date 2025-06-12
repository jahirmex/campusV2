import React from 'react';
import { Home, BookOpen, LayoutDashboard, Map, Users, BriefcaseBusiness,HelpCircle} from 'lucide-react';
 
const NavigationMenu = () => {
  const menuItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Campus' },
    { icon: <BookOpen className="w-5 h-5" />, label: 'Mis cursos' },
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Control escolar' },
    { icon: <Map className="w-5 h-5" />, label: 'Espacios físicos' },
    { icon: <Users className="w-5 h-5" />, label: 'Perfil' },
    // { icon: <BriefcaseBusiness className="w-5 h-5" />, label: 'Red de Talento' },
    { icon: <HelpCircle className="w-5 h-5" />, label: 'Ayuda' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <ul className="space-y-3">
        {menuItems.map((item, index) => (
          <li key={index} className={`flex items-center space-x-3 p-2 rounded cursor-pointer hover:bg-gray-50 ${
            item.active ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
          }`}>
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavigationMenu;