import { 
    FaUser,
    FaFileAlt, 
  } from 'react-icons/fa';

import { ActiveSection } from '@/app/types/ActiveSections';

// Define las props del componente
interface TabsProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  numeroDocumentos: number;
}

export default function Tabs({ activeSection, setActiveSection, numeroDocumentos }: TabsProps) {

  return (
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto">
                <button
                  className={`py-3 sm:py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                    activeSection === 'profile'
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveSection('profile')}
                >
                  <div className="flex items-center gap-2">
                    <FaUser />
                    Mi Perfil
                  </div>
                </button>
                <button
                  className={`py-3 sm:py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${
                    activeSection === 'documents'
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                  onClick={() => setActiveSection('documents')}
                >
                  <div className="flex items-center gap-2">
                    <FaFileAlt />
                    Mis Documentos
                    <span className="ml-1 px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                      {numeroDocumentos}
                    </span>
                  </div>
                </button>
              </nav>
            </div>
  );
}