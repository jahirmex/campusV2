import { useState, useMemo, useEffect } from 'react';
import { useSession } from 'next-auth/react';

const API_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'https://devcontrolescolar.plai.mx';
const API_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;
const MOODLE_URL = process.env.NEXT_PUBLIC_MOODLE_URL || '';

// Tipos para los datos de la API
interface Actividad {
  id: number;
  nombre: string;
  vencimiento: string;
  completada: boolean;
  cmid?: number;
}

// Tipo para los objetos de Moodle
interface MoodleAssignment {
  id: number;
  name: string;
  duedate?: number;
  submission?: { status: string };
  cmid?: number;
}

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
  actividades?: Actividad[];
}

interface CourseItemProps {
  course: {
    name: string;
    startDate: string;
    endDate: string;
    idMoodle: string;
    id: number;
    actividades: Actividad[];
  };
  isExpanded: boolean;
  onToggleExpand: () => void;
}

function CourseItem({ course, isExpanded, onToggleExpand }: CourseItemProps) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      {/* Header del curso */}
      <div 
        className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
        onClick={onToggleExpand}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0 flex items-center">
            <h3 className="text-blue-600 font-medium text-sm truncate hover:text-blue-800">
              {course.name}
            </h3>
            <svg
              className={`w-5 h-5 ml-2 text-blue-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Panel desplegable de actividades */}
      {isExpanded && (
        <div className="bg-gray-50 border-t border-gray-200">
          <div className="p-4">
            <div className="flex items-center mb-3">
              <div className="w-1/2 flex items-center">
                <h4 className="text-sm font-medium text-gray-900">Actividad</h4>
              </div>
              <div className="w-1/4 flex items-center justify-end">
                <h4 className="text-sm font-medium text-gray-900">Vencimiento</h4>
              </div>
              <div className="w-1/4 flex items-center justify-end">
                {/* Espacio para el botón, sin encabezado */}
              </div>
            </div>
            <div className="space-y-2">
              {course.actividades && course.actividades.length > 0 ? (
                course.actividades.map((actividad: Actividad) => (
                  <div key={actividad.id} className="flex items-center py-2 text-sm">
                    <div className="w-1/2 min-w-0">
                      <span className={`${actividad.completada ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {actividad.nombre}
                      </span>
                    </div>
                    <div className="w-1/4 flex items-center justify-end">
                      <span className="text-gray-500">
                        {actividad.vencimiento ? new Date(actividad.vencimiento).toLocaleDateString('es-MX') : 'Sin fecha'}
                      </span>
                    </div>
                    <div className="w-1/4 flex items-center justify-end">
                      {actividad.cmid && (
                        <a
                          href={`${MOODLE_URL}/mod/assign/view.php?id=${actividad.cmid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-0.5 border border-blue-300 text-xs font-medium rounded-full text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                          title="Ir"
                        >
                          Ir
                        </a>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-4 text-center text-gray-500 text-sm">
                  No hay Actividades pendientes.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CourseList() {
  const { data: session } = useSession();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [courses, setCourses] = useState<Inscripcion[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [expandedCourses, setExpandedCourses] = useState<Set<number>>(new Set());
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchCourses = async () => {
      if (!session?.user?.email) return;
      setLoading(true);
      try {
        // 1. Obtener cursos del usuario desde Directus
        const res = await fetch(`${API_URL}/items/Inscripciones?fields=*,curso_id.Titulo.*,curso_id.Titulo.id_moodle.*&filter[usuario_id][usuario][_eq]=${session.user.email}`,
          {
            headers: { 'Authorization': `Bearer ${API_TOKEN}` }
          }
        );
        const data = await res.json();
        const directusCourses: Inscripcion[] = data.data || [];
        // 2. Obtener id_moodle de cada curso
        const moodleCourses = directusCourses.map(c => ({
          id: c.id,
          id_moodle: c.curso_id?.Titulo?.id_moodle,
          titulo: c.curso_id?.Titulo?.titulo,
          fecha_inicio: c.curso_id?.Titulo?.fecha_inicio,
          fecha_fin: c.curso_id?.Titulo?.fecha_fin
        }));
        const moodleIds = moodleCourses.map(c => c.id_moodle).filter(Boolean);
        // 3. Consultar la API de Moodle para obtener las actividades (asignaciones)
        const MOODLE_TOKEN = process.env.NEXT_PUBLIC_MOODLE_TOKEN;
        const MOODLE_URL = process.env.NEXT_PUBLIC_MOODLE_URL;
        const assignmentsByCourse: Record<string, Actividad[]> = {};
        if (moodleIds.length > 0) {
          const formData = new URLSearchParams();
          formData.append('wstoken', MOODLE_TOKEN || '');
          formData.append('wsfunction', 'mod_assign_get_assignments');
          formData.append('moodlewsrestformat', 'json');
          moodleIds.forEach(id => formData.append('courseids[]', id));
          const moodleRes = await fetch(`${MOODLE_URL}/webservice/rest/server.php`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: formData.toString()
          });
          const moodleData = await moodleRes.json();
          // Mapear las asignaciones a cada curso
          if (moodleData.courses && Array.isArray(moodleData.courses)) {
            moodleData.courses.forEach((course: { id: string; assignments: MoodleAssignment[] }) => {
              assignmentsByCourse[course.id] = (course.assignments || []).map((a: MoodleAssignment) => ({
                id: a.id,
                nombre: a.name,
                vencimiento: a.duedate ? new Date(a.duedate * 1000).toISOString() : '',
                completada: a.submission ? a.submission.status === 'submitted' : false,
                cmid: a.cmid
              }));
            });
          }
        }
        // 4. Unir los datos de Directus y Moodle
        const coursesWithActivities = directusCourses.map((course: Inscripcion) => {
          const idMoodle = course.curso_id?.Titulo?.id_moodle;
          return {
            ...course,
            actividades: assignmentsByCourse[idMoodle] || []
          };
        });
        setCourses(coursesWithActivities);
      } catch {
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [session]);

  // Filtrar cursos basado en el término de búsqueda
  const filteredCourses = useMemo(() => {
    return courses.filter(item =>
      item.curso_id?.Titulo?.titulo?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [courses, searchTerm]);

  // Cálculos de paginación
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Cursos a mostrar en la página current
  const currentCourses = useMemo(() => {
    return filteredCourses.slice(startIndex, endIndex);
  }, [filteredCourses, startIndex, endIndex]);

  // Resetear página cuando se busca
  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Función para cambiar de página
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Manejar expansión de cursos (solo uno a la vez)
  const toggleCourseExpansion = (courseId: number) => {
    setExpandedCourses(prev => {
      const newSet = new Set<number>();
      if (!prev.has(courseId)) {
        newSet.add(courseId);
      }
      return newSet;
    });
  };

  // Generar números de página a mostrar
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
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
      {/* Header con título y descripción */}
      <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-3 sm:space-y-0">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Últimas actividades</h2>
            <p className="text-sm text-gray-500 mt-1">Selecciona el curso para cargar las actividades.</p>
          </div>
          
          {/* Buscador */}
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

      {/* Contenido principal */}
      {loading ? (
        <div className="px-4 sm:px-6 py-8 text-center">
          <p className="text-gray-500">Cargando cursos...</p>
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="px-4 sm:px-6 py-8 text-center">
          <p className="text-gray-500">No se encontraron cursos que coincidan con la búsqueda.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {currentCourses.map((item) => (
            <CourseItem 
              key={item.id}
              course={{
                name: item.curso_id?.Titulo?.titulo || '',
                startDate: item.curso_id?.Titulo?.fecha_inicio || '',
                endDate: item.curso_id?.Titulo?.fecha_fin || '',
                idMoodle: item.curso_id?.Titulo?.id_moodle || '',
                id: item.id,
                actividades: item.actividades || []
              }}
              isExpanded={expandedCourses.has(item.id)}
              onToggleExpand={() => toggleCourseExpansion(item.id)}
            />
          ))}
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
                onClick={() => page !== '...' && goToPage(page as number)}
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