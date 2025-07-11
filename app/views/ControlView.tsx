'use client';

import { useState, useEffect } from 'react';
import { GiGraduateCap } from 'react-icons/gi';
import { SlBadge } from "react-icons/sl";
import { FaBookOpen, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import {Book} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { Toaster, toast } from 'sonner';

// Definir tipo para ActiveSection antes del componente

type ActiveSection = 'Courses' | 'Notes';

interface CompletedCourse {
  usuario_id: {
    nombres?: string;
    apellido_paterno?: string;
    apellido_materno?: string;
    matricula?: string;
  };
  curso_id: {
    Titulo?: {
      titulo?: string;
      codigo?: string;
      fecha_inicio?: string;
      fecha_fin?: string;
    };
    eje_tematico?: string;
    modalidad?: string;
    total_de_horas?: number;
    plantilla_de_certificado?: unknown;
  };
}

interface UserGrade {
  calificacion_total?: number;
  estatus_de_evaluacion?: string;
  curso_id?: {
    Titulo?: {
      titulo_corto?: string;
    };
  };
}

export default function UserProfile() {
  const { data: session } = useSession();
  const [activeSection, setActiveSection] = useState<ActiveSection>('Courses');
  const [coursesCurrentPage, setCoursesCurrentPage] = useState(1);
  const [completedCourses, setCompletedCourses] = useState<CompletedCourse[]>([]);
  const [userGrades, setUserGrades] = useState<UserGrade[]>([]);
  const completedCoursesPerPage = 9;

  // Fetch para cursos terminados
  useEffect(() => {
    const email = session?.user?.email ? encodeURIComponent(session.user.email) : '';
    if (!email) return;
    const fetchCourses = async () => {
      const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
      const url = `${directusUrl}/items/calificaciones?fields=usuario_id.nombres,usuario_id.apellido_paterno,usuario_id.apellido_materno,usuario_id.matricula,curso_id.Titulo.titulo,curso_id.Titulo.codigo,curso_id.eje_tematico,curso_id.modalidad,curso_id.Titulo.fecha_inicio,curso_id.Titulo.fecha_fin,curso_id.total_de_horas,curso_id.plantilla_de_certificado.*&filter[usuario_id][usuario][_eq]=${email}&filter[estatus_de_evaluacion][_eq]=Aprobado`;
      try {
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_DIRECTUS_TOKEN}`
          }
        });
        const data = await res.json();
        setCompletedCourses(data.data || []);
      } catch {
        setCompletedCourses([]);
      }
    };
    fetchCourses();
  }, [session]);

  // Fetch para historial académico (acordiones)
  useEffect(() => {
    const email = session?.user?.email ? encodeURIComponent(session.user.email) : '';
    if (!email) return;
    const fetchGrades = async () => {
      const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
      // Solo los campos requeridos
      const url = `${directusUrl}/items/calificaciones?fields=calificacion_total,estatus_de_evaluacion,curso_id.Titulo.titulo_corto&filter[usuario_id][usuario][_eq]=${email}`;
      try {
        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_DIRECTUS_TOKEN}`
          }
        });
        const data = await res.json();
        setUserGrades(data.data || []);
      } catch {
        setUserGrades([]);
      }
    };
    fetchGrades();
  }, [session]);

  // Función para descargar/generar certificado
  const handleCertificado = async (curso: CompletedCourse) => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    // Mostrar toast de carga
    const toastId = toast.loading('Generando certificado...');
    try {
      const res = await fetch(`${backendUrl}/api/certificado`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuario_id: curso.usuario_id,
          curso_id: curso.curso_id
        })
      });

      if (!res.ok) {
        toast.error('Error al generar el certificado.', { id: toastId });
        throw new Error(`Error: ${res.status}`);
      }

      // Obtener el blob del PDF
      const blob = await res.blob();
      // Crear una URL temporal para el blob
      const pdfUrl = window.URL.createObjectURL(blob);
      // Abrir el PDF en una nueva ventana
      window.open(pdfUrl, '_blank');
      // Limpiar la URL temporal después de un momento
      setTimeout(() => {
        window.URL.revokeObjectURL(pdfUrl);
      }, 100);
      toast.success('Certificado generado correctamente.', { id: toastId });
    } catch {
      toast.error('Error al generar el certificado. Por favor intente más tarde.', { id: toastId });
    }
  };

  // Funciones de paginación para cursos completados
  const totalCoursesPages = Math.ceil(completedCourses.length / completedCoursesPerPage);
  const goToPreviousCoursesPage = () => {
    setCoursesCurrentPage((prev) => Math.max(prev - 1, 1));
  };
  const goToNextCoursesPage = () => {
    setCoursesCurrentPage((prev) => Math.min(prev + 1, totalCoursesPages));
  };
  const goToCoursesPage = (page: number) => {
    setCoursesCurrentPage(page);
  };

  // Calcular paginación para cursos completados
  const coursesStartIndex = (coursesCurrentPage - 1) * completedCoursesPerPage;
  const coursesEndIndex = coursesStartIndex + completedCoursesPerPage;
  const currentCompletedCourses = completedCourses.slice(coursesStartIndex, coursesEndIndex);

  // Filtros para historial académico
  const [gradeStatusFilter, setGradeStatusFilter] = useState('');
  const [gradeTitleFilter, setGradeTitleFilter] = useState('');

  // Filtrado de calificaciones
  const filteredUserGrades = userGrades.filter(item => {
    const statusMatch = gradeStatusFilter ? (item.estatus_de_evaluacion ?? '').toLowerCase() === gradeStatusFilter : true;
    const titleMatch = gradeTitleFilter ? (item.curso_id?.Titulo?.titulo_corto ?? '').toLowerCase().includes(gradeTitleFilter.toLowerCase()) : true;
    return statusMatch && titleMatch;
  });

  return (
    <div className="min-h-4/5">
      <Toaster position="top-center" richColors />
      {/* Navigation Tabs */}
      <div className="bg-white/60 backdrop-blur-sm border-b border-gray-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto">
            <button
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${activeSection === 'Courses'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              onClick={() => setActiveSection('Courses')}
            >
              <div className="flex items-center gap-4">
                <SlBadge />
                Cursos Completados
              </div>
            </button>
            <button
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-all duration-300 whitespace-nowrap ${activeSection === 'Notes'
                ? 'border-purple-500 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              onClick={() => setActiveSection('Notes')}
            >
              <div className="flex items-center gap-2">
                <GiGraduateCap />
                Historial Academico
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeSection === 'Courses' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Courses Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Cursos</h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">Descarga tu certificado aqui</p>
              </div>
            </div>

            {/* Información de paginación para cursos completados */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">
                Mostrando {coursesStartIndex + 1} - {Math.min(coursesEndIndex, completedCourses.length)} de {completedCourses.length} cursos completados
              </div>
              <div className="text-sm text-gray-600">
                Página {coursesCurrentPage} de {totalCoursesPages}
              </div>
            </div>

            {/* Courses Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {currentCompletedCourses.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 sm:p-3 rounded-xl flex-shrink-0 bg-blue-50">
                      <FaBookOpen style={{ color: '#667eea' }} size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">
                      {item.curso_id?.eje_tematico ?? 'Sin eje temático'}
                    </h3>
                  </div>
                  <p className="text-gray-800 font-medium text-base sm:text-lg break-words">
                    {item.curso_id?.Titulo?.titulo ?? 'Sin título'}
                  </p>
                  <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 mt-2 rounded transition-colors duration-200"
                    onClick={() => handleCertificado(item)}
                  >
                    Descargar certificado
                  </button>
                </div>
              ))}
            </div>

            {/* Controles de paginación para cursos completados */}
            {totalCoursesPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                {/* Botones de navegación */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPreviousCoursesPage}
                    disabled={coursesCurrentPage === 1}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      coursesCurrentPage === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                    }`}
                  >
                    <FaChevronLeft size={12} />
                    Anterior
                  </button>

                  <button
                    onClick={goToNextCoursesPage}
                    disabled={coursesCurrentPage === totalCoursesPages}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      coursesCurrentPage === totalCoursesPages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                    }`}
                  >
                    Siguiente
                    <FaChevronRight size={12} />
                  </button>
                </div>

                {/* Números de página */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalCoursesPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => goToCoursesPage(page)}
                      className={`w-10 h-10 rounded-lg font-medium text-sm transition-all duration-200 ${
                        page === coursesCurrentPage
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeSection === 'Notes' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Documents Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Calificaciones</h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">Consulta las calificaciones de tus cursos</p>
              </div>
              <button 
                className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base flex-shrink-0"
              >
                <Book /> Generar boleta
              </button>
            </div>

            {/* Filtros */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <input
                type="text"
                placeholder="Buscar por título del curso..."
                className="border border-gray-300 text-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={gradeTitleFilter}
                onChange={e => setGradeTitleFilter(e.target.value)}
              />
              <select
                className="border border-gray-300 text-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={gradeStatusFilter}
                onChange={e => setGradeStatusFilter(e.target.value)}
              >
                <option value="">Todos los estatus</option>
                <option value="aprobado">Aprobado</option>
                <option value="no aprobado">No aprobado</option>
              </select>
            </div>

            {/* Información de paginación */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">
                Mostrando {filteredUserGrades.length} cursos
              </div>
            </div>

            {/* Accordions con cursos paginados */}
            <div className="space-y-4">
              {filteredUserGrades.length === 0 && <div className="text-gray-500">No hay calificaciones registradas.</div>}
              {filteredUserGrades.map((item, idx) => {
                const status = (item.estatus_de_evaluacion ?? '').toLowerCase();
                const badgeColor = status === 'aprobado' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300';
                return (
                  <div key={idx} className="bg-white rounded-xl shadow p-4 flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-lg text-gray-800">
                          {item.curso_id?.Titulo?.titulo_corto ?? 'Sin título'}
                        </div>
                      </div>
                      <div className="hidden sm:flex flex-col items-end text-right">
                        <div className="text-2xl font-bold text-purple-600">{item.calificacion_total !== undefined ? item.calificacion_total : '--'}</div>
                        <div className="text-xs text-gray-400">Calificación total</div>
                        <span className={`inline-block border px-2 py-0.5 rounded text-xs font-semibold mt-2 ${badgeColor}`}>Estatus: {item.estatus_de_evaluacion ?? 'Sin estatus'}</span>
                      </div>
                    </div>
                    {/* Mobile: badge izq, calificación der, ambos en el mismo renglón */}
                    <div className="flex sm:hidden flex-row justify-between items-end mt-2">
                      <span className={`inline-block border px-2 py-0.5 rounded text-xs font-semibold ${badgeColor}`}>Estatus: {item.estatus_de_evaluacion ?? 'Sin estatus'}</span>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">{item.calificacion_total !== undefined ? item.calificacion_total : '--'}</div>
                        <div className="text-xs text-gray-400">Calificación total</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}