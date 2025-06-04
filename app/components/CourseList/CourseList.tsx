import { useState, useMemo } from 'react';

// Datos de ejemplo para los cursos actualizados
const sampleCourses = [
  { id: 1, name: 'Introducción a React', startDate: '2024-01-15', endDate: '2024-01-25', status: 'Completado' },
  { id: 2, name: 'JavaScript Avanzado', startDate: '2024-01-20', endDate: '2024-02-01', status: 'En progreso' },
  { id: 3, name: 'CSS Flexbox y Grid', startDate: '2024-01-25', endDate: '2024-02-05', status: 'Pendiente' },
  { id: 4, name: 'Node.js Básico', startDate: '2024-02-01', endDate: '2024-02-10', status: 'Completado' },
  { id: 5, name: 'Bases de Datos SQL', startDate: '2024-02-05', endDate: '2024-02-18', status: 'En progreso' },
  { id: 6, name: 'Python para Web', startDate: '2024-02-10', endDate: '2024-02-22', status: 'Pendiente' },
  { id: 7, name: 'Docker y Contenedores', startDate: '2024-02-15', endDate: '2024-02-25', status: 'Completado' },
  { id: 8, name: 'Desarrollo Mobile', startDate: '2024-02-20', endDate: '2024-03-05', status: 'En progreso' },
  { id: 9, name: 'Machine Learning', startDate: '2024-02-25', endDate: '2024-03-08', status: 'Pendiente' },
  { id: 10, name: 'Cyberseguridad', startDate: '2024-03-01', endDate: '2024-03-12', status: 'Completado' },
  { id: 11, name: 'DevOps Fundamentals', startDate: '2024-03-05', endDate: '2024-03-18', status: 'En progreso' },
  { id: 12, name: 'UI/UX Design', startDate: '2024-03-10', endDate: '2024-03-22', status: 'Pendiente' }
];

function CourseItem({ course, onViewMore }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completado':
        return 'bg-green-100 text-green-800';
      case 'En progreso':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pendiente':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      {/* Vista de escritorio - tabla */}
      <tr className="hidden md:table-row hover:bg-gray-50">
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-medium text-gray-900">{course.name}</div>
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {new Date(course.startDate).toLocaleDateString('es-MX')}
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {new Date(course.endDate).toLocaleDateString('es-MX')}
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
            {course.status}
          </span>
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <button
            onClick={() => onViewMore(course.id)}
            className="inline-flex items-center px-3 py-1 border border-blue-300 text-xs font-medium rounded-full text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            Ver más
          </button>
        </td>
      </tr>

      {/* Vista móvil - cards */}
      <tr className="md:hidden">
        <td colSpan="5" className="p-0">
          <div className="p-4 border-b border-gray-200 hover:bg-gray-50">
            <div className="space-y-2">
              <div className="font-medium text-gray-900">{course.name}</div>
              <div className="text-sm text-gray-500 space-y-1">
                <div>Inicio: {new Date(course.startDate).toLocaleDateString('es-MX')}</div>
                <div>Fin: {new Date(course.endDate).toLocaleDateString('es-MX')}</div>
              </div>
              <div className="flex flex-wrap gap-2 items-center">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
                  {course.status}
                </span>
                <button
                  onClick={() => onViewMore(course.id)}
                  className="inline-flex items-center px-3 py-1 border border-blue-300 text-xs font-medium rounded-full text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  Ver más
                </button>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </>
  );
}

export default function CourseList() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 5; // Fijo en 5 elementos por página
  
  // Filtrar cursos basado en el término de búsqueda
  const filteredCourses = useMemo(() => {
    return sampleCourses.filter(course =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Cálculos de paginación
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  // Cursos a mostrar en la página actual
  const currentCourses = useMemo(() => {
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, startIndex, endIndex]);

  // Resetear página cuando se busca
  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Función para cambiar de página
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Función para manejar "Ver más"
  const handleViewMore = (courseId) => {
    // Aquí puedes implementar la navegación a la página del curso
    // Por ejemplo, usando Next.js router:
    // router.push(`/cursos/${courseId}`);
    console.log(`Navegando al curso con ID: ${courseId}`);
    alert(`Redirigiendo al curso con ID: ${courseId}`);
  };

  // Generar números de página a mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 3;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 2) {
        for (let i = 1; i <= 3; i++) {
          pages.push(i);
        }
        if (totalPages > 3) {
          pages.push('...');
          pages.push(totalPages);
        }
      } else if (currentPage >= totalPages - 1) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 2; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Header con búsqueda */}
      <div className="px-4 sm:px-6 py-3 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <h2 className="text-lg font-semibold text-gray-900">Lista de Cursos</h2>
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Buscar por nombre de curso..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 text-gray-500 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-8"
            />
            <svg 
              className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mensaje si no hay resultados */}
      {filteredCourses.length === 0 && (
        <div className="px-4 sm:px-6 py-8 text-center">
          <p className="text-gray-500">No se encontraron cursos que coincidan con la búsqueda.</p>
        </div>
      )}

      {/* Tabla responsiva */}
      {filteredCourses.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Header solo visible en desktop */}
            <thead className="bg-gray-50 hidden md:table-header-group">
              <tr>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Curso
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inicia
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Finaliza
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estatus
                </th>
                <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 md:divide-y-0">
              {currentCourses.map((course) => (
                <CourseItem 
                  key={course.id} 
                  course={course} 
                  onViewMore={handleViewMore}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      {/* Paginación responsiva - solo mostrar si hay resultados */}
      {filteredCourses.length > 0 && totalPages > 1 && (
        <div className="px-4 sm:px-6 py-3 bg-gray-50 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 space-y-3 sm:space-y-0">
          {/* Info de registros */}
          <div className="text-sm text-gray-700 text-center sm:text-left">
            <span className="hidden sm:inline">
              Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
              <span className="font-medium">{Math.min(endIndex, filteredCourses.length)}</span> de{' '}
              <span className="font-medium">{filteredCourses.length}</span> registros
            </span>
            <span className="sm:hidden">
              {startIndex + 1}-{Math.min(endIndex, filteredCourses.length)} de {filteredCourses.length}
            </span>
          </div>
          
          {/* Controles de paginación */}
          <div className="flex items-center space-x-1">
            {/* Botón Anterior */}
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-2 sm:px-3 py-2 text-sm font-medium rounded-md border ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                  : 'bg-white text-gray-500 hover:bg-gray-50 border-gray-300 hover:text-gray-700'
              } transition-colors`}
            >
              <span className="hidden sm:inline">Anterior</span>
              <span className="sm:hidden">‹</span>
            </button>
            
            {/* Números de página */}
            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => page !== '...' && goToPage(page)}
                disabled={page === '...'}
                className={`px-2 sm:px-3 py-2 text-sm font-medium rounded-md border transition-colors ${
                  page === currentPage
                    ? 'bg-blue-50 text-blue-600 border-blue-200'
                    : page === '...'
                    ? 'bg-white text-gray-400 cursor-default border-gray-200'
                    : 'bg-white text-gray-500 hover:bg-gray-50 border-gray-300 hover:text-gray-700'
                }`}
              >
                {page}
              </button>
            ))}
            
            {/* Botón Siguiente */}
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-2 sm:px-3 py-2 text-sm font-medium rounded-md border ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                  : 'bg-white text-gray-500 hover:bg-gray-50 border-gray-300 hover:text-gray-700'
              } transition-colors`}
            >
              <span className="hidden sm:inline">Siguiente</span>
              <span className="sm:hidden">›</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
