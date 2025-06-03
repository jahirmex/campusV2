import React, { useState } from 'react';
import { Play, Book, Users, Globe, Cpu, Briefcase, Video, Settings, ChevronLeft, ChevronRight } from 'lucide-react';

// Componente individual de tarjeta de curso
const CourseCard = ({ course }) => {
  const getProgressColor = (progress) => {
    if (progress === 0) return 'bg-gray-200';
    if (progress < 50) return 'bg-yellow-400';
    if (progress < 100) return 'bg-blue-400';
    return 'bg-green-400';
  };

  const getBackgroundGradient = (theme) => {
    const gradients = {
      purple: 'bg-gradient-to-br from-purple-600 to-pink-600',
      blue: 'bg-gradient-to-br from-blue-800 to-blue-900',
      dark: 'bg-gradient-to-br from-gray-800 to-gray-900',
      green: 'bg-gradient-to-br from-green-600 to-green-700',
      lightBlue: 'bg-gradient-to-br from-blue-400 to-blue-500',
      orange: 'bg-gradient-to-br from-orange-500 to-orange-600',
      teal: 'bg-gradient-to-br from-teal-500 to-teal-600',
      cyan: 'bg-gradient-to-br from-cyan-400 to-cyan-500'
    };
    return gradients[theme] || 'bg-gradient-to-br from-gray-600 to-gray-700';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen del curso */}
      <div className={`h-40 ${getBackgroundGradient(course.theme)} flex items-center justify-center relative`}>
        <div className="text-white">
          {course.icon}
        </div>
        {course.imageUrl && (
          <img 
            src={course.imageUrl} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      
      {/* Contenido de la tarjeta */}
      <div className="p-4">
        <div className="mb-3">
          <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">
            Curso
          </span>
          <h3 className="text-sm font-medium text-gray-800 mt-1 line-clamp-2">
            {course.title}
          </h3>
        </div>
        
        {/* Barra de progreso */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-gray-500">Progreso</span>
            <span className="text-xs text-gray-600 font-medium">
              {course.progress === null ? 'null%' : `${course.progress}%`}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(course.progress)}`}
              style={{ width: `${course.progress || 0}%` }}
            ></div>
          </div>
        </div>
        
        {/* Botón continuar */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded transition-colors duration-200">
          Continuar
        </button>
      </div>
    </div>
  );
};

// Componente de paginación
const Pagination = ({ currentPage, totalPages, onPageChange, itemsPerPage, totalItems }) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta);
         i <= Math.min(totalPages - 1, currentPage + delta);
         i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
      {/* Información de registros */}
      <div className="text-sm text-gray-500">
        Mostrando {startItem} a {endItem} de {totalItems} cursos
      </div>

      {/* Controles de paginación */}
      <div className="flex items-center space-x-1">
        {/* Botón Anterior */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
            currentPage === 1
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
          }`}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Anterior
        </button>

        {/* Números de página */}
        <div className="flex items-center space-x-1">
          {getVisiblePages().map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className="px-3 py-2 text-sm text-gray-400">...</span>
              ) : (
                <button
                  onClick={() => onPageChange(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === page
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {page}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Botón Siguiente */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
            currentPage === totalPages
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-blue-600 hover:text-blue-800 hover:bg-blue-50'
          }`}
        >
          Siguiente
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
};

// Componente principal del grid de cursos
const CourseGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8); // 8 cursos por página (2x4 en desktop)
  const courses = [
    {
      id: 1,
      title: "Marketing digital: lo esencial 2501",
      progress: 0,
      theme: "purple",
      icon: <Settings className="w-12 h-12" />
    },
    {
      id: 2,
      title: "Electrofisiología 2501",
      progress: 0,
      theme: "blue",
      icon: <Users className="w-12 h-12" />
    },
    {
      id: 3,
      title: "Gestión de la tecnología e innovación 2401",
      progress: 0,
      theme: "dark",
      icon: <Cpu className="w-12 h-12" />
    },
    {
      id: 4,
      title: "Sostenibilidad y responsabilidad social 2501",
      progress: 0,
      theme: "green",
      icon: <Globe className="w-12 h-12" />
    },
    {
      id: 5,
      title: "Global Biomedical English 2501",
      progress: 0,
      theme: "lightBlue",
      icon: <Book className="w-12 h-12" />
    },
    {
      id: 6,
      title: "Robótica: entra a la era de la automatización 2502",
      progress: 0,
      theme: "orange",
      icon: <Settings className="w-12 h-12" />
    },
    {
      id: 7,
      title: "FreeCAD en ingeniería biomédica 2501",
      progress: 0,
      theme: "teal",
      icon: <Cpu className="w-12 h-12" />
    },
    {
      id: 8,
      title: "Fundamentos de animación 3D 2501",
      progress: 0,
      theme: "cyan",
      icon: <Video className="w-12 h-12" />
    },
    {
      id: 9,
      title: "El viaje del freelancer 2501",
      progress: null,
      theme: "orange",
      icon: <Briefcase className="w-12 h-12" />
    },
    {
      id: 10,
      title: "3 Habilidades para el trabajo de hoy 2501",
      progress: null,
      theme: "orange",
      icon: <Briefcase className="w-12 h-12" />
    },
    // Cursos adicionales para demonstrar la paginación
    {
      id: 11,
      title: "Desarrollo Web Frontend 2501",
      progress: 25,
      theme: "purple",
      icon: <Settings className="w-12 h-12" />
    },
    {
      id: 12,
      title: "Inteligencia Artificial Básica 2501",
      progress: 50,
      theme: "blue",
      icon: <Cpu className="w-12 h-12" />
    },
    {
      id: 13,
      title: "Gestión de Proyectos Ágiles 2501",
      progress: 75,
      theme: "green",
      icon: <Briefcase className="w-12 h-12" />
    },
    {
      id: 14,
      title: "Diseño UX/UI Moderno 2501",
      progress: 100,
      theme: "pink",
      icon: <Settings className="w-12 h-12" />
    },
    {
      id: 15,
      title: "Data Science con Python 2501",
      progress: 30,
      theme: "teal",
      icon: <Book className="w-12 h-12" />
    },
    {
      id: 16,
      title: "Ciberseguridad Empresarial 2501",
      progress: 60,
      theme: "dark",
      icon: <Settings className="w-12 h-12" />
    },
    {
      id: 17,
      title: "Blockchain y Criptomonedas 2501",
      progress: 0,
      theme: "orange",
      icon: <Cpu className="w-12 h-12" />
    },
    {
      id: 18,
      title: "Machine Learning Avanzado 2501",
      progress: 40,
      theme: "cyan",
      icon: <Cpu className="w-12 h-12" />
    }
  ];

  // Cálculos de paginación
  const totalPages = Math.ceil(courses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCourses = courses.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll suave hacia arriba cuando cambie la página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Resetear a la primera página
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header con controles */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Mis cursos</h1>
            <p className="text-gray-600">Continúa con tu aprendizaje</p>
          </div>
          
          {/* Selector de elementos por página */}
          <div className="flex items-center space-x-2">
            <label htmlFor="itemsPerPage" className="text-sm text-gray-600">
              Mostrar:
            </label>
            <select
              id="itemsPerPage"
              value={itemsPerPage}
              onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
              className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {/* <option value={4}>4 por página</option> */}
              <option value={8}>8 por página</option>
              <option value={12}>12 por página</option>
              <option value={16}>16 por página</option>
            </select>
          </div>
        </div>
        
        {/* Grid de cursos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[600px]">
          {currentCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        
        {/* Paginación */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          itemsPerPage={itemsPerPage}
          totalItems={courses.length}
        />
        
      </div>
    </div>
  );
};

export default CourseGrid;