import { useState, useMemo } from 'react';

// Datos de ejemplo para los cursos
const sampleCourses = [
  { id: 1, name: 'Introducción a React', date: '2024-01-15', status: 'Completado', type: 'Online' },
  { id: 2, name: 'JavaScript Avanzado', date: '2024-01-20', status: 'En progreso', type: 'Presencial' },
  { id: 3, name: 'CSS Flexbox y Grid', date: '2024-01-25', status: 'Pendiente', type: 'Online' },
  { id: 4, name: 'Node.js Básico', date: '2024-02-01', status: 'Completado', type: 'Online' },
  { id: 5, name: 'Bases de Datos SQL', date: '2024-02-05', status: 'En progreso', type: 'Presencial' },
  { id: 6, name: 'Python para Web', date: '2024-02-10', status: 'Pendiente', type: 'Online' },
  { id: 7, name: 'Docker y Contenedores', date: '2024-02-15', status: 'Completado', type: 'Online' },
  { id: 8, name: 'Desarrollo Mobile', date: '2024-02-20', status: 'En progreso', type: 'Presencial' },
  { id: 9, name: 'Machine Learning', date: '2024-02-25', status: 'Pendiente', type: 'Online' },
  { id: 10, name: 'Cyberseguridad', date: '2024-03-01', status: 'Completado', type: 'Presencial' },
  { id: 11, name: 'DevOps Fundamentals', date: '2024-03-05', status: 'En progreso', type: 'Online' },
  { id: 12, name: 'UI/UX Design', date: '2024-03-10', status: 'Pendiente', type: 'Presencial' }
];

// const sampleCourses = [];

function CourseItem({ course }) {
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

  const getTypeColor = (type) => {
    return type === 'Online' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-purple-100 text-purple-800';
  };

  return (
    <>
      {/* Vista de escritorio - tabla */}
      <tr className="hidden md:table-row hover:bg-gray-50">
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <div className="text-sm font-medium text-gray-900">{course.name}</div>
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {new Date(course.date).toLocaleDateString('es-MX')}
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
            {course.status}
          </span>
        </td>
        <td className="px-4 lg:px-6 py-4 whitespace-nowrap">
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(course.type)}`}>
            {course.type}
          </span>
        </td>
      </tr>

      {/* Vista móvil - cards */}
      <tr className="md:hidden">
        <td colSpan="4" className="p-0">
          <div className="p-4 border-b border-gray-200 hover:bg-gray-50">
            <div className="space-y-2">
              <div className="font-medium text-gray-900">{course.name}</div>
              <div className="text-sm text-gray-500">
                {new Date(course.date).toLocaleDateString('es-MX')}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
                  {course.status}
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(course.type)}`}>
                  {course.type}
                </span>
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
  const [itemsPerPage, setItemsPerPage] = useState(5);
  
  // Usar los datos de ejemplo
  const courses = sampleCourses;

  // Cálculos de paginación
  const totalPages = Math.ceil(courses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  // Cursos a mostrar en la página actual
  const currentCourses = useMemo(() => {
    return courses.slice(startIndex, endIndex);
  }, [courses, startIndex, endIndex]);

  // Función para cambiar de página
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Generar números de página a mostrar
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 3; // Reducido para móviles
    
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
      {/* Header responsivo */}
      <div className="px-4 sm:px-6 py-3 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <h2 className="text-lg font-semibold text-gray-900">Lista de Cursos</h2>
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-500">Mostrar:</label>
          <select 
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
          <span className="text-sm text-gray-500 hidden sm:inline">por página</span>
        </div>
      </div>

      {/* Tabla responsiva */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header solo visible en desktop */}
          <thead className="bg-gray-50 hidden md:table-header-group">
            <tr>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Curso
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fecha
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estatus
              </th>
              <th className="px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 md:divide-y-0">
            {currentCourses.map((course) => (
              <CourseItem key={course.id} course={course} />
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Paginación responsiva */}
      <div className="px-4 sm:px-6 py-3 bg-gray-50 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 space-y-3 sm:space-y-0">
        {/* Info de registros */}
        <div className="text-sm text-gray-700 text-center sm:text-left">
          <span className="hidden sm:inline">
            Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
            <span className="font-medium">{Math.min(endIndex, courses.length)}</span> de{' '}
            <span className="font-medium">{courses.length}</span> registros
          </span>
          <span className="sm:hidden">
            {startIndex + 1}-{Math.min(endIndex, courses.length)} de {courses.length}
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
    </div>
  );
}