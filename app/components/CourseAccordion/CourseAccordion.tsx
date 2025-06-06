import { useState } from 'react';
import { FaBook, FaChevronDown, FaChevronUp, FaStar, FaClipboardList } from 'react-icons/fa';

const CourseAccordion = ({ courses }) => {
  const [expandedCourse, setExpandedCourse] = useState(null);

  const toggleCourse = (courseId) => {
    setExpandedCourse(expandedCourse === courseId ? null : courseId);
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return '#10b981'; // Verde
    if (grade >= 80) return '#3b82f6'; // Azul
    if (grade >= 70) return '#f59e0b'; // Amarillo
    if (grade >= 60) return '#f97316'; // Naranja
    return '#ef4444'; // Rojo
  };

  const formatGrade = (grade) => {
    return grade ? grade.toFixed(1) : 'N/A';
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6">
      {courses?.map((course) => {
        const isExpanded = expandedCourse === course.id;
        const totalGrade = course.total_grade || 0;
        const gradeColor = getGradeColor(totalGrade);
        
        return (
          <div 
            key={course.id} 
            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Header del Acordeón */}
            <div 
              className="p-4 sm:p-6 cursor-pointer"
              onClick={() => toggleCourse(course.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${gradeColor}20` }}>
                    <FaBook style={{ color: gradeColor }} size={16} className="sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base break-words">
                      {course.name}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm mt-1">
                      {course.sections?.length || 0} secciones
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  {/* Calificación Total */}
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <FaStar style={{ color: gradeColor }} size={14} />
                      <span 
                        className="font-bold text-lg sm:text-xl"
                        style={{ color: gradeColor }}
                      >
                        {formatGrade(totalGrade)}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">Promedio</span>
                  </div>
                  
                  {/* Icono de expansión */}
                  <div className="text-gray-400">
                    {isExpanded ? <FaChevronUp size={16} /> : <FaChevronDown size={16} />}
                  </div>
                </div>
              </div>
            </div>

            {/* Contenido expandido */}
            {isExpanded && (
              <div className="border-t border-gray-100 bg-gray-50">
                <div className="p-4 sm:p-6">
                  <h4 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <FaClipboardList className="text-gray-500" size={14} />
                    Calificaciones por Sección
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {course.sections?.map((section, index) => {
                      const sectionGrade = section.grade || 0;
                      const sectionColor = getGradeColor(sectionGrade);
                      
                      return (
                        <div 
                          key={section.id || index}
                          className="bg-white rounded-xl p-3 sm:p-4 border border-gray-200"
                        >
                          <div className="flex items-center justify-between">
                            <div className="min-w-0 flex-1">
                              <h5 className="font-medium text-gray-800 text-sm break-words">
                                {section.name || `Sección ${index + 1}`}
                              </h5>
                              <p className="text-xs text-gray-500 mt-1">
                                {section.description || 'Sin descripción'}
                              </p>
                            </div>
                            <div className="text-right ml-2">
                              <div 
                                className="font-bold text-base sm:text-lg"
                                style={{ color: sectionColor }}
                              >
                                {formatGrade(sectionGrade)}
                              </div>
                              <div className="text-xs text-gray-400">pts</div>
                            </div>
                          </div>
                          
                          {/* Barra de progreso */}
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div 
                                className="h-1.5 rounded-full transition-all duration-300"
                                style={{ 
                                  backgroundColor: sectionColor,
                                  width: `${Math.min(sectionGrade, 100)}%`
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Información adicional del curso */}
                  {course.description && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">{course.description}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CourseAccordion;