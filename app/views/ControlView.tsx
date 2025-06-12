'use client';

import { useState, useEffect } from 'react';
import { GiGraduateCap } from 'react-icons/gi';
import { SlBadge } from "react-icons/sl";
import { FaBookOpen, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import {Book} from 'lucide-react';
import Link from 'next/link';
import CourseAccordion from '../components/CourseAccordion/CourseAccordion';

export default function UserProfile() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('Courses');
  const [currentPage, setCurrentPage] = useState(1);
  const [coursesCurrentPage, setCoursesCurrentPage] = useState(1);
  const coursesPerPage = 5;
  const completedCoursesPerPage = 9;

  const userCourses = [
    {
      id: 1,
      name: "Matemáticas Avanzadas",
      description: "Curso de cálculo diferencial e integral",
      total_grade: 85.5,
      sections: [
        {
          id: 1,
          name: "Bloque 1: Límites",
          description: "Introducción a límites y continuidad",
          grade: 90
        },
        {
          id: 2,
          name: "Bloque 2: Derivadas",
          description: "Cálculo de derivadas",
          grade: 85
        },
        {
          id: 3,
          name: "Bloque 3: Integrales",
          description: "Cálculo integral",
          grade: 82
        }
      ]
    },
    {
      id: 2,
      name: "Programación Web",
      description: "Desarrollo de aplicaciones web modernas",
      total_grade: 92.3,
      sections: [
        {
          id: 4,
          name: "HTML/CSS",
          description: "Estructura y diseño web",
          grade: 95
        },
        {
          id: 5,
          name: "JavaScript",
          description: "Programación del lado cliente",
          grade: 88
        },
        {
          id: 6,
          name: "React",
          description: "Desarrollo con React",
          grade: 94
        }
      ]
    },
    // Agrega más cursos de ejemplo para probar la paginación
    {
      id: 3,
      name: "Base de Datos",
      description: "Diseño y administración de bases de datos",
      total_grade: 88.7,
      sections: [
        {
          id: 7,
          name: "SQL Básico",
          description: "Consultas básicas",
          grade: 92
        },
        {
          id: 8,
          name: "Diseño de BD",
          description: "Modelado de datos",
          grade: 85
        }
      ]
    },
    {
      id: 4,
      name: "Algoritmos y Estructuras de Datos",
      description: "Fundamentos de programación",
      total_grade: 91.2,
      sections: [
        {
          id: 9,
          name: "Arrays y Listas",
          description: "Estructuras lineales",
          grade: 89
        },
        {
          id: 10,
          name: "Árboles",
          description: "Estructuras jerárquicas",
          grade: 93
        }
      ]
    },
    {
      id: 5,
      name: "Redes de Computadoras",
      description: "Fundamentos de networking",
      total_grade: 87.3,
      sections: [
        {
          id: 11,
          name: "Protocolos TCP/IP",
          description: "Comunicación en red",
          grade: 88
        },
        {
          id: 12,
          name: "Seguridad en Redes",
          description: "Protección de datos",
          grade: 86
        }
      ]
    },
    {
      id: 6,
      name: "Inteligencia Artificial",
      description: "Introducción a IA y ML",
      total_grade: 93.8,
      sections: [
        {
          id: 13,
          name: "Machine Learning",
          description: "Aprendizaje automático",
          grade: 95
        },
        {
          id: 14,
          name: "Deep Learning",
          description: "Redes neuronales",
          grade: 92
        }
      ]
    }
  ];

  // Datos de ejemplo para cursos completados
  const completedCourses = [
    { key: 'course1', label: 'Matemáticas Básicas', value: "Álgebra y Geometría", icon: FaBookOpen, color: '#667eea' },
    { key: 'course2', label: 'Programación Python', value: "Fundamentos de Python", icon: FaBookOpen, color: '#f093fb' },
    { key: 'course3', label: 'Diseño Web', value: "HTML, CSS y JavaScript", icon: FaBookOpen, color: '#4facfe' },
    { key: 'course4', label: 'Base de Datos', value: "MySQL y PostgreSQL", icon: FaBookOpen, color: '#43e97b' },
    { key: 'course5', label: 'Marketing Digital', value: "SEO y SEM", icon: FaBookOpen, color: '#fa709a' },
    { key: 'course6', label: 'Inglés Intermedio', value: "Conversación y Gramática", icon: FaBookOpen, color: '#667eea' },
    { key: 'course7', label: 'Análisis de Datos', value: "Excel y Power BI", icon: FaBookOpen, color: '#f093fb' },
    { key: 'course8', label: 'Fotografía Digital', value: "Técnicas y Composición", icon: FaBookOpen, color: '#4facfe' },
    { key: 'course9', label: 'Gestión de Proyectos', value: "Metodologías Ágiles", icon: FaBookOpen, color: '#43e97b' },
    { key: 'course10', label: 'Contabilidad Básica', value: "Principios Contables", icon: FaBookOpen, color: '#fa709a' },
    { key: 'course11', label: 'Redes Sociales', value: "Estrategias de Contenido", icon: FaBookOpen, color: '#667eea' },
    { key: 'course12', label: 'Machine Learning', value: "Algoritmos y Modelos", icon: FaBookOpen, color: '#f093fb' },
    { key: 'course13', label: 'Seguridad Informática', value: "Ethical Hacking", icon: FaBookOpen, color: '#4facfe' },
    { key: 'course14', label: 'UX/UI Design', value: "Experiencia de Usuario", icon: FaBookOpen, color: '#43e97b' },
    { key: 'course15', label: 'E-commerce', value: "Tiendas en Línea", icon: FaBookOpen, color: '#fa709a' },
  ];

  // Calcular paginación para historial académico (calificaciones)
  const totalPages = Math.ceil(userCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;
  const currentCourses = userCourses.slice(startIndex, endIndex);

  // Calcular paginación para cursos completados
  const totalCoursesPages = Math.ceil(completedCourses.length / completedCoursesPerPage);
  const coursesStartIndex = (coursesCurrentPage - 1) * completedCoursesPerPage;
  const coursesEndIndex = coursesStartIndex + completedCoursesPerPage;
  const currentCompletedCourses = completedCourses.slice(coursesStartIndex, coursesEndIndex);

  // Funciones de navegación para historial académico
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  // Funciones de navegación para cursos completados
  const goToNextCoursesPage = () => {
    if (coursesCurrentPage < totalCoursesPages) {
      setCoursesCurrentPage(coursesCurrentPage + 1);
    }
  };

  const goToPreviousCoursesPage = () => {
    if (coursesCurrentPage > 1) {
      setCoursesCurrentPage(coursesCurrentPage - 1);
    }
  };

  const goToCoursesPage = (page) => {
    setCoursesCurrentPage(page);
  };

  // Resetear páginas cuando cambie de sección
  useEffect(() => {
    setCurrentPage(1);
    setCoursesCurrentPage(1);
  }, [activeSection]);

  const handleClick = () => {
    alert('se genera el certificado en nuestro backend y demas cosas ; )');
  };

  return (
    <div className="min-h-4/5">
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
              {currentCompletedCourses.map(({ key, label, value, icon: Icon, color, span }) => (
                <div key={key} className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 ${span || ''}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                      <Icon style={{ color }} size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">{label}</h3>
                  </div>
                  <p className="text-gray-800 font-medium text-base sm:text-lg break-words">{value}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 mt-2 rounded transition-colors duration-200" onClick={handleClick}>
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
                <p className="text-gray-600 mt-1 text-sm sm:text-base">Consulta las calificaciones de tus cursos completados</p>
              </div>
              <button 
                className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base flex-shrink-0"
              >
                <Book /> Generar boleta
              </button>
            </div>

            {/* Información de paginación */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600">
                Mostrando {startIndex + 1} - {Math.min(endIndex, userCourses.length)} de {userCourses.length} cursos
              </div>
              <div className="text-sm text-gray-600">
                Página {currentPage} de {totalPages}
              </div>
            </div>

            {/* Accordions con cursos paginados */}
            <CourseAccordion courses={currentCourses} />

            {/* Controles de paginación */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                {/* Botones de navegación */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                    }`}
                  >
                    <FaChevronLeft size={12} />
                    Anterior
                  </button>

                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      currentPage === totalPages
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
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`w-10 h-10 rounded-lg font-medium text-sm transition-all duration-200 ${
                        page === currentPage
                          ? 'bg-purple-600 text-white shadow-lg'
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
      </div>
    </div>
  );
}