import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Book, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

// Tipos para los datos de la API (igual que en CourseList)
interface Titulo {
  titulo: string;
  fecha_inicio: string;
  fecha_fin: string;
  id_moodle: string;
}

interface CursoId {
  Titulo: Titulo;
}

interface Inscripcion {
  id: number;
  curso_id: CursoId;
}

const API_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'https://devcontrolescolar.plai.mx';
const API_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;
const MOODLE_URL = process.env.NEXT_PUBLIC_MOODLE_URL || '';

// Componente individual de tarjeta de curso
interface CourseCardProps {
  course: {
    id: number;
    title: string;
    startDate: string;
    endDate: string;
    idMoodle: string;
    progress: number;
    theme: string;
    icon: React.ReactNode;
    imageUrl?: string;
  };
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const getProgressColor = (progress: number | null) => {
    if (progress === 0) return 'bg-gray-200';
    if (progress && progress < 50) return 'bg-yellow-400';
    if (progress && progress < 100) return 'bg-blue-400';
    if (progress === 100) return 'bg-green-400';
    return 'bg-gray-200';
  };

  const getBackgroundGradient = (theme: string) => {
    const gradients: Record<string, string> = {
      purple: 'bg-gradient-to-br from-purple-600 to-pink-600',
      blue: 'bg-gradient-to-br from-blue-800 to-blue-900',
      dark: 'bg-gradient-to-br from-gray-800 to-gray-900',
      green: 'bg-gradient-to-br from-green-600 to-green-700',
      lightBlue: 'bg-gradient-to-br from-blue-400 to-blue-500',
      orange: 'bg-gradient-to-br from-orange-500 to-orange-600',
      teal: 'bg-gradient-to-br from-teal-500 to-teal-600',
      cyan: 'bg-gradient-to-br from-cyan-400 to-cyan-500',
      pink: 'bg-gradient-to-br from-pink-500 to-pink-600',
    };
    return gradients[theme] || 'bg-gradient-to-br from-gray-600 to-gray-700';
  };

  // Icono por defecto
  const icon = course.icon || <Book className="w-12 h-12" />;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen del curso */}
      <div className={`h-40 ${getBackgroundGradient(course.theme)} flex items-center justify-center relative`}>
        <div className="text-white">
          {icon}
        </div>
        {course.imageUrl && (
          <Image 
            src={course.imageUrl} 
            alt={course.title}
            layout="fill"
            objectFit="cover"
            className="opacity-60"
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
              {course.progress === null ? '0%' : `${course.progress}%`}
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

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage: number;
  totalItems: number;
}

// Componente de paginación
const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange, itemsPerPage, totalItems }) => {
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
                  onClick={() => onPageChange(Number(page))}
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
  const { data: session } = useSession();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [courses, setCourses] = useState<CourseCardProps['course'][]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      if (!session?.user?.email) return;
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/items/Inscripciones?fields=*,curso_id.Titulo.*,curso_id.Titulo.id_moodle.*&filter[usuario_id][usuario][_eq]=${session.user.email}`,
          {
            headers: { 'Authorization': `Bearer ${API_TOKEN}` }
          }
        );
        const data = await res.json();
        // Mapear los datos a formato de tarjeta
        const mapped = (data.data || []).map((item: Inscripcion, idx: number) => ({
          id: item.id,
          title: item.curso_id?.Titulo?.titulo || '',
          startDate: item.curso_id?.Titulo?.fecha_inicio || '',
          endDate: item.curso_id?.Titulo?.fecha_fin || '',
          idMoodle: item.curso_id?.Titulo?.id_moodle || '',
          progress: 0, // Si hay progreso real, reemplazar aquí
          theme: ['purple','blue','dark','green','lightBlue','orange','teal','cyan','pink'][idx % 9],
          icon: <Book className="w-12 h-12" />,
          imageUrl: undefined // Si hay imagen, mapear aquí
        }));
        setCourses(mapped);
      } catch {
        setError('Error al cargar cursos');
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [session]);

  // Cálculos de paginación
  const totalPages = Math.ceil(courses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCourses = courses.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-4/5 bg-gray-50 p-6">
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
              className="border border-gray-300 text-gray-700 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={8}>8 por página</option>
              <option value={12}>12 por página</option>
              <option value={16}>16 por página</option>
            </select>
          </div>
        </div>
        {/* Grid de cursos */}
        {loading ? (
          <div className="min-h-[300px] flex items-center justify-center">
            <span className="text-gray-500">Cargando cursos...</span>
          </div>
        ) : error ? (
          <div className="min-h-[300px] flex items-center justify-center">
            <span className="text-red-500">{error}</span>
          </div>
        ) : courses.length === 0 ? (
          <div className="min-h-[300px] flex items-center justify-center">
            <span className="text-gray-500">No tienes cursos inscritos.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[600px]">
            {currentCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
        {/* Paginación */}
        {!loading && !error && courses.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            totalItems={courses.length}
          />
        )}
      </div>
    </div>
  );
};

export default CourseGrid;