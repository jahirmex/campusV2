'use client';

import { useState, useEffect } from 'react';
import { GiGraduateCap } from 'react-icons/gi';
import { SlBadge } from "react-icons/sl";
import { FaBookOpen } from 'react-icons/fa';
import Link from 'next/link';
import CourseAccordion from '../components/CourseAccordion/CourseAccordion';

export default function UserProfile() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('Courses');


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
    }
  ];

  return (
    <div className="min-h-screen">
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

            {/* Courses Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
                { key: 'name', label: 'Eje tematico generico', value: "curso generico 1", icon: FaBookOpen, color: '#667eea' },
              ].map(({ key, label, value, icon: Icon, color, span }) => (
                <div key={key} className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 ${span || ''}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 sm:p-3 rounded-xl flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                      <Icon style={{ color }} size={16} className="sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-semibold text-gray-700 text-sm sm:text-base min-w-0">{label}</h3>
                  </div>
                  <p className="text-gray-800 font-medium text-base sm:text-lg break-words">{value}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 mt-2 rounded transition-colors duration-200">
                    Descargar certificado
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'Notes' && (
          <div className="space-y-6 sm:space-y-8">
            {/* Documents Header */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Calificaciones</h2>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">Consulta las calificaciones de tus cursos</p>
            </div>

            {/* Documents Grid */}
            <CourseAccordion courses={userCourses} />
          </div>
        )}
      </div>
    </div>
  );
}